/* Historia de la Filosofía · Aristóteles y el helenismo. PAU junio 2026 (texto) y junio 2025 (redacción y conceptos). */
(() => {
/* las cuatro causas con el ejemplo de la estatua */
const figCausas = `<figure><svg viewBox="0 0 680 220" role="img" aria-label="Las cuatro causas de Aristóteles">
  <g transform="translate(340 110)"><circle r="46" fill="var(--soft)" stroke="var(--gold)" stroke-width="2"/><text y="-4" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="14" fill="currentColor">una estatua</text><text y="14" text-anchor="middle" font-family="Inter" font-size="11" fill="var(--mute)">de bronce</text></g>
  ${[['Material', 'de qué está hecha', 'el bronce', 120, 50, '#a8854f'], ['Formal', 'qué es, su esencia', 'la figura de Atenea', 560, 50, '#2f5fa8'], ['Eficiente', 'quién la produce', 'el escultor', 120, 170, '#8f4a42'], ['Final', 'para qué existe', 'honrar a la diosa', 560, 170, '#3f7f5f']].map(([t, d, e, x, y, c]) => `<line x1="340" y1="110" x2="${x}" y2="${y}" stroke="${c}" stroke-width="2" stroke-dasharray="4 4"/><rect x="${x - 100}" y="${y - 32}" width="200" height="64" rx="14" fill="var(--card)" stroke="${c}" stroke-width="2"/><text x="${x}" y="${y - 10}" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="14" fill="${c}">Causa ${t.toLowerCase()}</text><text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Inter" font-size="11" fill="var(--mute)">${d}</text><text x="${x}" y="${y + 22}" text-anchor="middle" font-family="Inter" font-weight="600" font-size="12" fill="currentColor">${e}</text>`).join('')}
</svg><figcaption>Conocer algo científicamente es conocer sus causas. La más importante es la final: la naturaleza no hace nada en vano (teleología).</figcaption></figure>`;

/* el justo medio */
const figMedio = `<figure><svg viewBox="0 0 680 170" role="img" aria-label="La virtud como término medio">
  <line x1="40" y1="90" x2="640" y2="90" stroke="var(--line)" stroke-width="6" stroke-linecap="round"/>
  ${[['Cobardía', 'defecto', 70, '#8f8a80'], ['VALENTÍA', 'virtud', 340, '#3f7f5f'], ['Temeridad', 'exceso', 610, '#8f8a80']].map(([n, t, x, c], i) => `<circle cx="${x}" cy="90" r="${i === 1 ? 16 : 10}" fill="${c}"/><text x="${x}" y="${i === 1 ? 56 : 64}" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="${i === 1 ? 17 : 14}" fill="${c}">${n}</text><text x="${x}" y="124" text-anchor="middle" font-family="Inter" font-size="12" fill="var(--mute)">${t}</text>`).join('')}
  <text x="340" y="156" text-anchor="middle" font-family="Caveat" font-size="21" fill="var(--gold)">igual con la generosidad (entre tacañería y despilfarro)</text>
</svg><figcaption>La virtud ética es un hábito de elegir el término medio relativo a nosotros, según la recta razón del prudente.</figcaption></figure>`;

const T = {
  asig: 'hfil', id: 'hfil-aristoteles', titulo: 'Aristóteles y el helenismo', sub: '384-322 a. C. · Sustancia, felicidad y polis · Epicuro y los estoicos',
  img: 'aristoteles', marca: 'εὐδαιμονία',
  explica: `
${ficha('aristoteles', 'Aristóteles', 'Estagira, 384-322 a. C.', 'Hijo de un médico, estudió veinte años en la Academia de Platón. Fue preceptor de Alejandro Magno y fundó en Atenas su escuela, el Liceo (los «peripatéticos», porque enseñaban paseando). Escribió de lógica, física, biología, ética, política, retórica y poética.', 'Soy amigo de Platón, pero más amigo de la verdad')}
<p>Aristóteles es el gran <b>sistematizador</b> del saber griego. Admira a Platón, pero rechaza su separación de dos mundos: la realidad verdadera es <span class="mk">este mundo</span>, el de las cosas concretas que cambian. Es un pensador <b>empirista y biólogo</b>: parte de la observación.</p>

<h2><span class="n">1</span>Crítica a Platón y teoría de la sustancia</h2>
<div class="vs">
<div><h4>Platón</h4><p>Las Ideas existen <b>separadas</b> de las cosas, en otro mundo. Las cosas son copias.</p></div>
<div><h4>Aristóteles</h4><p>Las formas están <b>en las cosas</b>. Separarlas duplica el mundo sin explicar nada (argumento del «tercer hombre»).</p></div>
</div>
<p>Lo que existe de verdad son las <span class="cir">sustancias</span>: los individuos concretos (este caballo, Sócrates). Toda sustancia física es un compuesto de <b>materia</b> (de qué está hecha) y <b>forma</b> (lo que es): es el <b>hilemorfismo</b>. Además de la sustancia hay <b>accidentes</b> (cualidad, cantidad, lugar…): son las categorías.</p>

<h2><span class="n">2</span>Física: el movimiento y las causas</h2>
<p>Para explicar el cambio sin caer en Parménides, distingue <b>potencia</b> (lo que algo puede llegar a ser) y <b>acto</b> (lo que es ahora): la semilla es árbol en potencia. El movimiento es el paso de la potencia al acto.</p>
${figCausas}
<p>Todo movimiento tiene un motor; para no ir al infinito, debe haber un <b>Primer Motor Inmóvil</b>, acto puro, pensamiento que se piensa a sí mismo, que mueve todo como <b>causa final</b>, por atracción. El cosmos tiene dos regiones: la <b>sublunar</b> (cuatro elementos, cambio) y la <b>supralunar</b> (éter, movimiento circular eterno).</p>

<h2><span class="n">3</span>El alma y el conocimiento</h2>
<p>El alma es la <b>forma del cuerpo vivo</b> (no una cárcel, sino lo que le da vida): no puede existir sin él. Hay tres tipos: <b>vegetativa</b> (plantas: nutrirse, crecer, reproducirse), <b>sensitiva</b> (animales: además, sentir y moverse) y <b>racional</b> (humanos: además, pensar). El conocimiento empieza por los <b>sentidos</b>: «nada hay en el intelecto que no haya pasado antes por los sentidos»; el <b>entendimiento agente</b> abstrae la forma universal de las imágenes.</p>

<h2><span class="n">4</span>Ética: la felicidad</h2>
<p>Ética <b>teleológica</b>: todo ser tiende a un fin. El fin último del ser humano, lo que todos buscan por sí mismo, es la <span class="mk">felicidad (eudaimonía)</span>. Pero ¿en qué consiste? En realizar bien la <b>función propia</b> del ser humano (ergon), la que no compartimos con plantas y animales: la actividad del alma según la <b>razón</b> y la virtud, a lo largo de una vida completa.</p>
<div class="vs">
<div><h4>Virtudes éticas</h4><p>Del carácter. Se adquieren por <b>hábito</b> (repitiendo actos justos nos hacemos justos). Son el <b>término medio</b> entre dos vicios.</p></div>
<div><h4>Virtudes dianoéticas</h4><p>Del intelecto. Se aprenden por enseñanza. La más importante para actuar es la <b>prudencia</b> (phrónesis); la más alta, la <b>sabiduría</b>: la vida contemplativa es la más feliz.</p></div>
</div>
${figMedio}
<p>La felicidad necesita también bienes externos (salud, amigos, algo de riqueza): Aristóteles es realista, no un asceta.</p>

<h2><span class="n">5</span>Política</h2>
<p>El ser humano es un <b>animal político</b> (zoon politikon): solo en la polis puede vivir bien y ser feliz; quien vive fuera de ella es «una bestia o un dios». La familia, la aldea y la polis son naturales. Formas de gobierno:</p>
<div class="tbl"><table><thead><tr><th>Gobiernan</th><th>Formas rectas (bien común)</th><th>Formas desviadas (interés propio)</th></tr></thead><tbody><tr><td>Uno</td><td>Monarquía</td><td>Tiranía</td></tr><tr><td>Pocos</td><td>Aristocracia</td><td>Oligarquía</td></tr><tr><td>Muchos</td><td><b>Politeia</b> (república)</td><td>Democracia (demagogia)</td></tr></tbody></table></div>
<p>Prefiere un régimen mixto con predominio de la <b>clase media</b>. Justificaba la esclavitud «por naturaleza» y la inferioridad de la mujer, ideas propias de su tiempo hoy rechazadas.</p>

<h2><span class="n">6</span>El helenismo: buscar la felicidad en un mundo inseguro</h2>
<p>Tras Alejandro Magno, las polis pierden su libertad en grandes reinos. La filosofía se vuelve <b>ética individual</b>: cómo ser feliz y no sufrir (<b>ataraxia</b>, imperturbabilidad).</p>
${personas([
  ['epicuro', 'Epicuro', '341-270 a. C.', 'El Jardín: placer moderado, sin miedo.'],
  ['zenon', 'Zenón de Citio', 'c. 334-262 a. C.', 'La Stoa: vivir según la naturaleza.'],
  ['hipatia', 'Hipatia', 'c. 355-415', 'Neoplatónica, matemática de Alejandría.']
])}
<div class="vs">
<div><h4>Epicureísmo</h4><p>La felicidad es el <b>placer</b>, entendido como ausencia de dolor en el cuerpo y de turbación en el alma. Placeres naturales y necesarios, con moderación. <b>Tetrafármaco</b>: no temer a los dioses ni a la muerte («cuando ella está, yo no estoy»); el bien es fácil de conseguir y el mal fácil de soportar. Física atomista.</p></div>
<div><h4>Estoicismo</h4><p>El cosmos está gobernado por un <b>logos</b> racional (destino). Ser feliz es vivir conforme a la naturaleza y la razón, aceptando lo que no depende de nosotros y dominando las pasiones (<b>apatía</b>). <b>Cosmopolitismo</b>: todos los humanos son ciudadanos del mundo. Séneca, Epicteto, Marco Aurelio.</p></div>
<div><h4>Escepticismo</h4><p>Pirrón: no podemos conocer nada con certeza; lo mejor es suspender el juicio (<b>epojé</b>) para alcanzar la tranquilidad.</p></div>
</div>
`,
  esquema: `
<div class="blk"><h4>Aristóteles <small>384-322 a. C.</small></h4>${caras([['aristoteles', 'Aristóteles'], ['platon', 'Platón']])}<ul><li>Academia → preceptor de Alejandro → <b>Liceo</b></li><li>Crítica de las Ideas separadas: la forma está en las cosas</li></ul></div>
<div class="row">
<div class="blk"><h4>Metafísica y física</h4><ul><li><b>Sustancia</b> + accidentes (categorías)</li><li><b>Hilemorfismo</b>: materia + forma</li><li><b>Potencia y acto</b></li><li>4 causas · teleología</li><li>Primer Motor Inmóvil</li></ul></div>
<div class="blk"><h4>Alma y conocimiento</h4><ul><li>Alma = forma del cuerpo</li><li>Vegetativa · sensitiva · racional</li><li>Empirismo: sentidos → abstracción (entendimiento agente)</li></ul></div>
</div>
<div class="row">
<div class="blk"><h4>Ética</h4><ul><li>Fin último: <b>eudaimonía</b></li><li>Función propia: razón</li><li>Virtudes éticas (hábito, <b>término medio</b>) y dianoéticas (prudencia, sabiduría)</li><li>Vida contemplativa</li></ul></div>
<div class="blk"><h4>Política y helenismo</h4><ul><li><b>Zoon politikon</b> · 3 rectas / 3 desviadas · politeia</li><li>Epicuro: placer, ataraxia, tetrafármaco</li><li>Estoicos: logos, apatía, cosmopolitismo</li><li>Escépticos: epojé</li></ul></div>
</div>`,
  contexto: 'Aristóteles. Vida (Academia, Alejandro, Liceo). Crítica a la teoría platónica de las Ideas; sustancia y accidentes, categorías; hilemorfismo (materia y forma); potencia y acto; teoría de las cuatro causas; teleología; Primer Motor Inmóvil; mundo sublunar y supralunar. Alma como forma del cuerpo: vegetativa, sensitiva, racional; conocimiento empírico, abstracción, entendimiento agente y paciente. Ética a Nicómaco: ética teleológica, eudaimonía, función propia del hombre (ergon) en la vida racional (1097b-1098a), virtudes éticas (hábito, término medio) y dianoéticas (prudencia, sabiduría), vida contemplativa, bienes externos. Política: animal político, formas rectas y desviadas, politeia, clase media, esclavitud natural. Helenismo: epicureísmo (placer, ataraxia, tetrafármaco), estoicismo (logos, destino, apatía, cosmopolitismo), escepticismo (epojé); Hipatia y el neoplatonismo. Discusión ética en la Antigüedad (Sócrates, sofistas, Platón, Aristóteles, helenismo).',
  test: [
    { q: '¿Qué critica Aristóteles a Platón?', o: ['Que las Ideas existan separadas de las cosas', 'Que exista el alma', 'Que la virtud sea importante', 'Que haya que estudiar matemáticas'], a: 0, e: 'Las formas están en las cosas.' },
    { q: '¿Qué es el hilemorfismo?', o: ['La teoría de que toda sustancia física es materia y forma', 'La teoría de los átomos', 'Un tipo de gobierno', 'Una virtud'], a: 0, e: 'Hyle = materia, morphé = forma.' },
    { q: '¿Qué conceptos usa Aristóteles para explicar el cambio?', o: ['Ser y no ser', 'Potencia y acto', 'Amor y odio', 'Sensible e inteligible'], a: 1, e: 'El cambio es paso de la potencia al acto.' },
    { q: 'En una estatua de bronce, el escultor es la causa…', o: ['material', 'formal', 'eficiente', 'final'], a: 2, e: 'Quien la produce.' },
    { q: '¿Qué es el Primer Motor Inmóvil?', o: ['El sol', 'Acto puro que mueve todo como causa final, sin moverse', 'Un dios olímpico', 'El Demiurgo'], a: 1, e: 'Pensamiento que se piensa a sí mismo.' },
    { q: 'Para Aristóteles, el alma es…', o: ['La cárcel del cuerpo', 'La forma del cuerpo vivo', 'Un átomo', 'Una Idea'], a: 1, e: 'No puede existir separada (salvo quizá el entendimiento agente).' },
    { q: '¿Qué tipo de alma tienen los animales?', o: ['Solo vegetativa', 'Vegetativa y sensitiva', 'Racional', 'Ninguna'], a: 1, e: 'Los humanos añaden la racional.' },
    { q: '¿Cuál es el fin último del ser humano según Aristóteles?', o: ['El placer', 'La riqueza', 'La felicidad (eudaimonía)', 'El honor'], a: 2, e: 'Lo que se busca por sí mismo.' },
    { q: 'Según el texto de la Ética a Nicómaco (PAU 2026), ¿cuál es la función propia del hombre?', o: ['Nutrirse', 'Sentir', 'La actividad racional', 'Trabajar'], a: 2, e: 'Lo que no compartimos con plantas ni animales.' },
    { q: '¿Cómo se adquieren las virtudes éticas?', o: ['Por naturaleza', 'Por hábito', 'Por reminiscencia', 'Por gracia divina'], a: 1, e: 'Practicando actos virtuosos.' },
    { q: 'La valentía es el término medio entre…', o: ['Generosidad y avaricia', 'Cobardía y temeridad', 'Justicia e injusticia', 'Placer y dolor'], a: 1, e: 'Relativo a nosotros, según la prudencia.' },
    { q: '¿Qué virtud dianoética guía la acción?', o: ['La templanza', 'La prudencia (phrónesis)', 'La valentía', 'La justicia'], a: 1, e: 'Saber práctico.' },
    { q: '¿Qué significa que el ser humano es «zoon politikon»?', o: ['Que le gusta la política', 'Que por naturaleza vive en la polis', 'Que debe votar', 'Que es un animal'], a: 1, e: 'Fuera de ella sería bestia o dios.' },
    { q: '¿Cuál es la forma desviada de la aristocracia?', o: ['Tiranía', 'Oligarquía', 'Democracia', 'Politeia'], a: 1, e: 'Gobiernan pocos en su propio interés.' },
    { q: '¿Qué es la ataraxia?', o: ['La imperturbabilidad del alma', 'Un tipo de átomo', 'La ley del cosmos', 'La duda'], a: 0, e: 'Meta del helenismo.' },
    { q: '¿Qué defendía Epicuro?', o: ['El placer moderado como ausencia de dolor y turbación', 'Los placeres intensos', 'Obedecer al destino', 'La vida política'], a: 0, e: 'Tetrafármaco.' },
    { q: '¿Qué defendían los estoicos?', o: ['Vivir según la naturaleza y la razón, aceptando el destino', 'Buscar el placer', 'Dudar de todo', 'El rey filósofo'], a: 0, e: 'Apatía y cosmopolitismo.' },
    { q: '¿Cómo se llamaba la escuela de Aristóteles?', o: ['Academia', 'Liceo', 'Jardín', 'Stoa'], a: 1, e: 'Los peripatéticos.' }
  ],
  pau: [window.pauFil({
    corto: 'Junio 2026 · Ética a Nicómaco', fuente: 'PAU Junio 2026 (texto) · conceptos y redacción de junio 2025 · Historia de la Filosofía',
    texto: 'Decir que la felicidad es lo mejor parece ser algo unánimemente reconocido, pero, con todo, es deseable exponer aún con más claridad lo que es. Acaso se conseguiría esto, si se lograra captar la función del hombre. En efecto, como en el caso de un flautista, de un escultor y de todo artesano, y en general de los que realizan alguna función o actividad parece que lo bueno y el bien están en la función, así también ocurre, sin duda, en el caso del hombre, si hay alguna función que le es propia. ¿Acaso existen funciones y actividades propias del carpintero, del zapatero, pero ninguna del hombre, sino que éste es por naturaleza inactivo? ¿O no es mejor admitir que así como parece que hay alguna función propia del ojo y de la mano y del pie, y en general de cada uno de los miembros, así también pertenecería al hombre alguna función aparte de éstas? ¿Y cuál, precisamente, será esta función? El vivir, en efecto, parece también común a las plantas, y aquí buscamos lo propio. Debemos, pues, dejar de lado la vida de nutrición y crecimiento. Seguiría después la sensitiva, pero parece que también ésta es común al caballo, al buey y a todos los animales. Resta, pues, cierta actividad propia del ente que tiene razón. Pero aquél, por una parte, obedece a la razón, y por otra, la posee y piensa. Y como esta vida racional tiene dos significados, hay que tomarla en sentido activo, pues parece que primordialmente se dice en esta acepción.',
    cita: 'Aristóteles, Ética a Nicómaco, 1097b22-1098a6 (trad. Julio Pallí, Ed. Gredos)',
    tema: 'en qué consiste la felicidad humana a partir de la función propia (ergon) del ser humano.',
    tesis: 'la felicidad, reconocida por todos como el bien supremo, consiste en realizar bien la función propia del hombre, que es la actividad racional; se argumenta por analogía con los oficios y los órganos y por eliminación de las funciones vegetativa y sensitiva, comunes con plantas y animales.',
    contexto: 'Atenas del s. IV a. C., Liceo, ética teleológica ligada a su física (todo tiende a un fin) y a su teoría del alma (vegetativa, sensitiva, racional); virtudes éticas y dianoéticas, término medio, vida contemplativa; relacionar con Platón (intelectualismo, Bien), con Sócrates, con el helenismo (Epicuro: felicidad como placer; estoicos), o con Kant (ética formal del deber frente a ética material de la felicidad) y el utilitarismo.',
    conceptos: [['Eudaimonía en Aristóteles', 'felicidad o vida plena, fin último del ser humano, buscado por sí mismo; consiste en la actividad del alma conforme a la virtud (sobre todo la razón) a lo largo de una vida completa, con ciertos bienes externos; la más alta es la vida contemplativa.'], ['Justo medio en Aristóteles', 'la virtud ética es un hábito de elegir el término medio relativo a nosotros entre dos vicios (por exceso y por defecto), determinado por la recta razón del prudente; ej. valentía entre cobardía y temeridad.'], ['Alma en Platón', 'principio inmortal y racional prisionero del cuerpo, tripartito.'], ['Razón y fe en la filosofía medieval', 'problema de la relación entre la verdad revelada y la natural: armonía (Agustín, Tomás) o separación (Ockham).']],
    redaccion: 'La discusión ética en la edad antigua (PAU junio 2025)',
    redGuia: 'sofistas (relativismo y convencionalismo moral); Sócrates (intelectualismo moral, conócete a ti mismo); Platón (justicia como armonía, Bien); Aristóteles (eudaimonía, función propia, virtudes, término medio, prudencia); helenismo (Epicuro: placer y ataraxia; estoicos: virtud, apatía y destino; escépticos).',
    actual: 'A partir de lo expuesto, y si lo considera necesario ayudándose de su conocimiento de la Historia de la filosofía, ¿considera que este debate es relevante en la actualidad? ¿Por qué?'
  })]
};
window.TEMAS.push(T);
})();
