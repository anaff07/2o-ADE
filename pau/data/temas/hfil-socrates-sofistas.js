/* Historia de la Filosofía · Sofistas, Sócrates y Aspasia. PAU junio 2025 (texto), julio 2025 (redacción) y junio 2026 (concepto). */
(() => {
/* el método socrático en dos pasos */
const figMetodo = `<figure><svg viewBox="0 0 680 200" role="img" aria-label="El método socrático: ironía y mayéutica">
  <rect x="20" y="30" width="290" height="130" rx="18" fill="var(--card)" stroke="#8f4a42" stroke-width="2"/>
  <text x="40" y="62" font-family="Inter Tight" font-weight="800" font-size="20" fill="#8f4a42">1 · Ironía</text>
  <foreignObject x="40" y="74" width="255" height="84"><div xmlns="http://www.w3.org/1999/xhtml" style="font:13px/1.4 Inter,sans-serif;color:var(--mute)">Sócrates finge no saber y, con preguntas, muestra al otro que su «saber» era solo opinión. Resultado: «solo sé que no sé nada».</div></foreignObject>
  <path d="M318 95 l40 0 m-10 -8 l10 8 l-10 8" stroke="var(--ink)" stroke-width="2.5" fill="none"/>
  <rect x="370" y="30" width="290" height="130" rx="18" fill="var(--card)" stroke="#3f7f5f" stroke-width="2"/>
  <text x="390" y="62" font-family="Inter Tight" font-weight="800" font-size="20" fill="#3f7f5f">2 · Mayéutica</text>
  <foreignObject x="390" y="74" width="255" height="84"><div xmlns="http://www.w3.org/1999/xhtml" style="font:13px/1.4 Inter,sans-serif;color:var(--mute)">Como una partera, ayuda a «dar a luz» la verdad que el otro lleva dentro, buscando la <b>definición universal</b> (¿qué es la justicia?).</div></foreignObject>
  <text x="340" y="190" text-anchor="middle" font-family="Caveat" font-size="22" fill="var(--gold)">diálogo → definición → virtud</text>
</svg><figcaption>Sócrates no escribió nada: lo conocemos por los diálogos de Platón, Jenofonte y la comedia de Aristófanes.</figcaption></figure>`;

const T = {
  asig: 'hfil', id: 'hfil-socrates-sofistas', titulo: 'Sofistas, Sócrates y Aspasia', sub: 'Siglo V a. C. · La Ilustración griega',
  img: 'muerte-socrates', marca: 'ἀρετή',
  explica: `
<p>En la Atenas democrática de Pericles, la filosofía cambia de pregunta: ya no interesa tanto la naturaleza sino <b>el ser humano y la ciudad</b>. Es el <span class="mk">giro antropológico</span> o «Ilustración griega»: ¿qué es la justicia? ¿Las leyes son naturales o convenciones? ¿Se puede enseñar la virtud?</p>
${personas([
  ['protagoras', 'Protágoras', 'c. 485-411 a. C.', '«El hombre es la medida de todas las cosas».'],
  ['gorgias', 'Gorgias', 'c. 485-380 a. C.', 'Maestro de retórica; escepticismo.'],
  ['socrates', 'Sócrates', '470-399 a. C.', '«Conócete a ti mismo».'],
  ['aspasia', 'Aspasia de Mileto', 'c. 470-400 a. C.', 'Maestra de retórica, compañera de Pericles.']
])}

<h2><span class="n">1</span>El contexto: la Atenas de Pericles</h2>
<p>Tras las Guerras Médicas, Atenas vive su siglo de oro (s. V a. C.): <b>democracia</b> directa en la Asamblea, tribunales con jurados populares, comercio y arte (Partenón). Para triunfar en política había que <b>hablar bien</b> y convencer. Ahí aparecen unos maestros que cobran por enseñar ese arte. Pero eran ciudadanos solo los varones adultos libres hijos de atenienses: <span class="mk3">mujeres, esclavos y metecos</span> quedaban fuera.</p>

<h2><span class="n">2</span>Los sofistas</h2>
<p>«Sofista» significaba «sabio»; luego, por la crítica de Platón, acabó queriendo decir tramposo con las palabras. Eran <b>profesores itinerantes</b> que enseñaban <b>retórica</b> y <b>areté</b> política (la excelencia del ciudadano) a cambio de dinero.</p>
<div class="vs">
<div><h4>Relativismo</h4><p><b>Protágoras</b>: «El hombre es la <span class="cir">medida de todas las cosas</span>». Cada uno percibe y valora según su punto de vista: no hay verdades absolutas, sino opiniones más o menos útiles.</p></div>
<div><h4>Escepticismo</h4><p><b>Gorgias</b>: nada existe; si existiera, no podríamos conocerlo; y si lo conociéramos, no podríamos comunicarlo. La palabra no transmite la verdad: <b>persuade</b>.</p></div>
<div><h4>Physis frente a nomos</h4><p>Las leyes (<b>nomos</b>) son <b>convenciones</b> humanas, distintas en cada pueblo, no naturaleza (<b>physis</b>). Para unos, la ley protege a los débiles; para otros (Calicles, Trasímaco), «la justicia es lo que conviene al más fuerte».</p></div>
</div>

<h2><span class="n">3</span>Sócrates</h2>
${ficha('socrates', 'Sócrates', 'Atenas, 470-399 a. C.', 'Hijo de un escultor y de una partera, nunca cobró ni escribió. Pasaba el día en el ágora preguntando. El oráculo de Delfos dijo que era el más sabio; él lo interpretó así: es el único que sabe que no sabe.', 'Solo sé que no sé nada')}
<p>Frente al relativismo, Sócrates cree que <b>existen verdades universales</b> sobre lo moral y que se alcanzan con el <b>diálogo</b>, buscando la <span class="mk">definición</span> (qué es la valentía, la piedad, la justicia), no ejemplos.</p>
${figMetodo}
<div class="box clave"><b>Intelectualismo moral</b>: la virtud es conocimiento. Quien sabe lo que es el bien, lo hace; <b>nadie obra mal a sabiendas</b>: el mal es fruto de la ignorancia. Por eso la virtud se puede enseñar, y la tarea más importante es el <span class="cir">conocimiento de sí</span> («conócete a ti mismo», inscripción de Delfos) y el cuidado del alma.</div>
<h3>El juicio y la muerte de Sócrates (399 a. C.)</h3>
<p>Tras la derrota ante Esparta y el gobierno de los <b>Treinta Tiranos</b>, la democracia restaurada lo acusó de <b>no creer en los dioses de la ciudad y corromper a la juventud</b>. Condenado a beber <b>cicuta</b>, rechazó huir: había que respetar las leyes de la ciudad. Su muerte marcó a su discípulo Platón, que perdió la confianza en la política de su tiempo (lo cuenta en la <b>Carta Séptima</b>).</p>
${foto('muerte-socrates', 'La muerte de Sócrates, de Jacques-Louis David (1787).')}

<h2><span class="n">4</span>Aspasia de Mileto</h2>
${ficha('aspasia', 'Aspasia de Mileto', 'c. 470-400 a. C.', 'Extranjera (meteca) en Atenas y compañera de Pericles. Mujer culta, enseñaba retórica y su casa era un centro de reunión de intelectuales. Platón (Menéxeno) le atribuye un discurso fúnebre y dice que Sócrates aprendió de ella oratoria.')}
<p>Su figura muestra que hubo mujeres en los orígenes de la filosofía, invisibilizadas porque no eran ciudadanas: la tradición la presentó como simple cortesana.</p>
`,
  esquema: `
<div class="blk"><h4>Contexto <small>Atenas, s. V a. C.</small></h4><ul><li>Democracia de Pericles · Asamblea · tribunales → importancia de la palabra</li><li><b>Giro antropológico</b>: del cosmos al ser humano y la polis</li><li>Fuera: mujeres, esclavos, metecos</li></ul></div>
<div class="row">
<div class="blk"><h4>Sofistas</h4>${caras([['protagoras', 'Protágoras'], ['gorgias', 'Gorgias']])}<ul><li>Profesores de <b>retórica</b> y areté, cobran</li><li>Protágoras: <b>relativismo</b></li><li>Gorgias: <b>escepticismo</b>, persuasión</li><li><b>Physis vs nomos</b>: leyes = convención</li></ul></div>
<div class="blk"><h4>Sócrates</h4>${caras([['socrates', 'Sócrates'], ['aspasia', 'Aspasia']])}<ul><li>Verdades universales · definición</li><li><b>Ironía + mayéutica</b></li><li><b>Intelectualismo moral</b>: virtud = saber</li><li>Conócete a ti mismo · cuidado del alma</li><li>Condena 399 a. C. (cicuta)</li></ul></div>
</div>`,
  contexto: 'Sofistas, Sócrates y Aspasia. Atenas de Pericles, democracia, retórica, giro antropológico, Ilustración griega. Sofistas: profesores itinerantes de retórica y areté; Protágoras (homo mensura, relativismo), Gorgias (escepticismo, persuasión), physis y nomos, convencionalismo, Calicles y Trasímaco. Sócrates: universales éticos, definición, ironía y mayéutica, «solo sé que no sé nada», intelectualismo moral (virtud es conocimiento, nadie obra mal a sabiendas), conocimiento de sí y cuidado del alma, juicio y muerte en 399 a. C. tras los Treinta Tiranos. Platón, Carta Séptima. Aspasia de Mileto: retórica, Pericles, Menéxeno, mujeres en la filosofía. Ciudadanía en Atenas (excluidos mujeres, esclavos y metecos).',
  test: [
    { q: '¿Qué es el «giro antropológico»?', o: ['El paso del interés por la naturaleza al interés por el ser humano y la polis', 'El estudio de los átomos', 'La aparición del cristianismo', 'El paso del logos al mito'], a: 0, e: 'Sofistas y Sócrates, s. V a. C.' },
    { q: '¿Qué enseñaban los sofistas?', o: ['Matemáticas', 'Retórica y virtud política a cambio de dinero', 'Religión', 'Medicina'], a: 1, e: 'Para triunfar en la Asamblea.' },
    { q: '«El hombre es la medida de todas las cosas» es de…', o: ['Sócrates', 'Protágoras', 'Gorgias', 'Platón'], a: 1, e: 'Relativismo.' },
    { q: '¿Qué defendía Gorgias?', o: ['Que hay verdades absolutas', 'Un escepticismo radical y el poder persuasivo de la palabra', 'Que todo es agua', 'El mundo de las Ideas'], a: 1, e: 'Nada existe; si existiera no se podría conocer ni comunicar.' },
    { q: 'Para los sofistas, las leyes son…', o: ['Naturales y eternas', 'Convenciones humanas (nomos)', 'Mandatos de los dioses', 'Ideas'], a: 1, e: 'Physis frente a nomos.' },
    { q: '¿Qué buscaba Sócrates con sus preguntas?', o: ['Ganar debates', 'La definición universal de los conceptos morales', 'Dinero', 'Fundar un partido'], a: 1, e: '¿Qué es la justicia?, ¿qué es la valentía?' },
    { q: '¿En qué consiste la ironía socrática?', o: ['Burlarse de los dioses', 'Fingir ignorancia para mostrar al otro que no sabe', 'Contar chistes', 'Escribir diálogos'], a: 1, e: 'Primer paso del método.' },
    { q: '¿Qué es la mayéutica?', o: ['Arte de ayudar a «dar a luz» la verdad mediante preguntas', 'Una danza', 'Un tipo de retórica sofista', 'Un mito'], a: 0, e: 'Su madre era partera.' },
    { q: '¿Qué afirma el intelectualismo moral?', o: ['Que la virtud es conocimiento y nadie obra mal a sabiendas', 'Que los intelectuales deben gobernar', 'Que el placer es el bien', 'Que no hay moral'], a: 0, e: 'El mal es ignorancia.' },
    { q: '¿Qué inscripción del templo de Delfos adoptó Sócrates?', o: ['«Nada en exceso»', '«Conócete a ti mismo»', '«Atrévete a saber»', '«Pienso, luego existo»'], a: 1, e: 'El conocimiento de sí.' },
    { q: '¿De qué fue acusado Sócrates?', o: ['De robo', 'De no creer en los dioses de la ciudad y corromper a la juventud', 'De traición a Esparta', 'De cobrar por enseñar'], a: 1, e: '399 a. C.' },
    { q: '¿Por qué no huyó Sócrates de la cárcel?', o: ['Porque estaba enfermo', 'Por respeto a las leyes de la ciudad', 'Porque no tenía dinero', 'Porque esperaba el perdón'], a: 1, e: 'Lo cuenta Platón en el Critón.' },
    { q: '¿Cómo conocemos el pensamiento de Sócrates?', o: ['Por sus libros', 'Por los diálogos de Platón y otros testimonios', 'Por inscripciones', 'No lo conocemos'], a: 1, e: 'Él no escribió nada.' },
    { q: '¿Quién fue Aspasia de Mileto?', o: ['Una reina', 'Una maestra de retórica, compañera de Pericles', 'Una diosa', 'La madre de Sócrates'], a: 1, e: 'Meteca y mujer culta, invisibilizada.' },
    { q: '¿Quiénes quedaban excluidos de la ciudadanía ateniense?', o: ['Los ancianos', 'Mujeres, esclavos y extranjeros (metecos)', 'Los comerciantes', 'Los filósofos'], a: 1, e: 'La democracia ateniense era restringida.' },
    { q: 'En la Carta Séptima (PAU 2025), ¿por qué se desengaña Platón de la política?', o: ['Por la injusticia de los Treinta y la condena de Sócrates', 'Porque perdió unas elecciones', 'Por la guerra de Troya', 'Por Aristóteles'], a: 0, e: 'Quisieron hacer cómplice a Sócrates de un crimen.' }
  ],
  pau: [window.pauFil({
    corto: 'Junio 2025 · Carta Séptima', fuente: 'PAU Junio 2025 (texto) · conceptos y redacción de julio 2025 y junio 2026 · Historia de la Filosofía',
    texto: 'Antaño, cuando yo era joven, sentí lo mismo que les pasa a otros muchos. Tenía la idea de dedicarme a la política tan pronto como fuera dueño de mis actos, y las circunstancias en que se me presentaba la situación de mi país eran las siguientes: al ser acosado por muchos lados el régimen político entonces existente, se produjo una revolución; al frente de este cambio político se establecieron como jefes cincuenta y un hombres: once en la ciudad y diez en el Pireo (…), mientras que treinta se constituyeron con plenos poderes como autoridad suprema. Ocurría que algunos de ellos eran parientes y conocidos míos y, en consecuencia, me invitaron al punto a colaborar en trabajos que, según ellos, me interesaban. Lo que me ocurrió no es de extrañar, dada mi juventud: yo creí que iban a gobernar la ciudad sacándola de un régimen injusto para llevarla a un sistema justo, de modo que puse una enorme atención en ver lo que podía conseguir. En realidad, lo que vi es que en poco tiempo hicieron parecer de oro al antiguo régimen; entre otras cosas, enviaron a mi querido y viejo amigo Sócrates, de quien no tendría ningún reparo en afirmar que fue el hombre más justo de su época, para que, acompañado de otras personas, detuviera a un ciudadano y lo condujera violentamente a su ejecución, con el fin evidente de hacerle cómplice de sus actividades criminales tanto si quería como si no. Pero Sócrates no obedeció y se arriesgó a toda clase de peligros antes que colaborar en sus iniquidades.',
    cita: 'Platón, Carta Séptima, 324d-325a. Obras Completas (trad. J. Zaragoza), Gredos',
    tema: 'la relación entre filosofía y política, y la justicia frente al poder (el desengaño de Platón ante el gobierno de los Treinta).',
    tesis: 'el poder sin justicia corrompe la política: los Treinta, que prometían un régimen justo, resultaron peores que el anterior; frente a ellos, Sócrates, el hombre más justo, prefiere arriesgar la vida antes que cometer una injusticia (coherencia entre saber y obrar).',
    contexto: 'Atenas tras la Guerra del Peloponeso, gobierno oligárquico de los Treinta Tiranos (404 a. C.), restauración democrática y condena de Sócrates (399 a. C.); relacionar con el intelectualismo moral socrático, con los sofistas (justicia del más fuerte, Trasímaco) y con la República de Platón (rey filósofo); también con Aristóteles (zoon politikon) o con Arendt.',
    conceptos: [['Conocimiento de sí en Sócrates', 'el «conócete a ti mismo» délfico: examinar la propia vida y reconocer la propia ignorancia como camino hacia la virtud y el cuidado del alma; base del intelectualismo moral.'], ['Relativismo sofista', 'no hay verdades absolutas; «el hombre es la medida de todas las cosas» (Protágoras); verdad y valores dependen del sujeto o la comunidad.'], ['Mito', 'relato tradicional que explica el mundo por la acción de los dioses; frente a él surge el logos.'], ['Alma en Platón', 'principio inmortal y racional, prisionero del cuerpo, con tres partes (racional, irascible, concupiscible).']],
    redaccion: 'Filosofía y ciudadanía en la Ilustración griega (PAU julio 2025)',
    redGuia: 'contexto de la democracia ateniense y su ciudadanía restringida; los sofistas (retórica, relativismo, physis y nomos, enseñanza de la areté política); Sócrates (diálogo, universales, intelectualismo moral, compromiso con la ley y la ciudad, condena); Aspasia; Platón y la crítica a la democracia.',
    actual: 'A partir de lo expuesto, y si lo considera necesario ayudándose de su conocimiento de la Historia de la filosofía, ¿piensa que hay algún paralelismo entre la concepción de la ciudadanía en ese periodo de la antigüedad y la actual? Justifique su respuesta.'
  })]
};
window.TEMAS.push(T);
})();
