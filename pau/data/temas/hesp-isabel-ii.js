/* Historia de España · El reinado de Isabel II (1833-1868). Apuntes del profesor + PAU junio 2026. */
(() => {
const R = String.raw;

/* comparador de constituciones del periodo */
const consts = [
  ['Estatuto Real', '1834', 'Rey (carta otorgada)', 'Muy censitario (≈ 16.000 electores)', 'Próceres y Procuradores', 'Católica', '#8f8a80'],
  ['Constitución', '1837', 'Nacional, pero el rey veta y disuelve', 'Censitario (≈ 2 % de la población)', 'Congreso + Senado (1.ª vez)', 'Estado mantiene el culto católico', '#2f5fa8'],
  ['Constitución', '1845', 'Compartida rey-Cortes', 'Muy censitario (≈ 1 %)', 'Senado vitalicio nombrado por el rey', 'Unidad católica', '#8f4a42'],
  ['Constitución non nata', '1856', 'Nacional', 'Censitario más amplio', 'Congreso + Senado electivo', 'Tolerancia religiosa', '#5b8f6e']
];
const figConst = `<figure><div class="scroll"><table class="tbl"><thead><tr><th></th><th>Soberanía</th><th>Sufragio</th><th>Cortes</th><th>Religión</th></tr></thead><tbody>
${consts.map(([n, y, s, v, c, r, col]) => `<tr><td><b style="color:${col}">${n} ${y}</b></td><td>${s}</td><td>${v}</td><td>${c}</td><td>${r}</td></tr>`).join('')}
</tbody></table></div><figcaption>Los textos constitucionales del reinado. En los exámenes se comparan a menudo con la de 1812 y la de 1876.</figcaption></figure>`;

/* mapa esquemático del carlismo */
const figCarlismo = `<figure><svg viewBox="0 0 680 300" role="img" aria-label="Mapa esquemático de las zonas carlistas en la Primera Guerra Carlista">
  <path d="M90 70 L190 52 L300 58 L390 52 L470 66 L560 88 L610 120 L560 150 L530 200 L500 250 L420 272 L330 280 L240 270 L170 250 L120 220 L96 170 L70 120 Z" fill="var(--soft)" stroke="var(--mute)" stroke-width="1.5"/>
  <path d="M70 120 L96 170 L120 220 L100 230 L62 200 L54 140 Z" fill="var(--line)" stroke="var(--mute)"/>
  <ellipse cx="320" cy="78" rx="62" ry="26" fill="#8f4a42" opacity=".85"/><text x="320" y="83" text-anchor="middle" font-family="Inter Tight" font-weight="600" font-size="13" fill="#fff">País Vasco y Navarra</text>
  <ellipse cx="535" cy="104" rx="52" ry="28" fill="#8f4a42" opacity=".75"/><text x="535" y="109" text-anchor="middle" font-family="Inter Tight" font-weight="600" font-size="13" fill="#fff">Cataluña</text>
  <ellipse cx="470" cy="168" rx="56" ry="26" fill="#8f4a42" opacity=".6"/><text x="470" y="166" text-anchor="middle" font-family="Inter Tight" font-weight="600" font-size="12.5" fill="#fff">Maestrazgo</text><text x="470" y="181" text-anchor="middle" font-family="Inter" font-size="11" fill="#fff">Cabrera (Morella)</text>
  ${[['Madrid', 300, 170], ['Bilbao', 300, 64], ['Valencia', 450, 210], ['Sevilla', 230, 246]].map(([n, x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#2f5fa8"/><text x="${x + 8}" y="${y + 4}" font-family="Inter" font-size="12" fill="currentColor">${n}</text>`).join('')}
  <path d="M300 64 l-3 -2" stroke="none"/>
  <g font-family="Inter" font-size="12.5"><rect x="20" y="262" width="14" height="14" rx="3" fill="#8f4a42"/><text x="40" y="274" fill="currentColor">zonas carlistas (rurales, forales)</text>
  <circle cx="250" cy="269" r="5" fill="#2f5fa8"/><text x="262" y="274" fill="currentColor">ciudades liberales (isabelinas)</text></g>
  <text x="600" y="240" text-anchor="end" font-family="Caveat" font-size="21" fill="var(--gold)">Bilbao resiste el sitio;</text><text x="600" y="262" text-anchor="end" font-family="Caveat" font-size="21" fill="var(--gold)">allí muere Zumalacárregui (1835)</text>
