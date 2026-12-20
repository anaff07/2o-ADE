(() => {
const { C, REJ, NOREJ, PV, ALFA, POB, CONF } = MEE;
MEE.temas.push({
n: 8, id: 'e8', listo: true, tex: 'abanico', tol: 0.01,
titulo: 'ANOVA de un factor, Tukey y Kruskal-Wallis',
sub: 'Comparar más de dos medias: modelo, descomposición de la variabilidad, tabla ANOVA, test F, condiciones, intervalos de Tukey HSD, IC de cada media, residuos y la alternativa no paramétrica · H8 · Lab 6 · examen de enero de 2026 (preguntas 3 y 4) · guía de R, apartado 9',

explicacion: [
{ t: '1. Por qué ANOVA', html: `
<p>Respuesta <b>numérica</b> y un factor <b>categórico</b> con I ≥ 3 niveles (grupos independientes). ¿Son iguales todas las medias?</p>
<p>Hacer t.test por parejas no vale: con 4 grupos son 6 comparaciones y, al 5 % cada una, el riesgo total de algún falso positivo se acerca al <b>26 %</b>. El ANOVA hace <b>un único contraste global</b>.</p>
<p style="font-family:var(--mono)">H₀: µ₁ = µ₂ = … = µ<sub>I</sub> &nbsp;·&nbsp; H₁: al menos dos medias son distintas</p>
<p>Modelo: x<sub>ij</sub> = µᵢ + ε<sub>ij</sub>, con ε<sub>ij</sub> ~ N(0, σ) independientes y <b>la misma σ</b> en todos los grupos.</p>` },
{ t: '2. Descomposición de la variabilidad y tabla ANOVA', html: `
<p style="font-family:var(--mono)">SST = SSF + SSR</p>
<div class="tbl"><table><thead><tr><th>Fuente</th><th>gl</th><th>SS</th><th>MS</th><th>F</th></tr></thead><tbody>
<tr><td>Factor (entre grupos)</td><td>I − 1</td><td>Σ nᵢ(x̄ᵢ − x̄)²</td><td>SSF/(I − 1)</td><td rowspan="2"><b>MSF/MSR</b></td></tr>
<tr><td>Residuos (dentro)</td><td>n − I</td><td>Σ (nᵢ − 1)sᵢ²</td><td>SSR/(n − I) = s<sub>p</sub>²</td></tr>
<tr><td>Total</td><td>n − 1</td><td>Σ (x<sub>ij</sub> − x̄)²</td><td></td><td></td></tr></tbody></table></div>
<p>Si H₀ es cierta, MSF y MSR estiman lo mismo y <b>F ≈ 1</b>. Si las medias difieren, F es grande. P-valor = P(F<sub>I−1, n−I</sub> &gt; F) → ${C('pf(F, df1, df2, lower.tail=F)')}.</p>
<p>Ejemplo (ejercicio 9, TV): 8 marcas × 100 respuestas, SSF = 45,21, SST = 92,34 → SSR = 47,13; MSF = 6,4586; MSR = 0,0595; F = 108,53 con gl 7 y 792.</p>` },
{ t: '3. ANOVA en R', html: `
<p>Guía 9, p. 41: ${C('anovafit = aov(lm(x~as.factor(f)))')} y ${C('summary(anovafit)')}. Con data frame: ${C('anovafit = aov(money~religion, data=q)')}.</p>
<pre>                 Df Sum Sq Mean Sq F value Pr(>F)
religion          2   2160  1080.0   1.972  0.141
Residuals       258 141333   547.8</pre>
<p>Se lee: gl del factor = 2, gl residuales = 258, F = 1,972, P = 0,141 → no hay evidencia de que el dinero medio que llevan encima difiera según la religión. Si el F no es significativo, <b>no tiene sentido</b> pedir Tukey.</p>` },
{ t: '4. Condiciones y residuos', html: `
<ol><li><b>Independencia</b>: muestras aleatorias e independientes (lo garantiza el diseño).</li>
<li><b>Normalidad</b> en cada grupo: QQ-plot de los residuos ${C('res = residuals(anovafit)')}, ${C('qqnorm(res); qqline(res)')}.</li>
<li><b>Homocedasticidad</b>: regla práctica <b>máx(sᵢ)/mín(sᵢ) ≤ 2</b>. Con ${C('sds = tapply(sal$salary, sal$cert, sd)')} y ${C('max(sds)/min(sds)')} (Lab 6: 6,68/4,85 = 1,38 → se cumple).</li></ol>
<p>Residuos: e<sub>ij</sub> = x<sub>ij</sub> − x̄ᵢ.</p>` },
{ t: '5. Tukey HSD e IC de cada media', html: `
<p>Si el F es significativo, ¿<b>qué</b> grupos difieren? Los intervalos de <b>Tukey</b> dan un IC para cada µᵢ − µⱼ controlando el error de toda la familia. Un intervalo que <b>no contiene el 0</b> → esa pareja difiere.</p>
<p>R: ${C('intervals=TukeyHSD(anovafit)')} y ${C('plot(intervals)')}. Con otro nivel: ${C('TukeyHSD(anovafit, conf.level=0.80)')} (Lab 6).</p>
<p>Ejemplo (perros y estrés, F = 13,97, P = 2,23e-05): dog − alone [−17,22 ; −0,86]; friend − alone [0,58 ; 16,94]; friend − dog [9,62 ; 25,98]. Ninguno contiene el 0: con el perro el ritmo cardíaco medio es menor; con una amiga, mayor.</p>
<p><b>Examen de enero de 2026 (pregunta 3)</b>: tras un ANOVA con 3 materiales, comparar dos de ellos con ${C('t.test(...)$conf.int')} no es lo mejor: con 3 grupos lo adecuado son los <b>intervalos HSD de Tukey</b>.</p>
<p>IC de una media con la varianza combinada: x̄ᵢ ± t*<sub>n−I</sub> · s<sub>p</sub>/√nᵢ, con s<sub>p</sub> = √MSR (Lab 6: s<sub>p</sub> = √40,41 = 6,357; t*₂₁₆ = 1,971).</p>` },
{ t: '6. Kruskal-Wallis', html: `
<p>Alternativa <b>no paramétrica</b> al ANOVA cuando no se cumplen Normalidad u homocedasticidad, sobre todo con muestras pequeñas o asimetría fuerte (examen de enero de 2026, 4c: <b>verdadero</b>).</p>
<p>H₀: las respuestas tienen la misma distribución en las I poblaciones · H₁: alguna tiende a dar valores mayores.</p>
<p style="font-family:var(--mono)">H = 12/(n(n+1)) · Σ Rᵢ²/nᵢ − 3(n + 1) &nbsp;~ χ²<sub>I−1</sub></p>
<p>R: ${C('kruskal.test(money~religion, data=q)')} o ${C('kruskal.test(x, f)')}. Escarabajos (ejercicio 6): sumas de rangos 40, 89, 44, 127 → H = 16,95 (R, con empates: 16,98), gl = 3, P = 0,0007.</p>` },
],

esquema: {
intro: `<p>Más de dos medias → <b>un</b> F global. Si sale significativo → Tukey para ver qué parejas. Si las condiciones fallan → Kruskal-Wallis.</p>`,
registros: ['Tabla ANOVA', 'Test F', 'Condiciones', 'Tukey', 'Kruskal-Wallis'],
casos: [
{ k: 'A', t: 'Construir la tabla ANOVA',
  mapa: `<div class="chain"><span class="nd">nᵢ, x̄ᵢ, sᵢ</span><span class="ar">SSF = Σnᵢ(x̄ᵢ − x̄)²</span><span class="nd">MSF = SSF/(I−1)</span></div>
<div class="chain"><span class="nd">nᵢ, sᵢ</span><span class="ar">SSR = Σ(nᵢ−1)sᵢ²</span><span class="nd">MSR = SSR/(n−I)</span><span class="ar">F = MSF/MSR</span><span class="nd k">pf(F, I−1, n−I, lower.tail=F)</span></div>
<div class="eq"><span class="box">SST = SSF + SSR</span> <span class="box">gl: (I − 1) + (n − I) = n − 1</span></div>`,
  formulas: [['SSF', 'Σ nᵢ(x̄ᵢ − x̄)²'], ['SSR', 'Σ (nᵢ − 1)sᵢ²'], ['MSF', 'SSF/(I − 1)'], ['MSR = s_p²', 'SSR/(n − I)'], ['F', 'MSF/MSR'], ['Homocedasticidad', 'máx sᵢ / mín sᵢ ≤ 2']] },
{ k: 'B', t: 'En R',
  mapa: `<div class="chain"><span class="nd k">anovafit = aov(lm(x~as.factor(f)))</span><span class="ar">summary(anovafit)</span><span class="nd">F, P</span><span class="ar">si P ≤ α</span><span class="nd k">TukeyHSD(anovafit)</span><span class="ar">plot()</span><span class="nd">¿contiene 0?</span></div>
<div class="chain"><span class="nd">No Normal / n pequeño</span><span class="ar"></span><span class="nd k">kruskal.test(x~f, data=)</span></div>` },
],
claves: ['Un solo test global en lugar de muchos t.test.', 'F ≈ 1 si H₀ es cierta; grande si no.', 'Tukey solo si el F es significativo.', 'Intervalo de Tukey sin el 0 → esa pareja difiere.', 'Regla de las sd: máx/mín ≤ 2.'],
},

test: [
{ q: 'Se quiere comparar la satisfacción media (0–10) en las 4 tiendas de una cadena, con 30 clientes por tienda. ¿Método?', o: ['6 t.test por parejas', 'ANOVA de un factor y, si es significativo, Tukey', 'χ² de independencia', 'Regresión lineal simple'], a: 1, e: 'Respuesta numérica, factor con 4 niveles.', f: 'SummaryMEE', k: 'metodo' },
{ q: 'Beneficios anuales de 3 sectores, muestras de 6 empresas, distribución muy asimétrica. ¿Método?', o: ['ANOVA', 'Kruskal-Wallis', 't de dos muestras', 'χ²'], a: 1, e: 'Examen de enero de 2026, 4c: verdadero.', f: 'Examen de enero de 2026', k: 'metodo' },
{ q: 'Tras un ANOVA significativo con 3 materiales de carcasa, ¿cómo ves qué materiales difieren?', o: ['Un t.test de cerámica frente a cristal', 'Intervalos HSD de Tukey', 'Otro ANOVA', 'Un χ²'], a: 1, e: 'Examen de enero de 2026, 3d.', f: 'Examen de enero de 2026', k: 'metodo' },
{ q: 'ANOVA del dinero según la religión (data frame q):', o: [C('anovafit = aov(money~religion, data=q)'), C('anovafit = anova(q$money, q$religion)'), C('anovafit = t.test(money~religion, data=q)'), C('anovafit = aov(religion~money, data=q)')], a: 0, e: 'Guía 9, p. 42. Respuesta ~ factor.', f: 'Guía 9', k: 'codigo' },
{ q: 'Tabla ANOVA del modelo guardado en anovafit:', o: [C('summary(anovafit)'), C('print(anovafit)$table'), C('anova.table(anovafit)'), C('TukeyHSD(anovafit)')], a: 0, e: 'Guía 9, p. 41.', f: 'Guía 9', k: 'codigo' },
{ q: 'Intervalos de Tukey y su gráfico:', o: [C('intervals=TukeyHSD(anovafit)') + ' y ' + C('plot(intervals)'), C('TukeyHSD(lm(x~f))'), C('tukey(anovafit)'), C('plot(TukeyHSD)')], a: 0, e: 'Guía 9, p. 41.', f: 'Guía 9', k: 'codigo' },
{ q: 'Test de Kruskal-Wallis para money según religion:', o: [C('kruskal.test(money~religion, data=q)'), C('kruskal.test(q, money~religion)'), C('wilcox.test(money~religion, data=q)'), C('aov(rank(money)~religion)')], a: 0, e: 'Guía 9, p. 43.', f: 'Guía 9', k: 'codigo' },
{ q: 'P-valor de F = 3,6 con gl 4 y 100:', o: [C('pf(3.6, df1 = 4, df2 = 100, lower.tail = FALSE)'), C('pf(3.6, df1 = 100, df2 = 4)'), C('qf(3.6, 4, 100)'), C('pchisq(3.6, 4, lower.tail=F)')], a: 0, e: '0,0087.', f: 'H8 · ejercicio 8', k: 'codigo' },
{ q: 'Si H₀ es cierta en un ANOVA, el valor de F esperado es aproximadamente…', o: ['0', '1', 'I − 1', 'n'], a: 1, e: 'MSF y MSR estiman la misma σ².', f: 'H8', k: 'teoria' },
{ q: 'El ANOVA de un factor supone…', o: ['Que las medias son iguales', 'Normalidad en cada grupo, independencia y la misma σ en todos los grupos', 'Que nᵢ es igual en todos los grupos', 'Que los datos son categóricos'], a: 1, e: 'No exige tamaños iguales.', f: 'H8', k: 'teoria' },
{ q: 'sd por grupo: 6,52; 6,68; 6,32; 4,85. ¿Homocedasticidad?', o: ['Sí: 6,68/4,85 = 1,38 ≤ 2', 'No: son distintas', 'No: 6,68 − 4,85 > 1', 'No se puede saber'], a: 0, e: 'Regla máx/mín ≤ 2 (Lab 6).', f: 'Lab 6', k: 'teoria' },
{ q: 'Un intervalo de Tukey para µ_A − µ_N es [0,4 ; 6,6]. ¿Qué significa?', o: ['No hay diferencia', 'Diferencia significativa: la media de A está entre 0,4 y 6,6 unidades por encima de la de N', 'El 95 % de A supera a N', 'El ANOVA no es significativo'], a: 1, e: 'No contiene el 0.', f: 'Lab 6', k: 'teoria' },
{ q: '5 plantas con 21 observaciones cada una. ¿Grados de libertad de F?', o: ['4 y 100', '5 y 105', '4 y 104', '20 y 84'], a: 0, e: 'I − 1 = 4, n − I = 105 − 5 = 100.', f: 'H8 · ejercicio 8', k: 'calculo' },
{ q: 'SSF = 45,21 con 8 grupos; SSR = 47,13 con n = 800. ¿F?', o: ['108,5', '0,96', '6,46', '15,4'], a: 0, e: 'MSF = 6,4586; MSR = 47,13/792 = 0,0595.', f: 'H8 · ejercicio 9', k: 'calculo' },
],

ejercicios: [
{ id: 'e8x1', t: 'Tabla ANOVA a mano', f: 'Elaborado (método de clase)',
  enun: `<p>Ventas diarias (miles €) con tres diseños de escaparate, 5 días cada uno:</p>
<div class="tbl"><table><tbody><tr><td>Diseño 1</td><td>12</td><td>15</td><td>14</td><td>11</td><td>13</td></tr><tr><td>Diseño 2</td><td>16</td><td>18</td><td>17</td><td>15</td><td>19</td></tr><tr><td>Diseño 3</td><td>11</td><td>10</td><td>13</td><td>12</td><td>9</td></tr></tbody></table></div>
<p>¿Influye el diseño en las ventas medias (α = 5 %)?</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Medias', campos: [{ l: 'x̄₁', v: 13 }, { l: 'x̄₂', v: 17 }, { l: 'x̄₃', v: 11 }, { l: 'Media global x̄', v: 13.667, tol: 0.002 }],
      sol: ['x̄₁ = 65/5 = 13; x̄₂ = 85/5 = 17; x̄₃ = 55/5 = 11.', 'x̄ = 205/15 = <b>13,667</b>.'] },
    { tipo: 'tabla', c: 'Tabla ANOVA', cab: ['Fuente', 'gl', 'SS', 'MS', 'F'], pedir0: true, tol: 0.02, fx: ['', 'I − 1 · n − I · n − 1', 'SSF = Σnᵢ(x̄ᵢ − x̄)² · SSR = Σ(nᵢ − 1)sᵢ²', 'SS/gl', 'MSF/MSR'],
      filas: [['Factor', 2, 93.33, 46.67, 18.67], ['Residuos', 12, 30, 2.5, null], ['Total', 14, 123.33, null, null]],
      e: 'SSF = 5·[(13 − 13,667)² + (17 − 13,667)² + (11 − 13,667)²] = 93,33. Cada grupo tiene s² = 2,5 → SSR = 3·4·2,5 = 30. F = 46,67/2,5 = 18,67.' },
    { tipo: 'casillas', c: 'Decisión', campos: [{ l: 'P-valor', v: 0.0002, tol: 0.0001, fx: 'P(F₂,₁₂ > 18,67)' }, { l: 'F crítico al 5 %', v: 3.885, tol: 0.005, fx: 'qf(0.95, 2, 12)' }],
      sol: ['P = <b>0,0002</b> &lt; 0,05 (F = 18,67 &gt; 3,885) → se rechaza H₀.', 'El diseño del escaparate influye en las ventas medias de todos los días. Siguiente paso: Tukey para ver qué diseños difieren.', 'Condiciones: las tres sd son 1,58 → cociente 1 ≤ 2.'] },
    { tipo: 'rcode', c: 'Con R', q: 'Guarda ventas y diseño y haz el ANOVA y Tukey.', guia: '<code>anovafit = aov(lm(x~as.factor(f)))</code>, <code>summary()</code>, <code>TukeyHSD()</code> (guía 9) · <code>rep(c(...), each=5)</code>',
      code: ['ventas = c(12, 15, 14, 11, 13, 16, 18, 17, 15, 19, 11, 10, 13, 12, 9)', 'diseno = rep(c("d1","d2","d3"), each=5)', 'anovafit = aov(lm(ventas~as.factor(diseno)))', 'summary(anovafit)', 'TukeyHSD(anovafit)'],
      out: '                   Df Sum Sq Mean Sq F value   Pr(>F)    \nas.factor(diseno)  2  93.33   46.67   18.67 0.000207 ***\nResiduals         12  30.00    2.50                     \n\n  Tukey multiple comparisons of means\n    95% family-wise confidence level\n\n       diff        lwr        upr     p adj\nd2-d1     4  1.3321  6.6679 0.0049\nd3-d1    -2 -4.6679  0.6679 0.1557\nd3-d2    -6 -8.6679 -3.3321 0.0002',
      concl: 'As the P value (0.0002) is lower than 0.05, we reject H0: the mean daily sales are not the same for ALL days with the three window designs. Tukey intervals: design 2 sells more than design 1 (between 1.33 and 6.67 thousand €) and more than design 3 (3.33 to 8.67); the interval d3-d1 contains 0, so designs 1 and 3 do not differ significantly.',
      ck: [REJ, PV, ALFA, POB, ['tukey|interval|interv|contain|contien', 'Interpretas los intervalos de Tukey (¿contienen el 0?)']] },
  ] },
{ id: 'e8x2', t: 'Aluminio, cerámica o cristal', f: 'Examen de enero de 2026 · pregunta 3',
  enun: `<p>El material de la carcasa afecta al indicador de fuerza de la señal (RSSI, escala de 0 a −80; 0 es la señal ideal). Se prueban carcasas de <b>aluminio, cerámica y cristal</b>. Se hace ${C('summary(aov(rssi ~material))')} y el P-valor es prácticamente 0.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'a) Planteamiento', q: '¿Qué hipótesis plantea el análisis?', o: ['H₀: µ₁ = µ₂ = µ₃ · H₁: al menos una µᵢ es diferente, con µᵢ = RSSI medio de los móviles con carcasa del material i', 'H₀: x̄₁ = x̄₂ = x̄₃', 'H₀: el RSSI es Normal', 'H₀: µ₁ ≠ µ₂ ≠ µ₃'], a: 0, e: 'Respuesta: RSSI. Factor: material (3 niveles). Parámetros: las medias poblacionales.' },
    { tipo: 'eleccion', c: 'b) Conclusión', q: 'P ≈ 0. ¿Qué concluyes?', o: ['No hay diferencias', 'Se rechaza H₀: el material tiene un efecto significativo sobre el RSSI medio; no todos los materiales son iguales', 'Los tres materiales son distintos entre sí', 'El cristal es el mejor'], a: 1, e: 'El ANOVA no dice cuáles difieren: eso lo dice Tukey.' },
    { tipo: 'eleccion', c: 'c) Interpretar un IC', q: 'Se calcula ' + C('t.test(rssi[material=="ceramica"], rssi[material=="cristal"], conf.level=0.95)$conf.int') + ' → [−14,32 ; −9,64]. ¿Interpretación?', o: ['Con un 95 % de confianza, el RSSI medio es entre 9,64 y 14,32 unidades mayor con carcasa de cristal que con cerámica: el cristal bloquea menos la señal', 'El 95 % de los móviles de cristal tiene entre 9,64 y 14,32 más', 'La diferencia no es significativa', 'La cerámica es mejor'], a: 0, e: 'Es un IC para una diferencia de medias (dos muestras independientes). No contiene el 0 → significativo al 5 %.' },
    { tipo: 'eleccion', c: 'd) Mejor método', q: '¿Qué método sería más adecuado para el objetivo del apartado c?', o: ['Otro t.test con conf.level=0.99', 'Intervalos HSD de Tukey, porque hay 3 materiales y hay que hacer comparaciones múltiples', 'Un χ²', 'Kruskal-Wallis'], a: 1, e: 'Respuesta oficial del examen.' },
    { tipo: 'rcode', c: 'Con R', q: 'Escribe el ANOVA (guardándolo) y los intervalos de Tukey con su gráfico.', guia: 'Guía 9: <code>anovafit = aov(x~as.factor(f))</code>, <code>intervals=TukeyHSD(anovafit)</code>, <code>plot(intervals)</code>',
      code: [['anovafit = aov(rssi~material)', 'anovafit = aov(rssi~as.factor(material))', 'anovafit = aov(lm(rssi~as.factor(material)))', 'anovafit = aov(lm(rssi~material))'], 'summary(anovafit)', 'intervals = TukeyHSD(anovafit)', 'plot(intervals)'],
      out: '             Df Sum Sq Mean Sq F value Pr(>F)    \nmaterial      2   ...     ...     ...    <2e-16 ***\nResiduals   ...\n\n(gráfico con los 3 intervalos de Tukey: los que no cortan la línea del 0 son parejas que difieren)',
      cq: 'Explica cómo leerías el gráfico de Tukey.',
      concl: 'As the P value is practically 0, lower than 0.05, we reject H0: the material has a significant effect on the mean RSSI of ALL phones. In the Tukey plot, each interval that does not contain 0 shows a pair of materials whose mean RSSI differs significantly.',
      ck: [REJ, ['contain|contien|0|zero|cero', 'Explicas que un intervalo sin el 0 indica diferencia'], POB] },
  ] },
{ id: 'e8x3', t: '¿Qué color atrae más escarabajos?', f: 'H8 · ejercicio 6',
  enun: `<p>Escarabajos atrapados con tableros de 4 colores (nᵢ = 6):</p>
<pre>tblue <- c(16, 11, 20, 21, 14, 7)
tgreen <- c(37, 32, 15, 25, 39, 41)
twhite <- c(21, 12, 14, 17, 13, 17)
tyellow <- c(45, 59, 48, 46, 38, 47)
trapped <- c(tblue, tgreen, twhite, tyellow)
colour <- rep(c("blue","green","white","yellow"), each = 6)</pre>`,
  pasos: [
    { tipo: 'eleccion', c: 'Método', q: 'Muestras de 6 y dudas de Normalidad. ¿Qué contraste?', o: ['ANOVA', 'Kruskal-Wallis', '6 tests de Wilcoxon', 'χ²'], a: 1, e: 'Alternativa no paramétrica al ANOVA; compara distribuciones con rangos.' },
    { tipo: 'casillas', c: 'Rangos a mano', campos: [{ l: 'R azul', v: 40 }, { l: 'R verde', v: 89 }, { l: 'R blanco', v: 44 }, { l: 'R amarillo', v: 127 }, { l: 'H', v: 16.95, tol: 0.05, fx: '12/(24·25)·ΣRᵢ²/6 − 3·25' }],
      sol: ['Se ordenan los 24 datos y se asignan rangos (empates con rango medio).', 'R = 40, 89, 44, 127 (suman 300 = 24·25/2).', 'H = 12/600 · (40² + 89² + 44² + 127²)/6 − 75 = 0,02·4597,67 − 75 = <b>16,95</b>.', 'gl = I − 1 = 3 → P ≈ 0,0007 &lt; 0,05 → se rechaza H₀: algún color atrae más (amarillo y verde).'] },
    { tipo: 'rcode', c: 'Con R', q: 'Medianas por color y test de Kruskal-Wallis.', guia: '<code>tapply(x, f, median)</code> (guía 4.2) · <code>kruskal.test(x, f)</code> (guía 9, p. 43)',
      code: ['tapply(trapped, colour, median)', ['kruskal.test(trapped, colour)', 'kruskal.test(trapped~colour)']],
      out: '  blue  green  white yellow \n  15.0   34.5   15.5   46.5 \n\n\tKruskal-Wallis rank sum test\n\ndata:  trapped and colour\nKruskal-Wallis chi-squared = 16.984, df = 3, p-value = 0.0007118',
      concl: 'As the P value (0.0007) is lower than 0.05, we reject H0: the number of beetles trapped does not have the same distribution for ALL boards of the four colours. Yellow (median 46.5) and green (34.5) attract more beetles than blue and white.',
      ck: [REJ, PV, ALFA, POB] },
  ] },
{ id: 'e8x4', t: 'Lab 6: certificación de sostenibilidad y salarios', f: 'Lab 6',
  enun: `<p>${C('sal = read.csv2("sustainability_salaries.csv", stringsAsFactors=TRUE)')}: salario (${C('sal$salary')}, miles €) de 220 empleados según el nivel de certificación de su empresa (${C('sal$cert')}: N, B, I, A).</p>
<div class="tbl"><table><thead><tr><th>cert</th><th>n</th><th>media</th><th>sd</th></tr></thead><tbody><tr><td>N</td><td>78</td><td>27,14</td><td>6,52</td></tr><tr><td>B</td><td>65</td><td>27,32</td><td>6,68</td></tr><tr><td>I</td><td>52</td><td>28,48</td><td>6,32</td></tr><tr><td>A</td><td>25</td><td>30,63</td><td>4,85</td></tr></tbody></table></div>`,
  pasos: [
    { tipo: 'rcode', c: 'a) ANOVA', q: 'Ajusta el ANOVA con la sintaxis de la guía (sin data=) y muestra la tabla.', guia: '<code>anovafit = aov(lm(x~as.factor(f)))</code> y <code>summary(anovafit)</code>',
      code: ['anovafit = aov(lm(sal$salary~as.factor(sal$cert)))', 'summary(anovafit)'],
      out: '                     Df Sum Sq Mean Sq F value Pr(>F)  \nas.factor(sal$cert)   3    270   89.95   2.226 0.0861 .\nResiduals           216   8729   40.41                 ',
      concl: 'µN, µB, µI and µA are the mean salaries of ALL employees at firms with each certification level. As the P value (0.086) is lower than 0.10, we reject H0 at the 10% level: the mean salary is not the same at all certification levels. At 5% it would not be significant, so the evidence is moderate, and the study is observational (no causation).',
      ck: [REJ, PV, ALFA, POB] },
    { tipo: 'casillas', c: 'b) Lectura de la tabla y condiciones', campos: [{ l: 'gl del factor', v: 3 }, { l: 'gl residuales', v: 216 }, { l: 's_p = √MSR', v: 6.357, tol: 0.003 }, { l: 'máx sd / mín sd', v: 1.38, tol: 0.01 }],
      sol: ['gl: I − 1 = <b>3</b>; n − I = 220 − 4 = <b>216</b>.', 's_p = √40,41 = <b>6,357</b>.', '6,68/4,85 = <b>1,38</b> ≤ 2 → homocedasticidad razonable.'] },
    { tipo: 'casillas', c: 'c) IC del 95 % para µ_A con s_p', campos: [{ l: 't* (gl 216)', v: 1.971, tol: 0.002 }, { l: 'Margen de error', v: 2.506, tol: 0.01, fx: 't*·s_p/√25' }, { l: 'Límite inferior', v: 28.12, tol: 0.02 }, { l: 'Límite superior', v: 33.14, tol: 0.02 }],
      sol: ['t* = qt(0.05/2, df=216, lower.tail=F) = <b>1,971</b>.', 'ME = 1,971·6,357/√25 = <b>2,506</b>.', 'IC = 30,63 ± 2,51 = <b>[28,12 ; 33,14]</b>. El grupo A tiene el margen mayor porque su n es el más pequeño.'] },
    { tipo: 'rcode', c: 'd) Tukey al 80 % y Kruskal-Wallis', q: 'Intervalos de Tukey al 80 % (guardados y dibujados) y el test no paramétrico con data=sal.', guia: '<code>TukeyHSD(anovafit, conf.level=0.80)</code>, <code>plot()</code>, <code>kruskal.test(x~f, data=)</code>',
      code: ['tukeyintervals = TukeyHSD(anovafit, conf.level=0.80)', 'plot(tukeyintervals)', 'kruskal.test(salary~cert, data=sal)'],
      out: '(Tukey al 80 %: solo el intervalo A−N queda entero por encima de 0)\n\n\tKruskal-Wallis rank sum test\n\ndata:  salary by cert\nKruskal-Wallis chi-squared = 6.86, df = 3, p-value = 0.0765',
      concl: 'With the Kruskal-Wallis test, as the P value (0.0765) is lower than 0.10, we reject H0 and reach the same conclusion as with ANOVA: salaries differ across certification levels in the population of ALL employees. The Tukey intervals show that the difference is mainly between advanced certification (A) and no certification (N).',
      ck: [REJ, PV, POB, ['tukey|interval|A.?N|N.?A', 'Indicas qué pareja difiere según Tukey']] },
  ] },
],
});
})();
