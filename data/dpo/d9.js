DPO.temas.push({
n: 9, id: 'd9', listo: true, tex: 'tigre', tol: 0.01,
titulo: 'Planificación de necesidades de materiales (MRP)',
sub: 'Demanda dependiente, entradas del MRP (PMP, lista de materiales, inventarios), cálculo de necesidades netas, tiempo de suministro, stock de seguridad, técnicas de lotificación y defectos',
formulas: [],

explicacion: [
{ t: '1. Demanda dependiente y necesidad del MRP', html: `
<p>Los métodos clásicos de inventarios (tema 6) sirven cuando la demanda es <b>independiente</b>. Cuando es <b>dependiente</b>, no la fija el mercado directamente sino la demanda de los ítems de nivel superior: se calcula a partir del <b>Plan Maestro</b>.</p>
<ul><li>La demanda dependiente es <b>discreta y discontinua</b>, a saltos irregulares; las técnicas clásicas trabajan con medias y suponen continuidad.</li>
<li>En productos multinivel hay que <b>coordinar</b>: si varios productos usan el mismo componente, hay que fabricarlo coordinadamente.</li>
<li>Si un producto tiene 30 componentes con un 5 % de probabilidad de rotura cada uno, la probabilidad de rotura del producto final es 1 − 0,95<sup>30</sup> ≈ <b>78 %</b>.</li></ul>
<p><b>Objetivos:</b> disponer de cada ítem en el momento adecuado y en la cantidad deseada. <b>Es más importante saber cuándo pedir que cuánto.</b></p>
<h4>Definición</h4>
<p>En los años 60 las técnicas clásicas daban costes de posesión elevados; en los 70, con el ordenador, aparece el <b>MRP (Material Requirements Planning)</b>: un sistema que, mediante un conjunto de procedimientos, <b>traduce el Plan Maestro en necesidades reales de componentes, con fechas y cantidades</b>.</p>
<p>Características (Orlicky): técnica <b>sencilla</b>, enfoque <b>jerárquico</b>, nace como técnica informatizada de gestión de stocks y programación, y genera el plan de materiales desde el PMP.</p>
<h4>Evolución</h4>
<p><b>MRP I</b> (inventarios y producción) → <b>MRP II</b> (incorpora la planificación de recursos/capacidad) → <b>ERP</b> (integra otras áreas de la empresa).</p>` },

{ t: '2. Entradas del MRP', html: `
<h4>Plan Maestro de Producción</h4>
<p>Procede de la desagregación del plan agregado. Su horizonte debe ser <b>mayor que el tiempo de suministro acumulado</b> (compras + fabricación + montaje) y se divide en semanas. Debe ser <b>realista</b> (no “inflado”) y <b>no incluye componentes que se venden directamente</b> (repuestos): esos se introducen directamente en la explosión del MRP como demanda independiente.</p>
<h4>Lista de materiales (BOM)</h4>
<p>Descripción precisa de la estructura del producto: componentes, cantidades y secuencia de montaje, en forma de árbol por niveles: <b>nivel 0</b> = productos finales, <b>nivel 1</b> = componentes unidos al nivel 0, … <b>Los ítems que se repiten se colocan en el nivel más bajo</b> en que aparecen, para facilitar la explosión.</p>
<h4>Registro de inventarios</h4>
<ul><li><b>Segmento maestro:</b> código, descripción, lote, SS, tiempo de suministro, % defectuosos…</li>
<li><b>Segmento de estado:</b> necesidades brutas, disponible, cantidades comprometidas, recepciones programadas, necesidades netas, lanzamientos planificados.</li>
<li><b>Segmento subsidiario:</b> órdenes especiales, cambios solicitados…</li></ul>
<p>Debe mantenerse <b>constantemente actualizado</b>.</p>` },

{ t: '3. El cálculo: la plantilla del MRP', html: `
<div class="tbl"><table><thead><tr><th>Fila</th><th>Significado</th><th>Cálculo</th></tr></thead><tbody>
<tr><td><b>NB</b></td><td>Necesidades brutas</td><td>Nivel 0: PMP. Componente: cantidad × PPL del padre (+ demanda independiente)</td></tr>
<tr><td><b>D</b></td><td>Disponible al final de la semana</td><td>D<sub>t</sub> = D<sub>t−1</sub> + RP<sub>t</sub> + RPPL<sub>t</sub> − NB<sub>t</sub></td></tr>
<tr><td><b>RP</b></td><td>Recepciones programadas (órdenes ya lanzadas)</td><td>Dato</td></tr>
<tr><td><b>NN</b></td><td>Necesidades netas</td><td>NN<sub>t</sub> = NB<sub>t</sub> + SS − D<sub>t−1</sub> − RP<sub>t</sub> (si &gt; 0)</td></tr>
<tr><td><b>RPPL</b></td><td>Recepción de pedidos planificados</td><td>Según la técnica de lotificación (≥ NN)</td></tr>
<tr><td><b>PPL</b></td><td>Pedidos planificados (lanzamiento)</td><td>RPPL desplazado TS semanas hacia atrás</td></tr></tbody></table></div>
<p>Se procesa nivel a nivel: las <b>NB del nivel i+1</b> salen de los <b>PPL del nivel i</b> multiplicados por la cantidad por unidad (y se suman las de todos los padres y la demanda independiente).</p>
<h4>Tiempo de suministro (TS)</h4>
<p>Intervalo entre que se solicita el pedido y su llegada: <b>externo</b> (compra) o <b>interno</b> (fabricación). Si un pedido tendría que lanzarse en una semana ya pasada (antes de la 1), hay que hacer un <b>pedido urgente</b> (reducir el TS) o reprogramar.</p>
<p>Programación <b>hacia atrás</b> (desde la fecha de necesidad, lo habitual en MRP) o <b>hacia delante</b> (desde hoy).</p>
<h4>Stock de seguridad</h4>
<p>Normalmente solo para <b>productos finales</b> y <b>componentes que se venden como repuestos</b>. En componentes de demanda dependiente se puede reducir al máximo si el PMP es estable y los tiempos son fiables. Para componentes importantes: SS fijo, <b>tiempo de seguridad</b> (aumentar el TS) o aumentar las necesidades previstas.</p>
<h4>Continuidad</h4>
<p>El disponible de la última semana del horizonte se arrastra al horizonte siguiente: al rodar el plan, las recepciones programadas incluyen los pedidos ya lanzados.</p>` },

{ t: '4. Técnicas de dimensionado de lotes', html: `
<p>Clásicas (cantidad fija, periodo fijo): sencillas pero sus hipótesis no se cumplen con demanda dependiente. <b>Aproximadas o heurísticas</b>: no optimizan pero se adaptan mejor al MRP. No existe la “mejor” técnica: depende del proceso (nivelación de cargas, estabilidad, costes).</p>
<div class="tbl"><table><thead><tr><th>Técnica</th><th>Regla</th></tr></thead><tbody>
<tr><td><b>Lote a lote (L4L)</b></td><td>Se pide exactamente la NN. La más sencilla, minimiza la posesión; varían el tamaño y el intervalo.</td></tr>
<tr><td><b>Cantidad constante / lote fijo</b></td><td>Siempre el lote (o múltiplos) suficiente para cubrir la NN.</td></tr>
<tr><td><b>EOQ</b></td><td>Q = √(2·Ce·ΣNN / (Cp·HP)); se piden múltiplos de Q para cubrir la NN.</td></tr>
<tr><td><b>Periodo constante (T fijo)</b></td><td>Cada pedido agrupa las NN de T periodos.</td></tr>
<tr><td><b>POQ</b></td><td>Como el anterior, con T* = √(2·Ce·HP / (Cp·ΣNN)) redondeado.</td></tr>
<tr><td><b>Mínimo coste unitario</b></td><td>Se acumulan NN de periodos sucesivos mientras baje (Ce + Cp)/unidades; se para en el mínimo.</td></tr>
<tr><td><b>Mínimo coste total</b></td><td>Se elige el lote en que el coste de posesión se acerca más al de emisión.</td></tr>
<tr><td><b>Silver-Meal</b></td><td>Se acumulan periodos mientras baje (Ce + Cp)/número de periodos cubiertos.</td></tr></tbody></table></div>
<div class="note"><b>Ejemplo de las diapositivas.</b> Ce = 6.000, ΣNN = 710.000, Cp = 0,1 por ud y semana, HP = 8 → Q* = √(2·6.000·710.000/(0,1·8)) ≈ 103.200 uds; T* = √(2·6.000·8/(0,1·710.000)) ≈ 1,16 semanas.</div>
<h4>Convención del coste de posesión</h4>
<p>En los exámenes se indica si la <b>primera semana de almacenamiento cuenta como 0 o como 1</b>. Con “como 1”, lo que se recibe para la misma semana ya paga una semana; las NN de k semanas después pagan k + 1.</p>` },

{ t: '5. Defectos', html: `
<p>Si un proceso tiene un % de defectuosos, para obtener las unidades buenas necesarias hay que lanzar más:</p>
<p style="font-family:var(--mono)">PPL = RPPL / (1 − %def)  (redondeando hacia arriba, o al múltiplo del lote)<br>Unidades buenas recibidas = PPL × (1 − %def)</p>
<p>Ejemplo de las diapositivas: una orden de 100 piezas con un 5 % de defectuosas da 95 buenas.</p>
<p>Si el producto pasa por <b>varias máquinas</b>, las fracciones buenas se multiplican: con 3 % y 5 % → 0,97 × 0,95 = 0,9215.</p>
<div class="note">Cuando hay lote mínimo o múltiplo, se calcula NN/(1 − def), se redondea al múltiplo del lote y lo que se recibe como bueno es lote × (1 − def). En el examen de 08/01/2026 las unidades buenas se redondean hacia abajo (500 × 0,975 = 487).</div>
<h4>Resumen</h4>
<p>El MRP está <b>orientado al producto</b> (planifica componentes desde los productos finales), es <b>prospectivo</b> (necesidades futuras), hace un <b>decalaje</b> temporal según los tiempos de suministro, <b>no tiene en cuenta la capacidad</b> (para eso está el CRP) y es una <b>base de datos integrada</b>.</p>` },
],

esquema: {
intro: `<p>El problema de examen da una <b>lista de materiales</b>, el PMP del producto final, <b>demandas independientes</b> de algún componente (bombones sueltos, recambios) y el registro de cada ítem (SS, TS, lote, inventario, RP, % defectos, Ce y Cp). Hay que hacer la <b>explosión nivel a nivel</b> con la técnica de lote de cada ítem.</p>`,
registros: ['Origen de las NB de cada ítem (BOM)', 'Plantilla NB · D · RP · NN · RPPL · PPL', 'Lote a lote, lote fijo y múltiplos, T fijo', 'EOQ / POQ', 'Mínimo coste unitario, mínimo coste total y Silver-Meal', 'Defectos (una o varias máquinas)'],
casos: [
{ k: 'A', t: 'Explosión de un ítem',
  pasos: ['NB: PMP (nivel 0) o Σ cantidad × PPL de cada padre + demanda independiente, en la misma semana del PPL del padre.', 'D₀ = inventario inicial.', 'Para cada semana: NN = NB + SS − D anterior − RP. Si NN ≤ 0, no hay pedido.', 'Si NN > 0: RPPL según la técnica de lote (con defectos, unidades buenas).', 'D = D anterior + RP + RPPL − NB.', 'PPL = lo que se lanza, TS semanas antes de su RPPL (con defectos: RPPL/(1 − def) redondeado).', 'Si un PPL cae antes de la semana 1 → pedido urgente.'],
  formulas: [['Necesidades netas', 'NNt = NBt + SS − Dt−1 − RPt'], ['Disponible', 'Dt = Dt−1 + RPt + RPPLt − NBt'], ['Lanzamiento', 'PPLt−TS = RPPLt / (1 − def)'], ['NB de un hijo', 'Σ q × PPL(padre) + demanda independiente']],
  tablas: [{ t: 'Plantilla', cab: ['Fila', 'S1', 'S2', '…'], filas: [['NB', '', '', ''], ['D (D₀ = inv. inicial)', '', '', ''], ['RP', '', '', ''], ['NN', '', '', ''], ['RPPL', '', '', ''], ['PPL', '', '', '']] }] },
{ k: 'B', t: 'Lotes fijos, múltiplos y EOQ',
  pasos: ['Lote fijo L: pide el menor múltiplo de L que cubra la NN (con defectos, NN/(1 − def)).', 'EOQ: calcula primero todas las NN lote a lote, ΣNN, y Q = √(2·Ce·ΣNN/(Cp·HP)); redondea Q y pide múltiplos de Q.', 'POQ: T* = √(2·Ce·HP/(Cp·ΣNN)) y agrupa las NN de T* periodos.'],
  formulas: [['EOQ', 'Q = √(2·Ce·ΣNN / (Cp·HP))'], ['POQ', 'T = √(2·Ce·HP / (Cp·ΣNN))']] },
{ k: 'C', t: 'Silver-Meal y mínimo coste unitario',
  pasos: ['Empieza en la primera semana con NN > 0.', 'Lote candidato = NN de esa semana, después + NN de la siguiente, etc.', 'Cp de cada NN = NN × Cp × semanas que está almacenada (según la convención: 0 o 1 la primera).', '<b>Silver-Meal:</b> (Ce + ΣCp) / nº de periodos cubiertos. <b>Mínimo coste unitario:</b> (Ce + ΣCp) / unidades del lote.', 'Para cuando el valor sube: el lote es el del mínimo anterior.', 'Repite desde la primera semana no cubierta.'],
  formulas: [['Silver-Meal', '(Ce + Cp acumulado) / periodos'], ['Mínimo coste unitario', '(Ce + Cp acumulado) / unidades'], ['Mínimo coste total', 'Cp acumulado ≈ Ce']] },
{ k: 'D', t: 'Defectos',
  pasos: ['Fracción buena = (1 − def₁) × (1 − def₂) × …', 'PPL = RPPL / fracción buena, redondeando hacia arriba (o al múltiplo del lote).', 'Unidades buenas recibidas = PPL × fracción buena.'],
  formulas: [['Lanzar', 'PPL = ⌈RPPL / Π(1 − defi)⌉'], ['Buenas', 'PPL × Π(1 − defi)']] },
],
claves: ['NN = NB + SS − D − RP; D = D + RP + RPPL − NB.', 'NB de un componente = cantidad × PPL del padre en esa misma semana (+ repuestos).', 'Ítems repetidos: en el nivel más bajo.', 'Defectos: lanzar RPPL/(1 − def); con dos máquinas, multiplica las fracciones buenas.', 'Silver-Meal divide por periodos; mínimo coste unitario, por unidades.'],
},

test: [
{ q: 'El MRP se aplica a ítems con demanda…', o: ['Independiente y continua', 'Dependiente, discreta y discontinua', 'Estacional de producto final', 'Aleatoria normal'], a: 1, e: 'La demanda de componentes depende del PMP de los productos de nivel superior.', f: 'Diapositivas T9', k: 'teoria' },
{ q: 'Si un producto tiene 30 componentes con un 5 % de probabilidad de rotura cada uno, la probabilidad de rotura del producto es…', o: ['5 %', '30 %', 'Alrededor del 78 %', '150 %'], a: 2, e: '1 − 0,95³⁰ ≈ 0,78.', f: 'Diapositivas T9', k: 'teoria' },
{ q: 'Para el MRP es más importante saber…', o: ['Cuánto pedir', 'Cuándo pedir', 'A quién pedir', 'El precio'], a: 1, e: 'Lo dicen las diapositivas: el cuándo pesa más que el cuánto.', f: 'Diapositivas T9', k: 'teoria' },
{ q: 'Las tres entradas del MRP son…', o: ['PAP, BOM y CRP', 'PMP, lista de materiales y registro de inventarios', 'Previsión, capacidad y costes', 'Pedidos, facturas y albaranes'], a: 1, e: 'Plan maestro, BOM y fichero de inventarios.', f: 'Diapositivas T9', k: 'teoria' },
{ q: 'El horizonte del PMP usado en el MRP debe ser…', o: ['Menor que el tiempo de suministro acumulado', 'Mayor que el tiempo de suministro acumulado', 'De un día', 'Igual al del plan agregado'], a: 1, e: 'Si no, no da tiempo a aprovisionar, fabricar y montar.', f: 'Diapositivas T9', k: 'teoria' },
{ q: 'Los componentes que se venden como repuesto…', o: ['Se incluyen en el PMP', 'Entran directamente en la explosión del MRP como demanda independiente', 'No se planifican', 'Se gestionan con el plan agregado'], a: 1, e: 'El PMP no debe incluir componentes para venta directa.', f: 'Diapositivas T9', k: 'teoria' },
{ q: 'Un ítem que aparece en varios niveles de la lista de materiales se coloca…', o: ['En el nivel más alto', 'En el nivel más bajo en que aparece', 'En el nivel 0', 'En un nivel aparte'], a: 1, e: 'Facilita la explosión: se calcula una sola vez con todas sus NB.', f: 'Diapositivas T9', k: 'teoria' },
{ q: 'Las necesidades netas se calculan como…', o: ['NB − SS + D + RP', 'NB + SS − D − RP', 'NB − PPL', 'RPPL − NB'], a: 1, e: 'Si son positivas, hay que planificar un pedido.', f: 'Diapositivas T9', k: 'teoria' },
{ q: 'Los pedidos planificados (PPL) se sitúan…', o: ['En la misma semana que la RPPL', 'TS semanas antes de su recepción (RPPL)', 'Al final del horizonte', 'Una semana después'], a: 1, e: 'Decalaje por el tiempo de suministro.', f: 'Diapositivas T9', k: 'teoria' },
{ q: 'El stock de seguridad en MRP se mantiene normalmente para…', o: ['Todos los componentes por igual', 'Productos finales y componentes que se venden como repuestos', 'Solo materias primas', 'Ningún ítem'], a: 1, e: 'En componentes dependientes puede reducirse si el PMP es estable.', f: 'Diapositivas T9', k: 'teoria' },
{ q: 'La técnica lote a lote…', o: ['Minimiza los costes de emisión', 'Pide exactamente lo que se necesita y minimiza la posesión', 'Usa siempre el mismo tamaño', 'Agrupa dos periodos'], a: 1, e: 'Tamaño e intervalo variables.', f: 'Diapositivas T9', k: 'teoria' },
{ q: 'Silver-Meal elige el lote que minimiza…', o: ['El coste por unidad', 'El coste total (emisión + posesión) por periodo cubierto', 'Solo la emisión', 'El número de pedidos'], a: 1, e: 'El mínimo coste unitario divide por unidades.', f: 'Diapositivas T9', k: 'teoria' },
{ q: 'El mínimo coste total elige el lote en el que…', o: ['El coste de posesión iguala (o se acerca más) al de emisión', 'El coste unitario es mínimo', 'Hay un solo pedido', 'NN = 0'], a: 0, e: 'Igualar costes de emisión y posesión.', f: 'Diapositivas T9', k: 'teoria' },
{ q: 'Con un 5 % de defectuosas, una orden de 100 piezas da…', o: ['100 buenas', '95 buenas', '105 buenas', '90 buenas'], a: 1, e: 'Buenas = 100 × 0,95.', f: 'Diapositivas T9', k: 'teoria' },
{ q: 'Si un producto pasa por dos máquinas con 3 % y 5 % de defectos, la fracción buena es…', o: ['0,92', '0,9215', '0,08', '0,97'], a: 1, e: '0,97 × 0,95 = 0,9215.', f: 'Examen 30/01/2026', k: 'teoria' },
{ q: 'La evolución MRP I → MRP II → ERP consiste en…', o: ['Reducir el alcance', 'Añadir la planificación de recursos (MRP II) y luego integrar otras áreas de la empresa (ERP)', 'Eliminar el PMP', 'Pasar de semanas a meses'], a: 1, e: 'MRP I: inventarios y producción.', f: 'Diapositivas T9', k: 'teoria' },
{ q: 'Una limitación del MRP es que…', o: ['No usa la lista de materiales', 'No tiene en cuenta las restricciones de capacidad', 'No es prospectivo', 'No decala en el tiempo'], a: 1, e: 'Por eso se valida con el CRP.', f: 'Diapositivas T9', k: 'teoria' },
],

ejercicios: [
{ id: 'd9e1', t: 'Calendarios con bombones: explosión MRP', f: 'Examen 08/01/2026 · problema 3',
  enun: `<p>Calendario (A) = 1 caja B + 1 blíster C + <b>24 bombones D</b> + 1 funda E. Cada bombón D = 10 g de cobertura F + 12 g de relleno G + 1 cápsula H. Los bombones también se venden sueltos.</p>
<div class="tbl"><table><thead><tr><th>Semana</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr></thead><tbody>
<tr><td>PMP de A</td><td>0</td><td>300</td><td>500</td><td>400</td><td>600</td><td>500</td><td>300</td><td>0</td></tr>
<tr><td>Bombones sueltos</td><td>600</td><td>800</td><td>900</td><td>1.100</td><td>1.100</td><td>900</td><td>700</td><td>500</td></tr></tbody></table></div>
<div class="tbl"><table><thead><tr><th>Ítem</th><th>SS</th><th>TS</th><th>Lote</th><th>Inv. inicial</th><th>RP</th><th>Defectos</th></tr></thead><tbody>
<tr><td>A</td><td>100</td><td>1</td><td>Lote a lote</td><td>100</td><td>S2: 100</td><td>—</td></tr>
<tr><td>C</td><td>0</td><td>1</td><td>EOQ (Ce 80 €, Cp 0,5 €/ud·sem)</td><td>150</td><td>—</td><td>—</td></tr>
<tr><td>D</td><td>200</td><td>1</td><td>2.000</td><td>6.000</td><td>S2: 800</td><td>4 %</td></tr>
<tr><td>E</td><td>0</td><td>1</td><td>100</td><td>250</td><td>—</td><td>2,5 %</td></tr>
<tr><td>F</td><td>0</td><td>1</td><td>Lote a lote</td><td>150 kg</td><td>—</td><td>—</td></tr>
<tr><td>G</td><td>0</td><td>1</td><td>100 kg</td><td>40 kg</td><td>S1: 200 kg</td><td>—</td></tr>
<tr><td>H</td><td>0</td><td>1</td><td>Silver-Meal (Ce 150 €, Cp 0,01 €/ud·sem)</td><td>300</td><td>S1: 20.000</td><td>—</td></tr></tbody></table></div>
<p>Elabora el MRP para 8 semanas. (La caja B, con periodo fijo de 2 semanas y TS 2, admite dos interpretaciones en la solución oficial y no se incluye aquí.)</p>`,
  pasos: [
    { tipo: 'tabla', c: 'A · Calendario (lote a lote, SS 100, D₀ = 100)', cab: ['Fila', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'], pedir0: true, dadoF: [0, 2],
      fx: ['', '', '', '', '', '', '', '', ''], fxF: ['PMP', 'D ant. + RP + RPPL − NB', 'Dado', 'NB + SS − D ant. − RP', 'Lote a lote = NN', 'RPPL de la semana siguiente'],
      filas: [['NB', 0, 300, 500, 400, 600, 500, 300, 0], ['D', 100, 100, 100, 100, 100, 100, 100, 100], ['RP', 0, 100, 0, 0, 0, 0, 0, 0], ['NN', 0, 200, 500, 400, 600, 500, 300, 0], ['RPPL', 0, 200, 500, 400, 600, 500, 300, 0], ['PPL', 200, 500, 400, 600, 500, 300, 0, 0]] },
    { tipo: 'tabla', c: 'D · Bombón (lote 2.000, 4 % defectos, SS 200, D₀ = 6.000)', cab: ['Fila', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'], pedir0: true, dadoF: [2],
      fx: ['', '', '', '', '', '', '', '', ''], fxF: ['24 × PPL(A) + sueltos', 'D ant. + RP + RPPL − NB', 'Dado', 'NB + SS − D ant. − RP', 'Buenas = PPL × 0,96', 'Múltiplo de 2.000 ≥ NN / 0,96, una semana antes'],
      filas: [['NB', 5400, 12800, 10500, 15500, 13100, 8100, 700, 500], ['D', 600, 2040, 1140, 1000, 1340, 920, 220, 1640], ['RP', 0, 800, 0, 0, 0, 0, 0, 0], ['NN', 0, 11600, 8660, 14560, 12300, 6960, 0, 480], ['RPPL', 0, 13440, 9600, 15360, 13440, 7680, 0, 1920], ['PPL', 14000, 10000, 16000, 14000, 8000, 0, 2000, 0]],
      e: 'S2: 11.600 / 0,96 = 12.083 → 14.000 lanzados (7 lotes) → 13.440 buenos. NB de S1: 24 × 200 + 600 = 5.400.' },
    { tipo: 'tabla', c: 'E · Funda (lote 100, 2,5 % defectos, D₀ = 250)', cab: ['Fila', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'], pedir0: true, dadoF: [0],
      fx: ['', '', '', '', '', '', '', '', ''], fxF: ['PPL(A)', 'D ant. + RPPL − NB', 'NB − D ant.', 'Buenas = PPL × 0,975 (hacia abajo)', 'Múltiplo de 100 ≥ NN / 0,975'],
      filas: [['NB', 200, 500, 400, 600, 500, 300, 0, 0], ['D', 50, 37, 27, 12, 97, 89, 89, 89], ['NN', 0, 450, 363, 573, 488, 203, 0, 0], ['RPPL', 0, 487, 390, 585, 585, 292, 0, 0], ['PPL', 500, 400, 600, 600, 300, 0, 0, 0]],
      e: 'Como en la solución oficial, las unidades buenas se redondean hacia abajo (500 × 0,975 = 487,5 → 487).' },
    { tipo: 'tabla', c: 'G · Relleno (lote 100 kg, D₀ = 40, RP S1 200)', cab: ['Fila', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'], pedir0: true, dadoF: [2],
      fx: ['', '', '', '', '', '', '', '', ''], fxF: ['0,012 kg × PPL(D)', 'D ant. + RP + RPPL − NB', 'Dado', 'NB − D ant. − RP', 'Múltiplo de 100', 'Una semana antes'],
      filas: [['NB', 168, 120, 192, 168, 96, 0, 24, 0], ['D', 72, 52, 60, 92, 96, 96, 72, 72], ['RP', 200, 0, 0, 0, 0, 0, 0, 0], ['NN', 0, 48, 140, 108, 4, 0, 0, 0], ['RPPL', 0, 100, 200, 200, 100, 0, 0, 0], ['PPL', 100, 200, 200, 100, 0, 0, 0, 0]] },
    { tipo: 'tabla', c: 'F · Cobertura (lote a lote, D₀ = 150 kg)', cab: ['Fila', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'], pedir0: true,
      fx: ['', '', '', '', '', '', '', '', ''], fxF: ['0,01 kg × PPL(D)', 'D ant. + RPPL − NB', 'NB − D ant.', '= NN', 'Una semana antes'],
      filas: [['NB', 140, 100, 160, 140, 80, 0, 20, 0], ['D', 10, 0, 0, 0, 0, 0, 0, 0], ['NN', 0, 90, 160, 140, 80, 0, 20, 0], ['RPPL', 0, 90, 160, 140, 80, 0, 20, 0], ['PPL', 90, 160, 140, 80, 0, 20, 0, 0]] },
    { tipo: 'tabla', c: 'C · Blíster: lote EOQ', cab: ['Magnitud', 'Valor'], pedir0: true, fx: ['', ''], tol: 0.5,
      fxF: ['NN lote a lote: 50 + 500 + 400 + 600 + 500 + 300', '√(2 × 80 × ΣNN / (0,5 × 8))', 'Redondeo'],
      filas: [['ΣNN', 2350], ['Q*', 306.59], ['Lote', 307]] },
    { tipo: 'tabla', c: 'C · Blíster (múltiplos de 307, D₀ = 150)', cab: ['Fila', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'], pedir0: true, dadoF: [0],
      fx: ['', '', '', '', '', '', '', '', ''], fxF: ['PPL(A)', 'D ant. + RPPL − NB', 'NB − D ant.', 'Múltiplos de 307', 'Una semana antes (S1: pedido urgente en S0)'],
      filas: [['NB', 200, 500, 400, 600, 500, 300, 0, 0], ['D', 257, 64, 278, 292, 99, 106, 106, 106], ['NN', 50, 243, 336, 322, 208, 201, 0, 0], ['RPPL', 307, 307, 614, 614, 307, 307, 0, 0], ['PPL', 307, 614, 614, 307, 307, 0, 0, 0]],
      e: 'La NN de S1 exige un pedido urgente (lanzado en S0 o con TS reducido). En la fila PPL se ven los lanzamientos de S1 a S5.' },
    { tipo: 'tabla', c: 'H · Cápsula: cálculos de Silver-Meal (primera semana cuenta como 1)', cab: ['Lote candidato', 'Cantidad', 'Cp', 'Ce', '(Ce + Cp) / periodos'], pedir0: true,
      fx: ['', 'Σ NN cubiertas', 'Σ NN × 0,01 × semanas', 'Dado', ''], dado: [0, 3],
      filas: [['S2', 3700, 37, 150, 187], ['S2–S3', 19700, 357, 150, 253.5], ['S3', 16000, 160, 150, 310], ['S3–S4', 30000, 440, 150, 295], ['S3–S5', 38000, 680, 150, 276.67], ['S3–S7', 40000, 780, 150, 186]],
      e: 'Primer lote: 3.700 (al añadir S3 sube de 187 a 253,5). Segundo: 40.000 para S3–S7 (S6 no tiene necesidades; se cuentan 5 periodos).' },
    { tipo: 'tabla', c: 'H · Cápsula (D₀ = 300, RP S1 20.000)', cab: ['Fila', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'], pedir0: true, dadoF: [2],
      fx: ['', '', '', '', '', '', '', '', ''], fxF: ['PPL(D)', 'D ant. + RP + RPPL − NB', 'Dado', 'NB − D ant. − RP', 'Silver-Meal', 'Una semana antes'],
      filas: [['NB', 14000, 10000, 16000, 14000, 8000, 0, 2000, 0], ['D', 6300, 0, 24000, 10000, 2000, 2000, 0, 0], ['RP', 20000, 0, 0, 0, 0, 0, 0, 0], ['NN', 0, 3700, 16000, 0, 0, 0, 0, 0], ['RPPL', 0, 3700, 40000, 0, 0, 0, 0, 0], ['PPL', 3700, 40000, 0, 0, 0, 0, 0, 0]] },
  ] },
{ id: 'd9e2', t: 'FORADE: necesidades brutas, Silver-Meal y defectos', f: 'Examen 30/01/2026 · problema 4',
  enun: `<p><b>Estructura:</b> A = 6 B + 4 C + 2 kg D. B = 5 kg D + 3 E. C = 0,45 kg D + 0,5 kg F. D = 0,3 kg F + 0,25 kg G. E = 0,4 kg G. G también se vende como recambio (PMP de G).</p>
<p><b>Parte 2.</b> Producto con TS 1 semana, SS 20, Ce 200 €/pedido, D₀ = 100. NB: 200 en S3, 400 en S6 y 500 en S8. RP de 200 en S3. ¿Qué Cp hace que Silver-Meal dé un único pedido? (Primera semana de almacenamiento = 1.)</p>
<p><b>Parte 3.</b> NB de 500 en las semanas pares (S2, S4, S6, S8), D₀ = 200, sin RP, SS 50, TS 1. Mínimo coste unitario con Cp 0,5 €/ud·sem y Ce 500 €. Pasa por dos máquinas con 3 % y 5 % de defectos.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'NB de D', q: '¿De dónde salen las NB de D (kg)?', o: ['5·PPL(B)', '5·PPL(B) + 0,45·PPL(C) + 2·PPL(A)', '2·PMP(A)', '0,3·PPL(F)'], a: 1, e: 'D cuelga de A (2 kg), de B (5 kg) y de C (0,45 kg).' },
    { tipo: 'eleccion', c: 'NB de G', q: '¿Y las de G (kg)?', o: ['0,25·PPL(D) + 0,4·PPL(E) + PMP(G)', '0,25·PPL(D)', 'PMP(G)', '0,4·PPL(E) + 0,25·PPL(F)'], a: 0, e: 'G lo usan D y E, y además se vende como recambio.' },
    { tipo: 'eleccion', c: 'NB de F', q: '¿Y las de F (kg)?', o: ['0,3·PPL(D) + 0,5·PPL(C)', '0,5·PPL(C)', '0,3·PPL(D)', '4·PPL(A)'], a: 0, e: 'F lo usan D (0,3 kg) y C (0,5 kg).' },
    { tipo: 'tabla', c: 'Parte 2: necesidades netas', cab: ['Fila', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'], pedir0: true, dadoF: [0, 2],
      fx: ['', '', '', '', '', '', '', '', ''], fxF: ['Dada', 'Lote a lote para ver las NN', 'Dado', 'NB + 20 − D ant. − RP'],
      filas: [['NB', 0, 0, 200, 0, 0, 400, 0, 500], ['D', 100, 100, 100, 100, 100, 20, 20, 20], ['RP', 0, 0, 200, 0, 0, 0, 0, 0], ['NN', 0, 0, 0, 0, 0, 320, 0, 500]] },
    { tipo: 'tabla', c: 'Parte 2: condición de Silver-Meal', cab: ['Magnitud', 'Valor'], pedir0: true, fx: ['', ''], tol: 0.001,
      fxF: ['(200 + 320·Cp) / 1 ≥ (200 + 320·Cp + 500·Cp·3) / 3 → 600 + 960·Cp ≥ 200 + 1.820·Cp', '400 / 860'],
      filas: [['Coeficiente de Cp (860)', 860], ['Cp máximo (€/ud·sem)', 0.465]],
      e: 'Con Cp ≤ 0,465 €/ud·sem, cubrir S6 y S8 con un único pedido cuesta menos por periodo.' },
    { tipo: 'tabla', c: 'Parte 3: mínimo coste unitario (primera semana = 0)', cab: ['Lote candidato', 'Unidades', 'Cp', 'Ce', '(Ce + Cp) / unidades'], pedir0: true, dado: [0, 3],
      fx: ['', 'Σ NN', 'Σ NN × 0,5 × semanas', 'Dado', ''],
      filas: [['S2', 350, 0, 500, 1.43], ['S2–S4', 850, 500, 500, 1.18], ['S2–S6', 1350, 1500, 500, 1.48], ['S6', 500, 0, 500, 1], ['S6–S8', 1000, 500, 500, 1]],
      e: 'NN de S2 = 500 + 50 − 200 = 350. Primer lote: 850 (S2 y S4). Segundo: 1.000 (S6 y S8; empate, como en la solución oficial). Con la convención “primera semana = 1” se llega a los mismos lotes.' },
    { tipo: 'tabla', c: 'Parte 3: lanzamientos con defectos', cab: ['Magnitud', 'Valor'], pedir0: true, fx: ['', ''],
      fxF: ['0,97 × 0,95', '850 / 0,9215, hacia arriba (en S1)', '1.000 / 0,9215, hacia arriba (en S5)', '923 × 0,9215', '1.086 × 0,9215'],
      filas: [['Fracción buena', 0.9215], ['PPL S1', 923], ['PPL S5', 1086], ['Buenas recibidas S2', 850.54], ['Buenas recibidas S6', 1000.75]] },
  ] },
],
});
