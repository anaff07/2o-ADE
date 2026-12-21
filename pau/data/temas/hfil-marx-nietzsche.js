/* Historia de la Filosofía · Marx y Nietzsche: la filosofía de la sospecha. PAU junio 2026 (Ricoeur), julio 2025 DANA (Nietzsche), junio 2025 y julio 2026 (redacciones). */
(() => {
/* el edificio social de Marx */
const figEdificio = `<figure><svg viewBox="0 0 680 270" role="img" aria-label="Infraestructura y superestructura en Marx">
  <path d="M120 120 L340 40 L560 120 Z" fill="#e4ecf3" stroke="#2f5fa8" stroke-width="2"/>
  <text x="340" y="88" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="15" fill="#2f5fa8">SUPERESTRUCTURA</text>
  <text x="340" y="108" text-anchor="middle" font-family="Inter" font-size="12" fill="currentColor">derecho · Estado · religión · moral · filosofía · arte</text>
  <rect x="120" y="130" width="440" height="110" rx="8" fill="#efe9df" stroke="#8a6a3a" stroke-width="2"/>
  <text x="340" y="156" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="15" fill="#8a6a3a">INFRAESTRUCTURA (base económica)</text>
  <text x="340" y="184" text-anchor="middle" font-family="Inter" font-size="12.5" fill="currentColor"><tspan font-weight="700">fuerzas productivas</tspan> (trabajo, técnica, recursos)</text>
  <text x="340" y="206" text-anchor="middle" font-family="Inter" font-size="12.5" fill="currentColor">+ <tspan font-weight="700">relaciones de producción</tspan> (propietarios / trabajadores)</text>
  <path d="M600 230 L600 70" stroke="var(--gold)" stroke-width="3"/><path d="M592 80 L600 66 L608 80" fill="var(--gold)"/>
  <text x="612" y="150" font-family="Caveat" font-size="20" fill="var(--gold)" transform="rotate(-90 620 150)">determina</text>
  <text x="340" y="262" text-anchor="middle" font-family="Caveat" font-size="21" fill="var(--gold)">«No es la conciencia la que determina el ser, sino el ser social el que determina la conciencia»</text>
</svg><figcaption>Materialismo histórico: la economía es la base sobre la que se levantan las ideas. Cuando fuerzas y relaciones de producción chocan, llega la revolución.</figcaption></figure>`;

/* Apolo y Dioniso */
const figApolo = `<figure><div class="vs">
<div><h4>☀ Apolíneo</h4><p>Orden, medida, forma, razón, individualidad, el sueño de la belleza serena. Sócrates y Platón lo convierten en lo único válido.</p></div>
<div><h4>🍇 Dionisíaco</h4><p>Vida, instinto, embriaguez, pasión, música, unidad con la naturaleza, el caos creador. La tragedia griega unía ambos.</p></div>
</div><figcaption>El nacimiento de la tragedia (1872). Para Nietzsche, la decadencia de Occidente empieza cuando Sócrates expulsa a Dioniso.</figcaption></figure>`;

/* las tres transformaciones */
const figTrans = `<figure><svg viewBox="0 0 680 170" role="img" aria-label="Las tres transformaciones del espíritu">
  ${[['🐪', 'Camello', '«Tú debes»: carga con los valores impuestos', '#8a6a3a'], ['🦁', 'León', '«Yo quiero»: destruye los viejos valores', '#a8854f'], ['👶', 'Niño', '«Yo soy»: inocencia, juego, crea valores nuevos', '#3f7f5f']].map(([e, n, d, c], i) => `<rect x="${15 + i * 223}" y="15" width="205" height="140" rx="18" fill="var(--card)" stroke="${c}" stroke-width="2"/><text x="${117 + i * 223}" y="62" text-anchor="middle" font-size="34">${e}</text><text x="${117 + i * 223}" y="92" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="16" fill="${c}">${n}</text><foreignObject x="${27 + i * 223}" y="100" width="180" height="50"><div xmlns="http://www.w3.org/1999/xhtml" style="font:11.5px/1.35 Inter,sans-serif;color:var(--mute);text-align:center">${d}</div></foreignObject>`).join('')}
</svg><figcaption>Así habló Zaratustra: el camino hacia el superhombre.</figcaption></figure>`;

const T = {
  asig: 'hfil', id: 'hfil-marx-nietzsche', titulo: 'Marx y Nietzsche', sub: 'Siglo XIX · La filosofía de la sospecha',
  img: 'nietzsche', marca: 'sospecha',
  explica: `
<p>Paul Ricoeur llamó a <b>Marx, Nietzsche y Freud</b> los <span class="mk">maestros de la sospecha</span>. Descartes dudaba de las cosas, pero no de la conciencia. Ellos dudan de la conciencia misma: lo que creemos pensar libremente esconde otra cosa: <b>intereses económicos</b> (Marx), <b>voluntad de poder</b> y resentimiento (Nietzsche) o <b>deseos inconscientes</b> (Freud). La filosofía se vuelve un arte de <b>interpretar</b> (hermenéutica).</p>
${personas([
  ['marx', 'Karl Marx', '1818-1883', 'Materialismo histórico y crítica del capitalismo.'],
  ['nietzsche', 'Friedrich Nietzsche', '1844-1900', '«Dios ha muerto».'],
  ['freud', 'Sigmund Freud', '1856-1939', 'El inconsciente.']
])}

<h2><span class="n">1</span>Marx: contexto</h2>
${ficha('marx', 'Karl Marx', 'Tréveris (Alemania), 1818 - Londres, 1883', 'Doctor en filosofía, periodista expulsado de varios países por sus ideas. Con Engels escribió el Manifiesto comunista (1848). Vivió en la pobreza en Londres escribiendo El capital (1867). Influido por Hegel, Feuerbach, los socialistas utópicos y la economía inglesa.', 'Los filósofos no han hecho más que interpretar el mundo; de lo que se trata es de transformarlo')}
<p>La <b>Revolución industrial</b> crea una nueva clase, el <b>proletariado</b>: jornadas de 14 horas, trabajo infantil, barrios miserables. Marx quiere entender por qué y cómo cambiarlo.</p>

<h2><span class="n">2</span>Marx: la alienación</h2>
<p>El ser humano se realiza <b>trabajando</b>: transformando la naturaleza se transforma a sí mismo. Pero en el capitalismo el trabajo lo <span class="cir">aliena</span> (le hace ajeno a sí mismo):</p>
<ul>
<li>El obrero no es dueño del <b>producto</b>: pertenece al capitalista.</li>
<li>No controla la <b>actividad</b>: es un trabajo forzado, mecánico.</li>
<li>Pierde su <b>esencia humana</b> (creatividad) y se enfrenta a los <b>demás</b> como competidores.</li>
<li>El capitalista se apropia de la <b>plusvalía</b>: el valor que produce el obrero por encima de lo que cobra.</li>
</ul>
<p>Hay también alienación religiosa (la religión es «<b>el opio del pueblo</b>»: consuelo que impide rebelarse), política (el Estado sirve a la clase dominante) e ideológica.</p>

<h2><span class="n">3</span>Marx: el materialismo histórico</h2>
${figEdificio}
<p>La <b>ideología</b> son las ideas de la clase dominante presentadas como verdades universales. «La historia de todas las sociedades hasta hoy es la historia de la <span class="mk">lucha de clases</span>»: esclavos y amos, siervos y señores, proletarios y burgueses. El capitalismo caerá por sus contradicciones: revolución proletaria → <b>dictadura del proletariado</b> → <b>sociedad comunista</b> sin clases, sin propiedad privada de los medios de producción y sin Estado.</p>

<h2><span class="n">4</span>Nietzsche: la crítica de la cultura occidental</h2>
${ficha('nietzsche', 'Friedrich Nietzsche', 'Röcken (Prusia), 1844 - Weimar, 1900', 'Hijo de un pastor protestante, catedrático de filología a los 24 años. Enfermo, dejó la universidad y vivió errante por Suiza e Italia escribiendo con un estilo poético y de aforismos. En 1889 perdió la razón. Obras: El nacimiento de la tragedia, La gaya ciencia, Así habló Zaratustra, Más allá del bien y del mal, Genealogía de la moral, Crepúsculo de los ídolos.', 'Hay que tener un caos dentro de sí para dar a luz una estrella danzarina')}
<p>Nietzsche filosofa «<b>a martillazos</b>»: quiere demoler los ídolos de Occidente, que desde Sócrates y Platón y después con el cristianismo ha negado la vida. Es la <span class="mk3">decadencia</span> (nihilismo) de nuestra cultura.</p>
${figApolo}
<div class="vs">
<div><h4>Crítica de la metafísica</h4><p>Platón inventó un «mundo verdadero» (las Ideas, el cielo) para despreciar el único que hay, el de los sentidos y el devenir. Los conceptos son metáforas fijadas; la razón «momifica» la vida.</p></div>
<div><h4>Crítica de la moral</h4><p><b>Genealogía de la moral</b>: la moral de los <b>señores</b> (bueno = noble, fuerte, vital) fue invertida por la de los <b>esclavos</b> (bueno = humilde, débil), nacida del <b>resentimiento</b>. El cristianismo es «platonismo para el pueblo»: una moral antinatural, de rebaño.</p></div>
</div>
<div class="box doc">«La moral misma — ¿cómo?, ¿no sería la moral una «voluntad de negación de la vida», un instinto secreto de aniquilación, un principio de ruina, de empequeñecimiento, de calumnia, un comienzo del final?»<cite>Nietzsche, El nacimiento de la tragedia, «Ensayo de autocrítica» (PAU julio 2025)</cite></div>

<h2><span class="n">5</span>Nietzsche: la muerte de Dios y el superhombre</h2>
<p>«<b>Dios ha muerto</b>, y nosotros lo hemos matado» (La gaya ciencia): la cultura moderna ya no cree de verdad en los valores absolutos. Eso provoca el <b>nihilismo</b>: el vacío de sentido. Puede ser <b>pasivo</b> (desesperación) o <b>activo</b>: una oportunidad para la <span class="cir">transmutación de los valores</span>.</p>
${figTrans}
<ul>
<li><b>Superhombre</b> (Übermensch): quien crea sus propios valores, fiel a la tierra, que dice sí a la vida.</li>
<li><b>Voluntad de poder</b>: la vida es impulso de crecer, de superarse; todo lo que existe es voluntad de poder.</li>
<li><b>Eterno retorno</b>: vivir de tal modo que quieras repetir tu vida infinitas veces.</li>
<li><b>Perspectivismo</b>: «no hay hechos, solo interpretaciones».</li>
</ul>
`,
  esquema: `
<div class="blk"><h4>Maestros de la sospecha <small>s. XIX</small></h4>${caras([['marx', 'Marx'], ['nietzsche', 'Nietzsche'], ['freud', 'Freud']])}<ul><li>Ricoeur: dudar de la conciencia; interpretar (hermenéutica)</li></ul></div>
<div class="row">
<div class="blk"><h4>Marx</h4><ul><li>Revolución industrial · proletariado</li><li><b>Alienación</b>: producto, actividad, esencia, otros · plusvalía</li><li>Religión = opio del pueblo</li><li><b>Infraestructura / superestructura</b> · ideología</li><li><b>Lucha de clases</b> → revolución → comunismo</li></ul></div>
<div class="blk"><h4>Nietzsche</h4><ul><li>Apolíneo vs <b>dionisíaco</b></li><li>Crítica de metafísica, moral (señores/esclavos, resentimiento) y cristianismo</li><li><b>Muerte de Dios</b> · nihilismo</li><li>Camello, león, niño → <b>superhombre</b></li><li>Voluntad de poder · eterno retorno · perspectivismo</li></ul></div>
</div>`,
  contexto: 'Filosofía de la sospecha (Ricoeur): Marx, Nietzsche y Freud; duda sobre la conciencia, hermenéutica. Marx: contexto de la Revolución industrial, Hegel y Feuerbach, Manifiesto comunista, El capital; trabajo como esencia humana, alienación (económica, religiosa, política), plusvalía, ideología; materialismo histórico (infraestructura: fuerzas productivas y relaciones de producción; superestructura), lucha de clases, revolución, dictadura del proletariado, sociedad comunista; tesis XI sobre Feuerbach. Nietzsche: decadencia de la cultura occidental, apolíneo y dionisíaco (El nacimiento de la tragedia), crítica de la metafísica platónica, de la razón y del lenguaje, crítica de la moral (señores y esclavos, resentimiento, Genealogía de la moral), crítica del cristianismo como negación de la vida, muerte de Dios, nihilismo pasivo y activo, transmutación de los valores, tres transformaciones, superhombre, voluntad de poder, eterno retorno, perspectivismo. Freud: inconsciente. Decadencia y disolución de la filosofía occidental.',
  test: [
    { q: '¿Quiénes son los «maestros de la sospecha» según Ricoeur?', o: ['Platón, Aristóteles y Kant', 'Marx, Nietzsche y Freud', 'Descartes, Hume y Locke', 'Sartre, Beauvoir y Camus'], a: 1, e: 'Dudan de la conciencia.' },
    { q: '¿Qué es la alienación para Marx?', o: ['Una enfermedad mental', 'La pérdida de la esencia humana en el trabajo explotado', 'La religión cristiana', 'Un tipo de Estado'], a: 1, e: 'El obrero no se realiza en su trabajo.' },
    { q: '¿Qué es la plusvalía?', o: ['El salario', 'El valor que produce el obrero por encima de lo que cobra y se queda el capitalista', 'Un impuesto', 'Una mercancía'], a: 1, e: 'Base de la explotación.' },
    { q: '¿Qué forma parte de la infraestructura?', o: ['La religión', 'Las fuerzas productivas y las relaciones de producción', 'El derecho', 'La filosofía'], a: 1, e: 'La base económica.' },
    { q: '¿Qué es la ideología para Marx?', o: ['Una ciencia', 'Las ideas de la clase dominante presentadas como universales', 'La filosofía de Hegel', 'El programa del partido'], a: 1, e: 'Justifica la dominación.' },
    { q: '«La religión es el opio del pueblo» significa…', o: ['Que la religión es buena', 'Que consuela y adormece, impidiendo la rebelión', 'Que hay que prohibir el opio', 'Que el pueblo es religioso'], a: 1, e: 'Alienación religiosa.' },
    { q: 'Según Marx, ¿cuál es el motor de la historia?', o: ['Las ideas', 'La lucha de clases', 'Dios', 'Los grandes hombres'], a: 1, e: 'Manifiesto comunista.' },
    { q: '¿Qué dice la tesis XI sobre Feuerbach?', o: ['Que hay que interpretar el mundo', 'Que de lo que se trata es de transformarlo', 'Que Dios ha muerto', 'Que todo fluye'], a: 1, e: 'Filosofía de la praxis.' },
    { q: '¿Qué representa lo dionisíaco en Nietzsche?', o: ['El orden y la razón', 'La vida, el instinto, la pasión', 'El cristianismo', 'La ciencia'], a: 1, e: 'Frente a lo apolíneo.' },
    { q: '¿A quién culpa Nietzsche de empezar la decadencia de Occidente?', o: ['A Kant', 'A Sócrates y Platón', 'A Darwin', 'A Marx'], a: 1, e: 'Por imponer la razón contra la vida.' },
    { q: '¿Qué es la moral de esclavos?', o: ['La de los guerreros', 'La que nace del resentimiento de los débiles y valora la humildad', 'La de Aristóteles', 'La moral del superhombre'], a: 1, e: 'Genealogía de la moral.' },
    { q: '¿Qué significa «Dios ha muerto»?', o: ['Que Nietzsche mató a alguien', 'Que la cultura ya no cree en valores absolutos y eso trae el nihilismo', 'Que nunca existió Jesús', 'Una noticia'], a: 1, e: 'La gaya ciencia.' },
    { q: '¿Qué simboliza el niño en las tres transformaciones?', o: ['La obediencia', 'La destrucción', 'La creación de valores nuevos e inocencia', 'La ignorancia'], a: 2, e: 'Camello, león, niño.' },
    { q: '¿Qué es el superhombre?', o: ['Un hombre más fuerte físicamente', 'Quien crea sus propios valores y dice sí a la vida', 'Un dictador', 'Un santo'], a: 1, e: 'Übermensch.' },
    { q: '¿Qué afirma el perspectivismo?', o: ['Que hay una verdad absoluta', 'Que no hay hechos, solo interpretaciones', 'Que la vista nos engaña', 'Que hay que pintar con perspectiva'], a: 1, e: 'Todo conocimiento es interpretación.' },
    { q: 'Según Nietzsche (PAU 2025), ¿qué es la moral cristiana?', o: ['Una afirmación de la vida', 'Una voluntad de negación de la vida', 'Un instinto de poder sano', 'La moral de los señores'], a: 1, e: 'Signo de cansancio y enfermedad.' }
  ],
  pau: [
    window.pauFil({
      corto: 'Junio 2026 · Ricoeur', fuente: 'PAU Junio 2026 (texto) · conceptos y redacción de junio 2025 · Historia de la Filosofía',
      texto: 'El filósofo formado en la escuela de Descartes sabe que las cosas son dudosas, que no son tales como aparecen; pero no duda de que la conciencia sea tal como se aparece a sí misma; en ella, sentido y conciencia del sentido coinciden; desde Marx, Nietzsche y Freud, lo dudamos. Después de la duda sobre la cosa, entramos en la duda sobre la conciencia. Pero estos tres maestros de la sospecha no son tres maestros de escepticismo; son seguramente tres grandes "destructores" y, sin embargo, ni siquiera esto debe extraviarnos; (…). Es más allá de la "destrucción" donde se plantea la cuestión de saber lo que todavía significan pensamiento, razón e incluso fe. Ahora bien, los tres despejan el horizonte para una palabra más auténtica, para un nuevo reinado de la Verdad, no sólo por medio de una crítica "destructora" sino mediante la invención de un arte de interpretar. (…) A partir de ellos, la comprensión es una hermenéutica: buscar el sentido, en lo sucesivo, ya no es deletrear la conciencia del sentido, sino descifrar sus expresiones.',
      cita: 'Paul Ricoeur, Freud: una interpretación de la cultura (trad. Armando Suárez, Siglo XXI Editores, 1970)',
      tema: 'la filosofía de la sospecha: la duda sobre la conciencia que inauguran Marx, Nietzsche y Freud.',
      tesis: 'Marx, Nietzsche y Freud, a diferencia de Descartes (que dudaba de las cosas pero no de la conciencia), sospechan de la propia conciencia; no son escépticos sino «destructores» que abren paso a una palabra más auténtica, porque inventan un arte de interpretar: comprender pasa a ser descifrar las expresiones de la conciencia (hermenéutica).',
      contexto: 'siglo XIX: Revolución industrial, crisis de la religión, ciencia positiva, Darwin; Marx (ideología, superestructura, alienación), Nietzsche (genealogía, crítica de la moral y de la razón, muerte de Dios), Freud (inconsciente); relacionar con Descartes (cogito como conciencia transparente), con la Ilustración y Kant, y con el siglo XX (Escuela de Fráncfort, hermenéutica, posmodernidad).',
      conceptos: [['Filosofía de la sospecha', 'expresión de Ricoeur para Marx, Nietzsche y Freud, que desconfían de la conciencia y muestran que oculta intereses económicos, voluntad de poder o deseos inconscientes; la filosofía se convierte en interpretación.'], ['Alienación en Marx', 'situación en que el trabajador pierde su esencia humana porque no le pertenecen ni el producto ni la actividad de su trabajo; también religiosa y política.'], ['Superhombre en Nietzsche', 'ideal humano que supera el nihilismo creando sus propios valores, fiel a la tierra, que acepta el eterno retorno.'], ['Racionalismo', 'la razón como fuente del conocimiento verdadero, ideas innatas.']],
      redaccion: 'La filosofía de la sospecha (PAU junio 2025)',
      redGuia: 'concepto de sospecha (Ricoeur) y contexto; Marx (alienación, materialismo histórico, ideología, lucha de clases); Nietzsche (crítica de la metafísica, de la moral y del cristianismo, muerte de Dios, nihilismo, superhombre, voluntad de poder, perspectivismo); Freud (inconsciente); balance: crisis de la razón moderna.',
      actual: 'A partir de lo expuesto, y si lo considera necesario ayudándose de su conocimiento de la Historia de la filosofía, ¿considera que la reflexión filosófica entendida como sospecha es necesaria en la sociedad actual? ¿Por qué?'
    }),
    window.pauFil({
      corto: 'Julio 2025 (DANA) · Nietzsche', fuente: 'PAU Julio 2025 (DANA, texto) · redacción de julio 2026 · Historia de la Filosofía',
      texto: 'El cristianismo fue desde el inicio, de manera esencial y fundamental, asco y hastío de la vida respecto a la vida, los cuales, con la creencia en una vida «distinta» o «mejor», sólo conseguían disfrazarse, sólo conseguían ocultarse, sólo conseguían engalanarse. El odio al «mundo», la maldición de los afectos, el miedo a la belleza y a la sensualidad, un más allá inventado para calumniar mejor el más acá, en el fondo un deseo ardiente de adentrarse en la nada, en el final, en el descanso, hasta llegar al «sábado de los sábados» — todo esto, así como la voluntad incondicional del cristianismo de admitir sólo valores morales, me pareció siempre la forma más peligrosa y siniestra de todas las formas posibles de una «voluntad de ocaso», me pareció, cuando menos, un signo de muy grave enfermedad, de muy profundos cansancio, desaliento, agotamiento, empobrecimiento de la vida, — pues ante la moral (especialmente ante la moral cristiana, es decir, ante la moral incondicional) la vida tiene que estar equivocada de manera constante e inevitable, porque la vida es algo esencialmente amoral, — la vida, finalmente, oprimida bajo el peso del desprecio y del eterno no, ha de sentirse como indigna de ser apetecida, como no-válida en sí. La moral misma — ¿cómo?, ¿no sería la moral una «voluntad de negación de la vida», un instinto secreto de aniquilación, un principio de ruina, de empequeñecimiento, de calumnia, un comienzo del final? ¿Y, en consecuencia, el peligro de los peligros?...',
      cita: 'Friedrich Nietzsche, El nacimiento de la tragedia, «Ensayo de autocrítica» (trad. Joan B. Llinares), Obras Completas vol. I, Madrid, Tecnos, 2011, p. 333',
      tema: 'la crítica nietzscheana al cristianismo y a la moral como negación de la vida.',
      tesis: 'el cristianismo y su moral incondicional son una «voluntad de ocaso», síntoma de enfermedad y agotamiento vital: inventan un más allá para calumniar el más acá, condenan los afectos y la sensualidad y declaran equivocada la vida, que es esencialmente amoral; la moral sería así un instinto de aniquilación, el peligro de los peligros.',
      contexto: 'Europa del s. XIX, crisis de los valores, ciencia y secularización; Nietzsche: apolíneo y dionisíaco, crítica a Sócrates y Platón (mundo verdadero), genealogía de la moral (señores y esclavos, resentimiento), muerte de Dios y nihilismo, transmutación de valores, superhombre; relacionar con Platón y el cristianismo (Agustín), con Marx (religión como opio) y con Freud, y con el existencialismo del s. XX.',
      conceptos: [['Filosofía de la sospecha', 'Marx, Nietzsche y Freud desconfían de la conciencia.'], ['Nihilismo en Nietzsche', 'pérdida de los valores supremos tras la muerte de Dios; pasivo (desesperación) o activo (oportunidad de crear nuevos valores).'], ['Alma en Platón', 'principio inmortal y racional, tripartito.'], ['Ilustración', 'sapere aude: la razón emancipa.']],
      redaccion: 'Decadencia y disolución de la filosofía occidental (PAU julio 2026)',
      redGuia: 'Nietzsche como crítico de la tradición: decadencia desde Sócrates y Platón (apolíneo contra dionisíaco), crítica de la metafísica, de la razón y del lenguaje, del cristianismo y de la moral; muerte de Dios y nihilismo; propuesta: transmutación de valores, superhombre, voluntad de poder, eterno retorno; relación con Marx y Freud y con el pensamiento del s. XX.',
      actual: 'A partir de lo expuesto, y si lo considera necesario ayudándose de su conocimiento de la Historia de la filosofía, ¿considera que en la sociedad actual la crisis filosófica continúa? ¿En qué sentido?'
    })
  ]
};
window.TEMAS.push(T);
})();
