CFS.temas.push({
n: 1, id: 't1', listo: true, tex: 'serpiente',
titulo: 'Constitución de sociedades',
sub: 'Fundación simultánea y sucesiva, aportaciones dinerarias y no dinerarias',
formulas: ['Nº acciones × VN', 'Nº acciones × (VE − VN)', 'Nº acciones × VE', '25% × VN × Nº acciones', 'Gasto × 21%', 'Honorarios profesionales × 15%', 'Gasto en PN × 25%', 'Nº acciones × 75% × VN'],

/* =================== EXPLICACIÓN =================== */
explicacion: [
{ t: '1. Normativa legal', html: `
<h4>Sociedad y empresa</h4>
<p><b>Sociedad</b>: sujeto propietario del negocio cuando ese propietario es una <b>persona jurídica</b>. <b>Empresa</b>: unidad económica que realiza la actividad productiva, formada por los factores de producción. La empresa <b>no tiene personalidad jurídica</b>; la sociedad sí. Clases de empresas: comerciales, bancarias, transformadoras, de servicios, de transportes, etc.</p>
<h4>Formas jurídicas</h4>
<ul>
<li><b>Sociedades civiles</b>: sociedad civil y sociedad agraria de transformación (SAT).</li>
<li><b>Sociedades mercantiles personalistas</b>: sociedad colectiva y comanditaria simple.</li>
<li><b>Sociedades mercantiles capitalistas</b>: anónima (SA), de responsabilidad limitada (SRL o SL), comanditaria por acciones y sociedades laborales (SAL o SLL).</li>
<li><b>Sociedades cooperativas</b>.</li>
</ul>
<h4>Normas que regulan cada forma</h4>
<ul>
<li>Sociedad colectiva: arts. 125 a 144 del Código de Comercio y art. 209 del Reglamento del Registro Mercantil (RRM).</li>
<li>Comanditaria simple o por acciones: arts. 145 a 150 del Código de Comercio y arts. 210 y ss. del RRM. La comanditaria por acciones se rige además por el TRLSC.</li>
<li><b>SA y SL</b>: <b>Texto Refundido de la Ley de Sociedades de Capital (TRLSC)</b>, RDL 1/2010, de 2 de julio, con sus modificaciones (la última, de 02/08/2024). La Ley 31/2014 lo modificó para mejorar el gobierno corporativo.</li>
<li><b>Ley 18/2022</b>, de creación y crecimiento de empresas: capital mínimo de la SL de <b>1 €</b>; las nuevas SL ya no pueden constituirse en régimen de formación sucesiva, y se deroga la SL Nueva Empresa.</li>
<li>Sociedades laborales (SA o SL): Ley 44/2015, de Sociedades Laborales y Participadas.</li>
<li>Ley 3/2009, de modificaciones estructurales; Ley 14/2013, de apoyo a los emprendedores (Emprendedor de Responsabilidad Limitada y SL de Formación Sucesiva); Ley 22/2015, de Auditoría de Cuentas.</li>
</ul>
<h4>Las sociedades de capital (TRLSC)</h4>
<ul>
<li><b>SRL</b>: capital dividido en <b>participaciones sociales</b>; los socios no responden personalmente de las deudas.</li>
<li><b>SA</b>: capital dividido en <b>acciones</b>; los socios tampoco responden personalmente.</li>
<li><b>Comanditaria por acciones</b>: capital en acciones, pero al menos un socio responde personalmente de las deudas sociales como socio colectivo.</li>
</ul>
<p>Son siempre de <b>carácter mercantil</b>. Se rigen por su norma específica y por el TRLSC.</p>
<div class="note"><b>Capital mínimo (art. 4 TRLSC)</b>
<ul>
<li><b>SRL: 1 €.</b> Mientras el capital sea inferior a 3.000 €:
  <ul><li>la sociedad debe destinar a <b>reserva legal</b> al menos el <b>20 % del beneficio</b>, hasta que reserva legal + capital social = 3.000 €;</li>
  <li>en caso de liquidación, si el patrimonio no basta para pagar las deudas, los socios responden <b>solidariamente</b> de la diferencia entre 3.000 € y el capital suscrito.</li></ul></li>
<li><b>SA: 60.000 €.</b></li>
</ul></div>
<p>Los arts. 6 a 11 regulan la denominación, la nacionalidad y el domicilio. El art. 12 admite la <b>sociedad unipersonal</b> (un único socio, persona física o jurídica).</p>
<h4>Rasgos que definen la sociedad anónima</h4>
<ul><li>Capital dividido en acciones transmisibles, que representan partes del capital.</li><li>Capital mínimo de 60.000 €.</li><li>Responsabilidad de los socios limitada a lo aportado o comprometido.</li><li>Carácter mercantil y ánimo de lucro.</li><li>Gestión a cargo de órganos elegidos por los accionistas.</li></ul>` },

{ t: '2. Constitución de las sociedades de capital', html: `
<p>La sociedad se constituye mediante <b>escritura pública</b> que se inscribe en el <b>Registro Mercantil</b> <span class="ley">art. 20 TRLSC</span>. Con la inscripción adquiere <b>personalidad jurídica</b> propia <span class="ley">art. 33</span>. La escritura debe presentarse a inscripción en el plazo de <b>2 meses</b> desde su otorgamiento <span class="ley">art. 32</span>.</p>
<h4>Principios básicos</h4>
<ul>
<li><b>Principio de integridad</b>: ninguna SA puede constituirse sin tener el capital <b>íntegramente suscrito</b>.</li>
<li><b>Desembolso mínimo</b>:
  <ul><li><b>SA</b>: al menos el <b>25 % del valor nominal</b> de cada acción <span class="ley">arts. 44 y 79</span>, más el <b>100 % de la prima de emisión</b>.</li>
  <li><b>SRL</b>: suscripción y <b>desembolso íntegro</b> (100 % del capital y de la prima de asunción).</li></ul></li>
<li><b>Objeto de la aportación</b>: solo bienes o derechos susceptibles de valoración económica <span class="ley">art. 58</span>. <b>Nunca el trabajo o los servicios.</b></li>
<li>Las acciones se emiten <b>a la par</b> (VE = VN) o <b>sobre la par</b> (VE &gt; VN), <b>nunca por debajo del nominal</b> <span class="ley">art. 59</span>.</li>
<li>La <b>prima de emisión o asunción</b> debe desembolsarse <b>íntegramente</b> al suscribir <span class="ley">art. 298</span>.</li>
</ul>
<div class="note"><b>Vocabulario.</b> <b>Suscripción</b>: los socios se comprometen ante notario a aportar una parte del capital. <b>Desembolso</b>: la entrega efectiva de lo aportado. <b>Dividendo pasivo</b>: la parte suscrita y aún no desembolsada, que la sociedad podrá exigir más adelante.</div>
<h4>Dos procedimientos <span class="ley">art. 19 TRLSC</span></h4>
<div class="tbl"><table><thead><tr><th>Fundación simultánea (SA y SL)</th><th>Fundación sucesiva (solo SA)</th></tr></thead><tbody>
<tr><td>Contrato entre dos o más personas, o acto unilateral si es unipersonal <span class="ley">arts. 19 a 40</span></td><td>Suscripción pública de acciones <span class="ley">arts. 41 a 55</span></td></tr>
<tr><td>Convenio entre fundadores</td><td>Iniciativa de los promotores · programa de fundación · folleto informativo</td></tr>
<tr><td>—</td><td>Suscripción de boletines · junta constituyente</td></tr>
<tr><td>Escritura pública · inscripción en el RM</td><td>Escritura pública · inscripción en el RM</td></tr>
</tbody></table></div>
<h4>2.1 Constitución simultánea</h4>
<ul>
<li>Los <b>socios fundadores</b> (personas físicas o jurídicas) suscriben y desembolsan las acciones.</li>
<li>Número mínimo de socios: <b>1</b> (SA o SL unipersonal).</li>
<li>Todo se hace en <b>un único acto</b>: escritura, suscripción de la totalidad de los títulos y desembolso mínimo.</li>
<li>Ventajas de los fundadores de la SA: <b>títulos de fundador</b> <span class="ley">art. 27</span>, con un máximo anual del <b>10 % del beneficio neto</b> (después de dotar la reserva legal) y una duración máxima de <b>10 años</b>.</li>
</ul>
<h4>2.2 ¿El capital es patrimonio neto o pasivo financiero?</h4>
<p>Según la <b>NRV 9ª del PGC</b>, un instrumento emitido es <b>pasivo financiero</b> (total o parcialmente) si, por su realidad económica, obliga a la empresa a entregar efectivo u otro activo financiero, o a intercambiarlos en condiciones potencialmente desfavorables. Ejemplos:</p>
<ul><li>recompra obligatoria por parte del emisor;</li><li>derecho del tenedor a exigir el rescate en una fecha y por un importe determinado o determinable;</li><li>remuneración predeterminada si hay beneficios distribuibles.</li></ul>
<p>Es el caso de algunas <b>acciones rescatables</b> y de las <b>acciones o participaciones sin voto</b>. Este capital figura en el pasivo, en el epígrafe «<b>Deudas con características especiales</b>», a largo o a corto plazo según corresponda. Las cuentas equivalentes están en el último apartado.</p>
<h4>2.3 Contabilidad de la constitución simultánea</h4>
<p>Hasta la inscripción, la sociedad está «en formación»: las cuentas del <b>subgrupo 19</b> registran esa situación transitoria. El orden de los asientos es:</p>
<ol>
<li><b>Emisión</b>: (190) Acciones o participaciones emitidas <b>a</b> (194) Capital emitido pendiente de inscripción, por <b>Nº de acciones × valor de emisión</b>. El VE puede ser mayor que el VN porque incluye la prima.</li>
<li><b>Suscripción y desembolso</b>: (57) Tesorería por lo desembolsado y (1034) Socios por desembolsos no exigidos, capital pendiente de inscripción, por el dividendo pasivo, <b>a</b> (190).</li>
<li>Si no se suscribe todo el capital emitido (poco habitual): (194) a (190) por lo no suscrito.</li>
<li><b>Inscripción en el RM</b>: (194) <b>a</b> (100) Capital social (por el nominal) y (110) Prima de emisión o asunción (por la prima).</li>
<li><b>Reclasificación del dividendo pasivo</b>, en la misma fecha: (1030) a (1034).</li>
<li><b>Exigencia del dividendo pasivo</b> (SA): (558) Socios por desembolsos exigidos a (1030).</li>
<li><b>Desembolso</b>: (57) a (558).</li>
</ol>
<div class="note"><b>¿En qué fecha va el asiento de inscripción? (Res. ICAC 5/3/2019, art. 8.2)</b> Si la inscripción en el RM se produce <b>antes de formular las cuentas anuales</b>, dentro del plazo legal (3 meses desde el cierre), las aportaciones figuran ya en el patrimonio neto (A-1.I Capital y A-1.II Prima). Por eso el asiento de inscripción y la reclasificación se hacen <b>a fecha de cierre</b> (31/12). Si la inscripción es posterior a la formulación, a cierre el capital figura en el <b>pasivo</b> (cuenta 194) y el asiento se hace en la fecha real de inscripción.</div>
<div class="tbl"><table><thead><tr><th>Ejemplo</th><th>Escritura</th><th>Inscripción</th><th>Formulación de CCAA</th><th>Resultado</th></tr></thead><tbody>
<tr><td>1</td><td>10/11/N</td><td>20/01/N+1</td><td>15/02/N+1</td><td>Inscripción antes de formular: capital en el PN y asiento a 31/12/N</td></tr>
<tr><td>2</td><td>12/12/N</td><td>10/04/N+1</td><td>30/03/N+1</td><td>Inscripción después de formular: (194) en el pasivo y asiento el 10/04/N+1</td></tr>
<tr><td>3</td><td>29/11/N</td><td>15/03/N+1</td><td>22/02/N+1</td><td>Inscripción después de formular: (194) en el pasivo y asiento el 15/03/N+1</td></tr>
</tbody></table></div>
<h4>Gastos de primer establecimiento y gastos de constitución</h4>
<ul>
<li><b>Gastos de primer establecimiento</b> (asesor, estudio de viabilidad, publicidad de lanzamiento…): son <b>gastos del ejercicio</b> en el grupo 6: (623) Servicios de profesionales independientes, (627) Publicidad, propaganda y RRPP, (629) Otros servicios.</li>
<li><b>Gastos de constitución</b>, es decir, los derivados de transacciones con instrumentos de patrimonio propio (notario, registro, comisión del intermediario de la emisión…). Según la <b>NRV 9ª</b> <b>no pasan por la cuenta de pérdidas y ganancias</b>: se cargan directamente en <b>reservas</b>, con signo negativo. En la constitución se usa (113) Reservas voluntarias.</li>
<li><b>Efecto impositivo</b> de esos gastos: como son fiscalmente deducibles, reducen el impuesto. Se registra (6301) Impuesto diferido a (113) Reservas voluntarias por <b>gasto × tipo de gravamen</b>. Así el gasto queda en reservas neto de impuestos.</li>
<li>Los profesionales (notario, registrador, abogado) facturan con <b>retención</b>, que se abona en (4751) HP, acreedora por retenciones practicadas. Las empresas (consultora, publicitaria, intermediario financiero) no llevan retención.</li>
</ul>
<div class="note"><b>Excepción (art. 6, Res. ICAC 5/3/2019).</b> Los gastos de operaciones que afectan al PN <b>sin cambiar el importe final de los fondos propios</b> van a <b>pérdidas y ganancias</b> (62x, 63x, 65x, 66x), no a reservas. Ejemplos: ampliación de capital con cargo a reservas, agrupación de acciones (contrasplit) o división del nominal (split).</div>` },

{ t: '3. Constitución sucesiva (solo SA)', html: `
<p>La suscripción de las acciones se <b>promueve públicamente</b>, por cualquier medio de publicidad o a través de intermediarios financieros. Hay dos tipos de socios:</p>
<ul><li><b>Promotores</b>: promueven la idea de crear la sociedad, antes de la fundación. Suelen adelantar dinero para los primeros gastos (cuenta 551).</li><li><b>Fundadores</b>: suscriben los títulos emitidos.</li></ul>
<h4>Las 4 fases</h4>
<ol>
<li><b>Redacción y depósito del programa fundacional</b> <span class="ley">arts. 42-43</span>: el programa y el folleto informativo se depositan en el Registro Mercantil y en la <b>CNMV</b>.</li>
<li><b>Suscripción de los títulos y desembolso exigido</b> <span class="ley">arts. 42 a 46</span>: los fundadores reciben los <b>boletines de suscripción</b>, extendidos por duplicado. La colocación puede ser <b>directa</b> (por los promotores) o a través de un <b>intermediario financiero</b>, de mediación o de garantía. Al acabar el plazo:
  <ul><li>capital suscrito = capital emitido: se constituye la SA;</li><li>capital suscrito &lt; emitido, o &gt; emitido: se hace lo que diga el <b>proyecto fundacional</b> (por eso conviene que prevea los dos casos).</li></ul></li>
<li><b>Junta general constituyente</b> <span class="ley">arts. 47 a 50</span>: la convocan los promotores, como máximo <b>6 meses</b> después del depósito del folleto. Deben concurrir suscriptores que representen al menos el <b>50 % del capital suscrito</b>, y los acuerdos se toman por mayoría que represente al menos el <b>25 % del capital suscrito</b>.</li>
<li><b>Escritura pública e inscripción</b> en el RM <span class="ley">arts. 51 a 53 y 55</span>.</li>
</ol>
<div class="note"><b>Indisponibilidad de las aportaciones (art. 45 TRLSC).</b> El dinero desembolsado por los suscriptores no puede usarse hasta que la sociedad esté inscrita, <b>salvo</b> para los gastos de <b>notaría, registro y fiscales imprescindibles</b> para la inscripción. Por eso la factura del intermediario financiero la pagan los <b>promotores</b> con su dinero (cuenta 551), y la sociedad se la devuelve después de inscribirse.</div>
<h4>Contabilidad</h4>
<ol>
<li><b>Aportación previa de los promotores</b>: (572) a (551) Cuenta corriente con socios y administradores (C/c con promotores).</li>
<li><b>Emisión</b>: (190) a (194), por Nº de acciones × VE.</li>
<li><b>Suscripción</b>: (192) Suscriptores de acciones a (190), por las acciones suscritas × VE.</li>
<li><b>Conformidad y desembolso</b>: (572) por lo desembolsado, (1034) por el dividendo pasivo dinerario y (1044) por el no dinerario, a (192).</li>
<li><b>Exceso o defecto de suscripción</b>, según el programa:
  <ul><li>si se suscriben menos de las emitidas y se constituye igualmente: se anula el exceso emitido con (194) a (190);</li>
  <li>si se suscriben más y el programa lo admite: se emiten boletines adicionales con (190) a (194).</li></ul></li>
<li><b>Gastos</b>: el intermediario, la notaría y el registro van a (113) más el efecto impositivo; la publicidad o el estudio de mercado, al grupo 6.</li>
<li><b>Inscripción</b>: (194) a (100) y (110), con la regla de la fecha de cierre.</li>
<li><b>Reclasificación</b>: (1030) a (1034) y (1040) a (1044).</li>
<li><b>Devolución a los promotores</b>: (551) a (572).</li>
<li><b>Exigencia y desembolso</b> de los dividendos pasivos: (558) a (1030), y después (572) a (558).</li>
</ol>` },

{ t: '4. Aportaciones dinerarias y no dinerarias', html: `
<p><b>Art. 58 TRLSC</b>: en las sociedades de capital solo pueden aportarse bienes o derechos patrimoniales susceptibles de valoración económica, <b>nunca el trabajo o los servicios</b>. Los arts. 58 a 66 distinguen dos clases de aportación.</p>
<h4>4.1 Aportaciones dinerarias <span class="ley">arts. 61-62</span></h4>
<p>Se hacen en euros o en otra moneda, por su equivalencia en euros (<b>NRV 11ª, Moneda extranjera</b>). Por eso <b>aportar moneda extranjera es una aportación dineraria</b>. Hay que incorporar a la escritura el certificado del depósito en una entidad de crédito.</p>
<h4>4.2 Aportaciones no dinerarias <span class="ley">arts. 63-66</span></h4>
<ul><li>Bienes muebles o inmuebles.</li><li>Derechos de crédito: el aportante responde de la existencia y legitimidad del crédito y, además, de la <b>solvencia del deudor</b>.</li><li>Una empresa o establecimiento.</li></ul>
<div class="note"><b>Problemática legal</b>
<ul>
<li><b>En la SA</b>: <b>informe de un experto independiente</b> nombrado por el registrador mercantil <span class="ley">arts. 67 a 71</span>. Si se aportan valores que cotizan, basta la valoración de la sociedad rectora del mercado. El valor escriturado no puede superar con carácter general la valoración del experto.</li>
<li><b>En la SL</b>: no hace falta experto; rige un régimen de <b>responsabilidad solidaria</b> de fundadores y socios por la realidad y el valor de lo aportado <span class="ley">arts. 72 a 76</span>.</li>
<li>La escritura fija la forma y el plazo de los desembolsos pendientes. Para las aportaciones no dinerarias, el plazo máximo es de <b>5 años</b> desde la constitución <span class="ley">art. 80</span>.</li>
<li>Para los dividendos pasivos dinerarios, debe pasar al menos <b>1 mes</b> entre la exigencia y la fecha de pago <span class="ley">art. 81</span>.</li>
</ul></div>
<h4>4.3 Tratamiento contable de las aportaciones dinerarias</h4>
<ol>
<li>Emisión: (190) a (194).</li>
<li>Suscripción y desembolso: (57) y (1034) a (190).</li>
<li>Inscripción: (194) a (100) y (110).</li>
<li>Reclasificación: (1030) a (1034).</li>
<li>Exigencia: (558) a (1030). Desembolso: (57) a (558).</li>
<li>Si el socio no paga lo exigido, pasa a <b>socio moroso</b>: (55800) Socios morosos a (558).</li>
</ol>
<h4>4.4 Tratamiento contable de las aportaciones no dinerarias</h4>
<ol>
<li>Emisión: (190) a (194).</li>
<li>Suscripción: los bienes entregados ya (cuenta del activo correspondiente) y (1044) Socios por aportaciones no dinerarias pendientes, capital pendiente de inscripción, a (190).</li>
<li>Inscripción: (194) a (100) y (110).</li>
<li>Reclasificación: (1040) a (1044).</li>
<li>Entrega del bien pendiente: (21x) Inmovilizado por la valoración del experto a (1040). Si la operación está sujeta a IVA, la sociedad soporta el IVA (472) y lo paga al socio en efectivo (572).</li>
<li>Si no se entrega: (55800) Socios morosos a (1040).</li>
</ol>` },

{ t: '5. El estado de cambios en el patrimonio neto', html: `
<p>La constitución y las aportaciones de los socios afectan al <b>Estado de Cambios en el Patrimonio Neto (ECPN)</b>, que tiene dos partes.</p>
<h4>A) Estado de ingresos y gastos reconocidos</h4>
<ul>
<li><b>A)</b> Resultado de la cuenta de pérdidas y ganancias.</li>
<li><b>B)</b> Ingresos y gastos imputados directamente al PN: I. por valoración de activos y pasivos (800, 89, 900, 991, 992); II. coberturas de flujos de efectivo (810, 910); III. <b>subvenciones, donaciones y legados</b> (94); IV. ganancias y pérdidas actuariales (85, 95); V. efecto impositivo (8300, 8301, 833, 834, 835, 838).</li>
<li><b>C)</b> Transferencias a la cuenta de pérdidas y ganancias: VI. por valoración (802, 902, 993, 994); VII. coberturas (812, 912); VIII. subvenciones (84); IX. efecto impositivo (8301, 836, 837).</li>
<li>Total de ingresos y gastos reconocidos = A + B + C.</li>
</ul>
<h4>B) Estado total de cambios en el patrimonio neto</h4>
<p>Columnas: Capital (escriturado y no exigido), Prima de emisión, Reservas, Acciones propias, Resultados de ejercicios anteriores, Otras aportaciones de socios, Resultado del ejercicio, Dividendo a cuenta, Otros instrumentos de PN, Ajustes por cambios de valor y Subvenciones.</p>
<p>Filas: saldo final del año anterior, ajustes por cambios de criterio y por errores, saldo ajustado, I. total de ingresos y gastos reconocidos, <b>II. operaciones con socios o propietarios</b> y III. otras variaciones. Las operaciones con socios son: 1. aumentos de capital; 2. reducciones; 3. conversión de pasivos en PN; 4. distribución de dividendos; 5. operaciones con acciones propias; 6. combinaciones de negocios; 7. otras.</p>
<div class="note"><b>Para este tema</b>: la constitución aparece en «II. Operaciones con socios, 1. Aumentos de capital», en las columnas de capital escriturado, capital no exigido (en negativo) y prima. Los gastos de constitución, netos de impuestos, aparecen en la columna de reservas.</div>` },

{ t: 'Anexo: capital clasificado como pasivo financiero', html: `
<p>Si el capital tiene naturaleza de pasivo (NRV 9ª), las cuentas del subgrupo 19 y del 10 se sustituyen por sus equivalentes de pasivo:</p>
<div class="tbl"><table><thead><tr><th>Capital como patrimonio neto</th><th>Capital como pasivo financiero</th></tr></thead><tbody>
<tr><td>(194) Capital emitido pendiente de inscripción</td><td>(199) Acciones o participaciones emitidas consideradas como pasivos financieros pendientes de inscripción</td></tr>
<tr><td>(192) Suscriptores de acciones</td><td>(197) Suscriptores de acciones consideradas como pasivos financieros</td></tr>
<tr><td>(190) Acciones o participaciones emitidas</td><td>(195) Acciones o participaciones emitidas consideradas pasivos financieros</td></tr>
<tr><td>(1034) Socios por desembolsos no exigidos, capital pendiente de inscripción</td><td>(153) Desembolsos no exigidos por acciones o participaciones consideradas como pasivos financieros</td></tr>
<tr><td>(1044) Socios por aportaciones no dinerarias pendientes, capital pendiente de inscripción</td><td>(154) Aportaciones no dinerarias pendientes por acciones o participaciones consideradas como pasivos financieros</td></tr>
<tr><td>(1030) Socios por desembolsos no exigidos, capital social</td><td>(153), que no se reclasifica</td></tr>
<tr><td>(1040) Socios por aportaciones no dinerarias pendientes, capital social</td><td>(154), que no se reclasifica</td></tr>
<tr><td>(100) Capital social</td><td>(150) Acciones o participaciones a L/P consideradas pasivo financiero y/o (502) a C/P</td></tr>
<tr><td>(558) Socios por desembolsos exigidos</td><td>(5585) Socios por desembolsos exigidos sobre acciones consideradas como pasivo financiero</td></tr>
</tbody></table></div>` }
],

/* =================== ESQUEMAS =================== */
esquema: {
intro: `<p>Este tema registra el <b>nacimiento de la sociedad</b>: la emisión de los títulos, su suscripción y desembolso por los socios, la inscripción en el Registro Mercantil (que convierte el «capital pendiente de inscripción» en capital social y prima), los dividendos pasivos pendientes y los gastos de constitución.</p>
<p><b>Notación</b>: <b>VN</b> = valor nominal; <b>VE</b> = valor de emisión = VN × % emisión; <b>Prima</b> = VE − VN; <b>t</b> = tipo de gravamen del IS.</p>`,
registros: [
  'Emisión, suscripción y desembolso en la <b>fundación simultánea</b>',
  'Emisión, suscripción, conformidad y desembolso en la <b>fundación sucesiva</b>, con promotores e intermediario',
  'Aportaciones <b>no dinerarias</b>, pendientes y entregadas',
  '<b>Inscripción</b> en el RM y reclasificación de los dividendos pasivos (regla de la fecha de cierre)',
  '<b>Exigencia y desembolso</b> de los dividendos pasivos y <b>socios morosos</b>',
  '<b>Gastos</b> de constitución (a reservas, con efecto impositivo) y de primer establecimiento (grupo 6)',
  '<b>Exceso o defecto</b> de suscripción'
],
casos: [
{ k: 'A', t: 'Fundación simultánea con aportaciones dinerarias',
  nota: '<b>SA</b>: desembolso mínimo = 25 % del VN + 100 % de la prima. <b>SL</b>: desembolso del 100 % (no hay dividendo pasivo).',
  asientos: [
    { t: 'Por la emisión de las acciones', cuando: 'Fecha de la escritura', d: [['190', 'Nº acciones × VE']], h: [['194', 'Nº acciones × VE']] },
    { t: 'Por la suscripción y el desembolso mínimo', cuando: 'Fecha de la escritura', d: [['572', 'Nº acciones × (25% × VN + Prima)'], ['1034', 'Nº acciones × 75% × VN (dividendo pasivo)']], h: [['190', 'Nº acciones × VE']] },
    { t: 'Por la inscripción en el Registro Mercantil', cuando: 'Fecha de inscripción, o 31/12 si se inscribe antes de formular las CCAA', d: [['194', 'Nº acciones × VE']], h: [['100', 'Nº acciones × VN'], ['110', 'Nº acciones × (VE − VN)']] },
    { t: 'Por la reclasificación de los dividendos pasivos', cuando: 'La misma fecha que la inscripción', d: [['1030', 'Saldo de (1034)']], h: [['1034', 'Saldo de (1034)']] },
    { t: 'Por la exigencia de un dividendo pasivo', cuando: 'Cuando lo acuerde la sociedad', d: [['558', 'Nº acciones × % exigido × VN']], h: [['1030', 'Nº acciones × % exigido × VN']] },
    { t: 'Por el desembolso del dividendo pasivo', cuando: 'Al menos 1 mes después de exigirlo (art. 81)', d: [['572', 'Importe exigido']], h: [['558', 'Importe exigido']] },
  ] },
{ k: 'B', t: 'Fundación sucesiva (promotores, boletines e intermediario)',
  nota: 'Las aportaciones son <b>indisponibles</b> hasta la inscripción (art. 45), salvo para notaría, registro y gastos fiscales imprescindibles. Por eso el intermediario se paga con el dinero de los promotores.',
  asientos: [
    { t: 'Por las cantidades aportadas por los promotores', cuando: 'Inicio del proceso', d: [['572', 'Aportación de los promotores']], h: [['551', 'Aportación de los promotores']] },
    { t: 'Por la emisión de los boletines', cuando: 'Tras el depósito del programa en la CNMV', d: [['190', 'Nº acciones emitidas × VE']], h: [['194', 'Nº acciones emitidas × VE']] },
    { t: 'Por los boletines suscritos', cuando: 'Lista definitiva de suscriptores', d: [['192', 'Nº acciones suscritas × VE']], h: [['190', 'Nº acciones suscritas × VE']] },
    { t: 'Por el desembolso de los boletines suscritos', d: [['572', 'Nº suscritas × (% desembolso × VN + Prima)'], ['1034', 'Nº suscritas con aportación dineraria × (1 − % desembolso) × VN'], ['1044', 'Nº suscritas con aportación no dineraria × (1 − % desembolso) × VN']], h: [['192', 'Nº acciones suscritas × VE']] },
    { t: 'Anulación de los títulos no suscritos (defecto de suscripción admitido)', d: [['194', '(Nº emitidas − Nº suscritas) × VE']], h: [['190', '(Nº emitidas − Nº suscritas) × VE']] },
    { t: 'Emisión de boletines adicionales (exceso de suscripción admitido)', d: [['190', '(Nº suscritas − Nº emitidas) × VE']], h: [['194', '(Nº suscritas − Nº emitidas) × VE']], nota: 'Se hace cuando el programa permite constituir por todas las acciones suscritas. Si dice que se reduzca proporcionalmente, se registran solo las emitidas.' },
    { t: 'Por la factura del intermediario financiero', cuando: 'La pagan los promotores (o la sociedad con su dinero)', d: [['113', '% comisión × importe desembolsado'], ['472', 'Comisión × 21%']], h: [['551', 'Comisión + IVA (si la pagan los promotores; si no, 572)']] },
    { t: 'Por el efecto impositivo de esos gastos', d: [['6301', 'Comisión × t']], h: [['113', 'Comisión × t']] },
    { t: 'Por la inscripción en el Registro Mercantil', d: [['194', 'Nº suscritas × VE']], h: [['100', 'Nº suscritas × VN'], ['110', 'Nº suscritas × (VE − VN)']] },
    { t: 'Por la reclasificación de los dividendos pasivos', d: [['1030', 'Saldo de (1034)'], ['1040', 'Saldo de (1044)']], h: [['1034', 'Saldo de (1034)'], ['1044', 'Saldo de (1044)']] },
    { t: 'Por la devolución a los promotores', cuando: 'Después de la inscripción', d: [['551', 'Saldo de la cuenta con promotores']], h: [['572', 'Saldo de la cuenta con promotores']] },
  ] },
{ k: 'C', t: 'Aportaciones no dinerarias',
  nota: 'En la SA el bien se valora por el <b>informe del experto</b> independiente nombrado por el registrador. El plazo máximo para aportarlo es de <b>5 años</b> desde la constitución (art. 80).',
  asientos: [
    { t: 'Por la suscripción con aportación no dineraria ya entregada', d: [['21x', 'Valor del bien según el experto'], ['1044', 'Parte no dineraria aún pendiente']], h: [['190', 'Nº acciones × VE']] },
    { t: 'Por la reclasificación tras la inscripción', d: [['1040', 'Saldo de (1044)']], h: [['1044', 'Saldo de (1044)']] },
    { t: 'Por la entrega del bien pendiente', cuando: 'Fecha pactada en la escritura', d: [['213', 'Valoración del experto (= dividendo pasivo cubierto)'], ['472', 'Valoración × 21% (si está sujeta a IVA)']], h: [['1040', 'Valoración del experto'], ['572', 'IVA pagado al socio = Valoración × 21%']] },
    { t: 'Si el socio no entrega el bien', d: [['55800', 'Aportación no entregada']], h: [['1040', 'Aportación no entregada']] },
  ] },
{ k: 'D', t: 'Gastos de constitución y de primer establecimiento',
  nota: '<b>Notario, registro e intermediario</b>: son transacciones con instrumentos de patrimonio propio y van a <b>(113) Reservas voluntarias</b>. La diapositiva también admite cargarlos en (110) Prima de emisión cuando la hay, pero las soluciones oficiales usan siempre la (113). <b>Abogado, consultoría, estudio de viabilidad y publicidad</b>: van al <b>grupo 6</b>. Solo los <b>profesionales</b> (notario, registrador, abogado) llevan <b>retención</b>.',
  asientos: [
    { t: 'Por los gastos de constitución (notario, registro)', d: [['113', 'Honorarios de notario + registro'], ['472', '(Honorarios + otros gastos) × 21%']], h: [['4751', 'Honorarios profesionales × 15%'], ['572', 'Total factura + IVA − retención']] },
    { t: 'Por los gastos de primer establecimiento (en el mismo asiento o aparte)', d: [['623', 'Abogado o asesor'], ['627', 'Publicidad de lanzamiento'], ['629', 'Estudio de viabilidad o consultoría']], h: [['572', 'Importe + IVA − retención (si procede)']] },
    { t: 'Por el efecto impositivo de los gastos llevados a reservas', d: [['6301', 'Gasto cargado en (113) × t']], h: [['113', 'Gasto cargado en (113) × t']] },
  ],
  despues: '<b>Ojo con la excepción</b>: en las operaciones que no cambian el importe de los fondos propios (ampliación con cargo a reservas, split, contrasplit) los gastos van a <b>pérdidas y ganancias</b> (grupo 6) y no a reservas (art. 6, Res. ICAC 2019).' },
{ k: 'E', t: 'Socios morosos y suscripción incompleta',
  asientos: [
    { t: 'Si no se consigue suscribir todo el capital emitido', d: [['194', 'Títulos no suscritos × VE']], h: [['190', 'Títulos no suscritos × VE']] },
    { t: 'Si no se atiende el dividendo pasivo dinerario exigido', d: [['55800', 'Dividendo exigido no pagado']], h: [['558', 'Dividendo exigido no pagado']] },
  ] },
],
claves: [
  'SA: <b>25 % del VN + 100 % de la prima</b> en la suscripción. SL: el 100 %.',
  '¿Inscripción <b>antes</b> de formular las CCAA (dentro del plazo legal)? Entonces inscripción y reclasificación van <b>a 31/12</b> y a cierre hay capital y prima en el PN. Si es <b>después</b>, a cierre hay (194) en el pasivo y el PN es cero.',
  'El dividendo pasivo se calcula <b>sobre el nominal</b>; la prima ya está pagada.',
  'Los gastos de constitución van a reservas y su efecto impositivo (6301) los reduce. La publicidad, el estudio de mercado y los asesores van al grupo 6.',
  'En la fundación sucesiva el dinero de los suscriptores está bloqueado hasta la inscripción, salvo notaría y registro. <b>La factura del intermediario no puede pagarla la sociedad</b>: la pagan los promotores (551).',
  'Entre la exigencia de un dividendo pasivo dinerario y su pago debe haber <b>al menos 1 mes</b> (art. 81).'
]
},

/* =================== TEST =================== */
test: [
{ q: 'Sobre la constitución de sociedades de capital, señale la respuesta correcta:', o: ['Por el principio de integridad, el capital de las sociedades de capital debe estar íntegramente desembolsado al constituirse.', 'En las SL de formación sucesiva pueden emitirse participaciones por debajo del valor nominal.', 'Tanto las SA como las SL se pueden constituir por fundación simultánea o sucesiva.', 'Las sociedades de capital quedan constituidas cuando se inscribe la escritura en el RM, momento en que adquieren personalidad jurídica.'], a: 3, e: 'La inscripción da personalidad jurídica (arts. 20 y 33 TRLSC). La integridad exige el capital <b>suscrito</b>, no desembolsado; nunca se emite bajo la par; y la fundación sucesiva es solo para SA.', f: 'Test Temas 1-4, marzo 2017 (modelo A), pregunta 1' },
{ q: 'Se constituye la SL ALFA con 10.000 € de capital en aportaciones dinerarias, emitidas a la par, con el desembolso mínimo legal. Escritura el 15/12/2016; inscripción en el RM el 15/04/2017, cuando se recibe la factura de notaría y registro (500 €, IVA 21 %, retención 15 %, IS 25 %). A 31/12/2016:', o: ['El activo será de 10.000 €, todo tesorería; el pasivo, de 10.000 €; y el patrimonio neto, nulo.', 'El activo será de 10.000 €, todo tesorería, y el patrimonio neto de 10.000 €.', 'El activo será de 2.500 €, todo tesorería, y el patrimonio neto de 2.500 €.', 'Ninguna de las anteriores.'], a: 0, e: 'En la SL el desembolso es del 100 %: tesorería de 10.000 €. La inscripción (15/04/2017) es posterior al plazo de formulación (31/03/2017), así que a cierre el capital sigue en la (194), en el pasivo, y el PN es cero. La factura es de 2017.', f: 'Test Temas 1-4, marzo 2017 (modelo A), pregunta 2' },
{ k: 'teoria', q: 'Sobre la constitución de la sociedad limitada:', o: ['El dividendo pasivo pendiente en la constitución será como máximo del 75 %.', 'No pueden hacerse aportaciones no dinerarias.', 'No es necesario acreditar la realidad de las aportaciones dinerarias en la constitución de SRL de formación sucesiva.', 'No puede constituirse una SRL con un capital inferior a 60.000 €.'], a: 2, e: 'Respuesta del examen de 2017, cuando existía la SL de formación sucesiva (Ley 14/2013). Hoy la Ley 18/2022 impide constituir nuevas SL de formación sucesiva. En la SL no hay dividendo pasivo (desembolso del 100 %) y el capital mínimo es de 1 €.', f: 'Test Temas 1-4, marzo 2017 (modelo A), pregunta 3' },
{ q: 'Sobre la constitución sucesiva:', o: ['Es la forma más habitual en las sociedades limitadas.', 'Hay dos tipos de socios: fundadores y constituyentes.', 'Es muy conveniente que el proyecto fundacional prevea tanto que se suscriban menos acciones de las emitidas como el caso contrario.', 'Es muy habitual que se hagan aportaciones no dinerarias.'], a: 2, e: 'Al acabar el plazo de suscripción, si el capital suscrito es menor o mayor que el emitido, se aplica lo que diga el proyecto fundacional. Los tipos de socios son promotores y fundadores, y la fundación sucesiva es solo para SA.', f: 'Test Temas 1-4, marzo 2017 (modelo A), pregunta 4' },
{ q: 'Respecto de las aportaciones no dinerarias:', o: ['Pueden consistir en un servicio prestado por un socio, si se puede valorar.', 'Aportar moneda extranjera es una aportación no dineraria.', 'Con carácter general, el valor escriturado puede ser superior a la valoración de los expertos.', 'Si se aporta un derecho de crédito, el aportante responde personalmente si el deudor es insolvente.'], a: 3, e: 'Quien aporta un crédito responde de la solvencia del deudor. El trabajo y los servicios nunca son aportables (art. 58); la moneda extranjera es aportación dineraria (NRV 11ª); y el valor escriturado no puede superar el del experto.', f: 'Test Temas 1-4, marzo 2017 (modelo A), pregunta 5' },
{ q: '¿Cuál es el desembolso mínimo en la suscripción de una SA que emite acciones de 10 € de nominal al 120 %?', o: ['2,5 € por acción', '4,5 € por acción', '12 € por acción', '3 € por acción'], a: 1, e: '25 % del VN (2,5 €) + 100 % de la prima (2 €) = 4,5 € por acción.', f: 'Elaborada a partir del Tema 1' },
{ q: 'Una SA se constituye en escritura el 10/11/N y se inscribe en el RM el 20/01/N+1. Formula las cuentas el 15/02/N+1, dentro de plazo. ¿Cuándo se registra (194) a (100) y (110)?', o: ['El 10/11/N', 'El 31/12/N', 'El 20/01/N+1', 'El 15/02/N+1'], a: 1, e: 'La inscripción es anterior a la formulación y está dentro de plazo, así que el asiento va a fecha de cierre (art. 8.2, Res. ICAC 5/3/2019) y las aportaciones figuran ya en el PN.', f: 'Tema 1, ejemplo 1 de las presentaciones' },
{ q: '¿Dónde se registra la minuta del notario por la escritura de constitución?', o: ['(623) Servicios de profesionales independientes', '(113) Reservas voluntarias, con signo negativo', '(629) Otros servicios', '(200) Investigación'], a: 1, e: 'Es un gasto de una transacción con instrumentos de patrimonio propio (NRV 9ª): se carga en reservas, neto de su efecto impositivo (6301 a 113).', f: 'Tema 1, apartado 2.3' },
{ q: 'La publicidad de lanzamiento de la nueva sociedad se registra en:', o: ['(113) Reservas voluntarias', '(110) Prima de emisión', '(627) Publicidad, propaganda y relaciones públicas', '(194) Capital emitido pendiente de inscripción'], a: 2, e: 'Es un gasto de primer establecimiento: va a la cuenta de pérdidas y ganancias, no a reservas.', f: 'Tema 1 y soluciones de los ejercicios 3 y 4' },
{ q: 'En una fundación sucesiva, ¿puede la sociedad en formación pagar la comisión del intermediario financiero con el dinero desembolsado por los suscriptores?', o: ['Sí, siempre', 'No: ese dinero es indisponible hasta la inscripción, salvo notaría, registro y gastos fiscales imprescindibles', 'Sí, si lo aprueba la junta constituyente', 'Solo si la comisión es inferior al 1 %'], a: 1, e: 'Art. 45 TRLSC. Por eso la factura la pagan los promotores (cuenta 551) y la sociedad se la reintegra tras inscribirse.', f: 'Tema 1 y ejercicios 4C y 9B' },
{ q: 'El efecto impositivo de los gastos de constitución (tipo 25 %) se registra:', o: ['(4752) a (113)', '(6301) Impuesto diferido a (113) Reservas voluntarias', '(113) a (6301)', '(474) a (6300)'], a: 1, e: 'Por gasto × 25 %. Así la reserva queda reducida solo por el gasto neto de impuestos.', f: 'Soluciones del Tema 1' },
{ q: '¿Qué cuenta recoge el dividendo pasivo no dinerario de una SA antes de su inscripción?', o: ['(1034)', '(1040)', '(1044)', '(558)'], a: 2, e: '(1044) Socios por aportaciones no dinerarias pendientes, capital pendiente de inscripción. Tras la inscripción se reclasifica a (1040).', f: 'Tema 1, apartado 4.4' },
{ k: 'teoria', q: 'Capital mínimo de una SA y de una SL, respectivamente:', o: ['60.000 € y 3.000 €', '60.000 € y 1 €', '120.000 € y 3.000 €', '60.000 € y 3.006 €'], a: 1, e: 'Art. 4 TRLSC tras la Ley 18/2022. Mientras la SL no llegue a 3.000 €, debe dotar a reserva legal al menos el 20 % del beneficio y los socios responden solidariamente de la diferencia en la liquidación.', f: 'Tema 1, apartado 1.4' },
{ q: 'Si un accionista no paga el dividendo pasivo dinerario que se le ha exigido:', o: ['(55800) Socios morosos a (558) Socios por desembolsos exigidos', '(558) a (55800)', '(1030) a (558)', '(55800) a (100)'], a: 0, e: 'Lo exigido y no pagado pasa de (558) a la subcuenta (55800) Socios morosos.', f: 'Tema 1, apartado 4.3' },
{ q: 'Las acciones rescatables con obligación de recompra por el emisor:', o: ['Siempre son patrimonio neto', 'Se clasifican, total o parcialmente, como pasivo financiero (NRV 9ª)', 'Se registran en (110)', 'No pueden emitirse'], a: 1, e: 'Si hay obligación contractual de entregar efectivo, son pasivo financiero: van a «Deudas con características especiales» (cuentas 150, 502…).', f: 'Tema 1, apartado 2.2' },
{ q: 'Plazo máximo para hacer efectiva una aportación no dineraria pendiente en una SA:', o: ['1 mes', '2 meses', '1 año', '5 años desde la constitución'], a: 3, e: 'Art. 80 TRLSC.', f: 'Tema 1, apartado 4.2' },
{ q: 'Los títulos de fundador de una SA pueden dar derecho, como máximo, a:', o: ['El 10 % del beneficio neto, una vez dotada la reserva legal, durante un máximo de 10 años', 'El 20 % del beneficio durante 5 años', 'El 10 % del capital social', 'Un dividendo fijo del 5 %'], a: 0, e: 'Art. 27 TRLSC.', f: 'Tema 1, apartado 2.1' },
{ q: 'En la junta constituyente de una fundación sucesiva:', o: ['Basta un 25 % del capital suscrito para constituirla', 'Deben concurrir suscriptores que representen al menos el 50 % del capital suscrito, y se decide por mayoría que represente al menos el 25 %', 'Solo votan los promotores', 'No es necesaria si hay intermediario financiero'], a: 1, e: 'Arts. 47 a 50 TRLSC. La convocan los promotores en un máximo de 6 meses desde el depósito del folleto.', f: 'Tema 1, apartado 3' },
{ q: 'En una ampliación de capital con cargo a reservas, los gastos de notaría y registro se registran:', o: ['En (113) Reservas voluntarias', 'En (110) Prima de emisión', 'En la cuenta de pérdidas y ganancias (62x, 63x…)', 'Como mayor valor del capital'], a: 2, e: 'Excepción del art. 6 de la Res. ICAC 5/3/2019: si la operación no cambia el importe de los fondos propios, los gastos van a resultados.', f: 'Tema 1, apartado 9.1' },
{ q: 'Una SA emite 30.000 acciones de 10 € al 120 %. El asiento de emisión es:', o: ['(190) a (194) por 300.000', '(190) a (194) por 360.000', '(194) a (100) por 360.000', '(572) a (190) por 360.000'], a: 1, e: 'La emisión se registra por el valor de emisión: 30.000 × 12 = 360.000.', f: 'Ejercicio 1 del Tema 1' },
{ k: 'cuenta', q: 'Los gastos de constitución de una SA (notaría, registro, ITP-AJD) se registran:', o: ['Como gasto en la cuenta de PyG (62x)', 'Directamente contra el patrimonio neto, en (113) Reservas voluntarias', 'Como inmovilizado intangible', 'En (6301) y se abonan a (4752)'], a: 1, e: 'Son gastos de una transacción con instrumentos de patrimonio propio: se cargan a reservas, netos del efecto impositivo (RICAC 5/3/2019).', f: 'Tema 1, apartado 2.3' },
{ k: 'cuenta', q: 'El cargo a (6301) Impuesto diferido por el efecto impositivo de los gastos de constitución lleva como contrapartida:', o: ['(4752) H.P. acreedora por impuesto sobre sociedades', '(113) Reservas voluntarias, que se abonan', '(4740) Activos por diferencias temporarias deducibles', '(129) Resultado del ejercicio'], a: 1, e: 'Asiento (6301) a (113) por Gastos × tipo: el gasto deducible reduce el impuesto, y ese menor gasto fiscal no va a PyG sino a reservas, igual que el gasto que lo origina.', f: 'Tema 1, apartado 2.3' },
{ k: 'cuenta', q: 'Los honorarios de un estudio de mercado previo a la constitución se registran en:', o: ['(113) Reservas voluntarias', '(623) Servicios de profesionales independientes, en PyG', '(201) Desarrollo', '(1040) Socios por aportaciones no dinerarias'], a: 1, e: 'No son gastos de emisión de instrumentos de patrimonio, sino gastos de explotación: van a la cuenta de PyG.', f: 'Tema 1, apartado 2.3' },
{ k: 'cuenta', q: 'En una SA que se inscribe en el Registro Mercantil, el capital suscrito y no desembolsado pendiente sin exigir se presenta:', o: ['En el activo no corriente', 'Restando del patrimonio neto, en (1030) o (1040)', 'Como pasivo corriente', 'En la cuenta de PyG'], a: 1, e: 'Los socios por desembolsos no exigidos (1030/1040) minoran el capital en el patrimonio neto: el capital «escriturado» menos lo no exigido es el capital desembolsado.', f: 'Tema 1, apartado 2.2' },
{ k: 'cuenta', q: 'Antes de la inscripción, el capital suscrito de una SA en constitución figura en:', o: ['(100) Capital social', '(190) Acciones emitidas y (194) Capital emitido pendiente de inscripción', '(110) Prima de emisión', '(5580) Socios por desembolsos exigidos'], a: 1, e: 'Mientras no se inscribe, la emisión se recoge en (190)/(194), que es pasivo; con la inscripción pasa a (100). Si la inscripción es anterior a la formulación, se registra con fecha 31/12.', f: 'Tema 1, apartado 2.2' },
{ k: 'cuenta', q: 'Los intereses de demora cobrados a un socio moroso se registran:', o: ['En (113) Reservas voluntarias', 'En (769) Otros ingresos financieros, en PyG', 'En (110) Prima de emisión', 'Minorando el capital'], a: 1, e: 'Son un ingreso financiero del ejercicio, no una aportación de los socios.', f: 'Tema 1, apartado 4.3' },
],

/* =================== EJERCICIOS INTERACTIVOS =================== */
ejercicios: [
{ id: 't1e1', t: 'Ejercicio 1 · Fundación simultánea de una SA', f: 'Ejercicios Tema 1 · solución oficial',
  enun: `<p>El <b>1/3/N</b> se constituye una SA por <b>fundación simultánea</b>, con capital escriturado de <b>300.000 €</b>: <b>30.000 acciones de 10 €</b> de nominal, emitidas al <b>120 %</b> y suscritas en su totalidad. Los fundadores desembolsan el <b>mínimo legal</b>.</p>
<p>La escritura se inscribe en el RM el <b>1/4/N</b>. Los gastos de constitución se reciben y pagan por transferencia el <b>15/4/N</b>:</p>
<ul><li>Notario: 800 €. Registrador: 400 €. Abogado de los trámites: 600 €.</li><li>Informe de viabilidad de una consultora: 1.000 €.</li><li>IVA 21 % no incluido; retención a profesionales del 15 %; tipo de gravamen del 25 %.</li></ul>
<p>El resto se desembolsa en dos dividendos pasivos del <b>50 %</b> (1/6/N) y del <b>25 %</b> (1/9/N), atendidos por todos.</p>`,
  pasos: [
    { fecha: '01/03/N', c: 'Por la emisión de las acciones', d: [['190', 'Nº acciones × VE = 30.000 × 12', 360000]], h: [['194', 'Nº acciones × VE = 30.000 × 12', 360000]], e: 'VE = 10 × 120 % = 12 €. La emisión se registra siempre por el valor de emisión.' },
    { fecha: '01/03/N', c: 'Por la suscripción y el desembolso mínimo legal', d: [['572', 'Nº acciones × (25% VN + prima) = 30.000 × (2,5 + 2)', 135000], ['1034', 'Nº acciones × 75% × VN = 30.000 × 7,5', 225000]], h: [['190', 'Nº acciones × VE = 30.000 × 12', 360000]], e: 'Mínimo legal en la SA: 25 % del nominal + toda la prima.' },
    { fecha: '01/04/N', c: 'Por la inscripción del capital en el Registro Mercantil', d: [['194', 'Saldo de (194) = 30.000 × 12', 360000]], h: [['100', 'Nº acciones × VN = 30.000 × 10', 300000], ['110', 'Nº acciones × (VE − VN) = 30.000 × 2', 60000]] },
    { fecha: '01/04/N', c: 'Por la reclasificación de los dividendos pasivos', d: [['1030', 'Saldo de (1034)', 225000]], h: [['1034', 'Saldo de (1034)', 225000]] },
    { fecha: '15/04/N', c: 'Por los gastos ocasionados', d: [['113', 'Notario + registrador + abogado = 800 + 400 + 600', 1800], ['629', 'Informe de viabilidad (consultora)', 1000], ['472', '(1.800 + 1.000) × 21%', 588]], h: [['4751', 'Honorarios profesionales × 15% = 1.800 × 15%', 270], ['572', '1.800 + 1.000 + 588 − 270', 3118]], e: 'Notario, registrador y abogado de la constitución van a reservas. El informe de viabilidad es un gasto de primer establecimiento (629) y, al hacerlo una empresa, no lleva retención.' },
    { fecha: '15/04/N', c: 'Por el efecto impositivo de los gastos de constitución (25 %)', d: [['6301', 'Gasto en reservas × 25% = 1.800 × 25%', 450]], h: [['113', 'Gasto en reservas × 25% = 1.800 × 25%', 450]] },
    { fecha: '01/06/N', c: 'Por la exigencia del primer dividendo pasivo (50 % del nominal)', d: [['558', 'Nº acciones × 50% × VN = 30.000 × 5', 150000]], h: [['1030', 'Nº acciones × 50% × VN = 30.000 × 5', 150000]] },
    { fecha: '01/06/N', c: 'Por el desembolso de los accionistas', d: [['572', 'Importe exigido', 150000]], h: [['558', 'Importe exigido', 150000]] },
    { fecha: '01/09/N', c: 'Por la exigencia del segundo dividendo pasivo (25 % del nominal)', d: [['558', 'Nº acciones × 25% × VN = 30.000 × 2,5', 75000]], h: [['1030', 'Nº acciones × 25% × VN = 30.000 × 2,5', 75000]] },
    { fecha: '01/09/N', c: 'Por el desembolso de los accionistas', d: [['572', 'Importe exigido', 75000]], h: [['558', 'Importe exigido', 75000]] },
  ] },
{ id: 't1e2', t: 'Ejercicio 2 · Fundación sucesiva con intermediario', f: 'Ejercicios Tema 1 · solución elaborada con el método de clase',
  enun: `<p>El 20/1/N unos inversores acuerdan constituir una SA por <b>fundación sucesiva</b>. El <b>15/2</b> emiten los boletines: <b>10.000 títulos de 20 €</b> nominales al <b>120 %</b>. En la suscripción se desembolsa el <b>mínimo legal</b>.</p>
<p>Un intermediario de mediación cobra el <b>1 % del valor desembolsado</b> (IVA 21 % no incluido; IS 25 %). Se colocan todos los títulos.</p>
<p>El <b>25/3</b> se formaliza ante notario la lista definitiva de suscriptores. El <b>26/3</b> los promotores reciben y pagan la factura del intermediario.</p>
<p>El 30/4 la junta constituyente aprueba devolver a los promotores sus gastos tras la inscripción. La escritura se inscribe el <b>20/5</b>, con gastos de registro y notaría de <b>1.000 €</b> (IVA 21 %, retención 15 %, IS 25 %). La factura se recibe y paga el <b>25/5</b>, junto con lo adelantado por los promotores.</p>
<p>El <b>30/7</b> se pide el dividendo pasivo pendiente, que todos abonan.</p>`,
  pasos: [
    { fecha: '15/02/N', c: 'Por la emisión de los boletines', d: [['190', 'Nº acciones × VE = 10.000 × 24', 240000]], h: [['194', 'Nº acciones × VE = 10.000 × 24', 240000]] },
    { fecha: '25/03/N', c: 'Por los boletines suscritos', d: [['192', 'Nº suscritas × VE = 10.000 × 24', 240000]], h: [['190', 'Nº suscritas × VE = 10.000 × 24', 240000]] },
    { fecha: '25/03/N', c: 'Por el desembolso de los boletines suscritos', d: [['572', 'Nº acciones × (25% VN + prima) = 10.000 × (5 + 4)', 90000], ['1034', 'Nº acciones × 75% × VN = 10.000 × 15', 150000]], h: [['192', 'Nº suscritas × VE', 240000]] },
    { fecha: '26/03/N', c: 'Por la factura del intermediario, pagada por los promotores', d: [['113', '1% × importe desembolsado = 1% × 90.000', 900], ['472', 'Comisión × 21%', 189]], h: [['551', 'Comisión + IVA', 1089]], e: 'La sociedad no puede usar el dinero de los suscriptores (art. 45). Lo pagan los promotores, y nace una deuda con ellos (551).' },
    { fecha: '26/03/N', c: 'Por el efecto impositivo de la comisión', d: [['6301', 'Comisión × 25%', 225]], h: [['113', 'Comisión × 25%', 225]] },
    { fecha: '20/05/N', c: 'Por la inscripción en el Registro Mercantil', d: [['194', 'Saldo de (194)', 240000]], h: [['100', 'Nº acciones × VN = 10.000 × 20', 200000], ['110', 'Nº acciones × (VE − VN) = 10.000 × 4', 40000]] },
    { fecha: '20/05/N', c: 'Por la reclasificación de los dividendos pasivos', d: [['1030', 'Saldo de (1034)', 150000]], h: [['1034', 'Saldo de (1034)', 150000]] },
    { fecha: '25/05/N', c: 'Por la factura de registro y notaría', d: [['113', 'Notaría y registro', 1000], ['472', '1.000 × 21%', 210]], h: [['4751', 'Honorarios profesionales × 15%', 150], ['572', '1.000 + 210 − 150', 1060]] },
    { fecha: '25/05/N', c: 'Por el efecto impositivo de esos gastos', d: [['6301', '1.000 × 25%', 250]], h: [['113', '1.000 × 25%', 250]] },
    { fecha: '25/05/N', c: 'Por la devolución a los promotores', d: [['551', 'Saldo con promotores', 1089]], h: [['572', 'Saldo con promotores', 1089]] },
    { fecha: '30/07/N', c: 'Por la exigencia del dividendo pasivo pendiente', d: [['558', 'Nº acciones × 75% × VN', 150000]], h: [['1030', 'Nº acciones × 75% × VN', 150000]] },
    { fecha: '30/07/N', c: 'Por el desembolso', d: [['572', 'Importe exigido', 150000]], h: [['558', 'Importe exigido', 150000]] },
  ] },
{ id: 't1e3', t: 'Ejercicio 3 · MARKA, SA (sucesiva con aportación no dineraria)', f: 'Ejercicios Tema 1 · solución oficial',
  enun: `<p>El 2/1/N tres empresarios inician una <b>fundación sucesiva</b> y aportan <b>90.000 €</b> para los gastos iniciales. El <b>10/1</b> se emiten los boletines.</p>
<ul><li>Programa: <b>600.000 acciones de 10 €</b> al <b>130 %</b>; desembolso inicial del <b>30 %</b>.</li>
<li>Si hay exceso de suscripción, se reduce proporcionalmente. Si el defecto supera el 20 %, no se constituye.</li>
<li>Comisión del intermediario: <b>2 % del valor desembolsado</b> (IVA 21 %; IS 25 %).</li></ul>
<p>El <b>13/2</b> se formaliza la lista: se colocan <b>580.000 acciones</b>, y ese día se recibe y paga por transferencia la factura del intermediario.</p>
<p><b>ALFA, SA</b>, que ha suscrito 300.000 títulos, cubrirá sus dividendos pasivos con una <b>máquina</b> el 1/9/N, valorada por el experto en <b>2.100.000 €</b> (IVA 21 %).</p>
<p>La junta constituyente es el 30/6 y la escritura el 5/7. Se inscribe el <b>20/7</b>. Gastos (IVA 21 %, retención 15 %, IS 25 %): notaría y registro, <b>1.500 €</b>; publicidad de lanzamiento, <b>3.000 €</b>. Se reciben y pagan el <b>30/7</b>, y ese día se devuelve a los promotores lo aportado.</p>`,
  pasos: [
    { fecha: '02/01/N', c: 'Por las cantidades aportadas por los promotores', d: [['572', 'Aportación de los promotores', 90000]], h: [['551', 'Aportación de los promotores', 90000]] },
    { fecha: '10/01/N', c: 'Por la emisión de las acciones', d: [['190', 'Nº emitidas × VE = 600.000 × 13', 7800000]], h: [['194', 'Nº emitidas × VE = 600.000 × 13', 7800000]] },
    { fecha: '13/02/N', c: 'Por las acciones suscritas (580.000)', d: [['192', 'Nº suscritas × VE = 580.000 × 13', 7540000]], h: [['190', 'Nº suscritas × VE = 580.000 × 13', 7540000]] },
    { fecha: '13/02/N', c: 'Por el desembolso de las acciones suscritas', d: [['572', 'Nº suscritas × (30% VN + prima) = 580.000 × (3 + 3)', 3480000], ['1034', 'Acciones dinerarias × 70% VN = 280.000 × 7', 1960000], ['1044', 'Acciones de ALFA × 70% VN = 300.000 × 7', 2100000]], h: [['192', 'Nº suscritas × VE', 7540000]] },
    { fecha: '13/02/N', c: 'Por los gastos del intermediario financiero', d: [['113', '2% × desembolsado = 2% × 3.480.000', 69600], ['472', 'Comisión × 21%', 14616]], h: [['572', 'Comisión + IVA', 84216]], e: 'La sociedad paga desde el banco con el dinero que adelantaron los promotores (90.000 €), no con el de los suscriptores.' },
    { fecha: '13/02/N', c: 'Por el efecto impositivo de esos gastos (25 %)', d: [['6301', 'Comisión × 25%', 17400]], h: [['113', 'Comisión × 25%', 17400]] },
    { fecha: '13/02/N', c: 'Anulación del exceso de títulos emitidos', d: [['194', '(600.000 − 580.000) × 13', 260000]], h: [['190', '(600.000 − 580.000) × 13', 260000]], e: 'El defecto es del 3,3 %, menor que el 20 %: se constituye por las 580.000 y se anulan las 20.000 no suscritas.' },
    { fecha: '20/07/N', c: 'Por la inscripción en el Registro Mercantil', d: [['194', 'Saldo de (194) = 580.000 × 13', 7540000]], h: [['100', '580.000 × 10', 5800000], ['110', '580.000 × 3', 1740000]] },
    { fecha: '20/07/N', c: 'Por la reclasificación de los dividendos pasivos', d: [['1030', 'Saldo de (1034)', 1960000], ['1040', 'Saldo de (1044)', 2100000]], h: [['1034', 'Saldo de (1034)', 1960000], ['1044', 'Saldo de (1044)', 2100000]] },
    { fecha: '30/07/N', c: 'Por la devolución a los promotores', d: [['551', 'Saldo con promotores', 90000]], h: [['572', 'Saldo con promotores', 90000]] },
    { fecha: '30/07/N', c: 'Por los gastos de inscripción y la publicidad', d: [['113', 'Notaría y registro', 1500], ['627', 'Publicidad de lanzamiento', 3000], ['472', '(1.500 + 3.000) × 21%', 945]], h: [['4751', 'Notaría y registro × 15%', 225], ['572', '1.500 + 3.000 + 945 − 225', 5220]] },
    { fecha: '30/07/N', c: 'Por el efecto impositivo de los gastos (25 %)', d: [['6301', 'Gasto en reservas × 25% = 1.500 × 25%', 375]], h: [['113', '1.500 × 25%', 375]] },
    { fecha: '01/09/N', c: 'Por la entrega de la aportación no dineraria (IVA abonado al socio)', d: [['213', 'Valoración del experto', 2100000], ['472', 'Valoración × 21%', 441000]], h: [['1040', 'Valoración del experto', 2100000], ['572', 'IVA pagado a ALFA', 441000]] },
  ] },
{ id: 't1e4', t: 'Ejercicio 4 · VINTAGE, SA (inscripción tras el cierre)', f: 'Ejercicios Tema 1 · solución oficial',
  enun: `<p>El 1/11/2020 cuatro empresarios inician una <b>fundación sucesiva</b> y aportan <b>50.000 €</b>. El <b>15/11/2020</b> se emiten los boletines.</p>
<ul><li><b>500.000 acciones de 10 €</b> al <b>120 %</b>; desembolso inicial del <b>mínimo legal</b>.</li>
<li>Exceso de suscripción: se constituye hasta un exceso del 20 %. Si el defecto supera el 20 %, no se constituye.</li>
<li>Comisión del intermediario: <b>1 % del valor desembolsado</b> (IVA 21 %; IS 25 %).</li></ul>
<p>El <b>16/12/2020</b> se formaliza la lista (<b>490.000 acciones</b> colocadas) y se paga la factura del intermediario.</p>
<p><b>ZETA, SA</b> (100.000 títulos) cubrirá sus dividendos pasivos con una <b>máquina</b> el 1/3/2021, valorada en <b>750.000 €</b> (IVA 21 %).</p>
<p>La junta es el 20/12/2020. El <b>27/12/2020</b> se otorga la escritura y se paga al notario <b>400 €</b> (IVA 21 %, retención 15 %). Se inscribe el <b>7/2/2021</b>; las CCAA de 2020 se formulan el <b>30/3/2021</b>, dentro de plazo.</p>
<p>Otros gastos: registro, <b>800 €</b> (IVA, retención 15 %); estudio de mercado de Market Consulting, SA, <b>4.000 €</b> (IVA). Se reciben y pagan el <b>10/2/2021</b>, y ese día se devuelve lo aportado a los promotores.</p>`,
  pasos: [
    { fecha: '01/11/2020', c: 'Por las cantidades aportadas por los promotores', d: [['572', 'Aportación de los promotores', 50000]], h: [['551', 'Aportación de los promotores', 50000]] },
    { fecha: '15/11/2020', c: 'Por la emisión de los boletines', d: [['190', '500.000 × 12', 6000000]], h: [['194', '500.000 × 12', 6000000]] },
    { fecha: '16/12/2020', c: 'Por los boletines suscritos (490.000)', d: [['192', '490.000 × 12', 5880000]], h: [['190', '490.000 × 12', 5880000]] },
    { fecha: '16/12/2020', c: 'Por el desembolso de los boletines suscritos', d: [['572', '490.000 × (2,5 + 2)', 2205000], ['1034', 'Acciones dinerarias × 75% VN = 390.000 × 7,5', 2925000], ['1044', 'Acciones de ZETA × 75% VN = 100.000 × 7,5', 750000]], h: [['192', '490.000 × 12', 5880000]] },
    { fecha: '16/12/2020', c: 'Por los gastos del intermediario financiero', d: [['113', '1% × 2.205.000', 22050], ['472', 'Comisión × 21%', 4630.5]], h: [['572', 'Comisión + IVA', 26680.5]] },
    { fecha: '16/12/2020', c: 'Por el efecto impositivo de esos gastos (25 %)', d: [['6301', 'Comisión × 25%', 5512.5]], h: [['113', 'Comisión × 25%', 5512.5]] },
    { fecha: '16/12/2020', c: 'Anulación del exceso de títulos emitidos (10.000)', d: [['194', '10.000 × 12', 120000]], h: [['190', '10.000 × 12', 120000]] },
    { fecha: '27/12/2020', c: 'Por la factura del notario', d: [['113', 'Minuta del notario', 400], ['472', '400 × 21%', 84]], h: [['4751', '400 × 15%', 60], ['572', '400 + 84 − 60', 424]] },
    { fecha: '27/12/2020', c: 'Por el efecto impositivo (25 %)', d: [['6301', '400 × 25%', 100]], h: [['113', '400 × 25%', 100]] },
    { fecha: '31/12/2020', c: 'Por la inscripción en el RM (con efectos a 31/12/2020)', d: [['194', 'Saldo de (194)', 5880000]], h: [['100', '490.000 × 10', 4900000], ['110', '490.000 × 2', 980000]], e: 'Se inscribe el 7/2/2021, antes de formular (30/3/2021) y dentro de plazo: el asiento va a 31/12/2020.' },
    { fecha: '31/12/2020', c: 'Por la reclasificación de los dividendos pasivos', d: [['1030', 'Saldo de (1034)', 2925000], ['1040', 'Saldo de (1044)', 750000]], h: [['1034', 'Saldo de (1034)', 2925000], ['1044', 'Saldo de (1044)', 750000]] },
    { fecha: '10/02/2021', c: 'Por la devolución a los promotores', d: [['551', 'Saldo con promotores', 50000]], h: [['572', 'Saldo con promotores', 50000]] },
    { fecha: '10/02/2021', c: 'Por los gastos (registro y estudio de mercado)', d: [['113', 'Registro', 800], ['627', 'Estudio de mercado', 4000], ['472', '(800 + 4.000) × 21%', 1008]], h: [['4751', 'Registro × 15%', 120], ['572', '800 + 4.000 + 1.008 − 120', 5688]], e: 'La solución oficial lleva el estudio de mercado a (627).' },
    { fecha: '10/02/2021', c: 'Por el efecto impositivo (25 %)', d: [['6301', '800 × 25%', 200]], h: [['113', '800 × 25%', 200]] },
    { fecha: '01/03/2021', c: 'Por la entrega de la aportación no dineraria (IVA abonado al socio)', d: [['213', 'Valoración del experto', 750000], ['472', '750.000 × 21%', 157500]], h: [['1040', 'Valoración del experto', 750000], ['572', 'IVA pagado a ZETA', 157500]] },
  ],
  preguntas: [
    { q: 'B) ¿Qué cambiaría si las CCAA de 2020 se hubieran formulado el 20/1/2021?', a: 'La inscripción (7/2/2021) sería posterior a la formulación. No se podrían abonar capital y prima en el PN ni reclasificar los dividendos pasivos a 31/12/2020 (asientos 10 y 11): se harían en 2021, en la fecha real de inscripción.' },
    { q: 'C) ¿Podría la sociedad pagar la factura del intermediario el 16/12/2020 si los promotores no hubieran aportado 50.000 €? ¿Y la del notario?', a: 'No podría pagar al intermediario cumpliendo la ley, por la indisponibilidad del art. 45 TRLSC. En cambio, sí podría pagar al notario: es un gasto imprescindible para la inscripción y el art. 45 lo exceptúa.' }
  ] },
{ id: 't1e5', t: 'Ejercicio 5 · KARKA, SA (exceso de suscripción)', f: 'Ejercicios Tema 1 · solución elaborada con el método de clase',
  enun: `<p>El 2/1/2020 tres empresarios inician una <b>fundación sucesiva</b> y aportan <b>120.000 €</b>. El <b>9/1</b> emiten los boletines.</p>
<ul><li><b>700.000 acciones de 10 €</b> al <b>125 %</b>; desembolso inicial del <b>30 %</b>.</li>
<li>Exceso de suscripción: se constituye por los títulos suscritos hasta un exceso del 20 %. Si el defecto supera el 20 %, no se constituye.</li>
<li>Comisión del intermediario: <b>2 % del valor desembolsado</b> (IVA 21 %; IS 25 %).</li></ul>
<p>El <b>5/2/2020</b> se formaliza la lista (<b>720.000 acciones</b>) y se paga por transferencia la factura del intermediario.</p>
<p>La junta es el 30/6, la escritura el 13/7 y la inscripción el <b>22/7</b>. Gastos (IVA 21 %, retención 15 %, IS 25 %): notaría y registro, <b>1.400 €</b>; publicidad de lanzamiento, <b>2.500 €</b>. Se pagan el <b>30/7</b>, y ese día se devuelve lo aportado a los promotores.</p>`,
  pasos: [
    { fecha: '02/01/2020', c: 'Por las cantidades aportadas por los promotores', d: [['572', 'Aportación de los promotores', 120000]], h: [['551', 'Aportación de los promotores', 120000]] },
    { fecha: '09/01/2020', c: 'Por la emisión de los boletines', d: [['190', '700.000 × 12,5', 8750000]], h: [['194', '700.000 × 12,5', 8750000]] },
    { fecha: '05/02/2020', c: 'Por los boletines suscritos (720.000)', d: [['192', '720.000 × 12,5', 9000000]], h: [['190', '720.000 × 12,5', 9000000]] },
    { fecha: '05/02/2020', c: 'Por el desembolso de los boletines suscritos', d: [['572', '720.000 × (30% VN + prima) = 720.000 × (3 + 2,5)', 3960000], ['1034', '720.000 × 70% VN = 720.000 × 7', 5040000]], h: [['192', '720.000 × 12,5', 9000000]] },
    { fecha: '05/02/2020', c: 'Por la emisión de boletines por exceso de suscripción', d: [['190', '(720.000 − 700.000) × 12,5', 250000]], h: [['194', '(720.000 − 700.000) × 12,5', 250000]], e: 'Exceso del 2,9 % (&lt; 20 %): el programa permite constituir por todas las suscritas, y se emiten 20.000 títulos más.' },
    { fecha: '05/02/2020', c: 'Por los gastos del intermediario financiero', d: [['113', '2% × 3.960.000', 79200], ['472', 'Comisión × 21%', 16632]], h: [['572', 'Comisión + IVA', 95832]] },
    { fecha: '05/02/2020', c: 'Por el efecto impositivo de esos gastos', d: [['6301', 'Comisión × 25%', 19800]], h: [['113', 'Comisión × 25%', 19800]] },
    { fecha: '22/07/2020', c: 'Por la inscripción en el Registro Mercantil', d: [['194', 'Saldo de (194) = 720.000 × 12,5', 9000000]], h: [['100', '720.000 × 10', 7200000], ['110', '720.000 × 2,5', 1800000]] },
    { fecha: '22/07/2020', c: 'Por la reclasificación de los dividendos pasivos', d: [['1030', 'Saldo de (1034)', 5040000]], h: [['1034', 'Saldo de (1034)', 5040000]] },
    { fecha: '30/07/2020', c: 'Por los gastos de inscripción y la publicidad', d: [['113', 'Notaría y registro', 1400], ['627', 'Publicidad de lanzamiento', 2500], ['472', '(1.400 + 2.500) × 21%', 819]], h: [['4751', '1.400 × 15%', 210], ['572', '1.400 + 2.500 + 819 − 210', 4509]] },
    { fecha: '30/07/2020', c: 'Por el efecto impositivo de los gastos', d: [['6301', '1.400 × 25%', 350]], h: [['113', '1.400 × 25%', 350]] },
    { fecha: '30/07/2020', c: 'Por la devolución a los promotores', d: [['551', 'Saldo con promotores', 120000]], h: [['572', 'Saldo con promotores', 120000]] },
  ] },
{ id: 't1e6', t: 'Ejercicio 6 · SA simultánea con furgoneta', f: 'Ejercicios Tema 1 · solución elaborada con el método de clase',
  enun: `<p>Cuatro egresados de ADE constituyen una SA por <b>fundación simultánea</b>:</p>
<ul><li>Capital de <b>80.000 €</b>: <b>800 acciones de 100 €</b> al <b>110 %</b>.</li><li>Desembolso del <b>mínimo legal</b>; cada uno suscribe la cuarta parte.</li><li>El Sr. Martínez cubrirá sus dividendos pasivos con una <b>furgoneta</b>.</li></ul>
<p>La escritura es del <b>30/11/N</b>, y ese día se desembolsa y se paga el notario: <b>400 €</b> (IVA 21 %, retención 15 %).</p>
<p>Se inscribe el <b>15/1/N+1</b> y se paga el registrador: <b>600 €</b> (IVA 21 %, retención 15 %). Las CCAA de N se formulan el <b>31/1/N+1</b>, dentro de plazo.</p>
<p>La furgoneta se aporta el <b>30/4/N+1</b> (IVA 21 %), valorada por el experto en <b>15.000 €</b>. IS del 25 %.</p>`,
  pasos: [
    { fecha: '30/11/N', c: 'Por la emisión de las acciones', d: [['190', '800 × 110', 88000]], h: [['194', '800 × 110', 88000]] },
    { fecha: '30/11/N', c: 'Por la suscripción y el desembolso mínimo', d: [['572', '800 × (25% × 100 + 10)', 28000], ['1034', '600 acciones dinerarias × 75', 45000], ['1044', '200 acciones del Sr. Martínez × 75', 15000]], h: [['190', '800 × 110', 88000]], e: 'Cada socio tiene 200 acciones. El dividendo pendiente del Sr. Martínez (200 × 75 = 15.000) es no dinerario.' },
    { fecha: '30/11/N', c: 'Por la factura del notario', d: [['113', 'Minuta del notario', 400], ['472', '400 × 21%', 84]], h: [['4751', '400 × 15%', 60], ['572', '400 + 84 − 60', 424]] },
    { fecha: '30/11/N', c: 'Por el efecto impositivo (25 %)', d: [['6301', '400 × 25%', 100]], h: [['113', '400 × 25%', 100]] },
    { fecha: '31/12/N', c: 'Por la inscripción en el RM (con efectos a 31/12/N)', d: [['194', 'Saldo de (194)', 88000]], h: [['100', '800 × 100', 80000], ['110', '800 × 10', 8000]], e: 'Se inscribe (15/1) antes de formular (31/1) y dentro de plazo: el asiento va a 31/12/N.' },
    { fecha: '31/12/N', c: 'Por la reclasificación de los dividendos pasivos', d: [['1030', 'Saldo de (1034)', 45000], ['1040', 'Saldo de (1044)', 15000]], h: [['1034', 'Saldo de (1034)', 45000], ['1044', 'Saldo de (1044)', 15000]] },
    { fecha: '15/01/N+1', c: 'Por la factura del registrador', d: [['113', 'Minuta del registrador', 600], ['472', '600 × 21%', 126]], h: [['4751', '600 × 15%', 90], ['572', '600 + 126 − 90', 636]] },
    { fecha: '15/01/N+1', c: 'Por el efecto impositivo (25 %)', d: [['6301', '600 × 25%', 150]], h: [['113', '600 × 25%', 150]] },
    { fecha: '30/04/N+1', c: 'Por la aportación de la furgoneta', d: [['218', 'Valoración del experto', 15000], ['472', '15.000 × 21%', 3150]], h: [['1040', 'Valoración del experto', 15000], ['572', 'IVA pagado al socio', 3150]] },
  ],
  preguntas: [
    { q: 'B) ¿Plazo máximo legal para las aportaciones no dinerarias pendientes? ¿Y para las dinerarias?', a: 'No dinerarias: <b>5 años</b> desde la constitución (art. 80 TRLSC). Dinerarias: el plazo y la forma los fijan los estatutos, sin máximo legal, pero entre la exigencia y el pago debe haber al menos <b>1 mes</b> (art. 81).' },
    { q: 'C) Patrimonio neto a 31/12/N', a: 'Capital social 80.000 + prima 8.000 − (1030) 45.000 − (1040) 15.000 − reservas voluntarias por gastos netos (400 − 100 = 300) = <b>27.700 €</b>. Mismo formato que el apartado C del ejercicio 9 oficial.' },
    { q: 'D) Requisitos para la aportación no dineraria', a: 'Bien o derecho susceptible de valoración económica (nunca trabajo o servicios, art. 58); descripción en la escritura, con su valoración y las acciones que se atribuyen; informe de un experto independiente nombrado por el registrador mercantil (arts. 67-71); y aportación en el plazo de la escritura, como máximo 5 años (art. 80).' },
    { q: 'E) ¿Y si el experto valorase la furgoneta en 14.000 € o en 16.000 €?', a: 'El dividendo pendiente del socio es de 15.000 €. <b>Con 14.000 €</b>, la furgoneta no cubre la deuda: el socio debe completar la diferencia (1.000 €) en efectivo. Asiento: (218) 14.000, (472) IVA y (572) 1.000 a (1040) 15.000 y (572) por el IVA. Si no paga, esos 1.000 € van a (55800) Socios morosos. <b>Con 16.000 €</b>, el bien vale más que lo debido: el exceso (1.000 €) se le debe al socio (por ejemplo, en 551, si la sociedad lo paga) o se trata como aportación del socio en (118) si así se acuerda. El elemento se registra por 16.000 €.' }
  ] },
{ id: 't1e7', t: 'Ejercicio 7 · Rectificación de asientos', f: 'Ejercicios Tema 1 · solución oficial (asientos correctos)',
  enun: `<p>Constitución de una SA por <b>fundación sucesiva</b>. El enunciado trae asientos con errores: aquí tienes que registrar los <b>correctos</b>.</p>
<ul><li><b>25/11/N</b>: se emiten <b>10.000 acciones de 10 €</b> al <b>120 %</b>.</li><li><b>25/12/N</b>: se suscribe el 100 %.</li><li><b>30/1/N+1</b>: escritura y desembolso de las aportaciones dinerarias (mínimo legal). No hay aportaciones no dinerarias.</li><li>CCAA formuladas el <b>18/3/N+1</b>; inscripción en el RM el <b>25/3/N+1</b>.</li><li><b>1/4/N+1</b>: facturas del notario (500 €), del registrador (600 €) y de un plan de viabilidad y publicidad de otra empresa (200 €). IVA 21 %, retención 15 %, IS 25 %.</li><li><b>20/4/N+1</b>: se reclama el dividendo pasivo, «obligando a su desembolso el día siguiente».</li></ul>`,
  pasos: [
    { fecha: '25/11/N', c: 'Por la emisión de las acciones', d: [['190', '10.000 × 12', 120000]], h: [['194', '10.000 × 12', 120000]] },
    { fecha: '25/12/N', c: 'Por la suscripción', d: [['192', '10.000 × 12', 120000]], h: [['190', '10.000 × 12', 120000]], e: 'Al ser fundación sucesiva, la suscripción va a (192) Suscriptores de acciones.' },
    { fecha: '30/01/N+1', c: 'Por el desembolso mínimo legal', d: [['572', '10.000 × (2,5 + 2)', 45000], ['1034', '10.000 × 7,5', 75000]], h: [['192', '10.000 × 12', 120000]], e: 'El dividendo pasivo es dinerario: va a (1034), no a (1044).' },
    { fecha: '25/03/N+1', c: 'Por la inscripción en el RM', d: [['194', 'Saldo de (194)', 120000]], h: [['100', '10.000 × 10', 100000], ['110', '10.000 × 2', 20000]], e: 'La inscripción (25/3) es posterior a la formulación (18/3): se registra en su fecha real y no a cierre. Además, la prima va a (110).' },
    { fecha: '25/03/N+1', c: 'Por la reclasificación', d: [['1030', 'Saldo de (1034)', 75000]], h: [['1034', 'Saldo de (1034)', 75000]] },
    { fecha: '01/04/N+1', c: 'Por las facturas', d: [['113', 'Notario + registrador', 1100], ['627', 'Plan de viabilidad y publicidad', 200], ['472', '1.300 × 21%', 273]], h: [['4751', '1.100 × 15%', 165], ['572', '1.300 + 273 − 165', 1408]], e: 'Notario y registro van a reservas, no a (623). La retención es solo sobre los profesionales (1.100 × 15 % = 165).' },
    { fecha: '01/04/N+1', c: 'Por el efecto impositivo (25 %)', d: [['6301', '1.100 × 25%', 275]], h: [['113', '1.100 × 25%', 275]] },
    { fecha: '20/04/N+1', c: 'Por la exigencia del dividendo pasivo', d: [['558', 'Dividendo pendiente', 75000]], h: [['1030', 'Dividendo pendiente', 75000]], e: 'No procede el desembolso el día siguiente: en las aportaciones dinerarias debe pasar al menos 1 mes desde la exigencia (art. 81 TRLSC).' },
  ],
  preguntas: [{ q: 'B) ¿Y si las facturas (y su pago) hubieran sido anteriores a la inscripción?', a: 'La sociedad solo habría podido pagar las de <b>notaría y registro</b> (art. 45 TRLSC). La del plan de viabilidad y publicidad no, por la indisponibilidad de las aportaciones hasta la inscripción.' }] },
{ id: 't1e8', t: 'Ejercicio 8 · EOLO, SA (examen 22/23)', f: 'Problema 1, Prueba de evaluación 1, curso 22/23 · solución oficial',
  enun: `<p><b>EOLO, SA</b> se constituye por <b>fundación simultánea</b>:</p>
<ol><li><b>30.000 acciones de 20 €</b> al <b>110 %</b>.</li>
<li>Desembolso inicial del mínimo legal, ingresado en el banco el <b>1/3/2022</b>, día de la escritura. El dividendo pasivo pendiente se cubre así: un socio con <b>5.000 acciones</b> aportará en 1 mes unos <b>equipos topográficos</b> valorados por el experto en <b>75.000 €</b> (IVA 21 %); el resto, en dinero.</li>
<li><b>20/3/2022</b>: inscripción. Notaría y registro: <b>1.000 €</b> (IVA 21 %, retención 15 %, IS 25 %). Estudio de viabilidad técnica de una empresa: <b>800 €</b> (IVA 21 %). Facturas recibidas y pagadas el <b>25/3/2022</b>.</li>
<li><b>1/4/2022</b>: se entrega la aportación no dineraria.</li>
<li><b>30/7/2022</b>: se exige un dividendo pasivo del <b>45 %</b>, desembolsado el 31/8/2022.</li></ol>`,
  pasos: [
    { fecha: '01/03/2022', c: 'Por la emisión de los títulos', d: [['190', '30.000 × 22', 660000]], h: [['194', '30.000 × 22', 660000]] },
    { fecha: '01/03/2022', c: 'Por la suscripción de los títulos', d: [['572', '30.000 × (5 + 2)', 210000], ['1034', '25.000 acciones dinerarias × 15', 375000], ['1044', '5.000 acciones × 15', 75000]], h: [['190', '30.000 × 22', 660000]] },
    { fecha: '20/03/2022', c: 'Por la inscripción en el RM', d: [['194', 'Saldo de (194)', 660000]], h: [['100', '30.000 × 20', 600000], ['110', '30.000 × 2', 60000]] },
    { fecha: '20/03/2022', c: 'Por la reclasificación de los dividendos pasivos', d: [['1030', 'Saldo de (1034)', 375000], ['1040', 'Saldo de (1044)', 75000]], h: [['1034', 'Saldo de (1034)', 375000], ['1044', 'Saldo de (1044)', 75000]] },
    { fecha: '25/03/2022', c: 'Por los gastos de inscripción', d: [['113', 'Notaría y registro', 1000], ['629', 'Estudio de viabilidad', 800], ['472', '1.800 × 21%', 378]], h: [['4751', '1.000 × 15%', 150], ['572', '1.800 + 378 − 150', 2028]] },
    { fecha: '25/03/2022', c: 'Por el efecto impositivo de los gastos', d: [['6301', '1.000 × 25%', 250]], h: [['113', '1.000 × 25%', 250]] },
    { fecha: '01/04/2022', c: 'Por la entrega de la aportación no dineraria', d: [['219', 'Valoración del experto', 75000], ['472', '75.000 × 21%', 15750]], h: [['1040', 'Valoración del experto', 75000], ['572', 'IVA pagado al socio', 15750]] },
    { fecha: '30/07/2022', c: 'Por la exigencia del dividendo pasivo (45 %)', d: [['558', '25.000 acciones × 45% × 20', 225000]], h: [['1030', '25.000 × 45% × 20', 225000]], e: 'Solo se exige a los socios dinerarios: el socio de los equipos ya ha cubierto todo su dividendo.' },
    { fecha: '31/08/2022', c: 'Por el desembolso', d: [['572', 'Importe exigido', 225000]], h: [['558', 'Importe exigido', 225000]] },
  ] },
{ id: 't1e9', t: 'Ejercicio 9 · POLI ARENA, SA (examen 23/24)', f: 'Problema 1, Prueba de evaluación 1, curso 23/24 · solución oficial',
  enun: `<p><b>POLI ARENA, SA</b> se constituye por <b>fundación sucesiva</b>:</p>
<ol><li>El <b>15/10/2022</b> se emiten los boletines.</li><li><b>300.000 acciones de 20 €</b> al <b>110 %</b>.</li><li>Desembolso inicial del mínimo legal, en metálico.</li><li>Si la suscripción no llega a lo previsto, no se constituye. Si hay exceso, se constituye por los boletines suscritos.</li><li>Intermediario de mediación: comisión del <b>0,5 % de lo desembolsado</b> (IVA 21 %).</li></ol>
<p>El <b>10/12/2022</b> se informa de <b>310.000 boletines suscritos</b>, y los promotores pagan ese día la factura del intermediario.</p>
<p>Un promotor con <b>10.000 acciones</b> cubrirá su dividendo con <b>dos camiones</b> (experto: <b>150.000 €</b>; IVA 21 %), en 4 meses desde la escritura. El resto, en dinero.</p>
<p>La junta es el 20/12/2022 y la escritura el 23/12/2022. Se inscribe el <b>12/2/2023</b>. Notaría y registro: <b>3.000 €</b> (IVA 21 %). Arquitecto: <b>1.000 €</b> (IVA 21 %). Facturas pagadas el <b>25/2/2023</b>. CCAA de 2022 formuladas el <b>15/3/2023</b>. Los camiones se entregan el <b>23/4/2023</b>, y ese día se cancela la deuda con los promotores. (Retención del 15 % e IS del 25 %, como en la solución oficial.)</p>`,
  pasos: [
    { fecha: '15/10/2022', c: 'Por la emisión de los boletines', d: [['190', '300.000 × 22', 6600000]], h: [['194', '300.000 × 22', 6600000]] },
    { fecha: '10/12/2022', c: 'Por la suscripción de los boletines', d: [['192', '310.000 × 22', 6820000]], h: [['190', '310.000 × 22', 6820000]] },
    { fecha: '10/12/2022', c: 'Por el desembolso y los dividendos pasivos', d: [['572', '310.000 × (5 + 2)', 2170000], ['1034', '300.000 acciones dinerarias × 15', 4500000], ['1044', '10.000 acciones × 15', 150000]], h: [['192', '310.000 × 22', 6820000]] },
    { fecha: '10/12/2022', c: 'Por la emisión de boletines por exceso de suscripción', d: [['190', '10.000 × 22', 220000]], h: [['194', '10.000 × 22', 220000]] },
    { fecha: '10/12/2022', c: 'Por la factura del intermediario financiero', d: [['113', '0,5% × 2.170.000', 10850], ['472', 'Comisión × 21%', 2278.5]], h: [['551', 'Comisión + IVA (la pagan los promotores)', 13128.5]] },
    { fecha: '10/12/2022', c: 'Por el efecto impositivo de los gastos de constitución', d: [['6301', 'Comisión × 25%', 2712.5]], h: [['113', 'Comisión × 25%', 2712.5]] },
    { fecha: '31/12/2022', c: 'Por la inscripción en el RM', d: [['194', 'Saldo de (194) = 310.000 × 22', 6820000]], h: [['100', '310.000 × 20', 6200000], ['110', '310.000 × 2', 620000]], e: 'Se inscribe (12/2/2023) antes de formular (15/3/2023): el asiento va a 31/12/2022.' },
    { fecha: '31/12/2022', c: 'Por la reclasificación de los dividendos pasivos', d: [['1030', 'Saldo de (1034)', 4500000], ['1040', 'Saldo de (1044)', 150000]], h: [['1034', 'Saldo de (1034)', 4500000], ['1044', 'Saldo de (1044)', 150000]] },
    { fecha: '25/02/2023', c: 'Por las facturas de notaría, registro y arquitecto', d: [['113', 'Notaría y registro', 3000], ['623', 'Arquitecto (estudio de viabilidad)', 1000], ['472', '4.000 × 21%', 840]], h: [['4751', '4.000 × 15%', 600], ['572', '4.000 + 840 − 600', 4240]], e: 'El arquitecto es un profesional independiente: (623), con retención.' },
    { fecha: '25/02/2023', c: 'Por el efecto impositivo de los gastos de notaría y registro', d: [['6301', '3.000 × 25%', 750]], h: [['113', '3.000 × 25%', 750]] },
    { fecha: '23/04/2023', c: 'Por la entrega de la aportación no dineraria', d: [['218', 'Valoración del experto', 150000], ['472', '150.000 × 21%', 31500]], h: [['1040', 'Valoración del experto', 150000], ['572', 'IVA pagado al socio', 31500]] },
    { fecha: '23/04/2023', c: 'Por la cancelación de la deuda con los promotores', d: [['551', 'Saldo con promotores', 13128.5]], h: [['572', 'Saldo con promotores', 13128.5]] },
  ],
  preguntas: [
    { q: 'B) ¿Puede la sociedad hacerse cargo de la factura del intermediario?', a: 'No mientras no esté inscrita: lo desembolsado por los suscriptores es indisponible hasta la inscripción en el RM (art. 45 TRLSC). Por eso la pagan los promotores y la sociedad se la reintegra después.' },
    { q: 'C) Valor y composición del PN a 31/12/2022', a: 'Capital social 6.200.000 + prima 620.000 − (1030) 4.500.000 − (1040) 150.000 − reservas voluntarias 8.137,5 (10.850 − 2.712,5) = <b>2.161.862,5 €</b>.' }
  ] },
{ id: 't1e10', t: 'Ejercicio 10 · RUN VALENCIA, SA (examen 24/25)', f: 'Problema 1, Prueba de evaluación 1, curso 24/25 · solución elaborada con el método de clase',
  enun: `<p>Escritura de <b>fundación simultánea</b> el <b>31/10/2024</b>:</p>
<ul><li>Capital escriturado de <b>500.000 €</b> en acciones de <b>100 €</b>, emitidas al <b>110 %</b>.</li><li>Desembolso del mínimo legal, ingresado en el banco el día de la escritura.</li><li>Un socio con <b>600 acciones</b> cubrirá su dividendo pasivo con una <b>furgoneta</b>, valorada exactamente por ese importe. Se aportará el <b>10/1/2025</b> (IVA 21 %).</li></ul>
<p>Se presenta al RM el 15/12/2024 y se inscribe el <b>20/1/2025</b>. CCAA de 2024 formuladas el <b>25/3/2025</b>.</p>
<p><b>2/2/2025</b>: facturas pagadas por transferencia: notario, <b>1.500 €</b>; registrador, <b>900 €</b>; publicidad de lanzamiento, <b>600 €</b> (IVA 21 %, retención 15 %, IS 25 %).</p>
<p><b>12/3/2025</b>: se exige un dividendo pasivo del <b>40 % sobre el nominal</b>, atendido el <b>12/4/2025</b>.</p>`,
  pasos: [
    { fecha: '31/10/2024', c: 'Por la emisión de las acciones', d: [['190', '5.000 × 110', 550000]], h: [['194', '5.000 × 110', 550000]] },
    { fecha: '31/10/2024', c: 'Por la suscripción y el desembolso mínimo', d: [['572', '5.000 × (25 + 10)', 175000], ['1034', '4.400 acciones dinerarias × 75', 330000], ['1044', '600 acciones × 75', 45000]], h: [['190', '5.000 × 110', 550000]] },
    { fecha: '31/12/2024', c: 'Por la inscripción en el RM (con efectos a 31/12/2024)', d: [['194', 'Saldo de (194)', 550000]], h: [['100', '5.000 × 100', 500000], ['110', '5.000 × 10', 50000]], e: 'Inscripción (20/1/2025) antes de formular (25/3/2025): el asiento va a 31/12/2024.' },
    { fecha: '31/12/2024', c: 'Por la reclasificación de los dividendos pasivos', d: [['1030', 'Saldo de (1034)', 330000], ['1040', 'Saldo de (1044)', 45000]], h: [['1034', 'Saldo de (1034)', 330000], ['1044', 'Saldo de (1044)', 45000]] },
    { fecha: '10/01/2025', c: 'Por la aportación de la furgoneta', d: [['218', 'Valoración = 600 × 75', 45000], ['472', '45.000 × 21%', 9450]], h: [['1040', 'Valoración', 45000], ['572', 'IVA pagado al socio', 9450]] },
    { fecha: '02/02/2025', c: 'Por las facturas de constitución y publicidad', d: [['113', 'Notario + registrador = 1.500 + 900', 2400], ['627', 'Publicidad de lanzamiento', 600], ['472', '3.000 × 21%', 630]], h: [['4751', '2.400 × 15%', 360], ['572', '3.000 + 630 − 360', 3270]] },
    { fecha: '02/02/2025', c: 'Por el efecto impositivo (25 %)', d: [['6301', '2.400 × 25%', 600]], h: [['113', '2.400 × 25%', 600]] },
    { fecha: '12/03/2025', c: 'Por la exigencia del dividendo pasivo (40 % del nominal)', d: [['558', '4.400 acciones × 40% × 100', 176000]], h: [['1030', '4.400 × 40', 176000]], e: 'Solo a las acciones con dividendo dinerario: las 600 del socio de la furgoneta ya están cubiertas.' },
    { fecha: '12/04/2025', c: 'Por el desembolso', d: [['572', 'Importe exigido', 176000]], h: [['558', 'Importe exigido', 176000]] },
  ] },
]
});
