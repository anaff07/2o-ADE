/* Historia de España · Consolidación y final del franquismo (1959-1975). Apuntes + fuentes PAU julio 2021 y julio 2025. */
(() => {
/* gráfico: población activa por sectores 1950 / 1975 (datos redondeados, INE) */
const sect = [['Agricultura', 48, 22, '#8f8a5a'], ['Industria', 25, 38, '#5b7fae'], ['Servicios', 27, 40, '#c8a067']];
const figSectores = `<figure><svg viewBox="0 0 680 200" role="img" aria-label="Población activa por sectores, 1950 y 1975">
  ${[['1950', 1], ['1975', 2]].map(([y, j], r) => {
    let x = 90, s = `<text x="20" y="${48 + r * 70}" font-family="Inter Tight" font-weight="700" font-size="17" fill="currentColor">${y}</text>`;
    sect.forEach(([n, a, b, c]) => { const v = j === 1 ? a : b, w = v * 5.6; s += `<rect x="${x}" y="${26 + r * 70}" width="${w - 3}" height="36" rx="8" fill="${c}"/><text x="${x + 10}" y="${49 + r * 70}" font-family="Inter" font-weight="600" font-size="13" fill="#fff">${v} %</text>`; x += w; });
    return s;
  }).join('')}
  ${sect.map(([n, , , c], i) => `<rect x="${90 + i * 170}" y="170" width="12" height="12" rx="2" fill="${c}"/><text x="${108 + i * 170}" y="180" font-family="Inter" font-size="12.5" fill="currentColor">${n}</text>`).join('')}
</svg><figcaption>Población activa por sectores (cifras redondeadas). En 25 años España deja de ser un país agrario.</figcaption></figure>`;

/* tres motores del desarrollo */
const figMotores = `<figure><div class="vs">
<div><h4>✈ Turismo</h4><p>De 6 millones de visitantes en 1960 a más de 30 en 1975. Divisas, construcción en la costa («Spain is different»).</p></div>
<div><h4>🧳 Emigración</h4><p>Unos 2 millones a Europa (Alemania, Francia, Suiza). Sus <b>remesas</b> pagan importaciones y alivian el paro.</p></div>
<div><h4>🏭 Inversión extranjera</h4><p>Empresas de EE. UU. y Europa atraídas por mano de obra barata: automóvil (SEAT), química, electrodomésticos.</p></div>
</div><figcaption>Las tres fuentes de divisas que equilibraron la balanza de pagos del «milagro español».</figcaption></figure>`;

const T = {
  asig: 'hesp', id: 'hesp-franquismo-final', titulo: 'Consolidación y final del franquismo', sub: '1959-1975 · Desarrollismo, oposición y crisis',
  img: 'seat-600', marca: '1969',
  explica: `
<p>En los años 60 España cambia más que en un siglo: crece la industria, las ciudades y el turismo, llegan el <b>Seat 600</b> y la televisión. Pero el régimen político <span class="mk">no cambia</span>. Esa contradicción entre una sociedad moderna y una dictadura inmóvil explica la crisis final del franquismo.</p>
${personas([
  ['franco', 'Francisco Franco', '1892-1975', 'Muere el 20 de noviembre de 1975.'],
  ['carrero', 'Luis Carrero Blanco', '1904-1973', 'Presidente del Gobierno en 1973; asesinado por ETA.'],
  ['lopez-rodo', 'Laureano López Rodó', '1920-2000', 'Tecnócrata: los Planes de Desarrollo.'],
  ['fraga', 'Manuel Fraga', '1922-2012', 'Ministro de Información: Ley de Prensa de 1966.'],
  ['arias-navarro', 'Carlos Arias Navarro', '1908-1989', 'Último presidente de Franco.'],
  ['juan-carlos', 'Juan Carlos de Borbón', '1938', 'Sucesor «a título de Rey» desde 1969.']
])}
${etapas([['Plan de Estabilización', '1959-61', 3, '#5b7fae'], ['Desarrollismo', '1962-1973', 11, '#c8a067'], ['Crisis final', '1973-75', 2, '#8f4a42']], 'Las etapas del segundo franquismo.')}

<h2><span class="n">1</span>Del Plan de Estabilización al desarrollismo</h2>
<p>En 1959 la autarquía había llevado al país al borde de la <b>bancarrota</b>. Los ministros <span class="cir">tecnócratas</span> del Opus Dei (Ullastres, Navarro Rubio, López Rodó), con el apoyo del FMI y la OCDE, aplican el <b>Plan de Estabilización</b> (1959): devaluación de la peseta, control del gasto y apertura a la inversión extranjera. Primero llegan paro y emigración; después, el despegue.</p>
<p>Entre 1964 y 1975 se aplican tres <b>Planes de Desarrollo</b> con <b>polos de desarrollo</b> (Valladolid, Burgos, Huelva, Vigo…). La economía crece una media del <b>7 % anual</b>, solo superada por Japón.</p>
${figMotores}
${figSectores}

<h2><span class="n">2</span>Una sociedad que cambia</h2>
<ul>
<li><b>Éxodo rural</b>: millones de personas del campo a Madrid, Barcelona, el País Vasco y Valencia. Barrios de chabolas y bloques en las periferias.</li>
<li>Nace una amplia <b>clase media</b>: piso, coche, frigorífico, televisión, vacaciones.</li>
<li>Más educación (Ley General de Educación de 1970) y universidades masificadas.</li>
<li>La <b>Iglesia</b> cambia tras el <b>Concilio Vaticano II</b> (1962-1965): curas obreros, HOAC, JOC; la Asamblea Conjunta de 1971 pide perdón por la guerra.</li>
<li>Influencia del turismo y de los emigrantes en costumbres más libres.</li>
</ul>

<h2><span class="n">3</span>El régimen intenta adaptarse… sin cambiar</h2>
<div class="vs">
<div><h4>Aperturistas</h4><p>Fraga, Solís: liberalizar un poco el régimen. <b>Ley de Prensa</b> (1966) elimina la censura previa (pero mantiene las sanciones). <b>Ley de Libertad Religiosa</b> (1967).</p></div>
<div><h4>Inmovilistas (el «búnker»)</h4><p>Carrero Blanco, los falangistas más duros y los militares: mantener el régimen tal cual tras la muerte de Franco.</p></div>
</div>
<div class="tl">
<div><b>1967</b> <b>Ley Orgánica del Estado</b>: separa los cargos de jefe del Estado y presidente del Gobierno; introduce procuradores elegidos por los cabezas de familia (tercio familiar).</div>
<div><b>1969</b> Franco nombra a <b>Juan Carlos de Borbón</b> sucesor «a título de Rey». Escándalo <b>Matesa</b> (corrupción): ganan los tecnócratas.</div>
<div><b>1970</b> <b>Proceso de Burgos</b> contra 16 miembros de ETA: protestas en España y en el mundo.</div>
<div><b>Junio 1973</b> <b>Carrero Blanco</b>, presidente del Gobierno: debía garantizar la continuidad.</div>
<div><b>20-XII-1973</b> ETA asesina a Carrero Blanco en Madrid (Operación Ogro).</div>
</div>
<div class="box doc">«(…) el Caudillo, en razón de la prudencia política y de su voluntad de ir avanzando paso a paso en el proceso institucional, ha considerado ahora conveniente y oportuno, para dejarlo todo <b>atado y bien atado</b>, establecer ya desde ahora (…) la distinción de las esferas institucionales de la Jefatura del Estado y de la Presidencia del Gobierno.»<cite>Carrero Blanco en las Cortes, julio de 1973 (PAU julio 2025)</cite></div>

<h2><span class="n">4</span>La oposición crece</h2>
<div class="chips"><span class="chip"><b>Movimiento obrero</b>: Comisiones Obreras (CCOO) se infiltra en el sindicato vertical; huelgas de Asturias (1962)</span><span class="chip"><b>Universidad</b>: protestas estudiantiles, SDEUB (1966)</span><span class="chip"><b>Contubernio de Múnich</b> (1962): opositores de dentro y fuera piden democracia para entrar en Europa</span><span class="chip"><b>PCE</b> (Carrillo), PSOE renovado en <b>Suresnes</b> (1974, Felipe González)</span><span class="chip"><b>Nacionalismos</b>: Assemblea de Catalunya (1971); <b>ETA</b> (1959), primer asesinato en 1968</span><span class="chip">Grupos violentos: FRAP, GRAPO</span><span class="chip">La Iglesia se distancia: Tarancón</span></div>

<h2><span class="n">5</span>La crisis final (1973-1975)</h2>
<ul>
<li><b>Crisis del petróleo</b> (1973): inflación, paro, fin del crecimiento.</li>
<li><b>Arias Navarro</b> anuncia una tímida apertura, el «espíritu del 12 de febrero» (1974), que el búnker frena. Ley de asociaciones políticas dentro del Movimiento: fracasa.</li>
<li>La oposición se une en la <b>Junta Democrática</b> (1974, PCE) y la <b>Plataforma de Convergencia Democrática</b> (1975, PSOE).</li>
<li><b>Revolución de los Claveles</b> en Portugal (abril 1974): el ejemplo asusta al régimen.</li>
<li>Septiembre de 1975: <b>últimas ejecuciones</b> (ETA y FRAP) y condena internacional.</li>
<li><b>Marcha Verde</b> (noviembre 1975): Marruecos ocupa el Sáhara; España lo abandona (Acuerdos de Madrid).</li>
<li><b>20 de noviembre de 1975</b>: muere Franco. Juan Carlos I es proclamado rey el 22.</li>
</ul>
`,
  esquema: `
<div class="blk"><h4>Economía <small>1959-1973</small></h4>${caras([['lopez-rodo', 'López Rodó']])}<ul><li><b>Plan de Estabilización 1959</b> (tecnócratas, FMI)</li><li>Planes de Desarrollo · polos · 7 % anual</li><li>Turismo + emigración + inversión extranjera</li><li>Éxodo rural · clase media · Vaticano II</li></ul></div>
<div class="row">
<div class="blk"><h4>Política</h4>${caras([['fraga', 'Fraga'], ['carrero', 'Carrero']])}<ul><li>Aperturistas vs inmovilistas</li><li>Ley de Prensa 1966 · LOE 1967</li><li><b>1969</b>: Juan Carlos sucesor · Matesa</li><li>Burgos 1970</li><li>Carrero «atado y bien atado» → asesinado 20-XII-1973</li></ul></div>
<div class="blk"><h4>Oposición</h4><ul><li><b>CCOO</b> · Asturias 1962</li><li>Estudiantes</li><li>Múnich 1962</li><li>PCE · PSOE (Suresnes)</li><li>ETA · Assemblea de Catalunya</li></ul></div>
</div>
<div class="blk"><h4>Final <small>1973-1975</small></h4><div class="chips"><span class="chip">Crisis del petróleo</span><span class="chip">Arias: 12 de febrero</span><span class="chip">Junta y Plataforma</span><span class="chip">Claveles 1974</span><span class="chip">Ejecuciones 1975</span><span class="chip">Marcha Verde</span><span class="chip"><b>20-N-1975</b></span></div></div>`,
  contexto: 'Consolidación y final del franquismo 1959-1975. Tecnócratas del Opus Dei, Plan de Estabilización 1959, Planes de Desarrollo y polos, desarrollismo; turismo, emigración, inversión extranjera; éxodo rural, clase media, Concilio Vaticano II. Aperturistas (Fraga, Ley de Prensa 1966) e inmovilistas; Ley Orgánica del Estado 1967; Juan Carlos sucesor a título de rey (BOE 23-VII-1969); escándalo Matesa; Proceso de Burgos 1970; Carrero Blanco presidente 1973, discurso «atado y bien atado», asesinado por ETA el 20-XII-1973. Oposición: CCOO, huelgas de Asturias 1962, movimiento estudiantil, Contubernio de Múnich 1962, PCE, PSOE (Suresnes 1974), Assemblea de Catalunya, ETA, FRAP. Crisis final: crisis del petróleo, Arias Navarro y espíritu del 12 de febrero, Junta Democrática y Plataforma de Convergencia, Revolución de los Claveles, ejecuciones de 1975, Marcha Verde, muerte de Franco 20-XI-1975. Comparación dictaduras de Primo de Rivera y Franco.',
  test: [
    { q: '¿Quiénes impulsaron el Plan de Estabilización de 1959?', o: ['Los falangistas', 'Los ministros tecnócratas del Opus Dei', 'Los militares', 'La oposición'], a: 1, e: 'Con el apoyo del FMI y la OCDE.' },
    { q: '¿Cuál de estas NO fue una fuente de divisas del desarrollismo?', o: ['Turismo', 'Remesas de los emigrantes', 'Inversión extranjera', 'Exportación de petróleo'], a: 3, e: 'España no tenía petróleo.' },
    { q: '¿Qué eran los «polos de desarrollo»?', o: ['Zonas industriales promovidas por el Estado', 'Bases militares de EE. UU.', 'Centros turísticos', 'Sindicatos'], a: 0, e: 'De los Planes de Desarrollo.' },
    { q: '¿Qué ley de 1966 eliminó la censura previa?', o: ['Ley Orgánica del Estado', 'Ley de Prensa de Fraga', 'Ley de Educación', 'Ley de Libertad Religiosa'], a: 1, e: 'Aunque mantenía sanciones.' },
    { q: '¿Qué hizo la Ley Orgánica del Estado (1967)?', o: ['Creó los partidos', 'Separó jefatura del Estado y presidencia del Gobierno', 'Legalizó la huelga', 'Restauró la monarquía'], a: 1, e: 'También creó el tercio familiar.' },
    { q: '¿En qué año designó Franco a Juan Carlos como sucesor?', o: ['1947', '1962', '1969', '1975'], a: 2, e: 'BOE del 23 de julio de 1969.' },
    { q: '¿Qué fue el «Contubernio de Múnich» (1962)?', o: ['Una reunión de opositores que pidieron democracia', 'Un acuerdo con Alemania', 'Un congreso de Falange', 'Un tratado comercial'], a: 0, e: 'Así lo llamó el régimen.' },
    { q: '¿Qué sindicato se infiltró en el sindicato vertical?', o: ['CNT', 'UGT', 'Comisiones Obreras', 'USO'], a: 2, e: 'Usaba las elecciones sindicales.' },
    { q: '¿Qué concilio cambió la actitud de parte de la Iglesia?', o: ['Trento', 'Vaticano I', 'Vaticano II', 'Nicea'], a: 2, e: '1962-1965.' },
    { q: '¿Qué juicio de 1970 provocó protestas internacionales?', o: ['Proceso de Burgos', 'Caso Matesa', 'Proceso 1001', 'Juicio de Núremberg'], a: 0, e: 'Contra 16 miembros de ETA.' },
    { q: '¿Quién dijo que todo quedaba «atado y bien atado»?', o: ['Fraga', 'Carrero Blanco (y Franco)', 'Arias Navarro', 'Suárez'], a: 1, e: 'La continuidad del régimen tras Franco.' },
    { q: '¿Cuándo fue asesinado Carrero Blanco?', o: ['20-XII-1973', '20-XI-1975', '12-II-1974', '23-II-1981'], a: 0, e: 'Por ETA, en Madrid.' },
    { q: '¿Qué fue el «espíritu del 12 de febrero»?', o: ['Un programa de apertura de Arias Navarro', 'Una huelga', 'Un manifiesto de la oposición', 'La Constitución'], a: 0, e: '1974; quedó en nada.' },
    { q: '¿Dónde renovó su dirección el PSOE en 1974?', o: ['Toulouse', 'Suresnes', 'Múnich', 'París'], a: 1, e: 'Felipe González, secretario general.' },
    { q: '¿Qué hecho de 1974 en Portugal inquietó al régimen?', o: ['La muerte de Salazar', 'La Revolución de los Claveles', 'La entrada en la OTAN', 'Una guerra civil'], a: 1, e: '25 de abril de 1974.' },
    { q: '¿Qué fue la Marcha Verde?', o: ['Una manifestación ecologista', 'La ocupación marroquí del Sáhara español', 'Una huelga campesina', 'Un plan de repoblación'], a: 1, e: 'Noviembre de 1975.' },
    { q: '¿Qué agrupaba la Junta Democrática (1974)?', o: ['Al PCE y otros grupos de oposición', 'A los militares', 'A la Falange', 'A los obispos'], a: 0, e: 'En 1976 se unió con la Plataforma («Platajunta»).' },
    { q: '¿Qué crisis internacional acabó con el crecimiento en 1973?', o: ['La crisis del petróleo', 'El crac del 29', 'La guerra de Corea', 'La caída del muro'], a: 0, e: 'Tras la guerra del Yom Kipur.' }
  ],
  pau: [{
    corto: 'Sucesión y final · tipo PAU',
    fuente: 'Fuentes de la PAU Julio 2021 y Julio 2025 · Historia de España',
    intro: 'Examen montado con fuentes reales de la PAU (julio de 2021 y julio de 2025) en el formato de 2027. Los criterios son orientativos, redactados con el modelo oficial.',
    orto: 'Los dos primeros errores ortográficos no se penalizan; a partir del tercero, −0,10 por falta. Por expresión y gramática se puede bajar hasta 0,5. Máximo total: 1 punto.',
    preguntas: [
      { id: '1', pts: 2, alto: 150, pal: '60-100 palabras por concepto', enun: 'Defina DOS de los conceptos siguientes: Tecnocracia · Desarrollismo · Leyes Fundamentales del Movimiento · Dictadura',
        crit: 'Criterio orientativo. Hasta 2 puntos. Tecnocracia: gobierno de expertos que anteponen criterios técnicos y económicos a los ideológicos; en España, los ministros vinculados al Opus Dei desde 1957 (Ullastres, Navarro Rubio, López Rodó) que impulsaron el Plan de Estabilización y los Planes de Desarrollo. Desarrollismo: modelo de crecimiento económico acelerado de los años 60 (1959-1973) basado en la industrialización, los Planes de Desarrollo, el turismo, la emigración y la inversión extranjera, sin libertades políticas. Leyes Fundamentales: las siete leyes que hicieron de constitución del franquismo, de 1938 a 1967. Dictadura: régimen con el poder concentrado sin control constitucional y sin libertades; Primo de Rivera y Franco.' },
      { id: '2', pts: 2.5, alto: 260, pal: '250-350 palabras', enun: 'Describa el tipo de fuente, analice el contenido y comente el contexto histórico de UNA de las fuentes',
        doc: '<b>2.1.</b> «(…) Estimo llegado el momento de proponer a las Cortes españolas como persona llamada en su día a sucederme, a título de Rey, al Príncipe Don Juan Carlos de Borbón y Borbón, quien, tras haber recibido la adecuada formación para su alta misión (…) ha dado pruebas fehacientes de su acendrado patriotismo y de su total identificación con los Principios del Movimiento y Leyes Fundamentales del Reino (…). Dada en Palacio del Pardo a veintidós de julio de mil novecientos sesenta y nueve. Francisco Franco.»<cite>Boletín Oficial del Estado, 23 de julio de 1969 (PAU julio 2021)</cite><br><b>2.2.</b> «La Ley Orgánica del Estado, en su disposición transitoria primera, permitía la opción de que el Jefe del Estado conservara vinculadas Jefatura de Estado y Presidencia del Gobierno; (…) ofrecía a la Jefatura del Estado una segunda opción: la de suspender la vinculación de la Presidencia a la Jefatura del Estado y nombrar un Presidente de Gobierno. Esta segunda opción es la que el Caudillo, en virtud de sus atribuciones, ha puesto ahora en práctica. (…) Lo que realmente significa es que el Caudillo, en razón de la prudencia política y de su voluntad de ir avanzando paso a paso en el proceso institucional, ha considerado ahora conveniente y oportuno, para dejarlo todo atado y bien atado, establecer ya desde ahora el supuesto obligado tras las previsiones sucesorias, la distinción de las esferas institucionales de la Jefatura del Estado y de la Presidencia del Gobierno.»<cite>Luis Carrero Blanco, discurso en las Cortes Españolas, Boletín Oficial de las Cortes Españolas, n.º 9, 20 de julio de 1973 (PAU julio 2025)</cite>',
        crit: 'Criterio orientativo. Hasta 2,5 puntos: tipo, naturaleza, análisis y contexto. 2.1: fuente primaria, jurídico-política y pública (BOE): propuesta de Franco a las Cortes para designar sucesor a Juan Carlos «a título de Rey», en aplicación de la Ley de Sucesión (1947) y de la LOE (1967); se salta a Don Juan; condición de lealtad a los Principios del Movimiento; continuidad del régimen («instauración», no restauración). Contexto: desarrollismo, pugna entre tecnócratas y falangistas (Matesa, 1969), oposición creciente; internacional: Guerra Fría, Mayo del 68, Europa democrática. 2.2: fuente primaria, política y pública: discurso de Carrero Blanco al ser nombrado presidente del Gobierno; aplica la disposición transitoria de la LOE separando jefatura del Estado y presidencia del Gobierno para garantizar la continuidad tras la muerte de Franco («atado y bien atado»). Contexto: vejez de Franco, conflictividad obrera y estudiantil, ETA (que lo asesinará el 20-XII-1973), crisis del petróleo; internacional: crisis de 1973, dictaduras del sur de Europa a punto de caer (Portugal, Grecia).' },
      { id: '3', pts: 3, alto: 320, pal: '400-600 palabras', enun: 'Exponga las transformaciones económicas y sociales de España entre 1959 y 1975 y la crisis final del régimen franquista',
        crit: 'Criterio orientativo (pregunta tipo PAU). Hasta 3 puntos. Plan de Estabilización (1959) y tecnócratas; Planes de Desarrollo; factores del crecimiento (turismo, emigración, inversión extranjera, mano de obra barata); transformaciones sociales (éxodo rural, urbanización, clase media, cambio de la Iglesia). Evolución política: aperturistas e inmovilistas, Ley de Prensa, LOE, sucesión de 1969; oposición (CCOO, estudiantes, nacionalismos, ETA, PCE y PSOE). Crisis final: asesinato de Carrero, Arias Navarro, crisis del petróleo, Junta y Plataforma, ejecuciones de 1975, Sáhara y muerte de Franco.' },
      { id: '4', pts: 2.5, alto: 280, pal: '300-450 palabras', enun: 'Compare las dictaduras de Primo de Rivera (1923-1930) y Franco (1939-1975)',
        crit: 'Criterio orientativo. Hasta 2,5 puntos. Respuesta abierta. Semejanzas: origen militar (golpe de 1923; golpe de 1936 y guerra), antiliberalismo y antiparlamentarismo, partido único (Unión Patriótica; FET y de las JONS), corporativismo (comités paritarios; sindicato vertical), nacionalismo español centralista, apoyo de la Iglesia y las élites, intervencionismo económico y obras públicas. Diferencias: Primo con el apoyo del rey y bajo la monarquía, temporal, represión moderada; Franco tras una guerra, poder personal vitalicio, represión masiva, Leyes Fundamentales, duración de casi 40 años y adaptación a la coyuntura internacional. Contexto europeo de fascismos de entreguerras y Guerra Fría.' }
    ]
  }]
};
window.TEMAS.push(T);
})();
