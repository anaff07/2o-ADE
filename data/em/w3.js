(() => {
EM.temas.push({
n: 3, id: 'w3', listo: true, tex: 'metal', tol: 0.01,
titulo: 'El sistema económico internacional y los ODS',
sub: 'Sistema monetario internacional: patrón oro, periodo de entreguerras, Bretton Woods y después; FMI, OMC (GATT, principios, nación más favorecida, SPG) y Banco Mundial; desarrollo sostenible, ODM y los 17 ODS',
vars: [],

explicacion: [
{ t: '1. El sistema monetario internacional (SMI)', html: `
<p>El SMI es el <b>conjunto de reglas, acuerdos e instituciones</b> que regulan las transacciones financieras y comerciales internacionales y que proporcionan <b>medios de pago aceptables</b> (↓ incertidumbre y ↓ desconfianza).</p>
<ul><li><b>Objetivos</b>: asegurar la libertad del comercio internacional y evitar desequilibrios monetarios.</li>
<li><b>Requisitos para funcionar bien</b>: inspirar <b>confianza</b>, proporcionar <b>liquidez</b> suficiente para las transacciones y ofrecer <b>mecanismos de ajuste de la balanza de pagos</b>.</li>
<li>Formas de organizarlo según: los activos considerados (moneda internacional), los sistemas bancarios nacionales y mercados de divisas y capitales, el <b>mecanismo de ajuste</b> de la balanza de pagos, los acuerdos internacionales y el régimen de <b>tipo de cambio fijo o flexible</b>.</li></ul>` },
{ t: '2. El patrón oro (1870-1914)', html: `
<p>Época de <b>dominio británico</b> del comercio mundial.</p>
<p><b>Funcionamiento ideal</b>: circulación única de monedas de oro, sin restricciones a las transacciones de oro y con un papel mínimo de los bancos centrales.</p>
<p><b>Funcionamiento real</b>:</p>
<ul><li>El dinero en circulación dependía de las <b>reservas</b> nacionales.</li>
<li>Cada moneda tenía una <b>paridad fija con el oro</b> (por ejemplo, 4,25 £ por onza) y se compraba y vendía oro a ese precio. El tipo de cambio entre dos monedas salía del cociente de sus paridades.</li>
<li>Los pagos internacionales se liquidaban con <b>movimientos de oro</b>; los <b>puntos de entrada y salida del oro</b> dependían de los costes de transporte.</li>
<li>Los tipos de cambio <b>no eran realmente fijos</b>: había bandas de fluctuación.</li></ul>
<p><b>Principal problema: sesgo deflacionista</b>: los precios bajan, pero las deudas no.</p>` },
{ t: '3. El periodo de entreguerras', html: `
<ol><li><b>Primera Guerra Mundial (1914)</b>: se suspende la convertibilidad en oro para financiar la guerra.</li>
<li><b>Después de 1918</b>: no se puede restaurar el patrón oro por las <b>hiperinflaciones</b> y porque las monedas estaban <b>sobrevaloradas</b>.</li>
<li><b>1936</b>: desaparece el patrón oro.</li>
<li><b>Gran Depresión</b> (años 30): los objetivos internos pasan a ser lo primero.</li>
<li><b>Desglobalización</b>: caen los intercambios de capital y el comercio, hay políticas <b>proteccionistas</b> y <b>devaluaciones competitivas</b>.</li></ol>` },
{ t: '4. El sistema de Bretton Woods (1944)', html: `
<ul><li><b>Objetivos</b>: evitar las devaluaciones competitivas y recuperar la estabilidad.</li>
<li><b>Acuerdos firmados</b>: el <b>Fondo Monetario Internacional</b>, el <b>Banco Internacional de Reconstrucción y Fomento</b> (Banco Mundial) y el <b>GATT</b> (Acuerdo General sobre Aranceles y Comercio, firmado en 1947).</li>
<li><b>Tipos de cambio</b>: paridad del <b>dólar con el oro (35 $ por onza)</b> y paridad del resto de monedas con el dólar. Tipos <b>fijos pero ajustables</b>, con bandas del <b>1 %</b>: devaluación o revaluación si hacía falta. EE. UU. se comprometía a la paridad con el oro; los demás, a mantener su tipo comprando o vendiendo dólares.</li>
<li><b>Problemas desde 1968</b>: especulación con las reservas de oro y crecimiento insuficiente de las reservas (falta de liquidez). En <b>1969</b> se crean los <b>Derechos Especiales de Giro (DEG)</b> para mejorar la liquidez.</li>
<li><b>1971: suspensión de la convertibilidad dólar-oro</b>, por el déficit prolongado de la balanza de pagos de EE. UU. y la imposibilidad de devaluar el dólar.</li>
<li><b>1973: fin del sistema</b>: nueva especulación contra el dólar, más demanda de monedas europeas y japonesa, y los bancos centrales dejan de aceptar dólares sobrevalorados.</li></ul>
<p><b>Después de Bretton Woods</b>: los países industrializados adoptan <b>tipos flexibles</b>; los emergentes, tipos fijos (estabilidad) o <b>bandas móviles</b> con revisión periódica.</p>` },
{ t: '5. El Fondo Monetario Internacional (FMI)', html: `
<ul><li>Marco de <b>cooperación económica internacional</b> para evitar las devaluaciones competitivas. Objetivo: crecimiento sostenible y prosperidad, con estabilidad financiera y cooperación monetaria.</li>
<li><b>Cómo promueve la estabilidad</b>: <b>supervisión</b> (seguimiento económico y financiero y asesoramiento), <b>asistencia financiera</b> (préstamos a países con problemas de balanza de pagos, normalmente con condiciones) y <b>fortalecimiento de capacidades</b> (asistencia técnica y formación).</li>
<li><b>Fuentes de fondos</b>: las <b>cuotas</b> de los miembros (divisas, DEG y moneda nacional), los acuerdos de crédito y los préstamos bilaterales.</li></ul>
<p>Ojo: el FMI <b>no</b> financia proyectos de desarrollo a largo plazo (eso es el Banco Mundial) ni resuelve disputas comerciales (eso es la OMC).</p>` },
{ t: '6. La Organización Mundial del Comercio (OMC)', html: `
<ul><li><b>Historia</b>: sustituye al <b>GATT (1947)</b>; empieza a funcionar en <b>1995</b>. El GATT cubría el comercio de <b>bienes</b>; la OMC añade los <b>servicios</b> y la <b>propiedad intelectual</b>.</li>
<li><b>Características</b>: <b>foro de negociación</b> de todos los miembros; marco jurídico e institucional (aplicación, vigilancia, solución de diferencias); <b>16 acuerdos multilaterales</b> (todos los miembros) y <b>2 plurilaterales</b> (algunos).</li>
<li><b>Objetivos</b>: el principal es el <b>libre movimiento de los flujos comerciales</b>; además, reglas transparentes y previsibles, seguridad comercial, mejora del desarrollo y el bienestar, foro de negociación y <b>solución de diferencias</b>.</li>
<li><b>Principios</b>: <b>no discriminación</b>, apertura del comercio, previsibilidad y transparencia, competencia leal, apoyo a los países menos desarrollados y protección del medio ambiente.</li></ul>
<p><b>No discriminación</b>:</p>
<ul><li><b>Cláusula de nación más favorecida (NMF)</b>: una ventaja comercial que se concede a un miembro debe extenderse <b>a todos los demás</b>. Es una norma básica del GATT/OMC (no del FMI) y tiene <b>excepciones</b>: los <b>acuerdos de integración regional</b> (zonas de libre comercio y uniones aduaneras) y el trato preferente a los países en desarrollo.</li>
<li><b>Trato nacional</b>: los productos importados, una vez dentro, se tratan igual que los nacionales.</li>
<li><b>Sistema de Preferencias Generalizadas (SPG)</b>: los países desarrollados conceden <b>rebajas arancelarias unilaterales y no recíprocas</b> a las exportaciones de los países en desarrollo, para ayudar a su desarrollo a través del comercio.</li></ul>` },
{ t: '7. El Banco Mundial', html: `
<ul><li>Creado en <b>1944</b>, organización hermana del FMI, <b>189</b> países miembros, sede en <b>Washington</b>, formado por <b>5 instituciones</b>.</li>
<li><b>Misión</b>: acabar con la <b>pobreza extrema</b> (reducir a un <b>3 %</b> en 2030 la proporción de personas con menos de 1,90 $ al día), promover la <b>prosperidad compartida</b> (crecimiento de la renta del <b>40 % más pobre</b> en cada país) y el <b>desarrollo sostenible</b>.</li>
<li><b>Actividades</b>: productos financieros (préstamos), apoyo técnico, intercambio y aplicación de conocimiento, soluciones innovadoras.</li></ul>` },
{ t: '8. Desarrollo sostenible y ODS', html: `
<div class="tw"><table><thead><tr><th>Año</th><th>Hito</th></tr></thead><tbody>
<tr><td>1987</td><td>La Comisión Mundial sobre Medio Ambiente y Desarrollo (informe Brundtland) define el <b>desarrollo sostenible</b></td></tr>
<tr><td>2000</td><td><b>8 Objetivos de Desarrollo del Milenio</b> (ODM): reducir la pobreza, educación primaria, frenar el VIH/sida…</td></tr>
<tr><td>2015</td><td>Se crea y adopta la <b>Agenda 2030</b>, con los <b>17 Objetivos de Desarrollo Sostenible</b> (ODS), adoptados por todos los Estados</td></tr></tbody></table></div>
<p>Los ODS se agrupan en las <b>5 P</b>: <b>Personas</b> (pobreza, hambre, salud, educación, igualdad de género), <b>Prosperidad</b> (energía, trabajo decente, industria e innovación, desigualdades, ciudades), <b>Planeta</b> (agua, consumo responsable, clima, vida submarina y terrestre), <b>Paz</b> (paz, justicia e instituciones sólidas) y <b>Alianzas</b> (alianzas para lograr los objetivos).</p>` },
],

esquema: {
intro: `<p>Tema de fechas, instituciones y principios. Lo que más cae: <b>qué hace cada institución</b>, la <b>cláusula de nación más favorecida</b> y la <b>cronología</b> del SMI.</p>`,
registros: ['Cronología del SMI', 'Bretton Woods', 'FMI', 'OMC y NMF', 'Banco Mundial', 'ODS'],
casos: [
{ k: 'A', t: 'Cronología',
  mapa: `<div class="chain"><span class="nd">1870-1914 patrón oro</span><span class="ar">→</span><span class="nd">1914 suspensión</span><span class="ar">→</span><span class="nd">1936 fin del oro</span><span class="ar">→</span><span class="nd k">1944 Bretton Woods</span><span class="ar">→</span><span class="nd">1947 GATT</span><span class="ar">→</span><span class="nd">1969 DEG</span><span class="ar">→</span><span class="nd">1971 fin convertibilidad</span><span class="ar">→</span><span class="nd">1973 flotación</span><span class="ar">→</span><span class="nd k">1995 OMC</span></div>` },
{ k: 'B', t: 'Qué hace cada institución',
  mapa: `<div class="mgrid"><div><div class="tt">FMI</div><div class="sm">supervisión, préstamos temporales para la balanza de pagos, asistencia técnica · fondos: cuotas</div></div><div><div class="tt">Banco Mundial</div><div class="sm">préstamos y asistencia para el desarrollo a largo plazo · pobreza extrema, prosperidad compartida</div></div></div>
<div class="mgrid"><div><div class="tt">OMC (GATT)</div><div class="sm">normas del comercio, foro de negociación, solución de diferencias · bienes, servicios, propiedad intelectual</div></div><div><div class="tt">ONU / PNUD</div><div class="sm">IDH, ODS, Agenda 2030</div></div></div>` },
{ k: 'C', t: 'Bretton Woods',
  pasos: ['Dólar = 35 $/onza de oro; las demás monedas, fijas al dólar (bandas del 1 %).', 'Fijos pero ajustables: devaluar o revaluar ante desequilibrios fundamentales.', '1968: problemas de liquidez y especulación → 1969 DEG.', '1971: fin de la convertibilidad dólar-oro (déficit de EE. UU.).', '1973: fin del sistema; tipos flexibles en los industrializados.'] },
{ k: 'D', t: 'Principios de la OMC',
  mapa: `<div class="eq"><span class="box">NMF: lo que doy a uno, lo doy a todos</span> <span class="nt">excepciones: integración regional, SPG / trato preferente a países en desarrollo</span></div><div class="eq">trato nacional · apertura · transparencia · competencia leal · apoyo al desarrollo · medio ambiente</div>` },
],
claves: ['Patrón oro: sesgo deflacionista.', 'Bretton Woods (1944): FMI, BIRF y GATT; 35 $/onza.', '1971 fin de la convertibilidad; 1973 fin del sistema.', 'La NMF es del GATT/OMC y tiene excepciones.', 'El SPG son preferencias no recíprocas para países en desarrollo.', '17 ODS en 2015 (Agenda 2030); 8 ODM en 2000.'],
},

test: [
{ q: 'La Cláusula de Nación Más Favorecida:', o: ['Consiste en que se pueden conceder ventajas comerciales a la nación más favorecida para facilitar su desarrollo', 'Es una de las normas básicas del FMI', 'Es siempre de obligado cumplimiento, sin excepciones', 'Todas las respuestas anteriores son falsas'], a: 3, e: 'Obliga a extender a todos los miembros la ventaja concedida a uno; es del GATT/OMC y tiene excepciones (integración regional, SPG).', f: 'Examen (foto), pregunta 7', k: 'teoria' },
{ q: 'Señale cuál de las siguientes afirmaciones sobre la OMC es FALSA:', o: ['El objetivo fundamental de la OMC es vigilar el cumplimiento de las normas de liberalización firmadas por las partes contratantes del GATT', 'Un objetivo de la OMC es facilitar las relaciones comerciales entre sus miembros', 'La OMC constituye el marco institucional para el desarrollo de las relaciones comerciales entre sus miembros', 'La OMC es una organización independiente y, por tanto, no cooperará con ninguna otra organización internacional'], a: 3, e: 'La OMC coopera con el FMI, el Banco Mundial y otras organizaciones.', f: 'Examen (foto), 1.er parcial tipo B, pregunta 8', k: 'teoria' },
{ q: 'El Sistema de Preferencias Generalizadas consiste en:', o: ['Preferencias arancelarias no recíprocas que los países desarrollados conceden a los países en desarrollo para ayudar a su desarrollo a través del comercio', 'Un acuerdo de libre comercio entre países desarrollados', 'Una cuota a las importaciones agrícolas', 'Una norma del FMI'], a: 0, e: 'Es una de las excepciones a la cláusula de nación más favorecida.', f: 'Examen (foto), pregunta 13', k: 'teoria' },
{ q: 'La OMC comenzó a funcionar en:', o: ['1947', '1995', '1944', '2001'], a: 1, e: 'Sucede al GATT (1947).', f: 'Banco de test (otra universidad)', k: 'teoria' },
{ q: 'El GATT cubría el comercio de bienes; la OMC añade:', o: ['Los servicios y la propiedad intelectual', 'Solo los productos agrícolas', 'Los movimientos de capital', 'La política monetaria'], a: 0, e: '', f: 'Diapositivas Topic 3', k: 'teoria' },
{ q: 'La conferencia de Bretton Woods se celebró en:', o: ['1971', '1957', '1944', '1985'], a: 2, e: '', f: 'Banco de test (otra universidad)', k: 'teoria' },
{ q: 'El sistema de Bretton Woods se basaba en:', o: ['Tipos de cambio totalmente flexibles', 'Tipos de cambio fijos pero ajustables, con el dólar convertible en oro a 35 $ la onza', 'Un patrón oro puro', 'Una moneda única mundial'], a: 1, e: 'Bandas de fluctuación del 1 %.', f: 'Diapositivas Topic 3', k: 'teoria' },
{ q: 'Entre las causas de la suspensión de la convertibilidad dólar-oro (1971) se encuentra:', o: ['El superávit de la balanza de pagos de EE. UU.', 'El déficit prolongado de la balanza de pagos de EE. UU. y la imposibilidad de devaluar el dólar', 'La creación del euro', 'La crisis de 2008'], a: 1, e: '', f: 'Diapositivas Topic 3', k: 'teoria' },
{ q: 'Los Derechos Especiales de Giro (DEG) se crearon en 1969 para:', o: ['Mejorar la liquidez del sistema', 'Sustituir al dólar como unidad de cuenta del comercio', 'Financiar el Plan Marshall', 'Fijar el precio del petróleo'], a: 0, e: 'Uno de los problemas de Bretton Woods era la insuficiencia de reservas.', f: 'Diapositivas Topic 3', k: 'teoria' },
{ q: 'El principal problema del patrón oro era:', o: ['El sesgo inflacionista', 'El sesgo deflacionista: los precios bajan pero las deudas no', 'La excesiva intervención de los bancos centrales', 'La falta de comercio'], a: 1, e: '', f: 'Diapositivas Topic 3', k: 'teoria' },
{ q: 'En el periodo de entreguerras no se pudo restaurar el patrón oro porque:', o: ['Había hiperinflaciones y las monedas estaban sobrevaloradas', 'Sobraban reservas de oro', 'El comercio creció mucho', 'Se creó el FMI'], a: 0, e: '', f: 'Diapositivas Topic 3', k: 'teoria' },
{ q: 'Una de las funciones principales del FMI es:', o: ['Financiar proyectos de infraestructuras a largo plazo en los países pobres', 'Ofrecer financiación temporal a países con problemas de balanza de pagos y vigilar el sistema monetario', 'Resolver las disputas comerciales entre los miembros', 'Fijar los aranceles máximos'], a: 1, e: 'Los proyectos son del Banco Mundial; las disputas comerciales, de la OMC.', f: 'Banco de test (otra universidad)', k: 'teoria' },
{ q: 'Señale la opción CORRECTA sobre el Banco Mundial:', o: ['Fue creado en 1944 y su sede está en Ginebra', 'Uno de sus objetivos es promover la prosperidad compartida, aumentando la renta del 40 % más pobre de cada país', 'Su función es emitir una moneda de reserva internacional', 'Supervisa directamente a los bancos privados de todos los países'], a: 1, e: 'Sede en Washington; 189 miembros; 5 instituciones.', f: 'Diapositivas Topic 3', k: 'teoria' },
{ q: 'Los Objetivos de Desarrollo Sostenible:', o: ['Son 8 y se aprobaron en el año 2000', 'Son 17, forman parte de la Agenda 2030 y se adoptaron en 2015', 'Los aprobó la OMC', 'Solo afectan a los países en desarrollo'], a: 1, e: 'Los 8 del año 2000 son los Objetivos de Desarrollo del Milenio.', f: 'Diapositivas Topic 3', k: 'teoria' },
{ q: 'El concepto de desarrollo sostenible lo definió en 1987:', o: ['La Comisión Mundial sobre Medio Ambiente y Desarrollo (informe Brundtland)', 'El Banco Mundial', 'El FMI', 'La OMC'], a: 0, e: '', f: 'Diapositivas Topic 3', k: 'teoria' },
{ q: 'Con el patrón oro, la libra vale 4,25 £ la onza y el dólar 20,67 $ la onza. El tipo de cambio de paridad es:', o: ['4,86 $ por libra', '0,21 $ por libra', '24,92 $ por libra', '16,42 $ por libra'], a: 0, e: '20,67/4,25 = 4,86 $/£.', f: 'Elaborado', k: 'calculo' },
{ q: 'Los procesos de integración económica regional respecto a la cláusula de nación más favorecida:', o: ['Representan una excepción a la cláusula', 'Están prohibidos por la OMC', 'Obligan a extender las preferencias a todos los miembros de la OMC', 'No tienen relación'], a: 0, e: 'El artículo XXIV del GATT permite zonas de libre comercio y uniones aduaneras.', f: 'Examen (foto), pregunta 19', k: 'teoria' },
{ q: 'España concede a Marruecos una rebaja arancelaria en tomates y no a Túnez, sin acuerdo de integración. Según la OMC:', o: ['Es correcto: cada país elige a quién favorece', 'Vulnera la cláusula de nación más favorecida', 'Es un caso de trato nacional', 'Es una restricción voluntaria'], a: 1, e: 'Sin un acuerdo de integración ni SPG, la ventaja debe extenderse a todos.', f: 'Elaborado', k: 'caso' },
{ q: 'Con el sistema de Bretton Woods, un país con un desequilibrio fundamental en su balanza de pagos podía:', o: ['Dejar flotar libremente su moneda', 'Devaluar o revaluar su paridad frente al dólar', 'Cambiar el precio del oro en dólares', 'Abandonar el FMI automáticamente'], a: 1, e: 'Tipos fijos pero ajustables.', f: 'Elaborado', k: 'caso' },
{ q: 'Con el patrón oro, un país con déficit comercial perdía oro. ¿Qué ocurría?', o: ['Aumentaba su oferta monetaria y sus precios', 'Se reducía su oferta monetaria y bajaban sus precios, lo que mejoraba su competitividad', 'Devaluaba su moneda libremente', 'Pedía un préstamo al FMI'], a: 1, e: 'Es el mecanismo de ajuste, con sesgo deflacionista.', f: 'Elaborado', k: 'caso' },
],

ejercicios: [
{ id: 'w3x1', t: 'Cronología del sistema monetario internacional', f: 'Diapositivas Topic 3',
  enun: `<p>Ordena los hechos del sistema monetario y comercial internacional.</p>`,
  pasos: [
    { tipo: 'cadena', c: 'Del patrón oro a Bretton Woods', q: 'Ordena cronológicamente.', sol: ['Patrón oro con dominio británico (1870)', 'Suspensión de la convertibilidad por la guerra (1914)', 'Gran Depresión y devaluaciones competitivas (años 30)', 'Desaparición del patrón oro (1936)', 'Conferencia de Bretton Woods (1944)'], extra: ['Creación de la OMC'], e: 'Tras 1918 no se pudo restaurar el patrón oro por las hiperinflaciones y las monedas sobrevaloradas.' },
    { tipo: 'cadena', c: 'De Bretton Woods a la OMC', q: 'Ordena cronológicamente.', sol: ['FMI y BIRF (1944)', 'Firma del GATT (1947)', 'Creación de los DEG (1969)', 'Fin de la convertibilidad dólar-oro (1971)', 'Fin del sistema y flotación (1973)', 'La OMC empieza a funcionar (1995)'], extra: ['Gran Depresión'] },
    { tipo: 'cadena', c: 'Desarrollo sostenible', q: 'Ordena cronológicamente.', sol: ['Definición de desarrollo sostenible (1987)', '8 Objetivos de Desarrollo del Milenio (2000)', 'Agenda 2030 y 17 ODS (2015)'], extra: ['Bretton Woods'] },
  ] },
{ id: 'w3x2', t: '¿Qué institución?', f: 'Diapositivas Topic 3 y exámenes',
  enun: `<p>Asigna cada función a la institución que corresponde.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'Función 1', q: 'Presta temporalmente a un país con una crisis de balanza de pagos, con condiciones de política económica.', o: ['FMI', 'Banco Mundial', 'OMC', 'PNUD'], a: 0, e: 'Asistencia financiera del FMI; sus fondos vienen de las cuotas.' },
    { tipo: 'eleccion', c: 'Función 2', q: 'Financia una red de agua potable en un país de renta baja con un préstamo a largo plazo.', o: ['FMI', 'Banco Mundial', 'OMC', 'BCE'], a: 1, e: 'Desarrollo a largo plazo y lucha contra la pobreza extrema.' },
    { tipo: 'eleccion', c: 'Función 3', q: 'Resuelve una disputa porque un país aplica un arancel a un socio y no al resto.', o: ['FMI', 'Banco Mundial', 'OMC', 'ONU'], a: 2, e: 'Solución de diferencias; viola la cláusula de nación más favorecida.' },
    { tipo: 'eleccion', c: 'Función 4', q: 'Calcula el índice de desarrollo humano.', o: ['Banco Mundial', 'FMI', 'PNUD (Naciones Unidas)', 'OCDE'], a: 2, e: 'La OCDE elabora el Better Life Index.' },
    { tipo: 'eleccion', c: 'Función 5', q: 'Supervisa la evolución económica de sus miembros y da asistencia técnica en política económica.', o: ['FMI', 'OMC', 'GATT', 'Banco Mundial'], a: 0, e: 'Supervisión y fortalecimiento de capacidades.' },
  ] },
{ id: 'w3x3', t: 'Paridades del patrón oro y de Bretton Woods', f: 'Elaborado (conceptos del Topic 3)',
  enun: `<p>Patrón oro: 1 onza = <b>4,25 £</b> = <b>20,67 $</b> = <b>85 francos</b>. Bretton Woods: 1 onza = <b>35 $</b> y la peseta se fija a <b>60 pta por dólar</b>, con una banda del <b>1 %</b>.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Tipos de cambio de paridad', campos: [{ l: 'Dólares por libra', v: 4.86, fx: '20,67/4,25', tol: 0.01 }, { l: 'Francos por libra', v: 20, fx: '85/4,25' }, { l: 'Francos por dólar', v: 4.11, fx: '85/20,67', tol: 0.01 }],
      sol: ['El tipo de cambio sale del cociente de las paridades con el oro: 20,67/4,25 = <b>4,86 $/£</b>.', '85/4,25 = <b>20 F/£</b>; 85/20,67 = <b>4,11 F/$</b>.'] },
    { tipo: 'casillas', c: 'Bretton Woods', campos: [{ l: 'Pesetas por onza', v: 2100, fx: '35 × 60' }, { l: 'Límite inferior de la banda (pta/$)', v: 59.4, fx: '60 × 0,99' }, { l: 'Límite superior de la banda (pta/$)', v: 60.6, fx: '60 × 1,01' }],
      sol: ['35 $/onza × 60 pta/$ = <b>2.100 pta/onza</b>.', 'Banda: 60 ± 1 % → <b>59,4</b> a <b>60,6</b> pta/$. Si el dólar se acerca a 60,6, el banco central vende dólares de sus reservas para sostener la peseta.'] },
  ] },
{ id: 'w3x4', t: 'Las 5 P de los ODS', f: 'Diapositivas Topic 3',
  enun: `<p>Clasifica cada ODS en su grupo: Personas, Prosperidad, Planeta, Paz o Alianzas.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'ODS 2 · Hambre cero', q: '¿A qué grupo pertenece?', o: ['Personas', 'Prosperidad', 'Planeta', 'Alianzas'], a: 0, e: 'Personas: pobreza, hambre, salud, educación, igualdad de género.' },
    { tipo: 'eleccion', c: 'ODS 13 · Acción por el clima', q: '¿A qué grupo pertenece?', o: ['Prosperidad', 'Planeta', 'Paz', 'Personas'], a: 1, e: 'Planeta: agua, consumo responsable, clima, vida submarina y terrestre.' },
    { tipo: 'eleccion', c: 'ODS 8 · Trabajo decente y crecimiento económico', q: '¿A qué grupo pertenece?', o: ['Personas', 'Planeta', 'Prosperidad', 'Paz'], a: 2, e: 'Prosperidad: energía, trabajo, industria e innovación, desigualdades, ciudades.' },
    { tipo: 'eleccion', c: 'ODS 16 · Paz, justicia e instituciones sólidas', q: '¿A qué grupo pertenece?', o: ['Alianzas', 'Paz', 'Personas', 'Prosperidad'], a: 1, e: '' },
    { tipo: 'eleccion', c: 'ODS 17 · Alianzas para lograr los objetivos', q: '¿A qué grupo pertenece?', o: ['Planeta', 'Paz', 'Prosperidad', 'Alianzas'], a: 3, e: '' },
  ] },
],
});
})();
