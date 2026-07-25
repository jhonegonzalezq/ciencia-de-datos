import React, { useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CheckCircle2, Database } from "lucide-react";

const COLORS = ["#1463ff", "#00a184", "#f2a900", "#d83a52", "#6f4bd8"];

function LabFrame({ children, insight }) {
  return (
    <div className="lab-frame">
      {children}
      <div className="lab-insight"><CheckCircle2 size={20} /><p>{insight}</p></div>
    </div>
  );
}

function Week1Lab() {
  const cases = {
    Logística: {
      decision: "Priorizar órdenes antes del despacho",
      unit: "Orden de despacho",
      evidence: "Distancia, ventana, carga, transportador y congestión",
      metric: "Entregas tardías y costo por viaje",
    },
    Producción: {
      decision: "Asignar capacidad entre líneas",
      unit: "Lote terminado",
      evidence: "Inicio, fin, producto, línea, turno y paradas",
      metric: "Tiempo de ciclo P75 y producción perdida",
    },
    Calidad: {
      decision: "Definir intensidad de inspección",
      unit: "Lote recibido",
      evidence: "Proveedor, defecto, severidad, cantidad y reincidencia",
      metric: "Defectos no detectados y costo de inspección",
    },
  };
  const [area, setArea] = useState("Logística");
  const item = cases[area];
  return (
    <LabFrame insight={`Una pregunta defendible conecta ${item.unit.toLowerCase()} con una decisión y dos criterios: desempeño y restricción.`}>
      <div className="segmented">
        {Object.keys(cases).map((name) => <button className={area === name ? "active" : ""} onClick={() => setArea(name)} key={name}>{name}</button>)}
      </div>
      <div className="canvas-grid four">
        <div><span>Decisión</span><strong>{item.decision}</strong></div>
        <div><span>Unidad</span><strong>{item.unit}</strong></div>
        <div><span>Evidencia</span><strong>{item.evidence}</strong></div>
        <div><span>Criterio</span><strong>{item.metric}</strong></div>
      </div>
    </LabFrame>
  );
}

function Week2Lab() {
  const variables = [
    { name: "Código de máquina", software: "Texto", scale: "Nominal", valid: "Conteo, unión, duplicados", invalid: "Promedio" },
    { name: "Severidad", software: "Categoría ordenada", scale: "Ordinal", valid: "Orden, mediana, frecuencia", invalid: "Diferencia exacta" },
    { name: "Tiempo de ciclo", software: "Decimal", scale: "Razón", valid: "Promedio, tasa, proporción", invalid: "Ninguna si la unidad es válida" },
    { name: "Fecha de entrega", software: "Fecha-hora", scale: "Intervalo", valid: "Diferencia y orden", invalid: "Suma de fechas" },
    { name: "Zona GeoJSON", software: "Geometría", scale: "Espacial", valid: "Contención, área, intersección", invalid: "Área sin CRS métrico" },
  ];
  const [selected, setSelected] = useState(0);
  const variable = variables[selected];
  return (
    <LabFrame insight={`${variable.name}: ${variable.software} y escala ${variable.scale}. El tipo se justifica por operaciones válidas, no por la apariencia del valor.`}>
      <div className="lab-two">
        <div className="variable-list">{variables.map((v, i) => <button className={i === selected ? "active" : ""} onClick={() => setSelected(i)} key={v.name}>{v.name}</button>)}</div>
        <div className="type-card">
          <span>Tipo computacional</span><strong>{variable.software}</strong>
          <span>Escala o estructura</span><strong>{variable.scale}</strong>
          <span>Operaciones válidas</span><p>{variable.valid}</p>
          <span>Operación riesgosa</span><p>{variable.invalid}</p>
        </div>
      </div>
    </LabFrame>
  );
}

