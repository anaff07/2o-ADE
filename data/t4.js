CFS.temas.push({
n: 4, id: 't4', listo: true, tex: 'croco',
titulo: 'Activos financieros',
sub: 'Coste amortizado, factoring, a coste, a valor razonable con cambios en PyG y en patrimonio neto',
formulas: ['CA anterior × TIE', 'CA anterior + Imp. CF − Cobros', 'Imp. CF − Int. explícito', 'Nº acciones × cotización', 'Nº acciones × dividendo', 'Dividendo × 19%', 'Nominal × % reserva', 'Anticipo × i × meses/12', 'Nominal × % comisión', 'Valor razonable − valor en libros', 'Precio de venta − valor contable'],

explicacion: [
{ t: '1. Introducción: activos financieros y su clasificación', html: `
<p>Un <b>activo financiero</b> es cualquier activo que sea: <b>dinero en efectivo</b>, un <b>instrumento de patrimonio de otra empresa</b>, o un <b>derecho contractual a recibir efectivo u otro activo financiero</b> (o a intercambiar activos o pasivos financieros en condiciones potencialmente favorables).</p>
<p>Según el <b>RD 1/2021</b>, que modificó el PGC, a efectos de valoración se clasifican en <b>cuatro categorías</b> (NRV 9ª):</p>
<ol><li>Activos financieros a <b>valor razonable con cambios en PyG</b>.</li>
<li>Activos financieros a <b>coste amortizado</b>.</li>
<li>Activos financieros a <b>valor razonable con cambios en el patrimonio neto</b>.</li>
<li>Activos financieros <b>a coste</b>.</li></ol>
<h4>Cuentas</h4>
<div class="tbl"><table><thead><tr><th>Subgrupo</th><th>Contenido</th><th>Cuentas</th></tr></thead><tbody>
<tr><td><b>24</b> Inversiones financieras a l/p en partes vinculadas</td><td>Participaciones, valores y créditos a largo con grupo, multigrupo y asociadas</td><td>240 Participaciones (2403 grupo, 2404 asociadas) · 241 · 242 · 249</td></tr>
<tr><td><b>25</b> Otras inversiones financieras a l/p</td><td>Con otras empresas</td><td>250 Instrumentos de patrimonio · 251 Valores de deuda · 252 Créditos · 253 Créditos por enajenación de inmovilizado · 254 Al personal · 258 Imposiciones · 259</td></tr>
<tr><td><b>53</b> Inversiones financieras a c/p en partes vinculadas</td><td>Las anteriores a corto</td><td>530 a 539</td></tr>
<tr><td><b>54</b> Otras inversiones financieras a c/p</td><td>Vencimiento, enajenación o realización ≤ 1 año (y la parte a corto de las de l/p)</td><td>540 Instrumentos de patrimonio · 541 · 542 Créditos · 543 Créditos por enajenación de inmovilizado · 545 Dividendo a cobrar · 546 · 547 Intereses de créditos · 548</td></tr></tbody></table></div>` },

{ t: '2. Activos financieros a coste amortizado', html: `
<p>Se clasifica aquí un activo financiero, aunque cotice, si la empresa lo mantiene <b>para percibir los flujos contractuales</b> y esos flujos son <b>únicamente cobros de principal e intereses</b> (por ejemplo, bonos y obligaciones que no se tienen para obtener plusvalías a corto).</p>
<p>Incluye siempre:</p>
<ul><li><b>Créditos por operaciones comerciales</b>: venta de bienes y prestación de servicios con cobro aplazado (clientes).</li>
<li><b>Créditos por operaciones no comerciales</b>: préstamos y créditos concedidos, incluidos los de la <b>venta de inmovilizado</b>.</li></ul>
<h4>Valoración inicial</h4>
<p>Valor razonable: precio de la transacción = valor razonable de la contraprestación entregada <b>+ costes de transacción</b> directamente atribuibles. Los créditos comerciales a ≤ 1 año sin interés contractual explícito, los créditos al personal, los dividendos a cobrar y los desembolsos exigidos a corto se pueden valorar por su <b>nominal</b> (el caso más habitual).</p>
<h4>Valoración posterior</h4>
<p>A <b>coste amortizado</b>, imputando los intereses a PyG con el <b>TIE</b>. Los que se valoraron por el nominal siguen por ese importe (no devengan intereses), salvo deterioro.</p>
<div class="note">A diferencia de los pasivos, aquí los costes de formalización a cargo de la empresa <b>aumentan</b> el valor inicial del crédito. Por eso el TIE es <b>menor</b> que el tipo nominal y el interés implícito sale <b>negativo</b>.</div>
<h4>Deterioro</h4>
<p>Al menos al cierre, si hay evidencia objetiva (insolvencia del deudor): <b>valor en libros − valor actual de los flujos futuros</b> estimados, descontados al TIE inicial (al de cierre si es variable). Se puede usar el valor de mercado si es fiable. El deterioro y su reversión van a PyG; la reversión tiene como límite el valor en libros que tendría el crédito sin deterioro.</p>
<h4>Ejemplo del tema: venta de una máquina con crédito</h4>
<p>Máquina comprada hace 3 años por 35.000 € (vida útil 7 años): valor contable 20.000 €. Se vende por 25.000 € (IVA al contado) con un crédito a 2 años, cuota de amortización constante, 7 %. Costes de formalización a nuestro cargo: 0,5 % (125 €). Valor inicial del crédito: 25.125 €. TIE: 6,6370 %.</p>
<div class="tbl"><table><thead><tr><th>Fecha</th><th>Imp. CF</th><th>Cobros</th><th>Coste amort.</th><th>Reclasif.</th><th>Int. expl.</th><th>Int. impl.</th></tr></thead><tbody>
<tr><td>01/07/N</td><td></td><td></td><td>25.125,00</td><td>12.582,45</td><td></td><td></td></tr>
<tr><td>31/12/N</td><td>820,38</td><td></td><td>25.945,38</td><td></td><td>875,00</td><td>−54,62</td></tr>
<tr><td>01/07/N+1</td><td>847,17</td><td>14.250,00</td><td>12.542,55</td><td>12.542,55</td><td>875,00</td><td>−27,83</td></tr>
<tr><td>31/12/N+1</td><td>409,54</td><td></td><td>12.952,09</td><td></td><td>437,50</td><td>−27,96</td></tr>
<tr><td>01/07/N+2</td><td>422,91</td><td>13.375,00</td><td>0,00</td><td></td><td>437,50</td><td>−14,59</td></tr></tbody></table></div>
<h4>Crédito comercial a largo con letra</h4>
<p>Venta de teléfonos por 1.700 € y, después, giro de una letra a 2 años por un nominal de 1.946,33 € (TIE 7 %): (451) a (430) por 1.700 €, y al 31/12 (451) a (762) por los 19,28 € devengados.</p>` },

{ t: '3. Factoring', html: `
<p>Conjunto de servicios financieros y administrativos que presta la sociedad de factoring (<b>factor</b>) a su cliente (<b>cedente</b>) mediante un contrato de cesión de créditos. Servicios: cobertura del riesgo de insolvencia (solo sin recurso), gestión del cobro, administración y financiación (anticipos del 80-90 %).</p>
<ul><li><b>Sin recurso</b>: el factor asume el buen fin. Si el deudor no paga, solo puede reclamarle a él.</li>
<li><b>Con recurso</b>: el factor no asume el buen fin y puede reclamar al deudor y también al cedente.</li></ul>
<h4>Baja del activo (NRV 9ª, 2.9)</h4>
<p>Se da de baja un activo financiero cuando expiran o se ceden los derechos sobre sus flujos y se han <b>transferido sustancialmente los riesgos y beneficios</b>.</p>
<ul><li><b>Sí hay baja</b>: ventas en firme y <b>factoring sin recurso</b>. El crédito se abona y la retención es una fianza (565).</li>
<li><b>No hay baja</b>: <b>factoring con recurso</b> y descuento de efectos. El crédito pasa a (432) y se reconoce un <b>pasivo financiero</b> por lo recibido: (5209) Deudas por operaciones de factoring.</li></ul>
<h4>Cálculos</h4>
<div class="tbl"><table><thead><tr><th>Concepto</th><th>Fórmula</th></tr></thead><tbody>
<tr><td>Reserva o retención</td><td>Nominal × % reserva</td></tr>
<tr><td>Anticipo (deuda con el factor)</td><td>Nominal − reserva</td></tr>
<tr><td>Intereses (665)</td><td>Anticipo × i × tiempo hasta el vencimiento (en los ejercicios de clase)</td></tr>
<tr><td>Comisión (669)</td><td>Nominal × % comisión</td></tr>
<tr><td>Cobro en bancos</td><td>Nominal − reserva − intereses − comisión</td></tr></tbody></table></div>
<p>En el ejemplo del tema, con recurso, las comisiones son menores (no incluyen la prima por asumir el riesgo) y las reservas, mayores.</p>` },

{ t: '4. Activos financieros a coste', html: `
<p>Se clasifican aquí:</p>
<ol type="a"><li>Las inversiones en el patrimonio de <b>empresas del grupo, multigrupo y asociadas</b> (norma 13ª de elaboración de las cuentas anuales).</li>
<li>Las demás inversiones en instrumentos de patrimonio cuyo <b>valor razonable no pueda determinarse con fiabilidad</b> (sin precio cotizado en un mercado activo), y sus derivados.</li>
<li>Los activos financieros híbridos cuyo valor razonable no pueda estimarse de manera fiable.</li>
<li>Las aportaciones por cuentas en participación y similares.</li>
<li>Los <b>préstamos participativos</b> con intereses contingentes.</li>
<li>Cualquier activo de la cartera de VR con cambios en PyG cuyo valor razonable no se pueda estimar con fiabilidad.</li></ol>
<h4>Grupo, multigrupo y asociadas</h4>
<ul><li><b>Grupo</b>: una sociedad controla a otra (C. de Comercio y NOFCAC). Se presume control con la <b>mayoría de los derechos de voto</b>, la facultad de nombrar o destituir a la mayoría del órgano de administración, acuerdos con terceros o haber designado a la mayoría de los administradores.</li>
<li><b>Asociada</b>: hay <b>influencia significativa</b> sin control. Se presume con al menos el <b>20 %</b> de los votos. Otros indicios: representación en el consejo, participación en las políticas, transacciones relevantes, intercambio de directivos, información técnica esencial.</li>
<li><b>Multigrupo</b>: gestionada <b>conjuntamente</b> con uno o varios terceros ajenos al grupo.</li></ul>
<h4>Valoración</h4>
<p><b>Inicial</b>: al coste = valor razonable de la contraprestación entregada <b>+ costes de transacción</b> (con las reglas de operaciones entre empresas del grupo y de combinaciones de negocios). Si había una inversión anterior, su coste es el valor contable que tenía justo antes de pasar a ser grupo, multigrupo o asociada. Incluye los derechos preferentes de suscripción adquiridos.</p>
<div class="note"><b>Excepción (consulta 3, BOICAC 115)</b>: cuando se adquiere el <b>control de un negocio</b> comprando acciones o participaciones, los honorarios de asesores legales u otros profesionales van a <b>PyG</b>.</div>
<p><b>Posterior</b>: coste menos las correcciones por deterioro acumuladas.</p>
<p><b>Deterioro</b>: al menos al cierre, si hay evidencia objetiva. Es la diferencia entre el valor en libros y el <b>importe recuperable</b>: el mayor entre (valor razonable − costes de venta) y el valor actual de los flujos futuros.</p>` },

{ t: '5. Activos financieros a valor razonable con cambios en PyG', html: `
<p>Es la categoría residual («cajón de sastre»): todo lo que no proceda clasificar en otra. Incluye las inversiones en instrumentos de patrimonio que no sean de grupo, multigrupo o asociadas y cuyo valor razonable sea fiable, y los valores de deuda que no se tienen para cobrar los flujos contractuales. <b>Obligatoriamente</b>, los activos mantenidos para negociar (compraventa frecuente para obtener plusvalías a corto).</p>
<h4>Valoración inicial</h4>
<p>Por el <b>valor razonable</b> de la contraprestación entregada. Los <b>costes de transacción van a PyG</b> (normalmente a la cuenta 669). No forman parte del coste los <b>dividendos acordados</b> ni los intereses explícitos devengados <b>antes de la adquisición</b>: se registran aparte, en (545) o (546).</p>
<h4>Valoración posterior</h4>
<p>A valor razonable, <b>sin deducir costes de venta</b>, con los cambios en PyG: (6630) Pérdidas de cartera de negociación y (7630) Beneficios de cartera de negociación.</p>
<div class="note"><b>Ejemplo del tema.</b> Se compran el 15/12/N 1.000 acciones por 11.200 € (gastos 100 €). X había anunciado el 10/12 un dividendo de 1 €/acción que paga el 15/01/N+1. Coste: 11.200 − 1.000 = 10.200 € en (540), 1.000 € en (545) y 100 € en (669). Al cierre cotizan a 10,7 €: hay que quitar el dividendo devengado y no cobrado (10.700 − 1.000 = 9.700), así que la variación es 9.700 − 10.200 = <b>−500 €</b> a (6630).</div>` },

{ t: '6. Activos financieros a valor razonable con cambios en el PN', html: `
<p>Se incluyen los activos cuyos flujos son <b>únicamente principal e intereses</b> pero que no se mantienen para negociar ni proceden en la cartera de coste amortizado (por ejemplo, se mantienen para cobrar flujos <b>y</b> para vender).</p>
<p>También las inversiones en <b>instrumentos de patrimonio</b> para las que se haya ejercitado la <b>opción irrevocable</b> en el reconocimiento inicial, si no se mantienen para negociar ni deben valorarse al coste.</p>
<p><b>Valoración inicial</b>: valor razonable de la contraprestación + costes de transacción. <b>Posterior</b>: valor razonable, con los cambios en el <b>patrimonio neto</b> (grupos 8 y 9 → (133) Ajustes por valoración). Al dar de baja el activo, lo acumulado en el PN se transfiere a PyG.</p>
<h4>Cuadro resumen del tema</h4>
<div class="tbl"><table><thead><tr><th></th><th>A coste</th><th>Coste amortizado</th><th>VR con cambios en PyG</th><th>VR con cambios en PN</th></tr></thead><tbody>
<tr><td><b>Qué incluye</b></td><td>Grupo, multigrupo y asociadas; patrimonio sin VR fiable</td><td>Objetivo de cobrar los flujos: créditos comerciales y no comerciales; bonos que no se tienen para plusvalías</td><td>Todo lo demás. Obligatorio para los activos mantenidos para negociar</td><td>Lo que no se negocia ni va a coste, y la opción irrevocable</td></tr>
<tr><td><b>Inicial</b></td><td>VR contraprestación + costes</td><td>VR contraprestación + costes</td><td>VR contraprestación; <b>costes a gasto</b></td><td>VR contraprestación + costes</td></tr>
<tr><td><b>Posterior</b></td><td>Coste − deterioro</td><td>Coste amortizado (intereses con el TIE)</td><td>VR; cambios a PyG</td><td>VR; cambios a PN</td></tr>
<tr><td><b>Deterioro</b></td><td>Valor en libros − importe recuperable (mayor entre VR − costes de venta y VA de los flujos)</td><td>Valor en libros − VA de los flujos</td><td>No aplica</td><td>Pérdidas en PN definitivas si la cotización cae más de año y medio o más de un 40 %</td></tr>
<tr><td><b>Ejemplo</b></td><td>Participada al 100 %</td><td>Clientes, créditos, bonos a vencimiento</td><td>Acciones cotizadas para especular</td><td>Acciones sin control para el largo plazo con opción irrevocable</td></tr></tbody></table></div>` },
],

esquema: {
intro: `<p>Este tema registra las <b>inversiones y derechos de cobro</b> de la empresa. Lo primero es <b>clasificar</b> el activo en una de las cuatro carteras, porque de eso dependen el valor inicial (con o sin costes), el valor posterior y dónde van los cambios de valor (PyG o PN).</p>`,
registros: [
  '<b>Créditos</b> por venta de inmovilizado y préstamos concedidos a coste amortizado: concesión, devengo, cobro y reclasificación',
  '<b>Créditos comerciales</b> por el nominal o con letra a largo',
  '<b>Factoring</b> con recurso (no hay baja) y sin recurso (hay baja)',
  'Acciones <b>para negociar</b>: compra con dividendo, ajuste al VR del cierre y venta',
  'Participaciones en <b>grupo y asociadas</b> a coste y su deterioro',
  'Activos a <b>VR con cambios en PN</b>',
  '<b>Deterioro</b> e incobrables de créditos'
],
casos: [
{ k: 'A', t: 'Crédito no comercial a coste amortizado (venta de inmovilizado o préstamo concedido)',
  tablas: [{ t: 'Cuadro de imputación del crédito', cab: ['Columna', 'Fórmula de cada celda'], filas: [
    ['Coste amort. (inicio)', 'Nominal del crédito + costes de formalización a nuestro cargo'], ['Imp. CF (ingreso)', 'CA anterior × [(1 + TIE)^(tiempo) − 1]'], ['Cobros', 'Cuota del cuadro de devolución'], ['Coste amortizado', 'CA anterior + Imp. CF − Cobros'], ['Reclasificación', 'Parte que se cobrará en los 12 meses siguientes'], ['Int. explícito', 'Interés de la cuota × tiempo devengado / tiempo del período'], ['Int. implícito', 'Imp. CF − Int. explícito (negativo si hay costes a nuestro cargo)']] }],
  asientos: [
    { t: 'Por la venta del inmovilizado a crédito', d: [['281', 'Amortización acumulada hasta la venta'], ['253', 'CA que se cobrará a más de 12 meses'], ['543', 'CA inicial − parte a l/p'], ['57', 'IVA cobrado − costes de formalización pagados']], h: [['21x', 'Precio de adquisición'], ['477', 'Precio de venta × 21%'], ['771', 'Precio de venta − valor contable (o 671 si es pérdida)']] },
    { t: 'Por el devengo de los intereses', d: [['547', 'Int. explícito']], h: [['762', 'Imp. CF'], ['543', 'Int. implícito (si es negativo)']] },
    { t: 'Por el cobro de la cuota', d: [['57', 'Cuota']], h: [['543', 'Amort. K'], ['547', 'Interés']] },
    { t: 'Por la reclasificación', d: [['543', 'Reclasificación']], h: [['253', 'Reclasificación']] },
  ] },
{ k: 'B', t: 'Créditos comerciales',
  asientos: [
    { t: 'Venta con cobro aplazado ≤ 1 año (nominal)', d: [['430', 'Precio × 1,21']], h: [['70x', 'Precio'], ['477', 'Precio × 21%']] },
    { t: 'Letra a largo plazo (valor actual)', d: [['451', 'Importe de la venta sin IVA'], ['572', 'IVA']], h: [['70x', 'Precio'], ['477', 'Precio × 21%']] },
    { t: 'Devengo al cierre', d: [['451', 'CA × [(1 + TIE)^(días/365) − 1]']], h: [['762', 'Ídem']] },
    { t: 'Reclasificación a corto', d: [['431', 'CA que vence en ≤ 12 meses']], h: [['451', 'Ídem']] },
    { t: 'Deterioro al cierre', d: [['694', 'Importe estimado no recuperable']], h: [['490', 'Ídem']] },
    { t: 'Incobrable definitivo', d: [['650', 'Saldo del crédito']], h: [['4315', 'Saldo del crédito (o 436)']] },
  ] },
{ k: 'C', t: 'Factoring con recurso (no hay baja)',
  asientos: [
    { t: 'Por la entrega del efecto al factor', d: [['432', 'Nominal']], h: [['431', 'Nominal']] },
    { t: 'Por el anticipo', d: [['572', 'Nominal − reserva − intereses − comisión'], ['665', '(Nominal − reserva) × i × meses/12'], ['669', 'Nominal × % comisión']], h: [['5209', 'Nominal − reserva']] },
    { t: 'Si el cliente paga: cancelación y cobro de la reserva', d: [['5209', 'Nominal − reserva'], ['57', 'Reserva']], h: [['432', 'Nominal']] },
    { t: 'Si no paga: devolución al factor', d: [['5209', 'Anticipo'], ['669', 'Gastos de devolución']], h: [['572', 'Anticipo + gastos']] },
    { t: 'Reclasificación del efecto impagado', d: [['4315', 'Nominal']], h: [['432', 'Nominal']] },
  ] },
{ k: 'D', t: 'Factoring sin recurso (hay baja)',
  asientos: [
    { t: 'Por la cesión', d: [['57', 'Nominal − reserva − intereses − comisión'], ['665', '(Nominal − reserva) × i × meses/12'], ['669', 'Nominal × % comisión'], ['565', 'Nominal × % reserva']], h: [['431', 'Nominal']] },
    { t: 'Por la devolución de la reserva', d: [['57', 'Reserva']], h: [['565', 'Reserva']] },
  ] },
{ k: 'E', t: 'Acciones a valor razonable con cambios en PyG (negociación)',
  tablas: [{ t: 'Cálculos', cab: ['Concepto', 'Fórmula'], filas: [
    ['Coste en (540)', 'Nº acciones × precio − dividendo acordado y no cobrado'], ['Dividendo a cobrar (545)', 'Nº acciones × dividendo (si se acordó antes de comprar)'], ['Gastos de compra (669)', 'Gastos de la compra'], ['VR al cierre', 'Nº acciones × cotización − dividendo devengado y no cobrado'], ['Ajuste al cierre', 'VR al cierre − valor en libros (+ a 7630, − a 6630)'], ['Resultado de la venta', 'Nº × precio − gastos de venta − valor en libros (+ a 766, − a 666)']] }],
  asientos: [
    { t: 'Por la compra', d: [['540', 'Nº × precio − dividendo acordado'], ['545', 'Nº × dividendo'], ['669', 'Gastos de compra']], h: [['57', 'Nº × precio + gastos']] },
    { t: 'Si el dividendo se acuerda después de comprar', d: [['545', 'Nº × dividendo']], h: [['760', 'Nº × dividendo']] },
    { t: 'Por el cobro del dividendo', d: [['57', 'Dividendo × 81%'], ['473', 'Dividendo × 19%']], h: [['545', 'Dividendo']] },
    { t: 'Ajuste al VR del cierre (subida)', d: [['540', 'VR − valor en libros']], h: [['7630', 'VR − valor en libros']] },
    { t: 'Ajuste al VR del cierre (bajada)', d: [['6630', 'Valor en libros − VR']], h: [['540', 'Valor en libros − VR']] },
    { t: 'Por la venta', d: [['57', 'Nº × precio − gastos']], h: [['540', 'Valor en libros'], ['766', 'Beneficio (o 666 al Debe si hay pérdida)']] },
  ] },
{ k: 'F', t: 'Activos financieros a coste (grupo, multigrupo y asociadas)',
  asientos: [
    { t: 'Por la compra', d: [['2403', 'Precio + costes de transacción (2404 asociadas)']], h: [['57', 'Precio + costes']] },
    { t: 'Deterioro al cierre', d: [['696', 'Valor en libros − importe recuperable']], h: [['293', 'Ídem']] },
    { t: 'Reversión del deterioro', d: [['293', 'Hasta el deterioro dotado']], h: [['796', 'Ídem']] },
  ] },
{ k: 'G', t: 'Activos financieros a VR con cambios en el PN',
  asientos: [
    { t: 'Por la compra', d: [['250', 'Precio + costes de transacción']], h: [['57', 'Precio + costes']] },
    { t: 'Aumento de VR al cierre', d: [['250', 'VR − valor en libros']], h: [['900', 'Ídem']] },
    { t: 'Disminución de VR al cierre', d: [['800', 'Valor en libros − VR']], h: [['250', 'Ídem']] },
    { t: 'Regularización al PN', d: [['900', 'Saldo']], h: [['133', 'Saldo']] },
    { t: 'Al vender: transferencia a PyG', d: [['802', 'Lo acumulado en (133) si era beneficio']], h: [['7632', 'Ídem']] },
  ] },
],
claves: [
  '<b>Clasifica primero</b>: grupo o asociada → coste; cobrar flujos de principal e intereses → coste amortizado; negociar → VR en PyG; opción irrevocable o cobrar y vender → VR en PN.',
  'Costes de transacción: suman en todas las carteras <b>salvo en VR con cambios en PyG</b>, donde van a (669).',
  'El dividendo <b>acordado antes de comprar</b> no es coste: va a (545). Al cierre, réstalo de la cotización si aún no se ha cobrado.',
  'En los créditos, los costes a nuestro cargo <b>suben</b> el CA inicial: TIE &lt; nominal e interés implícito negativo, que se abona al crédito.',
  'Factoring <b>con recurso</b>: no hay baja, (432) y (5209). <b>Sin recurso</b>: baja del crédito y reserva en (565).',
  'Intereses del factoring a (665), comisiones y gastos a (669).'
]
},

test: [
{ q: 'Un activo financiero se clasifica en la cartera de coste amortizado cuando:', o: ['Se adquiere para venderlo a corto plazo', 'Se mantiene para cobrar los flujos contractuales, que son solo principal e intereses', 'Es una participación en una empresa del grupo', 'No cotiza'], a: 1, e: 'NRV 9ª: aunque cotice, si el modelo de negocio es cobrar los flujos y estos son únicamente principal e intereses.', f: 'Tema 4, apartado 4.2' },
{ q: 'Se adquieren acciones de la empresa X con el 60 % de los votos. Se valoran:', o: ['A coste amortizado', 'A coste', 'A VR con cambios en PyG', 'A VR con cambios en PN'], a: 1, e: 'Con la mayoría de los votos hay control: es empresa del grupo, cartera «a coste».', f: 'Ejercicio 1 del Tema 4' },
{ q: 'Las obligaciones cotizadas que la empresa piensa mantener hasta el vencimiento se clasifican como:', o: ['Activos a coste amortizado', 'Activos a VR con cambios en PyG', 'Activos a coste', 'Pasivos financieros'], a: 0, e: 'El objetivo es cobrar los flujos contractuales (principal e intereses).', f: 'Ejercicio 1 del Tema 4' },
{ q: 'El impuesto sobre beneficios pendiente de pago (30 % de 10.000 €):', o: ['Es un pasivo financiero a coste amortizado', 'No es un instrumento financiero: la obligación es legal, no contractual', 'Es un instrumento de patrimonio', 'Es un activo financiero'], a: 1, e: 'Los pasivos financieros nacen de contratos; las deudas con Hacienda por impuestos nacen de la ley.', f: 'Ejercicio 1 del Tema 4' },
{ q: 'Las acciones rescatables cuyo titular puede exigir la devolución a partir del 5.º año son, para el emisor:', o: ['Capital social', 'Un pasivo financiero', 'Un activo financiero', 'Una reserva'], a: 1, e: 'Hay obligación contractual de entregar efectivo.', f: 'Ejercicio 1 del Tema 4' },
{ k: 'cuenta', q: 'Los gastos de compra de acciones de la cartera de VR con cambios en PyG se registran en:', o: ['(540), como mayor valor', '(669) Otros gastos financieros', '(113) Reservas', '(2403)'], a: 1, e: 'En esta cartera los costes de transacción son gasto del ejercicio.', f: 'Tema 4, apartado 4.4' },
{ k: 'cuenta', q: 'Se compran acciones para negociar después de que la sociedad acuerde un dividendo aún no pagado. Ese dividendo se registra en:', o: ['(540), como parte del coste', '(545) Dividendo a cobrar', '(760) Ingresos de participaciones', '(766)'], a: 1, e: 'No forma parte del coste ni es un ingreso: es un derecho que se compra junto con las acciones.', f: 'Ejercicio 6 del Tema 4' },
{ k: 'cuenta', q: 'Al cierre, una cartera de negociación vale menos que su valor en libros. La diferencia se carga a:', o: ['(800), en el patrimonio neto', '(6630) Pérdidas de cartera de negociación', '(696) Pérdidas por deterioro', '(666) Pérdidas en participaciones'], a: 1, e: 'Los cambios de VR de esta cartera van a PyG: (6630) o (7630).', f: 'Ejercicio 6 del Tema 4' },
{ k: 'cuenta', q: 'En un factoring con recurso, el importe anticipado por el factor se abona a:', o: ['(431) Clientes, efectos comerciales a cobrar', '(5209) Deudas por operaciones de factoring', '(565) Fianzas constituidas a c/p', '(572) Bancos'], a: 1, e: 'Como no hay baja del crédito, se reconoce un pasivo financiero por lo recibido.', f: 'Tema 4, apartado 4.2 · Factoring' },
{ k: 'cuenta', q: 'En un factoring sin recurso, la reserva que retiene el factor se registra en:', o: ['(5209)', '(565) Fianzas constituidas a c/p', '(432)', '(669)'], a: 1, e: 'Hay baja del crédito; la reserva es un derecho a recuperar.', f: 'Ejercicio 5 del Tema 4' },
{ q: '¿Cuándo se da de baja un crédito cedido?', o: ['Siempre que se ceda a un tercero', 'Cuando se transfieren sustancialmente los riesgos y beneficios (factoring sin recurso)', 'En el descuento de efectos', 'En el factoring con recurso'], a: 1, e: 'NRV 9ª, apartado 2.9.', f: 'Tema 4, apartado 4.2 · Factoring' },
{ k: 'calculo', q: 'Factoring con recurso: nominal 10.000 €, reserva 10 %, interés 6 % anual durante 2,5 meses y comisión 1 %. El cobro en bancos es:', o: ['8.787,50 €', '8.875 €', '9.000 €', '8.900 €'], a: 0, e: 'Anticipo 9.000; intereses 9.000 × 6 % × 2,5/12 = 112,50; comisión 100. 9.000 − 112,50 − 100 = 8.787,50.', f: 'Ejercicio 3 del Tema 4' },
{ k: 'calculo', q: 'Se venden 5.000 acciones (valor en libros 29.500 €) a 6,2 €, con gastos del 1 % de la venta. El resultado es:', o: ['Beneficio de 1.500 €', 'Beneficio de 1.190 €', 'Beneficio de 1.000 €', 'Pérdida de 310 €'], a: 1, e: '31.000 − 310 = 30.690 cobrados; 30.690 − 29.500 = 1.190 a (766).', f: 'Ejercicio 7 del Tema 4' },
{ k: 'cuenta', q: 'Los costes de formalización a nuestro cargo de un crédito concedido por la venta de una máquina:', o: ['Son gasto del ejercicio', 'Aumentan el valor inicial del crédito', 'Reducen el precio de venta', 'Se cargan a (113)'], a: 1, e: 'En coste amortizado, los costes de transacción se suman. Por eso el interés implícito sale negativo.', f: 'Ejercicio 9 del Tema 4' },
{ q: 'Se presume influencia significativa (empresa asociada) cuando se posee al menos:', o: ['El 5 % de los votos', 'El 10 % de los votos', 'El 20 % de los votos', 'El 50 % de los votos'], a: 2, e: 'Con más del 50 % (mayoría) habría control: grupo.', f: 'Tema 4, apartado 4.3' },
{ q: 'El deterioro de una participación valorada a coste es la diferencia entre el valor en libros y:', o: ['El valor nominal', 'El importe recuperable: el mayor entre VR − costes de venta y el VA de los flujos futuros', 'La cotización del cierre', 'El valor teórico contable'], a: 1, e: 'Se registra (696) a (293), con reversión a (796).', f: 'Tema 4, apartado 4.3' },
{ k: 'cuenta', q: 'Los cambios de valor razonable de un activo a VR con cambios en el PN se registran:', o: ['En (6630)/(7630)', 'En los grupos 8 y 9, y se acumulan en (133) Ajustes por valoración', 'En (113)', 'No se registran'], a: 1, e: 'Al dar de baja el activo, lo acumulado se transfiere a PyG.', f: 'Tema 4, apartado 4.5' },
{ k: 'cuenta', q: 'Cuando se adquiere el control de un negocio comprando sus participaciones, los honorarios de los asesores legales:', o: ['Forman parte del coste de la participación', 'Se registran como gasto en PyG (consulta 3, BOICAC 115)', 'Se cargan a reservas', 'Se activan como fondo de comercio'], a: 1, e: 'Es la excepción a la regla general de sumar los costes de transacción.', f: 'Tema 4, apartado 4.3' },
],

ejercicios: [
{ id: 't4e2', t: 'Ejercicio 2 · Crédito concedido (cuota de capital constante)', f: 'Ejercicios Tema 4 · solución oficial',
  enun: `<p>El <b>01/10/N</b> concedemos un crédito de <b>10.000 €</b> al <b>6 %</b>, a devolver en <b>dos años</b> con cuota de amortización de capital constante y <b>cuotas anuales</b>. Los gastos de formalización, a nuestro cargo, son el <b>1 %</b> del nominal.</p>
<p>Calcula los cuadros y la TIE y registra todos los asientos hasta el cobro de la última cuota (01/10/N+2).</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Cuadro de amortización del crédito',
      cab: ['Fecha', 'Amort. K', 'Interés', 'Cuota', 'K pendiente'],
      fx: ['', '10.000 / 2', 'K pendiente anterior × 6%', 'Amort. K + Interés', 'K pendiente anterior − Amort. K'],
      filas: [['01/10/N', null, null, null, 10000], ['01/10/N+1', 5000, 600, 5600, 5000], ['01/10/N+2', 5000, 300, 5300, 0]] },
    { tipo: 'tabla', c: 'TIE y cuadro de imputación de la carga financiera',
      tie: { l: 'TIE anual', v: 5.2861, tol: 0.01, fx: '10.100 = 5.600/(1 + i) + 5.300/(1 + i)²' },
      cab: ['Fecha', 'Imp. CF', 'Cobros', 'Coste amort.', 'Reclasif.', 'Int. explícito', 'Int. implícito'],
      fx: ['', 'CA anterior × [(1 + TIE)^(meses/12) − 1]', 'Cuota', 'CA anterior + Imp. CF − Cobros', 'CA₀ − CA tras el primer cobro; luego, lo que queda', 'Interés de la cuota × meses/12', 'Imp. CF − Int. explícito'],
      filas: [
        ['01/10/N', null, null, 10100, 5066.1, null, null],
        ['31/12/N', 130.91, null, 10230.91, null, 150, -19.09],
        ['01/10/N+1', 402.99, 5600, 5033.9, 5033.9, 450, -47.01],
        ['31/12/N+1', 65.25, null, 5099.15, null, 75, -9.75],
        ['01/10/N+2', 200.85, 5300, 0, null, 225, -24.15]],
      e: 'CA₀ = 10.000 + 100 de gastos a nuestro cargo. El TIE (5,2861 %) es menor que el 6 %, así que el implícito sale negativo.' },
    { fecha: '01/10/N', c: 'Por la concesión del crédito', d: [['252', 'CA tras el primer cobro', 5033.9], ['542', '10.100 − 5.033,90', 5066.1]], h: [['57', '10.000 + 1% × 10.000', 10100]] },
    { fecha: '31/12/N', c: 'Por el devengo de intereses al cierre', d: [['547', '600 × 3/12', 150]], h: [['762', '10.100 × [(1+TIE)^(3/12) − 1]', 130.91], ['542', '150 − 130,91', 19.09]] },
    { fecha: '01/10/N+1', c: 'Por el devengo hasta el vencimiento', d: [['547', '600 × 9/12', 450]], h: [['762', '10.230,91 × [(1+TIE)^(9/12) − 1]', 402.99], ['542', '450 − 402,99', 47.01]] },
    { fecha: '01/10/N+1', c: 'Por el cobro de la primera cuota', d: [['57', 'Cuota', 5600]], h: [['542', 'Amort. K', 5000], ['547', 'Interés', 600]] },
    { fecha: '01/10/N+1', c: 'Por la reclasificación', d: [['542', 'Saldo de (252)', 5033.9]], h: [['252', 'Saldo de (252)', 5033.9]] },
    { fecha: '31/12/N+1', c: 'Por el devengo al cierre', d: [['547', '300 × 3/12', 75]], h: [['762', '5.033,90 × [(1+TIE)^(3/12) − 1]', 65.25], ['542', '75 − 65,25', 9.75]], e: 'La solución de clase escribe 62,25 € en (762) por errata; el importe que cuadra con el cuadro es 65,25 €.' },
    { fecha: '01/10/N+2', c: 'Por el devengo hasta el vencimiento', d: [['547', '300 × 9/12', 225]], h: [['762', '5.099,15 × [(1+TIE)^(9/12) − 1]', 200.85], ['542', '225 − 200,85', 24.15]] },
    { fecha: '01/10/N+2', c: 'Por el cobro de la última cuota', d: [['57', 'Cuota', 5300]], h: [['542', 'Amort. K', 5000], ['547', 'Interés', 300]] },
  ] },

{ id: 't4e3', t: 'Ejercicio 3 · Factoring con recurso e impago', f: 'Ejercicios Tema 4 · solución oficial',
  enun: `<p>El <b>15/07/N</b> la sociedad X vende productos terminados por <b>10.000 €</b> (IVA 21 %): cobra el IVA al contado y por el resto formaliza un efecto a 90 días (vence el 15/10/N).</p>
<p>El <b>01/08/N</b> entrega el efecto a una sociedad de factoring: <b>con recurso</b>, interés del <b>6 % anual</b>, comisión del <b>1 %</b> y reserva del <b>10 %</b> del nominal.</p>
<p>Al vencimiento el cliente no paga y el factor devuelve la letra con unos gastos de gestión de <b>120 €</b>. Un mes después (15/11) X la considera definitivamente incobrable y la da de baja.</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Liquidación del factoring', pedir0: true, cab: ['Concepto', 'Importe'], fx: ['', ''],
      filas: [['Reserva (10.000 × 10%)', 1000], ['Anticipo = deuda con el factor (10.000 − reserva)', 9000], ['Intereses (9.000 × 6% × 2,5/12)', 112.5], ['Comisión (10.000 × 1%)', 100], ['Cobro en bancos', 8787.5]],
      e: 'Los intereses se calculan sobre el anticipo durante los 2,5 meses que faltan hasta el vencimiento.' },
    { fecha: '15/07/N', c: 'Por la venta', d: [['57', '10.000 × 21%', 2100], ['431', 'Precio', 10000]], h: [['701', 'Precio', 10000], ['477', '10.000 × 21%', 2100]] },
    { fecha: '01/08/N', c: 'Por la entrega del efecto al factor', d: [['432', 'Nominal', 10000]], h: [['431', 'Nominal', 10000]] },
    { fecha: '01/08/N', c: 'Por el anticipo del factor', d: [['572', '9.000 − 112,50 − 100', 8787.5], ['665', '9.000 × 6% × 2,5/12', 112.5], ['669', '10.000 × 1%', 100]], h: [['5209', '10.000 − 10%', 9000]] },
    { fecha: '15/10/N', c: 'Por la devolución de la letra impagada', d: [['5209', 'Anticipo', 9000], ['669', 'Gastos de gestión', 120]], h: [['572', '9.000 + 120', 9120]] },
    { fecha: '15/10/N', c: 'Por la reclasificación del efecto impagado', d: [['4315', 'Nominal', 10000]], h: [['432', 'Nominal', 10000]], e: 'También cabría pasarlo a clientes de dudoso cobro y dotar el deterioro.' },
    { fecha: '15/11/N', c: 'Por la baja como incobrable', d: [['650', 'Nominal', 10000]], h: [['4315', 'Nominal', 10000]] },
  ] },

{ id: 't4e4', t: 'Ejercicio 4 · Factoring con recurso cobrado', f: 'Ejercicios Tema 4 · solución oficial',
  enun: `<p>El <b>01/09/N</b> la sociedad X vende mercaderías por <b>15.000 €</b> (IVA 21 %): cobra el IVA al contado y por el resto formaliza un efecto a 90 días (vence el 30/11/N).</p>
<p>El <b>01/10/N</b> entrega el efecto a un factor: <b>con recurso</b>, interés del <b>5 %</b>, comisión del <b>2 %</b> y reserva del <b>8 %</b>. Al vencimiento el cliente paga con normalidad.</p>`,
  pasos: [
    { fecha: '01/09/N', c: 'Por la venta', d: [['57', '15.000 × 21%', 3150], ['431', 'Precio', 15000]], h: [['700', 'Precio', 15000], ['477', '15.000 × 21%', 3150]] },
    { fecha: '01/10/N', c: 'Por la entrega del efecto al factor', d: [['432', 'Nominal', 15000]], h: [['431', 'Nominal', 15000]] },
    { fecha: '01/10/N', c: 'Por el anticipo', d: [['572', '13.800 − 115 − 300', 13385], ['665', '13.800 × 5% × 2/12', 115], ['669', '15.000 × 2%', 300]], h: [['5209', '15.000 × 92%', 13800]] },
    { fecha: '30/11/N', c: 'Cobro del cliente y devolución de la reserva', d: [['5209', 'Anticipo', 13800], ['57', 'Reserva = 15.000 × 8%', 1200]], h: [['432', 'Nominal', 15000]] },
  ] },

{ id: 't4e5', t: 'Ejercicio 5 · Factoring sin recurso', f: 'Ejercicios Tema 4 · solución oficial',
  enun: `<p>El <b>01/04/N</b> la sociedad X cede a un factor una letra de <b>10.000 €</b> a la que le quedan <b>3 meses</b>. Factoring <b>sin recurso</b>: comisión <b>0,5 %</b>, reserva <b>10 %</b> e interés del <b>6 % anual</b>.</p>
<p>Al vencimiento el cliente no paga. 10 días después el factor asume que el impago es por insolvencia y nos devuelve la reserva.</p>`,
  pasos: [
    { fecha: '01/04/N', c: 'Por la cesión sin recurso', d: [['57', '10.000 − 1.000 − 135 − 50', 8815], ['665', '9.000 × 6% × 3/12', 135], ['669', '10.000 × 0,5%', 50], ['565', '10.000 × 10%', 1000]], h: [['431', 'Nominal', 10000]], e: 'Sin recurso se transfieren los riesgos: el crédito se da de baja.' },
    { fecha: '10/07/N', c: 'Por la devolución de la reserva', d: [['57', 'Reserva', 1000]], h: [['565', 'Reserva', 1000]], e: 'El impago no nos afecta: el riesgo es del factor.' },
  ] },

{ id: 't4e6', t: 'Ejercicio 6 · Acciones para negociar con dividendo acordado antes', f: 'Ejercicios Tema 4 · solución oficial',
  enun: `<p>El <b>20/11/N</b> X compra <b>5.000 acciones</b> de Y a <b>6 €</b>, con gastos de <b>250 €</b>. Cotizan en bolsa y la intención es venderlas a corto plazo.</p>
<p>El <b>10/11/N</b> Y había acordado un dividendo a cuenta de <b>0,2 €/acción</b> que pagará el 02/03/N+1 (retención 19 %).</p>
<p>A 31/12/N cotizan a <b>5,9 €</b>. El <b>01/02/N+1</b> X las vende a <b>6,2 €</b> con gastos del <b>1 %</b> de la venta.</p>`,
  pasos: [
    { fecha: '20/11/N', c: 'Por la compra', d: [['540', '5.000 × 6 − 1.000', 29000], ['545', '5.000 × 0,2', 1000], ['669', 'Gastos de compra', 250]], h: [['57', '30.000 + 250', 30250]] },
    { fecha: '31/12/N', c: 'Ajuste al valor razonable', d: [['6630', '29.000 − (5.000 × 5,9 − 1.000)', 500]], h: [['540', 'Ídem', 500]], e: 'A la cotización hay que restarle el dividendo devengado y no cobrado: 29.500 − 1.000 = 28.500.' },
    { fecha: '01/02/N+1', c: 'Por la venta', d: [['57', '5.000 × 6,2 × 99%', 30690]], h: [['540', 'Valor en libros', 28500], ['545', 'Dividendo pendiente', 1000], ['766', '30.690 − 29.500', 1190]], e: 'Al vender antes del pago, el derecho al dividendo se va con las acciones.' },
  ],
  preguntas: [{ q: 'a) Clasificación', a: 'Activo financiero <b>a valor razonable con cambios en PyG</b>: se mantiene para negociar (finalidad especulativa). Además, no es una inversión en empresas vinculadas y su VR es fiable.' }] },

{ id: 't4e7', t: 'Ejercicio 7 · Acciones para negociar con dividendo cobrado', f: 'Ejercicios Tema 4 · solución oficial',
  enun: `<p>Mismos datos que el ejercicio 6, pero el dividendo de <b>0,2 €/acción</b> (acordado el 10/11/N) se paga el <b>20/12/N</b> (retención 19 %).</p>
<p>Compra el 20/11/N de 5.000 acciones a 6 € con gastos de 250 €. Cotización a 31/12/N: <b>5,9 €</b>. Venta el 01/02/N+1 a <b>6,2 €</b> con gastos del 1 %.</p>`,
  pasos: [
    { fecha: '20/11/N', c: 'Por la compra', d: [['540', '5.000 × 6 − 1.000', 29000], ['545', '5.000 × 0,2', 1000], ['669', 'Gastos', 250]], h: [['57', '30.000 + 250', 30250]] },
    { fecha: '20/12/N', c: 'Por el cobro del dividendo', d: [['572', '1.000 × 81%', 810], ['473', '1.000 × 19%', 190]], h: [['545', 'Dividendo', 1000]] },
    { fecha: '31/12/N', c: 'Ajuste al valor razonable', d: [['540', '5.000 × 5,9 − 29.000', 500]], h: [['7630', 'Ídem', 500]], e: 'Ya no hay dividendo pendiente: VR = 29.500 frente a 29.000.' },
    { fecha: '01/02/N+1', c: 'Por la venta', d: [['57', '5.000 × 6,2 × 99%', 30690]], h: [['540', 'Valor en libros', 29500], ['766', '30.690 − 29.500', 1190]] },
  ] },

{ id: 't4e8', t: 'Ejercicio 8 · Cartera de negociación durante dos cierres', f: 'Ejercicios Tema 4 · solución oficial',
  enun: `<p>El <b>20/11/N</b> X compra <b>1.000 acciones</b> de Y por <b>6.500 €</b> más <b>100 €</b> de comisión, para venderlas a corto.</p>
<p>El <b>10/12/N</b> Y acuerda un dividendo de <b>0,3 €/acción</b> que paga el 15/01/N+1 (retención 19 %).</p>
<p>Cotización: <b>5,8 €</b> a 31/12/N y <b>6,4 €</b> a 31/12/N+1. Venta el <b>12/02/N+2</b> a <b>6,2 €</b>.</p>`,
  pasos: [
    { fecha: '20/11/N', c: 'Por la compra', d: [['540', 'Precio', 6500], ['669', 'Comisión', 100]], h: [['57', '6.500 + 100', 6600]] },
    { fecha: '10/12/N', c: 'Por el dividendo acordado', d: [['545', '1.000 × 0,3', 300]], h: [['760', '1.000 × 0,3', 300]], e: 'Como se acuerda después de comprar, es un ingreso.' },
    { fecha: '31/12/N', c: 'Ajuste al valor razonable', d: [['6630', '6.500 − 1.000 × (5,8 − 0,3)', 1000]], h: [['540', 'Ídem', 1000]] },
    { fecha: '15/01/N+1', c: 'Por el cobro del dividendo', d: [['473', '300 × 19%', 57], ['57', '300 × 81%', 243]], h: [['545', 'Dividendo', 300]] },
    { fecha: '31/12/N+1', c: 'Ajuste al valor razonable', d: [['540', '1.000 × 6,4 − 5.500', 900]], h: [['7630', 'Ídem', 900]] },
    { fecha: '12/02/N+2', c: 'Por la venta', d: [['57', '1.000 × 6,2', 6200], ['666', '6.400 − 6.200', 200]], h: [['540', 'Valor en libros', 6400]] },
  ] },

{ id: 't4e9', t: 'Ejercicio 9 · Venta de una máquina con crédito a 2 años', f: 'Ejercicios Tema 4 · solución oficial',
  enun: `<p>El <b>01/05/19</b> «Ahora sí que apruebo, S.L.» vende una máquina por <b>65.000 €</b> (IVA 21 %). Cobra el IVA al contado y por el resto formaliza un crédito a 2 años: interés del <b>6 %</b>, <b>anualidad constante</b>, cuotas anuales. Costes de formalización a su cargo: <b>1 %</b> del nominal, pagados al contado.</p>
<p>La máquina se compró el <b>01/07/17</b> por <b>100.000 €</b>: 5 años de vida útil, lineal, sin valor residual.</p>
<p>TIE anual (TIR NO PER): <b>5,29272 %</b>. Registra desde el <b>01/01/19</b> hasta el <b>30/04/20</b>.</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Cuadro de devolución del crédito',
      cab: ['Fecha', 'K pendiente', 'Interés', 'Amort. K', 'Cuota'],
      fx: ['', 'K pendiente anterior − Amort. K', 'K pendiente anterior × 6%', 'Cuota − Interés', '65.000 × 0,06 / [1 − 1,06^−2]'],
      filas: [['1/5/19', 65000, null, null, null], ['30/4/20', 33446.6, 3900, 31553.4, 35453.4], ['30/4/21', 0, 2006.8, 33446.6, 35453.4]] },
    { tipo: 'tabla', c: 'Cuadro de imputación del crédito',
      cab: ['Fecha', 'Imp. CF', 'Cobros', 'Coste amort.', 'Reclasif.', 'Int. explícito', 'Int. implícito'],
      fx: ['', 'CA anterior × [(1,0529272)^(días/365) − 1]', 'Cuota', 'CA anterior + Imp. CF − Cobros', 'CA₀ − CA tras el primer cobro; luego, lo que queda', 'Interés de la cuota × días/365', 'Imp. CF − Int. explícito'],
      filas: [
        ['1/5/19', null, null, 65650, 31978.73, null, null],
        ['31/12/19', 2302.88, null, 67952.88, null, 2607.12, -304.24],
        ['30/4/20', 1171.79, 35453.4, 33671.27, 33671.27, 1292.88, -121.09],
        ['31/12/20', 1186.05, null, 34857.32, null, 1347.03, -160.98],
        ['30/4/21', 596.08, 35453.4, 0, null, 659.77, -63.69]] },
    { fecha: '01/05/19', c: 'Por la amortización de 2019 hasta la venta', d: [['681', '100.000 / 5 × 4/12', 6666.67]], h: [['2813', 'Ídem', 6666.67]] },
    { fecha: '01/05/19', c: 'Por la venta de la máquina a crédito', d: [['2813', '20.000 × 22/12', 36666.67], ['253', 'CA tras el primer cobro', 33671.27], ['543', '65.650 − 33.671,27', 31978.73], ['57', '13.650 de IVA − 650 de costes', 13000]], h: [['213', 'Precio de adquisición', 100000], ['771', '65.000 − (100.000 − 36.666,67)', 1666.67], ['477', '65.000 × 21%', 13650]], e: 'La solución de clase escribe (57) en los dos lados: 13.650 al Debe (IVA cobrado) y 650 al Haber (costes pagados). Aquí aparece el neto, 13.000 €.' },
    { fecha: '31/12/19', c: 'Por el devengo de intereses', d: [['547', '3.900 × 244/365', 2607.12]], h: [['762', '65.650 × [(1+TIE)^(244/365) − 1]', 2302.88], ['543', '2.607,12 − 2.302,88', 304.24]] },
    { fecha: '30/04/20', c: 'Por el devengo hasta el vencimiento', d: [['547', '3.900 − 2.607,12', 1292.88]], h: [['762', '67.952,88 × [(1+TIE)^(121/365) − 1]', 1171.79], ['543', '1.292,88 − 1.171,79', 121.09]] },
    { fecha: '30/04/20', c: 'Por el cobro de la primera cuota', d: [['57', 'Cuota', 35453.4]], h: [['543', 'Amort. K', 31553.4], ['547', 'Interés', 3900]] },
    { fecha: '30/04/20', c: 'Por la reclasificación', d: [['543', 'Saldo de (253)', 33671.27]], h: [['253', 'Saldo de (253)', 33671.27]] },
  ],
  preguntas: [{ q: 'a) Clasificación', a: 'Crédito por operación no comercial, en <b>activos financieros a coste amortizado</b>. Inicial: VR de la contraprestación entregada + costes (65.000 + 650). Posterior: coste amortizado con el TIE.' },
    { q: 'c) Expresión del TIE', a: '65.650 = 35.453,40/(1 + i)^(365/365) + 35.453,40/(1 + i)^(730/365) → TIE <b>anual</b>.' }] },

{ id: 't4e13', t: 'Ejercicio 13 · INVERSORA: grupo y cartera de negociación', f: 'Prueba de evaluación 2, curso 2024-25 · solución elaborada con el método de clase',
  enun: `<p>El <b>01/09/N</b> INVERSORA, S.A. compra <b>3.800 acciones</b> de COMPONENTES, S.A. (no cotiza) por <b>35.000 €</b>, para el largo plazo. Obtiene el <b>58 %</b> del capital y el control. Gastos: <b>600 €</b>, pagados con las acciones.</p>
<p>El <b>20/10/N</b>, para obtener beneficios a corto, compra <b>600 acciones</b> de FOTÓNICA, S.A. a <b>12 €</b>. Fotónica había anunciado el 27/09/N un dividendo de <b>0,8 €/acción</b> que paga el 16/12/N (retención 19 %). Gastos: <b>500 €</b>.</p>
<p>El <b>24/12/N</b> compra a un minoritario un 10 % más de COMPONENTES por <b>12.000 €</b>, con gastos de <b>380 €</b>.</p>
<p>A 31/12/N Fotónica cotiza a <b>13,2 €</b>. El <b>16/02/N+1</b> vende las acciones de Fotónica a <b>12,6 €</b>, con gastos de <b>450 €</b>.</p>`,
  pasos: [
    { fecha: '01/09/N', c: 'Por la compra de COMPONENTES (empresa del grupo)', d: [['2403', '35.000 + 600', 35600]], h: [['572', 'Ídem', 35600]], e: 'Cartera «a coste»: los costes de transacción suman. Si fueran honorarios de asesores por tomar el control, irían a PyG (consulta 3, BOICAC 115).' },
    { fecha: '20/10/N', c: 'Por la compra de FOTÓNICA (negociación)', d: [['540', '600 × 12 − 480', 6720], ['545', '600 × 0,8', 480], ['669', 'Gastos de compra', 500]], h: [['572', '7.200 + 500', 7700]] },
    { fecha: '16/12/N', c: 'Por el cobro del dividendo', d: [['572', '480 × 81%', 388.8], ['473', '480 × 19%', 91.2]], h: [['545', 'Dividendo', 480]] },
    { fecha: '24/12/N', c: 'Por la compra del 10 % adicional', d: [['2403', '12.000 + 380', 12380]], h: [['572', 'Ídem', 12380]] },
    { fecha: '31/12/N', c: 'Ajuste de FOTÓNICA al valor razonable', d: [['540', '600 × 13,2 − 6.720', 1200]], h: [['7630', 'Ídem', 1200]] },
    { fecha: '16/02/N+1', c: 'Por la venta de FOTÓNICA', d: [['572', '600 × 12,6 − 450', 7110], ['666', '7.920 − 7.110', 810]], h: [['540', 'Valor en libros', 7920]] },
  ],
  preguntas: [{ q: '1) Clasificación', a: '<b>COMPONENTES</b>: con el 58 % hay control (empresa del grupo), así que es un activo financiero <b>a coste</b>. <b>FOTÓNICA</b>: cotizada y comprada para obtener beneficios a corto: activo a <b>VR con cambios en PyG</b>.' }] },

{ id: 't4e14', t: 'Ejercicio 14 · Halloween: crédito comercial con letra a largo', f: 'Prueba de evaluación 1, curso 2025-26 · solución oficial',
  enun: `<p>El <b>01/10/24</b> Halloween, S.A. vende a Gatonegro, S.L. productos terminados por <b>8.000 €</b> (IVA 21 %), con cobro a 4 meses.</p>
<p>El <b>15/11/24</b> vende a Calabaza, S.A. productos por <b>12.000 €</b> (IVA 21 %): cobra el IVA al contado y por el resto formaliza una letra con vencimiento el <b>31/12/25</b> y un nominal de <b>12.450 €</b>. TIE (TIR NO PER): <b>3,32340 %</b>. Entre el 15/11/24 y el 31/12/24 hay <b>46 días</b>.</p>
<p>Registra todo hasta el <b>31/12/24</b>.</p>`,
  pasos: [
    { fecha: '01/10/24', c: 'Venta a Gatonegro (crédito comercial a corto)', d: [['430', '8.000 × 1,21', 9680]], h: [['701', 'Precio', 8000], ['477', '8.000 × 21%', 1680]] },
    { fecha: '15/11/24', c: 'Venta a Calabaza con letra a largo', d: [['572', '12.000 × 21%', 2520], ['451', 'Precio sin IVA', 12000]], h: [['701', 'Precio', 12000], ['477', '12.000 × 21%', 2520]] },
    { tipo: 'tabla', c: 'Cuadro de imputación de la letra', cab: ['Fecha', 'Imp. CF', 'Cobros', 'Coste amort.', 'Reclasif.'],
      fx: ['', 'CA anterior × [(1,033234)^(días/365) − 1]', 'Nominal de la letra', 'CA anterior + Imp. CF − Cobros', 'Todo el CA vence en ≤ 12 meses'],
      filas: [['15/11/24', null, null, 12000, null], ['31/12/24', 49.55, null, 12049.55, 12049.55], ['31/12/25', 400.45, 12450, 0, null]] },
    { fecha: '31/12/24', c: 'Devengo de intereses de la letra', d: [['451', '12.000 × [(1+TIE)^(46/365) − 1]', 49.55]], h: [['762', 'Ídem', 49.55]] },
    { fecha: '31/12/24', c: 'Reclasificación a corto plazo', d: [['431', 'CA a 31/12/24', 12049.55]], h: [['451', 'Ídem', 12049.55]] },
  ],
  preguntas: [{ q: 'b) Instrumentos financieros', a: '<b>Gatonegro</b>: NRV 9ª, AF a coste amortizado, crédito comercial a ≤ 1 año sin interés: inicial y posterior por el <b>nominal</b> (9.680). <b>Calabaza</b>: AF a coste amortizado, crédito comercial a largo: inicial por el VR (12.000) y posterior a coste amortizado con el TIE (12.049,55 a 31/12/24).' }] },
],
});
