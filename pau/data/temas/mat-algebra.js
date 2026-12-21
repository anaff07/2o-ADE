/* Matemáticas II · Matrices, determinantes y sistemas (bloque de Álgebra, pregunta 2 de la PAU) */
(() => {
const R = String.raw;

const figMatriz = R`<figure><svg viewBox="0 0 640 200" role="img" aria-label="Una matriz de 2 filas y 3 columnas con la fila 1 y la columna 3 marcadas">
  <rect x="140" y="46" width="300" height="34" rx="8" fill="var(--mk2)"/>
  <rect x="352" y="28" width="62" height="124" rx="8" fill="var(--mk3)"/>
  <path d="M120 28q-14 0-14 14v96q0 14 14 14M460 28q14 0 14 14v96q0 14-14 14" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
  ${[0, 1].map(i => [0, 1, 2].map(j => `<text x="${178 + j * 106}" y="${70 + i * 56}" font-family="Inter" font-size="21" fill="var(--ink)" text-anchor="middle">a<tspan font-size="14" dy="6">${i + 1}${j + 1}</tspan></text>`).join('')).join('')}
  <text x="40" y="70" font-family="Inter" font-size="14" fill="var(--c1,#2a62c9)" class="c1">fila 1 →</text>
  <text x="383" y="190" font-family="Inter" font-size="14" text-anchor="middle" class="c2" fill="#c0392b">↑ columna 3</text>
  <text x="520" y="80" font-family="Caveat" font-size="24" fill="var(--c)">orden 2×3</text>
  <text x="520" y="108" font-family="Inter" font-size="13.5" fill="var(--mute)">2 filas · 3 columnas</text>
  <text x="520" y="128" font-family="Inter" font-size="13.5" fill="var(--mute)">a<tspan font-size="10" dy="4">ij</tspan><tspan dy="-4">: fila i, columna j</tspan></text>
</svg><figcaption>El primer subíndice es siempre la fila y el segundo la columna.</figcaption></figure>`;

const figProducto = R`<figure><svg viewBox="0 0 640 170" role="img" aria-label="Producto de matrices: fila de la primera por columna de la segunda">
  <g font-family="Inter" font-size="17" fill="var(--ink)">
  <path d="M40 30q-10 0-10 10v70q0 10 10 10M150 30q10 0 10 10v70q0 10-10 10M200 30q-10 0-10 10v70q0 10 10 10M290 30q10 0 10 10v70q0 10-10 10M360 30q-10 0-10 10v70q0 10 10 10M450 30q10 0 10 10v70q0 10-10 10" fill="none" stroke="var(--ink)" stroke-width="2"/>
  <rect x="40" y="38" width="110" height="30" rx="7" fill="var(--mk2)"/>
  <rect x="200" y="34" width="38" height="84" rx="7" fill="var(--mk3)"/>
  <rect x="360" y="38" width="38" height="30" rx="7" fill="var(--mk)"/>
  <text x="56" y="59">1</text><text x="90" y="59">2</text><text x="124" y="59">0</text>
  <text x="56" y="103">3</text><text x="90" y="103">1</text><text x="124" y="103">4</text>
  <text x="212" y="57">2</text><text x="212" y="83">5</text><text x="212" y="109">1</text>
  <text x="258" y="57">0</text><text x="258" y="83">1</text><text x="258" y="109">3</text>
  <text x="168" y="83" fill="var(--mute)">·</text><text x="318" y="83" fill="var(--mute)">=</text>
  <text x="366" y="59" font-weight="600">12</text><text x="412" y="59">2</text><text x="366" y="103">15</text><text x="412" y="103">13</text>
  </g>
  <text x="480" y="48" font-family="Caveat" font-size="22" fill="var(--c)">fila 1 · columna 1</text>
  <text x="480" y="74" font-family="Inter" font-size="14" fill="var(--ink)">1·2 + 2·5 + 0·1 = 12</text>
  <text x="480" y="112" font-family="Inter" font-size="13.5" fill="var(--mute)">(2×3)·(3×2) → 2×2</text>
  <text x="480" y="132" font-family="Inter" font-size="13.5" fill="var(--mute)">los «de dentro» deben coincidir</text>
</svg><figcaption>Cada elemento del producto es una fila de la primera matriz «multiplicada» por una columna de la segunda.</figcaption></figure>`;

const figSarrus = R`<figure><svg viewBox="0 0 640 190" role="img" aria-label="Regla de Sarrus: tres diagonales que suman y tres que restan">
  <g font-family="Inter" font-size="17" fill="var(--ink)" text-anchor="middle">
  ${[0, 1, 2].map(i => [0, 1, 2].map(j => `<text x="${70 + j * 50}" y="${50 + i * 50}">a<tspan font-size="11" dy="5">${i + 1}${j + 1}</tspan></text>`).join('')).join('')}
  ${[0, 1, 2].map(i => [0, 1, 2].map(j => `<text x="${370 + j * 50}" y="${50 + i * 50}">a<tspan font-size="11" dy="5">${i + 1}${j + 1}</tspan></text>`).join('')).join('')}
  </g>
  <path d="M40 30v130M200 30v130M340 30v130M500 30v130" stroke="var(--ink)" stroke-width="2"/>
  <polygon points="70,44 120,94 170,144" fill="none" stroke="#1f8a5b" stroke-width="2" stroke-dasharray="" opacity=".8"/>
  <polygon points="120,44 170,94 70,144" fill="none" stroke="#1f8a5b" stroke-width="2" stroke-dasharray="6 4" opacity=".8"/>
  <polygon points="170,44 70,94 120,144" fill="none" stroke="#1f8a5b" stroke-width="2" stroke-dasharray="2 4" opacity=".8"/>
  <polygon points="470,44 420,94 370,144" fill="none" stroke="#c0392b" stroke-width="2" stroke-dasharray="" opacity=".8"/>
  <polygon points="370,44 470,94 420,144" fill="none" stroke="#c0392b" stroke-width="2" stroke-dasharray="6 4" opacity=".8"/>
  <polygon points="420,44 370,94 470,144" fill="none" stroke="#c0392b" stroke-width="2" stroke-dasharray="2 4" opacity=".8"/>
  <text x="120" y="182" font-family="Inter" font-size="14" text-anchor="middle" fill="#1f8a5b">suman: diagonal principal y sus «triángulos»</text>
  <text x="420" y="182" font-family="Inter" font-size="14" text-anchor="middle" fill="#c0392b">restan: diagonal secundaria y sus «triángulos»</text>
</svg><figcaption>Sarrus solo sirve para determinantes 3×3. Para 4×4 o más, se desarrolla por una fila o columna (adjuntos) o se hacen ceros.</figcaption></figure>`;

const figPlanos = R`<figure><svg viewBox="0 0 660 210" role="img" aria-label="Tres casos de tres planos: se cortan en un punto, se cortan en una recta, no tienen punto común">
  <g font-family="Inter" font-size="14" text-anchor="middle">
  <g transform="translate(20 20)">
    <path d="M10 60l120-30 60 40-120 30z" fill="#3b6fd4" opacity=".25" stroke="#3b6fd4"/>
    <path d="M60 10l40 0 0 140-40 0z" fill="#d4673b" opacity=".25" stroke="#d4673b"/>
    <path d="M20 110l170-40-20 50-170 40z" fill="#2f9e8f" opacity=".2" stroke="#2f9e8f"/>
    <circle cx="80" cy="82" r="6" fill="var(--ink)"/>
    <text x="100" y="186" fill="var(--ink)" font-weight="600">SCD</text><text x="100" y="204" fill="var(--mute)">un punto</text>
  </g>
  <g transform="translate(240 20)">
    <path d="M20 30l150 0-30 110-150 0z" fill="#3b6fd4" opacity=".2" stroke="#3b6fd4" transform="rotate(-10 90 85)"/>
    <path d="M20 30l150 0-30 110-150 0z" fill="#d4673b" opacity=".2" stroke="#d4673b" transform="rotate(25 90 85)"/>
    <path d="M20 30l150 0-30 110-150 0z" fill="#2f9e8f" opacity=".2" stroke="#2f9e8f" transform="rotate(60 90 85)"/>
    <path d="M90 0v170" stroke="var(--ink)" stroke-width="3"/>
    <text x="100" y="186" fill="var(--ink)" font-weight="600">SCI</text><text x="100" y="204" fill="var(--mute)">infinitas (una recta)</text>
  </g>
  <g transform="translate(460 20)">
    <path d="M20 40l150 0-30 40-150 0z" fill="#3b6fd4" opacity=".25" stroke="#3b6fd4"/>
    <path d="M20 90l150 0-30 40-150 0z" fill="#d4673b" opacity=".25" stroke="#d4673b"/>
    <path d="M100 10l60 0 0 160-60 0z" fill="#2f9e8f" opacity=".18" stroke="#2f9e8f"/>
    <text x="100" y="186" fill="var(--ink)" font-weight="600">SI</text><text x="100" y="204" fill="var(--mute)">ningún punto común</text>
  </g></g>
</svg><figcaption>Cada ecuación con tres incógnitas es un plano. Resolver el sistema es buscar los puntos comunes a los tres planos.</figcaption></figure>`;

const figRouche = R`<figure><svg viewBox="0 0 660 230" role="img" aria-label="Árbol de decisión del teorema de Rouché-Frobenius">
  <g font-family="Inter" font-size="14.5" text-anchor="middle">
  <rect x="230" y="10" width="200" height="40" rx="10" fill="var(--soft)" stroke="var(--line)"/><text x="330" y="35" fill="var(--ink)">¿rg(A) = rg(A*)?</text>
  <path d="M290 50l-130 50M370 50l130 50" stroke="var(--mute)" stroke-width="1.6" fill="none"/>
  <text x="200" y="74" fill="#1f8a5b" font-weight="600">sí</text><text x="460" y="74" fill="#c0392b" font-weight="600">no</text>
  <rect x="60" y="100" width="200" height="40" rx="10" fill="var(--soft)" stroke="var(--line)"/><text x="160" y="125" fill="var(--ink)">compatible · ¿= n.º incógnitas?</text>
  <rect x="420" y="100" width="170" height="40" rx="10" fill="#c0392b" opacity=".14" stroke="#c0392b"/><text x="505" y="125" fill="#c0392b" font-weight="600">SI · incompatible</text>
  <path d="M120 140l-60 46M200 140l60 46" stroke="var(--mute)" stroke-width="1.6"/>
  <text x="70" y="166" fill="#1f8a5b">sí</text><text x="252" y="166" fill="#a3650a">no</text>
  <rect x="0" y="186" width="130" height="40" rx="10" fill="#1f8a5b" opacity=".14" stroke="#1f8a5b"/><text x="65" y="211" fill="#1f8a5b" font-weight="600">SCD · 1 solución</text>
  <rect x="190" y="186" width="160" height="40" rx="10" fill="#a3650a" opacity=".14" stroke="#a3650a"/><text x="270" y="211" fill="#a3650a" font-weight="600">SCI · infinitas</text>
  </g>
  <text x="400" y="200" font-family="Caveat" font-size="22" fill="var(--c)">n.º de parámetros = incógnitas − rango</text>
</svg><figcaption>A es la matriz de coeficientes y A* la ampliada (con la columna de términos independientes).</figcaption></figure>`;

const T = {
  asig: 'mat', id: 'mat-algebra', titulo: 'Matrices, determinantes y sistemas',
  sub: 'Bloque de Álgebra · pregunta 2 de la PAU (2,5 puntos)',
  explica: R`
<p>En la PAU de Matemáticas II la <b>pregunta 2 es siempre de Álgebra</b> y eliges entre dos apartados: uno suele ser de <span class="mk">matrices</span> (operaciones, potencias, inversa, ecuaciones matriciales, rango con parámetro) y el otro de <span class="mk">sistemas de ecuaciones con un parámetro</span> (discutir y resolver). Las dos cosas se apoyan en la misma herramienta: el <b>determinante</b>.</p>

<h2>1. Matrices: qué son y cómo se opera</h2>
<p>Una matriz de orden <span class="cir">m×n</span> es una tabla de números con <b class="c1">m filas</b> y <b class="c2">n columnas</b>. Al elemento de la fila $i$ y la columna $j$ lo llamamos $a_{ij}$.</p>
${figMatriz}
<h3>Tipos que tienes que reconocer</h3>
<ul>
<li><b>Cuadrada</b> (n×n): tiene diagonal principal $a_{11}, a_{22}, \dots$</li>
<li><b>Identidad</b> $I$: unos en la diagonal y ceros fuera. Es el «1» de las matrices: $A\cdot I = I\cdot A = A$.</li>
<li><b>Triangular</b> (superior o inferior) y <b>diagonal</b>: su determinante es el <span class="mk">producto de la diagonal</span>.</li>
<li><b>Traspuesta</b> $A^t$: cambias filas por columnas. <b>Simétrica</b> si $A^t=A$.</li>
<li><b>Idempotente</b>: $A^2=A$. <b>Nilpotente</b>: alguna potencia es la matriz nula. <b>Ortogonal</b>: $A\cdot A^t = I$.</li>
</ul>
<h3>Operaciones</h3>
<p><b>Suma</b> y <b>producto por un número</b>: elemento a elemento (solo se suman matrices del mismo orden).</p>
<p><b>Producto</b> $A\cdot B$: solo existe si <span class="sub">el número de columnas de $A$ es igual al de filas de $B$</span>. Cada elemento es «fila por columna»:</p>
${figProducto}
<div class="box ojo">El producto de matrices <b>no es conmutativo</b>: en general $A\cdot B \neq B\cdot A$. Por eso $(A+B)^2 = A^2 + AB + BA + B^2$ y <u>no</u> $A^2+2AB+B^2$. Y al despejar en una ecuación matricial importa el lado por el que multiplicas.</div>
<h3>Potencias de una matriz</h3>
<p>Para calcular $A^n$ se calculan $A^2, A^3, \dots$ hasta ver el <b>patrón</b> (a veces se repite, a veces aparece la identidad, a veces crece un elemento: $\begin{pmatrix}1&1\\0&1\end{pmatrix}^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$). En la PAU hay que <span class="mk">justificar el patrón</span>, al menos mostrando dos o tres potencias.</p>

<h2>2. Determinantes</h2>
<p>El determinante $|A|$ es un número asociado a una matriz cuadrada. Lo que te importa de verdad es una idea:</p>
<div class="box def">$|A| \neq 0 \iff A$ tiene inversa $\iff$ sus filas (y columnas) son linealmente independientes $\iff$ rango máximo.</div>
<p><b>Orden 2:</b> $\begin{vmatrix}a&b\\c&d\end{vmatrix} = ad - bc$.</p>
<p><b>Orden 3 (Sarrus):</b></p>
${figSarrus}
<h3>Propiedades que ahorran cálculos (y que preguntan)</h3>
<ul>
<li>$|A\cdot B| = |A|\cdot|B|$ y $|A^t| = |A|$. Por tanto $|A^{-1}| = \dfrac{1}{|A|}$.</li>
<li><span class="mk">$|k\cdot A| = k^n\,|A|$</span> si $A$ es de orden $n$ (¡cada fila sale multiplicada por $k$!). Es un error típico poner $k|A|$.</li>
<li>Si intercambias dos filas, el determinante <b>cambia de signo</b>.</li>
<li>Si a una fila le sumas otra multiplicada por un número, el determinante <b>no cambia</b> → sirve para hacer ceros.</li>
<li>Si dos filas son iguales o proporcionales, o una fila es de ceros, $|A|=0$.</li>
</ul>
<h3>Rango</h3>
<p>El <b>rango</b> es el número de filas (o columnas) linealmente independientes. En la práctica: <span class="sub">el orden del mayor menor con determinante distinto de cero</span>. Con un parámetro: calcula el determinante grande, iguala a cero, y estudia aparte esos valores.</p>

<h2>3. Matriz inversa y ecuaciones matriciales</h2>
<p>$A^{-1}$ es la matriz que cumple $A\cdot A^{-1} = A^{-1}\cdot A = I$. Existe <b>solo si $|A|\neq 0$</b>.</p>
<div class="box def">$$A^{-1} = \frac{1}{|A|}\,(\operatorname{Adj}A)^t$$ donde $\operatorname{Adj}A$ es la matriz de adjuntos: $A_{ij} = (-1)^{i+j}\cdot$ (menor que queda al tachar la fila $i$ y la columna $j$).</div>
<p>Recuerda el <b>tablero de signos</b> $\begin{pmatrix}+&-&+\\-&+&-\\+&-&+\end{pmatrix}$. Para orden 2 hay un atajo: $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1} = \dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.</p>
<div class="box ej">Comprueba siempre: multiplica $A\cdot A^{-1}$ y debe salir $I$. En el examen, si tienes tiempo, escribe la comprobación: demuestra que el resultado es correcto.</div>
<h3>Ecuaciones matriciales</h3>
<p>Se despeja como en una ecuación normal, pero <b>multiplicando por la inversa por el lado correcto</b>:</p>
<ul>
<li>$A\cdot X = B \Rightarrow X = A^{-1}\cdot B$ (inversa por la <b class="c1">izquierda</b>).</li>
<li>$X\cdot A = B \Rightarrow X = B\cdot A^{-1}$ (inversa por la <b class="c2">derecha</b>).</li>
<li>$AX + B = C \Rightarrow AX = C - B \Rightarrow X = A^{-1}(C-B)$.</li>
<li>$AX + X = B \Rightarrow (A+I)X = B$ ← <span class="mk">saca factor común con la identidad</span>, nunca «$A+1$».</li>
</ul>

<h2>4. Sistemas de ecuaciones lineales</h2>
<p>Un sistema se escribe en forma matricial como $A\cdot X = B$. Llamamos $A$ a la matriz de coeficientes y $A^*$ a la <b>ampliada</b> (añadiendo la columna de términos independientes).</p>
${figPlanos}
<h3>Teorema de Rouché-Frobenius</h3>
<p>Para <b>discutir</b> un sistema (decir de qué tipo es según el parámetro) se comparan los rangos:</p>
${figRouche}
<h3>El método de la PAU para discutir con un parámetro</h3>
<div class="tl">
<div><b>1</b> Si $A$ es cuadrada, calcula $|A|$ en función del parámetro.</div>
<div><b>2</b> Resuelve $|A| = 0$. Esos valores son los «sospechosos».</div>
<div><b>3</b> Para el resto de valores: $|A|\neq 0 \Rightarrow \operatorname{rg}A = \operatorname{rg}A^* = 3 =$ n.º de incógnitas → <b class="c3">SCD</b>.</div>
<div><b>4</b> Para cada valor sospechoso, sustituye y calcula los rangos: busca un menor de orden 2 no nulo en $A$, y en $A^*$ prueba los menores de orden 3 que incluyen la columna de términos independientes.</div>
<div><b>5</b> Concluye con una frase para cada caso: «Si $a\neq\dots$, SCD; si $a=\dots$, SCI (o SI)».</div>
</div>
<h3>Resolver</h3>
<ul>
<li><b>SCD</b>: Gauss (hacer ceros) o <b>Cramer</b>: $x = \dfrac{|A_x|}{|A|}$, donde $A_x$ es $A$ con la columna de $x$ sustituida por los términos independientes.</li>
<li><b>SCI</b>: quédate con tantas ecuaciones independientes como el rango, pasa al otro lado la incógnita sobrante como <b>parámetro</b> ($z=\lambda$) y resuelve. La solución se da en función de $\lambda$.</li>
</ul>
<div class="box ojo">En la discusión, el criterio oficial puntúa por separado <b>el cálculo del determinante</b>, <b>los valores críticos</b> y <b>cada caso bien justificado con los rangos</b>. Si solo dices «SCI» sin calcular el rango de $A^*$, pierdes puntos.</div>
`,
  esquema: R`
<div class="row">
<div class="blk"><h4>Matrices <small>m×n</small></h4><ul>
<li>$AB$ existe si <b>columnas A = filas B</b></li><li>$AB\neq BA$ ⚠</li><li>$A^n$: calcula 2-3 potencias → patrón</li></ul></div>
<div class="blk"><h4>Determinante</h4><ul>
<li>2×2: $ad-bc$ · 3×3: <b>Sarrus</b></li><li>$|kA| = k^n|A|$ ⚠</li><li>$|AB|=|A||B|$ · $|A^{-1}|=1/|A|$</li></ul></div>
</div>
<div class="blk"><h4>Inversa <small>solo si |A| ≠ 0</small></h4><div class="chips"><span class="chip">$A^{-1}=\frac{1}{|A|}(\operatorname{Adj}A)^t$</span><span class="chip">signos $+-+$</span><span class="chip">comprueba $AA^{-1}=I$</span></div></div>
<div class="blk"><h4>Ecuaciones matriciales</h4><div class="chips"><span class="chip">$AX=B\to X=A^{-1}B$</span><span class="chip">$XA=B\to X=BA^{-1}$</span><span class="chip">$AX+X=B\to(A+I)X=B$</span></div></div>
<div class="blk"><h4>Discutir un sistema (Rouché)</h4><ul>
<li><b>1.</b> $|A|$ con el parámetro → <b>2.</b> $|A|=0$ → valores críticos</li>
<li><span class="mk">$|A|\neq0$</span> → rg A = rg A* = 3 → <b class="c3">SCD</b></li>
<li>valor crítico → rg A = 2; rg A* = 2 → <b class="c4">SCI</b> · rg A* = 3 → <b class="c2">SI</b></li></ul></div>
<div class="row">
<div class="blk"><h4>Resolver SCD</h4><ul><li>Gauss o Cramer: $x=|A_x|/|A|$</li></ul></div>
<div class="blk"><h4>Resolver SCI</h4><ul><li>rango = n.º de ecuaciones útiles</li><li>sobrante = $\lambda$ → solución en $\lambda$</li></ul></div>
</div>`,
  pasos: [
    {
      fuente: 'PAU Junio 2025 · Pregunta 2, apartado 2.2',
      enun: R`Sea el sistema $\begin{cases}3x-2y-3z=0\\2x+ay-5z=-3\\x+y+2z=3\end{cases}$ donde $a$ es un parámetro real.<br>a) (1 p) Discute el sistema en función de $a$. b) (0,75 p) Resuélvelo cuando sea compatible indeterminado. c) (0,75 p) Resuélvelo para $a=0$.`,
      pasos: [
        { q: '¿Por dónde empiezas para discutir el sistema?', o: ['Resolviendo por Gauss con la $a$ dentro', 'Calculando el determinante de la matriz de coeficientes $A$', 'Dando valores a $a$ hasta encontrar uno que funcione', 'Calculando el rango de la ampliada directamente'], a: 1, e: 'Como $A$ es cuadrada (3×3), su determinante te dice para qué valores de $a$ el rango es 3. Es el camino más corto y el que sigue el criterio oficial.' },
        { q: R`¿Cuánto vale $|A| = \begin{vmatrix}3&-2&-3\\2&a&-5\\1&1&2\end{vmatrix}$?`, o: ['$9a+27$', '$9a-27$', '$6a+15$', '$3a+9$'], a: 0, e: R`Por Sarrus: $6a + 10 - 6 + 3a + 15 + 8 = 9a+27$. (Positivos: $3\cdot a\cdot 2 + (-2)(-5)(1) + (-3)(2)(1)$; negativos: $-[(-3)\cdot a\cdot 1 + 3\cdot(-5)\cdot 1 + (-2)\cdot 2\cdot 2]$.)` },
        { q: '$|A| = 9a+27 = 0$. ¿Qué concluyes?', o: [R`Si $a\neq-3$ el sistema es SCD`, R`Si $a\neq 3$ el sistema es SCD`, 'Si $a=-3$ el sistema es SI seguro', 'El sistema es siempre SCD'], a: 0, e: R`$9a+27=0 \Rightarrow a=-3$. Para cualquier otro valor, $\operatorname{rg}A=\operatorname{rg}A^*=3=$ n.º de incógnitas → SCD. El caso $a=-3$ hay que estudiarlo aparte: todavía no sabemos si es SCI o SI.` },
        { q: R`Para $a=-3$: el menor $\begin{vmatrix}3&-2\\1&1\end{vmatrix}=5\neq0$, así que rg A = 2. ¿Qué haces para el rango de $A^*$?`, o: ['Nada: si rg A = 2, rg A* también es 2', 'Calculo los menores de orden 3 de $A^*$ que contienen la columna de términos independientes', 'Calculo $|A|$ otra vez', 'Resuelvo el sistema y veo si sale'], a: 1, e: R`Hay que orlar el menor no nulo con la columna de términos independientes. Por ejemplo $\begin{vmatrix}3&-2&0\\2&-3&-3\\1&1&3\end{vmatrix} = 3(-9+3)+2(6+3)+0 = -18+18 = 0$. Los demás menores con esa columna también dan 0, así que rg $A^*$ = 2.` },
        { q: 'Con $a=-3$: rg A = 2 y rg A* = 2 < 3 incógnitas. El sistema es…', o: ['Sistema incompatible', 'Sistema compatible indeterminado con 1 parámetro', 'Sistema compatible determinado', 'Sistema compatible indeterminado con 2 parámetros'], a: 1, e: 'Rangos iguales → compatible; menores que el número de incógnitas → indeterminado. Número de parámetros = 3 − 2 = 1.' },
        { q: 'Para resolver el SCI ($a=-3$), ¿qué haces?', o: ['Usar Cramer con las tres ecuaciones', R`Quedarte con dos ecuaciones independientes (la 1.ª y la 3.ª), hacer $z=\lambda$ y despejar $x$ e $y$`, 'Decir que tiene infinitas soluciones y no calcular nada', R`Hacer $x=\lambda$, $y=\lambda$, $z=\lambda$`], a: 1, e: R`Las ecuaciones 1.ª y 3.ª tienen el menor $\begin{vmatrix}3&-2\\1&1\end{vmatrix}\neq0$. Con $z=\lambda$: $3x-2y=3\lambda$ y $x+y=3-2\lambda$. Sale $x=\dfrac{6-\lambda}{5}$, $y=\dfrac{9-9\lambda}{5}$.` },
        { q: 'Para $a=0$ (SCD), ¿qué sistema queda y cómo lo resuelves más rápido?', o: [R`$\{3x-2y-3z=0;\ 2x-5z=-3;\ x+y+2z=3\}$: despejo $y$ de la 3.ª y sustituyo`, 'No se puede resolver porque $a=0$ anula una incógnita', 'Es SCI porque falta la $y$ en la 2.ª ecuación', 'Cramer con $|A|=0$'], a: 0, e: R`Con $a=0$, $|A|=27\neq0$. De la 3.ª, $y=3-x-2z$; sustituyendo en la 1.ª: $5x+z=6$; con la 2.ª: $2x-5(6-5x)=-3\Rightarrow 27x=27$. Sale $x=1$, $z=1$, $y=0$.` }
      ],
      final: {
        q: 'Escribe los resultados que has obtenido:',
        campos: [
          { l: 'Valor de $a$ para el que el sistema es SCI', v: -3, ph: 'a =' },
          { l: 'Solución para $a=0$: $x$', v: 1 }, { l: 'Solución para $a=0$: $y$', v: 0 }, { l: 'Solución para $a=0$: $z$', v: 1 },
          { l: R`En el SCI, valor de $x$ cuando $z=\lambda=1$`, v: 1, show: '1 (x = (6−λ)/5)' }
        ]
      },
      sol: [
        R`Matriz de coeficientes: $|A|=\begin{vmatrix}3&-2&-3\\2&a&-5\\1&1&2\end{vmatrix}=9a+27$.`,
        R`$|A|=0 \iff a=-3$.`,
        R`<b>Si $a\neq-3$:</b> $|A|\neq0 \Rightarrow \operatorname{rg}A=\operatorname{rg}A^*=3=$ n.º de incógnitas $\Rightarrow$ <b>SCD</b> (solución única).`,
        R`<b>Si $a=-3$:</b> $\begin{vmatrix}3&-2\\1&1\end{vmatrix}=5\neq0 \Rightarrow \operatorname{rg}A=2$. Los menores de orden 3 de $A^*$ con la columna de términos independientes son nulos, p. ej. $\begin{vmatrix}3&-2&0\\2&-3&-3\\1&1&3\end{vmatrix}=0$ $\Rightarrow \operatorname{rg}A^*=2$. Como $2=2<3$: <b>SCI</b> con un parámetro.`,
        R`<b>Solución del SCI</b> ($a=-3$), con las ecuaciones 1.ª y 3.ª y $z=\lambda$: $\begin{cases}3x-2y=3\lambda\\x+y=3-2\lambda\end{cases} \Rightarrow (x,y,z)=\left(\dfrac{6-\lambda}{5},\ \dfrac{9-9\lambda}{5},\ \lambda\right),\ \lambda\in\mathbb{R}$.`,
        R`<b>Para $a=0$:</b> de la 3.ª, $y=3-x-2z$; en la 1.ª: $5x+z=6\Rightarrow z=6-5x$; en la 2.ª: $2x-5(6-5x)=-3\Rightarrow x=1$. Por tanto $\boxed{x=1,\ y=0,\ z=1}$. Comprobación en la 1.ª: $3-0-3=0$ ✓.`
      ],
      criterio: 'Apartado a) 1 punto: cálculo del determinante y de los valores críticos, y justificación de cada caso con los rangos. Apartado b) 0,75: solución paramétrica correcta. Apartado c) 0,75: solución del SCD.'
    },
    {
      fuente: 'PAU Junio 2025 · Pregunta 2, apartado 2.1',
      enun: R`En un sistema de procesamiento de imágenes se usa la matriz $A=\begin{pmatrix}1&\alpha&0\\0&\alpha&0\\0&0&1-\alpha\end{pmatrix}$, con $\alpha\in\mathbb{R}$.<br>2.1.1 (1,25 p) Obtén los valores de $\alpha$ para los que $A$ es idempotente ($A^2=A$). 2.1.2 (1,25 p) Obtén los valores de $\alpha$ para los que existe $A^{-1}$ y calcúlala en función de $\alpha$.`,
      pasos: [
        { q: '¿Cuánto vale $A^2$?', o: [R`$\begin{pmatrix}1&\alpha+\alpha^2&0\\0&\alpha^2&0\\0&0&(1-\alpha)^2\end{pmatrix}$`, R`$\begin{pmatrix}1&\alpha^2&0\\0&\alpha^2&0\\0&0&(1-\alpha)^2\end{pmatrix}$`, R`$\begin{pmatrix}1&2\alpha&0\\0&2\alpha&0\\0&0&2-2\alpha\end{pmatrix}$`, R`$\begin{pmatrix}1&\alpha&0\\0&\alpha^2&0\\0&0&1-\alpha^2\end{pmatrix}$`], a: 0, e: R`Fila 1 por columna 2: $1\cdot\alpha+\alpha\cdot\alpha+0=\alpha+\alpha^2$. Fila 2 por columna 2: $\alpha^2$. Fila 3 por columna 3: $(1-\alpha)^2$. Ojo: elevar al cuadrado una matriz <b>no</b> es elevar cada elemento.` },
        { q: 'Igualando $A^2=A$ elemento a elemento, ¿qué ecuaciones salen?', o: [R`$\alpha+\alpha^2=\alpha,\quad \alpha^2=\alpha,\quad (1-\alpha)^2=1-\alpha$`, R`Solo $\alpha^2=\alpha$`, R`$\alpha^2=1$`, R`$(1-\alpha)^2 = 0$`], a: 0, e: 'Tienen que cumplirse todas a la vez, porque dos matrices son iguales si coinciden todos sus elementos.' },
        { q: '¿Qué valores cumplen las tres ecuaciones a la vez?', o: [R`$\alpha=0$ y $\alpha=1$`, R`Solo $\alpha=0$`, R`Solo $\alpha=1$`, 'Ninguno'], a: 1, e: R`$\alpha+\alpha^2=\alpha\Rightarrow\alpha^2=0\Rightarrow\alpha=0$. Las otras dos dan $\alpha\in\{0,1\}$. La única común es $\alpha=0$ (con $\alpha=1$ falla la primera: $2\neq1$).` },
        { q: '¿Cuándo existe $A^{-1}$?', o: [R`Cuando $|A|=\alpha(1-\alpha)\neq0$, es decir, $\alpha\neq0$ y $\alpha\neq1$`, R`Siempre, porque es triangular`, R`Cuando $\alpha\neq1$`, R`Cuando $|A|=1$`], a: 0, e: R`$A$ es triangular superior, así que $|A|$ es el producto de la diagonal: $1\cdot\alpha\cdot(1-\alpha)$. Existe inversa si y solo si $|A|\neq0$.` },
        { q: 'Calculando los adjuntos, ¿cuál es $A^{-1}$?', o: [R`$\begin{pmatrix}1&-1&0\\0&\frac{1}{\alpha}&0\\0&0&\frac{1}{1-\alpha}\end{pmatrix}$`, R`$\begin{pmatrix}1&-\alpha&0\\0&\frac{1}{\alpha}&0\\0&0&\frac{1}{1-\alpha}\end{pmatrix}$`, R`$\begin{pmatrix}1&\frac{1}{\alpha}&0\\0&\frac{1}{\alpha}&0\\0&0&1-\alpha\end{pmatrix}$`, R`$\begin{pmatrix}1&0&0\\-1&\frac{1}{\alpha}&0\\0&0&\frac{1}{1-\alpha}\end{pmatrix}$`], a: 0, e: R`El adjunto $A_{21}=-\begin{vmatrix}\alpha&0\\0&1-\alpha\end{vmatrix}=-\alpha(1-\alpha)$. Al dividir por $|A|=\alpha(1-\alpha)$ queda $-1$ en la posición (1,2) tras trasponer. Comprobación: $A\cdot A^{-1}=I$ ✓.` }
      ],
      final: {
        q: 'Escribe tus resultados:',
        campos: [
          { l: R`Valor de $\alpha$ para que $A^2=A$`, v: 0, ph: 'α =' },
          { l: '¿Para qué valores NO existe la inversa?', opc: ['α = 0', 'α = 1', 'α = 0 y α = 1', 'Ninguno'], v: 2 },
          { l: 'Elemento (1,2) de $A^{-1}$', v: -1 },
          { l: R`Elemento (2,2) de $A^{-1}$ si $\alpha=4$`, v: 0.25, tol: 0.001, show: '1/4' }
        ]
      },
      sol: [
        R`$A^2=\begin{pmatrix}1&\alpha+\alpha^2&0\\0&\alpha^2&0\\0&0&(1-\alpha)^2\end{pmatrix}$.`,
        R`$A^2=A \iff \begin{cases}\alpha+\alpha^2=\alpha\\ \alpha^2=\alpha\\ (1-\alpha)^2=1-\alpha\end{cases}$. La primera da $\alpha=0$; las otras se cumplen para $\alpha=0$ o $\alpha=1$. <b>Solución: $\alpha=0$</b>.`,
        R`$|A|=1\cdot\alpha\cdot(1-\alpha)$ (matriz triangular). Existe $A^{-1}\iff \alpha\neq0$ y $\alpha\neq1$.`,
        R`Matriz de adjuntos: $\operatorname{Adj}A=\begin{pmatrix}\alpha(1-\alpha)&0&0\\-\alpha(1-\alpha)&1-\alpha&0\\0&0&\alpha\end{pmatrix}$.`,
        R`$A^{-1}=\dfrac{1}{|A|}(\operatorname{Adj}A)^t=\begin{pmatrix}1&-1&0\\0&\frac{1}{\alpha}&0\\0&0&\frac{1}{1-\alpha}\end{pmatrix}$, para $\alpha\neq0,1$. Comprobación: $A\cdot A^{-1}=I$ ✓.`
      ],
      criterio: '2.1.1 (1,25 p): cálculo de A² y planteamiento y resolución de las ecuaciones. 2.1.2 (1,25 p): condición de existencia con el determinante y cálculo correcto de la inversa.'
    }
  ]
};
window.TEMAS.push(T);
})();
