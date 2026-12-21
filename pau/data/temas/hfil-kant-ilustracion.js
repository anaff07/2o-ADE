/* Historia de la Filosofía · Kant y la Ilustración. PAU julio 2025 (Kant), junio 2025 (Olympe de Gouges), junio 2025 y junio 2026 (redacciones). */
(() => {
/* las tres facultades del conocimiento en Kant */
const figFacultades = `<figure><svg viewBox="0 0 680 250" role="img" aria-label="Las facultades del conocimiento según Kant">
  ${[['Sensibilidad', 'Estética trascendental', 'espacio y tiempo', 'intuiciones', 'Matemáticas: SÍ', '#3f7f5f'], ['Entendimiento', 'Analítica trascendental', '12 categorías (causa…)', 'conceptos', 'Física: SÍ', '#2f5fa8'], ['Razón', 'Dialéctica trascendental', 'ideas: alma, mundo, Dios', 'sin intuiciones', 'Metafísica: NO es ciencia', '#8f4a42']].map(([f, p, a, r, c, col], i) => `
  <rect x="${15 + i * 223}" y="20" width="205" height="210" rx="18" fill="var(--card)" stroke="${col}" stroke-width="2"/>
  <text x="${117 + i * 223}" y="52" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="17" fill="${col}">${f}</text>
  <text x="${117 + i * 223}" y="72" text-anchor="middle" font-family="Inter" font-size="11" fill="var(--mute)">${p}</text>
  <text x="${117 + i * 223}" y="110" text-anchor="middle" font-family="Inter" font-size="11" fill="var(--mute)">formas a priori:</text>
  <text x="${117 + i * 223}" y="128" text-anchor="middle" font-family="Inter" font-weight="600" font-size="12.5" fill="currentColor">${a}</text>
  <text x="${117 + i * 223}" y="158" text-anchor="middle" font-family="Inter" font-size="11" fill="var(--mute)">produce: ${r}</text>
  <rect x="${35 + i * 223}" y="180" width="165" height="32" rx="16" fill="${col}"/><text x="${117 + i * 223}" y="201" text-anchor="middle" font-family="Inter Tight" font-weight="700" font-size="12.5" fill="#fff">${c}</text>
  ${i < 2 ? `<path d="M${222 + i * 223} 125 l12 0 m-5 -5 l5 5 l-5 5" stroke="var(--mute)" stroke-width="2" fill="none"/>` : ''}`).join('')}
</svg><figcaption>Crítica de la razón pura (1781). «Pensamientos sin contenido son vacíos; intuiciones sin conceptos son ciegas».</figcaption></figure>`;

/* el contrato social */
const figContrato = `<figure><div class="tbl"><table><thead><tr><th></th><th>Hobbes (1651)</th><th>Locke (1690)</th><th>Rousseau (1762)</th></tr></thead><tbody>
<tr><td><b>Estado de naturaleza</b></td><td>Guerra de todos contra todos: «el hombre es un lobo para el hombre»</td><td>Libertad e igualdad con derechos naturales (vida, libertad, propiedad), pero inseguridad</td><td>El «buen salvaje»: libre y feliz; la propiedad y la sociedad lo corrompen</td></tr>
<tr><td><b>Contrato</b></td><td>Se cede todo el poder a un soberano para lograr seguridad</td><td>Se crea un gobierno para proteger los derechos</td><td>Cada uno se entrega a la <b>voluntad general</b></td></tr>
<tr><td><b>Resultado</b></td><td><b>Absolutismo</b> (Leviatán)</td><td><b>Liberalismo</b>: división de poderes, derecho de resistencia</td><td><b>Democracia</b>: soberanía popular</td></tr>
</tbody></table></div><figcaption>Las teorías del contrato social explican el origen del poder por un pacto entre individuos, no por voluntad divina.</figcaption></figure>`;

const T = {
  asig: 'hfil', id: 'hfil-kant-ilustracion', titulo: 'Kant y la Ilustración', sub: 'Siglo XVIII · Sapere aude! · Contrato social, Wollstonecraft y Olympe de Gouges',
  img: 'kant', marca: 'sapere aude',
  explica: `
<p>El siglo XVIII es el <b>Siglo de las Luces</b>: la razón debe iluminar todos los ámbitos (ciencia, religión, política, moral) y liberar a la humanidad de la ignorancia, la superstición y la tiranía. De la Ilustración vienen los <span class="mk">derechos humanos</span>, la tolerancia y la democracia moderna… aunque al principio dejaron fuera a las mujeres.</p>
${personas([
  ['kant', 'Immanuel Kant', '1724-1804', 'Crítica de la razón; ética del deber.'],
  ['rousseau', 'Jean-Jacques Rousseau', '1712-1778', 'El contrato social y la voluntad general.'],
  ['hobbes', 'Thomas Hobbes', '1588-1679', 'Leviatán: el poder absoluto.'],
  ['wollstonecraft', 'Mary Wollstonecraft', '1759-1797', 'Vindicación de los derechos de la mujer.'],
  ['gouges', 'Olympe de Gouges', '1748-1793', 'Declaración de los derechos de la mujer.']
])}

<h2><span class="n">1</span>¿Qué es la Ilustración?</h2>
<div class="box doc">«Ilustración significa el abandono por parte del hombre de una minoría de edad cuyo responsable es él mismo. (…) Sapere aude! ¡Ten valor para servirte de tu propio entendimiento! Tal es el lema de la Ilustración.»<cite>Kant, ¿Qué es la Ilustración? (1784) (PAU julio 2025 y julio 2026)</cite></div>
<p>Para Kant, la <b>minoría de edad</b> es no pensar por uno mismo, por <b>pereza y cobardía</b>, dejando que otros (tutores: el libro, el cura, el médico) piensen por nosotros. Para salir de ella hace falta <b>libertad</b>, sobre todo el <span class="cir">uso público de la razón</span> (escribir y debatir ante el público como sabio). Vivimos en una «época de ilustración», no en una época ilustrada.</p>

<h2><span class="n">2</span>El contrato social</h2>
${figContrato}

<h2><span class="n">3</span>Kant: los límites de la razón</h2>
${ficha('kant', 'Immanuel Kant', 'Königsberg (Prusia), 1724-1804', 'Vivió siempre en su ciudad, con horarios tan exactos que, se dice, los vecinos ponían el reloj en hora cuando salía a pasear. Profesor universitario. Obras: Crítica de la razón pura (1781), Crítica de la razón práctica (1788), Fundamentación de la metafísica de las costumbres (1785).', 'Dos cosas llenan el ánimo de admiración: el cielo estrellado sobre mí y la ley moral en mí')}
<p>Kant quiere saber si la <b>metafísica</b> puede ser una ciencia como las matemáticas o la física. Sintetiza racionalismo y empirismo: «todo conocimiento <b>empieza</b> con la experiencia, pero no todo <b>procede</b> de ella». La mente aporta unas <span class="mk">formas a priori</span> que ordenan lo que llega de los sentidos: es el <b>giro copernicano</b>: no es el sujeto el que gira alrededor del objeto, sino el objeto el que se adapta al sujeto.</p>
<p>Los juicios de la ciencia son <b>sintéticos a priori</b>: amplían conocimiento y son universales y necesarios.</p>
${figFacultades}
<div class="vs">
<div><h4>Fenómeno</h4><p>La cosa tal como se nos aparece, ordenada por nuestras formas a priori. Es lo único que podemos <b>conocer</b>.</p></div>
<div><h4>Noúmeno</h4><p>La cosa en sí, más allá de la experiencia. Se puede <b>pensar</b>, pero no conocer. Alma, mundo y Dios no son objeto de ciencia.</p></div>
</div>

<h2><span class="n">4</span>Kant: la ética del deber</h2>
<p>Lo que la razón teórica no puede conocer, la <b>razón práctica</b> lo necesita para la moral. Kant critica las <b>éticas materiales</b> (como la de Aristóteles o Epicuro), que dicen qué es el bien (felicidad, placer) y dan mandatos condicionados. Propone una <b>ética formal</b>: no dice qué hacer, sino <b>cómo</b> debe ser la norma.</p>
<ul>
<li>Lo único bueno sin restricción es una <b>buena voluntad</b>: actuar <b>por deber</b>, no solo conforme al deber o por interés.</li>
<li>Los <b>imperativos hipotéticos</b> son condicionados («si quieres aprobar, estudia»); el moral es <b>categórico</b>, incondicionado:</li>
</ul>
<div class="box clave"><b>Imperativo categórico</b>. 1) «Obra solo según aquella máxima por la cual puedas querer que se convierta en <b>ley universal</b>». 2) «Obra de tal modo que trates a la humanidad, tanto en tu persona como en la de cualquier otro, siempre como un <b>fin</b> y nunca solo como un <b>medio</b>». La persona tiene <span class="cir">dignidad</span>, no precio.</div>
<p>La moral exige tres <b>postulados</b>: la libertad, la inmortalidad del alma y la existencia de Dios. Ser libre es ser <b>autónomo</b>: darse a uno mismo la ley racional (frente a la heteronomía). En política, Kant propone <i>La paz perpetua</i> (1795): una federación de Estados republicanos.</p>

<h2><span class="n">5</span>La lucha por los derechos de las mujeres</h2>
<p>La Revolución francesa proclamó en 1789 los <b>Derechos del Hombre y del Ciudadano</b>, pero «hombre» significó varón: las mujeres no podían votar, ni tener propiedades, ni educarse igual. Rousseau, en el <i>Emilio</i>, defendía una educación de Sofía para agradar y servir al hombre.</p>
<div class="vs">
<div><h4>Olympe de Gouges</h4><p>Escritora y activista. En 1791 publica la <b>Declaración de los Derechos de la Mujer y de la Ciudadana</b>: «<b>la mujer nace libre y permanece igual al hombre en derechos</b>». «Si la mujer puede subir al cadalso, debe poder subir a la tribuna». Fue guillotinada en 1793.</p></div>
<div><h4>Mary Wollstonecraft</h4><p>En <b>Vindicación de los derechos de la mujer</b> (1792) responde a Rousseau: las mujeres no son inferiores por naturaleza, sino por una <b>educación</b> que las hace dependientes y superficiales. Si la razón es universal, también es de las mujeres: <span class="mk">igual educación y derechos</span>. Madre de Mary Shelley.</p></div>
</div>
<div class="box ojo">Es la primera ola del feminismo: aplica a las mujeres los propios principios ilustrados de igualdad y universalidad de la razón. Muy preguntado en la PAU (2025 y 2026).</div>
`,
  esquema: `
<div class="blk"><h4>Ilustración <small>s. XVIII</small></h4>${caras([['kant', 'Kant'], ['rousseau', 'Rousseau'], ['hobbes', 'Hobbes']])}<ul><li><b>Sapere aude</b> · minoría de edad (pereza y cobardía) · uso público de la razón</li><li>Contrato: Hobbes (absolutismo) · Locke (liberalismo) · Rousseau (voluntad general)</li></ul></div>
<div class="row">
<div class="blk"><h4>Kant: conocer</h4><ul><li>Experiencia + formas a priori · <b>giro copernicano</b></li><li>Juicios sintéticos a priori</li><li>Sensibilidad · entendimiento · razón</li><li><b>Fenómeno / noúmeno</b></li><li>Metafísica no es ciencia</li></ul></div>
<div class="blk"><h4>Kant: actuar</h4><ul><li>Ética <b>formal</b> vs material</li><li>Buena voluntad · por deber</li><li><b>Imperativo categórico</b>: ley universal / fin y no medio</li><li>Autonomía · dignidad · postulados</li></ul></div>
</div>
<div class="blk"><h4>Derechos de las mujeres</h4>${caras([['gouges', 'De Gouges'], ['wollstonecraft', 'Wollstonecraft']])}<div class="chips"><span class="chip">Declaración de 1791</span><span class="chip">Vindicación 1792</span><span class="chip">Educación igual</span><span class="chip">Crítica a Rousseau</span></div></div>`,
  contexto: 'Kant y la Ilustración. Siglo de las Luces, razón crítica, progreso, tolerancia, enciclopedia. Kant, ¿Qué es la Ilustración?: minoría de edad culpable, pereza y cobardía, tutores, sapere aude, uso público y privado de la razón. Contractualismo: Hobbes (estado de naturaleza como guerra, Leviatán, absolutismo), Locke (derechos naturales, liberalismo, división de poderes), Rousseau (buen salvaje, voluntad general, soberanía popular). Kant teórico: Crítica de la razón pura, posibilidad de la metafísica como ciencia, juicios sintéticos a priori, giro copernicano, estética (espacio y tiempo), analítica (categorías), dialéctica (ideas de alma, mundo y Dios), fenómeno y noúmeno. Kant práctico: ética formal frente a material, buena voluntad, deber, imperativos hipotéticos y categórico, autonomía, dignidad, postulados de la razón práctica, paz perpetua. Lucha por los derechos de las mujeres: Olympe de Gouges (Declaración de los derechos de la mujer y la ciudadana), Mary Wollstonecraft (Vindicación de los derechos de la mujer, educación, crítica a Rousseau), potencia y límites de la razón ilustrada.',
  test: [
    { q: '¿Cuál es el lema de la Ilustración según Kant?', o: ['«Conócete a ti mismo»', '«Sapere aude!»', '«Pienso, luego existo»', '«Dios ha muerto»'], a: 1, e: 'Ten valor para servirte de tu propio entendimiento.' },
    { q: '¿Cuáles son las causas de la minoría de edad según Kant?', o: ['La pobreza y la enfermedad', 'La pereza y la cobardía', 'La religión y la monarquía', 'La falta de inteligencia'], a: 1, e: 'Es culpable porque no falta entendimiento.' },
    { q: 'Para Hobbes, el estado de naturaleza es…', o: ['Un paraíso', 'Una guerra de todos contra todos', 'Una democracia', 'Una monarquía'], a: 1, e: 'Por eso se cede todo el poder al soberano.' },
    { q: '¿Qué derechos naturales defendía Locke?', o: ['Vida, libertad y propiedad', 'Solo la vida', 'El voto femenino', 'Ninguno'], a: 0, e: 'El gobierno debe protegerlos.' },
    { q: '¿Qué es la voluntad general en Rousseau?', o: ['La voluntad del rey', 'La voluntad del pueblo orientada al bien común', 'La suma de intereses privados', 'La ley divina'], a: 1, e: 'Base de la soberanía popular.' },
    { q: '¿Qué es el «giro copernicano» de Kant?', o: ['Una teoría astronómica', 'Que el objeto se adapta a las formas del sujeto al conocer', 'Volver a Copérnico', 'Pasar de la ética a la política'], a: 1, e: 'El sujeto aporta formas a priori.' },
    { q: '¿Cuáles son las formas a priori de la sensibilidad?', o: ['Las categorías', 'El espacio y el tiempo', 'Las ideas de alma, mundo y Dios', 'Los imperativos'], a: 1, e: 'Estética trascendental.' },
    { q: '¿Qué es el noúmeno?', o: ['La cosa tal como se nos aparece', 'La cosa en sí, que se puede pensar pero no conocer', 'Una categoría', 'Un imperativo'], a: 1, e: 'Frente al fenómeno.' },
    { q: '¿Es la metafísica una ciencia para Kant?', o: ['Sí, la más alta', 'No, porque sus ideas no tienen intuiciones sensibles', 'Sí, como las matemáticas', 'No le interesa'], a: 1, e: 'Alma, mundo y Dios no se pueden conocer.' },
    { q: '¿Qué tipo de ética propone Kant?', o: ['Material', 'Formal', 'Utilitarista', 'Hedonista'], a: 1, e: 'No dice qué hacer, sino la forma de la norma.' },
    { q: '«Si quieres adelgazar, haz ejercicio» es un imperativo…', o: ['Categórico', 'Hipotético', 'Moral', 'Universal'], a: 1, e: 'Condicionado a un fin.' },
    { q: 'Según el imperativo categórico, hay que tratar a las personas…', o: ['Como medios', 'Siempre como fines y nunca solo como medios', 'Según su utilidad', 'Según su clase'], a: 1, e: 'Dignidad.' },
    { q: '¿Qué significa autonomía en Kant?', o: ['Independencia económica', 'Darse a uno mismo la ley moral racional', 'Hacer lo que uno quiere', 'Obedecer al Estado'], a: 1, e: 'Frente a heteronomía.' },
    { q: '¿Qué escribió Olympe de Gouges?', o: ['El segundo sexo', 'La Declaración de los Derechos de la Mujer y de la Ciudadana', 'Vindicación de los derechos de la mujer', 'Emilio'], a: 1, e: '1791. Fue guillotinada en 1793.' },
    { q: '¿Qué critica Mary Wollstonecraft?', o: ['La razón', 'La educación que hace dependientes a las mujeres', 'La ciencia', 'El voto'], a: 1, e: 'Respuesta al Emilio de Rousseau.' },
    { q: '¿Qué contradicción señalan las feministas ilustradas?', o: ['Que la razón no existe', 'Que los derechos «universales» excluían a las mujeres', 'Que la monarquía era mejor', 'Que la ciencia es falsa'], a: 1, e: 'Aplican la igualdad ilustrada a las mujeres.' }
  ],
  pau: [
    window.pauFil({
      corto: 'Julio 2025 · ¿Qué es la Ilustración?', fuente: 'PAU Julio 2025 (texto) · conceptos 2025 · redacción de junio 2025 · Historia de la Filosofía',
      texto: 'Ilustración significa el abandono por parte del hombre de una minoría de edad cuyo responsable es él mismo. Esta minoría de edad significa la incapacidad para servirse de su entendimiento sin verse guiado por algún otro. Uno mismo es el culpable de dicha minoría de edad cuando su causa no reside en la falta de entendimiento, sino en la falta de resolución y valor para servirse del suyo propio sin la guía del de algún otro. Sapere aude! ¡Ten valor para servirte de tu propio entendimiento! Tal es el lema de la Ilustración.<br>Pereza y cobardía son las causas merced a las cuales tantos hombres continúan siendo con gusto menores de edad durante toda su vida, pese a que la Naturaleza los haya liberado hace ya tiempo de una conducción ajena (haciéndoles físicamente adultos); y por eso les ha resultado tan fácil a otros el erigirse en tutores suyos. Es tan cómodo ser menor de edad. Basta con tener un libro que supla mi entendimiento, alguien que vele por mi alma y haga las veces de mi conciencia moral, a un médico que me prescriba la dieta, etc., para que yo no tenga que tomarme tales molestias. No me hace falta pensar, siempre que pueda pagar; otros asumirán por mí tan engorrosa tarea. El que la mayor parte de los hombres (incluyendo a todo el bello sexo) consideren el paso hacia la mayoría de edad como algo harto peligroso, además de muy molesto, es algo por lo cual velan aquellos tutores que tan amablemente han echado sobre sí esa labor de superintendencia.',
      cita: 'I. Kant, Contestación a la pregunta ¿Qué es la Ilustración? (trad. de R. R. Aramayo)',
      tema: 'qué es la Ilustración: la emancipación intelectual del ser humano frente a la tutela ajena (autonomía de la razón).',
      tesis: 'la Ilustración es la salida del ser humano de una minoría de edad culpable, es decir, atreverse a pensar por uno mismo (sapere aude); las causas de esa minoría no son la falta de entendimiento sino la pereza y la cobardía, que permiten a los tutores (libros, directores espirituales, médicos) mantener a la gente, incluidas las mujeres, en la dependencia.',
      contexto: 'siglo XVIII, Prusia de Federico II, Revolución francesa en ciernes, Enciclopedia; relación con la autonomía moral de la ética kantiana y el uso público de la razón; relacionar con Rousseau y el contractualismo, con Wollstonecraft y De Gouges (el «bello sexo» excluido: la razón también es de las mujeres), con Descartes (pensar por uno mismo) o con la Escuela de Fráncfort y los maestros de la sospecha (crítica a la razón ilustrada).',
      conceptos: [['Ilustración', 'movimiento intelectual del s. XVIII que confía en la razón para criticar la tradición, la superstición y el absolutismo y promover el progreso, la tolerancia y los derechos; Kant: salida de la minoría de edad, sapere aude.'], ['Metafísica en Kant', 'pretensión de conocer lo que está más allá de la experiencia (alma, mundo, Dios); para Kant es una disposición natural de la razón pero no puede ser ciencia, porque sus ideas carecen de intuiciones; sí tiene sentido práctico como postulados.'], ['Lucha por los derechos en la filosofía moderna', 'reivindicación de derechos naturales universales (Locke, Rousseau, Declaración de 1789) y su extensión a las mujeres (De Gouges, Wollstonecraft).'], ['Empirismo', 'todo conocimiento procede de la experiencia.']],
      redaccion: 'Potencia y límites de la razón en la Ilustración (PAU junio 2025)',
      redGuia: 'confianza ilustrada en la razón (ciencia, crítica, progreso, autonomía, derechos); Kant: ¿qué es la Ilustración?, la Crítica de la razón pura (límites: fenómeno y noúmeno, metafísica), la razón práctica (imperativo categórico, autonomía, dignidad); contractualismo; límites: exclusión de las mujeres (Wollstonecraft, De Gouges), críticas posteriores (Nietzsche, Escuela de Fráncfort).',
      actual: 'A partir de lo expuesto, y si lo considera necesario ayudándose de su conocimiento de la Historia de la filosofía, ¿considera que en la sociedad actual la argumentación racional es necesaria? ¿Por qué?'
    }),
    window.pauFil({
      corto: 'Junio 2025 · Olympe de Gouges', fuente: 'PAU Junio 2025 (texto) · redacción de junio 2026 · Historia de la Filosofía',
      texto: 'PREÁMBULO<br>Las madres, hijas, hermanas, representantes de la nación, piden que se las constituya en asamblea nacional. Por considerar que la ignorancia, el olvido o el desprecio de los derechos de la mujer son las únicas causas de los males públicos y de la corrupción de los gobiernos, han resuelto exponer en una declaración solemne, los derechos naturales, inalienables y sagrados de la mujer a fin de que esta declaración, constantemente presente para todos los miembros del cuerpo social, les recuerde sin cesar sus derechos y sus deberes, a fin de que los actos del poder de las mujeres y los del poder de los hombres puedan ser, en todo instante, comparados con el objetivo de toda institución política y sean más respetados por ella, a fin de que las reclamaciones de las ciudadanas, fundadas a partir de ahora en principios simples e indiscutibles, se dirijan siempre al mantenimiento de la constitución, de las buenas costumbres y de la felicidad de todos.<br>En consecuencia, el sexo superior tanto en belleza como en coraje, en los sufrimientos maternos, reconoce y declara, en presencia y bajo los auspicios del Ser supremo, los Derechos siguientes de la Mujer y de la Ciudadana.<br>ARTÍCULO PRIMERO<br>La mujer nace libre y permanece igual al hombre en derechos. Las distinciones sociales sólo pueden estar fundadas en la utilidad común.',
      cita: 'Olympe de Gouges, Declaración de los Derechos de la Mujer y la Ciudadana. En A. Puleo (ed.), La Ilustración olvidada, Anthropos, 1993 (trad. de J. Seoane)',
      tema: 'la reivindicación de los derechos naturales de las mujeres y su igualdad política con los hombres en la Revolución francesa.',
      tesis: 'las mujeres tienen los mismos derechos naturales, inalienables y sagrados que los hombres («la mujer nace libre y permanece igual al hombre en derechos»); el olvido de esos derechos es la causa de los males públicos, y declararlos permite controlar el poder y fundar las reclamaciones de las ciudadanas; imita y corrige la Declaración de 1789.',
      contexto: 'Revolución francesa, Declaración de los Derechos del Hombre y del Ciudadano (1789), Constitución de 1791 que excluye a las mujeres; Ilustración y derechos naturales (Locke, Rousseau); relacionar con Wollstonecraft (educación), con Condorcet, con la crítica a Rousseau, y con Simone de Beauvoir y el feminismo del siglo XX.',
      conceptos: [['Lucha por los derechos en la filosofía moderna', 'reivindicación ilustrada de derechos naturales universales y su extensión a las mujeres (De Gouges, Wollstonecraft).'], ['Ilustración', 'confianza en la razón para emancipar a la humanidad: sapere aude.'], ['Feminismo en Simone de Beauvoir', 'la mujer ha sido construida como «la Otra»; «no se nace mujer: se llega a serlo».'], ['Método en Descartes', 'reglas de evidencia, análisis, síntesis y enumeración.']],
      redaccion: 'La lucha por los derechos: Mary Wollstonecraft y Olympe de Gouges (PAU junio 2026)',
      redGuia: 'contexto ilustrado y revolucionario (derechos naturales, Declaración de 1789, contrato social); la exclusión de las mujeres (Rousseau, Emilio); Olympe de Gouges (Declaración de 1791, igualdad política, ejecución); Mary Wollstonecraft (Vindicación, educación, razón universal, independencia económica); significado como primera ola del feminismo.',
      actual: 'A partir de lo expuesto, y si lo considera necesario ayudándose de su conocimiento de la Historia de la filosofía, ¿considera que continúan siendo vigentes los ideales igualitaristas de la Ilustración en la actualidad? ¿Por qué?'
    })
  ]
};
window.TEMAS.push(T);
})();
