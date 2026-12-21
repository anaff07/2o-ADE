/* Física · Vibraciones y ondas (bloque 3). PAU junio 2025. */
(() => {
const R = String.raw;

const figOnda = R`<figure><svg viewBox="0 0 640 200" role="img" aria-label="Onda armónica con amplitud y longitud de onda">
  <line x1="30" y1="100" x2="610" y2="100" stroke="var(--line)" stroke-width="1.5"/>
  <path d="M30 100 C 70 20, 110 20, 150 100 S 230 180, 270 100 S 350 20, 390 100 S 470 180, 510 100 S 590 20, 610 60" fill="none" stroke="var(--c)" stroke-width="3"/>
  <line x1="90" y1="100" x2="90" y2="40" stroke="var(--ko)" stroke-width="2"/><text x="96" y="70" font-family="Inter" font-size="13" fill="var(--ko)">A</text>
  <line x1="90" y1="30" x2="330" y2="30" stroke="var(--ok)" stroke-width="2"/><text x="200" y="24" font-family="Inter" font-size="13" fill="var(--ok)">λ</text>
  <text x="400" y="160" font-family="Caveat" font-size="24" fill="var(--c)">y = A sin(ωt − kx)</text>
  <text x="400" y="186" font-family="Inter" font-size="13" fill="currentColor">k = 2π/λ · ω = 2π/T · v = λ/T</text>
</svg><figcaption>Onda armónica: la amplitud es la elongación máxima y la longitud de onda la distancia entre dos puntos en fase.</figcaption></figure>`;

const T = {
  asig: 'fis', id: 'fis-ondas', titulo: 'Vibraciones y ondas',
  sub: 'MAS, ondas y sonido · bloque 3', marca: 'λ',
  explica: R`
<h2>1. Movimiento armónico simple (MAS)</h2>
<ul>
<li><b>Ecuación</b>: $x=A\cos(\omega t+\varphi_0)$ (o con seno). $\omega=\dfrac{2\pi}{T}=2\pi f$.</li>
<li><b>Velocidad</b>: $v=-A\omega\sin(\omega t+\varphi_0)$, máxima en el centro: $v_{max}=A\omega$. También $v=\pm\omega\sqrt{A^2-x^2}$.</li>
<li><b>Aceleración</b>: $a=-\omega^2x$, máxima en los extremos.</li>
<li><b>Muelle</b>: $\omega=\sqrt{k/m}$. <b>Péndulo</b> (pequeñas oscilaciones): $T=2\pi\sqrt{L/g}$.</li>
<li><b>Energía</b>: $E=\tfrac12kA^2$ (constante) · $E_p=\tfrac12kx^2$ · $E_c=E-E_p$.</li>
</ul>
<div class="box">En $x=A/2$: $E_p=\tfrac14E$ y $E_c=\tfrac34E$. Sale mucho.</div>

<h2>2. Ondas</h2>
${figOnda}
<ul>
<li><b>Transversales</b> (vibración ⟂ propagación: luz, cuerda) y <b>longitudinales</b> (vibración ∥ propagación: sonido).</li>
<li><b>Mecánicas</b> (necesitan medio) y <b>electromagnéticas</b> (también en el vacío).</li>
<li>Una onda transporta <u>energía</u>, no materia.</li>
<li><b>Fenómenos</b>: reflexión, refracción, difracción (cuando el obstáculo es del orden de λ), interferencia, ondas estacionarias (nodos a $\lambda/2$), efecto Doppler.</li>
</ul>

<h2>3. Sonido</h2>
<ul>
<li><b>Intensidad</b> de una fuente puntual: $I=\dfrac{P}{4\pi r^2}$ → disminuye con el cuadrado de la distancia.</li>
<li><b>Nivel de intensidad</b>: $\boxed{\beta=10\log\dfrac{I}{I_0}}$ dB, con $I_0=10^{-12}$ W/m².</li>
<li>Dos fuentes iguales: <u>las intensidades se suman</u>, no los decibelios ($+3$ dB al duplicar).</li>
</ul>
`,
  esquema: R`
<div class="row">
<div class="blk"><h4>MAS</h4><ul><li>$x=A\cos(\omega t+\varphi_0)$</li><li>$a=-\omega^2x$ · $\omega=\sqrt{k/m}$</li><li>$E=\tfrac12kA^2$</li></ul></div>
<div class="blk"><h4>Ondas</h4><ul><li>$y=A\sin(\omega t-kx)$</li><li>$v=\lambda f$ · $k=2\pi/\lambda$</li></ul></div>
</div>
<div class="blk"><h4>Sonido</h4><div class="chips"><span class="chip">$I=P/4\pi r^2$</span><span class="chip">$\beta=10\log(I/I_0)$</span><span class="chip">$I_0=10^{-12}$ W/m²</span><span class="chip">sumar I, no dB</span></div></div>`,
  pasos: [
    {
      fuente: 'PAU Junio 2025 · Bloque 3',
      enun: R`Una masa de $1{,}5$ g unida a un muelle oscila según $x(t)=0{,}10\cos(10\pi t+\pi/2)$ (SI).<br>a) Calcula el periodo, la posición y la velocidad en $t=1$ s. b) Calcula la constante del muelle y la energía mecánica. c) Calcula la energía cinética y potencial cuando $x=A/2$.`,
      pasos: [
        { q: '¿Cuánto vale el periodo?', o: ['$T=\\dfrac{2\\pi}{10\\pi}=0{,}2$ s', '$T=10\\pi$ s', '$T=0{,}1$ s', '$T=5$ s'], a: 0, e: '$\\omega=10\\pi$ rad/s.' },
        { q: 'En $t=1$ s, la fase es $10\\pi+\\pi/2$. Entonces…', o: ['$x=0$ y $v=-A\\omega=-\\pi$ m/s', '$x=A$ y $v=0$', '$x=0$ y $v=+\\pi$ m/s', '$x=-A$ y $v=0$'], a: 0, e: '$\\cos(\\pi/2)=0$; $v=-A\\omega\\sin(\\pi/2)=-0{,}10\\cdot10\\pi$.' },
        { q: 'La constante del muelle es…', o: ['$k=m\\omega^2$', '$k=m\\omega$', '$k=\\omega^2/m$', '$k=mg/A$'], a: 0, e: 'De $\\omega=\\sqrt{k/m}$. Masa en kg: $1{,}5\\cdot10^{-3}$.' },
        { q: 'Con $x=A/2$, la energía potencial es…', o: ['$\\tfrac14$ de la total', 'la mitad', '$\\tfrac34$ de la total', 'cero'], a: 0, e: '$E_p=\\tfrac12k(A/2)^2=\\tfrac14\\cdot\\tfrac12kA^2$.' }
      ],
      final: {
        q: 'Escribe tus resultados:',
        campos: [
          { l: '$k$ (N/m)', v: 1.48, tol: 0.02, show: '≈ 1,48 N/m' },
          { l: '$E$ (mJ)', v: 7.40, tol: 0.05, show: '≈ 7,40·10⁻³ J' },
          { l: '$E_c$ en $A/2$ (mJ)', v: 5.55, tol: 0.05, show: '≈ 5,55·10⁻³ J' }
        ]
      },
      sol: [
        R`a) $\omega=10\pi$ rad/s → $T=0{,}2$ s. En $t=1$ s: $x=0{,}10\cos(10\pi+\pi/2)=0$; $v=-0{,}10\cdot10\pi\sin(10\pi+\pi/2)=-\pi\approx-3{,}14$ m/s (pasa por el centro hacia $x$ negativas).`,
        R`b) $k=m\omega^2=1{,}5\cdot10^{-3}\cdot(10\pi)^2\approx\boxed{1{,}48\ \text{N/m}}$; $E=\tfrac12kA^2=\tfrac12\cdot1{,}48\cdot0{,}01\approx\boxed{7{,}40\cdot10^{-3}\ \text{J}}$.`,
        R`c) $E_p=\tfrac12k(A/2)^2=1{,}85\cdot10^{-3}$ J; $E_c=E-E_p\approx\boxed{5{,}55\cdot10^{-3}\ \text{J}}$.`
      ],
      criterio: 'Expresiones razonadas y valores numéricos con unidades en cada apartado.'
    },
    {
      fuente: 'Práctica en el estilo PAU · sonido',
      enun: R`Una fuente sonora puntual emite con una potencia tal que a cierta distancia produce un nivel de 21 dB. Al añadir una segunda fuente idéntica en el mismo punto, ¿cuál será el nivel de intensidad? Razónalo y explica por qué no se obtienen 42 dB.<br><small>Dato: $I_0=10^{-12}$ W/m².</small>`,
      pasos: [
        { q: '¿Qué magnitud se suma cuando hay dos fuentes?', o: ['La intensidad $I$', 'El nivel $\\beta$ en dB', 'La amplitud', 'La frecuencia'], a: 0, e: 'La energía por unidad de tiempo y superficie es aditiva; el logaritmo no.' },
        { q: 'Si $I$ se duplica, $\\beta$ aumenta en…', o: ['$10\\log2\\approx3$ dB', '21 dB', '2 dB', '$\\log 2$ dB'], a: 0, e: '$\\beta_2=10\\log\\dfrac{2I}{I_0}=\\beta_1+10\\log2$.' }
      ],
      final: {
        q: 'Escribe tu resultado:',
        campos: [{ l: 'Nivel con dos fuentes (dB)', v: 24, tol: 0.2, show: '≈ 24 dB' }]
      },
      sol: [
        R`$\beta_1=21$ dB → $I_1=I_0\cdot10^{2{,}1}\approx1{,}26\cdot10^{-10}$ W/m².`,
        R`Con dos fuentes $I=2I_1$, así que $\beta=10\log\dfrac{2I_1}{I_0}=21+10\log2\approx\boxed{24\ \text{dB}}$.`,
        R`No son 42 dB porque la escala es logarítmica: se suman intensidades, no decibelios.`
      ],
      criterio: 'Ejercicio de práctica en el estilo del examen (el enunciado oficial de 2025 tiene otros datos); se valora el razonamiento con intensidades.'
    }
  ]
};
window.TEMAS.push(T);
})();
