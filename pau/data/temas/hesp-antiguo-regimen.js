/* Historia de España · La crisis del Antiguo Régimen (1808-1833). Apuntes del profesor + PAU julio 2024 y julio 2026. */
(() => {
const R = String.raw;

/* Cortes de Cádiz frente a la monarquía absoluta: quién tiene el poder */
const figPoderes = `<figure><svg viewBox="0 0 680 250" role="img" aria-label="Comparación entre la monarquía absoluta y la Constitución de 1812">
  <g font-family="Inter" font-size="13">
    <text x="160" y="22" text-anchor="middle" font-family="Inter Tight" font-weight="600" font-size="16" fill="currentColor">Antiguo Régimen</text>
    <circle cx="160" cy="100" r="46" fill="#8f4a42"/><text x="160" y="96" text-anchor="middle" fill="#fff" font-weight="600">REY</text><text x="160" y="113" text-anchor="middle" fill="#fff" font-size="11.5">soberano absoluto</text>
    ${['legisla', 'gobierna', 'juzga'].map((t, i) => `<path d="M160 146 L${70 + i * 90} 196" stroke="#8f4a42" stroke-width="2"/><rect x="${32 + i * 90}" y="196" width="76" height="30" rx="15" fill="none" stroke="#8f4a42"/><text x="${70 + i * 90}" y="216" text-anchor="middle" fill="currentColor">${t}</text>`).join('')}
    <text x="160" y="246" text-anchor="middle" fill="var(--mute)" font-size="12">sociedad de estamentos: nobleza, clero, pueblo</text>
    <path d="M318 120h44" stroke="var(--mute)" stroke-width="2" marker-end="url(#ar)"/><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--mute)"/></marker></defs>
    <text x="340" y="108" text-anchor="middle" fill="var(--mute)" font-size="12">1812</text>
    <text x="520" y="22" text-anchor="middle" font-family="Inter Tight" font-weight="600" font-size="16" fill="currentColor">Constitución de Cádiz</text>
    <rect x="450" y="44" width="140" height="40" rx="20" fill="#a8854f"/><text x="520" y="69" text-anchor="middle" fill="#fff" font-weight="600">NACIÓN soberana (art. 3)</text>
    <path d="M520 84v24M430 108h180M430 108v18M520 108v18M610 108v18" stroke="#a8854f" stroke-width="2" fill="none"/>
    ${[['Legislativo', 'Cortes + rey', 430], ['Ejecutivo', 'rey', 520], ['Judicial', 'tribunales', 610]].map(([a, b, x]) => `<rect x="${x - 44}" y="126" width="88" height="48" rx="12" fill="none" stroke="#a8854f"/><text x="${x}" y="146" text-anchor="middle" fill="currentColor" font-weight="600">${a}</text><text x="${x}" y="163" text-anchor="middle" fill="var(--mute)" font-size="12">${b}</text>`).join('')}
    <text x="520" y="204" text-anchor="middle" fill="currentColor">ciudadanos iguales ante la ley</text>
    <text x="520" y="224" text-anchor="middle" fill="var(--mute)" font-size="12">sufragio universal masculino indirecto · Milicia Nacional</text>
  </g></svg><figcaption>El gran cambio de Cádiz: la soberanía pasa del rey a la nación y el poder se divide.</figcaption></figure>`;

/* péndulo del reinado de Fernando VII */
const figPendulo = `<figure><svg viewBox="0 0 680 170" role="img" aria-label="Alternancia entre absolutismo y liberalismo de 1808 a 1833">
  <line x1="20" y1="85" x2="660" y2="85" stroke="var(--line)" stroke-width="2"/>
  <text x="20" y="20" font-family="Inter" font-size="12" fill="#2f5fa8">▲ liberalismo</text><text x="20" y="162" font-family="Inter" font-size="12" fill="#8f4a42">▼ absolutismo</text>
  ${[[1808, 1814, 1, 'Guerra · Cádiz'], [1814, 1820, -1, 'Sexenio absolutista'], [1820, 1823, 1, 'Trienio liberal'], [1823, 1833, -1, 'Década ominosa']].map(([a, b, s, t]) => {
    const x = 20 + (a - 1808) / 25 * 640, w = (b - a) / 25 * 640, y = s > 0 ? 35 : 85, c = s > 0 ? '#2f5fa8' : '#8f4a42';
    return `<rect x="${x + 2}" y="${y}" width="${w - 4}" height="50" rx="8" fill="${c}" opacity=".85"/><text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" font-family="Inter Tight" font-weight="600" font-size="13" fill="#fff">${t}</text><text x="${x + w / 2}" y="${y + 39}" text-anchor="middle" font-family="Inter" font-size="11.5" fill="#fff">${a}-${b}</text>`;
  }).join('')}
  <text x="${20 + 12 / 25 * 640}" y="160" text-anchor="middle" font-family="Caveat" font-size="19" fill="var(--gold)">Riego, 1820 ↑</text>
  <text x="${20 + 15 / 25 * 640}" y="30" text-anchor="middle" font-family="Caveat" font-size="19" fill="var(--gold)">↓ Cien Mil Hijos de San Luis, 1823</text>
