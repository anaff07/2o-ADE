/* Historia de la Filosofía · Racionalismo y empirismo: Descartes y Hume. PAU julio 2025 (texto) y 2025-2026 (conceptos). */
(() => {
/* racionalismo frente a empirismo */
const figVs = `<figure><svg viewBox="0 0 680 250" role="img" aria-label="Racionalismo frente a empirismo">
  <rect x="10" y="10" width="320" height="230" rx="18" fill="#e4ecf3"/><rect x="350" y="10" width="320" height="230" rx="18" fill="#efe9df"/>
  <text x="170" y="42" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="18" fill="#2f5fa8">RACIONALISMO</text>
  <text x="510" y="42" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="18" fill="#8a6a3a">EMPIRISMO</text>
  ${[['Origen del conocimiento', 'la razón', 'la experiencia (sentidos)'], ['Ideas', 'hay ideas innatas', 'mente = «tabla rasa»'], ['Modelo', 'las matemáticas (deducción)', 'las ciencias experimentales (inducción)'], ['Alcance', 'metafísica posible: Dios, alma, mundo', 'límites: escepticismo sobre la metafísica'], ['Autores', 'Descartes, Spinoza, Leibniz', 'Locke, Berkeley, Hume']].map(([t, a, b], i) => `<text x="340" y="${76 + i * 36}" text-anchor="middle" font-family="Inter" font-size="10.5" fill="var(--mute)">${t}</text><text x="170" y="${92 + i * 36}" text-anchor="middle" font-family="Inter" font-weight="600" font-size="13" fill="currentColor">${a}</text><text x="510" y="${92 + i * 36}" text-anchor="middle" font-family="Inter" font-weight="600" font-size="13" fill="currentColor">${b}</text>`).join('')}
</svg><figcaption>Los dos grandes enfoques del siglo XVII-XVIII sobre el problema del conocimiento. Kant intentará superarlos.</figcaption></figure>`;

/* la duda metódica en escalera */
const figDuda = `<figure><svg viewBox="0 0 680 220" role="img" aria-label="Los niveles de la duda metódica">
  ${[['Los sentidos', 'a veces nos engañan', '#b8b2a6'], ['El sueño', 'no distingo vigilia y sueño', '#8f8a80'], ['El genio maligno', 'podría engañarme incluso en matemáticas', '#5f5a52'], ['«Pienso, luego existo»', 'primera verdad indudable', '#2f5fa8']].map(([t, d, c], i) => `<rect x="${20 + i * 165}" y="${160 - i * 40}" width="155" height="${50 + i * 40}" rx="12" fill="${c}"/><text x="${97 + i * 165}" y="${182 - i * 40}" text-anchor="middle" font-family="Inter Tight" font-weight="700" font-size="13" fill="#fff">${t}</text><foreignObject x="${28 + i * 165}" y="${190 - i * 40}" width="140" height="40"><div xmlns="http://www.w3.org/1999/xhtml" style="font:11px/1.3 Inter,sans-serif;color:#fff;text-align:center">${d}</div></foreignObject>`).join('')}
  <text x="20" y="30" font-family="Caveat" font-size="22" fill="var(--gold)">dudar de todo para encontrar algo indudable</text>
</svg><figcaption>La duda cartesiana es metódica (un instrumento), universal y provisional, no escéptica.</figcaption></figure>`;

const T = {
  asig: 'hfil', id: 'hfil-moderna', titulo: 'Racionalismo y empirismo', sub: 'Siglos XVII-XVIII · Descartes y Hume',
  img: 'descartes', marca: 'cogito',
  explica: `
<p>La revolución científica (Copérnico, Galileo, Kepler, Newton) derrumba la física de Aristóteles y la autoridad de la tradición. La filosofía moderna se pregunta: <b>¿qué podemos conocer y cómo?</b> El protagonista ya no es Dios ni el mundo, sino el <span class="mk">sujeto que conoce</span>. Hay dos respuestas: el <b>racionalismo</b> y el <b>empirismo</b>.</p>
${personas([
  ['descartes', 'René Descartes', '1596-1650', 'Padre de la filosofía moderna.'],
  ['locke', 'John Locke', '1632-1704', 'Empirista; padre del liberalismo.'],
  ['hume', 'David Hume', '1711-1776', 'Empirismo radical y escepticismo.']
])}
${figVs}

<h2><span class="n">1</span>Descartes: el método</h2>
${ficha('descartes', 'René Descartes', 'La Haye (Francia), 1596 - Estocolmo, 1650', 'Estudió con los jesuitas en La Flèche y salió decepcionado: todo lo aprendido le parecía dudoso salvo las matemáticas. Soldado, viajero, matemático (geometría analítica) y físico. Obras: Discurso del método (1637), Meditaciones metafísicas (1641).', 'Pienso, luego existo')}
<p>Si las matemáticas son seguras es por su método. Descartes busca un <span class="cir">método</span> universal para toda la ciencia, basado en la <b>intuición</b> (captar ideas claras y distintas) y la <b>deducción</b>. Cuatro reglas:</p>
<div class="tbl"><table><tbody>
<tr><td><b>1. Evidencia</b></td><td>No admitir nada como verdadero que no sea <b>claro y distinto</b>.</td></tr>
<tr><td><b>2. Análisis</b></td><td>Dividir cada dificultad en sus partes más simples.</td></tr>
<tr><td><b>3. Síntesis</b></td><td>Ordenar los pensamientos de lo simple a lo complejo.</td></tr>
<tr><td><b>4. Enumeración</b></td><td>Revisar todo para no omitir nada.</td></tr>
</tbody></table></div>

<h2><span class="n">2</span>La duda y el cogito</h2>
${figDuda}
<div class="box doc">«Pero, inmediatamente después, advertí que, mientras quería de ese modo pensar que todo era falso, era preciso necesariamente que yo, que lo pensaba, fuese alguna cosa. Y dándome cuenta de que esta verdad: «yo pienso, luego soy», era tan firme y tan segura que las más extravagantes suposiciones de los escépticos no eran capaces de hacerla tambalear, juzgué que podía admitirla, sin escrúpulo, como el primer principio de la filosofía que buscaba.»<cite>Discurso del método, IV (PAU julio 2025)</cite></div>
<p>El <b>cogito</b> es el modelo de verdad (criterio de claridad y distinción) y revela que soy una <b>cosa que piensa</b> (res cogitans).</p>

<h2><span class="n">3</span>Las tres sustancias</h2>
<p>Desde el cogito, Descartes reconstruye la realidad. Entre las ideas de mi mente distingue <b>adventicias</b> (vienen de fuera), <b>facticias</b> (las invento) e <span class="mk">innatas</span> (nacen con la razón: Dios, pensamiento, extensión).</p>
<div class="vs">
<div><h4>Res cogitans</h4><p>El alma o mente: su esencia es <b>pensar</b>. Libre.</p></div>
<div><h4>Res infinita (Dios)</h4><p>Tengo la idea de un ser infinito y perfecto que no puedo haber causado yo, finito: Dios existe. Y como es bueno, <b>no me engaña</b>: garantiza que lo claro y distinto es verdad (y supera al genio maligno).</p></div>
<div><h4>Res extensa</h4><p>El mundo material: su esencia es la <b>extensión</b> (largo, ancho, profundo). Funciona como una <b>máquina</b>: <b>mecanicismo</b>. Los animales son autómatas.</p></div>
</div>
<p><b>Dualismo antropológico</b>: el ser humano es alma (pensante, libre) y cuerpo (máquina). ¿Cómo se comunican? Por la <b>glándula pineal</b>, una solución que nadie aceptó.</p>

<h2><span class="n">4</span>El empirismo: Locke</h2>
<p><b>Locke</b> niega las ideas innatas: la mente al nacer es una <span class="cir">tabla rasa</span>, y todas las ideas proceden de la experiencia, externa (sensación) o interna (reflexión). Hay ideas simples y compuestas. Su teoría política (contrato, derechos naturales, división de poderes) se ve en el tema de la Ilustración.</p>

<h2><span class="n">5</span>Hume: el empirismo llevado al extremo</h2>
${ficha('hume', 'David Hume', 'Edimburgo, 1711-1776', 'Escocés, historiador y ensayista, de carácter amable. Su Tratado de la naturaleza humana (1739) «nació muerto de la imprenta», pero luego despertó a Kant de su «sueño dogmático». Nunca obtuvo una cátedra por sospechas de ateísmo.')}
<div class="vs">
<div><h4>Impresiones e ideas</h4><p>Todo contenido mental es una <b>percepción</b>: <b>impresiones</b> (vivas, directas: ver rojo) o <b>ideas</b> (copias débiles). <b>Principio de copia</b>: toda idea legítima procede de una impresión. Si no la encontramos, la idea no tiene sentido.</p></div>
<div><h4>Dos tipos de conocimiento</h4><p><b>Relaciones de ideas</b> (matemáticas: necesarias, a priori, no dicen nada del mundo) y <b>cuestiones de hecho</b> (sobre el mundo: contingentes, por experiencia, solo probables).</p></div>
</div>
<h3>La crítica de la causalidad</h3>
<p>Vemos que una bola golpea a otra y la segunda se mueve. ¿Tenemos impresión de una «conexión necesaria»? No: solo de <b>sucesión</b> y <b>contigüidad</b>. Esperamos que se repita por <span class="mk">costumbre o hábito</span>, no por razón. Por tanto, el conocimiento del futuro (que mañana salga el sol) es solo <b>probable</b>: es el problema de la inducción.</p>
<h3>Las consecuencias: escepticismo moderado</h3>
<ul>
<li><b>Mundo exterior</b>: no tenemos impresión de que exista fuera de nuestras percepciones; creemos en él por hábito.</li>
<li><b>Yo</b>: no hay impresión del yo, solo un «haz de percepciones».</li>
<li><b>Dios</b>: no hay impresión de él; la metafísica es ilusión. «Arrojadla a las llamas».</li>
<li><b>Ética emotivista</b>: la moral se basa en el <b>sentimiento</b> (simpatía), no en la razón, que es «esclava de las pasiones». No se puede pasar del «es» al «debe» (falacia naturalista).</li>
</ul>
`,
  esquema: `
<div class="blk"><h4>Filosofía moderna <small>s. XVII-XVIII</small></h4>${caras([['descartes', 'Descartes'], ['locke', 'Locke'], ['hume', 'Hume']])}<ul><li>Revolución científica · el sujeto que conoce</li><li><b>Racionalismo</b> (razón, ideas innatas, deducción) vs <b>empirismo</b> (experiencia, tabla rasa, inducción)</li></ul></div>
<div class="row">
<div class="blk"><h4>Descartes</h4><ul><li><b>Método</b>: evidencia, análisis, síntesis, enumeración</li><li><b>Duda</b>: sentidos, sueño, genio maligno</li><li><b>Cogito</b>: res cogitans · criterio claro y distinto</li><li>Ideas innatas · Dios garantía</li><li>3 sustancias · dualismo · mecanicismo</li></ul></div>
<div class="blk"><h4>Hume</h4><ul><li>Impresiones e <b>ideas</b> · principio de copia</li><li>Relaciones de ideas / cuestiones de hecho</li><li><b>Causalidad = hábito</b></li><li>Crítica del yo, mundo y Dios</li><li>Ética emotivista · es/debe</li></ul></div>
</div>`,
  contexto: 'Racionalismo y empirismo. Revolución científica, problema del conocimiento, giro hacia el sujeto. Racionalismo (Descartes, Spinoza, Leibniz): razón, ideas innatas, modelo matemático, deducción. Empirismo (Locke, Berkeley, Hume): experiencia, tabla rasa, inducción. Descartes: Discurso del método, reglas del método (evidencia, análisis, síntesis, enumeración), intuición y deducción, duda metódica (sentidos, sueño, genio maligno), cogito como primera verdad y criterio de claridad y distinción, ideas adventicias, facticias e innatas, Dios como garantía de verdad, res cogitans, res extensa, res infinita, dualismo, mecanicismo, glándula pineal. Locke: tabla rasa, sensación y reflexión. Hume: impresiones e ideas, principio de copia, relaciones de ideas y cuestiones de hecho, crítica de la causalidad (costumbre, hábito), problema de la inducción, crítica de la sustancia, del yo y de Dios, escepticismo moderado, emotivismo moral, razón esclava de las pasiones, falacia naturalista.',
  test: [
    { q: '¿Cuál es el problema central de la filosofía moderna?', o: ['La relación razón-fe', 'El conocimiento: qué y cómo podemos conocer', 'El arjé', 'La mejor polis'], a: 1, e: 'El sujeto que conoce.' },
    { q: '¿Qué defiende el racionalismo?', o: ['Que todo conocimiento viene de los sentidos', 'Que la razón es la fuente del conocimiento y hay ideas innatas', 'Que no se puede conocer nada', 'Que la fe es superior'], a: 1, e: 'Descartes, Spinoza, Leibniz.' },
    { q: '¿Qué ciencia es el modelo de Descartes?', o: ['La biología', 'Las matemáticas', 'La historia', 'La teología'], a: 1, e: 'Por su certeza y su método deductivo.' },
    { q: '¿Cuál es la primera regla del método cartesiano?', o: ['Análisis', 'Evidencia: aceptar solo lo claro y distinto', 'Síntesis', 'Enumeración'], a: 1, e: 'Las otras: análisis, síntesis, enumeración.' },
    { q: '¿Cuál es el motivo de duda más radical?', o: ['Los sentidos', 'El sueño', 'El genio maligno', 'La fe'], a: 2, e: 'Podría engañarme incluso en matemáticas.' },
    { q: '¿Qué tipo de duda es la de Descartes?', o: ['Escéptica y definitiva', 'Metódica y provisional', 'Religiosa', 'Política'], a: 1, e: 'Un medio para llegar a la certeza.' },
    { q: '¿Qué garantiza que lo claro y distinto es verdadero?', o: ['Los sentidos', 'Dios, que no engaña', 'La costumbre', 'La Iglesia'], a: 1, e: 'Res infinita, bondadosa.' },
    { q: '¿Cuál es la esencia de la res extensa?', o: ['El pensamiento', 'La extensión', 'El movimiento', 'La forma'], a: 1, e: 'El mundo material como máquina.' },
    { q: '¿Qué son las ideas innatas?', o: ['Las que vienen de fuera', 'Las que inventamos', 'Las que nacen con la razón (Dios, pensamiento, extensión)', 'Los recuerdos'], a: 2, e: 'Frente a adventicias y facticias.' },
    { q: '¿Qué significa que la mente es una «tabla rasa»?', o: ['Que no tiene ideas innatas: todo viene de la experiencia', 'Que está vacía de sentimientos', 'Que es inmortal', 'Que no existe'], a: 0, e: 'Locke.' },
    { q: 'Para Hume, ¿qué son las impresiones?', o: ['Copias débiles de las ideas', 'Percepciones vivas y directas', 'Ideas innatas', 'Juicios morales'], a: 1, e: 'Las ideas son copias de ellas.' },
    { q: '¿Qué tipo de conocimiento son las matemáticas para Hume?', o: ['Cuestiones de hecho', 'Relaciones de ideas', 'Creencias', 'Sentimientos'], a: 1, e: 'Necesarias, pero no hablan del mundo.' },
    { q: '¿En qué se basa nuestra idea de causalidad según Hume?', o: ['En la razón', 'En la costumbre o hábito', 'En Dios', 'En las ideas innatas'], a: 1, e: 'Solo vemos sucesión y contigüidad.' },
    { q: '¿Qué es el yo para Hume?', o: ['Una sustancia pensante', 'Un haz de percepciones', 'Un alma inmortal', 'Una Idea'], a: 1, e: 'No hay impresión del yo.' },
    { q: 'Según Hume, ¿en qué se basa la moral?', o: ['En la razón', 'En el sentimiento', 'En Dios', 'En la ley'], a: 1, e: 'La razón es esclava de las pasiones.' },
    { q: '¿Qué filósofo despertó a Kant de su «sueño dogmático»?', o: ['Descartes', 'Hume', 'Locke', 'Leibniz'], a: 1, e: 'Por su crítica de la causalidad.' }
  ],
  pau: [window.pauFil({
    corto: 'Julio 2025 · Descartes', fuente: 'PAU Julio 2025 (texto) · conceptos de 2025-2026 · Historia de la Filosofía',
    texto: 'Hacía mucho tiempo que había advertido que, respecto de las costumbres, es necesario algunas veces seguir opiniones que se saben muy inciertas, como si fueran indudables, tal como ha sido dicho en la parte anterior; pero, como por entonces quería dedicarme solamente a la búsqueda de la verdad, pensé que era preciso que hiciese todo lo contrario y que rechazase como absolutamente falso todo aquello en que pudiese imaginar la menor duda, a fin de ver si no quedaría, después de esto, algo en mi creencia que fuese enteramente indudable. Así, puesto que nuestros sentidos nos engañan algunas veces, quise suponer que no había cosa alguna tal como nos la hacen imaginar. Y puesto que hay hombres que se equivocan al razonar, incluso en lo tocante a los más simples asuntos de geometría, e incurren en paralogismos, juzgando que yo estaba sujeto a equivocarme, tanto como cualquier otro, rechacé como falsas todas las razones que había admitido con anterioridad como demostrativas. Y en fin, considerando que todos los pensamientos que tenemos estando despiertos se nos pueden también aparecer cuando dormimos, sin que haya ninguno entonces que sea verdadero, resolví fingir que todas las cosas que en cualquier momento habían entrado en mi espíritu no eran más verdaderas que las ilusiones de mis sueños.<br>Pero, inmediatamente después, advertí que, mientras quería de ese modo pensar que todo era falso, era preciso necesariamente que yo, que lo pensaba, fuese alguna cosa. Y dándome cuenta de que esta verdad: «yo pienso, luego soy», era tan firme y tan segura que las más extravagantes suposiciones de los escépticos no eran capaces de hacerla tambalear, juzgué que podía admitirla, sin escrúpulo, como el primer principio de la filosofía que buscaba.',
    cita: 'R. Descartes, Discurso del método, IV (trad. M. Guerra Muedra)',
    tema: 'la búsqueda de una primera verdad absolutamente cierta mediante la duda metódica (el fundamento del conocimiento).',
    tesis: '«pienso, luego soy» es una verdad indudable y el primer principio de la filosofía; se llega a ella dudando de todo lo que admita la menor duda (sentidos, razonamientos, vigilia y sueño), porque el acto mismo de dudar exige un yo que piensa; se distingue la moral provisional (seguir opiniones inciertas en la vida práctica) de la búsqueda teórica de la verdad.',
    contexto: 'siglo XVII, revolución científica, crisis de la escolástica y escepticismo renacentista (Montaigne); racionalismo (método, ideas innatas, Dios como garantía, tres sustancias); relacionar con Agustín («si me engaño, existo»), con el empirismo de Locke y Hume (crítica de las ideas innatas y del yo como sustancia), con Kant (síntesis) o con los maestros de la sospecha (Ricoeur: duda sobre la conciencia).',
    conceptos: [['Racionalismo en la filosofía moderna', 'corriente de los ss. XVII-XVIII (Descartes, Spinoza, Leibniz) que sitúa en la razón la fuente del conocimiento verdadero, admite ideas innatas y toma como modelo la deducción matemática; confía en una metafísica racional.'], ['Método en Descartes', 'conjunto de reglas para dirigir la razón (evidencia, análisis, síntesis, enumeración), basado en la intuición y la deducción, inspirado en las matemáticas, para alcanzar verdades ciertas en todas las ciencias.'], ['Empirismo', 'corriente (Locke, Berkeley, Hume) para la que todo conocimiento procede de la experiencia; niega las ideas innatas y limita el conocimiento a lo experimentable, con tendencia al escepticismo metafísico.'], ['Filosofía de la sospecha', 'Marx, Nietzsche y Freud: la conciencia no es transparente; hay que interpretar lo que oculta.']],
    redaccion: 'El problema del conocimiento en la filosofía moderna: racionalismo y empirismo (tema tipo PAU de los saberes básicos)',
    redGuia: 'contexto (revolución científica, crisis de la autoridad, giro al sujeto); racionalismo de Descartes (método, duda, cogito, ideas innatas, Dios, sustancias, dualismo); empirismo de Locke y Hume (tabla rasa, impresiones e ideas, crítica de la causalidad, del yo y de Dios, escepticismo); Kant como síntesis.',
    actual: 'A partir de lo expuesto, y si lo considera necesario ayudándose de su conocimiento de la Historia de la filosofía, ¿considera que en la época de internet y la inteligencia artificial sigue siendo necesaria una actitud como la duda cartesiana? ¿Por qué?'
  })]
};
window.TEMAS.push(T);
})();
