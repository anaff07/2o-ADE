(() => {
const { C, REJ, NOREJ, PV, ALFA, POB, CONF } = MEE;
MEE.temas.push({
n: 9, id: 'e9', listo: true, tex: 'torre', tol: 0.01,
titulo: 'Regresión lineal simple',
sub: 'Diagrama de dispersión, correlación r, recta de mínimos cuadrados, interpretación de b₀ y b₁, R², residuos y validación, observaciones influyentes, precauciones, inferencia sobre β₁ (t y F), tabla ANOVA de la regresión y predicción · H9 · guía de R, apartado 4.3',

explicacion: [
{ t: '1. Relación entre dos variables numéricas', html: `
<p>Variable <b>explicativa</b> x (eje horizontal) y variable <b>respuesta</b> y. Primero, el <b>diagrama de dispersión</b>: ${C('plot(y~x)')}. Describe <b>forma</b> (lineal o curva), <b>dirección</b> (positiva/negativa), <b>fuerza</b> y <b>atípicos</b>.</p>
<p><b>Correlación r</b>: mide dirección y fuerza de la relación <b>lineal</b>. −1 ≤ r ≤ 1; |r| &gt; 0,8 se considera fuerte. No tiene unidades, no distingue x de y, y <b>no es resistente</b> a atípicos. R: ${C('cor(q$height, q$span, use="complete.obs")')} → 0,505.</p>` },
{ t: '2. La recta de mínimos cuadrados', html: `
<p style="font-family:var(--mono)"><b>ŷ = b₀ + b₁·x</b> &nbsp;·&nbsp; b₁ = r · s<sub>y</sub>/s<sub>x</sub> &nbsp;·&nbsp; b₀ = ȳ − b₁·x̄</p>
<ul><li><b>b₁ (pendiente)</b>: cambio medio de y cuando x aumenta una unidad. Ejemplo: Weight = −107,91 + 0,996·Height → cada cm más de altura supone, en media, 0,996 kg más.</li>
<li><b>b₀</b>: valor previsto de y con x = 0. Solo tiene sentido si x = 0 está dentro del rango de los datos (un peso de −107,91 kg con altura 0 no lo tiene).</li>
<li><b>Residuo</b> = observado − previsto = y − ŷ. Si es positivo, el modelo <b>infraestima</b>.</li>
<li><b>R² = r²</b>: proporción de la variabilidad de y explicada por la recta.</li></ul>
<p>R (guía 4.3): ${C('fm = lm(span~height, data=q, na.action="na.exclude")')}, ${C('summary(fm)')}, ${C('coefficients(fm)')}, ${C('residuals(fm)')}, ${C('fitted(fm)')} y, sobre el gráfico, ${C('abline(fm, col="blue")')}.</p>` },
{ t: '3. Residuos y validación', html: `
<p>Gráfico de residuos frente a x o frente a ŷ:</p>
<ul><li>Nube aleatoria alrededor de 0 → modelo adecuado.</li>
<li><b>Curva</b> → relación no lineal.</li>
<li><b>Embudo</b> (abanico) → varianza no constante (heterocedasticidad).</li>
<li>Tendencia frente al orden → falta de independencia.</li>
<li>QQ-plot de residuos torcido → errores no Normales.</li></ul>
<p><b>Atípico</b>: residuo grande. <b>Influyente</b>: si se quita, la recta cambia mucho (suele ser extremo en x). No se elimina sin motivo: si es un error se corrige; si es válido, se informa de su efecto (Honda Insight).</p>` },
{ t: '4. Precauciones', html: `
<ul><li><b>Solo relaciones lineales.</b></li>
<li><b>No resistentes</b> a puntos influyentes.</li>
<li><b>No extrapolar</b> fuera del rango de x (predecir ventas si la publicidad se multiplica por 10).</li>
<li><b>Variables ocultas</b> y <b>asociación ≠ causalidad</b> (más supermercados ↔ menos obesidad: la renta puede explicar ambas). Solo un experimento aleatorizado demuestra causalidad.</li>
<li>Un R² alto <b>no</b> garantiza un modelo válido: hay que mirar los residuos.</li></ul>` },
{ t: '5. Inferencia', html: `
<p>Modelo: y = β₀ + β₁x + ε, con ε ~ N(0, σ) independientes y σ constante (la x <b>no</b> tiene que ser Normal). σ se estima con s = √(SSE/(n − 2)) (“Residual standard error”).</p>
<p style="font-family:var(--mono)">H₀: β₁ = 0 (no hay relación lineal) · t = b₁/SE(b₁), gl = <b>n − 2</b> &nbsp;·&nbsp; IC: b₁ ± t*<sub>n−2</sub>·SE(b₁)</p>
<p><b>Tabla ANOVA de la regresión</b>: SST = SSM + SSE; gl 1 y n − 2; F = MSM/MSE. En regresión simple <b>F = t²</b> y dan el mismo P-valor. R² = SSM/SST.</p>
<p>R: ${C('confint(fm)')} da los IC de β₀ y β₁; ${C('predict(fm, newdata=data.frame(height=170), interval="prediction")')} da una predicción con su intervalo.</p>
<p>Ejemplo de la guía: b₁ = 0,165 (SE 0,01789), t = 9,223, P &lt; 2e-16, R² = 0,2546: la altura explica el 25,5 % de la variabilidad del palmo.</p>` },
],

esquema: {
intro: `<p>Dos variables numéricas: <b>describir</b> (gráfico, r, recta, R²), <b>validar</b> (residuos) e <b>inferir</b> (t/F para β₁, IC, predicción).</p>`,
registros: ['Recta', 'Interpretación', 'Residuos', 'Inferencia', 'Tabla ANOVA'],
casos: [
{ k: 'A', t: 'Describir',
  mapa: `<div class="chain"><span class="nd">plot(y~x)</span><span class="ar">cor(x, y)</span><span class="nd">r</span><span class="ar">fm = lm(y~x)</span><span class="nd k">ŷ = b₀ + b₁x</span><span class="ar">r²</span><span class="nd">% explicado</span></div>`,
  formulas: [['Pendiente', 'b₁ = r·s_y/s_x'], ['Ordenada', 'b₀ = ȳ − b₁·x̄'], ['Predicción', 'ŷ = b₀ + b₁·x'], ['Residuo', 'e = y − ŷ'], ['R²', 'r² = SSM/SST']] },
{ k: 'B', t: 'Inferencia',
  mapa: `<div class="chain"><span class="nd">summary(fm)</span><span class="ar">t = b₁/SE(b₁), gl n − 2</span><span class="nd">P</span><span class="ar">IC</span><span class="nd k">confint(fm)</span></div>
<div class="eq"><span class="box">SST = SSM + SSE</span> <span class="box">gl: 1 + (n − 2) = n − 1</span> <span class="box">F = MSM/MSE = t²</span></div>`,
  formulas: [['IC β₁', 'b₁ ± t*(n − 2)·SE(b₁)'], ['s', '√(SSE/(n − 2)) = √MSE'], ['F', '(SSM/1)/(SSE/(n − 2))']] },
],
claves: ['Pendiente = cambio medio de y por unidad de x.', 'Residuo = observado − previsto.', 'gl de los residuos: n − 2.', 'En regresión simple F = t² para β₁.', 'Correlación no es causalidad; no extrapolar.'],
},

test: [
{ q: 'Se quiere describir cómo cambia la permeabilidad de un material con la temperatura de inyección (120 muestras). ¿Método?', o: ['ANOVA', 'Regresión lineal simple: y = permeabilidad, x = temperatura', 'χ²', 't de dos muestras'], a: 1, e: 'Dos variables numéricas, una explica la otra. gl residuales = 118.', f: 'H9 · ejercicio 5', k: 'metodo' },
{ q: 'Un banco quiere saber si el gasto con tarjeta se relaciona linealmente con la renta. ¿Qué contraste?', o: ['t para β₁ (H₀: β₁ = 0) en la regresión', 'χ² de independencia', 'ANOVA de un factor', 'prop.test'], a: 0, e: 'β₁ = 0 significa que no hay relación lineal.', f: 'H9', k: 'metodo' },
{ q: 'Ajusta la recta del palmo según la altura (data frame q, con NA):', o: [C('fm = lm(span~height, data=q, na.action="na.exclude")'), C('fm = lm(height~span, data=q)'), C('fm = cor(span, height)'), C('fm = aov(span~height, data=q)')], a: 0, e: 'Guía 4.3, p. 28: respuesta ~ explicativa.', f: 'Guía 4.3', k: 'codigo' },
{ q: 'Dibuja la recta ajustada fm en azul sobre el diagrama de dispersión:', o: [C('abline(fm, col="blue")'), C('lines(fm, "blue")'), C('plot(fm, col="blue")'), C('abline(h=fm)')], a: 0, e: 'Guía 4.3, p. 28.', f: 'Guía 4.3', k: 'codigo' },
{ q: 'Correlación entre altura y palmo con valores perdidos:', o: [C('cor(q$height, q$span, use="complete.obs")'), C('cor(q$height, q$span, na.rm=TRUE)'), C('r(q$height, q$span)'), C('cor(q$height ~ q$span)')], a: 0, e: 'cor() usa use="complete.obs", no na.rm.', f: 'Guía 4.3', k: 'codigo' },
{ q: 'IC del 95 % para β₀ y β₁ del modelo fm:', o: [C('confint(fm)'), C('summary(fm)$conf.int'), C('t.test(fm)$conf.int'), C('coefficients(fm, conf=0.95)')], a: 0, e: 'confint() con level=0.95 por defecto.', f: 'Resumen con R', k: 'codigo' },
{ q: 'Valores ajustados ŷ y residuos del modelo:', o: [C('fitted(fm)') + ' y ' + C('residuals(fm)'), C('predict(fm)$res'), C('summary(fm)$fitted'), C('coefficients(fm)')], a: 0, e: 'Guía 4.3, p. 28.', f: 'Guía 4.3', k: 'codigo' },
{ q: '“Con n = 40, el estadístico t para H₀: β₁ = 0 sigue una t₃₃.” ¿Qué está mal?', o: ['Nada', 'Los gl son n − 2 = 38, y sigue una t solo si H₀ es cierta', 'Debería ser una Normal', 'Debería ser una F'], a: 1, e: 'H9, ejercicio 8.', f: 'H9 · ejercicio 8', k: 'teoria' },
{ q: '¿Cuál NO es una hipótesis del modelo de regresión simple?', o: ['Errores independientes', 'Errores Normales con σ constante', 'Que la variable explicativa x sea Normal', 'Relación lineal entre la media de y y x'], a: 2, e: 'Sobre x no se supone nada.', f: 'H9 · ejercicio 8', k: 'teoria' },
{ q: 'Un gráfico de residuos frente a ŷ con forma de embudo indica…', o: ['Relación no lineal', 'Varianza no constante (heterocedasticidad)', 'Que el modelo es perfecto', 'Correlación negativa'], a: 1, e: 'Curva → no lineal; embudo → σ no constante.', f: 'H9 · ejercicio 7', k: 'teoria' },
{ q: 'Más empleados ↔ más beneficio en un sector. “Contratar aumentará el beneficio.” ¿Qué precaución falla?', o: ['Extrapolación', 'Asociación no implica causalidad (el tamaño de la empresa puede explicar ambas)', 'R² bajo', 'Falta de Normalidad'], a: 1, e: 'H9, ejercicio 4.', f: 'H9 · ejercicio 4', k: 'teoria' },
{ q: 'Weight = −107,91 + 0,996·Height. ¿Peso previsto para 170 cm y residuo si pesa 65 kg?', o: ['61,41 y +3,59 (infraestima)', '61,41 y −3,59', '65 y 0', '169,3 y −104,3'], a: 0, e: '−107,91 + 0,996·170 = 61,41; 65 − 61,41 = 3,59.', f: 'H9 · ejercicio 2', k: 'calculo' },
{ q: 'b₁ = 0,856, SE = 0,038, n = 22. IC del 95 % para β₁:', o: ['[0,777 ; 0,935]', '[0,781 ; 0,931]', '[0,818 ; 0,894]', '[0,70 ; 1,01]'], a: 0, e: 't*₂₀ = 2,086 → 0,856 ± 0,079.', f: 'H9 · ejercicio 9', k: 'calculo' },
],

ejercicios: [
{ id: 'e9x1', t: 'Coches deportivos: inferencia', f: 'H9 · ejercicios 1 y 9',
  enun: `<p>Consumo en autopista (highway) frente a ciudad (city), en mpg, para 22 coches:</p>
<pre>            Estimate Std. Error t value Pr(>|t|)
(Intercept)    9.140      0.821   11.13 5.04e-10 ***
city           0.856      0.038   22.49 1.14e-15 ***
Residual standard error: 1.608 on 20 DF
F-statistic: 505.7 on ?? and ?? DF,  p-value: 1.14e-15</pre>`,
  pasos: [
    { tipo: 'casillas', c: 'Lectura', campos: [{ l: 'gl 1 de F', v: 1 }, { l: 'gl 2 de F', v: 20 }, { l: 'Predicción para 20 mpg en ciudad', v: 26.26, tol: 0.03, fx: '9,14 + 0,856·20' }, { l: 'Residuo si hace 26 mpg', v: -0.26, tol: 0.03 }],
      sol: ['F tiene gl <b>1</b> y <b>n − 2 = 20</b>.', 'ŷ = 9,14 + 0,856·20 = <b>26,26</b> mpg.', 'Residuo = 26 − 26,26 = <b>−0,26</b>: el modelo sobreestima un poco.', 'b₁: cada mpg más en ciudad supone, en media, 0,856 mpg más en autopista.'] },
    { tipo: 'casillas', c: 'IC para β₁', campos: [{ l: 't* (gl 20)', v: 2.086, tol: 0.002 }, { l: 'Límite inferior', v: 0.777, tol: 0.002 }, { l: 'Límite superior', v: 0.935, tol: 0.002 }],
      sol: ['t* = qt(0.05/2, df=20, lower.tail=F) = <b>2,086</b>.', 'IC = 0,856 ± 2,086·0,038 = 0,856 ± 0,079 = <b>[0,777 ; 0,935]</b>.', 'No contiene el 0 → relación lineal significativa, coherente con t = 22,49 y F = 505,7 ≈ 22,49².'] },
    { tipo: 'eleccion', c: 'Test F', q: '¿Qué contrasta aquí el F global y qué concluyes?', o: ['H₀: β₀ = 0; se rechaza', 'H₀: β₁ = 0 (el modelo no explica nada); P = 1,14e-15 → se rechaza: el consumo en ciudad explica significativamente el de autopista', 'H₀: los residuos son Normales', 'H₀: r = 1'], a: 1, e: 'En regresión simple el F y el t de β₁ son el mismo contraste (F = t²).' },
  ] },
{ id: 'e9x2', t: 'Tabla ANOVA de la regresión', f: 'H9 · ejercicio 6',
  enun: `<p>Completa la tabla y contrasta al 5 %:</p><div class="tbl"><table><thead><tr><th>Fuente</th><th>gl</th><th>SS</th></tr></thead><tbody><tr><td>Modelo</td><td></td><td>105</td></tr><tr><td>Error</td><td></td><td></td></tr><tr><td>Total</td><td>75</td><td>505</td></tr></tbody></table></div>`,
  pasos: [
    { tipo: 'tabla', c: 'Tabla ANOVA', cab: ['Fuente', 'gl', 'SS', 'MS', 'F'], pedir0: true, tol: 0.02, fx: ['', '1 · n − 2 · n − 1', 'SSE = SST − SSM', 'SS/gl', 'MSM/MSE'],
      filas: [['Modelo', 1, 105, 105, 19.43], ['Error', 74, 400, 5.405, null], ['Total', 75, 505, null, null]],
      e: 'n − 1 = 75 → n = 76; gl error = 74. SSE = 505 − 105 = 400; MSE = 400/74 = 5,405; F = 105/5,405 = 19,43.' },
    { tipo: 'casillas', c: 'P-valor y R²', campos: [{ l: 'P-valor', v: 0.000035, tol: 0.00001, fx: 'pf(19.43, 1, 74, lower.tail=F)' }, { l: 'R²', v: 0.208, tol: 0.002, fx: 'SSM/SST' }],
      sol: ['P = 3,5·10⁻⁵ &lt; 0,05 → se rechaza H₀: β₁ = 0. Hay relación lineal significativa.', 'R² = 105/505 = <b>0,208</b>: el modelo explica solo el 20,8 % de la variabilidad de y. Significativo, pero con poca capacidad predictiva.'] },
  ] },
{ id: 'e9x3', t: 'Palmo de la mano y altura (guía)', f: 'Guía de R · apartado 4.3',
  enun: `<p>Con el cuestionario ${C('q')}: ¿se puede describir el palmo de la mano (${C('span')}) a partir de la altura (${C('height')})? Hay valores perdidos.</p>`,
  pasos: [
    { tipo: 'rcode', c: 'Con R', q: 'Ajusta el modelo, muestra el resumen, haz el diagrama con la recta en azul y los IC de los coeficientes.', guia: 'Guía 4.3, p. 28: <code>lm(y~x, data=, na.action="na.exclude")</code>, <code>summary()</code>, <code>plot(y~x, data=)</code>, <code>abline(fm, col="blue")</code> · <code>confint(fm)</code>',
      code: ['fm = lm(span~height, data=q, na.action="na.exclude")', 'summary(fm)', 'plot(span~height, data=q)', 'abline(fm, col="blue")', 'confint(fm)'],
      out: 'Coefficients:\n            Estimate Std. Error t value Pr(>|t|)    \n(Intercept) -8.57879    3.11755  -2.752  0.00636 ** \nheight       0.16500    0.01789   9.223  < 2e-16 ***\n\nResidual standard error: 2.335 on 249 degrees of freedom\n  (19 observations deleted due to missingness)\nMultiple R-squared:  0.2546,\tAdjusted R-squared:  0.2516 \nF-statistic: 85.06 on 1 and 249 DF,  p-value: < 2.2e-16\n\n                 2.5 %     97.5 %\n(Intercept) -14.71900 -2.4385800\nheight        0.12977  0.2002300',
      concl: 'For ALL students, each additional cm of height is associated with an increase of 0.165 cm in the mean span of the writing hand (95% confidence interval 0.13 to 0.20). As the P value of the slope (< 2e-16) is lower than 0.05, we reject H0: β1 = 0, so there is a significant linear relationship. However, R² = 0.2546: height explains only 25.5% of the variation in span.',
      ck: [REJ, PV, POB, ['0[.,]165|slope|pendiente|cm', 'Interpretas la pendiente en el contexto'], ['0[.,]25|25[.,]?5? ?%|R.?2|r.?squared|R²', 'Interpretas R²']] },
    { tipo: 'casillas', c: 'A mano', campos: [{ l: 'Palmo previsto con 180 cm', v: 21.12, tol: 0.02, fx: '−8,579 + 0,165·180' }, { l: 'Límite inferior IC β₁', v: 0.1298, tol: 0.0005, fx: '0,165 − 1,9696·0,01789' }, { l: 'gl residuales', v: 249 }],
      sol: ['ŷ = −8,579 + 0,165·180 = <b>21,12</b> cm.', 'IC β₁ = 0,165 ± 1,9696·0,01789 = <b>[0,1298 ; 0,2002]</b>.', 'gl = n − 2 = <b>249</b> (251 alumnos con los dos datos).'] },
  ] },
{ id: 'e9x4', t: 'Cerebros de mamíferos', f: 'H9 · ejercicio 11',
  enun: `<p>96 especies: peso medio del cerebro (g) frente a peso corporal (kg). Regresión: b₀ = 74,93, b₁ = 1,33, s = 256,6, R² = 74,65 %. El elefante africano está muy alejado del resto.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Predicción', campos: [{ l: 'Cerebro previsto con 600 kg', v: 872.93, tol: 0.05 }],
      sol: ['ŷ = 74,93 + 1,33·600 = <b>872,93</b> g.', 'Cada kg de peso corporal más se asocia, en media, a 1,33 g más de cerebro; el peso corporal explica el 74,65 % de la variabilidad.'] },
    { tipo: 'eleccion', c: 'Validación', q: 'Si quitas el elefante africano, ¿qué esperas que pase con r?', o: ['Nada', 'Probablemente baja: es un punto muy extremo en x que está sobre la tendencia y “tira” de la correlación', 'Sube siempre', 'Pasa a ser negativo'], a: 1, e: 'r no es resistente. La relación es muy asimétrica: una transformación logarítmica de las dos variables mejoraría el ajuste.' },
  ] },
],
});
})();
