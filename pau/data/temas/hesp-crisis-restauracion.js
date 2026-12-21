/* Historia de España · Crisis de la Restauración y dictadura de Primo de Rivera (1902-1931). Apuntes + PAU julio 2025 (DANA). */
(() => {
/* 1917: la triple crisis */
const fig1917 = `<figure><svg viewBox="0 0 680 230" role="img" aria-label="La crisis de 1917: militar, política y social">
  <circle cx="340" cy="120" r="54" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/>
  <text x="340" y="114" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="24" fill="currentColor">1917</text>
  <text x="340" y="136" text-anchor="middle" font-family="Inter" font-size="11.5" fill="var(--mute)">el sistema, acorralado</text>
  ${[['Militar', 'Juntas de Defensa (junio): oficiales contra ascensos por méritos de guerra', 120, 52, '#5b7fae'], ['Política', 'Asamblea de Parlamentarios en Barcelona (julio): Cortes constituyentes', 560, 52, '#a8854f'], ['Huelga general', '', 340, 210, '#a3337a']].map(([t, d, x, y, c]) => `
  <line x1="340" y1="120" x2="${x}" y2="${y}" stroke="${c}" stroke-width="2" stroke-dasharray="4 4"/>
  <rect x="${x - 112}" y="${y - 30}" width="224" height="${y > 150 ? 40 : 62}" rx="14" fill="var(--card)" stroke="${c}" stroke-width="2"/>
  <text x="${x}" y="${y - 10}" text-anchor="middle" font-family="Inter Tight" font-weight="700" font-size="14" fill="${c}">${t}</text>
  <foreignObject x="${x - 104}" y="${y - 4}" width="208" height="40"><div xmlns="http://www.w3.org/1999/xhtml" style="font:11.5px/1.3 Inter,sans-serif;color:var(--mute);text-align:center">${y > 150 ? '' : d}</div></foreignObject>`).join('')}
  <text x="460" y="200" font-family="Inter" font-size="11.5" fill="var(--mute)">UGT-CNT, agosto:</text><text x="460" y="215" font-family="Inter" font-size="11.5" fill="var(--mute)">reprimida por el ejército</text>
</svg><figcaption>Tres amenazas a la vez en el verano de 1917. El sistema sobrevivió porque no se unieron: los militares reprimieron la huelga.</figcaption></figure>`;

/* mapa de Marruecos simplificado */
const figRif = `<figure><svg viewBox="0 0 680 220" role="img" aria-label="Protectorado español de Marruecos y Annual">
  <rect x="0" y="0" width="680" height="70" fill="#dfe9f3"/><text x="40" y="40" font-family="Inter" font-size="12" fill="#5b7fae">mar Mediterráneo</text>
  <path d="M60 70 Q200 60 340 84 Q470 70 620 86 L610 160 Q460 150 340 165 Q200 150 70 150 Z" fill="#efe6d4" stroke="var(--gold)" stroke-width="2"/>
  <text x="340" y="130" text-anchor="middle" font-family="Inter Tight" font-weight="600" font-size="14" fill="#8a6a3a">Protectorado español (1912)</text>
  ${[['Ceuta', 90, 76], ['Tetuán', 140, 100], ['Alhucemas', 380, 92], ['Annual', 470, 112, 1], ['Monte Arruit', 540, 128], ['Melilla', 590, 92]].map(([n, x, y, b]) => `<circle cx="${x}" cy="${y}" r="${b ? 9 : 5}" fill="${b ? '#a3337a' : 'var(--ink)'}"/><text x="${x}" y="${y + (b ? 26 : -10)}" text-anchor="middle" font-family="Inter" font-size="12" ${b ? 'font-weight="700" fill="#a3337a"' : 'fill="currentColor"'}>${n}</text>`).join('')}
  <text x="40" y="200" font-family="Caveat" font-size="21" fill="var(--gold)">Annual (julio 1921): más de 10.000 soldados muertos frente a Abd el-Krim → Expediente Picasso</text>
</svg><figcaption>El Rif, una guerra impopular: los ricos se libraban pagando la «redención en metálico».</figcaption></figure>`;

const T = {
  asig: 'hesp', id: 'hesp-crisis-restauracion', titulo: 'Crisis de la Restauración y dictadura de Primo de Rivera', sub: '1902-1931 · Alfonso XIII, 1917, Annual y la dictadura',
  img: 'alfonso-xiii', marca: '1923',
  explica: `
<p>Con <b>Alfonso XIII</b> el sistema de Cánovas se descompone: los viejos líderes mueren, los partidos se dividen, crece una oposición de <b>masas</b> (republicanos, socialistas, anarquistas, nacionalistas) y la guerra de <b>Marruecos</b> envenena la vida política. La solución final fue <span class="mk">un golpe militar con el apoyo del rey</span>, que acabó arrastrando a la propia monarquía.</p>
${personas([
  ['alfonso-xiii', 'Alfonso XIII', '1886-1941', 'Rey desde 1902; intervencionista.'],
  ['maura', 'Antonio Maura', '1853-1925', 'Conservador: «revolución desde arriba».'],
  ['canalejas', 'José Canalejas', '1854-1912', 'Liberal reformista; asesinado.'],
  ['dato', 'Eduardo Dato', '1856-1921', 'Conservador; asesinado.'],
  ['primo-rivera', 'Miguel Primo de Rivera', '1870-1930', 'Dictador de 1923 a 1930.'],
  ['pablo-iglesias', 'Pablo Iglesias', '1850-1925', 'Fundador del PSOE y la UGT.']
])}
${etapas([['Regeneracionismo', '1902-1912', 10, '#5b7fae'], ['Descomposición', '1913-1923', 10, '#a3337a'], ['Directorio militar', '1923-25', 2, '#141414'], ['Directorio civil', '1925-30', 5, '#8f8a80'], ['Dictablanda', '1930-31', 1, '#c8a067']], 'De la mayoría de edad de Alfonso XIII (1902) a la proclamación de la República (1931).')}

<h2><span class="n">1</span>El regeneracionismo desde el poder (1902-1912)</h2>
<div class="vs">
<div><h4>Antonio Maura · conservador</h4><p>Quiere una <span class="cir">«revolución desde arriba»</span> para evitar la de abajo: atraer a las «masas neutras», Ley de Administración Local, Ley electoral de 1907 (art. 29: si solo hay un candidato, gana sin votación). Cae tras la <b>Semana Trágica</b>.</p></div>
<div><h4>José Canalejas · liberal</h4><p>El último gran reformista: <b>Ley del Candado</b> (1910, frena nuevas órdenes religiosas), servicio militar obligatorio sin redención en metálico, supresión de los consumos, Ley de Mancomunidades. Asesinado por un anarquista en la Puerta del Sol (1912).</p></div>
</div>
<div class="box ojo"><b>Semana Trágica</b> (Barcelona, finales de julio de 1909). Tras el desastre del <b>Barranco del Lobo</b> se llama a reservistas, muchos padres de familia obreros. La protesta contra el embarque en el puerto se convierte en huelga general y revuelta anticlerical (quema de iglesias y conventos). Represión durísima: ejecución del pedagogo <b>Francesc Ferrer i Guàrdia</b>. Protesta internacional («¡Maura no!»).</div>

<h2><span class="n">2</span>La oposición crece</h2>
<div class="chips"><span class="chip"><b>Republicanos</b>: Lerroux (Partido Radical), Blasco Ibáñez en Valencia</span><span class="chip"><b>PSOE-UGT</b>: conjunción republicano-socialista (1909), Pablo Iglesias diputado (1910)</span><span class="chip"><b>CNT</b> (1910): anarcosindicalismo</span><span class="chip"><b>Lliga Regionalista</b> de Cambó y Prat de la Riba → <b>Mancomunidad de Cataluña</b> (1914)</span><span class="chip"><b>Solidaritat Catalana</b> (1906) tras el asalto al ¡Cu-cut!</span><span class="chip"><b>PNV</b> y nacionalismo gallego</span></div>
<p>La <b>Ley de Jurisdicciones</b> (1906) permite juzgar en tribunales militares las ofensas al ejército: los militares empiezan a mandar en la política.</p>

<h2><span class="n">3</span>La Primera Guerra Mundial y la crisis de 1917</h2>
<p>España es <b>neutral</b>. Vende a los dos bandos: grandes beneficios para industriales y navieros, pero <span class="mk3">inflación</span> y escasez para los trabajadores (los precios suben mucho más que los salarios).</p>
${fig1917}
<div class="box doc">«(…) se impone que el proletariado utilice la huelga general, sin plazo limitado, como el arma más poderosa que tiene para reivindicar sus derechos.»<cite>Manifiesto conjunto UGT-CNT, 27 de marzo de 1917 (PAU julio 2025)</cite></div>

<h2><span class="n">4</span>La descomposición (1918-1923)</h2>
<ul>
<li><b>Gobiernos de concentración</b> y crisis continuas: 13 gobiernos entre 1918 y 1923.</li>
<li><b>Trienio bolchevique</b> (1918-1920) en el campo andaluz, inspirado en la Revolución rusa.</li>
<li>Huelga de <b>La Canadiense</b> (Barcelona, 1919): se consigue la <span class="mk">jornada de 8 horas</span>.</li>
<li><b>Pistolerismo</b> en Barcelona: patronal (Sindicato Libre) contra cenetistas; asesinato de Dato (1921) y de Salvador Seguí (1923).</li>
<li><b>Desastre de Annual</b> (1921): el general Silvestre avanza sin preparación y Abd el-Krim destruye su ejército. El <b>Expediente Picasso</b> investiga las responsabilidades, que llegaban hasta el rey.</li>
</ul>
${figRif}

<h2><span class="n">5</span>La dictadura de Primo de Rivera (1923-1930)</h2>
${ficha('primo-rivera', 'Miguel Primo de Rivera', 'Capitán general de Cataluña', 'El 13 de septiembre de 1923 se subleva en Barcelona. El rey no lo detiene: le encarga formar gobierno. Es un dictador «regeneracionista» que se presenta como «cirujano de hierro» temporal.', 'Basta ya de rebeldías mansas')}
<div class="vs">
<div><h4>Directorio militar (1923-1925)</h4><ul><li>Suspende la Constitución, disuelve las Cortes, ley marcial</li><li>Prohíbe la CNT; colabora la UGT</li><li>Disuelve la Mancomunidad de Cataluña</li><li><b>Desembarco de Alhucemas</b> (1925, con Francia): fin de la guerra del Rif (1927)</li></ul></div>
<div><h4>Directorio civil (1925-1930)</h4><ul><li>Partido único: <b>Unión Patriótica</b></li><li><b>Asamblea Nacional Consultiva</b> (1927)</li><li>Organización corporativa del trabajo (comités paritarios)</li><li>Obras públicas, Confederaciones Hidrográficas, monopolios (CAMPSA, Telefónica)</li><li>Exposiciones de Barcelona y Sevilla (1929)</li></ul></div>
</div>
<p><b>La caída</b>: oposición de intelectuales (Unamuno desterrado) y estudiantes (FUE), republicanos, CNT, catalanistas y parte del ejército (Sanjuanada, artilleros); el crac de 1929 y la deuda. Sin el apoyo del rey, dimite en <b>enero de 1930</b>.</p>
<p><b>Dictablanda</b> de Berenguer y Aznar: el <b>Pacto de San Sebastián</b> (agosto de 1930) une a la oposición republicana. Las <b>elecciones municipales del 12 de abril de 1931</b> se convierten en un plebiscito: ganan los republicanos en las ciudades, el rey se exilia y el 14 de abril se proclama la <span class="cir">II República</span>.</p>
`,
  esquema: `
<div class="blk"><h4>Alfonso XIII <small>1902-1931</small></h4>${caras([['alfonso-xiii', 'Alfonso XIII'], ['maura', 'Maura'], ['canalejas', 'Canalejas']])}<ul><li>Maura: «revolución desde arriba» → <b>Semana Trágica</b> 1909 (Barranco del Lobo, Ferrer i Guàrdia)</li><li>Canalejas: Ley del Candado, quintas, Mancomunidades → asesinado 1912</li><li>Oposición: Lerroux, PSOE-UGT, <b>CNT 1910</b>, Lliga, PNV · Ley de Jurisdicciones 1906</li></ul></div>
<div class="row">
<div class="blk"><h4>1917</h4><ul><li>Neutralidad: beneficios + inflación</li><li><b>Juntas de Defensa</b></li><li><b>Asamblea de Parlamentarios</b></li><li><b>Huelga general</b> UGT-CNT</li></ul></div>
<div class="blk"><h4>1918-1923</h4><ul><li>Trienio bolchevique</li><li>La Canadiense → 8 horas</li><li>Pistolerismo · Dato asesinado</li><li><b>Annual 1921</b> → Expediente Picasso</li></ul></div>
</div>
<div class="blk"><h4>Dictadura <small>1923-1930</small></h4>${caras([['primo-rivera', 'Primo de Rivera']])}<div class="chips"><span class="chip">Golpe 13-IX-1923</span><span class="chip">Directorio militar</span><span class="chip"><b>Alhucemas 1925</b></span><span class="chip">Directorio civil · Unión Patriótica</span><span class="chip">Obras públicas · CAMPSA</span><span class="chip">Dimite enero 1930</span><span class="chip">Pacto de San Sebastián</span><span class="chip"><b>12-IV-1931</b></span></div></div>`,
  contexto: 'Crisis de la Restauración 1902-1931. Alfonso XIII. Regeneracionismo desde el poder: Maura (revolución desde arriba, ley electoral 1907, art. 29), Semana Trágica 1909 (Barranco del Lobo, reservistas, anticlericalismo, Ferrer i Guàrdia); Canalejas (Ley del Candado, servicio militar, consumos, Mancomunidades; asesinado 1912). Oposición: republicanos (Lerroux, Blasco Ibáñez), PSOE-UGT, conjunción republicano-socialista, CNT 1910, Lliga Regionalista (Cambó, Prat de la Riba), Solidaritat Catalana, Mancomunidad 1914, PNV. Ley de Jurisdicciones 1906. Neutralidad en la Primera Guerra Mundial, inflación. Crisis de 1917: Juntas de Defensa, Asamblea de Parlamentarios, huelga general UGT-CNT (manifiesto 27-III-1917). 1918-1923: gobiernos de concentración, trienio bolchevique, La Canadiense y jornada de 8 horas, pistolerismo, asesinato de Dato, Annual 1921 (Silvestre, Abd el-Krim), Expediente Picasso. Dictadura de Primo de Rivera: golpe 13-IX-1923 (manifiesto ABC 14-IX-1923), Directorio militar, Alhucemas 1925, Directorio civil, Unión Patriótica, Asamblea Nacional Consultiva, corporativismo, obras públicas, oposición y caída 1930. Dictablanda, Pacto de San Sebastián, elecciones de 12 de abril de 1931. Conflictos coloniales 1868-1927.',
  test: [
    { q: '¿Qué político conservador defendía la «revolución desde arriba»?', o: ['Canalejas', 'Maura', 'Dato', 'Silvela'], a: 1, e: 'Antonio Maura.' },
    { q: '¿Qué desencadenó la Semana Trágica de 1909?', o: ['La neutralidad en la Gran Guerra', 'El embarque de reservistas hacia Marruecos', 'El asesinato de Canalejas', 'La crisis de 1898'], a: 1, e: 'Tras el desastre del Barranco del Lobo.' },
    { q: '¿Qué pedagogo fue ejecutado tras la Semana Trágica?', o: ['Francisco Giner de los Ríos', 'Francesc Ferrer i Guàrdia', 'Salvador Seguí', 'Pablo Iglesias'], a: 1, e: 'Fundador de la Escuela Moderna.' },
    { q: '¿Qué pretendía la «Ley del Candado» de Canalejas?', o: ['Cerrar las fronteras', 'Limitar el establecimiento de nuevas órdenes religiosas', 'Prohibir la CNT', 'Censurar la prensa'], a: 1, e: '1910.' },
    { q: '¿En qué año se fundó la CNT?', o: ['1888', '1910', '1917', '1923'], a: 1, e: 'Sindicato anarcosindicalista.' },
    { q: '¿Qué institución catalana se creó en 1914?', o: ['La Generalitat', 'La Mancomunidad de Cataluña', 'La Lliga', 'Solidaritat Catalana'], a: 1, e: 'Presidida por Prat de la Riba.' },
    { q: '¿Qué permitía la Ley de Jurisdicciones (1906)?', o: ['Juzgar en tribunales militares las ofensas al ejército', 'El sufragio femenino', 'El divorcio', 'La autonomía de Cataluña'], a: 0, e: 'Tras el asalto al ¡Cu-cut!' },
    { q: '¿Cuál fue la posición de España en la Primera Guerra Mundial?', o: ['Aliada de Francia', 'Aliada de Alemania', 'Neutral', 'Ocupada'], a: 2, e: 'Con grandes beneficios para unos e inflación para otros.' },
    { q: '¿Qué tres crisis coincidieron en 1917?', o: ['Militar, política y social', 'Religiosa, económica y colonial', 'Carlista, cantonal y obrera', 'Monárquica, republicana y anarquista'], a: 0, e: 'Juntas de Defensa, Asamblea de Parlamentarios y huelga general.' },
    { q: '¿Qué logró la huelga de La Canadiense (1919)?', o: ['La jornada de 8 horas', 'El sufragio universal', 'La autonomía catalana', 'El fin de la guerra de Marruecos'], a: 0, e: 'España fue de los primeros países en legislarla.' },
    { q: '¿Qué fue el «trienio bolchevique»?', o: ['Un gobierno comunista', 'Una oleada de conflictividad campesina en Andalucía (1918-1920)', 'Una guerra en Rusia con soldados españoles', 'Un periodo de la II República'], a: 1, e: 'Inspirado por la Revolución rusa.' },
    { q: '¿Qué ocurrió en Annual en 1921?', o: ['Una victoria española', 'Un desastre militar ante Abd el-Krim', 'Un desembarco', 'Una conferencia internacional'], a: 1, e: 'Murieron más de 10.000 soldados.' },
    { q: '¿Qué investigaba el Expediente Picasso?', o: ['La Semana Trágica', 'Las responsabilidades del desastre de Annual', 'La corrupción electoral', 'El asesinato de Dato'], a: 1, e: 'Llegaba hasta el entorno del rey.' },
    { q: '¿Cuándo dio el golpe Primo de Rivera?', o: ['Septiembre de 1923', 'Abril de 1931', 'Julio de 1917', 'Enero de 1930'], a: 0, e: '13 de septiembre de 1923, en Barcelona.' },
    { q: '¿Qué sindicato colaboró con la dictadura de Primo de Rivera?', o: ['La CNT', 'La UGT', 'El Sindicato Libre', 'Ninguno'], a: 1, e: 'Largo Caballero fue consejero de Estado.' },
    { q: '¿Qué operación acabó con la guerra del Rif?', o: ['Annual', 'El desembarco de Alhucemas', 'Monte Arruit', 'Barranco del Lobo'], a: 1, e: '1925, en colaboración con Francia.' },
    { q: '¿Cómo se llamó el partido único de la dictadura?', o: ['Falange', 'Unión Patriótica', 'CEDA', 'Movimiento Nacional'], a: 1, e: 'Del Directorio civil.' },
    { q: '¿Qué acuerdo unió a la oposición republicana en 1930?', o: ['Pacto de Ostende', 'Pacto de San Sebastián', 'Pacto de El Pardo', 'Pacto de Tortosa'], a: 1, e: 'Agosto de 1930.' },
    { q: '¿Qué elecciones provocaron la caída de la monarquía?', o: ['Generales de 1933', 'Municipales del 12 de abril de 1931', 'Generales de 1923', 'Constituyentes de 1931'], a: 1, e: 'Fueron un plebiscito sobre la monarquía.' }
  ],
  pau: [{
    corto: 'Julio 2025 (DANA) · Crisis',
    fuente: 'PAU Julio 2025 (convocatoria extraordinaria DANA) · Historia de España',
    intro: 'Examen real de julio de 2025 (DANA). En la pregunta 2 elige el manifiesto UGT-CNT (2.1) o el de Primo de Rivera (2.2). Pregunta 3: la opción 3.2.',
    orto: 'Los dos primeros errores ortográficos no se penalizan; a partir del tercero, −0,10 por falta. Por expresión y gramática se puede bajar hasta 0,5. Máximo total: 1 punto.',
    preguntas: [
      { id: '1', pts: 2, alto: 150, pal: '60-100 palabras por concepto', enun: 'Defina DOS de los conceptos siguientes: Laicismo · Semana Trágica · Encasillado · Cacique',
        crit: 'Hasta 2 puntos. Laicismo: modelo y defensa de una sociedad o Estado sin confesión religiosa oficial; la religión queda en la vida privada; ejemplos: republicanismo, Constituciones de 1869, 1931 y 1978, reformas educativas de la II República. Encasillado: listado de circunscripciones y candidatos dinásticos que debían ganar, elaborado en Gobernación y enviado en telegramas cifrados para activar el fraude; Restauración, aunque existía desde mediados del XIX. Semana Trágica: protesta y violencia urbana en Cataluña, sobre todo en Barcelona, a finales de julio y principios de agosto de 1909, vinculada a la guerra de Marruecos y al embarque de tropas; republicanos, socialistas y anarquistas intentaron canalizarla con una huelga general, pero se descontroló: enfrentamientos e incendios de edificios religiosos; dura represión con la ejecución de Ferrer i Guàrdia; situarla en el fortalecimiento de la oposición. Cacique: persona influyente, habitualmente terrateniente rural, que influía en la política con presión económica, coerción, amenaza y fraude, dentro de una red clientelar al servicio del gobierno en las elecciones.' },
      { id: '2', pts: 2.5, alto: 260, pal: '250-350 palabras', enun: 'Describa el tipo de fuente, analice el contenido y comente el contexto histórico de UNA de las fuentes',
        doc: '<b>2.1.</b> «Pero, a pesar de nuestras advertencias serenas, nuestras quejas metódicas y fundamentadas y nuestras protestas (…), es cierto que cada día que pasa representa para el proletariado una agravación creciente de la miseria ocasionada por la carencia de las subsistencias y por la falta de trabajo (…). El proletariado organizado ha llegado así al convencimiento (…) de la unificación de sus fuerzas en una lucha común contra quienes amparan la explotación, erigida en sistema de gobierno. (…) los representantes de la Unión General de Trabajadores y los de la Confederación Nacional del Trabajo han acordado por unanimidad: 1. Que (…) con el objetivo de obligar a las clases dominantes a aquellos cambios fundamentales de sistema que garanticen en el pueblo el mínimo de las condiciones decorosas de vida (…), se impone que el proletariado utilice la huelga general, sin plazo limitado, como el arma más poderosa que tiene para reivindicar sus derechos.»<cite>Manifiesto conjunto UGT-CNT, Madrid, 27 de marzo de 1917</cite><br><b>2.2.</b> «Al país y al Ejército. Españoles: ha llegado para nosotros el momento más temido que esperado (…) de recoger las ansias, de atender el clamoroso requerimiento de cuantos amando la Patria no ven para ella otra salvación que libertarla de los profesionales de la política, de los que (…) nos ofrecen el cuadro de desdichas e inmoralidades que empezaron el año 98 y amenazan a España con un próximo fin trágico y deshonroso. (…) se avienen fáciles y contentos al turno y al reparto, y entre ellos mismos designan la sucesión. Pues bien, ahora vamos a recabar todas las responsabilidades y a gobernar nosotros u hombres civiles que representen nuestra moral y doctrina. Basta ya de rebeldías mansas (…). ¡Españoles! ¡Viva España y viva el rey!»<cite>Manifiesto del golpe de Estado de Primo de Rivera, ABC, 14 de septiembre de 1923</cite>',
        crit: 'Hasta 2,5 puntos: tipo, naturaleza, análisis (no resumen) y contexto nacional e internacional. 2.1: fuente primaria, política y pública; manifiesto de las principales centrales sindicales. Idea principal: compromiso de CNT y UGT con la huelga general indefinida para lograr lo que Parlamento y gobiernos no garantizaban; giro importante por ser la primera unidad real entre anarquistas y ugetistas. Malestar sociolaboral por la Primera Guerra Mundial (inflación, escasez) y crecimiento de la oposición: triple amenaza de militares, movimiento obrero y parlamentarios en el verano de 1917; se pretendía una evolución democrática de la monarquía. Internacional: crisis por la Gran Guerra y revolución rusa. 2.2: fuente primaria, pública y política: declaración del golpe de Miguel Primo de Rivera contra la Constitución de 1876 y el sistema de la Restauración, publicada en ABC. Idea principal: voluntad de establecer un poder nuevo del ejército con la misión autoimpuesta de regenerar la nación y acabar con la corrupción (turno, «profesionales de la política») que amenazaría su existencia. Contexto: posguerra mundial, críticas crecientes a la Restauración, responsabilidad de la Corona en Marruecos y Expediente Picasso. Internacional: auge y destrucción de la democracia en la Europa de entreguerras y fascismo italiano (Mussolini, 1922).' },
      { id: '3', pts: 3, alto: 320, pal: '400-600 palabras', enun: 'Exponga la crisis del sistema liberal parlamentario de la Restauración, con especial atención al crecimiento de las corrientes de oposición y a la movilización en los años de la Primera Guerra Mundial y posteriores',
        crit: 'Hasta 3 puntos con desarrollo preciso, ordenado y claro. Explicar cómo en el siglo XX, y especialmente en la década de 1910, se aceleró la desintegración del sistema y sus causas: desgaste del liberalismo dinástico; fortalecimiento de republicanos, socialistas y nacionalismos alternativos, capaces de romper el turno en el ámbito local e incluso provincial; crecimiento del sindicalismo revolucionario. La Primera Guerra Mundial y sus consecuencias fueron clave, con 1917 como momento decisivo, y la dinámica represiva de la que dependió cada vez más el sistema hasta el golpe de Primo de Rivera en septiembre de 1923.' },
      { id: '4', pts: 2.5, alto: 280, pal: '300-450 palabras', enun: 'Comente a grandes rasgos los principales conflictos coloniales en que tomó parte España entre 1868 y 1927 y explique sus repercusiones en la evolución política interior',
        crit: 'Hasta 2,5 puntos. Respuesta abierta: refundir datos e ideas y compararlos. Guerras de Cuba (Diez Años 1868-1878, Guerra Chiquita 1879-1880, guerra de 1895-1898) y campañas del norte de África (Melilla 1893 y 1909, guerra del Rif 1920-1927). Inestabilidad política y social durante el Sexenio, la Restauración y la Dictadura de Primo de Rivera; protestas populares y políticas (Semana Trágica, Annual y Expediente Picasso) y protagonismo del ejército en la política. Puede relacionarse con el imperialismo.' }
    ]
  }]
};
window.TEMAS.push(T);
})();
