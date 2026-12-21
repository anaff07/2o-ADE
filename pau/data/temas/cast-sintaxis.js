/* Castellano · Sintaxis: oración simple, valores de «se» y «que», oración compuesta. Preguntas de sintaxis de la PAU 2026. */
(() => {
const C = window.CAST_CRIT, O = window.CAST_ORTO;

/* mapa de la oración compuesta */
const figCompuesta = `<figure><svg viewBox="0 0 680 270" role="img" aria-label="Clasificación de la oración compuesta">
  <rect x="250" y="10" width="180" height="36" rx="18" fill="var(--ink)"/><text x="340" y="33" text-anchor="middle" font-family="Inter Tight" font-weight="700" font-size="14" fill="var(--bg)">Oración compuesta</text>
  <path d="M340 46 V64 M110 64 H570 M110 64 V80 M340 64 V80 M570 64 V80" stroke="var(--line)" stroke-width="2" fill="none"/>
  ${[['Yuxtapuesta', 'sin nexo: , ; :', 110, '#8a6a3a', ['«Vine, vi, vencí»']], ['Coordinada', 'mismo nivel', 340, '#2f5fa8', ['copulativa: y, ni', 'disyuntiva: o', 'adversativa: pero, sino', 'explicativa: es decir', 'distributiva: ya… ya']], ['Subordinada', 'una depende de otra', 570, '#b8457a', ['sustantiva (= SN)', 'adjetiva o de relativo (= Adj.)', 'adverbial (= Adv. / CC)']]].map(([t, s, x, c, it]) => `
  <rect x="${x - 100}" y="80" width="200" height="${48 + it.length * 26}" rx="16" fill="var(--card)" stroke="${c}" stroke-width="2"/>
  <text x="${x}" y="104" text-anchor="middle" font-family="Inter Tight" font-weight="700" font-size="14.5" fill="${c}">${t}</text>
  <text x="${x}" y="121" text-anchor="middle" font-family="Inter" font-size="11" fill="var(--mute)">${s}</text>
  ${it.map((v, j) => `<text x="${x - 86}" y="${146 + j * 26}" font-family="Inter" font-size="12" fill="currentColor">• ${v}</text>`).join('')}`).join('')}
</svg><figcaption>Primera pregunta ante una oración compuesta: ¿cuántos verbos conjugados (o formas no personales con complementos) hay y cómo se unen?</figcaption></figure>`;

/* tabla de pruebas */
const pruebas = `<div class="tbl"><table><thead><tr><th>Función</th><th>Prueba para justificar</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><b>Sujeto</b></td><td>Concuerda en número y persona con el verbo</td><td><u>El problema</u> preocupa / <u>Los problemas</u> preocupan</td></tr>
<tr><td><b>CD</b></td><td>Se sustituye por <i>lo, la, los, las</i>; pasa a sujeto en pasiva</td><td>Cancelan <u>las visitas</u> → <i>las</i> cancelan</td></tr>
<tr><td><b>CI</b></td><td>Se sustituye por <i>le, les</i> (o <i>se</i>)</td><td>Dice <u>a su hijo</u> → <i>le</i> dice</td></tr>
<tr><td><b>Atributo</b></td><td>Con verbo copulativo (<i>ser, estar, parecer</i>); se sustituye por <i>lo</i> invariable</td><td>La mecánica es <u>sencilla</u> → <i>lo</i> es</td></tr>
<tr><td><b>C. Predicativo</b></td><td>Con verbo predicativo; concuerda con el sujeto o el CD; no se sustituye por <i>lo</i></td><td>Se marcha <u>nervioso</u> / <u>nerviosa</u></td></tr>
<tr><td><b>C. Régimen</b></td><td>Preposición exigida por el verbo; se sustituye por prep. + pronombre tónico</td><td>Se empeña <u>en acompañar</u> → <i>en eso</i></td></tr>
<tr><td><b>C. Agente</b></td><td>En pasiva, con <i>por</i>; pasa a sujeto en activa</td><td>Es acompañado <u>por su madre</u></td></tr>
<tr><td><b>CC</b></td><td>Se puede suprimir o mover; se sustituye por un adverbio</td><td>Se alejan <u>poco a poco</u> → <i>así</i></td></tr>
</tbody></table></div>`;

const T = {
  asig: 'cast', id: 'cast-sintaxis', titulo: 'Sintaxis', sub: 'Funciones, valores de «se» y «que», oración compuesta · Bloque II',
  img: 'hero-cast', marca: 'S+P',
  explica: `
<p>En el Bloque II la sintaxis vale <b>1 punto</b>: tres preguntas sobre fragmentos del texto del examen, de las que contestas <span class="mk">dos</span>. No te piden el análisis completo en cajas: piden <b>identificar</b> (función, clase de proposición, valor de una palabra) y, sobre todo, <span class="cir">justificar con criterios lingüísticos</span>. Sin justificación, la respuesta vale la mitad o menos.</p>
<div class="box clave">Fórmula de respuesta: <b>1)</b> qué es · <b>2)</b> prueba (concordancia, sustitución, conmutación, transformación) · <b>3)</b> ejemplo aplicado al texto.</div>

<h2><span class="n">1</span>La oración simple: sintagmas y funciones</h2>
<div class="chips"><span class="chip">SN: núcleo sustantivo</span><span class="chip">SAdj: núcleo adjetivo</span><span class="chip">SAdv: núcleo adverbio</span><span class="chip">SPrep: enlace + término</span><span class="chip">SV: núcleo verbo</span></div>
<p>Dentro del SN: <b>Det</b> + <b>N</b> + <b>CN</b> (adjetivo, SPrep, aposición o proposición de relativo). Dentro del SV, los complementos del verbo:</p>
${pruebas}
<div class="vs"><div><h4>Predicado nominal</h4><p>Verbo copulativo (<i>ser, estar, parecer</i>) + <b>atributo</b>. «Eso <u>es lamentable</u>».</p></div><div><h4>Predicado verbal</h4><p>Verbo predicativo + complementos. «La autora <u>se aparta al borde del camino</u>».</p></div></div>
<h3>Clasificación de la oración simple</h3>
<div class="tbl"><table><tbody>
<tr><td><b>Por la actitud del hablante</b></td><td>enunciativa (afirmativa / negativa), interrogativa, exclamativa, exhortativa, desiderativa, dubitativa</td></tr>
<tr><td><b>Por el predicado</b></td><td>copulativa · predicativa: transitiva (con CD), intransitiva, reflexiva, recíproca, pronominal, impersonal, pasiva</td></tr>
</tbody></table></div>

<h2><span class="n">2</span>Los valores de «se» (pregunta de junio de 2026)</h2>
<div class="tbl"><table><thead><tr><th>Valor</th><th>Cómo reconocerlo</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><b>Pronombre personal CI</b> (variante de <i>le</i>)</td><td>Delante de <i>lo, la</i>: <i>se lo</i> = <i>le lo</i></td><td><u>Se</u> lo indican (a ella)</td></tr>
<tr><td><b>Reflexivo</b> (CD o CI)</td><td>Admite <i>a sí mismo</i></td><td>Se mira en el espejo</td></tr>
<tr><td><b>Recíproco</b></td><td>Admite <i>el uno al otro</i>; sujeto plural</td><td>Madre e hijo se abrazan</td></tr>
<tr><td><b>Morfema de verbo pronominal</b></td><td>El verbo exige el pronombre (<i>arrepentirse, empeñarse, quejarse</i>) o cambia de significado (<i>irse, marcharse</i>); sin función</td><td>Se <u>empeña</u> en acompañar · se va de casa</td></tr>
<tr><td><b>Dativo aspectual o enfático</b></td><td>Se puede suprimir sin cambiar el significado; refuerza</td><td>Alguien se muere (= muere)</td></tr>
<tr><td><b>Pasiva refleja</b></td><td>Verbo transitivo en 3.ª persona que <u>concuerda</u> con un sujeto paciente</td><td>Se cancel<u>an</u> <u>las visitas</u></td></tr>
<tr><td><b>Impersonal</b></td><td>Verbo siempre en 3.ª singular; no hay sujeto (a menudo con <i>a</i> + persona)</td><td>Se vive bien aquí · se ayuda a los inmigrantes</td></tr>
</tbody></table></div>
<div class="box ojo">«La mano <u>que se busca</u> en medio del tráfico» (junio 2026): <i>se</i> de <b>pasiva refleja</b>: el verbo concuerda con el sujeto paciente «que» (= la mano). Transforma: «la mano que es buscada». En «se muere» o «se va de casa», <i>se</i> es <b>morfema verbal o dativo aspectual</b>, sin función sintáctica.</div>

<h2><span class="n">3</span>Los valores de «que» (pregunta de julio de 2026)</h2>
<div class="vs"><div><h4>Pronombre relativo</h4><p>Tiene <b>antecedente</b> y <u>función</u> dentro de su proposición. Se sustituye por <i>el cual, la cual…</i>: «los inmigrantes, <u>que</u> (= los cuales) tienen…» → sujeto.</p></div>
<div><h4>Conjunción</h4><p>Sin antecedente ni función: solo une. <b>Completiva</b> («dice <u>que</u> es ley de vida»), parte de <b>perífrasis</b> («tienen <u>que</u> afrontar»), comparativa, consecutiva («tan… <u>que</u>»), causal.</p></div></div>
<p>También existe el <b>que</b> interrogativo o exclamativo tónico (<i>qué</i>), que lleva tilde.</p>

<h2><span class="n">4</span>La oración compuesta</h2>
${figCompuesta}
<h3>Subordinadas sustantivas</h3>
<p>Equivalen a un SN y hacen sus funciones: sujeto, CD, atributo, CRég, término de un CN o CAdj. Nexos: <i>que, si</i>, interrogativos, o sin nexo con <b>infinitivo</b>. Prueba: sustituir por <i>eso</i> o <i>lo</i>.</p>
<div class="box ej">«La autora prefiere <u>aguardar en un lugar seguro</u>» → «lo prefiere»: sub. sustantiva de infinitivo, función CD.<br>«Se empeña <u>en acompañar a quien no quiere</u>» → «en eso»: sustantiva, función CRég.</div>
<h3>Subordinadas adjetivas o de relativo</h3>
<p>Complementan a un antecedente (CN). Nexos: <i>que, quien, el cual, cuyo, donde, cuando, como</i> (relativos). El nexo tiene función dentro de la proposición.</p>
<div class="vs"><div><h4>Especificativa</h4><p>Sin comas; restringe el antecedente: «los inmigrantes <u>que denuncian</u>» (solo algunos).</p></div><div><h4>Explicativa</h4><p>Entre comas; añade información sobre todo el antecedente: «los inmigrantes, <u>que sufren prejuicios</u>, …».</p></div></div>
<p><b>Sustantivadas</b>: sin antecedente expreso (<i>quien, el que</i>): «acompañar <u>a quien ya no quiere ser acompañado</u>» → funcionan como SN (aquí, CD).</p>
<h3>Subordinadas adverbiales</h3>
<div class="tbl"><table><tbody>
<tr><td><b>Tiempo</b></td><td>cuando, mientras, antes de que, en cuanto, al + inf.</td><td>«<u>cuando alguien se muere</u>»</td></tr>
<tr><td><b>Lugar</b></td><td>donde (sin antecedente)</td><td>«aguarda <u>donde las cosas duelen menos</u>»</td></tr>
<tr><td><b>Modo</b></td><td>como, según, gerundio</td><td>«<u>sabiendo que todo puede saltar</u>»</td></tr>
<tr><td><b>Causal</b></td><td>porque, ya que, puesto que</td><td>«pasó, <u>porque es ley de vida</u>»</td></tr>
<tr><td><b>Final</b></td><td>para que, para + inf., a fin de que</td><td>«<u>para tener tema</u>»</td></tr>
<tr><td><b>Condicional</b></td><td>si, siempre que, con tal de que</td><td>«<u>si los ingredientes no están bien mezclados</u>»</td></tr>
<tr><td><b>Concesiva</b></td><td>aunque, a pesar de que, si bien</td><td>«<u>aunque no existen datos oficiales</u>»</td></tr>
<tr><td><b>Consecutiva</b></td><td>así que, de modo que, tan… que</td><td>«pidió tanto <u>que nadie pudo pagarlo</u>»</td></tr>
<tr><td><b>Comparativa</b></td><td>más / menos / tan… que / como</td><td>«con el mismo cuidado <u>con que prepararías una crema</u>»</td></tr>
</tbody></table></div>

<h2><span class="n">5</span>Formas no personales y perífrasis</h2>
<div class="vs"><div><h4>Perífrasis verbal</h4><p>Auxiliar conjugado + (nexo) + forma no personal = <b>un solo núcleo</b>. <i>tener que + inf.</i> (obligación), <i>seguir + gerundio</i> (durativa), <i>empezar a + inf.</i> (incoativa), <i>deber de + inf.</i> (probabilidad).</p></div>
<div><h4>Infinitivo, gerundio y participio como núcleo de proposición</h4><p>Si no hay perífrasis: infinitivo = sustantivo (sustantiva), gerundio = adverbio (adverbial, modo o tiempo), participio = adjetivo (CN o predicativo).</p></div></div>
<div class="box ej">Junio 2026, II.1.3: «que <u>se sigue empeñando</u> en <u>acompañar</u> a quien ya no <u>quiere seguir siendo acompañado</u>». <i>sigue empeñando</i>: perífrasis durativa (núcleo); <i>acompañar</i>: infinitivo, núcleo de una sustantiva en función de CRég de <i>empeñarse</i>; <i>quiere seguir siendo acompañado</i>: perífrasis volitiva + durativa con pasiva perifrástica (<i>ser acompañado</i>).</div>
`,
  esquema: `
<div class="blk"><h3>Justificar siempre</h3><div class="row"><b>Sujeto</b><span>concordancia con el verbo</span></div><div class="row"><b>CD</b><span>lo/la/los/las · pasiva</span></div><div class="row"><b>CI</b><span>le/les</span></div><div class="row"><b>Atributo</b><span>verbo copulativo · <i>lo</i> invariable</span></div><div class="row"><b>CPvo</b><span>verbo predicativo · concuerda · no es <i>lo</i></span></div><div class="row"><b>CRég</b><span>preposición exigida · prep. + <i>eso</i></span></div><div class="row"><b>CC</b><span>suprimible · adverbio</span></div></div>
<div class="blk"><h3>«se»</h3><div class="row"><b>CI</b><span>se lo (= le lo)</span></div><div class="row"><b>Reflexivo / recíproco</b><span>a sí mismo / el uno al otro</span></div><div class="row"><b>Pronominal</b><span>empeñarse, irse · sin función</span></div><div class="row"><b>Pasiva refleja</b><span>verbo concuerda con sujeto paciente</span></div><div class="row"><b>Impersonal</b><span>3.ª sing. sin sujeto</span></div></div>
<div class="blk"><h3>«que»</h3><div class="row"><b>Relativo</b><span>antecedente + función · = el cual</span></div><div class="row"><b>Conjunción</b><span>completiva · perífrasis · consecutiva · comparativa · sin función</span></div></div>
<div class="blk"><h3>Compuesta</h3><div class="row"><b>Coordinadas</b><span>copulativa, disyuntiva, adversativa, explicativa, distributiva</span></div><div class="row"><b>Sustantivas</b><span>= SN · prueba <i>eso</i></span></div><div class="row"><b>Adjetivas</b><span>especificativa / explicativa (comas) / sustantivada</span></div><div class="row"><b>Adverbiales</b><span>tiempo, lugar, modo · causal, final, condicional, concesiva, consecutiva, comparativa</span></div></div>`,
  contexto: 'Sintaxis de 2.º de Bachillerato: funciones y pruebas (concordancia, sustitución pronominal, pasiva), valores de se (CI, reflexivo, recíproco, pronominal, dativo aspectual, pasiva refleja, impersonal), valores de que (relativo con función / conjunción sin función), coordinación y subordinación sustantiva, adjetiva y adverbial, perífrasis y formas no personales.',
  lab: [
    { tipo: 'sint', fuente: 'PAU junio 2026, l. 4-5', frase: 'Te lo indican cuando alguien se muere',
      pasos: [
        { q: '¿Qué sujeto tiene «indican»?', o: ['«alguien»', 'Ninguno expreso: impersonal eventual (3.ª plural sin referente concreto)', '«lo»', 'Sujeto omitido «tú»'], a: 1, e: 'La 3.ª persona del plural sin referente («te lo indican» = la gente) es una impersonal eventual.' },
        { r: [1, 1], q: 'el complemento directo', e: '«lo» es pronombre átono de CD: sustituye a «que es ley de vida».' },
        { r: [0, 0], q: 'el complemento indirecto', e: '«te» = a ti: CI.' },
        { r: [3, 6], q: 'la proposición subordinada', e: 'Empieza en el nexo «cuando».' },
        { span: [3, 6], q: '¿Qué tipo de proposición es?', o: ['Sub. sustantiva de CD', 'Sub. adverbial de tiempo, función CC de tiempo', 'Sub. adjetiva especificativa', 'Coordinada copulativa'], a: 1, e: '«cuando» no tiene antecedente y se puede conmutar por «entonces».' },
        { span: [5, 5], q: '¿Qué valor tiene «se» en «se muere»?', o: ['Reflexivo, CD', 'Pasiva refleja', 'Morfema verbal o dativo aspectual (enfático), sin función', 'Impersonal'], a: 2, e: 'No admite «a sí mismo» y se puede suprimir («alguien muere») sin cambiar el significado: solo refuerza.' }
      ],
      arbol: [[[0, 0, 'CI'], [1, 1, 'CD'], [2, 2, 'N'], [3, 3, 'Nexo'], [4, 4, 'Sujeto'], [5, 5, 'Morf.'], [6, 6, 'N']], [[5, 6, 'PV']], [[3, 6, 'CC Tiempo · Sub. adverbial']], [[0, 6, 'PV · sujeto: impersonal eventual']]],
      clase: 'Oración compuesta por subordinación adverbial de tiempo; principal impersonal eventual, predicativa transitiva.' },
    { tipo: 'sint', fuente: 'Basada en el texto de junio 2026', frase: 'La autora prefiere aguardar en un lugar seguro',
      pasos: [
        { r: [0, 1], q: 'el sujeto', e: 'Concuerda con el verbo: «Las autoras prefieren».' },
        { r: [3, 7], q: 'el complemento directo', e: 'Prueba: «La autora lo prefiere».' },
        { span: [3, 7], q: '¿Qué es «aguardar en un lugar seguro»?', o: ['Perífrasis verbal', 'Sub. sustantiva de infinitivo en función de CD', 'Sub. adverbial final', 'Complemento de régimen'], a: 1, e: '«preferir» no es auxiliar: el infinitivo es núcleo de una proposición sustantiva (= «eso»).' },
        { span: [4, 7], q: '¿Qué función cumple «en un lugar seguro» respecto a «aguardar»?', o: ['CRég', 'CC de lugar', 'CN', 'Atributo'], a: 1, e: 'Se sustituye por «allí».' },
        { span: [7, 7], q: '¿Y «seguro»?', o: ['Atributo', 'Complemento predicativo', 'Adyacente o CN de «lugar»', 'Adverbio'], a: 2, e: 'Adjetivo dentro del SN que concuerda con «lugar».' }
      ],
      arbol: [[[0, 0, 'Det'], [1, 1, 'N'], [2, 2, 'N'], [3, 3, 'N (inf.)'], [4, 4, 'E'], [5, 5, 'Det'], [6, 6, 'N'], [7, 7, 'CN']], [[5, 7, 'SN · Término']], [[4, 7, 'SPrep · CCL']], [[0, 1, 'SN · Sujeto'], [3, 7, 'CD · Sub. sustantiva de infinitivo']], [[2, 7, 'SV · Predicado verbal']]],
      clase: 'Oración compuesta por subordinación sustantiva (de infinitivo) en función de CD.' },
    { tipo: 'sint', fuente: 'PAU julio 2026, l. 12-14 (adaptada)', frase: 'La mayoría de los inmigrantes, que tienen que afrontar prejuicios, no contemplan denunciar',
      pasos: [
        { r: [5, 9], q: 'la proposición de relativo', e: 'Va entre comas, desde «que» hasta «prejuicios».' },
        { span: [5, 5], q: '¿Qué es el primer «que»?', o: ['Conjunción completiva', 'Pronombre relativo con función de sujeto de «tienen»', 'Parte de la perífrasis', 'Adverbio'], a: 1, e: 'Se puede sustituir por «los cuales»; su antecedente es «inmigrantes» y concuerda con «tienen».' },
        { span: [7, 7], q: '¿Y el segundo «que»?', o: ['Relativo CD', 'Conjunción que forma parte de la perífrasis de obligación «tener que + infinitivo»', 'Conjunción causal', 'Conjunción consecutiva'], a: 1, e: 'No tiene antecedente ni función: es un enlace dentro del núcleo verbal perifrástico.' },
        { span: [5, 9], q: '¿Qué tipo de proposición es?', o: ['Adjetiva especificativa', 'Adjetiva explicativa', 'Sustantiva de sujeto', 'Adverbial causal'], a: 1, e: 'Va entre comas y se refiere a todos los inmigrantes: es explicativa.' },
        { r: [0, 9], q: 'el sujeto de «contemplan»', e: 'Todo el SN, incluida la proposición de relativo. Concordancia ad sensum: «la mayoría… contemplan».' },
        { span: [12, 12], q: '¿Qué es «denunciar»?', o: ['Sub. sustantiva de infinitivo, CD', 'CC de finalidad', 'Parte de perífrasis', 'Atributo'], a: 0, e: '«No lo contemplan».' }
      ],
      arbol: [[[0, 0, 'Det'], [1, 1, 'N'], [2, 2, 'E'], [3, 3, 'Det'], [4, 4, 'N'], [5, 5, 'Nx · Suj'], [6, 8, 'N (perífrasis)'], [9, 9, 'CD'], [10, 10, 'CC Neg'], [11, 11, 'N'], [12, 12, 'CD']], [[3, 4, 'Término'], [6, 9, 'PV']], [[2, 4, 'SPrep · CN'], [5, 9, 'CN · Sub. adjetiva explicativa']], [[0, 9, 'SN · Sujeto'], [10, 12, 'SV · PV']]],
      clase: 'Oración compuesta: subordinada adjetiva explicativa dentro del sujeto y sustantiva de infinitivo en función de CD.' },
    { tipo: 'sint', fuente: 'PAU junio 2026, l. 2 (II.1.2)', frase: 'Tenía que pasar y pasó',
      pasos: [
        { span: [0, 2], q: '¿Qué es «tenía que pasar»?', o: ['Verbo + CD', 'Perífrasis verbal de obligación / necesidad: un solo núcleo', 'Subordinada sustantiva', 'Verbo + CC'], a: 1, e: 'tener que + infinitivo: auxiliar + conjunción + infinitivo.' },
        { r: [3, 3], q: 'el nexo', e: '«y», conjunción copulativa.' },
        { q: '¿Qué tipo de oración es?', o: ['Compuesta coordinada copulativa', 'Coordinada adversativa', 'Subordinada adverbial', 'Yuxtapuesta'], a: 0, e: 'Dos proposiciones del mismo nivel unidas por «y».' }
      ],
      arbol: [[[0, 2, 'N · perífrasis'], [3, 3, 'Nexo'], [4, 4, 'N']], [[0, 2, 'Prop. 1 (PV)'], [4, 4, 'Prop. 2 (PV)']], [[0, 4, 'Oración compuesta coordinada copulativa']]],
      clase: 'Coordinada copulativa; ambas proposiciones impersonales en el texto (sujeto: lo que pasó, omitido).' },
    { tipo: 'sint', fuente: 'PAU julio 2026, l. 10-11 (adaptada)', frase: 'Se cancelan las visitas con excusas',
      pasos: [
        { span: [0, 0], q: '¿Qué valor tiene «se»?', o: ['Impersonal', 'Pasiva refleja', 'Reflexivo', 'Recíproco'], a: 1, e: 'El verbo concuerda en plural con «las visitas»: es sujeto paciente. Transformación: «las visitas son canceladas».' },
        { r: [2, 3], q: 'el sujeto', e: 'Si lo pasas a singular, cambia el verbo: «se cancela la visita».' },
        { r: [4, 5], q: 'el complemento circunstancial', e: '«con excusas»: CC de modo o instrumento.' }
      ],
      arbol: [[[0, 0, 'Marca de pasiva'], [1, 1, 'N'], [2, 2, 'Det'], [3, 3, 'N'], [4, 4, 'E'], [5, 5, 'Térm.']], [[2, 3, 'SN · Sujeto paciente'], [4, 5, 'SPrep · CC Modo']], [[0, 5, 'Oración simple, pasiva refleja']]],
      clase: 'Simple, enunciativa afirmativa, pasiva refleja.' },
    { tipo: 'sint', fuente: 'Basada en el texto de junio 2026', frase: 'El adolescente se marcha nervioso',
      pasos: [
        { r: [0, 1], q: 'el sujeto', e: '«Los adolescentes se marchan».' },
        { span: [2, 2], q: '¿Qué valor tiene «se»?', o: ['Reflexivo CD', 'Morfema de verbo pronominal (marcharse), sin función', 'Pasiva refleja', 'CI'], a: 1, e: '«marcharse» se conjuga con el pronombre: no admite «a sí mismo».' },
        { r: [4, 4], q: 'el complemento predicativo', e: 'Concuerda con el sujeto («las adolescentes se marchan nerviosas») y el verbo no es copulativo.' },
        { span: [4, 4], q: '¿Por qué no es atributo?', o: ['Porque es un adverbio', 'Porque el verbo es predicativo y no se puede sustituir por «lo»', 'Porque va al final', 'Porque concuerda'], a: 1, e: '*«El adolescente se lo marcha» es imposible.' }
      ],
      arbol: [[[0, 0, 'Det'], [1, 1, 'N'], [2, 2, 'Morf.'], [3, 3, 'N'], [4, 4, 'CPvo']], [[0, 1, 'SN · Sujeto'], [2, 4, 'SV · PV']]],
      clase: 'Simple, predicativa, intransitiva pronominal.' },
    { tipo: 'sint', fuente: 'Basada en el texto de junio 2026, l. 3-4', frase: 'Nadie te dice que el amor sea ley de vida',
      pasos: [
        { r: [0, 0], q: 'el sujeto de «dice»', e: 'Pronombre indefinido «nadie».' },
        { r: [3, 9], q: 'la proposición subordinada', e: 'Desde la conjunción «que».' },
        { span: [3, 9], q: '¿Qué función tiene?', o: ['Sujeto', 'CD: sub. sustantiva', 'CN: sub. adjetiva', 'CC: sub. adverbial'], a: 1, e: '«Nadie te lo dice».' },
        { span: [3, 3], q: '«que» es…', o: ['Pronombre relativo, sujeto', 'Conjunción completiva, sin función', 'Pronombre interrogativo', 'Parte de una perífrasis'], a: 1, e: 'No tiene antecedente: solo introduce la sustantiva.' },
        { r: [7, 9], q: 'el atributo de la subordinada', e: 'Verbo copulativo «ser»: «que el amor lo sea».' }
      ],
      arbol: [[[0, 0, 'Sujeto'], [1, 1, 'CI'], [2, 2, 'N'], [3, 3, 'Nexo'], [4, 4, 'Det'], [5, 5, 'N'], [6, 6, 'Cóp.'], [7, 7, 'N'], [8, 8, 'E'], [9, 9, 'Térm.']], [[8, 9, 'CN']], [[4, 5, 'SN · Suj.'], [7, 9, 'SN · Atrib.']], [[6, 9, 'PN']], [[3, 9, 'CD · Sub. sustantiva']], [[1, 9, 'SV · PV']]],
      clase: 'Compuesta por subordinación sustantiva en función de CD; la subordinada es copulativa.' },
    { tipo: 'sint', fuente: 'Basada en el texto de junio 2026', frase: 'Te alejas para no ser molesta',
      pasos: [
        { q: '¿Cuál es el sujeto de «alejas»?', o: ['«te»', 'Omitido: tú', '«molesta»', 'Impersonal'], a: 1, e: 'Desinencia de 2.ª persona del singular.' },
        { r: [2, 5], q: 'la proposición subordinada', e: '«para» + infinitivo.' },
        { span: [2, 5], q: '¿Qué tipo de proposición es?', o: ['Sub. sustantiva de CD', 'Sub. adverbial final (CC de finalidad)', 'Sub. adjetiva', 'Coordinada'], a: 1, e: 'Expresa la finalidad: «para eso».' },
        { r: [5, 5], q: 'el atributo de la subordinada', e: '«ser» es copulativo: «para no serlo».' }
      ],
      arbol: [[[0, 0, 'Morf.'], [1, 1, 'N'], [2, 2, 'Nexo'], [3, 3, 'CC Neg'], [4, 4, 'Cóp.'], [5, 5, 'Atrib.']], [[3, 5, 'PN']], [[2, 5, 'CC Finalidad · Sub. adverbial final']], [[0, 5, 'PV · sujeto omitido (tú)']]],
      clase: 'Compuesta por subordinación adverbial final de infinitivo.' }
  ],
  test: [
    { q: '¿Qué prueba demuestra que un SN es el sujeto?', o: ['Se sustituye por «lo»', 'Concuerda en número y persona con el verbo', 'Se puede suprimir', 'Lleva preposición'], a: 1 },
    { q: 'En «Cancelan las visitas», «las visitas» es…', o: ['Sujeto', 'CD', 'CI', 'Atributo'], a: 1, e: '«Las cancelan».' },
    { q: 'El atributo aparece con…', o: ['Verbos transitivos', 'Verbos copulativos (ser, estar, parecer)', 'Verbos pronominales', 'Cualquier verbo'], a: 1 },
    { q: 'En «Se marcha nervioso», «nervioso» es…', o: ['Atributo', 'Complemento predicativo', 'CC de modo', 'CD'], a: 1 },
    { q: 'En «Se empeña en acompañarlo», «en acompañarlo» es…', o: ['CC de lugar', 'Complemento de régimen', 'CD', 'CN'], a: 1, e: '«empeñarse» exige la preposición «en».' },
    { q: '«Se cancelan las visitas»: el «se» es…', o: ['Impersonal', 'Reflexivo', 'Pasiva refleja', 'Recíproco'], a: 2, e: 'El verbo concuerda con el sujeto paciente.' },
    { q: '«Se ayuda a los inmigrantes»: el «se» es…', o: ['Pasiva refleja', 'Impersonal', 'Reflexivo', 'CI'], a: 1, e: 'Verbo en 3.ª singular y «a los inmigrantes» es CD de persona.' },
    { q: '«Se lo dijo a su hijo»: el «se» es…', o: ['Reflexivo', 'Pronombre personal en función de CI (variante de «le»)', 'Pasiva refleja', 'Impersonal'], a: 1 },
    { q: '«Madre e hijo se abrazan»: el «se» es…', o: ['Recíproco', 'Pronominal', 'Impersonal', 'Pasiva refleja'], a: 0 },
    { q: '«Ella se arrepiente»: el «se» es…', o: ['Reflexivo CD', 'Morfema de verbo pronominal', 'CI', 'Impersonal'], a: 1 },
    { q: 'El «que» relativo se distingue del «que» conjunción porque…', o: ['Lleva tilde', 'Tiene antecedente y función sintáctica', 'Siempre va tras una coma', 'Introduce sustantivas'], a: 1 },
    { q: 'En «tienen que afrontar», el «que» es…', o: ['Relativo', 'Conjunción dentro de una perífrasis de obligación', 'Completiva', 'Consecutiva'], a: 1 },
    { q: 'En «dice que es ley de vida», «que» es…', o: ['Relativo CD', 'Conjunción completiva', 'Pronombre interrogativo', 'Adverbio relativo'], a: 1 },
    { q: 'Las proposiciones sustantivas equivalen a…', o: ['Un adjetivo', 'Un sustantivo o SN', 'Un adverbio', 'Una interjección'], a: 1 },
    { q: 'Prueba habitual para una sustantiva:', o: ['Sustituirla por «eso» o «lo»', 'Sustituirla por «allí»', 'Ponerla en plural', 'Suprimir el nexo'], a: 0 },
    { q: 'Una adjetiva explicativa…', o: ['No lleva comas', 'Va entre comas y se refiere a todo el antecedente', 'No tiene antecedente', 'Siempre lleva «cuyo»'], a: 1 },
    { q: '«A quien ya no quiere ser acompañado» es una relativa…', o: ['Especificativa', 'Explicativa', 'Sustantivada (sin antecedente)', 'Adverbial'], a: 2 },
    { q: '«Aunque no existen datos oficiales» es una subordinada…', o: ['Causal', 'Concesiva', 'Condicional', 'Final'], a: 1 },
    { q: '«Si los ingredientes no están bien mezclados» es una subordinada…', o: ['Condicional', 'Temporal', 'Causal', 'Comparativa'], a: 0 },
    { q: '«Pero», «sino» y «sin embargo» introducen coordinadas…', o: ['Copulativas', 'Disyuntivas', 'Adversativas', 'Explicativas'], a: 2 },
    { q: 'Dos proposiciones unidas solo por una coma son…', o: ['Coordinadas', 'Yuxtapuestas', 'Subordinadas', 'Perífrasis'], a: 1 },
    { q: '«seguir + gerundio» es una perífrasis…', o: ['Incoativa', 'Durativa', 'De obligación', 'Terminativa'], a: 1 },
    { q: 'En una perífrasis verbal, el auxiliar y la forma no personal forman…', o: ['Dos núcleos', 'Un solo núcleo del predicado', 'Una subordinada', 'Un CD'], a: 1 },
    { q: 'El gerundio que no forma perífrasis suele ser núcleo de una subordinada…', o: ['Sustantiva', 'Adjetiva', 'Adverbial (modo o tiempo)', 'Coordinada'], a: 2 },
    { q: 'Una oración en 3.ª persona del plural sin referente («Te lo indican») es…', o: ['Impersonal eventual', 'Pasiva refleja', 'Recíproca', 'Copulativa'], a: 0 }
  ],
  pau: [
    { corto: 'Junio 2026', fuente: 'PAU Junio 2026 · II.1 Sintaxis', intro: 'Fragmentos de «Soltar la mano» (Pilar Galán). En el examen contestas <b>2 de las 3</b> preguntas; aquí puedes practicar las tres.', orto: O,
      preguntas: [
        { id: 'II.1.1', pts: 0.5, alto: 150, enun: 'En las oraciones «Te lo indican cuando alguien se muere o se va de casa» (l. 4-5) y «Ya no eres mamá, ni la mano que se busca en medio del tráfico» (l. 8) indique qué valor sintáctico tiene «se» en ellas. Justifique su respuesta mediante criterios lingüísticos.', crit: C.lengua + ' Orientación de la app (no forma parte del criterio oficial): en «se muere» y «se va» el se es morfema verbal o dativo aspectual/enfático (sin función; morir/morirse, ir/irse); en «la mano que se busca», pasiva refleja: el verbo en 3.ª persona concuerda con el sujeto paciente «que» (= la mano), transformable en «que es buscada».' },
        { id: 'II.1.2', pts: 0.5, alto: 150, enun: 'Indique qué clase de proposiciones componen la siguiente oración compuesta y a qué tipo pertenecen: «Tenía que pasar y pasó, porque es la ley de vida, esa expresión horrible que sirve tanto para la muerte como para el envejecimiento» (l. 2-3). Razone cuál es la función sintáctica de los dos «que» en la oración.', crit: C.lengua + ' Orientación de la app (no forma parte del criterio oficial): coordinación copulativa (y) entre «tenía que pasar» y «pasó»; subordinada adverbial causal (porque…); dentro, «esa expresión horrible» es aposición y «que sirve…» es subordinada adjetiva especificativa (CN de expresión). El primer «que» es conjunción integrada en la perífrasis «tener que + infinitivo» (sin función); el segundo, pronombre relativo con función de sujeto de «sirve» (antecedente «expresión»). Se acepta también la comparativa «tanto… como» como correlación.' },
        { id: 'II.1.3', pts: 0.5, alto: 150, enun: 'En la siguiente oración: «[...] eres esa señora mayor que se sigue empeñando en acompañar a quien ya no quiere seguir siendo acompañado» (l. 8-9), analice la función sintáctica de los infinitivos y gerundios y justifique su respuesta.', crit: C.lengua + ' Orientación de la app (no forma parte del criterio oficial): «sigue empeñando» es perífrasis durativa (núcleo del predicado de la relativa); «acompañar» es infinitivo núcleo de una subordinada sustantiva en función de complemento de régimen de «empeñarse (en)»; «quiere seguir siendo acompañado» es núcleo verbal perifrástico (querer + seguir + gerundio) con pasiva perifrástica «ser acompañado»; «siendo» forma parte de esa perífrasis.' }
      ] },
    { corto: 'Julio 2026', fuente: 'PAU Julio 2026 · II.1 Sintaxis', intro: 'Fragmentos del editorial «Negar un techo por el color de piel». Contesta 2 de las 3.', orto: O,
      preguntas: [
        { id: 'II.1.1', pts: 0.5, alto: 150, enun: 'En la frase «[…] zonas convertidas en guetos, que a su vez realimentan los prejuicios» (l. 8-9) indique el tipo y subtipo de subordinada que representa la proposición introducida por que y aporte algún argumento que justifique tales clasificaciones.', crit: C.lengua + ' Orientación de la app (no forma parte del criterio oficial): subordinada adjetiva o de relativo explicativa (va entre comas y aporta información sobre todo el antecedente «zonas convertidas en guetos»); «que» es pronombre relativo, sujeto de «realimentan» (= las cuales).' },
        { id: 'II.1.2', pts: 0.5, alto: 150, enun: 'En el fragmento «[…] los condena a habitar en zonas convertidas en guetos» (l. 8-9), razone qué función sintáctica desempeña el constituyente «a habitar en zonas convertidas en guetos». A continuación, indique si existe algún tipo de subordinación oracional y, si es así, justifique de qué clase se trata.', crit: C.lengua + ' Orientación de la app (no forma parte del criterio oficial): complemento de régimen de «condenar (a)», preposición exigida, sustituible por «a eso»; «habitar…» es subordinada sustantiva de infinitivo (término de la preposición). «convertidas en guetos» es participio con complemento: puede analizarse como subordinada adjetiva de participio o CN.' },
        { id: 'II.1.3', pts: 0.5, alto: 150, enun: 'En el fragmento «[…] la mayoría de los inmigrantes, que tienen que afrontar cada día numerosos prejuicios» (l. 12-13), justifique la clase de palabra y la función sintáctica desempeñada por los dos «que» que aparecen en «que tienen que afrontar cada día numerosos prejuicios».', crit: C.lengua + ' Orientación de la app (no forma parte del criterio oficial): el primero es pronombre relativo (antecedente «inmigrantes»; = los cuales) con función de sujeto de «tienen que afrontar»; el segundo es conjunción, parte de la perífrasis verbal de obligación «tener que + infinitivo», sin función sintáctica propia.' }
      ] }
  ]
};
window.TEMAS.push(T);
})();
