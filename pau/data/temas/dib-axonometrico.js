/* Dibujo Técnico II · Axonometría, perspectiva cónica y planos acotados (pregunta 3). */
(() => {
const R = String.raw;

const figIso = R`<figure><svg viewBox="0 0 640 260" role="img" aria-label="Ejes isométricos y cubo en isométrico; ejes de la perspectiva caballera">
  <g transform="translate(160,145)">
    <line x1="0" y1="0" x2="0" y2="-125" stroke="var(--ink)" stroke-width="1.5"/><line x1="0" y1="0" x2="-130" y2="75" stroke="var(--ink)" stroke-width="1.5"/><line x1="0" y1="0" x2="130" y2="75" stroke="var(--ink)" stroke-width="1.5"/>
    <g font-family="Inter" font-size="13" fill="currentColor"><text x="6" y="-115">Z</text><text x="-140" y="72">X</text><text x="132" y="72">Y</text></g>
    <polygon points="-69.3,40 0,80 0,0 -69.3,-40" fill="rgba(70,110,180,.14)" stroke="var(--c)" stroke-width="2"/>
    <polygon points="0,80 69.3,40 69.3,-40 0,0" fill="rgba(70,110,180,.26)" stroke="var(--c)" stroke-width="2"/>
    <polygon points="0,-80 -69.3,-40 0,0 69.3,-40" fill="rgba(70,110,180,.06)" stroke="var(--c)" stroke-width="2"/>
    <text x="-44" y="108" font-family="Inter" font-size="12" fill="currentColor">120° entre ejes</text>
  </g>
  <g transform="translate(450,190)">
    <line x1="0" y1="0" x2="140" y2="0" stroke="var(--ink)" stroke-width="1.5"/><line x1="0" y1="0" x2="0" y2="-140" stroke="var(--ink)" stroke-width="1.5"/><line x1="0" y1="0" x2="-70" y2="-70" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="6 4"/>
    <g font-family="Inter" font-size="13" fill="currentColor"><text x="132" y="16">X</text><text x="6" y="-132">Z</text><text x="-90" y="-72">Y</text></g>
    <text x="-60" y="30" font-family="Caveat" font-size="20" fill="var(--ko)">caballera: Y a 135°, reducida (×½)</text>
  </g>
</svg><figcaption>Izquierda: isométrico (ejes a 120°, mismas medidas en los tres ejes). Derecha: perspectiva caballera (cara frontal en verdadera magnitud y profundidad reducida).</figcaption></figure>`;

const figAcot = R`<figure><svg viewBox="0 0 640 210" role="img" aria-label="Recta en planos acotados con su intervalo y pendiente">
  <line x1="60" y1="120" x2="420" y2="120" stroke="var(--ink)" stroke-width="2.5"/>
  <g fill="var(--ink)"><circle cx="60" cy="120" r="4"/><circle cx="420" cy="120" r="4"/></g>
  <g stroke="var(--ink)"><line x1="150" y1="114" x2="150" y2="126"/><line x1="240" y1="114" x2="240" y2="126"/><line x1="330" y1="114" x2="330" y2="126"/></g>
  <g font-family="Inter" font-size="13" fill="currentColor"><text x="50" y="104">A (4)</text><text x="400" y="104">B (12)</text><text x="144" y="144">(6)</text><text x="234" y="144">(8)</text><text x="324" y="144">(10)</text></g>
  <path d="M150 160 h90" stroke="var(--c)" stroke-width="2"/><path d="M150 154 v12 M240 154 v12" stroke="var(--c)" stroke-width="2"/><text x="160" y="182" font-family="Inter" font-size="13" fill="var(--c)">intervalo i</text>
  <text x="450" y="80" font-family="Caveat" font-size="22" fill="var(--c)">p = Δcota / distancia</text>
  <text x="450" y="110" font-family="Caveat" font-size="22" fill="var(--ko)">intervalo i = 1 / p</text>
  <text x="450" y="140" font-family="Inter" font-size="13" fill="currentColor">(se gradúa la recta)</text>
</svg><figcaption>Planos acotados: solo se dibuja la planta y cada punto lleva su cota entre paréntesis. Una recta se gradúa marcando los puntos de cota entera.</figcaption></figure>`;

const T = {
  asig: 'dib', id: 'dib-axonometrico', titulo: 'Axonometría, cónico y planos acotados',
  sub: 'Pregunta 3 · 2,5 puntos · elegir A o B', marca: '⬡',
  explica: R`
<p>La <b>pregunta 3</b> tiene dos apartados a elegir. Puede caer cualquier sistema: diédrico, axonométrico, cónico o planos acotados. El acta de octubre de 2026 aclara que, <span class="mk">si sale cónico o acotados, siempre será a elegir con otro de diédrico o axonométrico</span>. En junio de 2026, el 3B pedía una pieza simétrica en <b>dibujo isométrico a escala 2:1</b>, sin coeficiente de reducción y con las líneas ocultas.</p>

<h2>1. Sistema axonométrico ortogonal</h2>
${figIso}
<ul>
<li><b>Triedro</b> de referencia proyectado ortogonalmente sobre el plano del cuadro. El <b>triángulo de trazas</b> tiene como alturas las proyecciones de los ejes.</li>
<li><b>Isométrico</b>: los tres ejes forman 120° y tienen el mismo coeficiente de reducción, $\sqrt{2/3}\approx0{,}816$.</li>
<li><b>Perspectiva isométrica</b> (con coeficiente) frente a <b>dibujo isométrico</b> (sin coeficiente: medidas reales). El examen suele pedir <u>dibujo isométrico</u>.</li>
<li><b>Dimétrico</b> (dos coeficientes iguales) y <b>trimétrico</b> (tres distintos).</li>
<li>Las circunferencias se ven como <b>elipses</b>; en la práctica, se trazan con el óvalo isométrico inscrito en el rombo.</li>
</ul>

<h2>2. Perspectiva caballera</h2>
<ul>
<li>Proyección <b>oblicua</b>: el plano XZ es paralelo al cuadro, así que la cara frontal se ve en <u>verdadera magnitud</u>.</li>
<li>El eje Y forma un ángulo (habitualmente 135°) y se le aplica un coeficiente de reducción (0,5; 2/3…).</li>
</ul>

<h2>3. Perspectiva cónica</h2>
<ul>
<li>Elementos: plano geometral (PG), plano del cuadro (PC), punto de vista (V), línea de tierra (LT), línea del horizonte (LH) y punto principal (P).</li>
<li><b>Frontal</b> (un punto de fuga, el principal P) y <b>oblicua</b> (dos puntos de fuga en la LH).</li>
<li>Las rectas paralelas convergen en un <b>punto de fuga</b>; las alturas se toman en la LT o en una recta de alturas.</li>
<li>Métodos: de las prolongaciones de los lados (o de las intersecciones) y de los puntos métricos.</li>
</ul>

<h2>4. Planos acotados</h2>
${figAcot}
<ul>
<li>Sistema de un solo plano de proyección: la cota de cada punto se escribe entre paréntesis. Se usa en topografía (curvas de nivel) y en cubiertas.</li>
<li><b>Pendiente</b> $p=\dfrac{\Delta\text{cota}}{\text{distancia horizontal}}$ e <b>intervalo</b> $i=1/p$ (distancia para subir una unidad).</li>
<li><b>Plano</b>: se representa por su <u>escala de pendiente</u> (recta de máxima pendiente graduada); las horizontales del plano son perpendiculares a ella.</li>
<li>Aplicación: <b>cubiertas</b> (faldones con la misma pendiente, limatesas y limahoyas en las bisectrices).</li>
</ul>
`,
  esquema: R`
<div class="row">
<div class="blk"><h4>Axonométrico</h4><ul><li>isométrico: 120°, coef. 0,816</li><li>dibujo isométrico: sin coeficiente</li><li>circunferencias → elipses (óvalos)</li></ul></div>
<div class="blk"><h4>Caballera</h4><ul><li>cara frontal en VM</li><li>eje Y a 135°, coef. ½ o ⅔</li></ul></div>
</div>
<div class="row">
<div class="blk"><h4>Cónica</h4><ul><li>LH, P, puntos de fuga</li><li>frontal (1 PF) · oblicua (2 PF)</li></ul></div>
<div class="blk"><h4>Acotados</h4><ul><li>$p=\Delta c/d$ · $i=1/p$</li><li>escala de pendiente</li><li>cubiertas</li></ul></div>
</div>`,
  pasos: [
    {
      fuente: 'Basado en PAU Junio 2026 · Pregunta 3B',
      enun: R`Una pieza tiene una base de 40 × 30 × 10 mm y, encima, un prisma centrado de 20 × 30 × 25 mm. Represéntala en <b>dibujo isométrico a escala 2:1</b>, sin coeficiente de reducción, situando el vértice A de la base en el origen de coordenadas e incluyendo las líneas ocultas.`,
      pasos: [
        { q: '¿Qué ángulo forman los ejes isométricos en el dibujo?', o: ['120° entre sí (X e Y a 30° de la horizontal)', '90°', 'X horizontal e Y a 45°', '135°'], a: 0, e: 'Con Z vertical, los ejes X e Y forman 30° con la horizontal.' },
        { q: '«Dibujo isométrico sin coeficiente de reducción» significa…', o: ['Llevar las medidas reales (aquí ×2 por la escala) sobre los ejes', 'Multiplicar por 0,816', 'Multiplicar por 0,5 el eje Y', 'Medir en verdadera magnitud solo la cara frontal'], a: 0, e: 'La perspectiva isométrica aplicaría 0,816; el dibujo isométrico no.' },
        { q: '¿Qué medidas se pueden llevar directamente?', o: ['Solo las paralelas a los ejes', 'Cualquier medida, también las diagonales', 'Solo las verticales', 'Ninguna'], a: 0, e: 'Las aristas oblicuas se obtienen uniendo puntos situados por coordenadas.' },
        { q: '¿Cómo se representan las aristas ocultas?', o: ['Con línea discontinua fina', 'No se dibujan', 'Con línea gruesa', 'Con trazo y punto'], a: 0, e: 'Norma UNE de líneas: las aristas ocultas, línea discontinua (tipo F).' }
      ],
      final: {
        q: 'Con la escala 2:1, ¿cuánto miden en el papel…?',
        campos: [
          { l: 'el lado de 40 mm de la base (mm)', v: 80, tol: 0.5 },
          { l: 'la altura total de la pieza (mm)', v: 70, tol: 0.5 },
          { l: 'el lado de 40 mm si fuese perspectiva isométrica con coeficiente (mm)', v: 65.3, tol: 0.8 }
        ]
      },
      sol: [
        figIso,
        R`Escala 2:1 → todas las medidas ×2: base 80 × 60 × 20 mm y prisma 40 × 60 × 50 mm en el papel. Altura total $2\cdot(10+25)=70$ mm.`,
        R`Con coeficiente isométrico: $80\cdot0{,}816\approx65{,}3$ mm (no se pide en el examen, pero conviene saber la diferencia).`,
        R`Se sitúa A en el origen, se construye la caja envolvente y se van restando volúmenes. Las aristas ocultas, en discontinua.`
      ],
      criterio: 'Se valora la correcta orientación de los ejes, la escala, la interpretación de las vistas, las líneas ocultas y la limpieza.'
    },
    {
      fuente: 'Práctica tipo PAU · Planos acotados',
      enun: R`En un plano a escala 1:500, el punto A tiene cota 4 m y el punto B cota 12 m. La distancia horizontal real entre ellos es de 40 m. Calcula la pendiente de la recta AB, su intervalo y cuánto mide el intervalo en el papel. Gradúa la recta.`,
      pasos: [
        { q: 'La pendiente es…', o: ['$p=\\dfrac{12-4}{40}=0{,}2$ (20 %)', '$p=\\dfrac{40}{8}=5$', '$p=0{,}5$', '$p=8$'], a: 0, e: 'Diferencia de cotas entre distancia horizontal.' },
        { q: 'El intervalo es…', o: ['$i=1/p=5$ m', '$i=0{,}2$ m', '$i=8$ m', '$i=40$ m'], a: 0, e: 'Distancia horizontal necesaria para subir 1 m.' },
        { q: 'A escala 1:500, 5 m en el papel son…', o: ['10 mm', '1 mm', '25 mm', '5 mm'], a: 0, e: '5000 mm / 500 = 10 mm.' }
      ],
      final: {
        q: 'Escribe tus resultados:',
        campos: [
          { l: 'Pendiente (%)', v: 20, tol: 0.1 },
          { l: 'Intervalo real (m)', v: 5, tol: 0.05 },
          { l: 'Intervalo en el papel (mm)', v: 10, tol: 0.1 }
        ]
      },
      sol: [
        figAcot,
        R`$p=8/40=0{,}2=20\,\%$; $i=5$ m; en el papel, 10 mm. Se marcan los puntos de cota 5, 6, …, 11 cada 10 mm desde A.`
      ],
      criterio: 'Cálculo de pendiente e intervalo y graduación correcta de la recta.'
    }
  ]
};
window.TEMAS.push(T);
})();
