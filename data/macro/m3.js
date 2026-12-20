MACRO.temas.push({
n: 3, id: 'm3', listo: true, tex: 'glitter', tol: 0.01,
titulo: 'El consumo, la renta y el gasto: el modelo del multiplicador',
sub: 'Demanda agregada y equilibrio, función de consumo y ahorro, inversión, multiplicador, sector público, estabilizadores automáticos, política fiscal, paradoja del ahorro y presupuesto (SPP y SPP*)',
vars: ['C0', 'I0', 'G0', 'c·TR0', 'c·T0', 'TR0', 'T0', 'Y', 'Yd', 'T', 'TR', 'G', 'C', 'S', 'Sp', 'SPP', 't·Y', 't·Y*', 'c·Y', 'c·Yd', 'A0'],

explicacion: [
{ t: '1. Supuestos del modelo', html: `
<p>El modelo renta-gasto (keynesiano) explica qué determina el nivel de actividad a <b>corto plazo</b>. Simplificaciones que se mantienen en todo el desarrollo:</p>
<ul><li>No hay impuestos indirectos ni subvenciones; no hay depreciación; todos los beneficios se distribuyen; no se pagan intereses de la deuda. Por tanto <b>RN = producción = Y</b>.</li>
<li><b>Tipo de interés constante</b> (se introduce en el tema 5), economía <b>cerrada</b> y <b>precios constantes</b>: los empresarios producen lo que se demanda. Es la <b>demanda</b> la que determina la producción (OA horizontal).</li></ul>` },

{ t: '2. Demanda agregada y producción de equilibrio', html: `
<p style="font-family:var(--mono)">DA = C + I + G &nbsp;·&nbsp; Equilibrio: <b>DA = Y</b></p>
<ul><li>Si producción &gt; DA, las existencias aumentan y las empresas <b>reducen</b> la producción.</li>
<li>Si producción &lt; DA, las existencias disminuyen y las empresas <b>aumentan</b> la producción.</li></ul>
<p>Hay que distinguir la <b>DA realizada</b> (contable, siempre igual a Y) de la <b>DA planeada</b> (lo que se desea comprar o invertir). La diferencia es <b>inversión no planeada</b> (variación de existencias no deseada).</p>
<div class="note"><b>Ejemplo.</b> Se producen 500 porque se esperaba vender eso, pero la DA es 400. Hay 100 de existencias no deseadas (contablemente, inversión). No es equilibrio: la producción baja hasta 400, donde la acumulación no planeada es 0.</div>` },

{ t: '3. Consumo y ahorro (Keynes)', html: `
<p>Las familias consumen entre el 80 y el 90 % de su renta disponible; el resto lo ahorran. Keynes supone una relación estable entre consumo y renta:</p>
<p style="font-family:var(--mono)"><b>C = C<sub>0</sub> + c · Yd</b></p>
<ul><li><b>C<sub>0</sub> &gt; 0</b>: consumo autónomo, el que se hace aunque la renta sea nula (necesidades básicas, cubiertas con ahorro o deuda).</li>
<li><b>0 &lt; c &lt; 1</b>: propensión marginal a consumir, lo que sube el consumo por cada unidad más de renta disponible.</li>
<li><b>Yd</b>: renta disponible. Sin sector público, Yd = Y.</li></ul>
<p style="font-family:var(--mono)">S = Yd − C = −C<sub>0</sub> + s · Yd &nbsp;&nbsp; con <b>c + s = 1</b></p>
<p><b>Punto de nivelación</b>: C = Yd → S = 0 → Yd = C<sub>0</sub>/s. A la derecha S &gt; 0; a la izquierda se “desahorra”. Ejemplo: C<sub>0</sub> = 200 y s = 0,2 → Yd = 1.000.</p>` },

{ t: '4. La inversión', html: `
<p>La realizan las familias (solo vivienda) y las empresas (capital fijo y existencias). Comprar una acción o un terreno es una <b>inversión financiera</b>, no económica. La inversión es una variable <b>flujo</b> que cambia el stock de capital; es muy <b>volátil</b> y suele desencadenar los ciclos.</p>
<p>Factores: el <b>tipo de interés</b> (probablemente el más importante: si baja, más proyectos son rentables), los <b>ingresos</b> y las <b>expectativas</b>. En este tema la inversión es <b>autónoma (I<sub>0</sub>)</b>.</p>` },

{ t: '5. Equilibrio sin sector público y el multiplicador', html: `
<p style="font-family:var(--mono)">DA = C<sub>0</sub> + c·Y + I<sub>0</sub> = A<sub>0</sub> + c·Y &nbsp;(A<sub>0</sub> = C<sub>0</sub> + I<sub>0</sub>)<br>Y = A<sub>0</sub> + c·Y → <b>Y<sub>e</sub> = A<sub>0</sub> / (1 − c)</b></p>
<p>Gráficamente, el equilibrio está donde la DA corta la recta de 45°. En equilibrio, <b>S = I<sub>0</sub></b> (ahorro = inversión planeada).</p>
<h4>El multiplicador</h4>
<p>Si la inversión sube 1.000 y c = 0,8: la renta sube 1.000 → se consumen 800 más → la renta sube 800 → se consumen 640… En total:</p>
<div class="tbl"><table><thead><tr><th>Periodo</th><th>Aumento DA/Y</th><th>Acumulado</th></tr></thead><tbody><tr><td>1</td><td>1.000</td><td>1.000</td></tr><tr><td>2</td><td>800</td><td>1.800</td></tr><tr><td>3</td><td>640</td><td>2.440</td></tr><tr><td>4</td><td>512</td><td>2.952</td></tr><tr><td>5</td><td>410</td><td>3.362</td></tr><tr><td>…</td><td>…</td><td>5.000</td></tr></tbody></table></div>
<p style="font-family:var(--mono)">ΔY = (1 + c + c² + …)·ΔI<sub>0</sub> = <b>α · ΔA<sub>0</sub></b>, con <b>α = 1/(1 − c) = 1/s &gt; 1</b></p>
<p>Cuanto mayor es c (más pendiente tiene la DA), mayor es el multiplicador.</p>` },

{ t: '6. Modelo con sector público', html: `
<p>Instrumentos: <b>gasto público (G<sub>0</sub>)</b>, que forma parte de la DA; <b>transferencias (TR<sub>0</sub>)</b>, que se suman a la renta disponible; e <b>impuestos</b> T = T<sub>0</sub> + t·Y (0 &lt; t &lt; 1), que se restan.</p>
<p style="font-family:var(--mono)">Yd = Y + TR − T &nbsp;·&nbsp; C = C<sub>0</sub> + c(Y + TR<sub>0</sub> − T<sub>0</sub> − tY)<br>DA = <b>A<sub>0</sub> + c(1 − t)·Y</b>, con <b>A<sub>0</sub> = C<sub>0</sub> + I<sub>0</sub> + G<sub>0</sub> + c·TR<sub>0</sub> − c·T<sub>0</sub></b><br><b>Y<sub>e</sub> = α · A<sub>0</sub></b>, con <b>α = 1 / [1 − c(1 − t)]</b></p>
<p>TR y T<sub>0</sub> van multiplicadas por c: solo cuenta la parte que se consume. El impuesto proporcional <b>reduce el multiplicador</b>: parte de cada aumento de renta se va en impuestos.</p>
<h4>Estabilizadores automáticos</h4>
<p>Mecanismos que reducen la cuantía en que varía la producción ante cambios de la demanda autónoma: el <b>impuesto proporcional sobre la renta</b> y las <b>prestaciones por desempleo</b> (los parados siguen consumiendo). Actúan solos, sin decisión del gobierno, y mantienen bajo el multiplicador.</p>` },

{ t: '7. Efectos de la política fiscal', html: `
<div class="tbl"><table><thead><tr><th>Problema</th><th>Solución</th><th>Instrumentos</th></tr></thead><tbody><tr><td>Desempleo (recesión)</td><td>Aumentar la DA</td><td>↑ G, ↑ TR, ↓ impuestos (expansiva)</td></tr><tr><td>Inflación</td><td>Reducir la DA</td><td>↓ G, ↓ TR, ↑ impuestos (contractiva)</td></tr></tbody></table></div>
<ul><li><b>Gasto público</b>: desplazamiento paralelo de la DA. ΔY = α·ΔG<sub>0</sub>.</li>
<li><b>Transferencias</b>: también desplazamiento paralelo, pero menor: ΔY = c·α·ΔTR<sub>0</sub>. Parte del aumento se ahorra, así que el multiplicador de las TR (α<sub>TR</sub> = c·α) es menor que el del gasto.</li>
<li><b>Impuesto autónomo</b>: ΔY = −c·α·ΔT<sub>0</sub>.</li>
<li><b>Tipo impositivo</b>: cambia la pendiente de la DA, c(1 − t). Si t baja, la DA gira hacia arriba y Y aumenta. Se recalcula Y con el α nuevo.</li></ul>` },

{ t: '8. Paradoja del ahorro', html: `
<p>Keynes: en épocas de crisis, si familias y empresas temen el futuro, reducen el gasto y ahorran más. Al <b>aumentar el ahorro</b> cae el consumo, baja el PIB, las empresas venden menos y necesitan menos personal; la situación empeora más que si no hubieran actuado “responsablemente”. Y al final <b>el ahorro total no aumenta</b>: en equilibrio S = I<sub>0</sub>, que no ha cambiado. Por eso la recuperación es más lenta.</p>
<div class="tbl"><table><thead><tr><th>Si aumenta…</th><th>Y</th><th>C</th><th>S priv</th><th>SPP</th><th>S nacional</th></tr></thead><tbody>
<tr><td>I<sub>0</sub></td><td>↑</td><td>↑</td><td>↑</td><td>↑</td><td>↑</td></tr><tr><td>G<sub>0</sub> o TR<sub>0</sub></td><td>↑</td><td>↑</td><td>↑</td><td>↓</td><td>=</td></tr><tr><td>t</td><td>↓</td><td>↓</td><td>↓</td><td>↑</td><td>=</td></tr><tr><td>s (↓ c)</td><td>↓</td><td>↓</td><td>↑</td><td>↓</td><td>=</td></tr><tr><td>C<sub>0</sub></td><td>↑</td><td>↑</td><td>↓</td><td>↑</td><td>=</td></tr></tbody></table></div>
<p>Truco: en economía cerrada <b>S<sub>priv</sub> + SPP = I<sub>0</sub></b>. Si el SPP sube, el ahorro privado baja en lo mismo, y al revés.</p>` },

{ t: '9. El presupuesto: SPP, SPP* y presupuesto equilibrado', html: `
<p style="font-family:var(--mono)"><b>SPP = T − G − TR = T<sub>0</sub> + t·Y − G<sub>0</sub> − TR<sub>0</sub></b></p>
<p>Con renta baja el presupuesto es deficitario (la recaudación es menor que el gasto); con renta alta, superavitario.</p>
<ul><li>↑ G: ΔSPP = t·α·ΔG − ΔG = −[(1 − c)(1 − t)/(1 − c(1 − t))]·ΔG &lt; 0. <b>Siempre baja el SPP.</b></li>
<li>↑ TR: ΔSPP = t·c·α·ΔTR − ΔTR = −[(1 − c)/(1 − c(1 − t))]·ΔTR &lt; 0.</li>
<li>↑ t: ΔSPP = (1 − c)·Y<sub>0</sub>/(1 − c(1 − t'))·Δt &gt; 0.</li></ul>
<p>Una política <b>expansiva</b> siempre empeora el SPP, aunque el aumento de renta compensa una parte con más recaudación; una <b>contractiva</b> siempre lo mejora.</p>
<h4>Superávit presupuestario de pleno empleo</h4>
<p>El SPP no es buen indicador de la dirección de la política fiscal: cambia solo con el ciclo. Por eso se usa:</p>
<p style="font-family:var(--mono)"><b>SPP* = T<sub>0</sub> + t·Y* − G<sub>0</sub> − TR<sub>0</sub></b> (con la renta de pleno empleo)</p>
<p>No depende del ciclo: una política expansiva lo reduce y una contractiva lo aumenta. Ninguna acción del sector privado (C<sub>0</sub>, c, I<sub>0</sub>) lo modifica.</p>
<h4>Multiplicador del presupuesto equilibrado</h4>
<p>Si la recaudación aumenta en la misma cuantía que el gasto público (ΔT = ΔG): <b>ΔY = ΔG</b> (multiplicador = 1) y <b>ΔSPP = 0</b>.</p>` },
],

esquema: {
intro: `<p>Los problemas siempre siguen la misma receta: <b>A<sub>0</sub> → α → Y → T → Yd → C → S → SPP</b>, y comprobar S + SPP = I<sub>0</sub>. Después, “¿qué pasa si…?” o “¿cuánto hay que cambiar G, TR o t para conseguir…?”.</p>`,
registros: ['Equilibrio sin sector público', 'Equilibrio con sector público', 'Multiplicadores de G, TR, T0 y t', 'SPP, SPP* y presupuesto equilibrado', 'Despejar un instrumento para un objetivo', 'Paradoja del ahorro'],
casos: [
{ k: 'A', t: 'La receta del equilibrio',
  mapa: `<div class="chain"><span class="nd">A<sub>0</sub> = C<sub>0</sub> + I<sub>0</sub> + G<sub>0</sub> + c(TR<sub>0</sub> − T<sub>0</sub>)</span><span class="ar">× α</span><span class="nd k">Y</span></div>
<div class="eq"><span class="box">α = 1 / [1 − c(1 − t)]</span> <span class="nt">sin sector público: α = 1/(1 − c) = 1/s</span></div>
<div class="chain"><span class="nd k">Y</span><span class="ar">T = T<sub>0</sub> + tY</span><span class="nd">T</span><span class="ar">Yd = Y + TR − T</span><span class="nd">Yd</span><span class="ar">C<sub>0</sub> + c·Yd</span><span class="nd">C</span><span class="ar">Yd − C</span><span class="nd">S<sub>p</sub></span></div>
<div class="chain"><span class="nd">SPP = T − G − TR</span><span class="ar">comprueba</span><span class="nd k">S<sub>p</sub> + SPP = I<sub>0</sub></span></div>`,
  pasos: ['A0 = C0 + I0 + G0 + c·TR0 − c·T0.', 'α = 1/[1 − c(1 − t)].', 'Y = α · A0.', 'T = T0 + t·Y → Yd = Y + TR − T → C = C0 + c·Yd → Sp = Yd − C.', 'SPP = T − G − TR → comprueba Sp + SPP = I0.'],
  ejemplo: 'Boletín, problema 1: C = 15 + 0,85Yd, I0 = 75, G0 = 200, TR = 50, T = 5 + 0,22Y → A0 = 328,25; α = 2,967; Y = 974,04; T = 219,29; Yd = 804,75; C = 699,04; S = 105,71; SPP = −30,71 → 105,71 − 30,71 = 75 = I0 ✓.' },
{ k: 'B', t: 'Multiplicadores de la política fiscal',
  mapa: `<div class="mgrid"><div><div class="eq">ΔG<sub>0</sub>, ΔI<sub>0</sub>, ΔC<sub>0</sub> ⟹ <span class="hl">ΔY = α·ΔA</span></div><div class="sm">desplaza la DA en paralelo</div></div>
<div><div class="eq">ΔTR<sub>0</sub> ⟹ <span class="hl">ΔY = c·α·ΔTR</span></div><div class="sm">menos que G: parte se ahorra</div></div>
<div><div class="eq">ΔT<sub>0</sub> ⟹ <span class="hl">ΔY = −c·α·ΔT<sub>0</sub></span></div></div>
<div><div class="eq">Δt ⟹ cambia α: <span class="hl">Y' = α'·A<sub>0</sub></span></div><div class="sm">gira la DA (pendiente c(1 − t))</div></div></div>
<div class="eq">Presupuesto equilibrado: ΔG = ΔT recaudada ⟹ ΔY = ΔG, ΔSPP = 0</div>`,
  formulas: [['Gasto', 'ΔY = α · ΔG'], ['Transferencias', 'ΔY = c · α · ΔTR'], ['Impuesto autónomo', 'ΔY = −c · α · ΔT0'], ['Tipo impositivo', 'Y′ = A0 / [1 − c(1 − t′)]']] },
{ k: 'C', t: 'Presupuesto y SPP*',
  mapa: `<div class="eq"><span class="box">SPP = T<sub>0</sub> + t·Y − G<sub>0</sub> − TR<sub>0</sub></span> <span class="nt">Y baja → déficit · Y alta → superávit</span></div>
<div class="eq">ΔG → ΔSPP = t·ΔY − ΔG = −(1 − tα)·ΔG &lt; 0</div>
<div class="eq">ΔTR → ΔSPP = t·ΔY − ΔTR = −(1 − tcα)·ΔTR &lt; 0</div>
<div class="eq">↑ t → SPP ↑</div>
<div class="eq"><span class="box">SPP* = T<sub>0</sub> + t·Y<sub>PE</sub> − G<sub>0</sub> − TR<sub>0</sub></span> <span class="nt">no depende del ciclo ni del sector privado</span></div>` },
{ k: 'D', t: 'Despejar el instrumento para un objetivo',
  pasos: ['Escribe la variación de la variable objetivo en función del instrumento.', '“Que Y no cambie” tras ΔI0: ΔG = −ΔI0, o ΔTR = −ΔI0/c, o un nuevo t con Y = A0/[1 − c(1 − t)].', '“Que el SPP no cambie”: ΔSPP = t·ΔY − ΔG = 0 con ΔY = α(ΔI0 + ΔG) → despeja ΔG.', '“Y sube un x %”: Y objetivo = Y0(1 + x). Con t: α = Yobj/A0 → t. Con TR: ΔA0 = ΔY/α → ΔTR = ΔA0/c.', 'Renta de pleno empleo: YPE = α′ · A0 → despeja t; después calcula SPP*.'],
  ejemplo: 'PoliMacro base (c = 0,75, t = 0,2, A0 = 330): para que Y suba un 5 % (866,25), t = 0,1746 o TR + 22. Las dos dejan SPP = 21,25: con c, C0, I0 y G fijos, SPP = 310 − Y/3.' },
{ k: 'E', t: 'Paradoja del ahorro y ahorro nacional',
  mapa: `<div class="chain"><span class="nd">↑ s (↓ c)</span><span class="ar">↓ consumo</span><span class="nd">↓ DA</span><span class="ar">× α</span><span class="nd">↓ Y</span><span class="ar">S = I<sub>0</sub></span><span class="nd k">S total =</span></div>
<div class="eq"><span class="hl">S<sub>p</sub> + SPP = I<sub>0</sub></span> <span class="nt">el ahorro nacional solo cambia si cambia la inversión autónoma</span></div>` },
],
claves: ['En equilibrio, Sp + SPP = I0 siempre: ninguna medida fiscal cambia el ahorro nacional.', 'G multiplica más que TR (α frente a c·α).', 'Un aumento de t reduce α y aumenta el SPP; también hace la DA menos inclinada.', 'Los estabilizadores automáticos reducen el multiplicador; no sirven para medir la política fiscal.', 'SPP* solo lo cambia la política fiscal.'],
},

test: [
{ q: 'El sector privado aumenta el consumo autónomo (C0) y reduce la inversión autónoma (I0) en la misma cuantía:', o: ['No cambian ni la renta ni la inversión.', 'No se modifica el SPP, pero disminuye el ahorro privado.', 'Aumenta el multiplicador del gasto.', 'La producción, el consumo y el ahorro privado no cambian.'], a: 1, e: 'A0 no cambia → Y y SPP iguales. Como S = I0 y la inversión baja, el ahorro privado baja.', f: 'Boletín T3 · cuestión 1', k: 'caso' },
{ q: 'Ante una caída continuada de I0, el gobierno quiere que no cambie el ahorro nacional:', o: ['Puede aumentar las transferencias para subir el ahorro privado y el SPP.', 'Puede bajar el tipo impositivo para subir el ahorro privado y, por tanto, el nacional.', 'No dispone de ninguna política que le permita alcanzar este objetivo.', 'Si las familias consumieran más y hubiera políticas expansivas, se mantendría.'], a: 2, e: 'En equilibrio S nacional = I0: si cae I0, cae el ahorro nacional hagas lo que hagas.', f: 'Boletín T3 · cuestión 2', k: 'caso' },
{ q: 'Indique la afirmación correcta:', o: ['Si el sector público sube t y G un 10 %, el SPP no cambia y la producción sube un 10 %.', 'Un aumento de la propensión al ahorro disminuye la producción y el SPP de pleno empleo.', 'Los estabilizadores automáticos son buenos indicadores de la política fiscal.', 'Ninguna acción del sector privado podría modificar a corto plazo el SPP de pleno empleo.'], a: 3, e: 'SPP* = T0 + tY* − G0 − TR0: solo lo cambian las decisiones fiscales.', f: 'Boletín T3 · cuestión 3', k: 'caso' },
{ q: 'Si en una economía ha aumentado el SPP:', o: ['Necesariamente el gobierno ha hecho políticas contractivas.', 'Puede deberse a una disminución de la propensión marginal a ahorrar de las familias.', 'Podría ocurrir si sube TR y baja G en la misma cuantía.', 'Todas son correctas.'], a: 1, e: '↓ s → ↑ c → ↑ Y → ↑ recaudación → ↑ SPP. En c: ΔA0 = cΔTR − ΔG < 0 → Y baja y el SPP baja.', f: 'Boletín T3 · cuestión 4', k: 'caso' },
{ q: 'Ante un aumento de la propensión marginal a ahorrar:', o: ['Disminuyen la renta y el consumo y aumenta el ahorro nacional.', 'Disminuyen el consumo privado, la renta y el SPP.', 'Aumenta el ahorro privado y el SPP no cambia.', 'Ninguna es correcta.'], a: 1, e: 'Paradoja del ahorro: Y ↓, C ↓, T ↓ → SPP ↓; el ahorro nacional sigue = I0.', f: 'Boletín T3 · cuestión 5', k: 'caso' },
{ q: 'Se comparan un aumento de G y un aumento de I0 de la misma cuantía:', o: ['El ahorro nacional sube más si aumenta la inversión autónoma.', 'El déficit aumenta con G y se reduce con la inversión autónoma.', 'El aumento de la renta y del consumo es idéntico en los dos casos.', 'Todas son correctas.'], a: 3, e: 'Mismo ΔA0 → mismo ΔY y ΔC. Con I0 sube S = I0 y mejora el SPP; con G el SPP empeora.', f: 'Boletín T3 · cuestión 6', k: 'caso' },
{ q: 'Los estabilizadores automáticos:', o: ['Pueden reducir el impacto sobre la renta de equilibrio de las políticas fiscales.', 'Aumentan los efectos de los cambios en los hábitos de consumo.', 'Los usa el gobierno para la balanza de pagos.', 'Son medidas fiscales discrecionales.'], a: 0, e: 'Reducen el multiplicador, también el de la política fiscal.', f: 'Boletín T3 · cuestión 7', k: 'teoria' },
{ q: 'Sin sector público, si los hogares reducen su propensión a ahorrar:', o: ['Disminuyen la renta, la inversión y el ahorro.', 'Disminuyen la renta y la inversión y aumenta el ahorro.', 'Aumentan la renta y la inversión y disminuye el ahorro.', 'Aumentan la renta y el consumo, sin variación del ahorro.'], a: 3, e: 'La inversión es autónoma y S = I0: el ahorro no cambia.', f: 'Boletín T3 · cuestión 8', k: 'caso' },
{ q: 'Señale la correcta:', o: ['Un aumento de c junto con una reducción de C0 no modifica el ahorro nacional en el equilibrio final.', 'Un cambio de I0 no afecta al ahorro nacional final.', 'Un aumento de t aumenta el SPP y por tanto el ahorro nacional.', 'Ninguna.'], a: 0, e: 'Ahorro nacional = I0: solo lo cambia la inversión autónoma.', f: 'Boletín T3 · cuestión 9', k: 'caso' },
{ q: 'A partir del equilibrio sube el tipo impositivo. En el nuevo equilibrio:', o: ['Han disminuido la renta, el SPP y el ahorro privado.', 'Han disminuido la Yd, el consumo y el ahorro nacional.', 'Han disminuido la Yd y el consumo, y el ahorro nacional no cambia.', 'El ahorro privado y el SPP no cambian.'], a: 2, e: 'Sube el SPP, baja el ahorro privado y el total sigue = I0.', f: 'Boletín T3 · cuestión 10', k: 'caso' },
{ q: 'Aumenta el gasto público y se reduce la propensión marginal al ahorro:', o: ['Disminuyen el ahorro privado y el SPP.', 'El ahorro nacional depende de la magnitud de los cambios.', 'Aumentan la producción, el consumo y el ahorro nacional.', 'Aumentan la renta disponible, el consumo y la producción.'], a: 3, e: 'Las dos medidas son expansivas. El ahorro nacional sigue = I0.', f: 'Boletín T3 · cuestión 11', k: 'caso' },
{ q: 'El gasto público aumenta en 100 u.m.:', o: ['Si a la vez la recaudación impositiva sube lo mismo, la renta aumenta 100 u.m.', 'Si a la vez las transferencias suben lo mismo, la renta no cambia.', 'Si a la vez sube la tasa impositiva “en la misma cantidad”, la renta no aumenta.', 'Si a la vez la inversión sube 100 u.m., la renta aumenta exactamente 100 u.m.'], a: 0, e: 'Multiplicador del presupuesto equilibrado = 1. En d la renta aumentaría α·200.', f: 'Boletín T3 · cuestión 12 (opción d adaptada)', k: 'caso' },
{ q: 'Cae la inversión autónoma y el gobierno quiere que la renta no cambie:', o: ['Reducir G e impuestos en la misma cuantía mantiene la renta y no aumenta el déficit.', 'Reducir el tipo impositivo mantiene la renta y no aumenta el déficit.', 'Aumentar el gasto público puede mantener la renta, aunque aumente el déficit.', 'No hace falta nada: el ajuste devuelve la renta a su nivel.'], a: 2, e: 'ΔG = −ΔI0. Cualquier política expansiva empeora el SPP.', f: 'Boletín T3 · cuestión 13', k: 'caso' },
{ q: 'El multiplicador del gasto con impuesto proporcional es…', o: ['1/(1 − c)', '1/[1 − c(1 − t)]', 'c/[1 − c(1 − t)]', '1/(1 − t)'], a: 1, e: 'El impuesto reduce la pendiente de la DA a c(1 − t).', f: 'Diapositivas T3', k: 'formula' },
{ q: 'El efecto de un aumento de las transferencias sobre la renta es…', o: ['ΔY = α·ΔTR', 'ΔY = c·α·ΔTR', 'ΔY = −c·α·ΔTR', 'ΔY = ΔTR'], a: 1, e: 'Solo la parte consumida (c·ΔTR) aumenta la DA.', f: 'Diapositivas T3', k: 'formula' },
{ q: 'La demanda autónoma con sector público es…', o: ['C0 + I0 + G0', 'C0 + I0 + G0 + c·TR0 − c·T0', 'C0 + I0 + G0 + TR0 − T0', 'c·(C0 + I0 + G0)'], a: 1, e: 'TR0 y T0 actúan a través del consumo.', f: 'Diapositivas T3', k: 'formula' },
{ q: 'El punto de nivelación de la función de consumo está en…', o: ['Yd = C0', 'Yd = C0/s', 'Yd = s/C0', 'Yd = c·C0'], a: 1, e: 'S = −C0 + s·Yd = 0.', f: 'Diapositivas T3', k: 'formula' },
{ q: 'El superávit presupuestario de pleno empleo es…', o: ['T0 + tY − G0 − TR0', 'T0 + tY* − G0 − TR0', 'tY* − G0', 'T − G'], a: 1, e: 'Con la renta de pleno empleo Y*.', f: 'Diapositivas T3', k: 'formula' },
{ q: 'Con c = 0,8 y sin sector público, ¿cuánto sube Y si I0 sube 1.000?', o: ['800', '1.000', '5.000', '4.000'], a: 2, e: 'α = 1/0,2 = 5.', f: 'Diapositivas T3', k: 'calculo' },
{ q: 'Con c = 0,75 y t = 0,2, el multiplicador del gasto es…', o: ['4', '2,5', '1,25', '3,2'], a: 1, e: '1/(1 − 0,75·0,8) = 1/0,4.', f: 'PoliMacro 2 (situación base)', k: 'calculo' },
{ q: 'Una bajada del tipo impositivo t en el diagrama keynesiano:', o: ['Desplaza la DA en paralelo hacia arriba', 'Hace girar la DA y la vuelve más inclinada', 'No afecta a la DA', 'Desplaza la recta de 45°'], a: 1, e: 'Cambia la pendiente c(1 − t).', f: 'Diapositivas T3', k: 'caso' },
{ q: 'En el modelo, las prestaciones por desempleo:', o: ['Aumentan el multiplicador', 'Son un estabilizador automático que reduce el multiplicador', 'Son inversión pública', 'No afectan a la DA'], a: 1, e: 'Los parados siguen consumiendo: la DA cae menos.', f: 'Diapositivas T3', k: 'teoria' },
{ q: 'Se producen 500 y la DA planeada es 400:', o: ['Es equilibrio porque la DA realizada es 500', 'Hay 100 de existencias no deseadas y la producción bajará hasta 400', 'La producción subirá', 'Los precios subirán'], a: 1, e: 'La acumulación no planeada de existencias lleva a reducir la producción.', f: 'Diapositivas T3', k: 'caso' },
{ q: 'Sube G en 20 y bajan las TR en 20 (c = 0,75, α = 2,5):', o: ['La renta no cambia', 'La renta sube 12,5', 'La renta sube 50', 'La renta baja'], a: 1, e: 'ΔA0 = 20 − 0,75·20 = 5 → ΔY = 12,5.', f: 'Práctica PoliMacro 5', k: 'calculo' },
{ q: 'Las familias consumen más de forma autónoma (↑ C0). ¿Qué pasa con el ahorro privado?', o: ['Sube', 'Baja, aunque suba la renta', 'No cambia', 'Sube el ahorro nacional'], a: 1, e: 'Sp + SPP = I0: el SPP sube por la recaudación, así que el Sp baja en lo mismo.', f: 'Práctica PoliMacro 4', k: 'caso' },
],

ejercicios: [
{ id: 'm3e1', t: 'Equilibrio con sector público', f: 'Boletín T3 · problema 1',
  enun: `<p>C = 15 + 0,85·Yd · I<sub>0</sub> = 75 · G<sub>0</sub> = 200 · TR = 50 · T = 5 + 0,22·Y</p><p>Calcula el equilibrio y comprueba la identidad ahorro-inversión. Después analiza un aumento de G y de TR de 10 u.m.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'a) Demanda autónoma, multiplicador y renta', campos: [{ l: 'A0', v: 328.25, fx: 'C0 + I0 + G0 + c·TR0 − c·T0' }, { l: 'α', v: 2.9674, tol: 0.005, fx: '1 / [1 − c(1 − t)]' }, { l: 'Y', v: 974.04, fx: 'α · A0' }],
      sol: ['A0 = 15 + 75 + 200 + 0,85·50 − 0,85·5 = 290 + 42,5 − 4,25 = <b>328,25</b>.', 'c(1 − t) = 0,85 · 0,78 = 0,663 → α = 1/0,337 = <b>2,967</b>.', 'Y = 2,967 · 328,25 = <b>974,04</b>.'] },
    { tipo: 'casillas', c: 'b) T, Yd, C, S y SPP', campos: [{ l: 'T', v: 219.29, fx: 'T0 + t·Y' }, { l: 'Yd', v: 804.75, fx: 'Y + TR − T' }, { l: 'C', v: 699.04, fx: 'C0 + c·Yd' }, { l: 'Sp', v: 105.71, fx: 'Yd − C' }, { l: 'SPP', v: -30.71, fx: 'T − G − TR' }],
      sol: ['T = 5 + 0,22 · 974,04 = <b>219,29</b>.', 'Yd = 974,04 + 50 − 219,29 = <b>804,75</b>.', 'C = 15 + 0,85 · 804,75 = <b>699,04</b>; Sp = 804,75 − 699,04 = <b>105,71</b>.', 'SPP = 219,29 − 200 − 50 = <b>−30,71</b> (déficit).', 'Sp + SPP = 105,71 − 30,71 = 75 = I0 ✓.'] },
    { tipo: 'casillas', c: 'c) ΔG = +10 y, por separado, ΔTR = +10', campos: [{ l: 'ΔY por ΔG', v: 29.67, fx: 'α · ΔG' }, { l: 'ΔSPP por ΔG', v: -3.47, fx: 't·ΔY − ΔG' }, { l: 'ΔY por ΔTR', v: 25.22, fx: 'c · α · ΔTR' }, { l: 'ΔSPP por ΔTR', v: -4.45, fx: 't·ΔY − ΔTR' }],
      sol: ['ΔG: ΔY = 2,967 · 10 = <b>29,67</b> → ΔSPP = 0,22 · 29,67 − 10 = <b>−3,47</b>.', 'ΔTR: ΔY = 0,85 · 2,967 · 10 = <b>25,22</b> → ΔSPP = 0,22 · 25,22 − 10 = <b>−4,45</b>.', 'Con la misma cuantía, G sube más la renta y empeora menos el SPP que las transferencias.'] },
    { tipo: 'puzle', c: 'Repaso: demanda autónoma', lhs: 'A0', sol: [['+', 'C0'], ['+', 'I0'], ['+', 'G0'], ['+', 'c·TR0'], ['−', 'c·T0']] },
  ] },
{ id: 'm3e2', t: 'Situación base de PoliMacro 2', f: 'Prácticas PoliMacro · situación base',
  enun: `<p>c = 0,75 · t = 0,20 · C<sub>0</sub> = 30 · T<sub>0</sub> = 80 · TR<sub>0</sub> = 40 · I<sub>0</sub> = 160 · G<sub>0</sub> = 170</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Equilibrio inicial', campos: [{ l: 'α', v: 2.5, fx: '1 / [1 − 0,75(1 − 0,2)]' }, { l: 'A0', v: 330, fx: 'C0 − c·T0 + c·TR0 + I0 + G0' }, { l: 'Y', v: 825 }, { l: 'Yd', v: 620 }, { l: 'C', v: 495 }, { l: 'T', v: 245 }, { l: 'SPP', v: 35 }, { l: 'Sp', v: 125 }],
      sol: ['α = 1/(1 − 0,6) = <b>2,5</b>.', 'A0 = 30 − 60 + 30 + 160 + 170 = <b>330</b>.', 'Y = 2,5 · 330 = <b>825</b>; T = 80 + 0,2 · 825 = <b>245</b>.', 'Yd = 825 + 40 − 245 = <b>620</b>; C = 30 + 0,75 · 620 = <b>495</b>; Sp = <b>125</b>.', 'SPP = 245 − 170 − 40 = <b>35</b> → S = 125 + 35 = 160 = I0 ✓.'] },
  ] },
{ id: 'm3e3', t: 'Consumo autónomo frente a inversión autónoma', f: 'Práctica PoliMacro 4',
  enun: `<p>Desde la situación base (Y = 825, Yd = 620, C = 495, Sp = 125, SPP = 35, S = 160): 1) C<sub>0</sub> sube 10; 2) I<sub>0</sub> sube 10.</p>`,
  pasos: [
    { tipo: 'casillas', c: '1) C0 + 10', campos: [{ l: 'Y', v: 850, fx: '825 + α·10' }, { l: 'Yd', v: 640 }, { l: 'C', v: 520 }, { l: 'Sp', v: 120 }, { l: 'SPP', v: 40 }, { l: 'S total', v: 160 }],
      sol: ['ΔY = 2,5 · 10 = 25 → Y = <b>850</b>; T = 250; Yd = 850 + 40 − 250 = <b>640</b>.', 'C = 40 + 0,75 · 640 = <b>520</b> (+10 autónomo y +15 inducido).', 'Sp = 640 − 520 = <b>120</b> (−5); SPP = 250 − 210 = <b>40</b> (+5).', 'S = 120 + 40 = <b>160</b> = I0: lo que pierde el ahorro privado lo gana el público.'] },
    { tipo: 'casillas', c: '2) I0 + 10', campos: [{ l: 'Y', v: 850 }, { l: 'C', v: 510 }, { l: 'Sp', v: 130 }, { l: 'SPP', v: 40 }, { l: 'S total', v: 170 }],
      sol: ['Y, Yd, T y SPP igual que en 1): Y = <b>850</b>, SPP = <b>40</b>.', 'C = 30 + 0,75 · 640 = <b>510</b> (solo el inducido).', 'Sp = 640 − 510 = <b>130</b> (+5); S = 130 + 40 = <b>170</b> = nueva I0.'] },
    { tipo: 'eleccion', c: '3) Diferencias', q: '¿Por qué el ahorro total no cambia con C0 y sí con I0?', o: ['Porque el multiplicador es distinto.', 'Porque en equilibrio S = I0: si la inversión no cambia, el ahorro total tampoco.', 'Porque con C0 baja la renta.', 'Porque el SPP baja con I0.'], a: 1, e: 'Es la paradoja del ahorro al revés: decidir ahorrar menos sube la renta pero no reduce el ahorro total. En el gráfico S = I, el ↑ C0 baja la recta S y el ↑ I0 sube la recta I.' },
  ] },
{ id: 'm3e4', t: 'Sube c y el gobierno limita el crecimiento con TR', f: 'Práctica PoliMacro 5 · ejercicio 1',
  enun: `<p>Desde la base, la propensión marginal a consumir sube a 0,82. El gobierno quiere que la renta solo suba un 10 % reduciendo las transferencias.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'a) Efecto de la subida de c', campos: [{ l: 'α′', v: 2.907, tol: 0.005, fx: '1 / [1 − 0,82 · 0,8]' }, { l: 'Y (solo c)', v: 951.16, fx: 'α′ · (30 − 0,82·80 + 0,82·40 + 160 + 170)' }],
      sol: ['α′ = 1/0,344 = <b>2,907</b>.', 'A0 = 30 − 65,6 + 32,8 + 330 = 327,2 → Y = <b>951,16</b> (+15,3 %), por encima del objetivo.'] },
    { tipo: 'casillas', c: 'b) Transferencias que dejan Y en 907,5', campos: [{ l: 'Y objetivo', v: 907.5, fx: '825 × 1,10' }, { l: 'TR', v: 21.68, fx: '907,5 = (294,4 + 0,82·TR) / 0,344' }, { l: 'SPP', v: 69.82 }, { l: 'Sp', v: 90.18 }],
      sol: ['A0 = 30 − 0,82·80 + 0,82·TR + 160 + 170 = 294,4 + 0,82·TR.', '907,5 · 0,344 = 312,18 = 294,4 + 0,82·TR → <b>TR = 21,68</b> (bajan 18,32).', 'T = 80 + 0,2 · 907,5 = 261,5 → SPP = 261,5 − 170 − 21,68 = <b>69,82</b>.', 'Yd = 907,5 + 21,68 − 261,5 = 667,68; C = 577,5; Sp = <b>90,18</b> → S = 160 = I0 ✓.'] },
  ] },
{ id: 'm3e5', t: 'G sube 20 y TR baja 20', f: 'Práctica PoliMacro 5 · ejercicio 2',
  enun: `<p>Desde la base (c = 0,75, t = 0,2, A<sub>0</sub> = 330), G<sub>0</sub> pasa a 190 y TR<sub>0</sub> a 20.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'a) Renta y SPP', campos: [{ l: 'ΔA0', v: 5, fx: 'ΔG + c·ΔTR' }, { l: 'Y', v: 837.5 }, { l: 'SPP', v: 37.5, fx: 'T − G − TR' }],
      sol: ['ΔA0 = 20 − 0,75 · 20 = <b>5</b> → ΔY = 2,5 · 5 = 12,5 → Y = <b>837,5</b>.', 'El Estado gasta lo mismo en total, pero G entra íntegro en la DA y la bajada de TR solo resta 15.', 'T = 80 + 0,2·837,5 = 247,5 → SPP = 247,5 − 190 − 20 = <b>37,5</b>.'] },
    { tipo: 'casillas', c: 'b) Tipo impositivo que anula el efecto sobre la renta', campos: [{ l: 't', v: 0.2081, tol: 0.0005, fx: '825 = 335 / [1 − 0,75(1 − t)]' }],
      sol: ['1 − 0,75(1 − t) = 335/825 = 0,40606.', '0,75(1 − t) = 0,59394 → 1 − t = 0,79192 → <b>t = 0,2081</b> (+0,81 puntos).'] },
  ] },
{ id: 'm3e6', t: 'Sube la inversión y el SPP debe quedarse igual', f: 'Práctica PoliMacro 5 · ejercicio 3',
  enun: `<p>Desde la base, la inversión autónoma sube 16 (I<sub>0</sub> = 176).</p>`,
  pasos: [
    { tipo: 'casillas', c: 'a) Renta y SPP', campos: [{ l: 'Y', v: 865 }, { l: 'SPP', v: 43 }, { l: 'S total', v: 176 }],
      sol: ['ΔY = 2,5 · 16 = 40 → Y = <b>865</b>.', 'La recaudación sube 0,2 · 40 = 8 → SPP = <b>43</b> (estabilizador automático).', 'S = Sp + SPP = 133 + 43 = <b>176</b> = I0.'] },
    { tipo: 'casillas', c: 'b) ¿Cuánto G para volver a SPP = 35?', campos: [{ l: 'ΔG', v: 16, fx: 'ΔSPP = 0,2·2,5·(16 + ΔG) − ΔG = 0' }, { l: 'Y final', v: 905 }, { l: 'ΔTR alternativo', v: 12.8, fx: 'ΔSPP = 0,2·2,5·(16 + 0,75ΔTR) − ΔTR = 0' }],
      sol: ['ΔSPP = 0,5(16 + ΔG) − ΔG = 8 − 0,5ΔG = 0 → <b>ΔG = 16</b> → Y = 2,5 · 362 = <b>905</b>.', 'Con TR: 8 + 0,375ΔTR − ΔTR = 0 → <b>ΔTR = 12,8</b> (Y = 889).', 'La medida tiene que ser mayor que 8 porque eleva la renta y vuelve a subir la recaudación.'] },
    { tipo: 'eleccion', c: 'c) Ahorro total', q: '¿Puede alguna medida fiscal mantener el ahorro total en 160?', o: ['Sí, subiendo los impuestos.', 'Sí, bajando G.', 'No: en equilibrio S = I0 = 176; las medidas solo cambian el reparto entre ahorro privado y público.', 'Sí, con transferencias.'], a: 2, e: 'Solo volvería a 160 si la inversión volviera a 160.' },
  ] },
{ id: 'm3e7', t: 'Subir Y un 5 %: ¿t o TR?', f: 'Práctica PoliMacro 6 · ejercicio 1',
  enun: `<p>Desde la base (Y = 825, A<sub>0</sub> = 330, α = 2,5) el gobierno quiere que la renta suba exactamente un 5 %.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Opción A · bajar t', campos: [{ l: 'Y objetivo', v: 866.25 }, { l: 'α necesario', v: 2.625, fx: 'Y objetivo / A0' }, { l: 't', v: 0.1746, tol: 0.0005, fx: '1 − 0,75(1 − t) = 1/α' }],
      sol: ['Y = 825 · 1,05 = <b>866,25</b>.', 'A0 no cambia → α = 866,25/330 = <b>2,625</b>.', '1 − 0,75(1 − t) = 0,38095 → <b>t = 0,1746</b>.'] },
    { tipo: 'casillas', c: 'Opción B · subir TR', campos: [{ l: 'ΔA0', v: 16.5, fx: 'ΔY / α' }, { l: 'ΔTR', v: 22, fx: 'ΔA0 / c' }, { l: 'SPP (A y B)', v: 21.25 }],
      sol: ['ΔA0 = 41,25/2,5 = <b>16,5</b> → ΔTR = 16,5/0,75 = <b>22</b> (TR = 62).', 'SPP = 21,25 en las dos opciones: misma Y y misma Yd (675) → mismo Sp (138,75) → SPP = 160 − 138,75.', 'En A la DA gira; en B se desplaza en paralelo.'] },
  ] },
{ id: 'm3e8', t: 'Cae la inversión: ¿t o G?', f: 'Práctica PoliMacro 6 · ejercicio 2',
  enun: `<p>Desde la base, la inversión autónoma cae 12 (I<sub>0</sub> = 148).</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Sin hacer nada', campos: [{ l: 'Y', v: 795 }, { l: 'SPP', v: 29 }],
      sol: ['A0 = 318 → Y = 2,5 · 318 = <b>795</b> (−30).', 'T = 80 + 0,2·795 = 239 → SPP = <b>29</b>.'] },
    { tipo: 'casillas', c: 'a) Tipo impositivo que neutraliza la caída', campos: [{ l: 't', v: 0.1806, tol: 0.0005, fx: '825 = 318 / [1 − 0,75(1 − t)]' }, { l: 'Yd', v: 636 }, { l: 'Sp', v: 129 }, { l: 'SPP', v: 19 }],
      sol: ['1 − 0,75(1 − t) = 318/825 = 0,38545 → <b>t = 0,1806</b>.', 'T = 80 + 0,1806·825 = 229 → Yd = 825 + 40 − 229 = <b>636</b>; C = 507; Sp = <b>129</b>.', 'SPP = 229 − 170 − 40 = <b>19</b> → S = 148 = I0 ✓.'] },
    { tipo: 'casillas', c: 'b) Con gasto público', campos: [{ l: 'ΔG', v: 12, fx: '−ΔI0' }, { l: 'SPP', v: 23 }],
      sol: ['El multiplicador sigue en 2,5 → basta con sustituir la inversión: <b>ΔG = 12</b> (G = 182).', 'Y = 825, T = 245 → SPP = 245 − 182 − 40 = <b>23</b>.', 'G es más eficiente (SPP −12 frente a −16), pero bajar t deja más renta y ahorro a las familias.'] },
  ] },
{ id: 'm3e9', t: 'El multiplicador ronda a ronda', f: 'Diapositivas T3 · ejemplo del multiplicador',
  enun: `<p>La inversión autónoma sube 1.000 y c = 0,8 (sin sector público). Rellena las rondas del multiplicador.</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Rondas de gasto', cab: ['Periodo', 'Aumento DA/Y', 'Acumulado'], pedir0: true, tol: 0.5, fx: ['', 'anterior × c', 'acumulado anterior + aumento'], dadoK: ['0-1', '0-2'],
      filas: [['1', 1000, 1000], ['2', 800, 1800], ['3', 640, 2440], ['4', 512, 2952], ['5', 409.6, 3361.6], ['Total (∞)', '—', 5000]],
      e: 'ΔY = 1.000 · 1/(1 − 0,8) = 5.000. (En la diapositiva el periodo 5 se redondea a 410.)' },
    { tipo: 'casillas', c: 'Un caso sin sector público', q: 'C = 100 + 0,8·Y e I<sub>0</sub> = 300.', campos: [{ l: 'α', v: 5 }, { l: 'Y', v: 2000, fx: 'A0 / (1 − c)' }, { l: 'S', v: 300, fx: '−C0 + s·Y' }, { l: 'Punto de nivelación', v: 500, fx: 'C0 / s' }],
      sol: ['A0 = 100 + 300 = 400; α = 1/0,2 = <b>5</b> → Y = <b>2.000</b>.', 'S = −100 + 0,2 · 2.000 = <b>300</b> = I0 ✓.', 'Nivelación: S = 0 → Y = 100/0,2 = <b>500</b>.'] },
  ] },
{ id: 'm3e10', t: 'Fórmulas del modelo renta-gasto (puzle)', f: 'Esquema T3',
  enun: `<p>Construye cada expresión con su signo.</p>`,
  pasos: [
    { tipo: 'puzle', c: 'Renta disponible', lhs: 'Yd', sol: [['+', 'Y'], ['+', 'TR'], ['−', 'T']] },
    { tipo: 'puzle', c: 'Ahorro privado', lhs: 'Sp', sol: [['+', 'Yd'], ['−', 'C']] },
    { tipo: 'puzle', c: 'Saldo presupuestario', lhs: 'SPP', sol: [['+', 'T'], ['−', 'G'], ['−', 'TR']] },
    { tipo: 'puzle', c: 'SPP de pleno empleo', lhs: 'SPP*', sol: [['+', 'T0'], ['+', 't·Y*'], ['−', 'G0'], ['−', 'TR0']] },
    { tipo: 'puzle', c: 'Equilibrio ahorro-inversión (cerrada)', lhs: 'I0', sol: [['+', 'Sp'], ['+', 'SPP']] },
    { tipo: 'eleccion', c: 'Multiplicador', q: '¿Cuál es el multiplicador del gasto con impuesto proporcional?', o: ['1/(1 − c)', '1/[1 − c(1 − t)]', 'c/[1 − c(1 − t)]', '(1 − t)/(1 − c)'], a: 1, e: 'La pendiente de la DA es c(1 − t).' },
  ] },
],
});
