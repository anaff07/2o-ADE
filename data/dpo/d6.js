DPO.temas.push({
n: 6, id: 'd6', listo: true, tex: 'tinta', tol: 0.01,
titulo: 'Gestión de inventarios',
sub: 'Demanda independiente: tipos de stock, ABC, costes y nivel de servicio, lote económico y punto de pedido, stock de seguridad y revisión periódica',
formulas: [],

explicacion: [
{ t: '1. Conceptos generales', html: `
<p>El <b>inventario</b> es el conjunto de mercancías o productos almacenados en espera de su venta o uso. Según APICS, son los stocks usados en <b>producción</b> (materias primas y trabajo en curso), <b>actividades de apoyo</b> (suministros de mantenimiento, reparación y operaciones) y <b>servicio al cliente</b> (producto terminado y repuestos).</p>
<p>Es un área básica: menos inventario supone <b>menor circulante</b>, menos espacio y mejores flujos. Pero los inventarios tienen problemas: necesitan <b>financiación</b>, ocupan <b>espacio</b>, requieren <b>manipulación</b>, se <b>deterioran</b>, se quedan <b>obsoletos</b>, pueden ser <b>robados</b> o perderse. Además, con frecuencia <b>esconden una mala gestión</b>: previsiones defectuosas, planificación inadecuada de compras, producción o distribución.</p>
<p>Tener el material correcto en el momento y lugar adecuados permite alcanzar <b>servicio al cliente, productividad y rentabilidad</b>.</p>
<h4>Motivos para su existencia</h4>
<ul><li>Aprovisionamiento variable frente a demanda estable.</li><li>Variación y estacionalidad de la demanda.</li><li>Restricciones económicas (lotes, descuentos).</li><li>Motivos financieros o especulativos.</li><li>Protección contra irregularidades.</li><li>Regulación de la producción.</li></ul>
<h4>Decisiones</h4>
<p><b>Qué</b> comprar, <b>cuánto</b> comprar, <b>cuándo</b> se necesita, <b>cuándo</b> comprar y <b>cómo y dónde</b> almacenarlo.</p>
<h4>Tipos de stock</h4>
<ul><li><b>De ciclo:</b> depende de la frecuencia y la cantidad de los pedidos (en promedio, Q/2).</li>
<li><b>De seguridad:</b> protege frente a la variabilidad de la demanda y del plazo.</li>
<li><b>De anticipación:</b> se acumula antes de picos de demanda (estacionalidad, promociones).</li>
<li><b>En tránsito:</b> pedido pero aún no recibido.</li></ul>` },

{ t: '2. Análisis ABC (regla 80-20)', html: `
<p>Se basa en la <b>regla de Pareto</b>: el estado de un sistema complejo lo determina un número reducido de causas. Se clasifican los artículos por su <b>importancia relativa</b> (consumo valorado, ventas, existencias, criticidad) y se consideran también el plazo de reposición, la escasez, la caducidad, el coste de rotura y los cambios de ingeniería.</p>
<p>Distribución típica: los artículos <b>A</b> (≈ 20 % de las referencias) suponen ≈ 80 % del valor; los <b>B</b> (≈ 30 %), ≈ 15 %; los <b>C</b> (≈ 50 %), ≈ 5 %.</p>
<p><b>Objetivo:</b> aplicar estrategias de control, objetivos de servicio y políticas distintas a cada clase (control estricto para A, más relajado para C).</p>` },

{ t: '3. Objetivos: costes y nivel de servicio', html: `
<p>La gestión de inventarios busca <b>minimizar el coste</b> y <b>maximizar el nivel de servicio</b>, decidiendo <b>cuándo y cuánto pedir</b>.</p>
<h4>Costes</h4>
<ul><li><b>Coste de preparación (lanzamiento, emisión, CL o Ce):</b> por cada orden de compra (redactar, especificar, registrar, seguir la orden, facturas, pago) o de fabricación (montar utillajes y moldes, ajustar la máquina, verificar las primeras unidades, desmontar y limpiar).</li>
<li><b>Coste de almacenamiento (k·Cu o Ca):</b> coste de oportunidad del capital, deterioro, robo, obsolescencia y seguros, manipulación, espacio y registro de movimientos.</li>
<li><b>Coste de rotura de stock:</b> difícil de valorar.</li></ul>
<h4>Nivel de servicio</h4>
<ul><li><b>Nivel de servicio de ciclo:</b> probabilidad de <b>no</b> agotar el stock durante el plazo de aprovisionamiento. Con este criterio se calcula el stock de seguridad (95 % → z = 1,65).</li>
<li><b>Tasa de llenado:</b> % de unidades servidas directamente desde el inventario durante el plazo. Reconoce las diferencias de cantidad entre pedidos, pero no considera el retraso ni su valor económico.</li></ul>` },

{ t: '4. Modelos y conceptos básicos', html: `
<ul><li><b>Cantidad fija:</b> cada orden pide una cantidad establecida a priori. Su variante óptima es el <b>lote económico (EOQ)</b>.</li>
<li><b>Cantidad variable:</b> la cantidad se calcula en el momento de lanzar la orden.</li>
<li><b>Punto de pedido:</b> se lanza una orden cuando las existencias bajan de un nivel. Requiere conocer el inventario <b>continuamente</b> (revisión continua).</li>
<li><b>Revisión periódica:</b> el inventario se revisa cada periodo fijo y se pide hasta un nivel máximo.</li>
<li><b>Métodos híbridos:</b> por ejemplo, revisión semanal pero con pedido urgente si baja de un nivel.</li></ul>
<div class="tbl"><table><thead><tr><th>Concepto</th><th>Significado</th></tr></thead><tbody>
<tr><td><b>PA</b></td><td>Plazo de aprovisionamiento: desde que se pide hasta que está disponible</td></tr>
<tr><td><b>PR</b></td><td>Periodo de revisión: tiempo entre dos revisiones</td></tr>
<tr><td><b>PPr</b></td><td>Periodo de previsión: unidad temporal de los datos</td></tr>
<tr><td><b>CL</b></td><td>Coste de lanzar un pedido u orden de fabricación</td></tr>
<tr><td><b>Cu</b></td><td>Coste de adquirir una unidad</td></tr>
<tr><td><b>k</b></td><td>Coste de almacenar 1 € durante el periodo (tanto por uno)</td></tr>
<tr><td><b>H</b></td><td>Horizonte: periodos de previsión considerados</td></tr></tbody></table></div>` },

{ t: '5. Lote económico y punto de pedido', html: `
<h4>Hipótesis</h4>
<p>Plazo de aprovisionamiento constante y conocido, demanda conocida y relativamente constante, costes constantes y conocidos, recepción instantánea. Rara vez se cumplen estrictamente, pero el modelo es útil porque a veces casi se cumplen, porque el resultado es <b>poco sensible</b> a los cambios de los datos y porque ayuda a modelar casos más complejos.</p>
<h4>Coste total</h4>
<p style="font-family:var(--mono)">CT(Q) = (D / Q) · CL + (Q / 2) · k · Cu</p>
<p>(coste de lanzamiento + coste de almacenamiento por periodo, normalmente un año). El mínimo se da cuando ambos costes se igualan:</p>
<p style="font-family:var(--mono)">Q* = √(2 · D · CL / (k · Cu))</p>
<p>La curva de costes es muy plana: <b>aumentar el lote un 10 % solo sube el coste total un 0,45 %</b>.</p>
<h4>Punto de pedido (cuándo)</h4>
<p>Con demanda estable y PA constante: <b>PP = d · PA</b>. Ejemplo: demanda 10 uds/semana y PA = 3 semanas → PP = 30 uds. Si la demanda varía, se adelanta o retrasa el momento del pedido; si durante el PA la demanda es mayor de lo previsto, <b>rotura de stock</b>.</p>
<h4>Stock de seguridad</h4>
<p>Sin stock de seguridad, el punto de pedido provoca roturas en el <b>50 %</b> de los ciclos. El SS permite alcanzar el servicio deseado con el menor inventario. Depende de la <b>variabilidad de la demanda</b> (desviación típica σ), del <b>servicio deseado</b> (z) y del <b>plazo de aprovisionamiento</b>.</p>
<p style="font-family:var(--mono)">SS = z · σ · √(PA / periodo de previsión) &nbsp;&nbsp; PP = d · PA + SS</p>
<p>La raíz sale de que <b>la varianza de una suma de demandas independientes es la suma de varianzas</b>: dos periodos tienen σ·√2. Por lo mismo, al <b>agregar</b> varias fuentes: σ<sub>total</sub> = √(Σ σ<sub>i</sub>²), y n fuentes iguales dan √n · σ.</p>
<div class="note">PA, PR y σ deben estar en la <b>misma unidad de tiempo</b>. Si σ es diaria y PA está en días, √PA; si σ es quincenal y PA = 1 semana, PA = 0,5 quincenas.</div>
<h4>Inventario medio y máximo</h4>
<p style="font-family:var(--mono)">Imed = Q*/2 + SS &nbsp;&nbsp; Imax = Q* + SS</p>
<p>CT = (D/Q)·CL + Imed · k·Cu (con stock de seguridad, el coste de almacenar se calcula sobre el inventario medio).</p>` },

{ t: '6. Revisión periódica', html: `
<p>Apropiada si la demanda es independiente y: es difícil o caro registrar las salidas de forma continua; se agrupan varias referencias de un mismo proveedor (un solo pedido reduce el coste de preparación); los artículos son <b>perecederos</b>; o se ahorra enviando camiones completos o usando toda la capacidad.</p>
<p>Se revisan las existencias a intervalos fijos y se pide <b>hasta un nivel máximo</b>, suma de la demanda prevista durante el PA, la demanda entre dos revisiones y el stock de seguridad.</p>
<h4>Periodo de revisión (cuándo)</h4>
<p style="font-family:var(--mono)">T* = √(2 · CL · H / (h · d))</p>
<p>No es lógico revisar cada 2,34 días: se usa <b>T = 2<sup>n</sup> · TB</b> (TB = periodo base, por ejemplo una semana), con el entero n más pequeño que cumpla T*/√2 ≤ 2<sup>n</sup>·TB. Ejemplo de las diapositivas: T* = √(2·800·52 / (0,57·1.200)) = 11,02 semanas; T*/√2 = 7,79 → n = 3 → <b>PR = 8 semanas</b>.</p>
<h4>Nivel máximo (cuánto)</h4>
<p style="font-family:var(--mono)">Nmax = d · (PA + PR) + SS &nbsp;&nbsp; SS = z · σ · √(PA + PR)</p>
<p>El SS debe cubrir la variabilidad no solo durante el PA sino también durante el periodo entre revisiones. En cada revisión se pide Nmax − existencias.</p>
<h4>Inventario medio</h4>
<p style="font-family:var(--mono)">Imed = ((SS + d·PR) + SS) / 2 = SS + d·PR/2</p>
<p>CT = (nº de revisiones/pedidos) · CL + Imed · Ca.</p>` },
],

esquema: {
intro: `<p>Problemas de examen con <b>varios niveles o sistemas</b> que hay que identificar y calcular: estantería con reposición a horas fijas (revisión periódica), almacén con punto de pedido y EOQ, centro logístico con demanda agregada, o comparar el sistema actual con uno informatizado y ver cuándo se amortiza.</p>`,
registros: ['Identificar el modelo (punto de pedido o revisión periódica)', 'EOQ, punto de pedido, SS, Imed y CT', 'Revisión periódica: SS, Nmax, Imed, CT y periodo de revisión', 'Agregar demandas y desviaciones', 'Comparar sistemas y calcular la amortización de una inversión'],
casos: [
{ k: 'A', t: 'Identificar el modelo',
  pasos: ['¿Se repone a <b>horas o días fijos</b> hasta llenar (o se revisa “cada lunes”)? → <b>revisión periódica</b> (Nmax, PR).', '¿Se conoce el inventario <b>en tiempo real</b> y se pide al bajar de un nivel? → <b>punto de pedido</b> (PP, Q*).', '¿Se gestionan varios productos juntos (mismo coste, mismo pedido)? → agrégalos en uno.'] },
{ k: 'B', t: 'Punto de pedido con EOQ',
  pasos: ['Pon todo en las mismas unidades (D en el horizonte del coste de almacenar; σ y PA en la misma unidad de tiempo).', 'Q* = √(2·D·CL / Ca).', 'SS = z·σ·√PA.', 'PP = d·PA + SS.', 'Imed = Q*/2 + SS.', 'CT = (D/Q*)·CL + Imed·Ca.'],
  formulas: [['Lote económico', 'Q* = √(2·D·CL / (k·Cu))'], ['Stock de seguridad', 'SS = z·σ·√PA'], ['Punto de pedido', 'PP = d·PA + SS'], ['Inventario medio', 'Imed = Q/2 + SS'], ['Coste total', 'CT = (D/Q)·CL + Imed·Ca']] },
{ k: 'C', t: 'Revisión periódica',
  pasos: ['Identifica PR (cada cuánto se revisa) y PA, en la unidad de σ.', 'SS = z·σ·√(PA + PR).', 'Nmax = d·(PA + PR) + SS (si hay que instalar estanterías, redondea hacia arriba y divide por la capacidad del módulo).', 'Imed = SS + d·PR/2.', 'CT = (nº de pedidos en el horizonte)·CL + Imed·Ca.', 'Si piden el periodo óptimo: T* = √(2·CL·H/(h·d)) y PR = 2ⁿ·TB.'],
  formulas: [['Stock de seguridad', 'SS = z·σ·√(PA + PR)'], ['Nivel máximo', 'Nmax = d·(PA + PR) + SS'], ['Inventario medio', 'Imed = ((SS + d·PR) + SS)/2'], ['Periodo óptimo', 'T* = √(2·CL·H/(h·d)); PR = 2ⁿ·TB']] },
{ k: 'D', t: 'Agregar demandas',
  pasos: ['Demanda agregada = suma de demandas.', 'Desviación agregada = √(Σ σᵢ²); con n fuentes iguales, √n·σ.', 'Nunca sumes desviaciones típicas directamente.'],
  formulas: [['Desviación agregada', 'σ = √(σ₁² + σ₂² + …)'], ['n fuentes iguales', 'σ = √n · σᵢ']] },
{ k: 'E', t: 'Comparar sistemas y amortizar',
  pasos: ['Calcula el CT anual de cada sistema.', 'Coste acumulado del sistema nuevo = inversión + años × CT nuevo.', 'Coste acumulado del actual = años × CT actual.', 'Es rentable desde el primer año en que el acumulado nuevo es menor.'] },
],
claves: ['SS = z·σ·√PA (punto de pedido) o z·σ·√(PA + PR) (revisión periódica).', 'Imed = Q/2 + SS (punto de pedido); SS + d·PR/2 (revisión periódica).', 'Las varianzas se suman, no las desviaciones: σ = √Σσ².', 'Unidades coherentes: PA y PR en la unidad de la σ.'],
},

test: [
{ q: 'Según APICS, el inventario incluye…', o: ['Solo el producto terminado', 'Materias primas, trabajo en curso, suministros de apoyo, producto terminado y repuestos', 'Solo las materias primas', 'Los activos fijos'], a: 1, e: 'Producción, actividades de apoyo y servicio al cliente.', f: 'Diapositivas T6', k: 'teoria' },
{ q: 'El stock que protege frente a la variabilidad de la demanda es el stock…', o: ['De ciclo', 'De seguridad', 'De anticipación', 'En tránsito'], a: 1, e: 'El de anticipación se acumula antes de picos previstos; el de ciclo depende del tamaño del pedido.', f: 'Diapositivas T6', k: 'teoria' },
{ q: 'El análisis ABC se basa en…', o: ['La ley de Little', 'La regla de Pareto (80-20)', 'El lote económico', 'La distribución normal'], a: 1, e: 'Pocos artículos concentran la mayor parte del valor.', f: 'Diapositivas T6', k: 'teoria' },
{ q: 'Montar moldes, ajustar la máquina y verificar las primeras unidades son costes de…', o: ['Almacenamiento', 'Preparación', 'Rotura', 'Oportunidad'], a: 1, e: 'Costes de preparación de una orden de fabricación.', f: 'Diapositivas T6', k: 'teoria' },
{ q: '¿Cuál es un coste de almacenamiento?', o: ['Redactar la orden de compra', 'El coste de oportunidad del capital inmovilizado', 'Ajustar la maquinaria', 'Registrar la factura'], a: 1, e: 'Almacenamiento: oportunidad del capital, deterioro, robo, obsolescencia, seguros, manipulación, espacio.', f: 'Diapositivas T6', k: 'teoria' },
{ q: 'El nivel de servicio de ciclo se refiere a…', o: ['El % de unidades servidas desde stock', 'La probabilidad de no agotar el stock durante el plazo de aprovisionamiento', 'El tiempo de entrega', 'El coste de rotura'], a: 1, e: 'Con él se calcula el SS. La tasa de llenado es el % de unidades servidas.', f: 'Diapositivas T6', k: 'teoria' },
{ q: 'El modelo de punto de pedido requiere…', o: ['Revisar cada semana', 'Conocer el status del inventario continuamente', 'Demanda dependiente', 'Que no haya stock de seguridad'], a: 1, e: 'Es un sistema de revisión continua.', f: 'Diapositivas T6', k: 'teoria' },
{ q: 'Si se aumenta el lote un 10 % sobre el EOQ, el coste total sube aproximadamente…', o: ['10 %', '5 %', '0,45 %', '20 %'], a: 2, e: 'La curva de costes es muy plana alrededor del óptimo.', f: 'Diapositivas T6', k: 'teoria' },
{ q: 'Sin stock de seguridad, el modelo de punto de pedido provoca roturas en…', o: ['El 5 % de los ciclos', 'El 50 % de los ciclos', 'Ningún ciclo', 'El 95 % de los ciclos'], a: 1, e: 'Por simetría de la normal, la mitad de las veces la demanda supera la media.', f: 'Diapositivas T6', k: 'teoria' },
{ q: 'La desviación típica de la demanda de 10 tiendas iguales e independientes (σ cada una) es…', o: ['10σ', '√10 · σ', 'σ / 10', 'σ'], a: 1, e: 'Las varianzas se suman: √(10σ²) = √10·σ.', f: 'Diapositivas T6 · Examen 08/01/2026', k: 'teoria' },
{ q: 'En revisión periódica, el stock de seguridad debe cubrir la variabilidad durante…', o: ['Solo el PA', 'Solo el PR', 'PA + PR', 'Un año'], a: 2, e: 'SS = z·σ·√(PA + PR).', f: 'Diapositivas T6', k: 'teoria' },
{ q: 'El nivel máximo en revisión periódica es…', o: ['Nmax = Q* + SS', 'Nmax = d·(PA + PR) + SS', 'Nmax = d·PA', 'Nmax = SS / 2'], a: 1, e: 'Demanda durante el PA y entre revisiones más el SS.', f: 'Diapositivas T6', k: 'teoria' },
{ q: '¿Qué artículos son candidatos ideales a la revisión periódica?', o: ['Los de demanda dependiente', 'Los perecederos', 'Los de clase A con revisión continua barata', 'Los de un solo uso'], a: 1, e: 'También cuando se agrupan pedidos a un proveedor o se llenan camiones.', f: 'Diapositivas T6', k: 'teoria' },
{ q: 'El periodo de revisión se redondea a…', o: ['Un número entero de días', 'T = 2ⁿ · TB', 'El PA', 'Q*/d'], a: 1, e: 'Potencias de 2 del periodo base.', f: 'Diapositivas T6', k: 'teoria' },
{ q: 'El inventario medio con EOQ y stock de seguridad es…', o: ['Q/2', 'Q/2 + SS', 'Q + SS', 'Q + 2SS'], a: 1, e: 'Imed = Q/2 + SS; Imax = Q + SS.', f: 'Diapositivas T6', k: 'teoria' },
{ q: 'Un motivo para la existencia de inventarios es…', o: ['Reducir el circulante', 'La variación y estacionalidad de la demanda', 'Evitar la financiación', 'Eliminar los costes de almacén'], a: 1, e: 'Otros: aprovisionamiento variable, restricciones económicas, especulación, protección, regulación.', f: 'Diapositivas T6', k: 'teoria' },
],

ejercicios: [
{ id: 'd6e1', t: 'Calendarios de adviento: tres niveles de stock', f: 'Examen 08/01/2026 · problema 2',
  enun: `<p>Campaña de <b>60 días</b>. Tres niveles: (i) estantería del supermercado, (ii) almacén del supermercado y (iii) centro logístico. Nivel de servicio 95 % (z = 1,65).</p>
<ul><li><b>Estantería:</b> módulos de 5 baldas × 8 calendarios. Abre de 9:00 a 21:00. Se repone a las 9:00 y a las 15:00 hasta la capacidad máxima; la reposición tarda media hora. Empleado: 12 €/h. Demanda 18 uds/hora; σ diaria = 35. Coste de mantener: 0,5 €/ud y año.</li>
<li><b>Almacén del supermercado:</b> pide al centro logístico cuando el stock cae de un nivel. PA = 2 días; emisión 10 €/pedido; mantener 0,35 €/ud y año.</li>
<li><b>Centro logístico:</b> abastece a 10 supermercados iguales; revisa cada 2 días; PA del proveedor 5 días; emisión 12 €; mantener 0,1 €/ud y año.</li></ul>
<p>Modelo de cada nivel, módulos de estantería, SS del almacén, demanda y σ del centro logístico y coste total.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'Modelos', q: '¿Qué modelo sigue cada nivel (estantería / almacén / centro logístico)?', o: ['Punto de pedido / revisión periódica / punto de pedido', 'Revisión periódica / punto de pedido con EOQ / revisión periódica', 'Revisión periódica en los tres', 'Punto de pedido en los tres'], a: 1, e: 'Estantería: se repone a horas fijas hasta el máximo. Almacén: pide al bajar de un nivel (PP y Q*). Centro logístico: revisa cada 2 días.' },
    { tipo: 'tabla', c: 'Nivel 1 · Estantería (en días)', cab: ['Magnitud', 'Valor'], pedir0: true, fx: ['', ''],
      fxF: ['18 × 12 h', '6 h / 12 h de apertura', '0,5 h / 12 h', '1,65 × 35 × √(PR + PA)', 'd × (PR + PA) + SS', '⌈Nmax⌉ / 40, hacia arriba'],
      filas: [['d (uds/día)', 216], ['PR (días)', 0.5], ['PA (días)', 0.0417], ['SS1', 42.5], ['Nmax1', 159.5], ['Módulos', 4]],
      e: 'Nmax ≈ 160 uds; cada módulo admite 5 × 8 = 40 → 4 módulos.' },
    { tipo: 'tabla', c: 'Nivel 2 · Almacén del supermercado', cab: ['Magnitud', 'Valor'], pedir0: true, fx: ['', ''],
      fxF: ['1,65 × 35 × √2', '216 × 60', '√(2 × 10 × D / 0,35)', '216 × 2 + SS2', 'Q/2 + SS2', '(D/Q) × 10 + Imed × 0,35'],
      filas: [['SS2', 81.67], ['D campaña', 12960], ['Q*', 861], ['PP', 513.67], ['Imed2', 512.17], ['CT2 (€)', 329.78]] },
    { tipo: 'tabla', c: 'Nivel 3 · Centro logístico', cab: ['Magnitud', 'Valor'], pedir0: true, fx: ['', ''],
      fxF: ['10 × 18 × 12', '√10 × 35', '1,65 × σ3 × √(2 + 5)', 'SS3 + d3 × 2 / 2', 'd3 × 7 + SS3', '(60/2) × 12 + Imed3 × 0,1'],
      filas: [['d3 (uds/día)', 2160], ['σ3 (uds/día)', 110.68], ['SS3', 483.17], ['Imed3', 2643.17], ['Nmax3', 15603.17], ['CT3 (€)', 624.32]],
      e: 'La solución oficial redondea SS3 a 484 y obtiene Imed3 = 2.644, Nmax3 = 15.604 y CT3 = 624,4 €; también se dan por buenas.' },
    { tipo: 'tabla', c: 'Coste de la estantería y coste total', cab: ['Magnitud', 'Valor'], pedir0: true, fx: ['', ''], tol: 0.5,
      fxF: ['0,5 h × 12 €/h', '2 al día × 60 días', 'SS1 + d × PR / 2', 'Reposiciones × 6 + Imed1 × 0,5', 'CT1 + CT2 + CT3'],
      filas: [['Coste por reposición (€)', 6], ['Reposiciones en la campaña', 120], ['Imed1', 96.5], ['CT1 (€)', 768.25], ['Coste total del sistema (€)', 1722.35]],
      e: 'La solución oficial redondea Imed1 a 97 y da CT1 = 768,5 € y un total de 1.722,68 €.' },
  ] },
{ id: 'd6e2', t: 'Librería de la UPV: sistema actual o informatizado', f: 'Examen 30/01/2026 · problema 3',
  enun: `<p>La librería abastece a tres campus. Revisa el inventario <b>cada lunes</b> y el distribuidor tarda <b>una semana</b>. Propuesta: un sistema informatizado en tiempo real que pide automáticamente. Emisión actual: 80 €, que bajaría un <b>90 %</b> con el sistema. Almacenar: 0,60 €/libro y año. Servicio 95 % (z = 1,65). Año = 52 semanas.</p>
<div class="tbl"><table><thead><tr><th>Campus</th><th>Demanda quincenal</th><th>σ quincenal</th></tr></thead><tbody><tr><td>Vera</td><td>350</td><td>80</td></tr><tr><td>Alcoy</td><td>75</td><td>12</td></tr><tr><td>Gandía</td><td>25</td><td>5</td></tr></tbody></table></div>
<p>SS y coste de cada sistema y año a partir del cual compensa un sistema de 7.000 €.</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Demanda y desviación agregadas', cab: ['Campus', 'd', 'σ', 'σ²'], pedir0: true, dado: [0, 1, 2], fx: ['', '', '', 'σ × σ'],
      fxF: ['', '', '', 'Σd · √Σσ² · Σσ²'],
      filas: [['Vera', 350, 80, 6400], ['Alcoy', 75, 12, 144], ['Gandía', 25, 5, 25], ['Total', 450, 81.05, 6569]],
      e: 'σ = √6.569 = 81,05 ≈ 81 (la solución oficial usa 81).' },
    { tipo: 'eleccion', c: 'Modelos', q: '¿Qué modelo es cada sistema (actual / informatizado)?', o: ['Punto de pedido / revisión periódica', 'Revisión periódica / punto de pedido', 'Revisión periódica en ambos', 'Punto de pedido en ambos'], a: 1, e: 'Actual: revisión cada lunes. Informatizado: conoce el stock en tiempo real y pide al llegar al punto de pedido.' },
    { tipo: 'tabla', c: 'Sistema actual (en quincenas)', cab: ['Magnitud', 'Valor'], pedir0: true, fx: ['', ''], tol: 0.5,
      fxF: ['1 semana', '1 semana', '1,65 × 81 × √(PR + PA), hacia arriba', 'd × (PA + PR) + SS1', '((SS1 + d·PR) + SS1) / 2', '52 × 80 + Imed1 × 0,6'],
      filas: [['PR (quincenas)', 0.5], ['PA (quincenas)', 0.5], ['SS1', 134], ['Nmax', 584], ['Imed1', 247], ['CT1 (€/año)', 4308.2]] },
    { tipo: 'tabla', c: 'Sistema informatizado', cab: ['Magnitud', 'Valor'], pedir0: true, fx: ['', ''], tol: 0.5,
      fxF: ['80 × (1 − 0,9)', '450 × 26 quincenas', '√(2 × 8 × D / 0,6)', '1,65 × 81 × √0,5, hacia arriba', '450 × 0,5 + SS2', 'Q/2 + SS2', '(D/Q) × 8 + Imed2 × 0,6'],
      filas: [['Ce (€)', 8], ['D anual', 11700], ['Q*', 559], ['SS2', 95], ['PP', 320], ['Imed2', 374], ['CT2 (€/año)', 391.88]],
      e: 'Ojo: el EOQ se calcula con el coste de emisión ya reducido (8 €).' },
    { tipo: 'tabla', c: 'Coste acumulado', cab: ['Año', 'Sistema actual', 'Informatizado'], pedir0: true, tol: 0.5,
      fx: ['', 'Años × CT1', '7.000 + años × CT2'],
      filas: [['Año 1', 4308.2, 7391.88], ['Año 2', 8616.4, 7783.76]] },
    { tipo: 'eleccion', c: 'Rentabilidad', q: '¿Desde cuándo es rentable el sistema informatizado?', o: ['Desde el primer año', 'A partir del segundo año', 'A partir del quinto año', 'Nunca'], a: 1, e: 'En el año 1 cuesta 7.391,88 € frente a 4.308,2 €; en el acumulado del año 2 ya es más barato (7.783,76 € frente a 8.616,4 €).' },
  ] },
{ id: 'd6e3', t: 'Lote económico y punto de pedido paso a paso', f: 'Ejercicio de práctica (datos del ejemplo de las diapositivas)',
  enun: `<p>Demanda 10 uds/semana (52 semanas/año), σ semanal = 4, PA = 3 semanas, CL = 50 €, Cu = 13 €, k = 0,2 (por año). Servicio 95 % (z = 1,65).</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Cálculos', cab: ['Magnitud', 'Valor'], pedir0: true, fx: ['', ''],
      fxF: ['10 × 52', '√(2 × D × CL / (k × Cu))', 'd × PA (sin SS)', '1,65 × 4 × √3', 'd × PA + SS', 'Q*/2 + SS', '(D/Q*) × CL', 'Imed × k × Cu', 'Lanzamiento + almacenamiento'],
      filas: [['D anual', 520], ['Q*', 141.42], ['PP sin SS', 30], ['SS', 11.43], ['PP con SS', 41.43], ['Imed', 82.14], ['Coste de lanzamiento (€)', 183.85], ['Coste de almacenamiento (€)', 213.57], ['CT (€/año)', 397.42]],
      e: 'Sin SS el coste de lanzamiento y el de almacenar serían iguales en el óptimo (183,85 € cada uno); el SS añade 11,43 × 2,6 = 29,72 €.' },
  ] },
{ id: 'd6e4', t: 'Periodo de revisión óptimo', f: 'Ejemplo de las diapositivas',
  enun: `<p>CL = 800 €, H = 52 semanas, h = 0,57 (coste de mantener una unidad), d = 1.200 uds por periodo, TB = 1 semana. Calcula el periodo de revisión.</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Periodo de revisión', cab: ['Magnitud', 'Valor'], pedir0: true, fx: ['', ''], tol: 0.05,
      fxF: ['√(2 × 800 × 52 / (0,57 × 1.200))', 'T* / √2', 'Menor n con 2ⁿ ≥ T*/√2', '2ⁿ × TB'],
      filas: [['T* (semanas)', 11.02], ['T* / √2', 7.79], ['n', 3], ['PR (semanas)', 8]] },
  ] },
],
});
