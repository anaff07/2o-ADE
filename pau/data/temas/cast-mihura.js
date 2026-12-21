/* Castellano · Lectura obligatoria: Tres sombreros de copa, de Miguel Mihura. Sin examen oficial todavía: preguntas de práctica en formato PAU. */
(() => {
const C = window.CAST_CRIT, O = window.CAST_ORTO;

/* los dos mundos de la obra */
const figMundos = `<figure><svg viewBox="0 0 680 250" role="img" aria-label="Los dos mundos de Tres sombreros de copa">
  <rect x="10" y="10" width="320" height="230" rx="18" fill="#efece6"/><rect x="350" y="10" width="320" height="230" rx="18" fill="#f6e9ee"/>
  <text x="170" y="40" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="16" fill="#6a6a64">EL MUNDO BURGUÉS</text>
  <text x="510" y="40" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="16" fill="#b8457a">EL MUNDO DEL MUSIC-HALL</text>
  ${['Don Rosario (el hotel)', 'Don Sacramento (el suegro)', 'Margarita (la novia, fuera de escena)', 'orden, horarios, huevos fritos', 'matrimonio, decencia, rutina'].map((t, i) => `<text x="40" y="${76 + i * 30}" font-family="Inter" font-size="13" fill="#3a3a36">• ${t}</text>`).join('')}
  ${['Paula (la bailarina)', 'Buby Barton (el negro)', 'Fanny, Trudy, Carmela, Sagra', 'Odioso Señor, Anciano Militar…', 'libertad, juego, alegría, fantasía'].map((t, i) => `<text x="380" y="${76 + i * 30}" font-family="Inter" font-size="13" fill="#5a2a40">• ${t}</text>`).join('')}
  <circle cx="340" cy="125" r="44" fill="var(--card)" stroke="var(--gold)" stroke-width="3"/>
  <text x="340" y="120" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="15" fill="currentColor">Dionisio</text>
  <text x="340" y="138" text-anchor="middle" font-family="Inter" font-size="10.5" fill="var(--mute)">entre los dos</text>
  <text x="340" y="232" text-anchor="middle" font-family="Caveat" font-size="20" fill="var(--gold)">al final elige la rutina</text>
</svg><figcaption>El conflicto de la obra: la noche antes de su boda, Dionisio descubre un mundo libre y feliz… y renuncia a él.</figcaption></figure>`;

const figActos = `<div class="tbl"><table><thead><tr><th>Acto</th><th>Qué pasa</th><th>Momento</th></tr></thead><tbody>
<tr><td><b>I</b></td><td>Dionisio llega a la habitación del hotel de una pequeña ciudad de provincias; don Rosario, el dueño, lo trata con una amabilidad empalagosa. Dionisio prueba sus tres sombreros de copa para la boda. Irrumpe <b>Paula</b>, bailarina de una compañía de music-hall que actúa en la ciudad; después, Buby. Dionisio oculta que se casa.</td><td>Planteamiento: los dos mundos se encuentran</td></tr>
<tr><td><b>II</b></td><td>Fiesta disparatada en la habitación con las chicas del ballet y sus admiradores (el Odioso Señor, el Anciano Militar, el Cazador Astuto…). Dionisio y Paula se enamoran en medio del disparate, mientras él oculta su boda.</td><td>Nudo: Dionisio descubre la libertad</td></tr>
<tr><td><b>III</b></td><td>Amanece. Paula termina sabiendo que Dionisio se casa. Llega <b>don Sacramento</b>, el suegro, con su discurso sobre el orden y la vida burguesa. Dionisio duda, pero se marcha a casarse. Paula se queda sola y, con un gesto de music-hall, <u>lanza al aire los sombreros de copa</u> mientras cae el telón.</td><td>Desenlace: triunfa la convención; final agridulce</td></tr>
</tbody></table></div>`;

const T = {
  asig: 'cast', id: 'cast-mihura', titulo: 'Miguel Mihura: Tres sombreros de copa', sub: 'Lectura obligatoria · humor, absurdo y crítica de la vida burguesa',
  img: 'mihura', marca: '1932',
  explica: `
${ficha('mihura', 'Miguel Mihura', 'Madrid, 1905 – 1977', 'Dramaturgo y humorista. Dibujante y escritor en revistas de humor; fundó y dirigió <i>La Codorniz</i> (1941), la revista de humor más famosa de la posguerra. Escribió <i>Tres sombreros de copa</i> en 1932, pero no se estrenó hasta 1952, porque los empresarios la consideraban demasiado rara.')}

<h2><span class="n">1</span>Mihura y «la otra generación del 27»</h2>
<p>Mihura pertenece al grupo de humoristas que renovó el humor en España en los años 20 y 30, llamado a veces <span class="mk">«la otra generación del 27»</span>: <b>Enrique Jardiel Poncela</b>, Tono, Edgar Neville, José López Rubio. Comparten un humor <b>absurdo, disparatado e inverosímil</b>, heredero de Ramón Gómez de la Serna y de las vanguardias, muy distinto del chiste fácil del teatro cómico de la época (el astracán de Muñoz Seca).</p>
${personas([['mihura', 'Miguel Mihura', '1905-1977', 'Tres sombreros de copa'], ['jardiel', 'Enrique Jardiel Poncela', '1901-1952', 'Eloísa está debajo de un almendro']], 'Humor nuevo')}
<h3>Su trayectoria</h3>
<div class="tbl"><table><tbody>
<tr><td><b>1932</b></td><td><i>Tres sombreros de copa</i> (estreno en 1952 por el TEU, dirigida por Gustavo Pérez Puig)</td></tr>
<tr><td><b>Años 40-50</b></td><td><i>Ni pobre ni rico, sino todo lo contrario</i> (con Tono), <i>El caso de la mujer asesinadita</i> (con Álvaro de Laiglesia), <i>Sublime decisión</i>, <i>Melocotón en almíbar</i></td></tr>
<tr><td><b>Madurez</b></td><td><i>Maribel y la extraña familia</i> (1959), <i>Ninette y un señor de Murcia</i> (1964): humor más suave y comercial, comedias de costumbres</td></tr>
</tbody></table></div>
<div class="box def"><b>Teatro del absurdo</b>: corriente europea de los años 50 (Ionesco, Beckett) que muestra lo ilógico de la existencia y del lenguaje. Ionesco reconoció en <i>Tres sombreros de copa</i> un <b>precedente</b>: Mihura había hecho teatro del absurdo veinte años antes.</div>

<h2><span class="n">2</span>Argumento y estructura</h2>
<p>Comedia en <b>tres actos</b> con unidad de lugar (una habitación de hotel), de tiempo (una noche, hasta la mañana) y de acción. <span class="cir">Dionisio</span> va a casarse a las ocho de la mañana con Margarita, tras siete años de noviazgo. La noche antes conoce a Paula y descubre otra forma de vivir.</p>
${figActos}
${figMundos}

<h2><span class="n">3</span>Personajes</h2>
<div class="tbl"><table><tbody>
<tr><td><b>Dionisio</b></td><td>Joven tímido y convencional, a punto de casarse por costumbre. Representa al hombre atrapado entre el deseo y la norma.</td></tr>
<tr><td><b>Paula</b></td><td>Bailarina, alegre, espontánea, libre y un poco triste. Encarna la fantasía y la vida auténtica; es el personaje más humano.</td></tr>
<tr><td><b>Don Rosario</b></td><td>Dueño del hotel, sentimental y empalagoso; trata a los huéspedes como a hijos. Caricatura de la burguesía provinciana.</td></tr>
<tr><td><b>Don Sacramento</b></td><td>El suegro: autoritario, solemne, obsesionado con el orden y la decencia. Encarna la sociedad que aplasta la libertad. Su nombre ya es irónico.</td></tr>
<tr><td><b>Buby Barton</b></td><td>Compañero de Paula en el espectáculo; cínico y aprovechado. Muestra la cara amarga del mundo bohemio.</td></tr>
<tr><td><b>Margarita</b></td><td>La novia: no aparece nunca; solo se sabe de ella por las llamadas de teléfono y por lo que cuentan los demás. Símbolo de la vida que espera a Dionisio.</td></tr>
</tbody></table></div>

<h2><span class="n">4</span>Temas</h2>
<div class="chips"><span class="chip">libertad frente a convención</span><span class="chip">crítica de la vida burguesa provinciana</span><span class="chip">el amor imposible</span><span class="chip">el matrimonio como rutina</span><span class="chip">la soledad</span><span class="chip">la imaginación y el juego</span></div>
<p>Los <b>tres sombreros de copa</b> simbolizan la vida burguesa, la formalidad y el matrimonio que esperan a Dionisio: no sabe cuál ponerse porque ninguno le sienta bien. El final, con Paula lanzándolos al aire, convierte el símbolo de la norma en un juego de music-hall.</p>

<h2><span class="n">5</span>El humor</h2>
<div class="tbl"><table><thead><tr><th>Recurso</th><th>Ejemplo en la obra</th></tr></thead><tbody>
<tr><td><b>Diálogo absurdo e ilógico</b></td><td>Conversaciones que siguen una lógica disparatada; Paula y Dionisio juegan con las palabras.</td></tr>
<tr><td><b>Ruptura de lo esperable</b></td><td>Situaciones cotidianas que derivan hacia lo inverosímil (la fiesta en la habitación, los personajes estrafalarios).</td></tr>
<tr><td><b>Lenguaje de la cursilería</b></td><td>Frases hechas y tópicos burgueses repetidos hasta el ridículo (don Rosario, don Sacramento).</td></tr>
<tr><td><b>Comicidad de objetos</b></td><td>Los sombreros, el teléfono, los huevos fritos, los zapatos.</td></tr>
<tr><td><b>Ternura y melancolía</b></td><td>El humor esconde tristeza: el final es amargo.</td></tr>
</tbody></table></div>
<div class="box ojo">En el examen, si piden el género, di que es una <b>comedia de humor absurdo con final agridulce</b>, precursora del teatro del absurdo, y relaciónala con Jardiel Poncela, <i>La Codorniz</i>, Ramón Gómez de la Serna y Ionesco.</div>

<h2><span class="n">6</span>Contexto del estreno</h2>
<p>Escrita en 1932 (II República), no se estrenó hasta <b>1952</b>, en plena posguerra, en el Teatro Español de Madrid por el Teatro Español Universitario. En los años 50 la escena estaba dominada por la comedia burguesa (Benavente, Pemán) y empezaba el teatro realista y social (Buero Vallejo, <i>Historia de una escalera</i>, 1949). La obra de Mihura sorprendió por su modernidad.</p>
`,
  esquema: `
${caras([['mihura', 'Mihura'], ['jardiel', 'Jardiel Poncela']])}
<div class="blk"><h3>Autor</h3><div class="row"><b>1905-1977</b><span>humorista · La Codorniz (1941) · «otra generación del 27» (Jardiel, Tono, Neville, López Rubio)</span></div><div class="row"><b>Obras</b><span>Tres sombreros de copa (1932/1952) · Maribel y la extraña familia · Ninette y un señor de Murcia</span></div></div>
<div class="blk"><h3>La obra</h3><div class="row"><b>Estructura</b><span>3 actos · una habitación de hotel · una noche</span></div><div class="row"><b>Argumento</b><span>Dionisio, la noche antes de casarse con Margarita, conoce a Paula (music-hall) → descubre la libertad → se casa igualmente</span></div><div class="row"><b>Personajes</b><span>Dionisio · Paula · don Rosario · don Sacramento · Buby · Margarita (no aparece)</span></div></div>
<div class="blk"><h3>Temas y humor</h3><div class="row"><b>Temas</b><span>libertad vs convención · crítica burguesa · amor imposible · soledad</span></div><div class="row"><b>Humor</b><span>absurdo · disparate · lenguaje cursi · ternura y final amargo</span></div><div class="row"><b>Clave</b><span><span class="mk">precursor del teatro del absurdo</span> (Ionesco)</span></div></div>`,
  contexto: 'Miguel Mihura (1905-1977), humorista de La Codorniz y de la «otra generación del 27» (Jardiel Poncela, Tono, Neville, López Rubio). Tres sombreros de copa: escrita en 1932, estrenada en 1952; tres actos en una habitación de hotel de provincias; Dionisio, la víspera de su boda con Margarita, conoce a Paula, bailarina de music-hall, y al amanecer se marcha a casarse con don Sacramento; Paula lanza al aire los sombreros. Temas: libertad frente a convención burguesa, amor imposible. Humor absurdo, precursor del teatro del absurdo (Ionesco).',
  test: [
    { q: '¿En qué año escribió Mihura Tres sombreros de copa?', o: ['1927', '1932', '1945', '1952'], a: 1 },
    { q: '¿Cuándo se estrenó?', o: ['1932', '1936', '1952', '1964'], a: 2, e: 'Veinte años después: a los empresarios les parecía demasiado extraña.' },
    { q: '¿Qué revista de humor fundó Mihura?', o: ['La Codorniz', 'Gutiérrez', 'Hermano Lobo', 'El Jueves'], a: 0 },
    { q: '¿Con qué autor se le suele agrupar?', o: ['Buero Vallejo', 'Jardiel Poncela', 'Valle-Inclán', 'Benavente'], a: 1 },
    { q: '¿Dónde transcurre la obra?', o: ['En un teatro', 'En la habitación de un hotel de provincias', 'En una iglesia', 'En la casa de Margarita'], a: 1 },
    { q: '¿Con quién va a casarse Dionisio?', o: ['Paula', 'Margarita', 'Fanny', 'Sagra'], a: 1 },
    { q: '¿Quién es Paula?', o: ['La hija del hotelero', 'Una bailarina de music-hall', 'La novia de Dionisio', 'Una criada'], a: 1 },
    { q: '¿Quién es don Sacramento?', o: ['El dueño del hotel', 'El padre de Margarita', 'Un artista', 'Un cura'], a: 1 },
    { q: '¿Quién es don Rosario?', o: ['El suegro', 'El dueño del hotel', 'El novio de Paula', 'El Anciano Militar'], a: 1 },
    { q: '¿Qué personaje no aparece nunca en escena?', o: ['Buby', 'Margarita', 'Paula', 'Don Rosario'], a: 1 },
    { q: '¿Cómo termina la obra?', o: ['Dionisio huye con Paula', 'Dionisio se va a casarse y Paula se queda sola', 'Paula se casa con Buby', 'Don Sacramento muere'], a: 1 },
    { q: 'El conflicto principal es…', o: ['La guerra', 'Libertad e imaginación frente a convención burguesa', 'Una herencia', 'Un crimen'], a: 1 },
    { q: '¿Qué simbolizan los sombreros de copa?', o: ['La riqueza', 'La vida burguesa y el matrimonio convencional', 'El circo', 'La muerte'], a: 1 },
    { q: '¿De qué corriente es precursora la obra según Ionesco?', o: ['El esperpento', 'El teatro del absurdo', 'El realismo social', 'El teatro épico'], a: 1 },
    { q: '¿Cuántos actos tiene?', o: ['Dos', 'Tres', 'Cuatro', 'Cinco'], a: 1 },
    { q: 'El tipo de humor de Mihura es…', o: ['Chiste de astracán', 'Absurdo, disparatado y tierno', 'Sátira política directa', 'Humor negro macabro'], a: 1 },
    { q: '¿Qué obra NO es de Mihura?', o: ['Maribel y la extraña familia', 'Ninette y un señor de Murcia', 'Eloísa está debajo de un almendro', 'Melocotón en almíbar'], a: 2, e: 'Es de Jardiel Poncela.' },
    { q: '¿Qué tiempo abarca la acción?', o: ['Una semana', 'Una noche, hasta la mañana de la boda', 'Siete años', 'Un mes'], a: 1 },
    { q: 'El final de la obra es…', o: ['Feliz', 'Agridulce o amargo', 'Trágico con muertes', 'Abierto sin conclusión'], a: 1 },
    { q: '¿Qué autor de vanguardia influyó en el humor de Mihura con sus greguerías?', o: ['Ramón Gómez de la Serna', 'Valle-Inclán', 'Unamuno', 'Azorín'], a: 0 }
  ],
  pau: [
    { corto: 'Práctica 1', fuente: 'Preguntas de práctica en formato PAU (aún no ha caído en un examen oficial)', intro: 'Tres sombreros de copa entró en las lecturas en 2025-2026 y todavía no ha salido en la PAU. Estas preguntas siguen el formato oficial del Bloque III: contesta <b>2 de 3</b>.', orto: O,
      preguntas: [
        { id: 'III.1', pts: 1.5, alto: 220, pal: 'máx. 12 líneas', enun: 'Tres sombreros de copa se escribió en 1932 pero no se estrenó hasta 1952. ¿Por qué cree que tardó tanto en llegar a los escenarios? ¿Con qué grupo de autores se relaciona a Miguel Mihura? Cite a dos de ellos y explique tres rasgos de su humor. ¿Por qué se considera la obra un precedente del teatro del absurdo? Responda en un máximo de 12 líneas.', crit: C.lit },
        { id: 'III.2', pts: 1.5, alto: 220, pal: 'máx. 12 líneas', enun: 'La obra enfrenta dos mundos. Explique cuáles son, qué personajes pertenecen a cada uno y qué valores representan. ¿Qué papel desempeña Dionisio entre ambos? ¿Qué simbolizan los sombreros de copa? Responda en un máximo de 12 líneas.', crit: C.lit },
        { id: 'III.3', pts: 1.5, alto: 220, pal: 'máx. 12 líneas', enun: 'Explique el desenlace de la obra. ¿Es un final feliz? Justifique su respuesta y relacione el final con la crítica social que plantea Mihura sobre el matrimonio y la vida burguesa de provincias. Responda en un máximo de 12 líneas.', crit: C.lit }
      ] },
    { corto: 'Práctica 2', fuente: 'Preguntas de práctica en formato PAU (no oficial)', intro: 'Segunda tanda: personajes, humor y estructura. Contesta 2 de 3.', orto: O,
      preguntas: [
        { id: '1', pts: 1.5, alto: 200, pal: 'máx. 10 líneas', enun: 'Caracterice a Paula y a Dionisio. ¿Cómo evolucionan a lo largo de la noche? ¿Por qué Paula es, para muchos críticos, el personaje más humano de la obra?', crit: C.lit },
        { id: '2', pts: 1.5, alto: 200, pal: 'máx. 10 líneas', enun: 'Señale tres procedimientos humorísticos de Tres sombreros de copa y explíquelos con ejemplos de la obra. ¿Qué diferencia este humor del teatro cómico tradicional de la época?', crit: C.lit },
        { id: '3', pts: 1.5, alto: 200, pal: 'máx. 10 líneas', enun: 'Explique la estructura externa e interna de la obra y cómo se respetan las unidades de lugar, tiempo y acción. ¿Qué función tienen don Rosario y don Sacramento en esa estructura?', crit: C.lit }
      ] }
  ]
};
window.TEMAS.push(T);
})();
