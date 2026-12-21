/* Historia de España · La Segunda República (1931-1936). Basado en los apuntes del profesor y en la PAU de julio de 2024. */
(() => {
const R = String.raw;

/* franja temporal: abril 1931 a julio 1936 (63 meses) */
const etapas = [
  ['Gobierno provisional', 'abr–dic 1931', 8, '#7a8796'],
  ['Bienio reformista', 'izquierdas · Azaña', 23, '#b8453c'],
  ['Bienio radical-cedista', 'centro-derecha · Lerroux y CEDA', 27, '#3b62a3'],
  ['Frente Popular', 'feb–jul 1936', 5, '#a3337a']
];
const total = etapas.reduce((s, e) => s + e[2], 0);
const figEtapas = `<figure><svg viewBox="0 0 680 156" role="img" aria-label="Línea del tiempo de la Segunda República en cuatro etapas">
  ${(() => { let x = 10; return etapas.map(([n, s, m, c], i) => { const w = m / total * 660, last = i === etapas.length - 1, tx = last ? x + w - 3 : x + 4, an = last ? ' text-anchor="end"' : '', g = `<rect x="${x}" y="40" width="${w - 3}" height="34" rx="6" fill="${c}"/>
    <text x="${tx}" y="${i % 2 ? 106 : 28}"${an} font-family="Inter Tight" font-weight="600" font-size="14" fill="${c}">${n}</text>
    <text x="${tx}" y="${i % 2 ? 124 : 96}"${an} font-family="Inter" font-size="12.5" fill="var(--mute)">${s}</text>`; x += w; return g; }).join(''); })()}
  <g font-family="Inter" font-size="12" fill="#fff" font-weight="600"><text x="16" y="62">1931</text><text x="${10 + 8 / total * 660 + 4}" y="62">dic 1931</text><text x="${10 + 31 / total * 660 + 4}" y="62">nov 1933</text><text x="${10 + 58 / total * 660 + 4}" y="62">feb 36</text></g>
  <text x="670" y="148" text-anchor="end" font-family="Caveat" font-size="21" fill="var(--c)">18 jul 1936: golpe →</text>
</svg><figcaption>Duración real de cada etapa: el periodo reformista y el de centro-derecha ocupan casi todo el quinquenio.</figcaption></figure>`;

const icon = (k) => ({
  rel: '<path d="M20 6v28M12 14h16" stroke="currentColor" stroke-width="3" fill="none"/>',
  edu: '<path d="M6 10h12a4 4 0 0 1 4 4v20a3 3 0 0 0-3-3H6zM36 10H24a4 4 0 0 0-4 4v20a3 3 0 0 1 3-3h13z" fill="none" stroke="currentColor" stroke-width="2.4"/>',
  agr: '<path d="M20 36V10M20 16c-6-1-8-5-8-8 5 0 8 3 8 8zm0 0c6-1 8-5 8-8-5 0-8 3-8 8zm0 9c-6-1-8-5-8-8 5 0 8 3 8 8zm0 0c6-1 8-5 8-8-5 0-8 3-8 8z" fill="none" stroke="currentColor" stroke-width="2.2"/>',
  lab: '<circle cx="20" cy="20" r="7" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M20 5v6M20 29v6M5 20h6M29 20h6M9 9l4 4M27 27l4 4M31 9l-4 4M9 31l4-4" stroke="currentColor" stroke-width="2.6"/>',
  aut: '<path d="M8 30l6-18 8 6 6-10 6 22z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>',
  mil: '<path d="M8 24a12 12 0 0 1 24 0zM5 24h30v4H5z" fill="none" stroke="currentColor" stroke-width="2.4"/>'
}[k]);
const reformas = [
  ['rel', 'Religiosa', 'Estado aconfesional, divorcio (1932), Ley de Congregaciones (1933), jesuitas disueltos'],
  ['edu', 'Educativa', 'Escuela pública, laica y gratuita: ~13.000 escuelas, Misiones Pedagógicas'],
  ['agr', 'Agraria', 'Ley de Reforma Agraria (sept. 1932), IRA: expropiar latifundios con indemnización'],
  ['lab', 'Laboral', 'Largo Caballero: jurados mixtos, contratos de trabajo, términos municipales'],
  ['aut', 'Autonómica', 'Estatuto de Cataluña (sept. 1932); vasco en 1936; gallego plebiscitado'],
  ['mil', 'Militar', 'Ley Azaña: retiro voluntario con sueldo íntegro, poder civil por encima']
];
const figReformas = `<figure><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px">${reformas.map(([k, n, d]) => `<div style="display:grid;grid-template-columns:40px minmax(0,1fr);gap:10px;align-items:start;border:1px solid var(--line);border-radius:12px;padding:10px 12px"><svg viewBox="0 0 40 40" width="40" height="40" style="color:var(--c)" aria-hidden="true">${icon(k)}</svg><div><b>${n}</b><br><span style="font-size:14px;color:var(--mute)">${d}</span></div></div>`).join('')}</div><figcaption>Las seis grandes reformas del bienio reformista (1931-1933).</figcaption></figure>`;

const figFuerzas = R`<figure><svg viewBox="0 0 680 190" role="img" aria-label="Fuerzas políticas: izquierda obrera, republicanos de izquierda, centro, derecha y extrema derecha">
  <defs><linearGradient id="spec" x1="0" x2="1"><stop offset="0" stop-color="#b8453c"/><stop offset=".5" stop-color="#9a8f7e"/><stop offset="1" stop-color="#3b62a3"/></linearGradient></defs>
  <rect x="10" y="70" width="660" height="10" rx="5" fill="url(#spec)"/>
  <g font-family="Inter" font-size="13" text-anchor="middle">
  ${[[40, 'CNT-FAI', 'anarquistas', '#b8453c'], [140, 'PSOE · UGT · PCE', 'obreros', '#b8453c'], [270, 'Azaña', 'republicanos de izquierda', '#c2675e'], [380, 'Partido Radical', 'Lerroux · centro', '#9a8f7e'], [500, 'CEDA', 'Gil Robles · católicos', '#3b62a3'], [620, 'Falange · monárquicos', 'Renovación Española, carlistas', '#2c4a7c']].map(([x, a, b, c], i) => `<circle cx="${x}" cy="75" r="9" fill="var(--bg)" stroke="${c}" stroke-width="3"/><text x="${x}" y="${i % 2 ? 112 : 44}" font-weight="600" fill="${c}">${a}</text><text x="${x}" y="${i % 2 ? 130 : 26}" fill="var(--mute)" font-size="12">${b}</text>`).join('')}
  </g>
  <text x="20" y="170" font-family="Caveat" font-size="21" fill="#b8453c">← revolución social</text>
  <text x="660" y="170" font-family="Caveat" font-size="21" fill="#3b62a3" text-anchor="end">antirrepublicanos →</text>
</svg><figcaption>Una república atacada por los dos extremos: la izquierda revolucionaria y la derecha antirrepublicana.</figcaption></figure>`;

const T = {
  asig: 'hesp', id: 'hesp-segunda-republica', titulo: 'La Segunda República', sub: '1931-1936 · Constitución, reformas, bienios y Frente Popular',
  img: 'proclamacion-republica', marca: '1931',
  explica: `
<p>La Segunda República fue <b>el primer régimen plenamente democrático de la historia de España</b>: sufragio universal (también femenino), amplios derechos y un ambicioso programa de <span class="mk">modernización</span>. Duró poco más de cinco años y acabó con un <b>golpe de Estado</b> que desembocó en la Guerra Civil.</p>
${personas([
  ['alcala-zamora', 'Niceto Alcalá-Zamora', '1877-1949', 'Presidente de la República 1931-1936.'],
  ['azana', 'Manuel Azaña', '1880-1940', 'Jefe de Gobierno del bienio reformista; presidente desde 1936.'],
  ['campoamor', 'Clara Campoamor', '1888-1972', 'Defendió en las Cortes el voto femenino.'],
  ['victoria-kent', 'Victoria Kent', '1889-1987', 'Directora general de Prisiones; contra el voto femenino inmediato.'],
  ['largo-caballero', 'Francisco Largo Caballero', '1869-1946', 'Ministro de Trabajo; ala revolucionaria del PSOE.'],
  ['lerroux', 'Alejandro Lerroux', '1864-1949', 'Partido Radical; Gobierno del bienio de centro-derecha.'],
  ['gil-robles', 'José María Gil-Robles', '1898-1980', 'Líder de la CEDA.'],
  ['companys', 'Lluís Companys', '1882-1940', 'President de la Generalitat; 6 de octubre de 1934.'],
  ['calvo-sotelo', 'José Calvo Sotelo', '1893-1936', 'Líder monárquico; su asesinato precipita el golpe.']
], 'Protagonistas')}
${figEtapas}

<h2><span class="n">1</span>La proclamación y el Gobierno provisional (abril-diciembre 1931)</h2>
<h3>Por qué cae la monarquía</h3>
<p>Tras la dictadura de <b>Primo de Rivera</b> (1923-1930), <b>Alfonso XIII</b> quedó desprestigiado por haberla apoyado. En agosto de 1930, republicanos, socialistas y nacionalistas catalanes y gallegos firmaron el <span class="sub">Pacto de San Sebastián</span> para traer la República; su comité revolucionario se convertiría en el Gobierno provisional.</p>
<div class="tl">
<div><b>12 abril 1931</b> Elecciones <span class="mk">municipales</span>: los republicanos ganan en las grandes ciudades. Se leen como un plebiscito contra el rey.</div>
<div><b>14 abril 1931</b> Se proclama la República; Alfonso XIII marcha al exilio. Presidente del Gobierno provisional: <b>Niceto Alcalá-Zamora</b>.</div>
<div><b>28 junio 1931</b> Elecciones a <b>Cortes Constituyentes</b> (unicameral): aplastante victoria republicano-socialista.</div>
<div><b>9 diciembre 1931</b> Se aprueba la <span class="cir">Constitución de 1931</span>.</div>
</div>
<div class="box doc">«Las elecciones celebradas el domingo me revelan claramente que no tengo hoy el amor de mi pueblo […] suspendo deliberadamente el ejercicio del Poder real y me aparto de España, reconociéndola así como única señora de sus destinos.»<cite>Manifiesto de despedida de Alfonso XIII, 13 de abril de 1931</cite></div>
<p>El rey <b>no abdicó</b>: «suspendió» el ejercicio del poder. Es un detalle que gusta en los comentarios de texto.</p>
<h3>El Gobierno provisional</h3>
<p>Muy plural: desde la <b class="c1">derecha republicana</b> (Alcalá-Zamora, Miguel Maura) y el <b class="c4">Partido Radical</b> (Lerroux) hasta los <b class="c2">republicanos de izquierda</b> (Azaña), los <b class="c2">socialistas</b> (Largo Caballero, Prieto, De los Ríos) y nacionalistas catalanes y gallegos. Aprobó decretos urgentes: reforma militar, decretos agrarios (laboreo forzoso, términos municipales), escuelas y creación de la Guardia de Asalto.</p>
<p>Primeros choques: la pastoral del <b>cardenal Segura</b> elogiando a la monarquía (fue expulsado) y la <b>quema de conventos</b> de mayo de 1931, que alejó a muchos católicos del nuevo régimen.</p>

<h2><span class="n">2</span>La Constitución de 1931</h2>
<div class="box doc">«España es una República democrática de trabajadores de toda clase, que se organiza en régimen de Libertad y de Justicia. Los poderes de todos sus órganos emanan del pueblo. La República constituye un Estado integral, compatible con la autonomía de los Municipios y las Regiones.»<cite>Artículo 1.º de la Constitución de 1931</cite></div>
<ul>
<li><b>Soberanía popular</b> («los poderes emanan del pueblo») y <span class="mk">sufragio universal</span> para hombres y mujeres mayores de 23 años.</li>
<li><b>Cortes unicamerales</b> (solo Congreso) con el poder legislativo. Presidente de la República elegido por seis años, que nombra al jefe de Gobierno y puede disolver las Cortes dos veces.</li>
<li><b>Estado integral</b>: ni centralista ni federal; permite <span class="sub">estatutos de autonomía</span>.</li>
<li><b>Estado aconfesional</b> (art. 3: «no tiene religión oficial»), libertad de culto, divorcio, matrimonio civil.</li>
<li>Amplia declaración de derechos, incluidos derechos sociales; la propiedad podía ser <b>expropiada</b> por utilidad social con indemnización.</li>
</ul>
<div class="box def"><b>Sufragio femenino</b>: reconocido por primera vez en 1931 tras el debate entre <b>Clara Campoamor</b> (a favor) y <b>Victoria Kent</b> (que temía la influencia de la Iglesia en el voto femenino). Las mujeres votaron por primera vez en noviembre de 1933.</div>
<div class="box ojo">La Constitución se aprobó <b>sin el apoyo de la derecha católica</b>, sobre todo por los artículos religiosos. Desde el principio una parte de la sociedad no la sintió como propia: es una de las claves del fracaso de la República.</div>

<h2><span class="n">3</span>El bienio reformista (1931-1933)</h2>
<p>Con <b>Alcalá-Zamora</b> como presidente de la República y <b>Manuel Azaña</b> como jefe de Gobierno, gobernó una coalición de <b class="c2">republicanos de izquierda y socialistas</b>. Su objetivo: modernizar y democratizar España. Coincidió con la <b>crisis mundial de 1929</b>, que dificultó la financiación de las reformas.</p>
${figReformas}
<h3>La reforma agraria, la más ambiciosa y la más frustrante</h3>
<p>En el sur predominaban los <b>latifundios</b> de propietarios absentistas y un enorme proletariado de <b>jornaleros</b> en la miseria. La <span class="mk">Ley de Reforma Agraria (septiembre de 1932)</span> permitía expropiar con indemnización y asentar campesinos a cargo del <b>IRA</b> (Instituto de Reforma Agraria). Pero fue lenta, compleja y con poco presupuesto: a final de 1933 se habían asentado muy pocas familias. Resultado: <b class="c2">frustración de los jornaleros</b> y <b class="c1">alarma de los propietarios</b>.</p>
<h3>Oposición y conflictos</h3>
<ul>
<li><b>Por la izquierda</b>: la <b>CNT-FAI</b> (anarquistas) organizó huelgas e insurrecciones. El episodio más grave: <span class="mk3">Casas Viejas</span> (Cádiz, enero de 1933), donde las fuerzas de orden mataron a campesinos, varios de ellos fusilados tras rendirse. Hundió el prestigio de Azaña.</li>
<li><b>Por la derecha</b>: el general <b>Sanjurjo</b> intentó un golpe de Estado en agosto de 1932 (la <span class="mk3">Sanjurjada</span>), que fracasó. La derecha se reorganizó: monárquicos (Renovación Española), carlistas, fascistas (<b>Falange</b>, José Antonio Primo de Rivera) y sobre todo la <b>CEDA</b> de <b>Gil Robles</b>, católica y de masas, que aceptaba la República solo para cambiarla desde dentro.</li>
</ul>
${figFuerzas}
<p>La coalición se rompió en 1933. Alcalá-Zamora disolvió las Cortes y convocó elecciones para <b>noviembre de 1933</b>.</p>

<h2><span class="n">4</span>El bienio radical-cedista o de centro-derecha (1933-1935)</h2>
<p>En las elecciones de 1933, las primeras en que <span class="mk">votaron las mujeres</span>, ganaron las derechas: la <b>CEDA</b> fue el partido más votado y el <b>Partido Radical</b> de Lerroux el segundo. Las izquierdas fueron divididas y los anarquistas hicieron campaña por la abstención. Alcalá-Zamora encargó el Gobierno a <b>Lerroux</b>, con el apoyo parlamentario de la CEDA.</p>
<p><b>Contrarreforma</b>: se paralizó la reforma agraria (y se devolvieron tierras), se suavizó la política religiosa, se anularon o vaciaron leyes laborales y se <b>amnistió a los golpistas de 1932</b>.</p>
<h3>La Revolución de octubre de 1934</h3>
<p>Cuando <b>tres ministros de la CEDA</b> entraron en el Gobierno (4 de octubre de 1934), la izquierda lo vio como la antesala del fascismo (recordaban a Hitler y Dollfuss) y estalló una huelga general revolucionaria:</p>
<ul>
<li><b>Asturias</b>: verdadera revolución obrera de mineros (UGT, CNT y comunistas unidos). El Gobierno envió a la <b>Legión y los Regulares</b> de África dirigidos por el general Franco: <span class="mk3">más de mil muertos</span> y una durísima represión.</li>
<li><b>Cataluña</b>: <b>Lluís Companys</b> proclamó el «Estado catalán dentro de la República federal española». Fracasó, el gobierno catalán fue encarcelado y se <b>suspendió el Estatuto</b>.</li>
</ul>
<p>En 1935 la CEDA ganó peso (Gil Robles ministro de la Guerra, Franco jefe del Estado Mayor). El Partido Radical se hundió por los escándalos de corrupción del <b>estraperlo</b> y del asunto Nombela, y Alcalá-Zamora convocó elecciones para el <b>16 de febrero de 1936</b>.</p>

<h2><span class="n">5</span>El Frente Popular (febrero-julio 1936)</h2>
<p>Las izquierdas se unieron en el <span class="cir">Frente Popular</span> (republicanos de izquierda, socialistas, comunistas, POUM…), siguiendo la estrategia antifascista de la Internacional Comunista. Programa: <b>amnistía</b> para los presos de octubre de 1934 y vuelta a las reformas. Ganaron por un margen estrecho en votos, pero con amplia mayoría de escaños; las derechas ganaron en el interior rural.</p>
<ul>
<li><b>Azaña</b> volvió al Gobierno y en mayo fue elegido <b>presidente de la República</b> (las Cortes destituyeron a Alcalá-Zamora). Jefe de Gobierno: <b>Casares Quiroga</b>.</li>
<li>Se reanudaron las reformas: amnistía, Estatuto catalán restablecido, aceleración de la reforma agraria con <b>ocupaciones masivas de tierras</b> que el IRA legalizó.</li>
<li>Clima de <span class="mk3">violencia política</span>: choques entre pistoleros falangistas y militantes de izquierda. El <b>13 de julio de 1936</b> fue asesinado <b>José Calvo Sotelo</b>, líder monárquico.</li>
</ul>
<h3>El golpe de Estado</h3>
<p>La conspiración militar (dirigida técnicamente por el general <b>Mola</b>, con <b>Sanjurjo</b> como jefe y apoyo de la UME) se preparaba desde la victoria del Frente Popular. El Gobierno alejó a los generales sospechosos (Franco a Canarias, Mola a Navarra, Goded a Baleares), sin éxito. El <b>17 de julio de 1936</b> se sublevó el ejército de África y el 18 la sublevación se extendió a la península. Su fracaso parcial dio paso a la <b>Guerra Civil</b>.</p>

<h2><span class="n">6</span>Claves para el examen: ¿por qué fracasó la República?</h2>
<ul>
<li><b>Contexto internacional</b> hostil: crisis de 1929 y auge de los fascismos en Europa.</li>
<li><b>Reformas profundas en poco tiempo</b>, con poco dinero, que asustaron a las élites (terratenientes, Iglesia, ejército) y frustraron a los jornaleros.</li>
<li><b>Polarización</b>: los extremos (anarquistas y revolucionarios a un lado; monárquicos, fascistas y parte de la CEDA al otro) no aceptaban la República democrática.</li>
<li>Al final, un <b>golpe militar</b> que no aceptó el resultado de las urnas.</li>
</ul>
<div class="box ojo">En la pregunta 4 (transversal) suelen pedir <b>comparar</b>: la Constitución de 1931 con la de 1876 o la de 1978, el voto femenino, la relación Iglesia-Estado o las reformas agrarias (desamortizaciones del XIX frente a la reforma de 1932). Ten preparadas esas comparaciones.</div>
`,
  esquema: R`
<div class="blk"><h4>1931 · Proclamación <small>abril–diciembre</small></h4>${caras([['alcala-zamora', 'Alcalá-Zamora'], ['azana', 'Azaña'], ['campoamor', 'Campoamor']])}<ul>
<li>Pacto de San Sebastián (1930) → <b>municipales 12-IV-1931</b> → <span class="mk">14 de abril</span>: República; Alfonso XIII al exilio</li>
<li>Gobierno provisional: <b>Alcalá-Zamora</b> · Cortes Constituyentes (junio)</li></ul></div>
<div class="blk"><h4>Constitución de 1931 <small>9-XII-1931</small></h4><div class="chips">
<span class="chip">«República de trabajadores»</span><span class="chip">soberanía popular</span><span class="chip"><b>voto femenino</b></span><span class="chip">Cortes unicamerales</span><span class="chip">Estado integral → estatutos</span><span class="chip">aconfesional · divorcio</span><span class="chip">expropiación con indemnización</span></div></div>
<div class="row">
<div class="blk"><h4 style="color:#b8453c">Bienio reformista <small>1931-33 · Azaña</small></h4><ul>
<li>Religiosa · educativa · militar</li><li><b>Agraria</b> (1932, IRA) → frustración</li><li>Laboral (Largo Caballero)</li><li>Estatuto catalán (1932)</li>
<li>⚡ Sanjurjada (1932) · <span class="mk3">Casas Viejas</span> (1933)</li></ul></div>
<div class="blk"><h4 style="color:#3b62a3">Bienio radical-cedista <small>1933-35 · Lerroux + CEDA</small></h4><ul>
<li>Votan las mujeres (nov. 1933)</li><li><b>Contrarreforma</b> y amnistía a Sanjurjo</li>
<li>⚡ <span class="mk3">Octubre 1934</span>: Asturias + Estado catalán</li><li>Estraperlo → elecciones</li></ul></div>
</div>
<div class="blk"><h4 style="color:#a3337a">Frente Popular <small>febrero–julio 1936</small></h4><ul>
<li>Victoria ajustada (16-II-1936) · <b>Azaña</b> presidente · Casares Quiroga</li>
<li>Amnistía, reformas, ocupaciones de tierras · violencia · Calvo Sotelo (13-VII)</li>
<li><span class="cir">17-18 julio 1936</span> golpe (Mola, Sanjurjo, Franco) → Guerra Civil</li></ul></div>
<div class="blk"><h4>Por qué fracasó</h4><div class="chips"><span class="chip">crisis de 1929</span><span class="chip">fascismos</span><span class="chip">reformas rápidas sin dinero</span><span class="chip">polarización</span><span class="chip">golpe militar</span></div></div>`,
  contexto: 'Segunda República (1931-1936): Pacto de San Sebastián 1930; municipales 12-IV-1931; proclamación 14-IV-1931; Gobierno provisional de Alcalá-Zamora; Constituyentes 28-VI-1931; Constitución 9-XII-1931 (república democrática de trabajadores, soberanía popular, Estado integral, aconfesional, unicameral, voto femenino, expropiación con indemnización). Bienio reformista con Azaña: reformas religiosa, educativa, militar, agraria (1932, IRA), laboral, Estatuto catalán 1932; Sanjurjada 1932; Casas Viejas 1933. Bienio radical-cedista 1933-35 (Lerroux, CEDA de Gil Robles): contrarreforma, revolución de octubre de 1934 (Asturias, Companys), estraperlo. Frente Popular febrero 1936; Azaña presidente; Calvo Sotelo asesinado 13-VII-1936; golpe 17-18 de julio de 1936. Contexto internacional: crisis de 1929, ascenso de los fascismos.',
  test: [
    { q: '¿Qué acuerdo firmaron en 1930 republicanos, socialistas y nacionalistas para traer la República?', o: ['El Pacto del Pardo', 'El Pacto de San Sebastián', 'El Pacto de la Moncloa', 'El Pacto de Ostende'], a: 1, e: 'Agosto de 1930. Su comité revolucionario fue el embrión del Gobierno provisional.' },
    { q: '¿Qué elecciones precipitaron la caída de Alfonso XIII?', o: ['Las generales de 1931', 'Las municipales del 12 de abril de 1931', 'Las constituyentes de junio de 1931', 'Un referéndum sobre la monarquía'], a: 1, e: 'Fueron municipales, pero se interpretaron como un plebiscito: los republicanos ganaron en las grandes ciudades.' },
    { q: '¿Quién presidió el Gobierno provisional de la República?', o: ['Manuel Azaña', 'Alejandro Lerroux', 'Niceto Alcalá-Zamora', 'Francisco Largo Caballero'], a: 2, e: 'Alcalá-Zamora, católico y conservador (Derecha Liberal Republicana). Luego fue presidente de la República.' },
    { q: 'La Constitución de 1931 definía España como…', o: ['Un Estado federal', 'Un Estado integral, compatible con la autonomía de municipios y regiones', 'Un Estado centralista', 'Una confederación de repúblicas'], a: 1, e: 'Estado integral: ni federal ni centralista. Permitía estatutos de autonomía.' },
    { q: '¿Cómo eran las Cortes en la Constitución de 1931?', o: ['Bicamerales: Congreso y Senado', 'Unicamerales', 'Corporativas', 'Elegidas por sufragio censitario'], a: 1, e: 'Una sola cámara, el Congreso de los Diputados.' },
    { q: '¿Quién defendió el voto femenino en las Cortes Constituyentes?', o: ['Victoria Kent', 'Clara Campoamor', 'Dolores Ibárruri', 'Federica Montseny'], a: 1, e: 'Clara Campoamor (Partido Radical). Victoria Kent pidió aplazarlo por temor a la influencia de la Iglesia.' },
    { q: '¿En qué elecciones votaron las mujeres por primera vez en España?', o: ['Junio de 1931', 'Noviembre de 1933', 'Febrero de 1936', 'Abril de 1931'], a: 1, e: 'En las generales de noviembre de 1933.' },
    { q: 'Según el artículo 3 de la Constitución de 1931…', o: ['La religión católica es la del Estado', 'El Estado español no tiene religión oficial', 'Se prohíben todas las religiones', 'La Iglesia financia la educación'], a: 1, e: 'Estado aconfesional. Además, divorcio, matrimonio civil y fin de la financiación del clero.' },
    { q: '¿Quién fue el jefe de Gobierno durante el bienio reformista?', o: ['Lerroux', 'Gil Robles', 'Manuel Azaña', 'Casares Quiroga'], a: 2, e: 'Azaña, al frente de una coalición de republicanos de izquierda y socialistas.' },
    { q: '¿Qué organismo debía aplicar la Ley de Reforma Agraria de 1932?', o: ['El IRA (Instituto de Reforma Agraria)', 'El INI', 'Los jurados mixtos', 'La Guardia de Asalto'], a: 0, e: 'El IRA, con un presupuesto insuficiente: los asentamientos fueron muy escasos.' },
    { q: '¿Qué ministro impulsó las reformas laborales (jurados mixtos, contratos de trabajo)?', o: ['Indalecio Prieto', 'Francisco Largo Caballero', 'Fernando de los Ríos', 'Miguel Maura'], a: 1, e: 'Largo Caballero (PSOE-UGT), ministro de Trabajo.' },
    { q: '¿Qué fueron las Misiones Pedagógicas?', o: ['Escuelas religiosas en el campo', 'Iniciativas para llevar la cultura a las zonas rurales', 'Un plan de alfabetización del ejército', 'Becas para estudiar en el extranjero'], a: 1, e: 'Llevaban libros, cine, teatro y museos a los pueblos.' },
    { q: '¿Qué región aprobó su Estatuto de autonomía en 1932?', o: ['País Vasco', 'Galicia', 'Cataluña', 'Andalucía'], a: 2, e: 'Cataluña, en septiembre de 1932. El vasco no se aprobó hasta octubre de 1936, ya en guerra.' },
    { q: '¿Qué fue la «Sanjurjada»?', o: ['Una huelga anarquista', 'El golpe de Estado fallido del general Sanjurjo en agosto de 1932', 'La revolución de Asturias', 'La quema de conventos de 1931'], a: 1, e: 'Fracasó en pocas horas. Sanjurjo fue condenado a muerte, pena conmutada; fue amnistiado en 1934.' },
    { q: '¿Qué suceso de enero de 1933 desprestigió al Gobierno de Azaña?', o: ['Casas Viejas', 'La Semana Trágica', 'El estraperlo', 'El asesinato de Calvo Sotelo'], a: 0, e: 'Represión de una insurrección anarquista en Casas Viejas (Cádiz), con campesinos ejecutados.' },
    { q: '¿Qué partido lideraba José María Gil Robles?', o: ['Falange Española', 'Renovación Española', 'CEDA', 'Partido Radical'], a: 2, e: 'La CEDA (Confederación Española de Derechas Autónomas), católica y de masas.' },
    { q: '¿Quién fundó Falange Española en 1933?', o: ['José Calvo Sotelo', 'José Antonio Primo de Rivera', 'Ramiro Ledesma', 'Emilio Mola'], a: 1, e: 'José Antonio, hijo del dictador. En 1934 se fusionó con las JONS.' },
    { q: '¿Qué hizo el gobierno radical-cedista con las reformas del primer bienio?', o: ['Las amplió', 'Las paralizó o revisó (contrarreforma)', 'Las convirtió en ley constitucional', 'Las mantuvo igual'], a: 1, e: 'Paralizó la reforma agraria, suavizó la política religiosa y amnistió a los golpistas de 1932.' },
    { q: '¿Qué desencadenó la Revolución de octubre de 1934?', o: ['La victoria del Frente Popular', 'La entrada de tres ministros de la CEDA en el Gobierno', 'El golpe de Sanjurjo', 'La aprobación del Estatuto catalán'], a: 1, e: 'La izquierda temía una deriva fascista como en Alemania y Austria.' },
    { q: '¿Dónde tuvo la Revolución de 1934 su mayor fuerza?', o: ['Andalucía', 'Madrid', 'Asturias', 'Valencia'], a: 2, e: 'Los mineros asturianos se hicieron con la cuenca minera y parte de Oviedo. La represión, con tropas de África, fue durísima.' },
    { q: '¿Qué proclamó Lluís Companys en octubre de 1934?', o: ['La independencia de Cataluña', 'El Estado catalán dentro de la República federal española', 'La República catalana como Estado de la Federación Ibérica', 'El fin del Estatuto'], a: 1, e: 'Fracasó, y el Estatuto quedó suspendido. (Lo de la «Federación Ibérica» fue Macià en 1931).' },
    { q: '¿Qué escándalo hundió al Partido Radical en 1935?', o: ['El estraperlo', 'Casas Viejas', 'Matesa', 'El caso Dreyfus'], a: 0, e: 'Corrupción en torno a una ruleta trucada, junto con el asunto Nombela.' },
    { q: '¿Qué prometía el programa del Frente Popular de 1936?', o: ['La revolución social inmediata', 'Amnistía para los presos de octubre de 1934 y volver a las reformas', 'Volver a la monarquía', 'Un régimen de partido único'], a: 1, e: 'Era un acuerdo electoral de republicanos de izquierda, socialistas y comunistas.' },
    { q: '¿Quién fue presidente de la República desde mayo de 1936?', o: ['Alcalá-Zamora', 'Manuel Azaña', 'Largo Caballero', 'Martínez Barrio'], a: 1, e: 'Las Cortes destituyeron a Alcalá-Zamora y eligieron a Azaña.' },
    { q: '¿Qué asesinato del 13 de julio de 1936 aceleró el golpe militar?', o: ['El de Calvo Sotelo', 'El de José Antonio Primo de Rivera', 'El de Eduardo Dato', 'El de Canalejas'], a: 0, e: 'Líder monárquico de Renovación Española, asesinado por guardias de asalto y militantes socialistas tras el asesinato del teniente Castillo.' },
    { q: '¿Qué general era el «director» de la conspiración de 1936?', o: ['Franco', 'Mola', 'Goded', 'Queipo de Llano'], a: 1, e: 'Emilio Mola, desde Pamplona. Sanjurjo debía ser el jefe, pero murió en un accidente de avión el 20 de julio.' }
  ],
  pau: [{
    corto: 'Julio 2024 · II República',
    fuente: 'PAU Julio 2024 · Historia de España (adaptado al formato PAU 2027)',
    intro: 'Mismo examen que salió en julio de 2024, organizado como el modelo de 2027: definiciones, comentario de fuente, tema y pregunta transversal. Escribe como en el examen y pulsa «Corregir».',
    orto: 'A partir de la tercera falta de ortografía se descuentan 0,10 puntos por falta, hasta un máximo de 1 punto. Por errores de redacción, presentación, coherencia, cohesión, léxico o gramática se puede descontar hasta 0,5 puntos. El descuento total máximo es de 1 punto.',
    preguntas: [
      { id: '1', pts: 2, alto: 150, pal: '60-100 palabras por concepto',
        enun: 'Defina DOS de los conceptos siguientes: Republicanismo · Democracia · Sufragio femenino · Estado integral',
        crit: 'Obtendrán 2 puntos (1 por concepto) quienes definan dos conceptos de forma clara y sepan situarlos históricamente. Republicanismo: ideología y movimiento político que postula el gobierno de la nación como república, competencia de toda la ciudadanía como expresión de la voluntad soberana del pueblo; opuesto a la monarquía, la oligarquía y la dictadura, protege la libertad y la igualdad ante la ley. Democracia: sistema en el que la soberanía reside en el pueblo y se ejerce mediante sufragio universal directa o indirectamente por representantes; exige separación efectiva de poderes y derechos colectivos, laborales o sociales constitucionalizados (y sufragio femenino, que la diferencia de un sistema liberal no democrático como la Restauración); en el siglo XX España fue democrática durante la II República (1931-1936) y desde la Constitución de 1978. Sufragio femenino: derecho de voto de las mujeres, reconocido por primera vez en la Constitución de 1931 tras el debate entre Clara Campoamor y Victoria Kent; votaron por primera vez en noviembre de 1933. Estado integral: modelo territorial de la Constitución de 1931, ni centralista ni federal, compatible con la autonomía de municipios y regiones mediante estatutos (Cataluña 1932, País Vasco 1936). Si responde más de dos, solo se corrigen los dos primeros.' },
      { id: '2', pts: 2.5, alto: 260, pal: '250-350 palabras',
        enun: 'Describa el tipo de fuente, analice el contenido y comente el contexto histórico de las fuentes',
        doc: '<b>Documento A.</b> «El Gobierno provisional de la República ha tomado el Poder sin tramitación y sin resistencia ni oposición protocolaria alguna; es el pueblo quien le ha elevado a la posición en que se halla, y es él quien en toda España le rinde acatamiento e inviste de autoridad. En su virtud, el Presidente del Gobierno provisional de la República, asume desde este momento la jefatura del Estado con el asentimiento de las fuerzas políticas triunfantes y de la voluntad popular […]. Interpretando el deseo inequívoco de la Nación, el Comité de las fuerzas políticas coaligadas para la instauración del nuevo régimen, designa a D. Niceto Alcalá Zamora y Torres para el cargo de Presidente del Gobierno provisional de la República.»<cite>Decreto del Comité Político de la República, Madrid, 14 de abril de 1931, Gaceta de Madrid, n.º 105, 15-IV-1931</cite><br><b>Documento B.</b> «Artículo 1.º España es una República democrática de trabajadores de toda clase, que se organiza en régimen de Libertad y de Justicia. Los poderes de todos sus órganos emanan del pueblo. La República constituye un Estado integral, compatible con la autonomía de los Municipios y las Regiones. […] Artículo 2.º Todos los españoles son iguales ante la ley. Artículo 3.º El Estado español no tiene religión oficial. […] Artículo 6.º España renuncia a la guerra como instrumento de política nacional.»<cite>Constitución de la República española, 9 de diciembre de 1931, Gaceta de Madrid, n.º 344</cite>',
        crit: 'Tipo de fuente (hasta 0,5): ambas son fuentes primarias, públicas y de naturaleza jurídica; el Decreto es una disposición legal de nombramiento de Niceto Alcalá-Zamora como presidente del Ejecutivo; destinatarios: los ciudadanos españoles del nuevo régimen tras las elecciones municipales y el 14 de abril de 1931; el segundo es un fragmento de las Disposiciones Generales de la Constitución aprobada por las Cortes Constituyentes el 9 de diciembre de 1931. Análisis del contenido (hasta 1): idea principal del documento A, el nombramiento de Alcalá-Zamora (fundador de Derecha Liberal Republicana) como presidente del Gobierno provisional; ideas secundarias: la legitimación del nuevo régimen por la voluntad popular (soberanía popular) tras la ruptura con la monarquía, y el acuerdo de las fuerzas republicanas del Pacto de San Sebastián (agosto de 1930). Idea principal del documento B, el establecimiento jurídico de la naturaleza del nuevo régimen; secundarias: carácter democrático y social basado en la soberanía popular, igualdad ante la ley, autonomía de los territorios (Estado integral), aconfesionalidad, pacifismo y primacía del Derecho internacional. No se debe resumir ni parafrasear. Contexto histórico (hasta 1): nacional, la crisis del liberalismo de la Restauración, la dictadura de Primo de Rivera y el desprestigio de Alfonso XIII; internacional, el ascenso de los fascismos en la Europa de entreguerras y la crisis económica mundial tras el crac de 1929.' },
      { id: '3', pts: 3, alto: 320, pal: '400-600 palabras',
        enun: 'Exponga la instauración de la Segunda República española en 1931 e indique las principales etapas políticas y reformas de este período, en relación con las fuentes',
        crit: 'Obtendrá hasta 3 puntos quien desarrolle los aspectos fundamentales usando las fuentes como punto de partida: los acontecimientos de la instauración desde las elecciones municipales y el 14 de abril de 1931; la formación de las Cortes Constituyentes en julio; las principales características de la Constitución aprobada el 9 de diciembre; las etapas políticas del periodo republicano (Gobierno provisional, bienio reformista, bienio radical-cedista, Frente Popular), insistiendo en las reformas políticas, educativas y sociales más señaladas aprobadas bajo el Gobierno de Manuel Azaña, incluida la aprobación del voto femenino. Se valoran antecedentes y consecuentes (golpe de julio de 1936).' },
      { id: '4', pts: 2.5, alto: 280, pal: '300-450 palabras',
        enun: 'Explique y compare los procesos de cambio político democrático en 1931 y a partir de 1977 en España',
        crit: 'Obtendrá hasta 2,5 puntos quien explique comparativamente los procesos de cambio político democrático de 1931 y de 1977-1978, incidiendo en las principales características de las Constituciones de 1931 y 1978 (forma de Estado: república frente a monarquía parlamentaria; modelo territorial: Estado integral frente a Estado de las autonomías; relación Iglesia-Estado: aconfesionalidad laicista frente a aconfesionalidad con cooperación; Cortes unicamerales frente a bicamerales; origen: ruptura rápida en 1931 frente a reforma pactada y consenso en la Transición). La respuesta es abierta y admite diversos razonamientos correctos; se valora que el alumno sepa refundir datos e ideas propios y de las fuentes, así como el conjunto de la composición y la redacción.' }
    ]
  }]
};
window.TEMAS.push(T);
})();
