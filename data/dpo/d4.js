DPO.temas.push({
n: 4, id: 'd4', listo: true, tex: 'torre', tol: 0.01,
titulo: 'Distribución en planta',
sub: 'Objetivos y factores, tipologías (posición fija, proceso, producto, celular), metodología, SLP, requerimientos de espacio (Guerchet) y distribución en servicios',
formulas: [],

explicacion: [
{ t: '1. Qué es la distribución en planta', html: `
<p>Una <b>distribución en planta</b> es la representación gráfica y el diseño físico de cómo se organizan y ubican los recursos, áreas, equipos, materiales y personas dentro de un espacio de trabajo. Si el proceso es el <b>modelo conceptual</b>, la distribución en planta es el <b>modelo físico</b>.</p>
<p><b>Objetivo:</b> encontrar la ordenación de equipos y áreas de trabajo <b>más económica y eficiente</b>, y al mismo tiempo <b>segura y satisfactoria</b> para el personal. Son decisiones clave para la eficiencia a largo plazo.</p>
<h4>Qué buscamos según el caso</h4>
<ul><li><b>Oficina:</b> ubicar cerca a quienes requieren contacto frecuente.</li>
<li><b>Tienda:</b> exponer al cliente a los artículos de márgenes elevados.</li>
<li><b>Flow shop / continuo:</b> igualar el trabajo de cada estación.</li>
<li><b>Job shop:</b> gestionar los flujos de materiales de cada producto.</li>
<li><b>Posición fija:</b> llevar los materiales a donde se necesitan.</li>
<li><b>Almacén:</b> equilibrar almacenamiento y movimientos de bajo coste.</li></ul>
<h4>Preguntas importantes</h4>
<p>¿Qué centros incluir? ¿Cuánto espacio y capacidad necesita cada uno? ¿Cómo configurar el espacio de cada centro? ¿Dónde localizar cada centro?</p>
<h4>Objetivos</h4>
<ul><li>Optimizar el uso del espacio.</li><li>Reducir tiempos y costes de desplazamiento de materiales, personas e información.</li><li>Mejorar la seguridad y el confort.</li><li>Facilitar la supervisión y el control.</li><li>Aumentar la productividad con operaciones más fluidas.</li></ul>
<p>Resumidos: <b>unidad, circulación mínima, seguridad y flexibilidad</b>.</p>
<h4>Factores que influyen</h4>
<p>Materiales, maquinaria, mano de obra, el movimiento, las esperas, los servicios auxiliares, el edificio y los cambios.</p>
<h4>Motivos de una redistribución</h4>
<p>Cambios en el volumen de producción, en la tecnología y los procesos (por ejemplo, pasar de horno por lotes a horno continuo) y en el producto.</p>` },

{ t: '2. Tipologías básicas', html: `
<div class="tbl"><table><thead><tr><th>Proceso</th><th>Distribución</th></tr></thead><tbody>
<tr><td>Proyecto</td><td>Por <b>posición fija</b></td></tr>
<tr><td>A medida (job shop) y batch</td><td>Por <b>proceso</b> (funcional)</td></tr>
<tr><td>—</td><td><b>Híbrida</b> (celular)</td></tr>
<tr><td>En línea y continua</td><td>Por <b>producto</b></td></tr></tbody></table></div>
<h4>Por posición fija</h4>
<p>El producto se <b>queda quieto</b> mientras personal, maquinaria y materiales se acercan y se alejan para hacer las operaciones. Habitual con volumen <b>unitario</b> (barcos, aviones, edificios).</p>
<h4>Por proceso (funcional)</h4>
<p>Los recursos se disponen <b>según las tareas y actividades</b> que realizan; los productos viajan de un área funcional a otra. Habitual con volumen <b>intermedio</b> y productos parecidos no en sí mismos sino <b>en los recursos que necesitan</b> (talleres, hospitales, gimnasios, lavanderías, universidad).</p>
<h4>Por producto</h4>
<p>Los recursos se disponen de forma que el producto <b>sigue un camino reconocible</b>. Habitual con volumen <b>elevado</b> y <b>poca variedad</b> (líneas de montaje).</p>
<h4>Híbrida o celular (por grupos)</h4>
<p>Combina las dos anteriores: el espacio se organiza en <b>células</b> o subtalleres donde se agrupan máquinas y trabajadores para fabricar <b>completamente una familia de productos similares</b>. Obtiene la <b>eficiencia</b> de la distribución por producto y la <b>flexibilidad</b> de la distribución por proceso.</p>` },

{ t: '3. Metodología: pasos para hacer una distribución', html: `
<ol><li><b>Definir objetivos y necesidades:</b> uso del espacio, actividades, estimación de la demanda (volumen, personas), objetivos (productividad, flexibilidad, desplazamientos) y criterios para evaluar alternativas.</li>
<li><b>Recopilar información:</b> espacio disponible (nuevo o existente), elementos a ubicar con dimensiones, flujo y secuencia de operaciones, seguridad, iluminación, ventilación, accesos y servicios.</li>
<li><b>Analizar los flujos de trabajo:</b> diagrama de proceso o de recorrido; identificar recorridos innecesarios y cuellos de botella.</li>
<li><b>Seleccionar el tipo de distribución:</b> proceso, producto, posición fija o celular.</li>
<li><b>Generar alternativas válidas:</b> dibujar la planta a escala con equipos, estaciones, almacenes y pasillos.</li>
<li><b>Evaluar y mejorar:</b> seguridad, accesibilidad, ergonomía, eficiencia y actores afectados.</li>
<li><b>Seleccionar la alternativa:</b> planos con leyendas, símbolos, medidas y flujos para construir o reubicar.</li></ol>
<div class="note"><b>Examen 31/01/2025 (pregunta 1).</b> La solución oficial organiza los pasos en tres fases: <b>Fase I – recogida de información</b> (requerimientos de espacio, matriz de intensidades de tráfico, matriz de distancias, matriz de costes, prioridades de cercanía); <b>Fase II – plan de bloque</b> (métodos cuantitativos: minimizar el coste de transporte; cualitativos: SLP); <b>Fase III – distribución detallada</b>.</div>` },

{ t: '4. SLP (Systematic Layout Planning)', html: `
<p>Método de <b>Muther (1973)</b>, el más conocido. Estructura una serie de etapas y herramientas como el <b>diagrama relacional de actividades</b>.</p>
<ol><li><b>Recopilación de información:</b> procesos, volúmenes de materiales/personas/información que circulan, dimensiones del espacio.</li>
<li><b>Análisis de actividades y relaciones:</b> qué áreas deben estar cerca, con el <b>diagrama de relaciones</b>.</li>
<li><b>Desarrollo de alternativas</b> a partir de las relaciones y el flujo.</li>
<li><b>Evaluación</b>: distancias, costes de manejo, seguridad, flexibilidad, comodidad.</li>
<li><b>Selección</b> y plano definitivo.</li></ol>
<h4>Información de partida</h4>
<ul><li><b>Requerimientos de espacio</b> (Se, Sg, Sv).</li>
<li><b>Matriz de intensidades de tráfico:</b> frecuencia de movimientos entre dos áreas.</li>
<li><b>Matriz de distancias</b> entre áreas.</li>
<li><b>Matriz de costes:</b> combina tráfico y distancia (coste de los movimientos).</li>
<li><b>Prioridades de cercanía:</b> diagrama de relaciones.</li></ul>
<h4>Códigos de cercanía</h4>
<div class="tbl"><table><thead><tr><th>Código</th><th>Proximidad</th><th>Peso (ejemplo tienda)</th></tr></thead><tbody>
<tr><td><b>A</b></td><td>Absolutamente necesaria</td><td>16</td></tr>
<tr><td><b>E</b></td><td>Especialmente importante</td><td>8</td></tr>
<tr><td><b>I</b></td><td>Importante</td><td>4</td></tr>
<tr><td><b>O</b></td><td>Importancia ordinaria / conveniente</td><td>2</td></tr>
<tr><td><b>U</b></td><td>Indiferente / sin importancia</td><td>0</td></tr>
<tr><td><b>X</b></td><td>Indeseable / debe evitarse</td><td>−80</td></tr></tbody></table></div>
<p>Cada relación lleva además un <b>número de razón</b> (flujo de trabajo, espacios compartidos, seguridad e higiene, personal común, supervisión, contacto necesario, psicología…; en la tienda: tipo de cliente, supervisión, personal común, contacto, mismo precio, psicológica).</p>
<p>Con el diagrama se hace un <b>diagrama inicial</b> y se mejora por <b>prueba y error</b>: se colocan juntas las parejas A y E, y separadas las X. Primero se ignoran las restricciones del edificio y después se ajusta a ellas.</p>` },

{ t: '5. Requerimientos de espacio (método de Guerchet)', html: `
<div class="tbl"><table><thead><tr><th>Superficie</th><th>Qué es</th><th>Fórmula</th></tr></thead><tbody>
<tr><td><b>Se</b> · estática</td><td>Ocupada por el elemento (máquina, mesa, estantería)</td><td>largo × ancho</td></tr>
<tr><td><b>Sg</b> · gravitacional</td><td>Espacio para acceder y trabajar en el elemento</td><td>Sg = Se × N (N = lados por los que se accede)</td></tr>
<tr><td><b>Sv</b> · evolutiva o de servicio</td><td>Pasillos, zonas de seguridad</td><td>Sv = (Se + Sg) × k (k entre 0,2 y 0,5)</td></tr>
<tr><td><b>St</b> · total</td><td></td><td>St = Se + Sg + Sv</td></tr></tbody></table></div>
<div class="note"><b>Ejemplo de las diapositivas.</b> Oficina de 4 mesas con Se = 20 m². Uno se sienta por un lado (N = 1) → Sg = 20 m². Servicios 30 % → Sv = (20 + 20) × 0,3 = 12 m². St = 52 m². Mesas de clase: N = 1; mesas de montaje con operarios a ambos lados: N = 2.</div>` },

{ t: '6. Distribución en servicios', html: `
<ul><li><b>Oficinas:</b> traslado de información; áreas abiertas frente a despachos; estanterías y archivadores frente a paredes.</li>
<li><b>Comercios:</b> maximizar el <b>beneficio neto por m²</b>; almacén-expositor; ordenación global sin atajos y con lo útil lejos.</li>
<li><b>Grandes superficies:</b> máxima superficie de exposición, recorrido y visualización máximos, preferible una sola puerta, circulación fácil y natural, cajas cerca de la salida.</li>
<li><b>Almacenes:</b> mejor equilibrio entre costes de manipulación y espacio. Parecido a la distribución por proceso: de los muelles a las zonas de almacenamiento (palés, preparación de pedidos), y de ahí a los muelles de expedición; zonas auxiliares (carga de baterías, palés vacíos).</li></ul>` },
],

esquema: {
intro: `<p>Dos tipos de pregunta: <b>teoría aplicada</b> (qué distribución tiene un servicio o una fábrica y por qué, pasos para diseñar una distribución) y <b>cálculos</b> sencillos: superficies de Guerchet y valoración de alternativas con el diagrama de relaciones del SLP.</p>`,
registros: ['Identificar la distribución de un caso (posición fija, proceso, producto, celular)', 'Pasos / fases para hacer una distribución en planta', 'Superficies Se, Sg, Sv y St', 'Puntuar alternativas con los códigos A-E-I-O-U-X'],
casos: [
{ k: 'A', t: 'Identificar la distribución',
  pasos: ['¿El producto no se mueve? → <b>posición fija</b>.', '¿Cada cliente o producto sigue su propia ruta por zonas funcionales? → <b>por proceso</b> (job shop).', '¿Camino reconocible, gran volumen, poca variedad? → <b>por producto</b>.', '¿Células que fabrican familias completas? → <b>celular</b>.', 'Justifica con las ventajas e inconvenientes del proceso asociado (flexibilidad, inversión, tiempos, planificación).'] },
{ k: 'B', t: 'Superficies (Guerchet)',
  pasos: ['Calcula Se de cada elemento (largo × ancho).', 'Cuenta los lados de acceso N → Sg = Se × N.', 'Aplica el coeficiente k → Sv = (Se + Sg) × k.', 'St = Se + Sg + Sv por elemento; multiplica por el número de elementos y suma.'],
  formulas: [['Gravitacional', 'Sg = Se × N'], ['Evolutiva', 'Sv = (Se + Sg) × k', 'k entre 0,2 y 0,5'], ['Total', 'St = Se + Sg + Sv']],
  ejemplo: 'Oficina: Se 20, N 1, k 0,3 → Sg 20, Sv 12, St 52 m².' },
{ k: 'C', t: 'Valorar alternativas con SLP',
  pasos: ['Escribe la tabla de relaciones con su código (A, E, I, O, U, X).', 'Asigna los pesos (16, 8, 4, 2, 0, −80).', 'En cada alternativa, marca qué parejas quedan <b>adyacentes</b> (comparten lado).', 'Puntuación de la alternativa = suma de los pesos de las parejas adyacentes.', 'Elige la de mayor puntuación (y nunca dejes juntas dos áreas X).'],
  formulas: [['Puntuación', 'Σ peso(i,j) × adyacente(i,j)', 'adyacente = 1 si comparten lado']] },
],
claves: ['Posición fija ↔ proyecto; proceso ↔ job shop/batch; producto ↔ línea/continuo; celular = híbrida.', 'St = Se + Sg + Sv; Sg = Se·N; Sv = (Se + Sg)·k.', 'A = absolutamente necesaria … X = indeseable (−80 en la tienda).', 'Fases: recogida de información → plan de bloque (cuantitativo o SLP) → distribución detallada.'],
},

test: [
{ q: 'La distribución en planta es…', o: ['El modelo conceptual del proceso', 'El modelo físico: cómo se ubican recursos, áreas, equipos y personas en el espacio', 'La elección de la localización', 'La lista de materiales'], a: 1, e: 'Proceso = modelo conceptual; distribución en planta = modelo físico.', f: 'Diapositivas T4', k: 'teoria' },
{ q: 'Los objetivos resumidos de la distribución en planta son…', o: ['Coste, calidad, tiempo y flexibilidad', 'Unidad, circulación mínima, seguridad y flexibilidad', 'Se, Sg, Sv y St', 'Proceso, producto, posición fija y celular'], a: 1, e: 'Las diapositivas los resumen en unidad, circulación mínima, seguridad y flexibilidad.', f: 'Diapositivas T4', k: 'teoria' },
{ q: 'En una tienda, la distribución busca sobre todo…', o: ['Igualar el trabajo de cada estación', 'Exponer al cliente a los artículos de márgenes elevados', 'Mover los materiales hasta el producto', 'Ubicar juntos a los trabajadores'], a: 1, e: 'En comercio se busca maximizar el beneficio neto por m².', f: 'Diapositivas T4', k: 'teoria' },
{ q: 'La distribución en la que el producto se queda quieto y los recursos van a él es…', o: ['Por proceso', 'Por producto', 'Por posición fija', 'Celular'], a: 2, e: 'Habitual con volumen unitario.', f: 'Diapositivas T4', k: 'teoria' },
{ q: 'La distribución por proceso es habitual cuando…', o: ['El volumen es unitario', 'El volumen es intermedio y los productos se parecen en los recursos que necesitan', 'El volumen es elevado y la variedad baja', 'Solo hay un producto'], a: 1, e: 'Los productos viajan de un área funcional a otra.', f: 'Diapositivas T4', k: 'teoria' },
{ q: 'La distribución por producto es habitual cuando…', o: ['El volumen es elevado y la variedad baja', 'Cada pedido es distinto', 'El producto no se puede mover', 'Hay muchas familias de productos'], a: 0, e: 'El producto sigue un camino reconocible.', f: 'Diapositivas T4', k: 'teoria' },
{ q: 'La distribución celular…', o: ['Agrupa máquinas por función', 'Agrupa máquinas y trabajadores en células que fabrican completa una familia de productos similares', 'Deja quieto el producto', 'Es una línea de montaje'], a: 1, e: 'Combina la eficiencia por producto y la flexibilidad por proceso.', f: 'Diapositivas T4', k: 'teoria' },
{ q: 'El método SLP fue propuesto por…', o: ['Taylor', 'Muther', 'Guerchet', 'Wilson'], a: 1, e: 'Systematic Layout Planning, Muther (1973).', f: 'Diapositivas T4', k: 'teoria' },
{ q: 'En el diagrama de relaciones del SLP, el código X significa…', o: ['Absolutamente necesaria', 'Indiferente', 'Indeseable', 'Importante'], a: 2, e: 'X = indeseable (en la tienda, peso −80).', f: 'Diapositivas T4', k: 'teoria' },
{ q: 'La superficie gravitacional se calcula como…', o: ['Sg = Se × N', 'Sg = (Se + Sv) × k', 'Sg = Se + Sv', 'Sg = Se / N'], a: 0, e: 'N = número de lados por los que se accede al elemento.', f: 'Diapositivas T4', k: 'teoria' },
{ q: 'La superficie evolutiva (Sv) corresponde a…', o: ['La superficie de la máquina', 'El espacio para trabajar en la máquina', 'Pasillos y zonas de seguridad: (Se + Sg) × k', 'El almacén'], a: 2, e: 'k suele estar entre 0,2 y 0,5.', f: 'Diapositivas T4', k: 'teoria' },
{ q: 'La matriz que combina la intensidad del tráfico y la distancia es la matriz de…', o: ['Relaciones', 'Costes', 'Distancias', 'Superficies'], a: 1, e: 'La matriz de costes multiplica tráfico por distancia.', f: 'Diapositivas T4', k: 'teoria' },
{ q: 'En una gran superficie comercial es preferible…', o: ['Muchas puertas de entrada', 'Una sola puerta y las cajas cerca de la salida', 'Recorridos cortos para el cliente', 'Poca superficie de exposición'], a: 1, e: 'Máximo recorrido y visualización, una sola puerta, cajas cerca de la salida.', f: 'Diapositivas T4', k: 'teoria' },
{ q: 'El objetivo de la distribución de un almacén es…', o: ['Maximizar el beneficio por m²', 'Equilibrar costes de manipulación y espacio de almacenamiento', 'Igualar el trabajo de las estaciones', 'Exponer los artículos caros'], a: 1, e: 'Mejor equilibrio entre costes de manipulación y espacio.', f: 'Diapositivas T4', k: 'teoria' },
{ q: 'Un motivo de redistribución es…', o: ['Un cambio en el volumen de producción', 'Un cambio en el tipo impositivo', 'Una subida salarial', 'Un cambio de proveedor de energía'], a: 0, e: 'Motivos: volumen, tecnología/procesos y producto.', f: 'Diapositivas T4', k: 'teoria' },
],

ejercicios: [
{ id: 'd4e1', t: 'Lavandería, gasolinera y universidad', f: 'Exámenes 22/12/2016, 19/12/2017 y 08/02/2024 · cuestiones',
  enun: `<p>Indica el tipo de proceso productivo y la distribución en planta de cada caso, como en las cuestiones de examen.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'Lavandería de autoservicio', q: 'Una lavandería de autoservicio con zonas de lavadoras, secadoras, expendedoras, espera y lavabo. ¿Proceso y distribución?', o: ['Continuo · por producto', 'Job shop (por lotes) · por proceso', 'Proyecto · posición fija', 'Línea · celular'], a: 1, e: 'Cada cliente hace la ruta que prefiere (lavar, secar, comprar detergente…), con máquinas de uso general e inversión reducida: job shop con distribución por proceso (solución oficial 08/02/2024).' },
    { tipo: 'eleccion', c: 'Universidad', q: 'La Universidad Politécnica como generadora de titulados. ¿Proceso y distribución?', o: ['Job shop · por proceso', 'Continuo · por producto', 'Línea · por producto', 'Proyecto · posición fija'], a: 0, e: 'Cada alumno sigue su itinerario por aulas, laboratorios y departamentos agrupados por función (solución oficial 19/12/2017).' },
    { tipo: 'eleccion', c: 'Gasolinera', q: 'Una gasolinera con surtidores, tienda, caja, lavadero y zona de aire y agua. ¿Qué distribución tiene?', o: ['Por producto', 'Por proceso: zonas funcionales que cada cliente usa según lo que necesite', 'Posición fija', 'Ninguna'], a: 1, e: 'Cada cliente combina servicios distintos (repostar, lavar, comprar, aire): rutas diferentes por zonas funcionales.' },
    { tipo: 'eleccion', c: 'Astillero', q: 'Un astillero que construye un ferry en grada.', o: ['Por producto', 'Por proceso', 'Posición fija', 'Celular'], a: 2, e: 'El producto no se mueve; personal y equipos van a él.' },
  ] },
{ id: 'd4e2', t: 'Superficies de un taller (Guerchet)', f: 'Ejemplo de clase ampliado',
  enun: `<p>Calcula la superficie total necesaria (k = 0,5). Elementos:</p>
<ul><li>3 tornos de 2 × 1,5 m con acceso por 2 lados.</li><li>4 mesas de montaje de 2 × 1 m con operarios a ambos lados.</li><li>2 estanterías de 1,5 × 1 m con acceso por 1 lado.</li></ul>
<p>Primero, comprueba el ejemplo de la oficina de las diapositivas (Se = 20 m², N = 1, k = 0,3).</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Ejemplo de la oficina', cab: ['Superficie', 'm²'], pedir0: true, fx: ['', ''], fxF: ['Dada', 'Se × N', '(Se + Sg) × k', 'Se + Sg + Sv'],
      filas: [['Se', 20], ['Sg', 20], ['Sv', 12], ['St', 52]], dadoF: [0] },
    { tipo: 'tabla', c: 'Superficies del taller', cab: ['Elemento', 'Nº', 'Se', 'N', 'Sg', 'Sv', 'St unitaria', 'St total'], pedir0: true, dado: [0, 1, 3],
      fx: ['', 'Dado', 'Largo × ancho', 'Dado', 'Se × N', '(Se + Sg) × 0,5', 'Se + Sg + Sv', 'St unitaria × Nº'],
      filas: [['Torno', 3, 3, 2, 6, 4.5, 13.5, 40.5], ['Mesa de montaje', 4, 2, 2, 4, 3, 9, 36], ['Estantería', 2, 1.5, 1, 1.5, 1.5, 4.5, 9], ['Total', null, null, null, null, null, null, 85.5]] },
  ] },
{ id: 'd4e3', t: 'Tienda: valorar dos distribuciones con SLP', f: 'Ejemplo de la tienda de las diapositivas',
  enun: `<p>Departamentos: 1 Crédito, 2 Juguetería, 3 Vinos, 4 Cámaras, 5 Pastelería. Relaciones del diagrama: 1–2 <b>I</b>, 1–3 U, 1–4 <b>A</b>, 1–5 U, 2–3 U, 2–4 <b>I</b>, 2–5 <b>A</b>, 3–4 U, 3–5 <b>X</b>, 4–5 <b>X</b>. Pesos: A 16, E 8, I 4, O 2, U 0, X −80.</p>
<p>Cada departamento ocupa una casilla y dos departamentos son adyacentes si comparten lado:</p>
<div class="tbl"><table><thead><tr><th colspan="3">Alternativa A</th><th></th><th colspan="3">Alternativa B</th></tr></thead><tbody>
<tr><td>1</td><td>2</td><td>3</td><td></td><td>5</td><td>2</td><td>4</td></tr>
<tr><td>4</td><td>5</td><td>—</td><td></td><td>—</td><td>3</td><td>1</td></tr></tbody></table></div>`,
  pasos: [
    { tipo: 'tabla', c: 'Puntuación de cada pareja', cab: ['Pareja (código)', 'Peso', 'Puntos A', 'Puntos B'], pedir0: true,
      fx: ['', 'Según el código', 'Peso si son adyacentes en A; si no, 0', 'Peso si son adyacentes en B; si no, 0'],
      filas: [['1–2 (I)', 4, 4, 0], ['1–3 (U)', 0, 0, 0], ['1–4 (A)', 16, 16, 16], ['1–5 (U)', 0, 0, 0], ['2–3 (U)', 0, 0, 0], ['2–4 (I)', 4, 0, 4], ['2–5 (A)', 16, 16, 16], ['3–4 (U)', 0, 0, 0], ['3–5 (X)', -80, 0, 0], ['4–5 (X)', -80, -80, 0], ['Total', null, -44, 36]],
      e: 'En A, cámaras (4) y pastelería (5) quedan juntas (X: −80). En B se separan las parejas X y se juntan las A.' },
    { tipo: 'eleccion', c: 'Elección', q: '¿Qué alternativa eliges?', o: ['A, porque junta crédito y juguetería', 'B, con 36 puntos frente a −44', 'Indiferente', 'Ninguna: hay que juntar vinos y pastelería'], a: 1, e: 'B mantiene juntas las parejas A (1–4 y 2–5) y separa las X (3–5 y 4–5).' },
  ] },
{ id: 'd4e4', t: 'Pasos para la distribución de tu empresa', f: 'Examen 31/01/2025 · pregunta 1',
  enun: `<p>Describe los pasos para realizar la distribución en planta de una fábrica de empanadillas. Ordena las fases.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'Fase I', q: '¿Qué incluye la fase I?', o: ['Plan de bloque con SLP', 'Recogida de información: requerimientos de espacio, matrices de tráfico, distancias y costes, prioridades de cercanía', 'Distribución detallada', 'Localización'], a: 1, e: 'Fase I = recogida de información.' },
    { tipo: 'eleccion', c: 'Fase II', q: 'El plan de bloque se hace con…', o: ['Métodos cuantitativos (minimizar coste de transporte) o cualitativos (SLP)', 'El centro de gravedad', 'La EOQ', 'Un Gantt'], a: 0, e: 'Fase II: plan de bloque.' },
    { tipo: 'eleccion', c: 'Fase III', q: 'La última fase es…', o: ['Recogida de información', 'Plan de bloque', 'Distribución detallada', 'Estimación de la demanda'], a: 2, e: 'Fase III: distribución detallada.' },
    { tipo: 'eleccion', c: 'Tipo', q: 'Una fábrica de empanadillas de gran volumen con pocas referencias tendría distribución…', o: ['Por producto (línea)', 'Posición fija', 'Por proceso', 'Ninguna'], a: 0, e: 'Volumen elevado y poca variedad: distribución por producto.' },
  ] },
],
});
