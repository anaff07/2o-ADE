/* Física · Campo eléctrico (bloque 2). PAU junio 2026. */
(() => {
const R = String.raw;

const figCargas = R`<figure><svg viewBox="0 0 640 250" role="img" aria-label="Dos cargas positivas en A(3,0) y B(0,3) y el punto D(3,3)">
  <line x1="70" y1="210" x2="330" y2="210" stroke="var(--ink)" stroke-width="1.5"/><line x1="90" y1="230" x2="90" y2="20" stroke="var(--ink)" stroke-width="1.5"/>
  <text x="320" y="228" font-family="Inter" font-size="12" fill="currentColor">x (m)</text><text x="96" y="232" font-family="Inter" font-size="12" fill="currentColor">O</text>
  <circle cx="270" cy="210" r="11" fill="var(--ko)"/><text x="265" y="215" font-family="Inter" font-size="14" fill="#fff">+</text><text x="262" y="240" font-family="Inter" font-size="13" fill="currentColor">A(3,0)</text>
  <circle cx="90" cy="30" r="11" fill="var(--ko)"/><text x="85" y="35" font-family="Inter" font-size="14" fill="#fff">+</text><text x="40" y="35" font-family="Inter" font-size="13" fill="currentColor">B(0,3)</text>
  <circle cx="270" cy="30" r="5" fill="var(--ink)"/><text x="280" y="26" font-family="Inter" font-size="13" fill="currentColor">D(3,3)</text>
  <line x1="270" y1="30" x2="320" y2="30" stroke="var(--ok)" stroke-width="3"/><path d="M314 24 L326 30 L314 36Z" fill="var(--ok)"/><text x="300" y="50" font-family="Inter" font-size="12" fill="var(--ok)">E_B</text>
  <path d="M270 30 L270 6" stroke="var(--c)" stroke-width="3"/><path d="M264 12 L270 0 L276 12Z" fill="var(--c)"/><text x="244" y="12" font-family="Inter" font-size="12" fill="var(--c)">E_A</text>
  <text x="380" y="70" font-family="Caveat" font-size="22" fill="var(--c)">Campo: vectores (componentes)</text>
  <text x="380" y="110" font-family="Caveat" font-size="22" fill="var(--ok)">Potencial: escalar (con signo)</text>
  <text x="380" y="150" font-family="Inter" font-size="14" fill="currentColor">E = kQ/r²   ·   V = kQ/r</text>
  <text x="380" y="178" font-family="Inter" font-size="14" fill="currentColor">k = 9·10⁹ N m²/C²</text>
</svg><figcaption>Superposición: en D, el campo de A apunta hacia arriba (se aleja de A) y el de B hacia la derecha.</figcaption></figure>`;

const T = {
  asig: 'fis', id: 'fis-electrico', titulo: 'Campo eléctrico',
  sub: 'Bloque 2 · 3 puntos (a elegir con magnético)', marca: 'E',
  explica: R`
<p>El <b>bloque 2</b> (interacción electromagnética) tiene <span class="mk">dos opciones</span>: suele caer una de campo eléctrico y otra de magnetismo o inducción. Vale <b>3 puntos</b>.</p>

<h2>1. Ley de Coulomb y campo</h2>
<ul>
<li><b>Fuerza</b>: $F=k\dfrac{|q_1q_2|}{r^2}$, con $k=\dfrac{1}{4\pi\varepsilon_0}=9\cdot10^9\ \text{N m}^2/\text{C}^2$. Atractiva si los signos son <u>distintos</u>.</li>
<li><b>Campo</b> de una carga puntual: $\vec E=k\dfrac{Q}{r^2}\vec u_r$. Sale de las cargas positivas y entra en las negativas.</li>
<li><b>Fuerza sobre una carga</b>: $\vec F=q\vec E$.</li>
</ul>
${figCargas}

<h2>2. Potencial y energía</h2>
<ul>
<li>$V=k\dfrac{Q}{r}$ (con signo) · $E_p=qV$ · $W_{A\to B}=q(V_A-V_B)=-\Delta E_p$.</li>
<li><b>Superficies equipotenciales</b>: puntos con el mismo $V$; el campo es <u>perpendicular</u> a ellas y apunta hacia potenciales decrecientes.</li>
<li>Campo uniforme: $E=\dfrac{\Delta V}{d}$.</li>
</ul>

<h2>3. Teorema de Gauss</h2>
<p>El <b>flujo</b> del campo eléctrico a través de una superficie cerrada solo depende de la carga encerrada: $\boxed{\Phi=\dfrac{Q_{int}}{\varepsilon_0}=4\pi kQ_{int}}$. No importa el tamaño ni la forma de la superficie.</p>
<div class="box">Aplicaciones típicas: campo de una esfera cargada (fuera, como una carga puntual; dentro de un conductor, cero), de un hilo ($E=\dfrac{\lambda}{2\pi\varepsilon_0r}$) y de un plano ($E=\dfrac{\sigma}{2\varepsilon_0}$).</div>

<h2>4. Comparación gravitatorio–eléctrico</h2>
<div class="tbl"><table><thead><tr><th></th><th>Gravitatorio</th><th>Eléctrico</th></tr></thead><tbody>
<tr><td>Fuente</td><td>masa (solo positiva)</td><td>carga (+ y −)</td></tr>
<tr><td>Carácter</td><td>siempre atractivo</td><td>atractivo o repulsivo</td></tr>
<tr><td>Constante</td><td>$G=6{,}67\cdot10^{-11}$ (muy pequeña)</td><td>$k=9\cdot10^9$, depende del medio</td></tr>
<tr><td>Común</td><td colspan="2">centrales, conservativos, $\propto1/r^2$</td></tr>
</tbody></table></div>
<div class="box ojo">En el examen pon un <b>dibujo</b> con los vectores: el criterio lo valora y te evita errores de signo.</div>
`,
  esquema: R`
<div class="row">
<div class="blk"><h4>Fórmulas</h4><ul><li>$F=kq_1q_2/r^2$ · $E=kQ/r^2$ · $\vec F=q\vec E$</li><li>$V=kQ/r$ · $E_p=qV$ · $W=q(V_A-V_B)$</li></ul></div>
<div class="blk"><h4>Gauss</h4><ul><li>$\Phi=Q_{int}/\varepsilon_0$</li><li>independiente de la superficie</li></ul></div>
</div>
<div class="blk"><h4>Método</h4><div class="chips"><span class="chip">dibujo con vectores</span><span class="chip">E: componentes</span><span class="chip">V: suma con signo</span><span class="chip">nC = 10⁻⁹ C</span></div></div>`,
  pasos: [
    {
      fuente: 'PAU Junio 2026 · Bloque 2, opción A',
      enun: R`Dos cargas $Q=2$ nC están en $A(3,0)$ m y $B(0,3)$ m.<br>a) (1 p) Calcula el potencial en $C(0,0)$ y en $D(3,3)$. ¿Es la diagonal $CD$ una línea equipotencial? b) (1 p) Calcula el campo en $D$ y la carga que habría que poner en $C$ para que el campo en $D$ sea nulo. c) (1 p) Calcula el flujo del campo a través de una esfera de 1 m de radio centrada en $A$.<br><small>Dato: $k=9\cdot10^9\ \text{N m}^2/\text{C}^2$.</small>`,
      pasos: [
        { q: '¿Cuánto vale el potencial en C?', o: ['$V_C=2\\cdot\\dfrac{kQ}{3}=12$ V', '$V_C=\\dfrac{kQ}{3}=6$ V', '$V_C=0$', '$V_C=\\dfrac{2kQ}{9}=4$ V'], a: 0, e: 'Cada carga está a 3 m de C y el potencial es escalar: se suman.' },
        { q: '¿Es la diagonal CD equipotencial?', o: ['No: en el punto medio $(1{,}5;1{,}5)$ el potencial es ≈ 17 V, distinto de 12 V', 'Sí, porque $V_C=V_D$', 'Sí, por simetría', 'No, porque $V_C\\neq V_D$'], a: 0, e: 'Que dos puntos tengan el mismo potencial no implica que toda la línea lo tenga. En el centro ambas cargas están a $2{,}12$ m.' },
        { q: 'En D, ¿hacia dónde apuntan los campos?', o: ['$\\vec E_A=(0;\\,2)$ y $\\vec E_B=(2;\\,0)$ N/C', '$\\vec E_A=(2;0)$, $\\vec E_B=(0;2)$', 'Ambos hacia el origen', 'Se anulan'], a: 0, e: 'Cada uno vale $kQ/3^2=2$ N/C y se aleja de su carga positiva.' },
        { q: 'Para anular $\\vec E_D=(2,2)$ con una carga en C (a $3\\sqrt2$ m), ¿qué signo y módulo necesita?', o: ['Negativa, de unos 5,66 nC', 'Positiva, 2 nC', 'Negativa, 2 nC', 'No es posible'], a: 0, e: 'Su campo debe apuntar de D hacia C (atraer), así que la carga es negativa: $Q_C=-2\\sqrt2\\,Q\\approx-5{,}66$ nC.' },
        { q: 'Para el flujo usamos…', o: ['El teorema de Gauss: solo cuenta la carga encerrada (la de A)', 'El campo en la superficie por el área', 'Las dos cargas', 'Es cero porque la esfera es cerrada'], a: 0, e: 'B está a $3\\sqrt2$ m de A, fuera de la esfera.' }
      ],
      final: {
        q: 'Escribe tus resultados:',
        campos: [
          { l: '$V_C$ (V)', v: 12, tol: 0.1 },
          { l: '$|\\vec E_D|$ (N/C)', v: 2.83, tol: 0.03, show: '2√2 ≈ 2,83 N/C' },
          { l: '$Q_C$ (nC)', v: -5.66, tol: 0.05, show: '−2√2·2 ≈ −5,66 nC' },
          { l: 'Flujo (N·m²/C)', v: 226.2, tol: 1, show: '4πkQ ≈ 226 N·m²/C' }
        ]
      },
      sol: [
        R`a) $V_C=k\dfrac{Q}{3}+k\dfrac{Q}{3}=2\cdot\dfrac{9\cdot10^9\cdot2\cdot10^{-9}}{3}=\boxed{12\ \text{V}}$. Por simetría $V_D=12$ V.`,
        R`No es equipotencial: en el punto medio $M(1{,}5;1{,}5)$, $r=\sqrt{4{,}5}=2{,}12$ m y $V_M=2\cdot\dfrac{18}{2{,}12}\approx17$ V $\ne12$ V.`,
        R`b) $E_A=E_B=\dfrac{kQ}{9}=2$ N/C: $\vec E_D=(2\,\vec i+2\,\vec j)$ N/C, $|\vec E_D|=2\sqrt2\approx2{,}83$ N/C.`,
        R`La carga en C (a $3\sqrt2$ m) debe crear un campo de módulo $2\sqrt2$ dirigido hacia C: $Q_C<0$ y $\dfrac{k|Q_C|}{18}=2\sqrt2\Rightarrow|Q_C|=5{,}66\cdot10^{-9}$ C: $\boxed{Q_C\approx-5{,}66\ \text{nC}}$.`,
        R`c) Por el teorema de Gauss, solo cuenta la carga encerrada (A): $\Phi=\dfrac{Q}{\varepsilon_0}=4\pi kQ=4\pi\cdot9\cdot10^9\cdot2\cdot10^{-9}\approx\boxed{226\ \text{N m}^2/\text{C}}$.`
      ],
      criterio: 'Cada apartado 1 punto: planteamiento razonado (con dibujo de los vectores en b) y resultado con unidades.'
    }
  ]
};
window.TEMAS.push(T);
})();