</svg><figcaption>El carlismo fue rural y fuerte donde había fueros; las ciudades fueron liberales.</figcaption></figure>`;

/* desamortizaciones comparadas */
const figDesam = `<figure><div class="vs">
<div><h4>Mendizábal · 1836</h4><ul><li><b>Bienes del clero</b> regular (conventos, monasterios)</li><li>Para pagar la <b>guerra carlista</b> y la deuda</li><li>Crear propietarios <b>afines al liberalismo</b></li><li>Ruptura con la Santa Sede</li></ul></div>
<div><h4>Madoz · 1855</h4><ul><li><b>Bienes municipales</b> (propios y comunes), del Estado y del clero</li><li>Para la deuda y el <b>ferrocarril</b></li><li>Perjudica a los <b>campesinos pobres</b>, que usaban los comunales</li><li>Bienio progresista</li></ul></div>
<div><h4>Resultados</h4><ul><li>Compran nobles y <b>burguesía</b> con dinero</li><li>Más <b>latifundio</b> en el sur; jornaleros</li><li>Más superficie cultivada, no más productividad</li><li>No sanea la Hacienda</li></ul></div>
</div><figcaption>Las dos grandes desamortizaciones. En junio de 2026 salieron ambas como fuente.</figcaption></figure>`;

const T = {
  asig: 'hesp', id: 'hesp-isabel-ii', titulo: 'El reinado de Isabel II', sub: '1833-1868 · Regencias, guerra carlista y construcción del Estado liberal',
  img: 'isabel-ii', marca: '1833',
  explica: `
<p>Con Isabel II se implanta de verdad el <span class="mk">Estado liberal</span> en España: Constitución, Cortes, partidos, desamortización y un Estado centralizado. Pero es un liberalismo <b>muy restringido</b> (solo votan los ricos), dominado por los <b>generales</b> («espadones») y por la <b>Corona</b>, que casi siempre llama al poder a los moderados. El reinado empieza con una guerra civil (los <b>carlistas</b>) y acaba con una revolución (<b>la Gloriosa</b>, 1868).</p>
${personas([
  ['isabel-ii', 'Isabel II', '1830-1904', 'Reina con 3 años; mayor de edad a los 13.'],
  ['maria-cristina-borbon', 'María Cristina de Borbón', '1806-1878', 'Regente de 1833 a 1840.'],
  ['carlos-isidro', 'Carlos María Isidro', '1788-1855', '«Carlos V» para los carlistas.'],
  ['espartero', 'Baldomero Espartero', '1793-1879', 'General progresista; regente 1840-1843.'],
  ['narvaez', 'Ramón M.ª Narváez', '1799-1868', 'General moderado, el «Espadón de Loja».'],
  ['odonnell', 'Leopoldo O\'Donnell', '1809-1867', 'Fundador de la Unión Liberal.'],
  ['mendizabal', 'Juan Álvarez Mendizábal', '1790-1853', 'Desamortización de 1836.']
])}
${etapas([['Regencia de M.ª Cristina', '1833-40', 7, '#8f8a80'], ['Regencia de Espartero', '1840-43', 3, '#2f5fa8'], ['Década moderada', '1844-54', 10, '#8f4a42'], ['Bienio progresista', '1854-56', 2, '#5b8f6e'], ['Unión Liberal y crisis', '1856-68', 12, '#a8854f']], 'Etapas del reinado. Fíjate en lo poco que gobernaron los progresistas.')}

<h2><span class="n">1</span>Los partidos del liberalismo</h2>
<p>Los liberales se dividen desde el principio. Los partidos son grupos de <b>notables</b> en torno a un general, sin afiliados de masas:</p>
<div class="vs">
<div><h4 class="c2">Moderados</h4><ul><li><b>Soberanía compartida</b> rey-Cortes</li><li>Sufragio muy censitario</li><li>Orden, Iglesia, centralismo</li><li>Narváez · alta burguesía y nobleza</li></ul></div>
<div><h4 class="c1">Progresistas</h4><ul><li><b>Soberanía nacional</b></li><li>Censitario más amplio, Milicia Nacional</li><li>Desamortización, ayuntamientos electivos</li><li>Espartero · clases medias</li></ul></div>
<div><h4 class="c4">Unión Liberal</h4><ul><li>Centro entre ambos (1858)</li><li>O'Donnell</li></ul></div>
<div><h4 class="c3">Demócratas</h4><ul><li>Soberanía popular, <b>sufragio universal masculino</b></li><li>De ellos salen los republicanos</li></ul></div>
</div>
<div class="box ojo">Sistema electoral: votaba entre el 0,1 % y el 5 % de la población según la ley. Hubo 22 elecciones y casi siempre ganó el <b>Gobierno que las convocaba</b>. Por eso los progresistas solo llegaban al poder con un <span class="sub">pronunciamiento</span>.</div>

