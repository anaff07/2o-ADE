/* Historia de España · El Sexenio Democrático (1868-1874). Apuntes del profesor + PAU junio 2025. */
(() => {
/* los cuatro presidentes de la I República en once meses */
const presis = [['figueras', 'Estanislao Figueras', 'feb-jun 1873', 'Se marcha a Francia agotado: «Estoy hasta los c… de todos nosotros».'], ['pi-margall', 'Francesc Pi i Margall', 'jun-jul 1873', 'Federalista «de arriba abajo»; dimite al estallar el cantonalismo.'], ['salmeron', 'Nicolás Salmerón', 'jul-sept 1873', 'Reprime los cantones; dimite por no firmar penas de muerte.'], ['castelar', 'Emilio Castelar', 'sept 1873-ene 1874', 'Gobierno autoritario y de orden; cae en las Cortes.']];

/* mapa de cantones */
const figCantones = `<figure><svg viewBox="0 0 680 300" role="img" aria-label="Mapa de los principales cantones de 1873">
  <path d="M90 70 L190 52 L300 58 L390 52 L470 66 L560 88 L610 120 L560 150 L530 200 L500 250 L420 272 L330 280 L240 270 L170 250 L120 220 L96 170 L70 120 Z" fill="var(--soft)" stroke="var(--mute)" stroke-width="1.5"/>
  <path d="M70 120 L96 170 L120 220 L100 230 L62 200 L54 140 Z" fill="var(--line)" stroke="var(--mute)"/>
  ${[['Cartagena', 470, 248, 1], ['Valencia', 455, 190], ['Alcoy', 470, 215], ['Castellón', 470, 168], ['Málaga', 300, 266], ['Sevilla', 222, 244], ['Cádiz', 196, 268], ['Granada', 330, 250], ['Almansa', 430, 200], ['Salamanca', 200, 130], ['Torrevieja', 488, 234]].map(([n, x, y, big]) => `<circle cx="${x}" cy="${y}" r="${big ? 9 : 6}" fill="#a3337a" opacity=".85"/><text x="${x + (x > 440 ? 12 : -10)}" y="${y + 4}" text-anchor="${x > 440 ? 'start' : 'end'}" font-family="Inter" font-size="12" fill="currentColor" ${big ? 'font-weight="700"' : ''}>${n}</text>`).join('')}
  <ellipse cx="330" cy="88" rx="70" ry="26" fill="#8f4a42" opacity=".75"/><text x="330" y="93" text-anchor="middle" font-family="Inter Tight" font-weight="600" font-size="13" fill="#fff">guerra carlista</text>
  <circle cx="300" cy="170" r="5" fill="#2f5fa8"/><text x="310" y="174" font-family="Inter" font-size="12" fill="currentColor">Madrid</text>
  <text x="40" y="290" font-family="Caveat" font-size="21" fill="var(--gold)">Cartagena resiste hasta enero de 1874 (¡y declara la guerra a Madrid!)</text>
</svg><figcaption>El verano de 1873: cantones en el sur y Levante, carlistas en el norte y guerra en Cuba al mismo tiempo.</figcaption></figure>`;

const T = {
  asig: 'hesp', id: 'hesp-sexenio', titulo: 'El Sexenio Democrático', sub: '1868-1874 · La Gloriosa, Amadeo I y la Primera República',
  img: 'prim', marca: '1868',
  explica: `
<p>Seis años de enorme agitación en los que España prueba <b>tres regímenes distintos</b>: un Gobierno provisional y una regencia, una <b>monarquía democrática</b> con un rey extranjero y una <b>república</b>. La revolución fracasa, pero deja un principio que ya no tendrá marcha atrás: <span class="mk">el sufragio universal masculino</span>, la ciudadanía para todos los varones sin importar su riqueza.</p>
${personas([
  ['prim', 'Juan Prim', '1814-1870', 'Cerebro de la revolución; trae a Amadeo y muere asesinado.'],
  ['serrano', 'Francisco Serrano', '1810-1885', 'Regente en 1869-1870.'],
  ['amadeo', 'Amadeo I de Saboya', '1845-1890', 'Rey de 1871 a 1873; abdica.'],
  ['pi-margall', 'Pi i Margall', '1824-1901', 'Teórico del federalismo.'],
  ['castelar', 'Emilio Castelar', '1832-1899', 'Gran orador; último presidente con Cortes.'],
  ['pavia', 'Manuel Pavía', '1827-1895', 'Disuelve las Cortes a caballo (enero 1874).']
])}
${etapas([['Revolución y Gobierno provisional', '1868-69', 9, '#5b7fae'], ['Regencia de Serrano', '1869-70', 19, '#2f5fa8'], ['Amadeo I', '1871-73', 25, '#a8854f'], ['I República', '1873', 11, '#a3337a'], ['República de Serrano', '1874', 12, '#8f8a80']], 'Duración aproximada en meses de cada etapa.')}

<h2><span class="n">1</span>La Gloriosa (septiembre de 1868)</h2>
<p>El reinado de Isabel II estaba agotado: crisis económica de 1866, bloqueo político (la reina solo llamaba a los moderados) y escándalos. Tras el <b>Pacto de Ostende</b> (1866), al que se sumó la Unión Liberal, el almirante <b>Topete</b> se subleva en Cádiz el <b>19 de septiembre de 1868</b> con <b>Prim</b> y <b>Serrano</b>. El manifiesto «¡Viva España con honra!» promete acabar con la corrupción.</p>
<div class="tl">
<div><b>19-IX-1868</b> Pronunciamiento de Topete en Cádiz. Se forman <b>juntas revolucionarias</b> en las ciudades.</div>
<div><b>28-IX-1868</b> Batalla del puente de <b>Alcolea</b> (Córdoba): Serrano derrota a las tropas de la reina.</div>
<div><b>30-IX-1868</b> Isabel II se exilia a Francia.</div>
<div><b>Octubre</b> Gobierno provisional de <b>Serrano</b> con Prim en Guerra (progresistas y unionistas; los demócratas fuera). Se disuelven las juntas.</div>
</div>
<p><b>Medidas del Gobierno provisional</b>: libertad de imprenta, reunión, asociación y enseñanza; <b>sufragio universal masculino</b> (mayores de 25 años); la <b>peseta</b> como moneda (1868, Figuerola); arancel librecambista; libertad de vientres para los hijos de esclavos. Pero no se suprimieron las <b>quintas</b> ni los <b>consumos</b>, dos grandes reivindicaciones populares: muchos se pasan al <b>republicanismo federal</b>.</p>

<h2><span class="n">2</span>La Constitución de 1869 y la regencia de Serrano</h2>
<p>Las Cortes Constituyentes (enero de 1869, primeras con sufragio universal masculino) tienen mayoría progresista y unionista, pero con una fuerte minoría <b>republicana</b> (Pi, Castelar, Figueras). La <span class="cir">Constitución de 1869</span> es la <b>primera democrática</b> de España:</p>
<ul>
<li><b>Soberanía nacional</b> de base popular y <b>sufragio universal masculino</b>.</li>
<li>Amplísima declaración de <b>derechos</b>: reunión, asociación, expresión, enseñanza, garantías ante la detención (<i>habeas corpus</i>).</li>
<li><span class="mk">Libertad de cultos</span>, aunque el Estado mantiene el culto católico (art. 21).</li>
<li><b>Monarquía democrática</b>: el rey reina pero no gobierna. Cortes bicamerales.</li>
</ul>
<p>Como había monarquía pero no rey, <b>Serrano</b> fue nombrado <b>regente</b> y <b>Prim</b> jefe del Gobierno. Problemas: insurrecciones republicanas federales (1869), partidas carlistas y la <span class="mk3">guerra de Cuba</span> (Guerra de los Diez Años, desde el Grito de Yara, octubre de 1868).</p>
<h3>Buscando rey</h3>
<p>Prim busca un rey que no sea Borbón. Candidatos: el duque de <b>Montpensier</b> (cuñado de Isabel II), <b>Espartero</b> (demasiado mayor), <b>Leopoldo de Hohenzollern</b> (su candidatura fue el pretexto de la <b>guerra franco-prusiana</b> de 1870) y finalmente <b>Amadeo de Saboya</b>, hijo del rey de la recién unificada Italia, elegido por las Cortes en noviembre de 1870 (191 votos).</p>

<h2><span class="n">3</span>El reinado de Amadeo I (1871-1873)</h2>
${ficha('amadeo', 'Amadeo I de Saboya', 'Rey de España, 1871-1873', 'Llegó a Cartagena el 30 de diciembre de 1870, el mismo día en que moría Prim, asesinado tres días antes en la calle del Turco. Su primer acto fue ir a su entierro.', 'Siamo una gabbia di pazzi (somos una jaula de locos)')}
<p>Primera experiencia de <b>monarquía democrática</b>, sin apoyos reales:</p>
<div class="vs">
<div><h4>Contra él</h4><ul><li><b>Carlistas</b>: Tercera Guerra Carlista (1872-1876) con «Carlos VII»</li><li><b>Alfonsinos</b> de Cánovas, la nobleza y la Iglesia (rey extranjero, hijo del que había quitado Roma al Papa)</li><li><b>Republicanos</b> federales</li><li><b>Movimiento obrero</b>: llega la AIT (Primera Internacional) tras la Comuna de París</li></ul></div>
<div><h4>Sus apoyos, divididos</h4><ul><li>Muerto Prim, se rompe la coalición</li><li><b>Constitucionalistas</b> de Sagasta frente a <b>radicales</b> de Ruiz Zorrilla</li><li>Seis gobiernos y tres elecciones en dos años</li></ul></div>
</div>
<p>El detonante final fue la <b>cuestión de los artilleros</b>: el Gobierno disolvió el cuerpo de artillería y obligó al rey a firmarlo. El <b>10 de febrero de 1873</b> Amadeo <span class="cir">renuncia a la Corona</span>. Al día siguiente, Congreso y Senado reunidos proclaman la <b>República</b>.</p>
<div class="box doc">«Dos años largos há que ciño la Corona de España, y la España vive en constante lucha (…). Si fuesen extranjeros los enemigos de su dicha, entonces, al frente de estos soldados tan valientes como sufridos, sería el primero en combatirlos; pero todos los que con la espada, con la pluma, con la palabra agravan y perpetúan los males de la Nación son españoles.»<cite>Renuncia de Amadeo I, Diario de Sesiones del Congreso, 10 de febrero de 1873 (salió en la PAU de junio de 2025)</cite></div>

<h2><span class="n">4</span>La Primera República (1873-1874)</h2>
<p>Proclamada por unas Cortes de mayoría monárquica, la República nace <span class="mk3">sin republicanos suficientes</span> para sostenerla. En once meses tiene cuatro presidentes:</p>
${personas(presis, 'Presidentes de la Primera República')}
<h3>Unitarios frente a federales</h3>
<div class="vs">
<div><h4>Federalismo «de arriba abajo»</h4><p>Pi y Margall: unas Cortes aprueban una Constitución federal que reparte el poder entre Federación, Estados y municipios. Es el <b>proyecto de Constitución de 1873</b>: 17 Estados (incluidos Cuba y Puerto Rico), separación Iglesia-Estado. Nunca se aprobó.</p></div>
<div><h4>Cantonalismo «de abajo arriba»</h4><p>Los <b>intransigentes</b> no esperan: en julio de 1873 proclaman <b>cantones</b> independientes que luego se federarían por pactos. Cartagena, Valencia, Sevilla, Cádiz, Málaga, Alcoy (revolución obrera de la AIT)…</p></div>
<div><h4>República unitaria</h4><p>Mantiene un poder central con leyes únicas para todo el Estado, aunque dé autonomía. Es el modelo de la III República francesa y el que defendían Castelar y Salmerón al final.</p></div>
</div>
${figCantones}
<p>Problemas simultáneos: <b>cantonalismo</b>, <b>tercera guerra carlista</b>, <b>guerra de Cuba</b>, conflictividad obrera y campesina, hundimiento de la Hacienda y crisis económica internacional de 1873. Salmerón y Castelar usan al ejército para restablecer el orden: la República gira a la derecha.</p>
<h3>El final</h3>
<div class="tl">
<div><b>3-I-1874</b> Al perder Castelar una votación en las Cortes, el general <b>Pavía</b> entra con la Guardia Civil y disuelve el Congreso.</div>
<div><b>1874</b> <b>República de Serrano</b>: dictadura republicana, sin Constitución, que acaba con Cartagena.</div>
<div><b>1-XII-1874</b> <b>Manifiesto de Sandhurst</b>: el príncipe Alfonso se presenta como rey constitucional y católico.</div>
<div><b>29-XII-1874</b> Pronunciamiento de <b>Martínez Campos</b> en Sagunto: <span class="cir">Restauración</span> de los Borbones con Alfonso XII.</div>
</div>
<div class="box ojo">Pregunta 4 que salió en junio de 2025: comparar las <b>crisis políticas e instauración de las repúblicas</b> de 1873 y 1931. Claves: ambas llegan tras el desprestigio de la monarquía (Amadeo / Alfonso XIII), sufren <b>inestabilidad y polarización</b> y caen por la <b>intervención militar</b> (Pavía y Martínez Campos / golpe de 1936).</div>
`,
  esquema: `
<div class="blk"><h4>La Gloriosa <small>septiembre 1868</small></h4>${caras([['prim', 'Prim'], ['serrano', 'Serrano']])}<ul><li>Pacto de Ostende (1866) → Topete en Cádiz → <b>Alcolea</b> → exilio de Isabel II</li><li>Gobierno provisional: libertades, <span class="mk">sufragio universal masculino</span>, peseta</li><li>No quita quintas ni consumos → auge republicano</li></ul></div>
<div class="row">
<div class="blk"><h4>Constitución 1869 <small>la 1.ª democrática</small></h4><ul><li>Soberanía nacional · sufragio universal masc.</li><li>Derechos amplios · <b>libertad de cultos</b></li><li>Monarquía democrática · bicameral</li><li>Regencia de Serrano, Prim jefe de Gobierno</li></ul></div>
<div class="blk"><h4>Amadeo I <small>1871-1873</small></h4>${caras([['amadeo', 'Amadeo I']])}<ul><li>Prim asesinado (dic. 1870)</li><li>Contra: carlistas, alfonsinos, republicanos, obreros (AIT)</li><li>Sagasta vs Ruiz Zorrilla · artilleros</li><li><b>Renuncia 10-II-1873</b></li></ul></div>
</div>
<div class="blk"><h4>I República <small>feb 1873-ene 1874</small></h4>${caras([['figueras', 'Figueras'], ['pi-margall', 'Pi'], ['salmeron', 'Salmerón'], ['castelar', 'Castelar']])}
<div class="chips"><span class="chip">Proyecto federal 1873 (17 Estados)</span><span class="chip"><b>Cantonalismo</b>: Cartagena</span><span class="chip">3.ª guerra carlista</span><span class="chip">Cuba (Diez Años)</span><span class="chip">Pavía 3-I-1874</span><span class="chip">Serrano 1874</span><span class="chip"><b>Sagunto 29-XII-1874</b></span></div></div>`,
  contexto: 'Sexenio Democrático 1868-1874. La Gloriosa: Pacto de Ostende 1866, Topete en Cádiz 19-IX-1868, Prim y Serrano, Alcolea, exilio de Isabel II; juntas; Gobierno provisional de Serrano (libertades, sufragio universal masculino, peseta, no suprime quintas ni consumos). Cortes Constituyentes 1869 y Constitución de 1869 (soberanía nacional, sufragio universal masculino, derechos, libertad de cultos, monarquía democrática). Regencia de Serrano, Prim jefe de Gobierno; búsqueda de rey (Montpensier, Espartero, Hohenzollern y guerra franco-prusiana, Amadeo de Saboya). Amadeo I 1871-1873: asesinato de Prim, oposición carlista (tercera guerra 1872-1876), alfonsina (Cánovas), republicana y obrera (AIT); división Sagasta-Ruiz Zorrilla; cuestión de los artilleros; renuncia 10-II-1873. I República: Figueras, Pi y Margall, Salmerón, Castelar; proyecto de Constitución federal 1873; cantonalismo (Cartagena); guerra de Cuba de los Diez Años; golpe de Pavía 3-I-1874; República de Serrano; Manifiesto de Sandhurst; pronunciamiento de Martínez Campos en Sagunto 29-XII-1874. Federalismo, cantonalismo, república unitaria. La Igualdad, diario republicano federal.',
  test: [
    { q: '¿Quién inició el pronunciamiento de septiembre de 1868 en Cádiz?', o: ['Prim', 'El almirante Topete', 'Serrano', 'Pavía'], a: 1, e: 'Con la llegada de Prim y Serrano: la Gloriosa.' },
    { q: '¿En qué batalla fueron derrotadas las tropas de Isabel II?', o: ['Alcolea', 'Bailén', 'Vicálvaro', 'Sagunto'], a: 0, e: 'Puente de Alcolea (Córdoba), 28 de septiembre de 1868.' },
    { q: '¿Qué moneda se creó en 1868?', o: ['El real', 'El escudo', 'La peseta', 'El duro'], a: 2, e: 'Por el ministro Figuerola.' },
    { q: '¿Qué dos reivindicaciones populares no cumplió el Gobierno provisional?', o: ['Sufragio y libertad de prensa', 'Supresión de quintas y consumos', 'Abolición de la monarquía y del clero', 'Reforma agraria y divorcio'], a: 1, e: 'Por eso muchos se pasaron al republicanismo federal.' },
    { q: 'La Constitución de 1869 fue la primera…', o: ['Carta otorgada', 'Constitución democrática', 'Constitución republicana', 'Constitución con Senado'], a: 1, e: 'Sufragio universal masculino y amplios derechos.' },
    { q: '¿Qué establecía la Constitución de 1869 sobre la religión?', o: ['Unidad católica', 'Libertad de cultos, aunque el Estado mantiene el culto católico', 'Prohibición de la Iglesia', 'Nada'], a: 1, e: 'Artículo 21.' },
    { q: '¿Qué candidatura al trono español sirvió de pretexto para la guerra franco-prusiana?', o: ['Montpensier', 'Hohenzollern', 'Amadeo de Saboya', 'Espartero'], a: 1, e: 'Leopoldo de Hohenzollern-Sigmaringen.' },
    { q: '¿Qué le pasó a Prim justo antes de la llegada de Amadeo?', o: ['Se exilió', 'Fue asesinado', 'Fue elegido presidente', 'Dimitió'], a: 1, e: 'Atentado en la calle del Turco (27-XII-1870); murió el 30.' },
    { q: '¿Qué guerra empezó en Cuba en 1868?', o: ['La Guerra Chiquita', 'La Guerra de los Diez Años', 'La guerra de 1895', 'La guerra de África'], a: 1, e: 'Comenzó con el Grito de Yara.' },
    { q: '¿Quién era el pretendiente carlista en la Tercera Guerra Carlista?', o: ['Carlos V', 'Carlos VI', 'Carlos VII', 'Jaime III'], a: 2, e: 'Carlos de Borbón y Austria-Este («Carlos VII»).' },
    { q: '¿Qué hecho provocó directamente la abdicación de Amadeo I?', o: ['La muerte de Prim', 'La cuestión de los artilleros', 'Un atentado', 'La derrota en Cuba'], a: 1, e: 'Renunció el 10 de febrero de 1873.' },
    { q: '¿Quién proclamó la Primera República?', o: ['Un referéndum', 'El Congreso y el Senado reunidos', 'Un pronunciamiento', 'El rey'], a: 1, e: 'El 11 de febrero de 1873, por unas Cortes de mayoría monárquica.' },
    { q: '¿Cuántos presidentes tuvo la I República en sus once meses?', o: ['Dos', 'Tres', 'Cuatro', 'Seis'], a: 2, e: 'Figueras, Pi y Margall, Salmerón y Castelar.' },
    { q: '¿Qué fue el cantonalismo?', o: ['Un movimiento para dividir el Estado en cantones independientes que se federarían', 'Una reforma educativa', 'Un partido monárquico', 'Una guerra colonial'], a: 0, e: 'Federalismo «de abajo arriba» de los intransigentes, verano de 1873.' },
    { q: '¿Qué cantón resistió hasta enero de 1874?', o: ['Valencia', 'Sevilla', 'Cartagena', 'Málaga'], a: 2, e: 'Con la flota y el arsenal.' },
    { q: '¿Qué presidente dimitió por no firmar penas de muerte?', o: ['Castelar', 'Salmerón', 'Figueras', 'Pi'], a: 1, e: 'Nicolás Salmerón.' },
    { q: '¿Qué hizo el general Pavía el 3 de enero de 1874?', o: ['Proclamó a Alfonso XII', 'Disolvió las Cortes por la fuerza', 'Tomó Cartagena', 'Firmó la paz con los carlistas'], a: 1, e: 'Entró en el Congreso con la Guardia Civil.' },
    { q: '¿Dónde se pronunció Martínez Campos para restaurar a los Borbones?', o: ['Sagunto', 'Vicálvaro', 'Cádiz', 'Alcolea'], a: 0, e: '29 de diciembre de 1874.' },
    { q: '¿Cómo se llamaba el diario republicano federal citado en la PAU de 2025?', o: ['La Época', 'La Igualdad', 'El Socialista', 'ABC'], a: 1, e: 'La Igualdad, órgano del federalismo.' }
  ],
  pau: [{
    corto: 'Junio 2025 · I República',
    fuente: 'PAU Junio 2025 · Historia de España',
    intro: 'Examen real de junio de 2025. En la pregunta 2 elige el artículo de La Igualdad (2.1) o la renuncia de Amadeo I (2.2).',
    orto: 'Los dos primeros errores ortográficos no se penalizan; a partir del tercero, −0,10 por falta. Por expresión y gramática se puede bajar hasta 0,5. Máximo total: 1 punto.',
    preguntas: [
      { id: '1', pts: 2, alto: 150, pal: '60-100 palabras por concepto', enun: 'Defina DOS de los conceptos siguientes: República unitaria · Federalismo · Cantonalismo · Monarquía',
        crit: 'Hasta 2 puntos si se definen con claridad y se sitúan en su contexto. República unitaria: forma de gobierno con un poder central y estructuras territoriales que, aunque tengan amplia autonomía, están sujetas a leyes y códigos únicos para todo el Estado (ejemplo, la III República francesa). Cantonalismo: movimiento de 1873, durante la I República, que aspiraba a dividir el Estado en cantones independientes, con un sistema federal de abajo arriba por pactos entre pueblos o regiones. Federalismo: doctrina que busca la autonomía de las entidades territoriales bajo una constitución federal común; cada entidad toma decisiones políticas, legislativas y judiciales de su competencia (ejemplo, Estados Unidos). Monarquía: forma de Estado en que la dirección y representación supremas las ejerce una persona que, como rey, recibe el poder por herencia, lo ejerce de forma vitalicia y lo transmite a sus descendientes; distinguir monarquía absoluta, liberal y representativa.' },
      { id: '2', pts: 2.5, alto: 260, pal: '250-350 palabras', enun: 'Describa el tipo de fuente, analice el contenido y comente el contexto histórico de UNA de las fuentes',
        doc: '<b>2.1.</b> «El respetable público sabe que hay algunos (aunque pocos) entendimientos envidiables que se figuran que república federal es hacer cada pueblo lo que le dé la gana, estableciendo tantas repúblicas independientes como los pueblos quieran (…). Y sin embargo, estos errores son muy naturales: todo el mundo se había preparado para echar a doña Isabel, pero pocos habían tomado sus medidas para fundar la república. (…) Los que suscriben (…) han entendido y entienden por República democrática federal aquella forma de gobierno que, reconociendo y manteniendo la unidad nacional con sus naturales consecuencias de unidad de legislación, de fuero, de poder político e indivisibilidad del territorio, reconoce y garantiza, bajo esta unidad, la autonomía completa del municipio y de la provincia (…). No es, por tanto, la República que defiende la confederación de Estados, o cantones, independientes y unidos, sólo por pactos y alianzas más o menos arbitrarias.»<cite>«Declaración de la Prensa», La Igualdad. Diario Republicano Federal, 7 de mayo de 1870</cite><br><b>2.2.</b> «Grande fue la honra que merecí a la Nación española eligiéndome para ocupar su trono (…) decidido a inspirarme únicamente en el bien del país y a colocarme por cima de todos los partidos (…). Conozco que me engañó mi buen deseo. Dos años largos há que ciño la Corona de España, y la España vive en constante lucha (…) todos los que con la espada, con la pluma, con la palabra agravan y perpetúan los males de la Nación son españoles (…). Estas son, Sres. Diputados, las razones que me mueven a devolver a la Nación, y en su nombre a vosotros, la Corona que me ofreció el voto nacional, haciendo de ella renuncia por mí, por mis hijos y sucesores.»<cite>Renuncia a la Corona de España de D. Amadeo I de Saboya, Diario de Sesiones del Congreso, n.º 108, 10 de febrero de 1873</cite>',
        crit: 'Hasta 2,5 puntos: tipo y naturaleza, análisis (no resumen ni paráfrasis) y contexto nacional e internacional. 2.1: artículo de prensa de La Igualdad, el órgano más cualificado del federalismo; fuente primaria y pública, informativa y política, de intelectuales y periodistas del Partido Republicano Federal durante el interregno monárquico (1868-1871); destinatarios, los lectores. Idea principal: el debate sobre la organización territorial; define un federalismo que mantiene la unidad nacional (jurídica, política y territorial) reconociendo la autonomía municipal y provincial, inspirado en Estados Unidos, frente a posturas intransigentes que defienden la confederación o el cantonalismo. Secundarias: caída de los Borbones, exilio de Isabel II y búsqueda de un rey; desorden político y social. Internacional: hundimiento del Segundo Imperio de Napoleón III, proclamación del II Reich, unificación de Italia. 2.2: extracto del Diario de Sesiones, primaria, jurídico-política y pública, dirigida a los representantes de la nación; Amadeo explica por qué abdica tras ser elegido por las Cortes de 1870: ambiente convulso (tercera guerra carlista, Guerra de los Diez Años en Cuba, levantamientos republicanos, crisis de gobierno), falta de apoyos tras la muerte de Prim, carácter democrático y constitucional del reinado (rey árbitro «por cima de todos los partidos»). Contextualizar en el Sexenio, de la Gloriosa (1868) a Martínez Campos (29-XII-1874); internacional: la vacante del trono como asunto supranacional y la tensión franco-prusiana que acabó en guerra.' },
      { id: '3', pts: 3, alto: 320, pal: '400-600 palabras', enun: 'Exponga el periodo de la I República, desarrollando también los problemas políticos y sociales a los que tuvo que hacer frente',
        crit: 'Hasta 3 puntos con desarrollo preciso, ordenado y claro: la situación política tras la abdicación de Amadeo I y la proclamación de la República por las Cortes; los presidentes (Figueras, Pi y Margall, Salmerón, Castelar) y el proyecto de Constitución federal de 1873; los problemas del nuevo régimen: cantonalismo, movimientos sociales y obreros (Alcoy, AIT), carlismo (tercera guerra), la convulsa realidad de Hispanoamérica y Cuba (Guerra de los Diez Años); sin perder de vista la crisis económica internacional (1873) y su repercusión en España; el golpe de Pavía, la República de Serrano y la Restauración en Sagunto.' },
      { id: '4', pts: 2.5, alto: 280, pal: '300-450 palabras', enun: 'Explique los procesos de crisis política e instauración de los regímenes republicanos en España en el siglo XIX y el siglo XX',
        crit: 'Hasta 2,5 puntos. Respuesta abierta: se valora refundir datos e ideas y compararlos en su contexto. Desarrollar la inestabilidad política y social de ambos periodos (1873-1874 y 1931-1936), destacando la polarización y la división interna como factores clave y el papel decisivo de los militares en la caída de ambos regímenes (Pavía y Martínez Campos; golpe de julio de 1936). Puede compararse cómo llegaron: renuncia de Amadeo y proclamación por unas Cortes monárquicas; elecciones municipales de 1931 y Pacto de San Sebastián; el modelo territorial (federal frente a Estado integral) y los apoyos sociales.' }
    ]
  }]
};
window.TEMAS.push(T);
})();
