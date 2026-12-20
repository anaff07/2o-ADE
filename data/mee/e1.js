(() => {
const { C, R, REJ, NOREJ, PV, ALFA, POB, CONF } = MEE;
MEE.temas.push({
n: 1, id: 'e1', listo: true, tex: 'metal', tol: 0.01,
titulo: 'R, análisis exploratorio y distribución Normal',
sub: 'Lo básico de R (vectores, NA, selección, data frames), gráficos y resúmenes de una y dos variables, y probabilidades y percentiles con pnorm(), qnorm(), pt(), pchisq() y pf() · Guía de R, secciones 2 a 5 · Labs 1 y 2',

explicacion: [
{ t: '1. Las tres preguntas que deciden el método', html: `
<p>Antes de escribir una sola línea de código hay que contestar tres preguntas. Con ellas eliges el gráfico, el resumen o el test.</p>
<ol><li><b>¿Hablo solo de la muestra o de toda la población?</b> Si la pregunta dice “en la muestra”, “de estos datos”, es <b>estadística descriptiva</b>: gráficos y resúmenes. Si dice “todos los…”, “en España”, “¿es significativo?”, es <b>inferencia</b>: intervalos y contrastes (temas 4 a 9).</li>
<li><b>¿Qué tipo de variable es la respuesta?</b> <b>Numérica</b> (salario, edad, tiempo) → medias. <b>Categórica</b> (sí/no, sector, género) → proporciones o tablas.</li>
<li><b>¿Cuántos grupos comparo y cómo se relacionan?</b> Uno, dos independientes, datos emparejados (el mismo individuo dos veces) o más de dos grupos.</li></ol>
<div class="tbl"><table><thead><tr><th>Tipo de variable</th><th>Gráfico</th><th>Resumen numérico</th><th>Guía</th></tr></thead><tbody>
<tr><td>Categórica</td><td>Diagrama de barras</td><td>Tabla de frecuencias</td><td>3.1, p. 15</td></tr>
<tr><td>Numérica</td><td>Histograma, boxplot, QQ-plot</td><td>Media, mediana, sd, cuartiles</td><td>3.2, p. 17</td></tr>
<tr><td>Numérica vs categórica</td><td>Boxplot múltiple</td><td>${C('tapply()')} por grupos</td><td>4.2, p. 25</td></tr>
<tr><td>Numérica vs numérica</td><td>Diagrama de dispersión</td><td>Correlación ${C('cor()')}</td><td>4.3, p. 27</td></tr>
<tr><td>Categórica vs categórica</td><td>Barras agrupadas</td><td>Tabla de contingencia y frecuencias condicionadas</td><td>4.1, p. 22</td></tr></tbody></table></div>` },

{ t: '2. Lo básico de R', html: `
<p>Las órdenes de R son <b>funciones</b>: un nombre y, entre paréntesis, sus argumentos separados por comas. Para pedir ayuda: ${C('help(mean)')} o ${C('?mean')}.</p>
<ul><li><b>Crear vectores</b> (guía 2.2, p. 5): ${C('x = c(2.5, 3.7, 8.2)')}; para texto, entre comillas: ${C('simpsons <- c("Homer", "Marge")')}. Da igual ${C('=')} que ${C('<-')}.</li>
<li><b>Secuencias</b>: ${C('1:20')}, ${C('seq(from=1, to=20, by=2)')}, ${C('rep(c("black", "white"), c(4, 2))')}.</li>
<li><b>Aritmética vectorial</b> (2.3, p. 6): las operaciones se aplican a cada elemento a la vez. ${C('sum(1:200)')} suma; ${C('sqrt(sum(1:200))')} es la raíz de la suma, que no es lo mismo que ${C('sum(sqrt(1:200))')}, la suma de las raíces. ${C('log()')} es el logaritmo neperiano; en otra base, ${C('log(x, base=10)')}.</li>
<li><b>Valores perdidos</b> (2.4, p. 8): R los representa con ${C('NA')}. Muchas funciones devuelven NA si hay alguno, salvo que añadas ${C('na.rm=T')}: ${C('mean(x, na.rm=T)')}.</li>
<li><b>Operadores lógicos</b>: ${C('<  <=  >  >=  ==  !=')}, ${C('&')} (y), ${C('|')} (o), ${C('%in%')}. En cálculos, TRUE = 1 y FALSE = 0, así que ${C('sum(x >= 180)')} cuenta cuántos cumplen la condición y ${C('mean(x > 40000)')} da la proporción.</li>
<li><b>Seleccionar</b> (2.5, p. 8): ${C('x[5]')}, ${C('x[c(2,4)]')}, ${C('x[-3]')}, ${C('x[x < 5]')}, ${C('heights[heights>170 & heights<180]')}.</li></ul>` },

{ t: '3. Datos externos y data frames', html: `
<p>Un <b>CSV</b> guarda cada caso en una fila y separa los valores por comas o, con Excel en español, por <b>punto y coma</b> y con <b>coma decimal</b>. Se importa con <i>Import Dataset → From Text (base)</i>, y R escribe la orden en la consola, por ejemplo ${C('q <- read.csv2("~/data/questionnaire.csv")')} (guía 2.6, p. 11). Esa línea hay que copiarla al principio del RMarkdown.</p>
<ul><li>${C('names(df)')}: nombres de las variables. ${C('summary(df)')}: resumen de todo.</li>
<li>${C('df$colname')}: una variable. Ejemplo: ${C('q$height')}.</li>
<li>Filas y columnas: ${C('q[1:10 , 1:2]')}, ${C('q[c(3,5,7) , ]')} (vacío = todas).</li>
<li>${C('subset()')}: ${C('hwmales = subset(q, gender=="male", select=c(height, weight))')}.</li>
<li>Valores de una columna que cumplen una condición sobre otra: ${C('mean(q$height[q$gender=="female"], na.rm=TRUE)')}.</li></ul>
<div class="note">Gráficos buenos (2.7, p. 14): título con ${C('main=')}, etiquetas con ${C('xlab=')} y ${C('ylab=')} (con las unidades) y colores con ${C('col=')}. Para dos gráficos juntos: ${C('par(mfrow=c(1, 2))')} y al terminar ${C('par(mfrow=c(1, 1))')}.</div>` },

{ t: '4. Una variable: categórica y numérica', html: `
<h4>Categórica (guía 3.1)</h4>
<p>Tabla de frecuencias ${C('t = table(q$transport)')}; en porcentaje ${C('round(t/sum(t)*100, 2)')}; diagrama de barras ${C('barplot(table(x))')}, ordenado con ${C('sort(t, decreasing=TRUE)')}. Para fijar el orden de los niveles: ${C('factor(q$transport, levels=c("on foot","bike",...))')}.</p>
<h4>Numérica (guía 3.2)</h4>
<ul><li>Gráficos: ${C('hist(x, breaks)')}, ${C('boxplot(x, horizontal=TRUE)')}, ${C('stripchart(x, method="stack", pch=16)')}, ${C('plot(density(x))')}.</li>
<li><b>Centro</b>: ${C('mean(x)')}, ${C('median(x)')}, ${C('quantile(x, c(.25, .50, .75))')}. La media es sensible a los atípicos; la mediana, robusta.</li>
<li><b>Resumen de 5 números</b> + media: ${C('summary(x)')} (mín, Q1, mediana, media, Q3, máx).</li>
<li><b>Dispersión</b>: ${C('var(x)')}, ${C('sd(x)')}, ${C('IQR(x)')}.</li></ul>
<p><b>Forma</b>: media ≈ mediana → simétrica. Media &gt; mediana → <b>asimetría positiva</b> (cola a la derecha, típica de salarios e inversiones). Media &lt; mediana → asimetría negativa.</p>
<p><b>Atípicos</b>: fuera de [Q₁ − 1,5·IQR ; Q₃ + 1,5·IQR]. Ejemplo Inditex 2023: Q₁ = 35,95, Q₃ = 42,85 → IQR = 6,9 → límites 25,6 y 53,2: no hay atípicos.</p>
<h4>¿Es Normal? (guía 3.2, p. 21)</h4>
<ol><li>QQ-plot ${C('qqnorm(x)')} (+ ${C('qqline(x)')}): los puntos deben seguir una recta.</li><li>Histograma con forma de campana (si hay datos suficientes).</li><li>Boxplot simétrico, sin atípicos.</li><li>Media y mediana parecidas (${C('summary(x)')}).</li></ol>
<p>Con muestras pequeñas (n ≤ 40) cuesta reconocer la Normalidad aunque los datos vengan de una Normal (Lab 3): solo se rechaza si la desviación es clara.</p>` },

{ t: '5. Dos variables', html: `
<h4>Dos categóricas (guía 4.1)</h4>
<p>${C('tabla = table(x1, x2)')}; marginales ${C('addmargins(tabla)')}; condicionadas por filas ${C('prop.table(tabla, margin = 1)')} o por columnas ${C('margin = 2')}. Para ver si hay relación se comparan los <b>porcentajes condicionados</b>, no los conteos, porque los grupos tienen tamaños distintos. Tabla a partir de conteos: ${C('tabla <- matrix(c(5, 3, 9, 3, 4, 6), nrow=2, byrow=T)')}.</p>
<h4>Numérica vs categórica (guía 4.2)</h4>
<p>Boxplot múltiple ${C('boxplot(y~g)')} (y modelada por g) y resumen por grupos ${C('tapply(y, g, summary)')}, o con ${C('mean')}, ${C('sd')}, ${C('median')}. Si las cajas están a alturas distintas, en la muestra hay relación.</p>
<h4>Dos numéricas (guía 4.3)</h4>
<p>Diagrama de dispersión ${C('plot(y~x)')}, con la explicativa en el eje X. Correlación ${C('cor(x,y)')} (con NA: ${C('use="complete.obs"')}). −1 ≤ r ≤ 1: el signo da la dirección y |r| &gt; 0,8 indica relación lineal fuerte. Solo mide relaciones <b>lineales</b>, y correlación no es causalidad.</p>` },

{ t: '6. Probabilidades y percentiles (guía 5)', html: `
<p>La clave de todo el bloque:</p>
<ul><li>${C('pnorm(valor)')} → da una <b>probabilidad</b> (un área). Conoces x y buscas el %.</li>
<li>${C('qnorm(probabilidad)')} → da un <b>valor</b> (un percentil). Conoces el % y buscas x.</li>
<li>${C('lower.tail=T')} (por defecto) es el área a la <b>izquierda</b>, P(X &lt; x); ${C('lower.tail=F')}, a la <b>derecha</b>, P(X &gt; x).</li>
<li>“Entre a y b” = P(X &lt; b) − P(X &lt; a).</li>
<li>Sin ${C('mean')} ni ${C('sd')}, R usa la Normal estándar Z ~ N(0, 1).</li></ul>
<div class="tbl"><table><thead><tr><th>Qué se busca</th><th>Código (guía 5)</th><th>Resultado</th></tr></thead><tbody>
<tr><td>P(Z &gt; 1,96)</td><td>${C('pnorm(1.96, lower.tail=F)')}</td><td>0,025</td></tr>
<tr><td>z con P(Z &lt; z) = 0,05</td><td>${C('qnorm(0.05)')}</td><td>−1,645</td></tr>
<tr><td>% de alumnos de más de 180 cm, X ~ N(174; 8,5)</td><td>${C('pnorm(180, mean=174, sd=8.5, lower.tail=FALSE)*100')}</td><td>24,01 %</td></tr>
<tr><td>Altura que deja por debajo al 25 %</td><td>${C('qnorm(0.25, mean=174, sd=8.5, lower.tail=TRUE)')}</td><td>168,27 cm</td></tr>
<tr><td>P(t₁₅ &gt; 2,43)</td><td>${C('pt(2.43, df=15, lower.tail=F)')}</td><td>0,0141</td></tr>
<tr><td>P(χ²₁₅ &gt; 12)</td><td>${C('pchisq(12, df=15, lower.tail=F)')}</td><td>0,679</td></tr>
<tr><td>P(F₁₅,₁₀ &gt; 3,5)</td><td>${C('pf(3.5, df1=15, df2=10, lower.tail=F)')}</td><td>0,0255</td></tr></tbody></table></div>
<p>Tipificar: Z = (X − µ)/σ ~ N(0, 1). Regla empírica: µ ± σ contiene el 68 %, µ ± 2σ el 95 % y µ ± 3σ el 99,7 %.</p>` },
],

esquema: {
intro: `<p>Descriptiva = <b>solo la muestra</b>. Primero miras el tipo de variable y eso te dice el gráfico, el resumen y la orden de R.</p>`,
registros: ['Una categórica', 'Una numérica y Normalidad', 'Dos variables', 'Selección de datos', 'pnorm / qnorm'],
casos: [
{ k: 'A', t: 'Qué gráfico y qué resumen',
  mapa: `<div class="mgrid"><div><div class="tt">Categórica</div><div class="eq"><code>table(x)</code> · <code>barplot(table(x))</code></div></div>
<div><div class="tt">Numérica</div><div class="eq"><code>hist(x)</code> · <code>boxplot(x)</code> · <code>qqnorm(x)</code> · <code>summary(x)</code> · <code>sd(x)</code></div></div>
<div><div class="tt">Numérica ~ categórica</div><div class="eq"><code>boxplot(y~g)</code> · <code>tapply(y, g, mean)</code></div></div>
<div><div class="tt">Numérica ~ numérica</div><div class="eq"><code>plot(y~x)</code> · <code>cor(x,y)</code></div></div>
<div><div class="tt">Categórica ~ categórica</div><div class="eq"><code>table(x1, x2)</code> · <code>prop.table(tabla, margin = 1)</code></div></div></div>
<div class="eq"><span class="nt">¿Hay NA? → añade na.rm=T (o use="complete.obs" en cor)</span></div>` },
{ k: 'B', t: 'Leer una distribución numérica',
  mapa: `<div class="chain"><span class="nd">Centro</span><span class="ar">media / mediana</span><span class="nd">Dispersión</span><span class="ar">sd / IQR</span><span class="nd">Forma</span><span class="ar">media vs mediana</span><span class="nd k">Atípicos</span></div>
<div class="eq"><span class="box">Atípico si x &lt; Q₁ − 1,5·IQR o x &gt; Q₃ + 1,5·IQR</span></div>
<div class="eq">Media &gt; mediana → asimetría positiva (cola derecha) · Simétrica → media y sd · Asimétrica → mediana e IQR</div>
<div class="eq"><span class="hl">Normal</span>: QQ-plot en recta + campana + boxplot simétrico + media ≈ mediana</div>`,
  formulas: [['Media', 'x̄ = Σxᵢ / n'], ['Desviación típica', 's = √[Σ(xᵢ − x̄)² / (n − 1)]'], ['Rango intercuartílico', 'IQR = Q₃ − Q₁'], ['Coef. de variación', 'CV = s / x̄ · 100 %']] },
{ k: 'C', t: 'Seleccionar y contar con condiciones',
  mapa: `<div class="eq"><code>sum(x &gt;= 180, na.rm=TRUE)</code> → cuántos cumplen</div>
<div class="eq"><code>mean(x &gt; 40000)*100</code> → % que cumple</div>
<div class="eq"><code>q$height[q$gender=="female"]</code> → valores de una columna según otra</div>
<div class="eq"><code>subset(q, gender=="male" &amp; siblings==0, select=c(month, transport))</code></div>
<div class="eq"><code>emp$sector[which.max(emp$salary)]</code> → sector del salario más alto</div>` },
{ k: 'D', t: 'Probabilidad o percentil',
  mapa: `<div class="mgrid"><div><div class="tt">Conozco x, busco %</div><div class="eq"><code>pnorm(x, mean, sd, lower.tail)</code></div><div class="sm">pt · pchisq · pf</div></div>
<div><div class="tt">Conozco %, busco x</div><div class="eq"><code>qnorm(p, mean, sd, lower.tail)</code></div><div class="sm">qt · qchisq · qf</div></div></div>
<div class="eq">lower.tail=T → P(X &lt; x) · lower.tail=F → P(X &gt; x) · Entre a y b: <code>pnorm(b, …) - pnorm(a, …)</code></div>`,
  formulas: [['Tipificar', 'Z = (X − µ) / σ'], ['Entre a y b', 'P(a < X < b) = F(b) − F(a)'], ['Regla empírica', 'µ ± σ: 68 % · µ ± 2σ: 95 % · µ ± 3σ: 99,7 %']] },
],
claves: ['Descriptiva = muestra; inferencia = población.', 'pnorm da áreas y qnorm da valores.', 'Con NA, añade na.rm=TRUE.', 'Compara porcentajes condicionados, no conteos.', 'Correlación ≠ causalidad y solo mide relación lineal.'],
},

test: [
{ q: 'Quieres describir el medio de transporte que usan los alumnos para ir a la UPV (en la muestra). ¿Qué haces?', o: ['Histograma y media', 'Tabla de frecuencias y diagrama de barras', 'Diagrama de dispersión y correlación', 'Contraste t'], a: 1, e: 'Variable categórica y solo la muestra → descriptiva: table() y barplot() (guía 3.1).', f: 'Guía de R 3.1', k: 'metodo' },
{ q: 'Quieres ver si el salario está relacionado con el sector en una muestra de 1.000 empleados (solo describir). ¿Qué método?', o: ['Tabla de contingencia', 'Boxplot múltiple y medias por grupo con tapply()', 'Correlación', 'Diagrama de barras'], a: 1, e: 'Numérica (salario) frente a categórica (sector) → boxplot(y~g) y tapply() (guía 4.2).', f: 'Lab 1 · ejercicio 3.2.3', k: 'metodo' },
{ q: 'Quieres describir la relación entre el salario y la antigüedad (años) de los empleados de la muestra.', o: ['Diagrama de dispersión y correlación', 'Tabla de frecuencias', 'Boxplot múltiple', 'Barras agrupadas'], a: 0, e: 'Dos numéricas → plot(y~x) con la explicativa (antigüedad) en el eje X, y cor() (guía 4.3).', f: 'Lab 1 · ejercicio 3.2.4', k: 'metodo' },
{ q: 'Quieres ver si el tipo de contrato depende del sector en la muestra. ¿Qué comparas?', o: ['Los conteos de cada celda', 'Los porcentajes condicionados por sector (prop.table con margin=1)', 'Las medias', 'La correlación'], a: 1, e: 'Dos categóricas: se comparan las distribuciones condicionadas porque los sectores tienen tamaños distintos.', f: 'Lab 1 · ejercicio 3.2.5', k: 'metodo' },
{ q: '¿Qué código da la media de un vector x que tiene valores perdidos?', o: [C('mean(x)'), C('mean(x, na.rm=T)'), C('mean(na.omit)'), C('average(x, na=F)')], a: 1, e: 'Guía 2.4, p. 8.', f: 'Guía de R 2.4', k: 'codigo' },
{ q: 'Porcentaje de alumnos más altos de 180 cm si X ~ N(174; 8,5):', o: [C('pnorm(180, mean=174, sd=8.5, lower.tail=FALSE)*100'), C('qnorm(180, mean=174, sd=8.5, lower.tail=FALSE)*100'), C('pnorm(180, mean=174, sd=8.5)*100'), C('pnorm(0.80, mean=174, sd=8.5)')], a: 0, e: 'Conoces el valor y buscas el % a la derecha → pnorm con lower.tail=FALSE. Da 24,01 %.', f: 'Guía de R 5.1, p. 30', k: 'codigo' },
{ q: 'Altura que deja por debajo al 25 % de los alumnos, X ~ N(174; 8,5):', o: [C('pnorm(0.25, mean=174, sd=8.5)'), C('qnorm(0.25, mean=174, sd=8.5, lower.tail=TRUE)'), C('qnorm(0.25, mean=174, sd=8.5, lower.tail=FALSE)'), C('quantile(0.25, 174, 8.5)')], a: 1, e: 'Conoces el % (a la izquierda) y buscas el valor → qnorm. Da 168,27 cm.', f: 'Guía de R 5.1, p. 31', k: 'codigo' },
{ q: 'Tabla de frecuencias condicionadas por filas, en %, redondeada a 2 decimales:', o: [C('round(prop.table(twt, margin=1)*100, 2)'), C('round(prop.table(twt, margin=2)*100, 2)'), C('round(twt/sum(twt)*100, 2)'), C('addmargins(twt)')], a: 0, e: 'margin=1 = por filas; margin=2 = por columnas; twt/sum(twt) son las frecuencias conjuntas.', f: 'Guía de R 4.1, p. 23', k: 'codigo' },
{ q: 'Resumen (media, sd…) del span de la mano por género:', o: [C('tapply(q$span, q$gender, summary)'), C('summary(q$span ~ q$gender)'), C('table(q$span, q$gender)'), C('mean(q$span, q$gender)')], a: 0, e: 'tapply(y, g, función) aplica la función a y dentro de cada grupo de g.', f: 'Guía de R 4.2, p. 26', k: 'codigo' },
{ q: 'Correlación entre altura y span cuando hay valores perdidos:', o: [C('cor(q$height, q$span, use="complete.obs")'), C('cor(q$height, q$span, na.rm=TRUE)'), C('cor(q$height ~ q$span)'), C('lm(q$span ~ q$height)')], a: 0, e: 'cor() no tiene na.rm: usa use="complete.obs".', f: 'Guía de R 4.3, p. 27', k: 'codigo' },
{ q: 'Boxplot del tiempo para llegar a la UPV según el género:', o: [C('boxplot(q$time ~ q$gender)'), C('boxplot(q$gender ~ q$time)'), C('barplot(q$time, q$gender)'), C('hist(q$time ~ q$gender)')], a: 0, e: 'y ~ g: la numérica modelada por la categórica.', f: 'Guía de R 4.2, p. 25', k: 'codigo' },
{ q: 'Cuántos alumnos miden 180 cm o más (heights tiene un NA):', o: [C('sum(heights >= 180, na.rm=TRUE)'), C('length(heights >= 180)'), C('mean(heights >= 180)'), C('count(heights > 180)')], a: 0, e: 'TRUE vale 1: sum() cuenta los que cumplen. mean() daría la proporción.', f: 'Guía de R · ejercicio 4a', k: 'codigo' },
{ q: 'P(t₁₅ > 2,43):', o: [C('pt(2.43, df=15, lower.tail=F)'), C('qt(2.43, df=15, lower.tail=F)'), C('pt(2.43, df=15)'), C('pnorm(2.43, df=15)')], a: 0, e: 'Probabilidad a la derecha → p…, lower.tail=F. Da 0,0141.', f: 'Guía de R 5.2, p. 31', k: 'codigo' },
{ q: 'En una distribución, la media es 135 y la mediana 72,5. ¿Qué forma tiene?', o: ['Simétrica', 'Asimetría positiva (cola a la derecha)', 'Asimetría negativa', 'Normal'], a: 1, e: 'Media > mediana: unos pocos valores muy altos tiran de la media. Es lo típico de inversiones y salarios (Lab 2, inversión en pymes).', f: 'Lab 2 · ejercicio 3', k: 'teoria' },
{ q: 'Pasar la inversión de euros a dólares (multiplicar por 1,10), ¿cambia la forma del histograma?', o: ['Sí, se vuelve simétrico', 'No: solo cambia la escala del eje X', 'Sí, aparecen más atípicos', 'Depende de breaks'], a: 1, e: 'Un cambio de escala no modifica la forma: tampoco la del boxplot ni la del QQ-plot.', f: 'Lab 2 · ejercicio 3', k: 'teoria' },
{ q: 'Un valor es atípico en el boxplot si…', o: ['Está a más de 2 sd de la media', 'Está fuera de [Q₁ − 1,5·IQR ; Q₃ + 1,5·IQR]', 'Es el máximo', 'Supera el percentil 95'], a: 1, e: 'Regla de 1,5 veces el rango intercuartílico.', f: 'Esquema de estadística 1.7', k: 'teoria' },
{ q: 'Correlación r = 0,207 entre salario y antigüedad. ¿Qué concluyes?', o: ['Relación lineal fuerte', 'Relación positiva pero débil', 'La antigüedad causa el salario', 'No hay ninguna relación'], a: 1, e: 'Positiva (signo) pero débil (|r| lejos de 1). Y aunque fuese fuerte, correlación no es causalidad.', f: 'Lab 1 · ejercicio 3.2.4', k: 'teoria' },
{ q: 'X ~ N(250.000; 60.000) (facturación). ¿Qué % de empresas factura más de 400.000?', o: ['0,62 %', '2,5 %', '99,4 %', '6,2 %'], a: 0, e: 'pnorm(400000, mean=250000, sd=60000, lower.tail=F)*100 = 0,62 %. z = 2,5.', f: 'Lab 2 · ejercicio 2f', k: 'calculo' },
{ q: 'Con ese mismo modelo, ¿qué facturación deja por debajo al 25 % de las empresas?', o: ['209.530', '290.470', '190.000', '235.000'], a: 0, e: 'qnorm(0.25, mean=250000, sd=60000) = 209.530 (z = −0,674).', f: 'Lab 2 · ejercicio 2f', k: 'calculo' },
],

ejercicios: [
{ id: 'e1x1', t: 'Precio de la acción de Inditex', f: 'Lab 1 · ejercicio 1',
  enun: `<p>Precios de cierre mensuales de Inditex en 2023 (euros); el de abril falta:</p><pre>30.2, 32.5, 34.1, NA, 37.8, 40.3, 43.6, 41.9, 39.4, 42.1, 44.7, 46.3</pre>`,
  pasos: [
    { tipo: 'rcode', c: 'Crear el vector y describirlo', q: 'Crea el vector <code>inditex</code>, dibuja un boxplot horizontal y calcula la media, la mediana y la desviación típica.', guia: 'Vectores con <code>c()</code> (2.2, p. 5) · NA y <code>na.rm=T</code> (2.4, p. 8) · <code>boxplot(x, horizontal=TRUE)</code>, <code>mean()</code>, <code>median()</code>, <code>sd()</code> (3.2, pp. 17–20)',
      code: ['inditex = c(30.2, 32.5, 34.1, NA, 37.8, 40.3, 43.6, 41.9, 39.4, 42.1, 44.7, 46.3)', 'boxplot(inditex, horizontal=TRUE)', 'mean(inditex, na.rm=TRUE)', 'median(inditex, na.rm=TRUE)', 'sd(inditex, na.rm=TRUE)'],
      out: '> mean(inditex, na.rm=TRUE)\n[1] 39.35455\n> median(inditex, na.rm=TRUE)\n[1] 40.3\n> sd(inditex, na.rm=TRUE)\n[1] 5.202377',
      cq: 'Describe la distribución: forma (¿simétrica?), atípicos y qué significan la media y la sd en el contexto.',
      concl: 'The distribution is slightly skewed to the left (mean 39.35 < median 40.30): the lowest prices, at the start of the year, pull the mean down. There are no outliers (fences 25.6 to 53.2 €). The average monthly closing price was 39.35 € and half of the months closed above 40.30 €. The standard deviation (5.20 €) means monthly prices typically moved about 5 € away from the average, reflecting the upward trend over the year.',
      ck: [['skew|asim|simétr|symmetr', 'Describes la forma (simetría o asimetría)'], ['outlier|atíp|at[ií]pic', 'Hablas de los atípicos'], ['39[.,]3', 'Citas la media'], ['5[.,]2', 'Interpretas la desviación típica']] },
    { tipo: 'casillas', c: 'Atípicos a mano', q: 'Con Q₁ = 35,95 y Q₃ = 42,85 (salen de <code>summary(inditex)</code>), calcula los límites para detectar atípicos.', campos: [{ l: 'IQR', v: 6.9, fx: 'Q₃ − Q₁' }, { l: 'Límite inferior', v: 25.6, fx: 'Q₁ − 1,5·IQR' }, { l: 'Límite superior', v: 53.2, fx: 'Q₃ + 1,5·IQR' }],
      sol: ['IQR = 42,85 − 35,95 = <b>6,9</b>.', 'Límite inferior = 35,95 − 1,5·6,9 = <b>25,6</b> €.', 'Límite superior = 42,85 + 1,5·6,9 = <b>53,2</b> €.', 'El mínimo (30,2) y el máximo (46,3) están dentro: <b>no hay atípicos</b>.'] },
  ] },
{ id: 'e1x2', t: 'R como calculadora', f: 'Lab 1 · ejercicio 2 · Práctica 1 (pregunta de examen)',
  enun: `<p>Haz estos cálculos sobre la secuencia 1, 2, …, 200.</p>`,
  pasos: [
    { tipo: 'rcode', c: 'Escribe las órdenes', q: 'a) Suma; b) raíz cuadrada de la suma; c) suma de las raíces cuadradas; d) suma de los logaritmos neperianos; e) logaritmo en base 10 de la suma.', guia: 'Aritmética vectorial (2.3, p. 6): <code>1:200</code>, <code>sum()</code>, <code>sqrt()</code>, <code>log(x)</code> y <code>log(x, base=10)</code> (p. 4)',
      code: ['sum(1:200)', 'sqrt(sum(1:200))', 'sum(sqrt(1:200))', 'sum(log(1:200))', ['log(sum(1:200), base=10)', 'log10(sum(1:200))']],
      out: '[1] 20100\n[1] 141.7745\n[1] 1892.484\n[1] 863.232\n[1] 4.303196' },
    { tipo: 'casillas', c: 'Resultados', campos: [{ l: 'a) Suma', v: 20100 }, { l: 'b) Raíz de la suma', v: 141.77 }, { l: 'c) Suma de las raíces', v: 1892.48 }, { l: 'd) Suma de los ln', v: 863.23 }, { l: 'e) log₁₀ de la suma', v: 4.3 }],
      sol: ['sum(1:200) = 200·201/2 = <b>20.100</b>.', '√20.100 = <b>141,77</b>.', 'Suma de las 200 raíces = <b>1.892,48</b> (no es lo mismo que b).', 'Σ ln(i) = ln(200!) = <b>863,23</b>.', 'log₁₀(20.100) = <b>4,30</b>.'] },
  ] },
{ id: 'e1x3', t: 'Probabilidades y percentiles Normales', f: 'Lab 2 · ejercicio 2',
  enun: `<p>La facturación de las empresas de un sector sigue X ~ N(250.000 ; 60.000) euros.</p>`,
  pasos: [
    { tipo: 'rcode', c: 'Código', q: 'a) % de empresas que facturan más de 400.000 €; b) % entre 200.000 y 300.000 €; c) facturación que deja por debajo al 25 % de las empresas.', guia: '<code>pnorm(x, mean, sd, lower.tail)</code> y <code>qnorm(p, mean, sd, lower.tail)</code> (5.1, p. 30)',
      code: ['pnorm(400000, mean=250000, sd=60000, lower.tail=F)*100', ['(pnorm(300000, mean=250000, sd=60000) - pnorm(200000, mean=250000, sd=60000))*100', 'pnorm(300000, mean=250000, sd=60000)*100 - pnorm(200000, mean=250000, sd=60000)*100'], 'qnorm(0.25, mean=250000, sd=60000)'],
      out: '[1] 0.6209665\n[1] 59.53432\n[1] 209530.6',
      concl: 'Only 0.62% of firms have a turnover above €400,000. 59.53% of firms have a turnover between €200,000 and €300,000. The bottom 25% of firms have a turnover below €209,530.',
      ck: [['0[.,]62', 'Das el % de más de 400.000'], ['59[.,]5', 'Das el % entre 200.000 y 300.000'], ['209', 'Das el percentil 25']] },
    { tipo: 'casillas', c: 'A mano con la Normal estándar', campos: [{ l: 'z de 400.000', v: 2.5, fx: '(400.000 − 250.000) / 60.000' }, { l: 'P(X > 400.000) en %', v: 0.62, fx: 'P(Z > 2,5) · 100' }, { l: 'P(200.000 < X < 300.000) en %', v: 59.53, tol: 0.05, fx: 'P(−0,833 < Z < 0,833) · 100' }, { l: 'Percentil 25', v: 209530, tol: 30, fx: 'µ + z₀,₂₅ · σ = 250.000 − 0,6745 · 60.000' }],
      sol: ['z = (400.000 − 250.000)/60.000 = <b>2,5</b> → P(Z &gt; 2,5) = 0,0062 = <b>0,62 %</b>.', 'z = ±50.000/60.000 = ±0,833 → P = 0,7977 − 0,2023 = <b>59,53 %</b>.', 'z₀,₂₅ = −0,6745 → x = 250.000 − 0,6745·60.000 = <b>209.530 €</b>.'] },
  ] },
{ id: 'e1x4', t: 'Encuesta salarial: contar, filtrar y comparar', f: 'Lab 1 · ejercicio 3',
  enun: `<p>Data frame <code>emp</code> (1.000 empleados) con las columnas gender, sector, contract, salary, tenure…</p>`,
  pasos: [
    { tipo: 'rcode', c: 'Habilidades básicas', q: 'a) Número de empleados del sector Consulting; b) % de empleados que ganan más de 40.000 €; c) sector del empleado con el salario más alto; d) salario medio en Banking.', guia: '<code>df$col == valor</code> y <code>sum()</code> (2.5, p. 9) · <code>mean(condición)*100</code> · <code>which.max()</code> · <code>df$col1[df$col2==valor]</code> (2.6, p. 12)',
      code: ['sum(emp$sector=="Consulting")', 'mean(emp$salary > 40000)*100', 'emp$sector[which.max(emp$salary)]', 'mean(emp$salary[emp$sector=="Banking"])'],
      out: '[1] 138\n[1] 8.4\n[1] Technology\n[1] 34251.06' },
    { tipo: 'rcode', c: 'Salario por sector', q: 'Haz un boxplot del salario por sector y obtén la media del salario en cada sector.', guia: '<code>boxplot(y ~ g)</code> y <code>tapply(y, g, mean)</code> (4.2, pp. 25–26)',
      code: ['boxplot(emp$salary ~ emp$sector)', 'tapply(emp$salary, emp$sector, mean)'],
      out: '   Banking Consulting  Logistics Manufacturing    Retail Technology\n  34251.06   37821.49   25669.11      28218.40  22622.37   35084.21',
      concl: 'There is a clear relationship between salary and sector in the sample: the boxes are at very different heights. Consulting has the highest mean salary (37,821 €), followed by Technology and Banking, and Retail the lowest (22,622 €), about 15,000 € less than Consulting.',
      ck: [['consult', 'Dices qué sector paga más'], ['retail', 'Dices qué sector paga menos'], ['relat|relaci|differ|difer', 'Concluyes si hay relación (en la muestra)']] },
  ] },
],
});
})();
