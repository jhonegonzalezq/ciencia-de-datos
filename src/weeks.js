export const weeks = [
  {
    number: 1,
    shortTitle: "Ciencia de datos y problema",
    title: "Ciencia de datos y formulación del problema industrial",
    focus: "Pregunta, unidad de análisis y ciclo de trabajo",
    summary: "La primera semana establece el lenguaje profesional del curso: una pregunta analítica debe vincular una decisión, una unidad de análisis, una población, un horizonte temporal y una medida de desempeño.",
    outcome: "Formula un problema de datos industrial delimitando decisión, unidad de análisis, variables, fuentes, responsables y criterio de éxito.",
    theoryTitle: "La arquitectura de una pregunta analítica",
    theory: [
      "La ciencia de datos estudia fenómenos mediante datos y métodos computacionales para producir conocimiento verificable. En una organización, el punto de partida no es el algoritmo, sino una brecha decisional: inventario excesivo, variabilidad del tiempo de ciclo, entregas tardías, defectos, costos logísticos o pérdida de clientes. Una pregunta útil identifica quién decidirá, qué acción podría cambiar y qué evidencia reduciría la incertidumbre.",
      "La unidad de análisis determina qué representa cada fila. Si una tabla mezcla órdenes, líneas de pedido y clientes sin declarar su granularidad, cualquier promedio o conteo puede ser ambiguo. El alcance también exige población, periodo, territorio y exclusiones. Estos elementos permiten comprobar si las fuentes disponibles representan realmente el problema y evitan conclusiones más amplias que los datos.",
      "El ciclo de trabajo conecta comprensión del negocio, adquisición, preparación, exploración, comunicación y operación. Es iterativo: al detectar sesgo de captura, ausencia de una llave o una definición inconsistente, el equipo debe regresar a etapas anteriores. La trazabilidad de esas decisiones es parte del producto analítico."
    ],
    concepts: [
      { tag: "Decisión", name: "Pregunta accionable", explanation: "Describe la incertidumbre que debe reducirse y la acción que podría modificarse con nueva evidencia.", example: "Determinar qué órdenes requieren intervención temprana para proteger la promesa de entrega." },
      { tag: "Granularidad", name: "Unidad de análisis", explanation: "Entidad elemental representada por cada registro. Define el significado de conteos, promedios y relaciones.", example: "Una fila por orden, no una mezcla de orden y producto." },
      { tag: "Cobertura", name: "Población y alcance", explanation: "Delimita periodo, sedes, procesos y casos incluidos o excluidos.", example: "Despachos nacionales de carga seca realizados durante el último trimestre." },
      { tag: "Valor", name: "Criterio de éxito", explanation: "Indicador técnico y operacional usado para juzgar la utilidad del análisis.", example: "Reducir en 8 % las entregas tardías sin aumentar el costo por viaje." }
    ],
    decisions: [
      "Separar la pregunta descriptiva de la decisión que se espera apoyar.",
      "Declarar qué representa una fila antes de unir o resumir tablas.",
      "Establecer una línea base y un costo del error antes de escoger técnicas."
    ],
    errors: [
      "Formular objetivos vagos como «analizar los datos» sin decisión ni métrica.",
      "Usar disponibilidad de columnas como sustituto de relevancia para el problema.",
      "Afirmar causalidad cuando el diseño solo permite describir asociaciones."
    ],
    controls: [
      "Ficha con propietario de la decisión, población, horizonte y exclusiones.",
      "Diccionario preliminar con unidad, fuente y frecuencia de cada variable.",
      "Revisión conjunta con un conocedor del proceso antes de programar."
    ],
    labTitle: "Lienzo de formulación analítica",
    labIntro: "Selecciona un ámbito industrial y observa cómo cambia la pregunta, la unidad de análisis, la evidencia requerida y el criterio de éxito.",
    codeIntro: "El código crea una ficha estructurada del problema y valida que los campos críticos no estén vacíos.",
    python: String.raw`from dataclasses import dataclass, asdict

@dataclass
class ProblemaAnalitico:
    decision: str
    unidad_analisis: str
    poblacion: str
    horizonte: str
    indicador: str

caso = ProblemaAnalitico(
    decision="priorizar órdenes con riesgo de atraso",
    unidad_analisis="orden de despacho",
    poblacion="despachos nacionales de carga seca",
    horizonte="próximas 48 horas",
    indicador="porcentaje de entregas tardías"
)

assert all(asdict(caso).values()), "La ficha está incompleta"
print(asdict(caso))`,
    r: String.raw`library(tibble)

caso <- tibble(
  decision = "priorizar órdenes con riesgo de atraso",
  unidad_analisis = "orden de despacho",
  poblacion = "despachos nacionales de carga seca",
  horizonte = "próximas 48 horas",
  indicador = "porcentaje de entregas tardías"
)

stopifnot(!any(is.na(caso)), !any(caso == ""))
print(caso)`,
    datasetNote: "La ficha contiene doce casos industriales para practicar delimitación de problemas en producción, logística, calidad, abastecimiento, ventas y servicios.",
    datasets: [
      { file: "s01_casos_decision.csv", label: "Casos de decisión", description: "Problemas industriales para formular" },
      { file: "s01_diccionario_base.xlsx", label: "Diccionario preliminar", description: "Plantilla editable en Excel" }
    ],
    solved: [
      {
        title: "Riesgo de incumplimiento en despachos",
        problem: "Una empresa conoce el porcentaje mensual de entregas tardías, pero no sabe qué órdenes intervenir antes de despachar.",
        steps: [
          "Definir la decisión: priorizar revisión de órdenes con mayor riesgo en las próximas 48 horas.",
          "Fijar la unidad de análisis: una orden de despacho; población: carga seca nacional.",
          "Identificar variables disponibles antes de la salida: distancia, transportador, ventana prometida, peso y congestión histórica.",
          "Establecer éxito: disminuir atrasos del 14 % al 10 % sin aumentar más de 2 % el costo por viaje."
        ],
        result: "La pregunta se reformula como «¿qué órdenes programadas para las próximas 48 horas presentan mayor riesgo de incumplir la promesa de entrega?»",
        interpretation: "La nueva formulación puede convertirse en un proceso operativo. El porcentaje mensual original solo describía el problema después de ocurrido.",
        code: "ficha.query(\"unidad_analisis == 'orden de despacho'\")"
      },
      {
        title: "Variabilidad del tiempo de ciclo",
        problem: "La gerencia solicita «usar ciencia de datos para mejorar la planta», sin especificar proceso ni indicador.",
        steps: [
          "Vincular la solicitud con la decisión de asignar capacidad entre dos líneas.",
          "Elegir una fila por lote terminado y un horizonte de ocho semanas.",
          "Definir tiempo de ciclo como fecha-hora fin menos fecha-hora inicio.",
          "Excluir lotes piloto y documentar paradas planificadas."
        ],
        result: "Se obtiene una pregunta medible sobre factores asociados con lotes cuyo tiempo de ciclo supera el percentil 75.",
        interpretation: "La exclusión y la fórmula evitan comparar lotes no equivalentes. La asociación servirá para priorizar investigación, no para atribuir causalidad.",
        code: "lotes.assign(ciclo_h=(lotes.fin-lotes.inicio).dt.total_seconds()/3600)"
      },
      {
        title: "Abandono de clientes industriales",
        problem: "Ventas quiere identificar clientes que «probablemente se irán», pero los contratos y pedidos están en niveles distintos.",
        steps: [
          "Definir abandono como ausencia de compra durante 120 días después de la fecha esperada.",
          "Consolidar una fila por cliente y fecha de corte.",
          "Calcular recencia, frecuencia, valor y número de reclamos antes de la fecha de corte.",
          "Separar clientes nuevos sin historia suficiente."
        ],
        result: "La unidad queda definida como cliente-fecha de corte y la variable objetivo evita usar información futura.",
        interpretation: "La fecha de corte es indispensable para prevenir fuga de información y simular el momento real de la decisión.",
        code: "base = pedidos[pedidos.fecha <= fecha_corte].groupby('cliente').agg(...)"
      }
    ],
    challenges: [
      { title: "Capacidad hospitalaria", prompt: "Formula un problema para asignar capacidad de atención usando registros de llegada y servicio. Declara decisión, unidad, población, horizonte y métrica.", criteria: ["decisión", "unidad", "población", "horizonte", "métrica"], rubric: ["La decisión es ejecutable.", "Cada fila tiene significado inequívoco.", "El criterio de éxito combina desempeño y restricción."] },
      { title: "Calidad de proveedores", prompt: "Convierte una solicitud genérica de evaluación de proveedores en una pregunta analítica sin mezclar órdenes, lotes e inspecciones.", criteria: ["proveedor", "lote", "inspección", "granularidad", "costo"], rubric: ["Distingue niveles de datos.", "Define exclusiones.", "Explica el costo de una clasificación errónea."] },
      { title: "Eficiencia energética", prompt: "Diseña una ficha para analizar consumo energético por turno controlando volumen producido y mezcla de producto.", criteria: ["turno", "energía", "volumen", "mezcla", "línea base"], rubric: ["Normaliza el consumo.", "Define periodo comparable.", "Evita confundir asociación con causa."] }
    ],
    quiz: [
      { question: "¿Qué define principalmente la unidad de análisis?", options: ["El software elegido", "Lo que representa cada fila", "El número de gráficos", "La precisión decimal"], answer: 1, feedback: "La unidad de análisis fija el significado de cada registro y condiciona todas las agregaciones." },
      { question: "¿Cuál pregunta es más accionable?", options: ["¿Qué dicen los datos?", "¿Cómo usar IA?", "¿Qué órdenes de mañana requieren revisión para evitar atraso?", "¿Cuál es el promedio general?"], answer: 2, feedback: "Incluye entidad, horizonte y decisión operacional." },
      { question: "¿Cuándo puede afirmarse causalidad?", options: ["Siempre que exista correlación", "Cuando el gráfico sea claro", "Cuando el diseño y los supuestos permiten identificar un efecto", "Cuando haya muchas filas"], answer: 2, feedback: "La causalidad depende del diseño de identificación, no del tamaño o apariencia del análisis." }
    ]
  },
  {
    number: 7,
    shortTitle: "JSON y API",
    title: "Datos JSON, eventos y consumo de API",
    focus: "Objetos, arreglos, normalización y paginación",
    summary: "JSON permite intercambiar datos semiestructurados entre sistemas. Esta semana enseña a inspeccionar jerarquías, normalizar registros y controlar respuestas de una API.",
    outcome: "Lee y normaliza JSON anidado, conserva llaves y metadatos, y diseña una extracción de API con paginación, validación y manejo de errores.",
    theoryTitle: "De la jerarquía a una tabla analítica",
    theory: [
      "JSON organiza la información mediante objetos, arreglos y valores escalares. Dos registros pueden no tener exactamente las mismas claves. Antes de convertirlo a tabla es necesario identificar la ruta de los registros repetidos, los metadatos del objeto padre y la unidad de análisis resultante.",
      "Normalizar significa expandir estructuras anidadas en columnas y filas. Si una orden tiene diez eventos, la tabla de eventos tendrá diez filas y repetirá la llave de la orden. Esa repetición es correcta si la nueva unidad es evento, pero causará doble conteo si luego se suma el valor total de la orden sin reagrupar.",
      "Una API agrega protocolo: URL, parámetros, autenticación, estado HTTP, paginación y límites de solicitudes. Un extractor responsable valida el código de respuesta, registra la fecha de consulta, conserva el JSON original y evita asumir que una sola página contiene todos los datos."
    ],
    concepts: [
      { tag: "Jerarquía", name: "Objeto y arreglo", explanation: "El objeto asocia claves con valores; el arreglo conserva una secuencia de elementos.", example: "Una orden es objeto y sus novedades forman un arreglo." },
      { tag: "Transformación", name: "Normalización", explanation: "Convierte registros anidados a una estructura tabular conservando metadatos.", example: "Una fila por evento con id de orden y transportador." },
      { tag: "Servicio", name: "Estado y paginación", explanation: "Una API comunica éxito o error y puede dividir la respuesta en páginas.", example: "Solicitar páginas hasta que next sea nulo." },
      { tag: "Gobierno", name: "Respuesta original", explanation: "El JSON sin transformar se conserva para auditoría y reprocesamiento.", example: "Guardar respuesta con marca de tiempo y hash." }
    ],
    decisions: ["Definir record_path y campos meta antes de normalizar.", "Separar descarga, almacenamiento raw y transformación.", "Implementar reintentos solo para errores transitorios."],
    errors: ["Convertir listas a texto y perder estructura.", "Duplicar totales del padre después de expandir hijos.", "Ignorar paginación o errores HTTP."],
    controls: ["Validar esquema mínimo por registro.", "Comparar número de objetos descargados con metadatos de la API.", "Registrar URL, parámetros, página y fecha de extracción."],
    labTitle: "Explorador de JSON anidado",
    labIntro: "Selecciona una ruta del documento y observa cómo cambian filas, columnas, metadatos y riesgo de duplicación.",
    codeIntro: "Los ejemplos cargan un archivo JSON anidado, expanden eventos y presentan el patrón seguro para consumir una API paginada.",
    python: String.raw`import json
import pandas as pd
import requests

with open("s07_eventos_logisticos.json", encoding="utf-8") as f:
    ordenes = json.load(f)["ordenes"]

eventos = pd.json_normalize(
    ordenes,
    record_path="eventos",
    meta=["id_orden", "transportador", ["origen", "ciudad"]],
    errors="ignore"
)
eventos["fecha"] = pd.to_datetime(eventos["fecha"], utc=True)

def obtener_paginas(url, params):
    salida, pagina = [], 1
    while True:
        respuesta = requests.get(url, params={**params, "page": pagina}, timeout=30)
        respuesta.raise_for_status()
        cuerpo = respuesta.json()
        salida.extend(cuerpo["results"])
        if not cuerpo.get("next"):
            return salida
        pagina += 1`,
    r: String.raw`library(jsonlite)
library(httr2)
library(dplyr)
library(tidyr)

doc <- fromJSON("s07_eventos_logisticos.json",
                simplifyDataFrame = FALSE)

eventos <- lapply(doc$ordenes, function(orden) {
  bind_rows(orden$eventos) |>
    mutate(
      id_orden = orden$id_orden,
      transportador = orden$transportador,
      ciudad_origen = orden$origen$ciudad
    )
}) |> bind_rows()

eventos <- eventos |>
  mutate(fecha = as.POSIXct(fecha, tz = "UTC"))
print(eventos)`,
    datasetNote: "El archivo contiene órdenes con objetos de origen y arreglos de eventos; también se incluye una respuesta paginada simulada para practicar extracción sin depender de credenciales.",
    datasets: [
      { file: "s07_eventos_logisticos.json", label: "Eventos logísticos JSON", description: "Órdenes, origen y eventos anidados" },
      { file: "s07_api_paginas.zip", label: "API paginada simulada", description: "Tres respuestas JSON enlazadas" }
    ],
    solved: [
      { title: "Normalización de eventos de entrega", problem: "Cada orden contiene datos generales y una lista variable de eventos.", steps: ["Identificar orden como padre y evento como registro repetido.", "Usar eventos como record_path.", "Conservar id_orden y transportador como meta.", "Convertir fecha y ordenar la secuencia."], result: "Se obtienen 18 eventos para 6 órdenes, con trazabilidad al padre.", interpretation: "El número de filas aumenta porque la unidad cambia a evento; no representa duplicación errónea.", code: "pd.json_normalize(ordenes, record_path='eventos', meta=['id_orden'])" },
      { title: "Total duplicado después de expandir", problem: "El valor total de la orden se repite en cada evento y su suma se triplica.", steps: ["Reconocer que valor_orden pertenece al nivel orden.", "No sumar después de expandir.", "Crear tabla separada de órdenes.", "Unir solo cuando el análisis lo requiera."], result: "El total correcto se calcula una vez por id_orden.", interpretation: "Las medidas no son aditivas en cualquier granularidad.", code: "total = eventos.drop_duplicates('id_orden')['valor_orden'].sum()" },
      { title: "Extracción con tres páginas", problem: "La API entrega 100 registros por página y la primera respuesta indica que existe una siguiente.", steps: ["Comprobar estado 200.", "Agregar results a una lista.", "Seguir next hasta nulo.", "Validar total contra count."], result: "Se recuperan 245 registros y el conteo coincide con el metadato.", interpretation: "Leer solo la primera página habría omitido 145 registros sin error de sintaxis.", code: "while url:\n    body=requests.get(url).json(); rows += body['results']; url=body['next']" }
    ],
    challenges: [
      { title: "Trazabilidad de temperatura", prompt: "Normaliza sensores anidados por envío y calcula el número de lecturas fuera de rango sin duplicar el valor del envío.", criteria: ["envío", "lectura", "normalización", "rango", "duplicación"], rubric: ["Declara nueva unidad.", "Conserva llave del padre.", "Separa medidas de niveles distintos."] },
      { title: "Contrato de API", prompt: "Diseña un extractor que controle timeout, estado, paginación, fecha de consulta y esquema mínimo.", criteria: ["timeout", "estado", "paginación", "fecha", "esquema"], rubric: ["Distingue errores transitorios.", "Registra parámetros.", "Conserva respuesta raw."] },
      { title: "JSON a modelo relacional", prompt: "Propón tablas para órdenes, eventos y novedades a partir del archivo descargable.", criteria: ["orden", "evento", "novedad", "llave", "cardinalidad"], rubric: ["Define PK y FK.", "Evita grupos repetidos.", "Explica cardinalidad."] }
    ],
    quiz: [
      { question: "¿Qué ocurre al expandir un arreglo de eventos?", options: ["Cada orden conserva una sola fila", "Se crea una fila por evento", "Se eliminan llaves", "Se vuelve una matriz"], answer: 1, feedback: "La unidad de análisis pasa al elemento repetido." },
      { question: "¿Qué indica un estado HTTP 404?", options: ["Éxito", "Recurso no encontrado", "Paginación completa", "Esquema válido"], answer: 1, feedback: "La respuesta debe manejarse como error, no como conjunto vacío válido." },
      { question: "¿Por qué conservar el JSON original?", options: ["Para ocupar espacio", "Para auditar y reprocesar", "Para evitar llaves", "Para reemplazar el diccionario"], answer: 1, feedback: "La capa raw protege la evidencia recibida." }
    ]
  },
  {
    number: 8,
    shortTitle: "Datos geoespaciales",
    title: "Lectura y análisis de datos geoespaciales",
    focus: "GeoJSON, shapefile, CRS, uniones espaciales y distancias",
    summary: "Los procesos industriales ocurren en el territorio. Esta semana incorpora puntos, líneas y polígonos para estudiar cobertura, accesibilidad, rutas y distribución espacial.",
    outcome: "Carga GeoJSON y shapefile, valida geometrías y CRS, realiza uniones espaciales y calcula distancias o áreas en unidades apropiadas.",
    theoryTitle: "La geometría también es una variable",
    theory: [
      "Un dato geoespacial combina atributos con una geometría: punto, línea o polígono. GeoJSON almacena ambos en texto JSON; un shapefile distribuye la información en varios archivos que deben mantenerse juntos. GeoPackage integra múltiples capas en un solo archivo y evita varias limitaciones históricas del shapefile.",
      "El CRS define cómo se interpretan las coordenadas. EPSG:4326 utiliza grados de longitud y latitud y es adecuado para intercambio y visualización global. Para distancias y áreas se requiere normalmente una proyección cuya unidad sea metro y que sea apropiada para la región de estudio.",
      "Una unión espacial relaciona entidades por posición: clientes dentro de zonas, incidentes cerca de rutas o instalaciones en municipios. La relación espacial debe especificarse, por ejemplo contains, within o intersects. Geometrías inválidas y puntos en el orden latitud-longitud equivocado producen resultados plausibles pero falsos."
    ],
    concepts: [
      { tag: "Geometría", name: "Punto, línea y polígono", explanation: "Representan ubicaciones, trayectorias y áreas.", example: "Cliente, corredor logístico y zona de servicio." },
      { tag: "Formato", name: "GeoJSON y shapefile", explanation: "GeoJSON es texto interoperable; shapefile es un conjunto de archivos con restricciones.", example: "Zonas en .geojson y límites administrativos en .shp." },
      { tag: "Referencia", name: "CRS y proyección", explanation: "Relaciona coordenadas con la Tierra y determina unidades y distorsiones.", example: "Reproyectar antes de calcular kilómetros." },
      { tag: "Relación", name: "Unión espacial", explanation: "Combina capas según predicados geométricos.", example: "Asignar cada cliente al polígono de cobertura que lo contiene." }
    ],
    decisions: ["Usar CRS geográfico para intercambio y proyectado para medición.", "Validar geometrías antes de operaciones espaciales.", "Elegir predicado espacial según el significado del proceso."],
    errors: ["Calcular kilómetros sobre grados.", "Intercambiar latitud y longitud.", "Compartir solo el archivo .shp sin sus archivos asociados."],
    controls: ["Comprobar CRS, límites y geometrías vacías.", "Visualizar una muestra sobre un mapa de referencia.", "Reconciliar clientes asignados, no asignados y asignados múltiples veces."],
    labTitle: "Mapa de cobertura y distancia",
    labIntro: "Activa zonas y clientes, selecciona un centro y compara cobertura nominal con distancia operativa.",
    codeIntro: "Los códigos leen GeoJSON, validan geometrías, reproyectan y asignan puntos a polígonos.",
    python: String.raw`import geopandas as gpd

zonas = gpd.read_file("s08_zonas_servicio.geojson")
clientes = gpd.read_file("s08_clientes.geojson")

assert zonas.crs is not None and clientes.crs is not None
assert zonas.geometry.is_valid.all()

clientes = clientes.to_crs(zonas.crs)
asignados = gpd.sjoin(
    clientes, zonas[["zona", "geometry"]],
    how="left", predicate="within"
)

# Para medir, usar una proyección métrica adecuada al área
clientes_m = clientes.to_crs(9377)
centro_m = clientes_m.loc[[0]]
clientes_m["distancia_km"] = clientes_m.distance(
    centro_m.geometry.iloc[0]
) / 1000`,
    r: String.raw`library(sf)
library(dplyr)

zonas <- st_read("s08_zonas_servicio.geojson", quiet = TRUE)
clientes <- st_read("s08_clientes.geojson", quiet = TRUE)

stopifnot(!is.na(st_crs(zonas)), all(st_is_valid(zonas)))
clientes <- st_transform(clientes, st_crs(zonas))

asignados <- st_join(
  clientes,
  select(zonas, zona),
  join = st_within,
  left = TRUE
)

clientes_m <- st_transform(clientes, 9377)
distancia_km <- st_distance(clientes_m[1,], clientes_m) / 1000
print(asignados)`,
    datasetNote: "Las capas contienen zonas didácticas de servicio y clientes en coordenadas geográficas. La ficha técnica declara CRS, campos y propósito.",
    datasets: [
      { file: "s08_zonas_servicio.geojson", label: "Zonas de servicio", description: "Polígonos con capacidad y nivel de servicio" },
      { file: "s08_clientes.geojson", label: "Clientes georreferenciados", description: "Puntos con demanda y prioridad" },
      { file: "s08_capas_shapefile.zip", label: "Capas shapefile", description: "Conjunto completo para practicar lectura" }
    ],
    solved: [
      { title: "Asignación de clientes a zonas", problem: "Se necesita identificar qué zona contiene cada cliente y detectar puntos fuera de cobertura.", steps: ["Alinear CRS.", "Validar polígonos.", "Aplicar unión con predicate='within'.", "Contar asignados y no asignados."], result: "21 clientes quedan asignados y 3 aparecen fuera de cobertura.", interpretation: "Los no asignados requieren validar coordenadas o revisar diseño territorial.", code: "gpd.sjoin(clientes, zonas, predicate='within', how='left')" },
      { title: "Distancia a centro de distribución", problem: "Se solicita distancia en kilómetros desde clientes a un centro usando coordenadas EPSG:4326.", steps: ["Reconocer que las coordenadas están en grados.", "Reproyectar a CRS métrico.", "Calcular distancia geométrica.", "Convertir metros a kilómetros."], result: "La distancia del cliente C07 es 12,4 km en línea recta.", interpretation: "No es distancia de red vial; debe declararse como aproximación para preselección.", code: "km = clientes.to_crs(9377).distance(centro)/1000" },
      { title: "Área de cobertura disponible", problem: "Un polígono es inválido por autointersección y su área resulta errónea.", steps: ["Evaluar is_valid.", "Identificar causa geométrica.", "Corregir con método documentado.", "Recalcular en proyección métrica."], result: "El área corregida es 38,7 km².", interpretation: "La reparación puede modificar la geometría; debe conservarse la versión original y registrarse el método.", code: "zonas['geometry'] = zonas.make_valid()" }
    ],
    challenges: [
      { title: "Cobertura de recolección", prompt: "Asigna puntos de recolección a zonas y calcula demanda no cubierta.", criteria: ["punto", "polígono", "within", "demanda", "no cubierta"], rubric: ["Alinea CRS.", "Reconciliación completa.", "Interpreta capacidad territorial."] },
      { title: "Accesibilidad logística", prompt: "Compara distancia euclidiana y distancia de red como conceptos para una decisión de ubicación.", criteria: ["euclidiana", "red", "ruta", "aproximación", "decisión"], rubric: ["Explica limitación.", "Define uso de cada medida.", "No presenta línea recta como tiempo de viaje."] },
      { title: "Control geográfico", prompt: "Diseña reglas para detectar coordenadas fuera de Colombia, geometrías vacías y CRS ausente.", criteria: ["rango", "vacío", "CRS", "cuarentena", "trazabilidad"], rubric: ["No elimina sin registro.", "Separa corrección y exclusión.", "Incluye reporte de hallazgos."] }
    ],
    quiz: [
      { question: "¿Qué se requiere antes de calcular distancias en metros?", options: ["Ordenar categorías", "Usar un CRS proyectado apropiado", "Convertir a CSV", "Eliminar identificadores"], answer: 1, feedback: "Las coordenadas deben interpretarse en una proyección métrica adecuada." },
      { question: "¿Qué predicado asigna un punto al polígono que lo contiene?", options: ["within", "mean", "concat", "sort"], answer: 0, feedback: "within evalúa si la geometría está dentro de otra." },
      { question: "¿Qué integra GeoJSON?", options: ["Solo atributos", "Geometría y propiedades en JSON", "Solo imágenes", "Una base SQL"], answer: 1, feedback: "Cada feature combina geometry y properties." }
    ]
  },
  {
    number: 9,
    shortTitle: "Calidad y limpieza",
    title: "Calidad, limpieza y preprocesamiento de datos",
    focus: "Completitud, unicidad, validez, consistencia y atípicos",
    summary: "Limpiar no es borrar lo incómodo. Cada tratamiento debe responder a una dimensión de calidad, una causa probable y un impacto sobre la decisión.",
    outcome: "Perfila calidad, diagnostica causas, aplica tratamientos trazables y compara indicadores antes y después sin ocultar pérdida de información.",
    theoryTitle: "Calidad para el uso previsto",
    theory: [
      "La calidad no es absoluta: un dato puede ser adecuado para un resumen mensual e insuficiente para una decisión por hora. Completitud mide presencia; unicidad evita múltiples registros de la misma entidad; validez contrasta dominios; consistencia verifica reglas entre campos; oportunidad evalúa disponibilidad a tiempo y exactitud compara con una referencia confiable.",
      "Los valores ausentes pueden surgir por no aplicabilidad, falla de captura, retraso o censura. Imputar requiere entender el mecanismo y el propósito. Eliminar filas puede sesgar la muestra. Un valor atípico puede ser error, evento raro válido o señal crítica; debe investigarse antes de tratarse.",
      "El preprocesamiento profesional produce un reporte de cambios: filas recibidas, duplicados, conversiones fallidas, imputaciones, exclusiones y reglas. La capa limpia no reemplaza el dato original y cada transformación debe poder reproducirse."
    ],
    concepts: [
      { tag: "Presencia", name: "Completitud", explanation: "Proporción de valores requeridos que están disponibles.", example: "Porcentaje de órdenes con fecha prometida." },
      { tag: "Identidad", name: "Unicidad", explanation: "Grado en que una llave representa un único registro válido.", example: "Un id_evento no debe aparecer dos veces." },
      { tag: "Regla", name: "Validez y consistencia", explanation: "Cumplimiento de dominios y relaciones lógicas entre campos.", example: "Fecha de entrega no anterior a despacho." },
      { tag: "Extremo", name: "Valor atípico", explanation: "Observación distante del patrón que requiere explicación contextual.", example: "Tiempo de ciclo diez veces superior por una parada real." }
    ],
    decisions: ["Priorizar reglas según impacto en la decisión.", "Separar error probable de evento raro válido.", "Comparar distribución antes y después del tratamiento."],
    errors: ["Reemplazar todos los ausentes con promedio.", "Eliminar duplicados sin definir llave y criterio de conservación.", "Aplicar IQR automáticamente a categorías o procesos multimodales."],
    controls: ["Perfil de calidad por columna y periodo.", "Tabla de cuarentena con regla y causa.", "Reconciliación de filas y métricas antes/después."],
    labTitle: "Banco de calidad del dato",
    labIntro: "Activa tratamientos para ausentes, duplicados y valores extremos; observa su efecto en filas, media, mediana y trazabilidad.",
    codeIntro: "El pipeline perfila dimensiones de calidad y conserva un registro de exclusiones.",
    python: String.raw`import pandas as pd

df = pd.read_csv("s09_calidad_operativa.csv")

perfil = pd.DataFrame({
    "nulos": df.isna().sum(),
    "pct_nulos": df.isna().mean().mul(100),
    "unicos": df.nunique(dropna=True)
})

duplicados = df.duplicated("id_evento", keep=False)
invalidos = (
    (df["cantidad"] < 0) |
    (pd.to_datetime(df["fecha_fin"]) < pd.to_datetime(df["fecha_inicio"]))
)
cuarentena = df[duplicados | invalidos].assign(
    regla="duplicado o inconsistencia"
)
limpia = df[~(duplicados | invalidos)].copy()
print(perfil, cuarentena.shape, limpia.shape)`,
    r: String.raw`library(readr)
library(dplyr)
library(tidyr)

df <- read_csv("s09_calidad_operativa.csv", show_col_types = FALSE)

perfil <- df |>
  summarise(across(
    everything(),
    list(nulos = ~sum(is.na(.)), unicos = ~n_distinct(., na.rm = TRUE))
  )) |>
  pivot_longer(everything())

duplicados <- duplicated(df$id_evento) | duplicated(df$id_evento, fromLast = TRUE)
invalidos <- df$cantidad < 0 | df$fecha_fin < df$fecha_inicio
cuarentena <- df[duplicados | invalidos, ]
limpia <- df[!(duplicados | invalidos), ]
print(perfil)`,
    datasetNote: "La base incluye ausentes con causas distintas, duplicados exactos y parciales, fechas inconsistentes y valores extremos válidos.",
    datasets: [
      { file: "s09_calidad_operativa.csv", label: "Calidad operativa", description: "Incidencias para diagnóstico y tratamiento" },
      { file: "s09_reglas_calidad.xlsx", label: "Reglas de calidad", description: "Dimensión, severidad y acción" }
    ],
    solved: [
      { title: "Completitud de fecha prometida", problem: "De 200 órdenes, 18 no tienen fecha prometida y 12 corresponden a retiros en planta donde no aplica.", steps: ["Separar ausencia por no aplicabilidad y falla.", "Definir denominador: 188 órdenes que requieren fecha.", "Calcular 170/188.", "Reportar ambos conteos."], result: "Completitud aplicable = 90,43 %.", interpretation: "Usar 182/200 mezclaría no aplicabilidad con defecto de captura.", code: "completitud = con_fecha / requiere_fecha" },
      { title: "Duplicados con actualizaciones", problem: "Un id aparece tres veces con marcas de actualización diferentes.", steps: ["Definir id como llave lógica.", "Ordenar por actualización.", "Conservar la versión más reciente.", "Registrar dos versiones desplazadas."], result: "Se conserva un registro vigente y dos quedan en historial.", interpretation: "drop_duplicates sin orden podría conservar información obsoleta.", code: "vigente = df.sort_values('actualizado_en').drop_duplicates('id', keep='last')" },
      { title: "Tiempo de ciclo atípico", problem: "Un lote tiene 74 horas frente a mediana 9; coincide con parada de mantenimiento.", steps: ["Detectar con IQR.", "Cruzar con bitácora de paradas.", "Clasificar como extremo válido.", "Mantenerlo y crear indicador de parada."], result: "El lote permanece con contexto explícito.", interpretation: "Eliminarlo ocultaría el impacto real de la indisponibilidad.", code: "df['parada_planificada'] = df.id_lote.isin(bitacora.id_lote)" }
    ],
    challenges: [
      { title: "Perfil de calidad", prompt: "Calcula completitud, unicidad y validez para cada campo del archivo y prioriza tres reglas.", criteria: ["completitud", "unicidad", "validez", "prioridad", "impacto"], rubric: ["Define denominadores.", "Relaciona regla con decisión.", "Presenta conteo y porcentaje."] },
      { title: "Tratamiento de ausentes", prompt: "Propón tratamientos distintos para cantidad, fecha prometida y causa de falla, justificando por qué no se usa una regla única.", criteria: ["cantidad", "fecha", "causa", "mecanismo", "sesgo"], rubric: ["Distingue tipos.", "Evalúa causa.", "Explica riesgo de sesgo."] },
      { title: "Cuarentena trazable", prompt: "Construye una tabla de registros rechazados con id, regla, severidad, fecha y acción.", criteria: ["id", "regla", "severidad", "fecha", "acción"], rubric: ["No pierde evidencia.", "Permite reproceso.", "Separa advertencia y error."] }
    ],
    quiz: [
      { question: "¿Qué mide unicidad?", options: ["Presencia de valores", "Ausencia de registros duplicados según una llave", "Formato de fecha", "Tiempo de actualización"], answer: 1, feedback: "La unicidad depende de una definición de identidad." },
      { question: "¿Todo valor atípico debe eliminarse?", options: ["Sí", "No, puede ser error o evento válido", "Solo si es grande", "Solo en Excel"], answer: 1, feedback: "El tratamiento requiere investigación contextual." },
      { question: "¿Qué capa debe permanecer intacta?", options: ["Datos originales", "Gráfica final", "Tabla imputada", "Caché"], answer: 0, feedback: "La fuente original es necesaria para auditoría y reprocesamiento." }
    ]
  },
  {
    number: 10,
    shortTitle: "Bases relacionales",
    title: "Bases de datos relacionales, SQL y uniones",
    focus: "Entidades, llaves, cardinalidad, consultas y transacciones",
    summary: "Las bases relacionales organizan entidades y relaciones mediante esquemas y restricciones. Esta semana evita uniones que duplican medidas y desarrolla consultas reproducibles.",
    outcome: "Modela entidades, define llaves, ejecuta consultas SQL y valida cardinalidad y reconciliación al unir tablas.",
    theoryTitle: "La relación entre tablas tiene consecuencias numéricas",
    theory: [
      "Una tabla relacional representa una entidad o relación con filas y columnas. La llave primaria identifica cada fila; la llave foránea referencia otra tabla. Las restricciones de tipo, nulabilidad, unicidad e integridad referencial protegen reglas antes de que el dato llegue al análisis.",
      "La cardinalidad describe cuántos registros se relacionan: uno a uno, uno a muchos o muchos a muchos. Unir pedidos con líneas expande el pedido; sumar el total del pedido después del join lo duplica. Las relaciones muchos a muchos requieren una tabla puente o una agregación previa.",
      "SQL separa selección de columnas, filtrado, unión, agrupación y agregación. Una transacción mantiene consistencia cuando varias operaciones deben completarse juntas. Para análisis, la consulta debe conservar el nivel de detalle esperado y reconciliar filas antes y después."
    ],
    concepts: [
      { tag: "Identidad", name: "PK y FK", explanation: "La llave primaria identifica y la foránea establece una referencia válida.", example: "pedido.id_cliente referencia cliente.id_cliente." },
      { tag: "Relación", name: "Cardinalidad", explanation: "Número de correspondencias posibles entre entidades.", example: "Un pedido tiene muchas líneas." },
      { tag: "Consulta", name: "JOIN y GROUP BY", explanation: "Combinan relaciones y resumen registros al nivel requerido.", example: "Valor total por cliente después de agregar líneas." },
      { tag: "Consistencia", name: "Transacción", explanation: "Conjunto atómico de operaciones que confirma o revierte cambios.", example: "Descontar inventario y registrar movimiento como una unidad." }
    ],
    decisions: ["Declarar cardinalidad esperada antes del join.", "Agregar medidas al nivel correcto antes de unir.", "Usar restricciones de base para prevenir datos inválidos."],
    errors: ["Unir por nombre no único.", "Usar INNER JOIN y perder entidades sin correspondencia.", "Sumar una medida del padre después de una relación uno a muchos."],
    controls: ["Conteo de llaves únicas por tabla.", "Indicador de coincidencias solo izquierda, ambas y solo derecha.", "Reconciliación de totales antes y después de la unión."],
    labTitle: "Simulador de uniones",
    labIntro: "Elige tipo de JOIN y observa filas conservadas, coincidencias y duplicación potencial del valor del pedido.",
    codeIntro: "Se crea una base SQLite, se consulta con SQL y se valida cardinalidad también desde Python y R.",
    python: String.raw`import sqlite3
import pandas as pd

con = sqlite3.connect("s10_operaciones.db")
consulta = """
SELECT
  p.id_pedido,
  p.id_cliente,
  COUNT(l.id_linea) AS lineas,
  SUM(l.cantidad * l.precio) AS valor_calculado
FROM pedidos p
LEFT JOIN lineas_pedido l
  ON p.id_pedido = l.id_pedido
GROUP BY p.id_pedido, p.id_cliente
"""
resumen = pd.read_sql_query(consulta, con)

assert resumen["id_pedido"].is_unique
print(resumen)`,
    r: String.raw`library(DBI)
library(RSQLite)
dplyr::local_options(dplyr.summarise.inform = FALSE)

con <- dbConnect(SQLite(), "s10_operaciones.db")
consulta <- "
SELECT p.id_pedido, p.id_cliente,
       COUNT(l.id_linea) AS lineas,
       SUM(l.cantidad * l.precio) AS valor_calculado
FROM pedidos p
LEFT JOIN lineas_pedido l
  ON p.id_pedido = l.id_pedido
GROUP BY p.id_pedido, p.id_cliente"

resumen <- dbGetQuery(con, consulta)
stopifnot(!anyDuplicated(resumen$id_pedido))
dbDisconnect(con)
print(resumen)`,
    datasetNote: "La base SQLite contiene clientes, pedidos, líneas y productos con llaves y algunos casos sin correspondencia para auditar joins.",
    datasets: [
      { file: "s10_operaciones.db", label: "Base SQLite", description: "Clientes, pedidos, líneas y productos" },
      { file: "s10_modelo_relacional.pdf", label: "Modelo relacional", description: "Entidades, llaves y cardinalidades" }
    ],
    solved: [
      { title: "Pedidos sin cliente coincidente", problem: "Tres pedidos tienen id_cliente ausente en la tabla maestra.", steps: ["Usar LEFT JOIN desde pedidos.", "Crear indicador de coincidencia.", "Contar registros sin cliente.", "Enviar a control de integridad."], result: "Se conservan todos los pedidos y se identifican tres referencias inválidas.", interpretation: "INNER JOIN habría ocultado el problema y reducido ventas reportadas.", code: "pedidos.merge(clientes, how='left', indicator=True)" },
      { title: "Duplicación del valor de pedido", problem: "Un pedido de 100.000 tiene cuatro líneas y después del join suma 400.000.", steps: ["Reconocer relación uno a muchos.", "Usar valores de líneas para calcular total o deduplicar padre.", "Agrupar por pedido.", "Reconciliar con total original."], result: "El valor calculado vuelve a 100.000.", interpretation: "El join fue correcto estructuralmente; el error estuvo en agregar una medida a granularidad incorrecta.", code: "lineas.assign(valor=lambda x:x.cantidad*x.precio).groupby('id_pedido').valor.sum()" },
      { title: "Inventario y movimiento atómicos", problem: "Se descuenta inventario, pero falla el registro del movimiento.", steps: ["Iniciar transacción.", "Actualizar existencia.", "Insertar movimiento.", "Confirmar solo si ambas operaciones tienen éxito."], result: "Ante error, rollback conserva consistencia.", interpretation: "La atomicidad evita inventario sin evidencia de movimiento.", code: "with con:\n    con.execute('UPDATE inventario SET ...')\n    con.execute('INSERT INTO movimientos ...')" }
    ],
    challenges: [
      { title: "Modelo de abastecimiento", prompt: "Diseña entidades para proveedores, órdenes de compra, líneas y recepciones. Declara PK, FK y cardinalidad.", criteria: ["proveedor", "orden", "línea", "recepción", "cardinalidad"], rubric: ["Separa entidades.", "Resuelve muchos a muchos.", "Incluye integridad referencial."] },
      { title: "Consulta de cumplimiento", prompt: "Escribe SQL para calcular porcentaje de entregas completas por proveedor, conservando proveedores sin entregas.", criteria: ["SQL", "LEFT JOIN", "proveedor", "entrega", "porcentaje"], rubric: ["Denominador correcto.", "Conserva cero actividad.", "Evita división entera."] },
      { title: "Auditoría de join", prompt: "Une pedidos y clientes, reporta matched, left_only y right_only y explica cada caso.", criteria: ["matched", "left_only", "right_only", "llave", "reconciliación"], rubric: ["Cuantifica categorías.", "Explica impacto.", "Propone acción de calidad."] }
    ],
    quiz: [
      { question: "¿Qué identifica una llave primaria?", options: ["Una columna cualquiera", "Cada fila de manera única", "El archivo físico", "Una gráfica"], answer: 1, feedback: "La PK establece identidad dentro de la relación." },
      { question: "¿Qué JOIN conserva todas las filas de la tabla izquierda?", options: ["INNER", "LEFT", "CROSS", "SELF"], answer: 1, feedback: "LEFT JOIN conserva filas aunque no encuentre correspondencia." },
      { question: "¿Por qué puede duplicarse una medida?", options: ["Por usar SQL", "Por unir un padre con múltiples hijos y sumar a nivel hijo", "Por usar texto", "Por ordenar"], answer: 1, feedback: "La cardinalidad modifica la cantidad de filas del padre." }
    ]
  },
  {
    number: 11,
    shortTitle: "Automatización ETL",
    title: "Automatización de flujos ETL y procesamiento por lotes",
    focus: "Extracción, transformación, carga, logs y control de fallos",
    summary: "Un proceso ETL convierte entradas variables en una salida controlada y repetible. Esta semana automatiza archivos, validaciones y consolidación sin perder trazabilidad.",
    outcome: "Diseña y ejecuta un pipeline ETL idempotente con validaciones, cuarentena, logs y reconciliación de entradas y salidas.",
    theoryTitle: "Automatizar también significa controlar",
    theory: [
      "ETL separa extracción, transformación y carga. La extracción obtiene datos sin alterar la fuente; la transformación normaliza esquemas, valida y deriva variables; la carga publica una salida para consumo. ELT desplaza transformaciones al motor destino, pero conserva la necesidad de trazabilidad.",
      "Un pipeline idempotente produce el mismo estado al repetirse con la misma entrada. Evita duplicar registros mediante llaves, marcas de lote o estrategias de reemplazo. Los archivos fallidos no deben detener necesariamente todo el proceso: pueden enviarse a cuarentena con causa, según criticidad.",
      "La observabilidad incluye logs, métricas y alertas. Un log informa archivo, tiempo, filas leídas, filas válidas, rechazadas y error. La reconciliación comprueba que entradas = salidas válidas + cuarentena, salvo reglas documentadas."
    ],
    concepts: [
      { tag: "Flujo", name: "ETL y ELT", explanation: "Patrones para mover y transformar datos antes o después de cargarlos.", example: "Consolidar archivos de sedes en una tabla corporativa." },
      { tag: "Repetición", name: "Idempotencia", explanation: "Reejecutar no crea duplicados ni estados inconsistentes.", example: "Reprocesar julio reemplaza el lote julio, no lo agrega otra vez." },
      { tag: "Control", name: "Cuarentena", explanation: "Zona para entradas que no cumplen reglas y requieren revisión.", example: "Archivo sin columna id_orden." },
      { tag: "Operación", name: "Log y alerta", explanation: "Evidencia del comportamiento y señal ante incumplimientos.", example: "Alerta si más de 5 % de filas queda rechazada." }
    ],
    decisions: ["Definir estrategia de reejecución antes de automatizar.", "Distinguir error recuperable, registro inválido y fallo crítico.", "Publicar salida solo después de validaciones y reconciliación."],
    errors: ["Concatenar archivos con esquemas distintos sin comprobar.", "Capturar todas las excepciones y continuar en silencio.", "Sobrescribir datos originales o salidas previas sin versionado."],
    controls: ["Manifiesto de archivos y hash.", "Regla entradas = válidas + rechazadas.", "Prueba de reejecución sin aumento de filas."],
    labTitle: "Control de un pipeline por lotes",
    labIntro: "Activa validaciones y política de reejecución para observar filas válidas, cuarentena, alertas y estado de publicación.",
    codeIntro: "El pipeline recorre archivos, valida esquema, consolida lotes válidos y escribe un log estructurado.",
    python: String.raw`from pathlib import Path
import pandas as pd
import json

REQUERIDAS = {"id_orden", "fecha", "sede", "valor"}
validos, log = [], []

for ruta in Path("lotes").glob("*.csv"):
    try:
        df = pd.read_csv(ruta, dtype={"id_orden": "string"})
        faltantes = REQUERIDAS - set(df.columns)
        if faltantes:
            raise ValueError(f"columnas faltantes: {sorted(faltantes)}")
        df["lote_origen"] = ruta.name
        validos.append(df)
        log.append({"archivo": ruta.name, "estado": "válido", "filas": len(df)})
    except Exception as error:
        log.append({"archivo": ruta.name, "estado": "cuarentena", "error": str(error)})

salida = pd.concat(validos, ignore_index=True)
salida = salida.drop_duplicates(["id_orden", "fecha"], keep="last")
Path("logs").mkdir(exist_ok=True)
Path("logs/etl.json").write_text(json.dumps(log, indent=2), encoding="utf-8")`,
    r: String.raw`library(readr)
library(dplyr)
library(purrr)
library(jsonlite)

requeridas <- c("id_orden", "fecha", "sede", "valor")
rutas <- list.files("lotes", pattern = "\\.csv$", full.names = TRUE)

procesar <- function(ruta) {
  tryCatch({
    df <- read_csv(ruta, col_types = cols(id_orden = col_character()))
    faltantes <- setdiff(requeridas, names(df))
    if (length(faltantes)) stop(paste("faltan:", paste(faltantes, collapse=", ")))
    list(data = mutate(df, lote_origen = basename(ruta)),
         log = list(archivo=basename(ruta), estado="válido", filas=nrow(df)))
  }, error = function(e) {
    list(data = NULL,
         log = list(archivo=basename(ruta), estado="cuarentena", error=e$message))
  })
}

resultados <- map(rutas, procesar)
salida <- map(resultados, "data") |> compact() |> bind_rows() |>
  distinct(id_orden, fecha, .keep_all = TRUE)
write_json(map(resultados, "log"), "etl_log.json", pretty=TRUE, auto_unbox=TRUE)`,
    datasetNote: "El paquete contiene cuatro lotes mensuales: dos válidos, uno con esquema incompleto y otro con duplicados para probar cuarentena e idempotencia.",
    datasets: [
      { file: "s11_lotes_etl.zip", label: "Lotes de entrada", description: "Archivos válidos y fallidos" },
      { file: "s11_esquema_etl.json", label: "Contrato de esquema", description: "Columnas, tipos y reglas" }
    ],
    solved: [
      { title: "Consolidación con esquema inconsistente", problem: "Una sede envía monto_total en vez de valor y otra omite id_orden.", steps: ["Comparar cada esquema con el contrato.", "Mapear alias permitido monto_total→valor.", "Cuarentenar archivo sin llave.", "Registrar filas por estado."], result: "Tres archivos se procesan y uno queda en cuarentena con causa.", interpretation: "Automatizar no implica aceptar cualquier estructura; el contrato controla compatibilidad.", code: "df = df.rename(columns={'monto_total':'valor'}); faltan = requeridas-set(df)" },
      { title: "Reejecución que duplica julio", problem: "El pipeline agrega filas cada vez que se ejecuta.", steps: ["Definir llave id_orden-fecha.", "Agregar identificador de lote.", "Usar upsert o reemplazo por partición.", "Ejecutar dos veces y comparar conteos."], result: "La segunda ejecución conserva el mismo número de filas.", interpretation: "La prueba de idempotencia es necesaria antes de programar una tarea.", code: "salida.drop_duplicates(['id_orden','fecha'], keep='last')" },
      { title: "Alerta por rechazo elevado", problem: "El 9 % de las filas falla validación y el umbral operacional es 5 %.", steps: ["Calcular rechazadas/entrada.", "Comparar con umbral.", "Evitar publicación si el control es crítico.", "Emitir alerta con archivo y regla dominante."], result: "El lote queda no publicado y se genera alerta crítica.", interpretation: "Un pipeline técnicamente terminado puede no ser apto para consumo.", code: "if rechazadas/entradas > .05: raise CalidadInsuficiente(...)" }
    ],
    challenges: [
      { title: "Pipeline de sedes", prompt: "Procesa los lotes descargables, documenta alias permitidos y produce salida, cuarentena y log.", criteria: ["esquema", "alias", "salida", "cuarentena", "log"], rubric: ["Reconciliación exacta.", "Errores informativos.", "No modifica entradas."] },
      { title: "Prueba de idempotencia", prompt: "Ejecuta dos veces el flujo y demuestra que no duplica registros.", criteria: ["llave", "lote", "reejecución", "conteo", "duplicado"], rubric: ["Define estrategia.", "Compara resultados.", "Explica caso de actualización."] },
      { title: "Política de alertas", prompt: "Diseña umbrales para ausencia de archivo, esquema inválido, rechazo elevado y retraso.", criteria: ["ausencia", "esquema", "rechazo", "retraso", "severidad"], rubric: ["Distingue warning y error.", "Vincula responsable.", "Define acción automática."] }
    ],
    quiz: [
      { question: "¿Qué significa idempotencia?", options: ["El proceso usa Excel", "Repetir con la misma entrada no cambia el estado final", "No existen errores", "Todos los archivos son iguales"], answer: 1, feedback: "La reejecución debe evitar duplicación o efectos acumulativos no deseados." },
      { question: "¿Qué debe cumplir una reconciliación simple?", options: ["Entrada = válidas + rechazadas", "Entrada = promedio", "Salida = cero", "Log = gráfica"], answer: 0, feedback: "Toda fila debe tener un destino explicado." },
      { question: "¿Para qué sirve la cuarentena?", options: ["Para borrar datos", "Para aislar entradas inválidas con trazabilidad", "Para acelerar gráficos", "Para reemplazar la base"], answer: 1, feedback: "Permite investigar y reprocesar sin contaminar la salida." }
    ]
  },
  {
    number: 12,
    shortTitle: "Informe y proyecto",
    title: "Informe reproducible y proyecto integrador",
    focus: "Indicadores, narrativa, automatización y entrega profesional",
    summary: "El cierre integra pregunta, fuentes, código, calidad, análisis y comunicación. El producto final debe poder ejecutarse, auditarse y utilizarse en una decisión industrial.",
    outcome: "Construye un producto analítico reproducible con informe, indicadores, visualizaciones, limitaciones, archivos de soporte y recomendación profesional.",
    theoryTitle: "Comunicar evidencia sin perder el método",
    theory: [
      "Un informe analítico conecta contexto, método, evidencia y decisión. El resumen ejecutivo responde qué se encontró, por qué importa, qué acción se propone y con qué nivel de incertidumbre. El cuerpo técnico documenta fuentes, granularidad, calidad, transformaciones y cálculos para que otra persona pueda verificar.",
      "Los indicadores requieren fórmula, variables, unidad, periodicidad, meta y reglas de exclusión. Una visualización se selecciona por la relación que debe mostrar: tendencia, comparación, distribución, composición o relación. Decorar no sustituye explicar denominadores, escalas y cambios de contexto.",
      "La automatización del informe puede generar HTML, Word o PDF desde código. El proyecto final debe incluir datos o enlace estable, diccionario, scripts, archivo de dependencias, bitácora, informe y una nota de limitaciones. La recomendación debe distinguir evidencia observada, inferencia y juicio profesional."
    ],
    concepts: [
      { tag: "Métrica", name: "Ficha de indicador", explanation: "Define fórmula, variables, unidad, frecuencia, responsable y meta.", example: "OTIF = entregas completas y a tiempo / entregas programadas." },
      { tag: "Relato", name: "Narrativa analítica", explanation: "Ordena contexto, evidencia, interpretación y acción sin ocultar límites.", example: "La variación se concentra en dos rutas y coincide con ventanas estrechas." },
      { tag: "Producto", name: "Informe reproducible", explanation: "Documento generado desde código y datos versionados.", example: "Quarto o Jupyter produce HTML/PDF con tablas y gráficos." },
      { tag: "Gobierno", name: "Paquete de entrega", explanation: "Conjunto de datos, código, dependencias, diccionario, log y reporte.", example: "Repositorio que otro analista puede reconstruir." }
    ],
    decisions: ["Escoger visual según pregunta, no según disponibilidad.", "Separar hallazgo, explicación posible y recomendación.", "Incluir límites y condiciones de uso en la entrega."],
    errors: ["Mostrar porcentajes sin denominador.", "Automatizar un informe con datos no validados.", "Presentar recomendación causal a partir de comparación descriptiva."],
    controls: ["Lista de verificación de reproducibilidad.", "Revisión de cifras entre tabla, gráfica y texto.", "Prueba del informe con una fecha de corte diferente."],
    labTitle: "Constructor de indicador y recomendación",
    labIntro: "Ajusta meta, numerador, denominador y costo del incumplimiento para observar cómo cambia la lectura ejecutiva.",
    codeIntro: "El ejemplo calcula OTIF, genera una visualización y construye un resumen parametrizado listo para un informe.",
    python: String.raw`import pandas as pd
import matplotlib.pyplot as plt

entregas = pd.read_csv(
    "s12_entregas_proyecto.csv",
    parse_dates=["fecha_programada", "fecha_entrega"]
)
entregas["a_tiempo"] = entregas["fecha_entrega"] <= entregas["fecha_programada"]
entregas["completa"] = entregas["cantidad_entregada"] >= entregas["cantidad_pedida"]
entregas["otif"] = entregas["a_tiempo"] & entregas["completa"]

resumen = entregas.groupby("ruta").agg(
    entregas=("id_entrega", "size"),
    otif=("otif", "mean")
).reset_index()
resumen["otif_pct"] = resumen["otif"] * 100

ax = resumen.plot.bar(x="ruta", y="otif_pct", ylim=(0, 100), legend=False)
ax.axhline(95, color="crimson", linestyle="--", label="Meta 95 %")
ax.set_ylabel("OTIF (%)")
plt.tight_layout()
plt.savefig("reports/otif_por_ruta.png", dpi=160)`,
    r: String.raw`library(readr)
library(dplyr)
library(ggplot2)

entregas <- read_csv("s12_entregas_proyecto.csv", show_col_types = FALSE) |>
  mutate(
    a_tiempo = fecha_entrega <= fecha_programada,
    completa = cantidad_entregada >= cantidad_pedida,
    otif = a_tiempo & completa
  )

resumen <- entregas |>
  group_by(ruta) |>
  summarise(entregas = n(), otif_pct = mean(otif) * 100)

grafica <- ggplot(resumen, aes(ruta, otif_pct)) +
  geom_col(fill = "#1268e8") +
  geom_hline(yintercept = 95, linetype = 2, color = "#c62828") +
  coord_cartesian(ylim = c(0, 100)) +
  labs(x = "Ruta", y = "OTIF (%)")
ggsave("reports/otif_por_ruta.png", grafica, width=8, height=4.5)`,
    datasetNote: "La base integra promesa, entrega, cantidades, ruta, costo y causa para construir un informe final de desempeño logístico.",
    datasets: [
      { file: "s12_entregas_proyecto.csv", label: "Entregas del proyecto", description: "Base integradora para indicador OTIF" },
      { file: "s12_plantilla_proyecto.zip", label: "Plantilla de proyecto", description: "Estructura, rúbrica, informe y diccionario" }
    ],
    solved: [
      { title: "Cálculo e interpretación de OTIF", problem: "De 240 entregas, 204 fueron completas y a tiempo.", steps: ["Definir numerador: 204 cumplen ambas condiciones.", "Definir denominador: 240 entregas programadas.", "Calcular 204/240 × 100.", "Comparar con meta 95 %."], result: "OTIF = 85 %, diez puntos porcentuales bajo la meta.", interpretation: "No debe promediarse por separado puntualidad y completitud; OTIF exige la intersección de ambas.", code: "otif = (entregas.a_tiempo & entregas.completa).mean()*100" },
      { title: "Narrativa de rutas críticas", problem: "La ruta Norte tiene 72 % OTIF, pero solo representa 8 entregas.", steps: ["Mostrar porcentaje y denominador.", "Calcular intervalo o advertir baja base.", "Comparar volumen de incumplimientos.", "Evitar priorizar solo por tasa."], result: "La ruta Centro produce más incumplimientos absolutos pese a una tasa mejor.", interpretation: "La decisión combina incidencia y exposición; un porcentaje extremo con n pequeño requiere cautela.", code: "resumen.assign(fallas=lambda x:x.entregas*(1-x.otif))" },
      { title: "Informe parametrizado por fecha", problem: "El reporte mensual se edita manualmente y mezcla periodos.", steps: ["Definir fecha_inicio y fecha_fin como parámetros.", "Filtrar datos antes del cálculo.", "Insertar parámetros en título y bitácora.", "Probar con dos meses."], result: "Cada ejecución produce cifras y rótulos coherentes con el periodo.", interpretation: "La parametrización reduce errores de edición y facilita auditoría.", code: "muestra = df[df.fecha.between(fecha_inicio, fecha_fin)]" }
    ],
    challenges: [
      { title: "Informe ejecutivo OTIF", prompt: "Construye una página con definición, resultado, meta, rutas críticas, limitaciones y recomendación.", criteria: ["fórmula", "resultado", "meta", "limitación", "recomendación"], rubric: ["Cifras reconciliadas.", "Denominadores visibles.", "Recomendación proporcional a evidencia."] },
      { title: "Paquete reproducible", prompt: "Completa la plantilla con datos, diccionario, scripts Python/R, dependencias, log y README de ejecución.", criteria: ["datos", "diccionario", "scripts", "dependencias", "README"], rubric: ["Se ejecuta desde cero.", "No usa rutas personales.", "Conserva fuente original."] },
      { title: "Defensa profesional", prompt: "Redacta una recomendación distinguiendo hallazgo, hipótesis, evidencia faltante y siguiente prueba.", criteria: ["hallazgo", "hipótesis", "evidencia", "prueba", "decisión"], rubric: ["No afirma causalidad sin diseño.", "Declara incertidumbre.", "Propone acción verificable."] }
    ],
    quiz: [
      { question: "¿Cuál es el numerador de OTIF?", options: ["Entregas a tiempo más completas", "Entregas que son completas y a tiempo", "Todas las órdenes", "Solo entregas completas"], answer: 1, feedback: "OTIF exige que ambas condiciones se cumplan simultáneamente." },
      { question: "¿Qué debe acompañar a un porcentaje?", options: ["Un color", "El denominador y periodo", "Una animación", "Un algoritmo"], answer: 1, feedback: "Sin base y periodo no puede evaluarse magnitud ni comparabilidad." },
      { question: "¿Qué hace reproducible un informe?", options: ["Que sea extenso", "Que datos, código, dependencias y parámetros permitan regenerarlo", "Que use PDF", "Que tenga muchas gráficas"], answer: 1, feedback: "La reproducibilidad depende del proceso verificable, no del formato final." }
    ]
  },
  {
    number: 2,
    shortTitle: "Variables y tipos",
    title: "Variables, tipos de datos y semántica operacional",
    focus: "Escalas, fechas, identificadores, JSON y geometrías",
    summary: "Los tipos de datos no son etiquetas de software: representan reglas sobre operaciones válidas. Esta semana distingue tipos computacionales, escalas de medición y estructuras tabulares, semiestructuradas y espaciales.",
    outcome: "Clasifica variables por naturaleza, escala y estructura; asigna tipos seguros en Python y R y justifica las operaciones permitidas.",
    theoryTitle: "El tipo correcto protege el significado",
    theory: [
      "Una variable tiene un dominio de valores, una unidad, una escala y un papel analítico. Un código de producto compuesto por números sigue siendo nominal: sumarlo o promediarlo carece de significado. En cambio, una cantidad producida es cuantitativa y admite diferencias o razones. La escala nominal distingue categorías; la ordinal conserva orden; la de intervalo interpreta diferencias y la de razón incorpora un cero significativo.",
      "Los sistemas de información agregan tipos computacionales: enteros, decimales, cadenas, booleanos, fechas y categorías. Fechas almacenadas como texto impiden calcular duraciones de forma confiable; decimales financieros representados con punto flotante pueden introducir aproximaciones; categorías no declaradas permiten valores inconsistentes.",
      "JSON representa objetos y arreglos anidados, útil en API y eventos. Los geodatos añaden geometría y sistema de referencia: un punto sin coordenadas válidas o sin CRS no puede medirse correctamente. Por ello, estructura y semántica deben documentarse antes del análisis."
    ],
    concepts: [
      { tag: "Medición", name: "Escala nominal y ordinal", explanation: "La nominal identifica clases sin distancia; la ordinal permite ordenar, pero no supone intervalos iguales.", example: "Tipo de falla es nominal; severidad baja, media y alta es ordinal." },
      { tag: "Magnitud", name: "Intervalo y razón", explanation: "Intervalo interpreta diferencias; razón permite comparaciones proporcionales porque tiene cero significativo.", example: "Temperatura Celsius es intervalo; tiempo de proceso y peso son razón." },
      { tag: "Estructura", name: "JSON semiestructurado", explanation: "Organiza pares clave-valor, objetos y listas que pueden variar entre registros.", example: "Un evento logístico contiene orden, marca de tiempo y una lista de novedades." },
      { tag: "Territorio", name: "Geometría y CRS", explanation: "Puntos, líneas y polígonos se interpretan dentro de un sistema de referencia de coordenadas.", example: "Centros de distribución como puntos y zonas de cobertura como polígonos." }
    ],
    decisions: [
      "Separar tipo computacional, escala de medición y papel analítico.",
      "Tratar identificadores como texto aunque contengan solo dígitos.",
      "Seleccionar CRS según si se visualiza, mide distancia o calcula área."
    ],
    errors: [
      "Promediar códigos, escalas ordinales o categorías nominales.",
      "Convertir valores faltantes a cero sin comprobar su significado.",
      "Calcular distancias directamente sobre latitud y longitud como si fueran metros."
    ],
    controls: [
      "Diccionario con dominio, unidad, valores válidos y regla de ausencia.",
      "Conversión explícita y reporte de valores que no pudieron convertirse.",
      "Validación de rangos geográficos y sistema de referencia."
    ],
    labTitle: "Clasificador de variables industriales",
    labIntro: "Selecciona una variable y compara su tipo computacional, escala, operaciones válidas y error frecuente.",
    codeIntro: "Los ejemplos convierten tipos de forma explícita y detectan pérdidas o valores inválidos.",
    python: String.raw`import pandas as pd

df = pd.read_csv("s02_catalogo_variables.csv", dtype={"codigo_orden": "string"})
df["fecha_evento"] = pd.to_datetime(df["fecha_evento"], errors="coerce")
df["severidad"] = pd.Categorical(
    df["severidad"],
    categories=["baja", "media", "alta"],
    ordered=True
)
df["cantidad"] = pd.to_numeric(df["cantidad"], errors="coerce")

print(df.dtypes)
print(df.isna().sum())`,
    r: String.raw`library(readr)
library(dplyr)

df <- read_csv(
  "s02_catalogo_variables.csv",
  col_types = cols(
    codigo_orden = col_character(),
    fecha_evento = col_datetime(),
    severidad = col_factor(
      levels = c("baja", "media", "alta"),
      ordered = TRUE
    ),
    cantidad = col_double()
  )
)

glimpse(df)
summarise(df, across(everything(), ~sum(is.na(.))))`,
    datasetNote: "El catálogo combina identificadores, fechas, categorías, magnitudes y coordenadas para practicar tipado y validación semántica.",
    datasets: [
      { file: "s02_catalogo_variables.csv", label: "Catálogo de variables", description: "Tipos y valores deliberadamente heterogéneos" },
      { file: "s02_diccionario_datos.xlsx", label: "Diccionario de datos", description: "Escalas, dominios y unidades" }
    ],
    solved: [
      {
        title: "Código de orden interpretado como número",
        problem: "El ERP exporta códigos 00124 y 00125 como enteros, eliminando ceros iniciales.",
        steps: ["Leer la columna como texto desde la importación.", "Comprobar longitud esperada de cinco caracteres.", "Marcar códigos duplicados después de la conversión.", "Documentar el código como identificador nominal."],
        result: "Los valores conservan su representación original y no participan en operaciones aritméticas.",
        interpretation: "El control evita cruces fallidos y pérdida de trazabilidad en auditorías.",
        code: "pd.read_csv('ordenes.csv', dtype={'codigo_orden':'string'})"
      },
      {
        title: "Duración entre eventos de mantenimiento",
        problem: "Dos columnas de fecha están almacenadas como texto y contienen un valor imposible.",
        steps: ["Convertir con manejo explícito de errores.", "Contar fechas convertidas a ausentes.", "Calcular duración solo cuando inicio y fin sean válidos.", "Verificar que la duración no sea negativa."],
        result: "Se identifica el registro inválido y se calcula la duración en horas para los demás eventos.",
        interpretation: "Forzar la conversión sin inspección ocultaría un defecto de captura.",
        code: "df['horas']=(pd.to_datetime(df.fin)-pd.to_datetime(df.inicio)).dt.total_seconds()/3600"
      },
      {
        title: "Coordenadas de centros de distribución",
        problem: "Una tabla mezcla longitud positiva y negativa para ubicaciones en Colombia.",
        steps: ["Definir rangos plausibles de latitud y longitud.", "Marcar longitudes fuera del rango esperado.", "Crear geometrías solo con registros válidos.", "Asignar EPSG:4326 y reproyectar para medir."],
        result: "Dos coordenadas con signo incorrecto quedan en cuarentena antes del mapa.",
        interpretation: "Asignar un CRS no corrige coordenadas erróneas; primero debe validarse el dominio.",
        code: "gdf = gpd.GeoDataFrame(df, geometry=gpd.points_from_xy(df.lon, df.lat), crs=4326)"
      }
    ],
    challenges: [
      { title: "Catálogo de inventario", prompt: "Clasifica SKU, familia, criticidad, costo unitario, fecha de vencimiento y ubicación. Justifica escala, tipo y validación.", criteria: ["nominal", "ordinal", "razón", "fecha", "validación"], rubric: ["Distingue identificador y magnitud.", "Define operaciones permitidas.", "Incluye dominios y ausencias."] },
      { title: "Evento JSON", prompt: "Diseña un evento JSON para registrar una entrega con novedades múltiples y explica qué campos son objetos, listas y escalares.", criteria: ["objeto", "lista", "fecha", "identificador", "novedad"], rubric: ["La estructura refleja repetición.", "Los nombres son inequívocos.", "La fecha usa ISO 8601."] },
      { title: "Cobertura territorial", prompt: "Propón tipos y controles para puntos de clientes y polígonos de zonas de servicio.", criteria: ["punto", "polígono", "CRS", "latitud", "longitud"], rubric: ["Declara CRS.", "Valida rangos.", "Distingue visualización y medición."] }
    ],
    quiz: [
      { question: "¿Qué operación carece de sentido para un identificador nominal?", options: ["Verificar duplicados", "Contar registros", "Calcular el promedio", "Cruzar tablas"], answer: 2, feedback: "Un identificador distingue entidades; su promedio no representa una magnitud." },
      { question: "¿Qué caracteriza a JSON?", options: ["Solo admite tablas planas", "Representa objetos y arreglos anidados", "Siempre contiene coordenadas", "No admite valores nulos"], answer: 1, feedback: "JSON es semiestructurado y puede contener objetos, listas y escalares." },
      { question: "¿Para qué sirve un CRS?", options: ["Eliminar duplicados", "Definir cómo se interpretan coordenadas", "Ordenar categorías", "Comprimir archivos"], answer: 1, feedback: "El sistema de referencia conecta valores coordenados con posiciones y unidades espaciales." }
    ]
  },
  {
    number: 3,
    shortTitle: "Estructuras de datos",
    title: "Estructuras de datos para representar operaciones",
    focus: "Vectores, listas, diccionarios, matrices y data frames",
    summary: "La estructura elegida determina cómo se accede, combina y valida la información. Esta semana compara estructuras básicas y muestra cuándo una tabla es insuficiente.",
    outcome: "Selecciona y construye estructuras de datos coherentes con la granularidad, la heterogeneidad y las operaciones requeridas.",
    theoryTitle: "Representar antes de calcular",
    theory: [
      "Un vector contiene valores de naturaleza homogénea y permite operaciones elemento a elemento. Una matriz agrega dimensiones, pero conserva un único tipo. Las listas permiten combinar objetos heterogéneos; los diccionarios o listas nombradas relacionan claves con valores. El data frame representa observaciones por filas y variables por columnas, y es la estructura central del análisis tabular.",
      "La selección depende de la pregunta. Una matriz resulta adecuada para tiempos máquina-producto; un diccionario facilita acceder a parámetros por código; una lista representa eventos de longitud variable; un data frame soporta filtros, agrupaciones y uniones. Convertir todo a tabla puede duplicar información o esconder jerarquías.",
      "En Ingeniería Industrial, una estructura bien diseñada conserva llaves, evita duplicación y hace explícita la relación entre entidad y atributo. La normalización relacional y la anidación JSON son estrategias diferentes para manejar repetición."
    ],
    concepts: [
      { tag: "Homogeneidad", name: "Vector y matriz", explanation: "Agrupan valores del mismo tipo y favorecen operaciones numéricas consistentes.", example: "Matriz de tiempos estándar por producto y centro de trabajo." },
      { tag: "Heterogeneidad", name: "Lista", explanation: "Contiene objetos de distinto tipo o longitud y conserva jerarquías.", example: "Un pedido con datos generales y una lista variable de productos." },
      { tag: "Acceso", name: "Diccionario", explanation: "Asocia claves únicas con valores y permite consulta directa.", example: "Costo por hora indexado por código de máquina." },
      { tag: "Análisis", name: "Data frame", explanation: "Tabla etiquetada donde cada columna conserva su tipo y cada fila una unidad consistente.", example: "Una fila por lote con tiempos, cantidades, defectos y línea." }
    ],
    decisions: ["Elegir estructura según operación dominante, no por hábito.", "Conservar llaves explícitas al pasar de listas o matrices a tablas.", "Evitar repetir atributos de una entidad en cada evento."],
    errors: ["Crear matrices con texto y números, provocando conversión de todo a texto.", "Usar posiciones numéricas frágiles en vez de nombres de campo.", "Construir data frames donde cada fila representa entidades distintas."],
    controls: ["Comprobar longitud y nombres de cada estructura.", "Validar unicidad de llaves.", "Probar operaciones de acceso, inserción y agregación con casos límite."],
    labTitle: "Selector de estructura",
    labIntro: "Configura homogeneidad, forma y operación requerida para comparar la estructura más apropiada.",
    codeIntro: "Los códigos modelan una orden con líneas de producto y la convierten a una tabla sin perder la llave del pedido.",
    python: String.raw`import pandas as pd

pedido = {
    "id_pedido": "P-1042",
    "cliente": "C-08",
    "lineas": [
        {"sku": "A10", "cantidad": 4, "precio": 18000},
        {"sku": "B04", "cantidad": 2, "precio": 25000}
    ]
}

lineas = pd.json_normalize(pedido, record_path="lineas",
                           meta=["id_pedido", "cliente"])
lineas["valor"] = lineas["cantidad"] * lineas["precio"]
print(lineas)`,
    r: String.raw`library(tibble)
library(tidyr)

pedido <- list(
  id_pedido = "P-1042",
  cliente = "C-08",
  lineas = tibble(
    sku = c("A10", "B04"),
    cantidad = c(4, 2),
    precio = c(18000, 25000)
  )
)

lineas <- pedido$lineas |>
  transform(id_pedido = pedido$id_pedido,
            cliente = pedido$cliente,
            valor = cantidad * precio)
print(lineas)`,
    datasetNote: "La orden anidada y la matriz de tiempos permiten comparar representación jerárquica, tabular y matricial.",
    datasets: [
      { file: "s03_pedido_anidado.json", label: "Pedido anidado", description: "Objeto con líneas de longitud variable" },
      { file: "s03_tiempos_maquina.csv", label: "Tiempos máquina-producto", description: "Base para construir una matriz" }
    ],
    solved: [
      { title: "Matriz de tiempos estándar", problem: "Se requieren tiempos por tres productos y cuatro máquinas para calcular carga.", steps: ["Definir productos como filas y máquinas como columnas.", "Comprobar que cada celda use minutos por unidad.", "Multiplicar cada fila por demanda.", "Sumar por columna para obtener carga de máquina."], result: "La matriz produce la carga total en minutos por máquina.", interpretation: "La homogeneidad numérica hace que la matriz sea más directa que una lista heterogénea.", code: "carga = tiempos.mul(demanda, axis=0).sum(axis=0)" },
      { title: "Parámetros de costo por máquina", problem: "Un algoritmo necesita consultar costo-hora a partir del código de máquina.", steps: ["Construir un diccionario código-costo.", "Validar claves únicas.", "Consultar con valor predeterminado para códigos desconocidos.", "Registrar códigos sin parámetro."], result: "La consulta es directa y los faltantes quedan identificados.", interpretation: "El diccionario representa mejor una relación funcional simple que una búsqueda repetida en listas.", code: "costo = costos.get(codigo, None)" },
      { title: "Explosión de líneas de pedido", problem: "Cada pedido contiene una lista de productos y se necesita analizar demanda por SKU.", steps: ["Mantener metadatos del pedido.", "Expandir la lista de líneas.", "Repetir la llave del pedido en cada línea.", "Agrupar cantidades por SKU."], result: "Se crea una fila por línea sin perder la relación con el pedido.", interpretation: "La expansión cambia la unidad de análisis; debe declararse antes de calcular indicadores.", code: "pd.json_normalize(datos, record_path='lineas', meta=['id_pedido'])" }
    ],
    challenges: [
      { title: "Lista de materiales", prompt: "Representa un producto con componentes y cantidades variables. Compara lista anidada, diccionario y tabla.", criteria: ["producto", "componente", "cantidad", "llave", "estructura"], rubric: ["La estructura admite longitud variable.", "Conserva relación padre-hijo.", "Justifica operaciones futuras."] },
      { title: "Matriz origen-destino", prompt: "Construye la estructura para tiempos entre cuatro centros y valida diagonal y simetría.", criteria: ["matriz", "origen", "destino", "diagonal", "simetría"], rubric: ["Define unidad.", "Controla valores imposibles.", "Explica cuándo la matriz puede ser asimétrica."] },
      { title: "Catálogo de reglas", prompt: "Diseña un diccionario para límites de temperatura por familia de producto y úsalo para validar lotes.", criteria: ["diccionario", "familia", "límite", "validación", "faltante"], rubric: ["Las claves son únicas.", "Maneja familias desconocidas.", "Separa parámetro y observación."] }
    ],
    quiz: [
      { question: "¿Qué estructura exige normalmente un único tipo de dato?", options: ["Lista", "Matriz", "Diccionario", "Objeto JSON"], answer: 1, feedback: "Una matriz homogénea facilita operaciones vectorizadas." },
      { question: "¿Qué cambia al expandir líneas de pedido?", options: ["El lenguaje", "La unidad de análisis", "El sistema operativo", "El delimitador"], answer: 1, feedback: "La tabla resultante pasa de pedido a línea de pedido." },
      { question: "¿Cuándo es útil un diccionario?", options: ["Para asociar claves únicas con valores", "Para reemplazar cualquier base", "Solo para gráficos", "Para promediar categorías"], answer: 0, feedback: "El acceso por clave es su ventaja central." }
    ]
  },
  {
    number: 4,
    shortTitle: "Control y funciones",
    title: "Control de flujo, funciones y reglas de negocio",
    focus: "Condiciones, iteración, vectorización y validación",
    summary: "Las reglas industriales deben transformarse en procedimientos deterministas, verificables y reutilizables. Esta semana distingue decisiones condicionales, ciclos, operaciones vectorizadas y funciones.",
    outcome: "Implementa reglas de negocio mediante condiciones y funciones, prueba casos límite y evita iteraciones innecesarias.",
    theoryTitle: "Del procedimiento operativo al algoritmo",
    theory: [
      "Una condición selecciona una acción según una expresión lógica. Un ciclo repite una operación, mientras la vectorización aplica una regla a colecciones completas usando implementaciones optimizadas. Una función encapsula entradas, transformaciones y salidas; su contrato debe declarar tipos esperados, unidades y comportamiento ante valores inválidos.",
      "Traducir una política a código exige resolver ambigüedades. «Inventario bajo» debe convertirse en una comparación con punto de reorden; «pedido urgente» necesita criterios y precedencia. Las reglas solapadas requieren un orden explícito. Los casos frontera, como igualdad con el límite o datos faltantes, deben probarse.",
      "Una función confiable no depende de variables ocultas, produce resultados reproducibles y emite errores informativos. Las pruebas con valores normales, extremos, ausentes e inválidos reducen el riesgo de automatizar una interpretación equivocada."
    ],
    concepts: [
      { tag: "Decisión", name: "Condicional", explanation: "Evalúa una proposición y ejecuta una rama según su valor lógico.", example: "Clasificar un lote como conforme si todas las mediciones están dentro de tolerancia." },
      { tag: "Repetición", name: "Iteración", explanation: "Repite pasos cuando cada elemento requiere estado o una operación no vectorizable.", example: "Procesar archivos mensuales y registrar resultado por archivo." },
      { tag: "Rendimiento", name: "Vectorización", explanation: "Aplica operaciones a columnas o arreglos completos con menos código y mayor eficiencia.", example: "Calcular valor de inventario para todos los SKU." },
      { tag: "Reutilización", name: "Función y contrato", explanation: "Encapsula lógica con parámetros, validaciones, salida y documentación.", example: "Función de punto de reorden con demanda, plazo y stock de seguridad." }
    ],
    decisions: ["Usar vectorización para reglas independientes por fila.", "Usar ciclos cuando exista dependencia secuencial o procesamiento de archivos.", "Separar cálculo, validación y presentación en funciones diferentes."],
    errors: ["Omitir el caso de igualdad en los límites.", "Modificar variables globales dentro de funciones.", "Construir cadenas extensas de if sin documentar prioridad."],
    controls: ["Pruebas para casos normal, frontera, ausente e inválido.", "Mensajes de error con nombre de variable y regla violada.", "Tabla de decisión que anteceda al código."],
    labTitle: "Motor de reglas de abastecimiento",
    labIntro: "Modifica inventario, demanda y plazo para observar cómo cambian punto de reorden, alerta y recomendación.",
    codeIntro: "Se implementa y prueba una función de punto de reorden con validaciones de dominio.",
    python: String.raw`def punto_reorden(demanda_diaria, plazo_dias, stock_seguridad):
    valores = [demanda_diaria, plazo_dias, stock_seguridad]
    if any(v is None for v in valores):
        raise ValueError("No se admiten valores ausentes")
    if any(v < 0 for v in valores):
        raise ValueError("Las entradas deben ser no negativas")
    return demanda_diaria * plazo_dias + stock_seguridad

inventario = 180
reorden = punto_reorden(25, 6, 40)
estado = "ordenar" if inventario <= reorden else "cubierto"
print(reorden, estado)`,
    r: String.raw`punto_reorden <- function(demanda_diaria, plazo_dias, stock_seguridad) {
  valores <- c(demanda_diaria, plazo_dias, stock_seguridad)
  if (any(is.na(valores))) stop("No se admiten valores ausentes")
  if (any(valores < 0)) stop("Las entradas deben ser no negativas")
  demanda_diaria * plazo_dias + stock_seguridad
}

inventario <- 180
reorden <- punto_reorden(25, 6, 40)
estado <- ifelse(inventario <= reorden, "ordenar", "cubierto")
print(c(reorden = reorden, estado = estado))`,
    datasetNote: "La tabla contiene inventario, demanda, plazo y criticidad para validar reglas simples y prioridades compuestas.",
    datasets: [
      { file: "s04_reglas_inventario.csv", label: "Reglas de inventario", description: "Casos normales, frontera y faltantes" },
      { file: "s04_tabla_decision.xlsx", label: "Tabla de decisión", description: "Plantilla para ordenar reglas" }
    ],
    solved: [
      { title: "Punto de reorden", problem: "Un SKU consume 25 unidades diarias, tarda 6 días en reponerse y requiere 40 unidades de seguridad.", steps: ["Calcular demanda durante el plazo: 25 × 6 = 150.", "Agregar stock de seguridad: 150 + 40.", "Comparar inventario disponible con 190.", "Definir igualdad como condición de reorden."], result: "Punto de reorden = 190 unidades; con inventario 180 debe emitirse orden.", interpretation: "La regla convierte parámetros de abastecimiento en una decisión auditable.", code: "reorden = 25*6+40; ordenar = inventario <= reorden" },
      { title: "Clasificación de defectos por severidad", problem: "La política prioriza defecto crítico, luego reincidencia y finalmente tasa de defectos.", steps: ["Construir tabla de decisión.", "Ordenar condiciones por prioridad.", "Aplicar selección vectorizada.", "Probar un caso que cumple dos reglas."], result: "El lote con defecto crítico recibe prioridad alta aunque su tasa sea moderada.", interpretation: "Sin precedencia explícita, dos analistas podrían asignar categorías diferentes.", code: "np.select([critico, reincidente, tasa>.03], ['alta','media','media'], default='baja')" },
      { title: "Procesamiento de archivos mensuales", problem: "Doce archivos deben validarse y consolidarse, registrando errores por archivo.", steps: ["Iterar rutas, porque cada lectura puede fallar.", "Encapsular validación en una función.", "Capturar excepción y continuar.", "Concatenar únicamente archivos válidos."], result: "Diez archivos se consolidan y dos quedan reportados con causa.", interpretation: "El ciclo es pertinente porque existe una operación de entrada/salida y manejo individual de errores.", code: "for ruta in rutas:\n    try: validos.append(validar(pd.read_csv(ruta)))\n    except Exception as e: log.append((ruta,str(e)))" }
    ],
    challenges: [
      { title: "Política de inspección", prompt: "Construye reglas para decidir inspección total, muestreo o liberación según proveedor, criticidad y reincidencia.", criteria: ["prioridad", "condición", "frontera", "faltante", "prueba"], rubric: ["La precedencia es explícita.", "Incluye casos límite.", "La salida cambia una acción."] },
      { title: "Tarifa de transporte", prompt: "Implementa una función de tarifa con peso, distancia, recargo y mínimo facturable.", criteria: ["peso", "distancia", "recargo", "mínimo", "validación"], rubric: ["Valida no negatividad.", "Separa cálculo y formato.", "Prueba el mínimo facturable."] },
      { title: "Alerta de capacidad", prompt: "Vectoriza una regla para clasificar utilización de recursos y compara con una solución mediante ciclo.", criteria: ["utilización", "vectorización", "ciclo", "comparación", "rendimiento"], rubric: ["Ambas salidas coinciden.", "Explica la elección.", "Mide o argumenta complejidad."] }
    ],
    quiz: [
      { question: "¿Cuándo es preferible vectorizar?", options: ["Cuando cada fila usa una regla independiente", "Cuando cada paso depende del anterior", "Cuando se leen archivos distintos", "Cuando se requiere interacción humana"], answer: 0, feedback: "Las operaciones por columna suelen ser más claras y eficientes." },
      { question: "¿Qué debe declarar una función profesional?", options: ["Solo el nombre", "Entradas, validaciones y salida", "Únicamente la fórmula", "El color del gráfico"], answer: 1, feedback: "El contrato permite usar y probar la función con seguridad." },
      { question: "¿Por qué probar valores frontera?", options: ["Para aumentar filas", "Para verificar el comportamiento exacto en los límites", "Para evitar documentación", "Para convertir texto"], answer: 1, feedback: "Los errores de comparación aparecen con frecuencia en igualdad y extremos." }
    ]
  },
  {
    number: 5,
    shortTitle: "Entornos y reproducibilidad",
    title: "Entornos, librerías y proyectos reproducibles",
    focus: "Dependencias, carpetas, rutas, notebooks y bitácora",
    summary: "Un análisis reproducible puede ejecutarse de nuevo con los mismos datos, código, dependencias y parámetros. Esta semana organiza proyectos y controla el entorno.",
    outcome: "Configura un proyecto reproducible en Python y RStudio con estructura de carpetas, dependencias, rutas relativas, parámetros y bitácora.",
    theoryTitle: "Reproducibilidad como control de calidad",
    theory: [
      "El entorno de ejecución incluye versión del lenguaje, librerías y sistema operativo. Si las dependencias no se registran, una actualización puede modificar resultados o impedir la ejecución. Los entornos virtuales de Python y los proyectos con renv en R aíslan dependencias y permiten reconstruirlas.",
      "La estructura de carpetas debe separar datos originales, datos procesados, código, resultados y documentación. Los datos originales se tratan como inmutables; las transformaciones generan nuevas salidas. Las rutas relativas permiten mover el proyecto sin reescribir direcciones locales.",
      "Un notebook es útil para exploración y narrativa, pero puede ocultar el orden real de ejecución. Para procesos repetibles conviene trasladar funciones estables a scripts o módulos. La bitácora registra fecha, versión de datos, parámetros, advertencias y salidas."
    ],
    concepts: [
      { tag: "Aislamiento", name: "Entorno de proyecto", explanation: "Conjunto controlado de versiones del lenguaje y librerías.", example: "Un entorno para el reporte mensual sin afectar otros análisis." },
      { tag: "Portabilidad", name: "Ruta relativa", explanation: "Dirección calculada desde la raíz del proyecto, no desde una carpeta personal.", example: "data/raw/pedidos.csv en lugar de C:/Users/..." },
      { tag: "Trazabilidad", name: "Dependencia y bloqueo", explanation: "Registro de paquetes y versiones necesarias para reconstruir el entorno.", example: "requirements.txt, pyproject.toml o renv.lock." },
      { tag: "Auditoría", name: "Bitácora de ejecución", explanation: "Evidencia estructurada de parámetros, tiempos, advertencias y artefactos.", example: "Log del reporte de inventario con fecha de corte y filas procesadas." }
    ],
    decisions: ["Mantener datos originales inmutables.", "Usar notebooks para exploración y módulos para lógica reutilizable.", "Registrar versiones y parámetros junto con cada salida."],
    errors: ["Incluir rutas personales absolutas.", "Instalar paquetes sin registrar versión.", "Ejecutar celdas fuera de orden y entregar un notebook no reproducible."],
    controls: ["Ejecutar el proyecto desde una carpeta limpia.", "Recrear el entorno con el archivo de bloqueo.", "Generar log con fecha, conteos de entrada y salida y hash de archivo."],
    labTitle: "Arquitectura de un proyecto analítico",
    labIntro: "Activa o desactiva prácticas del proyecto y observa el nivel de reproducibilidad y los riesgos pendientes.",
    codeIntro: "Los ejemplos resuelven rutas desde la raíz y escriben una bitácora mínima de ejecución.",
    python: String.raw`from pathlib import Path
import json, platform
from datetime import datetime

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "data" / "raw" / "pedidos.csv"
OUT = ROOT / "data" / "processed" / "pedidos_limpios.csv"
OUT.parent.mkdir(parents=True, exist_ok=True)

log = {
    "ejecutado_en": datetime.now().isoformat(),
    "python": platform.python_version(),
    "entrada": str(RAW.relative_to(ROOT)),
    "salida": str(OUT.relative_to(ROOT))
}
(ROOT / "logs").mkdir(exist_ok=True)
(ROOT / "logs" / "ejecucion.json").write_text(
    json.dumps(log, indent=2), encoding="utf-8"
)`,
    r: String.raw`library(here)
library(jsonlite)

entrada <- here("data", "raw", "pedidos.csv")
salida <- here("data", "processed", "pedidos_limpios.csv")
dir.create(dirname(salida), recursive = TRUE, showWarnings = FALSE)

log <- list(
  ejecutado_en = format(Sys.time(), "%Y-%m-%dT%H:%M:%S"),
  r = R.version.string,
  entrada = entrada,
  salida = salida
)
dir.create(here("logs"), showWarnings = FALSE)
write_json(log, here("logs", "ejecucion.json"),
           pretty = TRUE, auto_unbox = TRUE)`,
    datasetNote: "El paquete de proyecto contiene una estructura deliberadamente incompleta para que el estudiante detecte rutas, dependencias y artefactos faltantes.",
    datasets: [
      { file: "s05_proyecto_reproducible.zip", label: "Proyecto de práctica", description: "Carpetas, script, configuración y datos" },
      { file: "s05_auditoria_entorno.csv", label: "Lista de auditoría", description: "Hallazgos de reproducibilidad" }
    ],
    solved: [
      { title: "Ruta personal que falla en otro equipo", problem: "Un script usa C:/Usuarios/Ana/Escritorio/pedidos.csv.", steps: ["Definir raíz del proyecto.", "Mover datos a data/raw.", "Construir ruta relativa.", "Ejecutar desde otra ubicación."], result: "El script funciona después de mover la carpeta completa.", interpretation: "La portabilidad depende de la relación interna entre archivos, no de la máquina del autor.", code: "ROOT / 'data' / 'raw' / 'pedidos.csv'" },
      { title: "Entorno con versiones incompatibles", problem: "El reporte funcionó con una versión anterior de una librería y ahora cambia tipos.", steps: ["Registrar versión actual.", "Crear archivo de dependencias.", "Instalar en entorno limpio.", "Comparar salida de prueba."], result: "La salida vuelve a ser estable en el entorno reconstruido.", interpretation: "Fijar dependencias permite diagnosticar cambios y repetir resultados.", code: "python -m venv .venv\npip freeze > requirements.txt" },
      { title: "Notebook ejecutado fuera de orden", problem: "Una celda usa una variable creada manualmente en una ejecución anterior.", steps: ["Reiniciar kernel.", "Ejecutar todas las celdas en orden.", "Mover constantes a una celda de parámetros.", "Extraer función reutilizable."], result: "El notebook se ejecuta de principio a fin sin estado oculto.", interpretation: "La ejecución limpia es una prueba mínima de reproducibilidad.", code: "PARAMETROS = {'fecha_corte':'2026-07-31','umbral':0.95}" }
    ],
    challenges: [
      { title: "Auditoría de carpetas", prompt: "Revisa el proyecto descargable y propone una estructura para datos originales, procesados, código, reportes y logs.", criteria: ["raw", "processed", "src", "reports", "logs"], rubric: ["Separa entradas y salidas.", "Usa nombres estables.", "Explica qué artefactos no deben editarse."] },
      { title: "Reconstrucción de entorno", prompt: "Diseña instrucciones para reconstruir el proyecto en otra máquina con Python y con R.", criteria: ["versión", "dependencias", "entorno", "renv", "prueba"], rubric: ["Incluye versiones.", "Define una verificación.", "Evita rutas personales."] },
      { title: "Bitácora de reporte", prompt: "Define qué campos debe registrar un informe automático de abastecimiento.", criteria: ["fecha", "entrada", "filas", "parámetros", "salida"], rubric: ["Permite auditoría.", "Registra advertencias.", "No expone datos sensibles."] }
    ],
    quiz: [
      { question: "¿Qué carpeta debe conservar datos sin modificar?", options: ["reports", "data/raw", "src", "logs"], answer: 1, feedback: "La capa raw conserva la evidencia original." },
      { question: "¿Qué riesgo tiene un notebook ejecutado fuera de orden?", options: ["Usa menos memoria", "Depende de estado oculto", "Produce rutas relativas", "Bloquea versiones"], answer: 1, feedback: "El resultado puede depender de variables no creadas en la secuencia visible." },
      { question: "¿Qué aporta un archivo de bloqueo?", options: ["Una gráfica", "Versiones reproducibles de dependencias", "Más filas", "Una unidad de análisis"], answer: 1, feedback: "Permite reconstruir el entorno con versiones conocidas." }
    ]
  },
  {
    number: 6,
    shortTitle: "CSV, Excel y texto",
    title: "Lectura y validación de archivos CSV, Excel y texto",
    focus: "Delimitadores, hojas, encabezados, codificación y esquema",
    summary: "Importar no equivale a comprender. Esta semana desarrolla por separado la lectura de CSV, Excel y archivos delimitados, tanto en Python como en RStudio.",
    outcome: "Carga archivos tabulares heterogéneos, especifica parámetros de importación y valida esquema, tipos, encabezados y conteos.",
    theoryTitle: "La importación es una hipótesis sobre el archivo",
    theory: [
      "Un CSV es texto delimitado: su extensión no garantiza que use coma, codificación UTF-8, punto decimal o una sola línea de encabezado. El lector debe especificar separador, codificación, símbolo decimal, valores ausentes y tipos críticos. Una importación que no produce error todavía puede haber dividido columnas incorrectamente.",
      "Excel es un libro con hojas, rangos, fórmulas, celdas combinadas y filas informativas. La selección de hoja, encabezado y rango forma parte del proceso. Los resultados calculados pueden depender de si la biblioteca lee fórmulas o valores almacenados. El formato visual no reemplaza un esquema de datos.",
      "Después de cargar, se valida número de filas y columnas, nombres, tipos, llaves, rangos y totales de control. Comparar el total monetario o la cantidad de órdenes con una cifra del sistema fuente ayuda a detectar omisiones silenciosas."
    ],
    concepts: [
      { tag: "CSV", name: "Delimitador y codificación", explanation: "Separador de campos y regla para interpretar bytes como caracteres.", example: "Archivo con punto y coma y codificación latin-1." },
      { tag: "Excel", name: "Hoja, rango y encabezado", explanation: "Ubicación exacta de la tabla dentro del libro.", example: "Hoja Pedidos, encabezado en fila 4, columnas A:H." },
      { tag: "Esquema", name: "Tipos declarados", explanation: "Contrato sobre nombres, orden, tipo, dominio y nulabilidad.", example: "id como texto, fecha como fecha y valor como decimal." },
      { tag: "Control", name: "Reconciliación", explanation: "Comparación de conteos y totales con el sistema fuente.", example: "1.248 órdenes y valor facturado de control." }
    ],
    decisions: ["Inspeccionar las primeras líneas como texto antes de importar.", "Declarar tipos de identificadores y fechas.", "Validar cada hoja por separado antes de concatenar."],
    errors: ["Aceptar separador inferido sin comprobar columnas.", "Leer códigos como números y perder ceros iniciales.", "Usar la primera hoja de Excel por posición sin verificar nombre."],
    controls: ["Contrato de columnas esperadas.", "Conteo de filas, llaves duplicadas y valores no convertidos.", "Total de control comparado con la fuente."],
    labTitle: "Inspector de importación",
    labIntro: "Cambia separador, fila de encabezado y regla de ausentes para observar cómo se altera la tabla interpretada.",
    codeIntro: "Los ejemplos muestran rutas distintas para CSV y Excel, con esquema explícito y validación posterior.",
    python: String.raw`import pandas as pd

# CSV: delimitador, decimal, ausentes y tipos explícitos
csv = pd.read_csv(
    "s06_pedidos_semicolon.csv",
    sep=";", decimal=",", encoding="utf-8",
    na_values=["NA", "SIN DATO", ""],
    dtype={"id_pedido": "string"}
)
csv["fecha"] = pd.to_datetime(csv["fecha"], format="%d/%m/%Y", errors="coerce")

# Excel: hoja y encabezado específicos
xls = pd.read_excel(
    "s06_operacion_multihoja.xlsx",
    sheet_name="Produccion", header=2,
    dtype={"lote": "string"}
)

esperadas = {"id_pedido", "fecha", "cantidad", "valor"}
assert esperadas.issubset(csv.columns)
print(csv.shape, csv.isna().sum())`,
    r: String.raw`library(readr)
library(readxl)
dplyr::local_options(dplyr.summarise.inform = FALSE)

# CSV con punto y coma y coma decimal
csv <- read_delim(
  "s06_pedidos_semicolon.csv",
  delim = ";", locale = locale(decimal_mark = ","),
  na = c("NA", "SIN DATO", ""),
  col_types = cols(
    id_pedido = col_character(),
    fecha = col_date(format = "%d/%m/%Y"),
    cantidad = col_double(),
    valor = col_double()
  )
)

# Excel con hoja y encabezado en la tercera fila
xls <- read_excel(
  "s06_operacion_multihoja.xlsx",
  sheet = "Produccion", skip = 2,
  col_types = c("text", "date", "numeric", "numeric")
)

stopifnot(all(c("id_pedido","fecha","cantidad","valor") %in% names(csv)))
print(sapply(csv, \(x) sum(is.na(x))))`,
    datasetNote: "Se incluyen un CSV con punto y coma y coma decimal, un libro Excel con dos hojas y encabezados desplazados, y un TXT tabulado.",
    datasets: [
      { file: "s06_pedidos_semicolon.csv", label: "Pedidos CSV", description: "Punto y coma, coma decimal y ausentes" },
      { file: "s06_operacion_multihoja.xlsx", label: "Operación Excel", description: "Hojas Producción y Calidad" },
      { file: "s06_eventos_tab.txt", label: "Eventos TXT", description: "Campos separados por tabulación" }
    ],
    solved: [
      { title: "CSV interpretado en una sola columna", problem: "El archivo usa punto y coma, pero el lector supone coma.", steps: ["Abrir las primeras líneas como texto.", "Identificar ; como delimitador.", "Definir coma como separador decimal.", "Comprobar cuatro columnas y total de valor."], result: "La tabla queda con 4 columnas y 120 filas; el total coincide con el control.", interpretation: "El lector no falló al crear una columna única; la validación de esquema detectó el problema.", code: "pd.read_csv(ruta, sep=';', decimal=',')" },
      { title: "Excel con encabezado desplazado", problem: "La hoja contiene título y fecha de actualización antes de la tabla.", steps: ["Listar nombres de hojas.", "Inspeccionar primeras seis filas sin encabezado.", "Usar skip=2 o header=2.", "Renombrar y validar columnas."], result: "La fila 3 se reconoce como encabezado y no como dato.", interpretation: "La posición del encabezado es parte del contrato de importación.", code: "pd.read_excel(ruta, sheet_name='Produccion', header=2)" },
      { title: "Archivo TXT con tabulaciones", problem: "Los eventos vienen en texto con tabulador, fecha ISO y campo vacío.", steps: ["Definir tabulador como delimitador.", "Tratar cadena vacía como ausente.", "Convertir fecha con zona horaria.", "Verificar unicidad del id_evento."], result: "Los eventos se cargan en cinco columnas y se detecta un id duplicado.", interpretation: "El formato TXT exige el mismo rigor de esquema que CSV.", code: "pd.read_csv('eventos.txt', sep='\\t', parse_dates=['fecha_evento'])" }
    ],
    challenges: [
      { title: "Auditoría de importación CSV", prompt: "Carga el CSV descargable en Python y R, documenta parámetros y demuestra que ambos producen el mismo total.", criteria: ["delimitador", "decimal", "ausente", "tipo", "total"], rubric: ["Los parámetros son explícitos.", "La reconciliación coincide.", "Documenta valores no convertidos."] },
      { title: "Consolidación de hojas Excel", prompt: "Une Producción y Calidad por lote después de validar granularidad, tipos y duplicados.", criteria: ["hoja", "lote", "granularidad", "duplicado", "unión"], rubric: ["No duplica lotes.", "Conserva filas sin inspección.", "Explica la cardinalidad."] },
      { title: "Detector de formato", prompt: "Escribe una función que reciba una ruta CSV o TXT y aplique parámetros según extensión y separador.", criteria: ["función", "extensión", "separador", "esquema", "error"], rubric: ["Maneja extensiones desconocidas.", "Valida columnas.", "Devuelve errores informativos."] }
    ],
    quiz: [
      { question: "¿Qué debe verificarse inmediatamente después de importar?", options: ["Solo el primer valor", "Esquema, tipos y controles", "El color de Excel", "La versión del navegador"], answer: 1, feedback: "La carga técnica debe reconciliarse con el contrato y la fuente." },
      { question: "¿Cómo se indica una hoja específica en pandas?", options: ["tab_name", "sheet_name", "worksheet_id", "page"], answer: 1, feedback: "read_excel utiliza sheet_name." },
      { question: "¿Por qué declarar id_pedido como texto?", options: ["Para promediarlo", "Para conservar formato y semántica de identificador", "Para hacerlo fecha", "Para borrar duplicados"], answer: 1, feedback: "Los identificadores pueden contener ceros y no son magnitudes." }
    ]
  }
].sort((a, b) => a.number - b.number);

