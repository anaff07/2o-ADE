/* Historia de la Filosofía · Platón. PAU julio 2025 (DANA) y PAU 2024 (República). */
(() => {
/* la línea dividida */
const figLinea = `<figure><svg viewBox="0 0 680 300" role="img" aria-label="La línea dividida de Platón">
  <rect x="0" y="0" width="340" height="300" rx="18" fill="#efe9df"/><rect x="340" y="0" width="340" height="300" rx="18" fill="#e4ecf3"/>
  <text x="170" y="28" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="15" fill="#8a6a3a">MUNDO SENSIBLE · opinión (doxa)</text>
  <text x="510" y="28" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="15" fill="#2f5fa8">MUNDO INTELIGIBLE · ciencia (episteme)</text>
  ${[['Imágenes', 'sombras, reflejos', 'Imaginación (eikasía)', 85], ['Cosas', 'seres vivos, objetos', 'Creencia (pístis)', 255], ['Objetos matemáticos', 'el triángulo, los números', 'Razón discursiva (diánoia)', 425], ['Ideas', 'Justicia, Belleza… y el Bien', 'Inteligencia (nóesis)', 595]].map(([o, e, c, x], i) => `
  <rect x="${x - 72}" y="${200 - i * 36}" width="144" height="${60 + i * 36}" rx="12" fill="var(--card)" stroke="${i < 2 ? '#a8854f' : '#2f5fa8'}" stroke-width="2"/>
  <text x="${x}" y="${222 - i * 36}" text-anchor="middle" font-family="Inter Tight" font-weight="700" font-size="13" fill="currentColor">${o}</text>
  <text x="${x}" y="${238 - i * 36}" text-anchor="middle" font-family="Inter" font-size="10.5" fill="var(--mute)">${e}</text>
  <text x="${x}" y="285" text-anchor="middle" font-family="Inter" font-weight="600" font-size="11.5" fill="${i < 2 ? '#8a6a3a' : '#2f5fa8'}">${c}</text>`).join('')}
  <path d="M40 120 Q340 30 640 60" stroke="var(--gold)" stroke-width="2" fill="none" stroke-dasharray="5 5"/><text x="60" y="110" font-family="Caveat" font-size="20" fill="var(--gold)">dialéctica: subir hacia el Bien</text>
</svg><figcaption>Cada grado de realidad (arriba) corresponde a un grado de conocimiento (abajo). Cuanto más a la derecha, más real y más verdadero.</figcaption></figure>`;

/* el alma y la ciudad */
const figAlma = `<figure><div class="tbl"><table><thead><tr><th>Parte del alma</th><th>Sede</th><th>Virtud</th><th>Clase social</th><th>Imagen del Fedro</th></tr></thead><tbody>
<tr><td><b>Racional</b></td><td>cabeza</td><td>prudencia / sabiduría</td><td>gobernantes (filósofos)</td><td>el auriga</td></tr>
<tr><td><b>Irascible</b> (voluntad, coraje)</td><td>pecho</td><td>fortaleza / valor</td><td>guardianes (soldados)</td><td>el caballo blanco, dócil</td></tr>
<tr><td><b>Concupiscible</b> (apetitos)</td><td>vientre</td><td>templanza</td><td>productores (artesanos, campesinos)</td><td>el caballo negro, rebelde</td></tr>
</tbody></table></div><figcaption>La <b>justicia</b> es la armonía: cada parte (del alma y de la ciudad) cumple su función bajo el mando de la razón.</figcaption></figure>`;

/* la caverna en viñetas */
const figCaverna = `<figure><svg viewBox="0 0 680 210" role="img" aria-label="El mito de la caverna">
  <rect x="0" y="0" width="680" height="210" rx="18" fill="#2b2a28"/>
  <path d="M470 0 L680 0 L680 210 L520 210 Q500 120 470 0 Z" fill="#f5e7b8"/>
  <circle cx="610" cy="55" r="26" fill="#f2c14e"/><text x="610" y="100" text-anchor="middle" font-family="Inter" font-size="11" fill="#6b5a2a">el Sol = el Bien</text>
  <rect x="30" y="30" width="16" height="150" fill="#b8b2a6"/><text x="40" y="200" font-family="Inter" font-size="10.5" fill="#d8d2c4" text-anchor="middle">pared</text>
  ${[70, 100, 130].map(x => `<circle cx="${x + 120}" cy="138" r="9" fill="#d8d2c4"/><rect x="${x + 112}" y="148" width="16" height="30" rx="5" fill="#d8d2c4"/>`).join('')}
  <text x="220" y="196" text-anchor="middle" font-family="Inter" font-size="10.5" fill="#d8d2c4">prisioneros encadenados</text>
  <rect x="290" y="96" width="120" height="8" fill="#8f8a80"/><text x="350" y="90" text-anchor="middle" font-family="Inter" font-size="10.5" fill="#d8d2c4">muro y objetos</text>
  <path d="M420 120 q10 -30 20 0 q-10 20 -20 0" fill="#e67e22"/><text x="430" y="150" text-anchor="middle" font-family="Inter" font-size="10.5" fill="#d8d2c4">fuego</text>
  ${[60, 90, 120].map(y => `<ellipse cx="38" cy="${y}" rx="7" ry="11" fill="#555"/>`).join('')}
  <path d="M250 60 Q360 20 500 40" stroke="#f2c14e" stroke-width="2" fill="none" stroke-dasharray="4 4"/><text x="300" y="38" font-family="Caveat" font-size="20" fill="#f2c14e">ascenso del liberado</text>
</svg><figcaption>República VII. Las sombras son el mundo sensible; salir de la caverna es la educación filosófica; volver a liberar a los demás es el deber político del filósofo.</figcaption></figure>`;

const T = {
  asig: 'hfil', id: 'hfil-platon', titulo: 'Platón', sub: '427-347 a. C. · Las Ideas, el alma y la ciudad justa',
  img: 'platon', marca: 'ἰδέα',
  explica: `
${ficha('platon', 'Platón', 'Atenas, 427-347 a. C.', 'Aristócrata ateniense y discípulo de Sócrates. Tras la condena de su maestro viajó a Italia y Sicilia (intentó educar al tirano de Siracusa) y fundó la Academia (387 a. C.), donde estudió Aristóteles. Escribió diálogos: Apología, Fedón, Banquete, República, Fedro, Timeo, Leyes…', 'No entre aquí quien no sepa geometría')}
<p>Platón quiere responder a dos problemas: el <b>relativismo</b> de los sofistas (que hacía imposible saber qué es la justicia) y el debate entre <b>Heráclito y Parménides</b>. Su solución: hay <span class="mk">dos mundos</span>. Todo su sistema está al servicio de una idea política: construir una <b>ciudad justa</b>.</p>

<h2><span class="n">1</span>La teoría de las Ideas (ontología)</h2>
<div class="vs">
<div><h4>Mundo sensible</h4><ul><li>Lo que vemos y tocamos</li><li>Cambiante, múltiple, imperfecto (Heráclito)</li><li>Copia o sombra de las Ideas</li><li>Lo conocen los sentidos: <b>opinión (doxa)</b></li></ul></div>
<div><h4>Mundo inteligible</h4><ul><li>Las <b>Ideas</b> (o Formas): la Justicia, la Belleza, el Círculo…</li><li>Eternas, inmutables, perfectas, únicas (Parménides)</li><li>Son el modelo de las cosas</li><li>Las conoce la razón: <b>ciencia (episteme)</b></li></ul></div>
</div>
<p>Las cosas <b>participan</b> de las Ideas o las <b>imitan</b> (mímesis): algo es bello porque participa de la Belleza. Las Ideas están jerarquizadas y en la cima está la <span class="cir">Idea de Bien</span>, que da ser e inteligibilidad a todas, como el sol da vida y luz. En el <i>Timeo</i>, un <b>Demiurgo</b> modela el mundo mirando a las Ideas.</p>

<h2><span class="n">2</span>El conocimiento (epistemología)</h2>
${figLinea}
<p><b>Conocer es recordar</b> (<span class="mk">reminiscencia</span>, Menón y Fedón): el alma contempló las Ideas antes de nacer y los objetos sensibles nos las hacen recordar. El método para ascender es la <b>dialéctica</b>, el diálogo que se eleva de idea en idea hasta el Bien. La educación del filósofo dura hasta los 50 años (gimnasia, música, matemáticas, dialéctica).</p>
${figCaverna}

<h2><span class="n">3</span>El ser humano (antropología)</h2>
<p><b>Dualismo</b>: el ser humano es un <b>alma</b> inmortal encerrada en un <b>cuerpo</b> («el cuerpo es la cárcel del alma»). El alma pertenece al mundo de las Ideas; su meta es liberarse del cuerpo por la filosofía. Argumentos de su inmortalidad en el <i>Fedón</i> (los contrarios, la reminiscencia, la afinidad con las Ideas).</p>
${figAlma}

<h2><span class="n">4</span>Ética y política: la ciudad justa</h2>
<p>Como Sócrates, Platón cree que la virtud es conocimiento. La <b>justicia</b> es la armonía del alma y de la ciudad. En la <i>República</i> diseña un <span class="mk">Estado ideal</span>:</p>
<ul>
<li>Tres clases según el alma predominante, seleccionadas por la educación, no por la cuna (con mujeres también guardianas).</li>
<li>Los guardianes y gobernantes no tienen <b>propiedad privada ni familia</b> propia, para no caer en el egoísmo.</li>
<li>Deben gobernar los que conocen el Bien: <span class="cir">el rey filósofo</span>.</li>
<li>Critica la <b>democracia</b> (gobierno de la opinión y la demagogia, que condenó a Sócrates). Degeneración de regímenes: aristocracia → timocracia → oligarquía → democracia → tiranía.</li>
</ul>
<div class="box doc">«A menos que los filósofos reinen en los Estados, o los que ahora son llamados reyes y gobernantes filosofen de modo genuino y adecuado (…), no habrá, querido Glaucón, fin de los males para los Estados ni tampoco, creo, para el género humano.»<cite>República, 473d (PAU julio 2025)</cite></div>
`,
  esquema: `
<div class="blk"><h4>Platón <small>427-347 a. C.</small></h4>${caras([['platon', 'Platón'], ['socrates', 'Sócrates']])}<ul><li>Problemas: relativismo sofista + Heráclito/Parménides</li><li>Academia (387 a. C.) · diálogos</li></ul></div>
<div class="row">
<div class="blk"><h4>Ontología</h4><ul><li><b>Dos mundos</b>: sensible / inteligible</li><li>Ideas: eternas, perfectas, modelo</li><li>Participación, imitación</li><li>Cima: <b>Idea de Bien</b> · Demiurgo</li></ul></div>
<div class="blk"><h4>Conocimiento</h4><ul><li>Doxa (eikasía, pístis) / episteme (diánoia, nóesis)</li><li><b>Reminiscencia</b></li><li>Dialéctica · caverna</li></ul></div>
</div>
<div class="row">
<div class="blk"><h4>Alma</h4><ul><li><b>Dualismo</b>: cuerpo = cárcel</li><li>Inmortal (Fedón)</li><li>Racional / irascible / concupiscible (auriga)</li></ul></div>
<div class="blk"><h4>Política</h4><ul><li>Justicia = armonía</li><li>Gobernantes / guardianes / productores</li><li>Sin propiedad ni familia</li><li><b>Rey filósofo</b> · crítica de la democracia</li></ul></div>
</div>`,
  contexto: 'Platón. Vida, Academia, diálogos, influencia de Sócrates, Heráclito, Parménides y pitagóricos; respuesta al relativismo sofista. Teoría de las Ideas: dualismo ontológico (mundo sensible e inteligible), participación e imitación, Idea de Bien, Demiurgo (Timeo). Epistemología: línea dividida (eikasía, pístis, diánoia, nóesis), doxa y episteme, reminiscencia, dialéctica, alegoría de la caverna. Antropología: dualismo alma-cuerpo, inmortalidad (Fedón), alma tripartita (racional, irascible, concupiscible; mito del carro alado). Ética: intelectualismo, justicia como armonía, virtudes (prudencia, fortaleza, templanza, justicia). Política: República, Estado ideal, tres clases, comunismo de los guardianes, rey filósofo (República 473d), crítica de la democracia, degeneración de los regímenes. Debate político sobre el mejor orden social en la Antigüedad.',
  test: [
    { q: '¿Qué dos problemas quiere resolver Platón con la teoría de las Ideas?', o: ['El relativismo sofista y el debate Heráclito-Parménides', 'La existencia de Dios y del mal', 'El método científico y la religión', 'La esclavitud y la guerra'], a: 0, e: 'Necesita verdades universales y estables.' },
    { q: '¿Cómo son las Ideas?', o: ['Cambiantes y materiales', 'Eternas, inmutables, perfectas', 'Pensamientos de cada persona', 'Imágenes en el agua'], a: 1, e: 'Existen en el mundo inteligible.' },
    { q: '¿Cuál es la Idea suprema?', o: ['La Justicia', 'La Belleza', 'El Bien', 'El Ser'], a: 2, e: 'Como el sol en la caverna.' },
    { q: '¿Qué relación tienen las cosas sensibles con las Ideas?', o: ['Ninguna', 'Participan de ellas o las imitan', 'Las crean', 'Son lo mismo'], a: 1, e: 'Participación y mímesis.' },
    { q: 'En la línea dividida, ¿qué grado de conocimiento corresponde a las Ideas?', o: ['Eikasía', 'Pístis', 'Diánoia', 'Nóesis'], a: 3, e: 'Inteligencia o intelección.' },
    { q: '¿Qué conocimiento corresponde al mundo sensible?', o: ['Episteme', 'Doxa (opinión)', 'Dialéctica', 'Reminiscencia'], a: 1, e: 'Imaginación y creencia.' },
    { q: '¿Qué es la reminiscencia?', o: ['Conocer es recordar lo que el alma contempló antes de nacer', 'Escribir memorias', 'Un mito sobre el diluvio', 'La educación física'], a: 0, e: 'Menón y Fedón.' },
    { q: 'En la caverna, ¿qué representan las sombras?', o: ['Las Ideas', 'El mundo sensible y la opinión', 'El Bien', 'Las matemáticas'], a: 1, e: 'Lo que los prisioneros toman por real.' },
    { q: '¿Cómo concibe Platón la relación alma-cuerpo?', o: ['Monismo', 'Dualismo: el cuerpo es la cárcel del alma', 'El alma es la forma del cuerpo', 'No existe el alma'], a: 1, e: 'Aristóteles lo criticará.' },
    { q: '¿Qué parte del alma corresponde a los guardianes?', o: ['Racional', 'Irascible', 'Concupiscible', 'Ninguna'], a: 1, e: 'Virtud: fortaleza.' },
    { q: '¿Qué virtud corresponde a la parte racional?', o: ['Templanza', 'Fortaleza', 'Prudencia o sabiduría', 'Justicia'], a: 2, e: 'Propia de los gobernantes.' },
    { q: '¿Qué es la justicia para Platón?', o: ['Lo que conviene al más fuerte', 'La armonía en que cada parte cumple su función', 'Lo que decide la mayoría', 'Una convención'], a: 1, e: 'En el alma y en la ciudad.' },
    { q: '¿Quién debe gobernar la ciudad ideal?', o: ['El pueblo', 'Los ricos', 'Los filósofos', 'Los soldados'], a: 2, e: 'El rey filósofo (República 473d).' },
    { q: '¿Por qué los guardianes no tienen propiedad ni familia?', o: ['Por pobreza', 'Para que no antepongan su interés al de la ciudad', 'Por religión', 'Porque son esclavos'], a: 1, e: 'El llamado «comunismo» platónico.' },
    { q: '¿Qué opinaba Platón de la democracia?', o: ['Era el mejor régimen', 'Era el gobierno de la opinión y llevaba a la tiranía', 'No la conocía', 'Era igual que la aristocracia'], a: 1, e: 'La democracia condenó a Sócrates.' },
    { q: '¿Cómo se llama el artesano divino del Timeo?', o: ['Nous', 'Demiurgo', 'Logos', 'Motor inmóvil'], a: 1, e: 'Ordena la materia mirando a las Ideas.' },
    { q: '¿Qué institución fundó Platón?', o: ['El Liceo', 'La Academia', 'El Jardín', 'La Stoa'], a: 1, e: 'En 387 a. C.' }
  ],
  pau: [window.pauFil({
    corto: 'Julio 2025 (DANA) · República', fuente: 'PAU Julio 2025 (convocatoria DANA) · Historia de la Filosofía',
    texto: '—A menos que los filósofos reinen en los Estados, o los que ahora son llamados reyes y gobernantes filosofen de modo genuino y adecuado, y que coincidan en una misma persona el poder político y la filosofía, y que se prohíba rigurosamente que marchen separadamente por cada uno de estos dos caminos las múltiples naturalezas que actualmente hacen así, no habrá, querido Glaucón, fin de los males para los Estados ni tampoco, creo, para el género humano; tampoco antes de eso se producirá, en la medida de lo posible, ni verá la luz del sol, la organización política que ahora acabamos de describir verbalmente. Esto es lo que desde hace rato titubeo en decir, porque veía que era un modo de hablar paradójico; y es difícil advertir que no hay otra manera de ser feliz, tanto en la vida privada como en la pública.<br>Glaucón exclamó:<br>—¡Qué palabras, Sócrates, qué discurso has dejado escapar! Después de hablar así, tienes que pensar que se han de echar sobre ti muchos hombres nada insignificantes, se quitarán sus mantos, por así decirlo, y, despojados de éstos, cogerán la primera arma que tengan a mano, dispuestos a hacer cualquier barbaridad; de modo que, si no te defiendes con tu argumento o esquivas los golpes, verdaderamente expiarás tu falta convirtiéndote en objeto de burla.',
    cita: 'Platón, República, 473d-474a (trad. Conrado Eggers), Madrid, Gredos, 1986',
    tema: 'quién debe gobernar en el Estado justo: la unión de filosofía y poder político (el rey filósofo).',
    tesis: 'solo si los filósofos gobiernan, o los gobernantes se hacen verdaderos filósofos, terminarán los males de los Estados y del género humano y será posible la ciudad justa y la felicidad pública y privada; Platón reconoce que la tesis es paradójica y provocará el rechazo y la burla de muchos.',
    contexto: 'Atenas en crisis tras la Guerra del Peloponeso, condena de Sócrates, desconfianza hacia la democracia, viajes a Siracusa; relación con la teoría de las Ideas (solo el filósofo conoce el Bien), la caverna, el alma tripartita y las tres clases; relacionar con los sofistas (Protágoras, la virtud política como saber de todos), con Aristóteles (Política, mejor régimen mixto) o con autores modernos (Popper, críticas al Estado ideal; contractualismo).',
    conceptos: [['Idea en Platón', 'realidad eterna, inmutable y perfecta del mundo inteligible, modelo de las cosas sensibles, que participan de ella; se conoce por la razón (nóesis); la suprema es la Idea de Bien.'], ['Alma en Platón', 'principio inmortal y racional encerrado en el cuerpo, de naturaleza afín a las Ideas; tripartita (racional, irascible, concupiscible).'], ['Bien en Platón', 'Idea suprema que da ser e inteligibilidad a las demás (como el sol en la caverna); fin del conocimiento y de la política.'], ['Physis', 'naturaleza que brota y se transforma por sí misma; buscada por los presocráticos.']],
    redaccion: 'El debate político sobre el mejor orden social en la Antigüedad (PAU julio 2025, DANA)',
    redGuia: 'la polis y la democracia ateniense; sofistas (nomos como convención, virtud política enseñable); Sócrates (justicia y ley); Platón (República: justicia como armonía, clases, educación, rey filósofo, crítica a la democracia, degeneración de regímenes); Aristóteles (zoon politikon, formas puras e impuras, politeia y clase media).',
    actual: 'A partir de lo expuesto, y si lo considera necesario ayudándose de su conocimiento de la Historia de la filosofía, ¿cree que podemos seguir aprendiendo de ese debate en la actualidad? ¿Por qué?'
  })]
};
window.TEMAS.push(T);
})();
