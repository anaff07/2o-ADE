MACRO.temas.push({
n: 4, id: 'm4', listo: true, tex: 'caviar', tol: 0.01,
titulo: 'El dinero, los bancos y la política monetaria',
sub: 'Funciones y agregados monetarios, banco central, base monetaria y oferta monetaria, creación de dinero bancario, multiplicador monetario, instrumentos del BCE y tipo de interés real',
vars: ['E', 'D', 'R', 'BM', 'OM', 'e', 'r', 'm', 'i', 'π', 'i real', 'M1', 'M2', 'M3', 'M0', 'Depósitos a plazo', 'Depósitos a la vista', 'Cesiones temporales'],

explicacion: [
{ t: '1. Qué es el dinero y sus funciones', html: `
<p>El dinero es cualquier activo <b>aceptado generalmente</b> como medio de pago. Sin dinero habría trueque, que exige una “doble coincidencia de necesidades”.</p>
<ul><li><b>Medio de cambio</b>: sirve para comprar y vender.</li>
<li><b>Unidad de cuenta</b>: en él se expresan los precios.</li>
<li><b>Depósito de valor</b>: permite trasladar poder de compra al futuro. La inflación erosiona esta función.</li></ul>
<p>Hoy el dinero es <b>fiduciario</b>: vale por la confianza y porque es de curso legal, no por el material.</p>` },
{ t: '2. Agregados monetarios', html: `
<p>Se ordenan de más líquidos a menos líquidos; cada uno contiene al anterior:</p>
<ul><li><b>M0 (base monetaria)</b>: efectivo + reservas de los bancos en el banco central.</li>
<li><b>M1</b>: efectivo en manos del público + <b>depósitos a la vista</b>.</li>
<li><b>M2</b>: M1 + depósitos a plazo hasta 2 años + depósitos disponibles con preaviso hasta 3 meses.</li>
<li><b>M3</b>: M2 + cesiones temporales, participaciones en fondos del mercado monetario y valores hasta 2 años. Es el agregado de referencia del BCE.</li></ul>` },
{ t: '3. El banco central', html: `
<p>En la zona euro, el <b>Sistema Europeo de Bancos Centrales</b> (BCE + bancos centrales nacionales, como el Banco de España). Funciones: emitir billetes; ser <b>banco de los bancos</b> (prestamista de última instancia); ejecutar la política monetaria; gestionar las reservas de divisas; supervisar el sistema financiero.</p>
<p>Objetivo principal del BCE: la <b>estabilidad de precios</b>, una inflación del <b>2 % a medio plazo</b>.</p>
<p>Balance simplificado del banco central: en el <b>activo</b>, oro y divisas, préstamos a los bancos y títulos públicos; en el <b>pasivo</b>, el efectivo en circulación y las reservas de los bancos. Ese pasivo es la <b>base monetaria</b>.</p>` },
{ t: '4. Base monetaria y oferta monetaria', html: `
<p style="font-family:var(--mono)"><b>BM = E + R</b> &nbsp;(efectivo en manos del público + reservas bancarias)<br><b>OM = E + D</b> &nbsp;(efectivo + depósitos)</p>
<p>Coeficientes de comportamiento:</p>
<ul><li><b>e = E/D</b>: preferencia del público por el efectivo.</li>
<li><b>r = R/D</b>: coeficiente de reservas (legal + voluntario). El coeficiente legal del BCE es el <b>1 %</b>.</li></ul>
<p style="font-family:var(--mono)">OM/BM = (E + D)/(E + R) = (e + 1)/(e + r) → <b>OM = m · BM</b>, con <b>m = (1 + e)/(e + r)</b></p>` },
{ t: '5. Cómo crean dinero los bancos', html: `
<p>Los bancos solo guardan una parte de los depósitos como reservas; el resto lo prestan, y ese préstamo vuelve al sistema como un nuevo depósito. Ejemplo con un depósito inicial de 1.000, r = 0,2 y sin efectivo (e = 0):</p>
<div class="tbl"><table><thead><tr><th>Banco</th><th>Depósito</th><th>Préstamo</th><th>Reservas</th></tr></thead><tbody>
<tr><td>1</td><td>1.000</td><td>800</td><td>200</td></tr><tr><td>2</td><td>800</td><td>640</td><td>160</td></tr><tr><td>3</td><td>640</td><td>512</td><td>128</td></tr><tr><td>4</td><td>512</td><td>409,6</td><td>102,4</td></tr><tr><td>Total</td><td>5.000</td><td>4.000</td><td>1.000</td></tr></tbody></table></div>
<p>Depósitos totales = 1.000 × 1/r = 5.000. Sin efectivo, el multiplicador es <b>1/r</b>. Si el público guarda efectivo (e &gt; 0), el multiplicador es menor: (1 + e)/(e + r).</p>` },
{ t: '6. Instrumentos de la política monetaria', html: `
<ul><li><b>Operaciones de mercado abierto</b>: el banco central compra o vende títulos. Si compra, inyecta reservas → ↑ BM → ↑ OM.</li>
<li><b>Facilidades permanentes</b>: de crédito (prestar a un día) y de depósito. Fijan un “pasillo” para el tipo de interés interbancario.</li>
<li><b>Coeficiente de reservas</b>: si sube r, baja el multiplicador y la OM.</li></ul>
<p><b>Expansiva</b>: comprar títulos, bajar tipos, bajar el coeficiente → ↑ OM, ↓ i. <b>Contractiva</b>: lo contrario.</p>
<h4>Tipo de interés real</h4>
<p style="font-family:var(--mono)"><b>i real ≈ i nominal − π</b></p>
<p>Si el banco paga un 5 % y la inflación es del 2 %, el poder adquisitivo crece un 3 %.</p>` },
],

esquema: {
intro: `<p>Dos identidades (BM y OM), dos coeficientes (e y r) y el multiplicador que los une. Para cualquier cambio: ¿mueve la BM o mueve el multiplicador?</p>`,
registros: ['Agregados', 'BM, OM y coeficientes', 'Multiplicador monetario', 'Creación de depósitos', 'Instrumentos del BCE', 'Tipo real'],
casos: [
{ k: 'A', t: 'Agregados monetarios',
  mapa: `<div class="chain"><span class="nd">M0 = E + R</span><span class="ar">ámbito BC</span><span class="nd">M1 = E + D vista</span><span class="ar">+ plazo ≤ 2 años, preaviso ≤ 3 m</span><span class="nd">M2</span><span class="ar">+ cesiones, FMM, valores ≤ 2 años</span><span class="nd k">M3</span></div>
<div class="eq"><span class="nt">de más líquido a menos líquido · M3 es la referencia del BCE</span></div>` },
{ k: 'B', t: 'Base, oferta y multiplicador',
  mapa: `<div class="mgrid"><div><div class="eq"><span class="box">BM = E + R</span></div><div class="sm">pasivo del banco central</div></div><div><div class="eq"><span class="box">OM = E + D</span></div><div class="sm">dinero en manos del público</div></div></div>
<div class="chain"><span class="nd">e = E/D</span><span class="ar">y</span><span class="nd">r = R/D</span><span class="ar">dividir arriba y abajo por D</span><span class="nd k">m = (1 + e)/(e + r)</span><span class="ar">× BM</span><span class="nd k">OM</span></div>
<div class="eq"><span class="hl">ΔOM = m · ΔBM</span> <span class="nt">↑ e o ↑ r → ↓ m</span> · Real: Δ(M/P) = ΔOM / P</div>`,
  pasos: ['e = E/D y r = R/D.', 'm = (1 + e)/(e + r).', 'BM = E + R; OM = E + D = m · BM.', 'ΔOM = m · ΔBM; en términos reales, divide entre P.'] },
{ k: 'C', t: 'Creación de depósitos',
  mapa: `<div class="chain"><span class="nd">Depósito D<sub>1</sub></span><span class="ar">reserva r·D</span><span class="nd">Préstamo (1 − r)·D</span><span class="ar">vuelve como depósito</span><span class="nd">D<sub>2</sub> = (1 − r)·D<sub>1</sub></span></div>
<div class="eq">Total depósitos = D<sub>1</sub>/r · Total préstamos = D<sub>1</sub>(1 − r)/r · Total reservas = D<sub>1</sub></div>`,
  formulas: [['Préstamo de cada banco', 'depósito × (1 − r)'], ['Reservas', 'depósito × r'], ['Depósito siguiente', 'préstamo anterior']] },
{ k: 'D', t: 'Política monetaria',
  mapa: `<div class="mgrid"><div><div class="eq"><span class="hl">Expansiva</span></div><div class="sm">compra de títulos · ↓ tipos oficiales · ↓ coeficiente → ↑ OM, ↓ i</div></div><div><div class="eq"><span class="hl">Contractiva</span></div><div class="sm">venta de títulos · ↑ tipos · ↑ coeficiente → ↓ OM, ↑ i</div></div></div>
<div class="eq"><span class="box">i real = i nominal − π</span> <span class="nt">objetivo BCE: π = 2 % a medio plazo</span></div>` },
],
claves: ['La BM la controla el banco central; la OM depende también del público (e) y de los bancos (r).', 'Cuanto más efectivo guarde la gente o más reservas los bancos, menor es el multiplicador.', 'Sin efectivo, m = 1/r.', 'El tipo real es el que mide el poder adquisitivo.'],
},

test: [
{ q: 'Con E = 500, D = 5.000, R = 125 y P = 1,1, si la base monetaria aumenta en 10, ¿cuánto aumenta la oferta monetaria real?', o: ['88', '80', '10', '8,8'], a: 1, e: 'e = 0,1; r = 0,025 → m = 1,1/0,125 = 8,8 → ΔOM = 88 → real = 88/1,1 = 80.', f: 'Simulacro · pregunta 21', k: 'calculo' },
{ q: 'El multiplicador monetario es…', o: ['(1 + e)/(e + r)', '(e + r)/(1 + e)', '1/(1 − c)', '(1 + r)/(e + r)'], a: 0, e: 'OM/BM = (E + D)/(E + R): divide por D.', f: 'Diapositivas T4', k: 'formula' },
{ q: 'La base monetaria es…', o: ['E + D', 'E + R', 'D + R', 'M1 + M2'], a: 1, e: 'Efectivo en manos del público + reservas bancarias.', f: 'Diapositivas T4', k: 'formula' },
{ q: 'La oferta monetaria es…', o: ['E + R', 'E + D', 'D − R', 'BM/m'], a: 1, e: 'Efectivo + depósitos.', f: 'Diapositivas T4', k: 'formula' },
{ q: 'Si el público decide guardar más efectivo respecto a sus depósitos (↑ e):', o: ['Sube el multiplicador y la OM', 'Baja el multiplicador y la OM', 'Sube la base monetaria', 'No cambia nada'], a: 1, e: 'Menos depósitos → los bancos prestan menos.', f: 'Diapositivas T4', k: 'caso' },
{ q: 'El banco central compra títulos públicos en operaciones de mercado abierto:', o: ['Reduce la base monetaria', 'Aumenta la base monetaria y la oferta monetaria', 'Aumenta el coeficiente de reservas', 'Reduce el multiplicador'], a: 1, e: 'Paga con reservas nuevas → ↑ BM → ↑ OM = m · BM.', f: 'Diapositivas T4', k: 'caso' },
{ q: 'Un aumento del coeficiente de reservas obligatorio:', o: ['Es una política monetaria expansiva', 'Reduce el multiplicador y la oferta monetaria', 'Aumenta la base monetaria', 'Reduce el tipo de interés'], a: 1, e: 'Política contractiva.', f: 'Diapositivas T4', k: 'caso' },
{ q: 'Con r = 0,2 y sin efectivo, un depósito inicial de 1.000 genera depósitos totales de…', o: ['1.200', '2.000', '5.000', '800'], a: 2, e: 'm = 1/r = 5.', f: 'Diapositivas T4', k: 'calculo' },
{ q: 'El banco paga un 5 % y la inflación es del 2 %. El tipo real es…', o: ['7 %', '3 %', '2,5 %', '5 %'], a: 1, e: 'i real ≈ 5 − 2.', f: 'Diapositivas T4', k: 'calculo' },
{ q: 'El objetivo principal del BCE es…', o: ['El pleno empleo', 'Una inflación del 2 % a medio plazo', 'Un tipo de cambio fijo', 'El equilibrio presupuestario'], a: 1, e: 'Estabilidad de precios.', f: 'Diapositivas T4', k: 'teoria' },
{ q: '¿Qué contiene M1?', o: ['Efectivo + reservas', 'Efectivo + depósitos a la vista', 'Efectivo + depósitos a plazo', 'M2 + cesiones'], a: 1, e: 'Es el agregado más líquido después de M0.', f: 'Diapositivas T4', k: 'teoria' },
{ q: 'El dinero actual es fiduciario porque…', o: ['Está respaldado por oro', 'Su valor se basa en la confianza y el curso legal', 'Lo emiten los bancos comerciales', 'Tiene valor por su material'], a: 1, e: '', f: 'Diapositivas T4', k: 'teoria' },
{ q: 'La inflación afecta sobre todo a la función del dinero de…', o: ['Medio de cambio', 'Unidad de cuenta', 'Depósito de valor', 'Ninguna'], a: 2, e: 'Pierde poder adquisitivo con el tiempo.', f: 'Diapositivas T4', k: 'teoria' },
{ q: 'La base monetaria aparece en el balance del banco central como…', o: ['Activo', 'Pasivo', 'Patrimonio neto', 'No aparece'], a: 1, e: 'Efectivo en circulación y reservas son deudas del banco central.', f: 'Diapositivas T4', k: 'teoria' },
{ q: 'El banco central baja los tipos de interés oficiales:', o: ['Política monetaria contractiva', 'Política monetaria expansiva: abarata el crédito', 'Política fiscal', 'Aumenta el coeficiente de caja'], a: 1, e: '', f: 'Diapositivas T4', k: 'caso' },
{ q: 'Efectivo 500, depósitos 5.000, encaje 125 y P = 1,1. Si la base monetaria sube 10, ¿cuánto sube M/P?', o: ['88', '80', '10', '1,033'], a: 1, e: 'e = 0,1; r = 0,025; m = (1 + e)/(e + r) = 8,8; ΔM = 88; Δ(M/P) = 88/1,1 = 80.', f: 'Simulacro UIB · P21', k: 'calculo' },
{ q: 'En una crisis el BC aumenta la base monetaria, pero la oferta monetaria no crece como se esperaba porque…', o: ['El multiplicador baja: los bancos guardan más reservas que las legales y el público prefiere efectivo', 'Los bancos guardan menos reservas que las legales', 'Las compras de mercado abierto reducen la base', 'El multiplicador sube'], a: 0, e: 'Suben e y r: baja m = (1 + e)/(e + r).', f: 'Simulacro UIB · P22', k: 'teoria' },
{ q: '¿Qué partida NO está en el activo del Banco Central?', o: ['Préstamos a las entidades de crédito', 'Reservas de oro y divisas', 'El encaje de los bancos comerciales', 'Activos comprados en operaciones de mercado abierto'], a: 2, e: 'Las reservas de los bancos son pasivo del BC y forman parte de la base monetaria.', f: 'Simulacro UIB · Bonus 3', k: 'teoria' },
{ q: 'Tienes un préstamo a tipo nominal fijo y la inflación baja inesperadamente. Como deudor…', o: ['Mejoras: baja el tipo real', 'Empeoras: suben el tipo real y el valor real de la deuda', 'No cambia nada', 'Mejoras si los salarios son rígidos'], a: 1, e: 'r = i − π: con i fijo, si baja π sube r.', f: 'Simulacro UIB · Bonus 1', k: 'caso' },
],

ejercicios: [
{ id: 'm4e1', t: 'Multiplicador monetario y oferta real', f: 'Simulacro · pregunta 21 (resuelto paso a paso)',
  enun: `<p>Efectivo en manos del público E = 500, depósitos D = 5.000, reservas R = 125 y nivel de precios P = 1,1. El banco central aumenta la base monetaria en 10.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'a) Coeficientes y multiplicador', campos: [{ l: 'e', v: 0.1, tol: 0.001, fx: 'E / D' }, { l: 'r', v: 0.025, tol: 0.001, fx: 'R / D' }, { l: 'm', v: 8.8, fx: '(1 + e)/(e + r)' }],
      sol: ['e = 500/5.000 = <b>0,1</b>; r = 125/5.000 = <b>0,025</b>.', 'm = 1,1/0,125 = <b>8,8</b>.'] },
    { tipo: 'casillas', c: 'b) BM, OM y efecto del aumento', campos: [{ l: 'BM', v: 625, fx: 'E + R' }, { l: 'OM', v: 5500, fx: 'E + D' }, { l: 'ΔOM', v: 88, fx: 'm · ΔBM' }, { l: 'Δ(M/P)', v: 80, fx: 'ΔOM / P' }],
      sol: ['BM = 500 + 125 = <b>625</b>; OM = 500 + 5.000 = <b>5.500</b> (= 8,8 · 625 ✓).', 'ΔOM = 8,8 · 10 = <b>88</b>; en términos reales 88/1,1 = <b>80</b>.'] },
    { tipo: 'puzle', c: 'Repaso: base monetaria', lhs: 'BM', sol: [['+', 'E'], ['+', 'R']] },
    { tipo: 'puzle', c: 'Repaso: oferta monetaria', lhs: 'OM', sol: [['+', 'E'], ['+', 'D']] },
  ] },
{ id: 'm4e2', t: 'Creación de depósitos banco a banco', f: 'Diapositivas T4 · ejemplo',
  enun: `<p>Un cliente deposita 1.000 €. El coeficiente de reservas es r = 0,2 y el público no guarda efectivo. Rellena la cadena de bancos.</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Cadena de depósitos', cab: ['Banco', 'Depósito', 'Préstamo', 'Reservas'], pedir0: true, tol: 0.05, dadoK: ['0-1'], fx: ['', 'préstamo del banco anterior', 'depósito × (1 − r)', 'depósito × r'],
      filas: [['1', 1000, 800, 200], ['2', 800, 640, 160], ['3', 640, 512, 128], ['4', 512, 409.6, 102.4], ['Total', 5000, 4000, 1000]],
      e: 'Totales: depósitos = 1.000/0,2; préstamos = depósitos − reservas; reservas = el depósito inicial.' },
    { tipo: 'casillas', c: 'Con efectivo', q: 'Si además el público guarda un 10 % de efectivo sobre los depósitos (e = 0,1):', campos: [{ l: 'm', v: 3.6667, tol: 0.005, fx: '(1 + e)/(e + r)' }],
      sol: ['m = 1,1/0,3 = <b>3,667</b>: el efectivo que sale del sistema reduce la capacidad de crear dinero (antes 5).'] },
  ] },
{ id: 'm4e3', t: 'Efectos de la política monetaria', f: 'Elaborado (método de clase)',
  enun: `<p>Una economía tiene BM = 1.000, e = 0,2 y r = 0,1.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'a) Situación inicial', campos: [{ l: 'm', v: 4 }, { l: 'OM', v: 4000 }],
      sol: ['m = 1,2/0,3 = <b>4</b> → OM = <b>4.000</b>.'] },
    { tipo: 'casillas', c: 'b) El BC sube el coeficiente a r = 0,2', campos: [{ l: 'm', v: 3 }, { l: 'OM', v: 3000 }, { l: 'Compra de títulos para mantener OM', v: 333.33, fx: '4.000/m − 1.000' }],
      sol: ['m = 1,2/0,4 = <b>3</b> → OM = <b>3.000</b>: política contractiva.', 'Para volver a 4.000 hace falta BM = 4.000/3 = 1.333,33 → comprar <b>333,33</b> en títulos.'] },
    { tipo: 'eleccion', c: 'c) Tipo real', q: 'Un depósito paga un 1,5 % y la inflación es del 2,5 %. ¿Qué ocurre?', o: ['Se gana un 4 % real', 'Se pierde un 1 % de poder adquisitivo', 'Se gana un 1 %', 'No cambia el poder adquisitivo'], a: 1, e: 'i real = 1,5 − 2,5 = −1 %.' },
  ] },
],
});
