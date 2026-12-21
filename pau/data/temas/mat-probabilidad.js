/* Matemáticas II · Probabilidad (pregunta 1, obligatoria). PAU junio y julio 2026. */
(() => {
const R = String.raw;

const figArbol = R`<figure><svg viewBox="0 0 640 250" role="img" aria-label="Diagrama de árbol del test de la PAU de junio de 2026">
  <circle cx="40" cy="125" r="7" fill="var(--ink)"/>
  <path d="M40 125 L210 60 M40 125 L210 190" stroke="var(--ink)" stroke-width="2"/>
  <path d="M230 60 L420 30 M230 60 L420 90 M230 190 L420 160 M230 190 L420 220" stroke="var(--line)" stroke-width="2"/>
  <text x="110" y="78" font-family="Inter" font-size="14" fill="var(--c)">0,2</text><text x="110" y="185" font-family="Inter" font-size="14" fill="var(--c)">0,8</text>
  <text x="215" y="64" font-family="Inter Tight" font-weight="700" font-size="16" fill="currentColor">E</text><text x="215" y="195" font-family="Inter Tight" font-weight="700" font-size="16" fill="currentColor">S</text>
  <text x="310" y="36" font-family="Inter" font-size="13" fill="var(--mute)">0,9</text><text x="310" y="98" font-family="Inter" font-size="13" fill="var(--mute)">0,1</text>
  <text x="310" y="166" font-family="Inter" font-size="13" fill="var(--mute)">0,05</text><text x="310" y="228" font-family="Inter" font-size="13" fill="var(--mute)">0,95</text>
  ${[['+', 30, '0,2·0,9 = 0,18', true], ['−', 90, '0,2·0,1 = 0,02'], ['+', 160, '0,8·0,05 = 0,04', true], ['−', 220, '0,8·0,95 = 0,76']].map(([s, y, t, k]) => `<text x="428" y="${y + 5}" font-family="Inter Tight" font-weight="700" font-size="16" fill="currentColor">${s}</text><text x="455" y="${y + 5}" font-family="Inter" font-size="13.5" fill="${k ? 'var(--c)' : 'var(--mute)'}">${t}</text>`).join('')}
  <text x="455" y="128" font-family="Caveat" font-size="21" fill="var(--c)">P(+) = 0,18 + 0,04 = 0,22</text>
</svg><figcaption>Multiplica a lo largo de cada rama; suma las ramas que acaban en el suceso que te piden (probabilidad total).</figcaption></figure>`;

const figNormal = R`<figure><svg viewBox="0 0 640 200" role="img" aria-label="Campana de Gauss con el área a la izquierda de z sombreada">
  <path d="M40 170 ${Array.from({ length: 61 }, (_, i) => { const x = -3 + i * 0.1; return `L${320 + x * 90} ${170 - 140 * Math.exp(-x * x / 2)}`; }).join(' ')} L600 170 Z" fill="none" stroke="var(--ink)" stroke-width="2"/>
  <path d="M50 170 ${Array.from({ length: 41 }, (_, i) => { const x = -3 + i * 0.1; return `L${320 + x * 90} ${170 - 140 * Math.exp(-x * x / 2)}`; }).join(' ')} L410 170 Z" fill="var(--c)" opacity=".18"/>
  <line x1="410" y1="170" x2="410" y2="60" stroke="var(--c)" stroke-width="2" stroke-dasharray="4 4"/>
  <line x1="40" y1="170" x2="600" y2="170" stroke="var(--line)" stroke-width="2"/>
  <text x="320" y="190" text-anchor="middle" font-family="Inter" font-size="13" fill="currentColor">0</text><text x="410" y="190" text-anchor="middle" font-family="Inter" font-size="13" fill="var(--c)">z</text>
  <text x="240" y="140" font-family="Caveat" font-size="22" fill="var(--c)">P(Z ≤ z) = tabla</text>
  <text x="470" y="60" font-family="Inter" font-size="13" fill="var(--mute)">Z = (X − μ) / σ</text>
</svg><figcaption>La tabla da el área a la izquierda. Usa la simetría: $P(Z\ge z)=1-P(Z\le z)$ y $P(Z\le -z)=1-P(Z\le z)$.</figcaption></figure>`;

const T = {
  asig: 'mat', id: 'mat-probabilidad', titulo: 'Probabilidad y distribuciones',
  sub: 'Pregunta 1 · obligatoria · 2,5 puntos', marca: 'P(A|B)',
  explica: R`
<p>La <b>pregunta 1 es obligatoria y no tiene optatividad</b>: siempre es de probabilidad. Suele tener tres apartados con un patrón fijo: <span class="mk">probabilidad total</span>, <span class="mk">Bayes</span> y <span class="mk">binomial</span> (y a veces la normal). Es la pregunta que más puntos «seguros» da si dominas el diagrama de árbol.</p>
<div class="box ojo"><b>Novedad 2027</b>: la tabla de la binomial que te darán será la de <b>probabilidad puntual</b> $P(X=k)$, no la acumulada. Para $P(X\le 2)$ tendrás que sumar $P(0)+P(1)+P(2)$.</div>

<h2>1. Sucesos y reglas básicas</h2>
<ul>
<li><b>Laplace</b>: $P(A)=\dfrac{\text{casos favorables}}{\text{casos posibles}}$ (si son equiprobables).</li>
<li><b>Contrario</b>: $P(\bar A)=1-P(A)$. «Al menos uno» → casi siempre por el contrario.</li>
<li><b>Unión</b>: $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.</li>
<li><b>Condicionada</b>: $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$.</li>
<li><b>Independientes</b>: $P(A\cap B)=P(A)\,P(B)$ (equivale a $P(A\mid B)=P(A)$). No confundas con <b>incompatibles</b> ($A\cap B=\varnothing$).</li>
</ul>

<h2>2. Probabilidad total y Bayes</h2>
${figArbol}
<p><b>Probabilidad total</b>: si $A_1,\dots,A_n$ forman un sistema completo (se reparten todos los casos),
$$P(B)=\sum P(A_i)\,P(B\mid A_i).$$</p>
<p><b>Bayes</b> («sabiendo que ha pasado B, ¿cuál es la probabilidad de que viniera de $A_i$?»):
$$P(A_i\mid B)=\frac{P(A_i)\,P(B\mid A_i)}{P(B)}.$$</p>
<div class="box ej">Junio 2026: $P(S\mid +)=\dfrac{0{,}8\cdot0{,}05}{0{,}22}=\dfrac{0{,}04}{0{,}22}\approx0{,}1818$. Un 18 % de los positivos están sanos: son los <i>falsos positivos</i>.</div>
<p>Cuando los datos vienen en porcentajes de una tabla, a veces es más cómodo construir una <b>tabla de contingencia</b> con 100 o 1000 personas.</p>

<h2>3. Distribución binomial $B(n,p)$</h2>
<p>Se usa cuando repites $n$ veces, de forma <u>independiente</u>, un experimento con dos resultados (éxito con probabilidad $p$ / fracaso con $q=1-p$). $X$ = número de éxitos.
$$P(X=k)=\binom{n}{k}p^k q^{\,n-k},\qquad \mu=np,\qquad \sigma=\sqrt{npq}.$$</p>
<div class="box ojo">Escribe siempre: «$X$ = n.º de … ; $X\sim B(n,p)$ porque…». El criterio oficial puntúa identificar la distribución y sus parámetros antes del cálculo.</div>
<ul>
<li>«Como máximo 2» = $P(X\le2)=P(0)+P(1)+P(2)$.</li>
<li>«Al menos 1» = $1-P(X=0)=1-q^n$.</li>
<li>Si $p>0{,}5$ y la tabla no llega, cuenta los fracasos: $Y=n-X\sim B(n,q)$.</li>
</ul>

<h2>4. Distribución normal $N(\mu,\sigma)$</h2>
${figNormal}
<p>Tipifica: $Z=\dfrac{X-\mu}{\sigma}\sim N(0,1)$ y busca en la tabla. Para <b>aproximar una binomial</b> por una normal (si $np\ge5$ y $nq\ge5$) usa $\mu=np$, $\sigma=\sqrt{npq}$ y la <b>corrección de continuidad</b> ($P(X\le 7)\approx P(X'\le7{,}5)$).</p>
`,
  esquema: R`
<div class="row">
<div class="blk"><h4>Reglas</h4><ul><li>$P(\bar A)=1-P(A)$</li><li>$P(A\cup B)=P(A)+P(B)-P(A\cap B)$</li><li>$P(A|B)=P(A\cap B)/P(B)$</li><li>Indep.: $P(A\cap B)=P(A)P(B)$</li></ul></div>
<div class="blk"><h4>Árbol</h4><ul><li>× por las ramas</li><li>+ entre ramas → <b>total</b></li><li>rama / total → <b>Bayes</b></li></ul></div>
</div>
<div class="blk"><h4>Binomial $B(n,p)$</h4><div class="chips"><span class="chip">$P(X=k)=\binom nk p^kq^{n-k}$</span><span class="chip">$\mu=np$</span><span class="chip">$\sigma=\sqrt{npq}$</span><span class="chip">«al menos 1» = $1-q^n$</span></div><p><span class="mk">2027: tabla puntual $P(X=k)$</span> → suma tú las acumuladas.</p></div>
<div class="blk"><h4>Normal</h4><div class="chips"><span class="chip">$Z=(X-\mu)/\sigma$</span><span class="chip">$P(Z\ge z)=1-P(Z\le z)$</span><span class="chip">$P(Z\le-z)=1-P(Z\le z)$</span><span class="chip">corrección ±0,5</span></div></div>`,
  pasos: [
    {
      fuente: 'PAU Junio 2026 · Pregunta 1',
      enun: R`Una enfermedad X la padece el 20 % de la población. Un test de antígenos da positivo en el 90 % de los enfermos y en el 5 % de los sanos.<br>1.1 (0,75 p) Probabilidad de que el test dé positivo a una persona al azar. 1.2 (0,75 p) Probabilidad de que una persona esté sana sabiendo que ha dado positivo. 1.3 (1 p) Si tomamos 8 personas al azar, probabilidad de que como máximo dos tengan la enfermedad.`,
      pasos: [
        { q: '¿Cómo organizas los datos?', o: ['Diagrama de árbol: primero enfermo/sano, luego positivo/negativo', 'Una binomial desde el principio', 'Una normal', 'Sumando 0,2 + 0,9 + 0,05'], a: 0, e: 'Los datos del test son probabilidades condicionadas a estar enfermo o sano: el árbol los ordena.' },
        { q: '¿Cuánto vale $P(+)$?', o: ['$0{,}2\\cdot0{,}9+0{,}8\\cdot0{,}05=0{,}22$', '$0{,}9+0{,}05=0{,}95$', '$0{,}2\\cdot0{,}9=0{,}18$', '$0{,}8\\cdot0{,}95=0{,}76$'], a: 0, e: 'Probabilidad total: suma de las dos ramas que acaban en positivo.' },
        { q: '¿Qué fórmula usas para $P(S\\mid +)$?', o: ['$P(S)\\cdot P(+)$', 'Bayes: $\\dfrac{P(S)P(+\\mid S)}{P(+)}$', '$1-P(+)$', '$P(+\\mid S)=0{,}05$'], a: 1, e: 'Nos dan el efecto (positivo) y preguntan por la causa (sano): Bayes.' },
        { q: 'Para el 1.3, ¿qué distribución sigue $X$ = n.º de enfermos entre 8?', o: ['$B(8;\\,0{,}2)$', '$B(8;\\,0{,}22)$', '$N(8;\\,0{,}2)$', '$B(0{,}2;\\,8)$'], a: 0, e: '8 repeticiones independientes con dos resultados (enfermo o no) y $p=0{,}2$.' },
        { q: '«Como máximo dos» significa…', o: ['$P(X=2)$', '$P(X\\le2)=P(0)+P(1)+P(2)$', '$P(X\\ge2)$', '$1-P(X=2)$'], a: 1, e: 'Con la tabla puntual de 2027, sumas los tres valores: $0{,}1678+0{,}3355+0{,}2936$.' }
      ],
      final: {
        q: 'Escribe tus resultados (4 decimales):',
        campos: [
          { l: '$P(+)$', v: 0.22, tol: 0.001 },
          { l: '$P(S\\mid +)$', v: 0.1818, tol: 0.001, show: '0,1818 (= 2/11)' },
          { l: '$P(X\\le 2)$', v: 0.7969, tol: 0.001, show: '0,7969' }
        ]
      },
      sol: [
        R`Sucesos: $E$ = enfermo, $S$ = sano, $+$ = test positivo. Datos: $P(E)=0{,}2$, $P(S)=0{,}8$, $P(+\mid E)=0{,}9$, $P(+\mid S)=0{,}05$.`,
        R`<b>1.1</b> Probabilidad total: $P(+)=P(E)P(+\mid E)+P(S)P(+\mid S)=0{,}2\cdot0{,}9+0{,}8\cdot0{,}05=0{,}18+0{,}04=\boxed{0{,}22}$.`,
        R`<b>1.2</b> Bayes: $P(S\mid +)=\dfrac{P(S)P(+\mid S)}{P(+)}=\dfrac{0{,}04}{0{,}22}=\dfrac{2}{11}\approx\boxed{0{,}1818}$.`,
        R`<b>1.3</b> $X$ = n.º de enfermos entre 8 personas: $X\sim B(8;\,0{,}2)$ (8 pruebas independientes, $p=0{,}2$).`,
        R`$P(X\le2)=\binom80 0{,}8^8+\binom81 0{,}2\cdot0{,}8^7+\binom82 0{,}2^2\cdot0{,}8^6=0{,}1678+0{,}3355+0{,}2936=\boxed{0{,}7969}$.`
      ],
      criterio: '1.1 (0,75): planteamiento de la probabilidad total y resultado. 1.2 (0,75): Bayes bien planteado. 1.3 (1): identificar la binomial con sus parámetros (0,5) y el cálculo (0,5).'
    },
    {
      fuente: 'PAU Julio 2026 · Pregunta 1',
      enun: R`Rafa y Roger han jugado en hierba (10 % de los partidos), tierra batida (40 %) y pista dura (el resto). Rafa ganó el 25 % de los partidos en hierba; Roger ganó el 12,5 % en tierra batida y el 55 % en pista dura.<br>1.1 (0,75 p) Porcentaje de partidos ganados por Roger. 1.2 (0,75 p) Si un partido lo ganó Rafa, probabilidad de que fuera en pista dura. 1.3 (1 p) En 10 partidos en pista dura, probabilidad de que Roger gane 5 o 6.`,
      pasos: [
        { q: '¿Qué probabilidad tiene la pista dura?', o: ['0,5', '0,4', '0,1', '0,55'], a: 0, e: '$1-0{,}1-0{,}4=0{,}5$.' },
        { q: '¿Qué probabilidad tiene Roger de ganar en hierba?', o: ['0,25', '0,75', '0,125', 'No se sabe'], a: 1, e: 'Si Rafa ganó el 25 %, Roger ganó el 75 % (no hay empates en tenis).' },
        { q: '$P(\\text{Roger})$ por probabilidad total es…', o: ['$0{,}1\\cdot0{,}75+0{,}4\\cdot0{,}125+0{,}5\\cdot0{,}55$', '$0{,}75+0{,}125+0{,}55$', '$0{,}1\\cdot0{,}25+0{,}4\\cdot0{,}125+0{,}5\\cdot0{,}55$', '$(0{,}75+0{,}125+0{,}55)/3$'], a: 0, e: '$0{,}075+0{,}05+0{,}275=0{,}4$: Roger ganó el 40 %.' },
        { q: '¿Cuánto vale $P(D\\mid\\text{Rafa})$?', o: ['$\\dfrac{0{,}5\\cdot0{,}45}{0{,}6}$', '$\\dfrac{0{,}5\\cdot0{,}55}{0{,}4}$', '$0{,}5\\cdot0{,}45$', '$0{,}45$'], a: 0, e: 'Bayes: Rafa gana el 45 % en pista dura y $P(\\text{Rafa})=1-0{,}4=0{,}6$.' },
        { q: 'Para el 1.3, $X$ = partidos que gana Roger en 10 en pista dura sigue…', o: ['$B(10;\\,0{,}55)$', '$B(10;\\,0{,}4)$', '$B(10;\\,0{,}5)$', '$N(10;\\,0{,}55)$'], a: 0, e: 'Con $p=0{,}55$ la tabla no llega (solo hasta 0,5): usa $Y$ = partidos de Rafa $\\sim B(10;\\,0{,}45)$ y $P(X\\in\\{5,6\\})=P(Y\\in\\{5,4\\})$.' }
      ],
      final: {
        q: 'Escribe tus resultados:',
        campos: [
          { l: 'Porcentaje de victorias de Roger (%)', v: 40, tol: 0.1 },
          { l: '$P(D\\mid\\text{Rafa})$', v: 0.375, tol: 0.001 },
          { l: '$P(X=5)+P(X=6)$', v: 0.4724, tol: 0.002, show: '0,4724' }
        ]
      },
      sol: [
        R`$P(H)=0{,}1$, $P(T)=0{,}4$, $P(D)=0{,}5$. Roger gana: $P(G\mid H)=0{,}75$, $P(G\mid T)=0{,}125$, $P(G\mid D)=0{,}55$.`,
        R`<b>1.1</b> $P(G)=0{,}1\cdot0{,}75+0{,}4\cdot0{,}125+0{,}5\cdot0{,}55=0{,}075+0{,}05+0{,}275=0{,}4\Rightarrow\boxed{40\,\%}$.`,
        R`<b>1.2</b> $P(D\mid \bar G)=\dfrac{P(D)P(\bar G\mid D)}{P(\bar G)}=\dfrac{0{,}5\cdot0{,}45}{0{,}6}=\boxed{0{,}375}$.`,
        R`<b>1.3</b> $X\sim B(10;\,0{,}55)$. $P(X=5)=\binom{10}{5}0{,}55^5\,0{,}45^5\approx0{,}2340$; $P(X=6)=\binom{10}{6}0{,}55^6\,0{,}45^4\approx0{,}2384$.`,
        R`$P(X=5)+P(X=6)\approx\boxed{0{,}4724}$. (Con la tabla: $Y=10-X\sim B(10;\,0{,}45)$, $P(Y=5)+P(Y=4)$.)`
      ],
      criterio: '1.1 y 1.2 (0,75 cada uno): planteamiento con el árbol o la tabla y cálculo. 1.3 (1): binomial bien identificada y cálculo.'
    }
  ]
};
window.TEMAS.push(T);
})();
