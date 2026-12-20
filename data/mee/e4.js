(() => {
const { C, REJ, NOREJ, PV, ALFA, POB, CONF } = MEE;
MEE.temas.push({
n: 4, id: 'e4', listo: true, tex: 'caviar', tol: 0.01,
titulo: 'Intervalos de confianza y contrastes de hipótesis (σ conocida)',
sub: 'Intervalo z para µ, margen de error, tamaño de muestra, hipótesis, estadístico z, P-valor, significación, dualidad IC–contraste, errores de tipo I y II y potencia · H3-4 · Lab 3 · examen de enero de 2026 (pregunta 2)',

explicacion: [
{ t: '1. Intervalo de confianza para µ', html: `
<p>Condiciones: MAS, población Normal o n ≥ 25, y <b>σ conocida</b>.</p>
<p style="font-family:var(--mono)"><b>x̄ ± z<sub>α/2</sub> · σ/√n</b> &nbsp;·&nbsp; margen de error m = z<sub>α/2</sub>·σ/√n</p>
<div class="tbl"><table><thead><tr><th>Confianza</th><th>90 %</th><th>95 %</th><th>99 %</th></tr></thead><tbody><tr><td>α</td><td>0,10</td><td>0,05</td><td>0,01</td></tr><tr><td>z<sub>α/2</sub></td><td>1,645</td><td>1,960</td><td>2,576</td></tr></tbody></table></div>
<p>En R (Lab 3): ${C('z = qnorm(0.05/2, lower.tail=F)')} y ${C('mean(x) + c(-1,1)*z*sigma/sqrt(n)')}.</p>
<h4>Qué significa “95 % de confianza”</h4>
<p>El <b>método</b> da intervalos que contienen a µ en el 95 % de las muestras. <b>No</b> es el % de individuos que caen en el intervalo (error del ejercicio 1: “el 95 % de los alumnos sacará entre 67,8 y 76,2” está mal) ni la probabilidad de que µ esté en este intervalo concreto. Otra muestra daría otro intervalo.</p>
<p>Interpretación modelo: <i>We are 95% confident that the mean … of ALL … is between a and b.</i></p>` },
{ t: '2. Cómo se comporta el margen de error', html: `
<ul><li>Disminuye si <b>baja el nivel de confianza</b> (90 % es más estrecho que 99 %).</li><li>Disminuye si <b>aumenta n</b> (depende de 1/√n: cuadruplicar n lo reduce a la mitad).</li><li>Disminuye si σ es menor.</li></ul>
<p>Un IC del 100 % sería (−∞, +∞): no sirve para nada.</p>
<p>El margen de error <b>solo</b> cubre el error aleatorio de muestreo: no corrige la falta de cobertura, la falta de respuesta ni el sesgo de respuesta.</p>
<h4>Tamaño de muestra</h4>
<p style="font-family:var(--mono)"><b>n = (z<sub>α/2</sub> · σ / m)²</b> &nbsp;→ redondear siempre hacia arriba</p>
<p>Ejemplo (Lab 3): σ = 22 €, m = 5 €, 95 % → (1,96·22/5)² = 74,4 → <b>75 facturas</b>. En R: ${C('(qnorm(0.05/2, lower.tail=F)*22/5)^2')}.</p>` },
{ t: '3. Contraste de hipótesis', html: `
<ul><li><b>H₀</b> (hipótesis nula): no hay efecto o diferencia; el valor afirmado. Ejemplo: H₀: µ = 5 min.</li>
<li><b>H₁</b> (alternativa): lo que queremos demostrar. <b>Unilateral</b> (µ &gt; µ₀ o µ &lt; µ₀) si la pregunta tiene dirección (“mayor que”, “sospechamos que cobran menos”); <b>bilateral</b> (µ ≠ µ₀) si pregunta “¿hay diferencia?”.</li>
<li>H₁ se elige <b>antes</b> de ver los datos.</li>
<li>Las hipótesis van siempre sobre <b>parámetros</b> de la población (µ, p, β₁), definidos en el contexto, nunca sobre x̄.</li></ul>
<p style="font-family:var(--mono)">z = (x̄ − µ₀)/(σ/√n) &nbsp;·&nbsp; H₁: µ &gt; µ₀ → P = P(Z &gt; z) &nbsp;·&nbsp; µ &lt; µ₀ → P(Z &lt; z) &nbsp;·&nbsp; µ ≠ µ₀ → 2P(Z &gt; |z|)</p>
<p><b>P-valor</b>: la probabilidad, <b>suponiendo H₀ cierta</b>, de obtener un resultado tan extremo o más que el observado. <b>No</b> es la probabilidad de que H₀ sea cierta.</p>
<p><b>Decisión</b>: P ≤ α → se rechaza H₀ (resultado significativo al nivel α). P &gt; α → no se rechaza H₀: los datos no aportan evidencia suficiente, lo que <b>no demuestra</b> que H₀ sea cierta.</p>
<p><b>Seis pasos</b>: (1) H₀ y H₁; (2) α y contraste; (3) condiciones; (4) estadístico y P-valor; (5) decisión; (6) conclusión en el contexto.</p>` },
{ t: '4. Dualidad IC–contraste', html: `
<p>Un contraste <b>bilateral</b> de nivel α rechaza H₀: µ = µ₀ exactamente cuando µ₀ queda <b>fuera</b> del IC al (1 − α)·100 %.</p>
<p>Ejemplo: IC 95 % = [10,5 ; 15,6]. H₀: µ = 12 → no se rechaza (dentro). H₀: µ = 10 → se rechaza (fuera).</p>
<p>Si el P-valor bilateral de H₀: µ = 100 es 0,075: el IC del 95 % <b>sí</b> contiene 100 (0,075 &gt; 0,05) y el del 90 % <b>no</b> (0,075 &lt; 0,10). El umbral está en el 92,5 %.</p>` },
{ t: '5. Errores de tipo I y II', html: `
<div class="tbl"><table><thead><tr><th></th><th>H₀ cierta</th><th>H₀ falsa</th></tr></thead><tbody><tr><td>Rechazar H₀</td><td><b>Error de tipo I</b> (α)</td><td>Correcto (potencia 1 − β)</td></tr><tr><td>No rechazar H₀</td><td>Correcto</td><td><b>Error de tipo II</b> (β)</td></tr></tbody></table></div>
<p><b>α = nivel de significación = P(rechazar H₀ | H₀ cierta)</b>. Examen de enero de 2026: “el nivel de significación da la probabilidad de que H₀ sea falsa” es <b>falso</b>; es la probabilidad de rechazar H₀ cuando es cierta.</p>
<p>Reducir α aumenta β; solo un n mayor reduce los dos. Hacer muchos contrastes al 5 % aumenta la probabilidad de algún falso positivo (1 de cada 20).</p>
<p>Con la regla “rechazar si x̄ &gt; c”: α = P(Z &gt; (c − µ₀)/(σ/√n)) y β(µ₁) = P(Z ≤ (c − µ₁)/(σ/√n)).</p>` },
],

esquema: {
intro: `<p>σ conocida → procedimientos <b>z</b>. Dos herramientas: el <b>intervalo</b> (¿entre qué valores está µ?) y el <b>contraste</b> (¿hay evidencia contra µ₀?).</p>`,
registros: ['IC para µ', 'Tamaño de muestra', 'Contraste z', 'Dualidad', 'Errores y potencia'],
casos: [
{ k: 'A', t: 'Intervalo de confianza',
  mapa: `<div class="chain"><span class="nd">Confianza</span><span class="ar">qnorm(α/2, lower.tail=F)</span><span class="nd">z*</span><span class="ar">× σ/√n</span><span class="nd">m</span><span class="ar">x̄ ± m</span><span class="nd k">IC</span></div>
<div class="eq"><span class="box">x̄ ± z<sub>α/2</sub>·σ/√n</span> <span class="nt">90 %: 1,645 · 95 %: 1,96 · 99 %: 2,576</span></div>
<div class="eq">ME = (límite superior − límite inferior)/2 · centro = x̄</div>`,
  formulas: [['IC', 'x̄ ± z(α/2) · σ/√n'], ['Margen de error', 'm = z(α/2) · σ/√n'], ['Tamaño de muestra', 'n = (z(α/2) · σ / m)², hacia arriba']] },
{ k: 'B', t: 'Contraste z (seis pasos)',
  mapa: `<div class="chain"><span class="nd">H₀: µ = µ₀ · H₁</span><span class="ar">z = (x̄ − µ₀)/(σ/√n)</span><span class="nd">z</span><span class="ar">pnorm</span><span class="nd">P-valor</span><span class="ar">vs α</span><span class="nd k">Decisión + contexto</span></div>
<div class="mgrid"><div><div class="eq">H₁: µ &gt; µ₀ → <code>pnorm(z, lower.tail=F)</code></div></div><div><div class="eq">H₁: µ &lt; µ₀ → <code>pnorm(z)</code></div></div><div><div class="eq">H₁: µ ≠ µ₀ → <code>2*pnorm(abs(z), lower.tail=F)</code></div></div></div>`,
  pasos: ['Define µ en el contexto y plantea H₀ y H₁ (dirección según la pregunta).', 'Comprueba las condiciones: MAS, Normal o n ≥ 25.', 'Calcula z y el P-valor.', 'P ≤ α → rechazas H₀; P > α → no rechazas.', 'Conclusión en el contexto, sobre la población.'] },
{ k: 'C', t: 'Errores',
  mapa: `<div class="eq"><span class="box">α = P(rechazar H₀ | H₀ cierta)</span> <span class="box">β = P(no rechazar H₀ | H₀ falsa)</span> <span class="box">potencia = 1 − β</span></div>
<div class="eq"><span class="nt">↓ α → ↑ β · solo ↑ n baja los dos</span></div>` },
],
claves: ['La confianza es del método, no del intervalo concreto ni de los individuos.', 'P-valor = P(datos tan extremos | H₀ cierta), no P(H₀ cierta).', 'No rechazar H₀ no demuestra H₀.', 'Bilateral al α ⇔ µ₀ fuera del IC al (1 − α).', 'α es la probabilidad de rechazar H₀ siendo cierta.'],
},

test: [
{ q: '“El nivel de significación de un test da la probabilidad de que la hipótesis nula sea en realidad falsa.” ¿Estás de acuerdo?', o: ['Sí', 'No: es la probabilidad de rechazar H₀ cuando H₀ es cierta', 'No: es la probabilidad de no rechazar H₀', 'Sí, si el test es bilateral'], a: 1, e: 'Es la probabilidad del error de tipo I.', f: 'Examen de enero de 2026 · pregunta 2', k: 'teoria' },
{ q: 'IC 95 % para la nota media = [67,8 ; 76,2]. Un alumno dice: “el 95 % de los estudiantes sacará entre 67,8 y 76,2”.', o: ['Correcto', 'Incorrecto: el intervalo es para la MEDIA de todos los estudiantes, no para notas individuales', 'Correcto si n es grande', 'Incorrecto: es el 5 %'], a: 1, e: 'Un IC habla del parámetro, no de individuos.', f: 'H3-4 · ejercicio 1', k: 'teoria' },
{ q: 'Un P-valor de 0,43 significa…', o: ['Que H₀ es cierta con probabilidad 0,43', 'Que, si H₀ fuera cierta, el 43 % de las muestras darían un resultado tan extremo o más que el observado', 'Que se rechaza H₀', 'Que el efecto es del 43 %'], a: 1, e: 'Los datos son perfectamente compatibles con H₀; no se rechaza.', f: 'H3-4 · ejercicio 13', k: 'teoria' },
{ q: 'IC 90 % del salario por hora = [24,5 ; 26,0] €. ¿Se rechaza H₀: µ = 27 al 10 % (bilateral)?', o: ['Sí, porque 27 está fuera del IC del 90 %', 'No, porque 27 está fuera', 'No se puede saber', 'Sí, pero solo al 5 %'], a: 0, e: 'Dualidad: µ₀ fuera del IC al (1 − α) → se rechaza al nivel α.', f: 'H3-4 · ejercicio 11', k: 'teoria' },
{ q: 'Con el mismo IC, ¿y H₀: µ = 25,5?', o: ['Se rechaza', 'No se rechaza: 25,5 está dentro del intervalo', 'Se acepta que µ = 25,5', 'Depende de n'], a: 1, e: 'No rechazar no es “aceptar”: es que 25,5 es un valor plausible.', f: 'H3-4 · ejercicio 11', k: 'teoria' },
{ q: 'P-valor bilateral de H₀: µ = 100 igual a 0,075. ¿El IC del 95 % contiene el 100?', o: ['Sí', 'No', 'Solo el de 90 %', 'No se puede saber'], a: 0, e: '0,075 > 0,05 → no se rechaza al 5 % → 100 está dentro del IC del 95 % (y fuera del de 90 %).', f: 'H3-4 · ejercicio 12', k: 'teoria' },
{ q: 'Al pasar de un IC del 95 % a uno del 99 %, con los mismos datos, el intervalo…', o: ['Se estrecha', 'Se ensancha', 'No cambia', 'Se desplaza'], a: 1, e: 'Más confianza exige más margen: z* pasa de 1,96 a 2,576.', f: 'H3-4 · ejercicio 3', k: 'teoria' },
{ q: 'Un fabricante sospecha que los autobuses llegan tarde (más de 5 min de retraso medio). ¿Qué hipótesis?', o: ['H₀: µ = 5 · H₁: µ ≠ 5', 'H₀: µ = 5 · H₁: µ > 5', 'H₀: x̄ = 5 · H₁: x̄ > 5', 'H₀: µ > 5 · H₁: µ = 5'], a: 1, e: 'Hay dirección → unilateral. Las hipótesis son sobre µ.', f: 'H3-4', k: 'metodo' },
{ q: 'σ conocida (σ = 20 ppm), n = 100, quieres ver si la concentración media supera el límite de 55 ppm. ¿Qué procedimiento?', o: ['t de una muestra', 'Contraste z para µ, unilateral (H₁: µ > 55)', 'χ²', 'Contraste z para una proporción'], a: 1, e: 'Media, σ conocida → z; la pregunta es si supera → unilateral derecha.', f: 'H3-4 · ejercicio 9', k: 'metodo' },
{ q: 'IC del 95 % para µ con σ = 22 conocida y la muestra en el vector expenses (n = 25):', o: [C('mean(expenses) + c(-1,1)*qnorm(0.05/2, lower.tail=F)*22/sqrt(25)'), C('t.test(expenses)$conf.int'), C('mean(expenses) + c(-1,1)*qnorm(0.05)*22/25'), C('qnorm(0.95, mean(expenses), 22)')], a: 0, e: 'σ conocida → fórmula z. t.test() usaría s, no σ.', f: 'Lab 3 · ejercicio 2', k: 'codigo' },
{ q: 'Tamaño de muestra para un margen de error de 5 € con σ = 22 y 95 % de confianza:', o: [C('(qnorm(0.05/2, lower.tail=F)*22/5)^2'), C('qnorm(0.05/2)*22/5'), C('(1.96*5/22)^2'), C('sqrt(1.96*22/5)')], a: 0, e: '(1,96·22/5)² = 74,4 → 75 facturas.', f: 'Lab 3 · ejercicio 2', k: 'codigo' },
{ q: 'P-valor del contraste unilateral H₁: µ > µ₀ si ya tienes z guardado:', o: [C('pnorm(z, lower.tail=F)'), C('pnorm(z)'), C('qnorm(z, lower.tail=F)'), C('2*pnorm(z)')], a: 0, e: 'Área a la derecha de z.', f: 'Guía 5.1 · Lab 5', k: 'codigo' },
{ q: 'σ = 5,5, n = 130, x̄ = 52,6. IC del 95 % para la satisfacción media:', o: ['[51,65 ; 53,55]', '[51,22 ; 53,98]', '[47,1 ; 58,1]', '[52,1 ; 53,1]'], a: 0, e: 'm = 1,96·5,5/√130 = 0,945.', f: 'H3-4 · ejercicio 4', k: 'calculo' },
{ q: 'n = 100, σ = 5, H₀: µ = 0 frente a µ > 0; rechazas si x̄ > 1. ¿Probabilidad de error de tipo I?', o: ['0,0228', '0,05', '0,1587', '0,0013'], a: 0, e: 'α = P(Z > 1/(5/10)) = P(Z > 2) = 0,0228.', f: 'H3-4 · ejercicio 15', k: 'calculo' },
],

ejercicios: [
{ id: 'e4x1', t: '¿Incumple la empresa el límite legal?', f: 'H3-4 · ejercicio 9',
  enun: `<p>El límite legal de concentración media de cloruro de vinilo es 55 ppm. Se toman 100 lecturas al azar: x̄ = 60 ppm. Supón σ = 20 ppm.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'a) Hipótesis', q: '¿Qué hipótesis planteas?', o: ['H₀: µ = 55 · H₁: µ ≠ 55', 'H₀: µ = 55 · H₁: µ > 55, con µ = concentración media en TODA la zona', 'H₀: x̄ = 55 · H₁: x̄ > 55', 'H₀: µ = 60 · H₁: µ > 60'], a: 1, e: 'Interesa si supera el límite → unilateral derecha.' },
    { tipo: 'casillas', c: 'b) Contraste al 5 %', campos: [{ l: 'Error estándar', v: 2, fx: 'σ/√n' }, { l: 'z', v: 2.5, fx: '(60 − 55)/2' }, { l: 'P-valor', v: 0.0062, tol: 0.0002, fx: 'P(Z > z)' }],
      sol: ['Error estándar = 20/√100 = <b>2</b>.', 'z = (60 − 55)/2 = <b>2,5</b>.', 'P = P(Z &gt; 2,5) = <b>0,0062</b> &lt; 0,05 → se rechaza H₀.', 'Hay evidencia significativa de que la concentración media supera el límite legal de 55 ppm.'] },
    { tipo: 'casillas', c: 'c) IC del 95 %', campos: [{ l: 'Margen de error', v: 3.92, fx: '1,96 · 20/√100' }, { l: 'Límite inferior', v: 56.08 }, { l: 'Límite superior', v: 63.92 }],
      sol: ['m = 1,96·2 = <b>3,92</b>.', 'IC = 60 ± 3,92 = <b>[56,08 ; 63,92]</b> ppm.', 'Todo el intervalo está por encima de 55: coherente con el contraste.', 'Error de tipo I: multar a una empresa que cumple. Error de tipo II: no detectar contaminación real; desde la salud pública es el más grave.'] },
    { tipo: 'rcode', c: 'Con R', q: 'Calcula z, el P-valor y el IC del 95 % con fórmulas (σ conocida).', guia: '<code>pnorm(z, lower.tail=F)</code>, <code>qnorm(0.05/2, lower.tail=F)</code> (5.1) · IC: <code>x̄ + c(-1,1)*z*σ/sqrt(n)</code> (Lab 3)',
      code: ['z = (60 - 55)/(20/sqrt(100))', 'pnorm(z, lower.tail=F)', '60 + c(-1,1)*qnorm(0.05/2, lower.tail=F)*20/sqrt(100)'],
      out: '> z\n[1] 2.5\n[1] 0.006209665\n[1] 56.08007 63.91993',
      concl: 'As the P value (0.0062) is lower than 0.05, we reject H0. The data provide significant evidence that the mean vinyl chloride concentration around the plant is above the legal limit of 55 ppm. We are 95% confident that the mean concentration is between 56.08 and 63.92 ppm.',
      ck: [REJ, PV, ALFA, ['55|limit|límite', 'Lo relacionas con el límite de 55 ppm'], CONF] },
  ] },
{ id: 'e4x2', t: 'Calidad del agua', f: 'H3-4 · ejercicio 10',
  enun: `<p>Un grupo ecologista quiere saber si el oxígeno disuelto medio en un arroyo está por debajo de 5 mg/l (contaminación). En 45 puntos al azar, x̄ = 4,62 mg/l. Supón σ = 0,92 mg/l.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Contraste al 5 % y al 1 %', campos: [{ l: 'z', v: -2.77, fx: '(4,62 − 5)/(0,92/√45)' }, { l: 'P-valor', v: 0.0028, tol: 0.0002, fx: 'P(Z < z)' }],
      sol: ['H₀: µ = 5 · H₁: µ &lt; 5 (unilateral izquierda).', 'z = (4,62 − 5)/(0,92/√45) = −0,38/0,1371 = <b>−2,77</b>.', 'P = P(Z &lt; −2,77) = <b>0,0028</b>.', 'Al 5 % y también al 1 % se rechaza H₀: hay evidencia fuerte de que el oxígeno medio está por debajo de 5 mg/l.'] },
    { tipo: 'eleccion', c: 'Interpretación', q: '¿Qué significa P = 0,0028 aquí?', o: ['Que hay un 0,28 % de probabilidad de que el arroyo no esté contaminado', 'Que, si el oxígeno medio fuera realmente 5 mg/l, solo el 0,28 % de las muestras de 45 puntos darían una media de 4,62 o menor', 'Que el 0,28 % del arroyo está contaminado', 'Que µ = 4,62'], a: 1, e: 'El P-valor se calcula suponiendo H₀ cierta.' },
  ] },
{ id: 'e4x3', t: '¿Cuántas encuestas necesito?', f: 'H3-4 · ejercicios 4 y 5',
  enun: `<p>Una plataforma mide la satisfacción de 0 a 100 con σ = 5,5. Con 130 compradores, x̄ = 52,6.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'IC con n = 130 y con n = 500', campos: [{ l: 'm con n = 130', v: 0.945, tol: 0.002, fx: '1,96·5,5/√130' }, { l: 'Límite inferior', v: 51.65 }, { l: 'Límite superior', v: 53.55 }, { l: 'm con n = 500', v: 0.482, tol: 0.002, fx: '1,96·5,5/√500' }],
      sol: ['m = 1,96·5,5/√130 = <b>0,945</b> → IC = <b>[51,65 ; 53,55]</b>.', 'Con 500: m = <b>0,482</b>, casi la mitad: más n, más precisión.'] },
    { tipo: 'casillas', c: 'Tamaño de muestra', campos: [{ l: 'n para m = 0,5', v: 465, fx: '(1,96·5,5/0,5)², hacia arriba' }, { l: 'n para m = 0,25', v: 1860 }, { l: 'Coste a 3 € con m = 0,25', v: 5580 }],
      sol: ['(1,96·5,5/0,5)² = 464,8 → <b>465</b> encuestas.', 'Reducir m a la mitad multiplica n por 4: 1.859,3 → <b>1.860</b>.', 'Costes: 465·3 = 1.395 € y 1.860·3 = <b>5.580 €</b>.'] },
  ] },
],
});
})();
