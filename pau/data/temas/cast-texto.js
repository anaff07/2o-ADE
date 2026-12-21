/* Castellano · Bloque I: comprensión y producción de textos. Exámenes PAU junio y julio 2026 con los criterios oficiales. */
(() => {
const C = window.CAST_CRIT, O = window.CAST_ORTO;

/* el texto argumentativo como un puente */
const figEstructura = `<figure><svg viewBox="0 0 680 230" role="img" aria-label="Estructuras del texto argumentativo">
  ${[['Analizante (deductiva)', 'TESIS → argumentos', 30, '#a8854f'], ['Sintetizante (inductiva)', 'argumentos → TESIS', 250, '#2f5fa8'], ['Encuadrada', 'TESIS → argumentos → TESIS', 470, '#2f9e8f']].map(([t, s, x, c], i) => `
  <rect x="${x}" y="20" width="180" height="190" rx="18" fill="var(--card)" stroke="var(--line)"/>
  <text x="${x + 90}" y="46" text-anchor="middle" font-family="Inter Tight" font-weight="700" font-size="14" fill="${c}">${t}</text>
  <text x="${x + 90}" y="66" text-anchor="middle" font-family="Inter" font-size="11" fill="var(--mute)">${s}</text>
  ${(i === 0 ? ['T', 'a', 'a', 'a'] : i === 1 ? ['a', 'a', 'a', 'T'] : ['T', 'a', 'a', 'T']).map((b, j) => `<rect x="${x + 30}" y="${82 + j * 30}" width="120" height="24" rx="8" fill="${b === 'T' ? c : 'var(--soft)'}" opacity="${b === 'T' ? .9 : 1}"/><text x="${x + 90}" y="${99 + j * 30}" text-anchor="middle" font-family="Inter" font-weight="600" font-size="11.5" fill="${b === 'T' ? '#fff' : 'currentColor'}">${b === 'T' ? 'tesis' : 'argumento ' + (i === 1 ? j + 1 : j)}</text>`).join('')}`).join('')}
</svg><figcaption>Las tres estructuras clásicas. En los artículos de opinión de la PAU lo más frecuente es la <b>encuadrada</b> o la <b>sintetizante</b> (la tesis llega al final, como en el editorial de julio de 2026).</figcaption></figure>`;

/* termómetro de extensión del resumen */
const figResumen = `<figure><svg viewBox="0 0 680 120" role="img" aria-label="Extensión del resumen">
  <rect x="20" y="40" width="640" height="26" rx="13" fill="var(--soft)"/>
  <rect x="20" y="40" width="160" height="26" rx="13" fill="#a8854f"/>
  <text x="100" y="58" text-anchor="middle" font-family="Inter" font-weight="700" font-size="12" fill="#fff">resumen ≤ 25 %</text>
  <text x="420" y="58" text-anchor="middle" font-family="Inter" font-size="12" fill="var(--mute)">texto original (≈ 450-600 palabras)</text>
  <text x="20" y="28" font-family="Caveat" font-size="20" fill="var(--gold)">≈ 80-120 palabras, en 3.ª persona, sin opinar</text>
  <text x="20" y="96" font-family="Inter" font-size="12" fill="currentColor">✔ conectores · ✔ todas las ideas del texto en su orden · ✘ citas literales · ✘ «el autor dice que…» en cada frase</text>
</svg><figcaption>El criterio oficial recomienda no pasar del 25 % del texto: si lo superas, «se desvirtúa su función».</figcaption></figure>`;

const T = {
  asig: 'cast', id: 'cast-texto', titulo: 'Comprensión y producción de textos', sub: 'Resumen, idea principal y texto argumentativo · Bloque I, 4 puntos',
  img: 'hero-cast', marca: '4 p',
  explica: `
<p>El <b>Bloque I</b> es el 40 % del examen y es el que mejor se entrena: siempre son las mismas tres tareas sobre un <span class="mk">artículo de opinión o un editorial</span> de prensa reciente (en 2026: «Soltar la mano», de Pilar Galán, y el editorial de <i>El País</i> «Negar un techo por el color de piel»).</p>
<div class="stats"><div><b>1 p</b><span>Resumen</span></div><div><b>1 p</b><span>Idea principal (2 líneas)</span></div><div><b>2 p</b><span>Texto argumentativo, 200-300 palabras</span></div></div>

<h2><span class="n">1</span>Antes de escribir: leer como un corrector</h2>
<ol>
<li><b>Primera lectura</b> completa, sin subrayar: ¿de qué habla? (<span class="cir">tema</span>) ¿qué opina el autor? (<span class="cir">tesis</span>).</li>
<li><b>Segunda lectura</b> con lápiz: numera los párrafos y escribe al margen <u>una frase por párrafo</u>. Esas frases son el esqueleto del resumen.</li>
<li>Rodea los <b>conectores</b> (<i>pero, sin embargo, pues, por tanto…</i>): marcan dónde gira el argumento.</li>
<li>Localiza la <b>tesis</b>: suele estar al principio o, muy a menudo, en el último párrafo.</li>
</ol>
<div class="box def"><b>Tema</b>: el asunto, en un sintagma nominal sin verbo («la discriminación racial en el alquiler de viviendas»). <b>Idea principal o tesis</b>: lo que el autor <u>afirma</u> sobre ese tema, en una oración con verbo («el racismo en el alquiler es un problema público que exige la intervención de las autoridades»).</div>

<h2><span class="n">2</span>El resumen (1 punto)</h2>
${figResumen}
<div class="vs"><div><h4>Sí</h4><ul><li>Tercera persona y presente: «La autora explica que…» <u>solo al principio</u>.</li><li>Todas las ideas importantes, en el orden del texto o reorganizadas con lógica.</li><li>Tus propias palabras, con conectores (<i>además, sin embargo, por ello</i>).</li><li>Un único párrafo bien cohesionado.</li></ul></div>
<div><h4>No</h4><ul><li>Copiar frases del texto.</li><li>Ejemplos, cifras sueltas o anécdotas.</li><li>Tu opinión («la autora tiene razón»).</li><li>Una lista de ideas sin conectar.</li></ul></div></div>
<div class="box ej">«Soltar la mano» (junio 2026): <i>La autora reflexiona sobre el momento en que su hijo adolescente se suelta de su mano, gesto que interpreta como una «ley de vida» que la relega a un segundo plano. Ante ello, considera que la única actitud digna es apartarse poco a poco y vigilar a distancia, midiendo cada palabra, en lugar de imitar a los jóvenes para parecer cercana. Concluye que el distanciamiento es temporal, pues serán los hijos quienes, superada su inseguridad, vuelvan a tender un puente hacia sus padres.</i> (≈ 85 palabras)</div>

<h2><span class="n">3</span>La idea principal (1 punto)</h2>
<p>Máximo <b>dos líneas</b>. Es <u>una</u> oración que contiene la tesis. Truco: une el tema y la postura del autor con un verbo de opinión.</p>
<div class="box ej">Julio 2026: <i>El racismo en el alquiler no es un fallo moral privado sino un problema público, y las autoridades deben garantizar con medios eficaces el derecho a la vivienda y la igualdad.</i></div>
<div class="box ojo">Error típico: escribir el <b>tema</b> («El texto habla del racismo en la vivienda») en lugar de la <b>tesis</b>. Sin postura, la pregunta vale casi cero.</div>

<h2><span class="n">4</span>El texto argumentativo (2 puntos)</h2>
<p>Te dan una pregunta relacionada con el texto («¿La vergüenza hacia los padres es inevitable en la adolescencia o depende de otros factores?»). Escribes <b>200-300 palabras</b> en <span class="mk">registro formal</span>. Se corrige con una rúbrica oficial de cuatro dimensiones de 0,5 puntos:</p>
<div class="tbl"><table><thead><tr><th>Dimensión</th><th>Qué miran</th><th>Cómo conseguirlo</th></tr></thead><tbody>
<tr><td><b>A · Coherencia</b></td><td>Una idea clara, desarrollada sin desviarse</td><td>Tesis explícita en el primer párrafo y no cambiar de tema</td></tr>
<tr><td><b>B · Eficacia argumentativa</b></td><td>Orden, solidez, captar al lector</td><td>2-3 argumentos de tipos distintos + un contraargumento refutado</td></tr>
<tr><td><b>C · Adecuación</b></td><td>Registro formal y extensión</td><td>Nada de «tronco», «o sea», «súper»; impersonales y 1.ª del plural</td></tr>
<tr><td><b>D · Cohesión</b></td><td>Conexión entre partes</td><td>Conectores variados y sinónimos para no repetir</td></tr>
</tbody></table></div>
${figEstructura}
<h3>Plantilla de cuatro párrafos</h3>
<ol>
<li><b>Introducción</b> (40-50 palabras): presenta el tema con un dato, pregunta o contraste y formula tu <span class="mk">tesis</span>.</li>
<li><b>Argumento 1</b> (60-70): el más fuerte. Usa un ejemplo o un dato.</li>
<li><b>Argumento 2 + contraargumento</b> (60-70): «Es cierto que…; sin embargo…» (concesión y refutación).</li>
<li><b>Conclusión</b> (40-50): «En definitiva…», retoma la tesis con otras palabras y abre una propuesta.</li>
</ol>
<h3>Tipos de argumentos</h3>
<div class="chips"><span class="chip">de autoridad</span><span class="chip">datos y estadísticas</span><span class="chip">ejemplificación</span><span class="chip">causa-consecuencia</span><span class="chip">analogía</span><span class="chip">experiencia general</span><span class="chip">de valores (ético)</span><span class="chip">de calidad / cantidad</span></div>
<h3>Conectores para que todo encaje</h3>
<div class="tbl"><table><tbody>
<tr><td><b>Ordenar</b></td><td>en primer lugar, por otra parte, por último</td></tr>
<tr><td><b>Añadir</b></td><td>además, asimismo, del mismo modo, es más</td></tr>
<tr><td><b>Oponer</b></td><td>sin embargo, no obstante, ahora bien, por el contrario</td></tr>
<tr><td><b>Conceder</b></td><td>si bien, aunque, aun así, es cierto que…</td></tr>
<tr><td><b>Causa</b></td><td>ya que, puesto que, dado que</td></tr>
<tr><td><b>Consecuencia</b></td><td>por tanto, por consiguiente, de ahí que, así pues</td></tr>
<tr><td><b>Concluir</b></td><td>en definitiva, en suma, en conclusión</td></tr>
</tbody></table></div>
<div class="box ojo">Cuenta las palabras. Si no llegas a 200 o pasas mucho de 300, pierdes en la dimensión C. Y recuerda que la ortografía resta en <u>todo</u> el examen: hasta 2 puntos.</div>

<h2><span class="n">5</span>Lo que resta: ortografía y expresión</h2>
<div class="stats"><div><b>1.ª</b><span>falta: no cuenta</span></div><div><b>−0,10</b><span>cada tilde desde la 2.ª</span></div><div><b>−0,20</b><span>cada otra falta</span></div><div><b>−0,2</b><span>cada error de cohesión o gramática (máx. 1)</span></div></div>
<p>Las que más se ven: <i>porque / por qué / porqué</i>, <i>sino / si no</i>, tildes diacríticas (<i>él, más, sé, sí</i>), <i>a ver / haber</i>, <i>dequeísmo</i> («pienso de que»), y comas entre sujeto y verbo.</p>
`,
  esquema: `
<div class="blk"><h3>Bloque I · 4 puntos</h3><div class="row"><b>Resumen · 1 p</b><span>≤ 25 % del texto · 3.ª persona · sin opinión ni citas · conectores</span></div>
<div class="row"><b>Idea principal · 1 p</b><span>≤ 2 líneas · tema + postura del autor · no confundir con el tema</span></div>
<div class="row"><b>Argumentativo · 2 p</b><span>200-300 palabras · registro formal · rúbrica: coherencia, eficacia, adecuación, cohesión (0,5 cada una)</span></div></div>
<div class="blk"><h3>Plantilla</h3><div class="row"><b>1</b><span>Introducción + <span class="mk">tesis</span></span></div><div class="row"><b>2</b><span>Argumento fuerte con ejemplo o dato</span></div><div class="row"><b>3</b><span>Concesión («es cierto que…») + refutación («sin embargo…»)</span></div><div class="row"><b>4</b><span>Conclusión: «en definitiva…» + propuesta</span></div></div>
<div class="blk"><h3>Estructuras</h3><div class="row"><b>Analizante</b><span>tesis → argumentos</span></div><div class="row"><b>Sintetizante</b><span>argumentos → tesis</span></div><div class="row"><b>Encuadrada</b><span>tesis → argumentos → tesis</span></div></div>
<div class="blk"><h3>Penalizaciones</h3><div class="row"><b>Ortografía</b><span>1.ª gratis · tilde −0,10 · resto −0,20</span></div><div class="row"><b>Expresión</b><span>−0,2 por error, máx. 1 · total máx. −2</span></div></div>`,
  contexto: 'Bloque I de Castellano: resumen (≤25 % del texto, tercera persona, sin opinión), idea principal (tesis en dos líneas como máximo) y texto argumentativo formal de 200-300 palabras evaluado con la rúbrica oficial (coherencia, eficacia argumentativa, adecuación y cohesión, 0,5 cada una).',
  lab: [
    { tipo: 'marca', fuente: 'PAU julio 2026 · editorial', q: 'Toca los <b>conectores y marcadores discursivos</b> que organizan el argumento de este fragmento.', texto: 'A la hora de elegir inquilino, pueden poner sus condiciones, {pero|contraste: introduce el límite} entre ellas no están los prejuicios raciales. Eso atenta contra el artículo 14 de la Constitución. {Por supuesto,|concesivo: el autor admite un posible argumento contrario} también la propiedad privada está protegida por la Constitución. {Pero|refutación: vuelve a su tesis} en una sociedad democrática la libertad contractual no es absoluta. Los límites legales, {pues,|consecutivo: saca una conclusión} existen. {Y,|aditivo} {desde luego,|de refuerzo: confirma la afirmación} es deseable una mayor profesionalización del sector.', nota: 'Fíjate en el movimiento <b>concesión → refutación</b> («Por supuesto… Pero…»): es exactamente el que conviene imitar en tu texto argumentativo.' },
    { tipo: 'marca', fuente: 'PAU junio 2026 · «Soltar la mano»', q: 'Toca las expresiones de <b>registro coloquial</b> que la autora usa con intención.', texto: 'La otra, la de ser colega, decir {qué pasa, tronco,|saludo juvenil que la autora ridiculiza} eso tan antiguo, imitar el saludo gestual de sus amigos, {empollar|«estudiar mucho», coloquial} términos de videojuegos para {tener tema...|«tener de qué hablar», coloquial} eso realmente es lamentable.', nota: 'La autora no escribe así por descuido: <b>imita la voz</b> de los adultos que quieren parecer jóvenes para que el lector vea lo ridículo de esa actitud (modalización irónica).' },
    { tipo: 'marca', fuente: 'Ejercicio de redacción', q: 'Este párrafo de un alumno tiene <b>coloquialismos</b> que restan en «adecuación». Tócalos.', texto: 'En mi opinión, la vergüenza hacia los padres es algo {súper|intensificador coloquial: «muy», «sumamente»} normal en la adolescencia, {o sea,|muletilla: «es decir»} forma parte de crecer. Los jóvenes buscan su identidad y {pasan de|coloquial: «se desentienden de»} sus padres {un montón|cuantificador coloquial: «con frecuencia»}. Sin embargo, esto no significa que dejen de quererlos.', nota: 'Registro formal: «sumamente normal», «es decir», «se distancian de sus padres con frecuencia».' }
  ],
  test: [
    { q: '¿Qué extensión recomienda el criterio oficial para el resumen?', o: ['No más del 25 % del texto', 'Entre 200 y 300 palabras', 'Dos líneas', 'La mitad del texto'], a: 0, e: 'Si supera el 25 %, «se desvirtúa su función».' },
    { q: '¿En qué persona debe redactarse el resumen?', o: ['Primera', 'Segunda', 'Tercera', 'Da igual'], a: 2, e: 'El criterio oficial propone usar siempre la tercera persona.' },
    { q: '¿Cuál es la diferencia entre tema e idea principal?', o: ['Son lo mismo', 'El tema es el asunto; la idea principal es lo que el autor afirma sobre él', 'La idea principal es más corta', 'El tema incluye la opinión del autor'], a: 1 },
    { q: '«La discriminación racial en el alquiler» es…', o: ['Una tesis', 'Un tema', 'Un argumento', 'Una conclusión'], a: 1, e: 'Es un sintagma nominal sin postura: tema.' },
    { q: '¿Cuántas palabras debe tener el texto argumentativo?', o: ['100-150', '150-200', '200-300', '400 o más'], a: 2 },
    { q: '¿Cuántas dimensiones tiene la rúbrica oficial del texto argumentativo?', o: ['Dos', 'Tres', 'Cuatro, de 0,5 puntos', 'Cinco, de 0,4 puntos'], a: 2, e: 'Coherencia, eficacia argumentativa, adecuación y cohesión.' },
    { q: 'Una estructura en la que la tesis aparece al final es…', o: ['Analizante', 'Sintetizante', 'Encuadrada', 'Paralela'], a: 1 },
    { q: 'La estructura encuadrada…', o: ['Pone la tesis solo al inicio', 'Pone la tesis al inicio y la retoma al final', 'No tiene tesis', 'Alterna dos tesis'], a: 1 },
    { q: '«Según el CIS, la vivienda es el problema que más preocupa» es un argumento…', o: ['De autoridad o de datos', 'De analogía', 'Ad hominem', 'De experiencia personal'], a: 0 },
    { q: '¿Qué conector es concesivo?', o: ['Por tanto', 'Si bien', 'Además', 'Es decir'], a: 1 },
    { q: '¿Qué conector expresa consecuencia?', o: ['No obstante', 'Puesto que', 'Por consiguiente', 'Asimismo'], a: 2 },
    { q: '¿Qué conector expresa oposición?', o: ['Sin embargo', 'Así pues', 'En primer lugar', 'Es más'], a: 0 },
    { q: '¿Cuánto resta cada tilde a partir de la segunda falta?', o: ['0,05', '0,10', '0,20', '0,25'], a: 1 },
    { q: '¿Cuánto resta cada falta de ortografía que no sea una tilde?', o: ['0,10', '0,20', '0,25', '0,50'], a: 1 },
    { q: '¿Cuál es el descuento máximo total por ortografía y expresión?', o: ['1 punto', '1,5 puntos', '2 puntos', 'No hay máximo'], a: 2 },
    { q: 'La primera falta de ortografía…', o: ['Resta 0,25', 'No se penaliza', 'Resta 0,10', 'Suspende la pregunta'], a: 1 },
    { q: '¿Qué hay que evitar en el resumen?', o: ['Conectores', 'La tercera persona', 'Las opiniones propias y las citas literales', 'El orden del texto'], a: 2 },
    { q: '¿Cuál es un ejemplo de registro formal?', o: ['«O sea, que no mola»', '«Cabe señalar que esta medida resulta insuficiente»', '«Es súper injusto»', '«Pasan de todo»'], a: 1 },
    { q: 'Admitir un argumento contrario para luego rebatirlo se llama…', o: ['Concesión y refutación', 'Analogía', 'Generalización', 'Falacia'], a: 0 },
    { q: '¿Qué tipo de textos se proponen en el Bloque I?', o: ['Poemas', 'Textos periodísticos de opinión', 'Textos científicos', 'Fragmentos teatrales'], a: 1 },
    { q: '¿Qué conviene poner en el primer párrafo del texto argumentativo?', o: ['La conclusión', 'Un chiste', 'La tesis', 'Una lista de datos'], a: 2 },
    { q: 'Comparar la situación con otra parecida para convencer es un argumento…', o: ['De autoridad', 'De analogía', 'De cantidad', 'Ad hominem'], a: 1 }
  ],
  pau: [
    { corto: 'Junio 2026', fuente: 'PAU Junio 2026 · Bloque I', intro: 'Bloque I completo del examen de junio de 2026. El argumentativo tiene que tener entre 200 y 300 palabras.', orto: O,
      doc: `<b>Soltar la mano</b><br>Tenía que pasar, así, sin drama alguno, sin música de película norteamericana ni cámara que grabara la escena o mi cara en primer plano. Tenía que pasar y pasó, porque es ley de vida, esa expresión horrible que sirve tanto para la muerte como para el envejecimiento, pero nunca para nada bueno. Nadie te dice que sea ley de vida enamorarse o tener un hijo o que te asciendan en el trabajo. Te lo indican cuando alguien se muere o se va de casa o te salen las primeras arrugas. O cuando tu hijo pequeño se suelta de tu mano porque se cruza con un grupo de amigos, y ese pequeño gesto, esa nimiedad, te coloca de pronto en la casilla de salida.<br>Ya no eres mamá, ni la mano que se busca en medio del tráfico o el bullicio, eres esa señora mayor que se sigue empeñando en acompañar a quien ya no quiere seguir siendo acompañado. Entonces, solo tienes una opción digna, que es la de irse apartando poco a poco, a tirones, como un coche con muchos kilómetros al que le cuesta arrancar y aun así sigue rodando.<br>Te alejas, observas a otra distancia, mides las palabras con el mismo cuidado con que prepararías una mezcla explosiva o una crema pastelera. Con ese mimo, con esa dedicación, sabiendo que todo puede saltar por los aires o quemarse si los ingredientes no están bien mezclados: una pregunta, una retirada, un amago de caricia, una mano que se pierde en el aire justo antes de que tu hijo desaparezca dentro del autobús, su mirada dirigida siempre al lado contrario.<br>Esa opción. La justa. La recomendable. La otra, la de ser colega, decir qué pasa, tronco, eso tan antiguo, imitar el saludo gestual de sus amigos, empollar términos de videojuegos para tener tema... eso realmente es lamentable. Yo lo respeto, por supuesto, porque en el amor todo vale, pero prefiero aguardar en un lugar seguro, donde las cosas duelan, pero menos, esa media distancia desde la que se puede preguntar, hablar, acompañar sin ser molesta.<br>Ese instante en que su mano suelta la mía, como por azar, y empieza a abrirse un hueco, una fisura que se convertirá en abismo, hasta que sea él (siempre son los hijos los que empiezan) el que tienda un puente, un peldaño, toda una escalera, y ya no haya vergüenza en sentir el afecto. Mientras, sin dramas ni películas de sobremesa, me aparto al borde del camino. Y el adolescente, que era un niño hasta esta mañana, se marcha sin mirar atrás no sea que se le noten la seguridad impostada, la fragilidad, el miedo, la prisa por alejarse y la absoluta certeza del regreso.<cite>Pilar Galán Rodríguez, Información, 01-02-2026</cite>`,
      preguntas: [
        { id: 'I.1.1', pts: 1, alto: 150, pal: '80-120 palabras', enun: 'Breve resumen del contenido del texto.', crit: C.resumen },
        { id: 'I.1.2', pts: 1, alto: 70, enun: 'Resuma, en un máximo de dos líneas, cuál es, a su juicio, la idea principal que se expone en este artículo de opinión.', crit: C.idea },
        { id: 'I.2.1', pts: 2, alto: 320, pal: '200-300 palabras', enun: 'Argumente sobre la siguiente cuestión: ¿La vergüenza hacia los padres es una parte inevitable de la adolescencia o depende de otros factores? Escriba para ello un texto de entre 200 y 300 palabras en registro formal.', crit: C.argu }
      ] },
    { corto: 'Julio 2026', fuente: 'PAU Julio 2026 (extraordinaria) · Bloque I', intro: 'Bloque I completo del examen de julio de 2026, un editorial.', orto: O,
      doc: `<b>Negar un techo por el color de piel</b><br>El racismo en el alquiler de viviendas es una perversa combinación de dos de los mayores problemas que ponen en riesgo la convivencia social: la crisis habitacional y el avance del discurso antinmigración. El problema que más preocupa a los españoles, según el CIS, es la vivienda, que se ha encarecido un 70% en los últimos 10 años. Un coste al que hay que sumar las exigencias añadidas que sufren los inmigrantes a la hora de alquilar: el 99% de las agencias inmobiliarias aceptan cláusulas racistas de los propietarios, según datos de Provivienda de 2025, especialmente contra personas de África, Asia y Latinoamérica. Es la tormenta perfecta para gran parte de los ciudadanos procedentes de otros países, que suponen ya la quinta parte de nuestra sociedad (10 millones, sobre una población de 49,5 millones). La discriminación en el alquiler impide su integración social y laboral, y los condena a habitar en zonas convertidas en guetos, que a su vez realimentan los prejuicios.<br>La mecánica es sencilla. A igualdad de condiciones económicas de los aspirantes, se cancelan con excusas las visitas a quienes tienen un acento extranjero, se les exigen garantías abusivas o precios desorbitados. Aunque no existen datos oficiales sobre el número de afectados, algunos han dado el paso de denunciar. Pero son los menos: la mayoría de los inmigrantes, que tienen que afrontar cada día numerosos prejuicios, no contemplan presentarse en una comisaría o acudir a los tribunales.<br>Los propietarios de pisos tienen la sartén por el mango en un mercado que se ha tensionado hasta límites inéditos en España. A la hora de elegir inquilino, pueden poner sus condiciones, pero entre ellas no están los prejuicios raciales. Eso atenta contra el artículo 14 de la Constitución y contra la ley para la igualdad de trato de 2022, que prohíbe expresamente la discriminación en el acceso a la vivienda. Por supuesto, también la propiedad privada está protegida por la Constitución y por una ingente legislación. Pero en una sociedad democrática la libertad contractual no es absoluta: las líneas rojas son el racismo y la xenofobia.<br>Los límites legales, pues, existen. Y, desde luego, es deseable una mayor profesionalización del sector inmobiliario, que establezca protocolos contra estas prácticas y aumente la transparencia en las contrataciones. Pero son las autoridades —especialmente las autonómicas, competentes en vivienda— las responsables últimas de que se cumplan estas leyes, garantizando inspecciones eficaces y creando canales de denuncia accesibles y seguros para los más vulnerables.<br>El derecho a la vivienda y el principio de igualdad quedan en mera retórica legal si las autoridades no fijan medios para hacerlos efectivos. El racismo en el alquiler no se reduce a un mero fallo moral individual: es un problema público, que apela a toda la sociedad y exige políticas ambiciosas y valientes.<cite>El País, 19-2-2026</cite>`,
      preguntas: [
        { id: 'I.1.1', pts: 1, alto: 150, pal: '90-130 palabras', enun: 'Breve resumen del contenido del texto.', crit: C.resumen },
        { id: 'I.1.2', pts: 1, alto: 70, enun: 'Resuma, en un máximo de dos líneas, cuál es, a su juicio, la idea principal que se expone en este editorial.', crit: C.idea },
        { id: 'I.2', pts: 2, alto: 320, pal: '200-300 palabras', enun: 'Argumente sobre la siguiente cuestión: ¿Debe considerarse el racismo en el alquiler de viviendas un problema estrictamente privado o es una cuestión que concierne también a las instituciones públicas? Escriba para ello un texto de entre 200 y 300 palabras en registro formal.', crit: C.argu }
      ] }
  ]
};
window.TEMAS.push(T);
})();
