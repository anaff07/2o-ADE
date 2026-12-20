DPO.temas.push({
n: 5, id: 'd5', listo: true, tex: 'caviar', tol: 0.01,
titulo: 'Localización de instalaciones',
sub: 'Importancia, causas, factores, procedimiento general y métodos cuantitativos: factores ponderados, centro de gravedad, punto muerto y cubrimiento (sin y con limitaciones)',
formulas: [],

explicacion: [
{ t: '1. Una decisión estratégica', html: `
<p>La localización es una <b>decisión importante</b>:</p>
<ul><li>Forma parte del <b>proceso estratégico</b> de la empresa.</li>
<li><b>Inmoviliza recursos financieros a largo plazo</b>.</li>
<li>Afecta a la <b>capacidad competitiva</b> (competitividad y costes).</li>
<li>Todas las áreas de la empresa están involucradas.</li></ul>
<h4>Causas de las decisiones de localización</h4>
<p>Mercado en expansión, introducción de nuevos productos y servicios, agotamiento de fuentes de abastecimiento, obsolescencia de una planta, presión de la competencia, cambios en otros recursos (mano de obra, política) y fusiones y adquisiciones.</p>
<h4>Tipos de variaciones</h4>
<p><b>Expandir</b> la planta existente, abrir <b>nuevas instalaciones</b> en otros lugares o <b>cerrar</b> instalaciones.</p>
<h4>Factores</h4>
<p>Se analizan en cascada, de lo general a lo concreto:</p>
<ul><li><b>Nacional/internacional y región:</b> clima, competencia, recursos humanos (oferta, capacitación, salarios, sindicatos), materias primas, mercadotecnia, impuestos.</li>
<li><b>Comunidad:</b> actitud, imagen, aspectos ecológicos, sociales y culturales, servicios (escuelas, comercios), eliminación de desperdicios.</li>
<li><b>Lugar:</b> coste del terreno y de la construcción, agua y energía, posibilidad de expansión, estacionamiento, transporte, almacenamiento y distribución.</li></ul>` },

{ t: '2. Procedimiento general y tendencias', html: `
<ol><li><b>Análisis preliminar:</b> estrategias y políticas de la empresa, factores importantes, criterios de evaluación.</li>
<li><b>Búsqueda de alternativas:</b> localizaciones candidatas.</li>
<li><b>Evaluación de alternativas:</b> análisis detallado.</li>
<li><b>Selección</b> de la localización.</li></ol>
<h4>Tendencias</h4>
<p>Globalización de la economía, automatización de procesos, mejora de los transportes, desarrollo de las tecnologías de la información y telecomunicaciones, adopción del JIT y <b>parques de proveedores</b> (proveedores instalados junto a la planta cliente).</p>
<h4>Métodos cuantitativos</h4>
<ol><li><b>Factores ponderados.</b></li><li><b>Centro de gravedad.</b></li><li><b>Análisis económico (punto muerto).</b></li><li><b>Cubrimiento:</b> sin limitaciones (máximo cubrimiento / cubrimiento total) y con limitaciones.</li></ol>` },

{ t: '3. Factores ponderados', html: `
<ol><li>Identificar los <b>factores</b> más relevantes para la decisión.</li>
<li>Establecer su <b>ponderación</b> w<sub>j</sub> (suman 100 %).</li>
<li><b>Puntuar</b> cada alternativa en cada factor (P<sub>ij</sub>, por ejemplo de 0 a 10).</li>
<li>Calificación global: <b>P<sub>i</sub> = Σ w<sub>j</sub> · P<sub>ij</sub></b>. Se elige la mayor.</li></ol>
<div class="tbl"><table><thead><tr><th>Factor</th><th>Peso</th><th>A</th><th>B</th><th>C</th></tr></thead><tbody>
<tr><td>Proximidad a proveedores</td><td>30 %</td><td>7</td><td>7</td><td>10</td></tr>
<tr><td>Costes laborales</td><td>30 %</td><td>5</td><td>9</td><td>7</td></tr>
<tr><td>Transportes</td><td>20 %</td><td>9</td><td>6</td><td>6</td></tr>
<tr><td>Impuestos</td><td>15 %</td><td>6</td><td>6</td><td>7</td></tr>
<tr><td>Costes de instalación</td><td>5 %</td><td>7</td><td>8</td><td>2</td></tr>
<tr><td><b>Puntuación total</b></td><td>100 %</td><td>6,65</td><td>7,30</td><td><b>7,45</b></td></tr></tbody></table></div>
<p>P<sub>C</sub> = 10 × 0,3 + 7 × 0,3 + 6 × 0,2 + 7 × 0,15 + 2 × 0,05 = <b>7,45</b> → se elige C.</p>` },

{ t: '4. Centro de gravedad', html: `
<p>Busca la ubicación que <b>minimiza los costes de distribución</b>, ponderando la posición de cada destino (u origen) por el volumen transportado W<sub>i</sub> (o la población, si se sirve a habitantes).</p>
<p style="font-family:var(--mono)">Cx = Σ d<sub>ix</sub>·W<sub>i</sub> / Σ W<sub>i</sub> &nbsp;&nbsp;&nbsp; Cy = Σ d<sub>iy</sub>·W<sub>i</sub> / Σ W<sub>i</sub></p>
<p>Las coordenadas se miden desde un <b>origen arbitrario</b>.</p>
<div class="note"><b>Ejemplo de las diapositivas.</b> Chicago (30, 120) 2.000 contenedores; Pittsburgh (90, 110) 1.000; Nueva York (130, 130) 1.000; Atlanta (60, 40) 2.000.<br>Cx = (30·2.000 + 90·1.000 + 130·1.000 + 60·2.000) / 6.000 = 400.000 / 6.000 = <b>66,7</b>.<br>Cy = (120·2.000 + 110·1.000 + 130·1.000 + 40·2.000) / 6.000 = 560.000 / 6.000 = <b>93,3</b>.</div>
<p>En el examen se busca después qué distrito o ciudad está <b>más cerca</b> del punto obtenido.</p>` },

{ t: '5. Análisis económico: punto muerto', html: `
<p>Cuando los <b>ingresos no dependen de la ubicación</b>, se comparan solo los costes. Para cada alternativa: <b>CT = CF + CV · Q</b>. Cada alternativa es una recta: la de <b>menor CF</b> gana con volúmenes bajos y la de <b>menor CV</b> con volúmenes altos.</p>
<p>Los <b>puntos de corte</b> se obtienen igualando las rectas de dos alternativas: CF<sub>1</sub> + CV<sub>1</sub>·Q = CF<sub>2</sub> + CV<sub>2</sub>·Q → <b>Q = (CF<sub>2</sub> − CF<sub>1</sub>) / (CV<sub>1</sub> − CV<sub>2</sub>)</b>.</p>
<div class="tbl"><table><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead><tbody>
<tr><td>Costes fijos totales</td><td>900</td><td>1.300</td><td>1.600</td><td>1.250</td></tr>
<tr><td>Costes variables unitarios</td><td>21</td><td>17</td><td>15</td><td>19</td></tr></tbody></table></div>
<p>A es la mejor hasta Q = 100, B entre 100 y 150 y C a partir de 150. D nunca es la mejor (es el ejemplo de las diapositivas y del examen de EMPANADE, 2017).</p>
<p>Si los <b>ingresos dependen de la ubicación</b>, se compara la diferencia de ingresos DI = I<sub>A</sub> − I<sub>B</sub> con la diferencia de costes DCT = CT<sub>A</sub> − CT<sub>B</sub>: conviene A si DI &gt; DCT.</p>` },

{ t: '6. Problemas de cubrimiento', html: `
<p>Responden a: ¿cuántas instalaciones?, ¿dónde?, ¿con qué capacidad?, ¿qué actividades hará cada una? y ¿con qué clientes se relaciona? Se fija un <b>límite</b> (distancia o tiempo máximo) para que un punto quede cubierto.</p>
<h4>4.1 Cubrimiento sin limitaciones (cubrir todos los puntos)</h4>
<ol><li><b>Primer paso:</b> para cada nodo, lista de emplazamientos desde los que es accesible (a distancia ≤ límite). Ojo con los lugares donde <b>no se puede</b> ubicar una instalación: no entran en las listas.</li>
<li><b>Segundo paso:</b> se marcan las listas para las que <b>no existe otra lista que sea subconjunto propio</b> de ellas (se tachan las listas que contienen a otra más pequeña).</li>
<li><b>Tercer paso:</b> una combinación de emplazamientos es solución si contiene <b>al menos uno de cada lista marcada</b>. Normalmente se eligen los emplazamientos que aparecen en más listas, y se busca el menor número de instalaciones.</li></ol>
<h4>4.2 Cubrimiento con limitaciones (número de instalaciones fijado)</h4>
<p>Algoritmo voraz: en cada iteración se elige el emplazamiento que cubre <b>más clientes (población, tráfico) aún no cubiertos</b>. Se para cuando se alcanza el número fijado de instalaciones o se cubre toda la clientela.</p>
<div class="note">En la siguiente iteración se recalcula la cobertura <b>incremental</b> (Δ): solo cuentan los nodos que no cubría ya lo elegido.</div>` },
],

esquema: {
intro: `<p>Tema de problemas. En examen han salido: <b>punto muerto</b> (EMPANADE 2017), <b>centro de gravedad + cubrimiento total + cubrimiento con limitaciones</b> (EMPANADA EXPRESS 2018) y <b>cubrimiento total y con limitaciones</b> (alcoholemia 2016). Factores ponderados aparece en las diapositivas.</p>`,
registros: ['Factores ponderados', 'Centro de gravedad', 'Punto muerto (análisis económico)', 'Cubrimiento sin limitaciones (total)', 'Cubrimiento con limitaciones (voraz)'],
casos: [
{ k: 'A', t: 'Factores ponderados',
  pasos: ['Pasa los pesos a tanto por uno (30 % → 0,3).', 'Multiplica cada puntuación por el peso de su factor.', 'Suma por alternativa: P<sub>i</sub> = Σ w<sub>j</sub>·P<sub>ij</sub>.', 'Elige la de mayor puntuación.'],
  formulas: [['Puntuación global', 'Pi = Σ wj · Pij']] },
{ k: 'B', t: 'Centro de gravedad',
  pasos: ['Tabla con columnas x, y, W (volumen o población), x·W, y·W.', 'Suma W, x·W e y·W.', 'Cx = Σx·W / ΣW; Cy = Σy·W / ΣW.', 'Indica el punto o distrito más cercano a (Cx, Cy).'],
  formulas: [['Coordenada x', 'Cx = Σ dix·Wi / Σ Wi'], ['Coordenada y', 'Cy = Σ diy·Wi / Σ Wi']] },
{ k: 'C', t: 'Punto muerto',
  pasos: ['Suma los costes fijos y los variables unitarios de cada alternativa.', 'Escribe la recta CT = CF + CV·Q de cada una.', 'Con Q = 0 gana la de menor CF; con Q muy grande, la de menor CV.', 'Iguala la recta ganadora con la siguiente para hallar el corte: Q = ΔCF / ΔCV.', 'Comprueba que en cada tramo ninguna otra recta queda por debajo (una alternativa puede no ser nunca la mejor).', 'Da la respuesta por tramos de volumen.'],
  formulas: [['Coste total', 'CT = CF + CV·Q'], ['Punto de corte', 'Q* = (CF2 − CF1) / (CV1 − CV2)']] },
{ k: 'D', t: 'Cubrimiento total',
  pasos: ['Para cada nodo: lista de emplazamientos permitidos a distancia ≤ límite (incluido él mismo si puede tener instalación).', 'Tacha las listas que contienen a otra lista (no son finalistas).', 'Quedan las listas finalistas.', 'Busca la combinación mínima que tenga un emplazamiento de cada lista finalista; prioriza los que aparecen en más listas.', 'Enumera todas las soluciones del tamaño mínimo.'] },
{ k: 'E', t: 'Cubrimiento con limitaciones',
  pasos: ['Para cada emplazamiento, suma la demanda (población, vehículos) de los nodos que cubre.', 'Elige el de mayor cobertura.', 'Recalcula la cobertura incremental del resto (solo nodos no cubiertos).', 'Elige el de mayor Δ y repite hasta tener el número de instalaciones fijado.'],
  formulas: [['Cobertura', 'Σ demanda de los nodos cuyo listado contiene al emplazamiento'], ['Incremental', 'Δ = cobertura − ya cubierto']] },
],
claves: ['Factores ponderados: Pi = Σ wj·Pij (pesos en tanto por uno).', 'Centro de gravedad: medias ponderadas de x e y por el volumen.', 'Punto muerto: CT = CF + CV·Q; cortes Q = ΔCF/ΔCV; responder por tramos.', 'Cubrimiento total: listas → tachar superconjuntos → un emplazamiento de cada lista finalista.', 'Cubrimiento con limitaciones: voraz por cobertura incremental.'],
},

test: [
{ q: '¿Por qué la localización es una decisión estratégica?', o: ['Porque se revisa cada semana', 'Porque inmoviliza recursos financieros a largo plazo y afecta a la capacidad competitiva', 'Porque solo afecta a producción', 'Porque no tiene costes'], a: 1, e: 'Forma parte del proceso estratégico, inmoviliza recursos a largo plazo, afecta a la competitividad e involucra a todas las áreas.', f: 'Diapositivas T5', k: 'teoria' },
{ q: '¿Cuál de estas es una causa de una decisión de localización?', o: ['Una subida del IPC', 'El agotamiento de fuentes de abastecimiento', 'Un cambio en el plan maestro', 'Una rotura de stock'], a: 1, e: 'Causas: mercado en expansión, nuevos productos, agotamiento de fuentes, obsolescencia, competencia, cambios en recursos, fusiones.', f: 'Diapositivas T5', k: 'teoria' },
{ q: 'Los tipos de variaciones en localización son…', o: ['Expandir, abrir nuevas instalaciones o cerrar', 'Comprar, alquilar o vender', 'Proceso, producto o posición fija', 'Corto, medio o largo plazo'], a: 0, e: 'Expandir la planta, nuevas instalaciones en otros lugares o cerrar.', f: 'Diapositivas T5', k: 'teoria' },
{ q: 'Una tendencia actual en localización es…', o: ['Alejar a los proveedores', 'Los parques de proveedores junto a la planta (JIT)', 'Abandonar la automatización', 'Reducir las telecomunicaciones'], a: 1, e: 'Tendencias: globalización, automatización, transporte, TIC, JIT y parques de proveedores.', f: 'Diapositivas T5', k: 'teoria' },
{ q: 'En el método de factores ponderados, la calificación global es…', o: ['Pi = Σ wj · Pij', 'Pi = máx Pij', 'Pi = Σ Pij / n', 'Pi = CF + CV·Q'], a: 0, e: 'Suma ponderada de las puntuaciones.', f: 'Diapositivas T5', k: 'teoria' },
{ q: 'El método del centro de gravedad busca…', o: ['Maximizar los ingresos', 'Minimizar los costes de distribución ponderando por el volumen transportado', 'Cubrir todos los nodos', 'Igualar costes fijos y variables'], a: 1, e: 'Cx = Σ dix·Wi / Σ Wi; Cy igual.', f: 'Diapositivas T5', k: 'teoria' },
{ q: 'En el análisis del punto muerto con ingresos independientes de la ubicación, para volúmenes muy bajos conviene la alternativa con…', o: ['Menor coste variable', 'Menor coste fijo', 'Mayor ingreso', 'Mayor coste fijo'], a: 1, e: 'Con Q pequeño domina el coste fijo; con Q grande, el variable.', f: 'Diapositivas T5', k: 'teoria' },
{ q: 'El punto de corte entre dos alternativas se obtiene…', o: ['Sumando sus costes fijos', 'Igualando sus rectas de coste total: Q = ΔCF / ΔCV', 'Dividiendo el CF entre el precio', 'Con el centro de gravedad'], a: 1, e: 'CF1 + CV1·Q = CF2 + CV2·Q.', f: 'Diapositivas T5 · Examen 19/12/2017', k: 'teoria' },
{ q: 'Si los ingresos dependen de la ubicación, se prefiere A frente a B cuando…', o: ['IA − IB > CTA − CTB', 'CTA > CTB', 'IA < IB', 'CFA < CFB'], a: 0, e: 'Se compara la diferencia de ingresos con la diferencia de costes.', f: 'Diapositivas T5', k: 'teoria' },
{ q: 'En el cubrimiento sin limitaciones, en el segundo paso se…', o: ['Elige el emplazamiento con más población', 'Marcan las listas para las que no existe otra lista que sea subconjunto propio de ellas', 'Calcula el centro de gravedad', 'Suman las distancias'], a: 1, e: 'Las listas que contienen a otra no son finalistas.', f: 'Diapositivas T5', k: 'teoria' },
{ q: 'Una combinación de emplazamientos es solución del cubrimiento total si…', o: ['Contiene al menos un emplazamiento de cada lista finalista', 'Contiene todos los emplazamientos', 'Cubre el 50 % de la población', 'Es la más barata'], a: 0, e: 'Condición necesaria y suficiente.', f: 'Diapositivas T5', k: 'teoria' },
{ q: 'En el cubrimiento con limitaciones se elige en cada iteración…', o: ['El emplazamiento más barato', 'El emplazamiento que cubre más clientes aún no cubiertos', 'El centro de gravedad', 'Una lista finalista'], a: 1, e: 'Algoritmo voraz por cobertura incremental, hasta el número fijado.', f: 'Diapositivas T5 · Examen 25/10/2018', k: 'teoria' },
{ q: 'Un lugar donde no se puede ubicar una instalación (en un cubrimiento)…', o: ['No aparece en ninguna lista de emplazamientos, aunque sus clientes sí deben quedar cubiertos', 'Se elimina del problema', 'Siempre es solución', 'Cubre a todos los nodos'], a: 0, e: 'Sigue siendo un nodo a cubrir, pero no puede ser emplazamiento.', f: 'Diapositivas T5', k: 'teoria' },
{ q: '¿Qué factor pertenece al nivel “lugar”?', o: ['Clima', 'Coste del terreno y de la construcción', 'Sindicatos', 'Imagen de la comunidad'], a: 1, e: 'En el lugar: terreno, construcción, agua y energía, expansión, estacionamiento, transporte.', f: 'Diapositivas T5', k: 'teoria' },
],

ejercicios: [
{ id: 'd5e1', t: 'Factores ponderados: alternativas A, B y C', f: 'Ejemplo de las diapositivas',
  enun: `<p>Factores y pesos: proximidad a proveedores 30 %, costes laborales 30 %, transportes 20 %, impuestos 15 %, costes de instalación 5 %. Puntuaciones (0–10): A = 7, 5, 9, 6, 7; B = 7, 9, 6, 6, 8; C = 10, 7, 6, 7, 2. ¿Qué alternativa se elige?</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Puntuación ponderada (w × P)', cab: ['Factor', 'Peso', 'A', 'B', 'C'], pedir0: true, dado: [0, 1],
      fx: ['', 'Dado', '0,3 × 7…', 'w × PB', 'w × PC'],
      filas: [['Proveedores', 0.3, 2.1, 2.1, 3], ['Costes laborales', 0.3, 1.5, 2.7, 2.1], ['Transportes', 0.2, 1.8, 1.2, 1.2], ['Impuestos', 0.15, 0.9, 0.9, 1.05], ['Instalación', 0.05, 0.35, 0.4, 0.1], ['Total Pi', 1, 6.65, 7.3, 7.45]] },
    { tipo: 'eleccion', c: 'Decisión', q: '¿Qué alternativa se elige?', o: ['A', 'B', 'C'], a: 2, e: 'C tiene la mayor puntuación global (7,45).' },
  ] },
{ id: 'd5e2', t: 'Centro de gravedad: almacén para cuatro ciudades', f: 'Ejemplo de las diapositivas',
  enun: `<p>Chicago (30, 120) 2.000 contenedores/mes; Pittsburgh (90, 110) 1.000; Nueva York (130, 130) 1.000; Atlanta (60, 40) 2.000. Calcula el centro de gravedad.</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Cálculo', cab: ['Ciudad', 'x', 'y', 'W', 'x · W', 'y · W'], pedir0: true, dado: [0, 1, 2, 3],
      fx: ['', '', '', '', 'x × W', 'y × W'],
      filas: [['Chicago', 30, 120, 2000, 60000, 240000], ['Pittsburgh', 90, 110, 1000, 90000, 110000], ['Nueva York', 130, 130, 1000, 130000, 130000], ['Atlanta', 60, 40, 2000, 120000, 80000], ['Suma', null, null, 6000, 400000, 560000]] },
    { tipo: 'tabla', c: 'Coordenadas del centro de gravedad', cab: ['Coordenada', 'Valor'], pedir0: true, fx: ['', ''], fxF: ['Σ x·W / Σ W', 'Σ y·W / Σ W'],
      filas: [['Cx', 66.67], ['Cy', 93.33]] },
  ] },
{ id: 'd5e3', t: 'EMPANADE: nueva fábrica (punto muerto)', f: 'Examen 19/12/2017 · problema 2',
  enun: `<p>EMPANADE estudia cuatro ubicaciones. Los ingresos no dependen de la ubicación.</p>
<div class="tbl"><table><thead><tr><th>Costes fijos</th><th>Albacete</th><th>Teruel</th><th>Cuenca</th><th>Murcia</th></tr></thead><tbody>
<tr><td>Alquileres</td><td>140</td><td>200</td><td>300</td><td>250</td></tr><tr><td>Impuestos</td><td>100</td><td>300</td><td>400</td><td>300</td></tr><tr><td>Producción</td><td>360</td><td>400</td><td>500</td><td>350</td></tr><tr><td>Otros</td><td>300</td><td>400</td><td>400</td><td>350</td></tr></tbody></table></div>
<div class="tbl"><table><thead><tr><th>Costes variables</th><th>Albacete</th><th>Teruel</th><th>Cuenca</th><th>Murcia</th></tr></thead><tbody>
<tr><td>Materiales</td><td>5</td><td>3</td><td>4</td><td>5</td></tr><tr><td>Mano de obra</td><td>6</td><td>5</td><td>8</td><td>8</td></tr><tr><td>Transportes</td><td>7</td><td>6</td><td>2</td><td>3</td></tr><tr><td>Otros</td><td>3</td><td>3</td><td>1</td><td>3</td></tr></tbody></table></div>
<p>¿Qué decisión de localización es la más adecuada?</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Rectas de coste total', cab: ['Ubicación', 'CF total', 'CV unitario', 'CT (Q = 50)', 'CT (Q = 120)', 'CT (Q = 200)'], pedir0: true,
      fx: ['', 'Suma de fijos', 'Suma de variables', 'CF + CV × 50', 'CF + CV × 120', 'CF + CV × 200'],
      filas: [['Albacete', 900, 21, 1950, 3420, 5100], ['Teruel', 1300, 17, 2150, 3340, 4700], ['Cuenca', 1600, 15, 2350, 3400, 4600], ['Murcia', 1250, 19, 2200, 3530, 5050]] },
    { tipo: 'tabla', c: 'Puntos de corte', cab: ['Corte', 'Q'], pedir0: true, fx: ['', ''],
      fxF: ['(1.300 − 900) / (21 − 17)', '(1.600 − 1.300) / (17 − 15)', '(1.250 − 900) / (21 − 19)'],
      filas: [['Albacete = Teruel', 100], ['Teruel = Cuenca', 150], ['Albacete = Murcia', 175]],
      e: 'En Q = 175 Murcia ya no compite: Teruel (4.275) y Cuenca (4.225) son más baratas que Murcia (4.575).' },
    { tipo: 'eleccion', c: 'Decisión', q: '¿Cuál es la decisión correcta?', o: ['Siempre Albacete, por tener el menor coste fijo', 'Albacete de 0 a 100; Teruel de 100 a 150; Cuenca a partir de 150', 'Murcia de 100 a 175', 'Siempre Cuenca, por tener el menor coste variable'], a: 1, e: 'Solución oficial por tramos. Murcia nunca es la mejor opción.' },
  ] },
{ id: 'd5e4', t: 'Controles de alcoholemia', f: 'Examen 22/12/2016 · problema 1',
  enun: `<p>La Policía Local quiere situar controles en rotondas. Un control “caza” a los coches de las calles que terminan en su rotonda con longitud ≤ 15 m. En la rotonda 4 <b>no</b> se puede poner control. Del mapa se obtiene desde qué rotondas puede ser controlado cada punto:</p>
<div class="tbl"><table><thead><tr><th>Rotonda</th><th>Puede ser controlada desde</th><th>Vehículos</th></tr></thead><tbody>
<tr><td>1</td><td>1, 2, 3</td><td>240</td></tr><tr><td>2</td><td>1, 2, 3, 5, 6</td><td>325</td></tr><tr><td>3</td><td>1, 2, 3, 5, 8</td><td>400</td></tr><tr><td>4</td><td>2, 3, 5, 6, 8</td><td>150</td></tr><tr><td>5</td><td>2, 3, 5, 6, 7, 8, 9</td><td>260</td></tr><tr><td>6</td><td>2, 5, 6, 7, 9</td><td>187</td></tr><tr><td>7</td><td>5, 6, 7, 9</td><td>325</td></tr><tr><td>8</td><td>3, 5, 8, 9</td><td>124</td></tr><tr><td>9</td><td>5, 6, 7, 8, 9</td><td>135</td></tr></tbody></table></div>
<p>1) ¿Dónde ubicar los controles para cubrir toda la ciudad? 2) El 25 de diciembre solo hay una patrulla: ¿dónde ponerla para controlar el máximo de vehículos? 3) Si el 28 % de los test da positivo, ¿cuántas multas habrá?</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'Listas finalistas', q: 'Tras tachar las listas que contienen a otra, ¿cuáles quedan como finalistas?', o: ['1, 4, 7 y 8', '2, 3, 5 y 9', '1, 2, 3 y 4', 'Todas'], a: 0, e: 'Lista 1 {1,2,3} está contenida en la 2 y la 3; lista 4 {2,3,5,6,8} en la 5; lista 7 {5,6,7,9} en la 6 y la 9; lista 8 {3,5,8,9} en la 5. Quedan 1, 4, 7 y 8 (solución oficial).' },
    { tipo: 'eleccion', c: 'Solución con dos controles', q: '¿Qué pareja cubre toda la ciudad?', o: ['(1, 4)', '(3, 5)', '(2, 8)', '(4, 7)'], a: 1, e: 'Hace falta un elemento de cada lista finalista: 3 está en {1,2,3}, {2,3,5,6,8} y {3,5,8,9}; 5 está en {5,6,7,9}. Soluciones oficiales: (3,5), (3,6), (3,7), (3,9), (5,1), (5,2). La 4 no puede tener control.' },
    { tipo: 'tabla', c: 'Cubrimiento con una patrulla: vehículos controlados desde cada rotonda', cab: ['Rotonda', 'Vehículos cubiertos'], pedir0: true, fx: ['', 'Suma de los vehículos de los puntos cuya lista contiene esa rotonda'],
      filas: [['1', 965], ['2', 1562], ['3', 1499], ['5', 1906], ['6', 1382], ['7', 907], ['8', 1069], ['9', 1031]],
      e: 'Rotonda 2: puntos 1, 2, 3, 4, 5 y 6 = 240 + 325 + 400 + 150 + 260 + 187 = 1.562. La solución oficial pone 1.375 porque se olvida del punto 6 (187); no cambia la decisión.' },
    { tipo: 'tabla', c: 'Decisión y multas', cab: ['Magnitud', 'Valor'], pedir0: true, fx: ['', ''], fxF: ['La de mayor cobertura', 'Vehículos de la rotonda 5', '28 % × vehículos (redondeado)'],
      filas: [['Rotonda elegida', 5], ['Vehículos controlados', 1906], ['Multas', 534]] },
  ] },
{ id: 'd5e5', t: 'EMPANADA EXPRESS: tiendas en distritos de Valencia', f: 'Examen 25/10/2018 · problema 3',
  enun: `<p>Distritos con coordenadas y población (habitantes):</p>
<div class="tbl"><table><thead><tr><th>Distrito</th><th>X</th><th>Y</th><th>Población</th><th>Puede recibir en ≤ 9 min desde</th></tr></thead><tbody>
<tr><td>1</td><td>1,4</td><td>5,4</td><td>45.000</td><td>1, 2</td></tr><tr><td>2</td><td>3,2</td><td>5,3</td><td>55.000</td><td>1, 2, 3, 8</td></tr><tr><td>3</td><td>4,5</td><td>4,3</td><td>45.000</td><td>2, 3, 4, 8, 9</td></tr><tr><td>4</td><td>5,6</td><td>3,4</td><td>70.000</td><td>3, 4, 5, 9</td></tr><tr><td>5</td><td>5,2</td><td>1,7</td><td>100.000</td><td>4, 5, 6, 9</td></tr><tr><td>6</td><td>3,3</td><td>1,8</td><td>44.000</td><td>5, 6, 7, 9, 10</td></tr><tr><td>7</td><td>1,9</td><td>2,3</td><td>50.000</td><td>6, 7, 10</td></tr><tr><td>8</td><td>2,9</td><td>4,2</td><td>50.000</td><td>2, 3, 8, 9, 10</td></tr><tr><td>9</td><td>4,1</td><td>2,9</td><td>32.000</td><td>3, 4, 5, 6, 8, 9, 10</td></tr><tr><td>10</td><td>2,8</td><td>2,8</td><td>26.000</td><td>6, 7, 8, 9, 10</td></tr></tbody></table></div>
<p>1) Centro de gravedad por habitantes. 2) Cubrir todos los distritos en ≤ 9 min. 3) Una tienda propia y un socio (cubrimiento con limitaciones).</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Centro de gravedad (población en miles)', cab: ['Distrito', 'X', 'Y', 'P', 'X · P', 'Y · P'], pedir0: true, dado: [0, 1, 2, 3], fx: ['', '', '', '', 'X × P', 'Y × P'],
      filas: [['1', 1.4, 5.4, 45, 63, 243], ['2', 3.2, 5.3, 55, 176, 291.5], ['3', 4.5, 4.3, 45, 202.5, 193.5], ['4', 5.6, 3.4, 70, 392, 238], ['5', 5.2, 1.7, 100, 520, 170], ['6', 3.3, 1.8, 44, 145.2, 79.2], ['7', 1.9, 2.3, 50, 95, 115], ['8', 2.9, 4.2, 50, 145, 210], ['9', 4.1, 2.9, 32, 131.2, 92.8], ['10', 2.8, 2.8, 26, 72.8, 72.8], ['Suma', null, null, 517, 1942.7, 1705.8]] },
    { tipo: 'tabla', c: 'Coordenadas', cab: ['Coordenada', 'Valor'], pedir0: true, fx: ['', ''], fxF: ['1.942,7 / 517', '1.705,8 / 517'], filas: [['Cx', 3.757], ['Cy', 3.299]],
      e: 'El punto (3,76; 3,30) cae en el distrito 9 (4,1; 2,9): primera tienda en el distrito 9.' },
    { tipo: 'eleccion', c: 'Cubrimiento total', q: 'Las listas finalistas son las de los distritos 1, 3, 4, 5, 7 y 8. ¿Cuál de estas combinaciones cubre todos los distritos?', o: ['(9, 6)', '(1, 9, 6)', '(3, 4, 5)', '(1, 2, 3)'], a: 1, e: '1 cubre la lista {1,2}; 9 cubre {2,3,4,8,9}, {3,4,5,9}, {4,5,6,9} y {2,3,8,9,10}; 6 cubre {6,7,10}. Con dos tiendas no es posible. Respetando la tienda del 9: (1,9,6), (1,9,7), (1,9,10), (2,6,9), (2,7,9), (2,9,10).' },
    { tipo: 'tabla', c: 'Cubrimiento con limitaciones · 1ª iteración (miles de habitantes)', cab: ['Distrito', 'Cobertura'], pedir0: true, fx: ['', 'Σ población de los distritos que puede servir'],
      filas: [['1', 100], ['2', 195], ['3', 252], ['4', 247], ['5', 246], ['6', 252], ['7', 120], ['8', 208], ['9', 367], ['10', 202]] },
    { tipo: 'tabla', c: '2ª iteración: cobertura incremental tras elegir el 9', cab: ['Distrito', 'Δ cobertura'], pedir0: true, fx: ['', 'Solo distritos no cubiertos por el 9 (1, 2 y 7)'],
      filas: [['1', 100], ['2', 100], ['3', 55], ['4', 0], ['5', 0], ['6', 50], ['7', 50], ['8', 55], ['10', 50]],
      e: 'Socio en el distrito 1 o en el 2 (Δ = 100 mil). En total se cubren 367 + 100 = 467.000 habitantes.' },
  ] },
],
});
