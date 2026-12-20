(() => {
const { C, REJ, NOREJ, PV, ALFA, POB, CONF } = MEE;
MEE.temas.push({
n: 5, id: 'e5', listo: true, tex: 'croco', tol: 0.01,
titulo: 'Inferencia sobre medias (t) y tests de Wilcoxon',
sub: 'σ desconocida: distribución t de Student, t de una muestra, dos muestras independientes (Welch), datos emparejados, robustez, y las alternativas no paramétricas de Wilcoxon · H5 · Lab 4 · guía de R, apartado 6',

explicacion: [
{ t: '1. Cuando σ es desconocida: la t de Student', html: `
<p>En la práctica σ no se conoce. Se sustituye por s y el error estándar pasa a ser <b>SE = s/√n</b>. El estadístico ya no es Normal sino <b>t de Student con n − 1 grados de libertad</b>:</p>
<p style="font-family:var(--mono)"><b>t = (x̄ − µ₀)/(s/√n) ~ t<sub>n−1</sub></b> &nbsp;·&nbsp; IC: <b>x̄ ± t*<sub>n−1</sub> · s/√n</b></p>
<p>La t es simétrica y centrada en 0 como la Normal, pero con <b>colas más gruesas</b> (más incertidumbre). Al crecer los gl se parece cada vez más a N(0,1): t*<sub>9</sub> = 2,262; t*<sub>29</sub> = 2,045; t*<sub>139</sub> = 1,977 ≈ 1,96.</p>
<p>En R: ${C('qt(0.05/2, df=9, lower.tail=F)')} da t*; ${C('pt(t, df, lower.tail=F)')} da el área de la cola.</p>` },
{ t: '2. Condiciones y robustez', html: `
<p>(1) MAS o experimento aleatorizado; (2) población Normal… pero los procedimientos t son <b>robustos</b>:</p>
<div class="tbl"><table><thead><tr><th>Tamaño</th><th>Se pueden usar si…</th></tr></thead><tbody>
<tr><td>n &lt; 15</td><td>Los datos parecen casi Normales (simétricos, unimodales, sin atípicos).</td></tr>
<tr><td>15 ≤ n &lt; 40</td><td>No hay atípicos ni asimetría fuerte.</td></tr>
<tr><td>n ≥ 40</td><td>Incluso con asimetría clara (TCL).</td></tr></tbody></table></div>
<p>Se comprueba con <b>boxplot</b> y <b>QQ-Normal</b> (${C('qqnorm(x); qqline(x)')}). Los atípicos son el gran problema: si los hay y n es pequeño, se usa <b>Wilcoxon</b>.</p>` },
{ t: '3. Una muestra', html: `
<p>Una variable numérica, un grupo y un valor de referencia µ₀.</p>
<p>R (guía, p. 33): ${C('t.test(x, mu, alt)')} y, si solo quieres el intervalo, ${C('t.test(x, conf.level)$conf.int')}.</p>
<p>Ejemplo de la guía: ${C('t.test(q$time, mu=20, alt="greater")')} → t = 5,6528, df = 253, P = 2,124e-08: el tiempo medio que tardan <b>todos</b> los estudiantes de la UPV en llegar supera significativamente los 20 min. IC 95 %: [24,17 ; 28,62].</p>
<p><b>Ojo</b>: con alt="greater" R da un intervalo unilateral (24,53 ; Inf). Para el IC normal se usa ${C('$conf.int')} sin alt.</p>` },
{ t: '4. Dos muestras independientes', html: `
<p>Dos grupos de individuos <b>distintos</b> (hombres/mujeres, turno de día/noche). Se compara µ₁ − µ₂.</p>
<p style="font-family:var(--mono)">t = (x̄₁ − x̄₂)/√(s₁²/n₁ + s₂²/n₂) &nbsp;·&nbsp; IC: (x̄₁ − x̄₂) ± t*·√(s₁²/n₁ + s₂²/n₂)</p>
<ul><li>R usa la versión de <b>Welch</b> (no supone varianzas iguales), con gl aproximados (p. ej. 224,69).</li>
<li>A mano: gl conservadores = <b>mín(n₁ − 1, n₂ − 1)</b>.</li>
<li>R: ${C('t.test(x, y, mu, alt)')} y ${C('t.test(x, y, conf.level)$conf.int')}. <b>El orden de x e y decide el sentido de H₁</b>: ${C('t.test(sonsite, sremote, alt="greater")')} contrasta µ<sub>on-site</sub> &gt; µ<sub>remote</sub>.</li></ul>
<p>Para separar grupos: ${C('tmales = q$time[q$gender=="male"]')}.</p>` },
{ t: '5. Datos emparejados', html: `
<p>Dos medidas <b>ligadas</b> en cada unidad: antes/después en la misma persona, gemelos, mismo empleado y su jefe… Se trabaja con las <b>diferencias d</b> y el problema pasa a ser de <b>una muestra</b>:</p>
<p style="font-family:var(--mono)">t = (d̄ − 0)/(s<sub>d</sub>/√n), gl = n − 1 &nbsp;·&nbsp; IC: d̄ ± t*·s<sub>d</sub>/√n</p>
<p>R: ${C('t.test(x, y, mu, alt, paired=T)')} — equivale a ${C('t.test(x - y, mu, alt)')}. Ejemplo de la guía: ${C('t.test(new, old, mu=0, alt="two.sided", paired=TRUE)')} → t = 1,704, df = 8, P = 0,1268: no hay evidencia de que el método nuevo cambie el % de palabras aprendidas.</p>
<p><b>Error típico</b>: tratar datos emparejados como dos muestras independientes. Se pierde la ventaja de quitar la variabilidad entre individuos.</p>` },
{ t: '6. Tests de Wilcoxon (no paramétricos)', html: `
<p>No suponen Normalidad: trabajan con <b>rangos</b> (posiciones al ordenar) y comparan <b>distribuciones/medianas</b>. Úsalos con n pequeño y atípicos o asimetría fuerte.</p>
<div class="tbl"><table><thead><tr><th>Diseño</th><th>Paramétrico</th><th>No paramétrico</th></tr></thead><tbody>
<tr><td>Dos muestras independientes</td><td>t de dos muestras</td><td><b>Suma de rangos</b> (Mann-Whitney): ${C('wilcox.test(x, y, mu, alt)')} → W</td></tr>
<tr><td>Datos emparejados</td><td>t emparejada</td><td><b>Rangos con signo</b>: ${C('wilcox.test(x, y, mu, alt, paired=T)')} → V</td></tr></tbody></table></div>
<p>H₀: ambas distribuciones son iguales. Guía: tiempos hombres/mujeres W = 7313,5, P = 0,4687; métodos de vocabulario V = 34,5, P = 0,1723 (misma conclusión que con t). Con empates R avisa: <i>cannot compute exact p-value with ties</i>.</p>` },
],

esquema: {
intro: `<p>Antes de calcular nada, decide el <b>diseño</b>: ¿un grupo, dos grupos independientes o pares? Y luego si la t es segura o hace falta Wilcoxon.</p>`,
registros: ['t de una muestra', 't de dos muestras', 't emparejada', 'Wilcoxon'],
casos: [
{ k: 'A', t: 'Elegir el procedimiento',
  mapa: `<div class="chain"><span class="nd">¿Cuántos grupos?</span><span class="ar">1 + µ₀</span><span class="nd k">t.test(x, mu, alt)</span></div>
<div class="chain"><span class="nd">2 grupos distintos</span><span class="ar">independientes</span><span class="nd k">t.test(x, y, alt)</span><span class="ar">no Normal, n pequeño</span><span class="nd">wilcox.test(x, y, alt)</span></div>
<div class="chain"><span class="nd">Misma unidad, 2 medidas</span><span class="ar">pares</span><span class="nd k">t.test(x, y, alt, paired=T)</span><span class="ar">no Normal</span><span class="nd">wilcox.test(x, y, alt, paired=T)</span></div>` },
{ k: 'B', t: 'Fórmulas t',
  formulas: [['Una muestra', 't = (x̄ − µ₀)/(s/√n), gl = n − 1'], ['IC una muestra', 'x̄ ± t*·s/√n'], ['Dos muestras', 't = (x̄₁ − x̄₂)/√(s₁²/n₁ + s₂²/n₂), gl ≥ mín(n₁, n₂) − 1'], ['IC dos muestras', '(x̄₁ − x̄₂) ± t*·√(s₁²/n₁ + s₂²/n₂)'], ['Emparejados', 't = d̄/(s_d/√n), gl = n − 1'], ['t* en R', 'qt(α/2, df, lower.tail=F)'], ['P en R', 'pt(t, df, lower.tail=F) · ×2 si bilateral']] },
{ k: 'C', t: 'Condiciones',
  mapa: `<div class="eq"><span class="box">n &lt; 15: casi Normal</span> <span class="box">15–40: sin atípicos ni asimetría fuerte</span> <span class="box">≥ 40: vale con asimetría</span></div>
<div class="eq"><span class="nt">boxplot(x) · qqnorm(x); qqline(x)</span></div>` },
],
claves: ['σ desconocida → t con n − 1 gl.', 'Emparejados = una muestra de diferencias.', 'El orden de x e y en t.test() fija el sentido de H₁.', 'Wilcoxon compara distribuciones con rangos; no necesita Normalidad.', 'Con alt="greater" el IC de R es unilateral: para el IC usa $conf.int.'],
},

test: [
{ q: 'Se mide la presión arterial de 20 pacientes antes y después de un fármaco. ¿Qué procedimiento?', o: ['t de dos muestras independientes', 't para datos emparejados sobre las diferencias', 'Contraste z', 'χ² de independencia'], a: 1, e: 'Las dos medidas son de la misma persona: pares.', f: 'H5', k: 'metodo' },
{ q: 'Se comparan los salarios de 70 hombres y 70 mujeres elegidos al azar en una empresa. ¿Qué procedimiento?', o: ['t emparejada', 't de dos muestras independientes', 'ANOVA de dos factores', 'Prueba de una proporción'], a: 1, e: 'Dos grupos de personas distintas.', f: 'Lab 4 · ejercicio 3', k: 'metodo' },
{ q: 'Comparar el dolor de 8 pacientes antes y después de hipnosis; la distribución de las diferencias tiene un atípico claro. ¿Qué método es más seguro?', o: ['t emparejada', 'Wilcoxon de rangos con signo (paired=T)', 'Wilcoxon de suma de rangos', 't de dos muestras'], a: 1, e: 'Pares + n pequeño + atípico → alternativa no paramétrica para pares.', f: 'H5 · ejercicio 8 / guía 6', k: 'metodo' },
{ q: 'Tiempos de proceso en 9 turnos de día y 16 de noche, con asimetría fuerte y un atípico. ¿Método no paramétrico adecuado?', o: ['Wilcoxon de suma de rangos (dos muestras)', 'Wilcoxon de rangos con signo', 'Kruskal-Wallis con 9 grupos', 'Prueba t emparejada'], a: 0, e: 'Dos muestras independientes → suma de rangos (Mann-Whitney).', f: 'H5 · ejercicio 5', k: 'metodo' },
{ q: 'Contrasta si el tiempo medio en llegar a la UPV es mayor de 20 minutos (datos q$time):', o: [C('t.test(q$time, mu=20, alt="greater")'), C('t.test(q$time, mu=20)'), C('t.test(q$time, alt="less", mu=20)'), C('prop.test(q$time, 20, alt="greater")')], a: 0, e: 'Guía, p. 33. Sin alt sería bilateral.', f: 'Guía 6', k: 'codigo' },
{ q: 'IC del 95 % para el tiempo medio de llegada:', o: [C('t.test(q$time, conf.level=0.95)$conf.int'), C('t.test(q$time, mu=20, alt="greater")$conf.int'), C('conf.int(q$time)'), C('mean(q$time) + c(-1,1)*1.96')], a: 0, e: 'Con alt="greater" el intervalo sería unilateral.', f: 'Guía 6', k: 'codigo' },
{ q: 'Compara el tiempo medio de hombres y mujeres (bilateral):', o: [C('t.test(tmales, tfemales, alt="two.sided")'), C('t.test(tmales, tfemales, paired=T)'), C('t.test(tmales - tfemales)'), C('wilcox.test(tmales, tfemales, paired=T)')], a: 0, e: 'Grupos independientes: sin paired.', f: 'Guía 6', k: 'codigo' },
{ q: 'Método nuevo frente al antiguo en los mismos 9 estudiantes:', o: [C('t.test(new, old, mu=0, alt="two.sided", paired=TRUE)'), C('t.test(new, old, alt="two.sided")'), C('t.test(new, mu=old)'), C('wilcox.test(new, old)')], a: 0, e: 'Mismos estudiantes → paired=TRUE.', f: 'Guía 6', k: 'codigo' },
{ q: 'Wilcoxon para datos emparejados (new y old):', o: [C('wilcox.test(new, old, alt="two.sided", paired=TRUE)'), C('wilcox.test(new, old, alt="two.sided")'), C('kruskal.test(new, old)'), C('t.test(new, old, paired=TRUE, wilcox=T)')], a: 0, e: 'Sin paired sería el de suma de rangos.', f: 'Guía 6', k: 'codigo' },
{ q: '¿Contrastar H₁: salario medio presencial > remoto (vectores sonsite y sremote)?', o: [C('t.test(sonsite, sremote, alt="greater")'), C('t.test(sremote, sonsite, alt="greater")'), C('t.test(sonsite, sremote, alt="less")'), C('t.test(sonsite, sremote)')], a: 0, e: 'El primer vector es µ₁: H₁: µ₁ − µ₂ > 0.', f: 'Lab 4 · ejercicio 4', k: 'codigo' },
{ q: 'Frente a la Normal, la distribución t…', o: ['Tiene colas más gruesas, y se parece más a la Normal cuantos más gl', 'Es asimétrica', 'Tiene menos dispersión', 'Solo toma valores positivos'], a: 0, e: 'Por eso t* > z* y los IC t son más anchos.', f: 'H5', k: 'teoria' },
{ q: 'Con n = 12 y un boxplot con un atípico muy alejado, ¿es seguro el t.test?', o: ['Sí, la t es robusta siempre', 'No: con n < 15 los datos deben ser casi Normales y sin atípicos', 'Sí si n > 10', 'Solo si el atípico es positivo'], a: 1, e: 'Robustez: n < 15 exige casi Normalidad.', f: 'H5', k: 'teoria' },
{ q: 'El P-valor de un test t emparejado es 0,1268. ¿Conclusión al 5 %?', o: ['Se rechaza H₀', 'No se rechaza H₀: no hay evidencia de que los métodos difieran en media', 'Los métodos son iguales', 'El método nuevo es peor'], a: 1, e: 'No rechazar no prueba la igualdad.', f: 'Guía 6', k: 'teoria' },
{ q: '¿Qué contrasta exactamente el test de Wilcoxon de suma de rangos?', o: ['Que las medias son iguales', 'Que las dos distribuciones son iguales (H₁: una tiende a dar valores mayores)', 'Que las varianzas son iguales', 'Que los datos son Normales'], a: 1, e: 'Trabaja con rangos: compara distribuciones/medianas.', f: 'Guía 6', k: 'teoria' },
{ q: 'Muestra de 10 EPS: x̄ = 1,853, s = 0,3333. ¿Grados de libertad y t* para un IC del 95 %?', o: ['gl = 9, t* = 2,262', 'gl = 10, t* = 2,228', 'gl = 9, t* = 1,96', 'gl = 9, t* = 1,833'], a: 0, e: 'qt(0.025, 9, lower.tail=F) = 2,262.', f: 'H5 · ejercicio 1', k: 'calculo' },
{ q: 'Dos muestras: x̄₁ − x̄₂ = −2, SE = 3,056. ¿Estadístico t?', o: ['−0,654', '−6,11', '0,654', '−1,53'], a: 0, e: '−2/3,056.', f: 'H5 · ejercicio 6', k: 'calculo' },
],

ejercicios: [
{ id: 'e5x1', t: 'Edad de los CEO', f: 'H5 · ejercicio 3',
  enun: `<p>Edades de los CEO de 30 pequeñas empresas top elegidas al azar:</p>
<pre>age <- c(48, 58, 51, 61, 56, 59, 74, 63, 53, 50,
 59, 60, 60, 57, 46, 55, 63, 57, 47, 55,
 57, 43, 61, 62, 49, 67, 67, 55, 55, 49)</pre>
<p>¿Hay evidencia de que la edad media de <b>todos</b> los CEO de estas empresas supera los 55 años? (α = 5 %)</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'Método', q: '¿Qué procedimiento usas?', o: ['Contraste z con σ = 6,9', 't de una muestra, H₀: µ = 55 · H₁: µ > 55', 't emparejada', 'Wilcoxon de suma de rangos'], a: 1, e: 'Un grupo, una referencia, σ desconocida.' },
    { tipo: 'rcode', c: 'Con R', q: 'Escribe el contraste y el IC del 90 %.', guia: '<code>t.test(x, mu, alt)</code> y <code>t.test(x, conf.level)$conf.int</code> (guía 6, p. 33)',
      code: ['t.test(age, mu=55, alt="greater")', 't.test(age, conf.level=0.90)$conf.int'],
      out: '\tOne Sample t-test\n\ndata:  age\nt = 1.2424, df = 29, p-value = 0.112\nalternative hypothesis: true mean is greater than 55\n95 percent confidence interval:\n 54.42410      Inf\nsample estimates:\nmean of x \n 56.56667 \n\n[1] 54.42410 58.70924\nattr(,"conf.level")\n[1] 0.9',
      concl: 'µ is the mean age of ALL CEOs of top small firms. As the P value (0.112) is greater than 0.05, we do not reject H0. The data do not provide significant evidence that the mean age is over 55 years. We are 90% confident that the mean age is between 54.42 and 58.71 years; the interval contains 55, which is consistent with the test.',
      ck: [NOREJ, PV, ALFA, POB, CONF] },
    { tipo: 'casillas', c: 'A mano', campos: [{ l: 'SE = s/√n (s = 6,907)', v: 1.261, tol: 0.003 }, { l: 't', v: 1.242, tol: 0.005 }, { l: 'gl', v: 29 }],
      sol: ['SE = 6,907/√30 = <b>1,261</b>.', 't = (56,567 − 55)/1,261 = <b>1,242</b>, gl = <b>29</b>.', 'P = P(t₂₉ &gt; 1,242) = 0,112 &gt; 0,05 → no se rechaza H₀.', 'Condiciones: n = 30 (15–40); el boxplot no muestra asimetría fuerte, aunque 74 está algo alejado → t razonable.'] },
  ] },
{ id: 'e5x2', t: 'Turno de día frente a turno de noche', f: 'H5 · ejercicio 5',
  enun: `<p>Horas para procesar 100 kg de coco:</p>
<pre>dhours <- c(1.5, 2.6, 2.8, 3.4, 2.2, 1.1, 2.6, 0.9, 3.3)
nhours <- c(2.7, 3.8, 3.4, 2.3, 4.1, 3.2, 2.4, 3.8, 4.1,
 3.2, 3.3, 3.8, 2.8, 3.4, 5.0, 3.4)</pre>
<p>¿Hay diferencia significativa en el tiempo medio entre turnos (5 %)? IC del 95 % para µ<sub>D</sub> − µ<sub>N</sub>.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'Diseño', q: '¿Son pares o muestras independientes?', o: ['Pares: cada periodo de día con uno de noche', 'Independientes: periodos distintos, y además n₁ ≠ n₂', 'No se puede saber', 'Es un diseño de bloques'], a: 1, e: 'Con 9 y 16 no puede haber pares.' },
    { tipo: 'rcode', c: 'Con R', q: 'Contraste bilateral e IC del 95 % para µD − µN.', guia: '<code>t.test(x, y, mu, alt)</code> y <code>t.test(x, y, conf.level)$conf.int</code> (guía 6, p. 34)',
      code: ['t.test(dhours, nhours, alt="two.sided")', 't.test(dhours, nhours, conf.level=0.95)$conf.int'],
      out: '\tWelch Two Sample t-test\n\ndata:  dhours and nhours\nt = -3.2899, df = 13.245, p-value = 0.005731\nalternative hypothesis: true difference in means is not equal to 0\n95 percent confidence interval:\n -1.9071916 -0.3969750\nsample estimates:\nmean of x mean of y \n 2.266667  3.418750 \n\n[1] -1.9071916 -0.3969750',
      concl: 'As the P value (0.0057) is lower than 0.05, we reject H0: there is a significant difference between the mean processing time of ALL day-shift and night-shift periods. We are 95% confident that the day shift needs between 0.40 and 1.91 hours less on average to process 100 kg of coconuts.',
      ck: [REJ, PV, ALFA, POB, CONF] },
    { tipo: 'casillas', c: 'A mano (gl conservadores)', campos: [{ l: 'x̄D − x̄N', v: -1.152, tol: 0.003 }, { l: 'SE', v: 0.3502, tol: 0.002, fx: '√(0,914²/9 + 0,691²/16)' }, { l: 't', v: -3.29, tol: 0.01 }, { l: 'gl conservadores', v: 8, fx: 'mín(9, 16) − 1' }],
      sol: ['x̄D = 2,267, x̄N = 3,419 → diferencia <b>−1,152</b>.', 'SE = √(0,914²/9 + 0,691²/16) = √(0,0928 + 0,0298) = <b>0,3502</b>.', 't = −1,152/0,3502 = <b>−3,29</b>.', 'gl conservadores = mín(8, 15) = <b>8</b> → P &lt; 0,02 → se rechaza H₀. R (Welch, gl = 13,24) da P = 0,0057.'] },
    { tipo: 'rcode', c: 'Alternativa no paramétrica', q: 'Si hubiera dudas de Normalidad, ¿qué test usarías? Escríbelo.', guia: '<code>wilcox.test(x, y, mu, alt)</code> (guía 6, p. 35)',
      code: ['wilcox.test(dhours, nhours, alt="two.sided")'],
      out: '\tWilcoxon rank sum test with continuity correction\n\ndata:  dhours and nhours\nW = 22.5, p-value = 0.005448\nalternative hypothesis: true location shift is not equal to 0',
      concl: 'As the P value (0.0054) is lower than 0.05, we reject H0: the distributions of processing time are not the same for ALL day and night shift periods; the day shift tends to be faster. Same conclusion as with the t test.',
      ck: [REJ, PV, ALFA, POB] },
  ] },
{ id: 'e5x3', t: 'Hipnosis y dolor', f: 'H5 · ejercicio 8',
  enun: `<p>Dolor de 8 pacientes antes y después de hipnosis (menos = mejor):</p>
<div class="tbl"><table><tbody><tr><td>Antes</td><td>6,6</td><td>6,5</td><td>9,0</td><td>10,3</td><td>11,3</td><td>8,1</td><td>6,3</td><td>11,6</td></tr><tr><td>Después</td><td>6,8</td><td>2,4</td><td>7,4</td><td>8,5</td><td>8,1</td><td>6,1</td><td>3,4</td><td>2,0</td></tr></tbody></table></div>
<p>¿Es el dolor significativamente menor después (5 %)?</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'Diseño', q: '¿Por qué es un diseño emparejado?', o: ['Porque n₁ = n₂', 'Porque se mide dos veces a los mismos sujetos', 'Porque se usa hipnosis', 'Porque hay 8 datos'], a: 1, e: 'n₁ = n₂ no basta: lo que importa es que las medidas estén ligadas.' },
    { tipo: 'casillas', c: 'A mano con d = antes − después', campos: [{ l: 'd̄', v: 3.125, tol: 0.002 }, { l: 's_d', v: 2.911, tol: 0.003 }, { l: 't', v: 3.036, tol: 0.006, fx: 'd̄/(s_d/√8)' }, { l: 'Límite inferior IC 95 %', v: 0.69, tol: 0.01, fx: 'd̄ − 2,365·s_d/√8' }, { l: 'Límite superior IC 95 %', v: 5.56, tol: 0.01 }],
      sol: ['d = −0,2; 4,1; 1,6; 1,8; 3,2; 2,0; 2,9; 9,6 → d̄ = <b>3,125</b>, s_d = <b>2,911</b>.', 'H₀: µ_d = 0 · H₁: µ_d &gt; 0 (el dolor baja).', 't = 3,125/(2,911/√8) = <b>3,036</b>, gl = 7 → P = 0,0095 &lt; 0,05 → se rechaza H₀.', 'IC 95 %: t*₇ = 2,365 → 3,125 ± 2,434 = <b>[0,69 ; 5,56]</b> puntos de reducción media.', 'Hay un atípico (9,6) con n = 8: conviene confirmar con Wilcoxon (V = 35, P = 0,0078 → misma conclusión).'] },
    { tipo: 'rcode', c: 'Con R', q: 'Guarda los vectores y haz el test t emparejado unilateral.', guia: '<code>t.test(x, y, mu, alt, paired=T)</code> (guía 6, p. 35) · el orden: antes, después',
      code: ['before = c(6.6, 6.5, 9.0, 10.3, 11.3, 8.1, 6.3, 11.6)', 'after = c(6.8, 2.4, 7.4, 8.5, 8.1, 6.1, 3.4, 2.0)', ['t.test(before, after, mu=0, alt="greater", paired=T)', 't.test(after, before, mu=0, alt="less", paired=T)']],
      out: '\tPaired t-test\n\ndata:  before and after\nt = 3.0359, df = 7, p-value = 0.009478\nalternative hypothesis: true mean difference is greater than 0\n95 percent confidence interval:\n 1.174872      Inf\nsample estimates:\nmean difference \n          3.125',
      concl: 'µd is the mean difference (before − after) in pain score for ALL patients. As the P value (0.0095) is lower than 0.05, we reject H0: there is significant evidence that hypnosis reduces the mean pain score.',
      ck: [REJ, PV, ALFA, POB] },
  ] },
{ id: 'e5x4', t: 'Lab 4: brecha salarial entre seniors', f: 'Lab 4 · ejercicios 2–5',
  enun: `<p>Auditoría salarial (${C('aud = read.csv2("salary_audit168.csv")')}). Para los <b>seniors</b> (${C('audsr = subset(aud, grade=="senior")')}, n = 140) se quiere: IC del 95 % del salario medio, comparar hombres/mujeres y comparar presencial/remoto. Además, para los 168 empleados, comparar el salario de su jefe (mgr_salary) con el suyo (salary).</p>`,
  pasos: [
    { tipo: 'rcode', c: 'a) IC del salario medio senior', q: 'IC del 95 % para el salario medio de los seniors.', guia: '<code>t.test(x, conf.level)$conf.int</code>',
      code: ['t.test(audsr$salary, conf.level=0.95)$conf.int'],
      out: '[1] 28.90 30.24\nattr(,"conf.level")\n[1] 0.95',
      concl: 'We are 95% confident that the mean salary of ALL senior employees is between 28.90 and 30.24 thousand euros.',
      ck: [CONF, POB] },
    { tipo: 'rcode', c: 'b) Hombres frente a mujeres', q: 'Crea los vectores smale y sfemale y contrasta si los salarios medios difieren.', guia: 'Separar: <code>x[audsr$gender=="male"]</code> · <code>t.test(x, y, alt)</code>',
      code: ['smale = audsr$salary[audsr$gender=="male"]', 'sfemale = audsr$salary[audsr$gender=="female"]', 't.test(smale, sfemale, alt="two.sided")'],
      out: '\tWelch Two Sample t-test\n\ndata:  smale and sfemale\nt = 4.98, df = 132.6, p-value = 1.95e-06\nalternative hypothesis: true difference in means is not equal to 0\n95 percent confidence interval:\n 1.89 4.39',
      concl: 'As the P value (1.95e-06) is lower than 0.05, we reject H0: there is a significant difference between the mean salaries of ALL male and female senior employees. Men earn on average between 1.89 and 4.39 thousand euros more (95% confidence).',
      ck: [REJ, PV, ALFA, POB] },
    { tipo: 'rcode', c: 'c) Jefe frente a empleado', q: '¿Cobra más de media el jefe que su empleado? (todos los registros de aud)', guia: '<code>t.test(x, y, mu, alt, paired=T)</code>: cada fila liga un empleado con su jefe',
      code: [['t.test(aud$mgr_salary, aud$salary, mu=0, alt="greater", paired=TRUE)', 't.test(aud$salary, aud$mgr_salary, mu=0, alt="less", paired=TRUE)']],
      out: '\tPaired t-test\n\ndata:  aud$mgr_salary and aud$salary\nt ≈ 25.3, df = 167, p-value < 2.2e-16\nalternative hypothesis: true mean difference is greater than 0\nsample estimates:\nmean difference \n          7.31',
      concl: 'As the P value (< 2.2e-16) is lower than 0.05, we reject H0: in ALL the company, a manager earns significantly more on average than the employee he or she manages (about 7.3 thousand euros more; 95% CI 6.74 to 7.88).',
      ck: [REJ, PV, POB] },
  ] },
{ id: 'e5x5', t: 'Vino tinto frente a blanco: W a mano', f: 'H5.2 · ejercicios 1–3',
  enun: `<p>Hombres asignados al azar a beber vino tinto o blanco durante dos semanas. Cambio (%) en los polifenoles de la sangre:</p>
<pre>red   <- c(3.5, 8.1,  7.4, 4.0,  0.7, 4.9, 8.4,  7.0, 5.5)
white <- c(3.1, 0.5, -3.8, 4.1, -0.6, 2.7, 1.9, -5.9, 0.1)</pre>
<p>¿Sube el tinto los polifenoles más que el blanco? Usa el test de suma de rangos de Wilcoxon.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Estadístico W y su distribución bajo H₀', campos: [{ l: 'W (suma de rangos del tinto)', v: 120 }, { l: 'µ_W', v: 85.5, fx: 'n₁(N + 1)/2' }, { l: 'σ_W', v: 11.32, tol: 0.01, fx: '√(n₁n₂(N + 1)/12)' }, { l: 'z con corrección de continuidad', v: 3.00, tol: 0.01, fx: '(W − 0,5 − µ_W)/σ_W' }, { l: 'P-valor', v: 0.0013, tol: 0.0002 }],
      sol: ['Se ordenan los 18 datos juntos; los del tinto ocupan los rangos 7, 9, 10, 12, 13, 14, 15, 16, 17, 18 menos… en total su suma es <b>W = 120</b>.', 'µ_W = 9·19/2 = <b>85,5</b>; σ_W = √(9·9·19/12) = <b>11,32</b>.', 'P(W ≥ 120) con corrección → P(W ≥ 119,5): z = (119,5 − 85,5)/11,32 = <b>3,00</b>, P = <b>0,0013</b>.', 'Se rechaza H₀: el tinto sube los polifenoles significativamente más que el blanco. R (distribución exacta, sin empates) da P = 0,0006.'] },
    { tipo: 'rcode', c: 'Con R', q: 'Repite el contraste unilateral con R.', guia: '<code>wilcox.test(x, y, mu, alt)</code> (guía 6, p. 36) · el primer vector es el que creemos mayor',
      code: [['wilcox.test(red, white, alt="greater")', 'wilcox.test(white, red, alt="less")']],
      out: '\tWilcoxon rank sum exact test\n\ndata:  red and white\nW = 75, p-value = 0.0006170\nalternative hypothesis: true location shift is greater than 0',
      cq: 'Escribe la conclusión. Fíjate en que R da W = 75 y no 120: R resta n₁(n₁ + 1)/2 = 45 a la suma de rangos.',
      concl: 'As the P value (0.0006) is lower than 0.05, we reject H0. The results are significant at the 5% level. We conclude that the distribution of the change in polyphenols is not the same for ALL men drinking red and white wine: red wine tends to raise polyphenols more. (R reports W = 120 − 9·10/2 = 75 and uses the exact distribution.)',
      ck: [REJ, PV, ALFA, POB] },
  ] },
{ id: 'e5x6', t: 'Dos métodos para aprender idiomas', f: 'H5.2 · ejercicio 6',
  enun: `<p>20 estudiantes repartidos al azar en dos grupos de 10, cada uno con un método. Notas del examen final:</p>
<pre>methodA <- c(65, 57, 74, 73, 39, 88, 62, 69, 70, 72)
methodB <- c(85, 87, 92, 98, 60, 88, 89, 73, 62, 65)</pre>
<p>¿Hay evidencia (α = 5 %) de que un método sea mejor que el otro? Usa un test no paramétrico.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'Hipótesis', q: '¿Cuáles son las hipótesis correctas?', o: ['H₀: la distribución de las notas es la misma con los dos métodos · H₁: no es la misma', 'H₀: µA = µB · H₁: µA > µB', 'H₀: la distribución de las rentabilidades anuales es la misma', 'H₀: la diferencia media emparejada es 0'], a: 0, e: 'Wilcoxon compara distribuciones, y la variable son las <b>notas</b> (en tu notebook quedó “annualised rates of return”, copiado del ejercicio 7). Bilateral, porque la pregunta es “uno mejor que el otro”.' },
    { tipo: 'rcode', c: 'Con R', q: 'Escribe el test.', guia: '<code>wilcox.test(x, y, mu, alt)</code> · dos grupos de alumnos distintos → no emparejado',
      code: [['wilcox.test(methodA, methodB, alt="two.sided")', 'wilcox.test(methodA, methodB, alternative="two.sided", paired=FALSE)', 'wilcox.test(methodA, methodB)']],
      out: '\tWilcoxon rank sum exact test\n\ndata:  methodA and methodB\nW = 27, p-value = 0.08573\nalternative hypothesis: true location shift is not equal to 0',
      concl: 'As the P value is 0.08573 > 0.05, we cannot reject H0. The observed difference is NOT significant at the 5% level. We cannot conclude that one learning method is better than the other for ALL students.',
      ck: [NOREJ, PV, ALFA] },
  ] },
{ id: 'e5x7', t: 'Dos inversiones en los mismos 8 años', f: 'H5.2 · ejercicio 7',
  enun: `<p>Rentabilidad anual (%) de dos inversiones en los <b>mismos</b> 8 años:</p>
<pre>invA <- c(12, 10, 14, 15, 9, 11, 10,  7)
invB <- c(13, 10, 16, 12, 9,  6,  7, 13)</pre><p>¿Es una mejor que la otra?</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'Método', q: '¿Qué test de Wilcoxon?', o: ['Suma de rangos (dos muestras independientes de 8)', 'Rangos con signo (paired=TRUE): cada año da un par de valores', 'Kruskal-Wallis', 'No se puede usar Wilcoxon'], a: 1, e: 'Cuidado: no son dos muestras independientes de 8 y 8 años; cada año es un par.' },
    { tipo: 'rcode', c: 'Con R', q: 'Escribe el test bilateral.', guia: '<code>wilcox.test(x, y, mu, alt, paired=T)</code> (guía 6, p. 37)',
      code: [['wilcox.test(invA, invB, alt="two.sided", paired=TRUE)', 'wilcox.test(invA, invB, paired=TRUE)']],
      out: '\tWilcoxon signed rank exact test\n\ndata:  invA and invB\nV = 18, p-value = 0.875\nalternative hypothesis: true location shift is not equal to 0',
      concl: 'P value = 0.875 > 0.05, so we do not reject H0. The observed difference between the two investments is NOT significant at the 5% level, so we cannot conclude that one is better than the other.',
      ck: [NOREJ, PV, ALFA] },
  ] },
{ id: 'e5x8', t: '¿Es real la dependencia de la cafeína?', f: 'H5.2 · ejercicio 8',
  enun: `<p>11 personas dependientes de la cafeína toman, en dos periodos en orden aleatorio, cápsulas con su cafeína habitual y cápsulas de placebo. Se mide su puntuación de depresión (más alta = más síntomas):</p>
<pre>caffeine <- data.frame(
  subject  = 1:11,
  dep_caf  = c( 5,  5, 4, 3,  8,  5, 0, 0,  2, 11, 1),
  dep_plac = c(16, 23, 5, 7, 14, 24, 6, 3, 15, 12, 0))</pre>
<p>¿Hay evidencia de que <b>quitar la cafeína aumenta</b> la puntuación de depresión?</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'Sentido de H₁', q: 'Si escribes ' + C('t.test(caffeine$dep_caf, caffeine$dep_plac, alt=…, paired=TRUE)') + ', ¿qué alternativa corresponde a la pregunta?', o: ['alt="greater"', 'alt="less": la hipótesis es µ_placebo > µ_cafeína, es decir, µ(caf − plac) < 0', 'alt="two.sided"', 'Da igual'], a: 1, e: 'R contrasta la diferencia <b>primer vector − segundo</b>. En tu notebook usaste "greater" con este orden: R contrastó lo contrario y dio P = 0,9973, que <b>no</b> es “strong evidence”. Con el orden correcto, P = 0,0027.' },
    { tipo: 'rcode', c: 'Con R', q: 'Escribe el t emparejado y el Wilcoxon de rangos con signo, con el sentido correcto.', guia: '<code>t.test(x, y, mu, alt, paired=T)</code> y <code>wilcox.test(x, y, mu, alt, paired=T)</code> · pon primero el placebo',
      code: [['t.test(caffeine$dep_plac, caffeine$dep_caf, alt="greater", paired=TRUE)', 't.test(caffeine$dep_caf, caffeine$dep_plac, alt="less", paired=TRUE)'], ['wilcox.test(caffeine$dep_plac, caffeine$dep_caf, alt="greater", paired=TRUE)', 'wilcox.test(caffeine$dep_caf, caffeine$dep_plac, alt="less", paired=TRUE)']],
      out: '\tPaired t-test\n\ndata:  caffeine$dep_plac and caffeine$dep_caf\nt = 3.5304, df = 10, p-value = 0.002721\nalternative hypothesis: true mean difference is greater than 0\nsample estimates:\nmean difference \n       7.363636 \n\n\tWilcoxon signed rank test with continuity correction\n\ndata:  caffeine$dep_plac and caffeine$dep_caf\nV = 64, p-value = 0.003279\nalternative hypothesis: true location shift is greater than 0',
      concl: 'As both P values (0.0027 with the t test and 0.0033 with the signed rank test) are lower than 0.05, we reject H0. The results are significant at the 5% level. We conclude that being deprived of caffeine raises the depression score of ALL caffeine-dependent people (on average about 7.4 points). Both tests agree.',
      ck: [REJ, PV, ALFA, POB] },
  ] },
],
});
})();