function Week3Lab() {
  const [homogeneous, setHomogeneous] = useState(true);
  const [dimensions, setDimensions] = useState("dos");
  const [access, setAccess] = useState("posición");
  const result = homogeneous
    ? dimensions === "dos" ? "Matriz" : "Vector"
    : access === "clave" ? "Diccionario / lista nombrada" : "Lista";
  return (
    <LabFrame insight={`La combinación seleccionada sugiere ${result}. Para análisis tabular, añade llaves y convierte a data frame cuando la unidad por fila sea estable.`}>
      <div className="control-row">
        <label><span>¿Valores homogéneos?</span><input type="checkbox" checked={homogeneous} onChange={(e) => setHomogeneous(e.target.checked)} /></label>
        <label><span>Forma</span><select value={dimensions} onChange={(e) => setDimensions(e.target.value)}><option value="una">Una dimensión</option><option value="dos">Dos dimensiones</option></select></label>
        <label><span>Acceso principal</span><select value={access} onChange={(e) => setAccess(e.target.value)}><option value="posición">Posición</option><option value="clave">Clave</option></select></label>
      </div>
      <div className="structure-result"><Database size={40} /><div><span>Estructura sugerida</span><strong>{result}</strong></div></div>
    </LabFrame>
  );
}

function Week4Lab() {
  const [demand, setDemand] = useState(25);
  const [lead, setLead] = useState(6);
  const [safety, setSafety] = useState(40);
  const [stock, setStock] = useState(180);
  const reorder = demand * lead + safety;
  const data = [{ name: "Inventario", valor: stock }, { name: "Reorden", valor: reorder }];
  return (
    <LabFrame insight={stock <= reorder ? `Se debe ordenar: el inventario está ${reorder - stock} unidades por debajo o en el límite.` : `No se activa la orden: existe un margen de ${stock - reorder} unidades sobre el punto de reorden.`}>
      <div className="slider-grid">
        {[["Demanda diaria", demand, setDemand, 1, 60], ["Plazo (días)", lead, setLead, 1, 15], ["Stock de seguridad", safety, setSafety, 0, 100], ["Inventario", stock, setStock, 0, 400]].map(([label, value, setter, min, max]) => (
          <label key={label}><span>{label}<strong>{value}</strong></span><input type="range" min={min} max={max} value={value} onChange={(e) => setter(Number(e.target.value))} /></label>
        ))}
      </div>
      <div className="chart-box">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={data}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="valor" radius={[4,4,0,0]}>{data.map((_, i) => <Cell fill={i === 0 ? "#1463ff" : "#f2a900"} key={i} />)}<LabelList dataKey="valor" position="top" /></Bar></BarChart>
        </ResponsiveContainer>
      </div>
    </LabFrame>
  );
}

