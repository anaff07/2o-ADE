/* Matemáticas II · Derivadas y aplicaciones (pregunta 4). Optimización de la PAU junio 2025 y julio 2026. */
(() => {
const R = String.raw;

const figMono = R`<figure><svg viewBox="0 0 640 210" role="img" aria-label="Signo de la derivada, monotonía y extremos">
  <path d="M30 150 C 120 150, 150 40, 220 40 S 330 170, 400 170 S 520 60, 610 40" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
  <circle cx="220" cy="40" r="6" fill="var(--c)"/><text x="200" y="28" font-family="Inter" font-size="13" fill="var(--c)">máximo: f′ = 0, + → −</text>
  <circle cx="400" cy="170" r="6" fill="var(--c)"/><text x="380" y="196" font-family="Inter" font-size="13" fill="var(--c)">mínimo: f′ = 0, − → +</text>
  <text x="90" y="120" font-family="Caveat" font-size="22" fill="var(--ok)">f′ > 0 ↗</text><text x="300" y="100" font-family="Caveat" font-size="22" fill="var(--ko)">f′ < 0 ↘</text><text x="500" y="140" font-family="Caveat" font-size="22" fill="var(--ok)">f′ > 0 ↗</text>
</svg><figcaption>La derivada es la pendiente de la tangente. Su signo decide si la función sube o baja, y donde cambia de signo hay un extremo.</figcaption></figure>`;

const figCaja = R`<figure><svg viewBox="0 0 640 200" role="img" aria-label="Caja de base cuadrada de lado x y altura h">
  <path d="M220 70 L340 40 L460 70 L340 100 Z" fill="var(--mk)" stroke="var(--ink)" stroke-width="1.8"/>
  <path d="M220 70 L220 160 L340 190 L340 100 M340 190 L460 160 L460 70" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
  <path d="M220 70 L220 160 L340 190 L340 100 Z" fill="var(--mk2)" opacity=".6"/>
  <text x="270" y="198" font-family="Inter" font-size="15" fill="currentColor">x</text><text x="405" y="196" font-family="Inter" font-size="15" fill="currentColor">x</text>
  <text x="470" y="120" font-family="Inter" font-size="15" fill="currentColor">h</text>
  <text x="20" y="60" font-family="Caveat" font-size="21" fill="var(--gold)">base y tapa: 1,25 cént/cm²</text>
  <text x="20" y="150" font-family="Caveat" font-size="21" fill="var(--c)">4 caras laterales: 1 cént/cm²</text>
  <text x="500" y="60" font-family="Inter" font-size="13" fill="var(--mute)">V = x²h = 80</text>
</svg><figcaption>PAU junio 2025: el truco de toda optimización con dos variables es usar la condición (el volumen) para dejar la función en una sola.</figcaption></figure>`;

const T = {
  asig: 'mat', id: 'mat-derivadas', titulo: 'Derivadas y aplicaciones',
  sub: 'Monotonía, extremos, curvatura y optimización · pregunta 4 (2,5 puntos)', marca: "f′",
  explica: R`
<p>En la pregunta 4 casi siempre hay un apartado de <span class="mk">optimización</span> (cajas, latas, invernaderos, ventanas) o de <span class="mk">estudio completo de una función</span>. Ambos se basan en derivar bien y en estudiar el signo de la derivada.</p>

<h2>1. Reglas de derivación</h2>
<div class="tbl"><table><tbody>
<tr><td>$(x^n)'=nx^{n-1}$</td><td>$(e^{u})'=u'e^{u}$</td><td>$(\ln u)'=\dfrac{u'}{u}$</td></tr>
<tr><td>$(\sin u)'=u'\cos u$</td><td>$(\cos u)'=-u'\sin u$</td><td>$(\sqrt u)'=\dfrac{u'}{2\sqrt u}$</td></tr>
<tr><td>$(uv)'=u'v+uv'$</td><td>$\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$</td><td>$(a^u)'=u'a^u\ln a$</td></tr>
</tbody></table></div>
<p><b>Derivabilidad</b>: derivable ⇒ continua (al revés no: $|x|$ en 0). En funciones a trozos, estudia primero la continuidad y luego compara las derivadas laterales.</p>
<div class="box def"><b>Teorema de Rolle</b>: $f$ continua en $[a,b]$, derivable en $(a,b)$ y $f(a)=f(b)$ ⇒ existe $c$ con $f'(c)=0$. <b>Valor medio</b>: existe $c$ con $f'(c)=\dfrac{f(b)-f(a)}{b-a}$.</div>
<p><b>Recta tangente</b> en $x=a$: $y-f(a)=f'(a)(x-a)$.</p>

<h2>2. Monotonía, extremos y curvatura</h2>
${figMono}
<ol>
<li>Calcula $f'$ y resuelve $f'(x)=0$ (puntos críticos). Añade los puntos fuera del dominio.</li>
<li>Haz una <b>tabla de signos</b> de $f'$ en los intervalos.</li>
<li>Donde cambia de + a − hay máximo; de − a +, mínimo. También vale $f''(a)<0$ (máximo) o $f''(a)>0$ (mínimo).</li>
<li>Curvatura: $f''>0$ convexa ∪, $f''<0$ cóncava ∩; donde cambia, <b>punto de inflexión</b>.</li>
</ol>
<div class="box ojo">«Extremos absolutos» en un intervalo cerrado: compara el valor de $f$ en los puntos críticos <u>y en los extremos del intervalo</u> (Weierstrass).</div>

<h2>3. Optimización: el método en 5 pasos</h2>
${figCaja}
<ol>
<li><b>Dibuja</b> y nombra las variables.</li>
<li>Escribe la <b>función a optimizar</b> (área, coste, volumen…).</li>
<li>Usa la <b>condición</b> (volumen fijo, perímetro fijo…) para dejarla con una sola variable.</li>
<li>Deriva, iguala a 0 y <b>comprueba</b> que es máximo o mínimo (signo de $f'$ o $f''$). Indica el dominio con sentido físico ($x>0$…).</li>
<li><b>Contesta</b> exactamente lo que se pregunta, con unidades.</li>
</ol>
`,
  esquema: R`
<div class="row">
<div class="blk"><h4>Reglas</h4><ul><li>producto $u'v+uv'$ · cociente $\frac{u'v-uv'}{v^2}$</li><li>cadena: $(f\circ g)'=f'(g)\,g'$</li><li>$(\ln u)'=u'/u$ · $(e^u)'=u'e^u$</li></ul></div>
<div class="blk"><h4>Teoremas</h4><ul><li>derivable ⇒ continua</li><li>Rolle: $f(a)=f(b)$ ⇒ $f'(c)=0$</li><li>Valor medio</li></ul></div>
</div>
<div class="blk"><h4>Extremos y curvatura</h4><div class="chips"><span class="chip">$f'=0$ → candidatos</span><span class="chip">+ → − máximo</span><span class="chip">− → + mínimo</span><span class="chip">$f''>0$ ∪ · $f''<0$ ∩</span><span class="chip">absolutos: + extremos del intervalo</span></div></div>
<div class="blk"><h4>Optimizar</h4><ul><li>dibujo → función → condición → 1 variable → $f'=0$ → comprobar → responder con unidades</li></ul></div>`,
  pasos: [
    {
      fuente: 'PAU Junio 2025 · Pregunta 4, apartado 4.1',
      enun: R`Una caja de $80\ \text{cm}^3$ de volumen tiene base y tapa cuadradas. El material de las paredes laterales cuesta 1 céntimo/cm² y el de la base y la tapa es un 25 % más caro.<br>4.1.1 (0,75 p) Función $P(x)$ del precio según el lado de la base $x$. 4.1.2 (1,25 p) Dimensiones que minimizan $P(x)$. 4.1.3 (0,5 p) Precio en ese caso.`,
      pasos: [
        { q: 'Si $h$ es la altura, ¿qué relación da el volumen?', o: ['$x^2h=80\\Rightarrow h=\\dfrac{80}{x^2}$', '$4xh=80$', '$x^3=80$', '$2x^2+4xh=80$'], a: 0, e: 'Volumen = área de la base × altura.' },
        { q: '¿Cuál es el coste (en céntimos)?', o: ['$P=4xh\\cdot1+2x^2\\cdot1{,}25$', '$P=4xh+x^2$', '$P=2xh+2x^2\\cdot1{,}25$', '$P=x^2h\\cdot1{,}25$'], a: 0, e: '4 caras laterales de $x\\cdot h$ a 1 céntimo; base y tapa, $2x^2$ a 1,25.' },
        { q: 'Sustituyendo $h$, $P(x)$ queda…', o: ['$\\dfrac{320}{x}+2{,}5x^2$', '$\\dfrac{80}{x}+2{,}5x^2$', '$320x+2{,}5x^2$', '$\\dfrac{320}{x^2}+2{,}5x$'], a: 0, e: '$4x\\cdot\\dfrac{80}{x^2}=\\dfrac{320}{x}$. Dominio: $x>0$.' },
        { q: '$P\'(x)=0$ da…', o: ['$-\\dfrac{320}{x^2}+5x=0\\Rightarrow x^3=64\\Rightarrow x=4$', '$x=8$', '$x=\\sqrt{64}$', '$x=2$'], a: 0, e: '$5x^3=320\\Rightarrow x^3=64$.' },
        { q: '¿Cómo justificas que es un mínimo?', o: ['$P\'\'(x)=\\dfrac{640}{x^3}+5>0$', 'Porque $x=4$ es positivo', 'Porque $P(4)>0$', 'No hace falta'], a: 0, e: 'También vale el signo de $P\'$: negativa antes de 4 y positiva después.' }
      ],
      final: {
        q: 'Escribe tus resultados:',
        campos: [
          { l: 'Lado de la base $x$ (cm)', v: 4 }, { l: 'Altura $h$ (cm)', v: 5 },
          { l: 'Precio mínimo (céntimos)', v: 120 }
        ]
      },
      sol: [
        R`$V=x^2h=80\Rightarrow h=\dfrac{80}{x^2}$.`,
        R`<b>4.1.1</b> $P=4xh\cdot1+2x^2\cdot1{,}25=\dfrac{320}{x}+2{,}5x^2$ céntimos, con $x>0$.`,
        R`<b>4.1.2</b> $P'(x)=-\dfrac{320}{x^2}+5x=0\Rightarrow x^3=64\Rightarrow x=4$. $P''(x)=\dfrac{640}{x^3}+5>0$ ⇒ mínimo. Dimensiones: <b>base 4 × 4 cm, altura $h=80/16=5$ cm</b>.`,
        R`<b>4.1.3</b> $P(4)=\dfrac{320}{4}+2{,}5\cdot16=80+40=\boxed{120\text{ céntimos}=1{,}20\ €}$.`
      ],
      criterio: '4.1.1 (0,75): función con una sola variable. 4.1.2 (1,25): derivada, punto crítico, justificación del mínimo y dimensiones. 4.1.3 (0,5): precio.'
    },
    {
      fuente: 'PAU Julio 2026 · Pregunta 4, apartado 4.2',
      enun: R`El suelo de un invernadero es un triángulo isósceles de perímetro 60 m: un lado mide $x$ y los otros dos son iguales.<br>4.2.1 (1 p) Deduce el área $A(x)$. 4.2.2 (1,5 p) La eficiencia es $f(x)=A(x)^2$. Halla el $x$ que la hace máxima y el área en ese caso.`,
      pasos: [
        { q: '¿Cuánto mide cada uno de los lados iguales?', o: ['$30-\\dfrac x2$', '$60-x$', '$\\dfrac{60-x}{3}$', '$30-x$'], a: 0, e: '$x+2\\ell=60\\Rightarrow\\ell=\\dfrac{60-x}{2}$.' },
        { q: 'La altura sobre el lado $x$ (Pitágoras) es…', o: ['$\\sqrt{\\left(30-\\frac x2\\right)^2-\\left(\\frac x2\\right)^2}=\\sqrt{900-30x}$', '$\\sqrt{900-x^2}$', '$30-x$', '$\\sqrt{900+30x}$'], a: 0, e: 'Al desarrollar se cancelan los $x^2/4$.' },
        { q: '¿Por qué conviene maximizar $f=A^2$ en vez de $A$?', o: ['Porque quita la raíz y el máximo está en el mismo $x$ (el área es positiva)', 'Porque lo dice el enunciado y da otro resultado', 'Porque $A$ no se puede derivar', 'No hay diferencia de cálculo'], a: 0, e: '$f(x)=\\dfrac{x^2(900-30x)}{4}=225x^2-7{,}5x^3$, con $0<x<30$.' },
        { q: '$f\'(x)=450x-22{,}5x^2=0$ da…', o: ['$x=20$ (y $x=0$, fuera del dominio)', '$x=30$', '$x=15$', '$x=10$'], a: 0, e: '$22{,}5x(20-x)=0$. $f\'>0$ en $(0,20)$ y $<0$ en $(20,30)$: máximo.' },
        { q: '¿Qué triángulo sale?', o: ['Equilátero de lado 20 m', 'Rectángulo', 'Isósceles de lados 20, 30, 30', 'Degenerado'], a: 0, e: '$\\ell=30-10=20$: los tres lados miden 20.' }
      ],
      final: {
        q: 'Escribe tus resultados:',
        campos: [
          { l: '$x$ óptimo (m)', v: 20 },
          { l: 'Área máxima (m², 2 decimales)', v: 173.21, tol: 0.05, show: '100√3 ≈ 173,21' }
        ]
      },
      sol: [
        R`Lados iguales: $\ell=\dfrac{60-x}{2}=30-\dfrac x2$, con $0<x<30$ (desigualdad triangular).`,
        R`Altura: $h=\sqrt{\ell^2-\left(\frac x2\right)^2}=\sqrt{900-30x}$. <b>4.2.1</b> $\boxed{A(x)=\dfrac x2\sqrt{900-30x}}$.`,
        R`<b>4.2.2</b> $f(x)=A^2=\dfrac{x^2(900-30x)}{4}=225x^2-7{,}5x^3$; $f'(x)=450x-22{,}5x^2=22{,}5x(20-x)$.`,
        R`$f'=0\Rightarrow x=20$; $f'>0$ en $(0,20)$ y $f'<0$ en $(20,30)$ ⇒ máximo en $x=20$ m.`,
        R`$A(20)=10\sqrt{300}=100\sqrt3\approx\boxed{173{,}21\ \text{m}^2}$. El triángulo es equilátero de lado 20 m.`
      ],
      criterio: '4.2.1 (1): lados en función de x, altura y área. 4.2.2 (1,5): derivada, punto crítico en el dominio, justificación del máximo y área.'
    }
  ]
};
window.TEMAS.push(T);
})();
