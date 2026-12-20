CFS.temas.push({
n: 3, id: 't3', listo: true, tex: 'tinta',
titulo: 'Pasivos financieros',
sub: 'Préstamos a coste amortizado, interés variable, arrendamiento financiero, pólizas de crédito y débitos comerciales',
formulas: ['CA anterior × TIE', 'CA anterior + Imp. CF − Pagos', 'Imp. CF − Int. explícito', 'Interés del cuadro del banco × meses/12', 'Nominal − gastos de formalización', 'Cuota del cuadro del banco', 'Saldo de (5201)', 'Valor del bien / vida útil × meses/12', 'Cuota × 21%'],

explicacion: [
{ t: '1. Introducción: instrumentos y pasivos financieros', html: `
<p>Un <b>instrumento financiero</b> es un contrato que da lugar, a la vez, a un <b>activo financiero</b> en una empresa y a un <b>pasivo financiero</b> o a un <b>instrumento de patrimonio</b> en otra.</p>
<p>Se regulan en la <b>NRV 9ª del PGC (Instrumentos financieros)</b>, que los clasifica así:</p>
<div class="tbl"><table><thead><tr><th>Activos financieros</th><th>Pasivos financieros</th></tr></thead><tbody>
<tr><td>1. A valor razonable con cambios en PyG</td><td>1. <b>A coste amortizado</b>: débitos por operaciones comerciales y no comerciales</td></tr>
<tr><td>2. A coste amortizado (comerciales y no comerciales)</td><td>2. A valor razonable con cambios en PyG</td></tr>
<tr><td>3. A valor razonable con cambios en PN</td><td></td></tr>
<tr><td>4. A coste</td><td></td></tr></tbody></table></div>
<h4>Definición de pasivo financiero</h4>
<p>Son los instrumentos financieros emitidos, incurridos o asumidos que, según su realidad económica, suponen para la empresa una <b>obligación contractual</b>, directa o indirecta, de <b>entregar efectivo u otro activo financiero</b>, o de intercambiar activos o pasivos financieros con terceros en condiciones potencialmente desfavorables.</p>
<h4>Cuentas para su registro</h4>
<div class="tbl"><table><thead><tr><th>Subgrupo</th><th>Contenido</th><th>Cuentas principales</th></tr></thead><tbody>
<tr><td><b>16</b> Deudas a l/p con partes vinculadas</td><td>Vencimiento &gt; 1 año con empresas del grupo, multigrupo, asociadas y otras vinculadas. La parte a corto se reclasifica al subgrupo 51.</td><td>160, 161, 162</td></tr>
<tr><td><b>17</b> Deudas a l/p por préstamos y otros conceptos</td><td>Vencimiento &gt; 1 año con terceros no vinculados. La parte a corto se reclasifica al subgrupo 52.</td><td>170 Entidades de crédito · 171 Deudas a l/p · 173 Proveedores de inmovilizado · 174 Arrendamiento financiero · 175 Efectos a pagar · 177 Obligaciones</td></tr>
<tr><td><b>50</b> Empréstitos y emisiones análogas a c/p</td><td>Financiación en valores negociables a ≤ 1 año</td><td>500, 502, 505, 506, 509</td></tr>
<tr><td><b>51</b> Deudas a c/p con partes vinculadas</td><td>Vencimiento ≤ 1 año con vinculadas</td><td>510 a 514</td></tr>
<tr><td><b>52</b> Deudas a c/p por préstamos y otros conceptos</td><td>Financiación ajena a c/p no instrumentada en valores ni con vinculadas</td><td>520 (5201 crédito dispuesto) · 521 · 523 · 524 · 525 · 526 · 527 Intereses con entidades de crédito · 528 Intereses de deudas</td></tr>
<tr><td><b>40</b> Proveedores</td><td>Suministradores de bienes del grupo 3</td><td>400, 401, 407</td></tr>
<tr><td><b>41</b> Acreedores varios</td><td>Suministradores de servicios</td><td>410, 411</td></tr></tbody></table></div>` },

{ t: '2. Débitos por operaciones no comerciales', html: `
<p>Son los pasivos financieros que, no siendo derivados, <b>no tienen origen comercial</b>: proceden de <b>préstamos o créditos recibidos</b> (deudas con entidades de crédito, deudas por compra de inmovilizado…). Están en la categoría <b>«Pasivos financieros a coste amortizado»</b> de la NRV 9ª.</p>
<h4>Valoración inicial</h4>
<p>Por su <b>valor razonable</b>: el precio de la transacción, que equivale al valor razonable de la contraprestación recibida, <b>ajustado por los costes de transacción directamente atribuibles</b>. Es decir: <b>nominal − comisión de apertura y gastos de formalización</b>.</p>
<h4>Valoración posterior</h4>
<p>Por su <b>coste amortizado</b>. Los intereses devengados se imputan a PyG con el <b>método del tipo de interés efectivo (TIE)</b>.</p>
<div class="note"><b>Coste amortizado</b>: importe por el que se valoró inicialmente el pasivo, <b>menos los reembolsos de principal</b>, <b>más la parte imputada a PyG</b> (con el TIE) de la diferencia entre el importe inicial y el valor de reembolso.</div>
<h4>Intereses implícitos y explícitos</h4>
<div class="tbl"><table><thead><tr><th>Implícitos</th><th>Explícitos</th></tr></thead><tbody>
<tr><td>Están incorporados al nominal (por ejemplo, el efecto de la comisión de apertura).</td><td>No van incorporados al nominal: son los intereses contractuales.</td></tr>
<tr><td>Se devengan con el TIE y se abonan <b>a la propia cuenta de la deuda</b> (520, 523, 524…).</td><td>Se devengan y se abonan a una <b>cuenta específica de intereses</b> (527, 528) que se cancela al pagar.</td></tr></tbody></table></div>
<h4>El TIE</h4>
<p>Es el tipo que iguala el <b>importe recibido neto de gastos</b> con el <b>valor actual de todos los pagos</b> (cuotas del cuadro del banco). En clase se calcula con Excel:</p>
<ul><li><b>TIR</b>: con flujos periódicos (mensuales, trimestrales, semestrales); da un TIE <b>de esa periodicidad</b>. La carga de cada período es CA × TIE.</li>
<li><b>TIR NO PER</b>: con fechas exactas; da un TIE <b>anual</b>. Para un tramo de d días: CA × [(1 + TIE)<sup>d/365</sup> − 1].</li></ul>
<h4>Los dos cuadros</h4>
<p><b>Cuadro del banco (de amortización)</b>: lo que se paga. Columnas: capital pendiente, amortización de capital, interés y cuota.</p>
<ul><li><b>Cuota de amortización de capital constante</b>: Amort. K = Nominal / nº de cuotas. Interés = K pendiente anterior × i del período. Cuota = Amort. K + Interés.</li>
<li><b>Anualidad (o cuota) constante, método francés</b>: Cuota = C<sub>0</sub> × i / [1 − (1 + i)<sup>−n</sup>]. Interés = K pendiente × i. Amort. K = Cuota − Interés.</li></ul>
<p><b>Cuadro de imputación de la carga financiera y del coste amortizado</b>: lo que se contabiliza. Columnas: imputación de la carga financiera, pagos, coste amortizado, reclasificación, interés explícito e interés implícito. Hay una fila en cada pago y en cada <b>31/12</b>, porque al cierre hay que devengar la carga financiera aunque no se pague.</p>
<h4>Reclasificación de largo a corto plazo</h4>
<p>Al conceder el préstamo, el coste amortizado se reparte entre <b>c/p</b> (lo que se pagará en los 12 meses siguientes) y <b>l/p</b> (el resto). La parte a largo es el <b>coste amortizado que quedará después de los pagos de los próximos 12 meses</b>. Cada vez que se paga una cuota, la parte que pasa a vencer en el año siguiente se traspasa de (170) a (520).</p>
<h4>Ejemplo del tema</h4>
<p>Préstamo de 60.000 € el 01/07/N, a 2 años, cuota de amortización de capital constante, 6 % anual pagadero por años vencidos y gastos de apertura del 1 %. TIE (TIR NO PER) = 6,7398 %.</p>
<div class="tbl"><table><thead><tr><th>Fecha</th><th>Imp. CF</th><th>Pagos</th><th>Coste amort.</th><th>Reclasif.</th><th>I. explícitos</th><th>I. implícitos</th></tr></thead><tbody>
<tr><td>01/07/N</td><td></td><td></td><td>59.400,00</td><td>29.607,91</td><td></td><td></td></tr>
<tr><td>31/12/N</td><td>1.974,55</td><td></td><td>61.374,55</td><td></td><td>1.800,00</td><td>174,55</td></tr>
<tr><td>30/06/N+1</td><td>2.017,53</td><td>33.600,00</td><td>29.792,09</td><td>29.792,09</td><td>1.800,00</td><td>217,53</td></tr>
<tr><td>31/12/N+1</td><td>995,84</td><td></td><td>30.787,93</td><td></td><td>900,00</td><td>95,84</td></tr>
<tr><td>30/06/N+2</td><td>1.012,07</td><td>31.800,00</td><td>0,00</td><td></td><td>900,00</td><td>112,07</td></tr></tbody></table></div>` },

{ t: '3. Préstamos a interés variable', html: `
<p>Cuando el tipo está referenciado (por ejemplo, <b>Euribor + diferencial</b>) y se revisa, en la fecha de revisión:</p>
<ol><li>Se rehace el <b>cuadro del banco</b> con el nuevo tipo y el capital pendiente.</li>
<li>Se calcula una <b>nueva TIE</b>, que iguala el <b>coste amortizado en ese momento</b> (no el capital pendiente) con los nuevos pagos pendientes.</li>
<li>Se rehace el <b>cuadro de imputación</b> desde esa fecha con la nueva TIE. El coste amortizado de partida es el que ya se tenía, por lo que no hay asiento de ajuste.</li></ol>
<p>En el ejemplo del tema (préstamo de 15.000 € a 2 años, método francés con cuotas mensuales, gastos de 150 €, Euribor + 1,25 con revisión anual), al revisar el tipo cambian la cuota, el interés y la amortización de capital del cuadro del banco.</p>` },

{ t: '4. Arrendamientos (NRV 8ª)', html: `
<p>Un <b>arrendamiento</b> es cualquier acuerdo por el que el arrendador cede al arrendatario, a cambio de una suma de dinero, el derecho a usar un activo durante un tiempo determinado. La modificación de la NIIF 16 no se ha incorporado de momento al PGC.</p>
<h4>Arrendamiento financiero</h4>
<p>Es financiero cuando se <b>transfieren sustancialmente todos los riesgos y beneficios</b> inherentes a la propiedad del activo.</p>
<ul><li>Si hay <b>opción de compra</b> y no hay dudas razonables de que se ejercitará, se presume financiero.</li>
<li>Sin opción de compra, salvo prueba en contrario, es financiero cuando:
<ul><li>la propiedad se transfiere al arrendatario al final del contrato;</li>
<li>el plazo del contrato coincide con la vida útil del bien o cubre su mayor parte (<b>75 %</b> según los USGAAP);</li>
<li>al principio, el <b>valor actual de los pagos mínimos</b> cubre la práctica totalidad del valor razonable del activo (<b>90 %</b> según los USGAAP);</li>
<li>las características del activo restringen su utilidad al arrendatario;</li>
<li>el arrendatario puede cancelar el contrato pero asume las pérdidas del arrendador;</li>
<li>las variaciones del valor razonable del importe residual recaen sobre el arrendatario;</li>
<li>el arrendatario puede prorrogar con pagos sustancialmente inferiores a los de mercado.</li></ul></li></ul>
<p>Si no es financiero, es <b>operativo</b>: las cuotas son gasto del ejercicio en (621) Arrendamientos y cánones.</p>
<h4>Registro en el arrendatario</h4>
<p>Se registran el <b>activo</b> (material o intangible) y el <b>pasivo financiero</b> por el mismo importe: el <b>menor</b> entre:</p>
<ul><li>el <b>valor razonable</b> del bien, y</li>
<li>el <b>valor actual de los pagos mínimos</b> (incluida la opción de compra y excluidas las cuotas contingentes), descontados al <b>tipo de interés implícito</b> del contrato o, si no se puede determinar, al tipo del arrendatario para operaciones similares.</li></ul>
<p>La carga financiera se reparte con el <b>TIE</b>. Si el valor inicial es el VAPM, el TIE coincide con el tipo implícito y no hace falta calcularlo. Si es el valor razonable, hay que calcular el TIE. Las <b>cuotas contingentes</b> son gasto del ejercicio. Al activo se le aplican la amortización, el deterioro y la baja que correspondan a su naturaleza (no un criterio financiero).</p>
<p>Cuentas: (174) Acreedores por arrendamiento financiero a l/p y (524) a c/p. Los intereses se abonan a la propia (524). El IVA se paga con cada cuota.</p>
<div class="note"><b>Ejemplo del tema.</b> Vehículo de 30.000 € al contado; 3 cuotas anuales de 11.000 € y opción de compra de 1.000 €; tipo implícito del 4,92 %. Como el VAPM es mayor que 30.000 €, se registra por 30.000 € y se calcula el TIE: 6,43044 %.</div>` },

{ t: '5. Pólizas de crédito', html: `
<p>Con una póliza de crédito, la entidad pone a disposición un <b>límite</b> y el prestatario va disponiendo según sus necesidades, <b>pagando intereses solo por lo dispuesto</b>. Se distinguen el <b>crédito disponible</b> (el total al concederse) y el <b>crédito dispuesto</b> (lo utilizado).</p>
<p>En balance figura <b>solo lo dispuesto</b>, en (5201) <b>Deudas a c/p por crédito dispuesto</b>. El disponible se informa en la memoria (apartado 9.2.3).</p>
<h4>Cuentas de orden</h4>
<div class="tbl"><table><thead><tr><th>Operación</th><th>Debe</th><th>Haber</th></tr></thead><tbody>
<tr><td>Concesión: límite de la póliza</td><td>Crédito disponible</td><td>Póliza de crédito</td></tr>
<tr><td>Utilización del crédito</td><td>Crédito dispuesto</td><td>Crédito disponible</td></tr>
<tr><td>Ingreso en la cuenta (cobro de un cliente)</td><td>Crédito disponible</td><td>Crédito dispuesto</td></tr>
<tr><td>Cancelación</td><td>Póliza de crédito</td><td>Crédito dispuesto (saldo) y Crédito disponible (saldo)</td></tr></tbody></table></div>
<p>Los <b>gastos de formalización</b> de la póliza se imputan al resultado del ejercicio. Los <b>intereses</b> se registran (662) a (527) y se pagan (527) a (57).</p>` },

{ t: '6. Débitos por operaciones comerciales', html: `
<p>Son los pasivos financieros que se originan en la <b>compra de bienes y servicios por operaciones de tráfico</b> con pago aplazado (NRV 9ª, pasivos a coste amortizado).</p>
<p><b>Valoración inicial</b>: por su valor razonable (precio de la transacción ajustado por los costes atribuibles). Si vencen en <b>un año o menos</b> y <b>no tienen interés contractual</b>, se pueden valorar por su <b>valor nominal</b> cuando el efecto de no actualizar no sea significativo. <b>Es el caso más frecuente.</b></p>
<p><b>Valoración posterior</b>: a coste amortizado, imputando los intereses a PyG con el TIE. Los que se valoraron por el nominal siguen por ese importe.</p>
<h4>Ejemplos del tema</h4>
<ul><li>Compra de teléfonos por 1.700 € (IVA 21 %) a pagar en 3 meses: (600) y (472) a (400) por el nominal.</li>
<li>Se acepta una letra a 2 años por un nominal de 2.000 € por el importe de la compra: es una deuda a largo plazo valorada a coste amortizado. Al 31/12 se devengan 22,86 € con el TIE: (662) a (421) Proveedores, efectos comerciales a pagar a l/p.</li>
<li>Compra de mercaderías por 1.500 € (IVA al contado) pagando 1.580 € dentro de 8 meses: puede valorarse por el nominal o actualizar y devengar la diferencia como gasto financiero.</li></ul>` },
],

esquema: {
intro: `<p>Este tema registra las <b>deudas</b> de la empresa con terceros. Las de origen financiero (préstamos, proveedores de inmovilizado y arrendamientos financieros) se valoran a <b>coste amortizado con el TIE</b>, separando la parte a largo de la parte a corto plazo. Las pólizas de crédito usan <b>cuentas de orden</b> y las deudas comerciales a corto suelen ir por el <b>nominal</b>.</p>`,
registros: [
  '<b>Concesión</b> del préstamo por el importe neto de gastos, repartido entre l/p y c/p',
  '<b>Devengo de la carga financiera</b> al cierre y en cada vencimiento: explícito a (527) e implícito a la deuda',
  '<b>Pago de la cuota</b> y <b>reclasificación</b> de l/p a c/p',
  'Préstamos a <b>interés variable</b>: nuevo cuadro y nueva TIE en cada revisión',
  '<b>Proveedores de inmovilizado</b> con pago aplazado (173/523)',
  '<b>Arrendamiento financiero</b>: activo y deuda por el menor entre VR y VAPM, intereses, cuotas y amortización',
  '<b>Pólizas de crédito</b> con cuentas de orden',
  '<b>Débitos comerciales</b> por el nominal o a coste amortizado'
],
casos: [
{ k: 'A', t: 'Cálculos previos: cuadro del banco y TIE',
  nota: 'Haz siempre primero el cuadro del banco (lo que pagas) y después el TIE.',
  tablas: [
    { t: 'Cuadro del banco · cuota de amortización de capital constante', cab: ['Columna', 'Fórmula de cada celda'], filas: [
      ['K pendiente (inicio)', 'Nominal del préstamo'], ['Amort. K', 'Nominal / nº de cuotas'], ['Interés', 'K pendiente anterior × i del período (i anual / nº de pagos al año)'], ['Cuota', 'Amort. K + Interés'], ['K pendiente', 'K pendiente anterior − Amort. K']] },
    { t: 'Cuadro del banco · anualidad o cuota constante (método francés)', cab: ['Columna', 'Fórmula de cada celda'], filas: [
      ['Cuota', 'C₀ × i / [1 − (1 + i)^−n]'], ['Interés', 'K pendiente anterior × i'], ['Amort. K', 'Cuota − Interés'], ['K pendiente', 'K pendiente anterior − Amort. K']] },
    { t: 'TIE', cab: ['Concepto', 'Fórmula'], filas: [
      ['Importe inicial (CA₀)', 'Nominal − gastos de apertura y formalización a cargo de la empresa'], ['Ecuación del TIE', 'CA₀ = Cuota₁ / (1 + TIE)^t₁ + Cuota₂ / (1 + TIE)^t₂ + …'], ['Con TIR (períodos iguales)', 'TIE de la periodicidad de las cuotas (semestral, trimestral…)'], ['Con TIR NO PER (fechas)', 'TIE anual; t = días / 365']] }] },
{ k: 'B', t: 'Préstamo bancario a coste amortizado (interés fijo)',
  tablas: [{ t: 'Cuadro de imputación de la carga financiera y coste amortizado', cab: ['Columna', 'Fórmula de cada celda'], filas: [
    ['Coste amort. (inicio)', 'Nominal − gastos'], ['Imp. carga financiera', 'TIR: CA anterior × TIE · TIR NO PER: CA anterior × [(1 + TIE)^(días/365) − 1]'], ['Pagos', 'Cuota del cuadro del banco (solo en fechas de pago)'], ['Coste amortizado', 'CA anterior + Imp. CF − Pagos'], ['Reclasificación (inicio)', 'CA₀ − CA que quedará tras los pagos de los 12 meses siguientes = parte a c/p'], ['Reclasificación (en cada pago)', 'CA a l/p que había − CA que quedará tras los pagos de los 12 meses siguientes'], ['Int. explícito', 'Interés de la cuota del banco × (meses devengados / meses del período)'], ['Int. implícito', 'Imp. CF − Int. explícito']] }],
  asientos: [
    { t: 'Por la concesión', d: [['57', 'Nominal − gastos de apertura']], h: [['170', 'CA que quedará tras los pagos de los 12 meses siguientes'], ['520', 'CA₀ − parte a l/p']] },
    { t: 'Por el devengo de la carga financiera (31/12 y cada vencimiento)', d: [['662', 'Imp. CF del cuadro']], h: [['527', 'Int. explícito'], ['520', 'Int. implícito = Imp. CF − Int. explícito']] },
    { t: 'Por el pago de la cuota', d: [['520', 'Amort. K del cuadro del banco'], ['527', 'Interés del cuadro del banco']], h: [['57', 'Cuota']] },
    { t: 'Por la reclasificación de l/p a c/p', d: [['170', 'Columna «Reclasificación»']], h: [['520', 'Columna «Reclasificación»']] },
  ] },
{ k: 'C', t: 'Préstamo a interés variable: revisión del tipo',
  nota: 'En la fecha de revisión no hay asiento de ajuste: se parte del coste amortizado que ya se tenía.',
  tablas: [{ cab: ['Paso', 'Fórmula'], filas: [
    ['Nuevo tipo', 'Euribor en la fecha de revisión + diferencial'], ['Nuevo cuadro del banco', 'Sobre el K pendiente, con el nuevo tipo y las cuotas que quedan'], ['Nueva TIE', 'CA en la fecha de revisión = Σ nuevas cuotas / (1 + TIE)^t'], ['Nuevo cuadro de imputación', 'Desde la revisión, con la nueva TIE, partiendo del CA de ese momento']] }],
  asientos: [
    { t: 'Devengo con la nueva TIE', d: [['662', 'CA en la revisión × nueva TIE (prorrateado)']], h: [['527', 'Interés del nuevo cuadro del banco'], ['520', 'Imp. CF − Int. explícito']] },
  ] },
{ k: 'D', t: 'Proveedor de inmovilizado con pago aplazado',
  nota: 'Los gastos de formalización a cargo de la empresa reducen el valor inicial de la deuda. Los que paga el proveedor no afectan.',
  asientos: [
    { t: 'Por la compra', d: [['21x', 'Precio de adquisición'], ['472', 'Precio × 21%']], h: [['173', 'Parte de la deuda a l/p (CA tras los pagos de 12 meses)'], ['523', 'Deuda inicial − parte a l/p'], ['57', 'IVA + gastos de formalización a cargo de la empresa']] },
    { t: 'Por el devengo', d: [['662', 'Imp. CF']], h: [['527', 'Int. explícito'], ['523', 'Int. implícito']] },
    { t: 'Por el pago', d: [['523', 'Amort. K'], ['527', 'Interés']], h: [['57', 'Cuota']] },
    { t: 'Por la reclasificación', d: [['173', 'Reclasificación']], h: [['523', 'Reclasificación']] },
    { t: 'Por la amortización del bien', d: [['681', '(Precio − VR) / vida útil × meses/12']], h: [['281', '(Precio − VR) / vida útil × meses/12']] },
  ] },
{ k: 'E', t: 'Arrendamiento financiero (arrendatario)',
  tablas: [{ t: 'Valor inicial y cuadro', cab: ['Concepto', 'Fórmula'], filas: [
    ['VAPM', 'Σ Cuota / (1 + i implícito)^t + Opción de compra / (1 + i)^n'], ['Valor inicial', 'Mínimo (valor razonable ; VAPM)'], ['TIE', 'Si se toma el VAPM: el tipo implícito. Si se toma el VR: VR = Σ pagos / (1 + TIE)^t'], ['Imp. CF', 'CA anterior × [(1 + TIE)^(meses/12) − 1]'], ['Coste amortizado', 'CA anterior + Imp. CF − Pago'], ['Reclasificación', 'CA a l/p que había − CA tras el pago a 12 meses vista']] }],
  asientos: [
    { t: 'Por la firma del contrato', d: [['218', 'Mínimo (VR ; VAPM)']], h: [['524', 'Valor inicial − parte a l/p'], ['174', 'CA tras el primer pago']] },
    { t: 'Por el devengo de los intereses', d: [['662', 'Imp. CF']], h: [['524', 'Imp. CF']] },
    { t: 'Por el pago de la cuota', d: [['524', 'Cuota sin IVA'], ['472', 'Cuota × 21%']], h: [['57', 'Cuota × 1,21']] },
    { t: 'Por la reclasificación', d: [['174', 'Reclasificación']], h: [['524', 'Reclasificación']] },
    { t: 'Por la amortización del bien', d: [['681', '(Valor inicial − VR) / vida útil × meses/12']], h: [['281', 'Ídem']] },
  ] },
{ k: 'F', t: 'Arrendamiento operativo',
  asientos: [
    { t: 'Por la cuota', d: [['621', 'Cuota'], ['472', 'Cuota × 21%']], h: [['4751', 'Cuota × 19% (si es un local)'], ['57', 'Cuota + IVA − retención']] },
  ] },
{ k: 'G', t: 'Póliza de crédito',
  nota: 'Cada operación contable con la póliza va acompañada de su asiento en cuentas de orden.',
  asientos: [
    { t: 'Por la concesión', d: [['—CDN', 'Límite de la póliza']], h: [['—PC', 'Límite de la póliza']] },
    { t: 'Por un pago con la póliza', d: [['6xx / 4xx', 'Importe pagado', null, 'Gasto, proveedor, nómina…']], h: [['5201', 'Importe pagado']] },
    { t: 'Cuentas de orden del pago', d: [['—CDS', 'Importe pagado']], h: [['—CDN', 'Importe pagado']] },
    { t: 'Por un cobro ingresado en la póliza', d: [['5201', 'Importe cobrado']], h: [['430', 'Importe cobrado']] },
    { t: 'Cuentas de orden del cobro', d: [['—CDN', 'Importe cobrado']], h: [['—CDS', 'Importe cobrado']] },
    { t: 'Por los intereses', d: [['662', 'Intereses']], h: [['527', 'Intereses']] },
    { t: 'Por la cancelación', d: [['5201', 'Saldo de (5201)']], h: [['57', 'Saldo de (5201)']] },
    { t: 'Cuentas de orden de la cancelación', d: [['—PC', 'Límite']], h: [['—CDS', 'Saldo de Crédito dispuesto'], ['—CDN', 'Límite − dispuesto']] },
  ] },
{ k: 'H', t: 'Débitos por operaciones comerciales',
  asientos: [
    { t: 'Compra a ≤ 1 año sin interés contractual (por el nominal)', d: [['600', 'Precio'], ['472', 'Precio × 21%']], h: [['400', 'Precio × 1,21']] },
    { t: 'Aceptación de una letra a largo plazo', d: [['400', 'Importe de la deuda']], h: [['421', 'Valor actual de la letra']] },
    { t: 'Devengo al cierre de la letra a largo', d: [['662', 'CA × [(1 + TIE)^(días/365) − 1]']], h: [['421', 'Ídem']] },
  ] },
],
claves: [
  'Valor inicial = <b>nominal − gastos</b> a cargo de la empresa. Ese es el CA₀ con el que se calcula el TIE.',
  'El <b>interés explícito</b> va a (527) y el <b>implícito</b>, a la propia deuda (520, 523, 524). En arrendamientos, toda la carga va a (524).',
  'Devenga siempre al <b>31/12</b> y en cada vencimiento, <b>antes</b> de pagar la cuota.',
  'Reclasificación: lo que se paga en los <b>12 meses siguientes</b> va a corto. Comprueba que el CA final de la tabla sea 0.',
  'TIR → TIE del período (CA × TIE). TIR NO PER → TIE anual (CA × [(1 + TIE)^(d/365) − 1]).',
  'Arrendamiento: activo = mínimo (VR ; VAPM). La amortización del bien sigue su vida útil, no el plazo del contrato (salvo que no haya opción de compra).',
  'Póliza: balance solo con lo <b>dispuesto</b> (5201). Disponible = límite − dispuesto.'
]
},

test: [
{ q: 'En relación con la clasificación de los pasivos financieros a efectos de su valoración:', o: ['Son dos categorías: débitos y partidas a pagar, y otros pasivos a valor razonable con cambios en PyG.', 'Los débitos por operaciones no comerciales podrán valorarse inicialmente por su valor nominal cuando venzan a corto y no haya tipo de interés contractual.', 'Una deuda por la compra de un inmovilizado es un débito comercial cuando el inmovilizado se usa en la actividad principal.', 'Si la deuda con un proveedor de materias primas se valora inicialmente por su valor razonable, su valoración posterior debe ser a coste amortizado.'], a: 3, e: 'Las categorías actuales son «coste amortizado» y «valor razonable con cambios en PyG». La opción del nominal es solo para débitos comerciales. Las deudas por compra de inmovilizado son no comerciales.', f: 'Test Temas 1-4, marzo 2017 (modelo A), pregunta 16' },
{ k: 'cuenta', q: 'En relación con la carga financiera de las deudas por operaciones no comerciales:', o: ['Los intereses implícitos se registran siempre en la cuenta del principal a largo plazo.', 'Los intereses explícitos se registran, en cualquier caso, en una cuenta específica de deuda por intereses.', 'La TIE de una deuda siempre debe ser superior al tipo nominal.', 'La carga financiera solo se imputa al cierre si coincide con el pago de una cuota.'], a: 1, e: 'Explícitos a (527)/(528). Los implícitos van a la cuenta de la deuda, normalmente la de corto plazo (520). La carga se devenga siempre al cierre.', f: 'Test Temas 1-4, marzo 2017 (modelo A), pregunta 17' },
{ q: 'En relación con los préstamos a tipo de interés variable:', o: ['Al revisar el tipo, el coste amortizado debe hacerse coincidir con el capital pendiente.', 'Un incremento del tipo nominal siempre supone un incremento de la TIE.', 'La comisión de apertura debe imputarse a PyG entre la concesión y la primera revisión.', 'En el método francés, tras la revisión solo cambian el interés y la cuota, no la amortización de capital.'], a: 1, e: 'Al revisar se calcula una nueva TIE partiendo del coste amortizado de ese momento (no se iguala al capital pendiente). En el método francés también cambia la amortización de capital.', f: 'Test Temas 1-4, marzo 2017 (modelo A), pregunta 18' },
{ q: 'En relación con los arrendamientos:', o: ['Para que sea financiero es necesario que exista opción de compra.', 'Un arrendamiento que no pueda calificarse como financiero es operativo.', 'El activo se registra por el menor entre VR y VAPM, pero el pasivo siempre por el valor razonable.', 'El activo debe amortizarse con un criterio financiero.'], a: 1, e: 'NRV 8ª: operativo es el que no resulta ser financiero. Activo y pasivo se registran por el mismo importe, y el activo se amortiza según su naturaleza.', f: 'Test Temas 1-4, marzo 2017 (modelo A), pregunta 19' },
{ k: 'calculo', q: 'En relación con la valoración de los pasivos financieros:', o: ['En un préstamo con comisión de apertura, el coste amortizado siempre es menor que el capital pendiente durante la vida del préstamo.', 'Los débitos comerciales a corto sin interés contractual deben valorarse por su nominal.', 'La TIE de un arrendamiento financiero debe coincidir con el tipo implícito.', 'El interés implícito del cuadro recoge la comisión de apertura y también el interés nominal devengado.'], a: 0, e: 'La comisión reduce el valor inicial y se va imputando hasta el vencimiento, así que el CA queda por debajo del capital pendiente. El nominal es una opción («podrán»), no una obligación.', f: 'Test Temas 1-4, marzo 2017 (modelo A), pregunta 20' },
{ k: 'cuenta', q: 'El interés explícito devengado al 31/12 de un préstamo bancario se abona a:', o: ['(520) Deudas a c/p con entidades de crédito', '(527) Intereses a c/p de deudas con entidades de crédito', '(662) Intereses de deudas', '(170) Deudas a l/p con entidades de crédito'], a: 1, e: 'El explícito se lleva a la cuenta específica de intereses. El implícito, a (520).', f: 'Tema 3, apartado 3.2' },
{ k: 'cuenta', q: 'El devengo de los intereses de un arrendamiento financiero se registra:', o: ['(662) a (524) por toda la carga financiera', '(662) a (527)', '(621) a (524)', '(524) a (662)'], a: 0, e: 'En los arrendamientos financieros toda la carga financiera se abona a la propia deuda (524).', f: 'Tema 3, apartado 3.2 · Arrendamiento' },
{ k: 'cuenta', q: 'Las cuotas de un arrendamiento operativo se registran en:', o: ['(174) y (524)', '(621) Arrendamientos y cánones, gasto de PyG', '(218) Elementos de transporte', '(662) Intereses de deudas'], a: 1, e: 'En el operativo no se registra el activo: la cuota es un gasto del ejercicio.', f: 'Tema 3, apartado 3.2 · Arrendamiento' },
{ k: 'cuenta', q: 'Cuando se paga a un proveedor con cargo a la póliza de crédito, el asiento en cuentas de orden es:', o: ['Crédito disponible a Póliza de crédito', 'Crédito dispuesto a Crédito disponible', 'Crédito disponible a Crédito dispuesto', 'Póliza de crédito a Crédito dispuesto'], a: 1, e: 'Al utilizar la póliza aumenta lo dispuesto y disminuye lo disponible.', f: 'Tema 3, apartado 3.2 · Pólizas' },
{ k: 'cuenta', q: 'Un cliente paga una factura ingresando el dinero en la póliza de crédito. El asiento contable es:', o: ['(572) a (430)', '(5201) a (430)', '(430) a (5201)', '(5201) a (572)'], a: 1, e: 'El ingreso reduce la deuda dispuesta. En cuentas de orden: Crédito disponible a Crédito dispuesto.', f: 'Tema 3, ejemplo de póliza' },
{ k: 'calculo', q: 'Préstamo de 60.000 € con un 1 % de comisión de apertura a cargo de la empresa. El valor inicial de la deuda es:', o: ['60.000 €', '59.400 €', '60.600 €', '59.400 € en (170) y 600 € en (662)'], a: 1, e: 'Valor razonable de la contraprestación recibida ajustado por los costes de transacción: 60.000 − 600.', f: 'Tema 3, apartado 3.2' },
{ k: 'calculo', q: 'Un préstamo se registra con TIR NO PER y TIE = 6,346 %. Coste amortizado al 01/07: 19.900 €. La carga financiera devengada hasta el 31/12 (183 días) es:', o: ['19.900 × 6,346 % = 1.262,85', '19.900 × 6,346 % × 183/365', '19.900 × [(1,06346)^(183/365) − 1]', '19.900 × 6 % / 2'], a: 2, e: 'Con TIR NO PER el TIE es anual y se capitaliza por días: 623,48 € en el ejercicio 3.', f: 'Ejercicio 3 del Tema 3' },
{ k: 'calculo', q: 'En un arrendamiento financiero, el VR del bien es 36.000 € y el VAPM 38.611,52 €. Se registra el activo por:', o: ['38.611,52 €', '36.000 €, y el TIE hay que calcularlo', '36.000 €, con el tipo implícito como TIE', 'La media de ambos'], a: 1, e: 'El menor de los dos. Como no es el VAPM, el TIE no coincide con el implícito y hay que calcularlo: 8,93051 %.', f: 'Ejercicio 9 del Tema 3' },
{ q: 'Según los USGAAP citados en clase, un contrato es financiero por el plazo si cubre al menos:', o: ['El 50 % de la vida útil', 'El 75 % de la vida útil', 'El 90 % de la vida útil', 'El 100 % de la vida útil'], a: 1, e: 'Y por el valor: VAPM ≥ 90 % del valor razonable.', f: 'Tema 3, apartado 3.2 · Arrendamiento' },
{ q: 'En el balance, una póliza de crédito figura por:', o: ['El límite concedido', 'El importe dispuesto, en (5201)', 'El importe disponible', 'No figura; solo en cuentas de orden'], a: 1, e: 'El disponible se informa en la memoria.', f: 'Tema 3, apartado 3.2 · Pólizas' },
{ k: 'cuenta', q: 'Los gastos de formalización de una póliza de crédito se registran:', o: ['Reduciendo la deuda dispuesta', 'Como gasto del ejercicio', 'En (5201)', 'En cuentas de orden'], a: 1, e: 'En el ejemplo de clase, los 72 € de formalización se imputan al resultado del ejercicio.', f: 'Tema 3, ejemplo de póliza' },
{ q: 'En un préstamo a interés variable, al revisar el tipo:', o: ['Se registra un ajuste entre el CA y el capital pendiente', 'Se calcula una nueva TIE partiendo del coste amortizado de esa fecha', 'Se mantiene la TIE inicial', 'Se da de baja el préstamo y se registra uno nuevo'], a: 1, e: 'Nuevo cuadro del banco y nueva TIE sobre el CA de ese momento, sin asiento de ajuste.', f: 'Ejercicio 18 del Tema 3 (prueba 2025-26)' },
{ k: 'cuenta', q: 'Los gastos de formalización de una deuda con un proveedor de inmovilizado que paga el propio proveedor:', o: ['Reducen el valor inicial de la deuda', 'No afectan al valor de la deuda de la empresa', 'Son gasto de la empresa', 'Aumentan el valor del inmovilizado'], a: 1, e: 'Solo ajustan la deuda los costes de transacción a cargo de la empresa (ejercicios 11 y 14).', f: 'Ejercicio 11 del Tema 3' },
],

ejercicios: [
{ id: 't3e1', t: 'Ejercicio 1 · Póliza de crédito', f: 'Ejercicios Tema 3 · solución oficial',
  enun: `<p>El <b>01/02/N</b> la sociedad X formaliza una póliza de crédito de <b>10.000 €</b>.</p>
<ul><li><b>15/02</b>: paga a un abogado 5.000 € (IVA 21 %, retención 15 %) con la póliza.</li>
<li><b>28/02</b>: paga un anticipo a un trabajador de 1.200 € con la póliza.</li>
<li><b>10/03</b>: paga con la póliza la cuota de un préstamo: 2.000 € de capital y 600 € de intereses.</li>
<li><b>20/03</b>: cobra una letra de un cliente de 12.000 €. Con esa liquidez cancela la póliza; el banco cobra 100 € de intereses.</li></ul>
<p>Usa las cuentas de orden: Póliza de crédito, Crédito dispuesto y Crédito disponible.</p>`,
  pasos: [
    { fecha: '01/02/N', c: 'Por la concesión de la póliza (cuentas de orden)', d: [['—CDN', 'Límite de la póliza', 10000]], h: [['—PC', 'Límite de la póliza', 10000]] },
    { fecha: '15/02/N', c: 'Por el pago al abogado con la póliza', d: [['623', 'Honorarios', 5000], ['472', '5.000 × 21%', 1050]], h: [['5201', '5.000 + 1.050 − 750', 5300], ['4751', '5.000 × 15%', 750]] },
    { fecha: '15/02/N', c: 'Cuentas de orden del pago', d: [['—CDS', 'Importe dispuesto', 5300]], h: [['—CDN', 'Importe dispuesto', 5300]] },
    { fecha: '28/02/N', c: 'Por el anticipo al trabajador', d: [['460', 'Anticipo', 1200]], h: [['5201', 'Anticipo', 1200]] },
    { fecha: '28/02/N', c: 'Cuentas de orden del anticipo', d: [['—CDS', 'Importe dispuesto', 1200]], h: [['—CDN', 'Importe dispuesto', 1200]] },
    { fecha: '10/03/N', c: 'Por el pago de la cuota del préstamo', d: [['520', 'Amortización de capital', 2000], ['527', 'Intereses', 600]], h: [['5201', 'Cuota total', 2600]] },
    { fecha: '10/03/N', c: 'Cuentas de orden de la cuota', d: [['—CDS', 'Importe dispuesto', 2600]], h: [['—CDN', 'Importe dispuesto', 2600]] },
    { fecha: '20/03/N', c: 'Por el cobro de la letra', d: [['57', 'Nominal de la letra', 12000]], h: [['431', 'Nominal de la letra', 12000]] },
    { fecha: '20/03/N', c: 'Por la cancelación de lo dispuesto', d: [['5201', 'Saldo de (5201) = 5.300 + 1.200 + 2.600', 9100]], h: [['57', 'Saldo de (5201)', 9100]] },
    { fecha: '20/03/N', c: 'Cuentas de orden de la cancelación', d: [['—PC', 'Límite', 10000]], h: [['—CDS', 'Saldo de Crédito dispuesto', 9100], ['—CDN', '10.000 − 9.100', 900]] },
    { fecha: '20/03/N', c: 'Por el devengo de los intereses', d: [['662', 'Intereses', 100]], h: [['527', 'Intereses', 100]] },
    { fecha: '20/03/N', c: 'Por el pago de los intereses', d: [['527', 'Intereses', 100]], h: [['57', 'Intereses', 100]] },
  ] },

{ id: 't3e2', t: 'Ejercicio 2 · Póliza de crédito con nómina y compras', f: 'Ejercicios Tema 3 · solución oficial',
  enun: `<p>El <b>01/06/N</b> se formaliza una póliza de crédito de <b>20.000 €</b>. Con la póliza:</p>
<ul><li><b>30/06</b>: nómina. Sueldo bruto 3.100 €; SS empresa 650 €; IRPF 830 €; SS trabajador 90 €.</li>
<li><b>15/07</b>: mercaderías por 6.500 € (IVA 21 %) y transporte a su cargo 350 € (IVA 21 %), al contado.</li>
<li><b>20/07</b>: un ordenador por 3.000 € y un programa de contabilidad por 800 € (IVA 21 %), al contado.</li></ul>
<p>El <b>31/07</b> vende al contado por 15.000 € (IVA 21 %) una furgoneta que costó 32.000 € y estaba amortizada en 20.000 €. El <b>01/08</b> cancela la póliza y paga 270 € de intereses.</p>`,
  pasos: [
    { fecha: '01/06/N', c: 'Por la concesión de la póliza (cuentas de orden)', d: [['—CDN', 'Límite', 20000]], h: [['—PC', 'Límite', 20000]] },
    { fecha: '30/06/N', c: 'Por la nómina pagada con la póliza', d: [['640', 'Sueldo bruto', 3100], ['642', 'SS a cargo de la empresa', 650]], h: [['476', '650 + 90', 740], ['4751', 'Retención IRPF', 830], ['5201', '3.100 − 830 − 90 = líquido', 2180]] },
    { fecha: '30/06/N', c: 'Cuentas de orden de la nómina', d: [['—CDS', 'Líquido pagado', 2180]], h: [['—CDN', 'Líquido pagado', 2180]] },
    { fecha: '15/07/N', c: 'Por la compra de mercaderías y el transporte', d: [['600', '6.500 + 350', 6850], ['472', '6.850 × 21%', 1438.5]], h: [['5201', '6.850 × 1,21', 8288.5]], e: 'El transporte a cargo del comprador forma parte del precio de compra.' },
    { fecha: '15/07/N', c: 'Cuentas de orden de la compra', d: [['—CDS', 'Importe pagado', 8288.5]], h: [['—CDN', 'Importe pagado', 8288.5]] },
    { fecha: '20/07/N', c: 'Por el ordenador y el programa', d: [['217', 'Ordenador', 3000], ['206', 'Programa informático', 800], ['472', '3.800 × 21%', 798]], h: [['5201', '3.800 × 1,21', 4598]] },
    { fecha: '20/07/N', c: 'Cuentas de orden', d: [['—CDS', 'Importe pagado', 4598]], h: [['—CDN', 'Importe pagado', 4598]] },
    { fecha: '31/07/N', c: 'Por la venta de la furgoneta', d: [['2818', 'Amortización acumulada', 20000], ['57', '15.000 × 1,21', 18150]], h: [['218', 'Precio de adquisición', 32000], ['477', '15.000 × 21%', 3150], ['771', '15.000 − (32.000 − 20.000)', 3000]], e: 'La solución de clase usa (217) y (2817); aquí se usan las cuentas del PGC para elementos de transporte: (218) y (2818).' },
    { fecha: '01/08/N', c: 'Por la cancelación de lo dispuesto', d: [['5201', '2.180 + 8.288,50 + 4.598', 15066.5]], h: [['57', 'Saldo de (5201)', 15066.5]] },
    { fecha: '01/08/N', c: 'Cuentas de orden de la cancelación', d: [['—PC', 'Límite', 20000]], h: [['—CDS', 'Saldo dispuesto', 15066.5], ['—CDN', '20.000 − 15.066,50', 4933.5]] },
    { fecha: '01/08/N', c: 'Por el devengo de los intereses', d: [['662', 'Intereses', 270]], h: [['527', 'Intereses', 270]] },
    { fecha: '01/08/N', c: 'Por el pago de los intereses', d: [['527', 'Intereses', 270]], h: [['57', 'Intereses', 270]] },
  ] },

{ id: 't3e3', t: 'Ejercicio 3 · Préstamo a interés fijo (anualidad constante)', f: 'Ejercicios Tema 3 · solución oficial (TIR NO PER)',
  enun: `<p>El <b>01/07/2020</b> nos conceden un préstamo de <b>20.000 €</b> a devolver en <b>dos años</b> por el sistema de <b>anualidad constante</b>. Interés del <b>6 % anual</b>. Comisión de apertura a nuestro cargo: <b>0,5 %</b> del nominal.</p>
<p>Calcula los cuadros (TIE con TIR NO PER) y registra todos los asientos hasta el pago de la última cuota.</p>
<p class="sub">Días: 01/07/20 a 31/12/20 = 183 · 31/12/20 a 01/07/21 = 182 · 01/07/21 a 31/12/21 = 183 · 31/12/21 a 01/07/22 = 182.</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Cuadro de amortización del préstamo (cuadro del banco)',
      cab: ['Fecha', 'Interés', 'Amort. K', 'Anualidad', 'K pendiente'],
      fx: ['', 'K pendiente anterior × 6%', 'Anualidad − Interés', '20.000 × 0,06 / [1 − 1,06^−2]', 'K pendiente anterior − Amort. K'],
      filas: [['01/07/20', null, null, null, 20000], ['01/07/21', 1200, 9708.74, 10908.74, 10291.26], ['01/07/22', 617.48, 10291.26, 10908.74, 0]],
      e: 'La anualidad constante sale de la fórmula del método francés: 10.908,74 €.' },
    { tipo: 'tabla', c: 'TIE y cuadro de imputación de la carga financiera',
      tie: { l: 'TIE anual (TIR NO PER)', v: 6.346, tol: 0.01, fx: '19.900 = 10.908,74 / (1 + i)^(365/365) + 10.908,74 / (1 + i)^(730/365)' },
      cab: ['Fecha', 'Imp. CF', 'Pagos', 'Coste amort.', 'Reclasif.', 'Int. explícito', 'Int. implícito'],
      fx: ['', 'CA anterior × [(1 + TIE)^(días/365) − 1]', 'Anualidad del banco', 'CA anterior + Imp. CF − Pagos', 'CA₀ − CA tras el pago del 01/07/21; después, todo lo que queda', 'Interés del banco × 6/12', 'Imp. CF − Int. explícito'],
      filas: [
        ['01/07/20', null, null, 19900, 9642.25, null, null],
        ['31/12/20', 623.48, null, 20523.48, null, 600, 23.48],
        ['01/07/21', 643.01, 10908.74, 10257.75, 10257.75, 600, 43.01],
        ['31/12/21', 321.38, null, 10579.13, null, 308.74, 12.64],
        ['01/07/22', 329.61, 10908.74, 0, null, 308.74, 20.87]],
      e: 'CA₀ = 20.000 − 0,5 % = 19.900. La parte a corto al inicio (9.642,25) es lo que se cancelará con la primera anualidad: 19.900 − 10.257,75.' },
    { fecha: '01/07/20', c: 'Por la concesión del préstamo', d: [['57', '20.000 − 0,5% × 20.000', 19900]], h: [['170', 'CA tras el pago del 01/07/21', 10257.75], ['520', '19.900 − 10.257,75', 9642.25]] },
    { fecha: '31/12/20', c: 'Por el devengo de los intereses al cierre', d: [['662', '19.900 × [(1 + TIE)^(183/365) − 1]', 623.48]], h: [['527', '1.200 × 6/12', 600], ['520', '623,48 − 600', 23.48]] },
    { fecha: '01/07/21', c: 'Por el devengo hasta el vencimiento', d: [['662', '20.523,48 × [(1 + TIE)^(182/365) − 1]', 643.01]], h: [['527', '1.200 × 6/12', 600], ['520', '643,01 − 600', 43.01]] },
    { fecha: '01/07/21', c: 'Por el pago de la primera anualidad', d: [['527', 'Interés del banco', 1200], ['520', 'Amort. K del banco', 9708.74]], h: [['57', 'Anualidad', 10908.74]] },
    { fecha: '01/07/21', c: 'Por la reclasificación de l/p a c/p', d: [['170', 'Saldo de (170)', 10257.75]], h: [['520', 'Saldo de (170)', 10257.75]] },
    { fecha: '31/12/21', c: 'Por el devengo al cierre', d: [['662', '10.257,75 × [(1 + TIE)^(183/365) − 1]', 321.38]], h: [['527', '617,48 × 6/12', 308.74], ['520', '321,38 − 308,74', 12.64]] },
    { fecha: '01/07/22', c: 'Por el devengo hasta el vencimiento', d: [['662', '10.579,13 × [(1 + TIE)^(182/365) − 1]', 329.61]], h: [['527', '617,48 × 6/12', 308.74], ['520', '329,61 − 308,74', 20.87]] },
    { fecha: '01/07/22', c: 'Por el pago de la última anualidad', d: [['527', 'Interés del banco', 617.48], ['520', 'Amort. K del banco', 10291.26]], h: [['57', 'Anualidad', 10908.74]] },
  ] },

{ id: 't3e9', t: 'Ejercicio 9 · Arrendamiento financiero de una furgoneta', f: 'Ejercicios Tema 3 · solución oficial (TIR NO PER)',
  enun: `<p>El <b>01/01/2020</b> una empresa adquiere una furgoneta mediante arrendamiento financiero: <b>4 cuotas anuales de 10.000 €</b> (IVA 21 %) más una <b>opción de compra de 5.000 €</b> que se paga con la última cuota. Tipo de interés implícito: <b>6 %</b>.</p>
<p>Valor razonable de la furgoneta: <b>36.000 €</b>. Vida útil: <b>5 años</b>, valor residual <b>6.000 €</b>.</p>
<p>Registra todos los asientos hasta el <b>31/12/N+1</b>. Las cuotas se pagan el 31/12 de cada año.</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Valor inicial del activo y de la deuda', pedir0: true,
      cab: ['Concepto', 'Importe'], fx: ['', ''],
      filas: [['Valor razonable', 36000], ['VAPM = 10.000/1,06 + 10.000/1,06² + 10.000/1,06³ + 15.000/1,06⁴', 38611.52], ['Valor inicial = mínimo (VR ; VAPM)', 36000]],
      e: 'Como se toma el valor razonable y no el VAPM, el TIE no coincide con el tipo implícito y hay que calcularlo: 36.000 = 10.000/(1+i) + 10.000/(1+i)² + 10.000/(1+i)³ + 15.000/(1+i)⁴.' },
    { tipo: 'tabla', c: 'TIE y cuadro de imputación de la carga financiera',
      tie: { l: 'TIE anual (TIR NO PER)', v: 8.93051, tol: 0.01, fx: '36.000 = 10.000/(1+i) + 10.000/(1+i)² + 10.000/(1+i)³ + 15.000/(1+i)⁴' },
      cab: ['Fecha', 'Imp. CF', 'Pagos', 'Coste amort.', 'Reclasif.'],
      fx: ['', 'CA anterior × TIE', 'Cuota (y opción de compra al final)', 'CA anterior + Imp. CF − Pagos', 'Próximo pago − Imp. CF del próximo año'],
      filas: [
        ['01/01/20', null, null, 36000, 6794.21],
        ['31/12/20', 3205.79, 10000, 29205.79, 7384.32],
        ['31/12/21', 2615.68, 10000, 21821.48, 8051.23],
        ['31/12/22', 1948.77, 10000, 13770.25, 13770.25],
        ['31/12/23', 1229.75, 15000, 0, null]] },
    { fecha: '01/01/N', c: 'Por la firma del contrato', d: [['218', 'Mínimo (VR ; VAPM)', 36000]], h: [['524', '36.000 − 29.205,79', 6794.21], ['174', 'CA tras el primer pago', 29205.79]] },
    { fecha: '31/12/N', c: 'Por el devengo de los intereses', d: [['662', '36.000 × TIE', 3205.79]], h: [['524', '36.000 × TIE', 3205.79]] },
    { fecha: '31/12/N', c: 'Por el pago de la primera cuota', d: [['524', 'Cuota', 10000], ['472', '10.000 × 21%', 2100]], h: [['57', '10.000 × 1,21', 12100]] },
    { fecha: '31/12/N', c: 'Por la reclasificación', d: [['174', 'Columna «Reclasif.»', 7384.32]], h: [['524', 'Columna «Reclasif.»', 7384.32]] },
    { fecha: '31/12/N', c: 'Por la amortización de la furgoneta', d: [['681', '(36.000 − 6.000) / 5', 6000]], h: [['2818', '(36.000 − 6.000) / 5', 6000, 'Amortización acumulada de elementos de transporte']] },
    { fecha: '31/12/N+1', c: 'Por el devengo de los intereses', d: [['662', '29.205,79 × TIE', 2615.68]], h: [['524', '29.205,79 × TIE', 2615.68]] },
    { fecha: '31/12/N+1', c: 'Por el pago de la segunda cuota', d: [['524', 'Cuota', 10000], ['472', '10.000 × 21%', 2100]], h: [['57', '10.000 × 1,21', 12100]] },
    { fecha: '31/12/N+1', c: 'Por la reclasificación', d: [['174', 'Columna «Reclasif.»', 8051.23]], h: [['524', 'Columna «Reclasif.»', 8051.23]] },
    { fecha: '31/12/N+1', c: 'Por la amortización de la furgoneta', d: [['681', '(36.000 − 6.000) / 5', 6000]], h: [['2818', '(36.000 − 6.000) / 5', 6000, 'Amortización acumulada de elementos de transporte']] },
  ] },

{ id: 't3e11', t: 'Ejercicio 11 · Instalación comprada con deuda al proveedor', f: 'Ejercicios Tema 3 · solución oficial',
  enun: `<p>CFS, S.A. adquiere el <b>01/06/19</b> una instalación técnica por <b>80.000 €</b> (IVA 21 %), vida útil 8 años y valor residual nulo. Paga el IVA al contado y deja a deber el resto al proveedor:</p>
<ul><li>2 años, <b>cuotas semestrales</b>, cuota de amortización de capital constante.</li>
<li>Interés del <b>5 % anual</b>.</li>
<li>Gastos de formalización de <b>500 €</b>: la mitad a cargo de CFS y la otra mitad del proveedor, pagados al contado.</li></ul>
<p>TIE anual (TIR NO PER): <b>5,33265 %</b>. Días: 1/6/19–30/11/19 = 182 · 30/11/19–31/12/19 = 31 · 31/12/19–31/5/20 = 152 · 31/5/20–30/11/20 = 183 · 30/11/20–31/12/20 = 31 · 31/12/20–31/5/21 = 151.</p>
<p>Registra los asientos hasta el <b>31/12/19</b>.</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Cuadro del banco (del proveedor)',
      cab: ['Fecha', 'K pendiente', 'Amort. K', 'Interés', 'Cuota'],
      fx: ['', 'K pendiente anterior − Amort. K', '80.000 / 4', 'K pendiente anterior × 5% / 2', 'Amort. K + Interés'],
      filas: [['1/6/19', 80000, null, null, null], ['30/11/19', 60000, 20000, 2000, 22000], ['31/5/20', 40000, 20000, 1500, 21500], ['30/11/20', 20000, 20000, 1000, 21000], ['31/5/21', 0, 20000, 500, 20500]] },
    { tipo: 'tabla', c: 'Cuadro de imputación de la carga financiera',
      cab: ['Fecha', 'Imp. CF', 'Pago', 'Coste amort.', 'Reclasif.', 'Int. explícito', 'Int. implícito'],
      fx: ['', 'CA anterior × [(1,0533265)^(días/365) − 1]', 'Cuota del banco', 'CA anterior + Imp. CF − Pago', 'CA a l/p que había − CA tras los pagos de 12 meses', 'Interés del banco × meses/6', 'Imp. CF − Int. explícito'],
      filas: [
        ['1/6/19', null, null, 79750, 39827.79, null, null],
        ['30/11/19', 2092.95, 22000, 59842.95, 19946.45, 2000, 92.95],
        ['31/12/19', 264.64, null, 60107.59, null, 250, 14.64],
        ['31/5/20', 1314.62, 21500, 39922.21, 19975.76, 1250, 64.62],
        ['30/11/20', 1053.55, 21000, 19975.76, null, 1000, 53.55],
        ['31/12/20', 88.34, null, 20064.09, null, 83.33, 5.01],
        ['31/5/21', 435.9, 20500, 0, null, 416.67, 19.23]],
      e: 'CA₀ = 80.000 − 250 (solo la mitad de los gastos es de CFS). La parte a c/p al inicio es 79.750 − 39.922,21 (CA que quedará tras los dos pagos de los próximos 12 meses).' },
    { fecha: '01/06/19', c: 'Por la compra de la instalación a crédito', d: [['212', 'Precio de adquisición', 80000], ['472', '80.000 × 21%', 16800]], h: [['173', 'CA tras los pagos de 12 meses', 39922.21], ['523', '79.750 − 39.922,21', 39827.79], ['57', '16.800 + 250', 17050]], e: 'Los 250 € de gastos a cargo de CFS reducen la deuda (79.750) y se pagan al contado junto con el IVA.' },
    { fecha: '30/11/19', c: 'Por el devengo de la carga financiera', d: [['662', '79.750 × [(1+TIE)^(182/365) − 1]', 2092.95]], h: [['523', '2.092,95 − 2.000', 92.95], ['527', 'Interés del banco', 2000]] },
    { fecha: '30/11/19', c: 'Por el pago de la cuota', d: [['523', 'Amort. K', 20000], ['527', 'Interés', 2000]], h: [['57', 'Cuota', 22000]] },
    { fecha: '30/11/19', c: 'Por la reclasificación', d: [['173', '39.922,21 − 19.975,76', 19946.45]], h: [['523', '39.922,21 − 19.975,76', 19946.45]] },
    { fecha: '31/12/19', c: 'Por el devengo al cierre', d: [['662', '59.842,95 × [(1+TIE)^(31/365) − 1]', 264.64]], h: [['523', '264,64 − 250', 14.64], ['527', '1.500 × 1/6', 250]] },
    { fecha: '31/12/19', c: 'Por la amortización de la instalación', d: [['681', '80.000 / 8 × 7/12', 5833.33]], h: [['2812', '80.000 / 8 × 7/12', 5833.33]] },
  ],
  preguntas: [{ q: 'a) Clasificación y valoración de la deuda', a: 'Débito por operación no comercial dentro de los <b>pasivos financieros a coste amortizado</b> (NRV 9ª). Valoración inicial: valor razonable de la contraprestación recibida ajustado por los gastos. Valoración posterior: a coste amortizado.' },
    { q: 'c) Expresión del TIE', a: '79.750 = 22.000/(1+i) + 21.500/(1+i)² + 21.000/(1+i)³ + 20.500/(1+i)⁴ → TIE <b>semestral</b>. Con exponentes 1/2, 2/2, 3/2 y 4/2 → TIE <b>anual</b>.' }] },

{ id: 't3e13', t: 'Ejercicio 13 · Póliza de crédito «Me gusta la contabilidad, S.L.»', f: 'Ejercicios Tema 3 · solución oficial',
  enun: `<p>El <b>15/04/21</b> se formaliza una póliza de crédito de <b>60.000 €</b>. Con la póliza:</p>
<ol><li><b>25/04</b>: paga a un proveedor comercial 6.000 €.</li>
<li><b>30/04</b>: nómina. Salario bruto 30.000 €; SS empresa 3.000 €; SS trabajadores 1.200 €; IRPF 4.500 €.</li>
<li><b>05/05</b>: recibo de la luz de 2.500 € (IVA 21 %).</li>
<li><b>10/05</b>: compra mercaderías por 6.000 € (IVA 21 %) a crédito. El 20/05 el proveedor ofrece un <b>2 % de descuento por pronto pago</b> sobre la deuda y se acepta, pagando con la póliza.</li>
<li><b>31/05</b>: paga la cuota de otro préstamo. Carga financiera del 01/01 al 31/05: 1.850 € (1.700 explícitos y 150 implícitos). Cuota: 14.080 € (4.080 de intereses y 10.000 de capital).</li>
<li><b>15/06</b>: cobra por bancos los dividendos pasivos exigidos de una ampliación: 60.000 €.</li>
<li><b>20/06</b>: cancela la póliza y paga por bancos 400 € de intereses.</li></ol>`,
  pasos: [
    { fecha: '15/04/21', c: 'Por la concesión (cuentas de orden)', d: [['—CDN', 'Límite', 60000]], h: [['—PC', 'Límite', 60000]] },
    { fecha: '25/04/21', c: 'Por el pago al proveedor', d: [['400', 'Deuda pagada', 6000]], h: [['5201', 'Deuda pagada', 6000]] },
    { fecha: '25/04/21', c: 'Cuentas de orden', d: [['—CDS', 'Importe dispuesto', 6000]], h: [['—CDN', 'Importe dispuesto', 6000]] },
    { fecha: '30/04/21', c: 'Por la nómina', d: [['640', 'Salario bruto', 30000], ['642', 'SS empresa', 3000]], h: [['476', '3.000 + 1.200', 4200], ['4751', 'IRPF', 4500], ['5201', '30.000 − 4.500 − 1.200', 24300]] },
    { fecha: '30/04/21', c: 'Cuentas de orden', d: [['—CDS', 'Líquido', 24300]], h: [['—CDN', 'Líquido', 24300]] },
    { fecha: '05/05/21', c: 'Por el recibo de la luz', d: [['628', 'Suministro', 2500], ['472', '2.500 × 21%', 525]], h: [['5201', '2.500 × 1,21', 3025]] },
    { fecha: '05/05/21', c: 'Cuentas de orden', d: [['—CDS', 'Importe', 3025]], h: [['—CDN', 'Importe', 3025]] },
    { fecha: '10/05/21', c: 'Por la compra de mercaderías a crédito', d: [['600', 'Precio', 6000], ['472', '6.000 × 21%', 1260]], h: [['400', '6.000 × 1,21', 7260]] },
    { fecha: '20/05/21', c: 'Por el descuento por pronto pago', d: [['400', '145,20 + 30,49', 175.69]], h: [['606', '7.260 × 2%', 145.2], ['472', '145,20 × 21%', 30.49]], e: 'Solución de clase: el 2 % se calcula sobre la deuda (7.260) y se rectifica también el IVA soportado.' },
    { fecha: '20/05/21', c: 'Por el pago al proveedor con la póliza', d: [['400', '7.260 − 175,69', 7084.31]], h: [['5201', '7.260 − 175,69', 7084.31]] },
    { fecha: '20/05/21', c: 'Cuentas de orden', d: [['—CDS', 'Importe', 7084.31]], h: [['—CDN', 'Importe', 7084.31]] },
    { fecha: '31/05/21', c: 'Por el devengo de la carga financiera del préstamo', d: [['662', 'Carga financiera', 1850]], h: [['527', 'Explícitos', 1700], ['520', 'Implícitos', 150]] },
    { fecha: '31/05/21', c: 'Por el pago de la cuota con la póliza', d: [['527', 'Intereses de la cuota', 4080], ['520', '14.080 − 4.080', 10000]], h: [['5201', 'Cuota', 14080]] },
    { fecha: '31/05/21', c: 'Cuentas de orden', d: [['—CDS', 'Cuota', 14080]], h: [['—CDN', 'Cuota', 14080]] },
    { fecha: '15/06/21', c: 'Por el cobro de los dividendos pasivos', d: [['572', 'Dividendos exigidos', 60000]], h: [['5580', 'Dividendos exigidos', 60000]] },
    { fecha: '20/06/21', c: 'Por la cancelación de lo dispuesto', d: [['5201', 'Saldo de (5201)', 50889.31]], h: [['572', 'Saldo de (5201)', 50889.31]] },
    { fecha: '20/06/21', c: 'Cuentas de orden de la cancelación', d: [['—PC', 'Límite', 60000]], h: [['—CDN', '60.000 − 50.889,31', 9110.69], ['—CDS', 'Saldo dispuesto', 50889.31]] },
    { fecha: '20/06/21', c: 'Por el devengo de los intereses de la póliza', d: [['662', 'Intereses', 400]], h: [['527', 'Intereses', 400]] },
    { fecha: '20/06/21', c: 'Por el pago de los intereses', d: [['527', 'Intereses', 400]], h: [['572', 'Intereses', 400]] },
    { tipo: 'tabla', c: 'b) Situación de la póliza a 07/05/21', pedir0: true, cab: ['Concepto', 'Importe'], fx: ['', 'Saldo de la cuenta de orden'],
      filas: [['Importe de la póliza (saldo de «Póliza de crédito»)', 60000], ['Crédito dispuesto (6.000 + 24.300 + 3.025)', 33325], ['Crédito disponible (60.000 − dispuesto)', 26675]] },
  ] },

{ id: 't3e16', t: 'Ejercicio 16 · Arrendamiento financiero de un camión', f: 'Prueba de evaluación 1 (recuperación), curso 2023-24 · solución oficial',
  enun: `<p>El <b>01/06/2023</b>, Transportes, S.A. formaliza un arrendamiento para adquirir un camión con un valor razonable de <b>140.000 €</b>:</p>
<ul><li>Dos cuotas anuales de <b>75.000 €</b> (IVA 21 %), el 31/05/24 y el 31/05/25.</li><li>Tipo de interés implícito: <b>5 %</b>.</li></ul>
<p>Vida útil del camión: <b>7 años</b>, lineal, valor residual nulo. Registra todo hasta el final del contrato. Calcula los intereses por meses completos.</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Calificación y valor inicial', pedir0: true, cab: ['Concepto', 'Importe'], fx: ['', ''],
      filas: [['Valor razonable', 140000], ['VAPM = 75.000/1,05 + 75.000/1,05²', 139455.78], ['Valor inicial = mínimo (VR ; VAPM)', 139455.78]],
      e: 'Es <b>financiero</b>: aunque no hay opción de compra, el VAPM (139.455,78) cubre la práctica totalidad del VR (140.000). Como se toma el VAPM, el TIE es el tipo implícito (5 %) y no hace falta calcularlo.' },
    { tipo: 'tabla', c: 'Cuadro de imputación de la carga financiera (TIE 5 % anual)',
      cab: ['Fecha', 'Imp. CF', 'Pago', 'Coste amort.', 'Reclasif.'],
      fx: ['', 'CA anterior × [1,05^(meses/12) − 1]', 'Cuota', 'CA anterior + Imp. CF − Pago', 'CA tras el primer pago (para el inicio: CA₀ − ese importe)'],
      filas: [
        ['1/6/23', null, null, 139455.78, 68027.21],
        ['31/12/23', 4027.66, null, 143483.44, null],
        ['31/5/24', 2945.13, 75000, 71428.57, 71428.57],
        ['31/12/24', 2072.77, null, 73501.34, null],
        ['31/5/25', 1498.66, 75000, 0, null]] },
    { fecha: '01/06/23', c: 'Por la firma del contrato', d: [['218', 'VAPM', 139455.78]], h: [['174', '75.000 / 1,05²', 71428.57], ['524', '139.455,78 − 71.428,57', 68027.21]] },
    { fecha: '31/12/23', c: 'Por el devengo de los intereses', d: [['662', '139.455,78 × (1,05^(7/12) − 1)', 4027.66]], h: [['524', 'Ídem', 4027.66]] },
    { fecha: '31/12/23', c: 'Por la amortización del camión', d: [['681', '139.455,78 / 7 × 7/12', 11621.32]], h: [['2818', 'Ídem', 11621.32, 'Amortización acumulada de elementos de transporte']] },
    { fecha: '31/05/24', c: 'Por el devengo de los intereses', d: [['662', '143.483,44 × (1,05^(5/12) − 1)', 2945.13]], h: [['524', 'Ídem', 2945.13]] },
    { fecha: '31/05/24', c: 'Por el pago de la primera cuota', d: [['524', 'Cuota', 75000], ['472', '75.000 × 21%', 15750]], h: [['57', '75.000 × 1,21', 90750]] },
    { fecha: '31/05/24', c: 'Por la reclasificación', d: [['174', 'Saldo de (174)', 71428.57]], h: [['524', 'Saldo de (174)', 71428.57]] },
    { fecha: '31/12/24', c: 'Por el devengo de los intereses', d: [['662', '71.428,57 × (1,05^(7/12) − 1)', 2072.77]], h: [['524', 'Ídem', 2072.77]] },
    { fecha: '31/12/24', c: 'Por la amortización del camión', d: [['681', '139.455,78 / 7', 19922.25]], h: [['2818', 'Ídem', 19922.25, 'Amortización acumulada de elementos de transporte']] },
    { fecha: '31/05/25', c: 'Por el devengo de los intereses', d: [['662', '73.501,34 × (1,05^(5/12) − 1)', 1498.66]], h: [['524', 'Ídem', 1498.66]] },
    { fecha: '31/05/25', c: 'Por el pago de la segunda cuota', d: [['524', 'Cuota', 75000], ['472', '75.000 × 21%', 15750]], h: [['57', '75.000 × 1,21', 90750]] },
  ] },

