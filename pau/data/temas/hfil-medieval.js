/* Historia de la Filosofía · Filosofía medieval: fe y razón. Conceptos de la PAU 2025; texto tipo PAU (Tomás de Aquino). */
(() => {
/* tres posturas sobre razón y fe */
const figRazonFe = `<figure><svg viewBox="0 0 680 230" role="img" aria-label="Tres modelos de relación entre razón y fe">
  ${[['Agustín', 's. IV-V', 'colaboración', 'Cree para entender, entiende para creer', 113, '#a8854f', 1], ['Tomás de Aquino', 's. XIII', 'armonía y autonomía', 'Dos caminos distintos hacia una misma verdad', 340, '#2f5fa8', 2], ['Ockham', 's. XIV', 'separación', 'La fe no se demuestra; la razón se ocupa del mundo', 567, '#8f4a42', 3]].map(([n, s, t, d, x, c, k]) => `
  <rect x="${x - 103}" y="20" width="206" height="190" rx="18" fill="var(--card)" stroke="${c}" stroke-width="2"/>
  <text x="${x}" y="50" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="16" fill="${c}">${n}</text>
  <text x="${x}" y="68" text-anchor="middle" font-family="Inter" font-size="11.5" fill="var(--mute)">${s}</text>
  ${k === 1 ? `<circle cx="${x - 18}" cy="115" r="30" fill="#a8854f" opacity=".35"/><circle cx="${x + 18}" cy="115" r="30" fill="#2f5fa8" opacity=".35"/>` : k === 2 ? `<circle cx="${x - 26}" cy="115" r="28" fill="#a8854f" opacity=".35"/><circle cx="${x + 26}" cy="115" r="28" fill="#2f5fa8" opacity=".35"/><text x="${x}" y="119" text-anchor="middle" font-family="Inter" font-size="10" fill="currentColor">preámbulos</text>` : `<circle cx="${x - 40}" cy="115" r="26" fill="#a8854f" opacity=".35"/><circle cx="${x + 40}" cy="115" r="26" fill="#2f5fa8" opacity=".35"/>`}
  <text x="${x - (k === 1 ? 30 : 42)}" y="${k === 2 ? 102 : 119}" text-anchor="middle" font-family="Inter" font-weight="600" font-size="11" fill="currentColor">fe</text><text x="${x + (k === 1 ? 30 : 42)}" y="${k === 2 ? 102 : 119}" text-anchor="middle" font-family="Inter" font-weight="600" font-size="11" fill="currentColor">razón</text>
  <text x="${x}" y="168" text-anchor="middle" font-family="Inter Tight" font-weight="700" font-size="13" fill="currentColor">${t}</text>
  <foreignObject x="${x - 92}" y="174" width="184" height="36"><div xmlns="http://www.w3.org/1999/xhtml" style="font:11px/1.3 Inter,sans-serif;color:var(--mute);text-align:center">${d}</div></foreignObject>`).join('')}
</svg><figcaption>El gran problema medieval: ¿qué relación hay entre lo que sabemos por la razón y lo que creemos por la revelación?</figcaption></figure>`;

/* las cinco vías */
const vias = [['1', 'Movimiento', 'Todo lo que se mueve es movido por otro → un Primer Motor'], ['2', 'Causalidad', 'Hay una cadena de causas eficientes → una Causa primera'], ['3', 'Contingencia', 'Los seres pueden no existir → un Ser necesario'], ['4', 'Grados de perfección', 'Hay más y menos bueno → un Ser perfectísimo'], ['5', 'Orden del mundo', 'Los seres sin inteligencia actúan por un fin → una Inteligencia ordenadora']];
const figVias = `<figure><div class="tbl"><table><thead><tr><th></th><th>Vía</th><th>Parte de… y llega a…</th></tr></thead><tbody>${vias.map(v => `<tr><td><b>${v[0]}</b></td><td><b>${v[1]}</b></td><td>${v[2]}</td></tr>`).join('')}</tbody></table></div><figcaption>Las cinco vías (Suma teológica, I, q. 2): demostraciones <i>a posteriori</i>, desde los efectos visibles hasta Dios. Muy aristotélicas.</figcaption></figure>`;

const T = {
  asig: 'hfil', id: 'hfil-medieval', titulo: 'Filosofía medieval: fe y razón', sub: 'Siglos IV-XIV · Agustín, Tomás de Aquino y Ockham',
  img: 'aquino', marca: 'fides',
  explica: `
<p>Durante mil años la filosofía convive con el cristianismo (y con el islam y el judaísmo). La pregunta central es cómo encajar la <b>verdad revelada</b> en la Biblia con la <b>verdad racional</b> heredada de los griegos: el problema de las relaciones entre <span class="mk">razón y fe</span>.</p>
${personas([
  ['agustin', 'Agustín de Hipona', '354-430', 'Platonismo cristiano: «cree para entender».'],
  ['hipatia', 'Hipatia de Alejandría', 'c. 355-415', 'Filósofa y matemática; asesinada por fanáticos.'],
  ['aquino', 'Tomás de Aquino', '1225-1274', 'Síntesis de Aristóteles y cristianismo.'],
  ['ockham', 'Guillermo de Ockham', 'c. 1287-1347', 'Nominalismo y la «navaja».']
])}
${etapas([['Patrística', 's. II-VIII', 6, '#a8854f'], ['Escolástica (Averroes, Maimónides, Tomás)', 's. IX-XIII', 5, '#2f5fa8'], ['Crisis de la escolástica', 's. XIV', 1, '#8f4a42']], 'Grandes etapas del pensamiento medieval.')}
${figRazonFe}

<h2><span class="n">1</span>Agustín de Hipona: el platonismo cristiano</h2>
${ficha('agustin', 'Agustín de Hipona', 'Tagaste (Argelia), 354 - Hipona, 430', 'Tuvo una juventud agitada, fue maniqueo y escéptico, y se convirtió al cristianismo tras leer a los neoplatónicos y escuchar a Ambrosio de Milán. Obispo de Hipona. Obras: Confesiones, La ciudad de Dios.', 'Nos hiciste, Señor, para ti, y nuestro corazón está inquieto hasta que descanse en ti')}
<ul>
<li><b>Razón y fe colaboran</b>: «<span class="cir">cree para entender, entiende para creer</span>». La fe ilumina a la razón, y la razón ayuda a comprender la fe. Solo hay una verdad: la verdadera filosofía es el cristianismo.</li>
<li><b>Conocimiento por iluminación</b>: las verdades eternas (como 7+3=10) no vienen de los sentidos; Dios ilumina la mente, como el sol de Platón. «No vayas fuera, vuelve a ti mismo: en el interior del hombre habita la verdad».</li>
<li>Contra los escépticos: «<b>si me engaño, existo</b>» (anticipa el cogito de Descartes).</li>
<li>Las Ideas platónicas pasan a ser <b>ideas en la mente de Dios</b>, que crea el mundo de la nada.</li>
<li>El <b>mal</b> no es una sustancia, sino ausencia de bien; el mal moral nace del mal uso de la <b>libertad</b>.</li>
<li><i>La ciudad de Dios</i>: la historia es la lucha entre la ciudad terrena (amor a uno mismo) y la ciudad de Dios (amor a Dios).</li>
</ul>

<h2><span class="n">2</span>Hipatia de Alejandría</h2>
<p>Dirigió la escuela neoplatónica de Alejandría y enseñó matemáticas y astronomía (comentarios a Diofanto y Apolonio, mejoras del astrolabio). Pagana y respetada por cristianos y paganos, fue <b>asesinada en el 415</b> por una turba de fanáticos cristianos en medio de las luchas de poder de la ciudad. Es símbolo de la libertad de pensamiento y de las mujeres en la ciencia.</p>

<h2><span class="n">3</span>Tomás de Aquino: la síntesis</h2>
<p>En el siglo XIII llegan a Europa las obras de Aristóteles, traducidas y comentadas por los árabes (<b>Averroes</b>, que defendía la <b>doble verdad</b>) y los judíos (Maimónides). Tomás las une con el cristianismo:</p>
<div class="vs">
<div><h4>Autonomía</h4><p>Razón y fe son <b>dos fuentes distintas</b> de conocimiento: la filosofía parte de los sentidos; la teología, de la revelación.</p></div>
<div><h4>Armonía</h4><p>No pueden contradecirse, porque <b>la verdad no puede contradecir a la verdad</b>: ambas vienen de Dios. Si hay conflicto, la razón se ha equivocado.</p></div>
<div><h4>Preámbulos de la fe</h4><p>Hay verdades a las que se llega por los dos caminos: que <b>Dios existe</b>, que el alma es inmortal. Los dogmas (Trinidad) solo por fe.</p></div>
</div>
${figVias}
<p>Otras ideas: distinción entre <b>esencia y existencia</b> (solo en Dios coinciden); el alma como forma del cuerpo (aristotélica) pero inmortal; <b>ley natural</b> (la razón descubre que hay que hacer el bien y evitar el mal, conservar la vida, vivir en sociedad…), base de la ley humana.</p>

<h2><span class="n">4</span>Ockham y la crisis de la escolástica</h2>
<ul>
<li><b>Separación de razón y fe</b>: las verdades de fe no se pueden demostrar; la razón debe ocuparse del mundo observable. Abre el camino a la ciencia moderna y a la secularización.</li>
<li><b>Nominalismo</b>: solo existen <b>individuos</b>; los universales («hombre», «árbol») son solo nombres o signos (problema de los universales).</li>
<li><span class="mk">Navaja de Ockham</span>: «no hay que multiplicar los entes sin necesidad»: la explicación más sencilla es preferible.</li>
<li>Defiende la separación entre el poder del papa y el del emperador.</li>
</ul>
`,
  esquema: `
<div class="blk"><h4>Razón y fe <small>s. IV-XIV</small></h4>${caras([['agustin', 'Agustín'], ['aquino', 'Tomás'], ['ockham', 'Ockham'], ['hipatia', 'Hipatia']])}<ul><li>Problema: verdad revelada vs verdad racional</li><li>Averroes: <b>doble verdad</b></li></ul></div>
<div class="row">
<div class="blk"><h4>Agustín</h4><ul><li>Cree para entender</li><li>Iluminación · interioridad</li><li>«Si me engaño, existo»</li><li>Ideas en la mente de Dios</li><li>Mal = ausencia de bien · libertad</li><li>Ciudad de Dios</li></ul></div>
<div class="blk"><h4>Tomás</h4><ul><li><b>Autonomía + armonía</b></li><li>Preámbulos de la fe</li><li><b>5 vías</b> a posteriori</li><li>Esencia y existencia</li><li>Ley natural</li></ul></div>
</div>
<div class="blk"><h4>Ockham</h4><div class="chips"><span class="chip"><b>Separación</b> razón/fe</span><span class="chip"><b>Nominalismo</b></span><span class="chip">Navaja</span><span class="chip">Camino a la ciencia moderna</span></div></div>`,
  contexto: 'Filosofía medieval. Relación razón-fe. Patrística y escolástica. Agustín de Hipona: conversión, neoplatonismo, «cree para entender, entiende para creer», iluminación, interioridad, «si me engaño, existo», ideas ejemplares en la mente de Dios, creación, mal como privación, libre albedrío, La ciudad de Dios. Hipatia de Alejandría: neoplatonismo, matemática y astronomía, asesinato en 415. Averroes y la doble verdad, Maimónides. Tomás de Aquino: autonomía y armonía de razón y fe, preámbulos de la fe, cinco vías, esencia y existencia, ley natural. Guillermo de Ockham: separación de razón y fe, nominalismo, problema de los universales, navaja de Ockham, separación de poderes papa-emperador, crisis de la escolástica.',
  test: [
    { q: '¿Cuál es el problema central de la filosofía medieval?', o: ['El origen del cosmos', 'La relación entre razón y fe', 'La mejor forma de gobierno', 'El método científico'], a: 1, e: 'Revelación frente a filosofía griega.' },
    { q: '«Cree para entender, entiende para creer» resume la postura de…', o: ['Ockham', 'Agustín de Hipona', 'Averroes', 'Descartes'], a: 1, e: 'Colaboración entre razón y fe.' },
    { q: '¿Qué filosofía griega influye más en Agustín?', o: ['Atomismo', 'Platonismo (neoplatonismo)', 'Aristotelismo', 'Sofística'], a: 1, e: 'Plotino y los neoplatónicos.' },
    { q: '¿Cómo conocemos las verdades eternas según Agustín?', o: ['Por los sentidos', 'Por iluminación divina', 'Por reminiscencia', 'Por abstracción'], a: 1, e: 'Dios ilumina la mente.' },
    { q: '¿Qué es el mal para Agustín?', o: ['Una sustancia', 'Ausencia de bien', 'Un dios', 'La materia'], a: 1, e: 'El mal moral nace del mal uso de la libertad.' },
    { q: '¿Quién fue Hipatia?', o: ['Una santa', 'Una filósofa neoplatónica y matemática de Alejandría', 'Una reina', 'La madre de Agustín'], a: 1, e: 'Asesinada en el 415.' },
    { q: '¿Qué defendía Averroes?', o: ['La doble verdad (filosófica y religiosa)', 'Las cinco vías', 'El nominalismo', 'La iluminación'], a: 0, e: 'Comentarista de Aristóteles.' },
    { q: '¿Qué filósofo griego sintetizó Tomás de Aquino con el cristianismo?', o: ['Platón', 'Aristóteles', 'Epicuro', 'Heráclito'], a: 1, e: 'Gracias a las traducciones árabes.' },
    { q: 'Para Tomás, ¿pueden contradecirse razón y fe?', o: ['Sí, a menudo', 'No, porque la verdad no contradice a la verdad', 'Solo en política', 'Depende del papa'], a: 1, e: 'Autonomía y armonía.' },
    { q: '¿Qué son los preámbulos de la fe?', o: ['Las oraciones', 'Verdades accesibles a la razón y a la fe, como la existencia de Dios', 'Los dogmas', 'Los mandamientos'], a: 1, e: 'La Trinidad, en cambio, solo por fe.' },
    { q: '¿De qué tipo son las cinco vías?', o: ['A priori', 'A posteriori: de los efectos a la causa', 'Místicas', 'Matemáticas'], a: 1, e: 'Parten de la experiencia.' },
    { q: '¿Qué vía parte de que los seres pueden no existir?', o: ['Movimiento', 'Causalidad', 'Contingencia', 'Orden'], a: 2, e: 'Llega a un Ser necesario.' },
    { q: '¿Qué es la ley natural para Tomás?', o: ['Las leyes de la física', 'La participación de la ley eterna en la razón humana', 'Las leyes del rey', 'El derecho canónico'], a: 1, e: 'Hacer el bien y evitar el mal.' },
    { q: '¿Qué sostiene el nominalismo de Ockham?', o: ['Que los universales son realidades', 'Que solo existen individuos y los universales son nombres', 'Que solo existen Ideas', 'Que no hay individuos'], a: 1, e: 'Problema de los universales.' },
    { q: '¿Qué dice la «navaja de Ockham»?', o: ['Que hay que dudar de todo', 'Que no hay que multiplicar los entes sin necesidad', 'Que la fe es superior', 'Que el rey debe gobernar'], a: 1, e: 'Principio de economía.' },
    { q: '¿Qué relación entre razón y fe defiende Ockham?', o: ['Colaboración', 'Armonía', 'Separación', 'Identidad'], a: 2, e: 'Abre camino a la ciencia moderna.' }
  ],
  pau: [window.pauFil({
    corto: 'Tipo PAU · razón y fe', fuente: 'Examen tipo PAU (texto elegido por la app) · conceptos y redacción de las convocatorias 2025 · Historia de la Filosofía',
    intro: 'Ningún examen de 2025-2026 ha puesto aún un texto medieval, así que el texto es una traducción propia de Tomás de Aquino. Conceptos y redacción sí son de exámenes reales de 2025.',
    texto: 'Aunque la verdad de la fe cristiana excede la capacidad de la razón humana, sin embargo, los principios que la razón conoce por naturaleza no pueden ser contrarios a esta verdad. Pues lo que está naturalmente ínsito en la razón es tan verdadero que no se puede pensar que sea falso; y tampoco es lícito creer que sea falso lo que se tiene por fe, ya que ha sido confirmado por Dios. Así pues, como solo lo falso es contrario a lo verdadero, según consta por sus definiciones, es imposible que la verdad de la fe sea contraria a los principios que la razón conoce naturalmente. Además, lo que el maestro pone en el alma del discípulo procede del saber del maestro, a no ser que enseñe con engaño, lo cual sería impío decir de Dios. Ahora bien, el conocimiento de los principios conocidos naturalmente nos ha sido infundido por Dios, puesto que Dios es el autor de nuestra naturaleza. Luego estos principios están también contenidos en la sabiduría divina. Y, por tanto, todo lo que sea contrario a ellos es contrario a la sabiduría divina, y no puede proceder de Dios.',
    cita: 'Tomás de Aquino, Suma contra los gentiles, I, 7 (traducción propia para la app)',
    tema: 'la relación entre razón y fe: si las verdades de fe pueden contradecir a las verdades que conoce la razón natural.',
    tesis: 'la verdad de fe, aunque supera a la razón, no puede contradecir los principios de la razón natural; argumentos: solo lo falso se opone a lo verdadero y ambas son verdaderas; Dios, autor de nuestra naturaleza y de la revelación, no puede engañarnos (analogía del maestro).',
    contexto: 'siglo XIII, universidades, llegada de Aristóteles por los árabes, averroísmo latino y doble verdad; Tomás como síntesis de autonomía y armonía (preámbulos de la fe, cinco vías); relacionar con Agustín (colaboración: cree para entender), Averroes (doble verdad), Ockham (separación) o con la Ilustración y Kant (límites de la razón, la religión dentro de los límites de la mera razón).',
    conceptos: [['Doble verdad en la filosofía medieval', 'tesis atribuida a Averroes y los averroístas latinos (Siger de Brabante): algo puede ser verdadero en filosofía y falso en teología, o al revés; Tomás la rechaza.'], ['Fe en la filosofía medieval', 'asentimiento a las verdades reveladas por Dios que superan a la razón; para Agustín ilumina la razón; para Tomás armoniza con ella; para Ockham es un ámbito separado.'], ['Razón y fe en la filosofía medieval', 'problema central de la Edad Media sobre la relación entre la verdad racional y la revelada: colaboración, armonía o separación.'], ['Mito', 'relato tradicional sobre el origen del mundo protagonizado por dioses.']],
    redaccion: 'La relación entre razón y fe en la filosofía medieval (tema tipo PAU de los saberes básicos)',
    redGuia: 'el problema y su contexto (cristianismo, islam y judaísmo frente a la filosofía griega); Agustín (fe y razón colaboran, iluminación, platonismo cristiano); Averroes y la doble verdad; Tomás de Aquino (autonomía, armonía, preámbulos, cinco vías); Ockham (separación, nominalismo, navaja) y la crisis de la escolástica como paso a la modernidad.',
    actual: 'A partir de lo expuesto, y si lo considera necesario ayudándose de su conocimiento de la Historia de la filosofía, ¿considera que el debate entre razón y creencias religiosas sigue vigente en la actualidad? ¿Por qué?'
  })]
};
window.TEMAS.push(T);
})();
