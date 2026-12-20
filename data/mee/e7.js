(() => {
const { C, REJ, NOREJ, PV, ALFA, POB } = MEE;
MEE.temas.push({
n: 7, id: 'e7', listo: true, tex: 'lentejuela', tol: 0.01,
titulo: 'Contrastes χ²: bondad de ajuste e independencia',
sub: 'Distribución χ², frecuencias esperadas, contraste de bondad de ajuste, tablas de contingencia, independencia, condiciones y contribuciones a χ² · H7 · Lab 5 · guía de R, apartados 4 y 8',

explicacion: [
{ t: '1. La distribución χ²', html: `
<p>Toma solo valores <b>positivos</b>, es <b>asimétrica a la derecha</b> y depende de sus grados de libertad (gl): su media es igual a los gl. Con más gl se parece más a una Normal.</p>
<p>En los contrastes χ² el P-valor es siempre la <b>cola derecha</b>: valores grandes = mucha discrepancia entre lo observado y lo esperado.</p>
<p>R (guía 5): ${C('pchisq(5, df=10, lower.tail=T)')}, ${C('pchisq(12, df=15, lower.tail=F)')}, ${C('qchisq(0.75, df=20, lower.tail=T)')}.</p>
<p>Ejemplos (ejercicio 2): P(χ²₁ &gt; 1,5) = 0,2207; P(χ²₄ &lt; 2) = 0,2642; P(3 &lt; χ²₈ &lt; 10) = 0,6693; P(χ²₁ &lt; x) = 0,95 → x = 3,841; P(χ²₄ &gt; x) = 0,025 → x = 11,143.</p>` },
{ t: '2. Bondad de ajuste', html: `
<p><b>Una</b> variable categórica con k categorías. ¿Se ajustan los datos a una distribución teórica (p₁, …, p<sub>k</sub>)?</p>
<p>H₀: p₁ = p₁₀, …, p<sub>k</sub> = p<sub>k0</sub> (la distribución es la propuesta) · H₁: al menos una proporción es distinta.</p>
<p style="font-family:var(--mono)"><b>Eᵢ = n · pᵢ₀</b> &nbsp;·&nbsp; <b>χ² = Σ (Oᵢ − Eᵢ)²/Eᵢ</b> &nbsp;·&nbsp; <b>gl = k − 1</b></p>
<p>R (diapositivas H7): ${C('chisq.test(x = c(45, 60, 45), p = c(0.4, 0.4, 0.2), correct = FALSE)')} → X² = 11,25, df = 2, P = 0,0036. Si se omite p, R supone todas las categorías igual de probables.</p>
<p>Si es significativo, mira qué categoría <b>contribuye más</b> a χ²: (Oᵢ − Eᵢ)²/Eᵢ.</p>` },
{ t: '3. Tablas de contingencia e independencia', html: `
<p><b>Dos</b> variables categóricas medidas en los mismos individuos, organizadas en una tabla r × c.</p>
<p>H₀: las dos variables son <b>independientes</b> en la población (la distribución condicional de una es igual en todas las categorías de la otra) · H₁: están relacionadas.</p>
<p style="font-family:var(--mono)"><b>E<sub>ij</sub> = (total fila i · total columna j)/n</b> &nbsp;·&nbsp; χ² = ΣΣ (O − E)²/E &nbsp;·&nbsp; <b>gl = (r − 1)(c − 1)</b></p>
<p>R (guía 8, p. 40): ${C('twtable = table(q$religion, q$marijuana)')}, ${C('chisq.test(twtable)')} y ${C('chisq.test(twtable)$expected')}. Con los recuentos ya hechos: ${C('tabla <- matrix(c(5, 3, 9, 3, 4, 6), nrow=2, byrow=T)')}.</p>
<p>Ejemplo de la guía: X² = 14,013, df = 2, P = 0,0009 → la opinión sobre la legalización de la marihuana depende del sentimiento religioso. Los religiosos dicen “no” más de lo esperado (54 frente a 40,2).</p>
<p>Para describir: porcentajes condicionales con ${C('round(prop.table(twt, margin=1)*100, 2)')}.</p>` },
{ t: '4. Condiciones', html: `
<ul><li>Las condiciones van sobre las frecuencias <b>esperadas</b>, no sobre las observadas (examen de enero de 2026: “la condición es sobre los recuentos observados” es <b>falso</b>).</li>
<li>Regla: todas las Eᵢ ≥ 1 y como mucho el 20 % menores que 5 (en tablas 2 × 2, todas ≥ 5).</li>
<li>Si falla, se pueden <b>agrupar categorías</b> (p. ej. ejercicio 6: la beca “Diversity” con E = 1,44).</li></ul>` },
{ t: '5. Relación con la comparación de dos proporciones', html: `
<p>En una tabla <b>2 × 2</b>, el test χ² de independencia equivale al contraste z bilateral de dos proporciones: <b>χ² = z²</b> y dan el mismo P-valor. prop.test() solo compara 2 grupos; con más de 2, ${C('chisq.test()')}.</p>
<p>Ejercicio 9: género × legalización → ${C('prop.test(x = c(53, 93), n = c(102, 162), alternative = "two.sided")')} da X² = 0,547, P = 0,4596, igual que chisq.test() de la tabla 2 × 2.</p>
<p>Hacer muchas comparaciones de proporciones por parejas aumenta la probabilidad de un error de tipo I: un único χ² lo evita.</p>` },
],

esquema: {
intro: `<p>Datos categóricos con recuentos. <b>Una</b> variable frente a una distribución teórica → bondad de ajuste. <b>Dos</b> variables → independencia. Siempre: O frente a E, cola derecha.</p>`,
registros: ['Bondad de ajuste', 'Independencia', 'Contribuciones', 'Condiciones'],
casos: [
{ k: 'A', t: 'Bondad de ajuste',
  mapa: `<div class="chain"><span class="nd">O₁…O<sub>k</sub>, p₁₀…p<sub>k0</sub></span><span class="ar">Eᵢ = n·pᵢ₀</span><span class="nd">Σ(O−E)²/E</span><span class="ar">gl = k − 1</span><span class="nd k">pchisq(χ², k−1, lower.tail=F)</span></div>
<div class="eq">R: <code>chisq.test(x = c(...), p = c(...), correct = FALSE)</code></div>`,
  formulas: [['Esperados', 'Eᵢ = n·pᵢ₀'], ['Estadístico', 'χ² = Σ (Oᵢ − Eᵢ)²/Eᵢ'], ['gl', 'k − 1']] },
{ k: 'B', t: 'Independencia (tabla r × c)',
  mapa: `<div class="chain"><span class="nd">Tabla O</span><span class="ar">E = fila·columna/n</span><span class="nd">Σ(O−E)²/E</span><span class="ar">gl = (r−1)(c−1)</span><span class="nd k">chisq.test(tabla)</span></div>
<div class="eq">Tabla: <code>table(x, y)</code> o <code>matrix(c(...), nrow=2, byrow=T)</code> · esperados: <code>chisq.test(tabla)$expected</code></div>`,
  formulas: [['Esperados', 'E_ij = (total fila i)(total columna j)/n'], ['gl', '(r − 1)(c − 1)'], ['Contribución', '(O − E)²/E']] },
],
claves: ['P-valor siempre en la cola derecha.', 'Condiciones sobre los esperados.', 'gl: k − 1 (ajuste) o (r − 1)(c − 1) (independencia).', '2 × 2: χ² = z² de dos proporciones.', 'Si es significativo, interpreta las celdas que más contribuyen.'],
},

test: [
{ q: 'Una tienda quiere ver si las ventas de sus 5 categorías siguen el reparto histórico (30/20/15/25/10 %). ¿Método?', o: ['χ² de independencia', 'χ² de bondad de ajuste con gl = 4', 'ANOVA', 'prop.test con 5 grupos'], a: 1, e: 'Una variable categórica frente a una distribución teórica.', f: 'H7 · ejercicio 4', k: 'metodo' },
{ q: '¿Está relacionada la preferencia de producto (A/B) con el grupo de edad (3 grupos)?', o: ['χ² de independencia, gl = 2', 'Bondad de ajuste, gl = 5', 't de dos muestras', 'Regresión lineal'], a: 0, e: 'Dos variables categóricas: (2 − 1)(3 − 1) = 2.', f: 'H7 · ejercicio 8', k: 'metodo' },
{ q: 'Se quiere comparar la proporción de fumadores en 4 regiones. ¿Qué procedimiento hace un solo contraste?', o: ['6 prop.test por parejas', 'χ² de independencia en la tabla 4 × 2', 'Bondad de ajuste con p = 0,25', 'ANOVA de un factor'], a: 1, e: 'Muchos contrastes por parejas inflan el error de tipo I.', f: 'Examen de enero de 2026 · pregunta 4', k: 'metodo' },
{ q: '¿Se reparten por igual los meses de nacimiento de los estudiantes? (vector q$month)', o: ['Bondad de ajuste con todas las categorías equiprobables: chisq.test(table(q$month))', 'Independencia entre mes y género', 'ANOVA', 'prop.test'], a: 0, e: 'Sin p, chisq.test supone probabilidades iguales.', f: 'H7 · ejercicio 7', k: 'metodo' },
{ q: 'Contraste de independencia entre religión y opinión sobre la marihuana:', o: [C('chisq.test(table(q$religion, q$marijuana))'), C('chisq.test(q$religion, q$marijuana, p=0.5)'), C('prop.test(table(q$religion, q$marijuana))'), C('aov(q$religion ~ q$marijuana)')], a: 0, e: 'Guía 8: tabla con table() y después chisq.test().', f: 'Guía 8', k: 'codigo' },
{ q: 'Frecuencias esperadas bajo H₀ de la tabla twtable:', o: [C('chisq.test(twtable)$expected'), C('chisq.test(twtable)$observed/n'), C('prop.table(twtable)'), C('expected(twtable)')], a: 0, e: 'Guía 8, p. 40.', f: 'Guía 8', k: 'codigo' },
{ q: 'Crea la tabla 2 × 3 con los recuentos 70, 100, 30 (fila 1) y 50, 110, 40 (fila 2):', o: [C('tabla <- matrix(c(70, 100, 30, 50, 110, 40), nrow=2, byrow=T)'), C('tabla <- matrix(c(70, 100, 30, 50, 110, 40), nrow=3)'), C('tabla <- table(70, 100, 30, 50, 110, 40)'), C('tabla <- c(70, 100, 30, 50, 110, 40)')], a: 0, e: 'byrow=T para rellenar por filas.', f: 'Guía 4.1', k: 'codigo' },
{ q: 'Bondad de ajuste de 45, 60, 45 a las proporciones 0,4/0,4/0,2:', o: [C('chisq.test(x = c(45, 60, 45), p = c(0.4, 0.4, 0.2), correct = FALSE)'), C('chisq.test(c(45, 60, 45))'), C('prop.test(c(45, 60, 45), 150, p = c(0.4, 0.4, 0.2))'), C('chisq.test(x = c(0.4, 0.4, 0.2), p = c(45, 60, 45))')], a: 0, e: 'Sin p supondría 1/3 en cada categoría.', f: 'Diapositivas H7', k: 'codigo' },
{ q: 'P(χ²₁ > 1,5):', o: [C('pchisq(1.5, df=1, lower.tail=F)'), C('qchisq(1.5, df=1)'), C('pchisq(1.5, df=1)'), C('pnorm(1.5, lower.tail=F)')], a: 0, e: '0,2207.', f: 'H7 · ejercicio 2', k: 'codigo' },
{ q: '“La condición de un test χ² es que todos los recuentos observados sean al menos 5.”', o: ['Verdadero', 'Falso: la condición es sobre los recuentos ESPERADOS', 'Verdadero solo en tablas 2 × 2', 'Falso: no hay condiciones'], a: 1, e: 'Examen de enero de 2026, pregunta 4.', f: 'Examen de enero de 2026', k: 'teoria' },
{ q: 'Un χ² muy grande indica…', o: ['Que los datos se ajustan muy bien a H₀', 'Mucha discrepancia entre lo observado y lo esperado → evidencia contra H₀', 'Que hay pocos datos', 'Que los gl son pequeños'], a: 1, e: 'P-valor en la cola derecha.', f: 'H7', k: 'teoria' },
{ q: 'En una tabla 2 × 2, el χ² de independencia y el z de dos proporciones (bilateral)…', o: ['Dan P-valores distintos', 'Son equivalentes: χ² = z² y mismo P-valor', 'No se pueden comparar', 'El χ² es unilateral'], a: 1, e: 'Por eso prop.test() devuelve X-squared.', f: 'H7 · ejercicio 9', k: 'teoria' },
{ q: 'Tabla 4 × 3. ¿Grados de libertad?', o: ['12', '6', '11', '7'], a: 1, e: '(4 − 1)(3 − 1) = 6.', f: 'H7', k: 'calculo' },
{ q: '150 clientes; H₀: 40 % / 40 % / 20 %. ¿Frecuencias esperadas?', o: ['60, 60, 30', '50, 50, 50', '45, 60, 45', '40, 40, 20'], a: 0, e: 'Eᵢ = 150·pᵢ.', f: 'H7 · ejercicio 1', k: 'calculo' },
],

ejercicios: [
{ id: 'e7x1', t: 'Preferencias de dónuts', f: 'H7 · ejercicios 1 y 3',
  enun: `<p>Crees que los clientes prefieren: 40 % glaseados, 40 % chocolate, 20 % rellenos. En 150 clientes observas: <b>45 glaseados, 60 chocolate, 45 rellenos</b>.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'Método', q: '¿Qué contraste haces?', o: ['χ² de bondad de ajuste, gl = 2', 'χ² de independencia, gl = 2', 'prop.test de dos proporciones', 'ANOVA con 3 grupos'], a: 0, e: 'Una variable (tipo de dónut) frente a una distribución propuesta: k − 1 = 2.' },
    { tipo: 'casillas', c: 'A mano', campos: [{ l: 'E glaseados', v: 60 }, { l: 'E chocolate', v: 60 }, { l: 'E rellenos', v: 30 }, { l: 'χ²', v: 11.25, fx: 'Σ(O − E)²/E' }, { l: 'P-valor', v: 0.0036, tol: 0.0002 }],
      sol: ['E = 150·(0,4; 0,4; 0,2) = <b>60, 60, 30</b>.', 'χ² = (45−60)²/60 + (60−60)²/60 + (45−30)²/30 = 3,75 + 0 + 7,5 = <b>11,25</b>.', 'gl = 2 → P = P(χ²₂ &gt; 11,25) = <b>0,0036</b> &lt; 0,05 → se rechaza H₀.', 'La categoría que más contribuye es “rellenos” (7,5): se venden más de lo esperado; los glaseados, menos.'] },
    { tipo: 'rcode', c: 'Con R', q: 'Comprueba el contraste en R.', guia: '<code>chisq.test(x = c(...), p = c(...), correct = FALSE)</code> (diapositivas H7)',
      code: ['chisq.test(x = c(45, 60, 45), p = c(0.4, 0.4, 0.2), correct = FALSE)'],
      out: '\tChi-squared test for given probabilities\n\ndata:  c(45, 60, 45)\nX-squared = 11.25, df = 2, p-value = 0.003607',
      concl: 'As the P value (0.0036) is lower than 0.05, we reject H0: the preferences of ALL customers do not follow the 40/40/20 distribution. Jelly-filled doughnuts are chosen more often than expected (45 vs 30) and glazed ones less (45 vs 60).',
      ck: [REJ, PV, ALFA, POB] },
  ] },
{ id: 'e7x2', t: 'Preferencia de producto y edad', f: 'H7 · ejercicio 8',
  enun: `<div class="tbl"><table><thead><tr><th></th><th>Jóvenes</th><th>Mediana edad</th><th>Mayores</th><th>Total</th></tr></thead><tbody><tr><td>Producto A</td><td>70</td><td>100</td><td>30</td><td>200</td></tr><tr><td>Producto B</td><td>50</td><td>110</td><td>40</td><td>200</td></tr><tr><td>Total</td><td>120</td><td>210</td><td>70</td><td>400</td></tr></tbody></table></div><p>¿Está relacionada la preferencia con la edad (α = 5 %)?</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Frecuencias esperadas bajo independencia', cab: ['', 'Jóvenes', 'Mediana edad', 'Mayores'], pedir0: true, tol: 0.05, fx: ['', 'fila · 120/400', 'fila · 210/400', 'fila · 70/400'],
      filas: [['Producto A', 60, 105, 35], ['Producto B', 60, 105, 35]],
      e: 'E = (total de la fila · total de la columna)/n. Como las dos filas suman 200, los esperados son iguales en las dos.' },
    { tipo: 'casillas', c: 'Estadístico', campos: [{ l: 'gl', v: 2 }, { l: 'Contribución A-jóvenes', v: 1.667, tol: 0.002, fx: '(70 − 60)²/60' }, { l: 'χ²', v: 5.238, tol: 0.003 }, { l: 'P-valor', v: 0.0729, tol: 0.0005 }],
      sol: ['gl = (2 − 1)(3 − 1) = <b>2</b>.', 'Contribuciones: 1,667; 0,238; 0,714 en cada fila (iguales porque las filas suman lo mismo).', 'χ² = 2·(1,667 + 0,238 + 0,714) = <b>5,238</b>.', 'P = P(χ²₂ &gt; 5,238) = <b>0,0729</b> &gt; 0,05 → no se rechaza H₀: no hay evidencia suficiente de relación entre preferencia y edad.'] },
    { tipo: 'rcode', c: 'Con R', q: 'Crea la tabla con matrix() y haz el test y los esperados.', guia: '<code>tabla <- matrix(c(...), nrow=2, byrow=T)</code> (guía 4.1) · <code>chisq.test(tabla)</code> y <code>$expected</code> (guía 8)',
      code: ['tabla = matrix(c(70, 100, 30, 50, 110, 40), nrow=2, byrow=T)', 'chisq.test(tabla)', 'chisq.test(tabla)$expected'],
      out: '\tPearson\'s Chi-squared test\n\ndata:  tabla\nX-squared = 5.2381, df = 2, p-value = 0.07287\n\n     [,1] [,2] [,3]\n[1,]   60  105   35\n[2,]   60  105   35',
      concl: 'As the P value (0.073) is greater than 0.05, we do not reject H0. The data do not provide significant evidence that product preference and age group are related in the population of ALL customers. All expected counts are well above 5, so the test is valid.',
      ck: [NOREJ, PV, ALFA, POB, ['expect|esperad', 'Compruebas los esperados (≥ 5)']] },
  ] },
{ id: 'e7x3', t: 'Religión y marihuana (guía)', f: 'Guía de R · apartado 8',
  enun: `<p>Con ${C('q')} (cuestionario UPV): ¿es la opinión sobre la legalización de la marihuana independiente del sentimiento religioso?</p>
<div class="tbl"><table><thead><tr><th></th><th>no</th><th>yes</th></tr></thead><tbody><tr><td>agnostic</td><td>31</td><td>45</td></tr><tr><td>atheist</td><td>32</td><td>64</td></tr><tr><td>religious</td><td>54</td><td>36</td></tr></tbody></table></div>`,
  pasos: [
    { tipo: 'rcode', c: 'Con R', q: 'Crea la tabla desde los datos brutos, haz el test y saca los esperados.', guia: 'Guía 8, p. 40: <code>table()</code>, <code>chisq.test()</code>, <code>$expected</code>',
      code: ['twtable = table(q$religion, q$marijuana)', 'chisq.test(twtable)', 'chisq.test(twtable)$expected'],
      out: '\tPearson\'s Chi-squared test\n\ndata:  twtable\nX-squared = 14.013, df = 2, p-value = 0.0009058\n\n                no      yes\nagnostic  33.93893 42.06107\natheist   42.87023 53.12977\nreligious 40.19084 49.80916',
      concl: 'As the P value (0.0009) is lower than 0.05, we reject H0: the opinion about marijuana legalisation is related to religious feeling in the population of ALL UPV students. Religious students say "no" more often than expected under independence (54 vs 40.2), while atheists say "yes" more often (64 vs 53.1).',
      ck: [REJ, PV, ALFA, POB, ['expect|esperad|religious|religios', 'Describes qué celdas se alejan de lo esperado']] },
    { tipo: 'eleccion', c: 'Interpretación', q: '¿Qué celda contribuye más a χ²?', o: ['agnostic-no', 'religious-no (O = 54, E = 40,2)', 'atheist-yes', 'agnostic-yes'], a: 1, e: 'Contribución (54 − 40,19)²/40,19 = 4,75, la mayor de la tabla.' },
  ] },
],
});
})();