{ id: 't3e18', t: 'Ejercicio 18 · Préstamo a interés variable «Necesito dinero, S.A.»', f: 'Prueba de evaluación 1, curso 2025-26 · solución oficial',
  enun: `<p>El <b>01/07/24</b> el banco concede a Necesito dinero, S.A. un préstamo de <b>60.000 €</b>:</p>
<ul><li>Cuota de amortización de capital constante, <b>2 años</b>, cuotas <b>semestrales</b>.</li>
<li>Interés variable: Euribor a un año + <b>0,25</b>. Euribor del primer año: <b>4,5 %</b>; del segundo: <b>4,75 %</b>.</li>
<li>Comisión de apertura: <b>1 %</b>.</li></ul>
<p>TIE semestrales (función TIR): 1.er año <b>2,797533 %</b>; 2.º año <b>2,92322 %</b>. Registra todo hasta el <b>31/12/25</b>.</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Cuadro del banco con el Euribor del 1.er año (4,75 %)',
      cab: ['Fecha', 'K pendiente', 'Amort. K', 'Interés', 'Cuota'],
      fx: ['', 'K pendiente anterior − Amort. K', '60.000 / 4', 'K pendiente anterior × 4,75% / 2', 'Amort. K + Interés'],
      filas: [['01/07/24', 60000, null, null, null], ['31/12/24', 45000, 15000, 1425, 16425], ['30/06/25', 30000, 15000, 1068.75, 16068.75], ['31/12/25', 15000, 15000, 712.5, 15712.5], ['30/06/26', 0, 15000, 356.25, 15356.25]] },
    { tipo: 'tabla', c: 'Cuadro de imputación del 1.er año',
      tie: { l: 'TIE semestral 1.er año (TIR)', v: 2.797533, tol: 0.001, fx: '59.400 = 16.425/(1+i) + 16.068,75/(1+i)² + 15.712,50/(1+i)³ + 15.356,25/(1+i)⁴' },
      cab: ['Fecha', 'Imp. CF', 'Cuota', 'Coste amort.', 'Reclasif.', 'Int. explícito', 'Int. implícito'],
      fx: ['', 'CA anterior × TIE semestral', 'Cuota del banco', 'CA anterior + Imp. CF − Cuota', 'CA a l/p que había − CA tras los pagos de 12 meses', 'Interés del banco', 'Imp. CF − Int. explícito'],
      filas: [
        ['01/07/24', null, null, 59400, 29583.29, null, null],
        ['31/12/24', 1661.73, 16425, 44636.73, 14878.37, 1425, 236.73],
        ['30/06/25', 1248.73, 16068.75, 29816.71, 14938.34, 1068.75, 179.98],
        ['31/12/25', 834.13, 15712.5, 14938.34, null, 712.5, 121.63],
        ['30/06/26', 417.91, 15356.25, 0, null, 356.25, 61.66]],
      e: 'Solo sirven las dos primeras filas de pagos: el 30/06/25 se revisa el tipo y se rehace el cuadro.' },
    { fecha: '01/07/24', c: 'Por la concesión del préstamo', d: [['57', '60.000 × 99%', 59400]], h: [['170', 'CA tras los pagos de 12 meses', 29816.71], ['520', '59.400 − 29.816,71', 29583.29]] },
    { fecha: '31/12/24', c: 'Por el devengo de la carga financiera', d: [['662', '59.400 × 2,797533%', 1661.73]], h: [['527', 'Interés del banco', 1425], ['520', '1.661,73 − 1.425', 236.73]] },
    { fecha: '31/12/24', c: 'Por el pago de la cuota', d: [['520', 'Amort. K', 15000], ['527', 'Interés', 1425]], h: [['57', 'Cuota', 16425]] },
    { fecha: '31/12/24', c: 'Por la reclasificación', d: [['170', '29.816,71 − 14.938,34', 14878.37]], h: [['520', 'Ídem', 14878.37]] },
    { fecha: '30/06/25', c: 'Por el devengo de la carga financiera', d: [['662', '44.636,73 × 2,797533%', 1248.73]], h: [['527', 'Interés del banco', 1068.75], ['520', '1.248,73 − 1.068,75', 179.98]] },
    { fecha: '30/06/25', c: 'Por el pago de la cuota', d: [['520', 'Amort. K', 15000], ['527', 'Interés', 1068.75]], h: [['57', 'Cuota', 16068.75]] },
    { fecha: '30/06/25', c: 'Por la reclasificación', d: [['170', 'Saldo de (170)', 14938.34]], h: [['520', 'Saldo de (170)', 14938.34]] },
    { tipo: 'tabla', c: 'Revisión: cuadro del banco con el Euribor del 2.º año (5 %)',
      cab: ['Fecha', 'K pendiente', 'Amort. K', 'Interés', 'Cuota'],
      fx: ['', 'K pendiente anterior − Amort. K', '30.000 / 2', 'K pendiente anterior × 5% / 2', 'Amort. K + Interés'],
      filas: [['30/06/25', 30000, null, null, null], ['31/12/25', 15000, 15000, 750, 15750], ['30/06/26', 0, 15000, 375, 15375]] },
    { tipo: 'tabla', c: 'Nueva TIE y cuadro de imputación del 2.º año',
      tie: { l: 'TIE semestral 2.º año (TIR)', v: 2.92322, tol: 0.001, fx: '29.816,71 = 15.750/(1+i) + 15.375/(1+i)²' },
      cab: ['Fecha', 'Imp. CF', 'Cuota', 'Coste amort.', 'Reclasif.', 'Int. explícito', 'Int. implícito'],
      fx: ['', 'CA anterior × nueva TIE', 'Cuota del nuevo cuadro', 'CA anterior + Imp. CF − Cuota', 'Todo es ya a c/p', 'Interés del nuevo cuadro', 'Imp. CF − Int. explícito'],
      filas: [
        ['30/06/25', null, null, 29816.71, 14938.34, null, null],
        ['31/12/25', 871.61, 15750, 14938.32, null, 750, 121.61],
        ['30/06/26', 436.68, 15375, 0, null, 375, 61.68]],
      e: 'La nueva TIE parte del coste amortizado de la fecha de revisión (29.816,71), no del capital pendiente.' },
    { fecha: '31/12/25', c: 'Por el devengo con la nueva TIE', d: [['662', '29.816,71 × 2,92322%', 871.61]], h: [['527', 'Interés del nuevo cuadro', 750], ['520', '871,61 − 750', 121.61]] },
    { fecha: '31/12/25', c: 'Por el pago de la cuota', d: [['520', 'Amort. K', 15000], ['527', 'Interés', 750]], h: [['57', 'Cuota', 15750]] },
  ],
  preguntas: [{ q: 'a) NRV y valoración', a: '<b>NRV 9ª</b>. Pasivo financiero a coste amortizado (débito por operación no comercial). Inicial: valor razonable de la contraprestación recibida ajustado por los gastos (60.000 − 600). Posterior: coste amortizado; la carga financiera se imputa a PyG con el TIE.' }] },
],
});
