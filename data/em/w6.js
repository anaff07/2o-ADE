(() => {
EM.temas.push({
n: 6, id: 'w6', listo: true, tex: 'glitter', tol: 0.01,
titulo: 'Competitividad internacional e innovación',
sub: 'Competitividad, qué es innovar (Manual de Oslo), tipos de innovación y de ventaja competitiva, modelos lineales e interactivos (sistema de innovación, triple hélice, innovación abierta), Schumpeter, indicadores, programas marco de la UE y ecoinnovación',
vars: [],

explicacion: [
{ t: '1. Competitividad', html: `
<p>La competitividad de un país es su <b>situación en los mercados internacionales</b>, unida a su capacidad para <b>mejorar el bienestar</b> de la población, <b>crecer</b> y <b>crear empleo</b>.</p>
<p>El <b>nuevo enfoque</b> de la competitividad da importancia a las <b>instituciones</b> y el marco legal, la <b>eficiencia de los mercados</b>, el <b>capital humano y social</b> y la <b>innovación</b>, con un triple objetivo: crecimiento, equidad y sostenibilidad.</p>` },
{ t: '2. ¿Qué es innovar?', html: `
<div class="eq">INNOVACIÓN ≠ INVESTIGACIÓN</div>
<p><b>Manual de Oslo (OCDE, 2005)</b>: innovación es "la introducción de un <b>nuevo producto</b>, un nuevo <b>proceso</b> de producción, un nuevo método de <b>marketing</b> o un nuevo método <b>organizativo</b> en la empresa". La investigación genera conocimiento; la innovación exige <b>introducirlo en el mercado</b> o en la empresa.</p>
<div class="tw"><table><thead><tr><th>Según su naturaleza</th><th></th></tr></thead><tbody>
<tr><td><b>Tecnológica</b></td><td>de producto · de proceso</td></tr>
<tr><td><b>No tecnológica</b></td><td>de marketing (comercialización) · organizativa</td></tr></tbody></table></div>
<div class="tw"><table><thead><tr><th>Según su grado de novedad</th><th></th></tr></thead><tbody>
<tr><td><b>Radical</b></td><td>Productos o procesos completamente nuevos; nuevas aplicaciones de una tecnología o combinación de tecnologías conocidas</td></tr>
<tr><td><b>Incremental</b></td><td>Pequeños cambios en productos existentes, explotando su potencial de diseño</td></tr></tbody></table></div>
<p><b>Tipos de ventaja competitiva</b>: en <b>costes</b> (ofrecer un producto similar a menor coste) o en <b>diferenciación</b> (vender un producto distinto, único o exclusivo, a un precio más alto).</p>` },
{ t: '3. Modelos de innovación', html: `
<p><b>Modelos lineales</b>:</p>
<ul><li><b>Science push (empuje de la ciencia)</b>: el progreso científico es la clave; la innovación nace de la <b>investigación básica</b> y avanza en secuencia hasta el mercado. Origen: informe al presidente Roosevelt del director de la Oficina de Investigación Científica y Desarrollo.</li>
<li><b>Market pull / need pull (tirón de la demanda)</b>: la innovación nace de las <b>necesidades del mercado</b>. Críticas: es difícil detectar necesidades no satisfechas, y las empresas tienen problemas para acceder a metodologías y tecnologías que las satisfagan.</li></ul>
<p>Críticas a los modelos lineales: el proceso de innovación es un conjunto <b>complejo de interrelaciones</b>, y las innovaciones pueden surgir en cualquier fase. De ahí los <b>modelos interactivos</b>:</p>
<ul><li><b>Link model (modelo de enlaces en cadena)</b>: combina la oferta científica y las necesidades del mercado, con retroalimentación entre fases.</li>
<li><b>Sistema de innovación</b>: la innovación depende de factores internos, del capital humano y del <b>entorno</b>: empresas, universidades, individuos, administraciones, centros tecnológicos y financiación de la I+D, con interdependencias entre ellos. Las <b>empresas son el actor central</b>.</li>
<li><b>Triple hélice</b>: la innovación depende de la relación entre <b>universidad</b> (academia), <b>industria</b> (empresa) y <b>Estado</b> (gobierno). A diferencia del sistema de innovación, los tres agentes tienen un papel equivalente. Tres modelos:
  <ol><li><b>Dominio del Estado</b>: el sector público controla los recursos; universidades limitadas a la docencia y aisladas del tejido empresarial.</li>
  <li><b>Independencia de los actores</b>: cada esfera actúa por separado (el gobierno legisla y actúa ante fallos de mercado; la universidad investiga y enseña; las empresas actúan individualmente con pocas interacciones).</li>
  <li><b>Interconexión</b>: entorno favorable a <b>organizaciones híbridas</b>: centros tecnológicos, parques científicos, capital riesgo, incubadoras.</li></ol></li>
<li><b>Innovación cerrada</b>: la empresa integra todo el proceso de I+D+i con sus propios laboratorios y personal (Chesbrough).</li>
<li><b>Innovación abierta</b>: la frontera de la empresa es <b>permeable</b>: incorpora ideas de fuera y saca innovaciones fuera (licencias, spin-offs, nuevos mercados).</li></ul>
<p>Ningún modelo explica de forma concluyente el proceso innovador: es complejo, diverso y no secuencial.</p>` },
{ t: '4. ¿Por qué innovar? Schumpeter', html: `
<p>La innovación <b>mejora los resultados</b> (aumenta la demanda o reduce costes) y coloca al innovador en <b>posición ventajosa</b> frente a competidores y clientes. Factores explicativos: el ciclo de vida del producto y la proactividad.</p>
<p><b>Schumpeter</b>: el desarrollo económico lo impulsa la innovación mediante un proceso dinámico en el que las nuevas tecnologías sustituyen a las viejas: la <b>destrucción creativa</b>. Las innovaciones <b>radicales</b> provocan los grandes cambios; las <b>incrementales</b> alimentan continuamente el proceso.</p>` },
{ t: '5. Indicadores y políticas de innovación', html: `
<ul><li><b>Global Innovation Index (GII)</b>: índice mundial de innovación por países.</li>
<li><b>European Innovation Scoreboard (EIS)</b>, antes Innovation Union Scoreboard: compara la innovación de los países de la UE.</li></ul>
<p><b>Programas marco (PM) de la UE</b>: herramientas financieras que apoyan la investigación y el desarrollo en todas las áreas científicas. Los organizan la Comisión, el Consejo y el Parlamento Europeo; su eficacia se comprueba con estadísticas oficiales y el intercambio de experiencias. Objetivos: reforzar la industria europea basada en la ciencia y la tecnología, promover la competitividad internacional y la investigación, y abordar los retos globales.</p>
<div class="tw"><table><thead><tr><th>Programa</th><th>Periodo</th><th>Presupuesto</th><th>Rasgos</th></tr></thead><tbody>
<tr><td><b>7.º PM (FP7)</b></td><td>2007-2013</td><td>&gt; 50.000 M€</td><td>Subvenciones, convocatorias competitivas, "valor añadido europeo", Puntos Nacionales de Contacto</td></tr>
<tr><td><b>Horizonte 2020</b></td><td>2014-2020</td><td>77.000 M€</td><td>Estructura simple; 3 pilares: ciencia excelente, liderazgo industrial, retos sociales</td></tr>
<tr><td><b>Horizonte Europa</b></td><td>2021-2027</td><td>95.500 M€</td><td>3 pilares: ciencia excelente; retos globales y competitividad industrial europea; Europa innovadora</td></tr></tbody></table></div>` },
{ t: '6. Ecoinnovación', html: `
<div class="tw"><table><thead><tr><th>Tradicional</th><th>Verde</th><th>Social</th><th>Ecoinnovación</th></tr></thead><tbody>
<tr><td>Maximizar resultados financieros; no tiene en cuenta los efectos indirectos</td><td>Preocupación por el medio ambiente</td><td>Preocupación social, calidad de vida y bienestar</td><td>Preocupación <b>económica, social y ambiental</b>: economía verde, bienestar social y medio ambiente</td></tr></tbody></table></div>
<p>La ecoinnovación integra la sostenibilidad en los sistemas de la organización, a tres niveles:</p>
<ul><li><b>Macro</b>: instrumentos de política, política educativa, sistemas tecnológicos, factores regionales.</li>
<li><b>Meso</b>: dinámica de mercado, financiación, redes, grupos de presión, industria.</li>
<li><b>Micro</b>: factores estructurales, estrategia empresarial, recursos y capacidades.</li></ul>
<p>Ejemplos de clase: patinetes de reparto sin emisiones, revistas de moda sin fotos, limpiadores sin plástico, envases de cerveza de papel.</p>` },
],

esquema: {
intro: `<p>Tema conceptual: clasificar innovaciones (tipo y grado), distinguir los modelos y recordar las cifras de los programas marco.</p>`,
registros: ['Tipos de innovación', 'Modelos', 'Programas marco', 'Ecoinnovación'],
casos: [
{ k: 'A', t: 'Clasificar una innovación',
  pasos: ['¿Es nuevo para el mercado o la empresa y se ha introducido? Si solo es conocimiento, es investigación.', '¿Qué cambia? Producto / proceso (tecnológica) o marketing / organización (no tecnológica).', '¿Cuánto cambia? Radical (completamente nuevo) o incremental (mejora menor).', '¿Qué ventaja da? Costes (más barato) o diferenciación (distinto y más caro).'] },
{ k: 'B', t: 'Modelos de innovación',
  mapa: `<div class="mgrid"><div><div class="tt">Lineales</div><div class="sm">science push: ciencia → mercado · market pull: mercado → I+D</div></div><div><div class="tt">Interactivos</div><div class="sm">link model · sistema de innovación (empresa central) · triple hélice (universidad-industria-Estado) · innovación abierta</div></div></div>` },
{ k: 'C', t: 'Triple hélice',
  mapa: `<div class="chain"><span class="nd">Dominio del Estado</span><span class="ar">→</span><span class="nd">Independencia de los actores</span><span class="ar">→</span><span class="nd k">Interconexión: organizaciones híbridas</span></div>` },
{ k: 'D', t: 'Programas marco',
  mapa: `<div class="eq">FP7 2007-13: 50.000 M€ · H2020 2014-20: 77.000 M€ · Horizonte Europa 2021-27: 95.500 M€</div>` },
],
claves: ['Innovación ≠ investigación (Oslo, OCDE 2005).', 'Producto y proceso: tecnológicas; marketing y organización: no tecnológicas.', 'Ventaja en costes o en diferenciación.', 'Schumpeter: destrucción creativa.', 'Triple hélice: universidad, industria, Estado.', 'Innovación abierta: frontera permeable.'],
},

test: [
{ q: 'Según el Manual de Oslo, la innovación:', o: ['Es sinónimo de investigación', 'Es la introducción de un nuevo producto, proceso, método de marketing u organizativo', 'Solo incluye las innovaciones tecnológicas', 'Requiere una patente'], a: 1, e: 'Innovación ≠ investigación.', f: 'Diapositivas Topic 5', k: 'teoria' },
{ q: 'Una nueva forma de organizar los turnos de trabajo en una empresa es una innovación:', o: ['De producto', 'De proceso', 'Organizativa (no tecnológica)', 'Radical tecnológica'], a: 2, e: '', f: 'Elaborado', k: 'caso' },
{ q: 'Una empresa lanza la versión 2 de su móvil con mejor batería y la misma tecnología. Es una innovación:', o: ['Radical', 'Incremental', 'Organizativa', 'De marketing'], a: 1, e: 'Pequeñas mejoras sobre un producto existente.', f: 'Elaborado', k: 'caso' },
{ q: 'La ventaja competitiva basada en la diferenciación consiste en:', o: ['Ofrecer un producto similar a menor coste', 'Vender un producto distinto, único o exclusivo, a un precio más alto', 'Reducir los salarios', 'Exportar más barato que los competidores'], a: 1, e: '', f: 'Diapositivas Topic 5', k: 'teoria' },
{ q: 'El modelo "science push":', o: ['Es un modelo interactivo', 'Es un modelo lineal en el que la innovación nace de la investigación científica básica', 'Considera que la innovación nace de las necesidades del mercado', 'Es la triple hélice'], a: 1, e: 'Que la innovación nazca de las necesidades del mercado es el market pull.', f: 'Diapositivas Topic 5', k: 'teoria' },
{ q: 'En el modelo de la triple hélice intervienen:', o: ['Empresas, bancos y consumidores', 'Universidad, industria y Estado', 'FMI, Banco Mundial y OMC', 'Trabajo, capital y tierra'], a: 1, e: '', f: 'Diapositivas Topic 5', k: 'teoria' },
{ q: 'En el modelo de interconexión de la triple hélice:', o: ['El Estado controla la industria y la ciencia', 'Cada agente actúa por separado', 'Surgen organizaciones híbridas como parques científicos, incubadoras o centros tecnológicos', 'La universidad se limita a la docencia'], a: 2, e: 'El control del Estado y la actuación por separado son los modelos de dominio del Estado e independencia.', f: 'Diapositivas Topic 5', k: 'teoria' },
{ q: 'La diferencia entre el sistema de innovación y la triple hélice es que:', o: ['En el sistema de innovación las empresas son el actor central', 'La triple hélice no incluye al Estado', 'El sistema de innovación es un modelo lineal', 'No hay diferencias'], a: 0, e: '', f: 'Diapositivas Topic 5', k: 'teoria' },
{ q: 'La innovación abierta se caracteriza por:', o: ['Integrar todo el proceso de I+D dentro de la empresa', 'Una frontera de la empresa permeable: entran ideas externas y salen innovaciones hacia fuera', 'No patentar nada', 'Depender solo de la financiación pública'], a: 1, e: 'Integrar todo el proceso de I+D dentro de la empresa es la innovación cerrada.', f: 'Diapositivas Topic 5', k: 'teoria' },
{ q: 'Schumpeter llamó "destrucción creativa" a:', o: ['La caída del comercio en las guerras', 'El proceso por el que las nuevas tecnologías sustituyen a las viejas e impulsan el desarrollo', 'Las devaluaciones competitivas', 'La desviación de comercio'], a: 1, e: '', f: 'Diapositivas Topic 5', k: 'teoria' },
{ q: 'El presupuesto de Horizonte 2020 (2014-2020) fue de unos:', o: ['50.000 M€', '77.000 M€', '95.500 M€', '35.000 M€'], a: 1, e: 'FP7: 50.000; Horizonte Europa: 95.500.', f: 'Diapositivas Topic 5', k: 'teoria' },
{ q: 'Los tres pilares de Horizonte 2020 eran:', o: ['Ciencia excelente, liderazgo industrial y retos sociales', 'Ciencia excelente, retos globales y Europa innovadora', 'Agricultura, pesca y cohesión', 'Investigación, docencia y transferencia'], a: 0, e: 'Ciencia excelente, retos globales y Europa innovadora son los pilares de Horizonte Europa.', f: 'Diapositivas Topic 5', k: 'teoria' },
{ q: 'La ecoinnovación se diferencia de la innovación verde en que:', o: ['Solo busca resultados financieros', 'Integra a la vez la preocupación económica, social y ambiental', 'Solo se preocupa por la sociedad', 'No existe diferencia'], a: 1, e: '', f: 'Diapositivas Topic 5', k: 'teoria' },
{ q: 'La financiación, las redes y la dinámica de mercado son factores de la ecoinnovación de nivel:', o: ['Macro', 'Meso', 'Micro', 'Global'], a: 1, e: 'Macro: políticas; micro: estrategia y recursos de la empresa.', f: 'Diapositivas Topic 5', k: 'teoria' },
{ q: 'El nuevo enfoque de la competitividad destaca la importancia de:', o: ['Solo el tipo de cambio', 'Las instituciones, la eficiencia de los mercados, el capital humano y social y la innovación', 'Solo los salarios bajos', 'Los aranceles'], a: 1, e: '', f: 'Diapositivas Topic 5', k: 'teoria' },
{ q: 'Un indicador que compara la innovación de los países de la UE es:', o: ['El IDH', 'El European Innovation Scoreboard', 'El índice de Gini', 'El Big Mac Index'], a: 1, e: '', f: 'Diapositivas Topic 5', k: 'teoria' },
{ q: 'Si una empresa no tiene laboratorio propio y obtiene sus innovaciones colaborando con universidades y start-ups, sigue un modelo de:', o: ['Innovación cerrada', 'Innovación abierta', 'Science push puro', 'Dominio del Estado'], a: 1, e: '', f: 'Elaborado', k: 'caso' },
],

ejercicios: [
{ id: 'w6x1', t: 'Clasifica la innovación', f: 'Elaborado (Topic 5)',
  enun: `<p>Para cada caso, decide el tipo y el grado de innovación.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'Caso 1', q: 'Una fábrica instala robots que reducen a la mitad el tiempo de montaje del mismo producto.', o: ['Producto', 'Proceso', 'Marketing', 'Organizativa'], a: 1, e: 'Tecnológica de proceso; ventaja en costes.' },
    { tipo: 'eleccion', c: 'Caso 2', q: 'Una marca de ropa empieza a vender por suscripción mensual, con el mismo producto.', o: ['Producto', 'Proceso', 'Marketing', 'Organizativa'], a: 2, e: 'Nuevo método de comercialización.' },
    { tipo: 'eleccion', c: 'Caso 3', q: 'Aparece el primer vehículo de reparto completamente eléctrico y autónomo.', o: ['Radical', 'Incremental', 'No es innovación', 'Organizativa'], a: 0, e: 'Producto completamente nuevo; además, ecoinnovación.' },
    { tipo: 'eleccion', c: 'Caso 4', q: 'Un laboratorio universitario publica un descubrimiento sobre un nuevo material, pero nadie lo ha aplicado todavía.', o: ['Innovación radical', 'Innovación incremental', 'Investigación, todavía no innovación', 'Innovación de marketing'], a: 2, e: 'Innovación ≠ investigación: falta introducirlo en el mercado o en la empresa.' },
    { tipo: 'eleccion', c: 'Caso 5', q: 'Una cervecera sustituye las anillas de plástico por envases de papel reciclable.', o: ['Ecoinnovación', 'Innovación tradicional', 'Innovación organizativa', 'No es innovación'], a: 0, e: 'Ejemplo de clase: menos plástico y menos CO2.' },
  ] },
{ id: 'w6x2', t: 'Modelos de innovación', f: 'Elaborado (Topic 5)',
  enun: `<p>Identifica el modelo que describe cada situación.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'Situación 1', q: 'Una empresa detecta en encuestas que los clientes quieren envases más pequeños y encarga a su departamento de I+D que los diseñe.', o: ['Science push', 'Market pull', 'Triple hélice', 'Innovación cerrada'], a: 1, e: 'La innovación nace de la demanda.' },
    { tipo: 'eleccion', c: 'Situación 2', q: 'Una farmacéutica compra licencias de patentes a start-ups y vende las suyas que no usa.', o: ['Innovación cerrada', 'Innovación abierta', 'Science push', 'Dominio del Estado'], a: 1, e: '' },
    { tipo: 'eleccion', c: 'Situación 3', q: 'Gobierno regional, universidad y empresas crean juntos un parque científico con incubadora y fondo de capital riesgo.', o: ['Triple hélice de interconexión', 'Triple hélice de independencia', 'Triple hélice de dominio del Estado', 'Market pull'], a: 0, e: 'Organizaciones híbridas.' },
    { tipo: 'cadena', c: 'Modelo lineal science push', q: 'Ordena las fases.', sol: ['Investigación básica', 'Investigación aplicada', 'Desarrollo tecnológico', 'Producción', 'Comercialización'], extra: ['Encuesta a clientes'], e: 'En el market pull el proceso empieza en las necesidades del mercado.' },
  ] },
{ id: 'w6x3', t: 'Programas marco de la UE', f: 'Diapositivas Topic 5',
  enun: `<p>Calcula a partir de los presupuestos: FP7 50.000 M€ (2007-2013), H2020 77.000 M€ (2014-2020), Horizonte Europa 95.500 M€ (2021-2027).</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Crecimiento del presupuesto', campos: [{ l: 'Variación FP7 → H2020 (%)', v: 54, fx: '(77.000/50.000 − 1)·100' }, { l: 'Variación H2020 → Horizonte Europa (%)', v: 24.03, fx: '(95.500/77.000 − 1)·100' }, { l: 'Gasto medio anual de Horizonte Europa (M€)', v: 13642.86, fx: '95.500/7', tol: 1 }],
      sol: ['+54 % y +24,03 %. Horizonte Europa: unos 13.643 M€ al año.'] },
    { tipo: 'eleccion', c: 'Pilares', q: '¿Qué pilar es de Horizonte Europa y no de Horizonte 2020?', o: ['Ciencia excelente', 'Europa innovadora', 'Liderazgo industrial', 'Retos sociales'], a: 1, e: 'Horizonte Europa: ciencia excelente; retos globales y competitividad industrial; Europa innovadora.' },
  ] },
],
});
})();
