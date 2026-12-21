/* Física · Luz y óptica geométrica (bloque 3). PAU junio y julio 2026. */
(() => {
const R = String.raw;

const figLente = R`<figure><svg viewBox="0 0 640 230" role="img" aria-label="Trazado de rayos en una lente divergente">
  <line x1="20" y1="130" x2="620" y2="130" stroke="var(--line)" stroke-width="1.5"/>
  <line x1="380" y1="30" x2="380" y2="220" stroke="var(--c)" stroke-width="3"/><path d="M372 22 L380 32 L388 22 M372 228 L380 218 L388 228" fill="none" stroke="var(--c)" stroke-width="3"/>
  <text x="388" y="222" font-family="Inter" font-size="12" fill="var(--c)">lente divergente</text>
  <circle cx="220" cy="130" r="3" fill="var(--ink)"/><text x="212" y="150" font-family="Inter" font-size="12" fill="currentColor">F'</text>
  <line x1="280" y1="130" x2="280" y2="70" stroke="var(--ok)" stroke-width="3"/><path d="M274 78 L280 66 L286 78Z" fill="var(--ok)"/><text x="262" y="60" font-family="Inter" font-size="12" fill="var(--ok)">objeto</text>
  <line x1="280" y1="70" x2="380" y2="70" stroke="var(--ko)" stroke-width="1.8"/>
  <line x1="380" y1="70" x2="560" y2="10" stroke="var(--ko)" stroke-width="1.8"/>
  <line x1="380" y1="70" x2="220" y2="130" stroke="var(--ko)" stroke-width="1.2" stroke-dasharray="5 4"/>
  <line x1="280" y1="70" x2="530" y2="220" stroke="var(--ko)" stroke-width="1.8"/>
  <line x1="318" y1="130" x2="318" y2="93" stroke="var(--ok)" stroke-width="2" stroke-dasharray="4 3"/><text x="292" y="150" font-family="Inter" font-size="11" fill="var(--ok)">imagen</text>
  <text x="420" y="120" font-family="Caveat" font-size="22" fill="var(--c)">virtual, derecha y menor</text>
</svg><figcaption>En una lente divergente la imagen de un objeto real siempre es virtual, derecha y menor. Dos rayos bastan: el paralelo al eje y el que pasa por el centro óptico.</figcaption></figure>`;

const T = {
  asig: 'fis', id: 'fis-optica', titulo: 'Luz y óptica geométrica',
  sub: 'Bloque 3 · 3 puntos', marca: 'f′',
  explica: R`
<h2>1. Naturaleza de la luz</h2>
<ul>
<li>La luz es una <b>onda electromagnética</b> transversal: $c=3\cdot10^8$ m/s en el vacío. En un medio, $v=c/n$ ($n$ = índice de refracción).</li>
<li>Debate histórico: <b>Newton</b> (corpuscular) frente a <b>Huygens</b> (ondulatoria); <b>Young</b> (interferencias) y <b>Maxwell</b> dan la razón a la teoría ondulatoria; el <b>efecto fotoeléctrico</b> (Einstein) recupera la idea de partícula: dualidad.</li>
</ul>

<h2>2. Reflexión y refracción</h2>
<ul>
<li><b>Reflexión</b>: ángulo de incidencia = ángulo de reflexión.</li>
<li><b>Ley de Snell</b>: $\boxed{n_1\sin\theta_1=n_2\sin\theta_2}$. Al pasar a un medio más denso el rayo se acerca a la normal.</li>
<li><b>Ángulo límite</b> (de un medio más denso a uno menos denso): $\sin\theta_L=\dfrac{n_2}{n_1}$. Por encima: <u>reflexión total</u> (fibra óptica).</li>
<li>En la refracción cambian $v$ y $\lambda$, pero <b>no la frecuencia</b>.</li>
<li><b>Dispersión</b>: $n$ depende de λ → el prisma separa los colores.</li>
</ul>

<h2>3. Lentes delgadas (normas DIN)</h2>
${figLente}
<div class="tbl"><table><tbody>
<tr><td><b>Ecuación</b></td><td>$\dfrac{1}{s'}-\dfrac{1}{s}=\dfrac{1}{f'}$ ($s<0$ para objetos reales)</td></tr>
<tr><td><b>Aumento lateral</b></td><td>$m=\dfrac{y'}{y}=\dfrac{s'}{s}$</td></tr>
<tr><td><b>Potencia</b></td><td>$P=\dfrac{1}{f'}$ (en dioptrías, con $f'$ en metros)</td></tr>
<tr><td><b>Convergente</b> ($f'>0$)</td><td>objeto más allá de F: imagen real e invertida · entre F y la lente: virtual, derecha y mayor (<u>lupa</u>)</td></tr>
<tr><td><b>Divergente</b> ($f'<0$)</td><td>siempre virtual, derecha y menor</td></tr>
</tbody></table></div>

<h2>4. Espejos y el ojo</h2>
<ul>
<li>Espejos: $\dfrac1{s'}+\dfrac1s=\dfrac1f$, $f=R/2$, $m=-s'/s$. El plano da imagen virtual, derecha e igual.</li>
<li><b>Miopía</b> (imagen delante de la retina): lente <u>divergente</u>. <b>Hipermetropía</b> y presbicia: lente <u>convergente</u>.</li>
</ul>
<div class="box ojo">El criterio exige el <b>trazado de rayos</b> además del cálculo. Haz siempre el dibujo y comprueba que coincide con los números.</div>
`,
  esquema: R`
<div class="row">
<div class="blk"><h4>Refracción</h4><ul><li>$n=c/v$ · $n_1\sin\theta_1=n_2\sin\theta_2$</li><li>$\sin\theta_L=n_2/n_1$</li><li>$f$ no cambia</li></ul></div>
<div class="blk"><h4>Lentes</h4><ul><li>$1/s'-1/s=1/f'$</li><li>$m=s'/s$ · $P=1/f'$</li></ul></div>
</div>
<div class="blk"><h4>Imágenes</h4><div class="chips"><span class="chip">convergente: real o virtual</span><span class="chip">divergente: virtual, derecha, menor</span><span class="chip">miopía → divergente</span><span class="chip">siempre trazado de rayos</span></div></div>`,
  pasos: [
    {
      fuente: 'PAU Julio 2026 · Bloque 3',
      enun: R`Una lente divergente tiene una distancia focal de 40 cm. Un objeto de 4 cm de altura se sitúa 20 cm delante de la lente.<br>a) Calcula la potencia de la lente. b) Calcula la posición y el tamaño de la imagen y haz el trazado de rayos. c) Indica las características de la imagen.`,
      pasos: [
        { q: 'Con las normas DIN, ¿qué valores tienen $f\'$ y $s$?', o: ["$f'=-0{,}40$ m, $s=-0{,}20$ m", "$f'=0{,}40$ m, $s=0{,}20$ m", "$f'=-0{,}40$ m, $s=0{,}20$ m", "$f'=0{,}40$ m, $s=-0{,}20$ m"], a: 0, e: 'Divergente: $f\'<0$. Objeto real a la izquierda: $s<0$.' },
        { q: 'La potencia es…', o: ['$-2{,}5$ D', '$2{,}5$ D', '$-0{,}025$ D', '$-40$ D'], a: 0, e: '$P=1/f\'=1/(-0{,}40)$.' },
        { q: "Despejando $s'$ de $\\dfrac1{s'}=\\dfrac1{f'}+\\dfrac1s$:", o: ["$\\dfrac1{s'}=-2{,}5-5=-7{,}5\\Rightarrow s'=-13{,}3$ cm", "$s'=+13{,}3$ cm", "$s'=-40$ cm", "$s'=-6{,}7$ cm"], a: 0, e: 'Imagen a la izquierda de la lente: virtual.' }
      ],
      final: {
        q: 'Escribe tus resultados:',
        campos: [
          { l: "$s'$ (cm)", v: -13.33, tol: 0.1, show: '−13,3 cm' },
          { l: "$y'$ (cm)", v: 2.67, tol: 0.05, show: '+2,67 cm' },
          { l: 'Imagen', opc: ['virtual, derecha y menor', 'real, invertida y menor', 'virtual, invertida y mayor', 'real, derecha y mayor'], v: 'virtual, derecha y menor' }
        ]
      },
      sol: [
        R`a) $P=\dfrac{1}{f'}=\dfrac{1}{-0{,}40}=\boxed{-2{,}5\ \text{D}}$.`,
        R`b) $\dfrac{1}{s'}=\dfrac{1}{f'}+\dfrac{1}{s}=-2{,}5+\dfrac{1}{-0{,}20}=-7{,}5\Rightarrow s'=\boxed{-13{,}3\ \text{cm}}$.`,
        R`$m=\dfrac{s'}{s}=\dfrac{-13{,}3}{-20}=0{,}667\Rightarrow y'=0{,}667\cdot4=\boxed{2{,}67\ \text{cm}}$.`,
        R`c) Imagen <b>virtual</b> ($s'<0$), <b>derecha</b> ($m>0$) y <b>menor</b> ($|m|<1$), como siempre en una lente divergente.`
      ],
      criterio: 'Potencia con signo; posición y tamaño con la ecuación de las lentes; trazado de rayos coherente con el cálculo; características razonadas.'
    },
    {
      fuente: 'PAU Junio 2026 · Bloque 3',
      enun: R`Una lente convergente de distancia focal 40 cm se utiliza como lupa. Se observa un objeto situado a 15 cm de la lente.<br>a) Calcula la posición de la imagen y el aumento lateral. b) Haz el trazado de rayos e indica las características de la imagen.`,
      pasos: [
        { q: 'El objeto está entre el foco y la lente. Esperamos una imagen…', o: ['virtual, derecha y mayor', 'real e invertida', 'virtual y menor', 'en el infinito'], a: 0, e: 'Es el funcionamiento de la lupa.' },
        { q: "Con $f'=0{,}40$ m y $s=-0{,}15$ m:", o: ["$\\dfrac1{s'}=2{,}5-6{,}67=-4{,}17\\Rightarrow s'=-24$ cm", "$s'=+24$ cm", "$s'=-10{,}9$ cm", "$s'=+10{,}9$ cm"], a: 0, e: '$1/s\'=1/f\'+1/s$.' }
      ],
      final: {
        q: 'Escribe tus resultados:',
        campos: [
          { l: "$s'$ (cm)", v: -24, tol: 0.2 },
          { l: 'Aumento lateral $m$', v: 1.6, tol: 0.02 }
        ]
      },
      sol: [
        R`a) $\dfrac1{s'}=\dfrac1{0{,}40}+\dfrac1{-0{,}15}=-4{,}17\ \text{m}^{-1}\Rightarrow s'=\boxed{-24\ \text{cm}}$.`,
        R`$m=\dfrac{s'}{s}=\dfrac{-24}{-15}=\boxed{1{,}6}$.`,
        R`b) Imagen virtual (a la izquierda de la lente), derecha y 1,6 veces mayor.`
      ],
      criterio: 'Ecuación de la lente con criterio de signos; aumento; trazado y características.'
    }
  ]
};
window.TEMAS.push(T);
})();
