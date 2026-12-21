/* Historia de España · La Transición a la democracia (1975-1982). Apuntes + PAU junio 2022 y julio 2025. */
(() => {
/* resultados de las elecciones de 1977 y 1982 (escaños) */
const res = [['1977', [['UCD', 165, '#3f7f5f'], ['PSOE', 118, '#c0392b'], ['PCE', 20, '#8f4a42'], ['AP', 16, '#2f5fa8'], ['Otros', 31, '#b8b2a6']]], ['1979', [['UCD', 168, '#3f7f5f'], ['PSOE', 121, '#c0392b'], ['PCE', 23, '#8f4a42'], ['CD', 9, '#2f5fa8'], ['Otros', 29, '#b8b2a6']]], ['1982', [['PSOE', 202, '#c0392b'], ['AP-PDP', 107, '#2f5fa8'], ['UCD', 11, '#3f7f5f'], ['PCE', 4, '#8f4a42'], ['Otros', 26, '#b8b2a6']]]];
const figElec = `<figure><svg viewBox="0 0 680 190" role="img" aria-label="Escaños en el Congreso en 1977, 1979 y 1982">
  ${res.map(([y, ps], r) => { let x = 70, s = `<text x="10" y="${40 + r * 56}" font-family="Inter Tight" font-weight="700" font-size="16" fill="currentColor">${y}</text>`; ps.forEach(([n, v, c]) => { const w = v * 1.68; s += `<rect x="${x}" y="${18 + r * 56}" width="${w - 2}" height="34" rx="6" fill="${c}"/>${w > 40 ? `<text x="${x + 8}" y="${40 + r * 56}" font-family="Inter" font-weight="600" font-size="12" fill="#fff">${n} ${v}</text>` : ''}`; x += w; }); return s; }).join('')}
  <line x1="${70 + 175 * 1.68}" y1="10" x2="${70 + 175 * 1.68}" y2="182" stroke="var(--ink)" stroke-dasharray="3 3"/><text x="${74 + 175 * 1.68}" y="186" font-family="Inter" font-size="11" fill="var(--mute)">mayoría absoluta (176)</text>
</svg><figcaption>Escaños del Congreso (350). UCD gana dos veces; en 1982 el PSOE logra una mayoría absoluta histórica.</figcaption></figure>`;

const T = {
  asig: 'hesp', id: 'hesp-transicion', titulo: 'La Transición a la democracia', sub: '1975-1982 · De la ley a la ley',
  img: 'suarez', marca: '1978',
  explica: `
<p>La Transición es el paso de la dictadura a la democracia <span class="mk">sin ruptura violenta</span>: se reformaron las leyes franquistas desde dentro («<b>de la ley a la ley</b>», en palabras de Torcuato Fernández-Miranda) y se pactó con la oposición. Un proceso lleno de tensiones: terrorismo, crisis económica y ruido de sables.</p>
${personas([
  ['juan-carlos', 'Juan Carlos I', '1938', 'Rey desde el 22-XI-1975; motor del cambio.'],
  ['suarez', 'Adolfo Suárez', '1932-2014', 'Presidente 1976-1981; UCD.'],
  ['fernandez-miranda', 'Torcuato Fernández-Miranda', '1915-1980', 'Diseñó la Ley para la Reforma Política.'],
  ['carrillo', 'Santiago Carrillo', '1915-2012', 'Secretario general del PCE.'],
  ['felipe-gonzalez', 'Felipe González', '1942', 'PSOE; presidente desde 1982.'],
  ['tarradellas', 'Josep Tarradellas', '1899-1988', '«Ciutadans de Catalunya, ja sóc aquí!»']
])}
${etapas([['Arias Navarro', 'nov 1975-jul 1976', 8, '#8f8a80'], ['Suárez: reforma', '1976-77', 11, '#3f7f5f'], ['Constituyente', '1977-78', 18, '#a8854f'], ['Gobiernos de UCD', '1979-82', 44, '#5b7fae']], 'Las etapas de la Transición (duración en meses aproximada).')}

<h2><span class="n">1</span>Reforma o ruptura</h2>
<div class="vs">
<div><h4>Continuistas («búnker»)</h4><p>Mantener el franquismo sin Franco: Girón, Blas Piñar, parte del ejército.</p></div>
<div><h4>Reformistas</h4><p>Cambiar desde las leyes franquistas: el rey, Fernández-Miranda, Suárez, Fraga, Areilza.</p></div>
<div><h4>Rupturistas</h4><p>La oposición: romper con el régimen, gobierno provisional y Cortes constituyentes. Se unen en <b>Coordinación Democrática</b> («Platajunta», 1976).</p></div>
</div>
<p>El primer Gobierno de la monarquía, con <b>Arias Navarro</b>, fracasa: no se atreve a reformar y hay una enorme oleada de huelgas y protestas (Vitoria, marzo de 1976: cinco obreros muertos). En julio de 1976 el rey le pide la dimisión y nombra a <span class="cir">Adolfo Suárez</span>, un joven ex secretario general del Movimiento. La sorpresa fue total.</p>

<h2><span class="n">2</span>La Ley para la Reforma Política (1976)</h2>
<p>La gran jugada: unas Cortes franquistas votan su propio final («el <b>harakiri</b> de las Cortes», 18-XI-1976). La ley establecía:</p>
<div class="box doc">«La democracia, en el Estado español, se basa en la supremacía de la Ley, expresión de la voluntad soberana del pueblo. Los derechos fundamentales de la persona son inviolables y vinculan a todos los órganos del Estado.»<cite>Ley 1/1977 para la Reforma Política, artículo 1</cite></div>
<ul><li><b>Soberanía popular</b> y derechos fundamentales.</li><li>Cortes <b>bicamerales</b> elegidas por <b>sufragio universal</b>.</li><li>Aprobada en <b>referéndum</b> el 15-XII-1976 (94 % de síes).</li></ul>

<h2><span class="n">3</span>Hacia las elecciones de 1977</h2>
<div class="tl">
<div><b>Ene. 1977</b> <b>Matanza de Atocha</b>: ultraderechistas asesinan a cinco abogados laboralistas de CCOO. El entierro silencioso demuestra la madurez de la oposición.</div>
<div><b>Mar. 1977</b> Legalización de sindicatos (CCOO, UGT) y amnistía parcial.</div>
<div><b>9-IV-1977</b> <b>Legalización del PCE</b> en Sábado Santo: el gesto más arriesgado de Suárez (dimite el ministro de Marina). El PCE acepta la monarquía y la bandera.</div>
<div><b>Mayo 1977</b> Don Juan renuncia a sus derechos en favor de su hijo.</div>
<div><b>15-VI-1977</b> <b>Primeras elecciones democráticas</b> desde 1936. Gana la UCD de Suárez.</div>
</div>
${figElec}

<h2><span class="n">4</span>El consenso: Pactos de la Moncloa y Constitución de 1978</h2>
<p>Con una inflación del 26 % y el paro en aumento, todos los partidos firman los <b>Pactos de la Moncloa</b> (octubre 1977): moderación salarial a cambio de reformas (fiscal, Seguridad Social, educación). Ese mismo mes se aprueba la <b>Ley de Amnistía</b>.</p>
<p>La Constitución la redactan siete «<b>padres</b>» de todos los grupos (UCD, PSOE, PCE, AP y la minoría catalana). Es la <span class="mk">Constitución del consenso</span>, aprobada en referéndum el <b>6 de diciembre de 1978</b>:</p>
<div class="vs">
<div><h4>Principios</h4><ul><li>Estado social y democrático de derecho</li><li><b>Soberanía nacional</b> del pueblo español</li><li><b>Monarquía parlamentaria</b>: el rey reina pero no gobierna</li><li>Amplios derechos y libertades; abolición de la pena de muerte</li><li><b>Aconfesional</b> con cooperación con la Iglesia</li></ul></div>
<div><h4>Instituciones</h4><ul><li>Cortes bicamerales: Congreso y Senado</li><li>Gobierno responsable ante el Congreso</li><li>Poder judicial independiente (CGPJ)</li><li><b>Tribunal Constitucional</b> y Defensor del Pueblo</li><li><b>Título VIII</b>: Estado de las autonomías</li></ul></div>
</div>

<h2><span class="n">5</span>El Estado de las autonomías</h2>
<p>Antes de la Constitución se restablecen la <b>Generalitat</b> (vuelve Tarradellas, 1977) y se crean «preautonomías». La Constitución reconoce las <b>nacionalidades y regiones</b> y dos vías: la rápida (art. 151, Cataluña, País Vasco, Galicia y Andalucía) y la lenta (art. 143). Entre 1979 y 1983 se aprueban los <b>17 estatutos</b>; el valenciano en 1982. La LOAPA (1982) intentó armonizar el proceso.</p>

<h2><span class="n">6</span>Los gobiernos de UCD y el 23-F</h2>
<ul>
<li><b>Problemas</b>: crisis económica, <b>terrorismo</b> (ETA con sus años más sangrientos, 1978-1980; GRAPO; ultraderecha) y descontento militar.</li>
<li>UCD se divide (democristianos, socialdemócratas, liberales). Ley del <b>divorcio</b> (1981). Moción de censura del PSOE (1980).</li>
<li>Suárez dimite en enero de 1981.</li>
<li><span class="cir">23-F (1981)</span>: durante la votación de investidura de Calvo-Sotelo, el teniente coronel <b>Tejero</b> asalta el Congreso; Milans del Bosch saca los tanques en Valencia. El <b>discurso del rey</b> en televisión, de madrugada, frena el golpe.</li>
<li>Calvo-Sotelo mete a España en la <b>OTAN</b> (1982). En octubre de 1982 el <b>PSOE</b> gana por mayoría absoluta: la alternancia demuestra que la democracia está consolidada.</li>
</ul>
`,
  esquema: `
<div class="blk"><h4>Transición <small>1975-1982</small></h4>${caras([['juan-carlos', 'Juan Carlos I'], ['suarez', 'Suárez'], ['carrillo', 'Carrillo'], ['felipe-gonzalez', 'F. González']])}<ul><li>Continuistas · <b>reformistas</b> · rupturistas (Platajunta)</li><li>Arias fracasa → Suárez (jul 1976)</li></ul></div>
<div class="row">
<div class="blk"><h4>Reforma</h4><ul><li><b>Ley para la Reforma Política</b>: Cortes franquistas, referéndum 15-XII-1976</li><li>Atocha · legalización del <b>PCE</b> (abril 1977)</li><li><b>15-VI-1977</b>: gana UCD</li></ul></div>
<div class="blk"><h4>Consenso</h4><ul><li>Pactos de la Moncloa · Amnistía (oct 1977)</li><li><b>Constitución 6-XII-1978</b>: monarquía parlamentaria, soberanía nacional, aconfesional, TC, Título VIII</li><li>Estatutos 1979-1983</li></ul></div>
</div>
<div class="blk"><h4>UCD y consolidación</h4><div class="chips"><span class="chip">ETA · GRAPO</span><span class="chip">Divorcio 1981</span><span class="chip">Dimite Suárez</span><span class="chip"><b>23-F 1981</b> (Tejero, Milans)</span><span class="chip">OTAN 1982</span><span class="chip"><b>PSOE 1982</b></span></div></div>`,
  contexto: 'La Transición 1975-1982. Muerte de Franco y proclamación de Juan Carlos I; continuistas, reformistas, rupturistas; Coordinación Democrática; Gobierno Arias Navarro, huelgas, Vitoria 1976; nombramiento de Adolfo Suárez (julio 1976); Torcuato Fernández-Miranda; Ley para la Reforma Política (Cortes franquistas 18-XI-1976, referéndum 15-XII-1976); matanza de Atocha; legalización del PCE (9-IV-1977); renuncia de Don Juan; elecciones de 15-VI-1977 (UCD, PSOE, PCE, AP); Pactos de la Moncloa y Ley de Amnistía (1977); Constitución de 1978 (consenso, padres de la Constitución, monarquía parlamentaria, soberanía nacional, aconfesionalidad, Tribunal Constitucional, Título VIII); Estado de las autonomías (Tarradellas, preautonomías, artículos 143 y 151, estatutos 1979-1983, Estatut de Catalunya 1979); gobiernos de UCD, terrorismo, divorcio, dimisión de Suárez, 23-F (Tejero, Milans del Bosch, discurso del rey), OTAN, victoria del PSOE 1982. Discurso de Juan Carlos I en Washington 1976. Comparación de la democratización de 1931 y 1977-1978.',
  test: [
    { q: '¿Qué significa «de la ley a la ley»?', o: ['Una revolución', 'Reformar las leyes franquistas desde dentro hasta llegar a la democracia', 'Restaurar la Constitución de 1931', 'Volver a la de 1876'], a: 1, e: 'Fórmula de Torcuato Fernández-Miranda.' },
    { q: '¿Quién sustituyó a Arias Navarro en julio de 1976?', o: ['Fraga', 'Adolfo Suárez', 'Calvo-Sotelo', 'Felipe González'], a: 1, e: 'Nombrado por el rey.' },
    { q: '¿Quién aprobó la Ley para la Reforma Política?', o: ['Unas Cortes democráticas', 'Las Cortes franquistas y después un referéndum', 'El rey por decreto', 'El Tribunal Constitucional'], a: 1, e: 'El «harakiri» de las Cortes franquistas.' },
    { q: '¿Qué ocurrió en la calle de Atocha en enero de 1977?', o: ['Un atentado de ETA contra Carrero', 'El asesinato de cinco abogados laboralistas', 'Una manifestación por la amnistía', 'La firma de un pacto'], a: 1, e: 'Por ultraderechistas.' },
    { q: '¿Cuándo se legalizó el PCE?', o: ['Diciembre de 1976', 'Abril de 1977 (Sábado Santo)', 'Junio de 1977', 'Diciembre de 1978'], a: 1, e: '9 de abril de 1977.' },
    { q: '¿Qué partido ganó las elecciones de 1977?', o: ['PSOE', 'UCD', 'AP', 'PCE'], a: 1, e: 'Con 165 escaños.' },
    { q: '¿Qué fueron los Pactos de la Moncloa?', o: ['Acuerdos de todos los partidos frente a la crisis económica', 'Un tratado con EE. UU.', 'La Constitución', 'Un pacto militar'], a: 0, e: 'Octubre de 1977.' },
    { q: '¿Cuándo se aprobó en referéndum la Constitución?', o: ['15-VI-1977', '6-XII-1978', '15-XII-1976', '23-II-1981'], a: 1, e: 'Día de la Constitución.' },
    { q: '¿Qué forma de Estado establece la Constitución de 1978?', o: ['República federal', 'Monarquía parlamentaria', 'Monarquía constitucional con soberanía compartida', 'Monarquía absoluta'], a: 1, e: 'El rey reina pero no gobierna.' },
    { q: '¿Qué título de la Constitución regula las autonomías?', o: ['Título I', 'Título II', 'Título VIII', 'Título X'], a: 2, e: 'De la organización territorial del Estado.' },
    { q: '¿Qué político catalán volvió del exilio en 1977?', o: ['Companys', 'Tarradellas', 'Pujol', 'Macià'], a: 1, e: 'Presidente de la Generalitat restablecida.' },
    { q: '¿Cuál es la posición de la Constitución de 1978 sobre la religión?', o: ['Confesional católica', 'Laica y anticlerical', 'Aconfesional con cooperación con las confesiones', 'No dice nada'], a: 2, e: 'Artículo 16.' },
    { q: '¿Quién asaltó el Congreso el 23 de febrero de 1981?', o: ['Milans del Bosch', 'Tejero', 'Armada', 'Sanjurjo'], a: 1, e: 'Milans del Bosch sacó los tanques en Valencia.' },
    { q: '¿Qué detuvo el golpe del 23-F?', o: ['Una huelga general', 'El discurso del rey por televisión', 'La intervención de la OTAN', 'La dimisión de Suárez'], a: 1, e: 'Madrugada del 24 de febrero.' },
    { q: '¿Qué ley polémica aprobó la UCD en 1981?', o: ['Ley del divorcio', 'Ley del aborto', 'Ley de educación laica', 'Ley de reforma agraria'], a: 0, e: 'Con la oposición de parte de su propio partido.' },
    { q: '¿Qué gobierno metió a España en la OTAN?', o: ['Suárez', 'Calvo-Sotelo', 'Felipe González', 'Arias Navarro'], a: 1, e: '1982.' },
    { q: '¿Por qué se considera que las elecciones de 1982 consolidaron la democracia?', o: ['Porque ganó la UCD', 'Porque hubo alternancia pacífica: ganó la oposición (PSOE)', 'Porque votaron las mujeres por primera vez', 'Porque se aprobó la Constitución'], a: 1, e: 'Mayoría absoluta de Felipe González.' }
  ],
  pau: [{
    corto: 'Junio 2022 + julio 2025 · Transición',
    fuente: 'PAU Junio 2022 y Julio 2025 · Historia de España (formato 2027)',
    intro: 'Preguntas reales de junio de 2022 (conceptos, fuentes y temas) y de julio de 2025, en el formato de 2027. En la pregunta 2 elige el discurso del rey (2.1) o el Estatut (2.2).',
    orto: 'Los dos primeros errores ortográficos no se penalizan; a partir del tercero, −0,10 por falta. Por expresión y gramática se puede bajar hasta 0,5. Máximo total: 1 punto.',
    preguntas: [
      { id: '1', pts: 2, alto: 150, pal: '60-100 palabras por concepto', enun: 'Defina DOS de los conceptos siguientes: Transición política · Autonomía política · Constitución · Democracia',
        crit: 'Hasta 2 puntos. Transición política: proceso de cambio de las reglas y mecanismos de participación y competencia política por el que un régimen es reemplazado por otro, con sustitución de valores, normas e instituciones; en España, el paso de la dictadura de Franco a una Constitución que restauraba derechos y democracia en la primera etapa del reinado de Juan Carlos I. Autonomía política: potestad de municipios, provincias, regiones u otras entidades de regirse con normas y órganos propios dentro del Estado; garantizada por la Constitución de 1978 (Título VIII); entre 1979 y 1983 se aprobaron los estatutos de las 16 comunidades autónomas y la comunidad foral de Navarra. Constitución: ley fundamental de un Estado que define derechos y libertades y delimita los poderes e instituciones. Democracia: sistema de soberanía popular con elecciones libres, pluralismo, separación de poderes y derechos (criterio orientativo).' },
      { id: '2', pts: 2.5, alto: 260, pal: '250-350 palabras', enun: 'Describa el tipo de fuente, analice el contenido y comente el contexto histórico de UNA de las fuentes',
        doc: '<b>2.1.</b> «La Monarquía española se ha comprometido desde el primer día a ser una institución abierta en la que todos los ciudadanos tengan un sitio holgado para su participación política sin discriminación de ninguna clase y sin presiones indebidas de grupos sectarios y extremistas. (…) La Monarquía hará que, bajo los principios de la democracia, se mantengan en España la paz social y la estabilidad política, a la vez que se asegure el acceso ordenado al Poder de las distintas alternativas de Gobierno, según los deseos del pueblo libremente expresados. La Monarquía simboliza y mantiene la unidad de nuestra nación (…), a la vez que coronamiento de una rica variedad de regiones y pueblos (…). No admitirá injerencias ni presiones extranjeras (…).»<cite>Palabras de Juan Carlos I al Congreso de los Estados Unidos, Washington, 2 de junio de 1976, en ABC, 3 de junio de 1976</cite><br><b>2.2.</b> «En el proceso de recuperación de las libertades democráticas, el pueblo de Cataluña recobra sus instituciones de autogobierno. Cataluña, ejerciendo el derecho de la autonomía que la Constitución reconoce y garantiza a las nacionalidades y regiones que integran España, manifiesta su voluntad de constituirse en comunidad autónoma. (…) El presente Estatuto es la expresión de la identidad colectiva de Cataluña y define sus instituciones y sus relaciones con el Estado en el marco de libre solidaridad con las restantes nacionalidades y regiones. (…) La libertad colectiva de Cataluña encuentra en las instituciones de la Generalidad el nexo con una historia de afirmación y respeto de los derechos fundamentales (…).»<cite>Ley Orgánica 4/1979, de 18 de diciembre, Estatuto de Autonomía de Cataluña, BOE n.º 306, 22 de diciembre de 1979</cite>',
        crit: 'Hasta 2,5 puntos: tipo, naturaleza, ideas principales y contexto. Ambas son fuentes primarias y públicas. 2.1: discurso del rey Juan Carlos I ante el Congreso de EE. UU. (2-VI-1976): primeras declaraciones del nuevo monarca sobre la instauración de la democracia, pautando las líneas del proceso democratizador (monarquía abierta a todos, alternancia en el poder según el voto, unidad y diversidad de regiones, soberanía nacional). Contexto: fracaso del Gobierno de Arias Navarro, presión de la oposición, nombramiento de Suárez un mes después; internacional: Guerra Fría y apoyo de EE. UU. y Europa a una transición estable. 2.2: preámbulo del Estatuto de Autonomía de Cataluña (18-XII-1979): declaración de principios del autogobierno, con fundamento jurídico en la Constitución de 1978 (nacionalidades y regiones, Título VIII) y antecedente histórico en la Generalitat (1932, Tarradellas 1977). Bloque: la Transición y la consolidación democrática.' },
      { id: '3', pts: 3, alto: 320, pal: '400-600 palabras', enun: 'Exponga el proceso de reforma política en España desde noviembre de 1975 y las principales disposiciones legales y constitucionales para la democratización y la organización territorial del Estado',
        crit: 'Hasta 3 puntos. Exponer el proceso de reforma política desde noviembre de 1975 y la proclamación de Juan Carlos como rey al amparo de la Ley de Sucesión de 1947; el motivo del cambio en la presidencia del Gobierno tras el cese de Arias Navarro y la designación de Adolfo Suárez; las principales medidas de reforma política hasta la Constitución de 1978 (Ley para la Reforma Política, legalizaciones, amnistía, Pactos de la Moncloa); la construcción del Estado de las autonomías; las primeras elecciones constituyentes y legislativas (1977, 1979) y municipales (1979).' },
      { id: '4', pts: 2.5, alto: 280, pal: '300-450 palabras', enun: 'Compare el proceso político y legal de democratización en España en 1931 y en 1977-1978',
        crit: 'Hasta 2,5 puntos. Respuesta abierta. Comparar detalladamente semejanzas y diferencias en los actores y eventos del cambio político y en la institucionalización de los regímenes democráticos tras la proclamación de la II República y tras la muerte de Franco: ruptura (elecciones municipales, exilio del rey, Gobierno provisional) frente a reforma pactada (Ley para la Reforma Política, consenso); y, si es posible, comparar los textos constitucionales de 1931 y 1978 (forma de Estado, Cortes, religión, derechos, autonomías).' }
    ]
  }]
};
window.TEMAS.push(T);
})();
