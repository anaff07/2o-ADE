/* Matemáticas II · Integrales (pregunta 4). PAU junio 2025 (área con valor absoluto) y julio 2026 (primitiva con condición). */
(() => {
const R = String.raw;

/* región de f(x)=x|x-2| entre -1 y 5 */
const f = x => x * Math.abs(x - 2), X = x => 70 + (x + 1) * 85, Y = y => 160 - y * 9;
const curva = a => Array.from({ length: 61 }, (_, i) => { const x = -1 + 6 * i / 60; return `${X(x).toFixed(1)} ${Y(f(x)).toFixed(1)}`; }).join(' L');
const figArea = `<figure><svg viewBox="0 0 640 210" role="img" aria-label="Región entre y = x|x − 2|, el eje X y las rectas x = −1 y x = 5">
  <path d="M${X(-1)} ${Y(0)} L${curva()} L${X(5)} ${Y(0)} Z" fill="var(--c)" opacity=".16"/>
  <path d="M${curva()}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
  <line x1="40" y1="${Y(0)}" x2="620" y2="${Y(0)}" stroke="var(--line)" stroke-width="1.5"/>
  ${[-1, 0, 2, 5].map(x => `<text x="${X(x)}" y="${Y(0) + 18}" text-anchor="middle" font-family="Inter" font-size="12.5" fill="currentColor">${x}</text>`).join('')}
  <text x="${X(-0.6)}" y="${Y(0) - 8}" font-family="Inter" font-size="12" fill="var(--ko)">−</text>
  <text x="${X(1)}" y="${Y(0) - 14}" text-anchor="middle" font-family="Inter" font-size="12" fill="var(--c)">4/3</text>
  <text x="${X(4)}" y="${Y(4)}" font-family="Inter" font-size="13" fill="var(--c)">18</text>
  <text x="70" y="24" font-family="Caveat" font-size="21" fill="var(--gold)">por debajo del eje: el área se cuenta en valor absoluto</text>
</svg><figcaption>PAU junio 2025: hay que partir la integral en $x=0$ y $x=2$ (cortes con el eje y cambio de expresión del valor absoluto).</figcaption></figure>`;

const T = {
  asig: 'mat', id: 'mat-integrales', titulo: 'Integrales',
  sub: 'Primitivas, regla de Barrow y áreas · pregunta 4 (2,5 puntos)', marca: '∫',
  explica: R`
<p>Las integrales salen en la pregunta 4 como <span class="mk">cálculo de un área</span> (lo más frecuente) o como <span class="mk">primitiva con una condición</span> («halla $F$ sabiendo que $F(0)=6$»). La técnica imprescindible: inmediatas, cambio de variable, partes y racionales sencillas.</p>

<h2>1. Integrales inmediatas</h2>
<div class="tbl"><table><tbody>
<tr><td>$\int x^n\,dx=\dfrac{x^{n+1}}{n+1}+C$ ($n\neq-1$)</td><td>$\int \dfrac{u'}{u}\,dx=\ln|u|+C$</td></tr>
<tr><td>$\int u'e^u\,dx=e^u+C$</td><td>$\int u'\cos u\,dx=\sin u+C$</td></tr>
<tr><td>$\int u'\sin u\,dx=-\cos u+C$</td><td>$\int \dfrac{u'}{1+u^2}\,dx=\arctan u+C$</td></tr>
</tbody></table></div>
<div class="box ej">PAU julio 2025: $\displaystyle\int\frac{x}{9-x^2}\,dx=-\frac12\int\frac{-2x}{9-x^2}\,dx=-\frac12\ln|9-x^2|+C$ (falta la derivada del denominador: ajusta la constante).</div>

<h2>2. Métodos</h2>
<div class="vs"><div><h4>Por partes</h4><p>$\int u\,dv=uv-\int v\,du$. Elige $u$ con <b>ALPES</b>: Arcos, Logaritmos, Polinomios, Exponenciales, Senos. Ej.: $\int x e^x dx=xe^x-e^x+C$.</p></div>
<div><h4>Cambio de variable</h4><p>Llama $t$ a la expresión «de dentro», cambia también $dx$ y, en una definida, <u>los límites</u>.</p></div></div>
<p><b>Racionales</b>: si grado del numerador ≥ grado del denominador, divide primero; luego descompón en fracciones simples ($\frac{A}{x-a}+\frac{B}{x-b}$).</p>

<h2>3. Integral definida y áreas</h2>
<div class="box def"><b>Regla de Barrow</b>: $\displaystyle\int_a^b f(x)\,dx=F(b)-F(a)$, con $F$ una primitiva de $f$. <b>Teorema fundamental</b>: si $F(x)=\int_a^x f(t)\,dt$, entonces $F'(x)=f(x)$.</div>
${figArea}
<ol>
<li>Busca los <b>cortes con el eje</b> (o entre las dos curvas) dentro del intervalo.</li>
<li>Parte la integral en esos puntos.</li>
<li>Suma los <b>valores absolutos</b> de cada trozo.</li>
<li>Entre dos curvas: $\int_a^b |f-g|\,dx$ (la de arriba menos la de abajo).</li>
</ol>
<div class="box ojo">Si integras de golpe una función que cambia de signo, las partes negativas restan y el «área» sale mal. Es el error que más penaliza el criterio.</div>
`,
  esquema: R`
<div class="row">
<div class="blk"><h4>Inmediatas</h4><ul><li>$\int x^n=\frac{x^{n+1}}{n+1}$</li><li>$\int u'/u=\ln|u|$</li><li>$\int u'e^u=e^u$</li><li>$\int u'\cos u=\sin u$</li></ul></div>
<div class="blk"><h4>Métodos</h4><ul><li>partes: $uv-\int v\,du$ (ALPES)</li><li>cambio: $t=g(x)$, cambia límites</li><li>racionales: dividir + fracciones simples</li></ul></div>
</div>
<div class="blk"><h4>Áreas</h4><div class="chips"><span class="chip">Barrow $F(b)-F(a)$</span><span class="chip">cortes con el eje</span><span class="chip">partir la integral</span><span class="chip">sumar valores absolutos</span><span class="chip">entre curvas: arriba − abajo</span></div></div>
<div class="blk"><h4>Primitiva con condición</h4><ul><li>integra → $+C$ → sustituye el dato ($F(0)=6$) → despeja $C$</li></ul></div>`,
  pasos: [
    {
      fuente: 'PAU Junio 2025 · Pregunta 4, apartado 4.2',
      enun: R`Dada $f(x)=x\,|x-2|$: 4.2.1 (1 p) Representa la región entre la gráfica de $f$, el eje OX y las rectas $x=-1$ y $x=5$. 4.2.2 (1,5 p) Calcula su área.`,
      pasos: [
        { q: '¿Cómo se escribe $f$ a trozos?', o: ['$f(x)=\\begin{cases}2x-x^2 & x<2\\\\ x^2-2x & x\\ge2\\end{cases}$', '$f(x)=x^2-2x$ siempre', '$f(x)=\\begin{cases}x^2-2x & x<2\\\\ 2x-x^2 & x\\ge 2\\end{cases}$', '$f(x)=|x^2-2x|$'], a: 0, e: 'Si $x<2$, $|x-2|=2-x$, así que $f=x(2-x)=2x-x^2$.' },
        { q: '¿Dónde corta $f$ al eje X en $[-1,5]$?', o: ['En $x=0$ y $x=2$', 'Solo en $x=2$', 'En $x=-1$ y $x=5$', 'No lo corta'], a: 0, e: '$x|x-2|=0\\iff x=0$ o $x=2$.' },
        { q: '¿Qué signo tiene $f$ en $[-1,0]$?', o: ['Negativo', 'Positivo', 'Cero', 'Depende'], a: 0, e: '$x<0$ y $|x-2|>0$: el producto es negativo. Ese trozo se toma en valor absoluto.' },
        { q: 'Una primitiva de $2x-x^2$ es…', o: ['$x^2-\\dfrac{x^3}{3}$', '$2-2x$', '$x^2-x^3$', '$2x^2-\\dfrac{x^3}{3}$'], a: 0, e: 'Sirve para los trozos $[-1,0]$ y $[0,2]$.' },
        { q: '$\\displaystyle\\int_2^5(x^2-2x)\\,dx$ vale…', o: ['$18$', '$\\dfrac{50}{3}$', '$\\dfrac{4}{3}$', '$21$'], a: 0, e: '$\\left[\\frac{x^3}{3}-x^2\\right]_2^5=\\frac{50}{3}-\\left(-\\frac43\\right)=18$.' }
      ],
      final: {
        q: 'Escribe tus resultados:',
        campos: [
          { l: 'Área en $[-1,0]$', v: 4 / 3, tol: 0.005, show: '4/3' },
          { l: 'Área en $[0,2]$', v: 4 / 3, tol: 0.005, show: '4/3' },
          { l: 'Área total', v: 62 / 3, tol: 0.01, show: '62/3 ≈ 20,67' }
        ]
      },
      sol: [
        R`$f(x)=\begin{cases}2x-x^2 & x<2\\ x^2-2x & x\ge2\end{cases}$. Cortes con OX: $x=0$, $x=2$. Es negativa en $(-1,0)$ y positiva en $(0,2)\cup(2,5)$.`,
        R`$\displaystyle\int_{-1}^{0}(2x-x^2)\,dx=\left[x^2-\tfrac{x^3}{3}\right]_{-1}^{0}=0-\left(1+\tfrac13\right)=-\tfrac43\Rightarrow$ área $\tfrac43$.`,
        R`$\displaystyle\int_{0}^{2}(2x-x^2)\,dx=4-\tfrac83=\tfrac43$.`,
        R`$\displaystyle\int_{2}^{5}(x^2-2x)\,dx=\left[\tfrac{x^3}{3}-x^2\right]_2^5=\tfrac{50}{3}+\tfrac43=18$.`,
        R`<b>Área</b> $=\tfrac43+\tfrac43+18=\boxed{\tfrac{62}{3}\approx20{,}67\ \text{u}^2}$.`
      ],
      criterio: '4.2.1 (1): función a trozos y dibujo con los cortes. 4.2.2 (1,5): partir la integral correctamente, primitivas, Barrow y suma de valores absolutos.'
    },
    {
      fuente: 'PAU Julio 2026 · Pregunta 4, apartado 4.1',
      enun: R`El coeficiente de gravedad de una gripe $t$ días después de iniciarse el brote es $F(t)$, con $F'(t)=t^2(10-t)$.<br>4.1.1 (1,25 p) Calcula $F(t)$ sabiendo que $F(0)=6$. 4.1.2 (1,25 p) ¿Cuántos días después se alcanza el máximo y cuál es?`,
      pasos: [
        { q: 'Para integrar $t^2(10-t)$, primero…', o: ['Desarrollas: $10t^2-t^3$', 'Haces partes', 'Cambio de variable $u=10-t$', 'Racionales'], a: 0, e: 'Un polinomio: desarrolla y usa la potencia.' },
        { q: '$F(t)$ es…', o: ['$\\dfrac{10t^3}{3}-\\dfrac{t^4}{4}+C$', '$20t-3t^2+C$', '$10t^3-t^4+C$', '$\\dfrac{10t^3}{3}-\\dfrac{t^4}{4}$'], a: 0, e: 'No olvides la constante: el dato $F(0)=6$ sirve para calcularla.' },
        { q: '$F(0)=6$ implica…', o: ['$C=6$', '$C=0$', '$C=-6$', 'No se puede saber'], a: 0, e: 'En $t=0$ los otros términos se anulan.' },
        { q: '¿Dónde está el máximo?', o: ['En $t=10$: $F\'>0$ antes y $F\'<0$ después', 'En $t=0$', 'En $t=5$', 'No tiene máximo'], a: 0, e: '$F\'(t)=t^2(10-t)=0\\Rightarrow t=0$ o $t=10$. En $t=0$ no cambia de signo ($t^2\\ge0$): no es extremo.' }
      ],
      final: {
        q: 'Escribe tus resultados:',
        campos: [
          { l: 'Día del máximo', v: 10 },
          { l: 'Valor máximo del coeficiente', v: 839.33, tol: 0.05, show: '2518/3 ≈ 839,33' }
        ]
      },
      sol: [
        R`<b>4.1.1</b> $F(t)=\int(10t^2-t^3)\,dt=\dfrac{10t^3}{3}-\dfrac{t^4}{4}+C$; $F(0)=6\Rightarrow C=6$. $\boxed{F(t)=\dfrac{10t^3}{3}-\dfrac{t^4}{4}+6}$.`,
        R`<b>4.1.2</b> $F'(t)=t^2(10-t)=0\Rightarrow t=0,\ t=10$. Para $0<t<10$, $F'>0$ (crece); para $t>10$, $F'<0$ (decrece) ⇒ máximo en $t=10$.`,
        R`$F(10)=\dfrac{10000}{3}-2500+6=\dfrac{2518}{3}\approx\boxed{839{,}33}$, a los 10 días.`
      ],
      criterio: '4.1.1 (1,25): primitiva y constante con la condición inicial. 4.1.2 (1,25): puntos críticos, justificación del máximo y valor.'
    }
  ]
};
window.TEMAS.push(T);
})();
