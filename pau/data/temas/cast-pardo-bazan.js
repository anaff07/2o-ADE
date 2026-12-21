/* Castellano · Lectura obligatoria: Cuentos de Emilia Pardo Bazán (selección oficial de 10). PAU junio 2026 («El tesoro») y modelo oficial 2025-2026. */
(() => {
const C = window.CAST_CRIT, O = window.CAST_ORTO;

/* los 10 cuentos en su línea del tiempo */
const libros = [['Cuentos de Marineda', 1892, ['El mechón blanco', 'El indulto'], '#2f5fa8'], ['Cuentos nuevos', 1894, ['El ruido', 'El tesoro'], '#a8854f'], ['Cuentos de amor', 1898, ['El fantasma', 'La perla rosa'], '#b8457a'], ['Cuentos trágicos', 1912, ['La resucitada', 'La cana'], '#6a6a64'], ['Cuentos de la tierra', 1922, ['Las medias rojas', 'La señorita Aglae'], '#2f9e8f']];
const figLibros = `<figure><svg viewBox="0 0 680 230" role="img" aria-label="Los diez cuentos de la selección oficial por libro y año">
  <line x1="30" y1="60" x2="650" y2="60" stroke="var(--line)" stroke-width="3"/>
  ${libros.map(([l, y, cs, c]) => { const x = 40 + (y - 1890) * 18.5; return `
  <circle cx="${x}" cy="60" r="8" fill="${c}"/><text x="${x}" y="40" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="15" fill="${c}">${y}</text>
  <rect x="${x - 62}" y="80" width="124" height="128" rx="14" fill="var(--card)" stroke="${c}" stroke-width="1.5"/>
  <text x="${x}" y="102" text-anchor="middle" font-family="Inter Tight" font-weight="700" font-size="11.5" fill="${c}">${l}</text>
  ${cs.map((t, j) => `<text x="${x}" y="${136 + j * 34}" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="12.5" fill="currentColor">«${t}»</text>`).join('')}`; }).join('')}
  <text x="650" y="225" text-anchor="end" font-family="Inter" font-size="10.5" fill="var(--mute)">Pardo Bazán escribió unos 600 cuentos</text>
</svg><figcaption>La selección oficial para la PAU (acta de la comisión de mayo de 2025): dos cuentos de cada libro. Todos se pueden leer gratis en la Biblioteca Virtual Miguel de Cervantes.</figcaption></figure>`;

/* realismo vs naturalismo */
const figMovs = `<div class="vs"><div><h4>Realismo</h4><ul><li>Reflejar la realidad de forma <b>objetiva</b>, como un espejo.</li><li>Personajes de la burguesía, ambientes urbanos y rurales cotidianos.</li><li>Narrador omnisciente, descripciones detalladas.</li><li>Galdós, Clarín, Valera, Pereda; Balzac, Flaubert.</li></ul></div>
<div><h4>Naturalismo</h4><ul><li>Llevar el realismo al extremo, con método «científico» (Zola, <i>La novela experimental</i>, 1880).</li><li><b>Determinismo</b>: herencia biológica y ambiente marcan la conducta.</li><li>Lo sórdido: miseria, violencia, enfermedad, instintos.</li><li>Pardo Bazán lo difunde en España con <i>La cuestión palpitante</i> (1883), pero <u>sin aceptar el determinismo</u>, por su fe católica (libre albedrío).</li></ul></div></div>`;

const T = {
  asig: 'cast', id: 'cast-pardo-bazan', titulo: 'Emilia Pardo Bazán: Cuentos', sub: 'Lectura obligatoria · 10 cuentos de la selección oficial',
  img: 'pardo-bazan', marca: '1894',
  explica: `
${ficha('pardo-bazan', 'Emilia Pardo Bazán', 'A Coruña, 1851 – Madrid, 1921', 'Novelista, cuentista, crítica y periodista. Condesa de Pardo Bazán, autodidacta y feminista. Introdujo el naturalismo en España, fue la primera catedrática de universidad (Literaturas neolatinas, Universidad Central, 1916) y luchó toda su vida por la educación de la mujer y se definía como feminista radical. La Real Academia la rechazó tres veces por ser mujer.')}

<h2><span class="n">1</span>Contexto: realismo y naturalismo</h2>
<p>Pardo Bazán escribe en la segunda mitad del siglo XIX, en la España de la <b>Restauración</b> (1874-1923): burguesía conservadora, caciquismo en el campo, una mujer sin derechos civiles ni acceso real a la educación. La novela es el género rey y el <span class="mk">cuento</span> vive en la prensa, donde ella publicó la mayoría de los suyos.</p>
${figMovs}
<div class="box clave">Respuesta tipo a «¿a qué movimiento pertenece?»: al <b>naturalismo</b> (o realismo naturalista) <u>moderado o católico</u>: toma de Zola la observación minuciosa, los ambientes sórdidos y la influencia del medio, pero rechaza el determinismo. En sus últimos cuentos aparecen también rasgos <b>simbolistas, espiritualistas y modernistas</b>, como en «El tesoro».</div>
${personas([['zola', 'Émile Zola', '1840-1902', 'Padre del naturalismo: Thérèse Raquin, Germinal'], ['galdos', 'Benito Pérez Galdós', '1843-1920', 'Fortunata y Jacinta, Episodios nacionales'], ['clarin', 'Leopoldo Alas, Clarín', '1852-1901', 'La Regenta, cuentos como «¡Adiós, Cordera!»']], 'Su mundo literario')}

<h2><span class="n">2</span>Su obra</h2>
<div class="tbl"><table><tbody>
<tr><td><b>Novela</b></td><td><i>La Tribuna</i> (1883, primera novela naturalista española, sobre las cigarreras), <i>Los pazos de Ulloa</i> (1886) y <i>La madre naturaleza</i> (1887), <i>Insolación</i> (1889)</td></tr>
<tr><td><b>Ensayo</b></td><td><i>La cuestión palpitante</i> (1883) sobre el naturalismo; artículos sobre «la mujer española»</td></tr>
<tr><td><b>Cuento</b></td><td>Unos 600: Cuentos de Marineda, de amor, sacroprofanos, trágicos, de la tierra…</td></tr>
</tbody></table></div>
<p>«Marineda» es el nombre literario de <b>A Coruña</b>, su ciudad natal.</p>
${foto('coruna', 'A Coruña, la «Marineda» de sus cuentos.')}

<h2><span class="n">3</span>Su idea del cuento</h2>
<p>Para Pardo Bazán el cuento <span class="cir">no es una novela pequeña</span>: tiene sus propias reglas. Debe ser <b>breve e intenso</b>, «un drama rápido», centrado en un solo conflicto, y avanzar hacia un <b>final sorprendente o impactante</b>, a menudo trágico. Por eso sus cuentos empiezan <i>in medias res</i>, tienen pocos personajes y un desenlace que golpea.</p>
<div class="stats"><div><b>1</b><span>conflicto</span></div><div><b>2-4</b><span>personajes</span></div><div><b>final</b><span>trágico o sorprendente</span></div></div>

<h2><span class="n">4</span>Los diez cuentos de la selección</h2>
${figLibros}
<h3>«El indulto» (Cuentos de Marineda, 1892)</h3>
<p>Antonia, lavandera de Marineda, vive aterrada: su marido asesinó a la madre de ella para robarle y espera en la cárcel la ejecución. Un <b>indulto</b> general por un acontecimiento real lo devuelve a casa; el miedo de Antonia es tan intenso que <u>muere de terror</u> la noche en que él vuelve. Temas: <b>violencia contra la mujer</b>, desprotección legal de la esposa, crítica a una justicia que no piensa en las víctimas. Rasgos naturalistas: ambiente humilde, brutalidad, detalle.</p>
<h3>«El tesoro» (Cuentos nuevos, 1894)</h3>
<p>Cuento <b>alegórico y simbólico</b>, de tono casi de cuento de hadas: Inés recibe de un brujo o mago un cofre que guarda «su inocencia», con la prohibición de abrirlo. La curiosidad la atormenta (monólogo interior en primera persona del inicio). Simbolismo: el <b>cofre</b> = la inocencia, la ignorancia en que se mantenía a las jóvenes; el <b>brujo</b> = la autoridad masculina que prohíbe saber; la curiosidad = deseo de conocimiento (ecos de Eva y Pandora). Crítica feminista: la educación de la mujer basada en la ignorancia. Fue la pregunta de <b>junio de 2026</b>.</p>
<h3>«Las medias rojas» (Cuentos de la tierra, 1922)</h3>
<p>Ildara, joven aldeana gallega, planea <b>emigrar a América</b>. Su padre, el tío Clodio, la ve con unas medias rojas que ella se ha comprado y, furioso al sospechar que se marcha, le da una paliza que le deja un <u>ojo dañado</u>: con ese defecto ya no podrá emigrar y queda atrapada en la aldea. Temas: <b>violencia machista</b> en el ámbito familiar, emigración, pobreza rural, el sueño de libertad truncado. Las medias rojas simbolizan el deseo, la coquetería y la huida.</p>
<h3>«La resucitada» (Cuentos trágicos, 1912)</h3>
<p>Dorotea, dada por muerta, despierta en el panteón y regresa a su casa. Su familia la recibe con <b>miedo y rechazo</b>, como a una aparecida, y ella comprende que ya no tiene sitio entre los vivos: vuelve por su propio pie al panteón. Temas: la muerte, la hipocresía familiar, la soledad. Ejemplo de final trágico y de la vertiente <b>fantástica o espiritual</b> de su última etapa.</p>
<h3>Los otros seis</h3>
<div class="tbl"><table><thead><tr><th>Cuento</th><th>Libro</th><th>Qué anotar al leerlo</th></tr></thead><tbody>
<tr><td>«El mechón blanco»</td><td>Cuentos de Marineda (1892)</td><td>Qué explica el mechón blanco del título y cómo se revela al final.</td></tr>
<tr><td>«El ruido»</td><td>Cuentos nuevos (1894)</td><td>Qué ruido es y qué representa; compáralo con el simbolismo de «El tesoro».</td></tr>
<tr><td>«El fantasma»</td><td>Cuentos de amor (1898)</td><td>Si lo sobrenatural es real o se explica; qué relación amorosa hay detrás.</td></tr>
<tr><td>«La perla rosa»</td><td>Cuentos de amor (1898)</td><td>El objeto como símbolo: quién la da, quién la pierde y qué revela.</td></tr>
<tr><td>«La cana»</td><td>Cuentos trágicos (1912)</td><td>Por qué es «trágico»: el desenlace y su causa.</td></tr>
<tr><td>«La señorita Aglae»</td><td>Cuentos de la tierra (1922)</td><td>Quién es Aglae, cómo la ve la aldea y qué crítica social hay.</td></tr>
</tbody></table></div>
<div class="box ojo">Estos seis los resumo solo con lo seguro: <b>léelos</b> en la Biblioteca Virtual Miguel de Cervantes (son cortos, 5-10 minutos cada uno) y anota tú el argumento y el desenlace. En la PAU preguntan título, protagonista, desenlace y simbolismo.</div>

<h2><span class="n">5</span>Temas y técnica</h2>
<div class="chips"><span class="chip">la mujer: violencia, educación, matrimonio</span><span class="chip">el amor y los celos</span><span class="chip">la muerte</span><span class="chip">el mundo rural gallego y la emigración</span><span class="chip">lo fantástico y lo simbólico</span><span class="chip">crítica social</span></div>
<div class="tbl"><table><tbody>
<tr><td><b>Narrador</b></td><td>Casi siempre omnisciente en 3.ª persona; a veces un narrador personaje que cuenta lo que le contaron (marco). Introduce <b>monólogos interiores</b> y estilo indirecto libre.</td></tr>
<tr><td><b>Estructura</b></td><td>Planteamiento rápido, nudo y desenlace sorprendente; elipsis.</td></tr>
<tr><td><b>Estilo</b></td><td>Descripciones precisas y sensoriales, galleguismos y habla popular en los diálogos, ironía, símbolos (objetos: medias, cofre, perla).</td></tr>
</tbody></table></div>
`,
  esquema: `
${caras([['pardo-bazan', 'Pardo Bazán'], ['zola', 'Zola'], ['galdos', 'Galdós'], ['clarin', 'Clarín']])}
<div class="blk"><h3>La autora</h3><div class="row"><b>1851-1921</b><span>A Coruña («Marineda») · feminista · primera catedrática · La cuestión palpitante (1883)</span></div><div class="row"><b>Movimiento</b><span>naturalismo católico (sin determinismo) + realismo; al final, simbolismo y espiritualismo</span></div><div class="row"><b>Novelas</b><span>La Tribuna · Los pazos de Ulloa · Insolación</span></div></div>
<div class="blk"><h3>El cuento</h3><div class="row"><b>Teoría</b><span>no es una novela corta: breve, intenso, un conflicto, final impactante</span></div><div class="row"><b>Técnica</b><span>omnisciente · monólogo interior · símbolos · habla popular</span></div></div>
<div class="blk"><h3>Los 10</h3><div class="row"><b>Marineda 1892</b><span>El mechón blanco · <span class="mk">El indulto</span> (Antonia muere de terror)</span></div><div class="row"><b>Nuevos 1894</b><span>El ruido · <span class="mk">El tesoro</span> (Inés, el cofre de la inocencia, alegoría feminista)</span></div><div class="row"><b>Amor 1898</b><span>El fantasma · La perla rosa</span></div><div class="row"><b>Trágicos 1912</b><span><span class="mk">La resucitada</span> (Dorotea vuelve al panteón) · La cana</span></div><div class="row"><b>Tierra 1922</b><span><span class="mk">Las medias rojas</span> (Ildara, tío Clodio, emigración frustrada) · La señorita Aglae</span></div></div>`,
  contexto: 'Emilia Pardo Bazán (1851-1921): naturalismo católico (La cuestión palpitante, 1883), feminismo, teoría del cuento como género propio (breve, intenso, final impactante). Selección oficial PAU: El mechón blanco y El indulto (Cuentos de Marineda, 1892); El ruido y El tesoro (Cuentos nuevos, 1894); El fantasma y La perla rosa (Cuentos de amor, 1898); La resucitada y La cana (Cuentos trágicos, 1912); Las medias rojas y La señorita Aglae (Cuentos de la tierra, 1922). El indulto: Antonia muere de terror al volver el marido indultado. Las medias rojas: Ildara, golpeada por su padre, pierde la posibilidad de emigrar. La resucitada: Dorotea vuelve al panteón. El tesoro: alegoría del cofre de la inocencia.',
  test: [
    { q: '¿En qué movimiento se sitúa principalmente la obra de Pardo Bazán?', o: ['Romanticismo', 'Naturalismo (moderado) y realismo', 'Modernismo', 'Vanguardias'], a: 1 },
    { q: '¿Qué obra suya difundió el naturalismo en España?', o: ['Los pazos de Ulloa', 'La cuestión palpitante', 'Insolación', 'La Tribuna'], a: 1 },
    { q: '¿Qué rasgo del naturalismo de Zola rechaza Pardo Bazán?', o: ['La observación', 'El determinismo', 'Los ambientes humildes', 'La descripción detallada'], a: 1, e: 'Por su fe católica defiende el libre albedrío.' },
    { q: '«Marineda» es el nombre literario de…', o: ['Vigo', 'Santiago', 'A Coruña', 'Ferrol'], a: 2 },
    { q: 'Para Pardo Bazán, el cuento…', o: ['Es una novela corta', 'Es un género propio, breve e intenso, con final impactante', 'Debe tener muchos personajes', 'Siempre acaba bien'], a: 1 },
    { q: '¿A qué libro pertenece «El tesoro»?', o: ['Cuentos de Marineda', 'Cuentos nuevos (1894)', 'Cuentos trágicos', 'Cuentos de la tierra'], a: 1 },
    { q: '¿A qué libro pertenece «Las medias rojas»?', o: ['Cuentos de amor', 'Cuentos nuevos', 'Cuentos de la tierra (1922)', 'Cuentos de Marineda'], a: 2 },
    { q: '¿A qué libro pertenece «El indulto»?', o: ['Cuentos de Marineda (1892)', 'Cuentos trágicos', 'Cuentos de amor', 'Cuentos de la tierra'], a: 0 },
    { q: '«La resucitada» y «La cana» pertenecen a…', o: ['Cuentos trágicos (1912)', 'Cuentos de amor', 'Cuentos nuevos', 'Cuentos de Marineda'], a: 0 },
    { q: '«El fantasma» y «La perla rosa» pertenecen a…', o: ['Cuentos de la tierra', 'Cuentos de amor (1898)', 'Cuentos trágicos', 'Cuentos nuevos'], a: 1 },
    { q: 'En «El indulto», Antonia…', o: ['Huye a América', 'Muere de terror cuando vuelve su marido', 'Mata a su marido', 'Se hace monja'], a: 1 },
    { q: 'En «Las medias rojas», Ildara no puede emigrar porque…', o: ['No tiene dinero', 'Su padre la golpea y le daña un ojo', 'Se casa', 'Enferma'], a: 1 },
    { q: 'En «La resucitada», Dorotea…', o: ['Es recibida con alegría', 'Vuelve por su propia voluntad al panteón al sentirse rechazada', 'Se venga de su familia', 'Huye con un amante'], a: 1 },
    { q: 'En «El tesoro», el cofre simboliza…', o: ['La riqueza', 'La inocencia de Inés', 'El matrimonio', 'La religión'], a: 1 },
    { q: 'El primer párrafo de «El tesoro» es…', o: ['Un diálogo', 'Un monólogo interior en primera persona', 'Una carta', 'Una descripción'], a: 1 },
    { q: '¿Qué tipo de narrador predomina en sus cuentos?', o: ['Omnisciente en 3.ª persona', 'Narrador testigo siempre', '2.ª persona', 'Narrador protagonista siempre'], a: 0 },
    { q: '¿Qué novela suya trata de las cigarreras de A Coruña?', o: ['La Tribuna', 'Insolación', 'Los pazos de Ulloa', 'Morriña'], a: 0 },
    { q: 'Un tema central de su obra es…', o: ['La guerra de Cuba', 'La situación de la mujer', 'La ciencia ficción', 'El exilio'], a: 1 },
    { q: '¿Qué cargo universitario ocupó Pardo Bazán?', o: ['Rectora', 'Catedrática de Literaturas neolatinas en la Universidad Central', 'Decana', 'Ninguno'], a: 1 },
    { q: '¿Quién escribió La Regenta?', o: ['Galdós', 'Clarín', 'Valera', 'Pereda'], a: 1 },
    { q: 'Los ganchos o agentes de emigración de «Las medias rojas» rechazan a…', o: ['Los menores', 'Las personas con defectos físicos', 'Los casados', 'Los analfabetos'], a: 1 },
    { q: 'El naturalismo explica la conducta humana por…', o: ['La providencia', 'La herencia y el ambiente', 'El azar', 'Los sueños'], a: 1 }
  ],
  pau: [
    { corto: 'Junio 2026', fuente: 'PAU Junio 2026 · Bloque III (Pardo Bazán, «El tesoro»)', intro: 'Contesta <b>2 de las 3</b> preguntas (1,5 p cada una). Fíjate en el máximo de líneas.', orto: O,
      doc: `<b>EL TESORO</b><br>–Bueno, ya sé que no debo abrir ni romper ese cofrecito. Corriente: no lo abriré, ni lo romperé. Pero ¿y si Dios quiere que se abra solo? Lo que es entonces…, entonces sí que, pese a quien pese, me entero de lo que hay guardado en él. ¿Se abrirá? Dios mío, ¡que se abra! La estantigua del brujo aquel me dijo que el cofre encierra mi inocencia. Eso precisamente es lo que me hace rabiar. Si me hubiese dicho que encerraba una flor, una alhaja, una mariposita, una cinta, un pomo de esencia…, ¡bah!, entonces, un comino se me importaría verlo. ¡Pero mi inocencia! Si no tuviese curiosidad, sería yo de palo. ¿Cómo será una inocencia? Nunca me enseñaron por ahí inocencia alguna. ¿Será verde? ¿Será azul? ¿Será colorada? ¿Será larga? ¿Será redonda? ¿Será linda? ¿Será horrible? ¿Pícara? ¿Tendrá veneno? ¿Será un gusano? ¿Será…? ¡Válgame Dios! ¡Pues si ya me ha levantado jaqueca la inocencia maldita!<br>En estos dares y tomares y cavilaciones y discursos andaba Inés, y todos venían a parar en ganas de mandar a paseo las prohibiciones del mágico y abrir el cofrecillo, en vista de que ninguna probabilidad tenía a su favor la hipótesis de que solo y por su propia virtud se abriese. No obstante, el recelo la contenía y el encantado cofre permanecía intacto.<cite>Emilia Pardo Bazán, «El tesoro», Cuentos nuevos (1894)</cite>`,
      preguntas: [
        { id: 'III.1', pts: 1.5, alto: 220, pal: 'máx. 12 líneas', enun: 'El texto pertenece al cuento «El tesoro», que a su vez forma parte de la serie Cuentos nuevos (1894). ¿Cuál es el tema principal de este relato? ¿Nos encontramos ante un cuento romántico, naturalista o modernista? Responda y justifique por qué. Hallará en el relato una narrativa onírica, alegórica y simbólica en la que todo representa algo. A partir de esta idea, describa a la protagonista. ¿Qué sabemos de ella? Responda a todo en un máximo de 12 líneas.', crit: C.lit },
        { id: 'III.2', pts: 1.5, alto: 170, pal: 'máx. 8 líneas', enun: '¿Quién habla en el texto? Comprobamos que el primer párrafo está escrito en primera persona, pero ¿se trata del punto de vista narrativo de todo el relato o de un monólogo interior ocasional que excepcionalmente se incluye en la historia? Justifique las respuestas. Responda en un máximo de 8 líneas.', crit: C.lit },
        { id: 'III.3', pts: 1.5, alto: 220, pal: 'máx. 12 líneas', enun: 'En el contexto alegórico en el que se desarrolla el cuento, ¿qué simboliza el cofre? ¿Qué representa el brujo? ¿En qué detalles del relato observamos el enfoque feminista de Emilia Pardo Bazán? En síntesis, ¿cuál es la crítica social de la narración? Responda razonadamente a todas las cuestiones en un máximo de 12 líneas.', crit: C.lit }
      ] },
    { corto: 'Modelo oficial', fuente: 'Modelo de examen de la comisión (acta de mayo de 2025) · Bloque III', intro: 'Modelo publicado por la comisión de la materia. El fragmento es de un cuento que no está en la selección final, pero las preguntas son del tipo que cae.', orto: O,
      doc: `Cuando Cipriana disponía de un par de horas, se iba a la playa. Mojando con delicia sus curtidos pies en las pozas que deja al retirarse la marea, recogía mariscada, cangrejos, mejillones, lapas, nurichas, almejones, y vendía su recolección por una o dos perrillas, a las pescantinas que iban a Marineda. En un andrajo envolvía su tesoro y lo llevaba siempre en el seno. Aquello era para mercar un pañuelo de la cabeza... ¿Qué se habían ustedes figurado? ¿Qué no tenía Cipriana sus miajas de coquetería?<br>Sí, señor: Sus doce años se acercaban a trece, y en las pozas, en aquel agua tan límpida y tan clara que espejeaba al sol, Cipriana se había visto cubierta la cabeza con un trapo sucio... El pañuelo es la gala de las mocitas en la aldea, su lujo, su victoria. Lucir un pañuelo de colorines el día de fiesta; un pañuelo de seda azul y naranja... ¿Qué no haría la chicuela por conseguirlo? Su padre se lo había prometido para el primer lance bueno; ¡y quién sabe si el ansia de regalar a la hija aquel pedazo de seda charro y vistoso había impulsado al marinero a echarse a la mar en ocasión de peligro!<cite>Emilia Pardo Bazán</cite>`,
      preguntas: [
        { id: 'III.1', pts: 1.5, alto: 220, pal: 'máx. 12 líneas', enun: '¿A qué movimiento literario de la segunda mitad del siglo XIX pertenece la obra de Emilia Pardo Bazán? Indique tres características que definan dicho movimiento y cite, al menos, a tres autores de esa misma corriente literaria y una de sus obras más representativas. Según la condesa de Pardo Bazán, el cuento no es un derivado menor de la novela sino algo distinto, que se rige por sus propias reglas. ¿Está de acuerdo con esta afirmación? Razone su respuesta en un máximo de 12 líneas.', crit: C.lit },
        { id: 'III.2', pts: 1.5, alto: 220, pal: 'máx. 12 líneas', enun: 'Este fragmento pertenece a un cuento breve cuya protagonista es Cipriana. Describa al personaje, sus circunstancias personales y lo que significa o simboliza ese «pañuelo» de seda para ella. Razone su respuesta en un máximo de 12 líneas. (En el modelo se preguntaba también por el título y el desenlace; aquí, al no ser un cuento de la selección, céntrate en el fragmento.)', crit: C.lit }
      ] }
  ]
};
window.TEMAS.push(T);
})();
