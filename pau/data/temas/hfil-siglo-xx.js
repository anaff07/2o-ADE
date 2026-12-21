/* Historia de la Filosofía · Filosofía del siglo XX: Beauvoir, Weil y Arendt. PAU junio 2025 (texto), julio 2025 (redacción), 2026 (conceptos). */
(() => {
/* sujeto y Otra */
const figOtra = `<figure><svg viewBox="0 0 680 220" role="img" aria-label="El hombre como Sujeto y la mujer como la Otra">
  <circle cx="200" cy="105" r="78" fill="#2f5fa8"/><text x="200" y="98" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="18" fill="#fff">el Hombre</text><text x="200" y="120" text-anchor="middle" font-family="Inter" font-size="12" fill="#fff">Sujeto · lo Esencial</text><text x="200" y="137" text-anchor="middle" font-family="Inter" font-size="12" fill="#fff">trascendencia</text>
  <circle cx="480" cy="105" r="56" fill="none" stroke="#a3337a" stroke-width="3" stroke-dasharray="6 5"/><text x="480" y="98" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="16" fill="#a3337a">la Mujer</text><text x="480" y="118" text-anchor="middle" font-family="Inter" font-size="12" fill="#a3337a">la Otra · lo inesencial</text><text x="480" y="134" text-anchor="middle" font-family="Inter" font-size="12" fill="#a3337a">inmanencia</text>
  <path d="M285 95 L418 95" stroke="var(--ink)" stroke-width="2"/><path d="M410 89 L420 95 L410 101" fill="var(--ink)"/>
  <text x="352" y="85" text-anchor="middle" font-family="Inter" font-size="11.5" fill="var(--mute)">la define desde sí</text>
  <text x="340" y="205" text-anchor="middle" font-family="Caveat" font-size="22" fill="var(--gold)">«No se nace mujer: se llega a serlo»</text>
</svg><figcaption>El segundo sexo (1949). La mujer no es un sujeto libre a su propio título, sino lo que el varón define como «lo Otro».</figcaption></figure>`;

const T = {
  asig: 'hfil', id: 'hfil-siglo-xx', titulo: 'Filosofía del siglo XX', sub: 'Existencialismo, feminismo y política · Beauvoir, Weil y Arendt',
  img: 'beauvoir', marca: 'libertad',
  explica: `
<p>El siglo XX es el siglo de las <b>guerras mundiales</b>, los <b>totalitarismos</b> y el <b>Holocausto</b>, pero también de la conquista de derechos de las mujeres y de los trabajadores. Tres pensadoras responden a esta época desde la libertad, la atención a los que sufren y la acción política.</p>
${personas([
  ['beauvoir', 'Simone de Beauvoir', '1908-1986', 'Existencialismo y feminismo.'],
  ['weil', 'Simone Weil', '1909-1943', 'Trabajo, desarraigo y atención.'],
  ['arendt', 'Hannah Arendt', '1906-1975', 'Totalitarismo y banalidad del mal.'],
  ['ortega', 'José Ortega y Gasset', '1883-1955', 'Raciovitalismo: «yo soy yo y mi circunstancia».']
])}

<h2><span class="n">1</span>El existencialismo</h2>
<p>Tras la Segunda Guerra Mundial, en París, Jean-Paul <b>Sartre</b> y Simone de Beauvoir defienden que en el ser humano <span class="mk">la existencia precede a la esencia</span>: no tenemos una naturaleza fija dada por Dios o la biología; somos lo que hacemos con nuestra libertad. Estamos «<b>condenados a ser libres</b>» y somos responsables de lo que elegimos. Negar la propia libertad es la <b>mala fe</b>.</p>
<div class="vs">
<div><h4>Trascendencia</h4><p>El sujeto se proyecta hacia el futuro, elige, crea, se supera. Es lo propio de la existencia humana libre.</p></div>
<div><h4>Inmanencia</h4><p>Quedar encerrado en lo dado, en la repetición, como una cosa («en sí»). Si es elegida, es falta moral; si es impuesta, es <b>opresión</b>.</p></div>
</div>

<h2><span class="n">2</span>Simone de Beauvoir y El segundo sexo</h2>
${ficha('beauvoir', 'Simone de Beauvoir', 'París, 1908-1986', 'Una de las primeras mujeres con la agrégation de filosofía (1929). Compañera de Sartre durante toda su vida, sin casarse. Novelista (Los mandarines, premio Goncourt) y ensayista. El segundo sexo (1949) fue incluido por el Vaticano en el índice de libros prohibidos y es la base del feminismo de la segunda ola.', 'No se nace mujer: se llega a serlo')}
${figOtra}
<ul>
<li><b>La mujer como la Otra</b>: la humanidad es masculina; el hombre se define como Sujeto, lo absoluto, y define a la mujer en relación a él, como <span class="cir">alteridad absoluta</span>, lo inesencial.</li>
<li><b>Construcción social</b>: la feminidad no es destino biológico, psicológico ni económico; se aprende mediante la educación, los mitos, la religión y la literatura. Es el germen de la distinción sexo / género.</li>
<li><b>Complicidad</b>: algunas mujeres aceptan ese papel porque huir de la libertad es cómodo y ofrece protección; pero es mala fe.</li>
<li><b>Liberación</b>: independencia económica (trabajo), acceso a la educación, control de la maternidad y transformación social. La mujer independiente puede ser plenamente sujeto, en igualdad y reciprocidad con el hombre.</li>
</ul>
<div class="box clave">Lo que salió en la PAU (2025-2026): el drama de la mujer es el <b>conflicto</b> entre la reivindicación de todo sujeto de ser lo esencial y una situación que la constituye como inesencial. Conceptos: <b>feminismo</b> y <b>alteridad absoluta</b> en Beauvoir.</div>

<h2><span class="n">3</span>Simone Weil</h2>
${ficha('weil', 'Simone Weil', 'París, 1909 - Ashford (Inglaterra), 1943', 'Filósofa y profesora que quiso compartir la vida de los oprimidos: trabajó como obrera en la fábrica Renault, combatió en la Guerra Civil española en la columna anarquista de Durruti y murió agotada en el exilio, negándose a comer más de lo que se racionaba en la Francia ocupada.')}
<ul>
<li><b>El trabajo en la fábrica</b> (La condición obrera): la cadena de montaje no solo explota, sino que <b>humilla</b> y destruye el pensamiento; propone un trabajo con sentido.</li>
<li><b>El desarraigo</b> (Echar raíces): el alma humana tiene necesidades (orden, libertad, responsabilidad, igualdad, verdad, raíces) que la sociedad moderna destruye. Más importante que los derechos son las <b>obligaciones</b> hacia los demás.</li>
<li><b>La atención</b>: mirar de verdad al que sufre es la forma más rara y pura de generosidad. Su pensamiento se volvió místico al final de su vida.</li>
</ul>

<h2><span class="n">4</span>Hannah Arendt</h2>
${ficha('arendt', 'Hannah Arendt', 'Hannover, 1906 - Nueva York, 1975', 'Judía alemana, alumna de Heidegger y Jaspers. Detenida por la Gestapo, huyó a Francia, estuvo en un campo de internamiento y llegó a EE. UU. en 1941. Fue apátrida durante años. Obras: Los orígenes del totalitarismo (1951), La condición humana (1958), Eichmann en Jerusalén (1963).', 'Nadie tiene derecho a obedecer')}
<div class="vs">
<div><h4>Totalitarismo</h4><p>Nazismo y estalinismo son un régimen nuevo: terror, propaganda, ideología total, campos de concentración que eliminan la espontaneidad humana y convierten a las personas en <b>superfluas</b>. Los apátridas muestran que sin comunidad política no hay derechos: el «<b>derecho a tener derechos</b>».</p></div>
<div><h4>La condición humana</h4><p>Tres actividades: <b>labor</b> (sobrevivir), <b>trabajo</b> (fabricar un mundo de objetos) y <b>acción</b> (actuar y hablar con otros en el espacio público). La acción política es lo más humano: crea algo nuevo (natalidad) entre iguales y plurales.</p></div>
<div><h4>Banalidad del mal</h4><p>En el juicio a <b>Eichmann</b> (1961) descubrió que el organizador del Holocausto no era un monstruo, sino un burócrata normal que <b>no pensaba</b>: cumplía órdenes. El mal extremo puede nacer de la <span class="mk">incapacidad de pensar</span> y juzgar por uno mismo.</p></div>
</div>

<h2><span class="n">5</span>Ortega y Gasset</h2>
<p>El filósofo español más importante del siglo. Su <b>raciovitalismo</b> supera el racionalismo y el vitalismo: la realidad radical es <b>mi vida</b>, y la razón está al servicio de ella. «<b>Yo soy yo y mi circunstancia</b>, y si no la salvo a ella no me salvo yo». <b>Perspectivismo</b>: cada uno ve la realidad desde un punto de vista; la verdad es la suma de perspectivas. En <i>La rebelión de las masas</i> (1930) critica al «hombre masa».</p>
`,
  esquema: `
<div class="blk"><h4>Existencialismo</h4><ul><li>Sartre y Beauvoir · la existencia precede a la esencia</li><li>Libertad y responsabilidad · mala fe</li><li><b>Trascendencia</b> vs <b>inmanencia</b></li></ul></div>
<div class="row">
<div class="blk"><h4>Beauvoir</h4>${caras([['beauvoir', 'Beauvoir']])}<ul><li>El segundo sexo (1949)</li><li>Mujer = <b>la Otra</b> (alteridad absoluta)</li><li>«No se nace mujer…»</li><li>Liberación: trabajo, educación, reciprocidad</li></ul></div>
<div class="blk"><h4>Weil</h4>${caras([['weil', 'Weil']])}<ul><li>Obrera en Renault · Guerra Civil</li><li>Trabajo y humillación</li><li><b>Desarraigo</b> · obligaciones</li><li>Atención</li></ul></div>
</div>
<div class="row">
<div class="blk"><h4>Arendt</h4>${caras([['arendt', 'Arendt']])}<ul><li><b>Totalitarismo</b> · derecho a tener derechos</li><li>Labor, trabajo, <b>acción</b></li><li><b>Banalidad del mal</b> (Eichmann)</li></ul></div>
<div class="blk"><h4>Ortega</h4>${caras([['ortega', 'Ortega']])}<ul><li><b>Raciovitalismo</b></li><li>Yo soy yo y mi circunstancia</li><li>Perspectivismo · hombre masa</li></ul></div>
</div>`,
  contexto: 'Filosofía del siglo XX. Contexto: guerras mundiales, totalitarismos, Holocausto, conquistas sociales. Existencialismo (Sartre, Beauvoir): la existencia precede a la esencia, libertad, responsabilidad, mala fe, trascendencia e inmanencia, en sí. Simone de Beauvoir, El segundo sexo: la mujer como la Otra, alteridad absoluta, sujeto y objeto, «no se nace mujer, se llega a serlo», construcción social del género, complicidad, liberación (independencia económica, educación), feminismo de la segunda ola. Simone Weil: condición obrera, trabajo en la fábrica, Guerra Civil, desarraigo y necesidades del alma, obligaciones, atención. Hannah Arendt: orígenes del totalitarismo, apátridas y derecho a tener derechos, condición humana (labor, trabajo, acción), natalidad, pluralidad, Eichmann y la banalidad del mal, pensar y juzgar. Ortega y Gasset: raciovitalismo, circunstancia, perspectivismo, rebelión de las masas.',
  test: [
    { q: '¿Qué significa «la existencia precede a la esencia»?', o: ['Que primero somos y luego nos hacemos con nuestra libertad', 'Que tenemos una naturaleza fija', 'Que Dios nos crea con un fin', 'Que no existimos'], a: 0, e: 'Tesis existencialista (Sartre).' },
    { q: '¿Qué es la «mala fe» en el existencialismo?', o: ['Mentir a otros', 'Negar la propia libertad para no asumir responsabilidad', 'No creer en Dios', 'Un delito'], a: 1, e: 'Huir de la libertad.' },
    { q: '¿En qué año publicó Beauvoir El segundo sexo?', o: ['1929', '1949', '1968', '1975'], a: 1, e: 'Base de la segunda ola feminista.' },
    { q: 'Para Beauvoir, la mujer ha sido definida como…', o: ['El Sujeto', 'la Otra', 'el Superhombre', 'la Idea'], a: 1, e: 'Alteridad absoluta respecto al varón.' },
    { q: '«No se nace mujer: se llega a serlo» significa…', o: ['Que la feminidad es biológica', 'Que la feminidad es una construcción social y educativa', 'Que las mujeres no existen', 'Que hay que operarse'], a: 1, e: 'Germen de la distinción sexo/género.' },
    { q: '¿Qué propone Beauvoir para la liberación de la mujer?', o: ['Volver al hogar', 'Independencia económica, educación y transformación social', 'Separarse de los hombres', 'La religión'], a: 1, e: 'Reciprocidad entre sujetos libres.' },
    { q: 'Para Beauvoir, la inmanencia impuesta es…', o: ['Una virtud', 'Una forma de opresión', 'La libertad', 'El amor'], a: 1, e: 'Si es consentida, falta moral.' },
    { q: '¿Dónde trabajó Simone Weil para conocer la condición obrera?', o: ['En una mina', 'En la fábrica Renault', 'En un banco', 'En el campo'], a: 1, e: 'La condición obrera.' },
    { q: '¿Qué es el desarraigo para Simone Weil?', o: ['Emigrar', 'La pérdida de las raíces y necesidades del alma en la sociedad moderna', 'Una enfermedad', 'El exilio político'], a: 1, e: 'Echar raíces.' },
    { q: '¿Qué valor destaca Weil como forma pura de generosidad?', o: ['La obediencia', 'La atención', 'El poder', 'La riqueza'], a: 1, e: 'Mirar de verdad al que sufre.' },
    { q: '¿Qué regímenes analiza Arendt en Los orígenes del totalitarismo?', o: ['Monarquías absolutas', 'Nazismo y estalinismo', 'Democracias', 'El franquismo'], a: 1, e: 'Terror, ideología, campos.' },
    { q: '¿Qué es la «banalidad del mal»?', o: ['Que el mal no existe', 'Que el mal extremo puede cometerlo gente normal que no piensa', 'Que los nazis eran monstruos', 'Que el mal es aburrido'], a: 1, e: 'Juicio a Eichmann (1961).' },
    { q: '¿Cuál es la actividad más propiamente humana para Arendt?', o: ['La labor', 'El trabajo', 'La acción', 'El consumo'], a: 2, e: 'Actuar y hablar con otros en el espacio público.' },
    { q: '«El derecho a tener derechos» se refiere a…', o: ['Pertenecer a una comunidad política', 'Tener dinero', 'Votar', 'La propiedad'], a: 0, e: 'Los apátridas lo perdían todo.' },
    { q: '«Yo soy yo y mi circunstancia» es de…', o: ['Unamuno', 'Ortega y Gasset', 'Sartre', 'Zambrano'], a: 1, e: 'Raciovitalismo.' }
  ],
  pau: [window.pauFil({
    corto: 'Junio 2025 · El segundo sexo', fuente: 'PAU Junio 2025 (texto) · redacción de julio 2025 · conceptos 2026 · Historia de la Filosofía',
    texto: 'La perspectiva que adoptamos es la de la moral existencialista. Todo sujeto se plantea concretamente a través de proyectos, como una trascendencia; no alcanza su libertad sino por medio de su perpetuo avance hacia otras libertades; no hay otra justificación de la existencia presente que su expansión hacia un porvenir infinitamente abierto. Cada vez que la trascendencia recae en inmanencia, hay degradación de la existencia en «en sí», de la libertad en facticidad; esta caída es una falta moral si es consentida por el sujeto; si le es infligida, toma la figura de una frustración y de una opresión; en ambos casos es un mal absoluto. Todo individuo que tenga la preocupación de justificar su existencia experimenta esta como una necesidad indefinida de trascenderse. Ahora bien, lo que define de una manera singular la situación de la mujer es que, siendo como todo ser humano una libertad autónoma, se descubre y se elige en un mundo donde los hombres le imponen que se asuma como lo Otro: se pretende fijarla en objeto y consagrarla a la inmanencia, ya que su trascendencia será perpetuamente trascendida por otra conciencia esencial y soberana. El drama de la mujer consiste en ese conflicto entre la reivindicación fundamental de todo sujeto que se plantee siempre como lo esencial y las exigencias de una situación que la constituye como inesencial. ¿Cómo puede realizarse un ser humano en la situación de la mujer? ¿Qué caminos le están abiertos? ¿Cuáles desembocan en callejones sin salida? ¿Cómo encontrar la independencia en el seno de la dependencia? ¿Qué circunstancias limitan la libertad de la mujer? ¿Puede esta superarlas? He aquí las cuestiones fundamentales que desearíamos dilucidar.',
    cita: 'Simone de Beauvoir, El segundo sexo, Introducción (trad. Alicia Martorell), Cátedra, 2009',
    tema: 'la situación de la mujer desde la moral existencialista: la opresión que la constituye como «lo Otro».',
    tesis: 'todo sujeto se realiza como trascendencia y libertad mediante proyectos; caer en la inmanencia es un mal (falta si se consiente, opresión si se impone); la mujer, siendo libertad autónoma, vive en un mundo donde los hombres le imponen ser lo Otro, objeto e inmanencia: su drama es el conflicto entre su exigencia de ser sujeto esencial y una situación que la hace inesencial; de ahí las preguntas sobre cómo puede liberarse.',
    contexto: 'Francia tras la Segunda Guerra Mundial, existencialismo de Sartre (existencia y esencia, en sí y para sí, libertad, mala fe), voto femenino en Francia (1944); feminismo de la segunda ola; relacionar con Wollstonecraft y Olympe de Gouges (Ilustración), con Marx (opresión y emancipación económica), con Arendt o Weil, y con el feminismo posterior (género como construcción: Millett, Butler).',
    conceptos: [['Feminismo en Simone de Beauvoir', 'análisis existencialista de la opresión de la mujer, definida como la Otra respecto al varón; la feminidad es una construcción («no se nace mujer: se llega a serlo»); su liberación pasa por la independencia económica, la educación y la reciprocidad.'], ['Alteridad absoluta en Simone de Beauvoir', 'condición de la mujer definida no por sí misma sino como lo Otro del hombre, que se erige en Sujeto y lo Esencial, sin reciprocidad, fijándola en la inmanencia.'], ['Banalidad del mal en Arendt', 'el mal extremo cometido por personas normales que no piensan ni juzgan, como Eichmann.'], ['Conocimiento de sí en Sócrates', 'examinar la propia vida y reconocer la propia ignorancia.']],
    redaccion: 'Simone de Beauvoir y el desarrollo del feminismo (PAU julio 2025)',
    redGuia: 'antecedentes ilustrados (Wollstonecraft, De Gouges) y sufragismo; existencialismo (libertad, trascendencia, inmanencia, mala fe); El segundo sexo: la mujer como la Otra, construcción social, complicidad, liberación; influencia en la segunda ola y en el feminismo posterior; relación con otras pensadoras del s. XX (Weil, Arendt).',
    actual: 'A partir de lo expuesto, y si lo considera necesario ayudándose de su conocimiento de la Historia de la filosofía, ¿considera que el planteamiento de la autora sirve para comprender la situación de las mujeres en la actualidad? Justifique su respuesta.'
  })]
};
window.TEMAS.push(T);
})();
