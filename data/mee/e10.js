(() => {
const { C, REJ, NOREJ, PV, ALFA, POB, CONF } = MEE;
MEE.temas.push({
n: 10, id: 'e10', listo: true, tex: 'serpiente', tol: 0.01,
titulo: 'Simulacro: examen de prácticas (Mock Lab Exam 2026)',
sub: 'Encuesta electoral voting2026.csv (600 personas): tablas y porcentajes, correlación, IC de dos proporciones, IC z, t de dos muestras, P-valor de un z, χ² de independencia y descriptiva de un vector · resuelto con el código de la guía y la corrección del profesor',

explicacion: [
{ t: 'Cómo es el examen de prácticas', html: `
<p>Es un cuestionario en Moodle con <b>espacios en blanco</b> (“Completar espacios en blanco”) y preguntas de <b>respuesta múltiple</b> (“Select all the correct answers”). Trabajas en RStudio con un archivo de datos y copias en Moodle el número que te da R.</p>
<ul><li><b>V/F</b> se contestan con <b>0 = FALSE</b> y <b>1 = TRUE</b>.</li>
<li>Copia los números <b>tal como los da R</b> (con 4 decimales si no te dicen otra cosa).</li>
<li>No todas las preguntas necesitan los datos: si te dan x̄, σ y n, o el valor de z, se resuelve con una fórmula y ${C('qnorm()')} o ${C('pnorm()')}.</li></ul>
<p>Datos del simulacro: ${C('v26 <- read.csv("voting2026.csv", stringsAsFactors=TRUE)')}, con las columnas <b>AgeGroup</b> (18-34, 35-54, 55+), <b>Gender</b>, <b>Vote</b> (FrenteAmplio, Others, PP, PSOE, Undecided, Vox), <b>Age</b> e <b>Income</b>.</p>` },
{ t: 'El primer paso de cada pregunta: ¿descriptiva o inferencia?', html: `
<p>Así lo razona la corrección del profesor:</p>
<ul><li>Si solo piden porcentajes, tablas o gráficos de la muestra → <b>descriptiva</b> (guía, apartado 4: “relationship between variables”).</li>
<li>Si piden un <b>intervalo de confianza</b>, un <b>P-valor</b> o “evidence to claim” → <b>inferencia</b>: busca la fila del procedimiento en la tabla resumen.</li>
<li>Dos variables numéricas → diagrama de dispersión ${C('plot(y ~ x)')} (la respuesta va en el eje Y: “income depends on age”) y ${C('cor(x, y)')}.</li></ul>` },
],

esquema: {
intro: `<p>Mapa de las 8 preguntas del simulacro: qué te piden → qué procedimiento → qué código de la guía.</p>`,
registros: ['Descriptiva', 'Correlación', 'IC p₁ − p₂', 'IC z', 't de dos muestras', 'P-valor z', 'χ²', 'Forma de la distribución'],
casos: [
{ k: 'A', t: 'Tabla resumen',
  mapa: `<div class="tbl"><table><thead><tr><th>Pregunta</th><th>Procedimiento</th><th>Código</th></tr></thead><tbody>
<tr><td>1. % de un grupo que vota X</td><td>Tabla de doble entrada + % por filas o columnas</td><td><code>table()</code>, <code>prop.table(t, margin=1)</code></td></tr>
<tr><td>2. ¿Asociación lineal Age–Income?</td><td>Dispersión + correlación</td><td><code>plot(y ~ x)</code>, <code>cor(x, y)</code></td></tr>
<tr><td>3. IC para p_hombres − p_mujeres</td><td>Dos proporciones</td><td><code>prop.test(x=c(), n=c(), conf.level=.95)$conf.int</code></td></tr>
<tr><td>4. IC de la media con σ conocida</td><td>IC z</td><td><code>xbar + c(-1,1)*qnorm(0.05/2, lower.tail=F)*sigma/sqrt(n)</code></td></tr>
<tr><td>5. ¿Medias de dos grupos distintas?</td><td>t de dos muestras, bilateral</td><td><code>t.test(x, y, alt="two.sided")</code></td></tr>
<tr><td>6. P-valor de un z dado</td><td>Cola según H₁</td><td><code>pnorm(z, lower.tail=F)</code></td></tr>
<tr><td>7. Leer un χ²</td><td>Independencia, gl = (r−1)(c−1)</td><td><code>chisq.test(t)</code>, <code>$expected</code></td></tr>
<tr><td>8. Forma de un vector pequeño</td><td>Descriptiva de una variable</td><td><code>summary()</code>, <code>boxplot()</code>, <code>qqnorm()</code></td></tr></tbody></table></div>` },
],
claves: ['0 = FALSE, 1 = TRUE.', 'Copia el número tal como sale en R.', 'Si te dan x̄, σ y n, no hace falta el archivo.', 'El orden de los vectores en prop.test() y t.test() fija el signo.', 'Observacional → asociación, nunca causalidad.'],
},

test: [
{ q: '“¿Qué porcentaje de los votantes de 55+ vota al PP?” ¿Qué tipo de análisis es?', o: ['Descriptivo: tabla de doble entrada y porcentajes por filas', 'Inferencia: χ²', 'IC para una proporción', 'Regresión'], a: 0, e: 'Corrección del profesor: “is a descriptive analysis because we are not asked for a confidence interval”.', f: 'Mock exam · pregunta 1', k: 'metodo' },
{ q: '“Do the data provide enough evidence to claim that the average income of PP voters is different from that of PSOE voters?”', o: ['t de dos muestras independientes, bilateral', 't emparejada', 'prop.test de dos proporciones', 'χ² de independencia'], a: 0, e: 'Dos grupos distintos de personas, media de una variable numérica, “different” → two.sided.', f: 'Mock exam · pregunta 5', k: 'metodo' },
{ q: 'Te dan n = 50, x̄ = 2.180 € y σ = 900 €. IC del 95 % para la media. ¿Procedimiento?', o: ['IC z con la fórmula (σ conocida)', 't.test() sobre los datos', 'prop.test()', 'IC de Tukey'], a: 0, e: 'Con σ conocida, intervalo z; no hace falta el archivo.', f: 'Mock exam · pregunta 4', k: 'metodo' },
{ q: 'Porcentajes por filas de la tabla twt (cada grupo de edad suma 100):', o: [C('round(prop.table(twt, margin=1)*100, 2)'), C('round(prop.table(twt, margin=2)*100, 2)'), C('prop.table(twt)'), C('twt/600')], a: 0, e: 'margin=1 → filas; margin=2 → columnas.', f: 'Guía 4.1', k: 'codigo' },
{ q: 'Diagrama de dispersión de los ingresos según la edad:', o: [C('plot(v26$Income ~ v26$Age)'), C('plot(v26$Age ~ v26$Income)'), C('boxplot(v26$Income ~ v26$Age)'), C('hist(v26$Income, v26$Age)')], a: 0, e: '“Income depends on age”: y ~ x, con la respuesta delante.', f: 'Mock exam · pregunta 2', k: 'codigo' },
{ q: 'P-valor si H₁: p > 0,70 y z = 1,84:', o: [C('pnorm(1.84, lower.tail = FALSE)'), C('pnorm(1.84)'), C('2*pnorm(1.84, lower.tail = FALSE)'), C('qnorm(1.84, lower.tail = FALSE)')], a: 0, e: 'Unilateral derecho → cola derecha: 0,0329.', f: 'Mock exam · pregunta 6', k: 'codigo' },
{ q: 'El χ² de la tabla 3 × 6 (AgeGroup × Vote) tiene…', o: ['10 gl', '18 gl', '15 gl', '5 gl'], a: 0, e: '(3 − 1)(6 − 1) = 10.', f: 'Mock exam · pregunta 7', k: 'calculo' },
{ q: '“The P value is the probability that vote intention and age group are independent.”', o: ['Verdadero', 'Falso: es la probabilidad de un χ² tan grande o más suponiendo H₀ cierta'], a: 1, e: 'El P-valor no es la probabilidad de H₀.', f: 'Mock exam · pregunta 7', k: 'teoria' },
{ q: 'Alquileres: media 833,3, mediana 730, dos atípicos altos (1.380 y 1.450). ¿Forma?', o: ['Asimétrica a la derecha', 'Asimétrica a la izquierda', 'Simétrica', 'Bimodal'], a: 0, e: 'Media > mediana y cola larga con atípicos por arriba → right skewed.', f: 'Mock exam · pregunta 8', k: 'teoria' },
],

ejercicios: [
{ id: 'e10x1', t: 'P1. Voto por grupo de edad y por género', f: 'Mock exam · pregunta 1 (reconstruida a partir de la corrección)',
  enun: `<p>Con ${C('v26')}: (a) ¿qué porcentaje de los encuestados de <b>55+</b> piensa votar al <b>PP</b>? (b) ¿Qué porcentaje de los votantes de <b>Vox</b> son <b>hombres</b>?</p>`,
  pasos: [
    { tipo: 'rcode', c: 'Tablas', q: 'Haz la tabla AgeGroup × Vote con sus % por filas, y la tabla Gender × Vote con sus % por columnas.', guia: 'Guía 4.1: <code>table(x, y)</code> y <code>round(prop.table(t, margin=…)*100, 2)</code>',
      code: ['twt = table(v26$AgeGroup, v26$Vote)', 'round(prop.table(twt, margin=1)*100, 2)', 'twt2 = table(v26$Gender, v26$Vote)', 'round(prop.table(twt2, margin=2)*100, 2)'],
      out: '        FrenteAmplio Others    PP  PSOE Undecided   Vox\n  18-34         6.49  17.53 18.83 14.94     17.53 24.68\n  35-54         5.07  10.14 26.73 18.89     17.51 21.66\n  55+           5.24  12.23 31.88 27.51     16.16  6.99\n\n         FrenteAmplio Others    PP  PSOE Undecided   Vox\n  female        42.42  58.44 50.62 57.48     68.63 33.66\n  male          57.58  41.56 49.38 42.52     31.37 66.34' },
    { tipo: 'casillas', c: 'Respuestas', campos: [{ l: '% de 55+ que vota PP', v: 31.88, tol: 0.01, fx: '73/229·100' }, { l: '% de votantes de Vox que son hombres', v: 66.34, tol: 0.01, fx: '67/(34 + 67)·100' }],
      sol: ['Fila 55+ (suma 229): 73 votan PP → <b>31,88 %</b>. Es un % por <b>filas</b> (margin=1).', 'Columna Vox (34 mujeres + 67 hombres = 101) → <b>66,34 %</b> hombres. Es un % por <b>columnas</b> (margin=2).', 'Es descriptiva: habla de los encuestados, no de toda la población.'] },
  ] },
{ id: 'e10x2', t: 'P2. Edad e ingresos', f: 'Mock exam · pregunta 2',
  enun: `<p>Estudia la asociación entre la edad (${C('Age')}) y los ingresos (${C('Income')}) de los encuestados. Contesta 0 = FALSE, 1 = TRUE:</p>
<ol><li>There is a positive and linear association between the respondents’ Age and their Income.</li><li>The correlation coefficient between these variables is ___.</li><li>It makes no sense to study the association between two numerical variables.</li></ol>`,
  pasos: [
    { tipo: 'rcode', c: 'Con R', q: 'Diagrama de dispersión (ingresos en el eje Y) y correlación.', guia: 'Guía 4.3: <code>plot(y~x)</code> y <code>cor(x, y)</code>',
      code: [['plot(v26$Income ~ v26$Age)', 'plot(Income ~ Age, data=v26)'], ['cor(v26$Age, v26$Income)', 'cor(v26$Income, v26$Age)']],
      out: '(nube de puntos sin tendencia)\n[1] -0.0085' },
    { tipo: 'casillas', c: 'Espacios en blanco', campos: [{ l: 'Blanco 1 (0/1)', v: 0 }, { l: 'Blanco 2: r', v: -0.0085, tol: 0.0006 }, { l: 'Blanco 3 (0/1)', v: 0 }],
      sol: ['1 → <b>0</b>: r ≈ 0 y la nube no tiene tendencia: no hay asociación lineal.', '2 → <b>−0,0085</b> (cópialo tal como lo da R).', '3 → <b>0</b>: sí tiene sentido; para eso están el diagrama de dispersión y r.'] },
  ] },
{ id: 'e10x3', t: 'P3. IC para p_hombres − p_mujeres que votan Vox', f: 'Mock exam · pregunta 3',
  enun: `<p>Obtain a 95% confidence interval for the difference between the proportion of men and the proportion of women who intend to vote for Vox (p<sub>men</sub> − p<sub>women</sub>). Values of the interval: [ ___ , ___ ]</p>`,
  pasos: [
    { tipo: 'rcode', c: 'Con R', q: 'Cuenta éxitos y tamaños de cada grupo y saca el IC.', guia: 'Guía 7, p. 39 · los hombres van primero porque piden p_men − p_women',
      code: ['xmales = sum(v26$Gender=="male" & v26$Vote=="Vox", na.rm=TRUE)', 'nmales = sum(v26$Gender=="male")', 'xfemales = sum(v26$Gender=="female" & v26$Vote=="Vox", na.rm=TRUE)', 'nfemales = sum(v26$Gender=="female")', 'prop.test(x=c(xmales, xfemales), n=c(nmales, nfemales), conf.level=.95)$conf.int'],
      out: '[1] 0.0660400 0.1929472\nattr(,"conf.level")\n[1] 0.95',
      concl: 'We are 95% confident that the proportion of ALL Spanish men who intend to vote for Vox is between 6.6 and 19.3 percentage points higher than the proportion of women. The interval does not contain 0, so the difference is significant at the 5% level.',
      ck: [CONF, POB, ['contain|contien|0', 'Dices si contiene el 0']] },
    { tipo: 'casillas', c: 'Espacios en blanco', campos: [{ l: 'Límite inferior', v: 0.0660, tol: 0.0002 }, { l: 'Límite superior', v: 0.1929, tol: 0.0002 }],
      sol: ['Hombres 67/283 = 0,2367; mujeres 34/317 = 0,1073.', 'R: <b>[0,0660 ; 0,1929]</b>. Con la fórmula a mano (sin corrección de continuidad) sale algo más estrecho; en el examen copia el de R.', 'Atajo de la corrección: ' + C('prop.test(x=c(67,34), n=c(283, 317))$conf.int') + ' da lo mismo.'] },
  ] },
{ id: 'e10x4', t: 'P4. Ingresos de los indecisos (σ conocida)', f: 'Mock exam · pregunta 4',
  enun: `<p>In a random sample of 50 undecided voters, the average monthly household income was 2,180 euros. Calculate a 95% confidence interval for the population average monthly household income of undecided voters, assuming that σ = 900 euros. [ ___ , ___ ] euros</p>`,
  pasos: [
    { tipo: 'casillas', c: 'A mano', campos: [{ l: 'σ/√n', v: 127.28, tol: 0.01 }, { l: 'z*', v: 1.96, tol: 0.001 }, { l: 'Margen de error', v: 249.46, tol: 0.02 }, { l: 'Límite inferior', v: 1930.54, tol: 0.02 }, { l: 'Límite superior', v: 2429.46, tol: 0.02 }],
      sol: ['σ conocida → IC z: x̄ ± z*·σ/√n.', '900/√50 = <b>127,28</b>; z* = 1,96; ME = <b>249,46</b>.', 'IC = <b>[1.930,54 ; 2.429,46]</b> euros.'] },
    { tipo: 'rcode', c: 'Con R', q: 'Escríbelo con variables, como en la corrección.', guia: 'Lab 3: <code>z = qnorm(0.05/2, lower.tail=F)</code>, <code>me = z*sigma/sqrt(n)</code>',
      code: ['xbar = 2180', 'sigma = 900', 'n = 50', ['z = qnorm(0.05/2, lower.tail=FALSE)', 'z = qnorm(0.05/2, mean=0, sd=1, lower.tail=FALSE)'], 'me = z*sigma/sqrt(n)', ['c(xbar - me, xbar + me)', 'xbar + c(-1,1)*me']],
      out: '[1] 1930.537 2429.463',
      concl: 'We are 95% confident that the mean monthly household income of ALL undecided voters is between 1930.54 and 2429.46 euros.',
      ck: [CONF, POB] },
  ] },
{ id: 'e10x5', t: 'P5. Ingresos de votantes del PP y del PSOE', f: 'Mock exam · pregunta 5',
  enun: `<p>Do the data from this survey provide enough evidence to claim that the average monthly household income (Income) of PP voters is different from the average monthly household income of PSOE voters? The P value of the appropriate test is P = ___</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'Hipótesis', q: '¿Qué hipótesis?', o: ['H₀: µ_PP = µ_PSOE · H₁: µ_PP ≠ µ_PSOE', 'H₀: µ_PP = µ_PSOE · H₁: µ_PP > µ_PSOE', 'H₀: p_PP = p_PSOE', 'H₀: x̄_PP = x̄_PSOE'], a: 0, e: '“different” → bilateral.' },
    { tipo: 'rcode', c: 'Con R', q: 'Separa los ingresos de cada grupo y haz el test.', guia: 'Guía 6, p. 34: <code>x = v$var[v$grupo=="…"]</code> y <code>t.test(x, y, alt)</code>',
      code: ['incPP = v26$Income[v26$Vote=="PP"]', 'incPSOE = v26$Income[v26$Vote=="PSOE"]', ['t.test(incPP, incPSOE, alt="two.sided")', 't.test(incPP, incPSOE)']],
      out: '\tWelch Two Sample t-test\n\ndata:  incPP and incPSOE\nt = 2.9509, df = 257.85, p-value = 0.00346\nalternative hypothesis: true difference in means is not equal to 0\n95 percent confidence interval:\n 166.6236 835.0653\nsample estimates:\nmean of x mean of y \n 2726.750  2225.906 ',
      concl: 'As the P value (0.00346) is lower than 0.05, we reject H0. The results are significant at the 5% level. We conclude that the mean monthly household income of ALL PP voters is different from that of PSOE voters: PP voters earn on average between 167 and 835 euros more (95% confidence).',
      ck: [REJ, PV, ALFA, POB] },
    { tipo: 'casillas', c: 'Espacio en blanco', campos: [{ l: 'P', v: 0.00346, tol: 0.00002 }], sol: ['P = <b>0,00346</b>.', 'Condiciones: n = 160 y 127, ambas ≥ 40 → la t es segura aunque los ingresos no sean Normales.'] },
  ] },
{ id: 'e10x6', t: 'P6. ¿Más del 70 % irá seguro a votar?', f: 'Mock exam · pregunta 6',
  enun: `<p>A polling firm wants to know whether the proportion of Spanish voters who are sure to vote in the general election is larger than 70%. In a random sample of more than 800 respondents, the hypothesis test gave z = 1.84. The P value of this test is P = ___</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'Cola', q: 'H₀: p = 0,70. ¿Qué cola usas?', o: ['Derecha: H₁: p > 0,70 → P(Z > 1,84)', 'Izquierda: P(Z < 1,84)', 'Bilateral: 2·P(Z > 1,84)', 'Ninguna: hace falta el archivo'], a: 0, e: '“larger than” → unilateral derecho. Por eso lower.tail = FALSE.' },
    { tipo: 'rcode', c: 'Con R', q: 'Calcula el P-valor.', guia: '<code>pnorm(z, lower.tail=F)</code> (guía 5.1)',
      code: [['pnorm(1.84, lower.tail = FALSE)', 'pnorm(1.84, mean=0, sd=1, lower.tail = FALSE)', '1 - pnorm(1.84)']],
      out: '[1] 0.03288412',
      concl: 'As the P value (0.0329) is lower than 0.05, we reject H0: there is evidence that more than 70% of ALL Spanish voters are sure to vote. At the 1% level the result would not be significant.',
      ck: [REJ, PV, ALFA, POB] },
    { tipo: 'casillas', c: 'Espacio en blanco', campos: [{ l: 'P', v: 0.0329, tol: 0.0001 }], sol: ['P = P(Z &gt; 1,84) = <b>0,0329</b>.', 'Si fuera bilateral sería 0,0658 (otro resultado), por eso importa la cola.'] },
  ] },
{ id: 'e10x7', t: 'P7. Voto y grupo de edad (χ²)', f: 'Mock exam · pregunta 7',
  enun: `<p>Considering only the following analysis (no additional tests):</p>
<pre>t <- table(AgeGroup, Vote)
      FrenteAmplio Others PP PSOE Undecided Vox
18-34           10     27 29   23        27  38
35-54           11     22 58   41        38  47
55+             12     28 73   63        37  16
chisq.test(t)
X-squared = 39.881, df = ??, p-value = 1.778e-05
chisq.test(t)$expected
      FrenteAmplio Others   PP PSOE Undecided  Vox
18-34          8.5   19.8 41.1 32.6      26.2 25.9
35-54         11.9   27.8 57.9 45.9      36.9 36.5
55+           12.6   29.4 61.1 48.5      38.9 38.5</pre>
<p>Select all the correct answers (α = 5 %). Marca cada afirmación con 1 (correcta) o 0 (incorrecta):</p>
<p>A. The chi-squared test can be safely used in this study because all the expected counts are larger than 5.<br>B. The NULL hypothesis in this test claims that the proportion of Vox voters is different in the three age groups.<br>C. The data provide evidence that vote intention is related to the age group of the voter.<br>D. The P value is the probability that vote intention and age group are independent.<br>E. The data prove that being young causes people to vote for Vox.<br>F. The test has 10 degrees of freedom because there are 3 age groups and 6 categories of vote.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Marca 1 o 0', campos: [{ l: 'A', v: 1 }, { l: 'B', v: 0 }, { l: 'C', v: 1 }, { l: 'D', v: 0 }, { l: 'E', v: 0 }, { l: 'F', v: 1 }],
      sol: ['<b>A = 1</b>: el menor esperado es 8,5 &gt; 5.', '<b>B = 0</b>: H₀ dice que voto y edad son <b>independientes</b>; “la proporción es distinta” sería H₁, y además solo de Vox.', '<b>C = 1</b>: P = 1,778·10⁻⁵ &lt; 0,05 → se rechaza H₀.', '<b>D = 0</b>: el P-valor es la probabilidad de un χ² tan grande o más suponiendo H₀ cierta, no la de que H₀ sea cierta.', '<b>E = 0</b>: es una encuesta (estudio observacional): asociación, no causalidad.', '<b>F = 1</b>: (3 − 1)(6 − 1) = 10.', 'Respuestas correctas: <b>A, C y F</b>.'] },
  ] },
{ id: 'e10x8', t: 'P8. Alquileres mensuales', f: 'Mock exam · pregunta 8 (reconstruida a partir de la corrección)',
  enun: `<pre>rent = c(650, 720, 580, 900, 760, 690, 1450, 700, 820, 610, 1380, 740)</pre><p>Describe el centro, los atípicos y la forma de la distribución de los alquileres.</p>`,
  pasos: [
    { tipo: 'rcode', c: 'Con R', q: 'Resumen, boxplot horizontal, atípicos y QQ-plot.', guia: 'Guía 3.2: <code>summary()</code>, <code>boxplot(x, horizontal=TRUE)</code>, <code>boxplot.stats(x)$out</code>, <code>qqnorm(x)</code>',
      code: ['summary(rent)', ['boxplot(rent, horizontal=TRUE)', 'boxplot(rent)'], 'boxplot.stats(rent)$out', 'qqnorm(rent)'],
      out: '   Min. 1st Qu.  Median    Mean 3rd Qu.    Max. \n  580.0   680.0   730.0   833.3   840.0  1450.0 \n\n[1] 1450 1380' },
    { tipo: 'casillas', c: 'Lectura', campos: [{ l: 'Mediana', v: 730 }, { l: 'Media', v: 833.3, tol: 0.05 }, { l: 'Número de atípicos', v: 2 }, { l: 'IQR', v: 160 }],
      sol: ['Mediana = <b>730</b>; media = <b>833,3</b>.', 'IQR = 840 − 680 = <b>160</b>; límite superior = 840 + 1,5·160 = 1.080 → <b>2 atípicos</b>: 1.380 y 1.450.'] },
    { tipo: 'eleccion', c: 'Forma', q: '¿Cómo es la distribución?', o: ['Asimétrica a la derecha (right skewed)', 'Asimétrica a la izquierda', 'Simétrica', 'Normal'], a: 0, e: 'La media (833,3) está muy por encima de la mediana (730), arrastrada por los dos atípicos altos: cola larga a la derecha. En tu notebook dudabas entre izquierda y derecha: los atípicos <b>altos</b> y media &gt; mediana indican <b>derecha</b>. El QQ-plot se curva hacia arriba al final.' },
  ] },
],
});
})();
