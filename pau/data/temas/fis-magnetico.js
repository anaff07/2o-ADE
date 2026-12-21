/* Física · Campo magnético e inducción (bloque 2). PAU junio 2025 y julio 2026. */
(() => {
const R = String.raw;

const figSelector = R`<figure><svg viewBox="0 0 640 230" role="img" aria-label="Selector de velocidades y espectrómetro de masas">
  <rect x="40" y="60" width="200" height="90" fill="#eef3fb" stroke="var(--line)"/>
  <line x1="40" y1="60" x2="240" y2="60" stroke="var(--ko)" stroke-width="4"/><line x1="40" y1="150" x2="240" y2="150" stroke="var(--c)" stroke-width="4"/>
  <text x="44" y="54" font-family="Inter" font-size="12" fill="var(--ko)">+ + + +</text><text x="44" y="168" font-family="Inter" font-size="12" fill="var(--c)">− − − −</text>
  <g font-family="Inter" font-size="14" fill="var(--ink)"><text x="70" y="90">×</text><text x="120" y="90">×</text><text x="170" y="90">×</text><text x="70" y="130">×</text><text x="120" y="130">×</text><text x="170" y="130">×</text></g>
  <line x1="10" y1="105" x2="240" y2="105" stroke="var(--ok)" stroke-width="2.5"/><path d="M232 99 L244 105 L232 111Z" fill="var(--ok)"/>
  <text x="60" y="200" font-family="Caveat" font-size="22" fill="var(--c)">qE = qvB → v = E/B</text>
  <rect x="244" y="20" width="300" height="190" fill="#f5f1e8" stroke="var(--line)"/>
  <g font-family="Inter" font-size="14" fill="var(--ink)"><text x="300" y="50">×</text><text x="380" y="50">×</text><text x="460" y="50">×</text><text x="300" y="190">×</text><text x="380" y="190">×</text><text x="460" y="190">×</text></g>
  <path d="M244 105 A 70 70 0 0 1 384 105" fill="none" stroke="var(--ok)" stroke-width="2.5" transform="translate(0,0)"/>
  <path d="M244 105 A 80 80 0 0 1 404 105" fill="none" stroke="var(--ko)" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="300" y="130" font-family="Inter" font-size="13" fill="currentColor">r = mv/(qB)</text>
  <text x="560" y="110" font-family="Inter" font-size="12" fill="currentColor">impacto</text><text x="560" y="126" font-family="Inter" font-size="12" fill="currentColor">a 2r</text>
</svg><figcaption>Selector de velocidades (solo pasan los iones con $v=E/B$) y, después, semicircunferencias de radio $r=mv/qB$: los isótopos más pesados describen radios mayores.</figcaption></figure>`;

const T = {
  asig: 'fis', id: 'fis-magnetico', titulo: 'Campo magnético e inducción',
  sub: 'Bloque 2 · 3 puntos', marca: 'B',
  explica: R`
<h2>1. Fuerza magnética</h2>
<ul>
<li><b>Sobre una carga</b> (fuerza de Lorentz): $\vec F=q\,\vec v\times\vec B$, módulo $F=qvB\sin\alpha$. Es <u>perpendicular a la velocidad</u>: no hace trabajo ni cambia el módulo de $v$.</li>
<li>Si $\vec v\perp\vec B$: movimiento circular uniforme, $qvB=m\dfrac{v^2}{r}\Rightarrow\boxed{r=\dfrac{mv}{qB}}$, $T=\dfrac{2\pi m}{qB}$.</li>
<li><b>Sobre un conductor</b>: $\vec F=I\,\vec L\times\vec B$.</li>
<li><b>Selector de velocidades</b>: campos $\vec E$ y $\vec B$ cruzados; no se desvían las partículas con $qE=qvB\Rightarrow v=E/B$.</li>
</ul>
${figSelector}

<h2>2. Campos creados por corrientes</h2>
<div class="tbl"><table><tbody>
<tr><td><b>Hilo recto e infinito</b></td><td>$B=\dfrac{\mu_0I}{2\pi d}$ · líneas circulares (regla de la mano derecha)</td></tr>
<tr><td><b>Centro de una espira</b></td><td>$B=\dfrac{\mu_0I}{2R}$</td></tr>
<tr><td><b>Solenoide</b></td><td>$B=\mu_0\dfrac{NI}{L}$</td></tr>
<tr><td><b>Dos hilos paralelos</b></td><td>$\dfrac{F}{L}=\dfrac{\mu_0I_1I_2}{2\pi d}$: se <u>atraen</u> si las corrientes van en el mismo sentido</td></tr>
</tbody></table></div>
<p>$\mu_0=4\pi\cdot10^{-7}$ T·m/A. El campo magnético <b>no es conservativo</b> y sus líneas son <b>cerradas</b> (no hay monopolos).</p>

<h2>3. Inducción electromagnética</h2>
<ul>
<li><b>Flujo magnético</b>: $\Phi=\vec B\cdot\vec S=BS\cos\varphi$ (Wb).</li>
<li><b>Ley de Faraday–Lenz</b>: $\boxed{\varepsilon=-\dfrac{d\Phi}{dt}}$ (con $N$ espiras, $\times N$). Se induce corriente si cambia $B$, el área o el ángulo.</li>
<li><b>Lenz</b>: la corriente inducida se opone a la <u>variación</u> del flujo que la produce.</li>
<li><b>Alternador</b>: espira girando con $\omega$: $\Phi=BS\cos\omega t\Rightarrow\varepsilon=NBS\omega\sin\omega t$.</li>
<li><b>Varilla móvil</b>: $\varepsilon=BLv$.</li>
</ul>
<div class="box ojo">Lenz se razona en el examen: «el flujo aumenta hacia dentro → la corriente inducida crea campo hacia fuera → sentido antihorario».</div>
`,
  esquema: R`
<div class="row">
<div class="blk"><h4>Fuerzas</h4><ul><li>$F=qvB\sin\alpha$ · $r=mv/qB$</li><li>$F=ILB\sin\alpha$</li><li>$v=E/B$ (selector)</li></ul></div>
<div class="blk"><h4>Fuentes</h4><ul><li>hilo $\mu_0I/2\pi d$</li><li>espira $\mu_0I/2R$ · solenoide $\mu_0NI/L$</li></ul></div>
</div>
<div class="blk"><h4>Inducción</h4><div class="chips"><span class="chip">$\Phi=BS\cos\varphi$</span><span class="chip">$\varepsilon=-N\,d\Phi/dt$</span><span class="chip">Lenz: se opone</span><span class="chip">$\varepsilon=BLv$</span><span class="chip">$\varepsilon_{max}=NBS\omega$</span></div></div>`,
  pasos: [
    {
      fuente: 'PAU Junio 2025 · Bloque 2',
      enun: R`Un cable de alta tensión transporta $I=18$ kA. Un operario trabaja a $d=2{,}4$ m del cable. Calcula el campo magnético que crea el cable en esa posición y razona si el operario está protegido, sabiendo que el límite de exposición recomendado es de 2 T.<br><small>Dato: $\mu_0=4\pi\cdot10^{-7}$ T·m/A.</small>`,
      pasos: [
        { q: '¿Qué expresión usas?', o: ['$B=\\dfrac{\\mu_0I}{2\\pi d}$', '$B=\\dfrac{\\mu_0I}{2d}$', '$B=\\mu_0\\dfrac{NI}{L}$', '$B=\\dfrac{\\mu_0 I}{4\\pi d^2}$'], a: 0, e: 'Campo de un hilo rectilíneo e indefinido (ley de Ampère).' },
        { q: '¿Cómo son las líneas de campo?', o: ['Circunferencias concéntricas al cable, sentido por la regla de la mano derecha', 'Rectas radiales que salen del cable', 'Paralelas al cable', 'No hay campo fuera del cable'], a: 0, e: 'El pulgar en el sentido de la corriente; los dedos indican el sentido de $\\vec B$.' }
      ],
      final: {
        q: 'Escribe tu resultado:',
        campos: [
          { l: '$B$ (mT)', v: 1.5, tol: 0.02, show: '1,5·10⁻³ T' },
          { l: '¿Está protegido?', opc: ['Sí', 'No'], v: 'Sí' }
        ]
      },
      sol: [
        R`$B=\dfrac{\mu_0I}{2\pi d}=\dfrac{4\pi\cdot10^{-7}\cdot18\,000}{2\pi\cdot2{,}4}=\boxed{1{,}5\cdot10^{-3}\ \text{T}}$.`,
        R`Es unas 1300 veces menor que el límite de 2 T: el operario está protegido.`
      ],
      criterio: 'Expresión del campo de un hilo y dibujo de las líneas; resultado numérico con unidades; conclusión razonada.'
    },
    {
      fuente: 'PAU Julio 2026 · Bloque 2',
      enun: R`Iones $^{20}\text{Ne}^+$ y $^{22}\text{Ne}^+$ pasan por un selector de velocidades con $E=20$ V/m y $B=0{,}025$ T, y luego entran en una región con el mismo campo $B=0{,}025$ T perpendicular a su velocidad.<br>a) Calcula la velocidad de los iones que atraviesan el selector sin desviarse. b) ¿A qué distancia del punto de entrada impacta cada isótopo tras media vuelta?<br><small>Datos: $u=1{,}66\cdot10^{-27}$ kg; $e=1{,}6\cdot10^{-19}$ C.</small>`,
      pasos: [
        { q: 'Condición del selector:', o: ['$qE=qvB\\Rightarrow v=E/B$', '$qE=mv^2/r$', '$v=B/E$', '$v=qB/m$'], a: 0, e: 'La fuerza eléctrica y la magnética se equilibran.' },
        { q: 'En la segunda región, el radio de la trayectoria es…', o: ['$r=\\dfrac{mv}{qB}$', '$r=\\dfrac{qB}{mv}$', '$r=\\dfrac{mv^2}{qB}$', '$r=\\dfrac{v}{B}$'], a: 0, e: 'De $qvB=mv^2/r$.' },
        { q: 'Tras media vuelta, el ion impacta a una distancia del punto de entrada igual a…', o: ['$2r$ (el diámetro)', '$r$', '$\\pi r$', '$\\pi r/2$'], a: 0, e: 'Describe una semicircunferencia.' }
      ],
      final: {
        q: 'Escribe tus resultados:',
        campos: [
          { l: '$v$ (m/s)', v: 800, tol: 2 },
          { l: 'Distancia $^{20}$Ne (cm)', v: 1.33, tol: 0.02, show: '≈ 1,33 cm' },
          { l: 'Distancia $^{22}$Ne (cm)', v: 1.46, tol: 0.02, show: '≈ 1,46 cm' }
        ]
      },
      sol: [
        R`a) $v=\dfrac{E}{B}=\dfrac{20}{0{,}025}=\boxed{800\ \text{m/s}}$.`,
        R`b) $r=\dfrac{mv}{qB}$. Para $^{20}$Ne: $m=20\cdot1{,}66\cdot10^{-27}$ kg, $r=\dfrac{3{,}32\cdot10^{-26}\cdot800}{1{,}6\cdot10^{-19}\cdot0{,}025}=6{,}64\cdot10^{-3}$ m → impacta a $2r\approx\boxed{1{,}33\ \text{cm}}$.`,
        R`Para $^{22}$Ne: $r=7{,}30\cdot10^{-3}$ m → $2r\approx\boxed{1{,}46\ \text{cm}}$. El isótopo más pesado se separa más.`
      ],
      criterio: 'Planteamiento de las fuerzas (con dibujo) y resultados con unidades en cada apartado.'
    }
  ]
};
window.TEMAS.push(T);
})();
