/* Dibujo Técnico II · Geometría métrica (pregunta 1). PAU 2026. */
(() => {
const R = String.raw;

const figArco = R`<figure><svg viewBox="0 0 640 300" role="img" aria-label="Triángulo ABC con el arco capaz de 120 grados y la circunferencia inscrita">
  <path d="M60 200 A155.9 155.9 0 0 1 330 200" fill="none" stroke="var(--c)" stroke-width="2" stroke-dasharray="7 5"/>
  <path d="M240 200 A180 180 0 0 0 210 101" fill="none" stroke="var(--ok)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <circle cx="195" cy="277.9" r="3" fill="var(--c)"/><line x1="195" y1="277.9" x2="195" y2="200" stroke="var(--c)" stroke-width="1" stroke-dasharray="3 3"/><text x="202" y="272" font-family="Inter" font-size="11" fill="var(--c)">O (centro del arco capaz)</text>
  <polygon points="60,200 330,200 223.5,124.7" fill="rgba(70,110,180,.08)" stroke="var(--ink)" stroke-width="2.5"/>
  <circle cx="219.8" cy="165" r="35" fill="none" stroke="var(--ko)" stroke-width="2"/><circle cx="219.8" cy="165" r="2.5" fill="var(--ko)"/>
  <g font-family="Inter" font-size="14" fill="currentColor"><text x="40" y="216">A</text><text x="334" y="216">B</text><text x="218" y="116">C</text><text x="226" y="170" font-size="12" fill="var(--ko)">I</text></g>
  <text x="244" y="222" font-family="Inter" font-size="12" fill="var(--ok)">arco (A, 60)</text>
  <text x="380" y="70" font-family="Caveat" font-size="21" fill="var(--c)">1. arco capaz de 120° sobre AB</text>
  <text x="380" y="104" font-family="Caveat" font-size="21" fill="var(--ok)">2. ∩ circunf. (A, 60) → C</text>
  <text x="380" y="138" font-family="Caveat" font-size="21" fill="var(--ko)">3. bisectrices → incentro I</text>
  <text x="380" y="172" font-family="Inter" font-size="13" fill="currentColor">Centro del arco capaz: en la mediatriz</text>
  <text x="380" y="190" font-family="Inter" font-size="13" fill="currentColor">de AB, formando 90° − α con AB</text>
  <text x="380" y="208" font-family="Inter" font-size="13" fill="currentColor">(si α &gt; 90°, al otro lado).</text>
</svg><figcaption>Construcción completa del ejercicio de la PAU: el vértice C está en el arco capaz de 120° y a 60 mm de A.</figcaption></figure>`;

const figMedia = R`<figure><svg viewBox="0 0 640 220" role="img" aria-label="Media proporcional para obtener el cuadrado equivalente">
  <line x1="60" y1="190" x2="360" y2="190" stroke="var(--ink)" stroke-width="2"/>
  <path d="M60 190 A150 150 0 0 1 360 190" fill="none" stroke="var(--c)" stroke-width="2"/>
  <circle cx="210" cy="190" r="3" fill="var(--ink)"/>
  <line x1="270" y1="190" x2="270" y2="52.5" stroke="var(--ko)" stroke-width="3"/>
  <g font-family="Inter" font-size="13" fill="currentColor"><text x="160" y="208">m</text><text x="310" y="208">n</text><text x="276" y="120" fill="var(--ko)">x = √(m·n)</text></g>
  <text x="420" y="80" font-family="Caveat" font-size="22" fill="var(--c)">Triángulo → rectángulo</text>
  <text x="420" y="104" font-family="Inter" font-size="13" fill="currentColor">base b y altura h/2</text>
  <text x="420" y="140" font-family="Caveat" font-size="22" fill="var(--ko)">Rectángulo → cuadrado</text>
  <text x="420" y="164" font-family="Inter" font-size="13" fill="currentColor">lado = media proporcional</text>
</svg><figcaption>Teorema de la altura: en la semicircunferencia de diámetro $m+n$, la perpendicular en el punto de unión mide $\sqrt{mn}$.</figcaption></figure>`;

const figPPR = R`<figure><svg viewBox="0 -30 640 290" role="img" aria-label="Circunferencias que pasan por A y B y son tangentes a la recta r, resueltas por potencia">
  <line x1="40" y1="200" x2="600" y2="200" stroke="var(--ink)" stroke-width="2"/><text x="580" y="194" font-family="Inter" font-size="13" fill="currentColor">r</text>
  <line x1="300" y1="20" x2="300" y2="215" stroke="var(--line)" stroke-width="1.5"/>
  <circle cx="398" cy="90" r="110" fill="none" stroke="var(--c)" stroke-width="2"/>
  <circle cx="202" cy="90" r="110" fill="none" stroke="var(--ok)" stroke-width="2" stroke-dasharray="6 4"/>
  <g fill="var(--ink)"><circle cx="300" cy="140" r="4"/><circle cx="300" cy="40" r="4"/><circle cx="300" cy="200" r="4"/><circle cx="398" cy="200" r="4"/><circle cx="202" cy="200" r="4"/><circle cx="398" cy="90" r="3"/><circle cx="202" cy="90" r="3"/></g>
  <g font-family="Inter" font-size="13" fill="currentColor"><text x="306" y="136">A</text><text x="306" y="36">B</text><text x="306" y="218">P</text><text x="402" y="218">T</text><text x="186" y="218">T′</text><text x="404" y="86">O</text></g>
  <text x="430" y="240" font-family="Caveat" font-size="22" fill="var(--c)">PT² = PA · PB</text>
</svg><figcaption>Caso PPR: la recta AB (eje radical) corta a r en P. Los puntos de tangencia están a distancia $\sqrt{PA\cdot PB}$ de P. Dos soluciones.</figcaption></figure>`;

const T = {
  asig: 'dib', id: 'dib-metrica', titulo: 'Geometría métrica',
  sub: 'Pregunta 1 · 2,5 puntos · elegir A o B', marca: '⊙',
  explica: R`
<p>La <b>pregunta 1</b> tiene dos apartados (A y B) y respondes <span class="mk">solo uno</span>. Si respondes los dos, se corrige el A salvo que lo taches con un aspa. Según el acta de octubre de 2026, puede caer cualquier contenido del bloque: <b>arco capaz, lugares geométricos, potencia, transformaciones, polígonos, equivalencias, tangencias (también por potencia e inversión) y cónicas</b>.</p>
<div class="box ojo">Criterio general: se puntúan las <b>construcciones auxiliares</b> y todos los pasos. <u>No borres nada</u>. La falta de precisión o de limpieza puede restar hasta un 10 %.</div>

<h2>1. Lugares geométricos y arco capaz</h2>
<ul>
<li><b>Mediatriz</b>: puntos que equidistan de dos puntos. <b>Bisectriz</b>: puntos que equidistan de dos rectas.</li>
<li><b>Arco capaz</b> de un segmento AB y ángulo α: puntos desde los que AB se ve con ángulo α. Su centro está en la mediatriz de AB.</li>
<li>Rectas y puntos notables del triángulo: <b>incentro</b> (bisectrices, centro de la inscrita), <b>circuncentro</b> (mediatrices), <b>baricentro</b> (medianas), <b>ortocentro</b> (alturas).</li>
</ul>
${figArco}

<h2>2. Equivalencias</h2>
<p>Dos figuras son <b>equivalentes</b> si tienen la misma área. El camino típico es triángulo → rectángulo → cuadrado, usando la <b>media proporcional</b>.</p>
${figMedia}

<h2>3. Potencia, eje radical e inversión</h2>
<ul>
<li><b>Potencia</b> de un punto P respecto a una circunferencia: $\text{Pot}=PA\cdot PB=PT^2=d^2-r^2$ (constante para cualquier secante).</li>
<li><b>Eje radical</b> de dos circunferencias: puntos con la misma potencia respecto a ambas. Es perpendicular a la recta de centros. <b>Centro radical</b>: corte de los ejes radicales de tres circunferencias.</li>
<li><b>Inversión</b> de centro O y potencia k: $OP\cdot OP'=k$. Las rectas que pasan por O son dobles; una circunferencia que pasa por O se transforma en una recta, y viceversa.</li>
</ul>
${figPPR}

<h2>4. Tangencias</h2>
<div class="tbl"><table><tbody>
<tr><td><b>Principios</b></td><td>El punto de tangencia está en la recta de centros (dos circunferencias) o en la perpendicular por el centro (recta–circunferencia).</td></tr>
<tr><td><b>Por lugares geométricos</b></td><td>Radio conocido: el centro está en paralelas a la recta a distancia r y en circunferencias concéntricas de radio R ± r.</td></tr>
<tr><td><b>Por potencia</b></td><td>Casos PPR y PPC: el eje radical da el punto P y $PT=\sqrt{\text{Pot}}$.</td></tr>
<tr><td><b>Por dilatación</b></td><td>Casos con circunferencias: se reduce el radio de una y se aumenta o disminuye el de la otra hasta convertir el problema en uno más simple.</td></tr>
<tr><td><b>Enlaces</b></td><td>Unir arcos y rectas tangentes (como el problema de la rotonda de junio de 2026): marca siempre centros y puntos de tangencia.</td></tr>
</tbody></table></div>

<h2>5. Transformaciones</h2>
<ul>
<li><b>Homología</b>: centro, eje y rectas límite. Dos puntos homólogos están alineados con el centro y dos rectas homólogas se cortan en el eje.</li>
<li><b>Afinidad</b> (homología de centro impropio): dirección de afinidad y eje. La <b>afinidad ortogonal</b> (dirección perpendicular al eje) sale en junio de 2026: transformar un triángulo rectángulo en uno equilátero.</li>
<li>Giros, traslaciones, simetrías y homotecias (razón $k=OA'/OA$).</li>
</ul>

<h2>6. Cónicas</h2>
<div class="tbl"><table><tbody>
<tr><td><b>Elipse</b></td><td>$PF+PF'=2a$ · $a^2=b^2+c^2$ · circunferencia principal de radio a</td></tr>
<tr><td><b>Hipérbola</b></td><td>$|PF-PF'|=2a$ · $c^2=a^2+b^2$ · asíntotas</td></tr>
<tr><td><b>Parábola</b></td><td>$PF=d(P,\text{directriz})$</td></tr>
<tr><td><b>Tangente</b></td><td>bisectriz del ángulo que forman los radios vectores (exterior en la elipse, interior en la hipérbola)</td></tr>
</tbody></table></div>
`,
  esquema: R`
<div class="row">
<div class="blk"><h4>Lugares</h4><ul><li>mediatriz · bisectriz · arco capaz</li><li>incentro, circuncentro, baricentro, ortocentro</li></ul></div>
<div class="blk"><h4>Potencia</h4><ul><li>$PA\cdot PB=PT^2$</li><li>eje radical ⟂ recta de centros</li><li>inversión $OP\cdot OP'=k$</li></ul></div>
</div>
<div class="row">
<div class="blk"><h4>Tangencias</h4><ul><li>T en la recta de centros</li><li>lugares · potencia · dilatación</li></ul></div>
<div class="blk"><h4>Cónicas</h4><ul><li>elipse $PF+PF'=2a$</li><li>hipérbola $|PF-PF'|=2a$</li><li>parábola $PF=d$</li></ul></div>
</div>
<div class="blk"><h4>En el examen</h4><div class="chips"><span class="chip">no borrar auxiliares</span><span class="chip">marcar centros y T</span><span class="chip">precisión: −10 %</span><span class="chip">solo A o B</span></div></div>`,
  pasos: [
    {
      fuente: 'Basado en PAU Junio 2026 (convocatoria extra) · Pregunta 1A',
      enun: R`Dado el segmento $AB=90$ mm: a) Representa el triángulo ABC sabiendo que $AC=60$ mm y que el ángulo en C es de 120°. b) Dibuja la circunferencia inscrita y marca los puntos de tangencia. c) Dibuja un cuadrado de área equivalente a la del triángulo.<br><small>En el examen el segmento AB viene dibujado; aquí le damos 90 mm para poder comprobar las medidas.</small>`,
      pasos: [
        { q: '¿Qué lugar geométrico contiene al vértice C?', o: ['El arco capaz de 120° sobre AB', 'La mediatriz de AB', 'La circunferencia de diámetro AB', 'La bisectriz del ángulo A'], a: 0, e: 'Desde C se ve el segmento AB con un ángulo de 120°.' },
        { q: '¿Con qué otro lugar lo cortas para obtener C?', o: ['La circunferencia de centro A y radio 60 mm', 'La circunferencia de centro B y radio 60 mm', 'La mediatriz de AB', 'Una paralela a AB a 60 mm'], a: 0, e: 'AC = 60 mm.' },
        { q: 'El centro de la circunferencia inscrita es…', o: ['El incentro: corte de las bisectrices', 'El circuncentro: corte de las mediatrices', 'El baricentro', 'El ortocentro'], a: 0, e: 'Equidista de los tres lados. Los puntos de tangencia se obtienen trazando perpendiculares desde I a cada lado.' },
        { q: 'Para el cuadrado equivalente, primero transformas el triángulo en…', o: ['Un rectángulo de base AB y altura la mitad de la altura del triángulo', 'Un rectángulo de base AB y la misma altura', 'Un círculo', 'Un rombo'], a: 0, e: 'Área = b·h/2. Después el lado del cuadrado es la media proporcional entre b y h/2.' }
      ],
      final: {
        q: 'Mide en tu dibujo (o calcula) y escribe:',
        campos: [
          { l: 'Lado BC (mm)', v: 43.5, tol: 1 },
          { l: 'Radio de la inscrita (mm)', v: 11.7, tol: 0.8 },
          { l: 'Lado del cuadrado equivalente (mm)', v: 33.6, tol: 1 }
        ]
      },
      sol: [
        figArco,
        R`a) Arco capaz de 120° sobre AB: centro O en la mediatriz de AB, al lado contrario de C, con radio $R=\dfrac{AB}{2\sin120^\circ}=52$ mm. Se corta con la circunferencia de centro A y radio 60 mm → C. Resulta $BC\approx43{,}5$ mm.`,
        R`b) Bisectrices → incentro I. Perpendiculares desde I a los lados → puntos de tangencia. $r=\dfrac{\text{Área}}{s}\approx11{,}7$ mm.`,
        R`c) Área $=1130$ mm². Rectángulo $90\times12{,}55$ mm → media proporcional entre 90 y 12,55 → lado $\approx33{,}6$ mm.`
      ],
      criterio: 'Triángulo 0,9 p, circunferencia inscrita con puntos de tangencia 0,8 p, cuadrado equivalente 0,8 p. Se valoran las construcciones auxiliares.'
    },
    {
      fuente: 'Práctica tipo PAU · Tangencias por potencia (caso PPR)',
      enun: R`Dibuja las circunferencias que pasan por los puntos A y B y son tangentes a la recta r. A y B están en una perpendicular a r, a 30 mm y 80 mm de ella.`,
      pasos: [
        { q: '¿Qué papel tiene la recta AB?', o: ['Es el eje radical de todas las circunferencias que pasan por A y B', 'Es la recta de centros', 'Es una tangente', 'No sirve'], a: 0, e: 'Todas las circunferencias del haz que pasa por A y B tienen AB como eje radical.' },
        { q: 'P = AB ∩ r. ¿A qué distancia de P están los puntos de tangencia?', o: ['$PT=\\sqrt{PA\\cdot PB}$', '$PT=PA+PB$', '$PT=\\dfrac{PA+PB}{2}$', '$PT=PB-PA$'], a: 0, e: 'Potencia de P: $PT^2=PA\\cdot PB$. Se construye con la media proporcional.' },
        { q: '¿Cómo se obtiene el centro de cada solución?', o: ['Perpendicular a r por T cortada con la mediatriz de AB', 'Punto medio de AT', 'Bisectriz entre r y AB', 'Centro de AB'], a: 0, e: 'El centro equidista de A y B y está en la perpendicular a la tangente por T.' }
      ],
      final: {
        q: 'Escribe tus resultados:',
        campos: [
          { l: 'PT (mm)', v: 49, tol: 1 },
          { l: 'Radio de las soluciones (mm)', v: 55, tol: 1 },
          { l: 'Número de soluciones', v: 2 }
        ]
      },
      sol: [
        figPPR,
        R`$PT=\sqrt{30\cdot80}=\sqrt{2400}\approx49$ mm, a ambos lados de P (T y T′).`,
        R`Centros: en la mediatriz de AB (a 55 mm de r) y en la perpendicular a r por T. Radio $\approx55$ mm.`
      ],
      criterio: 'Se valoran el eje radical, la construcción de la media proporcional y los centros y puntos de tangencia marcados.'
    }
  ]
};
window.TEMAS.push(T);
})();
