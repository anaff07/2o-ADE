/* Matemáticas II · Geometría en el espacio (pregunta 3). PAU junio y julio 2026. */
(() => {
const R = String.raw;

const figPlano = R`<figure><svg viewBox="0 0 640 230" role="img" aria-label="Plano, vector normal y proyección de un punto">
  <path d="M90 170 L380 170 L560 110 L270 110 Z" fill="var(--mk2)" stroke="var(--ink)" stroke-width="1.5"/>
  <text x="520" y="150" font-family="Inter" font-style="italic" font-size="18" fill="currentColor">π</text>
  <line x1="320" y1="140" x2="320" y2="40" stroke="var(--c)" stroke-width="2.5"/><path d="M314 50 L320 36 L326 50 Z" fill="var(--c)"/>
  <text x="330" y="52" font-family="Inter" font-size="14" fill="var(--c)">n = (A, B, C)</text>
  <circle cx="200" cy="40" r="6" fill="var(--ink)"/><text x="210" y="36" font-family="Inter" font-size="14" fill="currentColor">B</text>
  <line x1="200" y1="40" x2="200" y2="140" stroke="var(--ink)" stroke-dasharray="5 5" stroke-width="2"/>
  <circle cx="200" cy="140" r="6" fill="var(--c)"/><text x="210" y="155" font-family="Inter" font-size="14" fill="var(--c)">C = proyección</text>
  <text x="70" y="95" font-family="Caveat" font-size="20" fill="var(--gold)">recta perpendicular</text><text x="70" y="115" font-family="Caveat" font-size="20" fill="var(--gold)">con vector n</text>
  <text x="400" y="205" font-family="Inter" font-size="13" fill="var(--mute)">d(B, π) = |A·x₀ + B·y₀ + C·z₀ + D| / |n|</text>
</svg><figcaption>La receta más repetida de la PAU: recta perpendicular al plano por el punto → corte con el plano = proyección → distancia y simétrico.</figcaption></figure>`;

const T = {
  asig: 'mat', id: 'mat-geometria', titulo: 'Geometría en el espacio',
  sub: 'Rectas, planos, distancias y ángulos · pregunta 3 (2,5 puntos)', marca: 'ℝ³',
  explica: R`
<p>La <b>pregunta 3</b> es de geometría y eliges entre dos apartados. Casi todo se reduce a manejar bien <span class="mk">vectores</span> y tres productos, y a encadenar unas pocas «recetas»: plano por un punto con un vector normal, recta perpendicular a un plano, proyección, simétrico, distancia y ángulo.</p>

<h2>1. Vectores y productos</h2>
<div class="tbl"><table><thead><tr><th>Producto</th><th>Resultado</th><th>Para qué sirve</th></tr></thead><tbody>
<tr><td><b>Escalar</b> $\vec u\cdot\vec v=u_1v_1+u_2v_2+u_3v_3$</td><td>número</td><td>ángulos; perpendicularidad ($\vec u\cdot\vec v=0$)</td></tr>
<tr><td><b>Vectorial</b> $\vec u\times\vec v$</td><td>vector ⟂ a los dos</td><td>vector normal de un plano; área del paralelogramo $|\vec u\times\vec v|$</td></tr>
<tr><td><b>Mixto</b> $[\vec u,\vec v,\vec w]=\det(\vec u,\vec v,\vec w)$</td><td>número</td><td>coplanariedad (=0); volumen del paralelepípedo; tetraedro = 1/6</td></tr>
</tbody></table></div>

<h2>2. Ecuaciones</h2>
<div class="vs"><div><h4>Recta</h4><p>Punto $P$ y vector director $\vec v$:<br>vectorial $(x,y,z)=P+\lambda\vec v$ · paramétricas · continua $\dfrac{x-p_1}{v_1}=\dfrac{y-p_2}{v_2}=\dfrac{z-p_3}{v_3}$ · implícitas (dos planos).</p><p style="color:var(--mute)">Si en la continua aparece un 0 en el denominador, esa coordenada es constante.</p></div>
<div><h4>Plano</h4><p>Punto $P$ y vector normal $\vec n=(A,B,C)$: $A(x-p_1)+B(y-p_2)+C(z-p_3)=0$.<br>Con dos vectores directores: $\vec n=\vec u\times\vec v$, o el determinante igualado a 0.</p></div></div>

<h2>3. Posiciones relativas</h2>
<ul>
<li><b>Recta y plano</b>: $\vec v\cdot\vec n\neq0$ → se cortan; $\vec v\cdot\vec n=0$ → paralelos (o contenida si $P\in\pi$). Perpendiculares si $\vec v\parallel\vec n$.</li>
<li><b>Dos rectas</b>: estudia los rangos de $(\vec u,\vec v)$ y $(\vec u,\vec v,\overrightarrow{PQ})$: coincidentes, paralelas, secantes (se cortan) o <b>se cruzan</b> (mixto ≠ 0).</li>
<li><b>Dos o tres planos</b>: por Rouché con el sistema de sus ecuaciones.</li>
</ul>

<h2>4. Problemas métricos</h2>
${figPlano}
<div class="tbl"><table><tbody>
<tr><td><b>Distancia punto-plano</b></td><td>$d(P,\pi)=\dfrac{|Ap_1+Bp_2+Cp_3+D|}{\sqrt{A^2+B^2+C^2}}$</td></tr>
<tr><td><b>Distancia punto-recta</b></td><td>$d(P,r)=\dfrac{|\overrightarrow{AP}\times\vec v|}{|\vec v|}$</td></tr>
<tr><td><b>Distancia entre rectas que se cruzan</b></td><td>$\dfrac{|[\overrightarrow{AB},\vec u,\vec v]|}{|\vec u\times\vec v|}$</td></tr>
<tr><td><b>Ángulo entre rectas</b></td><td>$\cos\alpha=\dfrac{|\vec u\cdot\vec v|}{|\vec u||\vec v|}$</td></tr>
<tr><td><b>Ángulo recta-plano</b></td><td>$\sin\alpha=\dfrac{|\vec v\cdot\vec n|}{|\vec v||\vec n|}$</td></tr>
<tr><td><b>Simétrico de P respecto a π</b></td><td>$P'=2M-P$, con $M$ la proyección</td></tr>
</tbody></table></div>
<div class="box ojo">Antes de dar un resultado, <b>comprueba</b>: el punto proyectado tiene que cumplir la ecuación del plano. Es la forma más rápida de detectar un error de signo.</div>
`,
  esquema: R`
<div class="row">
<div class="blk"><h4>Productos</h4><ul><li>escalar → ángulo, ⟂ si = 0</li><li>vectorial → normal, área</li><li>mixto → volumen, coplanarios si = 0</li></ul></div>
<div class="blk"><h4>Ecuaciones</h4><ul><li>recta: $P+\lambda\vec v$</li><li>plano: $A(x-p_1)+B(y-p_2)+C(z-p_3)=0$</li></ul></div>
</div>
<div class="blk"><h4>Recetas</h4><div class="chips"><span class="chip">proyección: recta ⟂ por P → corte</span><span class="chip">simétrico: $P'=2M-P$</span><span class="chip">recta ∥ plano: $\vec v\cdot\vec n=0$</span><span class="chip">recta ⟂ plano: $\vec v\parallel\vec n$</span></div></div>
<div class="blk"><h4>Fórmulas</h4><ul><li>$d(P,\pi)=|Ap_1+Bp_2+Cp_3+D|/|\vec n|$</li><li>$d(P,r)=|\overrightarrow{AP}\times\vec v|/|\vec v|$</li><li>ángulo rectas: $\cos$ · recta-plano: $\sin$</li></ul></div>`,
  pasos: [
    {
      fuente: 'PAU Julio 2026 · Pregunta 3, apartado 3.1',
      enun: R`Se consideran los puntos $A(0,-1,0)$ y $B(1,0,1)$ y el vector $\vec v=(2,-1,1)$.<br>3.1.1 (0,75 p) Ecuación del plano $\pi$ perpendicular a $\vec v$ que pasa por $A$. 3.1.2 (0,75 p) Ecuación de la recta perpendicular a $\pi$ que pasa por $B$. 3.1.3 (0,75 p) Punto $C$ de $\pi$ más cercano a $B$. 3.1.4 (0,25 p) Distancia de $B$ a $\pi$.`,
      pasos: [
        { q: 'Si el plano es perpendicular a $\\vec v$, entonces $\\vec v$ es…', o: ['Un vector director del plano', 'El vector normal del plano', 'Paralelo al plano', 'Irrelevante'], a: 1, e: 'Perpendicular al plano = normal: $\\vec n=(2,-1,1)$.' },
        { q: '¿Cuál es la ecuación de $\\pi$?', o: ['$2x-y+z-1=0$', '$2x-y+z+1=0$', '$2x-y+z=0$', '$x+y+z-1=0$'], a: 0, e: '$2(x-0)-(y+1)+(z-0)=0\\Rightarrow 2x-y+z-1=0$. Comprueba con $A$: $0+1+0-1=0$ ✓.' },
        { q: 'La recta perpendicular a $\\pi$ por $B$ tiene como director…', o: ['$\\vec n=(2,-1,1)$', '$\\overrightarrow{AB}$', '$(1,0,1)$', 'Un vector cualquiera del plano'], a: 0, e: '$r:(x,y,z)=(1,0,1)+t(2,-1,1)$.' },
        { q: 'Sustituyendo $r$ en $\\pi$: $2(1+2t)-(-t)+(1+t)-1=0$. ¿Cuánto vale $t$?', o: ['$t=-1/3$', '$t=1/3$', '$t=-1/2$', '$t=0$'], a: 0, e: '$2+4t+t+1+t-1=2+6t=0\\Rightarrow t=-1/3$.' },
        { q: '¿Cuál es la distancia de $B$ a $\\pi$?', o: ['$\\dfrac{2}{\\sqrt6}=\\dfrac{\\sqrt6}{3}$', '$\\dfrac{1}{\\sqrt6}$', '$\\sqrt6$', '$2$'], a: 0, e: '$\\dfrac{|2\\cdot1-0+1-1|}{\\sqrt{4+1+1}}=\\dfrac{2}{\\sqrt6}\\approx0{,}8165$. También es $|\\overrightarrow{BC}|$.' }
      ],
      final: {
        q: 'Escribe las coordenadas de $C$ y la distancia:',
        campos: [
          { l: '$x$ de $C$', v: 1 / 3, tol: 0.002, show: '1/3' }, { l: '$y$ de $C$', v: 1 / 3, tol: 0.002, show: '1/3' }, { l: '$z$ de $C$', v: 2 / 3, tol: 0.002, show: '2/3' },
          { l: '$d(B,\\pi)$', v: 0.8165, tol: 0.002, show: '√6/3 ≈ 0,8165' }
        ]
      },
      sol: [
        R`<b>3.1.1</b> $\vec n=\vec v=(2,-1,1)$ y $A\in\pi$: $2x-(y+1)+z=0\Rightarrow\boxed{\pi:\ 2x-y+z-1=0}$.`,
        R`<b>3.1.2</b> $r:\ (x,y,z)=(1,0,1)+t\,(2,-1,1)$, es decir $\dfrac{x-1}{2}=\dfrac{y}{-1}=\dfrac{z-1}{1}$.`,
        R`<b>3.1.3</b> $C=r\cap\pi$: $2(1+2t)-(-t)+(1+t)-1=0\Rightarrow 6t+2=0\Rightarrow t=-\tfrac13$. $\boxed{C=\left(\tfrac13,\tfrac13,\tfrac23\right)}$. Comprobación: $\tfrac23-\tfrac13+\tfrac23-1=0$ ✓.`,
        R`<b>3.1.4</b> $d(B,\pi)=\dfrac{|2-0+1-1|}{\sqrt6}=\dfrac{2}{\sqrt6}=\boxed{\dfrac{\sqrt6}{3}\approx0{,}8165}$ u.`
      ],
      criterio: 'Plano (0,75), recta (0,75), punto más cercano como intersección (0,75), distancia (0,25). Se valora el planteamiento aunque haya errores de cálculo.'
    },
    {
      fuente: 'PAU Junio 2026 · Pregunta 3, apartado 3.2',
      enun: R`Sea la recta $s:\ \dfrac{x-1}{0}=y-1=\dfrac{z-1}{-1}$.<br>3.2.1 (0,5 p) Plano que pasa por $(1,1,1)$ y es perpendicular a $s$. 3.2.2 (1 p) Puntos de $s$ a distancia 4 del origen. 3.2.3 (1 p) Ángulo que forma $s$ con el eje Z.`,
      pasos: [
        { q: '¿Qué significa el 0 en el denominador de $\\dfrac{x-1}{0}$?', o: ['Que la recta no existe', 'Que la componente $x$ del director es 0: $x=1$ constante', 'Que $x=0$', 'Que hay que dividir por cero'], a: 1, e: 'Punto $(1,1,1)$ y vector director $\\vec v=(0,1,-1)$.' },
        { q: 'El plano perpendicular a $s$ por $(1,1,1)$ es…', o: ['$y-z=0$', '$y+z-2=0$', '$x-1=0$', '$x+y-z-1=0$'], a: 0, e: '$\\vec n=(0,1,-1)$: $0(x-1)+(y-1)-(z-1)=0\\Rightarrow y-z=0$.' },
        { q: 'Un punto genérico de $s$ es $P=(1,\\,1+t,\\,1-t)$. ¿Qué ecuación da $|OP|=4$?', o: ['$3+2t^2=16$', '$3+2t=4$', '$1+t^2=16$', '$3+2t^2=4$'], a: 0, e: '$1+(1+t)^2+(1-t)^2=3+2t^2$, y se iguala a $4^2=16$.' },
        { q: '¿Cuánto vale $t$?', o: ['$t=\\pm\\sqrt{13/2}$', '$t=\\pm\\sqrt{13}$', '$t=13/2$', '$t=\\pm 2$'], a: 0, e: '$2t^2=13\\Rightarrow t=\\pm\\sqrt{6{,}5}\\approx\\pm2{,}55$: dos puntos.' },
        { q: 'Ángulo de $s$ con el eje Z (director $(0,0,1)$):', o: ['$\\cos\\alpha=\\dfrac{|-1|}{\\sqrt2\\cdot1}\\Rightarrow\\alpha=45^\\circ$', '$\\alpha=90^\\circ$', '$\\alpha=60^\\circ$', '$\\alpha=135^\\circ$'], a: 0, e: 'Ángulo entre rectas: valor absoluto del producto escalar, así que se da el agudo: 45°.' }
      ],
      final: {
        q: 'Escribe tus resultados:',
        campos: [
          { l: 'Valor positivo de $t$', v: 2.5495, tol: 0.002, show: '√(13/2) ≈ 2,5495' },
          { l: '$y$ del punto con $t>0$', v: 3.5495, tol: 0.002, show: '1 + √(13/2) ≈ 3,5495' },
          { l: 'Ángulo con el eje Z (grados)', v: 45, tol: 0.1 }
        ]
      },
      sol: [
        R`$s$ pasa por $(1,1,1)$ con director $\vec v=(0,1,-1)$.`,
        R`<b>3.2.1</b> $\vec n=\vec v$: $(y-1)-(z-1)=0\Rightarrow\boxed{y-z=0}$.`,
        R`<b>3.2.2</b> $P_t=(1,1+t,1-t)$; $|OP_t|^2=1+(1+t)^2+(1-t)^2=3+2t^2=16\Rightarrow t=\pm\sqrt{13/2}$.`,
        R`Puntos: $\boxed{\left(1,\ 1+\sqrt{\tfrac{13}{2}},\ 1-\sqrt{\tfrac{13}{2}}\right)}$ y $\boxed{\left(1,\ 1-\sqrt{\tfrac{13}{2}},\ 1+\sqrt{\tfrac{13}{2}}\right)}$.`,
        R`<b>3.2.3</b> $\cos\alpha=\dfrac{|(0,1,-1)\cdot(0,0,1)|}{\sqrt2\cdot1}=\dfrac{1}{\sqrt2}\Rightarrow\boxed{\alpha=45^\circ}$.`
      ],
      criterio: '3.2.1 (0,5): vector normal y ecuación. 3.2.2 (1): punto genérico, ecuación de la distancia y los dos puntos. 3.2.3 (1): fórmula del ángulo y resultado.'
    }
  ]
};
window.TEMAS.push(T);
})();
