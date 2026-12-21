/* Física · Campo gravitatorio (apartado 1, opción única, 2 puntos). PAU junio y julio 2026. */
(() => {
const R = String.raw;

const figOrbita = R`<figure><svg viewBox="0 0 640 230" role="img" aria-label="Satélite en órbita circular: la gravedad hace de fuerza centrípeta">
  <circle cx="230" cy="115" r="62" fill="#7ea6d8"/><path d="M190 90 q20 -10 35 5 q10 15 30 5 q20 -5 25 15 q-10 25 -40 20 q-25 -5 -50 -45z" fill="#7fbf8a" opacity=".9"/>
  <circle cx="230" cy="115" r="100" fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="6 6"/>
  <rect x="320" y="106" width="20" height="18" rx="3" fill="var(--ink)"/><rect x="300" y="110" width="16" height="10" fill="var(--c)"/><rect x="344" y="110" width="16" height="10" fill="var(--c)"/>
  <line x1="320" y1="115" x2="270" y2="115" stroke="var(--ko)" stroke-width="3"/><path d="M276 109 L264 115 L276 121 Z" fill="var(--ko)"/>
  <text x="262" y="104" font-family="Inter" font-size="13" fill="var(--ko)">F = GMm/r²</text>
  <line x1="330" y1="106" x2="330" y2="50" stroke="var(--ok)" stroke-width="3"/><path d="M324 56 L330 44 L336 56 Z" fill="var(--ok)"/><text x="338" y="58" font-family="Inter" font-size="13" fill="var(--ok)">v</text>
  <line x1="230" y1="115" x2="168" y2="115" stroke="var(--ink)" stroke-width="1.5"/><text x="180" y="132" font-family="Inter" font-size="12" fill="currentColor">R</text>
  <text x="400" y="80" font-family="Caveat" font-size="22" fill="var(--c)">G M m / r² = m v² / r</text>
  <text x="400" y="110" font-family="Inter" font-size="14" fill="currentColor">v = √(GM/r) = √(g₀R²/r)</text>
  <text x="400" y="138" font-family="Inter" font-size="14" fill="currentColor">r = R + h</text>
  <text x="400" y="166" font-family="Inter" font-size="14" fill="currentColor">T = 2πr / v</text>
</svg><figcaption>Todo problema de órbitas empieza igual: la fuerza gravitatoria es la fuerza centrípeta. Y recuerda que $GM=g_0R^2$.</figcaption></figure>`;

const T = {
  asig: 'fis', id: 'fis-gravitatorio', titulo: 'Campo gravitatorio',
  sub: 'Apartado 1 · opción única · 2 puntos', marca: 'g',
  explica: R`
<p>El <b>apartado 1</b> del examen es siempre de gravitación y <span class="mk">no tiene optatividad</span>. Suele ser un satélite (velocidad orbital, periodo, energía, $g$ a una altura) o un sistema de masas (campo y potencial en un punto). El criterio pide <b>primero la expresión simbólica y después el número</b>.</p>

<h2>1. Ley de gravitación y campo</h2>
<ul>
<li><b>Fuerza</b>: $\vec F=-G\dfrac{Mm}{r^2}\,\vec u_r$, siempre atractiva. $G=6{,}67\cdot10^{-11}\ \text{N m}^2/\text{kg}^2$.</li>
<li><b>Campo</b>: $\vec g=\vec F/m=-G\dfrac{M}{r^2}\,\vec u_r$. En la superficie: $g_0=\dfrac{GM}{R^2}\Rightarrow \boxed{GM=g_0R^2}$.</li>
<li>A una altura $h$: $g=g_0\dfrac{R^2}{(R+h)^2}$.</li>
<li><b>Principio de superposición</b>: con varias masas, el campo total es la <u>suma vectorial</u>.</li>
</ul>

<h2>2. Energía y potencial</h2>
<ul>
<li><b>Energía potencial</b>: $E_p=-G\dfrac{Mm}{r}$ (cero en el infinito, siempre negativa).</li>
<li><b>Potencial</b>: $V=-G\dfrac{M}{r}$ (escalar: se suma sin vectores).</li>
<li>Trabajo del campo: $W=-\Delta E_p$. La fuerza gravitatoria es <b>conservativa</b>: $E_m=E_c+E_p$ se conserva.</li>
</ul>

<h2>3. Satélites</h2>
${figOrbita}
<div class="tbl"><table><tbody>
<tr><td><b>Velocidad orbital</b></td><td>$v=\sqrt{\dfrac{GM}{r}}$</td></tr>
<tr><td><b>Periodo y 3.ª ley de Kepler</b></td><td>$T=\dfrac{2\pi r}{v}\Rightarrow T^2=\dfrac{4\pi^2}{GM}r^3$ (sirve para calcular la masa del planeta)</td></tr>
<tr><td><b>Energía mecánica en órbita</b></td><td>$E_m=-\dfrac{GMm}{2r}$</td></tr>
<tr><td><b>Velocidad de escape</b></td><td>$v_e=\sqrt{\dfrac{2GM}{R}}=\sqrt{2g_0R}$; con ella $E_m=0$</td></tr>
<tr><td><b>Satélite geoestacionario</b></td><td>$T=24$ h, órbita ecuatorial</td></tr>
</tbody></table></div>
<div class="box ojo">Usa siempre $r=R+h$ (desde el <b>centro</b> del planeta) y pasa los km a metros. Es el error más frecuente.</div>

<h2>4. Leyes de Kepler</h2>
<ol><li>Órbitas elípticas con el Sol en un foco.</li><li>Ley de las áreas: el radio vector barre áreas iguales en tiempos iguales (conservación del momento angular): más rápido en el perihelio.</li><li>$T^2\propto r^3$.</li></ol>
`,
  esquema: R`
<div class="row">
<div class="blk"><h4>Campo</h4><ul><li>$g=GM/r^2$ · $GM=g_0R^2$</li><li>$g(h)=g_0R^2/(R+h)^2$</li><li>superposición: suma vectorial</li></ul></div>
<div class="blk"><h4>Energía</h4><ul><li>$E_p=-GMm/r$ · $V=-GM/r$</li><li>$W=-\Delta E_p$ · $E_m$ se conserva</li></ul></div>
</div>
<div class="blk"><h4>Órbitas</h4><div class="chips"><span class="chip">$GMm/r^2=mv^2/r$</span><span class="chip">$v=\sqrt{GM/r}$</span><span class="chip">$T^2=4\pi^2r^3/GM$</span><span class="chip">$E_m=-GMm/2r$</span><span class="chip">$v_e=\sqrt{2g_0R}$</span><span class="chip">$r=R+h$ en metros</span></div></div>`,
  pasos: [
    {
      fuente: 'PAU Junio 2026 · Apartado 1 (opción única)',
      enun: R`El satélite Deimos-2 orbita a $h=620$ km sobre la superficie terrestre.<br>a) (1 p) Deduce la expresión de la velocidad orbital y calcula su valor. b) (1 p) Deduce $g$ en función de $h$, $R$ y $g_0$ y calcula su valor en la posición del satélite.<br><small>Datos: $g_0=9{,}8\ \text{m/s}^2$; $R=6400$ km.</small>`,
      pasos: [
        { q: '¿Qué igualdad usas para la velocidad orbital?', o: ['$G\\dfrac{Mm}{r^2}=m\\dfrac{v^2}{r}$', '$\\frac12mv^2=G\\dfrac{Mm}{r}$', '$mg=mv$', '$v=\\dfrac{2\\pi}{T}$'], a: 0, e: 'La gravedad hace de fuerza centrípeta. La segunda opción es la de la velocidad de escape.' },
        { q: 'Si no te dan $G$ ni $M$, ¿cómo lo resuelves?', o: ['Con $GM=g_0R^2$: $v=\\sqrt{\\dfrac{g_0R^2}{R+h}}$', 'No se puede', 'Usando $v=\\sqrt{g_0h}$', 'Con $v=\\sqrt{2g_0R}$'], a: 0, e: 'De $g_0=GM/R^2$.' },
        { q: '¿Qué valor de $r$ usas?', o: ['$r=R+h=7{,}02\\cdot10^6$ m', '$r=620$ km', '$r=6400$ km', '$r=7020$ (en km)'], a: 0, e: 'Distancia al centro de la Tierra y en metros.' },
        { q: 'La expresión de $g$ a la altura $h$ es…', o: ['$g=g_0\\dfrac{R^2}{(R+h)^2}$', '$g=g_0\\dfrac{R}{R+h}$', '$g=g_0-\\dfrac{h}{R}$', '$g=g_0$'], a: 0, e: 'Dividiendo $g=GM/(R+h)^2$ entre $g_0=GM/R^2$.' }
      ],
      final: {
        q: 'Escribe tus resultados:',
        campos: [
          { l: 'Velocidad orbital (m/s)', v: 7562, tol: 15, show: '≈ 7,56·10³ m/s' },
          { l: '$g$ en la órbita (m/s²)', v: 8.15, tol: 0.03, show: '≈ 8,15 m/s²' }
        ]
      },
      sol: [
        R`a) $G\dfrac{Mm}{r^2}=m\dfrac{v^2}{r}\Rightarrow v=\sqrt{\dfrac{GM}{r}}$, y con $GM=g_0R^2$: $v=\sqrt{\dfrac{g_0R^2}{R+h}}$.`,
        R`$v=\sqrt{\dfrac{9{,}8\cdot(6{,}4\cdot10^6)^2}{7{,}02\cdot10^6}}\approx\boxed{7{,}56\cdot10^3\ \text{m/s}}$.`,
        R`b) $g=\dfrac{GM}{(R+h)^2}=g_0\dfrac{R^2}{(R+h)^2}=9{,}8\left(\dfrac{6400}{7020}\right)^2\approx\boxed{8{,}15\ \text{m/s}^2}$.`
      ],
      criterio: 'En cada apartado se valora la deducción simbólica razonada (mitad de la nota) y el resultado numérico con unidades.'
    },
    {
      fuente: 'PAU Julio 2026 · Apartado 1 (opción única)',
      enun: R`Ganimedes tarda 7 días, 3 h y 43 min en dar una vuelta a Júpiter en una órbita circular de radio $r=1{,}07\cdot10^6$ km.<br>a) (1 p) Deduce la expresión que relaciona la masa de Júpiter con el periodo y calcula la masa. b) (1 p) Deduce la velocidad de escape desde la superficie de Júpiter y calcúlala si $g=24{,}8\ \text{m/s}^2$ en su superficie. ¿Qué energía mecánica tendrá un cuerpo que despegue con esa velocidad?<br><small>Datos: $G=6{,}67\cdot10^{-11}$; $R_J=71\,500$ km.</small>`,
      pasos: [
        { q: '¿Cuánto vale $T$ en segundos?', o: ['$618\\,180$ s', '$604\\,800$ s', '$7{,}14$ s', '$10\\,300$ s'], a: 0, e: '$7\\cdot86400+3\\cdot3600+43\\cdot60$.' },
        { q: 'Combinando $v=\\sqrt{GM/r}$ y $v=2\\pi r/T$ se obtiene…', o: ['$M=\\dfrac{4\\pi^2r^3}{GT^2}$', '$M=\\dfrac{GT^2}{4\\pi^2r^3}$', '$M=\\dfrac{v^2}{Gr}$', '$M=\\dfrac{4\\pi r^2}{GT}$'], a: 0, e: 'Es la tercera ley de Kepler despejando la masa central.' },
        { q: 'La velocidad de escape se deduce de…', o: ['$\\frac12mv_e^2-G\\dfrac{Mm}{R}=0$', '$G\\dfrac{Mm}{R^2}=m\\dfrac{v^2}{R}$', '$v_e=gR$', '$v_e=\\sqrt{gR}$'], a: 0, e: 'Llegar al infinito con velocidad nula: $E_m=0$. Con $GM=gR^2$: $v_e=\\sqrt{2gR}$.' },
        { q: '¿Qué energía mecánica tiene un cuerpo lanzado justo a la velocidad de escape?', o: ['Cero', 'Negativa', 'Positiva', 'Depende de la masa'], a: 0, e: 'Por definición de velocidad de escape.' }
      ],
      final: {
        q: 'Escribe tus resultados:',
        campos: [
          { l: 'Masa de Júpiter (×10²⁷ kg)', v: 1.90, tol: 0.03, show: '≈ 1,90·10²⁷ kg' },
          { l: 'Velocidad de escape (km/s)', v: 59.6, tol: 0.4, show: '≈ 59,6 km/s' },
          { l: 'Energía mecánica (J)', v: 0 }
        ]
      },
      sol: [
        R`a) $G\dfrac{Mm}{r^2}=m\dfrac{4\pi^2}{T^2}r\Rightarrow M=\dfrac{4\pi^2r^3}{GT^2}$, con $T=618\,180$ s y $r=1{,}07\cdot10^9$ m.`,
        R`$M=\dfrac{4\pi^2(1{,}07\cdot10^9)^3}{6{,}67\cdot10^{-11}\cdot618180^2}\approx\boxed{1{,}90\cdot10^{27}\ \text{kg}}$.`,
        R`b) $E_m=\tfrac12mv_e^2-\dfrac{GMm}{R}=0\Rightarrow v_e=\sqrt{\dfrac{2GM}{R}}=\sqrt{2gR}=\sqrt{2\cdot24{,}8\cdot7{,}15\cdot10^7}\approx\boxed{5{,}96\cdot10^4\ \text{m/s}}$.`,
        R`Con esa velocidad, la energía mecánica es <b>nula</b>: llega al infinito con velocidad cero.`
      ],
      criterio: 'Deducción simbólica razonada y resultado numérico en cada apartado (0,5 + 0,5).'
    }
  ]
};
window.TEMAS.push(T);
})();