function Week5Lab() {
  const practices = [
    ["Datos originales separados", 20],
    ["Rutas relativas", 20],
    ["Dependencias bloqueadas", 20],
    ["Ejecución limpia", 20],
    ["Bitácora de parámetros", 20],
  ];
  const [selected, setSelected] = useState([true, false, false, false, false]);
  const score = practices.reduce((sum, [, value], i) => sum + (selected[i] ? value : 0), 0);
  const chart = [{ name: "Reproducible", value: score }, { name: "Riesgo", value: 100 - score }];
  return (
    <LabFrame insight={score >= 80 ? "El proyecto tiene controles suficientes para una prueba en otra máquina." : "La reproducibilidad es incompleta: activa prácticas y ejecuta desde un entorno limpio."}>
      <div className="lab-two">
        <div className="check-list">{practices.map(([name], i) => <label key={name}><input type="checkbox" checked={selected[i]} onChange={() => setSelected(selected.map((v,j) => j === i ? !v : v))} /><span>{name}</span></label>)}</div>
        <div className="donut"><ResponsiveContainer width="100%" height={240}><PieChart><Pie data={chart} dataKey="value" innerRadius={65} outerRadius={90} startAngle={90} endAngle={-270}>{chart.map((_, i) => <Cell fill={i === 0 ? "#00a184" : "#e3e9f2"} key={i} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer><strong>{score}%</strong></div>
      </div>
    </LabFrame>
  );
}

function parseDelimited(text, delimiter, headerIndex, missing) {
  const rows = text.trim().split("\n").map((line) => line.split(delimiter));
  const header = rows[headerIndex] || [];
  return rows.slice(headerIndex + 1).map((row) =>
    Object.fromEntries(header.map((key, i) => [key, row[i] === missing ? "∅" : row[i]]))
  );
}

function Week6Lab() {
  const sample = "Reporte mensual\nActualizado:2026-07-20\nid;fecha;cantidad;valor\n001;20/07/2026;12;12500,50\n002;21/07/2026;SIN DATO;8300,00";
  const [delimiter, setDelimiter] = useState(";");
  const [header, setHeader] = useState(2);
  const [missing, setMissing] = useState("SIN DATO");
  const parsed = useMemo(() => parseDelimited(sample, delimiter, header, missing), [delimiter, header, missing]);
  const columns = parsed[0] ? Object.keys(parsed[0]) : [];
  return (
    <LabFrame insight={columns.length === 4 ? "La importación coincide con el contrato de cuatro columnas. Aún falta convertir fecha, cantidad y valor." : `El esquema es incorrecto: se interpretaron ${columns.length} columnas.`}>
      <div className="control-row">
        <label><span>Delimitador</span><select value={delimiter} onChange={(e) => setDelimiter(e.target.value)}><option value=";">Punto y coma</option><option value=",">Coma</option><option value="\t">Tabulador</option></select></label>
        <label><span>Fila de encabezado</span><input type="number" min="0" max="3" value={header} onChange={(e) => setHeader(Number(e.target.value))} /></label>
        <label><span>Marca de ausente</span><input value={missing} onChange={(e) => setMissing(e.target.value)} /></label>
      </div>
      <div className="preview-table">
        <table><thead><tr>{columns.map((c) => <th key={c}>{c || "(vacío)"}</th>)}</tr></thead><tbody>{parsed.slice(0,3).map((row,i) => <tr key={i}>{columns.map((c) => <td key={c}>{row[c]}</td>)}</tr>)}</tbody></table>
      </div>
    </LabFrame>
  );
}

function Week7Lab() {
  const document = {
    id_orden: "O-104",
    transportador: "Andino",
    origen: { ciudad: "Villavicencio", bodega: "B-2" },
    eventos: [
      { fecha: "08:00", tipo: "despacho" },
      { fecha: "10:25", tipo: "en_ruta" },
      { fecha: "13:40", tipo: "entrega" },
    ],
  };
  const [path, setPath] = useState("eventos");
  const rows = path === "eventos" ? document.eventos.map((e) => ({ ...e, id_orden: document.id_orden, transportador: document.transportador })) : [{ ...document.origen, id_orden: document.id_orden }];
  return (
    <LabFrame insight={`La ruta ${path} produce ${rows.length} fila(s). La unidad de análisis es ${path === "eventos" ? "evento" : "origen de orden"}.`}>
      <div className="lab-two">
        <pre className="json-view">{JSON.stringify(document, null, 2)}</pre>
        <div>
          <div className="segmented"><button className={path === "eventos" ? "active" : ""} onClick={() => setPath("eventos")}>eventos[]</button><button className={path === "origen" ? "active" : ""} onClick={() => setPath("origen")}>origen</button></div>
          <div className="preview-table"><table><thead><tr>{Object.keys(rows[0]).map((key) => <th key={key}>{key}</th>)}</tr></thead><tbody>{rows.map((row,i) => <tr key={i}>{Object.values(row).map((v,j) => <td key={j}>{v}</td>)}</tr>)}</tbody></table></div>
        </div>
      </div>
    </LabFrame>
  );
}

function Week8Lab() {
  const clients = [
    { id:"C1", x:110, y:80, demand:20 }, { id:"C2", x:185, y:120, demand:35 },
    { id:"C3", x:280, y:70, demand:18 }, { id:"C4", x:350, y:150, demand:42 },
    { id:"C5", x:430, y:90, demand:26 }, { id:"C6", x:500, y:175, demand:31 },
  ];
  const [selected, setSelected] = useState("C1");
  const center = clients[0];
  const item = clients.find((c) => c.id === selected);
  const distance = Math.sqrt((item.x-center.x)**2+(item.y-center.y)**2)/10;
  return (
    <LabFrame insight={`${selected} tiene demanda ${item.demand} y una distancia ilustrativa de ${distance.toFixed(1)} km al centro C1. En un estudio real se usaría una red vial.`}>
      <div className="map-lab">
        <svg viewBox="0 0 620 260" role="img" aria-label="Zonas y clientes">
          <path d="M40,30 L300,25 L315,225 L55,235 Z" fill="#dceaff" stroke="#1463ff" strokeWidth="3" />
          <path d="M315,25 L575,45 L560,230 L315,225 Z" fill="#d9f5ed" stroke="#00a184" strokeWidth="3" />
          <text x="60" y="55">Zona occidental</text><text x="410" y="65">Zona oriental</text>
          {clients.map((c) => <g key={c.id} onClick={() => setSelected(c.id)} className="map-point"><circle cx={c.x} cy={c.y} r={c.id === selected ? 13 : 9} fill={c.id === selected ? "#d83a52" : "#132033"} /><text x={c.x+13} y={c.y+5}>{c.id}</text></g>)}
          <line x1={center.x} y1={center.y} x2={item.x} y2={item.y} stroke="#d83a52" strokeDasharray="6 5" strokeWidth="3" />
        </svg>
      </div>
    </LabFrame>
  );
}

function Week9Lab() {
  const [removeDuplicates, setRemoveDuplicates] = useState(false);
  const [quarantineInvalid, setQuarantineInvalid] = useState(false);
  const [imputeMissing, setImputeMissing] = useState(false);
  const rows = 100 - (removeDuplicates ? 5 : 0) - (quarantineInvalid ? 4 : 0);
  const missing = imputeMissing ? 0 : 12;
  const trace = 100 - (imputeMissing ? 10 : 0) - (removeDuplicates ? 3 : 0);
  const data = [{ metric:"Filas", value:rows }, { metric:"Ausentes", value:missing }, { metric:"Trazabilidad", value:trace }];
  return (
    <LabFrame insight={imputeMissing ? "La imputación elimina ausentes, pero reduce trazabilidad si no se conserva un indicador de valor imputado." : "Los ausentes permanecen visibles; antes de tratarlos debe investigarse su mecanismo."}>
      <div className="control-row">
        <label><span>Deduplicar por llave</span><input type="checkbox" checked={removeDuplicates} onChange={(e)=>setRemoveDuplicates(e.target.checked)} /></label>
        <label><span>Cuarentenar inválidos</span><input type="checkbox" checked={quarantineInvalid} onChange={(e)=>setQuarantineInvalid(e.target.checked)} /></label>
        <label><span>Imputar ausentes</span><input type="checkbox" checked={imputeMissing} onChange={(e)=>setImputeMissing(e.target.checked)} /></label>
      </div>
      <ResponsiveContainer width="100%" height={250}><BarChart data={data}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="metric" /><YAxis domain={[0,100]} /><Tooltip /><Bar dataKey="value" fill="#00a184"><LabelList dataKey="value" position="top" /></Bar></BarChart></ResponsiveContainer>
    </LabFrame>
  );
}

function Week10Lab() {
  const left = [{ id:"P1", cliente:"C1", total:100 },{ id:"P2", cliente:"C2", total:160 },{ id:"P3", cliente:"C9", total:80 }];
  const right = [{ cliente:"C1", nombre:"Acero" },{ cliente:"C2", nombre:"Textil" },{ cliente:"C3", nombre:"Alimentos" }];
  const [type, setType] = useState("LEFT");
  const rows = type === "INNER"
    ? left.filter((p) => right.some((c) => c.cliente === p.cliente)).map((p) => ({...p, nombre:right.find((c)=>c.cliente===p.cliente).nombre}))
    : left.map((p) => ({...p, nombre:right.find((c)=>c.cliente===p.cliente)?.nombre || "SIN COINCIDENCIA"}));
  return (
    <LabFrame insight={type === "INNER" ? "INNER elimina P3 y oculta la referencia inválida C9." : "LEFT conserva P3 y permite auditar la referencia C9 sin correspondencia."}>
      <div className="segmented"><button className={type === "LEFT" ? "active" : ""} onClick={()=>setType("LEFT")}>LEFT JOIN</button><button className={type === "INNER" ? "active" : ""} onClick={()=>setType("INNER")}>INNER JOIN</button></div>
      <div className="preview-table"><table><thead><tr><th>Pedido</th><th>Cliente</th><th>Nombre</th><th>Total</th></tr></thead><tbody>{rows.map((r)=><tr key={r.id}><td>{r.id}</td><td>{r.cliente}</td><td>{r.nombre}</td><td>{r.total}</td></tr>)}</tbody></table></div>
    </LabFrame>
  );
}

function Week11Lab() {
  const [validate, setValidate] = useState(true);
  const [deduplicate, setDeduplicate] = useState(true);
  const [publish, setPublish] = useState(true);
  const extracted = 1000;
  const quarantined = validate ? 70 : 0;
  const duplicates = deduplicate ? 35 : 0;
  const loaded = publish ? extracted - quarantined - duplicates : 0;
  const stages = [
    {name:"Extraídas", value:extracted},
    {name:"Válidas", value:extracted-quarantined},
    {name:"Únicas", value:extracted-quarantined-duplicates},
    {name:"Cargadas", value:loaded},
  ];
  return (
    <LabFrame insight={publish && validate ? `Reconciliación: ${extracted} = ${loaded} cargadas + ${quarantined} cuarentena + ${duplicates} duplicadas.` : "La publicación sin validación o la salida en cero requiere revisar la política del pipeline."}>
      <div className="control-row">
        <label><span>Validar esquema</span><input type="checkbox" checked={validate} onChange={(e)=>setValidate(e.target.checked)} /></label>
        <label><span>Controlar duplicados</span><input type="checkbox" checked={deduplicate} onChange={(e)=>setDeduplicate(e.target.checked)} /></label>
        <label><span>Publicar salida</span><input type="checkbox" checked={publish} onChange={(e)=>setPublish(e.target.checked)} /></label>
      </div>
      <ResponsiveContainer width="100%" height={250}><LineChart data={stages}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis domain={[0,1100]} /><Tooltip /><Line type="monotone" dataKey="value" stroke="#1463ff" strokeWidth={4}><LabelList dataKey="value" position="top" /></Line></LineChart></ResponsiveContainer>
    </LabFrame>
  );
}

function Week12Lab() {
  const [total, setTotal] = useState(240);
  const [success, setSuccess] = useState(204);
  const [target, setTarget] = useState(95);
  const [cost, setCost] = useState(180000);
  useEffect(() => {
    if (success > total) setSuccess(total);
  }, [success, total]);
  const otif = Math.min(100, success / total * 100);
  const failures = total - success;
  const gap = Math.max(0, Math.ceil(total * target / 100) - success);
  return (
    <LabFrame insight={`OTIF ${otif.toFixed(1)} %. Faltan ${gap} entregas exitosas para alcanzar la meta; los ${failures} incumplimientos representan hasta $${(failures*cost).toLocaleString("es-CO")} de exposición.`}>
      <div className="slider-grid">
        {[["Entregas", total, setTotal, 50, 500], ["Completas y a tiempo", success, setSuccess, 0, total], ["Meta (%)", target, setTarget, 70, 100], ["Costo por incumplimiento", cost, setCost, 50000, 500000]].map(([label,value,setter,min,max])=><label key={label}><span>{label}<strong>{value.toLocaleString("es-CO")}</strong></span><input type="range" min={min} max={max} step={label.includes("Costo") ? 10000 : 1} value={Math.min(value,max)} onChange={(e)=>setter(Number(e.target.value))} /></label>)}
      </div>
      <div className="gauge"><div style={{width:`${otif}%`}}></div><span>OTIF {otif.toFixed(1)} %</span><i style={{left:`${target}%`}}>Meta</i></div>
    </LabFrame>
  );
}

export function WeekLab({ week }) {
  const labs = {
    1: <Week1Lab />, 2: <Week2Lab />, 3: <Week3Lab />, 4: <Week4Lab />,
    5: <Week5Lab />, 6: <Week6Lab />, 7: <Week7Lab />, 8: <Week8Lab />,
    9: <Week9Lab />, 10: <Week10Lab />, 11: <Week11Lab />, 12: <Week12Lab />,
  };
  return labs[week];
}