export const sources = [
  {
    type: "Documentación oficial",
    name: "pandas: herramientas de entrada y salida",
    use: "Lectura y escritura de CSV, Excel, JSON, SQL y otros formatos.",
    url: "https://pandas.pydata.org/docs/user_guide/io.html"
  },
  {
    type: "Documentación oficial",
    name: "readr: lectura de datos rectangulares",
    use: "Importación controlada de archivos delimitados en R.",
    url: "https://readr.tidyverse.org/"
  },
  {
    type: "Documentación oficial",
    name: "readxl: archivos Excel en R",
    use: "Lectura de hojas, rangos y tipos desde libros xls y xlsx.",
    url: "https://readxl.tidyverse.org/"
  },
  {
    type: "Documentación oficial",
    name: "GeoPandas: entrada y salida geoespacial",
    use: "Lectura de GeoJSON, shapefile y otras fuentes espaciales.",
    url: "https://geopandas.org/en/stable/docs/user_guide/io.html"
  },
  {
    type: "Documentación oficial",
    name: "sf: datos espaciales en R",
    use: "Objetos espaciales, CRS, operaciones geométricas y lectura de capas.",
    url: "https://r-spatial.github.io/sf/"
  },
  {
    type: "Repositorio abierto",
    name: "Datos Abiertos Colombia",
    use: "Fuentes gubernamentales para proyectos industriales y territoriales.",
    url: "https://www.datos.gov.co/"
  },
  {
    type: "Repositorio abierto",
    name: "UCI Machine Learning Repository",
    use: "Datasets documentados para ampliar prácticas y proyectos.",
    url: "https://archive.ics.uci.edu/"
  },
  {
    type: "Estándar técnico",
    name: "JSON Data Interchange Format",
    use: "Especificación formal de sintaxis y estructura JSON.",
    url: "https://www.rfc-editor.org/rfc/rfc8259"
  }
];
