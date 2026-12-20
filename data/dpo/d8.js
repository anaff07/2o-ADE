DPO.temas.push({
n: 8, id: 'd8', listo: true, tex: 'lentejuela', tol: 0.01,
titulo: 'Planificación maestra de la producción',
sub: 'Qué es el PMP, horizonte y periodos, desagregación de ítems y del tiempo, PMP inicial, PMP propuesto, validación, periodos congelados y disponible a prometer',
formulas: [],

explicacion: [
{ t: '1. Qué es el Plan Maestro de Producción', html: `
<p>El <b>PMP</b> es un plan detallado que establece <b>cuántos productos finales</b> se producirán y <b>en qué periodos</b>. Se trata de asignar las necesidades netas de producción.</p>
<p>Su entrada principal es el <b>Plan Agregado de Producción</b>: allí se tomaron las decisiones de capacidad, que son <b>restricciones</b> para el PMP.</p>
<div class="tbl"><table><thead><tr><th></th><th>Plan agregado (PAP)</th><th>Plan maestro (PMP)</th></tr></thead><tbody>
<tr><td>Qué</td><td>Familias</td><td>Artículos (productos finales)</td></tr>
<tr><td>Periodo</td><td>Mes (o trimestre)</td><td>Semana</td></tr>
<tr><td>Horizonte</td><td>Un año (6–18 meses)</td><td>Unos 3 meses</td></tr></tbody></table></div>
<h4>Horizonte y periodo</h4>
<p>No hay un horizonte “mejor”: depende de la situación. Con sistemas informatizados se usan horizontes largos, y con ritmos estables, hasta un año. Se mueve entre <b>1 semana y 1 año</b>; lo normal es de <b>3 a 6 meses</b>. El periodo suele ser la <b>semana</b> (quincena o mes en horizontes muy largos).</p>` },

{ t: '2. Desagregación del plan agregado', html: `
<ul><li><b>De ítems:</b> pasar de unidades de familia a unidades de cada artículo, con el porcentaje de cada artículo en la familia. Ejemplo: abril 3.000 uds de familia → 800 (26,67 %), 1.200 (40 %) y 1.000 (33,33 %).</li>
<li><b>Temporal:</b> repartir las unidades de cada periodo del PAP entre las semanas del PMP (a partes iguales salvo que se indique otro reparto).</li></ul>
<div class="note">Para el PMP solo se desagrega la producción con <b>recursos propios</b> (horas regulares y horas extra), no la subcontratada. Ejemplo de examen (08/01/2026): 18.000 uds de familia en T4, capacidad 15.000 + 20 % de HE = 18.000 → todas con recursos propios; el modelo 88 es el 50 % → 9.000 → 9.000 / 12 semanas = 750 uds/semana.</div>` },

{ t: '3. PMP inicial', html: `
<p>Dimensiona los lotes y fija las fechas de fabricación: <b>se fabrica cuando hay necesidades netas</b>, decidiendo si se fabrica justo lo necesario o un lote (criterio económico o técnico).</p>
<p><b>Entradas:</b> plan agregado desagregado (necesidades brutas por semana), <b>pedidos en curso</b> (órdenes ya lanzadas que llegarán) y <b>tamaño de lote</b>.</p>
<p style="font-family:var(--mono)">NN<sub>i</sub> = NB<sub>i</sub> − IE<sub>i</sub> − PC<sub>i</sub><br>Si NN<sub>i</sub> &gt; 0 → PMP<sub>i</sub> = lote (los lotes necesarios)<br>IE<sub>i+1</sub> = PMP<sub>i</sub> − NN<sub>i</sub></p>
<p>IE es el inventario en exceso que pasa a la semana siguiente. <b>El stock de seguridad no se usa en el PMP inicial</b> (no está en el PAP).</p>
<div class="note"><b>Ejemplo de las diapositivas (P1).</b> Familia = 65 % P1; PAP 12.000, 10.000 y 8.000 → P1: 7.800, 6.500, 5.200 → NB semanal 1.950, 1.625, 1.300. Pedido en curso de 4.000 en la semana 1, lote 5.000. NN<sub>1</sub> = 1.950 − 4.000 = −2.050 → IE<sub>2</sub> = 2.050; NN<sub>2</sub> = −100; NN<sub>3</sub> = 1.850 → lote; … Lotes en las semanas 3, 5, 8 y 12.</div>` },

{ t: '4. PMP propuesto y validación', html: `
<p>Ajusta el PMP inicial a la <b>demanda real esperada</b> de cada artículo y comprueba el <b>stock de seguridad</b>.</p>
<p><b>Entradas:</b> previsión a medio plazo (de la familia, desagregada), previsión a corto plazo (del artículo), <b>pedidos comprometidos</b>, <b>pedidos pendientes</b> (no servidos, se restan en el primer periodo), pedidos en curso, stock de seguridad, inventario inicial y PMP inicial.</p>
<p style="font-family:var(--mono)">Demanda considerada D<sub>i</sub> = máx(previsión CP (o MP si no hay CP); comprometidos)<br>IF<sub>i</sub> = IF<sub>i−1</sub> + PMP<sub>i</sub> + PC<sub>i</sub> − D<sub>i</sub> − PP<sub>i</sub></p>
<p>Si en algún periodo <b>IF &lt; SS</b>, se <b>adelanta</b> (o añade) un lote. Si sobra, se pueden eliminar o retrasar lotes. Con ello se obtiene el PMP propuesto (tentativo).</p>
<h4>Periodos congelados</h4>
<p>En el horizonte congelado (las primeras semanas) <b>no se puede modificar</b> el PMP: si el inventario queda por debajo del SS en esas semanas, se acepta y se informa. Fuera de él, se pueden mover lotes si hay capacidad.</p>
<h4>Validación de un PMP</h4>
<p>Un PMP es <b>válido</b> si el inventario final de todos los periodos es <b>≥ stock de seguridad</b>.</p>` },

{ t: '5. Disponible a prometer (DPP)', html: `
<p>Son las unidades que los comerciales pueden comprometer en nuevos pedidos. Se calcula en los periodos con lote:</p>
<ul><li><b>Primer periodo:</b> inventario inicial + pedidos en curso (+ PMP del periodo 1 si lo hay) − SS − pendientes − comprometidos hasta el siguiente lote.</li>
<li><b>Resto de periodos con lote:</b> PMP − comprometidos desde ese periodo hasta antes del siguiente lote.</li>
<li>Si sale <b>negativo</b>, se pone 0 y el déficit se resta del DPP del lote anterior.</li></ul>
<p>Para responder a un cliente: suma el DPP acumulado <b>hasta la semana pedida</b>. Si no basta y la semana está <b>congelada</b>, no se acepta; si no está congelada, se puede modificar el PMP (adelantar lotes, horas extra, subcontratar) si hay capacidad.</p>
<div class="note"><b>Ejemplo (examen 08/01/2026).</b> DPP = 800 (S1), 2.500 (S5), 3.000 (S7), 3.500 (S11). Un cliente pide 3.000 para S4: solo hay 800 y S4 está congelada → no. Otro pide 3.500 para S7: acumulado hasta S7 = 800 + 2.500 + 3.000 = 6.300 → sí.</div>` },
],

esquema: {
intro: `<p>Problema clásico de examen: desagregar el plan agregado, hacer el <b>PMP inicial</b>, el <b>PMP propuesto</b> con la demanda considerada y el SS, calcular el <b>DPP</b> y responder a pedidos de clientes teniendo en cuenta los <b>periodos congelados</b>. Otra variante: dado un PMP, <b>validarlo</b>, deducir el lote y calcular el DPP.</p>`,
registros: ['Desagregación de familia a artículo y de periodo a semanas', 'PMP inicial (NB, IE, PC, NN, lotes)', 'PMP propuesto (demanda considerada, inventario final, ajuste de lotes)', 'Validación (IF ≥ SS)', 'Disponible a prometer y respuesta a clientes'],
casos: [
{ k: 'A', t: 'Desagregación',
  pasos: ['Unidades de familia con recursos propios (regular + HE; sin subcontratación).', '× % del artículo en la familia.', '÷ número de semanas del periodo → NB semanal.'],
  formulas: [['NB semanal', 'PAP propio × % artículo / nº semanas']] },
{ k: 'B', t: 'PMP inicial',
  pasos: ['Fila NB (desagregada), IE (exceso que llega de la semana anterior; IE₁ = inventario inicial si lo hay), PC (pedidos en curso).', 'NN = NB − IE − PC.', 'Si NN > 0 → lanzar lote (o varios si NN > lote).', 'IE siguiente = PMP − NN.', 'No uses el SS.'],
  formulas: [['Necesidades netas', 'NNi = NBi − IEi − PCi'], ['Inventario en exceso', 'IEi+1 = PMPi − NNi']],
  tablas: [{ t: 'Plantilla', cab: ['Fila', 'S1', 'S2', '…'], filas: [['NB', 'PAP/sem', '', ''], ['IE', 'Inv. inicial', 'PMP₁ − NN₁', ''], ['PC', 'Dado', '', ''], ['NN', 'NB − IE − PC', '', ''], ['PMPi', 'Lote si NN > 0', '', '']] }] },
{ k: 'C', t: 'PMP propuesto',
  pasos: ['Demanda considerada = máx(previsión CP; comprometidos). Si no hay CP en una semana, usa la previsión MP.', 'IF₁ = inventario inicial + PC + PMP₁ − D₁ − pendientes.', 'IFᵢ = IFᵢ₋₁ + PMPᵢ − Dᵢ.', 'Si IF < SS fuera del horizonte congelado → adelanta el siguiente lote a esa semana (o añade uno). Dentro del congelado, no se toca.', 'Si un lote del inicial ya no hace falta, elimínalo o retrásalo.', 'Recalcula el inventario con el PMP propuesto.'],
  formulas: [['Demanda considerada', 'Di = máx(CPi, comprometidosi)'], ['Inventario final', 'IFi = IFi−1 + PMPi + PCi − Di − PPi'], ['Validez', 'IFi ≥ SS']] },
{ k: 'D', t: 'Disponible a prometer',
  pasos: ['Localiza las semanas con lote.', 'Primer periodo: Inv. inicial + PC (+ PMP₁) − SS − pendientes − comprometidos hasta el siguiente lote.', 'Cada lote: PMP − comprometidos hasta el siguiente lote.', 'Negativo → 0 y réstalo del lote anterior.', 'Para un pedido: DPP acumulado hasta su semana; si no llega y está congelada → rechazar; si no está congelada → modificar el PMP si hay capacidad.'],
  formulas: [['DPP primer periodo', 'I₀ + PC (+ PMP₁) − SS − PP − Σ comprometidos'], ['DPP de un lote', 'PMPi − Σ comprometidos hasta el siguiente lote']] },
],
claves: ['NN = NB − IE − PC; IE siguiente = PMP − NN; sin SS en el inicial.', 'Demanda considerada = máx(previsión CP, comprometidos).', 'Válido si IF ≥ SS en todos los periodos; en los congelados no se mueve nada.', 'DPP: primer periodo con inventario, PC, SS y pendientes; los demás, lote − comprometidos.'],
},

test: [
{ q: 'El PMP establece…', o: ['Cuántas unidades de cada familia por mes', 'Cuántos productos finales se producirán y en qué periodos (semanas)', 'Qué componentes comprar', 'Dónde ubicar la planta'], a: 1, e: 'Plan detallado por artículo final y semana.', f: 'Diapositivas T8', k: 'teoria' },
{ q: 'La principal entrada del PMP es…', o: ['La lista de materiales', 'El plan agregado de producción', 'El CRP', 'El fichero de inventarios'], a: 1, e: 'Sus decisiones de capacidad son restricciones para el PMP.', f: 'Diapositivas T8', k: 'teoria' },
{ q: 'El horizonte más habitual del PMP es…', o: ['De 3 a 6 meses, en semanas', 'De 5 años', 'Un día', 'De 6 a 18 meses, en meses'], a: 0, e: 'Entre 1 semana y 1 año; lo normal, 3 a 6 meses.', f: 'Diapositivas T8', k: 'teoria' },
{ q: 'La desagregación de ítems consiste en…', o: ['Repartir las unidades por semanas', 'Pasar de unidades de familia a unidades de cada artículo', 'Calcular los componentes', 'Asignar operarios'], a: 1, e: 'La temporal reparte por semanas.', f: 'Diapositivas T8', k: 'teoria' },
{ q: 'En el PMP inicial, las necesidades netas son…', o: ['NN = NB + IE + PC', 'NN = NB − IE − PC', 'NN = NB − SS', 'NN = PMP − NB'], a: 1, e: 'Si NN > 0 se lanza un lote; IE siguiente = PMP − NN.', f: 'Diapositivas T8', k: 'teoria' },
{ q: '¿Se tiene en cuenta el stock de seguridad en el PMP inicial?', o: ['Sí, se suma a las NB', 'No: el SS se verifica en el PMP propuesto', 'Solo en el primer periodo', 'Solo si hay pedidos pendientes'], a: 1, e: 'El SS no está incluido en el PAP; se comprueba en el propuesto.', f: 'Diapositivas T8', k: 'teoria' },
{ q: 'En el PMP propuesto, la demanda considerada de una semana es…', o: ['La previsión a medio plazo', 'El máximo entre la previsión a corto plazo y los pedidos comprometidos', 'La suma de previsión y comprometidos', 'Los pedidos pendientes'], a: 1, e: 'Si no hay previsión a corto, se usa la de medio plazo.', f: 'Diapositivas T8 · Exámenes 2026', k: 'teoria' },
{ q: 'Un PMP es válido si…', o: ['Todos los NN son positivos', 'El inventario final de cada periodo es mayor o igual que el stock de seguridad', 'El DPP es positivo', 'No hay pedidos pendientes'], a: 1, e: 'Criterio de validación del examen de 30/01/2026.', f: 'Examen 30/01/2026', k: 'teoria' },
{ q: 'En los periodos congelados…', o: ['Se pueden adelantar lotes libremente', 'No se puede modificar el PMP', 'No hay demanda', 'El SS es cero'], a: 1, e: 'Aunque el inventario quede bajo el SS, no se mueve el plan.', f: 'Examen 08/01/2026', k: 'teoria' },
{ q: 'El disponible a prometer de un periodo con lote (que no sea el primero) es…', o: ['PMP − comprometidos hasta el siguiente lote', 'PMP − previsión', 'Inventario final − SS', 'PMP + pedidos en curso'], a: 0, e: 'En el primero se suman inventario y en curso y se restan SS y pendientes.', f: 'Diapositivas T8', k: 'teoria' },
{ q: 'Si el DPP de un lote sale negativo…', o: ['Se deja negativo', 'Se pone 0 y el déficit se resta del DPP del lote anterior', 'Se suma al siguiente lote', 'Se anula el lote'], a: 1, e: 'Los compromisos que no cubre ese lote los cubre el anterior.', f: 'Examen 30/01/2026', k: 'teoria' },
{ q: 'Los pedidos pendientes se restan…', o: ['En el último periodo', 'En el primer periodo', 'En cada periodo', 'No se restan'], a: 1, e: 'Son entregas atrasadas que hay que servir ya.', f: 'Diapositivas T8', k: 'teoria' },
{ q: 'Para el PMP se desagrega la producción…', o: ['Total, incluida la subcontratada', 'Solo con recursos propios (horas regulares y extra)', 'Solo en horas regulares', 'Solo la subcontratada'], a: 1, e: 'Solución oficial del examen de 08/01/2026.', f: 'Examen 08/01/2026', k: 'teoria' },
{ q: 'Un cliente pide unidades para una semana no congelada y el DPP acumulado no llega. ¿Qué se hace?', o: ['Rechazar siempre', 'Se puede aceptar modificando el PMP si hay capacidad', 'Aceptar sin más', 'Reducir el SS a cero'], a: 1, e: 'Fuera de los congelados se puede modificar el PMP (adelantar lotes, HE, subcontratar).', f: 'Exámenes 2026', k: 'teoria' },
],

ejercicios: [
{ id: 'd8e1', t: 'Calendario de adviento 88', f: 'Examen 08/01/2026 · problema 1',
  enun: `<p>Previsión de la familia en T4: <b>18.000</b> uds. Acabados AA 30 %, AB (ahora 88) 50 %, AC 20 %. Capacidad del 88: 15.000 uds/trimestre en horas normales, +20 % en horas extra; si no, subcontratar.</p>
<div class="tbl"><table><thead><tr><th></th><th>S1</th><th>S2</th><th>S3</th><th>S4</th><th>S5</th><th>S6</th><th>S7</th><th>S8</th><th>S9</th><th>S10</th><th>S11</th><th>S12</th></tr></thead><tbody>
<tr><td>Previsión CP</td><td>700</td><td>500</td><td>1.000</td><td>1.000</td><td>1.000</td><td>1.000</td><td>1.400</td><td>700</td><td>1.000</td><td>1.000</td><td>1.000</td><td>0</td></tr>
<tr><td>Comprometidos</td><td>600</td><td>500</td><td>500</td><td>600</td><td>400</td><td>600</td><td>300</td><td>200</td><td></td><td></td><td></td><td></td></tr></tbody></table></div>
<p>500 uds pendientes de entregar. Lote 3.500. Sin stock de seguridad. Desagregación temporal a partes iguales. Horizonte congelado: 4 semanas. Sin inventario inicial.</p>
<p>a) PMP inicial. b) PMP propuesto. c) Responder: cliente 1, 3.000 uds para S4; cliente 2, 3.500 uds para S7.</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Desagregación', cab: ['Magnitud', 'Unidades'], pedir0: true, fx: ['', ''],
      fxF: ['15.000 × 1,2', 'Familia con recursos propios (máx. 18.000)', '18.000 × 50 %', '9.000 / 12'],
      filas: [['Capacidad propia (regular + HE)', 18000], ['Familia a producir con recursos propios', 18000], ['Modelo 88 en T4', 9000], ['NB semanal', 750]] },
    { tipo: 'tabla', c: 'PMP inicial', cab: ['Fila', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'S10', 'S11', 'S12'], pedir0: true, dadoF: [0],
      fx: ['', '', '', '', '', '', '', '', '', '', '', '', ''], fxF: ['Desagregado', 'PMP − NN de la semana anterior', 'NB − IE', 'Lote si NN > 0'],
      filas: [['NB', 750, 750, 750, 750, 750, 750, 750, 750, 750, 750, 750, 750], ['IE', 0, 2750, 2000, 1250, 500, 3250, 2500, 1750, 1000, 250, 3000, 2250], ['NN', 750, -2000, -1250, -500, 250, -2500, -1750, -1000, -250, 500, -2250, -1500], ['PMPi', 3500, 0, 0, 0, 3500, 0, 0, 0, 0, 3500, 0, 0]],
      e: 'Lotes iniciales en S1, S5 y S10.' },
    { tipo: 'tabla', c: 'PMP propuesto', cab: ['Fila', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'S10', 'S11', 'S12'], pedir0: true, dadoF: [0, 1, 2],
      fx: ['', '', '', '', '', '', '', '', '', '', '', '', ''],
      fxF: ['Dada', 'Dada', 'Inicial', 'máx(CP, comprometidos); sin CP → MP', 'IF anterior + PMPi − D (− 500 pendientes en S1)', 'Lotes ajustados (S1–S4 congeladas)', 'Con el PMP propuesto', 'Ver reglas del DPP'],
      filas: [['Previsión CP', 700, 500, 1000, 1000, 1000, 1000, 1400, 700, 1000, 1000, 1000, 0], ['Comprometidos', 600, 500, 500, 600, 400, 600, 300, 200, null, null, null, null], ['PMP inicial', 3500, 0, 0, 0, 3500, 0, 0, 0, 0, 3500, 0, 0],
        ['Demanda considerada', 700, 500, 1000, 1000, 1000, 1000, 1400, 700, 1000, 1000, 1000, 750], ['IF con PMP inicial', 2300, 1800, 800, -200, 2300, 1300, -100, 2700, 1700, 4200, 3200, 2450], ['PMP propuesto', 3500, 0, 0, 0, 3500, 0, 3500, 0, 0, 0, 3500, 0], ['IF con PMP propuesto', 2300, 1800, 800, -200, 2300, 1300, 3400, 2700, 1700, 700, 3200, 2450], ['DPP', 800, 0, 0, 0, 2500, 0, 3000, 0, 0, 0, 3500, 0]],
      e: 'S4 queda en −200 pero está congelada: no se puede adelantar el lote de S5. El de S10 se adelanta a S7 (−100) y hace falta otro en S11 (S10 queda en 700 y S11 bajaría de 0). DPP S1 = 3.500 − 500 − (600 + 500 + 500 + 600) = 800.' },
    { tipo: 'eleccion', c: 'Cliente 1', q: 'Cliente 1: 3.000 calendarios para S4. ¿Se acepta?', o: ['Sí, hay DPP suficiente', 'No: hasta S4 solo hay 800 disponibles y S4 está congelada', 'Sí, adelantando el lote de S5', 'Sí, subcontratando'], a: 1, e: 'Dentro del horizonte congelado no se puede modificar el PMP.' },
    { tipo: 'eleccion', c: 'Cliente 2', q: 'Cliente 2: 3.500 calendarios para S7. ¿Se acepta?', o: ['No, porque S7 está congelada', 'Sí: el DPP acumulado hasta S7 es 800 + 2.500 + 3.000 = 6.300', 'No, porque el DPP de S7 es 3.000', 'Solo 3.000'], a: 1, e: 'Se compromete con el DPP acumulado; además S7 no está congelada.' },
  ] },
{ id: 'd8e2', t: 'Validar un PMP y calcular el DPP', f: 'Examen 30/01/2026 · problema 2',
  enun: `<p>Inventario inicial 1.000; producto en curso 3.000 (semana 1). Stock de seguridad 100; 2 periodos congelados.</p>
<div class="tbl"><table><thead><tr><th></th><th>S1</th><th>S2</th><th>S3</th><th>S4</th><th>S5</th><th>S6</th><th>S7</th><th>S8</th><th>S9</th><th>S10</th><th>S11</th><th>S12</th></tr></thead><tbody>
<tr><td>Previsión CP</td><td>500</td><td>1.000</td><td>13.850</td><td>200</td><td>200</td><td>200</td><td>200</td><td>1.200</td><td>2.000</td><td>1.000</td><td>1.000</td><td>1.000</td></tr>
<tr><td>Comprometidos</td><td>2.100</td><td>500</td><td>10.000</td><td></td><td>1.000</td><td></td><td></td><td>1.500</td><td></td><td></td><td>200</td><td></td></tr>
<tr><td>PMP</td><td></td><td></td><td>13.500</td><td></td><td>750</td><td>750</td><td></td><td>1.500</td><td>2.250</td><td>750</td><td>750</td><td>1.500</td></tr></tbody></table></div>
<p>1) ¿Se valida el PMP? 2) ¿Cuál es el lote? 3) DPP. 4) ¿Se acepta un pedido de 1.500 para S2? ¿Y uno de 5.000 para S3?</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Inventario final y DPP', cab: ['Fila', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'S10', 'S11', 'S12'], pedir0: true, dadoF: [0, 1, 2],
      fx: ['', '', '', '', '', '', '', '', '', '', '', '', ''], fxF: ['Dada', 'Dados', 'Dado', 'IF anterior + PMP − máx(CP, comp.) (S1: + 1.000 + 3.000)', 'Reglas del DPP'],
      filas: [['Previsión CP', 500, 1000, 13850, 200, 200, 200, 200, 1200, 2000, 1000, 1000, 1000], ['Comprometidos', 2100, 500, 10000, null, 1000, null, null, 1500, null, null, 200, null], ['PMP', null, null, 13500, null, 750, 750, null, 1500, 2250, 750, 750, 1500],
        ['Inventario final', 1900, 900, 550, 350, 100, 650, 450, 450, 700, 450, 200, 700], ['DPP', 1300, 0, 3250, 0, 0, 750, 0, 0, 2250, 750, 550, 1500]],
      e: 'DPP S1 = 1.000 + 3.000 − 100 − (2.100 + 500) = 1.300. DPP S3 = 13.500 − 10.000 = 3.500, pero S5 sale 750 − 1.000 = −250 → 0 y se resta a S3: 3.250. DPP S11 = 750 − 200 = 550.' },
    { tipo: 'eleccion', c: 'Validación', q: '¿Se valida el PMP?', o: ['No, porque S5 queda justo en 100', 'Sí: el inventario final es ≥ 100 (SS) en todas las semanas', 'No, porque hay lotes distintos', 'Sí, porque el DPP es positivo'], a: 1, e: 'El mínimo es 100 en S5, igual al SS.' },
    { tipo: 'eleccion', c: 'Lote', q: '¿Cuál es el lote de fabricación?', o: ['13.500', '750', '1.500', '2.250'], a: 1, e: 'Todas las cantidades del PMP son múltiplos de 750.' },
    { tipo: 'eleccion', c: 'Pedido de 1.500 en S2', q: '¿Se acepta un pedido de 1.500 uds para S2?', o: ['Sí', 'No: el DPP hasta S2 es 1.300 y S2 está congelada', 'Sí, adelantando el lote de S3', 'Sí, porque el inventario de S2 es 900'], a: 1, e: 'No hay DPP suficiente dentro de las semanas congeladas.' },
    { tipo: 'eleccion', c: 'Pedido de 5.000 en S3', q: '¿Y un pedido de 5.000 uds para S3?', o: ['No, nunca', 'Sí: S3 no está congelada y se puede modificar el PMP si hay capacidad', 'Sí, sin cambiar nada porque el DPP acumulado es 5.000', 'No, porque S3 está congelada'], a: 1, e: 'El DPP acumulado hasta S3 es 4.550; como S3 está fuera de los 2 periodos congelados, se puede ampliar el PMP con capacidad disponible (respuesta oficial: “sí, sin problemas”).' },
  ] },
{ id: 'd8e3', t: 'P1: PMP inicial y propuesto', f: 'Ejemplo de las diapositivas',
  enun: `<p>Familia = 65 % P1 + 35 % P2. PAP: enero 12.000, febrero 10.000, marzo 8.000 uds de familia (4 semanas por mes). P1: pedido en curso de 4.000 en S1, lote 5.000, SS 325.</p>
<p>Previsión CP de P1 (S1–S8): 1.000, 1.700, 1.300, 1.400, 2.000, 2.000, 2.500, 2.500. Comprometidos (S1–S5): 1.000, 2.000, 1.500, 1.500, 1.000. Pendientes: 1.625 en S1.</p>`,
  pasos: [
    { tipo: 'tabla', c: 'PMP inicial de P1', cab: ['Fila', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'S10', 'S11', 'S12'], pedir0: true, dadoF: [1],
      fx: ['', '', '', '', '', '', '', '', '', '', '', '', ''], fxF: ['PAP × 65 % / 4', 'Dado', 'PMP − NN anterior', 'NB − IE − PC', 'Lote si NN > 0'],
      filas: [['NB', 1950, 1950, 1950, 1950, 1625, 1625, 1625, 1625, 1300, 1300, 1300, 1300], ['PC', 4000, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], ['IE', 0, 2050, 100, 3150, 1200, 4575, 2950, 1325, 4700, 3400, 2100, 800], ['NN', -2050, -100, 1850, -1200, 425, -2950, -1325, 300, -3400, -2100, -800, 500], ['PMPi', 0, 0, 5000, 0, 5000, 0, 0, 5000, 0, 0, 0, 5000]] },
    { tipo: 'tabla', c: 'PMP propuesto (tentativo) de P1', cab: ['Fila', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'S10', 'S11', 'S12'], pedir0: true,
      fx: ['', '', '', '', '', '', '', '', '', '', '', '', ''], fxF: ['máx(CP, comp.); sin CP → MP', 'Adelantar lotes cuando IF < 325', 'IF ant. + PMP + PC − D − PP', 'Reglas del DPP'],
      filas: [['Demanda considerada', 1000, 2000, 1500, 1500, 2000, 2000, 2500, 2500, 1300, 1300, 1300, 1300], ['PMP propuesto', 0, 5000, 0, 0, 5000, 0, 5000, 0, 0, 5000, 0, 0], ['Inventario final', 1375, 4375, 2875, 1375, 4375, 2375, 4875, 2375, 1075, 4775, 3475, 2175], ['DPP', 1050, 0, 0, 0, 4000, 0, 5000, 0, 0, 5000, 0, 0]],
      e: 'Con el PMP inicial, S2 quedaría en −625, S7 en −125 y S10 en −225: se adelantan los lotes a S2, S7 y S10. DPP S1 = 4.000 − 325 − 1.625 − 1.000 = 1.050; DPP S2 = 5.000 − (2.000 + 1.500 + 1.500) = 0.' },
  ] },
],
});
