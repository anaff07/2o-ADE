/* Castellano · Lectura obligatoria: selección poética de la Generación del 27 (18 poemas de 6 autores). PAU julio 2026 (Salinas). */
(() => {
const C = window.CAST_CRIT, O = window.CAST_ORTO;

const figEtapas = etapas([
  ['Poesía pura y vanguardias', 'hasta 1927', 3, '#7ea6d8'],
  ['Surrealismo y rehumanización', '1927-1936', 3, '#b8457a'],
  ['Guerra, exilio y desarraigo', '1936-…', 4, '#6a6a64']
], 'Las tres etapas del grupo. La selección de la PAU tiene poemas de las tres: de Marinero en tierra (1924) a Ansia de la gracia (1945).');

/* tradición + vanguardia */
const figEquilibrio = `<figure><svg viewBox="0 0 680 200" role="img" aria-label="Equilibrio entre tradición y vanguardia">
  <path d="M340 40 L340 150" stroke="var(--ink)" stroke-width="3"/><path d="M300 170 L380 170 L340 150 Z" fill="var(--ink)"/>
  <path d="M90 60 L590 60" stroke="var(--ink)" stroke-width="3"/>
  <rect x="40" y="70" width="230" height="110" rx="16" fill="var(--card)" stroke="#a8854f" stroke-width="2"/>
  <text x="155" y="96" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="15" fill="#a8854f">TRADICIÓN</text>
  <text x="155" y="120" text-anchor="middle" font-family="Inter" font-size="12" fill="currentColor">Góngora (homenaje de 1927)</text>
  <text x="155" y="140" text-anchor="middle" font-family="Inter" font-size="12" fill="currentColor">lírica popular: romance, canción</text>
  <text x="155" y="160" text-anchor="middle" font-family="Inter" font-size="12" fill="currentColor">Bécquer, Juan Ramón Jiménez</text>
  <rect x="410" y="70" width="230" height="110" rx="16" fill="var(--card)" stroke="#2f5fa8" stroke-width="2"/>
  <text x="525" y="96" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="15" fill="#2f5fa8">VANGUARDIA</text>
  <text x="525" y="120" text-anchor="middle" font-family="Inter" font-size="12" fill="currentColor">metáfora audaz, imagen</text>
  <text x="525" y="140" text-anchor="middle" font-family="Inter" font-size="12" fill="currentColor">futurismo, creacionismo, ultraísmo</text>
  <text x="525" y="160" text-anchor="middle" font-family="Inter" font-size="12" fill="currentColor">surrealismo (verso libre)</text>
  <text x="340" y="28" text-anchor="middle" font-family="Caveat" font-size="22" fill="var(--gold)">la clave del 27: el equilibrio</text>
</svg><figcaption>Lo que define al grupo es la síntesis: lo culto y lo popular, lo tradicional y lo nuevo, lo intelectual y lo emotivo.</figcaption></figure>`;

const poeta = (k, n, f, txt, poemas) => `<div class="card" style="margin:16px 0">${ficha(k, n, f, txt)}<div class="tbl"><table><thead><tr><th>Poema</th><th>Libro</th><th>Claves</th></tr></thead><tbody>${poemas.map(([p, l, c]) => `<tr><td><b>«${p}»</b></td><td><i>${l}</i></td><td>${c}</td></tr>`).join('')}</tbody></table></div></div>`;

const T = {
  asig: 'cast', id: 'cast-27', titulo: 'La Generación del 27', sub: 'Lectura obligatoria · 18 poemas de Alberti, Aleixandre, Cernuda, Salinas, Carmen Conde y Ernestina de Champourcin',
  img: 'gen27', marca: '1927',
  explica: `
<p>La PAU pregunta por una <span class="mk">selección oficial de 18 poemas</span>: 3 de cada uno de seis autores. Ojo: <b>no entra Lorca</b> (que sí salió en 2025, con las lecturas anteriores) y entran dos poetas a las que durante décadas se dejó fuera del canon: <b>Carmen Conde</b> y <b>Ernestina de Champourcin</b>.</p>
${personas([['alberti', 'Rafael Alberti', '1902-1999', ''], ['aleixandre', 'Vicente Aleixandre', '1898-1984', 'Nobel 1977'], ['cernuda', 'Luis Cernuda', '1902-1963', ''], ['salinas', 'Pedro Salinas', '1891-1951', ''], ['carmen-conde', 'Carmen Conde', '1907-1996', '1.ª académica de la RAE'], ['champourcin', 'Ernestina de Champourcin', '1905-1999', '']], 'Los seis poetas de la selección')}

<h2><span class="n">1</span>Qué es la Generación del 27</h2>
<p>Un grupo de poetas nacidos entre 1891 y 1907 que se reúnen en <b>diciembre de 1927 en el Ateneo de Sevilla</b> para el <span class="cir">tercer centenario de la muerte de Góngora</span>, al que reivindican como maestro de la metáfora. Rasgos de generación: amistad, formación universitaria, la <b>Residencia de Estudiantes</b> de Madrid como lugar de encuentro, revistas (<i>Revista de Occidente</i>, <i>Litoral</i>, <i>Verso y prosa</i>), la antología de Gerardo Diego (1932) y una ruptura común: la Guerra Civil.</p>
${foto('residencia', 'La Residencia de Estudiantes (Madrid), donde coincidieron Lorca, Dalí, Buñuel y muchos poetas del grupo.')}
${figEquilibrio}
<h3>Las tres etapas</h3>
${figEtapas}
<div class="tbl"><table><tbody>
<tr><td><b>Hasta 1927</b></td><td>Poesía pura (Juan Ramón Jiménez), metáfora vanguardista, neopopularismo. <i>Marinero en tierra</i>, <i>Seguro azar</i>.</td></tr>
<tr><td><b>1927-1936</b></td><td><b>Surrealismo</b> (verso libre, imágenes oníricas, irracionalidad) y <b>rehumanización</b>: amor, deseo, angustia, compromiso. <i>La destrucción o el amor</i>, <i>Los placeres prohibidos</i>, <i>La voz a ti debida</i>.</td></tr>
<tr><td><b>Desde 1936</b></td><td>Guerra Civil: poesía comprometida (<i>Capital de la Gloria</i>, <i>Mientras los hombres mueren</i>). Después, <b>exilio</b> (Alberti, Cernuda, Salinas, Champourcin) o «exilio interior» (Aleixandre, Conde): nostalgia, desarraigo, religiosidad.</td></tr>
</tbody></table></div>
<div class="box def"><b>Las Sinsombrero</b>: nombre que se da hoy a las mujeres artistas e intelectuales del 27 (Maruja Mallo, Concha Méndez, Ernestina de Champourcin, Carmen Conde, María Teresa León, Rosa Chacel…), por el gesto de quitarse el sombrero en público como desafío. Fueron borradas de las antologías durante décadas.</div>
${personas([['maruja-mallo', 'Maruja Mallo', '1902-1995', 'pintora'], ['concha-mendez', 'Concha Méndez', '1898-1986', 'poeta y editora']], 'Otras Sinsombrero')}

<h2><span class="n">2</span>Los 18 poemas, autor por autor</h2>
${poeta('alberti', 'Rafael Alberti', 'El Puerto de Santa María, 1902 – 1999', 'Pintor antes que poeta. Del neopopularismo al surrealismo (<i>Sobre los ángeles</i>, 1929) y a la poesía comprometida (militante comunista). Exiliado en Argentina e Italia hasta 1977.', [
  ['El mar. La mar.', 'Marinero en tierra (1924)', '<b>Neopopularismo</b>: forma de canción tradicional, versos cortos, repeticiones. Nostalgia del mar de la infancia del poeta, trasladado a Madrid («¿Por qué me trajiste, padre, / a la ciudad?»). Premio Nacional de Literatura 1925.'],
  ['Galope', 'Capital de la Gloria (1938)', '<b>Poesía de guerra</b>, comprometida con la República: el jinete del pueblo debe expulsar al invasor; estribillo y ritmo que imita el galope. Épica y propaganda.'],
  ['La paloma', 'Entre el clavel y la espada (1941)', 'Escrito en el exilio. La paloma «se equivocaba»: serie de <b>paradojas y antítesis</b> (norte/sur, trigo/agua, mar/cielo) que expresan la confusión, el error y un mundo al revés. Musicada por Carlos Guastavino.']
])}
${poeta('aleixandre', 'Vicente Aleixandre', 'Sevilla, 1898 – Madrid, 1984', 'El gran poeta <b>surrealista</b> del grupo; verso libre y versículo. Se quedó en España (exilio interior) y fue maestro de los jóvenes poetas de posguerra. <b>Premio Nobel en 1977</b>.', [
  ['Siempre', 'Espadas como labios (1932)', 'Etapa surrealista: imágenes irracionales, el amor y la naturaleza fundidos.'],
  ['Unidad en ella', 'La destrucción o el amor (1935)', 'El amor como <b>fusión total</b> con el ser amado y con el cosmos, hasta la muerte: amar es destruirse para ser uno. «Cuerpo feliz que fluye entre mis manos».'],
  ['Se querían', 'La destrucción o el amor (1935)', 'Anáfora de «Se querían»: el amor de una pareja expresado con imágenes de la naturaleza (luz, mar, noche), plenitud y dolor a la vez.']
])}
${poeta('cernuda', 'Luis Cernuda', 'Sevilla, 1902 – México, 1963', 'Su obra completa se titula <i>La realidad y el deseo</i>: el choque entre el <b>deseo</b> (amor, libertad, belleza) y una realidad que lo reprime. Poeta del amor homosexual en una sociedad hostil. Exiliado en Reino Unido, EE. UU. y México.', [
  ['Quisiera estar solo en el sur', 'Un río, un amor (1929)', 'Surrealismo. Deseo de <b>evasión</b> a un «sur» idealizado, paraíso de calma y belleza frente al dolor presente.'],
  ['Si el hombre pudiera decir', 'Los placeres prohibidos (1931)', 'Reivindicación de la <b>libertad de amar</b> y de decir lo que se ama; el amor justifica la existencia («si no te conozco, no he vivido»). Condicionales y anáforas.'],
  ['No decías palabra', 'Los placeres prohibidos (1931)', 'Un encuentro amoroso silencioso; el cuerpo y el deseo frente a las palabras.']
])}
${poeta('salinas', 'Pedro Salinas', 'Madrid, 1891 – Boston, 1951', 'Catedrático, el mayor del grupo. «El poeta del amor»: el diálogo <b>yo-tú</b>, la amada esencial, el juego intelectual y el lenguaje sencillo y conceptual. Versos cortos, encabalgamientos. Exiliado en EE. UU.', [
  ['Los dos solos. Navacerrada, abril', 'Seguro azar (1924-1928)', 'Primera etapa, <b>vanguardista (futurismo)</b>: parece un poema de amor, pero la «amada» es el <b>automóvil</b> («arranque eléctrico», «mecánica», «doce caballos»). Salió en julio de 2026.'],
  ['Para vivir no quiero', 'La voz a ti debida (1933)', 'Desnudar a la amada de todo lo accesorio (nombres, lugares, historia) para quedarse en lo esencial: «vivir en los pronombres», el yo y el tú.'],
  ['Perdóname por ir así buscándote', 'La voz a ti debida (1933)', 'El amante busca «dentro» de la amada a su mejor yo, el ser auténtico que ella misma desconoce.']
])}
${poeta('carmen-conde', 'Carmen Conde', 'Cartagena, 1907 – Madrid, 1996', 'Maestra, fundadora de la Universidad Popular de Cartagena. Tras la guerra, exilio interior. En 1978 fue la <b>primera mujer académica de la RAE</b>. Poesía del cuerpo, el deseo, la maternidad y la búsqueda espiritual.', [
  ['Quiero tu hijo, aviador…', 'Mientras los hombres mueren (1938-1939)', 'Escrito durante la guerra: frente a la muerte, el deseo femenino de dar vida y la <b>maternidad</b> como afirmación.'],
  ['Lo infinito', 'Ansia de la gracia (1945)', 'Posguerra: ansia de plenitud, lo absoluto, el amor como vía hacia lo trascendente.'],
  ['Hallazgo', 'Ansia de la gracia (1945)', 'El encuentro amoroso como descubrimiento; voz femenina que expresa el deseo con libertad.']
])}
${poeta('champourcin', 'Ernestina de Champourcin', 'Vitoria, 1905 – Madrid, 1999', 'Discípula de Juan Ramón Jiménez. Poesía <b>amorosa</b> en los años 30 y, desde el exilio en México (1939-1972), cada vez más <b>religiosa</b> («poesía de lo divino»).', [
  ['Te esperaré apoyada en la curva del cielo', 'La voz en el viento (1931)', 'La espera amorosa con imágenes cósmicas: el amor eleva y abre la naturaleza.'],
  ['Espera', 'Cántico inútil (1936)', 'De nuevo la espera del amado; tensión entre deseo y ausencia.'],
  ['El beso', 'Cántico inútil (1936)', 'Sensualidad y plenitud del amor humano, expresada por una voz femenina.']
])}
<div class="box ojo">Lee los 18 poemas completos (son breves) y aprende para cada uno: <b>libro y año</b>, <b>etapa</b>, <b>tema</b>, <b>métrica</b> (verso corto o libre) y dos <b>figuras</b> con su efecto. La pregunta general siempre pide relacionar con la etapa, el grupo o la vanguardia.</div>

<h2><span class="n">3</span>Recursos que hay que saber reconocer</h2>
<div class="tbl"><table><tbody>
<tr><td><b>Metáfora / imagen</b></td><td>«Sus tres banderas blancas» (Salinas): la nieve sobre la montaña</td></tr>
<tr><td><b>Personificación</b></td><td>«agita la mañana», «se me rinde» (el paisaje)</td></tr>
<tr><td><b>Anáfora</b></td><td>«Se querían» (Aleixandre), «Si el hombre pudiera…» (Cernuda)</td></tr>
<tr><td><b>Encabalgamiento</b></td><td>la frase continúa en el verso siguiente: «mi mano / que te oprime»</td></tr>
<tr><td><b>Antítesis y paradoja</b></td><td>«La paloma» de Alberti</td></tr>
<tr><td><b>Verso libre / versículo</b></td><td>surrealismo de Aleixandre y Cernuda</td></tr>
<tr><td><b>Neopopularismo</b></td><td>canción, estribillo, paralelismo (Alberti)</td></tr>
</tbody></table></div>
`,
  esquema: `
${caras([['alberti', 'Alberti'], ['aleixandre', 'Aleixandre'], ['cernuda', 'Cernuda'], ['salinas', 'Salinas'], ['carmen-conde', 'C. Conde'], ['champourcin', 'Champourcin']])}
<div class="blk"><h3>El grupo</h3><div class="row"><b>1927</b><span>Ateneo de Sevilla · III centenario de Góngora</span></div><div class="row"><b>Rasgos</b><span>tradición + vanguardia · culto + popular · Residencia de Estudiantes · revistas</span></div><div class="row"><b>Etapas</b><span>poesía pura y vanguardias → surrealismo y rehumanización → guerra y exilio</span></div><div class="row"><b>Sinsombrero</b><span>Mallo, Méndez, Champourcin, Conde, León, Chacel</span></div></div>
<div class="blk"><h3>Los 18 poemas</h3>
<div class="row"><b>Alberti</b><span>El mar. La mar. (1924, neopopular) · Galope (1938, guerra) · La paloma (1941, exilio, paradojas)</span></div>
<div class="row"><b>Aleixandre</b><span>Siempre (1932) · Unidad en ella · Se querían (1935): surrealismo, amor = fusión y destrucción</span></div>
<div class="row"><b>Cernuda</b><span>Quisiera estar solo en el sur (1929) · Si el hombre pudiera decir · No decías palabra (1931): realidad y deseo</span></div>
<div class="row"><b>Salinas</b><span>Navacerrada, abril (futurismo: la amada es el coche) · Para vivir no quiero · Perdóname por ir así buscándote (1933): yo-tú</span></div>
<div class="row"><b>C. Conde</b><span>Quiero tu hijo, aviador… (guerra, maternidad) · Lo infinito · Hallazgo (1945)</span></div>
<div class="row"><b>Champourcin</b><span>Te esperaré apoyada en la curva del cielo (1931) · Espera · El beso (1936)</span></div></div>`,
  contexto: 'Generación del 27: homenaje a Góngora en el Ateneo de Sevilla (1927), síntesis de tradición y vanguardia, tres etapas (poesía pura y vanguardias; surrealismo y rehumanización; guerra y exilio), Las Sinsombrero. Selección oficial PAU: Alberti (El mar. La mar., Marinero en tierra 1924; Galope, Capital de la Gloria 1938; La paloma, Entre el clavel y la espada 1941); Aleixandre (Siempre, Espadas como labios 1932; Unidad en ella y Se querían, La destrucción o el amor 1935); Cernuda (Quisiera estar solo en el sur, Un río, un amor 1929; Si el hombre pudiera decir y No decías palabra, Los placeres prohibidos 1931); Salinas (Los dos solos. Navacerrada, abril, Seguro azar 1924-1928, futurista, la amada es el automóvil; Para vivir no quiero y Perdóname por ir así buscándote, La voz a ti debida 1933); Carmen Conde (Quiero tu hijo, aviador…, Mientras los hombres mueren; Lo infinito y Hallazgo, Ansia de la gracia 1945); Ernestina de Champourcin (Te esperaré apoyada en la curva del cielo, La voz en el viento 1931; Espera y El beso, Cántico inútil 1936).',
  lab: [
    { tipo: 'marca', fuente: 'PAU julio 2026 · Salinas', q: '«Navacerrada, abril»: toca las palabras que revelan que la «amada» es en realidad un <b>automóvil</b>.', texto: 'Y de pronto mi mano que te oprime, y tú, yo, —aventura de {arranque|el motor que arranca} {eléctrico—,|el arranque eléctrico de los coches de los años 20} rompemos el cristal de las doce, a correr por un mundo de {asfalto|la carretera} y selva virgen. Alma mía en la tuya {mecánica;|el «alma» de la amada es una máquina} mi fuerza, bien medida, la tuya, justa: {doce caballos.|la potencia del motor: la revelación final}', nota: 'El poema juega con el lenguaje amoroso («los dos solos», «se me rinde», «mi mano que te oprime» = la mano sobre el volante) para sorprender al final. Es un poema <b>futurista</b>: exalta la máquina, la velocidad y la técnica moderna.' },
    { tipo: 'marca', fuente: 'PAU julio 2026 · Salinas', q: 'Toca las <b>personificaciones</b> del paisaje en estos versos.', texto: 'Parar aquí un minuto. Sus tres banderas blancas —soledad, nieve, altura— {agita|el paisaje (la mañana) agita banderas como una persona} la mañana. Se {rinde,|el puerto de montaña se rinde como un enemigo vencido} se me {rinde.|repetición: el paisaje conquistado} Ya su silencio es mío: posesión de un minuto.', nota: 'Además hay una <b>metáfora</b> («tres banderas blancas» = la nieve, que también son las banderas blancas de rendición) y una enumeración entre rayas que la explica.' }
  ],
  test: [
    { q: '¿Qué acto da nombre a la Generación del 27?', o: ['La muerte de Lorca', 'El homenaje a Góngora en el Ateneo de Sevilla', 'La fundación de la Residencia de Estudiantes', 'La revista Litoral'], a: 1 },
    { q: '¿Qué poeta del 27 NO está en la selección de la PAU?', o: ['Salinas', 'Cernuda', 'Lorca', 'Aleixandre'], a: 2 },
    { q: '¿Qué dos poetas de la selección son mujeres?', o: ['Rosa Chacel y María Zambrano', 'Carmen Conde y Ernestina de Champourcin', 'Concha Méndez y Maruja Mallo', 'Gloria Fuertes y Carmen Martín Gaite'], a: 1 },
    { q: 'La característica central del grupo es…', o: ['El rechazo total de la tradición', 'El equilibrio entre tradición y vanguardia', 'El realismo social', 'El modernismo'], a: 1 },
    { q: '«El mar. La mar.» pertenece a…', o: ['Sobre los ángeles', 'Marinero en tierra (1924)', 'Capital de la Gloria', 'Entre el clavel y la espada'], a: 1 },
    { q: '«Galope» de Alberti es un poema…', o: ['Surrealista', 'De guerra, comprometido', 'Neopopular de infancia', 'Religioso'], a: 1 },
    { q: '«La paloma» se construye sobre…', o: ['Paradojas y antítesis', 'Sonetos', 'Metáforas futuristas', 'Verso libre surrealista'], a: 0 },
    { q: '¿Qué poeta de la selección recibió el Nobel?', o: ['Salinas', 'Alberti', 'Aleixandre', 'Cernuda'], a: 2 },
    { q: '«Unidad en ella» y «Se querían» pertenecen a…', o: ['La destrucción o el amor (1935)', 'Espadas como labios', 'Sombra del paraíso', 'Ámbito'], a: 0 },
    { q: 'El título de la obra completa de Cernuda es…', o: ['La voz a ti debida', 'La realidad y el deseo', 'Cántico', 'Hijos de la ira'], a: 1 },
    { q: '«Si el hombre pudiera decir» pertenece a…', o: ['Un río, un amor', 'Los placeres prohibidos (1931)', 'Donde habite el olvido', 'Desolación de la Quimera'], a: 1 },
    { q: 'En «Navacerrada, abril», la «amada» es…', o: ['Una mujer', 'La montaña', 'Un automóvil', 'La poesía'], a: 2 },
    { q: '«Navacerrada, abril» se relaciona con el…', o: ['Surrealismo', 'Futurismo', 'Romanticismo', 'Modernismo'], a: 1 },
    { q: '«Para vivir no quiero» y «Perdóname por ir así buscándote» pertenecen a…', o: ['Seguro azar', 'La voz a ti debida (1933)', 'Razón de amor', 'Presagios'], a: 1 },
    { q: 'En Salinas, «vivir en los pronombres» significa…', o: ['Escribir gramática', 'Quedarse en lo esencial del amor: yo y tú', 'Hablar de política', 'Olvidar a la amada'], a: 1 },
    { q: 'Carmen Conde fue…', o: ['La primera mujer académica de la RAE (1978)', 'Premio Nobel', 'Fundadora de la Residencia', 'Pintora surrealista'], a: 0 },
    { q: '«Quiero tu hijo, aviador…» pertenece a…', o: ['Ansia de la gracia', 'Mientras los hombres mueren', 'Cántico inútil', 'La voz en el viento'], a: 1 },
    { q: 'Ernestina de Champourcin fue discípula de…', o: ['Antonio Machado', 'Juan Ramón Jiménez', 'Unamuno', 'Rubén Darío'], a: 1 },
    { q: '«El beso» y «Espera» pertenecen a…', o: ['Cántico inútil (1936)', 'La voz en el viento', 'Ansia de la gracia', 'Marinero en tierra'], a: 0 },
    { q: '¿Qué movimiento usa verso libre e imágenes oníricas e irracionales?', o: ['Futurismo', 'Surrealismo', 'Neopopularismo', 'Poesía pura'], a: 1 },
    { q: 'Las Sinsombrero son…', o: ['Un grupo musical', 'Las mujeres artistas e intelectuales del 27', 'Poetas de posguerra', 'Personajes de Mihura'], a: 1 },
    { q: 'Que la frase continúe en el verso siguiente se llama…', o: ['Anáfora', 'Encabalgamiento', 'Hipérbaton', 'Polisíndeton'], a: 1 },
    { q: 'Repetir una palabra al principio de varios versos es…', o: ['Anáfora', 'Epífora', 'Quiasmo', 'Elipsis'], a: 0 }
  ],
  pau: [
    { corto: 'Julio 2026', fuente: 'PAU Julio 2026 · Bloque III (Pedro Salinas, «Navacerrada, abril»)', intro: 'Contesta <b>2 de las 3</b> preguntas (1,5 p cada una), respetando el máximo de líneas.', orto: O,
      doc: `<b>NAVACERRADA, ABRIL</b><br>Los dos solos. ¡Qué bien<br>aquí, en el puerto, altos!<br>Vencido verde, triunfo<br>de los dos, al venir<br>queda un paisaje atrás:<br>otro enfrente, esperándonos.<br>Parar aquí un minuto.<br>Sus tres banderas blancas<br>—soledad, nieve, altura—<br>agita la mañana.<br>Se rinde, se me rinde.<br>Ya su silencio es mío:<br>posesión de un minuto.<br>Y de pronto mi mano<br>que te oprime, y tú, yo,<br>—aventura de arranque<br>eléctrico—, rompemos<br>el cristal de las doce,<br>a correr por un mundo<br>de asfalto y selva virgen.<br>Alma mía en la tuya<br>mecánica; mi fuerza,<br>bien medida, la tuya,<br>justa: doce caballos.<cite>Pedro Salinas, Seguro azar (1924-1928). Texto tal como aparece en el examen oficial.</cite>`,
      preguntas: [
        { id: 'III.1', pts: 1.5, alto: 220, pal: 'máx. 12 líneas', enun: 'El poema de Pedro Salinas pertenece al libro Seguro azar (1924-1928), es decir, a la primera etapa del poeta. ¿Cree que se trata de un texto modernista, futurista o surrealista? Responda y razone la respuesta. ¿Qué otro autor de la generación del 27 cultivó también este tipo de poesía? Comprobamos que el protagonista lírico describe en primera persona una excursión a la sierra de Navacerrada, habla de una segunda persona («triunfo de los dos») y emplea un lenguaje amoroso, pero ¿se trata verdaderamente de un poema de amor? ¿Quién es esa segunda persona? Responda a las preguntas en un máximo de 12 líneas.', crit: C.lit },
        { id: 'III.2', pts: 1.5, alto: 190, pal: 'máx. 10 líneas', enun: '¿Qué juego de palabras o expresiones emplea el poeta para confundir al lector? ¿Qué dos figuras retóricas encontramos en los versos 8, 9 y 10: «Sus tres banderas blancas / —soledad, nieve, altura— / agita la mañana»? Explíquelas. Responda a ambas cuestiones en un máximo de 10 líneas.', crit: C.lit },
        { id: 'III.3', pts: 1.5, alto: 220, pal: 'máx. 12 líneas', enun: 'Como es habitual en la poesía de Pedro Salinas, el poema está escrito en metros cortos. ¿Qué tipo de versos y de rima tiene la composición? Una figura retórica también frecuente en Salinas es el encabalgamiento. ¿En qué consiste? Diga en qué versos se produce y qué efecto logra el autor con ese recurso. ¿En qué versos y con qué palabras descubrimos quién es en realidad la «amada» del poema? Responda a todo en un máximo de 12 líneas.', crit: C.lit }
      ] },
    { corto: 'Práctica general', fuente: 'Preguntas de práctica (formato PAU, no es un examen oficial)', intro: 'Tres preguntas generales del tipo de las que caen, sobre todo el grupo y la selección. Contesta 2.', orto: O,
      preguntas: [
        { id: '1', pts: 1.5, alto: 220, pal: 'máx. 12 líneas', enun: '¿Por qué se llama «Generación del 27» a este grupo de poetas? Explique tres características comunes del grupo y sus etapas, y cite a dos autores de la selección con un libro de cada uno que ejemplifique etapas distintas.', crit: C.lit },
        { id: '2', pts: 1.5, alto: 220, pal: 'máx. 12 líneas', enun: 'El amor es el tema central de buena parte de la selección. Compare cómo lo tratan Pedro Salinas (La voz a ti debida) y Vicente Aleixandre (La destrucción o el amor). ¿Qué relación tiene la visión de Aleixandre con el surrealismo?', crit: C.lit },
        { id: '3', pts: 1.5, alto: 220, pal: 'máx. 12 líneas', enun: '¿Quiénes fueron «las Sinsombrero»? Presente a Carmen Conde y a Ernestina de Champourcin: trayectoria, temas y un poema de la selección de cada una. ¿Por qué cree que estuvieron fuera del canon tanto tiempo?', crit: C.lit }
      ] }
  ]
};
window.TEMAS.push(T);
})();
