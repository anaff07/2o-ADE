CFS.temas.push({
n: 5, id: 't5', listo: true, tex: 'cromo',
titulo: 'Inmovilizado',
sub: 'Material, intangible, inversiones inmobiliarias, en curso, amortizaciones y deterioros',
formulas: ['(Valor amortizable − VR) / vida útil', 'Cuota anual × meses/12', 'Coste final / (1 + i)^n', 'Provisión anterior × i', 'Precio de adquisición − amortización acumulada', 'Valor contable − importe recuperable', 'Máx. (VR − costes de venta ; valor en uso)', 'Σ Flujo / (1 + i)^t', 'VNC / vida útil restante', 'Mín. (IR ; VNC sin deterioro) − VNC'],

explicacion: [
{ t: '1. Introducción y normativa', html: `
<p>El inmovilizado está en el <b>grupo 2</b> del PGC (activo no corriente):</p>
<div class="tbl"><table><thead><tr><th>Subgrupo</th><th>Contenido</th><th>NRV</th></tr></thead><tbody>
<tr><td>20</td><td>Inmovilizado intangible</td><td>5ª y 6ª</td></tr>
<tr><td>21</td><td>Inmovilizado material</td><td>2ª y 3ª</td></tr>
<tr><td>22</td><td>Inversiones inmobiliarias</td><td>4ª</td></tr>
<tr><td>23</td><td>Inmovilizaciones materiales en curso</td><td>2ª</td></tr>
<tr><td>24 a 26</td><td>Inversiones financieras y fianzas a l/p</td><td>9ª</td></tr>
<tr><td>28</td><td>Amortización acumulada (correctora)</td><td></td></tr>
<tr><td>29</td><td>Deterioro de valor de activos no corrientes (correctora)</td><td></td></tr>
<tr><td>58</td><td>Activos no corrientes mantenidos para la venta</td><td>7ª</td></tr></tbody></table></div>
<p>Las cuentas de activo (20 a 26) se <b>cargan</b> por la entrada de bienes y derechos y se <b>abonan</b> por su salida. Las correctoras (28 y 29) se <b>abonan</b> por la dotación y se <b>cargan</b> al disminuir o dar de baja el elemento.</p>
<h4>Resoluciones del ICAC aplicables</h4>
<ul><li>RICAC de <b>1 de marzo de 2013</b>: inmovilizado material e inversiones inmobiliarias.</li>
<li>RICAC de <b>28 de mayo de 2013</b>: inmovilizado intangible.</li>
<li>RICAC de <b>18 de septiembre de 2013</b>: deterioro del valor de los activos.</li>
<li>RICAC de <b>14 de abril de 2015</b>: coste de producción.</li>
<li><b>RD 602/2016</b>, que modificó el PGC (entre otras cosas, el fondo de comercio).</li></ul>` },

{ t: '2. Inmovilizado material', html: `
<p>Elementos <b>tangibles</b>, muebles o inmuebles, de carácter permanente, salvo los que deban ir a otros subgrupos (sobre todo el 22).</p>
<h4>Valoración inicial (NRV 2ª)</h4>
<p>Al <b>precio de adquisición</b> o al <b>coste de producción</b>.</p>
<ul><li><b>Precio de adquisición</b>: importe facturado <b>menos descuentos</b>, más todos los gastos adicionales directamente relacionados hasta la <b>puesta en condiciones de funcionamiento</b>: explanación y derribo, transporte, aranceles, seguros, instalación, montaje…</li>
<li><b>Coste de producción</b>: materias primas y consumibles + costes directos + la parte razonable de los indirectos del período de fabricación.</li>
<li>Los <b>impuestos indirectos</b> solo se incluyen si <b>no son recuperables</b> de Hacienda.</li>
<li>Se incluye el <b>valor actual de los costes de desmantelamiento</b> o rehabilitación, con contrapartida en una provisión (143).</li>
<li>En inmovilizados que necesitan <b>más de un año</b> para estar en condiciones de uso, se incluyen los <b>gastos financieros</b> devengados antes de la puesta en funcionamiento.</li></ul>
<h4>Valoración posterior</h4>
<p>Precio de adquisición o coste de producción <b>− amortización acumulada (28) − deterioro acumulado (29)</b>.</p>
<h4>Cuentas del subgrupo 21</h4>
<ul><li><b>210 Terrenos</b>: incluye cierres, movimientos de tierra, drenajes, demoliciones, inspección y planos previos. <b>No se amortizan</b> (vida ilimitada), salvo los costes de rehabilitación.</li>
<li><b>211 Construcciones</b>: incluye tasas y honorarios de proyecto y dirección de obra.</li>
<li><b>212 Instalaciones técnicas</b>, <b>213 Maquinaria</b> (incluye el transporte interno), <b>215 Otras instalaciones</b>, <b>216 Mobiliario</b>, <b>217 Equipos para procesos de información</b>, <b>218 Elementos de transporte</b>, <b>219 Otro inmovilizado</b>.</li>
<li><b>214 Utillaje</b>: si se usa menos de un año, es gasto. Si más, se recomienda la <b>regularización anual</b> por recuento físico: la baja por demérito se carga a <b>(659) Otras pérdidas en gestión corriente</b>. Los <b>moldes</b> para fabricaciones en serie son inmovilizado; los de fabricaciones aisladas por encargo son gasto.</li></ul>
<h4>Ejemplo: compra de un camión</h4>
<p>Factura de 68.000 € − descuento de 3.000 € + impuesto de matriculación de 7.800 € + rotulación de 2.500 € = <b>75.300 €</b> en (218). IVA: (68.000 − 3.000 + 2.500) × 21 % = 14.175 € (la matriculación no lleva IVA). El seguro anual (1.900 €) es gasto (625) y se periodifica al cierre.</p>
<h4>Desmantelamiento</h4>
<p>Instalación de 1.250.000 € con 9 años de vida útil y desmantelamiento con un valor actual de 100.000 €: se activan 1.350.000 € en (212) y se dotan 100.000 € en (143). Amortización anual: 1.350.000 / 9 = 150.000 €. Cada cierre se actualiza la provisión: (660) a (143) por 100.000 × 5 % = 5.000 € el primer año, 105.000 × 5 % = 5.250 € el segundo…</p>
<h4>Construcción propia</h4>
<p>Los gastos se registran en el grupo 6 y, al cierre, se activan: (21x) a <b>(731)</b> Trabajos realizados para el inmovilizado material si está terminado, o (23x) a <b>(733)</b> si sigue en curso.</p>
<h4>Amortización por componentes</h4>
<p>Cada parte con un coste significativo y una vida útil distinta se amortiza por separado. Instalación frigorífica de 10.000 €: cámaras (60 %, 20 años) y compresores (40 %, 10 años). Cuota: 6.000/20 + 4.000/10 = <b>700 €</b>.</p>
<h4>Renovación, ampliación o mejora (NRV 3ª)</h4>
<p>Se activa como mayor valor si aumenta la <b>capacidad</b>, la <b>productividad</b> o alarga la <b>vida útil</b>, y se da de baja el valor contable de lo sustituido. Ejemplo: renovación de 2.500 € que sustituye componentes de 1.500 € amortizados en 1.200 €, vendidos por 200 € con 50 € de gastos: pérdida (671) de 150 €.</p>` },

{ t: '3. Inmovilizado intangible', html: `
<p>Activos <b>no monetarios sin apariencia física</b> susceptibles de valoración económica, y los anticipos a sus proveedores (subgrupo 20).</p>
<h4>Reconocimiento (NRV 5ª)</h4>
<p>Debe ser <b>identificable</b>: <b>separable</b> (se puede vender, ceder, arrendar…) o surgir de <b>derechos legales o contractuales</b>. No se reconocen los gastos de establecimiento, las marcas, las listas de clientes ni partidas similares <b>generadas internamente</b>.</p>
<p>Son de <b>vida útil definida</b> y se amortizan. Si la vida útil no se puede estimar con fiabilidad, en <b>10 años</b>. Al menos una vez al año se analiza el deterioro.</p>
<h4>Normas particulares (NRV 6ª)</h4>
<ul><li><b>(200) Investigación y (201) Desarrollo</b>: son gasto del ejercicio, pero <b>pueden activarse</b> si se individualizan por proyectos con coste claro <b>y</b> hay motivos fundados de éxito técnico y rentabilidad económico-comercial. Se amortizan en su vida útil, <b>como máximo 5 años</b>.</li>
<li><b>(203) Propiedad industrial</b>: desarrollo capitalizado al obtener la patente, coste de registro y adquisiciones a terceros. Máximo 10 años.</li>
<li><b>(204) Fondo de comercio</b>: solo si se ha adquirido a <b>título oneroso</b> (precio pagado − patrimonio neto adquirido). Vida útil presunta de <b>10 años</b>, lineal. Su deterioro <b>no revierte</b>.</li>
<li><b>(205) Derechos de traspaso</b>: solo por adquisición onerosa.</li>
<li><b>(206) Aplicaciones informáticas</b>: adquiridas o propias, incluidas las páginas web. No incluye el mantenimiento.</li></ul>
<p>La RICAC de 28/05/2013 regula además los derechos de adquisición de jugadores, de participación en competiciones deportivas y de replantación de viñedos.</p>
<div class="note"><b>Ejemplos.</b> Patente de 11.000 € + inscripción de 500 €: (203) por 11.500 €. Traspaso de un local por 390.000 €: (205).</div>` },

{ t: '4. Inversiones inmobiliarias y 5. Inmovilizado en curso', html: `
<h4>Inversiones inmobiliarias (subgrupo 22, NRV 4ª)</h4>
<p>Inmuebles que se tienen para obtener <b>rentas, plusvalías o ambas</b>, no para usarlos en la actividad ni venderlos en el curso ordinario. Se aplican los criterios del inmovilizado material. Cuentas: (220) terrenos y (221) construcciones; amortización en (682)/(282).</p>
<div class="note"><b>Ejemplo.</b> Edificio de 3.000.000 € + IVA del 10 % no deducible (actividad exenta) para alquilar viviendas, comprado el 01/04/N. Terreno, 20 %. El IVA se suma al coste: 3.300.000 €, de los que 660.000 € van a (220) y 2.640.000 € a (221). Amortización (60 años): 2.640.000 / 60 × 9/12 = 33.000 €.</div>
<h4>Inmovilizaciones materiales en curso (subgrupo 23)</h4>
<p>Trabajos de adaptación, construcción o montaje <b>no terminados</b> antes de la puesta en funcionamiento: 230 a 237, y (239) Anticipos para inmovilizaciones materiales.</p>
<ul><li>Trabajos de <b>otra empresa</b>: (23x) y (472) a (57).</li>
<li>Trabajos <b>propios</b>: primero el gasto (grupo 6) y luego (23x) a <b>(733)</b> (o a 731 si ya ha terminado al cierre).</li>
<li>Al terminar: (21x) o (22x) a (23x).</li></ul>` },

{ t: '6. Amortizaciones', html: `
<p>Pérdida <b>sistemática e irreversible</b> de valor por el uso, en función de la <b>vida útil</b> y del <b>valor residual</b>, desde la puesta en condiciones de funcionamiento. Cuentas: (680)/(280) intangible, (681)/(281) material y (682)/(282) inversiones inmobiliarias.</p>
<p>La vida útil depende del uso y desgaste esperados, la obsolescencia y los límites legales.</p>
<h4>Cambio de estimación frente a error (NRV 22ª)</h4>
<div class="tbl"><table><thead><tr><th></th><th>Cambio de estimación</th><th>Error</th></tr></thead><tbody>
<tr><td>Cuándo</td><td>Nueva información: más o menos uso, nuevo valor residual…</td><td>Se usó un dato equivocado desde el principio</td></tr>
<tr><td>Aplicación</td><td><b>Prospectiva</b>: desde ese momento</td><td><b>Retroactiva</b>: desde el inicio</td></tr>
<tr><td>Cálculo</td><td>Nueva cuota = (VNC − nuevo VR) / vida restante</td><td>Diferencia entre la amortización acumulada correcta y la registrada</td></tr>
<tr><td>Contrapartida</td><td>PyG del ejercicio</td><td><b>Reservas (113)</b>, con su efecto impositivo</td></tr></tbody></table></div>
<div class="note"><b>Ejemplo del tema.</b> Máquina de 38.000 €, 10 % anual, VR 6.000 €: cuota de 3.200 € y VNC de 28.400 € a 31/12/N+2.<br>
a) <b>Estimación</b>: vida de 8 años y VR de 8.400 € → cuota N+3 = (28.400 − 8.400) / 5 = <b>4.000 €</b>.<br>
b) <b>Error</b>: la vida útil era de 8 años → acumulada correcta 4.000 × 3 = 12.000 € frente a 9.600 € registrados: <b>(113) a (281) por 2.400 €</b> y <b>(4740) a (113) por 600 €</b> (25 %).</div>` },

{ t: '7. Deterioros', html: `
<p>Pérdida <b>no sistemática y reversible</b>. Hay deterioro cuando el <b>valor contable supera el importe recuperable</b>, que es el <b>mayor</b> entre:</p>
<ul><li>el <b>valor razonable menos los costes de venta</b>, y</li>
<li>el <b>valor en uso</b>: valor actual de los flujos de efectivo futuros.</li></ul>
<p>Se calcula elemento a elemento o, si no es posible, por <b>unidad generadora de efectivo</b>. Cuentas: (690)/(290), (691)/(291), (692)/(292); reversión a (790), (791), (792).</p>
<p>La <b>reversión</b> tiene como límite el valor contable que tendría el elemento si no se hubiera deteriorado. Tras un deterioro o una reversión, se <b>recalculan las amortizaciones</b> siguientes con el nuevo valor contable.</p>
<div class="note"><b>Ejemplo 5 del tema.</b> Instalación de 550.000 €, 10 años. A 31/12/N+3: VNC = 330.000 €; VR − costes = 350.000 × 0,9 = 315.000 €; valor en uso = 207.314,50 €. IR = 315.000 € → <b>deterioro de 15.000 €</b>. Nueva cuota: 315.000 / 6 = 52.500 €.<br>
b) Si a 31/12/N+5 el IR es 500.000 €: VNC 210.000 €, VNC sin deterioro 220.000 € → reversión limitada a <b>10.000 €</b>; nueva cuota 220.000 / 4 = 55.000 €.<br>
c) Si el IR es 215.000 €: reversión de <b>5.000 €</b> (no actúa el límite); nueva cuota 215.000 / 4 = 53.750 €.</div>` },
],

esquema: {
intro: `<p>Este tema registra la <b>vida del inmovilizado</b>: cómo entra (compra, construcción propia, en curso, con desmantelamiento), cómo pierde valor (amortización sistemática y deterioro reversible), cómo se corrigen los cambios de estimación y los errores, y cómo sale (venta o baja).</p>`,
registros: [
  '<b>Compra</b> por el precio de adquisición (descuentos, gastos hasta el funcionamiento) y <b>anticipos</b> (239)',
  'Inmovilizado <b>en curso</b> y trabajos propios (731/733)',
  '<b>Desmantelamiento</b>: provisión (143) por el valor actual y su actualización (660)',
  '<b>Amortización</b> anual (68x/28x), por componentes y con <b>cambios de estimación</b> o <b>errores</b>',
  '<b>Deterioro</b> y <b>reversión</b> con el importe recuperable',
  '<b>Renovación</b>, <b>baja</b> y venta',
  '<b>Intangibles</b>, <b>inversiones inmobiliarias</b> y utillaje'
],
casos: [
{ k: 'A', t: 'Compra de inmovilizado material',
  tablas: [{ t: 'Precio de adquisición', cab: ['Concepto', 'Fórmula'], filas: [['Precio de adquisición', 'Factura − descuentos + transporte + instalación + montaje + aranceles + seguros hasta el funcionamiento'], ['IVA soportado', '(Base con IVA) × 21% (los impuestos sin IVA, como la matriculación, no suman)'], ['Desmantelamiento', 'Coste final / (1 + i)^n']] }],
  asientos: [
    { t: 'Anticipo', d: [['239', 'Anticipo'], ['472', 'Anticipo × 21%']], h: [['57', 'Anticipo × 1,21']] },
    { t: 'Compra', d: [['21x', 'Precio de adquisición'], ['472', 'Base × 21%']], h: [['239', 'Anticipo aplicado'], ['57', 'Total − anticipo con IVA']] },
  ] },
{ k: 'B', t: 'Inmovilizado en curso y trabajos propios',
  asientos: [
    { t: 'Trabajos de otra empresa', d: [['23x', 'Importe facturado'], ['472', 'Importe × 21%']], h: [['57', 'Importe × 1,21 (− retención si es un profesional)']] },
    { t: 'Activación de los trabajos propios', d: [['23x', 'Coste atribuible']], h: [['731', 'Coste atribuible (733 si sigue en curso al cierre)']] },
    { t: 'Puesta en funcionamiento', d: [['21x', 'Saldo de (23x)']], h: [['23x', 'Saldo de (23x)']] },
  ] },
{ k: 'C', t: 'Desmantelamiento o rehabilitación',
  tablas: [{ t: 'Cuadro de la provisión', cab: ['Columna', 'Fórmula'], filas: [['Provisión inicial', 'Coste final / (1 + i)^n'], ['Gasto financiero (660)', 'Provisión anterior × i'], ['Provisión final', 'Provisión anterior + gasto financiero'], ['Último año', 'La provisión llega al coste final estimado']] }],
  asientos: [
    { t: 'Compra con desmantelamiento', d: [['21x', 'Precio + VA del desmantelamiento'], ['472', 'Precio × 21% (el VA no lleva IVA)']], h: [['57', 'Precio × 1,21'], ['143', 'VA del desmantelamiento']] },
    { t: 'Actualización al cierre', d: [['660', 'Provisión anterior × i']], h: [['143', 'Ídem (5293 en el último año)']] },
    { t: 'Reclasificación a corto (falta un año)', d: [['143', 'Saldo de la provisión']], h: [['5293', 'Saldo de la provisión']] },
    { t: 'Desmantelamiento real', d: [['5293', 'Saldo de la provisión'], ['623', 'Exceso sobre la provisión (si cuesta más)'], ['472', 'Coste real × 21%']], h: [['57', 'Coste + IVA − retención'], ['4751', 'Coste × 15%'], ['795', 'Exceso de provisión (si cuesta menos)']] },
    { t: 'Baja del elemento amortizado', d: [['281', 'Amortización acumulada']], h: [['21x', 'Valor de adquisición']] },
  ] },
{ k: 'D', t: 'Amortización',
  tablas: [{ t: 'Cuadro de amortización', cab: ['Columna', 'Fórmula de cada celda'], filas: [['Base amortizable', 'Valor de adquisición − valor residual'], ['Cuota (68x)', 'Base / vida útil × meses/12 el primer y el último año'], ['Amortización acumulada', 'Acumulada anterior + cuota'], ['Valor neto contable', 'Valor de adquisición − amortización acumulada − deterioro']] }],
  asientos: [
    { t: 'Dotación anual', d: [['681', 'Base / vida útil × meses/12']], h: [['281', 'Ídem']] },
  ] },
{ k: 'E', t: 'Cambio de estimación (prospectivo)',
  tablas: [{ cab: ['Paso', 'Fórmula'], filas: [['VNC al inicio del cambio', 'Valor − amortización acumulada'], ['Nueva cuota', '(VNC − nuevo VR) / vida útil restante']] }],
  asientos: [
    { t: 'Dotación con la nueva cuota', d: [['681', 'Nueva cuota']], h: [['281', 'Nueva cuota']] },
  ] },
{ k: 'F', t: 'Error en la amortización (retroactivo)',
  tablas: [{ cab: ['Paso', 'Fórmula'], filas: [['Acumulada correcta', 'Σ cuotas con la vida útil correcta hasta el 31/12 anterior'], ['Acumulada registrada', 'Σ cuotas registradas'], ['Corrección', 'Correcta − registrada'], ['Efecto impositivo', 'Corrección × tipo del IS']] }],
  asientos: [
    { t: 'Defecto de amortización', d: [['113', 'Correcta − registrada']], h: [['281', 'Ídem']] },
    { t: 'Efecto impositivo del defecto', d: [['4740', 'Corrección × 25%']], h: [['113', 'Ídem']] },
    { t: 'Exceso de amortización', d: [['281', 'Registrada − correcta']], h: [['113', 'Ídem']] },
    { t: 'Efecto impositivo del exceso', d: [['113', 'Corrección × 25%']], h: [['479', 'Ídem']] },
    { t: 'Dotación del año con la cuota correcta', d: [['681', 'Cuota correcta']], h: [['281', 'Cuota correcta']] },
  ] },
{ k: 'G', t: 'Deterioro y reversión',
  tablas: [{ t: 'Cálculo', cab: ['Concepto', 'Fórmula'], filas: [['Valor contable (VNC)', 'Valor − amortización acumulada − deterioro'], ['Valor en uso', 'Σ Flujo_t / (1 + i)^t'], ['Importe recuperable', 'Máx. (VR − costes de venta ; valor en uso)'], ['Deterioro', 'VNC − IR (si es positivo)'], ['Nueva cuota', 'VNC tras el deterioro / vida útil restante'], ['Reversión', 'Mín. (IR ; VNC sin deterioro) − VNC actual'], ['VNC sin deterioro', 'Valor − amortización que se habría dotado sin deterioro']] }],
  asientos: [
    { t: 'Deterioro', d: [['691', 'VNC − IR']], h: [['291', 'VNC − IR']] },
    { t: 'Reversión', d: [['291', 'Mín. (IR ; VNC sin deterioro) − VNC']], h: [['791', 'Ídem']] },
    { t: 'Baja de un elemento deteriorado', d: [['281', 'Amortización acumulada'], ['291', 'Deterioro acumulado'], ['671', 'VNC pendiente (si no hay venta)']], h: [['21x', 'Valor de adquisición']] },
  ] },
{ k: 'H', t: 'Renovación con venta de lo sustituido',
  asientos: [
    { t: 'Venta de los componentes sustituidos', d: [['281', 'Amortización de lo sustituido'], ['57', 'Precio + IVA − gastos'], ['671', 'Pérdida (o 771 al Haber si hay beneficio)'], ['472', 'IVA de los gastos']], h: [['21x', 'Coste de lo sustituido'], ['477', 'Precio × 21%']] },
    { t: 'Compra de los nuevos', d: [['21x', 'Coste de la renovación'], ['472', 'Coste × 21%']], h: [['57', 'Coste × 1,21']] },
  ] },
{ k: 'I', t: 'Intangibles, inversiones inmobiliarias y utillaje',
  asientos: [
    { t: 'Patente o propiedad industrial', d: [['203', 'Precio + registro'], ['472', '× 21%']], h: [['57', 'Total']] },
    { t: 'Amortización del intangible', d: [['680', 'Valor / vida útil (máx. 10 años; I+D máx. 5)']], h: [['280', 'Ídem']] },
    { t: 'Edificio para alquilar (IVA no deducible)', d: [['220', '(Precio + IVA) × % terreno'], ['221', '(Precio + IVA) × % construcción']], h: [['57', 'Precio + IVA']] },
    { t: 'Regularización anual del utillaje', d: [['659', 'Valor de las unidades que faltan']], h: [['214', 'Ídem']] },
  ] },
],
claves: [
  'Precio de adquisición: <b>todo</b> lo necesario hasta el funcionamiento, menos descuentos. El IVA, solo si no es deducible.',
  'Desmantelamiento: VA = Coste / (1 + i)^n, a (143). Cada cierre, (660) a (143). El último año, a (5293). El exceso de provisión va a (795).',
  'Amortiza <b>desde la puesta en funcionamiento</b>, prorrateando por meses.',
  '<b>Estimación</b> → prospectiva, a PyG. <b>Error</b> → retroactivo, a (113) con efecto impositivo (4740 si faltó amortización, 479 si sobró).',
  'IR = <b>máximo</b> (VR − costes ; valor en uso). Deterioro si VNC &gt; IR. Reversión limitada al VNC sin deterioro.',
  'Tras un deterioro o una reversión, <b>recalcula la cuota</b> con el nuevo VNC y la vida restante.'
]
},

test: [
{ q: 'Dentro del precio de adquisición del inmovilizado material se incluirá (SEÑALA LA FALSA):', o: ['El importe facturado por el vendedor', 'Los gastos de transporte', 'Los derechos arancelarios', 'Los intereses de la financiación, siempre que transcurra menos de un año antes de la puesta en marcha'], a: 3, e: 'Los gastos financieros solo se activan si el inmovilizado necesita <b>más</b> de un año para estar en condiciones de uso.', f: 'Test Temas 1-4, marzo 2017 (modelo A), pregunta 11' },
{ q: 'Las amortizaciones de inmovilizado (SEÑALA LA FALSA):', o: ['Son la pérdida sistemática y racional en función de la vida útil y del valor residual', 'Podrán revertirse si cambian las condiciones de utilización del elemento', 'Pueden cambiar a lo largo de la vida útil del elemento', 'Deben ajustarse si se contabiliza un deterioro sobre ese elemento'], a: 1, e: 'La amortización es irreversible; lo reversible es el deterioro.', f: 'Test Temas 1-4, marzo 2017 (modelo A), pregunta 12' },
{ q: 'Los costes de renovación, ampliación o mejora se incorporan como mayor valor del bien en la medida en que (SEÑALA LA FALSA):', o: ['Aumenten la capacidad productiva', 'Aumenten la vida útil', 'Aumenten la productividad', 'Sustituyan elementos deteriorados'], a: 3, e: 'NRV 3ª: capacidad, productividad o alargamiento de la vida útil. Además, hay que dar de baja lo sustituido.', f: 'Test Temas 1-4, marzo 2017 (modelo A), pregunta 13' },
{ q: 'Respecto del inmovilizado intangible (SEÑALA LA FALSA):', o: ['Recoge los activos monetarios sin apariencia física susceptibles de valoración económica', 'Incluye los anticipos a proveedores de estos inmovilizados', 'El activo debe ser identificable y separable', 'No incluye las marcas generadas internamente'], a: 0, e: 'Son activos <b>no monetarios</b>.', f: 'Test Temas 1-4, marzo 2017 (modelo A), pregunta 14' },
{ q: 'Los deterioros de inmovilizado (SEÑALA LA FALSA):', o: ['Recogen las correcciones de valor por pérdidas de valor del activo no corriente', 'Se abonan por el importe de la depreciación estimada', 'En ningún caso pueden revertir', 'Se producen cuando el valor contable supera el importe recuperable'], a: 2, e: 'El deterioro sí revierte (79x), con el límite del VNC sin deterioro. Solo el del fondo de comercio no revierte.', f: 'Test Temas 1-4, marzo 2017 (modelo A), pregunta 15' },
{ k: 'cuenta', q: 'La corrección de un error en la amortización de ejercicios anteriores se registra contra:', o: ['(681) Amortización del ejercicio', '(113) Reservas voluntarias', '(691) Pérdidas por deterioro', '(678) Gastos excepcionales'], a: 1, e: 'Los errores se corrigen de forma retroactiva contra el patrimonio neto (reservas), con su efecto impositivo.', f: 'Tema 5, apartado 5.6' },
{ k: 'cuenta', q: 'Un cambio en la vida útil por un mayor uso del previsto se contabiliza:', o: ['Contra reservas, de forma retroactiva', 'De forma prospectiva, recalculando la cuota con efecto en PyG', 'Como un deterioro', 'No se contabiliza'], a: 1, e: 'Es un cambio de estimación contable (NRV 22ª).', f: 'Tema 5, apartado 5.6' },
{ k: 'cuenta', q: 'La actualización anual de la provisión por desmantelamiento se carga a:', o: ['(681) Amortización', '(660) Gastos financieros por actualización de provisiones', '(21x), como mayor valor del bien', '(622) Reparaciones'], a: 1, e: '(660) a (143) por Provisión anterior × tipo de actualización.', f: 'Tema 5, apartado 5.2' },
{ k: 'cuenta', q: 'Si el desmantelamiento cuesta finalmente menos que la provisión, la diferencia se abona a:', o: ['(771)', '(795) Exceso de provisiones', '(113)', '(21x)'], a: 1, e: 'Ejercicio 3: provisión de 2.500 € y coste real de 2.200 €: 300 € a (795).', f: 'Ejercicio 3 del Tema 5' },
{ k: 'cuenta', q: 'La activación de los trabajos de montaje hechos por los operarios de la propia empresa, si la instalación ya está terminada al cierre, se abona a:', o: ['(733) Trabajos realizados para el inmovilizado material en curso', '(731) Trabajos realizados para el inmovilizado material', '(640) Sueldos y salarios', '(232)'], a: 1, e: 'Si sigue en curso al cierre, a (733). En el ejercicio 4 se carga (232) contra (731).', f: 'Ejercicios 4 y 10 del Tema 5' },
{ k: 'calculo', q: 'El importe recuperable de un inmovilizado es:', o: ['El menor entre VR − costes de venta y el valor en uso', 'El mayor entre VR − costes de venta y el valor en uso', 'El valor razonable', 'El valor en uso'], a: 1, e: 'Si el valor contable lo supera, hay deterioro por la diferencia.', f: 'Tema 5, apartado 5.7' },
{ k: 'calculo', q: 'VNC 14.000 €; VR 12.000 € con costes de venta de 600 €; valor en uso 12.500 €. El deterioro es:', o: ['2.600 €', '2.000 €', '1.500 €', 'No hay deterioro'], a: 2, e: 'IR = máx. (11.400 ; 12.500) = 12.500. Deterioro = 14.000 − 12.500.', f: 'Ejercicio 4 del Tema 5' },
{ k: 'calculo', q: 'VNC actual 8.928,57 €; IR 9.500 €; VNC sin deterioro 10.000 €. La reversión es:', o: ['571,43 €', '1.071,43 €', '1.500 €', '500 €'], a: 0, e: 'Mín. (9.500 ; 10.000) − 8.928,57.', f: 'Ejercicio 4 del Tema 5' },
{ k: 'calculo', q: 'Instalación de 28.000 € comprada el 01/07/N-2 con 7 años de vida útil. A 31/12/N se cambia la estimación a 10 años desde el inicio. La nueva cuota es:', o: ['2.800 €', '2.588,24 €', '4.000 €', '2.200 €'], a: 1, e: 'VNC = 28.000 − 6.000 = 22.000; vida restante = 10 − 1,5 = 8,5 años; 22.000 / 8,5.', f: 'Ejercicio 7 del Tema 5' },
{ q: 'Los gastos de investigación y desarrollo pueden activarse si:', o: ['Están individualizados por proyectos con coste claro, aunque no haya motivos fundados de éxito', 'Están individualizados por proyectos con coste claro y hay motivos fundados de éxito técnico y rentabilidad', 'Siempre', 'Nunca'], a: 1, e: 'Hacen falta las dos condiciones. Se amortizan en un máximo de 5 años.', f: 'Ejercicio 1 del Tema 5' },
{ q: 'Un molde para una fabricación aislada por encargo (por ejemplo, para una falla):', o: ['Es inmovilizado material', 'Es gasto del ejercicio', 'Es inmovilizado intangible', 'Es existencia'], a: 1, e: 'Solo los moldes para fabricaciones en serie son inmovilizado (NRV 3ª d).', f: 'Ejercicio 1 del Tema 5' },
{ q: 'El fondo de comercio:', o: ['Puede generarse internamente', 'Solo figura si se adquiere a título oneroso; vida útil presunta de 10 años y su deterioro no revierte', 'No se amortiza', 'Se amortiza en 5 años como máximo'], a: 1, e: 'NRV 6ª tras el RD 602/2016.', f: 'Tema 5, apartado 5.3' },
{ k: 'cuenta', q: 'Un edificio comprado para alquilar viviendas se registra en:', o: ['(211) Construcciones', '(220) y (221) Inversiones inmobiliarias', '(300) Existencias', '(231) Construcciones en curso'], a: 1, e: 'Se tiene para obtener rentas, no para usarlo en la actividad.', f: 'Tema 5, apartado 5.4' },
{ k: 'cuenta', q: 'En la regularización anual del utillaje, las unidades que faltan en el recuento se cargan a:', o: ['(681)', '(659) Otras pérdidas en gestión corriente', '(671)', '(691)'], a: 1, e: 'Ejercicio 14: (659) a (214) por 40 €.', f: 'Ejercicio 14 del Tema 5' },
],

ejercicios: [
{ id: 't5e2', t: 'Ejercicio 2 · Instalación con desmantelamiento', f: 'Ejercicios Tema 5 · solución oficial',
  enun: `<p>El <b>01/01/N</b> una sociedad compra una instalación técnica por <b>200.000 €</b> (IVA 21 %), al contado. Vida útil: <b>5 años</b>, lineal.</p>
<p>Al final de la vida útil habrá que desmantelarla con un coste de <b>30.000 €</b> (tipo de actualización: <b>5 %</b>).</p>
<p>Registra el ejercicio N y el desmantelamiento al final, que cuesta <b>31.200 €</b> (IVA 21 %), hecho por técnicos externos (retención 15 %).</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Cuadro de la provisión por desmantelamiento', pedir0: true,
      cab: ['Año', 'Provisión inicial', 'Gasto financiero', 'Provisión final'],
      fx: ['', '30.000 / 1,05⁵ el primer año; después, la final anterior', 'Provisión inicial × 5%', 'Inicial + gasto financiero'],
      filas: [['N', 23505.78, 1175.29, 24681.07], ['N+1', 24681.07, 1234.05, 25915.12], ['N+2', 25915.12, 1295.76, 27210.88], ['N+3', 27210.88, 1360.54, 28571.43], ['N+4', 28571.43, 1428.57, 30000]] },
    { fecha: '01/01/N', c: 'Por la compra de la instalación', d: [['212', '200.000 + 23.505,78', 223505.78], ['472', '200.000 × 21%', 42000]], h: [['57', '200.000 × 1,21', 242000], ['143', '30.000 / 1,05⁵', 23505.78]] },
    { fecha: '31/12/N', c: 'Por la amortización', d: [['681', '223.505,78 / 5', 44701.16]], h: [['281', 'Ídem', 44701.16]] },
    { fecha: '31/12/N', c: 'Por la actualización de la provisión', d: [['660', '23.505,78 × 5%', 1175.29]], h: [['143', 'Ídem', 1175.29]] },
    { fecha: '31/12/N+3', c: 'Por la actualización de la provisión', d: [['660', '27.210,88 × 5%', 1360.54]], h: [['143', 'Ídem', 1360.54]] },
    { fecha: '31/12/N+3', c: 'Por la reclasificación a corto plazo', d: [['143', 'Saldo de (143)', 28571.43]], h: [['5293', 'Ídem', 28571.43]], e: 'Falta un año para el desmantelamiento.' },
    { fecha: '31/12/N+4', c: 'Por la última actualización', d: [['660', '28.571,43 × 5%', 1428.57]], h: [['5293', 'Ídem', 1428.57]] },
    { fecha: '31/12/N+4', c: 'Por el desmantelamiento', d: [['5293', 'Saldo de la provisión', 30000], ['623', '31.200 − 30.000', 1200], ['472', '31.200 × 21%', 6552]], h: [['57', '31.200 + 6.552 − 4.680', 33072], ['4751', '31.200 × 15%', 4680]] },
    { fecha: '31/12/N+4', c: 'Por la baja de la instalación', d: [['281', 'Totalmente amortizada', 223505.78]], h: [['212', 'Valor de adquisición', 223505.78]] },
  ] },

{ id: 't5e3', t: 'Ejercicio 3 · Máquina con desmantelamiento (exceso de provisión)', f: 'Ejercicios Tema 5 · solución oficial',
  enun: `<p>El <b>01/01/N</b> la empresa X compra una máquina por <b>15.000 €</b> (IVA 21 %), al contado. A los <b>5 años</b>, al final de su vida útil, deberá desmantelarla con un coste estimado de <b>2.500 €</b>. Tasa de actualización: <b>5 %</b>.</p>
<p>El desmantelamiento cuesta finalmente <b>2.200 €</b> (IVA 21 %, retención 15 %).</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Cuadro de la provisión', pedir0: true, cab: ['Año', 'Provisión inicial', 'Gasto financiero', 'Provisión final'],
      fx: ['', '2.500 / 1,05⁵; después, la final anterior', 'Inicial × 5%', 'Inicial + gasto financiero'],
      filas: [['N', 1958.81, 97.94, 2056.75], ['N+1', 2056.75, 102.84, 2159.59], ['N+2', 2159.59, 107.98, 2267.57], ['N+3', 2267.57, 113.38, 2380.95], ['N+4', 2380.95, 119.05, 2500]] },
    { fecha: '01/01/N', c: 'Por la compra', d: [['213', '15.000 + 1.958,81', 16958.81], ['472', '15.000 × 21%', 3150]], h: [['57', '15.000 × 1,21', 18150], ['143', '2.500 / 1,05⁵', 1958.81]] },
    { fecha: '31/12/N', c: 'Por la amortización', d: [['681', '16.958,81 / 5', 3391.76]], h: [['281', 'Ídem', 3391.76]] },
    { fecha: '31/12/N', c: 'Por la actualización de la provisión', d: [['660', '1.958,81 × 5%', 97.94]], h: [['143', 'Ídem', 97.94]] },
    { fecha: '31/12/N+3', c: 'Actualización y reclasificación a corto', d: [['660', '2.267,57 × 5%', 113.38]], h: [['143', 'Ídem', 113.38]] },
    { fecha: '31/12/N+3', c: 'Por la reclasificación', d: [['143', 'Saldo de (143)', 2380.95]], h: [['5293', 'Ídem', 2380.95]] },
    { fecha: '31/12/N+4', c: 'Por la última actualización', d: [['660', '2.380,95 × 5%', 119.05]], h: [['5293', 'Ídem', 119.05]] },
    { fecha: '31/12/N+4', c: 'Por el desmantelamiento', d: [['5293', 'Saldo de la provisión', 2500], ['472', '2.200 × 21%', 462]], h: [['795', '2.500 − 2.200', 300], ['57', '2.200 + 462 − 330', 2332], ['4751', '2.200 × 15%', 330]] },
    { fecha: '31/12/N+4', c: 'Por la baja de la máquina', d: [['281', 'Totalmente amortizada', 16958.81]], h: [['213', 'Valor de adquisición', 16958.81]] },
  ] },

{ id: 't5e4', t: 'Ejercicio 4 · Instalación en montaje, deterioro y reversión', f: 'Ejercicios Tema 5 · solución oficial',
  enun: `<p>CONTABLE, S.A. compra el <b>01/04/2016</b> los componentes de una instalación de aire comprimido por <b>25.000 €</b> (IVA 21 %), al contado.</p>
<p>Parte del montaje lo subcontrata: factura de <b>1.200 €</b> (IVA 21 %) pagada el <b>20/04/2016</b>. El resto lo hacen sus operarios, con un coste de <b>1.800 €</b>; terminan el <b>01/07/2016</b>, cuando la instalación empieza a funcionar. Vida útil: 7 años, lineal, sin valor residual.</p>
<p>A <b>31/12/2019</b> hay indicios de deterioro: valor en uso <b>12.500 €</b>; valor razonable <b>12.000 €</b> con costes de venta de <b>600 €</b>. A <b>31/12/2020</b> el importe recuperable es <b>9.500 €</b>.</p>
<p>Registra los años 2016, 2019 y 2020.</p>`,
  pasos: [
    { fecha: '01/04/16', c: 'Por la compra de los componentes', d: [['232', 'Componentes', 25000], ['472', '25.000 × 21%', 5250]], h: [['57', '25.000 × 1,21', 30250]] },
    { fecha: '20/04/16', c: 'Por los trabajos subcontratados', d: [['232', 'Factura', 1200], ['472', '1.200 × 21%', 252]], h: [['572', '1.200 × 1,21', 1452]] },
    { fecha: '01/07/16', c: 'Por la activación de los trabajos propios', d: [['232', 'Coste atribuible', 1800]], h: [['731', 'Coste atribuible', 1800]] },
    { fecha: '01/07/16', c: 'Por la puesta en funcionamiento', d: [['212', '25.000 + 1.200 + 1.800', 28000]], h: [['232', 'Saldo de (232)', 28000]] },
    { fecha: '31/12/16', c: 'Por la amortización', d: [['681', '28.000 / 7 × 6/12', 2000]], h: [['281', 'Ídem', 2000]] },
    { fecha: '31/12/19', c: 'Por la amortización', d: [['681', '28.000 / 7', 4000]], h: [['281', 'Ídem', 4000]] },
    { tipo: 'tabla', c: 'Test de deterioro a 31/12/2019', pedir0: true, cab: ['Concepto', 'Importe'], fx: ['', ''],
      filas: [['VNC = 28.000 − (2.000 + 4.000 × 3)', 14000], ['VR − costes de venta', 11400], ['Valor en uso', 12500], ['Importe recuperable = máx.', 12500], ['Deterioro = VNC − IR', 1500], ['Nueva cuota = IR / 3,5 años', 3571.43]] },
    { fecha: '31/12/19', c: 'Por el deterioro', d: [['691', '14.000 − 12.500', 1500]], h: [['291', 'Ídem', 1500]] },
    { fecha: '31/12/20', c: 'Por la amortización con la nueva cuota', d: [['681', '12.500 / 3,5', 3571.43]], h: [['281', 'Ídem', 3571.43]] },
    { tipo: 'tabla', c: 'Reversión a 31/12/2020', pedir0: true, cab: ['Concepto', 'Importe'], fx: ['', ''],
      filas: [['VNC = 12.500 − 3.571,43', 8928.57], ['Importe recuperable', 9500], ['VNC sin deterioro = 28.000 − 2.000 − 4.000 × 4', 10000], ['Reversión = mín. (IR ; VNC sin deterioro) − VNC', 571.43]] },
    { fecha: '31/12/20', c: 'Por la reversión del deterioro', d: [['291', 'Mín. (9.500 ; 10.000) − 8.928,57', 571.43]], h: [['791', 'Ídem', 571.43]] },
  ] },

{ id: 't5e5', t: 'Ejercicio 5 · Error con exceso de amortización', f: 'Ejercicios Tema 5 · solución elaborada con el método de clase',
  enun: `<p>El <b>01/10/N-2</b> la sociedad X compró una instalación por <b>28.000 €</b> y la amortizó en <b>7 años</b> según un catálogo.</p>
<p>A 31/12/N, antes de dotar la amortización del año, descubre que había consultado el catálogo de otra instalación: la vida útil correcta es de <b>9 años</b>. Tipo impositivo: <b>25 %</b>. Registra hasta el 31/12/N+1.</p>`,
  pasos: [
    { fecha: '31/12/N-2', c: 'Amortización con la vida útil de 7 años', d: [['681', '28.000 / 7 × 3/12', 1000]], h: [['281', 'Ídem', 1000]] },
    { fecha: '31/12/N-1', c: 'Amortización con la vida útil de 7 años', d: [['681', '28.000 / 7', 4000]], h: [['281', 'Ídem', 4000]] },
    { tipo: 'tabla', c: 'Cálculo del error', pedir0: true, cab: ['Concepto', 'Importe'], fx: ['', ''],
      filas: [['Cuota correcta = 28.000 / 9', 3111.11], ['Acumulada correcta = 3.111,11 × 3/12 + 3.111,11', 3888.89], ['Acumulada registrada = 1.000 + 4.000', 5000], ['Exceso de amortización', 1111.11], ['Efecto impositivo (25 %)', 277.78]] },
    { fecha: '31/12/N', c: 'Corrección del exceso de amortización', d: [['281', '5.000 − 3.888,89', 1111.11]], h: [['113', 'Ídem', 1111.11]], e: 'Es un error: se corrige de forma retroactiva contra reservas.' },
    { fecha: '31/12/N', c: 'Efecto impositivo de la corrección', d: [['113', '1.111,11 × 25%', 277.78]], h: [['479', 'Ídem', 277.78]], e: 'Se amortizó de más: se pagó menos impuesto que el correspondiente; surge una diferencia temporaria imponible.' },
    { fecha: '31/12/N', c: 'Amortización del año con la cuota correcta', d: [['681', '28.000 / 9', 3111.11]], h: [['281', 'Ídem', 3111.11]] },
    { fecha: '31/12/N+1', c: 'Amortización del año', d: [['681', '28.000 / 9', 3111.11]], h: [['281', 'Ídem', 3111.11]] },
  ] },

{ id: 't5e6', t: 'Ejercicio 6 · Error con defecto de amortización', f: 'Ejercicios Tema 5 · solución oficial',
  enun: `<p>El <b>01/07/N-2</b> la sociedad X compró una instalación por <b>28.000 €</b> y la amortizó en <b>7 años</b>.</p>
<p>A 31/12/N, antes de dotar la amortización del año, descubre que había consultado otro catálogo: la vida útil correcta es de <b>5 años</b>. Tipo impositivo: <b>25 %</b>. Registra hasta el 31/12/N+1.</p>`,
  pasos: [
    { fecha: '31/12/N-2', c: 'Amortización con 7 años', d: [['681', '28.000 / 7 × 6/12', 2000]], h: [['281', 'Ídem', 2000]] },
    { fecha: '31/12/N-1', c: 'Amortización con 7 años', d: [['681', '28.000 / 7', 4000]], h: [['281', 'Ídem', 4000]] },
    { tipo: 'tabla', c: 'Cálculo del error', pedir0: true, cab: ['Concepto', 'Importe'], fx: ['', ''],
      filas: [['Cuota correcta = 28.000 / 5', 5600], ['Acumulada correcta = 2.800 + 5.600', 8400], ['Acumulada registrada = 2.000 + 4.000', 6000], ['Defecto de amortización', 2400], ['Efecto impositivo (25 %)', 600]] },
    { fecha: '31/12/N', c: 'Corrección de la amortización acumulada', d: [['113', '8.400 − 6.000', 2400]], h: [['281', 'Ídem', 2400]] },
    { fecha: '31/12/N', c: 'Efecto impositivo', d: [['4740', '2.400 × 25%', 600]], h: [['113', 'Ídem', 600]] },
    { fecha: '31/12/N', c: 'Amortización del año', d: [['681', '28.000 / 5', 5600]], h: [['281', 'Ídem', 5600]] },
    { fecha: '31/12/N+1', c: 'Amortización del año', d: [['681', '28.000 / 5', 5600]], h: [['281', 'Ídem', 5600]] },
  ] },

{ id: 't5e7', t: 'Ejercicio 7 · Cambio de estimación de la vida útil', f: 'Ejercicios Tema 5 · solución oficial',
  enun: `<p>El <b>01/07/N-2</b> la sociedad X compró una instalación por <b>28.000 €</b>, con <b>7 años</b> de vida útil.</p>
<p>A 31/12/N, antes de dotar la amortización, como el uso previsto ha bajado mucho por la crisis, decide fijar la vida útil en <b>10 años</b> desde el inicio. Registra hasta el 31/12/N+1.</p>`,
  pasos: [
    { fecha: '31/12/N-2', c: 'Amortización con 7 años', d: [['681', '28.000 / 7 × 6/12', 2000]], h: [['281', 'Ídem', 2000]] },
    { fecha: '31/12/N-1', c: 'Amortización con 7 años', d: [['681', '28.000 / 7', 4000]], h: [['281', 'Ídem', 4000]] },
    { tipo: 'tabla', c: 'Nueva cuota (cambio de estimación, prospectivo)', pedir0: true, cab: ['Concepto', 'Importe'], fx: ['', ''],
      filas: [['Amortización acumulada = 2.000 + 4.000', 6000], ['VNC = 28.000 − 6.000', 22000], ['Años pendientes = 10 − 1,5', 8.5], ['Nueva cuota = VNC / años pendientes', 2588.24]] },
    { fecha: '31/12/N', c: 'Amortización con la nueva estimación', d: [['681', '22.000 / 8,5', 2588.24]], h: [['281', 'Ídem', 2588.24]], e: 'No hay corrección contra reservas ni efecto impositivo: es un cambio de estimación.' },
    { fecha: '31/12/N+1', c: 'Amortización del año', d: [['681', '22.000 / 8,5', 2588.24]], h: [['281', 'Ídem', 2588.24]] },
  ] },

{ id: 't5e9', t: 'Ejercicio 9 · Instalación montada por técnicos externos', f: 'Ejercicios Tema 5 · solución oficial',
  enun: `<p>El <b>01/03/N</b> la empresa X compra una instalación técnica por <b>14.000 €</b> (IVA 21 %), al contado. La montan técnicos independientes durante <b>tres meses</b> y facturan al terminar <b>600 €</b> (IVA 21 %, retención 15 %), pagados al contado. Vida útil: 5 años, sin valor residual.</p>`,
  pasos: [
    { fecha: '01/03/N', c: 'Por la compra (en montaje)', d: [['232', 'Precio', 14000], ['472', '14.000 × 21%', 2940]], h: [['57', '14.000 × 1,21', 16940]] },
    { fecha: '01/06/N', c: 'Por el pago a los técnicos', d: [['232', 'Factura', 600], ['472', '600 × 21%', 126]], h: [['4751', '600 × 15%', 90], ['57', '600 + 126 − 90', 636]] },
    { fecha: '01/06/N', c: 'Por la puesta en funcionamiento', d: [['212', '14.000 + 600', 14600]], h: [['232', 'Saldo de (232)', 14600]] },
    { fecha: '31/12/N', c: 'Por la amortización', d: [['681', '14.600 / 5 × 7/12', 1703.33]], h: [['281', 'Ídem', 1703.33]] },
  ] },

{ id: 't5e10', t: 'Ejercicio 10 · Instalación montada por empleados propios', f: 'Ejercicios Tema 5 · solución oficial',
  enun: `<p>El <b>01/03/N</b> la empresa X compra una instalación técnica por <b>12.000 €</b> (IVA 21 %), al contado. La montan empleados propios durante <b>dos meses</b>, con un coste atribuible de <b>600 €</b>. Vida útil: 8 años, sin valor residual.</p>`,
  pasos: [
    { fecha: '01/03/N', c: 'Por la compra (en montaje)', d: [['232', 'Precio', 12000], ['472', '12.000 × 21%', 2520]], h: [['57', '12.000 × 1,21', 14520]] },
    { fecha: '01/05/N', c: 'Por la activación de los gastos de montaje', d: [['232', 'Coste de los empleados', 600]], h: [['731', 'Ídem', 600]], e: 'Las nóminas ya se han registrado como gasto; la parte imputable se activa con (731).' },
    { fecha: '01/05/N', c: 'Por la puesta en funcionamiento', d: [['212', '12.000 + 600', 12600]], h: [['232', 'Saldo de (232)', 12600]] },
    { fecha: '31/12/N', c: 'Por la amortización', d: [['681', '12.600 / 8 × 8/12', 1050]], h: [['281', 'Ídem', 1050]] },
  ] },

{ id: 't5e11', t: 'Ejercicio 11 · Deterioro con valor en uso', f: 'Ejercicios Tema 5 · solución oficial',
  enun: `<p>El <b>01/01/N</b> la sociedad X compra una maquinaria por <b>60.000 €</b> (IVA 21 %), al contado. Vida útil: 5 años, lineal.</p>
<p>A finales de N+1 hay indicios de deterioro. Flujos esperados: <b>14.000 €</b> (N+2), <b>12.500 €</b> (N+3) y <b>11.400 €</b> (N+4), al <b>5 %</b>. Valor razonable: <b>32.000 €</b>, con costes de venta de <b>850 €</b>.</p>
<p>Registra desde la compra hasta el final de la vida útil.</p>`,
  pasos: [
    { fecha: '01/01/N', c: 'Por la compra', d: [['213', 'Precio', 60000], ['472', '60.000 × 21%', 12600]], h: [['57', '60.000 × 1,21', 72600]] },
    { fecha: '31/12/N', c: 'Por la amortización', d: [['681', '60.000 / 5', 12000]], h: [['281', 'Ídem', 12000]] },
    { fecha: '31/12/N+1', c: 'Por la amortización', d: [['681', '60.000 / 5', 12000]], h: [['281', 'Ídem', 12000]] },
    { tipo: 'tabla', c: 'Valor en uso', dado: [0, 1], cab: ['Año', 'Flujo', 'Valor actual'], fx: ['', '', 'Flujo / 1,05^t'],
      filas: [['N+2 (t = 1)', 14000, 13333.33], ['N+3 (t = 2)', 12500, 11337.87], ['N+4 (t = 3)', 11400, 9847.75], ['Valor en uso', null, 34518.95]], pedir0: true },
    { tipo: 'tabla', c: 'Test de deterioro a 31/12/N+1', pedir0: true, cab: ['Concepto', 'Importe'], fx: ['', ''],
      filas: [['VNC = 60.000 − 24.000', 36000], ['VR − costes de venta', 31150], ['Importe recuperable = máx. (31.150 ; 34.518,95)', 34518.95], ['Deterioro', 1481.05], ['Nueva cuota = 34.518,95 / 3', 11506.32]] },
    { fecha: '31/12/N+1', c: 'Por el deterioro', d: [['691', '36.000 − 34.518,95', 1481.05]], h: [['291', 'Ídem', 1481.05]] },
    { fecha: '31/12/N+2', c: 'Amortización con la nueva cuota', d: [['681', '34.518,95 / 3', 11506.32]], h: [['281', 'Ídem', 11506.32]] },
    { fecha: '31/12/N+3', c: 'Amortización', d: [['681', '34.518,95 / 3', 11506.32]], h: [['281', 'Ídem', 11506.32]] },
    { fecha: '31/12/N+4', c: 'Amortización (ajuste del redondeo)', d: [['681', '34.518,95 − 2 × 11.506,32', 11506.31]], h: [['281', 'Ídem', 11506.31]] },
    { fecha: '31/12/N+4', c: 'Por la baja de la máquina', d: [['281', '24.000 + 34.518,95', 58518.95], ['291', 'Deterioro', 1481.05]], h: [['213', 'Valor de adquisición', 60000]] },
  ] },

{ id: 't5e12', t: 'Ejercicio 12 · Sustitución de una empaquetadora', f: 'Ejercicios Tema 5 · solución oficial',
  enun: `<p>ALFA compra una nueva empaquetadora el <b>15/12/N</b> por <b>5.000 €</b> (IVA 21 %), al contado. Sus operarios la ponen a punto con <b>50 horas</b> a <b>15 €/hora</b>. Funciona desde el <b>31/12/N</b>; vida útil de 5 años, con un desmantelamiento estimado de <b>500 €</b> al final (tasa del 5 %).</p>
<p>La empaquetadora antigua se da de baja el <b>31/12/N</b>, sin valor de realización. Su desmantelamiento cuesta <b>350 €</b> (IVA 21 %), facturado el 31/12/N y pagado el 05/01/N+1. Saldos a esa fecha: máquina 4.000 €; amortización acumulada 2.500 €; deterioro 1.000 €; provisión por desmantelamiento (5293) 380 €.</p>`,
  pasos: [
    { fecha: '15/12/N', c: 'Por la compra de la nueva máquina', d: [['233', '5.000 + 390,98', 5390.98], ['472', '5.000 × 21%', 1050]], h: [['57', '5.000 × 1,21', 6050], ['143', '500 / 1,05^(5 + 15/365)', 390.98]], e: 'La provisión se descuenta desde el 15/12/N hasta el final de la vida útil (5 años y 15 días).' },
    { fecha: '31/12/N', c: 'Por los gastos de montaje propios', d: [['233', '50 h × 15 €', 750]], h: [['731', 'Ídem', 750]] },
    { fecha: '31/12/N', c: 'Por la puesta en funcionamiento', d: [['213', '5.390,98 + 750', 6140.98]], h: [['233', 'Saldo de (233)', 6140.98]] },
    { fecha: '31/12/N', c: 'Actualización de la provisión de la nueva máquina', d: [['660', '390,98 × (1,05^(15/365) − 1)', 0.78]], h: [['143', 'Ídem', 0.78]] },
    { fecha: '31/12/N', c: 'Por la baja de la máquina antigua', d: [['2813', 'Amortización acumulada', 2500], ['2913', 'Deterioro', 1000], ['671', '4.000 − 2.500 − 1.000', 500]], h: [['213', 'Valor de adquisición', 4000]] },
    { fecha: '31/12/N', c: 'Por el desmantelamiento de la antigua', d: [['5293', 'Saldo de la provisión', 380], ['472', '350 × 21%', 73.5]], h: [['795', '380 − 350', 30], ['410', '350 × 1,21', 423.5]] },
    { fecha: '05/01/N+1', c: 'Por el pago al acreedor', d: [['410', 'Deuda', 423.5]], h: [['572', 'Deuda', 423.5]] },
    { fecha: '31/12/N+1', c: 'Amortización de la nueva máquina', d: [['681', '6.140,98 / 5', 1228.2]], h: [['2813', 'Ídem', 1228.2]] },
    { fecha: '31/12/N+1', c: 'Actualización de la provisión', d: [['660', '391,76 × 5%', 19.59]], h: [['143', 'Ídem', 19.59]] },
  ] },

{ id: 't5e14', t: 'Ejercicio 14 · Utillaje con regularización anual', f: 'Ejercicios Tema 5 · solución oficial',
  enun: `<p>NOVATRIX, S.A. compra el <b>01/02/N</b> 50 llaves inglesas a <b>20 €</b> (IVA 21 %) y el <b>12/12/N</b> otras 10 a <b>21 €</b>, al contado. El 31/12/N el inventario cuenta <b>58 llaves</b>. Vida útil: 15 años. Aplica la regularización anual (FIFO).</p>`,
  pasos: [
    { fecha: '01/02/N', c: 'Por la primera compra', d: [['214', '50 × 20', 1000], ['472', '1.000 × 21%', 210]], h: [['57', '1.000 × 1,21', 1210]] },
    { fecha: '12/12/N', c: 'Por la segunda compra', d: [['214', '10 × 21', 210], ['472', '210 × 21%', 44.1]], h: [['57', '210 × 1,21', 254.1]] },
    { fecha: '31/12/N', c: 'Por la regularización del inventario', d: [['659', '2 llaves × 20 € (FIFO)', 40]], h: [['214', 'Ídem', 40]], e: 'Con la regularización anual no se amortiza: la baja por demérito se calcula con el recuento.' },
  ] },

{ id: 't5e16', t: 'Ejercicio 16 · ZUMESA: deterioro, reversión y cambio de vida útil', f: 'Ejercicios Tema 5 · solución oficial',
  enun: `<p>El <b>01/09/2022</b> ZUMESA, S.L. compra una instalación de envasado por <b>120.000 €</b> (IVA 21 %), al contado. Vida útil: 5 años, lineal, sin valor residual.</p>
<p>A <b>31/12/2023</b>: valor razonable <b>79.000 €</b> con costes de venta de <b>1.500 €</b>. Flujos esperados (5 %): 2024: 20.500 €; 2025: 21.800 €; 2026: 23.000 €; 2027 (hasta el 31/08): 19.000 €.</p>
<p>A <b>31/12/2024</b> el importe recuperable es <b>60.000 €</b>. A <b>31/12/2025</b> una norma impide usar la instalación desde el 31/12/2026. El <b>31/12/2026</b> se da de baja.</p>`,
  pasos: [
    { fecha: '01/09/2022', c: 'Por la compra', d: [['215', 'Precio', 120000], ['472', '120.000 × 21%', 25200]], h: [['57', '120.000 × 1,21', 145200]] },
    { fecha: '31/12/2022', c: 'Amortización del primer año', d: [['681', '120.000 / 5 × 4/12', 8000]], h: [['281', 'Ídem', 8000]] },
    { fecha: '31/12/2023', c: 'Amortización de 2023', d: [['681', '120.000 / 5', 24000]], h: [['281', 'Ídem', 24000]] },
    { tipo: 'tabla', c: 'Test de deterioro a 31/12/2023', pedir0: true, cab: ['Concepto', 'Importe'], fx: ['', ''],
      filas: [['VNC = 120.000 − 32.000', 88000], ['Valor en uso = 20.500/1,05 + 21.800/1,05² + 23.000/1,05³ + 19.000/1,05^(3+8/12)', 75052.96], ['VR − costes de venta', 77500], ['Importe recuperable', 77500], ['Deterioro', 10500]] },
    { fecha: '31/12/2023', c: 'Por el deterioro', d: [['691', '88.000 − 77.500', 10500]], h: [['291', 'Ídem', 10500]] },
    { fecha: '31/12/2024', c: 'Amortización con la nueva cuota', d: [['681', '77.500 / (3 + 8/12)', 21136.36]], h: [['281', 'Ídem', 21136.36]] },
    { tipo: 'tabla', c: 'Reversión a 31/12/2024', pedir0: true, cab: ['Concepto', 'Importe'], fx: ['', ''],
      filas: [['VNC = 77.500 − 21.136,36', 56363.64], ['Importe recuperable', 60000], ['VNC sin deterioro = 120.000 − 8.000 − 24.000 × 2', 64000], ['Reversión = mín. (IR ; VNC sin det.) − VNC', 3636.36]] },
    { fecha: '31/12/2024', c: 'Por la reversión del deterioro', d: [['291', '60.000 − 56.363,64', 3636.36]], h: [['791', 'Ídem', 3636.36]] },
    { fecha: '31/12/2025', c: 'Amortización de 2025', d: [['681', '60.000 / (2 + 8/12)', 22500]], h: [['281', 'Ídem', 22500]] },
    { fecha: '31/12/2026', c: 'Amortización de 2026 (cambio de estimación: queda un año)', d: [['681', 'VNC 37.500 / 1 año', 37500]], h: [['281', 'Ídem', 37500]] },
    { fecha: '31/12/2026', c: 'Por la baja de la instalación', d: [['281', '8.000 + 24.000 + 21.136,36 + 22.500 + 37.500', 113136.36], ['291', '10.500 − 3.636,36', 6863.64]], h: [['215', 'Valor de adquisición', 120000]] },
  ] },
],
});