</svg><figcaption>El péndulo de Fernando VII: cada cambio llega por la fuerza (un pronunciamiento o una invasión).</figcaption></figure>`;

/* árbol de la cuestión sucesoria */
const figSucesion = `<figure><svg viewBox="0 0 680 210" role="img" aria-label="Árbol de la cuestión sucesoria entre Isabel y Carlos María Isidro">
  <g font-family="Inter" font-size="13" text-anchor="middle">
    <rect x="270" y="10" width="140" height="44" rx="12" fill="none" stroke="currentColor"/><text x="340" y="30" font-weight="600" fill="currentColor">Carlos IV</text><text x="340" y="46" font-size="11.5" fill="var(--mute)">Pragmática Sanción 1789</text>
    <path d="M340 54v20M180 74h320M180 74v16M500 74v16" stroke="var(--mute)" fill="none"/>
    <rect x="100" y="90" width="160" height="44" rx="12" fill="none" stroke="currentColor"/><text x="180" y="110" font-weight="600" fill="currentColor">Fernando VII</text><text x="180" y="126" font-size="11.5" fill="var(--mute)">publica la Pragmática (1830)</text>
    <rect x="410" y="90" width="180" height="44" rx="12" fill="#8f4a42"/><text x="500" y="110" font-weight="600" fill="#fff">Carlos María Isidro</text><text x="500" y="126" font-size="11.5" fill="#fff">hermano · Ley Sálica</text>
    <path d="M180 134v22" stroke="var(--mute)"/><text x="268" y="150" font-size="11.5" fill="var(--mute)">+ M.ª Cristina de Borbón</text>
    <rect x="100" y="156" width="160" height="44" rx="12" fill="#2f5fa8"/><text x="180" y="176" font-weight="600" fill="#fff">Isabel II (n. 1830)</text><text x="180" y="192" font-size="11.5" fill="#fff">liberales · «isabelinos»</text>
    <text x="500" y="176" font-weight="600" fill="#8f4a42">carlistas</text><text x="500" y="194" font-size="12" fill="var(--mute)">«Dios, Patria, Rey» y fueros</text>
    <text x="340" y="182" font-family="Caveat" font-size="22" fill="var(--gold)">⚔ 1833: guerra</text>
  </g></svg><figcaption>La Pragmática Sanción permitía reinar a las mujeres; la Ley Sálica de Felipe V lo impedía. De ahí nace el carlismo.</figcaption></figure>`;

const T = {
  asig: 'hesp', id: 'hesp-antiguo-regimen', titulo: 'La crisis del Antiguo Régimen', sub: '1808-1833 · Guerra de la Independencia, Cortes de Cádiz y Fernando VII',
  img: 'tres-mayo', marca: '1808',
  explica: `
<p>En 1808 empieza la <b>Historia Contemporánea de España</b>. En apenas 25 años el país vive una <span class="mk">invasión</span>, una <span class="mk">revolución liberal</span> (las Cortes de Cádiz), la <b>vuelta al absolutismo</b>, otra revolución y otra vuelta atrás, y pierde casi todo su imperio americano. Es el choque entre el <b class="c2">Antiguo Régimen</b> (rey absoluto, sociedad de estamentos) y el <b class="c1">liberalismo</b> (soberanía nacional, Constitución, igualdad ante la ley).</p>
${personas([
  ['carlos-iv', 'Carlos IV', '1748-1819', 'Rey desprestigiado; abdica en Aranjuez y en Bayona.'],
  ['godoy', 'Manuel Godoy', '1767-1851', 'Valido todopoderoso, odiado por nobles y clero.'],
  ['fernando-vii', 'Fernando VII', '1784-1833', '«El Deseado» y luego «el Felón».'],
  ['jose-bonaparte', 'José I Bonaparte', '1768-1844', 'Hermano de Napoleón, rey de 1808 a 1813.'],
  ['riego', 'Rafael del Riego', '1784-1823', 'Su pronunciamiento abre el Trienio Liberal.'],
  ['bolivar', 'Simón Bolívar', '1783-1830', 'Líder de la independencia americana.']
])}
${etapas([['Guerra y Cortes de Cádiz', '1808-14', 6, '#5b7fae'], ['Sexenio absolutista', '1814-20', 6, '#8f4a42'], ['Trienio liberal', '1820-23', 3, '#2f5fa8'], ['Década ominosa', '1823-33', 10, '#6e3a34']], 'Las cuatro etapas del tema, con su duración real.')}

<h2><span class="n">1</span>La crisis de la monarquía de Carlos IV</h2>
<p>La monarquía de <b>Carlos IV</b> estaba muy desprestigiada. El poder real lo ejercía el valido <b>Manuel Godoy</b>, protegido de la reina María Luisa de Parma. El descontento crecía por:</p>
<ul>
<li>La <b>desamortización de Godoy</b> (venta de bienes de obras pías) para tapar el déficit, que lo enfrentó con la Iglesia.</li>
<li>La <b>subordinación a Napoleón</b>: derrota de <span class="mk3">Trafalgar (1805)</span>, que hundió la armada, y el <span class="sub">Tratado de Fontainebleau (1807)</span>, que permitía a las tropas francesas cruzar España para invadir Portugal.</li>
</ul>
<p>Contra Godoy se organizó el <b>partido fernandino</b> de nobles y clérigos. Tras el fracasado <b>proceso de El Escorial (1807)</b>, llegó el <span class="cir">Motín de Aranjuez</span> (17-19 de marzo de 1808): cae Godoy y <b>Carlos IV abdica en su hijo Fernando</b>.</p>
<div class="box clave"><b>Las abdicaciones de Bayona (mayo de 1808).</b> Napoleón reúne a la familia real en Bayona: Fernando VII devuelve la corona a su padre, y Carlos IV se la cede a Napoleón, que la entrega a su hermano <b>José I Bonaparte</b>. España queda sin rey legítimo: es el <span class="mk">vacío de poder</span> que explica todo lo que viene después.</div>

