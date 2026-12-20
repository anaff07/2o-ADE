CFS.temas.push({
n: 6, id: 't6', listo: true, tex: 'abanico',
titulo: 'Ingresos y gastos imputados al patrimonio neto',
sub: 'Subvenciones, donaciones y legados (NRV 18ª) y Estado de Cambios en el Patrimonio Neto',
formulas: ['Subvención × amortización del año / valor amortizable', 'Subvención × 25%', 'Transferencia × 25%', 'Ingreso imputado − efecto impositivo', 'Subvención × gasto ejecutado / gasto total', 'Saldo de (940)', 'Saldo de (840)', 'Importe concedido', 'Valor / vida útil × meses/12', 'Saldo inicial + variaciones'],

explicacion: [
{ t: '1. Introducción: el resultado global', html: `
<p>El <b>resultado global</b> (<i>comprehensive income</i>) suma al resultado de PyG los cambios en el valor razonable de algunos activos y otros ingresos y gastos que la normativa lleva al patrimonio neto, como las subvenciones de imputación plurianual o las coberturas.</p>
<p>Su finalidad es que recoja <b>todas las variaciones del patrimonio neto</b> distintas de las operaciones con los propietarios y de los cambios de criterio contable.</p>
<h4>Ingresos y gastos imputados al PN</h4>
<ul><li>Cambios de valor de los <b>activos financieros a VR con cambios en el PN</b>.</li>
<li>Operaciones de <b>cobertura</b>.</li>
<li><b>Diferencias de conversión</b> (moneda funcional frente a moneda de presentación).</li>
<li><b>Impuesto sobre beneficios</b> (su efecto impositivo).</li>
<li>Ingresos y transferencias por <b>subvenciones, donaciones y legados</b>.</li>
<li>Ajustes por retribuciones a largo plazo de prestación definida.</li>
<li>Cambios en el VR de los activos no corrientes mantenidos para la venta.</li>
<li>Deterioro y reversión de participaciones en el grupo o asociadas con ajustes valorativos previos.</li></ul>` },

{ t: '2. Cuentas: grupos 8 y 9, subgrupos 13 y 74', html: `
<div class="tbl"><table><thead><tr><th>Grupo 8 · Gastos imputados al PN (lo disminuyen)</th><th>Grupo 9 · Ingresos imputados al PN (lo aumentan)</th></tr></thead><tbody>
<tr><td>80 Gastos financieros por valoración de activos y pasivos</td><td>90 Ingresos financieros por valoración de activos y pasivos</td></tr>
<tr><td>81 Gastos en operaciones de cobertura</td><td>91 Ingresos en operaciones de cobertura</td></tr>
<tr><td>82 Gastos por diferencias de conversión</td><td>92 Ingresos por diferencias de conversión</td></tr>
<tr><td><b>83 Impuesto sobre beneficios</b> (8301 Impuesto diferido)</td><td></td></tr>
<tr><td><b>84 Transferencias de subvenciones, donaciones y legados</b> (840, 841, 842)</td><td><b>94 Ingresos por subvenciones, donaciones y legados</b> (940, 941, 942)</td></tr>
<tr><td>85 Pérdidas actuariales</td><td>95 Ganancias actuariales</td></tr>
<tr><td>86 Activos no corrientes en venta</td><td>96 Activos no corrientes en venta</td></tr>
<tr><td>89 Participaciones en el grupo con ajustes positivos previos</td><td>99 Participaciones en el grupo con ajustes negativos previos</td></tr></tbody></table></div>
<div class="note">Al <b>final del ejercicio</b>, las cuentas de los grupos 8 y 9 <b>se saldan</b> contra las del <b>subgrupo 13</b>, por el importe <b>neto de impuestos</b> (83).</div>
<h4>Subgrupo 13 · Subvenciones, donaciones y ajustes por cambios de valor</h4>
<ul><li><b>130</b> Subvenciones oficiales de capital.</li>
<li><b>131</b> Donaciones y legados de capital.</li>
<li><b>132</b> Otras subvenciones, donaciones y legados (por ejemplo, para gastos específicos plurianuales).</li>
<li>133 Ajustes por valoración en activos financieros a VR con cambios en el PN; 134 Coberturas; 135 Diferencias de conversión; 136 Activos no corrientes mantenidos para la venta; 137 Ingresos fiscales a distribuir.</li></ul>
<h4>Subgrupo 74 · Subvenciones, donaciones y legados (PyG)</h4>
<ul><li><b>740</b> Subvenciones, donaciones y legados a la explotación.</li>
<li><b>746</b> Subvenciones, donaciones y legados de capital transferidos al resultado del ejercicio.</li>
<li><b>747</b> Otras subvenciones, donaciones y legados transferidos al resultado del ejercicio.</li></ul>
<p>Se usan para la transferencia a PyG o para reconocer el ingreso directamente en PyG, según proceda.</p>
<h4>Otras cuentas del tema</h4>
<ul><li><b>4708</b> Hacienda Pública, deudora por subvenciones concedidas.</li>
<li><b>172 / 522</b> Deudas a largo / corto plazo transformables en subvenciones, donaciones y legados (subvenciones <b>reintegrables</b>).</li>
<li><b>479</b> Pasivos por diferencias temporarias imponibles: el efecto impositivo de la subvención.</li>
<li><b>118</b> Aportaciones de socios o propietarios.</li></ul>` },

{ t: '3. NRV 18ª · A) Subvenciones de terceros distintos de los socios', html: `
<h4>Reconocimiento</h4>
<p>Las <b>no reintegrables</b> se contabilizan inicialmente, con carácter general, como <b>ingresos imputados directamente al patrimonio neto</b>. Después se reconocen en PyG <b>sobre una base sistemática y racional</b>, correlacionada con los gastos que financian.</p>
<p>Las <b>reintegrables</b> se registran como <b>pasivo</b> (172/522) hasta que adquieren la condición de no reintegrables.</p>
<p>Una subvención es <b>no reintegrable</b> cuando se cumplen las tres condiciones:</p>
<ul><li>existe un <b>acuerdo individualizado de concesión</b> a favor de la empresa,</li>
<li>se han <b>cumplido las condiciones</b> establecidas para su concesión, y</li>
<li><b>no existen dudas razonables</b> sobre su recepción.</li></ul>
<h4>Criterios de la Orden EHA/733/2010 para considerar cumplidas las condiciones</h4>
<ul><li><b>a) Adquisición de un activo</b> que debe mantenerse varios años: es no reintegrable cuando, a la fecha de formulación de las cuentas, se ha <b>realizado la inversión</b> y no hay dudas razonables de que se mantendrá el período fijado.</li>
<li><b>b) Construcción, mejora, renovación o ampliación</b> de un activo: es no reintegrable cuando se ha ejecutado la actuación, total o parcialmente. Si es <b>parcial</b>, lo es <b>en proporción a la obra ejecutada</b>, siempre que no haya dudas de que se terminará.</li>
<li><b>c) Gastos específicos de ejecución plurianual</b> (por ejemplo, cursos de formación): es no reintegrable cuando se ha ejecutado la actuación, total o parcialmente. Si es parcial, <b>en proporción al gasto ejecutado</b>.</li></ul>
<h4>Valoración</h4>
<p>Las <b>monetarias</b>, por el <b>valor razonable del importe concedido</b>. Las <b>no monetarias</b> o en especie, por el <b>valor razonable del bien recibido</b>. Ambos valores, referidos al momento del reconocimiento.</p>
<h4>Criterios de imputación a resultados (NRV 18ª, apartado 1.3)</h4>
<div class="tbl"><table><thead><tr><th>Finalidad</th><th>Imputación a PyG</th><th>Cuenta</th></tr></thead><tbody>
<tr><td><b>a) Explotación</b>: asegurar una rentabilidad mínima o compensar déficits</td><td>En el ejercicio en que se conceden, salvo que financien déficits de ejercicios futuros</td><td>(4708) a <b>(740)</b></td></tr>
<tr><td><b>b) Gastos específicos</b></td><td>En el ejercicio en que se <b>devengan los gastos</b> que financian</td><td>(942) → (842) a <b>(747)</b></td></tr>
<tr><td><b>c) Inmovilizado</b> intangible, material e inversiones inmobiliarias</td><td><b>En proporción a la amortización</b> del período o, en su caso, cuando hay enajenación, deterioro o baja</td><td>(940) → (840) a <b>(746)</b></td></tr>
<tr><td>c) <b>Existencias</b> (no obtenidas por rappel)</td><td>Cuando se enajenan, se deterioran o se dan de baja</td><td>(840) a (746)</td></tr>
<tr><td>c) <b>Activos financieros</b></td><td>Cuando se enajenan, se deterioran o se dan de baja</td><td>(840) a (746)</td></tr>
<tr><td>c) <b>Cancelación de deudas</b></td><td>Cuando se cancela la deuda, salvo que se otorguen para una financiación específica: entonces, según el elemento financiado</td><td></td></tr>
<tr><td><b>d) Sin finalidad específica</b> (importes monetarios)</td><td>En el ejercicio en que se reconocen</td><td>(740)/(747)</td></tr></tbody></table></div>
<h4>El efecto impositivo</h4>
<p>La subvención imputada al PN tributa cuando pasa a PyG. Por eso, al reconocerla, surge una <b>diferencia temporaria imponible</b>: <b>(8301) a (479)</b> por el 25 %. Cada vez que se transfiere una parte a PyG, se revierte esa parte: <b>(479) a (8301)</b>.</p>
<h4>Ejemplo 1 del tema (ALFA)</h4>
<p>Subvención de <b>10.000 €</b> para una máquina de <b>20.000 €</b> que debe mantenerse 4 años. Se concede el 01/05/N-1 y se cobra el 20/05/N-1. La máquina está en condiciones de funcionamiento el 01/07/N-1, con 10 años de vida útil. Al cierre no hay dudas de que se mantendrá: la subvención pasa a no reintegrable.</p>
<ul><li>Amortización de N-1: 20.000 / 10 × 6/12 = <b>1.000 €</b>, el 5 % del valor. Transferencia: 10.000 × 5 % = <b>500 €</b> a (746).</li>
<li>Regularización: (940) 10.000 a (840) 500, (8301) 2.375 y (130) <b>7.125</b>.</li>
<li>En N: amortización de 2.000 € (10 %) y transferencia de <b>1.000 €</b>. El (130) baja en 750 €.</li></ul>` },

{ t: '4. NRV 18ª · B) Subvenciones de socios o propietarios', html: `
<p>Las subvenciones, donaciones y legados <b>no reintegrables</b> recibidos de los <b>socios o propietarios</b> <b>no son ingresos</b>. Se registran <b>directamente en los fondos propios</b>, cualquiera que sea su tipo: <b>(118) Aportaciones de socios o propietarios</b>.</p>
<p>Se valoran igual que las de terceros, por el valor razonable.</p>
<div class="note">Ejemplo (ejercicio 1, GAMMA): el socio mayoritario aporta 40.000 € para paliar la mala situación. <b>(572) a (118) 40.000</b>. No pasa por PyG ni tiene efecto impositivo.</div>
<h4>Resumen de la clasificación</h4>
<div class="tbl"><table><thead><tr><th>Otorgada por</th><th>Tipo</th><th>Registro</th></tr></thead><tbody>
<tr><td>Socios o propietarios</td><td>—</td><td>Patrimonio neto: <b>(118)</b></td></tr>
<tr><td>Terceros</td><td><b>Reintegrable</b></td><td>Pasivo: <b>(172)/(522)</b> hasta que sea no reintegrable</td></tr>
<tr><td>Terceros</td><td><b>No reintegrable</b></td><td>PN: <b>(130)</b>, por medio de (940) y (840); y a PyG (746) de forma sistemática y racional</td></tr></tbody></table></div>` },

{ t: '5. Ayudas por la DANA y bajas por siniestro', html: `
<p><b>BOICAC nº 141/2025, consulta 2.</b> Las ayudas directas por la DANA de terceros distintos de los socios, sin contraprestación, se registran según la <b>NRV 18ª</b>:</p>
<ul><li><b>No reintegrables</b>: ingreso imputado al PN y, después, a PyG según el apartado 1.3.</li>
<li><b>Reintegrables</b>: pasivo hasta que sean no reintegrables.</li></ul>
<h4>Baja por siniestro (RICAC 1/03/2013, norma 4ª, 2.3)</h4>
<ul><li>Se da de baja el valor en libros del inmovilizado que ya no puede usarse, reconociendo un <b>gasto</b>: <b>(678) Gastos excepcionales</b>.</li>
<li>Si está <b>asegurado</b> y la indemnización es prácticamente cierta, se reconoce el <b>ingreso</b>: <b>(440) a (778) Ingresos excepcionales</b>.</li>
<li>Si la indemnización es <b>incierta</b>, solo se reconoce un ingreso <b>por el importe de la pérdida</b>, salvo que el mínimo asegurado sea mayor y la aseguradora haya aceptado el siniestro.</li></ul>
<div class="note"><b>Ejemplo 1.1.</b> Máquina de 10.000 € con 8.000 € de amortización acumulada que la DANA inutiliza: (2813) 8.000 y (678) 2.000 a (213) 10.000. Si la aseguradora acepta el siniestro y paga finalmente 2.500 €: (440) a (778) 2.000 y, al cobrar, (572) 2.500 a (440) 2.000 y (778) 500.</div>` },

{ t: '6. El Estado de Cambios en el Patrimonio Neto (ECPN)', html: `
<p>Según el PGC (tercera parte, cuentas anuales) tiene <b>dos partes</b>:</p>
<h4>A) Estado de Ingresos y Gastos Reconocidos (EIGR)</h4>
<ul><li><b>A) Resultado</b> de la cuenta de PyG.</li>
<li><b>B) Ingresos y gastos imputados directamente al PN</b>: I. Valoración de instrumentos financieros; II. Coberturas; <b>III. Subvenciones, donaciones y legados</b>; IV. Pérdidas y ganancias actuariales; <b>V. Efecto impositivo</b>.</li>
<li><b>C) Transferencias a PyG</b>: VI. Valoración de instrumentos financieros; VII. Coberturas; <b>VIII. Subvenciones</b> (en negativo); <b>IX. Efecto impositivo</b> (en positivo).</li>
<li><b>Total de ingresos y gastos reconocidos = A + B + C</b>.</li></ul>
<h4>B) Estado Total de Cambios en el Patrimonio Neto (ETCPN)</h4>
<p>Columnas: capital escriturado y no exigido, prima de emisión, reservas, acciones propias, resultados de ejercicios anteriores, otras aportaciones de socios, resultado del ejercicio, dividendo a cuenta, otros instrumentos de PN, ajustes por cambios de valor, subvenciones y total.</p>
<p>Filas:</p>
<ul><li><b>A. Saldo final del año X-2</b>, I. Ajustes por cambios de criterio, II. Ajustes por errores → <b>B. Saldo ajustado al inicio de X-1</b>.</li>
<li><b>I. Total ingresos y gastos reconocidos</b>: sale del EIGR.</li>
<li><b>II. Operaciones con socios</b>: 1. Aumentos de capital; 2. Reducciones; 3. Conversión de pasivos en PN; 4. Distribución de dividendos; 5. Acciones propias; 6. Combinaciones de negocios; 7. Otras operaciones con socios (como las aportaciones de la cuenta 118).</li>
<li><b>III. Otras variaciones</b>: sobre todo, la <b>aplicación del resultado</b> anterior a reservas o a resultados de ejercicios anteriores. En la columna del resultado aparece en negativo.</li>
<li><b>C. Saldo final del año X-1</b> … y el mismo esquema hasta <b>E. Saldo final del año X</b>.</li></ul>
<div class="note"><b>Ejemplo 2 (ALFA).</b> EIGR de N-1: resultado 17.100; subvenciones +10.000; efecto impositivo −2.500; transferencias −500 y +125. Total: <b>24.225</b>. En N: 31.000 − 1.000 + 250 = <b>30.250</b>. En el ETCPN, la columna de subvenciones pasa de 0 a 7.125 y después a 6.375.</div>` },
],

esquema: {
intro: `<p>Este tema registra las <b>subvenciones, donaciones y legados</b>: cuándo son pasivo (reintegrables), cuándo pasan al patrimonio neto a través de los grupos 9 y 8 con su efecto impositivo, y cómo se transfieren a PyG según su finalidad. Las de los socios van directamente a fondos propios. Termina con el <b>ECPN</b>, que resume todos los cambios del patrimonio neto.</p>`,
registros: [
  '<b>Concesión</b> y <b>cobro</b> de la subvención (4708)',
  'Subvención <b>reintegrable</b> (172/522) y paso a <b>no reintegrable</b> (940/942)',
  '<b>Efecto impositivo</b> (8301/479) y su reversión',
  '<b>Transferencia a PyG</b> según la finalidad: 740, 746 o 747',
  '<b>Regularización</b> de los grupos 8 y 9 contra el subgrupo 13',
  'Aportaciones de <b>socios</b> (118)',
  '<b>Baja por siniestro</b> con o sin seguro',
  '<b>ECPN</b>: EIGR y ETCPN'
],
casos: [
{ k: 'A', t: 'Subvención de terceros a la explotación (rentabilidad mínima, déficits o sin finalidad)',
  asientos: [
    { t: 'Concesión', d: [['4708', 'Importe concedido']], h: [['740', 'Importe concedido']] },
    { t: 'Cobro', d: [['572', 'Importe cobrado']], h: [['4708', 'Importe cobrado']] },
  ] },
{ k: 'B', t: 'Subvención de terceros para adquirir inmovilizado',
  tablas: [{ t: 'Cuadro de imputación de la subvención', cab: ['Columna', 'Fórmula de cada celda'], filas: [
    ['Amortización del año', 'Valor amortizable / vida útil × meses/12'],
    ['% amortizado', 'Amortización del año / valor amortizable'],
    ['Transferencia (840/746)', 'Subvención × % amortizado'],
    ['Efecto impositivo (479/8301)', 'Transferencia × 25%'],
    ['Disminución neta del (130)', 'Transferencia − efecto impositivo'],
    ['Saldo del (130)', 'Saldo anterior − disminución neta']] }],
  asientos: [
    { t: 'Concesión cuando aún es reintegrable', d: [['4708', 'Importe concedido']], h: [['172', 'Importe concedido (522 si es a corto)']] },
    { t: 'Concesión cuando ya es no reintegrable', d: [['4708', 'Importe concedido']], h: [['940', 'Importe concedido']] },
    { t: 'Cobro', d: [['572', 'Importe cobrado']], h: [['4708', 'Importe cobrado']] },
    { t: 'Paso a no reintegrable (al cierre: inversión hecha y sin dudas)', d: [['172', 'Saldo de (172)']], h: [['940', 'Ídem']] },
    { t: 'Efecto impositivo del ingreso imputado al PN', d: [['8301', 'Subvención × 25%']], h: [['479', 'Ídem']] },
    { t: 'Transferencia a PyG', d: [['840', 'Subvención × amortización del año / valor amortizable']], h: [['746', 'Ídem']] },
    { t: 'Reversión del efecto impositivo', d: [['479', 'Transferencia × 25%']], h: [['8301', 'Ídem']] },
    { t: 'Regularización el año de la concesión', d: [['940', 'Saldo de (940)']], h: [['840', 'Saldo de (840)'], ['8301', 'Saldo deudor de (8301)'], ['130', '(940) − (840) − (8301)']] },
    { t: 'Regularización en los años siguientes', d: [['130', 'Transferencia − efecto impositivo'], ['8301', 'Saldo acreedor de (8301)']], h: [['840', 'Saldo de (840)']] },
  ] },
{ k: 'C', t: 'Subvención de terceros para gastos específicos plurianuales',
  tablas: [{ cab: ['Paso', 'Fórmula'], filas: [
    ['Parte no reintegrable', 'Subvención × gasto ejecutado / gasto total'],
    ['Parte reintegrable', 'Subvención − parte no reintegrable (a 172/522)'],
    ['Transferencia (842/747)', 'Subvención × gasto devengado en el año / gasto total']] }],
  asientos: [
    { t: 'Concesión', d: [['4708', 'Importe concedido']], h: [['172', 'Importe concedido']] },
    { t: 'Al cierre, por la parte ejecutada', d: [['172', 'Subvención × % ejecutado']], h: [['942', 'Ídem']] },
    { t: 'Efecto impositivo', d: [['8301', 'Ingreso imputado × 25%']], h: [['479', 'Ídem']] },
    { t: 'Transferencia a PyG', d: [['842', 'Subvención × % del gasto devengado']], h: [['747', 'Ídem']] },
    { t: 'Reversión del efecto impositivo', d: [['479', 'Transferencia × 25%']], h: [['8301', 'Ídem']] },
    { t: 'Regularización', d: [['942', 'Saldo de (942)']], h: [['842', 'Saldo de (842)'], ['132', 'Diferencia neta (si queda algo pendiente)']] },
  ] },
{ k: 'D', t: 'Subvención o aportación de socios o propietarios',
  asientos: [
    { t: 'Aportación no reintegrable del socio', d: [['572', 'Importe aportado']], h: [['118', 'Importe aportado']] },
  ] },
{ k: 'E', t: 'Existencias, activos financieros y cancelación de deudas',
  asientos: [
    { t: 'Transferencia cuando se venden, deterioran o dan de baja', d: [['840', 'Subvención × parte enajenada']], h: [['746', 'Ídem']] },
    { t: 'Reversión del efecto impositivo', d: [['479', 'Transferencia × 25%']], h: [['8301', 'Ídem']] },
  ] },
{ k: 'F', t: 'Baja de inmovilizado por siniestro (DANA)',
  asientos: [
    { t: 'Baja sin seguro', d: [['281x', 'Amortización acumulada'], ['678', 'Valor de adquisición − amortización acumulada']], h: [['21x', 'Valor de adquisición']] },
    { t: 'Indemnización prácticamente cierta (o limitada a la pérdida si es incierta)', d: [['440', 'Indemnización reconocida']], h: [['778', 'Ídem']] },
    { t: 'Cobro de la indemnización', d: [['572', 'Importe cobrado']], h: [['440', 'Importe reconocido'], ['778', 'Exceso cobrado']] },
  ] },
{ k: 'G', t: 'Aplicación del resultado (para el ECPN)',
  asientos: [
    { t: 'Beneficio', d: [['129', 'Resultado']], h: [['112', 'Dotación a reserva legal'], ['113', 'A reservas voluntarias'], ['526', 'A dividendos'], ['121', 'Compensación de pérdidas']] },
    { t: 'Pérdida', d: [['121', 'Pérdida']], h: [['129', 'Pérdida']] },
    { t: 'Compensación de pérdidas con reservas', d: [['113', 'Importe compensado'], ['112', 'Resto, si no basta']], h: [['121', 'Importe compensado']] },
    { t: 'Pago del dividendo', d: [['526', 'Dividendo']], h: [['4751', 'Dividendo × 19%'], ['572', 'Dividendo × 0,81']] },
  ] },
{ k: 'H', t: 'Cómo se rellena el ECPN',
  tablas: [{ t: 'EIGR', cab: ['Partida', 'Fórmula'], filas: [
    ['A) Resultado de PyG', 'Resultado del ejercicio'],
    ['III. Subvenciones (B)', 'Saldo de (94x) del ejercicio'],
    ['V. Efecto impositivo (B)', '− (94x) × 25%'],
    ['VIII. Subvenciones (C)', '− Saldo de (84x)'],
    ['IX. Efecto impositivo (C)', '+ (84x) × 25%'],
    ['Total', 'A + B + C']] },
  { t: 'ETCPN', cab: ['Fila', 'Qué va'], filas: [
    ['I. Total ingresos y gastos reconocidos', 'Resultado en su columna; B + C del EIGR en la columna de subvenciones'],
    ['II.1 Aumentos de capital', '+ Capital escriturado; − capital no exigido'],
    ['II.4 Distribución de dividendos', '− Dividendo'],
    ['II.7 Otras operaciones con socios', '+ Aportaciones (118)'],
    ['III. Otras variaciones', 'Aplicación del resultado anterior: − en la columna del resultado y + en reservas o resultados anteriores'],
    ['Saldo final', 'Saldo inicial + I + II + III']] }],
  asientos: [] },
],
claves: [
  'Terceros: <b>reintegrable → pasivo (172/522)</b>; no reintegrable → <b>PN</b> por medio de (94x), y después a PyG.',
  'Socios: <b>(118)</b> directamente, sin PyG ni efecto impositivo.',
  'Explotación → <b>(740)</b> en el año. Gastos específicos → <b>(842)/(747)</b> cuando se devenga el gasto. Inmovilizado → <b>(840)/(746) en proporción a la amortización</b>.',
  'Efecto impositivo: (8301) a (479) al imputar al PN; (479) a (8301) al transferir a PyG.',
  'Al cierre, los grupos 8 y 9 se saldan contra el <b>(130)/(132)</b> por el <b>neto de impuestos</b>.',
  'En el EIGR, las <b>transferencias</b> van en negativo y su efecto impositivo en positivo.'
]
},

test: [
{ k: 'teoria', q: 'Una subvención otorgada por terceros se considera no reintegrable cuando (SEÑALA LA FALSA):', o: ['Existe un acuerdo individualizado de concesión', 'Se han cumplido las condiciones de concesión', 'No existen dudas razonables sobre su recepción', 'Se ha cobrado'], a: 3, e: 'El cobro no es una condición: puede ser no reintegrable y estar pendiente de cobro en (4708).', f: 'Tema 6, NRV 18ª' },
{ k: 'teoria', q: 'Las subvenciones reintegrables se registran:', o: ['Como ingreso del ejercicio', 'Directamente en el patrimonio neto', 'Como pasivo hasta que sean no reintegrables', 'En cuentas de orden'], a: 2, e: '(172) o (522) Deudas transformables en subvenciones.', f: 'Tema 6, NRV 18ª' },
{ k: 'cuenta', q: 'Las subvenciones no reintegrables recibidas de los socios se registran en:', o: ['(130) Subvenciones oficiales de capital', '(740) Subvenciones a la explotación', '(118) Aportaciones de socios o propietarios', '(131) Donaciones y legados de capital'], a: 2, e: 'No son ingresos: van directamente a fondos propios.', f: 'Tema 6, NRV 18ª B' },
{ k: 'cuenta', q: 'Una subvención concedida para asegurar una rentabilidad mínima en el ejercicio se abona a:', o: ['(940)', '(740) Subvenciones a la explotación', '(746)', '(130)'], a: 1, e: 'Se imputa como ingreso del ejercicio en que se concede.', f: 'Tema 6, NRV 18ª 1.3 a)' },
{ k: 'cuenta', q: 'La parte de una subvención de capital que se lleva a resultados cada año se abona a:', o: ['(740)', '(746) Subvenciones de capital transferidas al resultado del ejercicio', '(747)', '(130)'], a: 1, e: '(840) a (746), en proporción a la amortización.', f: 'Tema 6' },
{ k: 'cuenta', q: 'La subvención para un curso de formación plurianual, al transferirse a resultados, se abona a:', o: ['(746)', '(740)', '(747) Otras subvenciones transferidas al resultado', '(778)'], a: 2, e: 'Gastos específicos: (842) a (747) cuando se devengan los gastos.', f: 'Tema 6' },
{ k: 'cuenta', q: 'Al reconocer en el PN una subvención no reintegrable, el efecto impositivo se registra:', o: ['(4740) a (8301)', '(8301) a (479)', '(630) a (4752)', 'No tiene efecto impositivo'], a: 1, e: 'Surge una diferencia temporaria imponible: tributará cuando pase a PyG.', f: 'Ejemplo 1 del Tema 6' },
{ k: 'cuenta', q: 'Al cierre, las cuentas (940), (840) y (8301) se saldan contra:', o: ['(129) Resultado del ejercicio', '(130) Subvenciones oficiales de capital', '(746)', '(113) Reservas voluntarias'], a: 1, e: 'Los grupos 8 y 9 se saldan contra el subgrupo 13, por el neto de impuestos.', f: 'Tema 6, apartado 6.2' },
{ k: 'teoria', q: 'Las subvenciones para adquirir existencias se imputan a resultados:', o: ['En proporción a la amortización', 'En el ejercicio en que se enajenan, deterioran o dan de baja', 'En el ejercicio de la concesión', 'Linealmente en 5 años'], a: 1, e: 'NRV 18ª 1.3 c), salvo las obtenidas por rappel comercial.', f: 'Tema 6, NRV 18ª' },
{ k: 'teoria', q: 'En una subvención para construir un activo con la obra ejecutada parcialmente al cierre:', o: ['Toda la subvención es reintegrable', 'Toda es no reintegrable', 'Es no reintegrable en proporción a la obra ejecutada, si no hay dudas de que se terminará', 'Se registra como ingreso de explotación'], a: 2, e: 'Orden EHA/733/2010, letra b).', f: 'Tema 6' },
{ k: 'calculo', q: 'Subvención de 10.000 € para una máquina de 20.000 € (10 años) en funcionamiento desde el 01/07/N-1. La transferencia a PyG de N-1 es:', o: ['1.000 €', '500 €', '1.000 € × 75 %', '250 €'], a: 1, e: 'Amortización: 1.000 € (el 5 % del valor). 10.000 × 5 % = 500 €.', f: 'Ejemplo 1 del Tema 6' },
{ k: 'calculo', q: 'En el ejemplo anterior, el saldo del (130) a 31/12/N-1 es:', o: ['10.000 €', '7.500 €', '7.125 €', '9.500 €'], a: 2, e: '(10.000 − 500) × 75 % = 7.125 €.', f: 'Ejemplo 1 del Tema 6' },
{ k: 'calculo', q: 'Subvención de 10.000 € para un plan de formación presupuestado en 15.000 €. Al cierre se ha ejecutado el 75 % del gasto. El ingreso a (747) es:', o: ['10.000 €', '11.250 €', '7.500 €', '2.500 €'], a: 2, e: '10.000 × 11.250 / 15.000 = 7.500 €.', f: 'Ejercicio 2 del Tema 6' },
{ k: 'teoria', q: 'En el EIGR, las transferencias de subvenciones a PyG aparecen:', o: ['En positivo en el bloque B', 'En negativo en el bloque C, con su efecto impositivo en positivo', 'No aparecen', 'En el ETCPN como operaciones con socios'], a: 1, e: 'Ejemplo 2: VIII −1.000 y IX +250.', f: 'Ejemplo 2 del Tema 6' },
{ k: 'teoria', q: 'En el ETCPN, la aplicación del resultado del ejercicio anterior a reservas se presenta en:', o: ['I. Total ingresos y gastos reconocidos', 'II. Operaciones con socios', 'III. Otras variaciones del patrimonio neto', 'Ajustes por errores'], a: 2, e: 'Es un traspaso entre columnas: el total de la fila es cero.', f: 'Ejemplo 2 del Tema 6' },
{ k: 'teoria', q: 'En el ETCPN, la distribución de dividendos aparece en:', o: ['III. Otras variaciones', 'II.4 Distribución de dividendos, en negativo', 'I. Total ingresos y gastos reconocidos', 'No aparece'], a: 1, e: 'Es una operación con socios que reduce el PN.', f: 'Tema 6, apartado 6.4' },
{ k: 'cuenta', q: 'La pérdida de una máquina no asegurada inutilizada por la DANA se carga a:', o: ['(671) Pérdidas procedentes del inmovilizado material', '(678) Gastos excepcionales', '(691)', '(121)'], a: 1, e: 'RICAC 1/03/2013, norma 4ª, 2.3; BOICAC 141/2025.', f: 'Ejemplo 1.1 del Tema 6' },
{ k: 'calculo', q: 'Máquina de 10.000 € con 8.000 € de amortización, destruida por la DANA. La aseguradora acepta el siniestro pero el importe no está determinado. Ingreso inicial a (778):', o: ['10.000 €', '2.500 €', '2.000 €, el importe de la pérdida', '0 €'], a: 2, e: 'Si la indemnización es incierta, solo se reconoce ingreso por el importe de la pérdida.', f: 'Ejemplo 1.1 c) del Tema 6' },
],

ejercicios: [
{ id: 't6e1', t: 'Ejemplo 1 · ALFA: subvención para una máquina', f: 'Diapositivas del Tema 6 · solución de clase',
  enun: `<p>ALFA solicita el 30/11/N-2 una subvención para una máquina de <b>20.000 €</b>. El <b>01/05/N-1</b> le conceden <b>10.000 €</b>, condicionados a realizar la inversión y mantenerla 4 años. La cobra el <b>20/05/N-1</b>.</p>
<p>El <b>01/06/N-1</b> compra la máquina por 20.000 € (IVA 21 %), pagando por bancos. Está en condiciones de funcionamiento el <b>01/07/N-1</b>. A esa fecha no tiene seguridad de mantenerla 4 años, pero <b>al cierre no hay dudas razonables</b>. Vida útil: 10 años. Tipo del IS: 25 %.</p>
<p>Contabiliza los ejercicios N-1 y N.</p>`,
  pasos: [
    { fecha: '01/05/N-1', c: 'Por la concesión (todavía reintegrable)', d: [['4708', 'Importe concedido', 10000]], h: [['172', 'Ídem', 10000]], e: 'No hay seguridad de que se cumplirán las condiciones: es un pasivo.' },
    { fecha: '20/05/N-1', c: 'Por el cobro', d: [['572', 'Importe cobrado', 10000]], h: [['4708', 'Ídem', 10000]] },
    { fecha: '01/06/N-1', c: 'Por la compra de la máquina', d: [['213', 'Precio', 20000], ['472', '20.000 × 21%', 4200]], h: [['572', '20.000 × 1,21', 24200]] },
    { fecha: '31/12/N-1', c: 'Por el paso a no reintegrable', d: [['172', 'Saldo de (172)', 10000]], h: [['940', 'Ídem', 10000]] },
    { fecha: '31/12/N-1', c: 'Por el efecto impositivo', d: [['8301', '10.000 × 25%', 2500]], h: [['479', 'Ídem', 2500]] },
    { fecha: '31/12/N-1', c: 'Por la amortización', d: [['681', '20.000 / 10 × 6/12', 1000]], h: [['2813', 'Ídem', 1000]] },
    { tipo: 'tabla', c: 'Cuadro de imputación de la subvención', cab: ['Año', 'Amortización', '% amortizado', 'Transferencia (746)', 'Efecto impositivo', 'Neto del (130)'],
      fx: ['', '20.000 / 10 × meses/12', 'Amortización / 20.000 × 100', '10.000 × %', 'Transferencia × 25%', 'Transferencia − efecto'], pedir0: true,
      filas: [['N-1', 1000, 5, 500, 125, 375], ['N', 2000, 10, 1000, 250, 750]] },
    { fecha: '31/12/N-1', c: 'Por la transferencia a resultados', d: [['840', '10.000 × 1.000 / 20.000', 500]], h: [['746', 'Ídem', 500]] },
    { fecha: '31/12/N-1', c: 'Por la reversión del efecto impositivo', d: [['479', '500 × 25%', 125]], h: [['8301', 'Ídem', 125]] },
    { fecha: '31/12/N-1', c: 'Por la regularización de los grupos 8 y 9', d: [['940', 'Saldo de (940)', 10000]], h: [['840', 'Saldo de (840)', 500], ['8301', '2.500 − 125', 2375], ['130', '10.000 − 500 − 2.375', 7125]] },
    { fecha: '31/12/N', c: 'Por la amortización', d: [['681', '20.000 / 10', 2000]], h: [['2813', 'Ídem', 2000]] },
    { fecha: '31/12/N', c: 'Por la transferencia a resultados', d: [['840', '10.000 × 2.000 / 20.000', 1000]], h: [['746', 'Ídem', 1000]] },
    { fecha: '31/12/N', c: 'Por la reversión del efecto impositivo', d: [['479', '1.000 × 25%', 250]], h: [['8301', 'Ídem', 250]] },
    { fecha: '31/12/N', c: 'Por la regularización', d: [['130', '1.000 − 250', 750], ['8301', 'Saldo de (8301)', 250]], h: [['840', 'Saldo de (840)', 1000]] },
  ] },

{ id: 't6e11', t: 'Ejemplo 1.1 · Baja de una máquina por la DANA', f: 'Diapositivas del Tema 6 · solución de clase',
  enun: `<p>La subvención del Ejemplo 1 se pidió porque la DANA inutilizó otra máquina. Su precio de adquisición fue de <b>10.000 €</b> y su amortización acumulada a la fecha de baja, de <b>8.000 €</b>.</p>
<p>Registra la baja en el caso c): el inmovilizado está asegurado, pero la indemnización no está determinada. Después, la aseguradora acepta el siniestro y paga <b>2.500 €</b>.</p>`,
  pasos: [
    { c: 'Por la baja de la máquina', d: [['2813', 'Amortización acumulada', 8000], ['678', '10.000 − 8.000', 2000]], h: [['213', 'Valor de adquisición', 10000]] },
    { c: 'Por la indemnización a recibir (limitada a la pérdida)', d: [['440', 'Importe de la pérdida', 2000]], h: [['778', 'Ídem', 2000]], e: 'La indemnización es incierta: solo se reconoce ingreso por el importe de la pérdida.' },
    { c: 'Por el cobro de la indemnización', d: [['572', 'Importe cobrado', 2500]], h: [['440', 'Importe reconocido', 2000], ['778', '2.500 − 2.000', 500]] },
  ] },

{ id: 't6e2', t: 'Ejemplo 2 · ALFA: Estado de Cambios en el Patrimonio Neto', f: 'Diapositivas del Tema 6 · solución de clase',
  enun: `<p>Elabora el ECPN de ALFA (Ejemplo 1) del ejercicio N, con el comparativo de N-1:</p>
<ul><li>PN a 31/12/N-2: <b>140.000 €</b> (capital 90.000; reservas 30.000; resultado 20.000).</li>
<li>El 30/06/N-1 destina todo el resultado de N-2 a reservas.</li>
<li>Resultado de N-1: <b>17.100 €</b>, de los que 13.000 € van a dividendos y el resto a reservas.</li>
<li>El 30/09/N amplía capital en <b>60.000 €</b>, de los que 20.000 € quedan como dividendo pasivo. Se inscribe un mes después.</li>
<li>Resultado de N: <b>31.000 €</b>.</li></ul>`,
  pasos: [
    { tipo: 'tabla', c: 'Estado de Ingresos y Gastos Reconocidos (EIGR)', cab: ['Partida', 'Ej. N', 'Ej. N-1'], fx: ['', '', ''], pedir0: true,
      filas: [['A) Resultado de PyG', 31000, 17100], ['III. Subvenciones recibidas', 0, 10000], ['V. Efecto impositivo', 0, -2500], ['B) Total imputado directamente al PN', 0, 7500], ['VIII. Subvenciones (transferencias)', -1000, -500], ['IX. Efecto impositivo', 250, 125], ['C) Total transferencias a PyG', -750, -375], ['TOTAL (A + B + C)', 30250, 24225]] },
    { tipo: 'tabla', c: 'Estado Total de Cambios en el Patrimonio Neto (resumido)', cab: ['Fila', 'Capital escriturado', 'Capital no exigido', 'Reservas', 'Resultado', 'Subvenciones', 'Total'], fx: ['', '', '', '', '', '', ''],
      filas: [['A. Saldo final N-2', 90000, null, 30000, 20000, null, 140000], ['I. Ingresos y gastos reconocidos N-1', null, null, null, 17100, 7125, 24225], ['III. Otras variaciones N-1', null, null, 20000, -20000, null, 0], ['C. Saldo final N-1', 90000, null, 50000, 17100, 7125, 164225], ['I. Ingresos y gastos reconocidos N', null, null, null, 31000, -750, 30250], ['II.1 Aumentos de capital', 60000, -20000, null, null, null, 40000], ['II.4 Distribución de dividendos', null, null, null, -13000, null, -13000], ['III. Otras variaciones N', null, null, 4100, -4100, null, 0], ['E. Saldo final N', 150000, -20000, 54100, 31000, 6375, 221475]],
      e: 'En la plantilla oficial el dividendo y el traspaso a reservas se reparten en más columnas, pero los saldos finales son los mismos: 17.100 − 13.000 = 4.100 € a reservas.' },
  ] },

{ id: 't6e3', t: 'Ejercicio 1 · GAMMA: ayuda a la explotación y aportación del socio', f: 'Ejercicios Tema 6 · solución elaborada con el método de clase',
  enun: `<p>GAMMA, S.A. (salazones) solicita el 10/06/N al gobierno regional una ayuda de 50.000 € para paliar la mala situación del sector. El <b>15/09/N</b> le comunican la concesión de <b>10.000 €</b>.</p>
<p>El <b>20/09/N</b> el socio mayoritario concede una ayuda de <b>40.000 €</b>, que ingresa en la cuenta de la sociedad el <b>25/09/N</b>. La ayuda regional se cobra el <b>21/01/N+1</b>.</p>`,
  pasos: [
    { fecha: '15/09/N', c: 'Por la concesión de la ayuda regional', d: [['4708', 'Importe concedido', 10000]], h: [['740', 'Ídem', 10000]], e: 'Compensa la mala situación del ejercicio: es una subvención a la explotación y va directamente a PyG.' },
    { fecha: '25/09/N', c: 'Por la ayuda del socio', d: [['572', 'Importe ingresado', 40000]], h: [['118', 'Ídem', 40000]], e: 'Las ayudas de los socios no son ingresos: van directamente a fondos propios.' },
    { fecha: '21/01/N+1', c: 'Por el cobro de la ayuda regional', d: [['572', 'Importe cobrado', 10000]], h: [['4708', 'Ídem', 10000]] },
  ] },

{ id: 't6e4', t: 'Ejercicio 2 · Subvención para un plan de formación', f: 'Ejercicios Tema 6 · solución elaborada con el método de clase',
  enun: `<p>El <b>01/04/N</b> una Administración concede a la sociedad Z <b>10.000 €</b> para un plan de formación presupuestado en <b>15.000 €</b>, que debe ejecutarse en un año. Lo inicia ese mismo día.</p>
<p>Al cierre ha ejecutado el <b>75 %</b> del gasto y no hay dudas de que terminará en plazo. El <b>01/02/N+1</b> cobra la subvención y después termina el plan en plazo. Tipo del IS: 25 %.</p>`,
  pasos: [
    { fecha: '01/04/N', c: 'Por la concesión (reintegrable)', d: [['4708', 'Importe concedido', 10000]], h: [['172', 'Ídem', 10000]], e: 'Aún no se ha ejecutado nada: es un pasivo. Como el plazo vence en N+1 podría ir a (522); seguimos el criterio de las diapositivas.' },
    { tipo: 'tabla', c: 'Cálculo de la parte no reintegrable', cab: ['Año', 'Gasto ejecutado', '% ejecutado', 'No reintegrable / transferencia', 'Efecto impositivo'], fx: ['', '15.000 × % del año', 'Gasto / 15.000 × 100', '10.000 × %', '× 25%'], pedir0: true,
      filas: [['N', 11250, 75, 7500, 1875], ['N+1', 3750, 25, 2500, 625]] },
    { fecha: '31/12/N', c: 'Por la parte que pasa a no reintegrable', d: [['172', '10.000 × 75%', 7500]], h: [['942', 'Ídem', 7500]] },
    { fecha: '31/12/N', c: 'Por el efecto impositivo', d: [['8301', '7.500 × 25%', 1875]], h: [['479', 'Ídem', 1875]] },
    { fecha: '31/12/N', c: 'Por la transferencia a resultados', d: [['842', 'Gasto devengado: 10.000 × 75%', 7500]], h: [['747', 'Ídem', 7500]], e: 'Gastos específicos: se imputa a PyG en el ejercicio en que se devengan.' },
    { fecha: '31/12/N', c: 'Por la reversión del efecto impositivo', d: [['479', '7.500 × 25%', 1875]], h: [['8301', 'Ídem', 1875]] },
    { fecha: '31/12/N', c: 'Por la regularización', d: [['942', 'Saldo de (942)', 7500]], h: [['842', 'Saldo de (842)', 7500]], e: 'Todo lo imputado al PN se ha transferido ya: el (132) no queda con saldo.' },
    { fecha: '01/02/N+1', c: 'Por el cobro', d: [['572', 'Importe cobrado', 10000]], h: [['4708', 'Ídem', 10000]] },
    { fecha: 'N+1', c: 'Por la ejecución del resto del plan', d: [['172', '10.000 × 25%', 2500]], h: [['942', 'Ídem', 2500]] },
    { fecha: 'N+1', c: 'Por el efecto impositivo', d: [['8301', '2.500 × 25%', 625]], h: [['479', 'Ídem', 625]] },
    { fecha: 'N+1', c: 'Por la transferencia a resultados', d: [['842', '10.000 × 25%', 2500]], h: [['747', 'Ídem', 2500]] },
    { fecha: 'N+1', c: 'Por la reversión del efecto impositivo', d: [['479', '2.500 × 25%', 625]], h: [['8301', 'Ídem', 625]] },
    { fecha: '31/12/N+1', c: 'Por la regularización', d: [['942', 'Saldo de (942)', 2500]], h: [['842', 'Saldo de (842)', 2500]] },
  ] },

{ id: 't6e5', t: 'Ejercicio 3 · Mecanizados: subvención para una nave', f: 'Ejercicios Tema 6 · solución elaborada con el método de clase',
  enun: `<p>El <b>01/05/2017</b> le conceden a Mecanizados, S.A. <b>90.000 €</b> para comprar una nave, que debe estar en uso en un año y mantenerse al menos 4 años.</p>
<p>Compra la nave a finales de diciembre de 2017. Al cierre de 2017 no hay dudas de que terminará las obras y mantendrá la inversión. El <b>01/03/2018</b> termina las obras y empieza a usarla: vida útil de 10 años. Cobra la subvención el <b>27/10/2018</b>. Tipo del IS: 25 %.</p>
<p>Registra lo relativo a la subvención en 2017 y 2018.</p>`,
  pasos: [
    { fecha: '01/05/2017', c: 'Por la concesión (reintegrable)', d: [['4708', 'Importe concedido', 90000]], h: [['172', 'Ídem', 90000]] },
    { fecha: '31/12/2017', c: 'Por el paso a no reintegrable', d: [['172', 'Saldo de (172)', 90000]], h: [['940', 'Ídem', 90000]], e: 'La inversión está hecha y no hay dudas de que se mantendrá: Orden EHA/733/2010, letra a).' },
    { fecha: '31/12/2017', c: 'Por el efecto impositivo', d: [['8301', '90.000 × 25%', 22500]], h: [['479', 'Ídem', 22500]] },
    { fecha: '31/12/2017', c: 'Por la regularización', d: [['940', 'Saldo de (940)', 90000]], h: [['8301', 'Saldo de (8301)', 22500], ['130', '90.000 − 22.500', 67500]], e: 'La nave aún no se amortiza: no hay transferencia a PyG en 2017.' },
    { fecha: '27/10/2018', c: 'Por el cobro', d: [['572', 'Importe cobrado', 90000]], h: [['4708', 'Ídem', 90000]] },
    { fecha: '31/12/2018', c: 'Por la transferencia a resultados', d: [['840', '90.000 / 10 × 10/12', 7500]], h: [['746', 'Ídem', 7500]], e: 'En proporción a la amortización: 1/10 al año desde el 01/03/2018. Se supone que toda la subvención financia la parte amortizable.' },
    { fecha: '31/12/2018', c: 'Por la reversión del efecto impositivo', d: [['479', '7.500 × 25%', 1875]], h: [['8301', 'Ídem', 1875]] },
    { fecha: '31/12/2018', c: 'Por la regularización', d: [['130', '7.500 − 1.875', 5625], ['8301', 'Saldo de (8301)', 1875]], h: [['840', 'Saldo de (840)', 7500]] },
  ] },

{ id: 't6e6', t: 'Ejercicio 5 · Mecanizados: instalación con valor residual', f: 'Ejercicios Tema 6 · solución elaborada con el método de clase',
  enun: `<p>El <b>25/05/2019</b> le conceden a Mecanizados, S.A. <b>30.000 €</b> para una instalación de eficiencia energética, que debe mantenerse al menos 4 años. Queda pendiente de cobro.</p>
<p>El 01/06/2019 compra la instalación por <b>60.000 €</b> y el <b>30/06/2019</b> una empresa instaladora la pone a punto por <b>3.000 €</b>. Desde ese día está en funcionamiento. Vida útil: 10 años; valor residual: <b>5.000 €</b>.</p>
<p>Cobra la subvención el <b>20/12/2019</b>. Al cierre no hay dudas de que la mantendrá hasta 2024. Tipo del IS: 25 %. Registra lo relativo a la subvención y la amortización de 2019.</p>`,
  pasos: [
    { fecha: '25/05/2019', c: 'Por la concesión (reintegrable)', d: [['4708', 'Importe concedido', 30000]], h: [['172', 'Ídem', 30000]] },
    { fecha: '20/12/2019', c: 'Por el cobro', d: [['572', 'Importe cobrado', 30000]], h: [['4708', 'Ídem', 30000]] },
    { tipo: 'tabla', c: 'Amortización e imputación de 2019', cab: ['Concepto', 'Importe'], fx: ['', ''], pedir0: true,
      filas: [['Valor de la instalación = 60.000 + 3.000', 63000], ['Base amortizable = 63.000 − 5.000', 58000], ['Amortización 2019 = 58.000 / 10 × 6/12', 2900], ['% amortizado = 2.900 / 58.000 × 100', 5], ['Transferencia = 30.000 × 5%', 1500], ['Efecto impositivo = 1.500 × 25%', 375]] },
    { fecha: '31/12/2019', c: 'Por la amortización', d: [['681', '58.000 / 10 × 6/12', 2900]], h: [['2812', 'Ídem', 2900]] },
    { fecha: '31/12/2019', c: 'Por el paso a no reintegrable', d: [['172', 'Saldo de (172)', 30000]], h: [['940', 'Ídem', 30000]] },
    { fecha: '31/12/2019', c: 'Por el efecto impositivo', d: [['8301', '30.000 × 25%', 7500]], h: [['479', 'Ídem', 7500]] },
    { fecha: '31/12/2019', c: 'Por la transferencia a resultados', d: [['840', '30.000 × 2.900 / 58.000', 1500]], h: [['746', 'Ídem', 1500]], e: 'Se usa el % sobre la base amortizable para que la subvención quede imputada al final de la vida útil. Si en clase lo calculáis sobre el valor total (63.000), la cifra sería 1.380,95 €.' },
    { fecha: '31/12/2019', c: 'Por la reversión del efecto impositivo', d: [['479', '1.500 × 25%', 375]], h: [['8301', 'Ídem', 375]] },
    { fecha: '31/12/2019', c: 'Por la regularización', d: [['940', 'Saldo de (940)', 30000]], h: [['840', 'Saldo de (840)', 1500], ['8301', '7.500 − 375', 7125], ['130', '30.000 − 1.500 − 7.125', 21375]] },
  ] },

{ id: 't6e7', t: 'Ejercicio 6 · MOSTO (Parcial II, curso 20/21)', f: 'Examen Parcial II 2020-21 · solución elaborada con el método de clase',
  enun: `<p>MOSTO, S.A. solicita el 15/06/2020 una subvención para inversiones sostenibles. El <b>31/08/2020</b> le conceden <b>40.000 €</b>, condicionados a invertir y mantener la inversión 5 años.</p>
<p>El <b>30/06/2020</b> la Junta aplica las pérdidas de 2019 (<b>12.000 €</b>) a resultados negativos de ejercicios anteriores.</p>
<p>El <b>15/09/2020</b> compra una maquinaria por <b>45.000 €</b> (IVA 21 %), pagada por transferencia, que necesita adaptación. Por los daños de la DANA en sus existencias (20.000 €), la Generalitat le concede el <b>15/10/2020</b> una ayuda de <b>15.000 €</b>, que cobra el 02/11.</p>
<p>El <b>15/10/2020</b> terminan las obras de adaptación:</p>
<ul><li>factura de una ingeniería de <b>2.000 €</b> (IVA 21 %), pagada al contado;</li>
<li><b>200 horas</b> de los empleados de MOSTO a <b>12 €</b> de salario más <b>3,6 €</b> de Seguridad Social por hora, ya contabilizadas como gasto.</li></ul>
<p>La máquina está en funcionamiento el <b>31/10/2020</b>, con una vida útil de 10 años. El 28/12/2020 no hay dudas de que se mantendrá, y el <b>31/12/2020</b> se cobra la subvención.</p>
<p>El <b>25/06/2021</b> se aplica el beneficio de 2020 (<b>40.000 €</b>): 12.000 € a compensar pérdidas y el resto a dividendos, que se pagan el <b>28/06/2021</b> con una retención del 19 %. Tipo del IS: 25 %.</p>`,
  pasos: [
    { fecha: '30/06/2020', c: 'Por la aplicación de las pérdidas de 2019', d: [['121', 'Pérdidas de 2019', 12000]], h: [['129', 'Ídem', 12000]] },
    { fecha: '31/08/2020', c: 'Por la concesión de la subvención de capital', d: [['4708', 'Importe concedido', 40000]], h: [['172', 'Ídem', 40000]] },
    { fecha: '15/09/2020', c: 'Por la compra de la maquinaria (en montaje)', d: [['233', 'Precio', 45000], ['472', '45.000 × 21%', 9450]], h: [['572', '45.000 × 1,21', 54450]] },
    { fecha: '15/10/2020', c: 'Por la ayuda de la DANA', d: [['4708', 'Importe concedido', 15000]], h: [['740', 'Ídem', 15000]], e: 'Compensa pérdidas ya sufridas en el ejercicio: se imputa directamente a resultados.' },
    { fecha: '15/10/2020', c: 'Por la factura de la ingeniería', d: [['233', 'Factura', 2000], ['472', '2.000 × 21%', 420]], h: [['572', '2.000 × 1,21', 2420]] },
    { fecha: '15/10/2020', c: 'Por la activación del trabajo de los empleados', d: [['233', '200 h × (12 + 3,6)', 3120]], h: [['731', 'Ídem', 3120]] },
    { fecha: '31/10/2020', c: 'Por la puesta en funcionamiento', d: [['213', '45.000 + 2.000 + 3.120', 50120]], h: [['233', 'Saldo de (233)', 50120]] },
    { fecha: '02/11/2020', c: 'Por el cobro de la ayuda de la DANA', d: [['572', 'Importe cobrado', 15000]], h: [['4708', 'Ídem', 15000]] },
    { fecha: '31/12/2020', c: 'Por el cobro de la subvención de capital', d: [['572', 'Importe cobrado', 40000]], h: [['4708', 'Ídem', 40000]] },
    { fecha: '31/12/2020', c: 'Por la amortización', d: [['681', '50.120 / 10 × 2/12', 835.33]], h: [['2813', 'Ídem', 835.33]] },
    { fecha: '31/12/2020', c: 'Por el paso a no reintegrable', d: [['172', 'Saldo de (172)', 40000]], h: [['940', 'Ídem', 40000]] },
    { fecha: '31/12/2020', c: 'Por el efecto impositivo', d: [['8301', '40.000 × 25%', 10000]], h: [['479', 'Ídem', 10000]] },
    { fecha: '31/12/2020', c: 'Por la transferencia a resultados', d: [['840', '40.000 / 10 × 2/12', 666.67]], h: [['746', 'Ídem', 666.67]] },
    { fecha: '31/12/2020', c: 'Por la reversión del efecto impositivo', d: [['479', '666,67 × 25%', 166.67]], h: [['8301', 'Ídem', 166.67]] },
    { fecha: '31/12/2020', c: 'Por la regularización', d: [['940', 'Saldo de (940)', 40000]], h: [['840', 'Saldo de (840)', 666.67], ['8301', '10.000 − 166,67', 9833.33], ['130', '40.000 − 666,67 − 9.833,33', 29500]] },
    { fecha: '25/06/2021', c: 'Por la aplicación del resultado de 2020', d: [['129', 'Beneficio de 2020', 40000]], h: [['121', 'Compensación de pérdidas', 12000], ['526', '40.000 − 12.000', 28000]] },
    { fecha: '28/06/2021', c: 'Por el pago del dividendo', d: [['526', 'Dividendo', 28000]], h: [['4751', '28.000 × 19%', 5320], ['572', '28.000 − 5.320', 22680]] },
    { fecha: '31/12/2021', c: 'Por la amortización', d: [['681', '50.120 / 10', 5012]], h: [['2813', 'Ídem', 5012]] },
    { fecha: '31/12/2021', c: 'Por la transferencia a resultados', d: [['840', '40.000 / 10', 4000]], h: [['746', 'Ídem', 4000]] },
    { fecha: '31/12/2021', c: 'Por la reversión del efecto impositivo', d: [['479', '4.000 × 25%', 1000]], h: [['8301', 'Ídem', 1000]] },
    { fecha: '31/12/2021', c: 'Por la regularización', d: [['130', '4.000 − 1.000', 3000], ['8301', 'Saldo de (8301)', 1000]], h: [['840', 'Saldo de (840)', 4000]] },
  ] },

{ id: 't6e8', t: 'Ejercicio 7 · Regalitos (Parcial II, curso 22/23)', f: 'Examen Parcial II 2022-23 · solución elaborada con el método de clase',
  enun: `<p>Regalitos, S.A. (vino) tiene estas subvenciones de 2021:</p>
<ol><li>Ayuda a la explotación de 15.000 € por el temporal, cobrada y aplicada en 2021.</li>
<li>Ayuda de <b>30.000 €</b> para una maquinaria, concedida y cobrada el 01/11/2021. La máquina se compró el <b>01/12/2021</b> por <b>60.000 €</b>: vida útil de 5 años, sin valor residual y sin dudas de que se mantendrá.</li>
<li>Ayuda de <b>8.000 €</b> para un curso de formación del 01/11/2021 al 31/12/2022, concedida y cobrada el 15/10/2021. En 2021 se devengó el <b>25 %</b> del coste y el resto en 2022.</li></ol>
<p>El <b>31/05/2022</b> la Junta aplica el resultado de 2021 (<b>50.000 €</b>): 20.000 € a compensar pérdidas, 18.000 € a dividendos (pagados el <b>01/07/2022</b> con retención del 19 %) y 12.000 € a reservas voluntarias. Tipo del IS: 25 %.</p>
<p>Contabiliza el ejercicio 2022.</p>`,
  pasos: [
    { fecha: '31/05/2022', c: 'Por la aplicación del resultado de 2021', d: [['129', 'Beneficio de 2021', 50000]], h: [['121', 'Compensación de pérdidas', 20000], ['526', 'Dividendos', 18000], ['113', 'Resto', 12000]] },
    { fecha: '01/07/2022', c: 'Por el pago del dividendo', d: [['526', 'Dividendo', 18000]], h: [['4751', '18.000 × 19%', 3420], ['572', '18.000 − 3.420', 14580]] },
    { tipo: 'tabla', c: 'Imputación de las subvenciones en 2022', cab: ['Subvención', 'Transferencia', 'Efecto impositivo', 'Neto'], fx: ['', 'Subvención × % del año', 'Transferencia × 25%', 'Transferencia − efecto'], pedir0: true,
      filas: [['Maquinaria: 30.000 × 12.000 / 60.000', 6000, 1500, 4500], ['Formación: 8.000 × 75%', 6000, 1500, 4500]] },
    { fecha: '31/12/2022', c: 'Transferencia de la subvención de la maquinaria', d: [['840', '30.000 × (60.000 / 5) / 60.000', 6000]], h: [['746', 'Ídem', 6000]] },
    { fecha: '31/12/2022', c: 'Reversión del efecto impositivo', d: [['479', '6.000 × 25%', 1500]], h: [['8301', 'Ídem', 1500]] },
    { fecha: '31/12/2022', c: 'Transferencia de la subvención de formación', d: [['842', '8.000 × 75%', 6000]], h: [['747', 'Ídem', 6000]], e: 'Se imputa conforme se devenga el gasto: el 75 % restante en 2022.' },
    { fecha: '31/12/2022', c: 'Reversión del efecto impositivo', d: [['479', '6.000 × 25%', 1500]], h: [['8301', 'Ídem', 1500]] },
    { fecha: '31/12/2022', c: 'Regularización de la subvención de capital', d: [['130', '6.000 − 1.500', 4500], ['8301', 'Ídem', 1500]], h: [['840', 'Saldo de (840)', 6000]] },
    { fecha: '31/12/2022', c: 'Regularización de la subvención de formación', d: [['132', '6.000 − 1.500', 4500], ['8301', 'Ídem', 1500]], h: [['842', 'Saldo de (842)', 6000]] },
  ] },

{ id: 't6e9', t: 'Ejercicio 8 · ZAFARRANCHO (Parcial II, curso 23/24)', f: 'Examen Parcial II 2023-24 · solución elaborada con el método de clase',
  enun: `<p>A 31/12/2021, ZAFARRANCHO, S.A. tiene un capital de 200.000 € con <b>15.000 €</b> de desembolsos no exigidos y unas pérdidas de <b>5.000 €</b>.</p>
<p><b>2022</b></p>
<ul><li><b>30/06</b>: el resultado de 2021 va a resultados de ejercicios anteriores.</li>
<li><b>12/07</b>: los socios aportan <b>42.500 €</b> por transferencia, como aportación distinta del capital.</li>
<li><b>01/08</b>: le conceden <b>10.000 €</b> para una máquina de <b>20.000 €</b> comprada ese día, que funciona desde el <b>01/09/2022</b> (6 años, sin valor residual). La cobra el <b>14/08</b>.</li>
<li>Resultado de 2022: <b>18.000 €</b>.</li></ul>
<p><b>2023</b></p>
<ul><li>Se exige y cobra el dividendo pasivo.</li>
<li><b>25/06</b>: se compensan todas las pérdidas, se reparten <b>11.500 €</b> de dividendos y el resto va a reserva legal.</li>
<li><b>03/12</b>: le conceden y cobra una ayuda de <b>3.000 €</b> para la rentabilidad del año.</li></ul>
<p>Tipo del IS: 25 %.</p>`,
  pasos: [
    { fecha: '30/06/2022', c: 'Por la aplicación de las pérdidas de 2021', d: [['121', 'Pérdidas', 5000]], h: [['129', 'Ídem', 5000]] },
    { fecha: '12/07/2022', c: 'Por la aportación de los socios', d: [['572', 'Aportación', 42500]], h: [['118', 'Ídem', 42500]] },
    { fecha: '01/08/2022', c: 'Por la concesión (no reintegrable)', d: [['4708', 'Importe concedido', 10000]], h: [['940', 'Ídem', 10000]], e: 'La inversión ya se ha hecho y hay informe favorable: es no reintegrable desde la concesión.' },
    { fecha: '01/08/2022', c: 'Por el efecto impositivo', d: [['8301', '10.000 × 25%', 2500]], h: [['479', 'Ídem', 2500]] },
    { fecha: '14/08/2022', c: 'Por el cobro', d: [['572', 'Importe cobrado', 10000]], h: [['4708', 'Ídem', 10000]] },
    { fecha: '31/12/2022', c: 'Por la transferencia a resultados', d: [['840', '10.000 × (20.000 / 6 × 4/12) / 20.000', 555.56]], h: [['746', 'Ídem', 555.56]] },
    { fecha: '31/12/2022', c: 'Por la reversión del efecto impositivo', d: [['479', '555,56 × 25%', 138.89]], h: [['8301', 'Ídem', 138.89]] },
    { fecha: '31/12/2022', c: 'Por la regularización', d: [['940', 'Saldo de (940)', 10000]], h: [['840', 'Saldo de (840)', 555.56], ['8301', '2.500 − 138,89', 2361.11], ['130', '10.000 − 555,56 − 2.361,11', 7083.33]] },
    { fecha: '2023', c: 'Por la exigencia del dividendo pasivo', d: [['5580', 'Desembolso exigido', 15000]], h: [['1030', 'Ídem', 15000]] },
    { fecha: '2023', c: 'Por el cobro del dividendo pasivo', d: [['572', 'Importe cobrado', 15000]], h: [['5580', 'Ídem', 15000]] },
    { fecha: '25/06/2023', c: 'Por la aplicación del resultado de 2022', d: [['129', 'Beneficio de 2022', 18000]], h: [['121', 'Compensación de pérdidas', 5000], ['526', 'Dividendos', 11500], ['112', '18.000 − 5.000 − 11.500', 1500]] },
    { fecha: '03/12/2023', c: 'Por la ayuda a la explotación', d: [['572', 'Importe cobrado', 3000]], h: [['740', 'Ídem', 3000]] },
    { fecha: '31/12/2023', c: 'Por la transferencia a resultados', d: [['840', '10.000 / 6', 1666.67]], h: [['746', 'Ídem', 1666.67]] },
    { fecha: '31/12/2023', c: 'Por la reversión del efecto impositivo', d: [['479', '1.666,67 × 25%', 416.67]], h: [['8301', 'Ídem', 416.67]] },
    { fecha: '31/12/2023', c: 'Por la regularización', d: [['130', '1.666,67 − 416,67', 1250], ['8301', 'Saldo de (8301)', 416.67]], h: [['840', 'Saldo de (840)', 1666.67]] },
  ] },

{ id: 't6e10', t: 'Ejercicio 10 · HORTASUD (Parcial II, curso 25/26)', f: 'Examen Parcial II 2025-26 · solución elaborada con el método de clase',
  enun: `<p>Al cierre de 2023, HORTASUD, S.A. tiene en su PN:</p>
<ul><li>capital de 65.000 €;</li>
<li>prima de emisión de <b>2.000 €</b>;</li>
<li>reserva legal de <b>4.600 €</b>;</li>
<li>reservas voluntarias de <b>2.400 €</b>;</li>
<li>un resultado negativo de <b>8.250 €</b>;</li>
<li>subvenciones de capital por <b>4.275 €</b>. Proceden de una subvención de 6.000 € para una máquina en funcionamiento desde el 30/09/2023, con 5 años de vida útil y sin valor residual.</li></ul>
<p><b>2024</b></p>
<ul><li><b>30/06</b>: las pérdidas de 2023 se compensan al máximo con las reservas de libre disposición y el resto con la reserva legal.</li>
<li>Por la DANA solicita una ayuda de <b>52.300 €</b>, que se concede y cobra el <b>28/12</b>.</li>
<li>Resultado de 2024: <b>−14.000 €</b>.</li></ul>
<p><b>2025</b></p>
<ul><li><b>28/06</b>: las pérdidas de 2024 se compensan con la reserva legal hasta agotarla y el resto va a resultados negativos de ejercicios anteriores.</li>
<li>Curso plurianual (2025-2026) de <b>38.000 €</b>, del que en 2025 se justifican <b>8.000 €</b>. Está subvencionado con <b>10.000 €</b>, concedidos y cobrados el <b>31/12/2025</b>.</li></ul>
<p>Tipo del IS: 25 %. No registres la compra ni la amortización de la máquina, ni los gastos del curso.</p>`,
  pasos: [
    { fecha: '30/06/2024', c: 'Por la compensación de las pérdidas de 2023', d: [['110', 'Prima de emisión', 2000], ['113', 'Reservas voluntarias', 2400], ['112', '8.250 − 2.000 − 2.400', 3850]], h: [['129', 'Pérdidas de 2023', 8250]], e: 'Primero las reservas de libre disposición (prima de emisión y voluntarias) y después la reserva legal.' },
    { fecha: '28/12/2024', c: 'Por la ayuda de la DANA', d: [['572', 'Importe cobrado', 52300]], h: [['740', 'Ídem', 52300]], e: 'Cubre pérdidas ya sufridas en el ejercicio: va directamente a resultados.' },
    { tipo: 'tabla', c: 'Imputación anual de la subvención de capital', cab: ['Año', 'Transferencia (746)', 'Efecto impositivo', 'Neto', 'Saldo del (130)'], fx: ['', '6.000 / 5 × meses/12', 'Transferencia × 25%', 'Transferencia − efecto', 'Saldo anterior − neto'], pedir0: true,
      filas: [['2023', 300, 75, 225, 4275], ['2024', 1200, 300, 900, 3375], ['2025', 1200, 300, 900, 2475]] },
    { fecha: '31/12/2024', c: 'Transferencia de la subvención de capital', d: [['840', '6.000 / 5', 1200]], h: [['746', 'Ídem', 1200]] },
    { fecha: '31/12/2024', c: 'Reversión del efecto impositivo', d: [['479', '1.200 × 25%', 300]], h: [['8301', 'Ídem', 300]] },
    { fecha: '31/12/2024', c: 'Regularización', d: [['130', '1.200 − 300', 900], ['8301', 'Ídem', 300]], h: [['840', 'Saldo de (840)', 1200]] },
    { fecha: '28/06/2025', c: 'Por la aplicación de las pérdidas de 2024', d: [['112', 'Reserva legal restante: 4.600 − 3.850', 750], ['121', '14.000 − 750', 13250]], h: [['129', 'Pérdidas de 2024', 14000]] },
    { tipo: 'tabla', c: 'Subvención del curso a 31/12/2025', cab: ['Concepto', 'Importe'], fx: ['', ''], pedir0: true,
      filas: [['% ejecutado = 8.000 / 38.000 × 100', 21.05], ['No reintegrable = 10.000 × 8.000 / 38.000', 2105.26], ['Reintegrable (a corto) = 10.000 − 2.105,26', 7894.74], ['Efecto impositivo = 2.105,26 × 25%', 526.32]] },
    { fecha: '31/12/2025', c: 'Por la concesión y cobro de la subvención del curso', d: [['572', 'Importe cobrado', 10000]], h: [['942', 'Parte ejecutada', 2105.26], ['522', 'Parte pendiente (se ejecuta en 2026)', 7894.74]] },
    { fecha: '31/12/2025', c: 'Por el efecto impositivo', d: [['8301', '2.105,26 × 25%', 526.32]], h: [['479', 'Ídem', 526.32]] },
    { fecha: '31/12/2025', c: 'Por la transferencia a resultados', d: [['842', 'Gasto devengado en 2025', 2105.26]], h: [['747', 'Ídem', 2105.26]] },
    { fecha: '31/12/2025', c: 'Por la reversión del efecto impositivo', d: [['479', '2.105,26 × 25%', 526.32]], h: [['8301', 'Ídem', 526.32]] },
    { fecha: '31/12/2025', c: 'Por la regularización del curso', d: [['942', 'Saldo de (942)', 2105.26]], h: [['842', 'Saldo de (842)', 2105.26]] },
    { fecha: '31/12/2025', c: 'Transferencia de la subvención de capital', d: [['840', '6.000 / 5', 1200]], h: [['746', 'Ídem', 1200]] },
    { fecha: '31/12/2025', c: 'Reversión del efecto impositivo', d: [['479', '1.200 × 25%', 300]], h: [['8301', 'Ídem', 300]] },
    { fecha: '31/12/2025', c: 'Regularización', d: [['130', '1.200 − 300', 900], ['8301', 'Ídem', 300]], h: [['840', 'Saldo de (840)', 1200]] },
  ] },
],
});
