/* Castellano · Morfología, léxico y modalización (Bloque II). Preguntas de la PAU 2026. */
(() => {
const C = window.CAST_CRIT, O = window.CAST_ORTO;
const ORI = ' Orientación de la app (no forma parte del criterio oficial): ';

/* anatomía de una palabra */
const figPalabra = `<figure><svg viewBox="0 0 680 210" role="img" aria-label="Estructura de la palabra desordenadas">
  ${[['des', 'prefijo', '#2f5fa8', 'morfema derivativo'], ['orden', 'lexema', '#a8854f', 'significado léxico'], ['ad', 'sufijo', '#2f5fa8', 'morfema derivativo'], ['a', 'género', '#b8457a', 'morfema flexivo'], ['s', 'número', '#b8457a', 'morfema flexivo']].map(([m, n, c, d], i, a) => {
    const w = [110, 170, 110, 90, 90][i], x = 20 + [0, 110, 280, 390, 480].map(v => v * 1.15)[i];
    return `<rect x="${x}" y="30" width="${w}" height="74" rx="14" fill="var(--card)" stroke="${c}" stroke-width="2.5"/>
    <text x="${x + w / 2}" y="78" text-anchor="middle" font-family="Georgia" font-size="34" fill="currentColor">${m}</text>
    <text x="${x + w / 2}" y="128" text-anchor="middle" font-family="Inter Tight" font-weight="700" font-size="13.5" fill="${c}">${n}</text>
    <text x="${x + w / 2}" y="146" text-anchor="middle" font-family="Inter" font-size="10.5" fill="var(--mute)">${d}</text>`;
  }).join('')}
  <path d="M32 170 H${20 + 390 * 1.15 - 8}" stroke="#2f5fa8" stroke-width="2"/><text x="40" y="190" font-family="Caveat" font-size="19" fill="#2f5fa8">base léxica + derivativos: crean palabras nuevas</text>
  <path d="M${20 + 390 * 1.15} 170 H660" stroke="#b8457a" stroke-width="2"/><text x="${20 + 390 * 1.15 + 6}" y="190" font-family="Caveat" font-size="19" fill="#b8457a">flexivos: gramática</text>
</svg><figcaption><b>desordenadas</b>: adjetivo (participio adjetivado) derivado. En la PAU hay que <u>segmentar</u>, <u>nombrar</u> cada morfema, dar la <u>categoría</u> y la <u>clase por su formación</u>.</figcaption></figure>`;

/* árbol de relaciones semánticas */
const figSemantica = `<figure><svg viewBox="0 0 680 190" role="img" aria-label="Relaciones de significado">
  <rect x="270" y="12" width="140" height="34" rx="17" fill="#a8854f"/><text x="340" y="34" text-anchor="middle" font-family="Inter" font-weight="700" font-size="13" fill="#fff">vivienda</text>
  <text x="430" y="34" font-family="Caveat" font-size="18" fill="var(--gold)">hiperónimo</text>
  <path d="M340 46 V62 M130 62 H550 M130 62 V76 M270 62 V76 M410 62 V76 M550 62 V76" stroke="var(--line)" stroke-width="2" fill="none"/>
  ${['piso', 'chalé', 'apartamento', 'casa'].map((w, i) => `<rect x="${80 + i * 140}" y="76" width="100" height="30" rx="15" fill="var(--card)" stroke="var(--line)"/><text x="${130 + i * 140}" y="96" text-anchor="middle" font-family="Inter" font-size="13" fill="currentColor">${w}</text>`).join('')}
  <text x="20" y="96" font-family="Caveat" font-size="18" fill="var(--mute)">hipónimos</text>
  <text x="550" y="128" text-anchor="middle" font-family="Inter" font-size="11.5" fill="var(--mute)">casa ↔ hogar: sinónimos</text>
  <text x="130" y="128" text-anchor="middle" font-family="Inter" font-size="11.5" fill="var(--mute)">piso ↔ cocina, baño: holónimo / merónimos</text>
  <text x="340" y="160" text-anchor="middle" font-family="Inter" font-size="12" fill="currentColor">inquilino ↔ propietario: antónimos recíprocos · caro ↔ barato: antónimos graduales</text>
  <text x="340" y="180" text-anchor="middle" font-family="Inter" font-size="11.5" fill="var(--mute)">vivienda, alquiler, inquilino, propietario, fianza…: mismo campo semántico</text>
</svg><figcaption>Las relaciones de significado que pide el nivel léxico-semántico, con palabras del editorial de julio de 2026.</figcaption></figure>`;

const T = {
  asig: 'cast', id: 'cast-morfologia', titulo: 'Morfología, léxico y modalización', sub: 'Estructura de la palabra, relaciones de significado y la huella del autor · Bloque II',
  img: 'hero-cast', marca: 'lex',
  explica: `
<p>El Bloque II tiene cuatro niveles posibles: <b>sintaxis</b> (tema aparte), <b>morfología</b>, <b>léxico</b> y <b>modalización</b>. Cada examen elige <span class="mk">tres</span>; en cada uno contestas 2 de 3 preguntas (1 punto por nivel). En 2026 cayeron sintaxis, morfología y modalización en junio, y sintaxis, modalización y léxico en julio.</p>

<h2><span class="n">1</span>Morfología: la estructura de la palabra</h2>
${figPalabra}
<div class="tbl"><table><thead><tr><th>Morfema</th><th>Qué aporta</th><th>Ejemplos</th></tr></thead><tbody>
<tr><td><b>Lexema o raíz</b></td><td>El significado léxico</td><td><u>pastel</u>-era, <u>vej</u>-ez</td></tr>
<tr><td><b>Prefijo</b> (derivativo)</td><td>Delante; cambia el significado, no la categoría</td><td><u>des</u>-orden, <u>anti</u>-racista, <u>re</u>-alimentar</td></tr>
<tr><td><b>Sufijo</b> (derivativo)</td><td>Detrás; puede cambiar la categoría</td><td>dedica-<u>ción</u>, profesion-<u>al</u>-<u>iza</u>-<u>ción</u>, cas-<u>ill</u>-a</td></tr>
<tr><td><b>Interfijo</b></td><td>Entre lexema y sufijo, sin significado</td><td>hum-<u>ar</u>-eda, pan-<u>ec</u>-illo, polv-<u>ar</u>-eda</td></tr>
<tr><td><b>Flexivos nominales</b></td><td>Género y número</td><td>american-<u>a</u>-<u>s</u></td></tr>
<tr><td><b>Flexivos verbales</b></td><td>Vocal temática, tiempo-modo-aspecto, persona-número</td><td>cant-<u>a</u>-<u>ba</u>-<u>mos</u></td></tr>
</tbody></table></div>
<h3>Clases de palabras según su formación</h3>
<div class="tbl"><table><tbody>
<tr><td><b>Simple</b></td><td>un lexema + (flexivos)</td><td>mano, casa, vivir</td></tr>
<tr><td><b>Derivada</b></td><td>lexema + prefijo y/o sufijo</td><td>dedicación, casilla, pastelera, desconfiar</td></tr>
<tr><td><b>Compuesta</b></td><td>dos o más lexemas</td><td>norteamericana, videojuego, sobremesa, sacacorchos</td></tr>
<tr><td><b>Parasintética</b></td><td>prefijo + lexema + sufijo a la vez (no existen *envejo ni *vejecer) o composición + derivación</td><td>en-vej-ecer, en-tristecer, a-compañ-ar, quinceañero</td></tr>
<tr><td><b>Acrónimo / sigla</b></td><td>iniciales o fragmentos</td><td>CIS, ONU, ovni, Renfe</td></tr>
<tr><td><b>Acortamiento</b></td><td>se recorta la palabra</td><td>profe, bici, cole</td></tr>
</tbody></table></div>
<div class="box ojo">Prueba de la <b>parasíntesis</b>: si quitas el prefijo o el sufijo, la palabra no existe. <i>envejecer</i>: *vejecer, *envejo → parasintética. <i>Envejecimiento</i> se forma después sobre ella, por sufijación (<i>envejecer</i> + <i>-miento</i>), y por eso se clasifica como derivada.</div>
<h3>Valores de los sufijos (pregunta de junio de 2026)</h3>
<div class="chips"><span class="chip">-ción, -miento: acción o efecto</span><span class="chip">-dor, -ero, -ista: agente, oficio</span><span class="chip">-ez, -dad, -ura: cualidad</span><span class="chip">-al, -oso, -ble: adjetivos</span><span class="chip">-izar, -ecer: verbos</span><span class="chip">-mente: adverbios</span><span class="chip">-ano, -ense, -eño: gentilicios</span><span class="chip">-illo, -ito: diminutivo</span><span class="chip">-azo, -ón: aumentativo</span><span class="chip">-ucho, -ejo: despectivo</span></div>
<h3>Categorías gramaticales</h3>
<p>Variables: <b>sustantivo, adjetivo, determinante, pronombre, verbo</b>. Invariables: <b>adverbio, preposición, conjunción</b> (e interjección). Justifica con criterios <u>morfológicos</u> (qué flexión admite), <u>sintácticos</u> (qué función hace) y <u>semánticos</u>.</p>

<h2><span class="n">2</span>Léxico y semántica</h2>
${figSemantica}
<div class="tbl"><table><tbody>
<tr><td><b>Sinonimia</b></td><td>mismo significado en un contexto</td><td>perversa / malvada</td></tr>
<tr><td><b>Antonimia</b></td><td>graduales, complementarios, recíprocos</td><td>caro/barato · vivo/muerto · comprar/vender</td></tr>
<tr><td><b>Hiperonimia / hiponimia</b></td><td>general / particular</td><td>vivienda → piso</td></tr>
<tr><td><b>Holonimia / meronimia</b></td><td>todo / parte</td><td>casa → cocina</td></tr>
<tr><td><b>Polisemia</b></td><td>una palabra, varios significados relacionados</td><td>gueto (barrio judío / zona marginada)</td></tr>
<tr><td><b>Homonimia</b></td><td>palabras distintas que suenan o se escriben igual</td><td>vino (bebida) / vino (de venir)</td></tr>
<tr><td><b>Denotación / connotación</b></td><td>significado objetivo / valores añadidos</td><td>«señora mayor»: connotación de vejez y estorbo</td></tr>
<tr><td><b>Campo semántico</b></td><td>palabras de la misma categoría que comparten rasgos</td><td>racismo, xenofobia, discriminación, prejuicio</td></tr>
<tr><td><b>Locución / colocación / paremia</b></td><td>combinación fija / frecuente / refrán</td><td>tener la sartén por el mango · líneas rojas · «a quien madruga…»</td></tr>
</tbody></table></div>

<h2><span class="n">3</span>Modalización: cómo se nota el autor</h2>
<p>La <b>modalización</b> son las marcas lingüísticas con que el emisor muestra su <span class="mk">actitud</span> ante lo que dice y ante el lector. Es la pregunta más «de comentario»: hay que señalar el rasgo, <u>citarlo</u> y explicar su <u>efecto</u>.</p>
<div class="tbl"><table><thead><tr><th>Marca</th><th>Ejemplo PAU 2026</th><th>Efecto</th></tr></thead><tbody>
<tr><td><b>Deíxis personal</b></td><td>«mi cara», «te coloca» (tú genérico); «nuestra sociedad»</td><td>Implicar al lector, generalizar la experiencia, crear complicidad</td></tr>
<tr><td><b>Léxico valorativo</b></td><td>«expresión horrible», «perversa combinación», «lamentable»</td><td>Juicio negativo explícito</td></tr>
<tr><td><b>Modalidad oracional</b></td><td>exclamativas, interrogativas retóricas, exhortativas</td><td>Expresividad, apelar al lector</td></tr>
<tr><td><b>Figuras retóricas</b></td><td>«casilla de salida», «mides las palabras» (metáforas), «tormenta perfecta»</td><td>Hacer visual una idea abstracta</td></tr>
<tr><td><b>Registro coloquial</b></td><td>«qué pasa, tronco», «empollar», «tener tema»</td><td>Ironía, cercanía, imitar otra voz</td></tr>
<tr><td><b>Datos y cifras</b></td><td>«el 99 % de las agencias», «10 millones»</td><td>Objetividad aparente, argumento de autoridad</td></tr>
<tr><td><b>Marcas tipográficas</b></td><td>paréntesis, comillas, cursiva, guiones, puntos suspensivos</td><td>Incisos, ironía, distanciamiento</td></tr>
<tr><td><b>Modalizadores</b></td><td>«por supuesto», «desde luego», «realmente», «quizá»</td><td>Certeza o duda</td></tr>
</tbody></table></div>
<div class="box ej">Junio 2026: los paréntesis de «(siempre son los hijos los que empiezan)» introducen un <b>inciso</b> en el que la autora, en un aparte con el lector, generaliza su experiencia (presente gnómico: verdad general) y le da un tono confidencial y algo resignado.</div>
`,
  esquema: `
<div class="blk"><h3>Morfología</h3><div class="row"><b>Morfemas</b><span>lexema · prefijo · sufijo · interfijo · flexivos (género, número, VT, TMA, PN)</span></div><div class="row"><b>Formación</b><span>simple · derivada · compuesta · <span class="mk">parasintética</span> (sin uno de los afijos no existe) · acrónimo · acortamiento</span></div><div class="row"><b>Respuesta</b><span>segmentar → nombrar → categoría → clase</span></div></div>
<div class="blk"><h3>Léxico</h3><div class="row"><b>Relaciones</b><span>sinonimia · antonimia (gradual, complementaria, recíproca) · hiperonimia · holonimia · polisemia / homonimia</span></div><div class="row"><b>Otros</b><span>denotación / connotación · campo semántico · locución · colocación · paremia</span></div></div>
<div class="blk"><h3>Modalización</h3><div class="row"><b>Marca</b><span>deíxis · valorativos · modalidad oracional · figuras · registro · cifras · tipografía · modalizadores</span></div><div class="row"><b>Respuesta</b><span>rasgo + cita + <span class="mk">efecto</span> en el lector</span></div></div>`,
  contexto: 'Bloque II de Castellano: morfología (segmentación en lexema, prefijos, sufijos, interfijos y morfemas flexivos; categoría; clase por formación: simple, derivada, compuesta, parasintética, acrónimo, acortamiento), léxico-semántica (sinonimia, antonimia, hiperonimia, holonimia, polisemia, connotación, campo semántico, locuciones) y modalización (deíxis, léxico valorativo, figuras retóricas, registro, marcas tipográficas, modalidades oracionales).',
  lab: [
    { tipo: 'morf', fuente: 'PAU junio 2026 (II.2.2)', palabra: 'norteamericana', ctx: 'música de película norteamericana', seg: [['norte', 0], ['americ', 0], ['an', 2], ['a', 4]], cat: 'adjetivo', form: 2, exp: 'Dos lexemas (<i>norte</i> + <i>americ-</i>), sufijo derivativo gentilicio <i>-an-</i> y morfema flexivo de género femenino <i>-a</i> (número singular: morfema cero). Es un adjetivo (complementa a «película» y concuerda con ella) y una palabra <b>compuesta</b>; algunos manuales la clasifican como compuesta y derivada a la vez, lo que también se acepta si se justifica.' },
    { tipo: 'morf', fuente: 'PAU junio 2026 (II.2.3)', palabra: 'envejecimiento', ctx: 'tanto para la muerte como para el envejecimiento', seg: [['en', 1], ['vej', 0], ['ec', 2], ['i', 6], ['miento', 2]], cat: 'sustantivo', form: 1, exp: 'Prefijo <i>en-</i>, lexema <i>vej-</i> (de <i>viejo</i>), sufijo verbalizador <i>-ec-</i>, vocal temática <i>-i-</i> y sufijo nominalizador <i>-miento</i> (acción y efecto). El verbo base <i>envejecer</i> es parasintético (no existen *vejecer ni *envejar); el sustantivo se forma sobre él por sufijación: <b>derivada</b>. Sí tiene prefijo: <i>en-</i>, con valor de «llegar a un estado».' },
    { tipo: 'morf', fuente: 'PAU junio 2026 (II.2.3)', palabra: 'dedicación', ctx: 'con ese mimo, con esa dedicación', seg: [['dedic', 0], ['a', 6], ['ción', 2]], cat: 'sustantivo', form: 1, exp: 'Lexema <i>dedic-</i>, vocal temática <i>-a-</i> del verbo <i>dedicar</i> y sufijo <i>-ción</i> (acción y efecto). Sustantivo <b>derivado</b>. No tiene prefijo: <i>de-</i> no se separa porque *dicar no existe en español.' },
    { tipo: 'morf', fuente: 'PAU julio 2026 (texto)', palabra: 'profesionalización', ctx: 'una mayor profesionalización del sector', seg: [['profesion', 0], ['al', 2], ['iz', 2], ['a', 6], ['ción', 2]], cat: 'sustantivo', form: 1, exp: 'Cadena de sufijos: <i>profesión</i> → <i>profesion-al</i> (adjetivo) → <i>profesional-iz-a-r</i> (verbo) → <i>profesionaliza-ción</i> (sustantivo). Sustantivo <b>derivado</b>.' },
    { tipo: 'morf', fuente: 'PAU junio 2026 (texto)', palabra: 'casilla', ctx: 'te coloca en la casilla de salida', seg: [['cas', 0], ['ill', 2], ['a', 4]], cat: 'sustantivo', form: 1, exp: 'Lexema <i>cas-</i>, sufijo derivativo diminutivo <i>-ill-</i> (lexicalizado: hoy «casilla» es cada cuadro de un tablero) y morfema de género. Sustantivo <b>derivado</b>.' },
    { tipo: 'morf', fuente: 'PAU junio 2026 (texto)', palabra: 'pastelera', ctx: 'una crema pastelera', seg: [['pastel', 0], ['er', 2], ['a', 4]], cat: 'adjetivo', form: 1, exp: 'Lexema <i>pastel</i>, sufijo <i>-er-</i> (relación o pertenencia) y morfema de género femenino. En «crema pastelera» es un adjetivo (CN de «crema»): <b>derivado</b>.' },
    { tipo: 'morf', fuente: 'PAU junio 2026 (texto)', palabra: 'videojuegos', ctx: 'empollar términos de videojuegos', seg: [['video', 0], ['juego', 0], ['s', 5]], cat: 'sustantivo', form: 2, exp: 'Dos lexemas (<i>video-</i> + <i>juego</i>) y el morfema de número plural <i>-s</i>. Sustantivo <b>compuesto</b>.' },
    { tipo: 'morf', fuente: 'Práctica', palabra: 'entristecer', seg: [['en', 1], ['trist', 0], ['ec', 2], ['e', 6], ['r', 7]], cat: 'verbo', form: 3, exp: 'Prefijo <i>en-</i>, lexema <i>trist-</i>, sufijo <i>-ec-</i>, vocal temática <i>-e-</i> y morfema de infinitivo <i>-r</i>. <b>Parasintética</b>: no existen *tristecer ni *entristar.' },
    { tipo: 'morf', fuente: 'PAU junio 2026 (II.2.3)', palabra: 'acompañado', ctx: 'quien ya no quiere seguir siendo acompañado', seg: [['a', 1], ['compañ', 0], ['a', 6], ['d', 7], ['o', 4]], cat: 'verbo', form: 3, exp: 'Prefijo <i>a-</i>, lexema <i>compañ-</i>, vocal temática <i>-a-</i>, morfema de participio <i>-d-</i> y morfema de género <i>-o</i>. Es una forma verbal (participio de la pasiva «ser acompañado»). El verbo <i>acompañar</i> es <b>parasintético</b> (a + compaña + ar): el prefijo <i>a-</i> forma verbos a partir de sustantivos.' },
    { tipo: 'marca', fuente: 'PAU junio 2026 · modalización', q: 'Toca las <b>marcas de modalización</b> (deíxis personal, léxico valorativo, figuras) de este fragmento.', texto: 'Tenía que pasar y pasó, porque es ley de vida, esa expresión {horrible|adjetivo valorativo negativo} que sirve tanto para la muerte como para el envejecimiento, pero nunca para nada bueno. Nadie {te|deíxis de 2.ª persona generalizadora: implica al lector} dice que sea ley de vida enamorarse. Ese pequeño gesto, esa {nimiedad,|sustantivo valorativo que minimiza el gesto} {te|2.ª persona generalizadora} coloca de pronto en la {casilla de salida.|metáfora del juego de mesa: volver a empezar}', nota: 'La autora mezcla la 1.ª persona (su experiencia) con un <b>tú generalizador</b> para que cualquier madre o padre se reconozca.' },
    { tipo: 'marca', fuente: 'PAU julio 2026 · modalización', q: 'Toca los elementos que dan al editorial <b>apariencia de objetividad</b> (cifras, fuentes y datos).', texto: 'El problema que más preocupa a los españoles, {según el CIS,|cita de fuente oficial: argumento de autoridad} es la vivienda, que se ha encarecido {un 70%|cifra porcentual} en los últimos 10 años. {el 99%|cifra que impacta al lector} de las agencias inmobiliarias aceptan cláusulas racistas, {según datos de Provivienda|segunda fuente} de 2025. Los ciudadanos procedentes de otros países suponen ya {la quinta parte|dato proporcional} de nuestra sociedad.', nota: 'Las cifras y fuentes funcionan como <b>argumentos de autoridad y de cantidad</b>: el emisor convence sin parecer subjetivo. Fíjate en el posesivo «<u>nuestra</u> sociedad»: inclusión del lector.' }
  ],
  test: [
    { q: '¿Qué morfema aporta el significado léxico?', o: ['El sufijo', 'El lexema o raíz', 'El morfema de número', 'El interfijo'], a: 1 },
    { q: '¿Qué tipo de morfemas son el género y el número?', o: ['Derivativos', 'Flexivos', 'Interfijos', 'Prefijos'], a: 1 },
    { q: '«Envejecer» es…', o: ['Simple', 'Compuesta', 'Parasintética', 'Acrónimo'], a: 2, e: 'No existen *vejecer ni *envejo.' },
    { q: '«Videojuego» es…', o: ['Derivada', 'Compuesta', 'Parasintética', 'Simple'], a: 1 },
    { q: '«Dedicación» es…', o: ['Simple', 'Derivada por sufijación', 'Compuesta', 'Parasintética'], a: 1 },
    { q: 'El sufijo «-miento» significa…', o: ['Cualidad', 'Acción o efecto', 'Lugar', 'Diminutivo'], a: 1 },
    { q: 'El sufijo «-ano» en «norteamericano» es…', o: ['Diminutivo', 'Gentilicio', 'Despectivo', 'Verbalizador'], a: 1 },
    { q: '«CIS» u «ONU» son…', o: ['Acortamientos', 'Siglas o acrónimos', 'Compuestas', 'Parasintéticas'], a: 1 },
    { q: '«Profe» es un ejemplo de…', o: ['Acortamiento', 'Sigla', 'Derivación', 'Composición'], a: 0 },
    { q: '¿Qué morfema puede cambiar la categoría de la palabra?', o: ['El prefijo', 'El sufijo derivativo', 'El morfema de número', 'El de género'], a: 1, e: 'dedicar (verbo) → dedicación (sustantivo).' },
    { q: '«Comprar / vender» son antónimos…', o: ['Graduales', 'Complementarios', 'Recíprocos', 'Sinónimos'], a: 2 },
    { q: '«Caro / barato» son antónimos…', o: ['Graduales', 'Complementarios', 'Recíprocos', 'Homónimos'], a: 0 },
    { q: '«Vivienda» respecto a «piso» es…', o: ['Hipónimo', 'Hiperónimo', 'Merónimo', 'Sinónimo'], a: 1 },
    { q: '«Cocina» respecto a «casa» es…', o: ['Hiperónimo', 'Merónimo', 'Antónimo', 'Holónimo'], a: 1 },
    { q: 'Una palabra con varios significados relacionados es…', o: ['Homónima', 'Polisémica', 'Sinónima', 'Parónima'], a: 1 },
    { q: '«Tener la sartén por el mango» es…', o: ['Una colocación', 'Una locución', 'Un refrán', 'Una sigla'], a: 1 },
    { q: 'La connotación es…', o: ['El significado del diccionario', 'Los valores subjetivos añadidos al significado', 'La etimología', 'La categoría gramatical'], a: 1 },
    { q: '¿Qué es la modalización?', o: ['La clasificación de las oraciones', 'Las marcas con que el emisor muestra su actitud', 'El resumen del texto', 'La estructura del texto'], a: 1 },
    { q: '«Expresión horrible» es un ejemplo de…', o: ['Deíxis', 'Léxico valorativo', 'Dato objetivo', 'Conector'], a: 1 },
    { q: 'El «tú» de «Nadie te dice que…» es…', o: ['Un tú real que se dirige al lector concreto', 'Un tú generalizador que implica a cualquiera', 'Un error', 'Una pasiva'], a: 1 },
    { q: '«Te coloca en la casilla de salida» contiene una…', o: ['Hipérbole', 'Metáfora', 'Anáfora', 'Aliteración'], a: 1 },
    { q: 'Las cifras y las fuentes en un editorial dan…', o: ['Subjetividad', 'Apariencia de objetividad y autoridad', 'Humor', 'Coloquialidad'], a: 1 },
    { q: '«Nuestra sociedad» es un caso de…', o: ['Deíxis personal inclusiva', 'Metáfora', 'Pasiva refleja', 'Antonimia'], a: 0 },
    { q: 'Los paréntesis en un artículo de opinión suelen…', o: ['Marcar una cita', 'Introducir un inciso o aparte con el lector', 'Indicar el título', 'Señalar un error'], a: 1 }
  ],
  pau: [
    { corto: 'Junio 2026', fuente: 'PAU Junio 2026 · II.2 Morfología y II.3 Modalización', intro: 'Sobre «Soltar la mano» (puedes leerlo en el tema «Comprensión y producción de textos»). En cada nivel contestas 2 de 3.', orto: O,
      preguntas: [
        { id: 'II.2.1', pts: 0.5, alto: 130, enun: 'Identifique dos palabras del texto (que no sean verbos) en las que en cada una de ellas haya un sufijo diferente. Diga qué significado aporta cada sufijo a cada una de las palabras y ofrezca otras dos palabras (de fuera del texto) que contengan esos mismos sufijos.', crit: C.lengua + ORI + 'por ejemplo envejecimiento (-miento, acción y efecto: crecimiento, sufrimiento), dedicación (-ción, acción y efecto: canción, educación), pastelera (-era, relación/oficio: panadera), casilla (-illa, diminutivo lexicalizado), norteamericana (-ana, gentilicio).' },
        { id: 'II.2.2', pts: 0.5, alto: 130, enun: 'Analice la estructura interna de la palabra «norteamericana» (l. 1) descomponiéndola en sus formantes morfológicos básicos e indicando expresamente el tipo de morfemas que se advierten en ella. A continuación, señale la categoría léxica a la que pertenece y la clase en la que se incluye según su proceso de formación.', crit: C.lengua + ORI + 'norte (lexema) + americ- (lexema) + -an- (sufijo derivativo gentilicio) + -a (morfema flexivo de género femenino; número singular). Adjetivo. Compuesta (o compuesta y derivada, si se justifica).' },
        { id: 'II.2.3', pts: 0.5, alto: 130, enun: '«Envejecimiento» (l. 3), «acompañado» (l. 9), «dedicación» (l. 13), «adolescente» (l. 25). ¿Cuál (o cuáles) de estas palabras posee un prefijo y qué valor aporta? Justifique su respuesta con alguna prueba lingüística.', crit: C.lengua + ORI + 'envejecimiento (en-, «llegar a un estado»; parasíntesis en envejecer: *vejecer no existe) y acompañado (a-, formador de verbos a partir de compaña). En dedicación y adolescente, de- y ad- no son prefijos en español actual (no existen *dicar ni *olescente).' },
        { id: 'II.3.1', pts: 0.5, alto: 130, enun: 'Extraiga dos expresiones del texto que pertenezcan a un registro coloquial y explique cuál es la razón de su uso para la modalización.', crit: C.lengua + ORI + '«qué pasa, tronco», «empollar», «tener tema», «ser colega»: la autora imita la jerga juvenil con ironía para ridiculizar a los adultos que intentan parecer jóvenes; acerca el texto al lector.' },
        { id: 'II.3.2', pts: 0.5, alto: 130, enun: '¿Qué figuras retóricas son las expresiones «casilla de salida» (l. 6-7) y «mides las palabras» (l. 12)? Explique el significado de cada una de ellas en el contexto en que aparecen y justifique su importancia para la modalización desplegada por la autora.', crit: C.lengua + ORI + 'metáforas: «casilla de salida» (juego de mesa: volver al principio, perder la posición de madre necesaria); «mides las palabras» (hablar con cuidado, como si se pesaran o midieran ingredientes). Hacen concreta y emotiva una experiencia abstracta.' },
        { id: 'II.3.3', pts: 0.5, alto: 130, enun: '¿Por qué se utilizan los paréntesis en la frase «(siempre son los hijos los que empiezan)» (l. 23)? ¿Qué importancia puede tener su empleo para la modalización del texto?', crit: C.lengua + ORI + 'introducen un inciso o aparte: un comentario personal que generaliza (presente gnómico, «siempre») y crea complicidad con el lector; refuerza la subjetividad y el tono confidencial del artículo.' }
      ] },
    { corto: 'Julio 2026', fuente: 'PAU Julio 2026 · II.2 Modalización y II.3 Léxico', intro: 'Sobre el editorial «Negar un techo por el color de piel» (está en el tema «Comprensión y producción de textos»). En cada nivel contestas 2 de 3.', orto: O,
      preguntas: [
        { id: 'II.2.1', pts: 0.5, alto: 130, enun: 'Indique qué figura retórica es la expresión «tormenta perfecta» (l. 6) y comente qué papel desempeña en la modalización del texto. ¿Identifica alguna otra figura retórica en el artículo? Si es así, indique cuál es y a qué tipo se podría adscribir.', crit: C.lengua + ORI + 'metáfora (situación en la que coinciden varios factores negativos); dramatiza el problema. Otras: «tener la sartén por el mango» (locución metafórica), «líneas rojas» (metáfora), «zonas convertidas en guetos», «mera retórica legal».' },
        { id: 'II.2.2', pts: 0.5, alto: 130, enun: 'En el párrafo inicial del texto aparecen expresiones como «el 99% de las agencias inmobiliarias», «la quinta parte de nuestra sociedad», «10 millones». Explique qué efecto modalizador producen estos elementos y qué función cumplen en la argumentación del texto.', crit: C.lengua + ORI + 'dan apariencia de objetividad y rigor; son argumentos de autoridad (CIS, Provivienda) y de cantidad que refuerzan la gravedad del problema y la tesis.' },
        { id: 'II.2.3', pts: 0.5, alto: 130, enun: 'Explique qué efecto produce en la relación entre el emisor y los lectores el empleo del posesivo en «Es la tormenta perfecta para gran parte de los ciudadanos procedentes de otros países, que suponen ya la quinta parte de nuestra sociedad» (l. 6-7).', crit: C.lengua + ORI + 'deíxis personal inclusiva (1.ª plural): el emisor se incluye junto al lector en la misma comunidad; integra a los inmigrantes como parte de «nosotros» y apela a la responsabilidad colectiva.' },
        { id: 'II.3.1', pts: 0.5, alto: 110, enun: 'Defina el significado de la palabra «perversa» (l. 1) y a continuación seleccione un sinónimo y un antónimo.', crit: C.lengua + ORI + 'que causa daño de forma intencionada o corrompe; sinónimos: malvada, dañina, nociva; antónimos: benéfica, bondadosa, beneficiosa.' },
        { id: 'II.3.2', pts: 0.5, alto: 110, enun: 'Precise el significado de la palabra «gueto» (l. 9) en el texto y razone si se trata de un uso literal o figurado.', crit: C.lengua + ORI + 'zona donde vive aislado un grupo marginado; uso figurado o extendido, porque el sentido originario es el barrio en el que se obligaba a vivir a los judíos.' },
        { id: 'II.3.3', pts: 0.5, alto: 130, enun: 'Explique la relación de significado entre «racismo» (l. 1), «discriminación» (l. 18) y «prejuicios» (l. 13) en el texto. Indique si pertenecen a un mismo campo semántico y qué matices diferenciales presentan.', crit: C.lengua + ORI + 'mismo campo semántico (rechazo hacia un grupo). Prejuicio: opinión negativa previa sin fundamento (idea); racismo: ideología que jerarquiza por la raza; discriminación: trato desigual (acción). Relación causa-consecuencia: el prejuicio y el racismo llevan a la discriminación.' }
      ] }
  ]
};
window.TEMAS.push(T);
})();
