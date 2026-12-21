/* Historia de España · La Restauración (1874-1902). Apuntes del profesor + PAU julio 2025 (extra DANA) y junio 2024. */
(() => {
/* diputados de cada partido por elecciones (apuntes del profesor) */
const elec = [[1876, 333, 27], [1879, 293, 56], [1881, 39, 297], [1884, 318, 31], [1886, 56, 278], [1891, 253, 74], [1893, 44, 281], [1896, 269, 88], [1898, 68, 266], [1899, 239, 122], [1901, 79, 233]];
const figTurno = (() => {
  const W = 680, H = 230, x0 = 44, bw = 26, gap = (W - x0 - 20) / elec.length, k = 150 / 340;
  let s = '';
  elec.forEach(([y, c, l], i) => {
    const x = x0 + i * gap;
    s += `<rect x="${x}" y="${180 - c * k}" width="${bw}" height="${c * k}" rx="3" fill="#2f5fa8"/><rect x="${x + bw + 2}" y="${180 - l * k}" width="${bw}" height="${l * k}" rx="3" fill="#c8a067"/><text x="${x + bw}" y="198" text-anchor="middle" font-family="Inter" font-size="11.5" fill="currentColor">${y}</text>`;
  });
  return `<figure><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Diputados conservadores y liberales en cada elección de 1876 a 1901">
  <line x1="${x0 - 6}" y1="180" x2="${W - 10}" y2="180" stroke="var(--line)"/>
  ${s}
  <rect x="${x0}" y="212" width="12" height="12" rx="2" fill="#2f5fa8"/><text x="${x0 + 18}" y="222" font-family="Inter" font-size="12" fill="currentColor">Partido Conservador (Cánovas)</text>
  <rect x="${x0 + 240}" y="212" width="12" height="12" rx="2" fill="#c8a067"/><text x="${x0 + 258}" y="222" font-family="Inter" font-size="12" fill="currentColor">Partido Liberal (Sagasta)</text>
  <text x="${W - 14}" y="20" text-anchor="end" font-family="Caveat" font-size="22" fill="var(--gold)">¡quien convoca, gana siempre!</text>
</svg><figcaption>Diputados de cada partido. El que forma Gobierno convoca elecciones y las «gana» con una mayoría aplastante: es el turno pacífico.</figcaption></figure>`;
})();

/* cadena del encasillado */
const figEncas = `<figure><svg viewBox="0 0 680 170" role="img" aria-label="Cadena del fraude electoral">
  ${[['El rey', 'llama al partido de la oposición y disuelve Cortes', '#141414'], ['Ministro de Gobernación', 'elabora el «encasillado»: quién debe salir en cada distrito', '#2f5fa8'], ['Gobernador civil', 'pide los votos necesarios en su provincia', '#5b7fae'], ['Cacique', 'consigue los votos: favores, amenazas, pucherazo', '#a8854f']].map(([t, d, c], i) => {
    const x = 10 + i * 168;
    return `<rect x="${x}" y="20" width="150" height="120" rx="16" fill="var(--card)" stroke="${c}" stroke-width="2"/><circle cx="${x + 24}" cy="44" r="13" fill="${c}"/><text x="${x + 24}" y="49" text-anchor="middle" font-family="Inter Tight" font-weight="700" font-size="13" fill="#fff">${i + 1}</text><text x="${x + 44}" y="49" font-family="Inter Tight" font-weight="700" font-size="13" fill="currentColor">${t.length > 14 ? '' : t}</text>${t.length > 14 ? `<text x="${x + 44}" y="42" font-family="Inter Tight" font-weight="700" font-size="12" fill="currentColor">${t.split(' ')[0]}</text><text x="${x + 44}" y="56" font-family="Inter Tight" font-weight="700" font-size="12" fill="currentColor">${t.split(' ').slice(1).join(' ')}</text>` : ''}
    <foreignObject x="${x + 10}" y="66" width="132" height="72"><div xmlns="http://www.w3.org/1999/xhtml" style="font:12.5px/1.35 Inter,sans-serif;color:var(--mute)">${d}</div></foreignObject>${i < 3 ? `<path d="M${x + 152} 80 l14 0 m-6 -6 l6 6 l-6 6" stroke="var(--mute)" stroke-width="2" fill="none"/>` : ''}`;
  }).join('')}
  <text x="340" y="162" text-anchor="middle" font-family="Caveat" font-size="21" fill="var(--gold)">primero se forma el Gobierno… y después se «eligen» las Cortes</text>
</svg><figcaption>Así funcionaba el fraude: de arriba abajo, al revés que en una democracia.</figcaption></figure>`;

const T = {
  asig: 'hesp', id: 'hesp-restauracion', titulo: 'La Restauración', sub: '1874-1902 · Cánovas, el turno y el Desastre del 98',
  img: 'canovas', marca: '1876',
  explica: `
<p>Tras el caos del Sexenio, las clases altas y medias quieren <b>orden</b>. Cánovas del Castillo diseña un sistema que dará a España casi <b>medio siglo de estabilidad</b> (1875-1923) gracias a un pacto entre élites: <span class="mk">dos partidos que se turnan en el poder</span> y unas elecciones que se fabrican de antemano.</p>
${personas([
  ['canovas', 'Antonio Cánovas del Castillo', '1828-1897', 'Arquitecto del sistema; jefe conservador.'],
  ['sagasta', 'Práxedes Mateo Sagasta', '1825-1903', 'Jefe del Partido Liberal.'],
  ['alfonso-xii', 'Alfonso XII', '1857-1885', 'El «rey soldado».'],
  ['maria-cristina-habsburgo', 'María Cristina de Habsburgo', '1858-1929', 'Regente de 1885 a 1902.'],
  ['costa', 'Joaquín Costa', '1846-1911', 'Regeneracionista: «Oligarquía y caciquismo».'],
  ['marti', 'José Martí', '1853-1895', 'Líder de la independencia cubana.']
])}
${etapas([['Alfonso XII', '1875-1885', 10, '#2f5fa8'], ['Regencia de María Cristina', '1885-1902', 17, '#a8854f'], ['Alfonso XIII (crisis)', '1902-1923', 21, '#8f8a80']], 'Las tres etapas de la Restauración. Este tema llega hasta 1902; la crisis está en el siguiente.')}

<h2><span class="n">1</span>El regreso de los Borbones</h2>
<p>Cánovas preparó la vuelta con paciencia: consiguió que Isabel II <b>abdicara en su hijo Alfonso</b> (1870) y organizó el <b>partido alfonsino</b>. Su programa: <b>paz, orden, liberalismo y fidelidad al príncipe</b>. Quería que la monarquía volviera por vía civil, pero se le adelantó el general <b>Martínez Campos</b> con el pronunciamiento de <b>Sagunto</b> (29-XII-1874).</p>
<div class="box doc">«Sea la que quiera mi propia suerte, ni dejaré de ser buen español, ni como todos mis antepasados, buen católico, ni como hombre del siglo, verdaderamente liberal.»<cite>Manifiesto de Sandhurst, 1 de diciembre de 1874. Lo redacta Cánovas y lo firma el príncipe desde la academia militar inglesa</cite></div>
<p>Las ideas del manifiesto: monarquía <b>hereditaria y constitucional</b> abierta a todos, compatibilidad entre <b>tradición católica y libertad</b>, y superar las constituciones de 1845 y 1869.</p>

<h2><span class="n">2</span>El pensamiento de Cánovas y la Constitución de 1876</h2>
<p>Cánovas es un <b>pragmático</b> («la política es el arte de lo posible»). Cree en una <span class="cir">constitución interna</span>: unas verdades históricas que están por encima de cualquier texto escrito: <b>Monarquía, Cortes, religión católica, unidad de España, propiedad y libertad</b>.</p>
<div class="vs">
<div><h4>Constitución de 1876</h4><ul><li><b>Soberanía compartida</b> rey-Cortes</li><li>Rey con amplísimos poderes: nombra al Gobierno, veto, disuelve Cortes, mando del ejército</li><li>Cortes bicamerales (Senado con senadores por derecho propio)</li><li><b>Estado confesional</b> con tolerancia de otros cultos en privado</li><li>Derechos reconocidos pero <b>regulados por leyes</b> posteriores</li><li>Sufragio sin fijar: censitario (1878), universal masculino (1890)</li></ul></div>
<div><h4>Por qué duró tanto</h4><p>La más longeva de nuestra historia (hasta 1923). Es <b>breve (89 artículos) y ambigua</b> a propósito: cada partido podía gobernar con ella desarrollando las leyes a su gusto. Es el <span class="mk">espíritu del pacto</span>.</p></div>
</div>

<h2><span class="n">3</span>El bipartidismo y el turno pacífico</h2>
<div class="vs">
<div><h4>Partido Conservador · Cánovas</h4><p>Orden social, Iglesia y propiedad. Antiguos moderados y unionistas. Burguesía latifundista y financiera, aristocracia y jerarquía católica.</p></div>
<div><h4>Partido Liberal (Fusionista) · Sagasta</h4><p>Reformas sociales y educativas, cierto laicismo. Antiguos progresistas, demócratas y exrepublicanos. Burguesía industrial y comercial, profesiones liberales, clases medias.</p></div>
</div>
<p>Eran <b>partidos de notables</b>, no de masas: un líder, una red de amigos influyentes y pocos afiliados. <b>Fuera del sistema</b> quedaban republicanos, carlistas, el movimiento obrero y, después, los nacionalismos.</p>
${figTurno}
${figEncas}
<p>Las piezas del fraude: el <span class="cir">encasillado</span> (lista de candidatos que debían ganar, enviada en telegramas cifrados), el <b>caciquismo</b> (el notable local que controla los votos con favores y amenazas) y el <b>pucherazo</b> (manipular las urnas: votos de muertos, actas falsas). Joaquín Costa lo definió como un régimen de «<b>oligarquía y caciquismo</b>».</p>

<h2><span class="n">4</span>Del reinado de Alfonso XII a la regencia</h2>
<div class="tl">
<div><b>1876</b> Fin de la <b>tercera guerra carlista</b> y <b>abolición de los fueros</b> vascos (germen del nacionalismo vasco).</div>
<div><b>1878</b> <b>Paz de Zanjón</b>: acaba la Guerra de los Diez Años en Cuba. Ley electoral censitaria.</div>
<div><b>1881</b> Primer gobierno de Sagasta: empieza el turno.</div>
<div><b>1885</b> Muere Alfonso XII. <b>Pacto de El Pardo</b> entre Cánovas y Sagasta para sostener la regencia de María Cristina (embarazada del futuro Alfonso XIII).</div>
<div><b>1885-1890</b> «Gobierno largo» liberal: <b>Ley de Asociaciones</b> (1887, legaliza sindicatos), jurado (1888), <b>Código Civil</b> (1889), <b>sufragio universal masculino</b> (1890).</div>
<div><b>1897</b> Cánovas, asesinado por el anarquista Angiolillo.</div>
</div>

<h2><span class="n">5</span>Los excluidos y la oposición</h2>
<div class="chips"><span class="chip"><b>Republicanos</b>: divididos (Castelar, Pi, Salmerón, Ruiz Zorrilla)</span><span class="chip"><b>Carlistas</b>: derrotados; escisión integrista</span><span class="chip"><b>PSOE</b> (Pablo Iglesias, 1879) y <b>UGT</b> (1888)</span><span class="chip"><b>Anarquismo</b>: FTRE, «propaganda por el hecho»</span><span class="chip"><b>Catalanismo</b>: Bases de Manresa (1892), Lliga (1901)</span><span class="chip"><b>Nacionalismo vasco</b>: Sabino Arana, PNV (1895)</span><span class="chip"><b>Galleguismo</b> y valencianismo</span></div>

<h2><span class="n">6</span>Cuba y el Desastre del 98</h2>
<p>Cuba era la colonia más rica (azúcar, tabaco) y su economía miraba a <b>Estados Unidos</b>, que incluso intentó comprar la isla. Tras la Guerra de los Diez Años (1868-1878) y la <b>Guerra Chiquita</b> (1879-1880), España no concedió la autonomía a tiempo. En 1895 estalla la guerra definitiva con <b>José Martí</b> (Partido Revolucionario Cubano) y Antonio Maceo.</p>
<div class="tl">
<div><b>1895</b> Grito de Baire. Martínez Campos fracasa; le sustituye <b>Weyler</b> (reconcentraciones de campesinos).</div>
<div><b>1897</b> Sagasta concede la autonomía a Cuba: demasiado tarde.</div>
<div><b>15-II-1898</b> Explota el acorazado estadounidense <b>Maine</b> en La Habana. EE. UU. culpa a España y declara la guerra.</div>
<div><b>Mayo-julio 1898</b> Las flotas españolas son destruidas en <b>Cavite</b> (Filipinas) y <b>Santiago de Cuba</b>.</div>
<div><b>10-XII-1898</b> <b>Tratado de París</b>: España pierde Cuba (independiente bajo tutela de EE. UU.), Puerto Rico, Filipinas y Guam. En 1899 vende a Alemania las Carolinas, Marianas y Palaos.</div>
</div>
<div class="box clave"><b>Consecuencias del 98</b>: no fue una catástrofe económica (vuelven capitales que se invierten en banca e industria), pero sí una <b>crisis moral</b>: el <b>regeneracionismo</b> (Costa: «escuela, despensa y doble llave al sepulcro del Cid»), la <b>Generación del 98</b>, el auge de los <b>nacionalismos</b> periféricos y un ejército resentido que mirará a Marruecos.</div>
`,
  esquema: `
<div class="blk"><h4>Restauración <small>1874-1902</small></h4>${caras([['canovas', 'Cánovas'], ['sagasta', 'Sagasta'], ['alfonso-xii', 'Alfonso XII']])}<ul><li>Sandhurst (1-XII-1874) + <b>Sagunto</b> (29-XII-1874, Martínez Campos)</li><li>Ideas de Cánovas: pragmatismo, <span class="mk">constitución interna</span>, ejército fuera de la política</li></ul></div>
<div class="row">
<div class="blk"><h4>Constitución 1876</h4><ul><li><b>Soberanía compartida</b> rey-Cortes</li><li>Rey fuerte, bicameral</li><li>Confesional + tolerancia</li><li>Sufragio: censitario 1878 / universal 1890</li><li>Ambigua → la más duradera</li></ul></div>
<div class="blk"><h4>Turno pacífico</h4><ul><li>Conservadores vs liberales</li><li><b>Encasillado</b> → gobernador → <b>cacique</b> → pucherazo</li><li>Pacto de El Pardo (1885)</li><li>Excluidos: republicanos, carlistas, obreros, nacionalistas</li></ul></div>
</div>
<div class="blk"><h4>1898</h4>${caras([['marti', 'Martí'], ['costa', 'Costa']])}<div class="chips"><span class="chip">Diez Años → Zanjón 1878</span><span class="chip">Guerra Chiquita</span><span class="chip">1895 Martí · Weyler</span><span class="chip">Maine</span><span class="chip">Cavite · Santiago</span><span class="chip"><b>Tratado de París</b></span><span class="chip">Regeneracionismo</span></div></div>`,
  contexto: 'La Restauración 1874-1902. Cánovas del Castillo, partido alfonsino, abdicación de Isabel II en Alfonso (1870), Manifiesto de Sandhurst (1-XII-1874), pronunciamiento de Martínez Campos en Sagunto (29-XII-1874). Pensamiento de Cánovas: pragmatismo, constitución interna (monarquía, Cortes, religión, unidad, propiedad, libertad), ejército subordinado. Constitución de 1876: soberanía compartida, rey fuerte, bicameral, confesional con tolerancia, derechos regulados por leyes, sufragio censitario 1878 y universal masculino 1890. Bipartidismo: Partido Conservador (Cánovas) y Liberal Fusionista (Sagasta), partidos de notables. Turno pacífico, encasillado, caciquismo, pucherazo; Costa, Oligarquía y caciquismo. Fin de la tercera guerra carlista y abolición foral 1876; Paz de Zanjón 1878. Pacto de El Pardo 1885, regencia de María Cristina, gobierno largo liberal: Ley de Asociaciones 1887, jurado 1888, Código Civil 1889, sufragio universal 1890. Excluidos: republicanos, carlistas, PSOE 1879 y UGT 1888, anarquismo, catalanismo (Bases de Manresa 1892), nacionalismo vasco (Sabino Arana, PNV 1895). Cuba: Guerra de los Diez Años, Guerra Chiquita, guerra de 1895 (Martí, Maceo, Weyler), autonomía 1897, Maine, Cavite y Santiago de Cuba, Tratado de París 1898. Regeneracionismo y Generación del 98. Conflictos coloniales 1868-1927.',
  test: [
    { q: '¿Quién fue el principal artífice de la Restauración?', o: ['Sagasta', 'Cánovas del Castillo', 'Martínez Campos', 'Serrano'], a: 1, e: 'Organizó el partido alfonsino y diseñó el sistema.' },
    { q: '¿Qué documento firmó el príncipe Alfonso en una academia militar inglesa?', o: ['El Pacto de El Pardo', 'El Manifiesto de Sandhurst', 'La Paz de Zanjón', 'El Pacto de Ostende'], a: 1, e: '1 de diciembre de 1874, redactado por Cánovas.' },
    { q: '¿Qué tipo de soberanía establecía la Constitución de 1876?', o: ['Nacional', 'Popular', 'Compartida entre el rey y las Cortes', 'Divina'], a: 2, e: 'Herencia del moderantismo.' },
    { q: '¿Por qué fue tan duradera la Constitución de 1876?', o: ['Era muy detallada', 'Era breve y ambigua, y permitía gobernar a los dos partidos', 'La aprobó un referéndum', 'No tenía Senado'], a: 1, e: 'Dejaba temas clave (sufragio, derechos) a leyes posteriores.' },
    { q: '¿Qué sufragio estableció la ley electoral de 1890?', o: ['Censitario', 'Universal masculino', 'Universal (hombres y mujeres)', 'Capacitario'], a: 1, e: 'Aprobado por Sagasta; el fraude siguió igual.' },
    { q: '¿Qué era el «encasillado»?', o: ['La cárcel de los opositores', 'La lista de candidatos que debían ganar, hecha en Gobernación', 'Un impuesto', 'El censo de votantes'], a: 1, e: 'Se enviaba a los gobernadores civiles en telegramas cifrados.' },
    { q: '¿Cómo se llamaba la manipulación directa de las urnas?', o: ['Pucherazo', 'Encasillado', 'Pronunciamiento', 'Turno'], a: 0, e: 'Votos de difuntos, actas falsas, urnas cambiadas…' },
    { q: '¿Qué acordaron Cánovas y Sagasta en el Pacto de El Pardo (1885)?', o: ['Una nueva Constitución', 'Apoyar la regencia y alternarse en el poder', 'La guerra con EE. UU.', 'Suprimir el Senado'], a: 1, e: 'Tras la muerte de Alfonso XII.' },
    { q: '¿Qué ley de 1887 permitió legalizar los sindicatos?', o: ['Ley de Jurados', 'Ley de Asociaciones', 'Código Civil', 'Ley de Imprenta'], a: 1, e: 'Del «gobierno largo» de Sagasta.' },
    { q: '¿Qué tratado puso fin a la Guerra de los Diez Años?', o: ['Paz de Zanjón (1878)', 'Tratado de París', 'Convenio de Vergara', 'Paz de Basilea'], a: 0, e: '8 de febrero de 1878.' },
    { q: '¿Qué consecuencia tuvo el fin de la tercera guerra carlista en 1876?', o: ['La independencia vasca', 'La abolición de los fueros vascos', 'La llegada de Carlos VII al trono', 'El Concierto económico no existió'], a: 1, e: 'Aunque luego se pactaron los conciertos económicos (1878).' },
    { q: '¿Quién definió el sistema como «oligarquía y caciquismo»?', o: ['Joaquín Costa', 'Ortega y Gasset', 'Pi y Margall', 'Unamuno'], a: 0, e: 'Su obra de 1901.' },
    { q: '¿Quién fundó el PSOE en 1879?', o: ['Pablo Iglesias', 'Largo Caballero', 'Anselmo Lorenzo', 'Francisco Ferrer'], a: 0, e: 'La UGT llegó en 1888.' },
    { q: '¿Quién fundó el PNV?', o: ['Prat de la Riba', 'Sabino Arana', 'Cambó', 'Blasco Ibáñez'], a: 1, e: 'En 1895, con el lema «Dios y Leyes Viejas».' },
    { q: '¿Qué hecho fue el detonante de la guerra con EE. UU.?', o: ['El asesinato de Cánovas', 'La explosión del Maine', 'La muerte de Martí', 'El Grito de Baire'], a: 1, e: '15 de febrero de 1898, en La Habana.' },
    { q: '¿Dónde fueron destruidas las flotas españolas en 1898?', o: ['Trafalgar y Lepanto', 'Cavite y Santiago de Cuba', 'Annual y Monte Arruit', 'Manila y Ceuta'], a: 1, e: 'En Filipinas y en Cuba.' },
    { q: '¿Qué territorios perdió España en el Tratado de París?', o: ['Cuba, Puerto Rico, Filipinas y Guam', 'Solo Cuba', 'Marruecos y Guinea', 'Las Carolinas'], a: 0, e: 'Las Carolinas, Marianas y Palaos se vendieron a Alemania en 1899.' },
    { q: '¿Qué general aplicó las «reconcentraciones» de campesinos en Cuba?', o: ['Prim', 'Weyler', 'Martínez Campos', 'Polavieja'], a: 1, e: 'Muy criticadas por la prensa de EE. UU.' },
    { q: '¿Qué movimiento intelectual surgió tras el Desastre?', o: ['El romanticismo', 'El regeneracionismo', 'El krausismo', 'El surrealismo'], a: 1, e: 'Costa, Macías Picavea, Mallada… y la Generación del 98.' }
  ],
  pau: [{
    corto: 'Restauración · Julio 2025 + junio 2024',
    fuente: 'PAU Julio 2025 (extraordinaria DANA) y Junio 2024 · Historia de España',
    intro: 'Examen montado con preguntas reales: conceptos y temas de julio de 2025 (DANA) y el Manifiesto de Sandhurst de junio de 2024.',
    orto: 'Los dos primeros errores ortográficos no se penalizan; a partir del tercero, −0,10 por falta. Por expresión y gramática se puede bajar hasta 0,5. Máximo total: 1 punto.',
    preguntas: [
      { id: '1', pts: 2, alto: 150, pal: '60-100 palabras por concepto', enun: 'Defina DOS de los conceptos siguientes: Encasillado · Cacique · Monarquía · Laicismo',
        crit: 'Hasta 2 puntos si se definen con claridad y se sitúan históricamente. Encasillado: listado de circunscripciones y candidatos de los partidos dinásticos que debían ganar, elaborado desde el Ministerio de la Gobernación y enviado con telegramas cifrados para activar la corrupción y el fraude electoral a favor del gobierno que convocaba; se ejemplifica en la Restauración, aunque existe desde mediados del XIX. Cacique: persona influyente, habitualmente un terrateniente rural, que influía en los procesos políticos mediante presión económica, coerción, amenaza o falseamiento electoral, inserta en una red clientelar que se activaba para satisfacer al gobierno; característico de la Restauración (1876-1923), aunque anterior y posterior. Monarquía: forma de Estado en que la jefatura la ejerce una persona que recibe el poder por herencia, de forma vitalicia, y lo transmite; distinguir absoluta, liberal y representativa. Laicismo: modelo de sociedad o Estado sin confesión religiosa oficial, en el que la religión queda en la vida privada; ejemplos: republicanismo, Constituciones de 1869, 1931 y 1978, reformas educativas de la II República.' },
      { id: '2', pts: 2.5, alto: 260, pal: '250-350 palabras', enun: 'Describa el tipo de fuente, analice el contenido y comente el contexto histórico',
        doc: '«Cuantos me han escrito, muestran igual convicción de que solo el restablecimiento de la monarquía constitucional puede poner término a la opresión, a la incertidumbre y a las crueles perturbaciones que experimenta España (…). Por virtud de la espontánea y solemne abdicación de mi augusta madre, tan generosa como infortunada, soy único representante yo del derecho monárquico en España (…). Afortunadamente la Monarquía hereditaria y constitucional posee en sus principios la necesaria flexibilidad (…). No hay que esperar que decida yo nada de plano y arbitrariamente. Sin Cortes no resolvían los negocios arduos los príncipes españoles allá en los antiguos tiempos de la monarquía (…). Llegado el caso, fácil será que se entiendan y concierten las cuestiones por resolver, un príncipe leal y un pueblo libre (…). Sea la que quiera mi propia suerte, ni dejaré de ser buen español, ni como todos mis antepasados, buen católico, ni como hombre del siglo, verdaderamente liberal.»<cite>Manifiesto del príncipe Alfonso de Borbón, 1 de diciembre de 1874, La Época, Madrid, 27-XII-1874</cite>',
        crit: 'Hasta 2,5 puntos: tipo y naturaleza, análisis (no paráfrasis) y contexto. Fuente primaria, política y pública: manifiesto del príncipe Alfonso desde la academia militar inglesa de Sandhurst, redactado por Cánovas. Ideas: legitimidad dinástica por la abdicación de Isabel II (1870); monarquía hereditaria y constitucional, flexible e integradora; colaboración rey-Cortes (soberanía compartida, constitución interna); síntesis de catolicismo y liberalismo; promesa de orden frente a la «opresión e incertidumbre» del Sexenio. Contexto: Sexenio Democrático tras la Gloriosa (1868) y el exilio de Isabel II; República de Serrano tras el golpe de Pavía; restauración con el pronunciamiento de Martínez Campos en Sagunto (29-XII-1874), que Cánovas no deseaba. Internacional: monarquías parlamentarias europeas (modelo británico), III República francesa.' },
      { id: '3', pts: 3, alto: 320, pal: '400-600 palabras', enun: 'Exponga el proceso de construcción del sistema político de la Restauración borbónica iniciado en 1874 y los mecanismos de reproducción del liberalismo dinástico en el poder',
        crit: 'Hasta 3 puntos con desarrollo preciso, ordenado y claro. En primer lugar, la restauración borbónica en la figura de Alfonso XII a partir del golpe de Martínez Campos, que puso fin a la I República. Después, la Constitución de 1876 como texto jurídico fundamental, el fin de las guerras carlista y colonial (Zanjón) y la creación de dos partidos liberales dinásticos para alternarse pacíficamente en el poder. En tercer lugar, la manipulación electoral y el caciquismo como mecanismos que permitieron la alternancia bajo el arbitraje de la Corona. Del turno quedaron marginados carlistas, republicanos y movimiento obrero, que junto con nacionalismos y regionalismos acabaron integrándose parcialmente y dinamizando la vida política, sobre todo en el siglo XX.' },
      { id: '4', pts: 2.5, alto: 280, pal: '300-450 palabras', enun: 'Comente a grandes rasgos los principales conflictos coloniales en que tomó parte España entre 1868 y 1927 y explique sus principales repercusiones en la evolución política interior',
        crit: 'Hasta 2,5 puntos. Respuesta abierta: se valora refundir datos e ideas y compararlos en su contexto. Reconocer los conflictos: guerras de Cuba (Diez Años 1868-1878, Guerra Chiquita 1879-1880, guerra de 1895-1898) y campañas del norte de África (Melilla 1893 y 1909, guerra del Rif 1920-1927). Explicar cómo fueron motivo de inestabilidad política y social en el Sexenio, la Restauración y la Dictadura de Primo de Rivera; el malestar por las guerras y sus resultados generó protestas populares y políticas (quintas, Semana Trágica, Annual y Expediente Picasso) y dio visibilidad y protagonismo al ejército. Puede relacionarse con el imperialismo.' }
    ]
  }]
};
window.TEMAS.push(T);
})();