<h2><span class="n">2</span>La Guerra de la Independencia (1808-1814)</h2>
${foto('dos-mayo', 'Goya, <i>El 2 de mayo de 1808 en Madrid</i> (La carga de los mamelucos), 1814. Museo del Prado.')}
<p>El <b>2 de mayo de 1808</b> el pueblo de Madrid se alza al ver salir a los últimos miembros de la familia real. Las tropas de <b>Murat</b> lo reprimen con dureza: los fusilamientos de esa noche los pintó Goya.</p>
${foto('tres-mayo', 'Goya, <i>El 3 de mayo en Madrid</i> o «Los fusilamientos», 1814. Museo del Prado.')}
<p>La insurrección se extiende y en cada lugar se forman <b>juntas</b> que asumen el poder en nombre de Fernando VII. Las palabras clave son <i>nación, patria, rey y religión</i>.</p>
<h3>Tres fases de la guerra</h3>
<div class="vs">
<div><h4>1808-1809 · Resistencia</h4><ul><li>Victoria española en <b>Bailén</b> (julio 1808): José I abandona Madrid.</li><li>Napoleón entra con 150.000 hombres (dic. 1808).</li><li>Sitios heroicos: Zaragoza, Gerona.</li></ul></div>
<div><h4>1809-1812 · Dominio francés</h4><ul><li>Victoria francesa en <b>Ocaña</b> (1809).</li><li>Casi toda España ocupada salvo <b>Cádiz</b> y Alicante.</li><li>Auge de la <b>guerrilla</b>.</li></ul></div>
<div><h4>1812-1814 · Derrota francesa</h4><ul><li>Napoleón retira tropas para Rusia.</li><li>Wellington vence en <b>Arapiles</b> (1812) y <b>Vitoria</b> (1813).</li><li><b>Tratado de Valençay</b> (1813): Fernando VII vuelve.</li></ul></div>
</div>
<p>La <b>guerrilla</b> fue la gran novedad: partidas de campesinos, curas o comerciantes que conocían el terreno, atacaban por sorpresa y desgastaban al ejército francés sin presentar batalla.</p>
<h3>Patriotas y afrancesados</h3>
<div class="vs">
<div><h4 class="c4">Afrancesados</h4><p>Ilustrados y funcionarios que apoyaron a José I creyendo que traería reformas. José I aprobó el <b>Estatuto de Bayona</b> (1808), una <span class="sub">carta otorgada</span> con algunos derechos. Tras 1814 marcharon al <b>exilio</b>.</p></div>
<div><h4 class="c1">Patriotas liberales</h4><p>Lucharon contra Napoleón y vieron la guerra como la ocasión para <b>reformar</b> el país con una Constitución.</p></div>
<div><h4 class="c2">Patriotas absolutistas</h4><p>Lucharon por el rey y la religión, pero querían <b>volver al orden antiguo</b> sin reformas («serviles»).</p></div>
</div>

<h2><span class="n">3</span>Las Cortes de Cádiz y la Constitución de 1812</h2>
<p>Las juntas formaron una <b>Junta Central</b> y luego una Regencia, que convocó <b>Cortes generales y extraordinarias</b> en <b>Cádiz</b>, ciudad defendida por el mar y la flota británica. Se reunieron desde el <b>24 de septiembre de 1810</b>, en una cámara única y sin estamentos. Muchos diputados fueron suplentes elegidos en Cádiz, ciudad comercial y liberal: por eso dominaron los <b class="c1">liberales</b> frente a los <b class="c2">absolutistas</b> y los <b class="c4">jovellanistas</b> (moderados).</p>
<div class="box doc">«Los diputados que componen este Congreso, y que representan la Nación española, se declaran legítimamente constituidos en Cortes generales y extraordinarias, y que reside en ellas la soberanía nacional.»<cite>Primer decreto de las Cortes, 24 de septiembre de 1810</cite></div>
<p><b>Obra legislativa</b> (ruptura con el Antiguo Régimen): <span class="mk">soberanía nacional</span>, <b>libertad de imprenta</b> (1810), igualdad ante la ley, abolición de los <b>señoríos jurisdiccionales</b>, de la tortura y de la <b>Inquisición</b> (1813), primeras medidas desamortizadoras y libertad económica.</p>
${figPoderes}
<h3>La Constitución de 1812, «la Pepa»</h3>
<p>Promulgada el <b>19 de marzo de 1812</b> (día de San José). Principios:</p>
<ul>
<li><b>Soberanía nacional</b> (art. 3): el poder reside en la nación.</li>
<li><b>División de poderes</b>: legislativo en las Cortes con el rey; ejecutivo en el rey; judicial en los tribunales.</li>
<li><b>Monarquía moderada</b>: el rey tiene solo veto suspensivo y no puede disolver las Cortes.</li>
<li><b>Sufragio universal masculino indirecto</b> (mayores de 25 años, en tres grados: parroquia, partido y provincia).</li>
<li>Derechos dispersos por el texto (propiedad, libertad de imprenta, garantías procesales).</li>
<li><span class="mk3">Confesionalidad católica</span> (art. 12): prohíbe otros cultos. Concesión a los diputados eclesiásticos.</li>
<li><b>Milicia Nacional</b>: ciudadanos armados para defender la Constitución.</li>
</ul>
<div class="box ojo">Vigencia corta y discontinua: <b>1812-1814</b>, <b>1820-1823</b> y <b>1836-1837</b>. Su valor fue sobre todo <b>simbólico</b>: un mito para el liberalismo europeo y americano.</div>

