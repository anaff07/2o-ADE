DPO.temas.push({
n: 1, id: 'd1', listo: true, tex: 'metal',
titulo: 'Introducción a la Dirección de Producción y Operaciones',
sub: 'La empresa como sistema, decisiones en DO, prioridades competitivas y clasificación de los sistemas productivos',
formulas: [],

explicacion: [
{ t: '1. La empresa como sistema', html: `
<p>La empresa es un <b>sistema abierto</b>: recibe <b>insumos</b> del entorno (trabajadores, gerentes, equipos, instalaciones, materiales, tierra, energía), los <b>transforma</b> mediante procesos y entrega <b>productos</b>, que pueden ser <b>bienes</b> o <b>servicios</b>. El cliente participa en el sistema y le devuelve información (rendimiento).</p>
<p>Dentro de la empresa hay unas <b>funciones básicas</b>, cada una con su responsabilidad:</p>
<div class="tbl"><table><thead><tr><th>Función</th><th>Responsabilidad</th></tr></thead><tbody>
<tr><td><b>Operaciones</b></td><td>Transformación real de los insumos en productos (bienes y servicios).</td></tr>
<tr><td>Contabilidad</td><td>Recoge, resume e interpreta la información financiera.</td></tr>
<tr><td>Distribución</td><td>Traslado y almacenaje de insumos y productos.</td></tr>
<tr><td>Ingeniería</td><td>Desarrolla los diseños de productos, servicios y procesos de producción.</td></tr>
<tr><td>Finanzas</td><td>Asegura e invierte los activos de capital de la empresa.</td></tr>
<tr><td>Recursos humanos</td><td>Contrata y capacita a los empleados.</td></tr>
<tr><td>Marketing</td><td>Genera la demanda para la producción de la empresa.</td></tr></tbody></table></div>
<div class="note">La función de <b>operaciones</b> es la que <b>añade valor</b>: la diferencia entre el valor de los productos y el de los insumos es el <b>valor añadido</b> del proceso.</div>
<h4>Operaciones en distintos tipos de empresa</h4>
<p>Toda organización tiene tres grandes funciones: <b>Marketing</b>, <b>Finanzas/Contabilidad</b> y <b>Operaciones</b>. Lo que cambia es qué hay dentro de operaciones:</p>
<ul><li><b>Sucursal bancaria:</b> compensación de cheques, gestión de transacciones, seguridad (además de planificación de tesorería).</li>
<li><b>Compañía aérea:</b> operaciones de vuelo, apoyo en tierra, mantenimiento de equipos, servicio de comidas.</li>
<li><b>Empresa industrial:</b> producción, control de producción, compras y control de calidad.</li></ul>` },

{ t: '2. Dirección de Operaciones y estrategia', html: `
<p>La <b>Dirección de Operaciones (DO)</b> es la gestión de los recursos (personas, instalaciones, componentes, procesos) que transforman materias primas en productos y servicios. Se encuadra dentro de la <b>estrategia corporativa</b>, que se despliega en estrategia financiera, de <b>operaciones</b> y de marketing, todas orientadas al mercado.</p>
<p>El sistema de producción tiene <b>entradas</b> (materias primas), un <b>sistema de producción</b> que las transforma y unas <b>salidas</b> (productos y servicios), todo ello gobernado por un <b>sistema de planificación y control</b>.</p>
<h4>La misión de la empresa</h4>
<p>Responde a preguntas como: ¿en qué negocio estamos?, ¿dónde deberíamos estar dentro de diez años?, ¿quiénes son nuestros clientes?, ¿cuáles son nuestras convicciones básicas? y ¿cuáles son los objetivos de rendimiento clave (ganancias, crecimiento, participación en el mercado)?</p>
<h4>Las preguntas de la DO</h4>
<div class="tbl"><table><thead><tr><th>Pregunta</th><th>Decisión / documento</th></tr></thead><tbody>
<tr><td><b>¿Por qué?</b></td><td>Objetivos de operaciones (derivados de la estrategia).</td></tr>
<tr><td><b>¿Qué?</b></td><td>Producto: planos y especificaciones (diseño del producto).</td></tr>
<tr><td><b>¿Cómo?</b></td><td>Proceso: hojas de ruta y operaciones (diseño del proceso).</td></tr>
<tr><td><b>¿Dónde?</b></td><td>Localización y distribución en planta (<i>layout</i>).</td></tr>
<tr><td><b>¿Cuándo?</b></td><td>Planificación y programación de tareas.</td></tr></tbody></table></div>
<h4>La diversificación</h4>
<p>El ejemplo del automóvil de las diapositivas muestra cómo se multiplica la variedad: con 5 motores, 5 variantes, 19 colores, 13 carrocerías y 5 tapicerías, el número de modelos diferentes llega a <b>30.875</b> (producto de las opciones). Hoy la DO tiene que gestionar esa enorme variedad con costes bajos.</p>
<h4>Hitos históricos</h4>
<ul><li><b>Concentración en el coste</b> (1776–1980): especialización del trabajo (A. Smith), estandarización de piezas, dirección científica (Taylor), gráficos Gantt, producción en masa y cadena de montaje (Ford), muestreo estadístico, gestión de inventarios, programación lineal, MRP.</li>
<li><b>Calidad</b> (desde 1980): JIT, CAD-CAM, calidad total, EDI.</li>
<li><b>Personalización</b> (desde 1995): globalización, internet, ERP, estándares internacionales de calidad, SCM (gestión de la cadena de suministro).</li></ul>` },

{ t: '3. Decisiones en Dirección de Operaciones', html: `
<p><b>Planificar</b> es decidir <b>cuándo y cuánto</b> hay que fabricar para responder a la demanda del mercado. Hay que planificar porque <b>no es fácil adaptar la capacidad de producción a las fluctuaciones del mercado</b>.</p>
<div class="tbl"><table><thead><tr><th>Nivel</th><th>Horizonte</th><th>Ejemplos</th></tr></thead><tbody>
<tr><td><b>Estratégicas</b></td><td>Largo plazo, gran inversión, difíciles de revertir</td><td>¿De qué modo se fabricará el producto o servicio? ¿Dónde ubicar la fábrica?</td></tr>
<tr><td><b>Tácticas</b></td><td>Medio plazo</td><td>¿Cuántos empleados se necesitan? ¿Cuántas horas extra se hacen?</td></tr>
<tr><td><b>Operativas</b></td><td>Corto plazo, día a día</td><td>¿Quién realiza una tarea? ¿Cuándo se hace?</td></tr></tbody></table></div>
<p>Las áreas de la DO que verás en la asignatura: previsiones, diseño de producto y proceso (T2, T3), localización y <i>layout</i> (T4, T5), gestión de inventarios (T6), planificación agregada (T7), plan maestro (T8), MRP (T9), además de métodos y tiempos, calidad, mantenimiento, programación, lanzamiento y control.</p>` },

{ t: '4. Prioridades competitivas', html: `
<p>Son las dimensiones en las que operaciones puede dar ventaja a la empresa. Ninguna empresa puede ser la mejor en todas a la vez, así que debe elegir.</p>
<div class="tbl"><table><thead><tr><th>Prioridad</th><th>Qué incluye</th></tr></thead><tbody>
<tr><td><b>Coste</b></td><td>Precio bajo gracias a costes de operación bajos.</td></tr>
<tr><td><b>Calidad</b></td><td><b>Diseño de grandes prestaciones</b> (calidad superior) y <b>calidad consistente</b> (cumplir siempre las especificaciones).</td></tr>
<tr><td><b>Tiempo</b></td><td><b>Entrega rápida</b>, <b>entrega a tiempo</b> (puntualidad) y <b>diseño rápido</b> (lanzar productos antes).</td></tr>
<tr><td><b>Flexibilidad</b></td><td><b>Personalización</b> (adaptarse a cada cliente) y <b>flexibilidad del volumen</b> (subir o bajar la producción).</td></tr></tbody></table></div>` },

{ t: '5. Clasificación de los sistemas productivos', html: `
<p>Los sistemas productivos se clasifican según tres grupos de parámetros: del <b>producto</b>, del <b>proceso</b> y de la <b>relación con clientes y proveedores</b>.</p>
<h4>Parámetros de producto</h4>
<ul><li><b>Tipo de salida:</b> bien o servicio.</li>
<li><b>Especificaciones:</b> estándar (catálogo) o a medida (lo define el cliente).</li>
<li><b>Estructura producto–componentes</b> (forma del árbol de materiales):
  <ul><li><b>A</b>: muchos componentes que convergen en pocos productos finales (montaje: aviones, barcos).</li>
  <li><b>V</b>: pocas materias primas que divergen en muchos productos (química, acero, refinerías).</li>
  <li><b>I</b>: una materia prima, un producto, proceso lineal.</li>
  <li><b>X</b>: pocos componentes estándar combinados en muchas variantes en el montaje final (automóvil con opciones).</li></ul></li>
<li><b>Demanda:</b> estática (estable) o dinámica (cambiante).</li>
<li><b>Volumen:</b> unitario, reducido o elevado.</li></ul>
<h4>Parámetros de proceso</h4>
<ul><li><b>Tipo de proceso:</b> transformación (cambia las propiedades: química, alimentación), fabricación (da forma a piezas) o montaje (ensambla componentes).</li>
<li><b>Estructura del flujo:</b> por proyectos (producto único, recursos que van al producto), por lotes (series de productos que comparten equipos) o continuo (flujo ininterrumpido de grandes volúmenes).</li>
<li><b>Número de etapas:</b> una o varias.</li>
<li><b>Número de alternativas:</b> uni o multialternativa (si un producto puede seguir distintas rutas).</li>
<li><b>Relación demanda–proceso:</b> <b>contra almacén</b> (se fabrica antes de tener el pedido, según previsiones) o <b>bajo pedido</b> (se fabrica cuando llega el pedido).</li>
<li><b>Transmisión de la información:</b> <b>PUSH</b> (empuje: se fabrica según un plan y se “empuja” el producto hacia la siguiente etapa) o <b>PULL</b> (tirón: la orden del cliente llega al último eslabón y cada etapa pide a la anterior lo que necesita).</li>
<li><b>Distribución en planta:</b> por producto, por proceso, por posición fija o por células (tema 4).</li></ul>
<h4>Parámetros de relación con clientes y proveedores</h4>
<p>Naturaleza de la competencia, bases de las decisiones de aprovisionamiento, intercambio de información, gestión de la capacidad, prácticas de entrega, negociación de los cambios de precio, actitud hacia la calidad, papel de la I+D y nivel de presión en la relación.</p>` },
],

esquema: {
intro: `<p>Tema teórico. En el examen suele aparecer como pregunta corta: <b>clasificar un sistema productivo</b> (por producto, proceso y flujo) o <b>identificar el tipo de decisión o la prioridad competitiva</b>. El método es siempre el mismo: identificar el rasgo del caso y relacionarlo con el criterio.</p>`,
registros: ['Funciones de la empresa y valor añadido', 'Decisiones estratégicas, tácticas y operativas', 'Prioridades competitivas', 'Clasificación de un sistema productivo'],
casos: [
{ k: 'A', t: 'Clasificar un sistema productivo',
  pasos: ['Mira <b>qué sale</b>: ¿bien o servicio? ¿estándar o a medida?', 'Dibuja mentalmente el <b>árbol de materiales</b>: ¿muchos componentes → un producto (A), una materia → muchos productos (V), lineal (I) o pocos módulos → muchas variantes (X)?', 'Mira el <b>volumen y la demanda</b>: unitario / reducido / elevado; estática o dinámica.', 'Mira el <b>flujo</b>: proyecto (único), lotes (series que comparten máquinas) o continuo.', 'Decide si se fabrica <b>contra almacén</b> (antes del pedido) o <b>bajo pedido</b>, y si la información va en <b>PUSH</b> o <b>PULL</b>.', 'Justifica cada criterio con un rasgo concreto del enunciado.'],
  tablas: [{ t: 'Pistas rápidas', cab: ['Rasgo del enunciado', 'Clasificación'], filas: [['Se hace un solo producto grande (barco, puente, edificio)', 'Proyecto · posición fija · unitario'], ['Muchos productos distintos con rutas distintas (taller, gimnasio, hospital)', 'Lotes / job shop · por proceso'], ['Gran volumen, producto estándar, línea (refresco, coche)', 'Continuo / en masa · por producto'], ['Petróleo → gasolina, gasoil, plásticos', 'Estructura V · transformación'], ['Avión con miles de piezas', 'Estructura A · montaje'], ['Se fabrica cuando llega el pedido del cliente', 'Bajo pedido · PULL']] }] },
{ k: 'B', t: 'Tipo de decisión',
  pasos: ['¿Afecta a años y supone una gran inversión (dónde, cómo fabricar, qué tecnología)? → <b>estratégica</b>.', '¿Ajusta recursos a medio plazo (plantilla, horas extra, subcontratar)? → <b>táctica</b>.', '¿Es del día a día (quién hace qué tarea y cuándo)? → <b>operativa</b>.'] },
{ k: 'C', t: 'Prioridad competitiva',
  pasos: ['Coste → precio bajo.', 'Calidad → prestaciones superiores o calidad consistente.', 'Tiempo → entrega rápida, puntual o diseño rápido.', 'Flexibilidad → personalización o flexibilidad del volumen.'] },
],
claves: ['Operaciones es la función que transforma insumos en productos y añade valor.', 'Planificar = decidir cuándo y cuánto fabricar; se planifica porque la capacidad no se adapta fácilmente a la demanda.', 'Estructura A = convergente (montaje), V = divergente (transformación), X = pocos módulos, muchas variantes.', 'PUSH = se empuja según plan; PULL = tira la orden del cliente desde el último eslabón.'],
},

test: [
{ q: '¿Qué función de la empresa se encarga de la transformación real de los insumos en productos?', o: ['Ingeniería', 'Operaciones', 'Distribución', 'Marketing'], a: 1, e: 'Operaciones transforma los insumos (trabajadores, materiales, energía…) en bienes y servicios. Ingeniería diseña productos y procesos; distribución traslada y almacena.', f: 'Diapositivas T1', k: 'teoria' },
{ q: '¿Qué función desarrolla los diseños de productos, servicios y procesos de producción?', o: ['Operaciones', 'Finanzas', 'Ingeniería', 'Recursos humanos'], a: 2, e: 'Según las diapositivas, Ingeniería desarrolla los diseños de productos, servicios y producción.', f: 'Diapositivas T1', k: 'teoria' },
{ q: '¿Por qué hay que planificar la producción?', o: ['Porque la demanda siempre es constante', 'Porque no es fácil adaptar la capacidad de producción a las fluctuaciones del mercado', 'Porque lo exige la normativa contable', 'Porque reduce siempre el inventario a cero'], a: 1, e: 'Planificar es decidir cuándo y cuánto fabricar; es necesario porque la capacidad no se adapta fácilmente a las fluctuaciones de la demanda.', f: 'Diapositivas T1', k: 'teoria' },
{ q: 'Decidir cuántas horas extra se harán el próximo trimestre es una decisión…', o: ['Estratégica', 'Táctica', 'Operativa', 'De diseño de producto'], a: 1, e: 'Las decisiones tácticas ajustan recursos a medio plazo: número de empleados, horas extra…', f: 'Diapositivas T1', k: 'teoria' },
{ q: '¿Dónde ubicar la nueva fábrica? es una decisión…', o: ['Operativa', 'Táctica', 'Estratégica', 'De programación'], a: 2, e: 'La localización es estratégica: largo plazo, gran inversión y difícil de revertir.', f: 'Diapositivas T1', k: 'teoria' },
{ q: '¿Quién realiza una tarea y cuándo se hace? corresponde a decisiones…', o: ['Operativas', 'Estratégicas', 'Tácticas', 'Financieras'], a: 0, e: 'Son decisiones del día a día: operativas.', f: 'Diapositivas T1', k: 'teoria' },
{ q: '“Entrega a tiempo” es una dimensión de la prioridad competitiva…', o: ['Coste', 'Calidad', 'Tiempo', 'Flexibilidad'], a: 2, e: 'Tiempo incluye entrega rápida, entrega a tiempo y diseño rápido.', f: 'Diapositivas T1', k: 'teoria' },
{ q: '“Calidad consistente” significa…', o: ['Ofrecer las mayores prestaciones del mercado', 'Cumplir siempre las especificaciones de diseño', 'Personalizar el producto', 'Entregar antes que la competencia'], a: 1, e: 'Calidad tiene dos dimensiones: diseño de grandes prestaciones y calidad consistente (cumplir las especificaciones de forma repetida).', f: 'Diapositivas T1', k: 'teoria' },
{ q: 'La flexibilidad como prioridad competitiva incluye…', o: ['Precio y coste', 'Personalización y flexibilidad del volumen', 'Entrega rápida y diseño rápido', 'Prestaciones y consistencia'], a: 1, e: 'Flexibilidad = personalización + flexibilidad del volumen.', f: 'Diapositivas T1', k: 'teoria' },
{ q: 'Una refinería que obtiene muchos productos (gasolinas, gasóleos, plásticos) de una sola materia prima tiene una estructura de producto tipo…', o: ['A', 'V', 'I', 'X'], a: 1, e: 'V: pocas materias primas que divergen en muchos productos.', f: 'Diapositivas T1 · Temario', k: 'teoria' },
{ q: 'Un avión, montado a partir de miles de componentes, tiene estructura de producto tipo…', o: ['A', 'V', 'I', 'X'], a: 0, e: 'A: muchos componentes que convergen en un producto final (montaje).', f: 'Diapositivas T1 · Temario', k: 'teoria' },
{ q: 'Si la orden del cliente llega al último eslabón y cada etapa pide a la anterior lo que necesita, el sistema es…', o: ['PUSH', 'PULL', 'Contra almacén', 'Continuo'], a: 1, e: 'Sistema por tirón (PULL). En PUSH se fabrica según un plan y se empuja hacia delante.', f: 'Diapositivas T1 · Temario', k: 'teoria' },
{ q: 'Según la relación demanda–proceso, una empresa que fabrica según previsiones antes de recibir los pedidos produce…', o: ['Bajo pedido', 'Contra almacén', 'Por proyecto', 'En PULL'], a: 1, e: 'Contra almacén: se fabrica antes del pedido y se sirve desde el inventario.', f: 'Diapositivas T1', k: 'teoria' },
{ q: 'Según la estructura del flujo, los procesos se clasifican en…', o: ['Transformación, fabricación y montaje', 'Por proyectos, por lotes y continuos', 'Estándar y a medida', 'PUSH y PULL'], a: 1, e: 'Flujo: proyectos, lotes, continuo. Transformación/fabricación/montaje es el tipo de proceso.', f: 'Diapositivas T1', k: 'teoria' },
{ q: 'En el ejemplo del automóvil (5 motores, 5 variantes, 19 colores, 13 carrocerías, 5 tapicerías), ¿cuántos modelos distintos se ofrecen?', o: ['47', '6.175', '30.875', '1.235'], a: 2, e: '5 × 5 × 19 × 13 × 5 = 30.875: la diversificación multiplica las opciones.', f: 'Diapositivas T1', k: 'teoria' },
{ q: '¿Qué hito pertenece a la etapa de “personalización”?', o: ['Cadena de montaje', 'Gráficos Gantt', 'ERP e internet', 'Especialización del trabajo'], a: 2, e: 'Personalización (1995 en adelante): globalización, internet, ERP, SCM.', f: 'Diapositivas T1', k: 'teoria' },
],

ejercicios: [
{ id: 'd1e1', t: 'Clasifica el sistema: gimnasio', f: 'Estilo examen 25/10/2018 (pregunta 1)',
  enun: `<p>Un gimnasio ofrece a cada cliente multitud de actividades (sala de musculación, aquagym, pilates, yoga, spinning, body combat…). Cada cliente elige una o varias, el horario, la duración y si va con monitor o libre.</p><p>Clasifica su sistema productivo.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'Tipo de salida', q: '¿Qué tipo de salida tiene?', o: ['Bien estándar', 'Servicio', 'Bien a medida', 'Producto de estructura V'], a: 1, e: 'El cliente recibe un servicio (actividad física), no un bien.' },
    { tipo: 'eleccion', c: 'Estructura del flujo', q: '¿Qué estructura de flujo tiene?', o: ['Continuo', 'Por proyecto', 'Por lotes (job shop): cada cliente con su propia ruta', 'Línea en masa'], a: 2, e: 'Hay muchos “productos” (clientes) con hojas de ruta diferentes que comparten recursos: es un job shop (taller), un proceso por lotes.' },
    { tipo: 'eleccion', c: 'Relación con la demanda', q: '¿Contra almacén o bajo pedido?', o: ['Contra almacén', 'Bajo pedido: el servicio se presta cuando el cliente lo solicita', 'Ninguno', 'Ambos a la vez siempre'], a: 1, e: 'Los servicios no se pueden almacenar: se prestan cuando llega el cliente.' },
    { tipo: 'eleccion', c: 'Distribución en planta', q: '¿Qué distribución en planta le corresponde?', o: ['Por producto', 'Por proceso', 'Posición fija', 'En línea'], a: 1, e: 'Con rutas distintas para cada cliente, las actividades se agrupan por función (salas): distribución por proceso.' },
  ] },
{ id: 'd1e2', t: 'Clasifica el sistema: astillero', f: 'Ejercicio de aplicación',
  enun: `<p>Un astillero construye un buque de carga por encargo de una naviera. El buque tiene miles de componentes y se construye en grada durante 18 meses; los operarios y las máquinas se desplazan hasta el barco.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'Estructura del producto', q: 'Estructura producto–componentes:', o: ['A', 'V', 'I', 'X'], a: 0, e: 'Miles de componentes que convergen en un único producto: estructura A.' },
    { tipo: 'eleccion', c: 'Flujo', q: 'Estructura del flujo:', o: ['Continuo', 'Por lotes', 'Por proyecto', 'En masa'], a: 2, e: 'Producto único, grande y de larga duración: proyecto.' },
    { tipo: 'eleccion', c: 'Volumen y especificaciones', q: 'Volumen y especificaciones:', o: ['Elevado y estándar', 'Unitario y a medida', 'Reducido y estándar', 'Elevado y a medida'], a: 1, e: 'Se fabrica un barco según las especificaciones del cliente.' },
    { tipo: 'eleccion', c: 'Distribución en planta', q: 'Distribución:', o: ['Por proceso', 'Por producto', 'Posición fija', 'Celular'], a: 2, e: 'El producto no se mueve; los recursos van a él: posición fija.' },
  ] },
{ id: 'd1e3', t: 'Clasifica el sistema: embotelladora de refrescos', f: 'Ejercicio de aplicación',
  enun: `<p>Una planta llena millones de latas de un mismo refresco al año en una línea automatizada. Fabrica según las previsiones de ventas y almacena el producto terminado en su centro de distribución.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'Flujo', q: 'Estructura del flujo:', o: ['Proyecto', 'Lotes', 'Continuo / en masa', 'Job shop'], a: 2, e: 'Gran volumen de un producto estándar en línea: continuo (en masa).' },
    { tipo: 'eleccion', c: 'Relación demanda–proceso', q: 'Relación demanda–proceso:', o: ['Bajo pedido', 'Contra almacén', 'Ninguna', 'Por proyecto'], a: 1, e: 'Fabrica según previsiones y almacena: contra almacén.' },
    { tipo: 'eleccion', c: 'Información', q: 'Transmisión de la información:', o: ['PUSH', 'PULL'], a: 0, e: 'La producción sigue un plan basado en previsiones y se empuja hacia el almacén: PUSH.' },
    { tipo: 'eleccion', c: 'Prioridad competitiva', q: '¿Qué prioridad competitiva encaja mejor?', o: ['Personalización', 'Coste', 'Diseño rápido', 'Flexibilidad del volumen'], a: 1, e: 'Producto estándar de gran volumen: compite sobre todo en coste (precio bajo) y calidad consistente.' },
  ] },
{ id: 'd1e4', t: 'Tipo de decisión', f: 'Ejercicio de aplicación',
  enun: `<p>Clasifica cada decisión de la dirección de operaciones de una fábrica de muebles.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'Decisión 1', q: 'Construir una segunda planta en Portugal.', o: ['Estratégica', 'Táctica', 'Operativa'], a: 0, e: 'Localización: largo plazo y gran inversión.' },
    { tipo: 'eleccion', c: 'Decisión 2', q: 'Contratar 6 operarios temporales para la campaña de primavera.', o: ['Estratégica', 'Táctica', 'Operativa'], a: 1, e: 'Ajuste de plantilla a medio plazo (plan agregado): táctica.' },
    { tipo: 'eleccion', c: 'Decisión 3', q: 'Asignar a Laura la máquina de corte el martes por la mañana.', o: ['Estratégica', 'Táctica', 'Operativa'], a: 2, e: 'Quién hace qué y cuándo: operativa.' },
    { tipo: 'eleccion', c: 'Decisión 4', q: 'Pasar de fabricar por lotes a una línea automatizada.', o: ['Estratégica', 'Táctica', 'Operativa'], a: 0, e: 'Cómo se fabricará el producto: estratégica.' },
  ] },
],
});
