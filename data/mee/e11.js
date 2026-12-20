(() => {
const { C, REJ, NOREJ, PV, ALFA, POB, CONF } = MEE;
MEE.temas.push({
n: 11, id: 'e11', listo: true, tex: 'mosaico', tol: 0.01,
titulo: 'Exámenes finales resueltos (enero 2025 y junio 2026)',
sub: 'Examen escrito con salidas de R: diseño de experimentos, prop.test, t de una muestra con valores críticos, ANOVA y Tukey, muestreo estratificado, distribución de p̂, t de dos muestras y Wilcoxon · el de enero de 2026 está repartido en los temas 2, 4, 7 y 8',

explicacion: [
{ t: 'Cómo es el examen final escrito', html: `
<p>Tres o cuatro problemas de 3–4 puntos sobre un caso real (bulos tras la DANA, una startup, bodegas, modelos de Machine Learning…). Casi siempre te dan la <b>salida de R</b> y piden <b>interpretarla</b>; no hay que programar.</p>
<p>La cabecera del examen lo dice: <b>“se debe especificar y definir las variables y los parámetros implicados, aunque no se pida”</b>. En cada apartado:</p>
<ol><li><b>Variable respuesta</b> y, si hay, <b>factor</b> con sus niveles.</li>
<li><b>Parámetros</b> en palabras: “µᵢ = valoración media en Google de TODAS las bodegas de la ubicación i”.</li>
<li><b>H₀ y H₁</b> sobre esos parámetros.</li>
<li><b>Decisión</b> con P frente a α (ojo: a veces α = 1 %).</li>
<li><b>Conclusión en el contexto</b> del problema.</li></ol>
<h4>Lo que más se repite</h4>
<ul><li>Diseño de un experimento completamente aleatorizado: grupos, tamaño, asignación al azar, factor, niveles, respuesta y estructura del archivo de datos (filas = unidades, columnas = variables).</li>
<li>Interpretar el <b>P-valor</b> en el contexto: “si H₀ fuera cierta, la probabilidad de obtener un resultado tan extremo o más que el observado sería…”.</li>
<li>Rellenar los <b>gl</b> o el P-valor que faltan en una salida (con una tabla de qt/pt/qnorm/pnorm ya calculados).</li>
<li>ANOVA + intervalos de Tukey: qué parejas no contienen el 0.</li>
<li>Cuándo usar Wilcoxon o Kruskal-Wallis en lugar de t o ANOVA.</li>
<li>Crítica del muestreo (bases de datos de una empresa de encuestas, voluntarios…).</li></ul>
<p><b>Enero de 2026</b>: P1 (diseño en bloques) está en el Tema 2; P2 (nivel de significación) en el Tema 4; P3 (ANOVA de materiales) en el Tema 8; P4 (V/F) en los temas 7 y 8.</p>` },
],

esquema: {
intro: `<p>Plantilla de respuesta para cualquier problema del examen escrito.</p>`,
registros: ['Definir', 'Hipótesis', 'Leer la salida', 'Decidir', 'Concluir'],
casos: [
{ k: 'A', t: 'Plantilla',
  mapa: `<div class="chain"><span class="nd">Variable y parámetro (ALL…)</span><span class="ar">H₀ / H₁</span><span class="nd">Salida de R: estadístico, gl, P</span><span class="ar">P vs α</span><span class="nd k">Conclusión en contexto</span></div>
<div class="eq"><span class="box">P ≤ α → rechazo H₀ → “hay evidencia de…”</span> <span class="box">P &gt; α → no rechazo → “no hay evidencia suficiente de…”</span></div>
<div class="eq"><span class="nt">Valor crítico unilateral derecho: qt(α, df, lower.tail=F) · región de rechazo: t &gt; t*</span></div>` },
],
claves: ['Define siempre variables y parámetros.', 'Mira qué α te dan (5 % o 1 %).', 'P-valor: probabilidad suponiendo H₀ cierta.', 'Tukey: intervalos sin el 0 → diferencia.', 'Encuesta de una base de datos propia ≠ muestra aleatoria de la población.'],
},

test: [
{ q: 'Se quiere saber si los estudiantes comparten más las noticias falsas que indignan que las noticias veraces con datos (200 estudiantes). ¿Diseño?', o: ['Experimento completamente aleatorizado: 2 grupos de 100 asignados al azar; factor = tipo de noticia (falsa que indigna / veraz con datos); respuesta = la comparte o no', 'Encuesta a 200 estudiantes', 'Diseño emparejado con 200 parejas', 'Estudio observacional de sus móviles'], a: 0, e: 'Examen de 13/01/2025, 1a.', f: 'Examen 13/01/2025', k: 'metodo' },
{ q: 'En ese experimento, ¿qué contraste comprueba el objetivo?', o: ['Dos proporciones: H₀: p_falsa = p_veraz · H₁: p_falsa > p_veraz', 't de dos muestras', 'χ² de bondad de ajuste', 'ANOVA'], a: 0, e: 'Respuesta sí/no (compartir) en dos grupos.', f: 'Examen 13/01/2025', k: 'metodo' },
{ q: 'Se seleccionan empresas al azar dentro de cada sección CNAE. ¿Muestreo?', o: ['Estratificado', 'Aleatorio simple', 'Por conglomerados', 'Sistemático'], a: 0, e: 'Estratos = secciones CNAE; con un m.a.s. las clases más frecuentes dominarían la muestra.', f: 'Examen 10/06/2026', k: 'metodo' },
{ q: 'Notas con y sin IA, dos grupos de 10, H₁: con IA mayor, varianzas supuestas iguales:', o: [C('t.test(con_IA, sin_IA, alternative = "greater", var.equal = TRUE)'), C('t.test(sin_IA, con_IA, alternative = "greater", var.equal = TRUE)'), C('t.test(con_IA, sin_IA, paired = TRUE)'), C('wilcox.test(con_IA - sin_IA)')], a: 0, e: 'El primer vector es el que se cree mayor.', f: 'Examen 10/06/2026', k: 'codigo' },
{ q: 'Valor crítico de un t unilateral derecho al 5 % con 49 gl:', o: [C('qt(0.05, df=49, lower.tail=FALSE)') + ' = 1,6766', C('qnorm(0.05, lower.tail=FALSE)') + ' = 1,6449', C('pt(0.05, df=49, lower.tail=FALSE)'), C('qt(0.025, df=49)')], a: 0, e: 'σ desconocida → t; unilateral → toda α en una cola.', f: 'Examen 13/01/2025', k: 'codigo' },
{ q: 'Una empresa de encuestas da 50 respuestas de su base de datos. ¿Crítica?', o: ['Ninguna: n = 50 es suficiente', 'No es una muestra aleatoria de la generación Z: es una base de datos propia (sesgo de selección / falta de cobertura); n = 50 además es pequeño', 'Debería haber preguntado más cosas', 'El precio no es una variable'], a: 1, e: 'Examen de 13/01/2025, 2c.', f: 'Examen 13/01/2025', k: 'teoria' },
{ q: 'P-valor del ANOVA = 0,00122 con α = 1 %:', o: ['Se rechaza H₀: la valoración media difiere según la ubicación', 'No se rechaza porque α es muy pequeño', 'Las tres medias son distintas entre sí', 'Hay que usar Kruskal-Wallis'], a: 0, e: '0,00122 &lt; 0,01. El ANOVA no dice cuáles difieren: eso es Tukey.', f: 'Examen 13/01/2025', k: 'teoria' },
{ q: 'p = 0,6, n = 100. ¿Desviación típica de p̂?', o: ['0,049', '0,24', '0,0024', '0,6'], a: 0, e: '√(0,6·0,4/100).', f: 'Examen 10/06/2026', k: 'calculo' },
],

ejercicios: [
{ id: 'e11x1', t: 'Por qué los datos no frenan los bulos', f: 'Examen 13/01/2025 · problema 1 (3 puntos)',
  enun: `<p>Las publicaciones con información errónea provocan más indignación y eso facilita su difusión. Se quiere un experimento con <b>200 estudiantes de ADE</b> para saber si están más dispuestos a compartir información errónea que provoque indignación que noticias veraces que aporten datos. Un software registra en el móvil si una noticia recibida se comparte o no.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'a) Diseño completamente aleatorizado', campos: [{ l: 'Número de grupos', v: 2 }, { l: 'Tamaño de cada grupo', v: 100 }, { l: 'Niveles del factor', v: 2 }],
      sol: ['<b>2 grupos de 100</b> estudiantes, asignados <b>al azar</b> (por ejemplo, numerar a los 200 y sortear 100 con ' + C('sample(1:200, 100)') + ').', 'Factor: <b>tipo de noticia</b>, con 2 niveles: errónea que provoca indignación / veraz con datos.', 'Variable respuesta: si el estudiante <b>comparte o no</b> la noticia (categórica sí/no).'] },
    { tipo: 'casillas', c: 'b) Archivo de datos', campos: [{ l: 'Filas', v: 200 }, { l: 'Columnas mínimas', v: 3 }],
      sol: ['<b>200 filas</b>: una por estudiante (unidad experimental).', 'Columnas: identificador del estudiante, tipo de noticia recibida (grupo) y si la compartió (sí/no) → <b>3</b>.'] },
    { tipo: 'eleccion', c: 'c) Hipótesis', q: '¿Qué contraste plantea el objetivo?', o: ['H₀: p₁ = p₂ · H₁: p₁ > p₂, con p₁ = proporción de TODOS los estudiantes de ADE que comparten noticias erróneas que indignan y p₂ = la de noticias veraces', 'H₀: µ₁ = µ₂', 'H₀: p = 0,5', 'H₀: p₁ ≠ p₂'], a: 0, e: 'El objetivo tiene dirección (“más dispuestos”) → unilateral.' },
    { tipo: 'eleccion', c: 'd1) Hipótesis del prop.test', q: '123 de 200 dicen que alguna vez han jugado con sus emociones para difundir bulos. ' + C('prop.test(123, n=200, p=0.5, alternative="greater")') + ' da X² = 10,125, P = 0,0007314, p̂ = 0,615. ¿Qué contrasta?', o: ['H₀: p = 0,5 · H₁: p > 0,5, con p = proporción de TODOS los estudiantes de ADE a los que alguna vez les han manipulado para difundir noticias falsas', 'H₀: p̂ = 0,615', 'H₀: p = 0,615 · H₁: p > 0,615', 'H₀: p₁ = p₂'], a: 0, e: 'Las hipótesis son sobre el parámetro poblacional, nunca sobre p̂.' },
    { tipo: 'rcode', c: 'd2) Conclusión', q: 'Escribe el código del análisis y su conclusión en el contexto.', guia: '<code>prop.test(x, n, p, alt)</code> (guía 7, p. 38)',
      code: [['prop.test(123, n=200, p=0.5, alternative="greater")', 'prop.test(123, 200, p=0.5, alt="greater")']],
      out: '\t1-sample proportions test with continuity correction\n\ndata:  123 out of 200, null probability 0.5\nX-squared = 10.125, df = 1, p-value = 0.0007314\nalternative hypothesis: true p is greater than 0.5\n95 percent confidence interval:\n 0.5546946 1.0000000\nsample estimates:\n    p \n0.615 ',
      concl: 'As the P value (0.0007) is lower than 0.05, we reject H0. The results are significant at the 5% level. We conclude that more than half of ALL ADE students have at some point had their emotions played with and spread fake news (we are 95% confident that this proportion is at least 55.5%).',
      ck: [REJ, PV, ALFA, POB] },
  ] },
{ id: 'e11x2', t: 'Montando una startup (calcetines)', f: 'Examen 13/01/2025 · problema 2 (3,5 puntos)',
  enun: `<p>50 consumidores de la base de datos de una empresa de encuestas dicen cuánto pagarían por unos calcetines (vector ${C('precio')}). El producto solo es viable si el <b>precio medio supera 20 €</b>.</p>
<pre>t.test(precio, mu=20, alt="greater")
t = 1.0106, df = ???, p-value = ???
mean of x: 21.12</pre>
<pre>pnorm(0.05, lower.tail=FALSE)   0.4800612
qnorm(0.05, lower.tail=FALSE)   1.644854
qnorm(0.025, lower.tail=TRUE)  -1.959964
qt(0.05, df=49, lower.tail=FALSE) 1.676551
qt(0.05, df=49, lower.tail=TRUE) -1.676551</pre>`,
  pasos: [
    { tipo: 'eleccion', c: 'a) Hipótesis', q: '¿Qué hipótesis contrasta este test?', o: ['H₀: µ = 20 · H₁: µ > 20, con µ = precio medio que TODOS los consumidores de la generación Z pagarían', 'H₀: x̄ = 20', 'H₀: µ = 21,12', 'H₀: µ > 20 · H₁: µ = 20'], a: 0, e: 'alt="greater" → unilateral derecho.' },
    { tipo: 'casillas', c: 'a) Región de rechazo y valores', campos: [{ l: 'gl', v: 49 }, { l: 'Valor crítico t*', v: 1.6766, tol: 0.0005, fx: 'qt(0.05, df=49, lower.tail=FALSE)' }, { l: 'P-valor', v: 0.1586, tol: 0.002, fx: 'P(t₄₉ > 1,0106)' }, { l: 'Error estándar s/√n', v: 1.108, tol: 0.003, fx: '(21,12 − 20)/1,0106' }],
      sol: ['gl = n − 1 = <b>49</b>.', 'Región de rechazo (α = 5 %): t &gt; <b>1,6766</b> (cola derecha de la t₄₉).', 't = 1,0106 &lt; 1,6766 → cae fuera de la región de rechazo → <b>no se rechaza H₀</b>. P ≈ 0,159.', 'Conclusión: no hay evidencia de que el precio medio que pagarían todos los consumidores supere 20 €: con estos datos, no conviene salir al mercado.', 'Ojo: los valores de qnorm/pnorm de la tabla son trampas: σ es desconocida → t.'] },
    { tipo: 'eleccion', c: 'b) P-valor', q: '¿Qué es aquí el P-valor y cómo es respecto a α?', o: ['Si el precio medio fuera 20 €, la probabilidad de obtener en una muestra de 50 una media de 21,12 € o mayor; es MAYOR que α porque t no llega al valor crítico', 'La probabilidad de que el precio medio sea 20 €; menor que α', 'La probabilidad de error de tipo II', 'Igual a α'], a: 0, e: 't &lt; t* ⇔ P &gt; α.' },
    { tipo: 'eleccion', c: 'c) Crítica del muestreo', q: 'Comentario crítico sobre la muestra:', o: ['Correcta: 50 personas de una empresa profesional', 'No es una muestra aleatoria de la generación Z: son personas de la base de datos de la empresa (posible sesgo de selección y falta de cobertura); además, responder a un boceto online no equivale a comprar', 'Faltan hombres', 'Debería ser de 33'], a: 1, e: 'Si la muestra no es aleatoria, la inferencia puede ser engañosa.' },
  ] },
{ id: 'e11x3', t: 'Bodegas con enoturismo', f: 'Examen 13/01/2025 · problema 3 (3,5 puntos)',
  enun: `<p>33 bodegas clasificadas por ubicación (0 = montaña, 1 = centro, 2 = costa). ¿Influye la ubicación en la valoración en Google? <b>α = 1 %</b>.</p>
<pre>            Df Sum Sq Mean Sq F value  Pr(>F)
ubicacion    2 0.9094  0.4547   8.457 0.00122
Residuals   30 1.6130  0.0538</pre>`,
  pasos: [
    { tipo: 'eleccion', c: 'a) Hipótesis', q: '¿Parámetros e hipótesis?', o: ['µᵢ = valoración media en Google de TODAS las bodegas con enoturismo de la ubicación i (i = 0, 1, 2) · H₀: µ₀ = µ₁ = µ₂ · H₁: al menos una µᵢ es distinta', 'H₀: µ₀ ≠ µ₁ ≠ µ₂', 'H₀: x̄₀ = x̄₁ = x̄₂', 'H₀: la ubicación y la valoración son independientes'], a: 0, e: 'Respuesta: valoración en Google. Factor: ubicación, 3 niveles.' },
    { tipo: 'casillas', c: 'Comprueba la tabla', campos: [{ l: 'gl factor', v: 2 }, { l: 'gl residuos', v: 30 }, { l: 'F = MSF/MSR', v: 8.45, tol: 0.02 }, { l: 's_p = √MSR', v: 0.232, tol: 0.002 }],
      sol: ['I − 1 = 2; n − I = 33 − 3 = 30.', 'F = 0,4547/0,0538 = <b>8,45</b> (R: 8,457 con más decimales).', 's_p = √0,0538 = 0,232.'] },
    { tipo: 'eleccion', c: 'b) Conclusión', q: 'P = 0,00122 y α = 1 %:', o: ['Como 0,00122 < 0,01 se rechaza H₀: la valoración media en Google no es la misma en las tres ubicaciones; la ubicación influye', 'No se rechaza porque P > 0,001', 'Las tres ubicaciones tienen valoraciones distintas entre sí', 'La costa es la mejor'], a: 0, e: 'Para saber qué ubicaciones difieren hacen falta los intervalos de Tukey (apartado c).' },
    { tipo: 'eleccion', c: 'c) Gráfico de Tukey', q: 'En el gráfico aparecen los intervalos 1−0, 2−0 y 2−1. ¿Cómo se concluye?', o: ['Cada intervalo que NO contiene el 0 indica que esas dos ubicaciones tienen una valoración media significativamente distinta; si está entero a la derecha del 0, la primera es mayor', 'Si el intervalo es largo, la diferencia es significativa', 'Si contiene el 0, la diferencia es significativa', 'El gráfico no permite concluir nada'], a: 0, e: 'Tu PDF no trae el dibujo de los intervalos (solo el eje de 0,0 a 0,6), así que aplica esta regla al gráfico real.' },
  ] },
{ id: 'e11x4', t: 'Errores que no siempre son errores', f: 'Examen 10/06/2026 · problema 1 (4 puntos)',
  enun: `<p>1.200 empresas mal clasificadas por un modelo de Machine Learning. Se revisan 36, elegidas <b>al azar dentro de cada sección CNAE</b>, para ver si el error es “funcionalmente válido”. Estudios previos: p ≈ 60 %. Después se toma una muestra de n = 100.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'A) Población, muestra y variable', q: '¿Cuál es correcta?', o: ['Población: las 1.200 empresas mal clasificadas · Muestra: las 36 revisadas · Variable: si el error es funcionalmente válido o no', 'Población: todas las empresas de España · Muestra: 1.200', 'Variable: el sector CNAE', 'Población: las 36 empresas'], a: 0, e: 'Solución oficial.' },
    { tipo: 'eleccion', c: 'B) Muestreo', q: '¿Qué muestreo es y por qué no un m.a.s.?', o: ['Estratificado (estratos = secciones CNAE); con un m.a.s. las clases más frecuentes podrían dominar y las minoritarias quedar infrarrepresentadas', 'Por conglomerados; es más barato', 'Sistemático; es más rápido', 'Aleatorio simple'], a: 0, e: 'Solución oficial.' },
    { tipo: 'casillas', c: 'C) Distribución de p̂ y probabilidad', campos: [{ l: 'Media de p̂', v: 0.6 }, { l: 'Desviación típica de p̂', v: 0.049, tol: 0.0005, fx: '√(0,6·0,4/100)' }, { l: 'z para 0,68', v: 1.63, tol: 0.01 }, { l: 'P(p̂ > 0,68)', v: 0.0516, tol: 0.001 }],
      sol: ['Por el TCL: p̂ ≈ N(0,6 ; √(0,6·0,4/100)) = <b>N(0,6 ; 0,049)</b>.', 'z = (0,68 − 0,60)/0,049 = <b>1,63</b>.', 'P(Z &gt; 1,63) = ' + C('pnorm(1.63, lower.tail = FALSE)') + ' = <b>0,0516</b>.', 'Condiciones: n ≥ 30, np ≥ 5 y n(1 − p) ≥ 5 (60 y 40), y observaciones independientes.'] },
  ] },
{ id: 'e11x5', t: '¿Mejora la IA generativa la nota?', f: 'Examen 10/06/2026 · problema 2 (3 puntos)',
  enun: `<pre>sin_IA <- c(5.8, 6.1, 6.4, 5.5, 6.0, 6.7, 5.9, 6.2, 6.3, 5.7)
con_IA <- c(6.8, 7.2, 7.5, 6.9, 7.1, 7.8, 7.0, 7.4, 7.6, 6.7)</pre><p>¿Obtiene el grupo con IA una calificación media superior?</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'a) Planteamiento', q: '¿Parámetros e hipótesis?', o: ['µ_conIA y µ_sinIA = nota media de TODOS los estudiantes que hacen la práctica con / sin IA · H₀: µ_conIA = µ_sinIA · H₁: µ_conIA > µ_sinIA', 'H₀: µ_d = 0 (datos emparejados)', 'H₀: p_conIA = p_sinIA', 'H₁: µ_conIA ≠ µ_sinIA'], a: 0, e: 'Dos grupos de estudiantes distintos; “superior” → unilateral.' },
    { tipo: 'rcode', c: 'Con R', q: 'Escribe el t (varianzas iguales, como en el examen) y el Wilcoxon sin p exacto.', guia: '<code>t.test(x, y, alternative, var.equal = TRUE)</code> · <code>wilcox.test(x, y, alternative, exact = FALSE)</code>',
      code: ['t.test(con_IA, sin_IA, alternative = "greater", var.equal = TRUE)', 'wilcox.test(con_IA, sin_IA, alternative = "greater", exact = FALSE)'],
      out: '\tTwo Sample t-test\n\ndata:  con_IA and sin_IA\nt = 7.0639, df = 18, p-value = 6.875e-07\nalternative hypothesis: true difference in means is greater than 0\n95 percent confidence interval:\n 0.8601518       Inf\nsample estimates:\nmean of x mean of y \n     7.20      6.06 \n\n\tWilcoxon rank sum test with continuity correction\n\ndata:  con_IA and sin_IA\nW = 99.5, p-value = 0.0001055\nalternative hypothesis: true location shift is greater than 0',
      cq: 'Interpreta el P-valor del t en el contexto y di cuándo sería preferible el Wilcoxon.',
      concl: 'The P value (6.875e-07) is the probability of obtaining a difference between the sample means as large as the observed one (or more favourable to the AI group) if, in reality, there were no difference between the population means. As it is much lower than 0.05, we reject H0: ALL students using generative AI obtain a higher mean grade. The Wilcoxon rank sum test (H0: same distribution in both groups) would be preferable if Normality could not be assumed, with outliers or small samples.',
      ck: [REJ, PV, ALFA, POB, ['wilcox|normal|outlier|atíp|non.?param', 'Dices cuándo usar Wilcoxon']] },
    { tipo: 'casillas', c: 'Lectura', campos: [{ l: 'gl (varianzas iguales)', v: 18, fx: 'n₁ + n₂ − 2' }, { l: 'Diferencia de medias', v: 1.14 }],
      sol: ['Con var.equal = TRUE, gl = 10 + 10 − 2 = <b>18</b>.', '7,20 − 6,06 = <b>1,14</b> puntos; con un 95 % de confianza, al menos 0,86 puntos más con IA (cota inferior del IC unilateral).'] },
  ] },
{ id: 'e11x6', t: '¿Qué modelo clasifica mejor?', f: 'Examen 10/06/2026 · problema 3 (3 puntos)',
  enun: `<p>F1-score de 4 modelos en 5 particiones de validación cruzada:</p>
<pre>modelo <- factor(rep(c("Random Forest", "SVM", "XGBoost", "Red neuronal"), each = 5))
f1 <- c(0.71, 0.74, 0.73, 0.72, 0.75,
        0.66, 0.68, 0.67, 0.69, 0.65,
        0.78, 0.80, 0.79, 0.81, 0.77,
        0.70, 0.72, 0.71, 0.69, 0.73)
datos <- data.frame(modelo, f1)</pre>
<p>Medias: RF 0,73 · Red neuronal 0,71 · SVM 0,67 · XGBoost 0,79.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'b) ¿Basta con las medias?', q: 'XGBoost tiene la mayor media. ¿Basta para decir que es el mejor?', o: ['Sí', 'No: las diferencias podrían deberse al azar muestral; hace falta un ANOVA y después comparaciones múltiples (Tukey)', 'No: hace falta un χ²', 'Sí, si n = 5'], a: 1, e: 'Solución oficial.' },
    { tipo: 'rcode', c: 'Con R', q: 'ANOVA con data= y los intervalos de Tukey guardados en int y dibujados.', guia: '<code>aov(y ~ f, data=)</code>, <code>summary()</code>, <code>TukeyHSD()</code>, <code>plot()</code>',
      code: [['modelo_anova = aov(f1 ~ modelo, data = datos)', 'modelo_anova = aov(lm(f1 ~ modelo, data = datos))'], 'summary(modelo_anova)', 'int = TukeyHSD(modelo_anova)', 'plot(int)'],
      out: '            Df Sum Sq Mean Sq F value   Pr(>F)    \nmodelo       3 0.0375 0.01250      50 2.38e-08 ***\nResiduals   16 0.0040 0.00025                     \n\n                              diff     lwr     upr\nRed neuronal-Random Forest   -0.02 -0.0486  0.0086\nSVM-Random Forest            -0.06 -0.0886 -0.0314\nXGBoost-Random Forest         0.06  0.0314  0.0886\nSVM-Red neuronal             -0.04 -0.0686 -0.0114\nXGBoost-Red neuronal          0.08  0.0514  0.1086\nXGBoost-SVM                   0.12  0.0914  0.1486',
      concl: 'As the P value (2.38e-08) is lower than 0.05, we reject H0: the mean F1-score is not the same for ALL four models. According to the Tukey intervals, every pair differs significantly except Random Forest vs Neural network (its interval contains 0). XGBoost has a significantly higher mean F1-score than all the other models, so it is the most suitable model to classify firms from their web information.',
      ck: [REJ, PV, ALFA, POB, ['tukey|interval|contain|contien|0', 'Usas los intervalos de Tukey (¿contienen el 0?)']] },
    { tipo: 'casillas', c: 'c) ¿Qué parejas difieren? (1 = sí, 0 = no)', campos: [{ l: 'RN − RF', v: 0 }, { l: 'SVM − RF', v: 1 }, { l: 'XGB − RF', v: 1 }, { l: 'SVM − RN', v: 1 }, { l: 'XGB − RN', v: 1 }, { l: 'XGB − SVM', v: 1 }],
      sol: ['Solo <b>Red neuronal − Random Forest</b> contiene el 0 ([−0,049 ; 0,009]): rendimiento similar.', 'SVM es significativamente peor que RF y que RN (intervalos enteros negativos).', 'XGBoost es significativamente mejor que los otros tres (intervalos enteros positivos) → es el mejor modelo.', 'Comprobación: F = 0,0125/0,00025 = 50; gl 3 y 16.'] },
  ] },
],
});
})();
