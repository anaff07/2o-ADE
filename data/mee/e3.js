(() => {
const { C, REJ, PV, POB } = MEE;
MEE.temas.push({
n: 3, id: 'e3', listo: true, tex: 'tinta', tol: 0.01,
titulo: 'Distribuciones muestrales',
sub: 'Parámetros y estadísticos, variabilidad muestral, ley de los grandes números, distribución de x̄, error estándar σ/√n y teorema central del límite · H2 · Lab 3',

explicacion: [
{ t: '1. Parámetro y estadístico', html: `
<ul><li><b>Parámetro</b>: número <b>fijo y desconocido</b> que describe la población: µ, σ, p.</li>
<li><b>Estadístico</b>: número calculado con la <b>muestra</b>: x̄, s, p̂. Cambia de una muestra a otra (<b>variabilidad muestral</b>).</li></ul>
<p>Ejemplos (H2, ejercicio 1): “el 16 % de 1.500 encuestados aprueba la política económica” → 16 % es un estadístico (p̂) y el parámetro es la proporción de todos los españoles. “El salario bruto medio en España es 2.087 €” es un parámetro; “los 40 recién titulados cobran de media 1.740 €” es un estadístico.</p>
<p>La <b>distribución muestral</b> de un estadístico es la distribución de sus valores en <b>todas las muestras posibles</b> de tamaño n. En el Lab 3, las 5 muestras de 25 facturas dan medias de 79,23 a 91,87 €: cada muestra da una estimación distinta de µ.</p>` },
{ t: '2. Ley de los grandes números', html: `
<p>Al aumentar el tamaño de la muestra, x̄ se acerca cada vez más a µ (y p̂ a p). Con 50 lanzamientos de una moneda trucada la estimación de p puede estar lejos; con 5.000 más será casi exacta. Dos lanzamientos más pueden empeorar la estimación; miles, casi nunca.</p>` },
{ t: '3. La distribución de la media muestral', html: `
<p style="font-family:var(--mono)">E(x̄) = µ &nbsp;(insesgado) &nbsp;·&nbsp; σ<sub>x̄</sub> = <b>σ/√n</b> &nbsp;(error estándar)</p>
<ul><li>Si la población es <b>Normal</b>: x̄ ~ N(µ, σ/√n) para cualquier n.</li>
<li><b>Teorema central del límite (TCL)</b>: sea cual sea la población (con σ finita), si n es grande (n ≥ 25–30 en la práctica), x̄ ≈ N(µ, σ/√n). Cuanto más asimétrica sea la población, más n hace falta.</li></ul>
<p>Las medias varían <b>mucho menos</b> que los datos individuales: en el Lab 3 la sd de las facturas es unos 21,4 € y la de las medias de 25 facturas, unos 4,3 € (21,4/√25). <b>Multiplicar n por 4 reduce el error estándar a la mitad.</b></p>
<p>Para la suma: ΣXᵢ ≈ N(nµ, σ√n).</p>` },
{ t: '4. Calcular probabilidades de x̄', html: `
<p style="font-family:var(--mono)">P(x̄ &gt; a) = P(Z &gt; (a − µ)/(σ/√n))</p>
<p>En R basta con usar ${C('pnorm()')} con ${C('sd=σ/sqrt(n)')}. Ejemplo (H2, ejercicio 5): entregas con µ = 48 h y σ = 10 h; un cliente toma 25 entregas y obtiene x̄ = 52 h.</p>
<p>${C('pnorm(52, mean=48, sd=10/sqrt(25), lower.tail=F)')} = 0,0228. Es poco probable (2,3 %) si la garantía fuera cierta. Con n = 100 sería P(Z &gt; 4) ≈ 0,00003: aún menos creíble.</p>
<p><b>Tamaño de muestra</b> para que P(x̄ ≥ a) &lt; α si µ es cierta: n &gt; (z<sub>α</sub>·σ/(a − µ))². Con α = 1 %: (2,326·10/4)² = 33,8 → <b>n = 34</b>.</p>` },
{ t: '5. Simular con R (Lab 3)', html: `
<p>${C('rnorm(n, mean, sd)')} genera valores al azar de una Normal (guía 5.1, p. 30). Con ${C('sample500 = rnorm(500, mean=100, sd=5)')} y después ${C('rnorm(10, …)')} se ve que, con muestras pequeñas, los histogramas y QQ-plots parecen menos Normales aunque los datos lo sean.</p>
<p>Con 5 muestras guardadas en columnas m1…m5: ${C('means = c(mean(samples$m1), …)')} y ${C('sd(means)')} ≈ σ/√n.</p>` },
],

esquema: {
intro: `<p>Siempre igual: identifica µ, σ y n → calcula el error estándar σ/√n → tipifica con él → pnorm. Si la población no es Normal, justifica con el TCL (n grande).</p>`,
registros: ['Parámetro o estadístico', 'Error estándar', 'P(x̄ > a)', 'Percentil de x̄', 'Tamaño de muestra'],
casos: [
{ k: 'A', t: 'Distribución de x̄',
  mapa: `<div class="chain"><span class="nd">Población X: µ, σ</span><span class="ar">muestra de n</span><span class="nd k">x̄ ~ N(µ, σ/√n)</span></div>
<div class="eq"><span class="box">σ<sub>x̄</sub> = σ/√n</span> <span class="nt">exacta si X es Normal · aproximada por el TCL si n es grande</span></div>
<div class="eq">n × 4 → error estándar ÷ 2</div>`,
  formulas: [['Error estándar', 'σx̄ = σ / √n'], ['Tipificar', 'z = (x̄ − µ) / (σ/√n)'], ['Suma de n', 'ΣX ~ N(nµ, σ√n)']] },
{ k: 'B', t: 'Probabilidades y percentiles con R',
  mapa: `<div class="eq"><code>pnorm(a, mean=µ, sd=σ/sqrt(n), lower.tail=F)</code> → P(x̄ &gt; a)</div>
<div class="eq"><code>pnorm(b, …) - pnorm(a, …)</code> → P(a &lt; x̄ &lt; b)</div>
<div class="eq"><code>qnorm(0.8, mean=µ, sd=σ/sqrt(n))</code> → percentil 80 de x̄</div>`,
  pasos: ['Define X y su distribución; define x̄ y su distribución muestral.', 'Calcula el error estándar σ/√n.', 'Tipifica (o usa pnorm con sd = σ/√n).', 'Interpreta: si la probabilidad es muy pequeña, el dato no es compatible con µ.'] },
{ k: 'C', t: 'Tamaño de muestra',
  mapa: `<div class="eq"><span class="box">n &gt; (z<sub>α</sub> · σ / (a − µ))²</span> <span class="nt">redondear siempre hacia arriba</span></div>` },
],
claves: ['Parámetro = población (fijo); estadístico = muestra (varía).', 'El error estándar σ/√n es mucho menor que σ.', 'El TCL permite usar la Normal para x̄ con n grande aunque la población no sea Normal.', 'Cuadruplicar n reduce a la mitad la variabilidad de x̄.'],
},

test: [
{ q: '“El 16 % de una muestra de 1.500 españoles aprueba la política económica.” El 16 % es…', o: ['Un parámetro', 'Un estadístico (p̂); el parámetro es la proporción de TODOS los españoles', 'La media poblacional', 'El error estándar'], a: 1, e: 'Se calcula con la muestra.', f: 'H2 · ejercicio 1', k: 'teoria' },
{ q: '¿Qué dice el teorema central del límite?', o: ['Que la población es Normal', 'Que, con n grande, x̄ es aproximadamente Normal sea cual sea la población', 'Que x̄ = µ', 'Que s = σ'], a: 1, e: 'Por eso los procedimientos para medias funcionan con muestras grandes.', f: 'H2', k: 'teoria' },
{ q: 'Si multiplicamos el tamaño de la muestra por 4, el error estándar de x̄…', o: ['Se multiplica por 4', 'Se reduce a la mitad', 'Se reduce a la cuarta parte', 'No cambia'], a: 1, e: 'σ/√(4n) = (σ/√n)/2.', f: 'Esquema de estadística 8.2', k: 'teoria' },
{ q: 'En el Lab 3, ¿sobre qué población se definen la media y la sd de las 5 medias muestrales?', o: ['Sobre las 1.250 facturas', 'Sobre todas las muestras posibles de 25 facturas', 'Sobre las 25 facturas', 'Sobre las 5 muestras'], a: 1, e: 'Es la idea de distribución muestral.', f: 'Lab 3 · ejercicio 3', k: 'teoria' },
{ q: 'Los ingresos de un país son muy asimétricos (µ = 2.000 $, σ = 8.000 $). Con 500 encuestados, ¿se puede usar la Normal para x̄?', o: ['No, porque la población no es Normal', 'Sí, por el TCL: n = 500 es grande, aunque la asimetría pida bastante n', 'Solo si σ < µ', 'No, porque σ > µ'], a: 1, e: 'Con n = 500 el TCL funciona incluso con poblaciones muy asimétricas.', f: 'H2 · ejercicio 7', k: 'teoria' },
{ q: 'Salarios con µ = 1.850 € y σ = 250 €. Un becario dice que la media de 100 empleados es 2.530 €. ¿Es plausible?', o: ['Sí, está dentro de µ ± 2σ', 'No: z = (2.530 − 1.850)/25 = 27,2; es imposible por azar', 'Sí, si los salarios son Normales', 'No se puede saber'], a: 1, e: 'El error estándar es 250/√100 = 25, no 250.', f: 'H2 · ejercicio 3', k: 'calculo' },
{ q: 'µ = 48 h, σ = 10 h, n = 25. ¿P(x̄ ≥ 52)?', o: ['0,0228', '0,3446', '0,0013', '0,1587'], a: 0, e: 'z = (52 − 48)/(10/5) = 2 → P(Z > 2) = 0,0228.', f: 'H2 · ejercicio 5', k: 'calculo' },
{ q: 'P(x̄ > 1.920) con µ = 1.850, σ = 250 y n = 100, en R:', o: [C('pnorm(1920, mean=1850, sd=250/sqrt(100), lower.tail=F)'), C('pnorm(1920, mean=1850, sd=250, lower.tail=F)'), C('qnorm(1920, mean=1850, sd=25)'), C('pnorm(1920, mean=1850, sd=250/100)')], a: 0, e: 'La sd de x̄ es σ/√n. Da 0,0026.', f: 'H2 · ejercicio 3 · guía 5.1', k: 'codigo' },
{ q: 'Generar 500 valores de una N(100; 5):', o: [C('rnorm(500, mean=100, sd=5)'), C('pnorm(500, mean=100, sd=5)'), C('qnorm(500, 100, 5)'), C('rnorm(100, 500, 5)')], a: 0, e: 'rnorm(n, mean, sd).', f: 'Lab 3 · guía 5.1', k: 'codigo' },
{ q: 'Percentil 80 de x̄ si µ = 145, σ = 14 y n = 49:', o: [C('qnorm(0.8, mean=145, sd=14/sqrt(49))'), C('pnorm(0.8, mean=145, sd=2)'), C('qnorm(0.8, mean=145, sd=14)'), C('qnorm(0.2, mean=145, sd=2, lower.tail=T)')], a: 0, e: 'Conoces el % y buscas el valor → qnorm con sd = 14/7 = 2. Da 146,68 min.', f: 'H2 · ejercicio 6', k: 'codigo' },
{ q: 'Quieres saber si es creíble que 100 entregas tengan una media de 52 h si la garantía es de 48 h (σ = 10). ¿Qué haces?', o: ['Calcular P(X > 52) con sd = 10', 'Calcular P(x̄ ≥ 52) con la distribución de x̄, sd = 10/√100', 'Hacer un χ²', 'Un ANOVA'], a: 1, e: 'Se pregunta por una media de 100 entregas, no por una entrega.', f: 'H2 · ejercicio 5', k: 'metodo' },
],

ejercicios: [
{ id: 'e3x1', t: 'Tiempos de entrega en logística', f: 'H2 · ejercicio 5',
  enun: `<p>Una empresa garantiza una entrega media de 48 h; los tiempos individuales tienen σ = 10 h. Un cliente insatisfecho toma 25 entregas y obtiene una media de 52 h.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'a) ¿Es compatible con la garantía?', campos: [{ l: 'Error estándar', v: 2, fx: 'σ / √n' }, { l: 'z', v: 2, fx: '(x̄ − µ) / (σ/√n)' }, { l: 'P(x̄ ≥ 52)', v: 0.0228, tol: 0.0005, fx: 'P(Z ≥ z)' }],
      sol: ['x̄ ~ N(48, 10/√25) = N(48, <b>2</b>) por el TCL (o si los tiempos son Normales).', 'z = (52 − 48)/2 = <b>2</b>.', 'P(x̄ ≥ 52) = P(Z ≥ 2) = <b>0,0228</b>: solo un 2,3 % de las muestras darían una media tan alta si la garantía fuese cierta. Hay motivos para dudar.'] },
    { tipo: 'casillas', c: 'b) Con 100 entregas y c) tamaño de muestra', campos: [{ l: 'z con n = 100', v: 4, fx: '(52 − 48)/(10/√100)' }, { l: 'n mínimo para P < 1 %', v: 34, fx: 'n > (z₀,₀₁ · σ / (52 − 48))²' }],
      sol: ['Con n = 100: error estándar 1 → z = <b>4</b> → P ≈ 0,00003. La conclusión se refuerza.', 'z₀,₀₁ = 2,326 → n &gt; (2,326·10/4)² = 33,8 → <b>n = 34</b>.'] },
    { tipo: 'rcode', c: 'Con R', q: 'Calcula P(x̄ ≥ 52) con n = 25 y con n = 100.', guia: '<code>pnorm(x, mean, sd, lower.tail)</code> (5.1, p. 30), con <code>sd</code> = σ/√n',
      code: ['pnorm(52, mean=48, sd=10/sqrt(25), lower.tail=F)', 'pnorm(52, mean=48, sd=10/sqrt(100), lower.tail=F)'],
      out: '[1] 0.02275013\n[1] 3.167124e-05' },
  ] },
{ id: 'e3x2', t: 'Corredores de maratón', f: 'H2 · ejercicio 6',
  enun: `<p>Los maratonianos de élite terminan en un tiempo medio de 145 min con σ = 14 min. Se toma una muestra aleatoria de 49 carreras; x̄ es el tiempo medio de las 49.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Distribución y probabilidades', campos: [{ l: 'σ de x̄', v: 2, fx: '14 / √49' }, { l: 'P(142 < x̄ < 146)', v: 0.6247, tol: 0.0005, fx: 'P(−1,5 < Z < 0,5)' }, { l: 'Percentil 80 de x̄', v: 146.68, fx: 'µ + z₀,₈₀ · σ/√n' }, { l: 'Mediana de x̄', v: 145 }],
      sol: ['x̄ ≈ N(145, 14/√49) = N(145, <b>2</b>).', 'P(142 &lt; x̄ &lt; 146) = P(−1,5 &lt; Z &lt; 0,5) = 0,6915 − 0,0668 = <b>0,6247</b>.', 'z₀,₈₀ = 0,8416 → 145 + 0,8416·2 = <b>146,68</b> min.', 'Mediana = media = <b>145</b>, porque la Normal es simétrica.'] },
    { tipo: 'rcode', c: 'Con R', q: 'Escribe el código para P(142 < x̄ < 146) y el percentil 80.', guia: '<code>pnorm()</code> y <code>qnorm()</code> (5.1, p. 30); entre a y b: <code>pnorm(b, …) - pnorm(a, …)</code>',
      code: ['pnorm(146, mean=145, sd=14/sqrt(49)) - pnorm(142, mean=145, sd=14/sqrt(49))', 'qnorm(0.8, mean=145, sd=14/sqrt(49))'],
      out: '[1] 0.6246553\n[1] 146.6832' },
  ] },
{ id: 'e3x3', t: 'Rentabilidad de una cartera', f: 'H2 · ejercicio 4',
  enun: `<p>La rentabilidad anual de una cartera tiene media 9 % y desviación típica 28 % (simétrica, con colas algo más pesadas que la Normal). Piensas invertir 45 años.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Rentabilidad media en 45 años', campos: [{ l: 'Error estándar', v: 4.174, tol: 0.005, fx: '28 / √45' }, { l: 'P(x̄ > 15 %)', v: 0.0753, tol: 0.001, fx: 'P(Z > (15 − 9)/4,174)' }, { l: 'P(x̄ < 5 %)', v: 0.169, tol: 0.001, fx: 'P(Z < (5 − 9)/4,174)' }, { l: 'P(x̄ > 15 %) con 10 años', v: 0.249, tol: 0.001, fx: 'P(Z > 6/(28/√10))' }],
      sol: ['Con n = 45 se puede aplicar el TCL: x̄ ≈ N(9, 28/√45) = N(9; <b>4,174</b>).', 'P(x̄ &gt; 15) = P(Z &gt; 1,44) = <b>0,0753</b>.', 'P(x̄ &lt; 5) = P(Z &lt; −0,96) = <b>0,169</b>.', 'Con 10 años el error estándar sube a 8,85 → P = <b>0,249</b>: con horizontes cortos la media es mucho más incierta.'] },
  ] },
],
});
})();
