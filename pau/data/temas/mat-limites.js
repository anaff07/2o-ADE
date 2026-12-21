/* Matemáticas II · Funciones, límites y continuidad (pregunta 4). PAU julio 2025 y julio 2023. */
(() => {
const R = String.raw;

/* gráfica de x/(9-x^2) con sus asíntotas */
const pts = (a, b) => Array.from({ length: 80 }, (_, i) => { const x = a + (b - a) * i / 79; const y = x / (9 - x * x); return [320 + x * 45, 110 - Math.max(-4, Math.min(4, y)) * 22]; });
const path = arr => 'M' + arr.map(p => p.map(v => v.toFixed(1)).join(' ')).join(' L');
const figAsint = `<figure><svg viewBox="0 0 640 220" role="img" aria-label="Gráfica de f(x) = x/(9 − x²) con asíntotas x = −3, x = 3 e y = 0">
  <line x1="20" y1="110" x2="620" y2="110" stroke="var(--line)" stroke-width="1.5"/><line x1="320" y1="10" x2="320" y2="210" stroke="var(--line)" stroke-width="1.5"/>
  <line x1="185" y1="10" x2="185" y2="210" stroke="var(--c)" stroke-dasharray="6 5" stroke-width="1.5"/><line x1="455" y1="10" x2="455" y2="210" stroke="var(--c)" stroke-dasharray="6 5" stroke-width="1.5"/>
  <path d="${path(pts(-6.6, -3.18))}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
  <path d="${path(pts(-2.83, 2.83))}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
  <path d="${path(pts(3.18, 6.6))}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
  <text x="190" y="24" font-family="Inter" font-size="12.5" fill="var(--c)">x = −3</text><text x="460" y="24" font-family="Inter" font-size="12.5" fill="var(--c)">x = 3</text>
  <text x="560" y="104" font-family="Inter" font-size="12.5" fill="var(--c)">y = 0</text>
  <text x="40" y="200" font-family="Caveat" font-size="20" fill="var(--gold)">siempre creciente en cada trozo</text>
</svg><figcaption>$f(x)=\\dfrac{x}{9-x^2}$ (PAU julio 2025): dos asíntotas verticales, una horizontal y función impar (simétrica respecto al origen).</figcaption></figure>`;

const T = {
  asig: 'mat', id: 'mat-limites', titulo: 'Funciones, límites y continuidad',
  sub: 'Dominio, asíntotas, continuidad, Bolzano · pregunta 4 (2,5 puntos)', marca: 'lím',
  explica: R`
<p>La <b>pregunta 4</b> es de análisis y casi siempre empieza igual: «halla el dominio, las asíntotas y estudia la continuidad». Es el <span class="mk">primer medio punto</span> del ejercicio y se puede sacar siempre con un método fijo.</p>

<h2>1. Dominio</h2>
<div class="tbl"><table><tbody>
<tr><td><b>Polinomios, $e^x$, $\sin x$, $\cos x$</b></td><td>todo $\mathbb R$</td></tr>
<tr><td><b>Cocientes</b> $\dfrac{p(x)}{q(x)}$</td><td>quita los ceros del denominador</td></tr>
<tr><td><b>Raíces de índice par</b> $\sqrt{g(x)}$</td><td>$g(x)\ge0$</td></tr>
<tr><td><b>Logaritmos</b> $\ln g(x)$</td><td>$g(x)>0$</td></tr>
<tr><td><b>Valor absoluto</b> $|g(x)|$</td><td>escríbela a trozos según el signo de $g$</td></tr>
</tbody></table></div>

<h2>2. Límites e indeterminaciones</h2>
<div class="chips"><span class="chip">$\frac{k}{0}=\pm\infty$ (mira los laterales)</span><span class="chip">$\frac{0}{0}$: factoriza o L'Hôpital</span><span class="chip">$\frac{\infty}{\infty}$: grados o L'Hôpital</span><span class="chip">$\infty-\infty$: conjugado o común denominador</span><span class="chip">$1^\infty$: $e^{\lim (f-1)g}$</span><span class="chip">$0\cdot\infty$: pasa a cociente</span></div>
<div class="box def"><b>Regla de L'Hôpital</b>: si $\lim\frac{f}{g}$ es $\frac00$ o $\frac{\infty}{\infty}$, entonces $\lim\frac fg=\lim\frac{f'}{g'}$ (si este existe). Deriva numerador y denominador <u>por separado</u>, no como cociente.</div>
<p><b>Jerarquía de infinitos</b> ($x\to+\infty$): $\ln x \ll x^n \ll e^x$.</p>

<h2>3. Continuidad</h2>
<p>$f$ es continua en $a$ si existen $f(a)$ y $\lim_{x\to a}f(x)$ y coinciden. En las funciones <b>a trozos</b> hay que estudiar los puntos de unión con los <u>límites laterales</u>.</p>
<div class="tbl"><table><tbody>
<tr><td><b>Evitable</b></td><td>existe el límite pero no coincide con $f(a)$ (o $f(a)$ no existe)</td></tr>
<tr><td><b>De salto finito</b></td><td>límites laterales finitos y distintos</td></tr>
<tr><td><b>De salto infinito</b> (asintótica)</td><td>algún lateral es $\pm\infty$</td></tr>
</tbody></table></div>
<div class="box clave"><b>Bolzano</b>: si $f$ es continua en $[a,b]$ y $f(a)$, $f(b)$ tienen signos distintos, existe $c\in(a,b)$ con $f(c)=0$. Sirve para demostrar que una ecuación tiene solución. <b>Weierstrass</b>: continua en $[a,b]$ ⇒ alcanza máximo y mínimo absolutos.</div>

<h2>4. Asíntotas</h2>
${figAsint}
<ul>
<li><b>Verticales</b> $x=a$: si $\lim_{x\to a}f(x)=\pm\infty$ (candidatos: ceros del denominador, bordes del dominio de un logaritmo).</li>
<li><b>Horizontales</b> $y=k$: si $\lim_{x\to\pm\infty}f(x)=k$.</li>
<li><b>Oblicuas</b> $y=mx+n$: $m=\lim\frac{f(x)}{x}$ (finito y ≠ 0), $n=\lim (f(x)-mx)$. Si hay horizontal por ese lado, no hay oblicua.</li>
</ul>
<div class="box ojo">Calcula siempre los dos límites laterales en una asíntota vertical: el criterio pide el comportamiento a cada lado y lo necesitas para dibujar la gráfica.</div>
`,
  esquema: R`
<div class="row">
<div class="blk"><h4>Dominio</h4><ul><li>cociente: denominador ≠ 0</li><li>raíz par: ≥ 0</li><li>ln: > 0</li></ul></div>
<div class="blk"><h4>Indeterminaciones</h4><ul><li>0/0, ∞/∞ → factorizar o <b>L'Hôpital</b></li><li>∞−∞ → conjugado</li><li>$1^\infty$ → $e^{\lim(f-1)g}$</li></ul></div>
</div>
<div class="blk"><h4>Continuidad</h4><div class="chips"><span class="chip">$f(a)=\lim f$</span><span class="chip">evitable</span><span class="chip">salto finito</span><span class="chip">salto infinito</span><span class="chip">Bolzano: cambio de signo ⇒ raíz</span></div></div>
<div class="blk"><h4>Asíntotas</h4><ul><li>AV: $\lim_{x\to a}f=\pm\infty$ (laterales)</li><li>AH: $\lim_{x\to\pm\infty}f=k$</li><li>AO: $m=\lim f/x$, $n=\lim(f-mx)$</li></ul></div>`,
  pasos: [
    {
      fuente: 'PAU Julio 2025 · Pregunta 4, apartado 4.1 (4.1.1)',
      enun: R`Sea $f(x)=\dfrac{x}{9-x^2}$. Calcula el dominio, las asíntotas y los intervalos de crecimiento y decrecimiento de $f$.`,
      pasos: [
        { q: '¿Cuál es el dominio?', o: ['$\\mathbb R\\setminus\\{-3,3\\}$', '$\\mathbb R\\setminus\\{3\\}$', '$(-3,3)$', '$\\mathbb R$'], a: 0, e: '$9-x^2=0\\iff x=\\pm3$.' },
        { q: '¿Qué pasa en $x=3$?', o: ['$\\lim_{x\\to3^-}f=+\\infty$ y $\\lim_{x\\to3^+}f=-\\infty$: asíntota vertical', 'Discontinuidad evitable', 'El límite es 0', 'El límite vale 1/2'], a: 0, e: 'Numerador $\\to3$, denominador $\\to0^+$ por la izquierda ($9-2{,}99^2>0$) y $0^-$ por la derecha.' },
        { q: 'Asíntota horizontal:', o: ['$y=0$, porque el grado del denominador es mayor', '$y=-1$', 'No tiene', '$y=1/9$'], a: 0, e: '$\\lim_{x\\to\\pm\\infty}\\dfrac{x}{9-x^2}=0$. Con horizontal, no hay oblicua.' },
        { q: '$f\'(x)$ vale…', o: ['$\\dfrac{9+x^2}{(9-x^2)^2}$', '$\\dfrac{9-x^2}{(9-x^2)^2}$', '$\\dfrac{-2x}{(9-x^2)^2}$', '$\\dfrac{9-3x^2}{(9-x^2)^2}$'], a: 0, e: 'Cociente: $\\dfrac{1\\cdot(9-x^2)-x\\cdot(-2x)}{(9-x^2)^2}=\\dfrac{9+x^2}{(9-x^2)^2}$.' },
        { q: '¿Qué concluyes sobre la monotonía?', o: ['$f\'>0$ en todo el dominio: creciente en $(-\\infty,-3)$, $(-3,3)$ y $(3,+\\infty)$', 'Decreciente en todo el dominio', 'Tiene un máximo en $x=0$', 'Creciente solo en $(-3,3)$'], a: 0, e: 'Numerador y denominador son siempre positivos. Ojo: se dice «creciente en cada intervalo», no «creciente en todo $\\mathbb R$», porque hay saltos.' }
      ],
      final: {
        q: 'Escribe tus resultados:',
        campos: [
          { l: 'Asíntota vertical positiva: $x=$', v: 3 },
          { l: 'Asíntota horizontal: $y=$', v: 0 },
          { l: '$f\'(0)$', v: 1 / 9, tol: 0.002, show: '1/9' },
          { l: '¿Tiene extremos relativos?', opc: ['Sí, un máximo', 'Sí, un mínimo', 'No'], v: 2 }
        ]
      },
      sol: [
        R`<b>Dominio</b>: $9-x^2\neq0\Rightarrow \operatorname{Dom}f=\mathbb R\setminus\{-3,3\}$. Es continua en su dominio (cociente de polinomios).`,
        R`<b>AV</b>: $\lim_{x\to3^-}f=+\infty$, $\lim_{x\to3^+}f=-\infty$; $\lim_{x\to-3^-}f=+\infty$, $\lim_{x\to-3^+}f=-\infty$ $\Rightarrow$ $x=3$ y $x=-3$.`,
        R`<b>AH</b>: $\lim_{x\to\pm\infty}\dfrac{x}{9-x^2}=0\Rightarrow y=0$ (no hay oblicuas).`,
        R`$f'(x)=\dfrac{9+x^2}{(9-x^2)^2}>0$ en todo el dominio $\Rightarrow$ $f$ es <b>creciente</b> en $(-\infty,-3)$, $(-3,3)$ y $(3,+\infty)$; no tiene extremos relativos.`
      ],
      criterio: 'Dominio, asíntotas (con los límites laterales) y monotonía con el signo de la derivada.'
    },
    {
      fuente: 'PAU Julio 2023 · Problema 5 (apartados a y b)',
      enun: R`Considera la función $f(x)=x+\ln(x+1)$. Obtén: a) el dominio y las asíntotas de $f$; b) los intervalos de crecimiento y decrecimiento y sus máximos y mínimos.`,
      pasos: [
        { q: 'El dominio es…', o: ['$(-1,+\\infty)$', '$[-1,+\\infty)$', '$(0,+\\infty)$', '$\\mathbb R$'], a: 0, e: 'El logaritmo exige $x+1>0$.' },
        { q: '¿Qué ocurre cuando $x\\to-1^+$?', o: ['$f\\to-\\infty$: asíntota vertical $x=-1$', '$f\\to0$', '$f\\to-1$', '$f\\to+\\infty$'], a: 0, e: '$\\ln(x+1)\\to-\\infty$ y $x\\to-1$.' },
        { q: '¿Tiene asíntota horizontal u oblicua por la derecha?', o: ['Ninguna: $m=\\lim f/x=1$ pero $n=\\lim\\ln(x+1)=+\\infty$ (rama parabólica)', 'Horizontal $y=1$', 'Oblicua $y=x$', 'Oblicua $y=x+1$'], a: 0, e: 'Para oblicua hacen falta $m$ y $n$ finitos.' },
        { q: '$f\'(x)$ es…', o: ['$1+\\dfrac{1}{x+1}$', '$\\dfrac{1}{x+1}$', '$1+\\ln(x+1)$', '$x+\\dfrac{1}{x+1}$'], a: 0, e: 'Derivada de $\\ln(x+1)$ es $\\dfrac{1}{x+1}$.' },
        { q: 'En el dominio, $f\'(x)$…', o: ['Es siempre positiva: $f$ creciente, sin extremos', 'Se anula en $x=-2$: mínimo', 'Es negativa', 'Cambia de signo en $x=0$'], a: 0, e: 'Si $x>-1$, $\\frac1{x+1}>0$, así que $f\'>1>0$. $x=-2$ no está en el dominio.' }
      ],
      final: {
        q: 'Escribe tus resultados:',
        campos: [
          { l: 'Asíntota vertical: $x=$', v: -1 },
          { l: '$f\'(0)$', v: 2 },
          { l: 'Monotonía', opc: ['Creciente en todo el dominio', 'Decreciente en todo el dominio', 'Crece y luego decrece'], v: 0 }
        ]
      },
      sol: [
        R`$\operatorname{Dom}f=(-1,+\infty)$.`,
        R`$\lim_{x\to-1^+}\big(x+\ln(x+1)\big)=-\infty\Rightarrow$ <b>AV $x=-1$</b>.`,
        R`$\lim_{x\to+\infty}f=+\infty$: no hay AH. $m=\lim\frac{f(x)}{x}=1$, $n=\lim\ln(x+1)=+\infty$: no hay AO (rama parabólica).`,
        R`$f'(x)=1+\dfrac{1}{x+1}=\dfrac{x+2}{x+1}>0$ para $x>-1$ ⇒ <b>creciente</b> en todo su dominio, sin máximos ni mínimos relativos.`
      ],
      criterio: 'a) 2 puntos sobre 10 (formato de 2023): dominio y asíntotas justificadas con límites. b) 4 puntos: derivada, signo y conclusión.'
    }
  ]
};
window.TEMAS.push(T);
})();
