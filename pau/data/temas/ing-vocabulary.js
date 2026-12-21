/* Inglés · Vocabulary (tarea de sinónimos y riqueza léxica del writing). */
(() => {
const O = 'En inglés no hay descuento aparte por ortografía; la ortografía y el léxico se valoran en la nota de cada apartado.';

const T = {
  asig: 'ing', id: 'ing-vocabulary', titulo: 'Vocabulary',
  sub: 'Sinónimos, formación de palabras, phrasal verbs y temas frecuentes', marca: 'abc',
  explica: `
<p>El vocabulario puntúa directamente en la <b>tarea 3</b> (sinónimos, 1 punto) y en el <b>writing</b> («variedad, riqueza y precisión léxica», 1 punto de 3). El criterio oficial penaliza <span class="mk">palabras en español o inventadas</span>, confundir categorías gramaticales y abusar de expresiones idiomáticas.</p>

<h2>1. La tarea de sinónimos</h2>
<ul>
<li>Seis palabras subrayadas, cuatro definiciones: <b>sobran dos</b>.</li>
<li>Mira la <b>categoría gramatical</b>: si la definición es un sustantivo (<i>obligation, absence, limits</i>), busca un sustantivo; si es adjetivo (<i>essential, despicable</i>), un adjetivo.</li>
<li>Lee la palabra en su contexto: <i>«a <u>lack</u> of tolerance»</i> → absence.</li>
</ul>
<div class="tbl"><table><thead><tr><th>Palabra del texto (PAU 2026)</th><th>Sinónimo</th><th>Categoría</th></tr></thead><tbody>
<tr><td>vicinity</td><td>neighbourhood, surroundings</td><td>n</td></tr>
<tr><td>device</td><td>gadget, appliance</td><td>n</td></tr>
<tr><td>anecdotal</td><td>circumstantial, based on personal stories</td><td>adj</td></tr>
<tr><td>wretched</td><td>despicable, miserable</td><td>adj</td></tr>
<tr><td>skyrocket</td><td>soar, increase sharply</td><td>v</td></tr>
<tr><td>devour</td><td>consume, eat up</td><td>v</td></tr>
<tr><td>boundaries</td><td>limits</td><td>n</td></tr>
<tr><td>duty</td><td>obligation, responsibility</td><td>n</td></tr>
<tr><td>lack</td><td>absence, shortage</td><td>n</td></tr>
<tr><td>paramount</td><td>essential, crucial, of utmost importance</td><td>adj</td></tr>
<tr><td>prevalent</td><td>widespread, common</td><td>adj</td></tr>
<tr><td>advice</td><td>recommendation, guidance (incontable)</td><td>n</td></tr>
</tbody></table></div>

<h2>2. Formación de palabras</h2>
<div class="tbl"><table><tbody>
<tr><td><b>Sustantivos</b></td><td>-ment (improvement), -ness (loneliness), -tion (addiction), -ity (anxiety), -ance/-ence (dependence), -er/-or (user)</td></tr>
<tr><td><b>Adjetivos</b></td><td>-ful (harmful), -less (useless), -ive (addictive), -able (reliable), -al (digital), -ous (dangerous)</td></tr>
<tr><td><b>Verbos</b></td><td>-ise/-ize (socialise), -en (strengthen), -ify (simplify)</td></tr>
<tr><td><b>Prefijos negativos</b></td><td>un- (unhealthy), in-/im-/il-/ir- (impossible, irresponsible), dis- (disconnect), over- (overuse), under- (underestimate)</td></tr>
</tbody></table></div>

<h2>3. Phrasal verbs frecuentes</h2>
<div class="tbl"><table><tbody>
<tr><td>get in touch (with)</td><td>ponerse en contacto</td><td>keep up with</td><td>mantenerse al día</td></tr>
<tr><td>cut down on</td><td>reducir</td><td>give up</td><td>dejar (un hábito)</td></tr>
<tr><td>look after</td><td>cuidar</td><td>rely on</td><td>depender de</td></tr>
<tr><td>move out</td><td>irse de casa</td><td>build up</td><td>construir, aumentar</td></tr>
<tr><td>find out</td><td>descubrir</td><td>carry out</td><td>llevar a cabo</td></tr>
<tr><td>bring up</td><td>criar / sacar un tema</td><td>deal with</td><td>afrontar</td></tr>
</tbody></table></div>

<h2>4. False friends</h2>
<p><b>actually</b> (en realidad, no «actualmente» = currently) · <b>sensible</b> (sensato; sensible = sensitive) · <b>realise</b> (darse cuenta) · <b>assist</b> (ayudar; asistir = attend) · <b>pretend</b> (fingir) · <b>library</b> (biblioteca) · <b>embarrassed</b> (avergonzado) · <b>career</b> (carrera profesional) · <b>support</b> (apoyar; soportar = stand).</p>

<h2>5. Vocabulario de los temas que más salen</h2>
<div class="row">
<div class="blk"><h4>Technology</h4><ul><li>screen time, social media, addiction</li><li>to scroll, doomscrolling, to go viral</li><li>digital natives, AI, online privacy</li></ul></div>
<div class="blk"><h4>Family &amp; society</h4><ul><li>generation gap, estrangement, bond</li><li>to get on (well) with, to keep in touch</li><li>loneliness, wellbeing, mental health</li></ul></div>
</div>
<div class="row">
<div class="blk"><h4>Environment</h4><ul><li>climate change, carbon footprint</li><li>renewable energy, to recycle, waste</li></ul></div>
<div class="blk"><h4>Education &amp; work</h4><ul><li>to pass / fail an exam, degree, skills</li><li>job market, remote work, burnout</li></ul></div>
</div>
`,
  esquema: `
<div class="row">
<div class="blk"><h4>Sinónimos</h4><ul><li>sobran 2 de 6</li><li>misma categoría gramatical</li><li>leer la frase completa</li></ul></div>
<div class="blk"><h4>Formación</h4><ul><li>-ment, -ness, -tion, -ity</li><li>-ful, -less, -ive, -able</li><li>un-, in-, dis-, over-</li></ul></div>
</div>
<div class="blk"><h4>Para el writing</h4><div class="chips"><span class="chip">nada de español</span><span class="chip">evita very / good / thing</span><span class="chip">phrasal verbs con medida</span><span class="chip">vocabulario del tema</span></div></div>`,
  lab: [
    { tipo: 'marca', fuente: 'Writing de un alumno', q: 'Toca las palabras <b>pobres, mal usadas o en español</b> que restan en «riqueza y precisión léxica».', texto: 'Nowadays, phones are {very very|repetición: «extremely», «incredibly»} important. {Actually|false friend: quería decir «currently» / «nowadays»} my grandparents use them a lot, and it is a {thing|vago: «habit», «issue»} that worries my parents. They should {assist|false friend: «attend» (asistir) — o mejor «take part in»} to more family events without phones and spend {more time of quality|calco: «quality time»} with us.', nota: 'Alternativas: «extremely important», «currently», «a habit», «attend», «quality time».' },
    { tipo: 'marca', fuente: 'PAU julio 2026 · phrasal verbs', q: 'Toca los <b>phrasal verbs y expresiones fijas</b> del fragmento.', texto: 'It is largely due to technological advances that people so often {get in touch.|ponerse en contacto} For Marie, her overriding advice is clear: {build up|reforzar, construir poco a poco} your support. Many young people {move out|irse de casa} and find it hard to {keep up with|mantenerse al día con} their relatives.', nota: 'Reutilízalos en tu writing sobre familia y tecnología.' }
  ],
  test: [
    { q: 'Sinónimo de «prevalent»:', o: ['widespread', 'paramount', 'wretched', 'anecdotal'], a: 0, e: 'Muy extendido.' },
    { q: 'Sinónimo de «skyrocket»:', o: ['soar', 'devour', 'decline', 'scroll'], a: 0, e: 'Dispararse.' },
    { q: 'Sinónimo de «boundaries»:', o: ['limits', 'duties', 'advice', 'bonds'], a: 0, e: 'Límites.' },
    { q: '«Advice» es…', o: ['incontable: some advice / a piece of advice', 'contable: an advice', 'un verbo', 'plural'], a: 0, e: 'El verbo es «advise».' },
    { q: '«Actually» significa…', o: ['En realidad', 'Actualmente', 'Activamente', 'Exactamente'], a: 0, e: 'Actualmente = currently / nowadays.' },
    { q: '«Sensible» significa…', o: ['Sensato', 'Sensible', 'Sensual', 'Sentimental'], a: 0, e: 'Sensible (emocional) = sensitive.' },
    { q: '«Embarrassed» significa…', o: ['Avergonzado', 'Embarazada', 'Embarrado', 'Enfadado'], a: 0, e: 'Embarazada = pregnant.' },
    { q: 'Sustantivo de «addicted»:', o: ['addiction', 'addictness', 'addictment', 'addictity'], a: 0, e: '-tion.' },
    { q: 'Adjetivo con sufijo negativo correcto:', o: ['harmless', 'unharm', 'disharmful', 'harmness'], a: 0, e: '-less = sin.' },
    { q: 'Contrario de «responsible»:', o: ['irresponsible', 'unresponsible', 'disresponsible', 'inresponsible'], a: 0, e: 'ir- delante de r.' },
    { q: '«To cut down on» significa…', o: ['Reducir', 'Cortar', 'Dejar del todo', 'Aumentar'], a: 0, e: 'cut down on screen time.' },
    { q: '«To get in touch with» significa…', o: ['Ponerse en contacto con', 'Tocar', 'Llevarse bien con', 'Alejarse de'], a: 0, e: 'Contactar.' },
    { q: '«To bring up children» significa…', o: ['Criar a los hijos', 'Traer a los niños', 'Despertar a los niños', 'Subir a los niños'], a: 0, e: 'bring up = criar.' },
    { q: '«Generation gap» es…', o: ['La brecha generacional', 'Un hueco en la generación', 'Una generación perdida', 'El relevo generacional'], a: 0, e: 'Diferencias entre generaciones.' },
    { q: '¿Qué expresión es correcta?', o: ['spend quality time', 'pass quality time', 'spend time of quality', 'make quality time'], a: 0, e: 'Collocation: spend time.' },
    { q: '¿Qué collocation es correcta?', o: ['make a decision', 'do a decision', 'give a decision', 'put a decision'], a: 0, e: 'make a decision (en inglés británico también «take a decision»).' },
    { q: 'Sinónimo de «paramount»:', o: ['essential', 'prevalent', 'scarce', 'trivial'], a: 0, e: 'De suma importancia.' },
    { q: 'Sinónimo de «despicable»:', o: ['wretched', 'anecdotal', 'gadget', 'vicinity'], a: 0, e: 'Despreciable.' }
  ],
  pau: [
    { corto: 'Léxico en contexto', fuente: 'Práctica · tarea 3 y vocabulario', intro: 'Ejercicio de vocabulario en el estilo de la tarea 3 y de la paráfrasis de la tarea 2.', orto: O,
      doc: '«Social media use is growing among people 65 and older and some of their children and grandchildren are worried they’re slipping quietly into screen addiction.» «Katherine Cavallo says low or no contact has become more prevalent in recent years. She describes a growing trend towards emotional growth associated with individualism and a lack of tolerance of relationships that might interfere with that.»',
      preguntas: [
        { id: 'V1', pts: 1, alto: 70, enun: 'Write a synonym or a short definition for: prevalent, lack, slipping into, interfere with.', crit: 'Orientativo, 0,25 cada una: prevalent = widespread/common; lack = absence/shortage; slip into = gradually fall into; interfere with = get in the way of / disturb.' },
        { id: 'V2', pts: 1.25, alto: 100, enun: 'Rewrite this idea in your own words, avoiding the words «prevalent», «growth» and «tolerance»: «Low contact has become more prevalent because of a growing trend towards emotional growth and a lack of tolerance of relationships that interfere with it.»', crit: 'Comprensión 0,75 (cada vez es más frecuente porque la gente prioriza su bienestar emocional e individual y acepta menos las relaciones que lo perjudican) + expresión 0,5 (vocabulario variado y correcto, sin copiar las palabras prohibidas).' }
      ] }
  ]
};
window.TEMAS.push(T);
})();
