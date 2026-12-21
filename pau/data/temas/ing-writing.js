/* Inglés · Writing (Parte II, 3 puntos). PAU junio y julio 2026. */
(() => {
const O = 'En inglés no hay descuento aparte por ortografía: la ortografía, la puntuación y los párrafos forman parte de los «aspectos estratégicos» (máximo 0,25). La redacción debe tener entre 130 y 150 palabras aproximadamente.';
const C = 'Criterio oficial (3 puntos). Valorar lo positivo, no solo los errores. 1) Aspectos estratégicos, máx. 0,25: presentación clara, ortografía, párrafos, puntuación, letra clara. 2) Corrección gramatical, máx. 1: orden SVO, concordancias, pronombres, cuantificadores, negación, tiempos y secuencias verbales, for/since/ago/already, artículos, posesivo, plurales irregulares, modales, adjetivos invariables, preposiciones. 3) Claridad y organización, máx. 0,75: secuenciación lógica, sin repeticiones excesivas, conectores adecuados, enfoque coherente y original, párrafos, estructura introducción-desarrollo-conclusión. 4) Variedad, riqueza y precisión léxica, máx. 1: sin palabras en español ni inexistentes, términos específicos, sin confusión de categorías, sin abuso de expresiones idiomáticas. Extensión: 130-150 palabras aproximadamente.';

const figEstructura = `<figure><svg viewBox="0 0 640 210" role="img" aria-label="Estructura de una redacción de opinión en tres partes">
  <g font-family="Inter" font-size="13">
    <rect x="20" y="30" width="180" height="140" rx="14" fill="#eef3fb" stroke="var(--line)"/><text x="40" y="58" font-weight="700" fill="var(--c)">Introduction</text><text x="40" y="84" fill="currentColor">2-3 líneas</text><text x="40" y="106" fill="currentColor">presenta el tema</text><text x="40" y="128" fill="currentColor">+ tu opinión (tesis)</text><text x="40" y="154" fill="var(--mute)">~25 palabras</text>
    <rect x="230" y="30" width="180" height="140" rx="14" fill="#f5f1e8" stroke="var(--line)"/><text x="250" y="58" font-weight="700" fill="var(--ko)">Body (1-2 §)</text><text x="250" y="84" fill="currentColor">2 argumentos</text><text x="250" y="106" fill="currentColor">+ ejemplo cada uno</text><text x="250" y="128" fill="currentColor">(o pros y contras)</text><text x="250" y="154" fill="var(--mute)">~90 palabras</text>
    <rect x="440" y="30" width="180" height="140" rx="14" fill="#eef6ef" stroke="var(--line)"/><text x="460" y="58" font-weight="700" fill="var(--ok)">Conclusion</text><text x="460" y="84" fill="currentColor">resume y reafirma</text><text x="460" y="106" fill="currentColor">tu opinión, sin</text><text x="460" y="128" fill="currentColor">ideas nuevas</text><text x="460" y="154" fill="var(--mute)">~25 palabras</text>
  </g>
  <path d="M204 100 h20 M414 100 h20" stroke="var(--ink)" stroke-width="2"/><text x="190" y="200" font-family="Caveat" font-size="22" fill="var(--c)">130-150 palabras · 3 o 4 párrafos</text>
</svg><figcaption>Tres bloques, cada uno en su párrafo. El criterio valora expresamente la estructura introducción-desarrollo-conclusión.</figcaption></figure>`;

const T = {
  asig: 'ing', id: 'ing-writing', titulo: 'Writing',
  sub: 'Parte II · 3 puntos · 130-150 palabras', marca: '✎',
  explica: `
<p>En la <b>Parte II</b> eliges <span class="mk">uno de dos temas</span> relacionados con el texto del reading y escribes <b>130-150 palabras</b>. Suele haber un tema de <b>opinión / argumentación</b> («Do you think…?», «discuss whether…») y otro <b>narrativo o descriptivo</b> («Write about a situation in which…»).</p>

<h2>1. Cómo se reparten los 3 puntos</h2>
<div class="tbl"><table><thead><tr><th>Aspecto</th><th>Máx.</th><th>Qué miran</th></tr></thead><tbody>
<tr><td><b>Estratégico</b></td><td>0,25</td><td>presentación, ortografía, párrafos, puntuación, letra clara</td></tr>
<tr><td><b>Corrección gramatical</b></td><td>1</td><td>tiempos, concordancias, artículos, for/since/ago, preposiciones…</td></tr>
<tr><td><b>Claridad y organización</b></td><td>0,75</td><td>estructura, conectores, sin repeticiones, enfoque coherente y original</td></tr>
<tr><td><b>Riqueza léxica</b></td><td>1</td><td>vocabulario preciso y variado, nada en español</td></tr>
</tbody></table></div>

<h2>2. Estructura</h2>
${figEstructura}

<h2>3. Opinion essay (el más frecuente)</h2>
<ul>
<li><b>Introducción</b>: «Nowadays, more and more families… In my opinion, …»</li>
<li><b>Desarrollo</b>: «Firstly, … For example, … Secondly, … Moreover, …» Puedes incluir el argumento contrario y refutarlo: «It is true that… However, …»</li>
<li><b>Conclusión</b>: «To sum up / All in all, I firmly believe that…»</li>
</ul>

<h2>4. Narrative (Write about a situation…)</h2>
<ul>
<li>Pasado: past simple para la acción, past continuous para el fondo («We were having dinner when…»), past perfect para lo anterior.</li>
<li>Conectores de tiempo: <i>at first, then, after that, suddenly, as soon as, finally</i>.</li>
<li>Termina con una <b>reflexión</b> que conecte con el tema: «That day I realised that…».</li>
</ul>

<h2>5. Conectores</h2>
<div class="tbl"><table><tbody>
<tr><td><b>Opinión</b></td><td>In my opinion, I strongly believe that, From my point of view, As far as I am concerned</td></tr>
<tr><td><b>Orden y adición</b></td><td>Firstly, Secondly, Moreover, Furthermore, In addition, Besides</td></tr>
<tr><td><b>Contraste</b></td><td>However, Nevertheless, Although + frase, Despite / In spite of + -ing / sustantivo, On the other hand, Whereas</td></tr>
<tr><td><b>Causa y consecuencia</b></td><td>because, since, as, due to + sustantivo, therefore, as a result, consequently</td></tr>
<tr><td><b>Ejemplo</b></td><td>For example, For instance, such as</td></tr>
<tr><td><b>Conclusión</b></td><td>To sum up, In conclusion, All in all, To conclude</td></tr>
</tbody></table></div>

<div class="box ojo"><b>Errores que cuestan nota</b>: no hacer párrafos; pasarse mucho de 150 palabras o quedarse corto; empezar con «In this essay I am going to talk about…» sin decir nada; usar siempre <i>and, but, very, good, thing</i>; copiar frases del texto del reading; escribir «In my opinion» sin argumentos.</div>

<h2>6. Antes de entregar: checklist</h2>
<p>☐ párrafos · ☐ 130-150 palabras · ☐ <b>-s</b> de 3.ª persona · ☐ adjetivos sin plural · ☐ <i>people are</i> · ☐ for/since/ago · ☐ artículos al generalizar · ☐ conectores variados · ☐ conclusión que responde a la pregunta.</p>
`,
  esquema: `
<div class="row">
<div class="blk"><h4>Formato</h4><ul><li>1 de 2 temas · 130-150 palabras</li><li>intro · body · conclusion</li><li>3-4 párrafos</li></ul></div>
<div class="blk"><h4>Nota (3)</h4><ul><li>estratégico 0,25</li><li>gramática 1</li><li>organización 0,75</li><li>léxico 1</li></ul></div>
</div>
<div class="blk"><h4>Conectores</h4><div class="chips"><span class="chip">In my opinion</span><span class="chip">Firstly / Moreover</span><span class="chip">However</span><span class="chip">Although</span><span class="chip">As a result</span><span class="chip">For instance</span><span class="chip">To sum up</span></div></div>`,
  lab: [
    { tipo: 'marca', fuente: 'Modelo de opinion essay', q: 'Toca los <b>conectores</b> de esta redacción modelo (julio de 2026, tema A).', texto: 'Nowadays, some people decide to reduce contact with their relatives. {In my opinion,|opinión} this can be a healthy decision in certain cases. {Firstly,|orden} a toxic relationship can damage our mental health. {For instance,|ejemplo} constant criticism may cause anxiety. {Moreover,|adición} setting boundaries can help both sides to respect each other. {However,|contraste} cutting ties should be the last option, {since|causa} family is an important source of support. {To sum up,|conclusión} reducing contact can be positive {as long as|condición} it is done carefully and with professional help.', nota: 'Fíjate en la estructura: tesis → dos argumentos con ejemplo → concesión (However…) → conclusión que matiza la tesis.' },
    { tipo: 'marca', fuente: 'Revisión de un writing', q: 'Toca los <b>errores</b> que un corrector marcaría en este párrafo.', texto: 'In my opinion phones {is|concordancia: «are»} a problem in family meals. My father always {look|-s de 3.ª persona: «looks»} at his mobile while we eat, and my mother {get angry.|-s de 3.ª persona: «gets»} I think that {the families|generalización sin artículo: «families»} should talk more, {because is|falta el sujeto: «because it is»} the only moment we are together.', nota: 'La concordancia sujeto-verbo y el sujeto obligatorio («it is») son los errores más frecuentes en hispanohablantes.' }
  ],
  test: [
    { q: '¿Cuántas palabras debe tener la redacción?', o: ['130-150 aproximadamente', '200-300', '80-120', '350-400'], a: 0, e: 'Así lo indican el examen y los criterios.' },
    { q: '¿Cuánto vale la riqueza léxica?', o: ['1 punto', '0,25', '0,75', '2 puntos'], a: 0, e: 'Gramática 1, léxico 1, organización 0,75, estratégico 0,25.' },
    { q: '¿Qué valora el apartado «estratégico»?', o: ['Presentación, ortografía, párrafos y puntuación', 'Los argumentos', 'El vocabulario', 'La longitud'], a: 0, e: 'Máximo 0,25.' },
    { q: 'Conector de contraste seguido de una frase completa:', o: ['Although', 'Despite', 'In spite of', 'Due to'], a: 0, e: 'Despite / in spite of + -ing o sustantivo.' },
    { q: '«___ the risks, many people use their phones while driving.»', o: ['Despite', 'Although', 'However', 'Because'], a: 0, e: 'Despite + sustantivo.' },
    { q: 'Conector de consecuencia:', o: ['As a result', 'Although', 'For instance', 'Whereas'], a: 0, e: 'También therefore, consequently.' },
    { q: 'En una narración, para la acción de fondo usas…', o: ['Past continuous', 'Present simple', 'Future', 'Present perfect'], a: 0, e: '«We were having dinner when my phone rang».' },
    { q: '¿Qué NO debe tener la conclusión?', o: ['Ideas nuevas', 'Tu opinión', 'Un resumen', 'Un conector de cierre'], a: 0, e: 'Solo resume y reafirma.' },
    { q: '¿Qué tipo de temas se proponen?', o: ['Relacionados con el texto del reading', 'Totalmente libres', 'Sobre literatura inglesa', 'Cartas formales siempre'], a: 0, e: 'En 2026: móviles en familia y contacto familiar.' },
    { q: '¿Cuál es mejor comienzo?', o: ['Nowadays, more and more grandparents spend hours on their phones.', 'In this essay I am going to talk about phones.', 'Phones. They are good and bad.', 'Hello, my name is…'], a: 0, e: 'Presenta el tema con información concreta.' },
    { q: 'Conector para añadir un argumento:', o: ['Moreover', 'However', 'Unless', 'Whereas'], a: 0, e: 'También furthermore, in addition, besides.' },
    { q: '¿Cuál es correcta?', o: ['Because of the pandemic, they learnt to use video calls.', 'Because the pandemic, they learnt…', 'Due the pandemic, they learnt…', 'Since of the pandemic…'], a: 0, e: 'because of / due to + sustantivo.' },
    { q: 'Si te salen 200 palabras…', o: ['Recorta: te alejas de la extensión pedida', 'Mejor, más nota', 'No importa', 'Añade más'], a: 0, e: 'Se pide «130 to 150 words approximately».' },
    { q: 'La concesión «It is true that…, However…» sirve para…', o: ['Reconocer el argumento contrario y refutarlo', 'Cambiar de tema', 'Terminar', 'Dar un ejemplo'], a: 0, e: 'Hace el texto más maduro y suma en organización.' }
  ],
  pau: [
    { corto: 'Junio 2026 · A', fuente: 'PAU Junio 2026 · Parte II, tema A', intro: 'En el examen eliges uno de los dos temas. Escribe 130-150 palabras. Texto de referencia: «Are boomers the real iPad babies?».', orto: O,
      preguntas: [{ id: '5', pts: 3, alto: 320, pal: '130-150 words', enun: 'A. Write about a situation in which the use of a phone or digital device influenced a moment with your family or friends.', crit: C }] },
    { corto: 'Junio 2026 · B', fuente: 'PAU Junio 2026 · Parte II, tema B', intro: 'En el examen eliges uno de los dos temas. Escribe 130-150 palabras. Texto de referencia: «Are boomers the real iPad babies?».', orto: O,
      preguntas: [{ id: '5', pts: 3, alto: 320, pal: '130-150 words', enun: 'B. Write a text discussing whether it is acceptable to use smartphones during family gatherings.', crit: C }] },
    { corto: 'Julio 2026 · A', fuente: 'PAU Julio 2026 · Parte II, tema A', intro: 'En el examen eliges uno de los dos temas. Escribe 130-150 palabras. Texto de referencia: «The rise of low contact family relationships».', orto: O,
      preguntas: [{ id: '5', pts: 3, alto: 320, pal: '130-150 words', enun: 'A. Do you think reducing contact with family members can be a healthy decision?', crit: C }] },
    { corto: 'Julio 2026 · B', fuente: 'PAU Julio 2026 · Parte II, tema B', intro: 'En el examen eliges uno de los dos temas. Escribe 130-150 palabras. Texto de referencia: «The rise of low contact family relationships».', orto: O,
      preguntas: [{ id: '5', pts: 3, alto: 320, pal: '130-150 words', enun: 'B. How have new technologies changed the way families communicate?', crit: C }] }
  ]
};
window.TEMAS.push(T);
})();
