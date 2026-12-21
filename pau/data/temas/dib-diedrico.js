/* Dibujo Técnico II · Sistema diédrico (pregunta 2, obligatoria). */
(() => {
const R = String.raw;

const figPunto = R`<figure><svg viewBox="0 0 640 240" role="img" aria-label="Proyecciones de un punto en el sistema diédrico">
  <line x1="30" y1="120" x2="330" y2="120" stroke="var(--ink)" stroke-width="2"/><path d="M40 126 h14 M306 126 h14" stroke="var(--ink)" stroke-width="2"/>
  <line x1="180" y1="40" x2="180" y2="200" stroke="var(--ok)" stroke-width="1.2" stroke-dasharray="4 3"/>
  <circle cx="180" cy="55" r="4" fill="var(--c)"/><circle cx="180" cy="180" r="4" fill="var(--ko)"/>
  <g font-family="Inter" font-size="13"><text x="188" y="52" fill="var(--c)">A₂ (proyección vertical)</text><text x="188" y="196" fill="var(--ko)">A₁ (proyección horizontal)</text>
  <text x="140" y="92" fill="currentColor">cota</text><text x="122" y="156" fill="currentColor">alejamiento</text><text x="300" y="114" fill="currentColor">LT</text></g>
  <path d="M170 60 v56 M170 124 v52" stroke="currentColor" stroke-width="1"/>
  <text x="380" y="60" font-family="Caveat" font-size="22" fill="var(--c)">PV: alzado (se ve la cota)</text>
  <text x="380" y="92" font-family="Caveat" font-size="22" fill="var(--ko)">PH: planta (se ve el alejamiento)</text>
  <text x="380" y="130" font-family="Inter" font-size="13" fill="currentColor">Las dos proyecciones están siempre</text>
  <text x="380" y="148" font-family="Inter" font-size="13" fill="currentColor">en la misma perpendicular a la LT.</text>
  <text x="380" y="180" font-family="Inter" font-size="13" fill="currentColor">1.er cuadrante: A₂ arriba, A₁ abajo.</text>
</svg><figcaption>Un punto queda definido por sus dos proyecciones. Rectas por sus trazas y proyecciones; planos por sus trazas $\alpha_1$ y $\alpha_2$.</figcaption></figure>`;

const figTetra = R`<figure><svg viewBox="0 0 640 290" role="img" aria-label="Tetraedro regular con una cara en el plano vertical">
  <line x1="40" y1="160" x2="330" y2="160" stroke="var(--ink)" stroke-width="2"/><text x="305" y="154" font-family="Inter" font-size="12" fill="currentColor">LT</text>
  <polygon points="100,130 220,130 160,26.1" fill="rgba(70,110,180,.08)" stroke="var(--ink)" stroke-width="2.2"/>
  <g stroke="var(--ink)" stroke-width="2.2"><line x1="160" y1="95.4" x2="100" y2="130"/><line x1="160" y1="95.4" x2="220" y2="130"/><line x1="160" y1="95.4" x2="160" y2="26.1"/></g>
  <g stroke="var(--ink)" stroke-width="2.2"><line x1="100" y1="160" x2="160" y2="258"/><line x1="220" y1="160" x2="160" y2="258"/><line x1="160" y1="160" x2="160" y2="258"/></g>
  <line x1="160" y1="95.4" x2="160" y2="258" stroke="var(--ok)" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="40" y1="45.5" x2="330" y2="45.5" stroke="var(--ko)" stroke-width="1.5" stroke-dasharray="8 4"/><text x="250" y="40" font-family="Inter" font-size="12" fill="var(--ko)">plano de cota 77</text>
  <g font-family="Inter" font-size="12" fill="currentColor"><text x="84" y="128">A₂</text><text x="224" y="128">B₂</text><text x="166" y="24">C₂</text><text x="166" y="100">D₂</text><text x="84" y="176">A₁</text><text x="224" y="176">B₁</text><text x="166" y="272">D₁</text><text x="146" y="176">C₁</text></g>
  <text x="350" y="60" font-family="Caveat" font-size="20" fill="var(--c)">Cara ABC en el PV: verdadera magnitud</text>
  <text x="370" y="92" font-family="Inter" font-size="13" fill="currentColor">D₂ = baricentro del triángulo A₂B₂C₂</text>
  <text x="370" y="114" font-family="Inter" font-size="13" fill="currentColor">alejamiento de D = altura del tetraedro</text>
  <text x="370" y="136" font-family="Inter" font-size="13" fill="currentColor">h = a·√(2/3) ≈ 0,816·a</text>
  <text x="370" y="170" font-family="Caveat" font-size="22" fill="var(--ko)">Sección horizontal: en planta en</text>
  <text x="370" y="194" font-family="Caveat" font-size="22" fill="var(--ko)">verdadera magnitud</text>
</svg><figcaption>Pregunta 2 de junio de 2026: tetraedro regular con una cara apoyada en el plano vertical y sección por un plano horizontal.</figcaption></figure>`;

const T = {
  asig: 'dib', id: 'dib-diedrico', titulo: 'Sistema diédrico',
  sub: 'Pregunta 2 · obligatoria · 2,5 puntos', marca: 'LT',
  explica: R`
<p>La <b>pregunta 2</b> es <span class="mk">obligatoria</span> y trata «principalmente» de diédrico. En los últimos años ha caído casi siempre un <b>sólido</b> (tetraedro, pirámide, prisma, cubo) apoyado en un plano, con una <b>sección</b> y el estudio de la <b>visibilidad</b>. El diédrico también puede salir en la pregunta 3A.</p>

<h2>1. Elementos</h2>
${figPunto}
<ul>
<li><b>Recta</b>: dos proyecciones $r_1,r_2$; trazas H (cota 0) y V (alejamiento 0). Posiciones: horizontal, frontal, de punta, vertical, de perfil…</li>
<li><b>Plano</b>: trazas $\alpha_1$ (en PH) y $\alpha_2$ (en PV), que se cortan en la LT.</li>
<li><b>Pertenencia</b>: una recta está en un plano si sus trazas están en las trazas del plano. Un punto está en un plano si está en una recta del plano.</li>
</ul>

<h2>2. Relaciones</h2>
<div class="tbl"><table><tbody>
<tr><td><b>Intersección de planos</b></td><td>une los puntos de corte de las trazas homónimas</td></tr>
<tr><td><b>Recta–plano</b></td><td>plano auxiliar que contiene a la recta (proyectante), intersección y corte</td></tr>
<tr><td><b>Paralelismo</b></td><td>rectas paralelas: proyecciones paralelas; planos paralelos: trazas paralelas</td></tr>
<tr><td><b>Perpendicularidad</b></td><td>recta ⟂ plano: $r_1\perp\alpha_1$ y $r_2\perp\alpha_2$</td></tr>
<tr><td><b>Distancias</b></td><td>se reducen a obtener la verdadera magnitud de un segmento</td></tr>
</tbody></table></div>

<h2>3. Métodos: verdadera magnitud</h2>
<ul>
<li><b>Abatimiento</b>: se gira el plano sobre una de sus trazas hasta llevarlo al PH (o PV). Sirve para ver figuras planas en <u>verdadera forma y magnitud</u> (pregunta 3A de junio de 2026: cuadrilátero ABCD contenido en α). Se usa la afinidad entre la proyección y el abatimiento, con la traza como eje.</li>
<li><b>Giro</b>: alrededor de un eje vertical o de punta. Un segmento girado hasta ser frontal se ve en verdadera magnitud en el PV.</li>
<li><b>Cambio de plano</b>: nueva LT paralela a la proyección del segmento; se conservan las cotas (cambio de PV) o los alejamientos (cambio de PH).</li>
<li><b>Triángulo de diferencias</b>: un cateto es la proyección y el otro la diferencia de cotas (o de alejamientos); la hipotenusa es la verdadera magnitud.</li>
</ul>

<h2>4. Sólidos, secciones y visibilidad</h2>
${figTetra}
<div class="tbl"><table><tbody>
<tr><td><b>Tetraedro regular</b> (arista a)</td><td>altura de cara $a\sqrt3/2$ · altura del sólido $a\sqrt{2/3}$ · el pie de la altura es el baricentro de la cara</td></tr>
<tr><td><b>Hexaedro (cubo)</b></td><td>diagonal de cara $a\sqrt2$ · diagonal del cubo $a\sqrt3$</td></tr>
<tr><td><b>Octaedro</b></td><td>diagonal $a\sqrt2$; las tres diagonales son perpendiculares</td></tr>
<tr><td><b>Sección plana</b></td><td>intersecar cada arista con el plano (si el plano es proyectante, se ve directamente)</td></tr>
<tr><td><b>Visibilidad</b></td><td>en PV se ve lo de mayor alejamiento; en PH, lo de mayor cota. El contorno siempre es visible. Ocultas: trazo discontinuo.</td></tr>
</tbody></table></div>
`,
  esquema: R`
<div class="row">
<div class="blk"><h4>Elementos</h4><ul><li>punto: A₁, A₂ (cota y alejamiento)</li><li>recta: trazas H, V</li><li>plano: α₁, α₂</li></ul></div>
<div class="blk"><h4>Verdadera magnitud</h4><ul><li>abatimiento (afinidad)</li><li>giro · cambio de plano</li><li>triángulo de diferencias</li></ul></div>
</div>
<div class="blk"><h4>Sólidos</h4><div class="chips"><span class="chip">tetraedro $h=a\sqrt{2/3}$</span><span class="chip">cara $a\sqrt3/2$</span><span class="chip">cubo: diagonal $a\sqrt3$</span><span class="chip">sección: arista ∩ plano</span><span class="chip">visibilidad siempre</span></div></div>`,
  pasos: [
    {
      fuente: 'Basado en PAU Junio 2026 · Pregunta 2',
      enun: R`Dibuja el tetraedro regular situado en el primer cuadrante que tiene la cara ABC en el plano vertical. La arista AB es horizontal, mide 80 mm y tiene cota 20 mm; C está por encima de AB. Traza la sección producida por un plano horizontal de cota 77 mm y estudia la visibilidad.<br><small>En el examen la arista viene dibujada; aquí le damos medidas para comprobar el resultado.</small>`,
      pasos: [
        { q: 'La cara ABC está en el PV. ¿Cómo se ve en la proyección vertical?', o: ['En verdadera magnitud: triángulo equilátero de 80 mm', 'Como un segmento', 'Deformada', 'No se ve'], a: 0, e: 'Toda figura contenida en el PV (o paralela a él) se proyecta en verdadera magnitud.' },
        { q: '¿Dónde está D₂?', o: ['En el baricentro del triángulo A₂B₂C₂', 'En C₂', 'En el punto medio de A₂B₂', 'Fuera del triángulo'], a: 0, e: 'El vértice opuesto se proyecta perpendicularmente sobre el centro de la cara.' },
        { q: '¿Qué alejamiento tiene D?', o: ['La altura del tetraedro: $a\\sqrt{2/3}\\approx65{,}3$ mm', '$a\\sqrt3/2\\approx69{,}3$ mm', '80 mm', '40 mm'], a: 0, e: 'Se puede obtener gráficamente con un triángulo rectángulo de hipotenusa a y cateto la distancia del baricentro a un vértice ($a/\\sqrt3$).' },
        { q: 'El plano de cota 77 mm corta a las aristas…', o: ['CA, CB y CD', 'AB, AD y BD', 'Solo a CD', 'A todas'], a: 0, e: 'Cotas: A y B 20 mm, D 43,1 mm, C 89,3 mm. Solo las aristas que van a C atraviesan la cota 77.' },
        { q: '¿Dónde se ve la sección en verdadera magnitud?', o: ['En la proyección horizontal', 'En la vertical', 'En ninguna sin abatir', 'En las dos'], a: 0, e: 'Es un plano horizontal: la planta muestra su forma real.' }
      ],
      final: {
        q: 'Escribe tus resultados:',
        campos: [
          { l: 'Alejamiento de D (mm)', v: 65.3, tol: 1 },
          { l: 'Lado de la sección sobre el PV (mm)', v: 14.2, tol: 1 },
          { l: 'Alejamiento del vértice de la sección en CD (mm)', v: 17.4, tol: 1 }
        ]
      },
      sol: [
        figTetra,
        R`Cara ABC en verdadera magnitud en el PV; $D_2$ en el baricentro y $D_1$ con alejamiento $h=80\sqrt{2/3}\approx65{,}3$ mm.`,
        R`Sección: corta CA y CB a $\dfrac{77-20}{69{,}3}=82{,}3\,\%$ del recorrido desde la base: esos dos puntos están en el PV y distan $80\cdot(1-0{,}823)\approx14{,}2$ mm. En CD el corte tiene alejamiento $\approx17{,}4$ mm. La sección es un triángulo isósceles, visible en planta.`,
        R`Visibilidad: en el PV se ven las tres aristas que salen de D (D está delante). En el PH las aristas de mayor cota (las que llegan a C) son vistas.`
      ],
      criterio: 'Tetraedro 1,5 p (verdadera magnitud de la cara, posición de D, altura) y sección 1 p. Se exige estudiar la visibilidad en todos los apartados.'
    },
    {
      fuente: 'Práctica tipo PAU · Verdadera magnitud',
      enun: R`Halla la verdadera magnitud del segmento AB. A tiene cota 20 mm y alejamiento 30 mm; B tiene cota 60 mm y alejamiento 10 mm. La distancia entre sus líneas de referencia (medida sobre la LT) es de 50 mm.`,
      pasos: [
        { q: '¿Qué método es más rápido?', o: ['Triángulo de diferencias de cota sobre la proyección horizontal (o un giro)', 'Abatir un plano', 'Medir directamente en el PV', 'Medir directamente en el PH'], a: 0, e: 'El segmento es oblicuo: ninguna proyección está en verdadera magnitud.' },
        { q: 'La proyección horizontal A₁B₁ mide…', o: ['$\\sqrt{50^2+20^2}=53{,}9$ mm', '50 mm', '70 mm', '$\\sqrt{50^2+40^2}$'], a: 0, e: 'Diferencia de alejamientos: 30 − 10 = 20 mm.' },
        { q: 'El otro cateto del triángulo es…', o: ['La diferencia de cotas: 40 mm', 'La diferencia de alejamientos', 'La cota de A', '50 mm'], a: 0, e: 'Sobre la proyección horizontal se lleva la diferencia de cotas.' }
      ],
      final: {
        q: 'Escribe tu resultado:',
        campos: [{ l: 'Verdadera magnitud (mm)', v: 67.1, tol: 0.8 }]
      },
      sol: [
        R`$A_1B_1=\sqrt{50^2+20^2}=53{,}9$ mm; diferencia de cotas 40 mm.`,
        R`$AB=\sqrt{53{,}9^2+40^2}=\sqrt{50^2+20^2+40^2}\approx\boxed{67{,}1\ \text{mm}}$.`
      ],
      criterio: 'Se valora el método gráfico empleado (giro, cambio de plano o triángulo de diferencias) y la precisión.'
    }
  ]
};
window.TEMAS.push(T);
})();