<h2><span class="n">2</span>La regencia de María Cristina (1833-1840)</h2>
<p>La regente, poco liberal, necesita a los liberales para defender el trono de su hija frente a los carlistas.</p>
<ul>
<li><b>Javier de Burgos</b> crea la <span class="mk">división provincial de 1833</span> (49 provincias), vigente hoy.</li>
<li><b>Estatuto Real de 1834</b> (Martínez de la Rosa): una <b>carta otorgada</b>; Cortes con Estamento de Próceres y de Procuradores que solo legislan a propuesta del rey.</li>
<li><b>Mendizábal</b> (1835-1836): disolución de conventos, exclaustración y la <span class="cir">desamortización de 1836</span>.</li>
<li><b>Motín de los sargentos de La Granja</b> (1836): obliga a restablecer la Constitución de 1812 y a convocar Cortes.</li>
<li><span class="cir">Constitución de 1837</span>: progresista pero de consenso. Soberanía nacional, rey con veto y facultad de disolver, <b>Cortes bicamerales</b> por primera vez, derechos, Milicia Nacional; ley electoral censitaria.</li>
</ul>
${figConst}

<h2><span class="n">3</span>La Primera Guerra Carlista (1833-1840)</h2>
${ficha('carlos-isidro', 'Los carlistas', 'Lema: «Dios, Patria, Rey» (y Fueros)', 'Defienden el absolutismo, la religión, los fueros y los privilegios del Antiguo Régimen. Apoyos: clero, pequeña nobleza rural y campesinado del norte. Los isabelinos (liberales) tienen a la alta nobleza, la burguesía, los funcionarios y las ciudades.')}
${figCarlismo}
<div class="tl">
<div><b>1833-1835</b> Partidas de <b>Zumalacárregui</b> en País Vasco y Navarra; corte carlista en Estella y Oñate. Muere en el sitio de Bilbao.</div>
<div><b>1835-1837</b> Expediciones carlistas por la Península (Gómez, Expedición Real a Madrid) sin apoyo popular. <b>Cabrera</b> en el Maestrazgo.</div>
<div><b>1837-1840</b> Victoria liberal. El carlismo se divide entre intransigentes y transaccionistas: <span class="cir">Convenio de Vergara</span> (29-VIII-1839), el «abrazo» entre <b>Espartero</b> y <b>Maroto</b>.</div>
<div><b>1840</b> Espartero toma <b>Morella</b>: fin de la guerra. Habrá otras guerras carlistas (1846-1849 y 1872-1876).</div>
</div>
<p>En Vergara los carlistas aceptan a Isabel II y la Constitución; a cambio se reconocen los grados de sus oficiales y se promete respetar los <b>fueros</b> (la ley de 1841 los recorta, salvo los fiscales). Internacionalmente, la <b>Cuádruple Alianza</b> (1834: Reino Unido, Francia, Portugal y España) apoyó a los liberales.</p>

<h2><span class="n">4</span>La regencia de Espartero (1840-1843)</h2>
${foto('espartero', 'Baldomero Espartero, héroe de la guerra carlista y líder progresista.', 'der')}
<p>Una ley de ayuntamientos moderada provoca la revolución de 1840: María Cristina renuncia y se exilia, y <b>Espartero</b> es nombrado regente. Gobierna de forma <b>autoritaria</b>, apoyado en los <i>ayacuchos</i> (militares de la guerra de América), acelera la desamortización y aplica el <b>librecambismo</b> (entrada de tejidos británicos). Cuando Barcelona se subleva (1842), la <span class="mk3">bombardea</span>. Pierde apoyos, y un pronunciamiento de moderados y progresistas (Narváez) lo echa en 1843. Para evitar otra regencia, se adelanta la <b>mayoría de edad de Isabel II, con 13 años</b>.</p>

