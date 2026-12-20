DPO.temas.push({
n: 3, id: 'd3', listo: true, tex: 'cromo', tol: 0.01,
titulo: 'Diseño de proceso',
sub: 'Clasificación de los procesos, proyecto, job shop, batch, flow shop y continuo, cómo se diseña un proceso, matriz producto–proceso, documentos y análisis de capacidad (Gantt, tiempo de flujo, tiempo de ciclo, cuello de botella)',
formulas: [],

explicacion: [
{ t: '1. Qué es diseñar un proceso', html: `
<p>Diseñar un proceso de fabricación es definir <b>de manera estructurada cómo se transformarán las materias primas en un producto terminado</b> que cumpla los requisitos de calidad, coste y tiempo.</p>
<p>El diseño del proceso especifica el modo en que se desarrollarán las actividades de la función de operaciones: guía la elección de las <b>tecnologías</b> y dicta <b>cuándo y cuántos recursos productivos</b> adquirir. Su objetivo es <b>ajustar y equilibrar las capacidades</b> de las distintas partes del proceso para maximizar la producción o minimizar los costes con los recursos disponibles.</p>
<p>Preguntas típicas: ¿cuántos operarios trabajan? ¿qué tareas hace cada uno? ¿cuántas máquinas de cada tipo? ¿cuál es la producción diaria? ¿cuántas horas y turnos? ¿cuál es la utilización de cada recurso?</p>
<div class="note">“Los productos son fácilmente copiables; son los <b>procesos</b> los que marcan la diferencia.” El diseño del proceso consiste en seleccionar inputs, operaciones, flujos de trabajo y métodos, equilibrando <b>materias primas, destrezas humanas y maquinaria</b>.</div>
<h4>Ejemplo de las diapositivas: dos máquinas en serie</h4>
<p>Máquina 1 tarda 20 min por pieza y máquina 2, 40 min. Para fabricar 100 piezas: la primera sale a los 20 + 40 = <b>60 min</b> (tiempo de flujo) y luego sale una cada <b>40 min</b> (marca la máquina más lenta, el cuello de botella). Total = 60 + 99 × 40 = <b>4.020 min</b>. Si se reequilibran las capacidades (por ejemplo, duplicando la máquina lenta), el tiempo baja.</p>` },

{ t: '2. Clasificación de los procesos productivos', html: `
<h4>Según el grado de mecanización</h4>
<ul><li><b>Artesanal:</b> uso intensivo de mano de obra (sastrería, modista).</li>
<li><b>Mecanizada:</b> maquinaria con supervisión humana (fábricas textiles).</li>
<li><b>Automatizada:</b> controlada por máquinas y robots (ensamblaje de automóviles).</li></ul>
<h4>Según el grado de estandarización</h4>
<ul><li><b>MTO (Make To Order), bajo pedido:</b> se fabrica tras recibir la orden (muebles a medida, trajes de sastre).</li>
<li><b>MTS (Make To Stock), para inventario:</b> productos estándar que se almacenan y se venden después (supermercado).</li>
<li><b>ATO (Assemble To Order), ensamblado contra pedido:</b> piezas estándar que se ensamblan según el cliente (ordenadores configurados).</li></ul>
<h4>Según la continuidad del flujo</h4>
<ul><li><b>Discretos:</b> unidades individuales identificables (sillas, juguetes).</li>
<li><b>Continuos:</b> el producto fluye sin interrupciones y no se distingue en unidades (cemento, cerveza, papel).</li></ul>
<h4>Según la naturaleza de la producción</h4>
<ul><li><b>Por proyectos:</b> productos únicos y complejos (edificio, barco).</li>
<li><b>Intermitente o por lotes:</b> pequeños lotes de productos similares (panaderías, imprentas, talleres).</li>
<li><b>En serie o en línea:</b> gran volumen de productos estandarizados (automóviles, electrodomésticos).</li>
<li><b>Continua:</b> proceso ininterrumpido y automatizado (refinerías, químicas, electricidad).</li></ul>
<h4>Clasificación más extendida</h4>
<div class="tbl"><table><thead><tr><th>Tipo</th><th>Ejemplos</th></tr></thead><tbody>
<tr><td><b>Proyecto</b></td><td>Barcos, aviones, depósitos, puentes</td></tr>
<tr><td><b>Lotes · Job shop</b> (taller)</td><td>Hospitales, talleres de coches, imprentas, gimnasios</td></tr>
<tr><td><b>Lotes · Batch</b></td><td>Locomotoras, maquinaria pesada</td></tr>
<tr><td><b>Flow shop</b> (en línea)</td><td>Electrodomésticos, automóviles</td></tr>
<tr><td><b>Continua</b></td><td>Cerveza, plásticos, chocolates, refinería</td></tr></tbody></table></div>` },

{ t: '3. Los tipos de proceso en detalle', html: `
<h4>Proyecto</h4>
<ul><li>Estrictamente <b>no hay flujo de producto</b>, sino una secuencia de tareas definida para cada caso.</li>
<li>Materiales, herramientas y personal <b>se trasladan</b> a donde se fabrica el producto.</li>
<li>Personal cualificado que trabaja con instrucciones generales.</li>
<li>Uso intenso de ciertos recursos en algunas tareas, que luego apenas se usan.</li></ul>
<h4>Por lotes: job shop (taller)</h4>
<ul><li>Productos <b>muy variados</b> en cantidades (lotes) pequeñas.</li>
<li>Job shop: muy baja automatización. Batch: pocos productos y baja automatización.</li>
<li>Instalaciones organizadas por <b>actividades o procesos</b>; cada pedido sigue <b>su propia hoja de ruta</b>.</li>
<li>Máquinas versátiles y trabajadores cualificados; normalmente <b>altos costes y baja utilización</b>.</li>
<li><b>Ventajas:</b> flexibilidad, menor inversión en equipo, mayor fiabilidad, diversidad de tareas.</li>
<li><b>Inconvenientes:</b> transportes poco eficientes, tiempos de ejecución elevados, difícil planificar y controlar, coste unitario más alto, baja productividad.</li></ul>
<p>Ejemplos: taller de mecanizado a medida, imprenta, pastelería de encargo, taller de coches, sastrería. Tienen en común <b>alta flexibilidad, bajo volumen y coste unitario alto</b>.</p>
<h4>Flow shop (en línea)</h4>
<ul><li>Instalaciones organizadas como <b>líneas de ensamblaje</b>, con módulos fabricados previamente que se combinan en muchas opciones finales.</li>
<li>Menos flexible que el job shop, pero <b>más eficiente</b>.</li>
<li><b>Ventajas:</b> manejo de materiales sencillo, poco trabajo en curso, tiempos mínimos, planificación y control simples, tareas simples.</li>
<li><b>Inconvenientes:</b> todos dependen de todos, poca flexibilidad, <b>cuellos de botella</b>, inversión elevada, trabajos monótonos.</li></ul>
<h4>Proceso continuo</h4>
<ul><li>Producción <b>sin interrupciones</b>, flujo constante de materiales, grandes volúmenes de un producto muy estandarizado.</li>
<li>Equipos muy especializados, costosos y automatizados; los trabajadores supervisan y mantienen.</li>
<li><b>Requisitos:</b> demanda uniforme, producto estandarizado, materiales a tiempo, operaciones definidas, calidad determinada, mantenimiento preventivo, etapas equilibradas.</li>
<li><b>Ventajas:</b> menos mano de obra directa, alta precisión y calidad, fallos fácilmente detectables, planificación precisa, sin periodos ociosos, mínimo inventario en curso y transporte, fácil control.</li></ul>
<h4>Comparativa</h4>
<div class="tbl"><table><thead><tr><th>Configuración</th><th>Homogeneidad / repetitividad</th><th>Producto</th><th>Intensidad de capital</th><th>Flexibilidad</th><th>Participación del cliente</th><th>Volumen</th></tr></thead><tbody>
<tr><td>Continua</td><td>Alta</td><td>Estándar</td><td>Automatización e inversión altas</td><td>Inflexible</td><td>Nula</td><td>Muy grande</td></tr>
<tr><td>Línea</td><td>Media</td><td>Varias opciones</td><td>Media</td><td>Baja</td><td>Baja</td><td>Medio/grande</td></tr>
<tr><td>Batch</td><td>Baja</td><td>Muchas opciones</td><td>Baja</td><td>Media</td><td>Media</td><td>Bajo</td></tr>
<tr><td>Taller</td><td>Muy baja</td><td>A medida</td><td>Escasa</td><td>Alta</td><td>Alta</td><td>Muy bajo</td></tr>
<tr><td>Proyecto</td><td>Nula</td><td>Único</td><td>Nula</td><td>Alta</td><td>Alta</td><td>Uno o pocos</td></tr></tbody></table></div>` },

{ t: '4. Cómo se diseña un proceso', html: `
<ol><li><b>Del diseño del producto:</b> especificaciones técnicas y normativas, materiales (dimensiones, tolerancias, acabados), volúmenes (prototipo, lotes, masa), propiedades necesarias, alternativas según el material.</li>
<li><b>Selección de procesos:</b> principales (mecanizado, inyección, 3D) y secundarios (tratamientos, recubrimientos), con sus limitaciones.</li>
<li><b>Diseño del flujo:</b> ordenar las operaciones en una ruta (diagrama de proceso), entradas y salidas de cada etapa, tipo de producción (línea, células, lotes).</li>
<li><b>Selección de equipos:</b> según proceso, capacidad y precisión; utillajes, moldes, matrices.</li>
<li><b>Parámetros de las operaciones:</b> tiempos estándar, velocidades, temperaturas; ergonomía y controles de calidad en puntos críticos.</li>
<li><b>Distribución en planta básica:</b> ubicar equipos para optimizar el flujo, reducir transportes y cuellos de botella, espacios para almacén, inspección, mantenimiento y seguridad.</li>
<li><b>Análisis económico:</b> costes de materiales, mano de obra, energía y amortización; comparar alternativas; ROI y coste unitario.</li>
<li><b>Prueba piloto y mejora continua:</b> prototipo o lote piloto, detectar fallos y desperdicios, documentar y estandarizar.</li></ol>
<div class="note"><b>Ejemplo: botella reutilizable</b> (50.000 uds/semana, acero 304). Proceso: corte en discos → embutición profunda → recorte y calibrado → formado del cuello y rosca → soldadura del fondo (si hace falta) → pulido → tratamiento superficial → fabricación del tapón (inyección) → montaje → control de calidad → empaque. Equipos: prensa de embutición, CNC, soldadura láser/TIG, pulidoras, cabina de pintura, inyectora.</div>` },

{ t: '5. Estrategias de proceso: matriz producto–proceso', html: `
<p>Relaciona el <b>ciclo de vida del producto</b> (de bajo volumen y poca estandarización a alto volumen y <i>commodity</i>) con el <b>ciclo de vida del proceso</b> (taller → lotes → línea → continuo). Las empresas eficientes están en la <b>diagonal</b>:</p>
<div class="tbl"><table><thead><tr><th>Proceso</th><th>Producto</th><th>Ejemplo</th><th>Posicionamiento</th></tr></thead><tbody>
<tr><td>I Taller</td><td>Bajo volumen, no estándar</td><td>Imprenta, restaurante</td><td>Diseño bajo pedido</td></tr>
<tr><td>II Lotes</td><td>Bajo volumen, muchos productos</td><td>Maquinaria pesada, cafetería</td><td>Fabricación bajo pedido</td></tr>
<tr><td>III Línea</td><td>Mayor volumen, pocos productos</td><td>Montaje de automóviles, hamburguesería</td><td>Montaje bajo pedido</td></tr>
<tr><td>IV Continuo</td><td>Alto volumen, alta estandarización</td><td>Refinería</td><td>Fabricación contra stock</td></tr></tbody></table></div>
<p>Al bajar por la diagonal, la prioridad competitiva pasa de la <b>flexibilidad</b> al <b>coste</b>. Las esquinas opuestas (taller para commodities, continuo para productos únicos) <b>no son viables</b>.</p>
<h4>¿Cuándo cambiar el proceso?</h4>
<p>Nuevo producto o servicio, prioridades competitivas diferentes, cambios en la demanda, rendimiento inadecuado, nueva tecnología, competidores que lo hacen diferente, cambios en los costes o materias primas.</p>
<h4>Factores condicionantes</h4>
<p>Intensidad de capital, flexibilidad, integración vertical, participación del cliente, naturaleza de la demanda, nivel de calidad, efecto aprendizaje y planificación financiera.</p>
<h4>Documentos importantes</h4>
<ul><li><b>Plano de montaje:</b> dibujo de las piezas y cómo encajan.</li>
<li><b>Diagrama de montaje:</b> orden de ensamblaje de componentes y subconjuntos (ejemplo del sándwich: atún + mayonesa = SA1; + pan = producto).</li>
<li><b>Lista de materiales (BOM).</b></li>
<li><b>Hoja de ruta:</b> secuencia de operaciones con máquina, tiempo de preparación (min) y de operación (s/unidad).</li>
<li><b>Orden de trabajo</b> y <b>gráficos de control</b> (control estadístico del proceso con límites UCL y LCL).</li></ul>` },

{ t: '6. Análisis de capacidad: Gantt, flujo, ciclo y cuello de botella', html: `
<p>Es el tipo de <b>problema de examen</b> de este tema (EMPANADE: croissants y cupcakes). Se da una tabla de actividades con duración y quién las hace.</p>
<div class="tbl"><table><thead><tr><th>Concepto</th><th>Definición</th><th>Cómo se calcula</th></tr></thead><tbody>
<tr><td><b>Gráfico de Gantt</b></td><td>Barras de cada actividad en el tiempo</td><td>Cada actividad empieza cuando acaba la anterior <b>y</b> su recurso está libre</td></tr>
<tr><td><b>Tiempo de flujo (TF)</b></td><td>Tiempo que una unidad pasa en el sistema</td><td>Fin de la última actividad de la 1ª unidad (suma de tiempos si van en serie)</td></tr>
<tr><td><b>Carga de cada recurso</b></td><td>Minutos que ocupa cada recurso por unidad</td><td>Suma de las tareas de ese recurso</td></tr>
<tr><td><b>Cuello de botella</b></td><td>Recurso que limita la producción</td><td>El de <b>mayor carga</b> por unidad</td></tr>
<tr><td><b>Tiempo de ciclo (TC)</b></td><td>Tiempo entre dos unidades consecutivas</td><td>TC = carga del cuello de botella</td></tr>
<tr><td><b>Capacidad</b></td><td>Producción por unidad de tiempo</td><td>1 / TC (por ejemplo, 60 / TC unidades por hora)</td></tr>
<tr><td><b>Tiempo ocioso</b></td><td>Tiempo en que un recurso no produce</td><td>TC − carga del recurso (en cada ciclo)</td></tr>
<tr><td><b>Utilización</b></td><td>% del ciclo que trabaja</td><td>Carga / TC × 100</td></tr>
<tr><td><b>Unidades en T</b></td><td>Producción en un periodo</td><td>⌊(T − TF) / TC⌋ + 1</td></tr></tbody></table></div>
<div class="note">Si <b>una persona hace varias tareas</b>, sus tiempos se suman. Una máquina que solo hay que vigilar (horno, rellenadora) es un recurso aparte. Para <b>aumentar la capacidad</b> hay que <b>descargar el cuello de botella</b> (pasar tareas a otro recurso o duplicarlo); duplicar un recurso que no es el cuello de botella no cambia nada.</div>` },
],

esquema: {
intro: `<p>Dos tipos de pregunta: <b>teoría aplicada</b> (identificar el tipo de proceso y su distribución) y el <b>problema de capacidad</b> con tabla de actividades (Gantt, tiempo de flujo, tiempo de ciclo, cuello de botella, capacidad, tiempos ociosos y producción en un turno).</p>`,
registros: ['Identificar el tipo de proceso (proyecto, job shop, batch, línea, continuo)', 'Gantt de las dos primeras unidades', 'Tiempo de flujo, tiempo de ciclo y cuello de botella', 'Capacidad, tiempos ociosos y unidades en un turno', 'Redistribuir tareas para aumentar la capacidad'],
casos: [
{ k: 'A', t: 'Problema de capacidad (tipo EMPANADE)',
  pasos: ['Agrupa las tareas <b>por recurso</b> (persona o máquina) y suma su carga por unidad.', 'Dibuja el <b>Gantt de la 1ª unidad</b>: cada tarea empieza cuando termina su predecesora. Tareas de recursos distintos sin dependencia pueden ir en paralelo.', '<b>Tiempo de flujo</b> = instante en que acaba la última tarea de la 1ª unidad.', '<b>Cuello de botella</b> = recurso con más carga. <b>TC</b> = esa carga.', 'Dibuja la <b>2ª unidad</b>: el cuello de botella empieza la 2ª en cuanto termina la 1ª; el resto empieza cuando su recurso esté libre y la tarea anterior acabada.', '<b>Capacidad</b> = 60 / TC unidades por hora.', '<b>Tiempo ocioso</b> de cada recurso = TC − su carga (por ciclo).', '<b>Unidades en T</b>: pasa T a minutos, réstale el TF, divide por TC, quédate con la parte entera y suma 1 (la primera unidad).', 'Para mejorar: pasa tareas del cuello de botella a un recurso con holgura hasta que el máximo baje.'],
  formulas: [['Tiempo de flujo', 'TF = fin de la última tarea de la unidad 1', 'Si todo va en serie: suma de tiempos'], ['Tiempo de ciclo', 'TC = máx(carga de cada recurso)'], ['Capacidad', '60 / TC (unid./hora)'], ['Ocioso por ciclo', 'TC − carga del recurso'], ['Utilización', 'carga / TC × 100'], ['Unidades en T', '⌊(T − TF) / TC⌋ + 1']],
  tablas: [{ t: 'Plantilla de recursos', cab: ['Recurso', 'Carga por unidad', 'Utilización', 'Ocioso por ciclo'], filas: [['Recurso i', 'Σ tareas de i', 'carga / TC', 'TC − carga'], ['Cuello de botella', 'máx', '100 %', '0']] }],
  ejemplo: 'Croissants (examen 22/12/2016): Mario 12 + 2 + 7 = 21 min; Pilar 15 + 4 = 19 min. TF = 40, TC = 21 (Mario), en 8 h: ⌊(480 − 40) / 21⌋ + 1 = 20 + 1 = 21 docenas.' },
{ k: 'B', t: 'Identificar el tipo de proceso',
  pasos: ['¿Producto único que no se mueve? → proyecto (posición fija).', '¿Muchos productos distintos, cada uno con su ruta? → job shop (distribución por proceso).', '¿Pocos productos en lotes con baja automatización? → batch.', '¿Línea de montaje con módulos y muchas opciones? → flow shop (por producto).', '¿Flujo ininterrumpido de un producto estándar? → continuo.', 'Sitúalo en la <b>matriz producto–proceso</b> para justificar la prioridad (flexibilidad ↔ coste).'] },
],
claves: ['TC lo marca el cuello de botella (el recurso con más carga), no la tarea más larga si una persona hace varias.', 'Unidades en T = ⌊(T − TF)/TC⌋ + 1; no olvides sumar la primera unidad.', 'Duplicar un recurso que no es el cuello de botella no aumenta la capacidad.', 'Job shop = flexible, caro y baja utilización; continuo = barato, rígido y sin ociosidad.'],
},

test: [
{ q: 'Un proceso en el que materiales, herramientas y personal se trasladan al lugar donde se fabrica el producto es…', o: ['Job shop', 'Proyecto', 'Flow shop', 'Continuo'], a: 1, e: 'En proyecto no hay flujo de producto: los recursos van al producto.', f: 'Diapositivas T3', k: 'teoria' },
{ q: 'En un job shop…', o: ['Todos los productos siguen la misma ruta', 'Cada pedido puede seguir un camino distinto y las instalaciones se agrupan por procesos', 'La automatización es muy alta', 'La utilización del equipo es muy alta'], a: 1, e: 'Job shop: hojas de ruta distintas, máquinas versátiles, baja utilización y altos costes.', f: 'Diapositivas T3', k: 'teoria' },
{ q: '¿Cuál es un inconveniente del job shop?', o: ['Gran inversión en equipo', 'Trabajos monótonos', 'Dificultad de planificar y controlar la producción', 'Poca flexibilidad'], a: 2, e: 'Inconvenientes: transportes ineficientes, tiempos largos, difícil planificar, coste unitario alto, baja productividad.', f: 'Diapositivas T3', k: 'teoria' },
{ q: '¿Cuál es un inconveniente del flow shop (en línea)?', o: ['Mucho trabajo en curso', 'Cuellos de botella y dependencia entre puestos', 'Baja eficiencia', 'Tiempos de fabricación largos'], a: 1, e: 'En línea, todos dependen de todos y aparecen cuellos de botella; además la inversión es alta y el trabajo monótono.', f: 'Diapositivas T3', k: 'teoria' },
{ q: 'Un ordenador configurado a medida con piezas estándar se fabrica en modo…', o: ['MTS', 'MTO', 'ATO', 'Continuo'], a: 2, e: 'ATO (Assemble To Order): piezas estándar ensambladas según el pedido.', f: 'Diapositivas T3', k: 'teoria' },
{ q: 'Los productos de un supermercado se fabrican normalmente en modo…', o: ['MTO', 'MTS', 'ATO', 'Proyecto'], a: 1, e: 'MTS (Make To Stock): estándar, para inventario.', f: 'Diapositivas T3', k: 'teoria' },
{ q: 'La producción de cemento, cerveza o papel es un proceso…', o: ['Discreto', 'Continuo', 'Por proyecto', 'Job shop'], a: 1, e: 'El producto fluye sin interrupciones y no se distingue en unidades.', f: 'Diapositivas T3', k: 'teoria' },
{ q: 'Según la matriz producto–proceso, un producto de alto volumen y muy estandarizado debe fabricarse en…', o: ['Taller', 'Lotes', 'Línea', 'Continuo'], a: 3, e: 'Diagonal: alto volumen y estandarización ↔ continuo (refinería). Prioridad: coste.', f: 'Diapositivas T3', k: 'teoria' },
{ q: 'Al bajar por la diagonal de la matriz (de taller a continuo), la prioridad competitiva pasa de…', o: ['Coste a flexibilidad', 'Flexibilidad a coste', 'Calidad a tiempo', 'Tiempo a calidad'], a: 1, e: 'Taller = flexibilidad; continuo = coste.', f: 'Diapositivas T3', k: 'teoria' },
{ q: 'Un requisito del proceso continuo es…', o: ['Demanda muy variable', 'Producto a medida', 'Demanda uniforme y etapas equilibradas', 'Trabajadores muy polivalentes en tareas manuales'], a: 2, e: 'Requisitos: demanda uniforme, producto estándar, materiales a tiempo, mantenimiento preventivo, etapas equilibradas…', f: 'Diapositivas T3', k: 'teoria' },
{ q: 'El tiempo de ciclo de un proceso es…', o: ['El tiempo que una unidad pasa en el sistema', 'El tiempo entre dos unidades consecutivas, marcado por el cuello de botella', 'La suma de todas las tareas', 'El tiempo ocioso del recurso más lento'], a: 1, e: 'TC = tiempo entre salidas consecutivas = carga del cuello de botella. Lo primero es el tiempo de flujo.', f: 'Diapositivas T3 · Examen 25/10/2018', k: 'teoria' },
{ q: 'El cuello de botella es…', o: ['La tarea más corta', 'El recurso con menor capacidad, que limita la producción total', 'El primer recurso de la línea', 'El recurso con más tiempo ocioso'], a: 1, e: 'Es el recurso más cargado (menor capacidad).', f: 'Examen 25/10/2018', k: 'teoria' },
{ q: 'Si se duplica un recurso que NO es el cuello de botella…', o: ['La capacidad se duplica', 'La capacidad no cambia', 'El tiempo de flujo se duplica', 'El tiempo de ciclo baja a la mitad'], a: 1, e: 'La capacidad la limita el cuello de botella (examen 2018: con dos hornos se producían las mismas docenas, porque el cuello era Mario).', f: 'Examen 25/10/2018', k: 'teoria' },
{ q: 'La hoja de ruta recoge…', o: ['Las piezas y cantidades del producto', 'La secuencia de operaciones con máquina y tiempos de preparación y operación', 'Los límites UCL y LCL', 'El plano de montaje'], a: 1, e: 'La BOM es la lista de materiales; la hoja de ruta es la secuencia de operaciones.', f: 'Diapositivas T3', k: 'teoria' },
{ q: 'Los gráficos de control sirven para…', o: ['Planificar la capacidad', 'El control estadístico del proceso con límites superior e inferior', 'Calcular el tiempo de ciclo', 'Ordenar el montaje'], a: 1, e: 'Control estadístico del proceso: UCL y LCL.', f: 'Diapositivas T3', k: 'teoria' },
{ q: 'Una ventaja del job shop es…', o: ['Coste unitario bajo', 'Flexibilidad de procesos y menor inversión en equipo', 'Mínimo trabajo en curso', 'Alta productividad'], a: 1, e: 'Ventajas: flexibilidad, menor inversión, mayor fiabilidad, diversidad de tareas.', f: 'Diapositivas T3', k: 'teoria' },
],

ejercicios: [
{ id: 'd3e1', t: 'EMPANADE · croissants de jamón y queso', f: 'Examen 22/12/2016 · problema 2',
  enun: `<p>EMPANADE va a ofrecer croissants rellenos de jamón y queso. Actividades por docena:</p>
<div class="tbl"><table><thead><tr><th>Actividad</th><th>Duración (min)</th><th>Realizado por</th></tr></thead><tbody>
<tr><td>Preparar la masa de hojaldre</td><td>12</td><td>Mario</td></tr><tr><td>Cortar los triángulos</td><td>2</td><td>Mario</td></tr><tr><td>Rellenar y enrollar</td><td>7</td><td>Mario</td></tr><tr><td>Hornear</td><td>15</td><td>Pilar</td></tr><tr><td>Sacar del horno y empaquetar</td><td>4</td><td>Pilar</td></tr></tbody></table></div>
<p>1) Gantt. 2) Tiempo de la primera docena. 3) Tiempo de ciclo. 4) Cuello de botella. 5) Docenas en 8 horas.</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Gráfico de Gantt (dos primeras docenas): minuto de inicio y de fin', cab: ['Actividad', 'Inicio doc. 1', 'Fin doc. 1', 'Inicio doc. 2', 'Fin doc. 2'], pedir0: true,
      fx: ['', 'Fin de la tarea anterior (y recurso libre)', 'Inicio + duración', 'Cuando el recurso acaba la doc. 1 y la tarea previa de la doc. 2', 'Inicio + duración'],
      filas: [['Masa (Mario, 12)', 0, 12, 21, 33], ['Cortar (Mario, 2)', 12, 14, 33, 35], ['Rellenar (Mario, 7)', 14, 21, 35, 42], ['Hornear (Pilar, 15)', 21, 36, 42, 57], ['Empaquetar (Pilar, 4)', 36, 40, 57, 61]],
      e: 'Mario empieza la 2ª docena en el minuto 21, al terminar de enrollar la 1ª. Pilar queda libre en el 40, pero no puede hornear la 2ª hasta que Mario la termina (minuto 42).' },
    { tipo: 'tabla', c: 'Carga de cada recurso por docena', cab: ['Recurso', 'Carga (min)', 'Ocioso por ciclo (min)', 'Utilización (%)'], pedir0: true,
      fx: ['', 'Suma de sus tareas', 'TC − carga', 'Carga / TC × 100'],
      filas: [['Mario', 21, 0, 100], ['Pilar', 19, 2, 90.48]] },
    { tipo: 'eleccion', c: 'Cuello de botella', q: '¿Qué recurso es el cuello de botella?', o: ['El horno (15 min, la tarea más larga)', 'Mario (21 min por docena)', 'Pilar (19 min por docena)', 'No hay cuello de botella'], a: 1, e: 'Se compara la carga por recurso, no la tarea más larga: Mario suma 12 + 2 + 7 = 21 min, más que Pilar (19).' },
    { tipo: 'tabla', c: 'Resultados del proceso', cab: ['Magnitud', 'Valor'], pedir0: true, fx: ['', ''],
      fxF: ['Fin de la última tarea de la doc. 1', 'Carga del cuello de botella', '60 / TC', '8 × 60', '⌊(T − TF) / TC⌋ + 1'],
      filas: [['Tiempo de flujo (min)', 40], ['Tiempo de ciclo (min)', 21], ['Capacidad (docenas/hora)', 2.86], ['Minutos disponibles (T)', 480], ['Docenas en 8 horas', 21]],
      e: '(480 − 40) / 21 = 20,95 → 20 docenas más la primera = 21 docenas.' },
  ] },
{ id: 'd3e2', t: 'EMPANADA EXPRESS · cupcakes', f: 'Examen 25/10/2018 · pregunta 3',
  enun: `<p>Actividades por docena de cupcakes:</p>
<div class="tbl"><table><thead><tr><th>Actividad</th><th>Duración (min)</th><th>Realizado por</th></tr></thead><tbody>
<tr><td>Preparar la masa</td><td>8</td><td>Mario</td></tr><tr><td>Separar la masa por cupcake</td><td>4</td><td>Mario</td></tr><tr><td>Preparar los moldes</td><td>1</td><td>Pilar</td></tr><tr><td>Rellenar los moldes</td><td>5</td><td>Mario</td></tr><tr><td>Hornear</td><td>15</td><td>Horno</td></tr><tr><td>Sacar del horno y empaquetar</td><td>2</td><td>Pilar</td></tr></tbody></table></div>
<p>Calcula: tiempo de flujo, tiempo de ciclo, cuello de botella, capacidad, tiempos ociosos, docenas en 8 h, docenas con dos hornos y una redistribución que aumente la capacidad.</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Gantt de las dos primeras docenas', cab: ['Actividad', 'Inicio doc. 1', 'Fin doc. 1', 'Inicio doc. 2', 'Fin doc. 2'], pedir0: true, dadoF: [2],
      fx: ['', 'Fin de la tarea anterior', 'Inicio + duración', 'Recurso libre y tarea previa hecha', 'Inicio + duración'],
      filas: [['Masa (Mario, 8)', 0, 8, 17, 25], ['Separar (Mario, 4)', 8, 12, 25, 29], ['Moldes (Pilar, 1)', 0, 1, 17, 18], ['Rellenar (Mario, 5)', 12, 17, 29, 34], ['Hornear (Horno, 15)', 17, 32, 34, 49], ['Empaquetar (Pilar, 2)', 32, 34, 49, 51]],
      e: 'Preparar los moldes no está en el camino crítico: Pilar lo hace en paralelo (te lo damos hecho). El horno queda libre en el 32, pero espera a que Mario termine la 2ª docena (34).' },
    { tipo: 'tabla', c: 'Carga, tiempo ocioso y utilización', cab: ['Recurso', 'Carga (min)', 'Ocioso por ciclo (min)', 'Utilización (%)'], pedir0: true,
      fx: ['', 'Suma de sus tareas', 'TC − carga', 'Carga / TC × 100'],
      filas: [['Mario', 17, 0, 100], ['Horno', 15, 2, 88.24], ['Pilar', 3, 14, 17.65]],
      e: 'Coincide con la solución oficial: el horno no produce 2 de cada 17 minutos y Pilar descansa 14.' },
    { tipo: 'tabla', c: 'Resultados', cab: ['Magnitud', 'Valor'], pedir0: true, fx: ['', ''],
      fxF: ['Fin de la doc. 1', 'Carga del cuello de botella', '60 / TC', '⌊(480 − TF) / TC⌋ + 1', 'Mismo cuello de botella → igual'],
      filas: [['Tiempo de flujo (min)', 34], ['Tiempo de ciclo (min)', 17], ['Capacidad (docenas/hora)', 3.53], ['Docenas en 8 h', 27], ['Docenas en 8 h con dos hornos', 27]] },
    { tipo: 'eleccion', c: 'Redistribución', q: '¿Qué cambio aumenta la capacidad con un solo horno?', o: ['Comprar un segundo horno', 'Que Pilar rellene los moldes en lugar de Mario', 'Que Mario empaquete', 'Que Pilar prepare la masa y Mario hornee'], a: 1, e: 'Mario baja a 8 + 4 = 12 min, Pilar sube a 1 + 5 + 2 = 8 min y el cuello de botella pasa al horno (15 min). TC = 15 y en 8 h: ⌊(480 − 34)/15⌋ + 1 = 29 + 1 = 30 docenas.' },
    { tipo: 'tabla', c: 'Nueva distribución (Pilar rellena)', cab: ['Magnitud', 'Valor'], pedir0: true, fx: ['', ''],
      fxF: ['8 + 4', '1 + 5 + 2', 'Horno', 'máx(cargas)', '⌊(480 − 34) / TC⌋ + 1'],
      filas: [['Carga de Mario (min)', 12], ['Carga de Pilar (min)', 8], ['Carga del horno (min)', 15], ['Nuevo tiempo de ciclo (min)', 15], ['Docenas en 8 h', 30]] },
  ] },
{ id: 'd3e3', t: 'EMPANADE · croissants de cacao con rellenadora', f: 'Examen 19/12/2017 · problema 1',
  enun: `<p>Actividades por docena de croissants de cacao:</p>
<div class="tbl"><table><thead><tr><th>Actividad</th><th>Min</th><th>Realizado por</th></tr></thead><tbody>
<tr><td>Preparar la masa</td><td>10</td><td>Mario</td></tr><tr><td>Cortar los triángulos</td><td>2</td><td>Mario</td></tr><tr><td>Enrollar</td><td>5</td><td>Mario</td></tr><tr><td>Introducir en la rellenadora</td><td>1</td><td>Pilar</td></tr><tr><td>Rellenar de cacao</td><td>20</td><td>Máquina de rellenar*</td></tr><tr><td>Sacar de la rellenadora y meter en el horno</td><td>1</td><td>Pilar</td></tr><tr><td>Hornear</td><td>15</td><td>Horno*</td></tr><tr><td>Sacar del horno y empaquetar</td><td>2</td><td>Pilar</td></tr></tbody></table></div>
<p>*El relleno y el horneado los vigila Pilar. Calcula tiempo de flujo, tiempo de ciclo, cuello de botella y docenas en 8 horas.</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Gantt de la primera docena', cab: ['Actividad', 'Inicio', 'Fin'], pedir0: true, fx: ['', 'Fin de la anterior', 'Inicio + duración'],
      filas: [['Masa (10)', 0, 10], ['Cortar (2)', 10, 12], ['Enrollar (5)', 12, 17], ['Introducir (1)', 17, 18], ['Rellenar (20)', 18, 38], ['Sacar y meter en horno (1)', 38, 39], ['Hornear (15)', 39, 54], ['Empaquetar (2)', 54, 56]] },
    { tipo: 'tabla', c: 'Carga por recurso', cab: ['Recurso', 'Carga (min)'], pedir0: true, fx: ['', 'Suma de sus tareas'],
      filas: [['Mario', 17], ['Pilar (tareas manuales)', 4], ['Máquina de rellenar', 20], ['Horno', 15]],
      e: 'Vigilar no cuenta como carga de Pilar: las máquinas son recursos propios.' },
    { tipo: 'eleccion', c: 'Cuello de botella', q: '¿Cuál es el cuello de botella?', o: ['Mario', 'Pilar', 'La máquina de rellenar', 'El horno'], a: 2, e: 'Es el recurso más lento y con menos capacidad: 20 min por docena.' },
    { tipo: 'tabla', c: 'Resultados', cab: ['Magnitud', 'Valor'], pedir0: true, fx: ['', ''],
      fxF: ['Suma de tiempos en serie', 'Carga del cuello de botella', '(480 − TF) / TC', '⌊ ⌋ + 1'],
      filas: [['Tiempo de flujo (min)', 56], ['Tiempo de ciclo (min)', 20], ['(480 − TF) / TC', 21.2], ['Docenas en 8 h', 22]],
      e: 'Solución oficial: 480 − 56 = 424; 424 / 20 = 21,2; más la primera docena: 22 docenas.' },
  ] },
{ id: 'd3e4', t: 'Dos máquinas en serie: 100 piezas', f: 'Ejemplo de las diapositivas',
  enun: `<p>Una pieza pasa por la máquina 1 (20 min) y después por la máquina 2 (40 min). ¿Cuánto se tarda en fabricar 100 piezas? ¿Y si se añade una segunda máquina 2 en paralelo?</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Opción 1: una máquina de cada tipo', cab: ['Magnitud', 'Valor'], pedir0: true, fx: ['', ''],
      fxF: ['20 + 40', 'Máquina más lenta', 'TF + (100 − 1) × TC'],
      filas: [['Tiempo de flujo (min)', 60], ['Tiempo de ciclo (min)', 40], ['Tiempo para 100 piezas (min)', 4020]] },
    { tipo: 'tabla', c: 'Opción 2: dos máquinas 2 en paralelo', cab: ['Magnitud', 'Valor'], pedir0: true, fx: ['', ''],
      fxF: ['Una pieza sigue tardando 20 + 40', '40 / 2 = 20 por máquina 2; máquina 1 = 20', 'TF + 99 × TC'],
      filas: [['Tiempo de flujo (min)', 60], ['Tiempo de ciclo (min)', 20], ['Tiempo para 100 piezas (min)', 2040]],
      e: 'Con dos máquinas 2 la capacidad de esa etapa es de una pieza cada 20 min: las dos etapas quedan equilibradas.' },
  ] },
{ id: 'd3e5', t: 'Lavandería de Romario', f: 'Examen 08/02/2024 · cuestión 2',
  enun: `<p>Romario monta una lavandería con una lavadora, una secadora y una plancha. Necesita <b>1,5 min</b> para cargar la lavadora y <b>1,5 min</b> para descargarla; lo mismo para la secadora. Lavar dura <b>30 min</b> y secar, <b>30 min</b>. Al terminar la secadora, Romario plancha y dobla durante <b>30 min</b>, pero puede interrumpir el planchado para cargar las máquinas y que no paren.</p>
<p>1) Tiempo de flujo. 2) Tiempo de ciclo. 3) Ciclos en 8 h. 4) Cuello de botella. 6) ¿Qué pasa con una lavasecadora con los mismos tiempos de carga, descarga y proceso?</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Carga de cada recurso por ciclo', cab: ['Recurso', 'Carga (min)'], pedir0: true, fx: ['', 'Suma de lo que ocupa a ese recurso'],
      fxF: ['Carga + lavado + descarga', 'Carga + secado + descarga', '4 cargas/descargas + planchado'],
      filas: [['Lavadora', 33], ['Secadora', 33], ['Romario', 36]],
      e: 'La carga y la descarga ocupan a la vez a la máquina y a Romario.' },
    { tipo: 'eleccion', c: 'Cuello de botella', q: '¿Quién es el cuello de botella?', o: ['La lavadora', 'La secadora', 'Romario', 'La plancha'], a: 2, e: 'Romario tiene 36 min de trabajo por ciclo frente a los 33 de cada máquina.' },
    { tipo: 'tabla', c: 'Resultados con lavadora y secadora', cab: ['Magnitud', 'Valor'], pedir0: true, fx: ['', ''],
      fxF: ['1,5 + 30 + 1,5 + 1,5 + 30 + 1,5 + 30', 'Carga del cuello de botella', '(480 − TF) / TC', '⌊ ⌋ + 1'],
      filas: [['Tiempo de flujo (min)', 96], ['Tiempo de ciclo (min)', 36], ['(480 − TF) / TC', 10.67], ['Ciclos en 8 h', 11]] },
    { tipo: 'tabla', c: 'Con una lavasecadora', cab: ['Magnitud', 'Valor'], pedir0: true, fx: ['', ''],
      fxF: ['1,5 + 30 + 1,5 + 30', '1,5 + 30 + 1,5 (máquina = Romario)', '(480 − TF) / TC', '⌊ ⌋ + 1'],
      filas: [['Tiempo de flujo (min)', 63], ['Tiempo de ciclo (min)', 33], ['(480 − TF) / TC', 12.64], ['Ciclos en 8 h', 13]],
      e: 'Solución oficial: la máquina (33) y Romario (1,5 + 1,5 + 30 = 33) quedan igualados; 417 / 33 = 12,63 → 12 + 1 = 13 ciclos.' },
  ] },
{ id: 'd3e6', t: 'Gestoría: Pilar y Pepi con un ordenador', f: 'Examen 31/01/2025 · pregunta 2',
  enun: `<p>Pilar tarda <b>40 min</b> por expediente y Pepi <b>20 min</b>; Pepi no puede empezar hasta que Pilar termina. Comparten <b>un ordenador</b>: la primera mitad del trabajo de cada una se hace con ordenador y el resto a mano. La jornada es de <b>7 h 30 min</b>.</p>
<p>Calcula tiempo de flujo, tiempo de ciclo, ciclos en la jornada y cuello de botella. Después, repítelo si todo el trabajo tuviera que hacerse con el ordenador.</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Carga por recurso (situación inicial)', cab: ['Recurso', 'Carga (min)'], pedir0: true, fx: ['', ''],
      fxF: ['Su tarea', 'Su tarea', 'Mitad de Pilar + mitad de Pepi'],
      filas: [['Pilar', 40], ['Pepi', 20], ['Ordenador', 30]] },
    { tipo: 'tabla', c: 'Resultados (situación inicial)', cab: ['Magnitud', 'Valor'], pedir0: true, fx: ['', ''],
      fxF: ['40 + 20 (no se pueden solapar)', 'Cuello de botella: Pilar', '7,5 × 60', '(T − TF) / TC', '⌊ ⌋ + 1'],
      filas: [['Tiempo de flujo (min)', 60], ['Tiempo de ciclo (min)', 40], ['Jornada (min)', 450], ['(T − TF) / TC', 9.75], ['Ciclos en la jornada', 10]] },
    { tipo: 'eleccion', c: 'Todo con ordenador', q: 'Si todo el trabajo debe hacerse con el único ordenador, el cuello de botella pasa a ser…', o: ['Pilar', 'Pepi', 'El ordenador', 'No hay cuello de botella'], a: 2, e: 'El ordenador estaría ocupado 40 + 20 = 60 min por expediente, más que cualquiera de las dos.' },
    { tipo: 'tabla', c: 'Resultados con todo en el ordenador', cab: ['Magnitud', 'Valor'], pedir0: true, fx: ['', ''],
      fxF: ['40 + 20', 'Uso del ordenador por expediente', '(450 − TF) / TC', '⌊ ⌋ + 1'],
      filas: [['Tiempo de flujo (min)', 60], ['Tiempo de ciclo (min)', 60], ['(T − TF) / TC', 6.5], ['Ciclos en la jornada', 7]] },
  ] },
],
});
