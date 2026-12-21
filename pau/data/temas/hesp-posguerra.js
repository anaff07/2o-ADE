/* Historia de España · Posguerra y construcción del Estado franquista (1939-1959). Apuntes + PAU julio 2025 (extraordinaria). */
(() => {
/* familias del régimen alrededor de Franco */
const figFamilias = `<figure><svg viewBox="0 0 680 280" role="img" aria-label="Franco como árbitro de las familias del régimen">
  <circle cx="340" cy="140" r="62" fill="var(--ink)"/>
  <text x="340" y="136" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="19" fill="var(--bg)">FRANCO</text>
  <text x="340" y="156" text-anchor="middle" font-family="Inter" font-size="11.5" fill="var(--bg)">Caudillo · árbitro</text>
  ${[['Ejército', 'pilar del poder; ministros militares', 120, 50, '#5b7fae'], ['Iglesia', 'nacionalcatolicismo; educación y moral', 560, 50, '#a8854f'], ['Falange', 'Movimiento, sindicato vertical, Sección Femenina', 100, 200, '#8f4a42'], ['Monárquicos', 'juanistas y carlistas', 580, 200, '#2f5fa8'], ['Tecnócratas', 'Opus Dei, desde 1957', 340, 262, '#7a7a72']].map(([t, d, x, y, c]) => `
  <line x1="340" y1="140" x2="${x}" y2="${y}" stroke="${c}" stroke-width="2" stroke-dasharray="4 4"/>
  <rect x="${x - 98}" y="${y - 24}" width="196" height="${y > 250 ? 34 : 50}" rx="14" fill="var(--card)" stroke="${c}" stroke-width="2"/>
  <text x="${x}" y="${y - (y > 250 ? 2 : 4)}" text-anchor="middle" font-family="Inter Tight" font-weight="700" font-size="14" fill="${c}">${t}</text>
  ${y > 250 ? `<text x="${x}" y="${y + 12}" text-anchor="middle" font-family="Inter" font-size="11" fill="var(--mute)">${d}</text>` : `<text x="${x}" y="${y + 14}" text-anchor="middle" font-family="Inter" font-size="11" fill="var(--mute)">${d}</text>`}`).join('')}
</svg><figcaption>Las «familias» del franquismo. Franco reparte los ministerios entre ellas y ninguna llega a dominar a las demás.</figcaption></figure>`;

const T = {
  asig: 'hesp', id: 'hesp-posguerra', titulo: 'Posguerra y construcción del Estado franquista', sub: '1939-1959 · Autarquía, aislamiento y Leyes Fundamentales',
  img: 'franco', marca: '1939',
  explica: `
<p>El 1 de abril de 1939 termina la guerra, pero no llega la paz: llega la <b>victoria</b>. Franco construye un régimen <span class="mk">personal, militar, católico y anticomunista</span> que se adapta a cada momento internacional para sobrevivir: fascista mientras ganaban Hitler y Mussolini, católico y anticomunista después.</p>
${personas([
  ['franco', 'Francisco Franco', '1892-1975', 'Caudillo y jefe del Estado.'],
  ['serrano-suner', 'Ramón Serrano Suñer', '1901-2003', 'El «cuñadísimo»: la etapa azul.'],
  ['carrero', 'Luis Carrero Blanco', '1904-1973', 'Mano derecha de Franco.'],
  ['don-juan', 'Juan de Borbón', '1913-1993', 'Heredero monárquico; Manifiesto de Lausana.'],
  ['martin-artajo', 'Alberto Martín-Artajo', '1905-1979', 'Ministro de Exteriores católico.']
])}
${etapas([['Etapa azul (fascista)', '1939-1945', 6, '#8f4a42'], ['Aislamiento', '1945-1950', 5, '#7a7a72'], ['Reconocimiento internacional', '1950-1959', 9, '#2f5fa8']], 'Las etapas del primer franquismo.')}

<h2><span class="n">1</span>Los fundamentos del régimen</h2>
<div class="vs">
<div><h4>Bases ideológicas</h4><ul><li><b>Caudillaje</b>: Franco, «Caudillo de España por la gracia de Dios», responsable «ante Dios y ante la Historia»</li><li><b>Antiliberalismo y anticomunismo</b>: prohibidos partidos y sindicatos</li><li><span class="cir">Nacionalcatolicismo</span>: unidad entre la Iglesia y la patria</li><li>Nacionalismo español centralista: persecución del catalán, el vasco y el gallego</li><li><b>Tradicionalismo</b> y papel subordinado de la mujer (Sección Femenina)</li></ul></div>
<div><h4>Apoyos sociales</h4><ul><li>Grandes propietarios agrarios, banca e industria</li><li>Clases medias rurales y católicas</li><li>Los vencedores de la guerra (excombatientes, excautivos)</li></ul></div>
</div>
${figFamilias}

<h2><span class="n">2</span>La represión y el exilio</h2>
<p>La represión fue sistemática: <b>Ley de Responsabilidades Políticas</b> (1939, con efectos retroactivos hasta 1934), <b>Ley de Represión de la Masonería y el Comunismo</b> (1940), consejos de guerra, decenas de miles de fusilados, campos de concentración, batallones de trabajadores y el Valle de los Caídos. Depuración de maestros y funcionarios. Cientos de miles al <b>exilio</b> (México, Francia, la URSS); muchos republicanos acabaron en campos nazis como Mauthausen. Resistencia armada del <b>maquis</b> hasta principios de los 50.</p>

<h2><span class="n">3</span>La institucionalización: las Leyes Fundamentales</h2>
<p>No hay Constitución. En su lugar, Franco va aprobando <span class="mk">Leyes Fundamentales</span> para dar apariencia de Estado de derecho y adaptarse a la situación internacional:</p>
<div class="tl">
<div><b>1938</b> <b>Fuero del Trabajo</b>: inspirado en la Carta del Lavoro italiana; sindicato vertical (empresarios y obreros juntos), sin huelga.</div>
<div><b>1942</b> <b>Ley Constitutiva de las Cortes</b>: Cortes no elegidas por sufragio, de <b>procuradores</b> (por el Movimiento, los sindicatos, la familia, los municipios, designados por Franco…). Solo preparan leyes; Franco las sanciona.</div>
<div><b>1945</b> <b>Fuero de los Españoles</b> (falsa declaración de derechos, que el régimen podía suspender) y <b>Ley de Referéndum Nacional</b>.</div>
<div><b>1947</b> <b>Ley de Sucesión</b>: España se define como <b>reino</b>; Franco, jefe del Estado vitalicio, nombrará a su sucesor. Aprobada en referéndum.</div>
<div><b>1958</b> <b>Ley de Principios del Movimiento Nacional</b>: principios «permanentes e inalterables».</div>
<div><b>1967</b> <b>Ley Orgánica del Estado</b> (ver el tema siguiente).</div>
</div>
<div class="box doc">«Las Cortes son el órgano superior de participación del pueblo español en las tareas del Estado. Es misión principal de las Cortes la preparación y elaboración de las Leyes, sin perjuicio de la sanción que corresponde al Jefe del Estado.»<cite>Ley de 17 de julio de 1942 de creación de las Cortes Españolas, art. 1 (PAU julio 2025)</cite></div>
<p>El régimen se definía como una <b>«democracia orgánica»</b>: la participación no se hace por partidos y sufragio, sino por las «entidades naturales»: <b>familia, municipio y sindicato</b>.</p>

<h2><span class="n">4</span>La política exterior: de Hendaya a Washington</h2>
<div class="tl">
<div><b>1939-1943</b> Pasa de neutral a <b>no beligerante</b> (1940). Entrevista con Hitler en <b>Hendaya</b> (octubre 1940): Franco pide demasiado y no entra en guerra. Envía la <b>División Azul</b> a luchar contra la URSS (1941).</div>
<div><b>1943-1945</b> Vuelve a la neutralidad cuando cambia la guerra. Cae Serrano Suñer (1942).</div>
<div><b>1946</b> La <b>ONU</b> condena el régimen y recomienda retirar embajadores. Francia cierra la frontera. Ayuda de la Argentina de Perón.</div>
<div><b>1950</b> Con la <b>Guerra Fría</b>, la ONU revoca la condena: Franco es útil como anticomunista.</div>
<div><b>1953</b> <b>Concordato con el Vaticano</b> y <b>Pactos de Madrid con EE. UU.</b> (bases militares a cambio de ayuda).</div>
<div><b>1955</b> España entra en la <b>ONU</b>. 1959: visita del presidente Eisenhower.</div>
</div>

<h2><span class="n">5</span>La autarquía: los «años del hambre»</h2>
<p>La <span class="cir">autarquía</span> busca el autoabastecimiento sin depender del exterior, por ideología (modelo fascista) y por el aislamiento:</p>
<ul>
<li>Fuerte <b>intervención del Estado</b>: precios fijados, cupos de producción, <b>INI</b> (Instituto Nacional de Industria, 1941).</li>
<li><b>Cartillas de racionamiento</b> (hasta 1952) y <b>estraperlo</b> (mercado negro) con enormes beneficios para algunos.</li>
<li>Producción agraria e industrial por debajo de 1935 durante años; hambre, enfermedades y emigración del campo.</li>
</ul>
<p>En los 50 llega una tímida apertura: fin del racionamiento, ayuda estadounidense, primeras protestas (huelga de tranvías de Barcelona, 1951; sucesos universitarios de 1956). En 1957 entran los <b>tecnócratas</b> del Opus Dei y en 1959 el <span class="mk">Plan de Estabilización</span> cierra la autarquía.</p>

<h2><span class="n">6</span>La oposición</h2>
<div class="chips"><span class="chip"><b>Gobierno republicano en el exilio</b></span><span class="chip"><b>Maquis</b> (invasión del Valle de Arán, 1944)</span><span class="chip"><b>Don Juan</b>: Manifiesto de Lausana (1945)</span><span class="chip">PCE, PSOE y CNT en la clandestinidad</span><span class="chip">Huelgas de 1951 y 1956</span></div>
`,
  esquema: `
<div class="blk"><h4>Régimen <small>1939-1959</small></h4>${caras([['franco', 'Franco'], ['serrano-suner', 'Serrano Suñer'], ['carrero', 'Carrero']])}<ul><li>Caudillaje · antiliberal y anticomunista · <b>nacionalcatolicismo</b></li><li>Familias: ejército, Iglesia, Falange, monárquicos, tecnócratas</li><li>Represión: Responsabilidades Políticas (1939), Masonería y Comunismo (1940); exilio; maquis</li></ul></div>
<div class="row">
<div class="blk"><h4>Leyes Fundamentales</h4><ul><li>Fuero del Trabajo 1938</li><li><b>Ley de Cortes 1942</b></li><li>Fuero de los Españoles 1945</li><li>Referéndum 1945</li><li><b>Sucesión 1947</b></li><li>Principios del Movimiento 1958</li><li>LOE 1967</li></ul></div>
<div class="blk"><h4>Exterior</h4><ul><li>No beligerancia · Hendaya · División Azul</li><li>Condena ONU 1946</li><li>Guerra Fría → 1953: <b>Concordato + Pactos con EE. UU.</b></li><li>ONU 1955</li></ul></div>
</div>
<div class="blk"><h4>Economía</h4><div class="chips"><span class="chip"><b>Autarquía</b></span><span class="chip">INI 1941</span><span class="chip">Racionamiento</span><span class="chip">Estraperlo</span><span class="chip">Tecnócratas 1957</span><span class="chip">Plan de Estabilización 1959</span></div></div>`,
  contexto: 'Posguerra y construcción del Estado franquista 1939-1959. Fundamentos: caudillaje, antiliberalismo, anticomunismo, nacionalcatolicismo, centralismo, democracia orgánica (familia, municipio, sindicato); familias del régimen (ejército, Iglesia, Falange, monárquicos, tecnócratas); apoyos sociales. Represión: Ley de Responsabilidades Políticas 1939, Ley de Represión de la Masonería y el Comunismo 1940, depuraciones, exilio, maquis. Leyes Fundamentales: Fuero del Trabajo 1938, Ley Constitutiva de las Cortes 17-VII-1942 (procuradores), Fuero de los Españoles 1945, Ley de Referéndum 1945, Ley de Sucesión 1947, Ley de Principios del Movimiento Nacional 1958, Ley Orgánica del Estado 1967. Política exterior: no beligerancia, Hendaya 1940, División Azul, Serrano Suñer, condena de la ONU 1946, Guerra Fría, Concordato 1953, Pactos de Madrid con EE. UU. 1953, ingreso en la ONU 1955. Autarquía: INI, racionamiento, estraperlo; tecnócratas 1957; Plan de Estabilización 1959. Oposición: gobierno en el exilio, maquis, Don Juan y Manifiesto de Lausana. Constituciones de 1876, 1931 y 1978.',
  test: [
    { q: '¿Cómo se llama la fusión ideológica entre la Iglesia y el régimen franquista?', o: ['Nacionalsindicalismo', 'Nacionalcatolicismo', 'Regeneracionismo', 'Integrismo'], a: 1, e: 'La Iglesia legitimaba el régimen y controlaba educación y moral.' },
    { q: '¿Qué ley de 1939 permitía castigar actuaciones desde 1934?', o: ['Fuero de los Españoles', 'Ley de Responsabilidades Políticas', 'Ley de Sucesión', 'Ley de Cortes'], a: 1, e: 'Tenía efectos retroactivos.' },
    { q: '¿Cómo se elegían los miembros de las Cortes franquistas (1942)?', o: ['Por sufragio universal', 'Eran procuradores por cargo, por designación o por los «tercios»', 'Por sorteo', 'Por las comunidades autónomas'], a: 1, e: 'No había elecciones libres.' },
    { q: '¿Qué ley definió España como reino (1947)?', o: ['Ley de Sucesión', 'Ley Orgánica del Estado', 'Fuero del Trabajo', 'Ley de Principios'], a: 0, e: 'Franco designaría a su sucesor a título de rey.' },
    { q: '¿Qué ley se inspiró en la Carta del Lavoro de Mussolini?', o: ['Fuero de los Españoles', 'Fuero del Trabajo', 'Ley de Referéndum', 'Ley de Cortes'], a: 1, e: '1938: sindicato vertical, sin huelga.' },
    { q: '¿Qué significa «democracia orgánica»?', o: ['Elecciones con partidos', 'Participación a través de familia, municipio y sindicato', 'Gobierno de los militares', 'Democracia directa'], a: 1, e: 'Era la fórmula del régimen para no tener partidos.' },
    { q: '¿Qué ocurrió en Hendaya en 1940?', o: ['Firma de la paz', 'Entrevista de Franco con Hitler', 'Pacto con EE. UU.', 'Concordato'], a: 1, e: 'España no entró en la guerra.' },
    { q: '¿Qué fue la División Azul?', o: ['Un partido', 'Voluntarios españoles que lucharon contra la URSS', 'Una unidad de la Guardia Civil', 'Un grupo del maquis'], a: 1, e: '1941-1943.' },
    { q: '¿Qué hizo la ONU con España en 1946?', o: ['La admitió', 'Condenó el régimen y recomendó retirar embajadores', 'Le dio ayuda económica', 'Nada'], a: 1, e: 'Aislamiento internacional.' },
    { q: '¿Qué dos acuerdos de 1953 rompieron el aislamiento?', o: ['Pacto de Ostende y El Pardo', 'Concordato con el Vaticano y Pactos con EE. UU.', 'Tratado de Roma y OTAN', 'Pacto de Varsovia y ONU'], a: 1, e: 'En plena Guerra Fría.' },
    { q: '¿En qué año ingresó España en la ONU?', o: ['1946', '1953', '1955', '1959'], a: 2, e: 'Fin del aislamiento.' },
    { q: '¿Qué era el estraperlo?', o: ['Una moneda', 'El mercado negro de la posguerra', 'Un impuesto', 'Una ley'], a: 1, e: 'Con la escasez y el racionamiento.' },
    { q: '¿Qué organismo se creó en 1941 para impulsar la industria estatal?', o: ['RENFE', 'INI', 'CAMPSA', 'SEAT'], a: 1, e: 'Instituto Nacional de Industria.' },
    { q: '¿Hasta qué año duraron las cartillas de racionamiento?', o: ['1945', '1952', '1959', '1966'], a: 1, e: 'Los «años del hambre».' },
    { q: '¿Quién publicó el Manifiesto de Lausana (1945)?', o: ['Don Juan de Borbón', 'Franco', 'Negrín', 'Serrano Suñer'], a: 0, e: 'Pedía una monarquía constitucional.' },
    { q: '¿Qué grupo de ministros entró en el Gobierno en 1957?', o: ['Falangistas', 'Tecnócratas del Opus Dei', 'Militares', 'Carlistas'], a: 1, e: 'Prepararon el Plan de Estabilización.' },
    { q: '¿Qué fue el maquis?', o: ['La guerrilla antifranquista', 'La policía política', 'Un sindicato', 'Un tribunal'], a: 0, e: 'Activa hasta principios de los 50.' },
    { q: '¿Qué Ley Fundamental de 1958 fijó unos principios «permanentes e inalterables»?', o: ['Ley de Principios del Movimiento Nacional', 'Ley Orgánica del Estado', 'Ley de Sucesión', 'Fuero de los Españoles'], a: 0, e: 'Doce principios.' }
  ],
  pau: [{
    corto: 'Julio 2025 · Institucionalización',
    fuente: 'PAU Julio 2025 (extraordinaria) · Historia de España',
    intro: 'Examen real de julio de 2025. Para esta convocatoria no se publicaron criterios en castellano que yo haya podido descargar: los criterios de abajo son orientativos, redactados con el mismo modelo que los oficiales de 2025.',
    orto: 'Los dos primeros errores ortográficos no se penalizan; a partir del tercero, −0,10 por falta. Por expresión y gramática se puede bajar hasta 0,5. Máximo total: 1 punto.',
    preguntas: [
      { id: '1', pts: 2, alto: 150, pal: '60-100 palabras por concepto', enun: 'Defina DOS de los conceptos siguientes: Cortes Españolas · Dictadura · Leyes Fundamentales del Movimiento · Democracia',
        crit: 'Hasta 2 puntos si se definen con claridad y se sitúan históricamente. Cortes Españolas: órgano legislativo creado por la Ley de 17 de julio de 1942; formado por procuradores no elegidos por sufragio universal (natos, por el Movimiento, la Organización Sindical, municipios, familia desde 1967, designados por Franco); preparaban las leyes que sancionaba el jefe del Estado; fueron las que aprobaron la Ley para la Reforma Política (1976). Dictadura: régimen en que el poder se concentra en una persona o grupo sin limitación constitucional ni control, con supresión de libertades y oposición; ejemplos: Primo de Rivera (1923-1930) y Franco (1939-1975). Leyes Fundamentales: las siete leyes que hicieron de constitución del franquismo (Fuero del Trabajo 1938, Cortes 1942, Fuero de los Españoles 1945, Referéndum 1945, Sucesión 1947, Principios del Movimiento 1958, Orgánica del Estado 1967). Democracia: sistema en que la soberanía reside en el pueblo, que elige a sus representantes en elecciones libres, con separación de poderes, pluralismo y derechos; en España, II República y Constitución de 1978.' },
      { id: '2', pts: 2.5, alto: 260, pal: '250-350 palabras', enun: 'Describa el tipo de fuente, analice el contenido y comente el contexto histórico',
        doc: '«La creación de un régimen jurídico, la ordenación de la actividad administrativa del Estado, el encuadramiento del orden nuevo en un sistema institucional con claridad y rigor, requieren un proceso de elaboración del que (…) no conviene estén ausentes representaciones de los elementos constitutivos de la comunidad nacional. El contraste de pareceres —dentro de la unidad del régimen—, la audiencia de aspiraciones, la crítica fundamentada y solvente, la intervención de la técnica legislativa deben contribuir a la vitalidad, justicia y perfeccionamiento del Derecho positivo de la Revolución y de la nueva Economía del pueblo español. Azares de una anormalidad que, por evidente, es ocioso explicar, han retrasado la realización de este designio. Pero, superada la fase del Movimiento Nacional en que no era factible llevarlo a cabo, se estima llegado el momento de establecer un órgano que cumpla aquellos cometidos. (…) Artículo primero.— Las Cortes son el órgano superior de participación del pueblo español en las tareas del Estado. Es misión principal de las Cortes la preparación y elaboración de las Leyes, sin perjuicio de la sanción que corresponde al Jefe del Estado.»<cite>Ley de 17 de julio de 1942 de creación de las Cortes Españolas, BOE n.º 9, 20 de julio de 1942</cite>',
        crit: 'Criterio orientativo. Hasta 2,5 puntos: tipo, naturaleza, análisis (no paráfrasis) y contexto. Fuente primaria, jurídico-política y pública: preámbulo y artículo 1 de una Ley Fundamental del franquismo publicada en el BOE. Ideas: crear un órgano de «participación» que dé apariencia de legalidad al «orden nuevo»; contraste de pareceres solo «dentro de la unidad del régimen» (sin pluralismo); las Cortes preparan las leyes pero la soberanía y la sanción quedan en el jefe del Estado; alusión a la guerra («anormalidad») y al Movimiento Nacional. Contexto: institucionalización del régimen en la etapa azul; Franco acumula todos los poderes (leyes de 1938 y 1939); España no beligerante, cerca del Eje; modelo de los regímenes fascistas (Cámara de los Fasci italiana). Internacional: Segunda Guerra Mundial en 1942, cuando empieza a cambiar el signo (Stalingrado, entrada de EE. UU.), lo que llevará al régimen a «desfascistizarse».' },
      { id: '3', pts: 3, alto: 320, pal: '400-600 palabras', enun: 'Exponga las principales disposiciones legales en la institucionalización de la dictadura franquista',
        crit: 'Criterio orientativo. Hasta 3 puntos con desarrollo preciso, ordenado y claro. Partir de la concentración de poderes en Franco durante la guerra (jefe del Estado y del Gobierno, Decreto de Unificación de 1937) y explicar las Leyes Fundamentales y su sentido: Fuero del Trabajo (1938), Ley de Cortes (1942), Fuero de los Españoles y Ley de Referéndum (1945), Ley de Sucesión (1947), Ley de Principios del Movimiento Nacional (1958) y Ley Orgánica del Estado (1967); la democracia orgánica; la adaptación de las leyes a la coyuntura internacional (derrota del Eje, aislamiento, Guerra Fría) y la designación de Juan Carlos como sucesor (1969). Puede citarse la legislación represiva (Responsabilidades Políticas, Masonería y Comunismo).' },
      { id: '4', pts: 2.5, alto: 280, pal: '300-450 palabras', enun: 'Explique y compare las principales características de las constituciones vigentes en la España del siglo XX: 1876, 1931 y 1978',
        crit: 'Criterio orientativo. Hasta 2,5 puntos. Respuesta abierta. Comparar: soberanía (compartida rey-Cortes en 1876; popular/nacional en 1931 y 1978), forma de Estado (monarquía constitucional, república democrática «de trabajadores de toda clase», monarquía parlamentaria), sufragio (censitario y luego universal masculino; universal con voto femenino desde 1931), Cortes (bicamerales en 1876 y 1978, unicameral en 1931), religión (confesional con tolerancia; laica; aconfesional con cooperación), derechos (regulados por leyes; amplios; amplios y garantizados con Tribunal Constitucional) y organización territorial (centralista; Estado integral con autonomías; Estado de las autonomías). Contextualizar el origen de cada una (pacto de élites; revolución democrática; consenso de la Transición).' }
    ]
  }]
};
window.TEMAS.push(T);
})();