<h2><span class="n">5</span>La Década moderada (1844-1854)</h2>
${ficha('narvaez', 'Ramón María Narváez', 'Líder moderado, presidente seis veces', 'Construye el Estado liberal moderado, centralizado y uniforme, que durará décadas.')}
<ul>
<li><span class="cir">Constitución de 1845</span>: <b>soberanía compartida</b>, Senado vitalicio nombrado por el rey, unidad católica, sufragio muy censitario, desaparece la Milicia Nacional.</li>
<li><b>Guardia Civil</b> (1844, duque de Ahumada): orden en el campo.</li>
<li><b>Reforma fiscal de Mon</b> (1845): impuestos directos e indirectos (los odiados <i>consumos</i>).</li>
<li><b>Centralización</b>: ley de ayuntamientos (alcaldes nombrados por el Gobierno en las ciudades), gobernadores civiles, Plan Pidal de educación (1845), Código Penal (1848), sistema métrico decimal.</li>
<li><span class="cir">Concordato de 1851</span> (Bravo Murillo): reconciliación con la Iglesia. El catolicismo es la religión «única de la nación», la Iglesia inspecciona la enseñanza y el Estado paga el <b>culto y clero</b>; a cambio, la Iglesia acepta las ventas ya hechas.</li>
<li><b>Segunda Guerra Carlista</b> (1846-1849, los <i>matiners</i> en Cataluña), tras el fracaso del matrimonio de Isabel con «Carlos VI». Se casó con su primo <b>Francisco de Asís</b>.</li>
</ul>

<h2><span class="n">6</span>El Bienio progresista (1854-1856)</h2>
<p>La corrupción y el autoritarismo del Gobierno provocan la <span class="mk">Vicalvarada</span>: pronunciamiento de <b>O'Donnell</b> y Dulce en Vicálvaro (junio de 1854). El <b>Manifiesto de Manzanares</b>, redactado por el joven <b>Cánovas</b>, pide regeneración liberal, Milicia Nacional y Cortes Constituyentes; hay revueltas populares en Madrid. La reina llama a <b>Espartero</b> (presidente) con O'Donnell (ministro de la Guerra).</p>
<ul>
<li><span class="cir">Desamortización de Madoz</span> (ley de 1 de mayo de 1855): bienes del Estado, del clero y sobre todo de los <b>ayuntamientos</b>.</li>
<li><b>Ley General de Ferrocarriles</b> (1855) y leyes bancarias: llega capital extranjero.</li>
<li><b>Constitución de 1856, «non nata»</b>: soberanía nacional, tolerancia religiosa, Senado electivo. Nunca entró en vigor.</li>
<li>Conflictividad: primera huelga general en Cataluña (1855), motines contra los consumos y las quintas. O'Donnell disuelve las Cortes en 1856.</li>
</ul>
${figDesam}

<h2><span class="n">7</span>La Unión Liberal y la crisis del reinado (1856-1868)</h2>
${ficha('odonnell', 'Leopoldo O\'Donnell', 'Unión Liberal · «gobierno largo» 1858-1863', 'El periodo más estable: crecimiento económico, ferrocarril y una política exterior de prestigio (guerra de África 1859-1860, Indochina, México).')}
<ul>
<li>Narváez vuelve (1856-1857): <b>Ley Moyano</b> de educación (1857), que crea institutos y organiza la enseñanza durante un siglo.</li>
<li><b>Gobierno largo de O'Donnell</b> (1858-1863), con elecciones manipuladas por Posada Herrera, el «Gran Elector».</li>
<li><b>Crisis final (1863-1868)</b>: crisis financiera y del ferrocarril, crisis textil por la guerra de Secesión de EE. UU. y crisis de subsistencias (1866-1868); represión de la <b>Noche de San Daniel</b> (1865) y de los <b>sargentos de San Gil</b> (1866); desprestigio personal de la reina.</li>
<li><span class="cir">Pacto de Ostende</span> (1866): progresistas y demócratas (y desde 1867 la Unión Liberal) acuerdan derribar a Isabel II y convocar Cortes por sufragio universal.</li>
</ul>
<div class="box clave">En septiembre de 1868 se produce <b>la Gloriosa</b>: el almirante Topete se subleva en Cádiz con Prim y Serrano; el ejército de la reina es derrotado en <b>Alcolea</b> e Isabel II marcha al exilio. Empieza el Sexenio Democrático.</div>
<div class="box ojo">Transversales frecuentes: las <b>reformas agrarias</b> de los siglos XIX y XX (desamortizaciones frente a la reforma de 1932), las <b>constituciones</b> comparadas, el <b>sufragio</b> en las constituciones del XIX y el papel del <b>Ejército</b>.</div>
`,
  esquema: `