<h2><span class="n">4</span>El reinado de Fernando VII (1814-1833)</h2>
${figPendulo}
<h3>El Sexenio absolutista (1814-1820)</h3>
<p>Fernando VII vuelve en 1814 en un contexto europeo favorable al absolutismo (derrota de Napoleón, <b>Santa Alianza</b>). En Valencia recibe el <b>Manifiesto de los Persas</b>, firmado por 69 diputados absolutistas, y dicta el <span class="cir">Decreto de 4 de mayo de 1814</span>: un auténtico <b>golpe de Estado</b> que anula la Constitución y toda la obra de Cádiz.</p>
<ul><li>Vuelven la Inquisición, los consejos, los señoríos, la Mesta y los gremios.</li>
<li>Represión de liberales y afrancesados: <b>primer exilio</b> de la España contemporánea.</li>
<li>Gobiernos inestables dominados por la <b>camarilla</b>; <b>quiebra de la Hacienda</b> y guerra en América.</li>
<li>Los liberales conspiran mediante <span class="sub">pronunciamientos</span> (Espoz y Mina, Porlier, Lacy…), que fracasan.</li></ul>
<h3>El Trienio liberal (1820-1823)</h3>
${ficha('riego', 'Rafael del Riego', 'Pronunciamiento de Las Cabezas de San Juan, 1 de enero de 1820', 'Las tropas que debían embarcar hacia América se sublevan y proclaman la Constitución de 1812. El 7 de marzo de 1820 Fernando VII tiene que jurarla.', 'La Constitución, sí, la constitución basta para apaciguar a nuestros hermanos de América')}
<p>Se restablecen las reformas de Cádiz: supresión de la Inquisición, <b>Milicia Nacional</b>, desamortización de bienes de monasterios, supresión de mayorazgos, libertad de industria. La política se expresa en la <b>prensa</b> y las <b>sociedades patrióticas</b>.</p>
<p>Pero el liberalismo se divide: <b class="c1">moderados o doceañistas</b> (pactar con el rey, reformar la Constitución con sufragio censitario y dos cámaras) y <b class="c2">exaltados o veinteañistas</b> (aplicar la Constitución de 1812 y reformas más radicales). Problemas: intrigas del rey, guerrilla realista, crisis económica, intento de golpe de la Guardia Real (1822).</p>
<p>La <b>Santa Alianza</b> (Congreso de Verona) encarga a Francia la intervención: los <span class="mk3">Cien Mil Hijos de San Luis</span>, dirigidos por el duque de Angulema, invaden España en abril de 1823 y reponen a Fernando VII como rey absoluto.</p>
<h3>La Década ominosa (1823-1833)</h3>
<p>Con el decreto del <b>1 de octubre de 1823</b> Fernando VII anula todo lo hecho por el gobierno constitucional. Riego es ejecutado en Madrid. Represión: comisiones militares, <b>Voluntarios Realistas</b>, Juntas de Fe y entre 15.000 y 20.000 exiliados. En 1831 <b>Torrijos</b> es fusilado en Málaga tras intentar un desembarco liberal.</p>
${foto('torrijos', 'Antonio Gisbert, <i>Fusilamiento de Torrijos y sus compañeros en las playas de Málaga</i>, 1888. Museo del Prado. Salió como fuente en la PAU de julio de 2026.')}
<p>Aun así, la ruina obliga a modernizar algo: el ministro <b>López Ballesteros</b> hace los primeros <b>presupuestos del Estado</b> (1828), se crea el <b>Consejo de Ministros</b> y el Banco de San Fernando. Los absolutistas más radicales («apostólicos») se agrupan en torno al hermano del rey, <b>Carlos María Isidro</b> (revuelta de los <i>malcontents</i> en Cataluña, 1827).</p>
<h3>La cuestión sucesoria</h3>
${figSucesion}
<p>En 1830, ante el embarazo de su cuarta esposa, <b>María Cristina de Borbón</b>, Fernando VII publica la <span class="sub">Pragmática Sanción</span> (aprobada en 1789 y nunca publicada), que deroga la <b>Ley Sálica</b> de Felipe V y permite reinar a las mujeres. Nace <b>Isabel</b>. En los <b>sucesos de La Granja</b> (1832) los carlistas consiguen que el rey enfermo la derogue, pero se recupera y la restablece. Al morir el rey (<b>29 de septiembre de 1833</b>) Isabel II, con tres años, es proclamada reina: empieza la <b>Primera Guerra Carlista</b>.</p>

<h2><span class="n">5</span>La independencia de la América española</h2>
<p><b>Causas</b>: el control borbónico del siglo XVIII, el descontento de los <b>criollos</b> (desplazados por los peninsulares), el ejemplo de la independencia de EE. UU. (1776) y de la Revolución francesa, el interés británico por comerciar libremente y, sobre todo, el <span class="mk">vacío de poder de 1808</span>.</p>
<div class="tl">
<div><b>1810</b> Juntas de Caracas, Buenos Aires y Bogotá. Venezuela declara la independencia en 1811.</div>
<div><b>1814-1815</b> Fernando VII envía expediciones (Morillo) y recupera casi todo salvo el Río de la Plata.</div>
<div><b>1816-1824</b> Campañas de <b>San Martín</b> (Chile, 1817-1818) y <b>Bolívar</b>; México independiente con Iturbide (1821).</div>
<div><b>1824</b> Batalla de <b>Ayacucho</b>: fin del imperio continental. Solo quedan Cuba, Puerto Rico y Filipinas.</div>
</div>
<p><b>Consecuencias</b>: ruina de la Hacienda, pérdida de mercados y de metales preciosos, y nacimiento de los Estados hispanoamericanos dominados por las élites criollas.</p>
<div class="box ojo">Preguntas transversales que salen de aquí: el <b>papel del Ejército y los pronunciamientos</b> en los siglos XIX y XX (de Riego al 23-F), los enfrentamientos entre <b>liberales y absolutistas</b>, la <b>soberanía nacional</b> frente a la soberanía del rey, y las <b>constituciones</b> españolas comparadas.</div>
`,
  esquema: `
