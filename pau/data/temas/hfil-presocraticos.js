/* Historia de la Filosofía · Del mito al logos: los presocráticos. PAU junio 2025 y junio 2026. */
(() => {
/* mapa del mundo griego con las escuelas */
const figMapa = `<figure><svg viewBox="0 0 680 280" role="img" aria-label="Mapa de las escuelas presocráticas">
  <rect width="680" height="280" rx="18" fill="#e6eef5"/>
  <path d="M300 40 Q340 60 330 110 Q360 150 320 190 Q300 230 330 260 L250 260 Q270 200 240 160 Q220 110 260 60 Z" fill="#efe6d4" stroke="var(--gold)"/>
  <path d="M460 50 Q520 80 540 140 Q560 200 530 250 L620 250 L640 60 Z" fill="#efe6d4" stroke="var(--gold)"/>
  <path d="M40 120 Q90 110 120 150 Q140 200 100 240 L40 250 Z" fill="#efe6d4" stroke="var(--gold)"/>
  ${[['Mileto', 548, 170, 'Tales, Anaximandro, Anaxímenes'], ['Éfeso', 545, 130, 'Heráclito'], ['Abdera', 420, 50, 'Demócrito, Protágoras'], ['Atenas', 300, 150, 'Anaxágoras, Sócrates'], ['Elea', 92, 165, 'Parménides, Zenón'], ['Crotona', 120, 215, 'Pitágoras'], ['Agrigento', 70, 248, 'Empédocles']].map(([n, x, y, q]) => `<circle cx="${x}" cy="${y}" r="6" fill="#a3337a"/><text x="${x + (x > 400 ? -10 : 10)}" y="${y - 6}" text-anchor="${x > 400 ? 'end' : 'start'}" font-family="Inter Tight" font-weight="700" font-size="13" fill="currentColor">${n}</text><text x="${x + (x > 400 ? -10 : 10)}" y="${y + 10}" text-anchor="${x > 400 ? 'end' : 'start'}" font-family="Inter" font-size="11" fill="var(--mute)">${q}</text>`).join('')}
  <text x="20" y="28" font-family="Caveat" font-size="21" fill="var(--gold)">la filosofía nace en las colonias, no en Atenas</text>
</svg><figcaption>Siglos VI-V a. C. Ciudades comerciales, abiertas a otras culturas y con tiempo libre (ocio) para pensar.</figcaption></figure>`;

/* el arjé de cada filósofo */
const arjes = [['Tales', 'agua', '💧', '#5b7fae'], ['Anaximandro', 'ápeiron (lo indeterminado)', '∞', '#7a7a72'], ['Anaxímenes', 'aire', '🌬', '#8fb3c9'], ['Pitágoras', 'número', '①②③', '#a8854f'], ['Heráclito', 'fuego / logos', '🔥', '#c0392b'], ['Empédocles', 'cuatro elementos + amor y odio', '◐', '#3f7f5f'], ['Anaxágoras', 'semillas + nous', '✺', '#8f4a42'], ['Demócrito', 'átomos y vacío', '⚛', '#141414']];
const figArje = `<figure><div class="chips" style="gap:10px">${arjes.map(([n, a, i, c]) => `<span class="chip" style="border-color:${c};padding:10px 14px"><b style="font-size:20px;margin-right:6px">${i}</b><b>${n}</b>: ${a}</span>`).join('')}</div><figcaption>La gran pregunta: ¿cuál es el <b>arjé</b> (principio) del que todo surge y al que todo vuelve?</figcaption></figure>`;

const T = {
  asig: 'hfil', id: 'hfil-presocraticos', titulo: 'Del mito al logos: los presocráticos', sub: 'Siglos VI-V a. C. · La pregunta por la physis',
  img: 'tales', marca: 'λόγος',
  explica: `
<p>Hacia el siglo VI a. C., en las colonias griegas de Asia Menor, unos pensadores empiezan a explicar el mundo <b>sin recurrir a los dioses</b>. No es que dejen de creer, sino que buscan explicaciones <span class="mk">racionales, generales y discutibles</span>. Es el paso <span class="cir">del mito al logos</span>.</p>
${personas([
  ['tales', 'Tales de Mileto', 'c. 624-546 a. C.', 'El primer filósofo: todo es agua.'],
  ['pitagoras', 'Pitágoras', 'c. 570-495 a. C.', 'El número es la esencia de las cosas.'],
  ['heraclito', 'Heráclito', 'c. 540-480 a. C.', 'Todo fluye; el logos gobierna el cambio.'],
  ['parmenides', 'Parménides', 'c. 515-450 a. C.', 'El ser es y el no ser no es.'],
  ['democrito', 'Demócrito', 'c. 460-370 a. C.', 'Átomos y vacío.']
])}

<h2><span class="n">1</span>Del mito al logos</h2>
<div class="vs">
<div><h4>Mito</h4><ul><li>Relato tradicional (Homero, Hesíodo) transmitido oralmente</li><li>Explica por la <b>voluntad caprichosa de los dioses</b></li><li>No se discute: se cree</li><li>Ejemplo: el rayo es la ira de Zeus</li></ul></div>
<div><h4>Logos</h4><ul><li>Razón, discurso argumentado</li><li>Explica por <b>causas naturales</b> y leyes necesarias</li><li>Se puede criticar y corregir</li><li>Ejemplo: el rayo es un choque de nubes (Anaximandro)</li></ul></div>
</div>
<p><b>¿Por qué en Grecia?</b> Comercio y contacto con Egipto y Mesopotamia, ciudades (<i>polis</i>) con debate público, una religión sin libros sagrados ni casta sacerdotal, la escritura alfabética y el <b>ocio</b> de una clase acomodada (sostenida por esclavos).</p>
${figMapa}
<div class="box def"><b>Physis</b>: la naturaleza entendida como la realidad que nace, crece y se transforma por sí misma. <b>Arjé</b>: el principio originario de la physis: aquello de lo que todo procede, lo que permanece en el cambio y a lo que todo vuelve. <b>Cosmos</b>: el universo como un todo ordenado (frente al caos).</div>

<h2><span class="n">2</span>Los milesios y los pitagóricos</h2>
${figArje}
<p><b>Tales</b> elige el <b>agua</b>: todo lo vivo es húmedo. <b>Anaximandro</b> prefiere el <span class="mk">ápeiron</span>, algo indeterminado e infinito, porque ningún elemento concreto puede originar a sus contrarios. <b>Anaxímenes</b>, el <b>aire</b>, que se condensa y se rarifica. Los <b>pitagóricos</b> descubren que la música y los astros siguen proporciones numéricas: <b>el número</b> es la esencia de la realidad. Creían además en la transmigración de las almas.</p>

<h2><span class="n">3</span>El gran debate: Heráclito frente a Parménides</h2>
<div class="vs">
<div><h4>Heráclito de Éfeso · el cambio</h4><p>«<b>Todo fluye</b>» (panta rei): «no podemos bañarnos dos veces en el mismo río». La realidad es lucha de contrarios (día-noche, vida-muerte), pero el cambio no es caos: lo gobierna el <b>logos</b>, una ley racional. Su símbolo, el <b>fuego</b>.</p></div>
<div><h4>Parménides de Elea · la permanencia</h4><p>Distingue la <b>vía de la verdad</b> (razón) y la <b>vía de la opinión</b> (sentidos). La razón dice: «<b>el ser es, el no ser no es</b>». Luego el ser es único, eterno, inmóvil, indivisible. El cambio y la pluralidad son <span class="mk3">apariencias</span> de los sentidos. Su discípulo <b>Zenón</b> lo defendió con paradojas (Aquiles y la tortuga).</p></div>
</div>
<div class="box ojo">Este choque marca toda la filosofía posterior: <b>razón frente a sentidos</b>, <b>ser frente a devenir</b>. Platón intentará reconciliarlos con dos mundos; Aristóteles, con la potencia y el acto.</div>

<h2><span class="n">4</span>Los pluralistas: salvar el cambio sin negar a Parménides</h2>
<ul>
<li><b>Empédocles</b>: cuatro <b>elementos</b> eternos (agua, aire, tierra y fuego) que se mezclan y separan por dos fuerzas, el <b>Amor</b> y el <b>Odio</b>.</li>
<li><b>Anaxágoras</b>: infinitas <b>semillas</b> (homeomerías) ordenadas por una inteligencia, el <span class="cir">nous</span>. Llevó la filosofía a Atenas y fue acusado de impiedad por decir que el sol era una piedra incandescente.</li>
<li><b>Demócrito</b> (atomismo): todo está formado por <b>átomos</b> («indivisibles») que se mueven en el <b>vacío</b>; sus choques explican todo de forma mecánica y sin finalidad. Es la explicación más «científica» de la Antigüedad.</li>
</ul>
<div class="box clave">Lo que dejan los presocráticos (y que salió en la PAU de 2025): no aciertan casi nunca, pero fueron <b>racionales</b>: sus teorías se presentan como <span class="sub">conclusiones de argumentos</span> que otros pueden discutir, no como dogmas. Ahí nacen la filosofía y la ciencia.</div>
`,
  esquema: `
<div class="blk"><h4>Mito → logos <small>s. VI a. C.</small></h4>${caras([['tales', 'Tales'], ['heraclito', 'Heráclito'], ['parmenides', 'Parménides'], ['democrito', 'Demócrito']])}<ul><li>Mito: dioses, tradición, no se discute</li><li>Logos: causas naturales, argumentos, crítica</li><li>Preguntas: <b>physis</b>, <b>arjé</b>, cosmos</li></ul></div>
<div class="row">
<div class="blk"><h4>Monistas</h4><ul><li>Tales: agua</li><li>Anaximandro: <b>ápeiron</b></li><li>Anaxímenes: aire</li><li>Pitágoras: número</li></ul></div>
<div class="blk"><h4>Ser vs devenir</h4><ul><li><b>Heráclito</b>: todo fluye, logos, fuego, contrarios</li><li><b>Parménides</b>: el ser es; vía de la verdad vs opinión; cambio = apariencia</li></ul></div>
</div>
<div class="blk"><h4>Pluralistas</h4><div class="chips"><span class="chip">Empédocles: 4 elementos + Amor/Odio</span><span class="chip">Anaxágoras: semillas + <b>nous</b></span><span class="chip">Demócrito: <b>átomos y vacío</b></span></div></div>`,
  contexto: 'Presocráticos. Paso del mito al logos; condiciones del nacimiento de la filosofía en Grecia (colonias jonias, comercio, polis, ocio, religión sin dogma). Conceptos: physis, arjé, cosmos, logos, mito. Milesios: Tales (agua), Anaximandro (ápeiron), Anaxímenes (aire). Pitagóricos (número, armonía, transmigración). Heráclito (devenir, panta rei, lucha de contrarios, logos, fuego). Parménides (el ser es, vía de la verdad y de la opinión, inmovilidad) y Zenón (paradojas). Pluralistas: Empédocles (cuatro elementos, Amor y Odio), Anaxágoras (homeomerías, nous), atomistas Leucipo y Demócrito (átomos y vacío, mecanicismo). Barnes: los presocráticos fueron racionales; subordinaron la afirmación gratuita al argumento.',
  test: [
    { q: '¿Qué significa el paso «del mito al logos»?', o: ['Abandonar toda religión', 'Explicar la realidad con argumentos racionales y causas naturales', 'Escribir los mitos', 'Crear la democracia'], a: 1, e: 'Explicaciones racionales que se pueden discutir.' },
    { q: '¿Qué es el arjé?', o: ['Un dios', 'El principio originario del que todo procede', 'Una ley política', 'El alma humana'], a: 1, e: 'La pregunta central de los presocráticos.' },
    { q: '¿Dónde nació la filosofía?', o: ['Atenas', 'Esparta', 'Mileto (Jonia)', 'Roma'], a: 2, e: 'En las colonias de Asia Menor.' },
    { q: '¿Cuál era el arjé para Tales?', o: ['El fuego', 'El agua', 'El aire', 'El número'], a: 1, e: 'Lo vivo es húmedo.' },
    { q: '¿Qué es el ápeiron de Anaximandro?', o: ['Lo indeterminado e infinito', 'El átomo', 'El vacío', 'El aire'], a: 0, e: 'Ningún elemento concreto podía originar a sus contrarios.' },
    { q: '¿Qué pensaban los pitagóricos?', o: ['Que todo es fuego', 'Que el número es la esencia de las cosas', 'Que nada existe', 'Que los dioses no existen'], a: 1, e: 'Descubrieron las proporciones de la música.' },
    { q: '¿Quién dijo «todo fluye»?', o: ['Parménides', 'Heráclito', 'Demócrito', 'Tales'], a: 1, e: 'Panta rei.' },
    { q: 'Para Heráclito, ¿qué gobierna el cambio?', o: ['El azar', 'El logos', 'Zeus', 'El nous'], a: 1, e: 'Una ley racional de los contrarios.' },
    { q: '¿Qué afirma Parménides?', o: ['Todo cambia', 'El ser es y el no ser no es', 'Todo es agua', 'Hay átomos'], a: 1, e: 'El cambio sería pasar del no ser al ser: imposible.' },
    { q: 'Para Parménides, ¿qué nos engaña?', o: ['La razón', 'Los sentidos', 'Los dioses', 'Los números'], a: 1, e: 'Vía de la opinión frente a vía de la verdad.' },
    { q: '¿Para qué usaba Zenón sus paradojas?', o: ['Para defender el movimiento', 'Para mostrar que el movimiento es contradictorio y defender a Parménides', 'Para enseñar matemáticas', 'Para criticar a Pitágoras'], a: 1, e: 'Aquiles y la tortuga.' },
    { q: '¿Qué dos fuerzas mueven los elementos según Empédocles?', o: ['Amor y Odio', 'Bien y Mal', 'Ser y No ser', 'Nous y logos'], a: 0, e: 'Unen y separan los cuatro elementos.' },
    { q: '¿Qué es el nous de Anaxágoras?', o: ['Una inteligencia que ordena el cosmos', 'Un átomo', 'El agua', 'Un dios olímpico'], a: 0, e: 'Platón y Aristóteles lo admiraron.' },
    { q: '¿Qué defendía Demócrito?', o: ['Que todo es número', 'Que todo está formado por átomos que se mueven en el vacío', 'Que el ser es inmóvil', 'Que existe un mundo de las Ideas'], a: 1, e: 'Mecanicismo atomista.' },
    { q: 'Según Barnes (PAU 2025), ¿por qué los presocráticos eran racionales?', o: ['Porque acertaban siempre', 'Porque apoyaban sus teorías en argumentos y pruebas', 'Porque eran científicos', 'Porque rechazaban a los dioses'], a: 1, e: 'Subordinaron el dogma a la lógica.' },
    { q: '¿Qué significa physis?', o: ['La ciudad', 'La naturaleza que nace y cambia por sí misma', 'La ley humana', 'El alma'], a: 1, e: 'Opuesta luego a nomos por los sofistas.' }
  ],
  pau: [window.pauFil({
    corto: 'Junio 2025 + junio 2026', fuente: 'PAU Junio 2025 (texto) · conceptos y redacción de las convocatorias 2025-2026 · Historia de la Filosofía',
    texto: 'Los filósofos presocráticos tenían en común una característica de gran importancia: eran racionales. […] En primer lugar, esta afirmación no implica que los griegos, como pueblo, fueran especialmente proclives a la razón ni que carecieran especialmente de supersticiones […]. También es un error pensar que la racionalidad es un distintivo o una prerrogativa de las ciencias naturales […]. En tercer lugar, no ha de suponerse que los hombres racionales deban rechazar resueltamente lo sobrenatural […]. Por último, lo racional no es siempre verdadero: las ideas razonadas frecuentemente son falsas, y el razonamiento –incluso un razonamiento bueno y admirable– no es invariablemente claro y sólido. Pocas opiniones presocráticas son verdaderas, y menos aún tienen un buen fundamento. Pero, a pesar de todo, son, en un sentido vago aunque significativo, racionales: se caracterizan por estar apoyadas en el argumento, reforzadas por la razón y basadas en pruebas.<br><br>Por tanto, al decir que los presocráticos eran hombres racionales, solo quiero decir esto: que las grandes y audaces teorías que expresaron fueron presentadas no como declaraciones ex cátedra […], sino como conclusiones de los argumentos, como proposiciones razonadas para que unos hombres razonables las estudiaran y discutieran. Y al afirmar que los presocráticos fueron los padres del pensamiento racional tan solo afirmo que fueron los primeros hombres que conscientemente subordinaron las afirmaciones gratuitas al argumento y el dogma a la lógica.',
    cita: 'J. Barnes, Los presocráticos, Cátedra, 2000 (trad. de E. Martín López)',
    tema: 'la racionalidad de los presocráticos y el nacimiento del pensamiento racional (paso del mito al logos).',
    tesis: 'los presocráticos fueron los padres del pensamiento racional porque presentaron sus teorías como conclusiones de argumentos discutibles, no como dogmas; se apoya en cuatro precisiones: no eran un pueblo especialmente racional, la racionalidad no es exclusiva de las ciencias, no exige rechazar lo sobrenatural y no equivale a verdad.',
    contexto: 'colonias jonias del siglo VI a. C., comercio y polis; mito (Homero, Hesíodo) frente a logos; relacionar con milesios, Heráclito, Parménides, atomistas; con Sócrates y Platón (diálogo, razón) o con la ciencia moderna (Popper: conjeturas y refutaciones).',
    conceptos: [['Mito en el mundo antiguo', 'relato tradicional que explica el origen y el orden del mundo por la acción de dioses y héroes (Homero, Hesíodo), transmitido oralmente y aceptado sin crítica; frente a él surge el logos; Platón aún usa mitos con fin didáctico.'], ['Physis', 'la naturaleza como realidad que brota y se transforma por sí misma; los presocráticos buscan su arjé; los sofistas la oponen al nomos (convención).'], ['Eudaimonía en Aristóteles', 'felicidad como fin último, actividad del alma conforme a la virtud, sobre todo la contemplativa.'], ['Método en Descartes', 'reglas para dirigir la razón: evidencia, análisis, síntesis y enumeración.']],
    redaccion: 'Naturaleza y realidad en el pensamiento presocrático (PAU junio 2026)',
    redGuia: 'mito y logos; condiciones históricas; physis y arjé; milesios; pitagóricos; Heráclito y Parménides (devenir y ser, razón y sentidos); pluralistas (Empédocles, Anaxágoras) y atomismo; legado para la filosofía y la ciencia.',
    actual: 'A partir de lo expuesto, y si lo considera necesario ayudándose de su conocimiento de la Historia de la filosofía, ¿considera que hoy día podemos extraer lecciones interesantes del pensamiento de los presocráticos? ¿Por qué?'
  })]
};
window.TEMAS.push(T);
})();
