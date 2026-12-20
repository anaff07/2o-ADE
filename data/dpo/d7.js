DPO.temas.push({
n: 7, id: 'd7', listo: true, tex: 'glitter', tol: 0.01,
titulo: 'Planificación agregada de la producción',
sub: 'El SPCO, familias y horizonte, agregación de la información, actuación sobre la demanda y la capacidad, medidas de ajuste, estrategias de caza y nivelación y técnicas de planificación',
formulas: [],

explicacion: [
{ t: '1. El plan agregado dentro del SPCO', html: `
<p>El <b>sistema de planificación y control de la producción (SPCO)</b> va de lo general a lo detallado:</p>
<ol><li><b>Planificación estratégica</b> (planes de productos, mercados y capacidad a largo plazo, con la previsión agregada a LP).</li>
<li><b>Planificación agregada</b> (previsión agregada a medio plazo → <b>plan agregado</b>).</li>
<li><b>Planificación maestra</b> (previsión y pedidos de clientes → <b>plan maestro</b>), validada con la planificación aproximada de capacidad.</li>
<li><b>MRP</b> (plan maestro + lista de materiales + fichero de inventarios → planes de producción de componentes y de compras), validado con el <b>CRP</b> (plan detallado de capacidad).</li>
<li><b>Lanzamiento y control</b> de actividades de producción y compras.</li></ol>
<p>En cada nivel se pregunta si el plan es <b>viable</b> con la capacidad; si no, se revisa el nivel superior.</p>
<h4>Definición y objetivo</h4>
<p>La planificación agregada especifica los <b>requisitos de producción por grupos de productos (familias)</b>, en horas de trabajo o unidades, por periodos mensuales o trimestrales. Su objetivo es hallar la combinación de <b>niveles de inventario y de mano de obra</b> que <b>minimice los costes</b> en el horizonte.</p>
<h4>Funciones</h4>
<p><b>Principal:</b> especificar la combinación óptima de tasa de producción, fuerza de trabajo e inventario. <b>Básicas:</b> comunicar operaciones con la alta dirección, iniciar el proceso de planificación y control, y ser un instrumento de control del plan estratégico.</p>` },

{ t: '2. Unidades, horizonte y el problema', html: `
<h4>Unidades: la familia</h4>
<p>Las unidades deben ser <b>significativas y agregadas</b> para facilitar la comunicación con la dirección. La más empleada es la <b>FAMILIA</b>: grupo de productos o servicios con requerimientos de demanda similares y necesidades comunes de procesamiento, trabajo y material. Se suelen usar entre <b>5 y 15 familias</b>.</p>
<h4>Horizonte</h4>
<p>Entre <b>6 y 18 meses</b>, con periodos de un mes o un trimestre.</p>
<h4>El problema</h4>
<ul><li><b>¿Qué se planifica?</b> La cantidad y la periodificación de los outputs en el horizonte.</li>
<li><b>¿Qué se puede modificar?</b> El ritmo de producción, el empleo, el inventario y otras variables controlables.</li>
<li><b>¿Qué se persigue?</b> Equilibrar demanda y capacidad y decidir cómo servir los picos y valles.</li>
<li><b>¿Cómo?</b> Con estrategias puras o mixtas.</li></ul>
<h4>Entradas y salidas</h4>
<p><b>Entradas:</b> factores externos (comportamiento de la competencia, capacidad externa, materias primas, demanda, condiciones económicas) e internos (actividades necesarias, inventarios, fuerza de trabajo y capacidad física actuales). <b>Salidas:</b> medios productivos internos y externos, mano de obra, materiales y recursos financieros, con sus costes, limitaciones y almacenamiento. Con la previsión por periodos, los límites de capacidad, las alternativas factibles y los costes, se obtiene el <b>ritmo de producción, el tamaño de la plantilla, el inventario deseado y lo que se subcontrata</b>, minimizando costes.</p>` },

{ t: '3. Agregación de la información', html: `
<p>El principal problema del planificador es <b>agregar</b>: los datos históricos son de productos reales, pero se necesitan por familias, y esa información <b>no existe</b>.</p>
<ul><li><b>Demanda agregada:</b> se suman los históricos de todas las referencias de la familia.</li>
<li><b>Consumo agregado</b> (horas de mano de obra, materiales por unidad de familia): <b>media ponderada</b> por el peso de cada referencia en las ventas.</li></ul>
<p style="font-family:var(--mono)">% referencia = ventas referencia / ventas familia<br>horas/ud familia = Σ % · horas/ud referencia<br>coste MP/ud familia = Σ % · coste MP referencia</p>
<div class="note"><b>Ejemplo (examen 30/01/2026, CUELGUES).</b> Basic 30 % (3 min, 7 €), Tecno 50 % (4 min, 8 €), Vintage 20 % (5 min, 11 €) → 0,3·3 + 0,5·4 + 0,2·5 = <b>3,9 min = 0,065 h</b>/ud y 0,3·7 + 0,5·8 + 0,2·11 = <b>8,3 €</b>/ud.</div>` },

{ t: '4. Actuar sobre la demanda o sobre la capacidad', html: `
<ul><li><b>Sobre la demanda</b> (opción <b>activa o agresiva</b>): acciones comerciales, promociones, bajadas de precio (días azules de Renfe), publicidad en temporada baja o productos complementarios de demanda contraestacional (calefacción + aire acondicionado; bicicletas + otros productos).</li>
<li><b>Sobre la capacidad:</b> aumentarla o disminuirla con <b>medidas de ajuste transitorio</b>.</li></ul>
<h4>Medidas de ajuste de capacidad</h4>
<div class="tbl"><table><thead><tr><th>Medida</th><th>Ventajas</th><th>Inconvenientes</th><th>Costes</th></tr></thead><tbody>
<tr><td><b>Contratar y despedir</b></td><td>Evita ociosidad, inventarios y horas extra</td><td>Límites legales y de convenio, conflictividad, poco viable con personal especializado, formación, baja productividad</td><td>Contratación (anuncios, selección, formación) y despido (indemnizaciones)</td></tr>
<tr><td><b>Horas extra</b></td><td>Menos drástica, sin costes de contratar/despedir, evita inventarios y retrasos</td><td>Límites legales, voluntarias, efecto en motivación, calidad y accidentes</td><td>Sobrecoste por hora, menor productividad</td></tr>
<tr><td><b>Tiempo ocioso</b></td><td>Si la bajada es corta, más barato que despedir; conserva personal cualificado</td><td>Coste del sueldo, baja eficiencia del equipo</td><td>Salario y cargas sociales, penalización por sobrecapacidad</td></tr>
<tr><td><b>Subcontratación</b></td><td>Sin inversión, evita sobreutilizar el equipo, sin límites de convenio, no provoca despidos</td><td>Riesgo de perder clientes, falta de empresas, pérdida de control</td><td>Sobreprecio, riesgo de calidad</td></tr>
<tr><td><b>Programar vacaciones</b></td><td>Reduce la mano de obra sin coste ni riesgos</td><td>Límites legales y de convenio</td><td>Ninguno adicional</td></tr></tbody></table></div>
<p>También se puede <b>inventariar</b> (producir antes y almacenar: coste de posesión por unidad y periodo) o <b>diferir</b> (servir con retraso: coste de servicio con retraso por unidad y periodo).</p>` },

{ t: '5. Estrategias y técnicas', html: `
<h4>Técnicas</h4>
<ul><li><b>Prueba y error:</b> con un modelo de cálculo y unas políticas se elaboran planes y se mejoran con cambios puntuales. Sencilla y la <b>más utilizada</b>; no asegura el óptimo (“lo suficientemente bueno”).</li>
<li><b>Programación lineal:</b> minimiza una función objetivo con restricciones de capacidad, recursos y demanda.</li>
<li><b>Programación cuadrática:</b> más real (sumandos cuadráticos) pero más compleja.</li>
<li><b>Heurísticas:</b> reglas basadas en el comportamiento pasado; fáciles, pero una regla que funcionó puede dejar de hacerlo.</li>
<li><b>Simulación:</b> modela la demanda aleatoria; más realista, pero el modelo puede ser complejo.</li></ul>
<h4>Estrategias puras</h4>
<ul><li><b>Caza:</b> ajustar la producción a la demanda periodo a periodo (contratando y despidiendo).</li>
<li><b>Nivelación de la mano de obra:</b> mantener constante la producción regular (plantilla fija) y cubrir las variaciones con horas extra, inventario, retrasos, subcontratación…</li>
<li><b>Nivelación de la producción total:</b> producción total constante por periodo, variando inventarios, subcontratación o retrasos.</li></ul>
<p>Una <b>estrategia mixta</b> (de tanteo) suele dar mejores resultados que cualquier pura.</p>
<h4>Cálculos clave</h4>
<p style="font-family:var(--mono)">Horas necesarias = PNP · h/ud<br>Operarios = horas / (días · horas por jornada)<br>Producción regular = operarios · días · 8 / (h/ud)<br>Coste unitario regular = salario hora · h/ud + MP</p>
<p>Orden habitual de los recursos de menor a mayor coste (depende de los datos): regular → regular + inventariar → hora extra → (diferir) → hora extra + inventariar → subcontratar. Se usan siempre en ese orden y respetando los <b>límites</b> (% HE, % subcontratación, % diferir, % HO, turnos y operarios por turno).</p>
<div class="note"><b>Ejemplos de las diapositivas:</b> perfilador (110 mil uds/trimestre, 6 min/ud, 25 operarios, 1 turno, 20 días/mes) y la familia Alpino (tres modelos de 6,5, 5,5 y 5,15 min) para practicar la agregación y el plan.</div>` },
],

esquema: {
intro: `<p>El problema de examen da los <b>productos de una familia</b> (ventas, minutos y materias primas), la <b>previsión trimestral</b>, los <b>días productivos</b>, los <b>costes</b> y los <b>límites</b>. Se pide: parámetros de la familia, elegir <b>caza o nivelación</b> justificándolo con costes, y a veces el <b>plan completo</b> de menor coste.</p>`,
registros: ['Parámetros de la familia (h/ud, MP/ud)', 'Operarios necesarios por periodo y nivelados', 'Coste de caza frente a nivelación', 'Coste unitario y orden de las alternativas', 'Plan agregado completo con costes'],
casos: [
{ k: 'A', t: 'Parámetros de la familia',
  pasos: ['% de cada referencia = ventas / ventas totales.', 'Minutos/ud familia = Σ % × minutos; pásalo a horas (/60).', 'MP/ud familia = Σ % × coste MP.'],
  formulas: [['Horas por unidad', 'h = Σ %i · mini / 60'], ['Materia prima', 'MP = Σ %i · MPi']] },
{ k: 'B', t: 'Operarios necesarios',
  pasos: ['Horas necesarias = previsión × h/ud.', 'Operarios = horas / (días × 8).', 'Operarios nivelados = horas totales / (días totales × 8).', 'Compara con la plantilla actual.'],
  formulas: [['Operarios', 'Op = PNP · h / (días · 8)']] },
{ k: 'C', t: 'Caza frente a nivelación',
  pasos: ['<b>Caza:</b> redondea los operarios de cada periodo hacia arriba, calcula contrataciones y despidos periodo a periodo (desde la plantilla actual) y valóralos.', '<b>Nivelación:</b> coste de pasar de la plantilla actual a la nivelada + sobrecostes de los desequilibrios (inventario, producción más cara, horas ociosas).', 'Producción regular con la plantilla nivelada = Op × días × 8 / h; balance = producción − previsión.', 'Valora los excesos (inventariar, o horas ociosas si no hacen falta) y los defectos (usa el inventario y, lo que falte, al sobrecoste de la alternativa necesaria).', 'Elige la estrategia de menor coste.'] },
{ k: 'D', t: 'Coste unitario y orden de las alternativas',
  tablas: [{ cab: ['Alternativa', 'Coste por unidad'], filas: [['Producción regular', 'salario × h + MP'], ['Regular + inventariar', 'regular + posesión'], ['Hora extra', 'salario HE × h + MP'], ['Diferir (regular más tarde)', 'regular + coste retraso'], ['Hora extra + inventariar', 'HE + posesión'], ['Subcontratar', 'precio (incluye MP)']] }],
  despues: 'Ordénalas de menor a mayor coste con los datos del problema: el orden cambia de un examen a otro.' },
{ k: 'E', t: 'Plan agregado completo',
  pasos: ['Fija la plantilla de cada periodo (nivelada o según la estrategia).', 'Producción regular = min(capacidad regular, lo necesario).', 'Si falta: usa el inventario previo; después las alternativas por orden de coste y respetando sus límites (también producir antes con HE e inventariar).', 'Si sobra y se necesitará después: inventaría; si no: horas ociosas (o reduce plantilla).', 'Inventario final = inventario inicial + producción total − previsión (que el último sea 0 si lo piden).', 'Costes por fila: regular (horas × salario), HE, subcontratación, HO, posesión, variación de plantilla; suma por periodo y total.'],
  formulas: [['Capacidad regular', 'Op · días · 8 / h'], ['Máx. HE', '% · horas regulares / h'], ['Inventario', 'If = Ii + Prod − PNP']] },
],
claves: ['Familia: medias ponderadas por el peso en ventas.', 'Operarios = horas / (días · 8); redondea hacia arriba.', 'Compara caza (contratar/despedir) con nivelación (sobrecostes de ajuste).', 'Usa las alternativas en orden de coste unitario y dentro de sus límites.'],
},

test: [
{ q: 'La planificación agregada especifica los requisitos de producción…', o: ['Por referencia y día', 'Por familias de productos, en horas o unidades, por meses o trimestres', 'Por componentes y semanas', 'Por máquina y turno'], a: 1, e: 'El plan maestro baja a producto final y semanas; el MRP, a componentes.', f: 'Diapositivas T7', k: 'teoria' },
{ q: 'El objetivo del plan agregado es…', o: ['Maximizar el inventario', 'Hallar la combinación de inventario y mano de obra que minimice los costes en el horizonte', 'Calcular el lote económico', 'Programar las máquinas'], a: 1, e: 'Combinación óptima de tasa de producción, fuerza de trabajo e inventario.', f: 'Diapositivas T7', k: 'teoria' },
{ q: 'La unidad más empleada en la planificación agregada es…', o: ['La referencia', 'La familia', 'El componente', 'El pedido'], a: 1, e: 'Productos con demanda similar y procesos, trabajo y materiales comunes; entre 5 y 15 familias.', f: 'Diapositivas T7', k: 'teoria' },
{ q: 'El horizonte habitual del plan agregado es…', o: ['1 a 4 semanas', 'De 6 a 18 meses, en meses o trimestres', '5 a 10 años', 'Un día'], a: 1, e: 'Entre 6 y 18 meses.', f: 'Diapositivas T7', k: 'teoria' },
{ q: 'El principal problema del planificador agregado es…', o: ['Agregar la información, que no existe por familias', 'Elegir proveedores', 'Calcular el centro de gravedad', 'Fijar el tiempo de ciclo'], a: 0, e: 'Hay que obtener demanda y consumos por familia a partir de las referencias.', f: 'Diapositivas T7', k: 'teoria' },
{ q: 'Las horas de mano de obra por unidad de familia se calculan como…', o: ['La media simple de las referencias', 'La media ponderada por el peso de cada referencia en las ventas', 'El máximo de las referencias', 'La suma de las horas'], a: 1, e: 'Media ponderada por el porcentaje de ventas.', f: 'Diapositivas T7', k: 'teoria' },
{ q: 'Actuar sobre la demanda con promociones o bajadas de precio es la opción…', o: ['Pasiva', 'Activa o agresiva', 'De caza', 'De nivelación'], a: 1, e: 'La alternativa es actuar sobre la capacidad.', f: 'Diapositivas T7', k: 'teoria' },
{ q: 'Un inconveniente de contratar y despedir es…', o: ['Genera inventarios', 'Limitaciones legales y de convenio y conflictividad', 'Requiere horas extra', 'Implica tiempo ocioso'], a: 1, e: 'También es poco viable con mano de obra muy especializada.', f: 'Diapositivas T7', k: 'teoria' },
{ q: 'Una ventaja del tiempo ocioso frente al despido es…', o: ['No tiene coste', 'Si la bajada es corta, es más barato y conserva a los trabajadores cualificados', 'Aumenta la eficiencia del equipo', 'Reduce salarios'], a: 1, e: 'Tiene el coste del sueldo pero evita los efectos del despido.', f: 'Diapositivas T7', k: 'teoria' },
{ q: 'Un inconveniente de la subcontratación es…', o: ['Exige grandes inversiones', 'Riesgo de pérdida de clientes y de control del proceso', 'Provoca despidos posteriores', 'Tiene límites de convenio'], a: 1, e: 'Además hay sobreprecio y riesgo de calidad.', f: 'Diapositivas T7', k: 'teoria' },
{ q: 'La medida que reduce la mano de obra sin coste adicional es…', o: ['Horas extra', 'Programar las vacaciones', 'Subcontratar', 'Despedir'], a: 1, e: 'Solo tiene límites legales y de convenio.', f: 'Diapositivas T7', k: 'teoria' },
{ q: 'La estrategia de caza consiste en…', o: ['Mantener constante la plantilla', 'Ajustar la producción a la demanda periodo a periodo', 'Producir siempre lo mismo e inventariar', 'Subcontratar todo'], a: 1, e: 'Normalmente contratando y despidiendo.', f: 'Diapositivas T7', k: 'teoria' },
{ q: 'En la nivelación de la mano de obra…', o: ['La producción regular es constante y las variaciones se cubren con HE, inventario, retrasos…', 'Se contrata cada periodo', 'Se subcontrata todo el pico', 'La producción total es variable sin inventario'], a: 0, e: 'Plantilla fija y medidas de ajuste.', f: 'Diapositivas T7', k: 'teoria' },
{ q: '¿Qué técnica de planificación es la más utilizada?', o: ['Programación cuadrática', 'Prueba y error', 'Simulación', 'Programación dinámica'], a: 1, e: 'Sencilla, aunque no asegura el óptimo.', f: 'Diapositivas T7', k: 'teoria' },
{ q: 'Una estrategia mixta…', o: ['Siempre es peor que una pura', 'Suele dar mejores resultados que cualquier estrategia pura', 'Está prohibida por convenio', 'Solo usa subcontratación'], a: 1, e: 'Combina medidas de ajuste.', f: 'Diapositivas T7', k: 'teoria' },
{ q: 'En el SPCO, el plan que se valida con la planificación aproximada de capacidad es…', o: ['El plan maestro', 'El plan de compras', 'El CRP', 'La estrategia corporativa'], a: 0, e: 'El MRP se valida con el CRP (plan detallado de capacidad).', f: 'Diapositivas T7', k: 'teoria' },
],

ejercicios: [
{ id: 'd7e1', t: 'CUELGUES: caza o nivelación', f: 'Examen 30/01/2026 · problema 1',
  enun: `<p>Familia de perchas de pared:</p>
<div class="tbl"><table><thead><tr><th>Modelo</th><th>Ventas medias</th><th>Mano de obra (min/ud)</th><th>MP (€/ud)</th></tr></thead><tbody><tr><td>Basic</td><td>255.000</td><td>3</td><td>7</td></tr><tr><td>Tecno</td><td>425.000</td><td>4</td><td>8</td></tr><tr><td>Vintage</td><td>170.000</td><td>5</td><td>11</td></tr></tbody></table></div>
<div class="tbl"><table><thead><tr><th>Trimestre</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead><tbody><tr><td>Previsión</td><td>250.000</td><td>400.000</td><td>180.000</td><td>350.000</td></tr><tr><td>Días productivos</td><td>60</td><td>64</td><td>57</td><td>55</td></tr></tbody></table></div>
<p>Costes: hora regular 6 €, ociosa 8 €, extra 9 €, contratar 1.000 €, despedir 2.000 €, subcontratar 9 €/ud (incluye MP), posesión 0,1 €/ud y trimestre, retraso 0,25 €/ud y trimestre. Plantilla actual: <b>50 operarios</b>, jornada de 8 h. Inventario final nulo.</p>
<p>1) Parámetros de la familia. 2) Decide entre caza y nivelación de la mano de obra (no hace falta el plan completo).</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Parámetros de la familia', cab: ['Modelo', '% familia', 'min × %', 'MP × %'], pedir0: true,
      fx: ['', 'Ventas / 850.000 × 100', '% × minutos', '% × MP'], fxF: ['', '', 'Suma de los modelos'],
      filas: [['Basic', 30, 0.9, 2.1], ['Tecno', 50, 2, 4], ['Vintage', 20, 1, 2.2], ['Familia', 100, 3.9, 8.3]],
      e: '3,9 min = 0,065 h por unidad de familia; MP = 8,3 €/ud.' },
    { tipo: 'tabla', c: 'Operarios necesarios', cab: ['Concepto', 'T1', 'T2', 'T3', 'T4', 'Total'], pedir0: true,
      fx: ['', '', '', '', '', ''], fxF: ['Previsión × 0,065', 'Días × 8', 'Horas / horas por operario'],
      filas: [['Horas necesarias', 16250, 26000, 11700, 22750, 76700], ['Horas por operario', 480, 512, 456, 440, 1888], ['Operarios necesarios', 33.85, 50.78, 25.66, 51.7, 40.63]] },
    { tipo: 'tabla', c: 'Estrategia de caza', cab: ['Concepto', 'T1', 'T2', 'T3', 'T4', 'Total'], pedir0: true,
      fx: ['', '', '', '', '', ''], fxF: ['Operarios necesarios, hacia arriba', 'Respecto al trimestre anterior (empieza en 50)', 'Despidos × 2.000 o contrataciones × 1.000'],
      filas: [['Operarios', 34, 51, 26, 52, null], ['Variación', -16, 17, -25, 26, null], ['Coste (€)', 32000, 17000, 50000, 26000, 125000]],
      e: '41 despidos (82.000 €) y 43 contrataciones (43.000 €).' },
    { tipo: 'tabla', c: 'Coste unitario de cada alternativa', cab: ['Alternativa', '€/ud'], pedir0: true, fx: ['', ''],
      fxF: ['6 × 0,065 + 8,3', 'Regular + 0,1', '9 × 0,065 + 8,3', 'Regular + 0,25', 'HE + 0,1', 'Dado'],
      filas: [['Producción regular', 8.69], ['Regular e inventariar', 8.79], ['Hora extra', 8.89], ['Diferir y producción regular', 8.94], ['Hora extra e inventariar', 8.99], ['Subcontratación', 9]] },
    { tipo: 'tabla', c: 'Nivelación a 41 operarios', cab: ['Concepto', 'T1', 'T2', 'T3', 'T4'], pedir0: true,
      fx: ['', '', '', '', ''], fxF: ['41 × días × 8 / 0,065', 'Producción − previsión'],
      filas: [['Producción regular', 302769, 322954, 287631, 277538], ['Balance', 52769, -77046, 107631, -72462]] },
    { tipo: 'tabla', c: 'Sobrecostes de la nivelación', cab: ['Concepto', '€'], pedir0: true, fx: ['', ''],
      fxF: ['9 despidos × 2.000', '52.769 × 0,1', '(77.046 − 52.769) × (9 − 8,69)', '72.462 × 0,1', '(107.631 − 72.462) × 0,065 × 8', 'Suma'],
      filas: [['Variación de plantilla (50 → 41)', 18000], ['Inventario T1', 5276.9], ['Sobrecoste de producción T2', 7525.85], ['Inventario T3', 7246.15], ['Horas ociosas T3', 18288], ['Total nivelación', 56336.92]],
      e: 'La solución oficial da 7.263 € de inventario en T3 (por un error de cálculo: 72.462 × 0,1 = 7.246) y un total de 56.353 €. La conclusión no cambia.' },
    { tipo: 'eleccion', c: 'Decisión', q: '¿Qué estrategia se elige?', o: ['Caza (125.000 €)', 'Nivelación de la mano de obra a 41 operarios (≈ 56.300 €)', 'Subcontratar todo el año', 'Mantener 50 operarios sin ajustes'], a: 1, e: 'La nivelación cuesta menos de la mitad que la caza, con los ajustes trimestrales necesarios.' },
  ] },
{ id: 'd7e2', t: 'VALMED: plan agregado de batas desechables', f: 'Examen 02/02/2021 · problema 1',
  enun: `<p>Familia BATAS: Bata-60 (ventas 154.000; 6 min; 2 €) y Bata-30 (66.000; 4 min; 1,2 €).</p>
<div class="tbl"><table><thead><tr><th>Trimestre</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead><tbody><tr><td>Previsión</td><td>65.000</td><td>45.000</td><td>70.000</td><td>55.000</td></tr><tr><td>Días productivos</td><td>58</td><td>61</td><td>35</td><td>54</td></tr></tbody></table></div>
<p>Hora regular 6 €, ociosa 7 €, extra 9 €; contratar 1.000 €, despedir 5.000 €; subcontratar 3 €/ud (incluye MP); posesión 0,1 €/ud y trimestre; retraso 1 €/ud y trimestre. Plantilla actual: <b>12 operarios</b>; máx. 3 turnos y 6 operarios por turno; jornada 8 h; HE máx. 3 % de las horas regulares; subcontratación máx. 2 %; diferir máx. 1 %. Inventario final nulo. Plan de menor coste.</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Parámetros de la familia', cab: ['Modelo', '%', 'min × %', 'MP × %'], pedir0: true, fx: ['', 'Ventas / 220.000', '% × min', '% × MP'], fxF: ['', '', 'Suma de los modelos'],
      filas: [['Bata-60', 70, 4.2, 1.4], ['Bata-30', 30, 1.2, 0.36], ['Familia', 100, 5.4, 1.76]],
      e: '5,4 min = 0,09 h/ud; 1,76 €/ud.' },
    { tipo: 'tabla', c: 'Operarios necesarios', cab: ['Concepto', 'T1', 'T2', 'T3', 'T4'], pedir0: true, fx: ['', '', '', '', ''], fxF: ['Previsión × 0,09 / (días × 8)'],
      filas: [['Operarios necesarios', 12.61, 8.3, 22.5, 11.46]],
      e: 'Media anual: 21.150 h / (208 × 8) = 12,71 → se nivela a 13 operarios (despedir cuesta 5.000 €).' },
    { tipo: 'tabla', c: 'Coste unitario y orden', cab: ['Alternativa', '€/ud'], pedir0: true, fx: ['', ''],
      fxF: ['6 × 0,09 + 1,76', '+ 0,1', '9 × 0,09 + 1,76', '+ 0,1', 'Dado', 'Regular + 1'],
      filas: [['Hora regular', 2.3], ['Regular + inventariar', 2.4], ['Hora extra', 2.57], ['Hora extra + inventariar', 2.67], ['Subcontratar', 3], ['Diferir y fabricar en regular', 3.3]] },
    { tipo: 'tabla', c: 'Plan con 13 operarios (unidades y horas)', cab: ['Concepto', 'T1', 'T2', 'T3', 'T4'], pedir0: true, fx: ['', '', '', '', ''],
      fxF: ['Respecto a 12', 'min(13 × días × 8 / 0,09, necesario)', 'Lo que falta en T3 tras las HE de T3 (T2) y máx. 3 % (T3)', 'Inicial + producción − previsión', '(Capacidad − producción) × 0,09'],
      filas: [['Variación de plantilla', 1, 0, 0, 0], ['Producción regular', 67022, 70489, 40444, 55000], ['Horas extra (uds)', 0, 831, 1213, 0], ['Inventario final', 2022, 28342, 0, 0], ['Horas ociosas', 0, 0, 0, 666]],
      e: 'En T3 faltan 70.000 − 40.444 − 27.511 = 2.045 uds. Las HE de T3 llegan a 3 % × 3.640 h / 0,09 = 1.213; el resto (831) se hace en HE en T2 y se inventaría (2,67 € < 3 € de subcontratar).' },
    { tipo: 'tabla', c: 'Costes del plan (€)', cab: ['Concepto', 'T1', 'T2', 'T3', 'T4'], pedir0: true, fx: ['', '', '', '', ''],
      fxF: ['Variación × 1.000', 'Horas regulares usadas × 6', 'Uds HE × 0,09 × 9', 'Horas ociosas × 7', 'Inventario × 0,1', 'Suma'],
      filas: [['Variación de plantilla', 1000, 0, 0, 0], ['Producción regular', 36192, 38064, 21840, 29700], ['Horas extra', 0, 673, 983, 0], ['Horas ociosas', 0, 0, 0, 4662], ['Inventario', 202, 2834, 0, 0], ['Total trimestre', 37394, 41571, 22823, 34362]],
      e: 'Coste total = 136.150 €. Como en la solución oficial, la materia prima no se incluye (es igual en todas las alternativas internas).' },
  ] },
],
});
