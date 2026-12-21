/* Historia de España · La Guerra Civil (1936-1939). Apuntes del profesor + PAU junio 2024. */
(() => {
/* mapa esquemático de la evolución de las zonas */
const zona = (pts, c, o) => `<path d="${pts}" fill="${c}" opacity="${o}"/>`;
const PEN = 'M60 60 L180 40 L300 46 L400 40 L480 52 L560 74 L610 110 L560 140 L530 190 L500 240 L420 265 L330 272 L240 262 L170 244 L120 214 L96 166 L70 116 Z';
const mapa = (t, sub, sublevada) => `<div><svg viewBox="0 0 660 300" role="img" aria-label="${t}">
  <path d="${PEN}" fill="#d9e3ee" stroke="var(--mute)" stroke-width="1.5"/>
  <clipPath id="c${t.replace(/\W/g, '')}"><path d="${PEN}"/></clipPath>
  <g clip-path="url(#c${t.replace(/\W/g, '')})">${sublevada}</g>
  <text x="20" y="290" font-family="Inter Tight" font-weight="700" font-size="22" fill="currentColor">${t}</text>
  <text x="640" y="290" text-anchor="end" font-family="Inter" font-size="16" fill="var(--mute)">${sub}</text>
</svg></div>`;
const SUB = '#c8a067';
const figMapas = `<figure><div class="two" style="gap:14px">
${mapa('Julio 1936', 'el golpe fracasa a medias', zona('M40 30 L330 30 L330 120 L250 150 L180 140 L130 170 L60 150 Z', SUB, .95) + zona('M150 210 L260 200 L300 260 L140 280 Z', SUB, .95) + zona('M400 30 L470 30 L470 60 L400 60 Z', SUB, .6))}
${mapa('Marzo 1937', 'Madrid resiste', zona('M40 30 L340 30 L360 120 L300 160 L260 190 L330 230 L340 290 L40 290 Z', SUB, .95))}
${mapa('Octubre 1937', 'cae el Norte', zona('M40 20 L420 20 L420 70 L360 120 L300 160 L260 190 L330 230 L340 290 L40 290 Z', SUB, .95))}
${mapa('Julio 1938', 'Vinaròs: la República partida', zona('M40 20 L470 20 L470 90 L520 140 L470 150 L380 160 L300 170 L330 230 L340 290 L40 290 Z', SUB, .95))}
</div><div class="chips" style="margin-top:10px"><span class="chip"><i style="display:inline-block;width:12px;height:12px;border-radius:3px;background:${SUB};vertical-align:-1px"></i> zona sublevada</span><span class="chip"><i style="display:inline-block;width:12px;height:12px;border-radius:3px;background:#d9e3ee;vertical-align:-1px"></i> zona republicana</span></div>
<figcaption>Mapas muy simplificados para ver la idea: el territorio sublevado crece de oeste a este hasta partir en dos la zona republicana (abril 1938) y tomar Cataluña (febrero 1939).</figcaption></figure>`;

/* ayuda internacional */
const figAyuda = `<figure><div class="vs">
<div><h4>Bando sublevado</h4><ul><li><b>Alemania</b>: Legión Cóndor (Guernica, 26-IV-1937), aviones Junkers para cruzar el Estrecho</li><li><b>Italia</b>: Corpo Truppe Volontarie (unos 70.000 soldados; derrota de Guadalajara)</li><li><b>Portugal</b> de Salazar: «viriatos» y frontera</li><li>Créditos de empresas de EE. UU. y Reino Unido (petróleo de Texaco)</li></ul></div>
<div><h4>Bando republicano</h4><ul><li><b>URSS</b>: tanques, aviones y asesores, pagados con el <b>oro del Banco de España</b></li><li><b>México</b>: armas y acogida de exiliados</li><li><b>Brigadas Internacionales</b> (unos 35.000 voluntarios de 50 países)</li><li>Francia: ayuda escasa y frontera cerrada a menudo</li></ul></div>
</div><figcaption>El <b>Comité de No Intervención</b> (Londres, 1936), impulsado por Francia y Reino Unido, prohibía vender armas a los dos bandos… pero Alemania e Italia lo incumplieron siempre.</figcaption></figure>`;

const T = {
  asig: 'hesp', id: 'hesp-guerra-civil', titulo: 'La Guerra Civil', sub: '1936-1939 · Golpe, guerra y dos Españas',
  img: 'guernica-bombardeo', marca: '1936',
  explica: `
<p>Un golpe militar que fracasa a medias se convierte en una <b>guerra de casi tres años</b>. Es una guerra civil, pero también el <span class="mk">preludio de la Segunda Guerra Mundial</span>: fascismos contra democracias y comunismo, con armas extranjeras y voluntarios de medio mundo.</p>
${personas([
  ['franco', 'Francisco Franco', '1892-1975', 'Generalísimo y jefe del Estado sublevado.'],
  ['mola', 'Emilio Mola', '1887-1937', '«El Director» del golpe.'],
  ['azana', 'Manuel Azaña', '1880-1940', 'Presidente de la República.'],
  ['largo-caballero', 'Francisco Largo Caballero', '1869-1946', 'Jefe de Gobierno 1936-1937.'],
  ['negrin', 'Juan Negrín', '1892-1956', 'Jefe de Gobierno 1937-1939: «resistir es vencer».'],
  ['pasionaria', 'Dolores Ibárruri', '1895-1989', '«Pasionaria»: «¡No pasarán!».']
])}
${etapas([['Avance hacia Madrid', 'jul-nov 1936', 4, '#a8854f'], ['Batallas en torno a Madrid', 'nov 1936-mar 1937', 5, '#5b7fae'], ['Campaña del Norte', 'abr-oct 1937', 6, '#8f4a42'], ['Teruel y Aragón', 'dic 1937-jun 1938', 6, '#2f5fa8'], ['Ebro y Cataluña', 'jul 1938-abr 1939', 9, '#141414']], 'Fases militares de la guerra.')}

<h2><span class="n">1</span>Del golpe a la guerra</h2>
<p>La conspiración la dirige el general <b>Mola</b> («El Director») desde Pamplona, con el apoyo de monárquicos, carlistas (requetés), Falange y la CEDA. El asesinato del diputado <b>Calvo Sotelo</b> (13-VII-1936), tras el del teniente Castillo, precipita el golpe.</p>
<div class="tl">
<div><b>17-VII-1936</b> Se subleva el ejército de África en <b>Melilla</b>. Franco vuela de Canarias a Tetuán en el <i>Dragon Rapide</i>.</div>
<div><b>18-19-VII</b> El golpe triunfa en Galicia, Castilla la Vieja, Navarra, Álava, parte de Aragón, Sevilla, Cádiz, Córdoba y Baleares (salvo Menorca). Fracasa en Madrid, Barcelona, Valencia, Bilbao y el Levante.</div>
<div><b>Julio-agosto</b> El Gobierno de Giral <b>entrega armas</b> a las milicias obreras. Aviones alemanes e italianos trasladan el ejército de África a la península.</div>
</div>
${figMapas}

<h2><span class="n">2</span>La internacionalización</h2>
${figAyuda}
<div class="box doc">«Al lado de los rebeldes, apoyándolos en su agresión contra la República y contra el pueblo, participan fuerzas fascistas extranjeras, cuyos aviones bombardean las abiertas ciudades españolas. (…) el pueblo español prefiere morir de pie a vivir de rodillas.»<cite>Dolores Ibárruri, París, 8 de septiembre de 1936 (PAU junio 2024)</cite></div>

<h2><span class="n">3</span>Las operaciones militares</h2>
<div class="tl">
<div><b>Sept. 1936</b> Franco desvía su avance para liberar el <b>Alcázar de Toledo</b>; gana prestigio y es nombrado <b>Generalísimo y jefe del Gobierno del Estado</b> (1-X-1936).</div>
<div><b>Nov. 1936-mar. 1937</b> <b>Batalla de Madrid</b> («¡No pasarán!»), el Gobierno se traslada a <b>Valencia</b>. Batallas del <b>Jarama</b> y de <b>Guadalajara</b> (derrota italiana). Málaga cae en febrero de 1937.</div>
<div><b>Abr.-oct. 1937</b> <b>Campaña del Norte</b>: bombardeo de <span class="cir">Guernica</span> por la Legión Cóndor (26-IV-1937), caída de Bilbao, Santander y Asturias. La República contraataca en Brunete y Belchite.</div>
<div><b>Dic. 1937-abr. 1938</b> <b>Teruel</b>: la República la toma y la pierde. Los sublevados llegan al Mediterráneo por <b>Vinaròs</b> (15-IV-1938): la zona republicana queda partida en dos.</div>
<div><b>Jul.-nov. 1938</b> <b>Batalla del Ebro</b>, la más larga y sangrienta. Derrota republicana. Se retiran las Brigadas Internacionales. Pacto de Múnich: las democracias no ayudarán.</div>
<div><b>1939</b> Cae Cataluña (enero-febrero; exilio masivo a Francia). <b>Golpe de Casado</b> en Madrid contra Negrín (marzo). <b>1 de abril de 1939</b>: último parte de guerra.</div>
</div>

<h2><span class="n">4</span>Las dos zonas</h2>
<div class="vs">
<div><h4>Zona republicana</h4><ul><li>El Estado se hunde: poder de <b>comités y milicias</b> en verano de 1936</li><li><b>Revolución social</b>: colectivizaciones agrarias e industriales (Aragón, Cataluña)</li><li>Gobiernos de <b>Giral</b>, <b>Largo Caballero</b> (con CNT, «guerra y revolución») y <b>Negrín</b> (con apoyo del PCE: «primero ganar la guerra»)</li><li>Enfrentamientos internos: <b>sucesos de mayo de 1937</b> en Barcelona (POUM y CNT contra comunistas)</li><li><b>Trece puntos de Negrín</b> (1938) para una paz negociada</li></ul></div>
<div><h4>Zona sublevada</h4><ul><li><b>Junta de Defensa Nacional</b> (Burgos, julio 1936)</li><li><b>Mando único</b>: Franco, Generalísimo y jefe del Estado (1-X-1936)</li><li><b>Decreto de Unificación</b> (abril 1937): FET y de las JONS, partido único</li><li>La Iglesia la bendice como <b>Cruzada</b> (Carta colectiva del episcopado, 1937)</li><li>Primer Gobierno (1938), <b>Fuero del Trabajo</b> (1938), derogación de las reformas republicanas</li></ul></div>
</div>
<div class="box ojo"><b>La violencia en la retaguardia.</b> En la zona sublevada fue <b>planificada</b> desde el mando (Mola: «hay que sembrar el terror»), para eliminar a los enemigos políticos: <b>Badajoz</b>, asesinato de <b>García Lorca</b>. En la republicana fue sobre todo <b>incontrolada</b> en los primeros meses (sacas, Paracuellos, persecución religiosa), y el Gobierno la fue frenando.</div>

<h2><span class="n">5</span>Consecuencias</h2>
<div class="stats"><div><b>≈ 500.000</b><span>muertos (frente, retaguardia y represión)</span></div><div><b>≈ 450.000</b><span>exiliados en 1939</span></div><div><b>40 años</b><span>de dictadura</span></div></div>
<p>Destrucción de infraestructuras y viviendas, hambre, pérdida del oro del Banco de España, <b>exilio</b> de intelectuales y científicos, depuración y represión durante la posguerra. España queda dividida entre <span class="mk3">vencedores y vencidos</span>.</p>
`,
  esquema: `
<div class="blk"><h4>Golpe <small>17-18 julio 1936</small></h4>${caras([['mola', 'Mola'], ['franco', 'Franco']])}<ul><li>Conspiración de Mola · asesinato de Calvo Sotelo</li><li>Melilla 17-VII · triunfa en el oeste y norte; fracasa en Madrid, Barcelona, Valencia, Bilbao</li><li>Armas a las milicias</li></ul></div>
<div class="row">
<div class="blk"><h4>Internacional</h4><ul><li><b>No Intervención</b> (Francia, R. Unido)</li><li>Sublevados: Alemania (Cóndor), Italia, Portugal</li><li>República: URSS (oro), México, <b>Brigadas Internacionales</b></li></ul></div>
<div class="blk"><h4>Fases</h4><ul><li>Madrid (nov 36) · Jarama · Guadalajara</li><li>Norte (1937) · <b>Guernica</b></li><li>Teruel · Vinaròs (abr 38)</li><li><b>Ebro</b> (jul-nov 38) · Cataluña · 1-IV-1939</li></ul></div>
</div>
<div class="row">
<div class="blk"><h4>República</h4>${caras([['largo-caballero', 'Largo C.'], ['negrin', 'Negrín']])}<ul><li>Comités · colectivizaciones</li><li>Mayo 1937 Barcelona</li><li>Negrín: «resistir es vencer»</li></ul></div>
<div class="blk"><h4>Sublevados</h4><ul><li>Junta de Burgos → mando único de Franco</li><li><b>Unificación</b> FET-JONS (1937)</li><li>Cruzada · Fuero del Trabajo</li></ul></div>
</div>`,
  contexto: 'Guerra Civil 1936-1939. Conspiración de Mola, asesinato de Calvo Sotelo, sublevación en Melilla 17-VII-1936, Franco y el Dragon Rapide; zonas tras el golpe; entrega de armas a las milicias. Internacionalización: Comité de No Intervención; Alemania (Legión Cóndor, Guernica), Italia (CTV, Guadalajara), Portugal; URSS (oro del Banco de España), México, Brigadas Internacionales. Discurso de Dolores Ibárruri en París (8-IX-1936) y de Azaña en Valencia (18-VII-1937). Fases: avance hacia Madrid, Alcázar de Toledo, Franco Generalísimo (1-X-1936), batalla de Madrid, Gobierno a Valencia, Jarama, Guadalajara, Málaga; campaña del Norte, Guernica, Brunete, Belchite; Teruel, Vinaròs 1938; batalla del Ebro; caída de Cataluña, golpe de Casado, 1 de abril de 1939. Zona republicana: comités, revolución social, colectivizaciones, gobiernos de Giral, Largo Caballero y Negrín, sucesos de mayo de 1937, trece puntos. Zona sublevada: Junta de Defensa de Burgos, mando único, Decreto de Unificación FET y de las JONS, Iglesia y Cruzada, Fuero del Trabajo. Represión en ambas retaguardias. Consecuencias: muertos, exilio. Militarismo 1930-1981 (Sanjurjada 1932, golpe 1936, franquismo, 23-F 1981).',
  test: [
    { q: '¿Quién dirigió la conspiración del golpe de julio de 1936?', o: ['Franco', 'Mola', 'Sanjurjo', 'Queipo de Llano'], a: 1, e: 'El general Emilio Mola, «El Director».' },
    { q: '¿Qué asesinato precipitó el golpe?', o: ['El de Dato', 'El de Calvo Sotelo', 'El de Canalejas', 'El de Prim'], a: 1, e: '13 de julio de 1936.' },
    { q: '¿Dónde empezó la sublevación el 17 de julio?', o: ['Pamplona', 'Melilla', 'Sevilla', 'Burgos'], a: 1, e: 'El ejército de África.' },
    { q: '¿En cuál de estas ciudades fracasó el golpe?', o: ['Sevilla', 'Valladolid', 'Valencia', 'Pamplona'], a: 2, e: 'También en Madrid, Barcelona y Bilbao.' },
    { q: '¿Qué organismo prohibía vender armas a los bandos?', o: ['La Sociedad de Naciones', 'El Comité de No Intervención', 'La ONU', 'La Internacional'], a: 1, e: 'Alemania e Italia lo incumplieron.' },
    { q: '¿Qué unidad alemana bombardeó Guernica?', o: ['La Legión Cóndor', 'El CTV', 'La Luftwaffe de Italia', 'Las Brigadas Internacionales'], a: 0, e: '26 de abril de 1937.' },
    { q: '¿Con qué pagó la República la ayuda soviética?', o: ['Con petróleo', 'Con el oro del Banco de España', 'Con créditos de EE. UU.', 'Con territorios'], a: 1, e: 'El «oro de Moscú».' },
    { q: '¿Qué eran las Brigadas Internacionales?', o: ['Tropas italianas', 'Voluntarios extranjeros que lucharon por la República', 'Policía franquista', 'Milicias anarquistas'], a: 1, e: 'Unos 35.000 voluntarios.' },
    { q: '¿Cuándo fue nombrado Franco Generalísimo y jefe del Estado sublevado?', o: ['18-VII-1936', '1-X-1936', '1-IV-1939', 'Abril de 1937'], a: 1, e: 'Por la Junta de Defensa Nacional.' },
    { q: '¿A qué ciudad se trasladó el Gobierno republicano en noviembre de 1936?', o: ['Barcelona', 'Valencia', 'Alicante', 'Cartagena'], a: 1, e: 'Luego, en 1937, a Barcelona.' },
    { q: '¿Qué batalla supuso una derrota para las tropas italianas?', o: ['Jarama', 'Guadalajara', 'Teruel', 'Ebro'], a: 1, e: 'Marzo de 1937.' },
    { q: '¿Qué consiguieron los sublevados al llegar a Vinaròs en 1938?', o: ['Tomar Madrid', 'Partir en dos la zona republicana', 'Acabar la guerra', 'Ocupar el Norte'], a: 1, e: '15 de abril de 1938.' },
    { q: '¿Cuál fue la batalla más larga y sangrienta de la guerra?', o: ['Brunete', 'Belchite', 'El Ebro', 'Madrid'], a: 2, e: 'Julio-noviembre de 1938.' },
    { q: '¿Qué creó el Decreto de Unificación de 1937?', o: ['El Frente Popular', 'FET y de las JONS, partido único', 'La CEDA', 'El Movimiento obrero'], a: 1, e: 'Unió falangistas y carlistas.' },
    { q: '¿Qué pasó en Barcelona en mayo de 1937?', o: ['Un bombardeo italiano', 'Enfrentamientos entre CNT-POUM y comunistas/Gobierno', 'La entrada de Franco', 'Una huelga general'], a: 1, e: 'Provocó la caída de Largo Caballero.' },
    { q: '¿Cuál era el lema de Negrín?', o: ['«No pasarán»', '«Resistir es vencer»', '«Guerra y revolución»', '«Una, grande y libre»'], a: 1, e: 'Esperaba enlazar con una guerra europea.' },
    { q: '¿Cómo llamó la Iglesia a la guerra en el bando sublevado?', o: ['Reconquista', 'Cruzada', 'Liberación', 'Alzamiento'], a: 1, e: 'Carta colectiva del episcopado de 1937.' },
    { q: '¿Qué hizo el coronel Casado en marzo de 1939?', o: ['Tomar Teruel', 'Dar un golpe contra Negrín para negociar la rendición', 'Defender Barcelona', 'Huir a Francia'], a: 1, e: 'Franco no aceptó negociar.' },
    { q: '¿Cuándo terminó oficialmente la guerra?', o: ['26-I-1939', '28-III-1939', '1-IV-1939', '1-IX-1939'], a: 2, e: 'Último parte de guerra.' },
    { q: 'Según Azaña (1937), ¿qué mantenía la guerra?', o: ['Los militares rebeldes', 'La ayuda de las potencias extranjeras', 'La Iglesia', 'Los anarquistas'], a: 1, e: 'Discurso en la Universidad de Valencia.' }
  ],
  pau: [{
    corto: 'Junio 2024 · Guerra Civil',
    fuente: 'PAU Junio 2024 · Historia de España (adaptado al formato 2027)',
    intro: 'Preguntas reales de junio de 2024 ordenadas con el formato de 2025-2027. En la pregunta 2 elige el discurso de Ibárruri (2.1) o el de Azaña (2.2).',
    orto: 'Los dos primeros errores ortográficos no se penalizan; a partir del tercero, −0,10 por falta. Por expresión y gramática se puede bajar hasta 0,5. Máximo total: 1 punto.',
    preguntas: [
      { id: '1', pts: 2, alto: 150, pal: '60-100 palabras por concepto', enun: 'Defina DOS de los conceptos siguientes: Guerra Civil · Fascismo · Monarquía · Legitimismo',
        crit: 'Hasta 2 puntos si se definen con claridad y se sitúan históricamente. Guerra Civil: enfrentamiento armado entre ejércitos o grupos del mismo país; aquí, la lucha entre fuerzas republicanas y sublevadas en 1936-1939. Fascismo: movimiento político, ideológico y social totalitario que ejerce el control desde el Estado y elimina derechos y libertades; en España, Falange Española (José Antonio Primo de Rivera, 29-X-1933); en el «nuevo Estado» franquista, exaltación del Caudillo, partido único FET y de las JONS, corporativismo y sindicato único. Monarquía: forma de Estado con jefatura hereditaria y vitalicia; absoluta, liberal o representativa. Legitimista: partidario de un príncipe o dinastía con derechos legítimos para reinar; en Francia, los Borbones desde 1830; en España, ligado al carlismo tras la muerte de Fernando VII y la Ley Sálica.' },
      { id: '2', pts: 2.5, alto: 260, pal: '250-350 palabras', enun: 'Describa el tipo de fuente, analice el contenido y comente el contexto histórico de UNA de las fuentes',
        doc: '<b>2.1.</b> «¡Trabajadores de París! ¡Demócratas franceses! Desde la España que lucha por su libertad y por la libertad de todos los pueblos (…) venimos aquí, al París de la Comuna y de la Gran Revolución, a deciros en qué condiciones luchan nuestros combatientes. (…) Consciente de lo que nuestra lucha significa, el pueblo español prefiere morir de pie a vivir de rodillas. Al lado de los rebeldes, apoyándolos en su agresión contra la República y contra el pueblo, participan fuerzas fascistas extranjeras, cuyos aviones bombardean las abiertas ciudades españolas. (…) ¡Ayudadnos! (…) A las armas de los rebeldes hay que poder oponer fusiles, aviones, cañones. Defendemos la causa de la libertad y de la paz. (…) Ayudadnos a impedir la derrota de la democracia, porque la consecuencia de esta derrota sería una nueva guerra mundial (…) cuyos primeros combates se libran ya en nuestro país.»<cite>Discurso de Dolores Ibárruri, París, 8 de septiembre de 1936</cite><br><b>2.2.</b> «En el mes de julio de 1936 había en España un régimen político legítimo (…). Un partido político o varios grupos políticos que no estaban conformes con la política republicana ni con la propia República (y hasta ahí estaban dentro de su derecho), resuelven derrocar la República y cambiar por la fuerza la política nacional; y tomando como arma para realizar sus designios a una gran parte del ejército español (y ahí ya empieza el delito), se rebelan contra el régimen republicano. (…) no creo que quedará una sola persona en el mundo (…) que pueda negar que sin el auxilio de las potencias extranjeras, la rebelión militar española habría fracasado. (…) La guerra está mantenida, pura y exclusivamente, no por los militares rebeldes, sino por las potencias extranjeras, que sostienen una invasión clandestina contra la República española.»<cite>Discurso de Manuel Azaña en la Universidad de Valencia, 18 de julio de 1937</cite>',
        crit: 'Hasta 2,5 puntos: extraer y analizar las ideas y situarlas en su contexto. 2.1: llamamiento de Dolores Ibárruri, líder del PCE, a la solidaridad internacional, con motivo de la despedida de las primeras unidades de las Brigadas Internacionales hacia el frente de Madrid; destaca la apelación a los trabajadores franceses para defender la libertad, la paz y la democracia y denuncia el apoyo extranjero (fascista) a los sublevados. 2.2: discurso de Manuel Azaña, presidente de la República, en la Universidad de Valencia en el primer aniversario de la rebelión; critica la sublevación armada de parte del ejército contra un régimen legítimo y sostiene que la guerra no seguiría sin la ayuda de las potencias fascistas. Contexto: estallido de la Guerra Civil en una crisis internacional (1931-1939), ascenso del fascismo y del nazismo (Hitler, enero de 1933) y política de apaciguamiento y de No Intervención.' },
      { id: '3', pts: 3, alto: 320, pal: '400-600 palabras', enun: 'Exponga la Guerra Civil española, haciendo énfasis también en sus implicaciones internacionales',
        crit: 'Hasta 3 puntos. Explicar la conspiración y el estallido de la guerra el 17 y 18 de julio de 1936, la internacionalización del conflicto y la ayuda extranjera a uno y otro bando (No Intervención, Alemania, Italia, Portugal; URSS, México, Brigadas Internacionales), la violencia desatada en ambas zonas y las diferentes etapas militares de la guerra (Madrid, Norte, Teruel y Aragón, Ebro, Cataluña y final). Se valora también la evolución política de cada zona.' },
      { id: '4', pts: 2.5, alto: 280, pal: '300-450 palabras', enun: 'Explique el papel jugado por el militarismo en la historia reciente de España (1930-1981)',
        crit: 'Hasta 2,5 puntos. Respuesta abierta. Comparar las intervenciones del ejército en la política interior: el militarismo como predominio de lo militar en la política; la amenaza al orden democrático con el golpe de Sanjurjo (10 de agosto de 1932) y el del 17-18 de julio de 1936; su condición de base del poder dictatorial de Franco; y su papel desestabilizador en los primeros años de la Transición, con el golpe del 23-F de 1981.' }
    ]
  }]
};
window.TEMAS.push(T);
})();