<div class="blk"><h4>1808 · Crisis de la monarquía <small>Carlos IV y Godoy</small></h4>
${caras([['carlos-iv', 'Carlos IV'], ['godoy', 'Godoy'], ['fernando-vii', 'Fernando VII'], ['jose-bonaparte', 'José I']])}
<ul><li>Trafalgar (1805) · Fontainebleau (1807) · El Escorial (1807)</li><li><b>Motín de Aranjuez</b> (marzo 1808) → abdica Carlos IV</li><li><span class="mk">Abdicaciones de Bayona</span> → José I · Estatuto de Bayona (carta otorgada)</li></ul></div>
<div class="row">
<div class="blk"><h4>Guerra de la Independencia <small>1808-1814</small></h4><ul><li>2 de mayo · juntas → Junta Central</li><li>Bailén 1808 · Ocaña 1809 · Arapiles 1812 · Vitoria 1813</li><li><b>Guerrilla</b> · afrancesados vs patriotas</li><li>Tratado de Valençay (1813)</li></ul></div>
<div class="blk"><h4>Cortes de Cádiz <small>1810-1813</small></h4><ul><li><b>Soberanía nacional</b> (24-IX-1810)</li><li>Libertad de imprenta · fin de señoríos e Inquisición</li><li><span class="cir">Constitución 1812</span>: división de poderes, sufragio universal masc. indirecto, confesional, Milicia Nacional</li></ul></div>
</div>
<div class="blk"><h4>Fernando VII <small>1814-1833</small></h4>
<div class="chips"><span class="chip"><b>1814</b> Manifiesto de los Persas + Decreto de Valencia → absolutismo</span><span class="chip"><b>1820</b> Riego → Trienio (moderados vs exaltados)</span><span class="chip"><b>1823</b> Cien Mil Hijos de San Luis → Década ominosa</span><span class="chip">López Ballesteros: presupuestos</span><span class="chip"><b>1830</b> Pragmática Sanción → Isabel</span><span class="chip"><b>1833</b> muere → guerra carlista</span></div></div>
<div class="blk"><h4>Independencia de América <small>1810-1824</small></h4><ul><li>Criollos · vacío de poder · EE. UU. y Francia · Reino Unido</li><li>Bolívar, San Martín, Iturbide → <b>Ayacucho 1824</b></li><li>Quedan Cuba, Puerto Rico y Filipinas</li></ul></div>`,
  contexto: 'Crisis del Antiguo Régimen 1808-1833: Carlos IV y Godoy; Trafalgar 1805; Fontainebleau 1807; Motín de Aranjuez marzo 1808; abdicaciones de Bayona; José I y Estatuto de Bayona (carta otorgada); 2 de mayo; juntas, Junta Central; Bailén 1808, Ocaña 1809, Arapiles 1812, Vitoria 1813; guerrilla; afrancesados, liberales, absolutistas; Tratado de Valençay 1813. Cortes de Cádiz desde 24-IX-1810 (soberanía nacional, libertad de imprenta, abolición señoríos e Inquisición); Constitución 19-III-1812: soberanía nacional, división de poderes, monarquía moderada, sufragio universal masculino indirecto, confesionalidad católica, Milicia Nacional. Fernando VII: Manifiesto de los Persas y Decreto de 4 de mayo de 1814, Sexenio absolutista, pronunciamientos; Riego 1-I-1820 y Trienio liberal (moderados/doceañistas y exaltados/veinteañistas); Santa Alianza, Congreso de Verona, Cien Mil Hijos de San Luis (Angulema) 1823; decreto 1-X-1823 y Década ominosa (represión, Voluntarios Realistas, Torrijos 1831, López Ballesteros); Pragmática Sanción 1830, sucesos de La Granja 1832, muerte 29-IX-1833, carlismo. Independencia americana 1810-1824 (criollos, Bolívar, San Martín, Ayacucho 1824).',
  test: [
    { q: '¿Qué tratado de 1807 permitió a las tropas francesas entrar en España?', o: ['Tratado de Valençay', 'Tratado de Fontainebleau', 'Tratado de Utrecht', 'Paz de Basilea'], a: 1, e: 'Para invadir Portugal y repartírselo con Godoy y Francia.' },
    { q: '¿Qué provocó el Motín de Aranjuez (marzo de 1808)?', o: ['La abdicación de Carlos IV en Fernando y la caída de Godoy', 'La llegada de José I', 'La Constitución de 1812', 'La guerra con Portugal'], a: 0, e: 'Lo impulsó el partido fernandino contra Godoy.' },
    { q: '¿Cómo llegó José Bonaparte al trono?', o: ['Por elección de las Cortes', 'Por las abdicaciones de Bayona', 'Por herencia', 'Por la victoria de Bailén'], a: 1, e: 'Fernando devuelve la corona a Carlos IV, que la cede a Napoleón; este la da a su hermano.' },
    { q: 'El Estatuto de Bayona era…', o: ['Una constitución aprobada por Cortes', 'Una carta otorgada', 'Un decreto absolutista', 'Un tratado de paz'], a: 1, e: 'El rey concede derechos; no nace de la soberanía nacional.' },
    { q: '¿Qué batalla de 1808 obligó a José I a abandonar Madrid?', o: ['Ocaña', 'Bailén', 'Vitoria', 'Arapiles'], a: 1, e: 'Victoria del general Castaños en julio de 1808.' },
    { q: '¿Qué fueron los afrancesados?', o: ['Soldados franceses en España', 'Españoles, a menudo ilustrados, que apoyaron a José I', 'Liberales exaltados', 'Absolutistas radicales'], a: 1, e: 'Creían en las reformas; tras 1814 marcharon al exilio.' },
    { q: '¿Por qué las Cortes se reunieron en Cádiz?', o: ['Era la capital', 'Era una ciudad fácil de defender y libre de la ocupación francesa', 'Lo decidió Napoleón', 'Allí vivía el rey'], a: 1, e: 'Protegida por el mar y la flota británica; además, era muy liberal.' },
    { q: 'El primer decreto de las Cortes de Cádiz (24-IX-1810) proclamó…', o: ['La república', 'La soberanía nacional', 'El sufragio femenino', 'La independencia de América'], a: 1, e: 'La soberanía pasa del rey a la nación representada en las Cortes.' },
    { q: '¿Cuándo se promulgó la Constitución de 1812?', o: ['2 de mayo de 1812', '19 de marzo de 1812', '24 de septiembre de 1810', '4 de mayo de 1814'], a: 1, e: 'El día de San José: de ahí «la Pepa».' },
    { q: '¿Qué tipo de sufragio establecía la Constitución de 1812?', o: ['Censitario', 'Universal masculino indirecto', 'Universal directo de hombres y mujeres', 'No había elecciones'], a: 1, e: 'Mayores de 25 años, en tres grados: parroquia, partido y provincia.' },
    { q: '¿Qué decía la Constitución de 1812 sobre la religión?', o: ['Libertad de cultos', 'Estado aconfesional', 'Católica y prohibición de otros cultos', 'No decía nada'], a: 2, e: 'Artículo 12: confesionalidad católica exclusiva.' },
    { q: '¿Qué era la Milicia Nacional?', o: ['El ejército de Napoleón', 'Ciudadanos armados para defender la Constitución', 'La policía del rey', 'Los Voluntarios Realistas'], a: 1, e: 'Creada en Cádiz y clave en el Trienio. Los absolutistas tenían los Voluntarios Realistas.' },
    { q: '¿Qué fue el Manifiesto de los Persas?', o: ['Un texto de 69 diputados absolutistas pidiendo volver al absolutismo', 'La Constitución de Bayona', 'Un manifiesto liberal', 'Un tratado con Persia'], a: 0, e: 'Entregado a Fernando VII en Valencia (1814).' },
    { q: '¿Qué hizo el Decreto de Valencia de 4 de mayo de 1814?', o: ['Proclamar la Constitución', 'Anular la Constitución y toda la obra de Cádiz', 'Abolir la Inquisición', 'Crear la Milicia Nacional'], a: 1, e: 'Es un auténtico golpe de Estado: vuelve el absolutismo.' },
    { q: '¿Quién protagonizó el único pronunciamiento que triunfó en el reinado de Fernando VII?', o: ['Espoz y Mina', 'Torrijos', 'Rafael del Riego', 'Lacy'], a: 2, e: '1 de enero de 1820 en Las Cabezas de San Juan (Sevilla).' },
    { q: 'En el Trienio, los liberales exaltados (veinteañistas) querían…', o: ['Volver al absolutismo', 'Aplicar la Constitución de 1812 y reformas radicales', 'Una carta otorgada', 'Un Senado nobiliario'], a: 1, e: 'Los moderados (doceañistas) preferían pactar con el rey y reformar la Constitución.' },
    { q: '¿Quiénes acabaron con el Trienio liberal en 1823?', o: ['Los guerrilleros', 'Los Cien Mil Hijos de San Luis', 'El ejército británico', 'Los carlistas'], a: 1, e: 'Ejército francés enviado por la Santa Alianza al mando del duque de Angulema.' },
    { q: '¿Por qué se llama «ominosa» la década 1823-1833?', o: ['Por las reformas económicas', 'Por la dura represión contra los liberales', 'Por las victorias militares', 'Por la Constitución'], a: 1, e: 'Ominoso = abominable, odioso. Así la llamó la historiografía liberal.' },
    { q: '¿Qué ministro de la Década ominosa elaboró los primeros presupuestos del Estado?', o: ['Mendizábal', 'López Ballesteros', 'Martín de Garay', 'Godoy'], a: 1, e: 'Luis López Ballesteros, en 1828.' },
    { q: '¿Qué permitía la Pragmática Sanción publicada en 1830?', o: ['Que reinaran las mujeres', 'La vuelta de la Inquisición', 'El voto femenino', 'La independencia de Cuba'], a: 0, e: 'Derogaba la Ley Sálica. Así pudo reinar Isabel II.' },
    { q: '¿Quién era el candidato de los absolutistas radicales al trono?', o: ['Francisco de Paula', 'Carlos María Isidro', 'Fernando de Sajonia', 'Amadeo de Saboya'], a: 1, e: 'Hermano de Fernando VII: origen del carlismo.' },
    { q: '¿Qué batalla de 1824 selló la independencia de la América continental?', o: ['Carabobo', 'Ayacucho', 'Boyacá', 'Maipú'], a: 1, e: 'Solo quedaron Cuba, Puerto Rico y Filipinas.' },
    { q: '¿Qué grupo social lideró la independencia americana?', o: ['Los peninsulares', 'Los criollos', 'Los indígenas', 'Los esclavos'], a: 1, e: 'Descendientes de españoles nacidos en América, desplazados del poder por los peninsulares.' }
  ],
  pau: [{
    corto: 'Julio 2024 · Trienio y Década ominosa',
    fuente: 'PAU Julio 2024 · Historia de España (opción A, adaptada al formato 2027)',
    intro: 'Mismo contenido que la opción A de julio de 2024, ordenado como el examen de 2027. Escribe como en el examen.',
    orto: 'A partir de la tercera falta de ortografía se descuentan 0,10 puntos por falta, hasta 1 punto. Por errores de redacción, presentación, coherencia, cohesión, léxico o gramática se puede descontar hasta 0,5 puntos. Máximo total: 1 punto.',
    preguntas: [
      { id: '1', pts: 2, alto: 150, pal: '60-100 palabras por concepto', enun: 'Defina DOS de los conceptos siguientes: Liberales · Absolutistas · Pronunciamiento · Milicia Nacional',
        crit: 'Hasta 2 puntos (1 por concepto) si se definen con claridad y se sitúan históricamente. Liberales: partidarios de la Constitución (soberanía nacional, división de poderes, derechos); se dividen entre doceañistas o moderados y exaltados o veinteañistas. Absolutistas: partidarios de Fernando VII y de la monarquía absoluta y el Antiguo Régimen («serviles», Manifiesto de los Persas, Voluntarios Realistas). Pronunciamiento: sublevación militar encabezada por un jefe o una guarnición para forzar un cambio de gobierno o de signo político, que busca el apoyo de la opinión pública y de los partidos con un manifiesto; mecanismo de acceso al poder en el siglo XIX; ejemplo paradigmático, Riego (1820). Milicia Nacional: cuerpo de ciudadanos armados creado por la Constitución de 1812 para defender el régimen liberal; brazo armado del liberalismo frente a las partidas realistas en el Trienio. Solo se corrigen los dos primeros.' },
      { id: '2', pts: 2.5, alto: 260, pal: '250-350 palabras', enun: 'Describa el tipo de fuente, analice el contenido y comente el contexto histórico de las fuentes',
        doc: R`<b>Documento A.</b> «Soldados, (…) yo no podía consentir, como jefe vuestro, que se os alejase de vuestra patria, en unos buques podridos, para llevaros a hacer una guerra injusta al Nuevo Mundo; ni que se os compeliese a abandonar vuestros padres y hermanos, dejándolos sumidos en la miseria y la opresión. (…) Un rey absoluto, a su antojo y albedrío, les impone contribuciones y gabelas que no pueden soportar; los veja, los oprime (…). La Constitución, sí, la constitución basta para apaciguar a nuestros hermanos de América.»<cite>Proclama de Rafael del Riego, 1 de enero de 1820</cite><br><b>Documento B.</b> «Bien públicos y notorios fueron a todos mis vasallos los escandalosos sucesos que precedieron, acompañaron y siguieron al establecimiento de la democrática Constitución de Cádiz en el mes de marzo de 1820 (…). La Europa entera, conociendo profundamente mi cautiverio (…) determinaron poner fin a un estado de cosas que era el escándalo universal (…). Son nulos y de ningún valor todos los actos del gobierno llamado constitucional (de cualquiera clase y condición que sean) que ha dominado mis pueblos desde el día 7 de marzo de 1820 hasta hoy, día 1.º de octubre de 1823, declarando, como declaro, que en toda esta época he carecido de libertad (…).»<cite>Decreto de Fernando VII de 1 de octubre de 1823, Gaceta de Madrid, 7-X-1823</cite>`,
        crit: 'Tipo de fuente (hasta 0,5): ambas primarias y públicas; la Proclama de Riego (1820), que restablece la Constitución de 1812, es de naturaleza política; el Decreto de Fernando VII, que anula la Constitución y restablece el absolutismo, es de naturaleza jurídica (en ambas se puede considerar también el aspecto jurídico o político). Análisis y contexto (hasta 2): extraer y analizar las ideas (no resumir ni parafrasear) y situarlas en la crisis del Antiguo Régimen: Trienio Liberal (1820-1823), vuelta del absolutismo y Década Ominosa (1823-1833). Internacional: tras Waterloo, la Santa Alianza para frenar el liberalismo; el derecho de intervención justificó la injerencia de Austria en Italia (1820) y de Francia en España (1823, Cien Mil Hijos de San Luis). Es importante la referencia a la independencia de Hispanoamérica (el ejército de Riego debía embarcar hacia América).' },
      { id: '3', pts: 3, alto: 320, pal: '400-600 palabras', enun: 'Exponga los acontecimientos que condujeron al pronunciamiento de Riego, la situación de España durante el Trienio liberal y la vuelta al absolutismo, en relación con las fuentes',
        crit: 'Hasta 3 puntos si se desarrollan de forma precisa, ordenada y clara los aspectos fundamentales usando las fuentes: el Sexenio absolutista (Tratado de Valençay, Manifiesto de los Persas, Decreto de 4 de mayo de 1814, restauración de las instituciones del Antiguo Régimen, crisis de la Hacienda, guerra en América, pronunciamientos fracasados como Espoz y Mina o Lacy); el pronunciamiento de Riego como el único triunfante y la jura forzada de la Constitución; el Trienio Liberal (1820-1823) con sus reformas (liberalización de la industria y el comercio, venta de tierras de los monasterios, Milicia Nacional, sociedades patrióticas) y la fractura entre moderados (doceañistas) y exaltados (veinteañistas); la intervención de la Santa Alianza y los Cien Mil Hijos de San Luis; la Década Ominosa (1823-1833) con la represión de los liberales, la derogación de lo legislado en Cádiz, los conflictos dinásticos y la independencia de Hispanoamérica.' },
      { id: '4', pts: 2.5, alto: 280, pal: '300-450 palabras', enun: 'Explique el papel político del Ejército en España durante los siglos XIX y XX. En especial, haga referencia a los pronunciamientos y a la influencia de los militares a lo largo de este periodo',
        crit: 'Hasta 2,5 puntos. Respuesta abierta: se valora refundir datos e ideas y compararlos en su contexto. Explicar cómo el Ejército se convierte en el centro de la vida política: los pronunciamientos de Fernando VII (Riego), el militarismo de Isabel II (Espartero, Narváez, O\'Donnell), el Sexenio (Prim), el pronunciamiento de Martínez Campos en Sagunto (1874) y el intento de Cánovas de apartar al Ejército de la política. Diferenciar el carácter liberal de los primeros pronunciamientos y el giro posterior al conservadurismo. El desastre del 98 como punto de inflexión (regeneracionismo militar); el golpe de Primo de Rivera (1923); las reformas de la Segunda República para someter el Ejército al poder civil (ley Azaña, rechazo de los africanistas); el golpe de julio de 1936 y el papel del Ejército en el franquismo; se valora la referencia al 23-F como último eco del intervencionismo militar.' }
    ]
  }, {
    corto: 'Julio 2026 · Cortes de Cádiz',
    fuente: 'PAU Julio 2026 · Historia de España',
    intro: 'Examen real de julio de 2026 (formato vigente). En la pregunta 2 elige el decreto de las Cortes de 1811.',
    orto: 'A partir de la tercera falta de ortografía se descuentan 0,10 puntos por falta, hasta 1 punto. Por errores de redacción, presentación, coherencia, cohesión, léxico o gramática se puede descontar hasta 0,5 puntos. Máximo total: 1 punto.',
    preguntas: [
      { id: '1', pts: 2, alto: 150, pal: '60-100 palabras por concepto', enun: 'Defina DOS de los conceptos siguientes: Afrancesados · Soberanía nacional · Pronunciamiento · Milicia Nacional',
        crit: 'Hasta 2 puntos si se definen con claridad y se sitúan en su contexto. Afrancesados: intelectuales y funcionarios que apoyaron a José I durante la Guerra de la Independencia; se valora citar su creencia en las reformas ilustradas y su exilio tras 1814. Soberanía nacional: principio según el cual el poder político reside en la nación en su conjunto y no en los individuos aisladamente; hay que citar su formulación en las Cortes de Cádiz frente a la soberanía absoluta del rey, situarlo cronológicamente y explicar su función en la transición al liberalismo. Pronunciamiento: sublevación militar de un jefe o guarnición para forzar un cambio de gobierno, con un manifiesto que busca apoyo de la opinión pública y los partidos; mecanismo fundamental de acceso al poder; ejemplo de Riego. Milicia Nacional: ciudadanos armados creados por la Constitución de 1812 para defender el régimen liberal; brazo armado del liberalismo frente a las partidas realistas en el Trienio.' },
      { id: '2', pts: 2.5, alto: 260, pal: '250-350 palabras', enun: 'Describa el tipo de fuente, analice el contenido y comente el contexto histórico de la fuente',
        doc: '«Las Cortes generales y extraordinarias, en conformidad de su decreto de 24 de Septiembre del año próximo pasado, en que declararon nulas y de ningún valor las renuncias hechas en Bayona por el legítimo Rey de España y de las Indias el Señor D. Fernando VII, no solo por falta de libertad, sino también por carecer de la esencialísima e indispensable circunstancia del consentimiento de la Nación, declaran que no reconocerán, y antes bien tendrán y tienen por nulo y de ningún valor ni efecto todo acto, tratado, convenio o transacción (…) otorgados por el Rey, mientras permanezca en el estado de opresión y falta de libertad en que se halla (…); pues jamás le considerará libre la Nación, ni le prestará obediencia hasta verle entre sus fieles súbditos en el seno del Congreso Nacional (…). Y declaran por último las Cortes que la generosa Nación a quien representan, no dejará un momento las armas de la mano (…) como no preceda la total evacuación de España y Portugal por las tropas que tan inicuamente las han invadido (…).»<cite>Decreto XIX, de 1 de enero de 1811, Colección de los decretos y órdenes que han expedido las Cortes Generales y Extraordinarias</cite>',
        crit: 'Hasta 2,5 puntos: descripción del tipo y naturaleza, análisis del contenido (no resumen ni paráfrasis) e interpretación en el contexto nacional e internacional. Fuente primaria, pública y jurídico-política: decreto de las Cortes de Cádiz en plena Guerra de la Independencia, con el rey cautivo en Valençay. Ideas clave: afirmación de la soberanía nacional como principio revolucionario (un órgano de representación nacional declara inválido cualquier acto de Fernando VII mientras esté sin libertad), primer intento formal de desmantelar el Antiguo Régimen y la soberanía absoluta; reconocimiento expreso de Fernando VII como rey legítimo. Contexto: crisis del Antiguo Régimen con los monarcas implicados; legitimidad monárquica en una dualidad de poder (las Cortes proclaman la soberanía nacional mientras Fernando VII recupera el trono por un pacto con Napoleón e ignora la legalidad gaditana); contexto bélico. Internacional: colonias americanas (juntas que no aceptan a José I y se desvinculan de la Junta Central, influidas por los debates sobre soberanía y vacío de poder), fracaso napoleónico en Europa y presión de las tropas angloespañolas de Wellington.' },
      { id: '3', pts: 3, alto: 320, pal: '400-600 palabras', enun: 'Exponga y analice la obra legislativa de las Cortes de Cádiz y su aplicación efectiva durante el Trienio Liberal, con especial atención a las reformas sociales, económicas y religiosas',
        crit: 'Hasta 3 puntos con un desarrollo preciso, ordenado y claro: convocatoria de Cortes generales y extraordinarias, composición (liberales, absolutistas, jovellanistas) y decreto de 24-IX-1810 (soberanía nacional); reformas: libertad de imprenta (1810), igualdad ante la ley y fin de la sociedad estamental, abolición de los señoríos jurisdiccionales, de la tortura y de la Inquisición, supresión de gremios y libertad económica, primeras desamortizaciones; la Constitución de 1812 (soberanía nacional, división de poderes, monarquía moderada, sufragio universal masculino indirecto, confesionalidad católica, Milicia Nacional); su anulación en 1814; y su aplicación en el Trienio (1820-1823): supresión de la Inquisición, Milicia Nacional, supresión de órdenes monacales y desamortización, supresión de mayorazgos y vinculaciones, abolición de gremios; división entre moderados y exaltados y fin por la intervención de los Cien Mil Hijos de San Luis.' },
      { id: '4', pts: 2.5, alto: 280, pal: '300-450 palabras', enun: 'Explique el papel político del Ejército en España durante los siglos XIX y XX. En especial, haga referencia a los pronunciamientos y a la influencia de los militares a lo largo de este periodo',
        crit: 'Hasta 2,5 puntos. Conectar los pronunciamientos de la etapa de Fernando VII (Riego) con el militarismo de Isabel II (Espartero, Narváez, O\'Donnell), el Sexenio (Prim) y el pronunciamiento de Martínez Campos en Sagunto, que devuelve a los Borbones y abre un sistema en que Cánovas intenta alejar al Ejército de la política. Reflexionar sobre el Ejército como actor político y motor de cambios, diferenciando el carácter liberal de los primeros pronunciamientos del giro conservador posterior. El 98 como punto de inflexión; el golpe de Primo de Rivera (1923); las reformas de Azaña en la Segunda República (rechazo africanista); el golpe de julio de 1936 y el papel del Ejército en el régimen franquista; se valora la referencia al 23-F.' }
    ]
  }]
};
window.TEMAS.push(T);
})();
