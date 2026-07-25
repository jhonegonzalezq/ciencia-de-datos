from __future__ import annotations

import csv
import json
import sqlite3
import struct
import zipfile
from datetime import date, datetime
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas


ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "public" / "datasets"


def style_sheet(ws):
    for cell in ws[1]:
        cell.font = Font(bold=True, color="FFFFFF")
        cell.fill = PatternFill("solid", fgColor="145BD7")
    ws.freeze_panes = "A2"
    for column in ws.columns:
        width = max(len(str(cell.value or "")) for cell in column) + 2
        ws.column_dimensions[column[0].column_letter].width = min(max(width, 12), 42)


def write_xlsx(path: Path, sheets: dict[str, list[list]]):
    wb = Workbook()
    wb.remove(wb.active)
    for name, rows in sheets.items():
        ws = wb.create_sheet(name)
        for row in rows:
            ws.append(row)
        style_sheet(ws)
    wb.save(path)


def write_point_shapefile(stem: Path):
    points = [
        ("C01", 20, -73.66, 4.14),
        ("C02", 35, -73.64, 4.16),
        ("C03", 18, -73.60, 4.13),
        ("C04", 42, -73.57, 4.17),
    ]
    xs = [p[2] for p in points]
    ys = [p[3] for p in points]
    bbox = (min(xs), min(ys), max(xs), max(ys))

    def header(file_length_words):
        return (
            struct.pack(">7i", 9994, 0, 0, 0, 0, 0, file_length_words)
            + struct.pack("<2i", 1000, 1)
            + struct.pack("<4d", *bbox)
            + struct.pack("<4d", 0, 0, 0, 0)
        )

    records = []
    offsets = []
    offset_words = 50
    for index, (_, _, x, y) in enumerate(points, 1):
        content = struct.pack("<idd", 1, x, y)
        records.append(struct.pack(">2i", index, len(content) // 2) + content)
        offsets.append((offset_words, len(content) // 2))
        offset_words += 4 + len(content) // 2

    shp = header(offset_words) + b"".join(records)
    stem.with_suffix(".shp").write_bytes(shp)

    shx_length = 50 + 4 * len(points)
    shx = header(shx_length) + b"".join(struct.pack(">2i", *item) for item in offsets)
    stem.with_suffix(".shx").write_bytes(shx)

    fields = [("ID", "C", 8, 0), ("DEMANDA", "N", 8, 0)]
    header_len = 32 + 32 * len(fields) + 1
    record_len = 1 + sum(field[2] for field in fields)
    now = date.today()
    dbf_header = struct.pack(
        "<BBBBIHH20x",
        3,
        now.year - 1900,
        now.month,
        now.day,
        len(points),
        header_len,
        record_len,
    )
    descriptors = b""
    for name, kind, length, decimals in fields:
        descriptors += (
            name.encode("ascii").ljust(11, b"\x00")
            + kind.encode("ascii")
            + b"\x00" * 4
            + bytes([length, decimals])
            + b"\x00" * 14
        )
    dbf_records = b"".join(
        b" " + item[0].encode("ascii").ljust(8) + str(item[1]).encode("ascii").rjust(8)
        for item in points
    )
    stem.with_suffix(".dbf").write_bytes(dbf_header + descriptors + b"\r" + dbf_records + b"\x1a")
    stem.with_suffix(".prj").write_text(
        'GEOGCS["WGS 84",DATUM["WGS_1984",SPHEROID["WGS 84",6378137,'
        '298.257223563]],PRIMEM["Greenwich",0],UNIT["degree",0.0174532925199433]]',
        encoding="ascii",
    )
    stem.with_suffix(".cpg").write_text("UTF-8", encoding="ascii")


def write_pdf(path: Path):
    c = canvas.Canvas(str(path), pagesize=letter)
    c.setTitle("Modelo relacional de operaciones")
    c.setFont("Helvetica-Bold", 18)
    c.drawString(54, 740, "Modelo relacional de operaciones")
    c.setFont("Helvetica", 11)
    lines = [
        "CLIENTES (id_cliente PK, nombre, segmento)",
        "PEDIDOS (id_pedido PK, id_cliente FK, fecha, total_declarado)",
        "LINEAS_PEDIDO (id_linea PK, id_pedido FK, id_producto FK, cantidad, precio)",
        "PRODUCTOS (id_producto PK, descripcion, familia)",
        "",
        "Cardinalidades:",
        "CLIENTES 1 ---- N PEDIDOS",
        "PEDIDOS 1 ---- N LINEAS_PEDIDO",
        "PRODUCTOS 1 ---- N LINEAS_PEDIDO",
        "",
        "Control central: agregar lineas al nivel pedido antes de comparar totales.",
    ]
    y = 700
    for line in lines:
        c.drawString(66, y, line)
        y -= 24
    c.save()


def create_sqlite(path: Path):
    if path.exists():
        path.unlink()
    con = sqlite3.connect(path)
    con.executescript(
        """
        PRAGMA foreign_keys=ON;
        CREATE TABLE clientes (
          id_cliente TEXT PRIMARY KEY,
          nombre TEXT NOT NULL,
          segmento TEXT NOT NULL
        );
        CREATE TABLE productos (
          id_producto TEXT PRIMARY KEY,
          descripcion TEXT NOT NULL,
          familia TEXT NOT NULL
        );
        CREATE TABLE pedidos (
          id_pedido TEXT PRIMARY KEY,
          id_cliente TEXT NOT NULL,
          fecha TEXT NOT NULL,
          total_declarado REAL NOT NULL
        );
        CREATE TABLE lineas_pedido (
          id_linea INTEGER PRIMARY KEY,
          id_pedido TEXT NOT NULL REFERENCES pedidos(id_pedido),
          id_producto TEXT NOT NULL REFERENCES productos(id_producto),
          cantidad INTEGER NOT NULL CHECK(cantidad > 0),
          precio REAL NOT NULL CHECK(precio >= 0)
        );
        """
    )
    con.executemany("INSERT INTO clientes VALUES(?,?,?)", [
        ("C1", "Acero del Llano", "Industrial"),
        ("C2", "Textiles Oriente", "Industrial"),
        ("C3", "Alimentos Meta", "Distribuidor"),
    ])
    con.executemany("INSERT INTO productos VALUES(?,?,?)", [
        ("A10", "Empaque A", "Empaques"),
        ("B04", "Insumo B", "Insumos"),
        ("C12", "Componente C", "Componentes"),
    ])
    con.executemany("INSERT INTO pedidos VALUES(?,?,?,?)", [
        ("P1", "C1", "2026-07-20", 100000),
        ("P2", "C2", "2026-07-21", 160000),
        ("P3", "C9", "2026-07-21", 80000),
    ])
    con.executemany("INSERT INTO lineas_pedido VALUES(?,?,?,?,?)", [
        (1, "P1", "A10", 2, 25000),
        (2, "P1", "B04", 1, 50000),
        (3, "P2", "A10", 4, 25000),
        (4, "P2", "C12", 2, 30000),
        (5, "P3", "B04", 2, 40000),
    ])
    con.commit()
    con.close()


def zip_files(path: Path, files: dict[str, str | bytes]):
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as archive:
        for name, content in files.items():
            archive.writestr(name, content)


def main():
    DATA.mkdir(parents=True, exist_ok=True)
    write_xlsx(DATA / "s01_diccionario_base.xlsx", {
        "Diccionario": [
            ["variable", "definicion", "unidad", "fuente", "frecuencia", "responsable"],
            ["id_orden", "Identificador único de orden", "No aplica", "TMS", "Por evento", "Logística"],
            ["fecha_prometida", "Fecha acordada con cliente", "Fecha-hora", "ERP", "Por orden", "Servicio"],
        ]
    })
    write_xlsx(DATA / "s02_diccionario_datos.xlsx", {
        "Variables": [
            ["variable", "tipo_software", "escala", "dominio_unidad", "nulo"],
            ["codigo_orden", "texto", "nominal", "cinco caracteres", "no"],
            ["severidad", "factor ordenado", "ordinal", "baja|media|alta", "no"],
            ["cantidad", "decimal", "razón", "unidades >= 0", "sí"],
            ["geometria", "geometry", "espacial", "EPSG:4326", "no"],
        ]
    })
    write_xlsx(DATA / "s04_tabla_decision.xlsx", {
        "Reglas": [
            ["prioridad", "condicion", "salida", "caso_frontera"],
            [1, "defecto_critico = verdadero", "inspeccion_total", "no aplica"],
            [2, "reincidencia >= 2", "muestreo_reforzado", "incluye igualdad"],
            [3, "tasa_defecto > 0.03", "muestreo_normal", "excluye igualdad"],
        ],
        "Pruebas": [
            ["caso", "defecto_critico", "reincidencia", "tasa_defecto", "esperado"],
            ["A", True, 0, 0.01, "inspeccion_total"],
            ["B", False, 2, 0.02, "muestreo_reforzado"],
            ["C", False, 0, 0.03, "liberacion"],
        ],
    })
    write_xlsx(DATA / "s06_operacion_multihoja.xlsx", {
        "Produccion": [
            ["Reporte de producción", None, None, None],
            ["Actualizado", "2026-07-22", None, None],
            ["lote", "fecha", "cantidad", "tiempo_ciclo_h"],
            ["L001", datetime(2026, 7, 20), 120, 8.4],
            ["L002", datetime(2026, 7, 21), 95, 9.1],
            ["L003", datetime(2026, 7, 22), 130, 7.8],
        ],
        "Calidad": [
            ["Reporte de calidad", None, None],
            ["Actualizado", "2026-07-22", None],
            ["lote", "inspeccionados", "defectos"],
            ["L001", 120, 3],
            ["L002", 95, 7],
            ["L004", 80, 2],
        ],
    })
    write_xlsx(DATA / "s09_reglas_calidad.xlsx", {
        "Reglas": [
            ["regla", "dimension", "severidad", "accion"],
            ["id_evento único", "unicidad", "alta", "cuarentena"],
            ["fecha_fin >= fecha_inicio", "consistencia", "alta", "cuarentena"],
            ["cantidad >= 0", "validez", "alta", "cuarentena"],
            ["causa no nula", "completitud", "media", "advertencia"],
        ]
    })

    zip_files(DATA / "s05_proyecto_reproducible.zip", {
        "README.md": "# Proyecto de práctica\n\nEjecute desde la raíz y registre dependencias.",
        "data/raw/pedidos.csv": "id_pedido,fecha,valor\n001,2026-07-20,12000\n002,2026-07-21,15000\n",
        "src/reporte.py": "from pathlib import Path\nROOT=Path(__file__).resolve().parents[1]\nprint(ROOT/'data'/'raw'/'pedidos.csv')\n",
        "logs/.gitkeep": "",
        "reports/.gitkeep": "",
    })
    zip_files(DATA / "s07_api_paginas.zip", {
        "pagina_1.json": json.dumps({"count": 5, "next": "pagina_2.json", "results": [{"id": 1}, {"id": 2}]}, indent=2),
        "pagina_2.json": json.dumps({"count": 5, "next": "pagina_3.json", "results": [{"id": 3}, {"id": 4}]}, indent=2),
        "pagina_3.json": json.dumps({"count": 5, "next": None, "results": [{"id": 5}]}, indent=2),
    })

    shape_dir = ROOT / "tmp_shape"
    shape_dir.mkdir(exist_ok=True)
    write_point_shapefile(shape_dir / "clientes")
    with zipfile.ZipFile(DATA / "s08_capas_shapefile.zip", "w", zipfile.ZIP_DEFLATED) as archive:
        for item in shape_dir.iterdir():
            archive.write(item, item.name)

    create_sqlite(DATA / "s10_operaciones.db")
    write_pdf(DATA / "s10_modelo_relacional.pdf")

    zip_files(DATA / "s11_lotes_etl.zip", {
        "lotes/norte_julio.csv": "id_orden,fecha,sede,valor\nN001,2026-07-20,Norte,12000\nN002,2026-07-21,Norte,15000\n",
        "lotes/centro_julio.csv": "id_orden,fecha,sede,monto_total\nC001,2026-07-20,Centro,18000\nC002,2026-07-21,Centro,9000\n",
        "lotes/sur_julio.csv": "fecha,sede,valor\n2026-07-20,Sur,11000\n",
        "lotes/norte_reproceso.csv": "id_orden,fecha,sede,valor\nN001,2026-07-20,Norte,12000\n",
        "README.md": "# Lotes ETL\n\nValide esquema, aplique alias permitido y pruebe idempotencia.",
    })
    zip_files(DATA / "s12_plantilla_proyecto.zip", {
        "README.md": "# Proyecto integrador\n\nDefina pregunta, unidad de análisis, fuentes, controles y decisión.",
        "data/raw/.gitkeep": "",
        "data/processed/.gitkeep": "",
        "src/README.md": "Incluya scripts Python y R con rutas relativas.",
        "reports/estructura.md": "# Informe\n\n1. Resumen ejecutivo\n2. Método\n3. Calidad\n4. Evidencia\n5. Limitaciones\n6. Recomendación\n",
        "rubrica.csv": "criterio,peso\nformulacion,20\ncalidad_y_trazabilidad,20\ncodigo_reproducible,20\nanalisis_e_interpretacion,25\ncomunicacion,15\n",
    })
    print(f"Assets generated in {DATA}")


if __name__ == "__main__":
    main()