<div class="blk"><h4>Partidos <small>liberalismo censitario</small></h4>
<div class="chips"><span class="chip"><b class="c2">Moderados</b>: soberanía compartida · Narváez</span><span class="chip"><b class="c1">Progresistas</b>: soberanía nacional · Espartero</span><span class="chip"><b class="c4">Unión Liberal</b>: O'Donnell</span><span class="chip"><b class="c3">Demócratas</b>: sufragio universal</span><span class="chip">Carlistas: «Dios, Patria, Rey»</span></div></div>
<div class="row">
<div class="blk"><h4>Regencia M.ª Cristina <small>1833-1840</small></h4>${caras([['maria-cristina-borbon', 'M.ª Cristina'], ['mendizabal', 'Mendizábal']])}<ul><li>Provincias de Javier de Burgos (1833)</li><li>Estatuto Real 1834 (carta otorgada)</li><li><b>Desamortización Mendizábal</b> 1836</li><li>Sargentada de La Granja → <b>Constitución 1837</b></li></ul></div>
<div class="blk"><h4>1.ª Guerra Carlista <small>1833-1840</small></h4>${caras([['carlos-isidro', 'Carlos M.ª Isidro'], ['zumalacarregui', 'Zumalacárregui']])}<ul><li>Norte foral, Cataluña, Maestrazgo</li><li>Sitio de Bilbao · Cabrera</li><li><span class="mk">Convenio de Vergara</span> 1839 (Espartero-Maroto)</li><li>Morella 1840</li></ul></div>
</div>
<div class="row">
<div class="blk"><h4>Espartero regente <small>1840-1843</small></h4><ul><li>Autoritario · librecambismo</li><li>Bombardeo de Barcelona 1842</li><li>Cae en 1843 → reina con 13 años</li></ul></div>
<div class="blk"><h4>Década moderada <small>1844-1854</small></h4>${caras([['narvaez', 'Narváez']])}<ul><li><b>Constitución 1845</b> · Guardia Civil</li><li>Reforma de Mon · centralización · Plan Pidal</li><li><b>Concordato 1851</b></li></ul></div>
</div>
<div class="row">
<div class="blk"><h4>Bienio progresista <small>1854-1856</small></h4><ul><li>Vicalvarada + Manifiesto de Manzanares</li><li><b>Desamortización Madoz</b> 1855 · Ley de Ferrocarriles</li><li>Constitución non nata 1856</li></ul></div>
<div class="blk"><h4>Unión Liberal y crisis <small>1856-1868</small></h4>${caras([['odonnell', 'O\'Donnell']])}<ul><li>Ley Moyano 1857 · guerra de África</li><li>Crisis 1866 · San Gil · <b>Pacto de Ostende</b></li><li><span class="cir">La Gloriosa 1868</span></li></ul></div>
</div>`,
  contexto: 'Reinado de Isabel II 1833-1868. Regencia de María Cristina 1833-1840: división provincial de Javier de Burgos 1833; Estatuto Real 1834 (carta otorgada, Martínez de la Rosa); Mendizábal y desamortización 1836 (bienes del clero, financiar la guerra, crear propietarios liberales); motín de La Granja 1836; Constitución de 1837 (soberanía nacional, bicameral, veto real, censitario). Primera Guerra Carlista 1833-1840 (carlistas: absolutismo, religión, fueros; Zumalacárregui, Cabrera; Convenio de Vergara 1839 Espartero-Maroto; Morella 1840; Cuádruple Alianza 1834). Regencia de Espartero 1840-1843 (autoritarismo, librecambismo, bombardeo de Barcelona 1842). Década moderada 1844-1854 (Narváez; Constitución 1845 soberanía compartida; Guardia Civil; reforma de Mon; centralización; Concordato 1851; Segunda Guerra Carlista). Bienio progresista 1854-1856 (Vicalvarada, Manifiesto de Manzanares, desamortización de Madoz 1855 de bienes municipales, Ley de Ferrocarriles 1855, Constitución non nata 1856). Unión Liberal 1856-1868 (O\'Donnell, Ley Moyano 1857, guerra de África; crisis de 1866, San Gil, Pacto de Ostende 1866; la Gloriosa 1868). Partidos: moderados, progresistas, Unión Liberal, demócratas. Sufragio censitario, elecciones manipuladas, pronunciamientos.',
  test: [
    { q: '¿Quién creó la división provincial de 1833, vigente hoy?', o: ['Mendizábal', 'Javier de Burgos', 'Narváez', 'Madoz'], a: 1, e: 'Dividió España en 49 provincias (hoy 50, con Canarias en dos).' },
    { q: 'El Estatuto Real de 1834 era…', o: ['Una constitución progresista', 'Una carta otorgada', 'Un concordato', 'Una ley electoral democrática'], a: 1, e: 'Concesión de la Corona; Cortes con Próceres y Procuradores.' },
    { q: '¿Qué bienes afectó principalmente la desamortización de Mendizábal (1836)?', o: ['Los municipales', 'Los del clero regular', 'Los de la nobleza', 'Los del Estado'], a: 1, e: 'Conventos y monasterios. Objetivo: pagar la guerra carlista y la deuda.' },
    { q: '¿Qué provocó el motín de los sargentos de La Granja (1836)?', o: ['El fin de la guerra carlista', 'Que la regente restableciera la Constitución de 1812', 'La caída de Espartero', 'La boda de Isabel II'], a: 1, e: 'Abrió paso a la Constitución de 1837.' },
    { q: '¿Qué novedad introdujo la Constitución de 1837?', o: ['El sufragio universal', 'Las Cortes bicamerales: Congreso y Senado', 'La república', 'La soberanía compartida'], a: 1, e: 'Primera vez con Congreso y Senado.' },
    { q: '¿Qué lema resume el programa carlista?', o: ['Libertad, igualdad, fraternidad', 'Dios, Patria, Rey (y Fueros)', 'Orden y progreso', 'Paz, piedad y perdón'], a: 1, e: 'Absolutismo, religión y fueros.' },
    { q: '¿Qué general carlista murió en el sitio de Bilbao?', o: ['Cabrera', 'Maroto', 'Zumalacárregui', 'Gómez'], a: 2, e: 'Tomás de Zumalacárregui, en 1835.' },
    { q: '¿Qué acuerdo puso fin a la guerra en el norte en 1839?', o: ['Pacto de Ostende', 'Convenio de Vergara', 'Tratado de Valençay', 'Concordato'], a: 1, e: 'El «abrazo de Vergara» entre Espartero y Maroto.' },
    { q: '¿Qué hizo Espartero ante la sublevación de Barcelona de 1842?', o: ['Concedió autonomía', 'Bombardeó la ciudad', 'Dimitió', 'Pactó con los carlistas'], a: 1, e: 'Perdió muchos apoyos y cayó en 1843.' },
    { q: '¿Con cuántos años fue declarada mayor de edad Isabel II?', o: ['18', '16', '13', '21'], a: 2, e: 'En 1843, para evitar otra regencia.' },
    { q: 'La Constitución de 1845 establecía…', o: ['La soberanía nacional', 'La soberanía compartida entre el rey y las Cortes', 'La soberanía popular', 'La soberanía del Papa'], a: 1, e: 'Es la constitución del moderantismo.' },
    { q: '¿Qué cuerpo se creó en 1844 para mantener el orden en el medio rural?', o: ['Milicia Nacional', 'Guardia de Asalto', 'Guardia Civil', 'Voluntarios Realistas'], a: 2, e: 'Fundada por el duque de Ahumada.' },
    { q: '¿Qué estableció el Concordato de 1851?', o: ['La libertad de cultos', 'La catolicidad del Estado y el pago del culto y clero', 'La expulsión de los jesuitas', 'El matrimonio civil'], a: 1, e: 'Reconciliación con la Santa Sede, que aceptó las ventas desamortizadoras.' },
    { q: '¿Cómo se llama el pronunciamiento de O\'Donnell de 1854?', o: ['Sargentada', 'Vicalvarada', 'Sanjurjada', 'La Gloriosa'], a: 1, e: 'En Vicálvaro. Con el Manifiesto de Manzanares, redactado por Cánovas.' },
    { q: '¿Qué bienes afectó sobre todo la desamortización de Madoz (1855)?', o: ['Los de los ayuntamientos (propios y comunes)', 'Solo los del clero', 'Los de la Corona', 'Los de los gremios'], a: 0, e: 'Perjudicó a los campesinos pobres que usaban las tierras comunales.' },
    { q: '¿Por qué la Constitución de 1856 se llama «non nata»?', o: ['Porque nunca entró en vigor', 'Porque la redactó un niño', 'Porque duró un año', 'Porque la anuló el Papa'], a: 0, e: 'O\'Donnell disolvió las Cortes antes.' },
    { q: '¿Qué partido de centro fundó O\'Donnell?', o: ['Partido Moderado', 'Unión Liberal', 'Partido Demócrata', 'Partido Radical'], a: 1, e: 'Gobernó entre 1858 y 1863 («gobierno largo»).' },
    { q: '¿Qué ley de 1857 organizó la enseñanza durante un siglo?', o: ['Ley Moyano', 'Plan Pidal', 'Ley Mon', 'Ley Villar Palasí'], a: 0, e: 'Creó los institutos de enseñanza media.' },
    { q: '¿Qué acordaron en el Pacto de Ostende (1866)?', o: ['Restaurar a los carlistas', 'Derribar a Isabel II y convocar Cortes por sufragio universal', 'Un concordato', 'La paz con Marruecos'], a: 1, e: 'Progresistas y demócratas; luego se unió la Unión Liberal.' },
    { q: '¿Qué revolución destronó a Isabel II?', o: ['La Vicalvarada', 'La Gloriosa (1868)', 'La Semana Trágica', 'La Sargentada'], a: 1, e: 'Topete, Prim y Serrano; batalla de Alcolea.' }
  ],
  pau: [{
    corto: 'Junio 2026 · Estado liberal y desamortización',
    fuente: 'PAU Junio 2026 · Historia de España',
    intro: 'Examen real de junio de 2026. En la pregunta 2 tienes la exposición de Mendizábal (2.1) y la ley Madoz (2.2): elige una.',
    orto: 'A partir de la tercera falta de ortografía se descuentan 0,10 puntos por falta, hasta 1 punto. Por errores de redacción, presentación, coherencia, cohesión, léxico o gramática se puede descontar hasta 0,5 puntos. Máximo total: 1 punto.',
    preguntas: [
      { id: '1', pts: 2, alto: 150, pal: '60-100 palabras por concepto', enun: 'Defina DOS de los conceptos siguientes: desamortización · carlistas · reforma agraria · isabelinos',
        crit: 'Hasta 2 puntos si se definen con claridad y se sitúan en su contexto. Desamortización: proceso por el que se liberalizan los bienes en «manos muertas», que no podían venderse por estar vinculados a un linaje (mayorazgo) o a instituciones (Iglesia, ayuntamientos, Estado, hospitales); uno de los principales aspectos de la política agraria liberal. Reforma agraria: conjunto de medidas políticas, económicas, sociales y legislativas destinadas a cambiar la estructura de la propiedad y las formas de producción. Carlistas: partidarios de que ocupara el trono Carlos María Isidro, hermano de Fernando VII; defendían la monarquía absoluta, el Antiguo Régimen, la preeminencia de la Iglesia y los fueros («Dios, patria y fueros»); apoyo de la nobleza rural, el clero y el campesinado. Isabelinos: partidarios de Isabel II; proponían abolir el Antiguo Régimen e implantar un Estado liberal; apoyo de la alta nobleza, los funcionarios, la burguesía y los sectores populares urbanos.' },
      { id: '2', pts: 2.5, alto: 260, pal: '250-350 palabras', enun: 'Describa el tipo de fuente, analice el contenido y comente el contexto histórico de UNA de las fuentes',
        doc: '<b>2.1.</b> «Vender la masa de bienes que han venido a ser propiedad del Estado, no es tan solo cumplir una promesa solemne y dar una garantía positiva a la deuda nacional (…), es abrir una fuente abundantísima de felicidad pública; vivificar una riqueza muerta; desobstruir los canales de la industria y de la circulación; apegar al país por el amor natural y vehemente a todo lo propio (…); es, en fin, identificar con el trono excelso de Isabel II, símbolo de orden y de la libertad (…). [El decreto] se funde en la alta idea de crear una copiosa familia de propietarios, cuyos goces y cuya existencia se apoye principalmente en el triunfo completo de nuestras altas instituciones.»<cite>Juan Álvarez Mendizábal, Exposición a S. M. la Reina Gobernadora, 19 de febrero de 1836. Gaceta de Madrid, n.º 426</cite><br><b>2.2.</b> «Artículo 1. Se declaran en estado de venta (…) todos los predios rústicos y urbanos, censos y foros pertenecientes: al Estado, al clero, a las órdenes militares (…), a cofradías, obras pías y santuarios, (…) a los propios y comunes de los pueblos, a la beneficencia, a la instrucción pública y cualesquiera otros pertenecientes a manos muertas. (…) Artículo 12. Los fondos que se recauden (…) se destinan (…) 1.º A que el gobierno cubra (…) el déficit del presupuesto del Estado (…). 2.º El 50 por 100 de lo restante (…) a la amortización de la Deuda Pública. 3.º El 50 por 100 restante a obras públicas de interés y utilidad generales.»<cite>Ley de 1 de mayo de 1855. Yo, la Reina. El ministro de Hacienda, Pascual Madoz. Gaceta de Madrid, n.º 852</cite>',
        crit: 'Hasta 2,5 puntos: tipo y naturaleza, análisis (no resumen ni paráfrasis) e interpretación en el contexto nacional e internacional. 2.1: fuente primaria, pública y jurídico-política; exposición de Mendizábal a la regente sobre los beneficios de la desamortización. La de 1836 se dirigió a los bienes eclesiásticos para reducir la deuda, pagar la Primera Guerra Carlista y aumentar el apoyo social al liberalismo frente al carlismo. Consecuencias: compraron las clases medias y altas, subieron los arrendamientos, los labradores se convirtieron en jornaleros y no se saneó la Hacienda. Contexto: regencia de M.ª Cristina (1833-1840), Estatuto Real (1834), motín de La Granja (1836), división entre moderados y progresistas, Constitución de 1837 (y la regencia de Espartero). Internacional: Cuádruple Alianza (abril de 1834, Gran Bretaña, Francia, Portugal y España) en apoyo de la causa liberal. 2.2: fuente primaria, pública y jurídico-política; ley de desamortización de Madoz (1855), ya con Isabel II mayor de edad; afectó sobre todo a los bienes municipales y de las órdenes militares (la civil superó a la eclesiástica); finalidad: amortizar deuda y financiar el ferrocarril; al eliminar la propiedad comunal perjudicó a los campesinos más pobres. Contexto: Vicalvarada (1854), Bienio Progresista, motines de subsistencias, Constitución de 1856; últimos años isabelinos (Pacto de Ostende, 1866; la Gloriosa, 1868).' },
      { id: '3', pts: 3, alto: 320, pal: '400-600 palabras', enun: 'Responda a UNA opción. 3.1. Exponga el ordenamiento constitucional y las principales políticas administrativas en la construcción del Estado liberal, abordando también los objetivos y el alcance de la reforma agraria (1833-1855). 3.2. Explique el problema sucesorio en el reinado de Fernando VII y la Primera Guerra Carlista.',
        crit: 'Hasta 3 puntos con desarrollo preciso, ordenado y claro. 3.1: características de la Constitución de 1837 y de la moderada de 1845, los partidos dinásticos, el centralismo y la reforma territorial del Estado (cuestión foral) y los objetivos y resultados de las desamortizaciones. La reforma agraria liberal buscaba liberar la tierra de las trabas del Antiguo Régimen e instaurar la propiedad privada y la economía de mercado: abolición de los señoríos, desvinculación (mayorazgos), desamortización de las tierras de la Iglesia y los ayuntamientos, abolición de la Mesta. Etapas: 1836-1844, Mendizábal, bienes eclesiásticos; 1845-1854, paralización con los moderados (Narváez); 1855-1856, Madoz tras la Vicalvarada (bienes civiles y eclesiásticos). Resultados: más bienes eclesiásticos que civiles, no se creó una clase de medianos propietarios, persistencia del latifundio, empobrecimiento campesino, conflictividad; aumentó la producción y la superficie cultivada pero no la productividad; el atraso agrario frenó la industrialización. 3.2: el pleito dinástico (Ley Sálica y Pragmática Sanción, sucesos de La Granja de 1832), el enfrentamiento entre los defensores de Isabel y de Carlos María Isidro a la muerte de Fernando VII, bases sociales e ideología de cada bando, fases de la guerra (Zumalacárregui, expediciones, Cabrera), Convenio de Vergara (1839) y fin en Morella (1840), apoyo internacional (Cuádruple Alianza).' },
      { id: '4', pts: 2.5, alto: 280, pal: '300-450 palabras', enun: 'Explique y compare los principales procesos de reforma agraria en los siglos XIX y XX',
        crit: 'Hasta 2,5 puntos. Respuesta abierta: se valora refundir datos e ideas y compararlos en su contexto. Reforma agraria liberal del XIX: abolición de los señoríos, desvinculación y desamortizaciones (Godoy, Cádiz y Trienio, Mendizábal 1836, Madoz 1855) con sus objetivos (Hacienda, deuda, guerra, ferrocarril, crear propietarios liberales) y resultados (consolidación del latifundio, proletarización del campesinado, la burguesía compra tierras). Reforma agraria de la Segunda República: Ley de Reforma Agraria de septiembre de 1932 e IRA, objetivo de acabar con el latifundio y asentar campesinos con expropiación indemnizada, lentitud y escaso presupuesto, paralización en el bienio radical-cedista y ocupaciones de tierras con el Frente Popular; contrarreforma franquista. Comparar fines (fiscales y liberales frente a sociales), beneficiarios y resultados.' }
    ]
  }]
};
window.TEMAS.push(T);
})();
