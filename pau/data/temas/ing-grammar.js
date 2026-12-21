/* Inglés · Grammar (se evalúa en las preguntas abiertas y en el writing). */
(() => {
const O = 'En inglés no hay descuento aparte por ortografía: los errores de gramática y ortografía se valoran dentro de la nota de «corrección gramatical» de cada pregunta.';
const CRIT_GRAM = 'Corrección gramatical (criterio oficial de la Parte II): orden correcto de los elementos (SVO); concordancias (sujeto-verbo, pronombres); formas pronominales; cuantificadores; negación; tiempos y secuencias verbales; partículas temporales (for, since, ago, already); artículos; posesivo; plurales irregulares; modales; invariabilidad de los adjetivos; preposiciones.';

const T = {
  asig: 'ing', id: 'ing-grammar', titulo: 'Grammar',
  sub: 'Tiempos, pasiva, estilo indirecto, condicionales, relativos', marca: 'S+V',
  explica: `
<p>La gramática no tiene una pregunta propia, pero <span class="mk">cuenta en casi todo el examen</span>: 0,5 de cada pregunta abierta (1 punto en total) y 1 punto del writing. La lista oficial de lo que se corrige es muy concreta: <b>orden SVO, concordancia, tiempos verbales, for/since/ago/already, artículos, posesivos, plurales irregulares, modales, adjetivos invariables y preposiciones</b>.</p>

<h2>1. Tiempos verbales</h2>
<div class="tbl"><table><thead><tr><th>Tiempo</th><th>Uso</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><b>Present simple</b></td><td>hábitos, verdades generales</td><td>Older adults <b>use</b> their phones a lot.</td></tr>
<tr><td><b>Present continuous</b></td><td>ahora, cambios en curso</td><td>Social media use <b>is growing</b>.</td></tr>
<tr><td><b>Present perfect</b></td><td>pasado con relación con el presente; con <i>for, since, already, yet, ever</i></td><td>Phone use <b>has skyrocketed</b> since they moved out.</td></tr>
<tr><td><b>Present perfect continuous</b></td><td>acción que empezó antes y continúa</td><td>She <b>has been working</b> as a therapist for 25 years.</td></tr>
<tr><td><b>Past simple</b></td><td>acción terminada; con <i>ago, yesterday, in 2020</i></td><td>Services <b>went</b> online in 2020.</td></tr>
<tr><td><b>Past perfect</b></td><td>anterior a otra acción pasada</td><td>She <b>had reached</b> a crisis before she stopped calling.</td></tr>
<tr><td><b>Futuro</b></td><td><i>will</i> (predicción, decisión), <i>going to</i> (plan, evidencia)</td><td>Technology <b>will</b> change families.</td></tr>
</tbody></table></div>
<div class="box ojo"><b>for / since / ago</b>: <i>for</i> + periodo (for three years), <i>since</i> + punto de inicio (since 2020), ambos con present perfect; <i>ago</i> con past simple (three years ago). Error típico: <s>I live here since 2020</s> → I <b>have lived</b> here since 2020.</div>

<h2>2. Voz pasiva</h2>
<p><b>be</b> (en el tiempo del verbo activo) + <b>participio</b>. Se usa cuando importa la acción, no quien la hace. Muy útil para parafrasear.</p>
<ul>
<li>People considered it normal → It <b>was considered</b> normal.</li>
<li>Researchers have not fully understood the impact → The impact <b>has not been</b> fully <b>understood</b>.</li>
<li>Impersonal: <b>It is said that</b>… / Teenagers <b>are said to</b> spend…</li>
</ul>

<h2>3. Estilo indirecto (reported speech)</h2>
<ul>
<li>Un paso atrás en el tiempo: present → past, present perfect / past → past perfect, will → would, can → could.</li>
<li>Cambian pronombres y expresiones de tiempo: now → then, today → that day, tomorrow → the next day.</li>
<li>Preguntas: orden de afirmativa y sin <i>do</i>: «Why do you use it?» → She asked me <b>why I used</b> it.</li>
<li>«My parents are on their phones more than I am» → Brendan said <b>his parents were</b> on their phones more than <b>he was</b>.</li>
</ul>

<h2>4. Condicionales</h2>
<div class="tbl"><table><tbody>
<tr><td><b>Zero</b></td><td>If + present, present</td><td>If you use your phone at dinner, people feel ignored.</td></tr>
<tr><td><b>First</b></td><td>If + present, will</td><td>If we reduce screen time, we will talk more.</td></tr>
<tr><td><b>Second</b></td><td>If + past, would</td><td>If I were a parent, I would set limits.</td></tr>
<tr><td><b>Third</b></td><td>If + past perfect, would have + pp</td><td>If the pandemic hadn’t happened, they wouldn’t have learnt so fast.</td></tr>
</tbody></table></div>
<p>También <b>unless</b> (= if not), <b>as long as</b>, <b>provided that</b> y <b>I wish / If only</b> + past (presente) o past perfect (pasado).</p>

<h2>5. Oraciones de relativo</h2>
<ul>
<li><b>who</b> (personas), <b>which</b> (cosas), <b>that</b> (ambas, solo en especificativas), <b>whose</b> (posesión), <b>where</b>, <b>when</b>.</li>
<li><b>Especificativas</b> (defining): sin comas, el pronombre se puede omitir si es objeto: the phone (that) she bought.</li>
<li><b>Explicativas</b> (non-defining): entre comas, nunca <i>that</i>: Marie’s mother, <b>who</b> lives a few hours away, …</li>
</ul>

<h2>6. Modales y otros puntos</h2>
<ul>
<li><b>must</b> (obligación interna / deducción segura), <b>have to</b> (obligación externa), <b>should</b> (consejo), <b>might/may</b> (posibilidad), <b>can’t</b> (deducción negativa). Pasado: <b>should have</b> + pp (crítica), <b>must have</b> + pp (deducción).</li>
<li><b>Gerundio o infinitivo</b>: enjoy / avoid / stop + -ing; want / decide / refuse + to; <i>stop answering</i> (dejar de) ≠ <i>stop to answer</i> (pararse para).</li>
<li><b>Adjetivos invariables</b>: <s>differents opinions</s> → different opinions.</li>
<li><b>Artículos</b>: sin artículo para generalizar en plural o incontable: <s>The technology is useful</s> → Technology is useful.</li>
<li><b>Plurales irregulares</b>: people, children, women, phenomena, criteria.</li>
</ul>
`,
  esquema: `
<div class="row">
<div class="blk"><h4>Tiempos</h4><ul><li>present perfect + for / since</li><li>past simple + ago / in 2020</li><li>past perfect: anterior al pasado</li></ul></div>
<div class="blk"><h4>Pasiva</h4><ul><li>be + participio</li><li>It is said that… / is said to…</li></ul></div>
</div>
<div class="row">
<div class="blk"><h4>Reported</h4><ul><li>un tiempo atrás</li><li>preguntas sin «do», orden afirmativo</li></ul></div>
<div class="blk"><h4>Condicionales</h4><ul><li>0 · 1 (will) · 2 (would) · 3 (would have)</li><li>unless = if not</li></ul></div>
</div>
<div class="blk"><h4>Errores típicos</h4><div class="chips"><span class="chip">differents ✗</span><span class="chip">people is ✗</span><span class="chip">the technology is ✗</span><span class="chip">since three years ✗</span><span class="chip">he don’t ✗</span><span class="chip">explain me ✗</span></div></div>`,
  lab: [
    { tipo: 'marca', fuente: 'Writing de un alumno', q: 'Este párrafo tiene <b>errores gramaticales</b> de los que penaliza el criterio oficial. Tócalos.', texto: 'In my opinion, {the technology|artículo: para generalizar, sin «the»: «technology»} has changed families. My grandparents {use|tiempo: «have used» (since + present perfect)} WhatsApp since 2020, and now they send {differents|adjetivo invariable: «different»} photos every day. However, {people is|concordancia: «people are» (plural)} more distracted at dinner, and {nobody don’t|doble negación: «nobody talks»} talk.', nota: 'Son justo los puntos de la lista oficial: artículos, tiempos con since, adjetivos invariables, plurales irregulares y negación.' },
    { tipo: 'marca', fuente: 'Pasiva y parafraseo', q: 'Toca las formas <b>pasivas</b> de este fragmento.', texto: 'Before mobile phones, the idea of calling a parent once a fortnight {was seen|past simple pasiva} as perfectly normal. The impact of phone addiction during retirement has yet to {be fully understood.|infinitivo pasivo} Today, older adults {are encouraged|present simple pasiva} to use technology, and many activities {have been moved|present perfect pasiva} online.', nota: 'La pasiva es tu mejor herramienta para no copiar literalmente en las preguntas abiertas.' },
    { tipo: 'marca', fuente: 'Relativos', q: 'Toca los <b>pronombres relativos</b>. Fíjate en cuáles van entre comas.', texto: 'Marie’s mother, {who|explicativa, entre comas: no puede ser «that»} lives a few hours away, called often. Katherine Cavallo is a therapist {who|especificativa: podría ser «that»} works with families. TikTok is full of videos {that|especificativa con cosas} recommend no contact. It was the pandemic {which|cleft sentence: «fue la pandemia la que…»} changed everything.', nota: 'Explicativa (non-defining): entre comas y nunca con «that».' }
  ],
  test: [
    { q: 'She ___ as a therapist for 25 years.', o: ['has worked', 'works', 'worked', 'is working'], a: 0, e: 'for + periodo que llega al presente → present perfect.' },
    { q: 'They moved out three years ___.', o: ['ago', 'since', 'for', 'already'], a: 0, e: 'ago + past simple.' },
    { q: 'Services went online ___ 2020.', o: ['in', 'on', 'at', 'since'], a: 0, e: 'Años y meses: in.' },
    { q: 'Pasiva de «Researchers have studied teenagers»:', o: ['Teenagers have been studied by researchers', 'Teenagers were studied', 'Teenagers have studied', 'Teenagers are studying'], a: 0, e: 'have been + participio.' },
    { q: '«I stopped answering the phone», she said → She said that she ___ answering the phone.', o: ['had stopped', 'stops', 'has stopped', 'will stop'], a: 0, e: 'Past simple → past perfect.' },
    { q: '«Why do you use your phone so much?» → He asked me why ___ my phone so much.', o: ['I used', 'did I use', 'do I use', 'I use it'], a: 0, e: 'Orden afirmativo y un tiempo atrás.' },
    { q: 'If I ___ more free time, I would read more.', o: ['had', 'have', 'will have', 'would have'], a: 0, e: 'Second conditional: if + past.' },
    { q: 'If they had known the risks, they ___ so much time online.', o: ['wouldn’t have spent', 'won’t spend', 'didn’t spend', 'wouldn’t spend'], a: 0, e: 'Third conditional.' },
    { q: '___ you limit screen time, you will sleep badly.', o: ['Unless', 'If', 'Provided', 'As long as'], a: 0, e: 'Unless = if not.' },
    { q: 'Marie’s mother, ___ lives far away, calls every day.', o: ['who', 'that', 'which', 'whose'], a: 0, e: 'Explicativa con persona: who (nunca that).' },
    { q: 'The woman ___ husband’s parents visit rarely complained.', o: ['whose', 'who', 'which', 'that'], a: 0, e: 'Posesión: whose.' },
    { q: 'You ___ use your phone while driving. It’s illegal.', o: ['mustn’t', 'don’t have to', 'needn’t', 'might not'], a: 0, e: 'Prohibición: mustn’t. «Don’t have to» = no es necesario.' },
    { q: 'They ___ have been tired: they had worked all day.', o: ['must', 'can’t', 'should', 'mustn’t'], a: 0, e: 'Deducción segura en pasado: must have + pp.' },
    { q: 'Older people enjoy ___ videos online.', o: ['watching', 'to watch', 'watch', 'watched'], a: 0, e: 'enjoy + -ing.' },
    { q: '¿Cuál es correcta?', o: ['People are more connected than ever.', 'People is more connected than ever.', 'The people is more connected.', 'Peoples are more connected.'], a: 0, e: 'people es plural.' },
    { q: '¿Cuál es correcta?', o: ['There are different opinions.', 'There are differents opinions.', 'There is differents opinions.', 'There are opinions differents.'], a: 0, e: 'Los adjetivos no tienen plural y van delante.' },
    { q: '¿Cuál es correcta para generalizar?', o: ['Technology can be addictive.', 'The technology can be addictive.', 'A technology can be addictive.', 'Technologies can to be addictive.'], a: 0, e: 'Sin artículo para hablar en general.' },
    { q: 'I wish my parents ___ less time on their phones.', o: ['spent', 'spend', 'will spend', 'have spent'], a: 0, e: 'wish + past para deseos sobre el presente.' },
    { q: 'Could you explain ___ how it works?', o: ['to me', 'me', 'for me', 'at me'], a: 0, e: 'explain something to someone (error típico: «explain me»).' },
    { q: 'He has ___ finished the report.', o: ['already', 'yet', 'ago', 'since'], a: 0, e: 'already en afirmativa; yet en negativa e interrogativa.' }
  ],
  pau: [
    { corto: 'Preguntas abiertas', fuente: 'Práctica · preguntas abiertas (Parte I, apartado 2)', intro: 'En estas preguntas la gramática vale 0,5 de 1,25. Contesta con tus palabras usando la estructura que se pide (el acta de 2026 dice que «se podrá exigir el uso de estructuras gramaticales concretas»).', orto: O,
      doc: 'Fragmentos de los textos de la PAU 2026 (junio: «Are boomers the real iPad babies?», The Washington Post; julio: «The rise of low contact family relationships», The Guardian).<br>«Brendan Moriak noticed that since he and his brother moved out, his parents’ phone use has skyrocketed.» «When religious services, book clubs, doctor appointments and family reunions went online in 2020, so did the retired.» «Before mobile phones, the idea of calling a parent once a fortnight was seen as perfectly normal.» «“I stopped answering the phone,” she says.»',
      preguntas: [
        { id: 'G1', pts: 1.25, alto: 90, enun: 'Rewrite using a PASSIVE structure and your own words: What happened to many activities during the pandemic?', crit: 'Comprensión 0,75 (las actividades —servicios religiosos, citas médicas, clubs de lectura, reuniones— pasaron a hacerse por internet) + gramática 0,5 (pasiva correcta, p. ej. «Many activities were moved online / were held online»). ' + CRIT_GRAM },
        { id: 'G2', pts: 1.25, alto: 90, enun: 'Report what Marie said (reported speech) and explain why she did it.', crit: 'Comprensión 0,75 (dejó de contestar porque las llamadas de su madre le provocaban estrés; lo decidió con su terapeuta) + gramática 0,5 (estilo indirecto: «Marie said that she had stopped / stopped answering the phone…»). ' + CRIT_GRAM },
        { id: 'G3', pts: 1.25, alto: 90, enun: 'Using a sentence with SINCE or FOR, explain how Brendan’s parents’ phone use has changed.', crit: 'Comprensión 0,75 (desde que los hijos se fueron de casa, usan mucho más el móvil, incluida la IA) + gramática 0,5 (present perfect con since/for: «Since their sons moved out, they have used their phones much more»). ' + CRIT_GRAM }
      ] }
  ]
};
window.TEMAS.push(T);
})();
