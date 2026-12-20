(() => {
EM.temas.push({
n: 5, id: 'w5', listo: true, tex: 'lentejuela', tol: 0.01,
titulo: 'Comercio regional e integración económica',
sub: 'Con quién comercian los países y el modelo de gravedad; acuerdos comerciales (UE, NAFTA, Mercosur, ASEAN, CETA, TTIP, TPP), etapas de integración de Balassa, creación y desviación de comercio (Viner), UEM y euro; evolución y composición del comercio mundial; outsourcing',
vars: [],

explicacion: [
{ t: '1. Con quién comercian los países: el modelo de gravedad', html: `
<p>De los 10 países con los que más comerció España en 2017, tres están entre las mayores economías del mundo (China, EE. UU., Alemania). El comercio depende del <b>tamaño</b> de las economías y de la <b>distancia</b>.</p>
<p>Se llama "ecuación de gravedad" por su parecido con la ley de la gravitación de Newton (1687).</p>
<div class="eq">Forma simple: T<sub>ij</sub> = A · Y<sub>i</sub> · Y<sub>j</sub> / D<sub>ij</sub></div>
<div class="eq">Forma general: T<sub>ij</sub> = A · Y<sub>i</sub><sup>a</sup> · Y<sub>j</sub><sup>b</sup> / D<sub>ij</sub><sup>c</sup> &nbsp; (a, b, c pueden ser distintos de 1)</div>
<p>T<sub>ij</sub> = valor del comercio entre i y j; A = constante; Y = PIB; D = distancia. Pese a su sencillez, explica bastante bien los flujos actuales.</p>
<ul><li><b>Por qué el tamaño</b>: una economía grande produce más (más que vender) y gasta más (más que comprar).</li>
<li><b>Por qué la distancia</b>: costes de transporte, contacto personal, presencia de empresas multinacionales.</li>
<li><b>Predicción</b>: un aumento del <b>1 %</b> de la distancia reduce el comercio entre un <b>0,7 % y un 1 %</b>. Las fronteras también reducen el comercio (tiempo y costes).</li>
<li><b>Acuerdos comerciales</b>: reducen formalidades y aranceles. El modelo de gravedad sirve para evaluarlos: los países firmantes comercian <b>significativamente más</b> de lo esperado por su PIB y su distancia.</li></ul>` },
{ t: '2. Las etapas de la integración económica (Balassa)', html: `
<p>La integración regional <b>discrimina a terceros</b>: es una excepción a la cláusula de nación más favorecida, no libre comercio multilateral.</p>
<div class="tw"><table><thead><tr><th>Etapa</th><th>Qué añade</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>1. Área de preferencias comerciales</td><td>Rebajas arancelarias parciales entre miembros</td><td>—</td></tr>
<tr><td>2. <b>Zona de libre comercio</b></td><td>Eliminan aranceles <b>entre ellos</b>; cada país mantiene <b>su propio arancel</b> frente a terceros (problema: <b>reglas de origen</b>)</td><td>NAFTA/T-MEC, AELC</td></tr>
<tr><td>3. <b>Unión aduanera</b></td><td>ZLC + <b>arancel exterior común</b></td><td>Mercosur (imperfecta)</td></tr>
<tr><td>4. <b>Mercado común</b></td><td>UA + <b>libre circulación de factores</b> (trabajo y capital)</td><td>CEE tras el Acta Única</td></tr>
<tr><td>5. <b>Unión económica (y monetaria)</b></td><td>MC + armonización de políticas económicas (+ moneda única y política monetaria común)</td><td>Zona euro</td></tr>
<tr><td>6. Integración total / política</td><td>Instituciones supranacionales, política económica única</td><td>—</td></tr></tbody></table></div>` },
{ t: '3. Efectos estáticos: creación y desviación de comercio (Viner)', html: `
<ul><li><b>Creación de comercio</b>: la producción interna más cara se sustituye por importaciones más baratas del socio. <b>Aumenta</b> la eficiencia y el bienestar.</li>
<li><b>Desviación de comercio</b>: las importaciones del proveedor <b>más eficiente</b> del resto del mundo (que sigue pagando arancel) se sustituyen por importaciones del socio, <b>menos eficiente</b>. <b>Reduce</b> el bienestar: el país paga más por las mismas unidades y pierde la recaudación.</li>
<li>Un acuerdo es beneficioso si la <b>creación supera a la desviación</b>. Las uniones con arancel exterior bajo y socios eficientes tienden a ser más favorables.</li></ul>
<p><b>Cómo se calcula</b> (país que no produce el bien, arancel inicial t, precio mundial P<sub>w</sub>, precio del socio P<sub>s</sub>):</p>
<div class="eq">Ganancia del consumidor = (P<sub>w</sub>(1 + t) − P<sub>s</sub>) · (M<sub>0</sub> + M<sub>1</sub>)/2</div>
<div class="eq">Pérdida de recaudación = t · P<sub>w</sub> · M<sub>0</sub></div>
<div class="eq">Creación = ½ · (P<sub>antes</sub> − P<sub>s</sub>) · (M<sub>1</sub> − M<sub>0</sub>) &nbsp; · &nbsp; Desviación = −(P<sub>s</sub> − P<sub>w</sub>) · M<sub>0</sub></div>
<p><b>Efectos dinámicos</b>: economías de escala por el mercado ampliado, más competencia, más inversión (también extranjera) y difusión de tecnología.</p>` },
{ t: '4. La Unión Europea y el euro', html: `
<ul><li>Comenzó como acuerdo comercial y hoy es el área de mayor integración económica (sin barreras). <b>España entra en 1986</b>. <b>Brexit: 2020</b>.</li>
<li><b>AELC</b> (Asociación Europea de Libre Comercio): organización intergubernamental; acceso al <b>Espacio Económico Europeo</b> (Islandia, Noruega y Liechtenstein): participan en el mercado común pero sin la legislación europea.</li>
<li><b>Espacio Schengen</b>: suprime los controles en las fronteras interiores y los traslada a las exteriores.</li></ul>
<p><b>Criterios de convergencia de Maastricht</b> (para entrar en el euro):</p>
<ul><li><b>Inflación</b>: no más de 1,5 puntos por encima de la media de los 3 países con menor inflación.</li>
<li><b>Déficit público</b>: no superior al <b>3 % del PIB</b>. <b>Deuda pública</b>: no superior al <b>60 % del PIB</b>.</li>
<li><b>Tipo de interés a largo plazo</b>: no más de 2 puntos por encima de la media de los 3 con menor inflación.</li>
<li><b>Tipo de cambio</b>: 2 años en el Mecanismo de Tipos de Cambio sin devaluar.</li></ul>
<div class="tw"><table><thead><tr><th>El euro: ventajas</th><th>Inconvenientes</th></tr></thead><tbody>
<tr><td>Menores costes de transacción</td><td><b>Pérdida de soberanía en política monetaria</b> y del tipo de cambio como instrumento de ajuste</td></tr>
<tr><td>Menos incertidumbre (sin volatilidad cambiaria)</td><td>Diferencias en la situación macroeconómica de los países (shocks asimétricos)</td></tr>
<tr><td>Moneda más fuerte</td><td>Necesidad de armonizar otras políticas (fiscal, laboral); exportaciones más caras fuera</td></tr></tbody></table></div>
<p>Países de la UE <b>sin euro</b>: Suecia, Dinamarca, Polonia, Chequia, Hungría y Rumanía, entre otros.</p>` },
{ t: '5. Otros acuerdos', html: `
<ul><li><b>NAFTA</b>: Canadá, México y EE. UU. (zona de libre comercio).</li>
<li><b>ASEAN</b>: 10 países del sudeste asiático (Tailandia, Singapur, Malasia…).</li>
<li><b>Mercosur</b>: Brasil, Argentina, Venezuela, Uruguay y Paraguay (unión aduanera).</li>
<li>Acuerdos de la UE: <b>CETA</b> (UE-Canadá), <b>TTIP</b> (UE-EE. UU., estancado) y negociaciones con Japón, Vietnam, Singapur, México, Mercosur, Chile, Australia y Nueva Zelanda.</li>
<li><b>TPP</b> (Acuerdo Transpacífico): Brunéi, Chile, Nueva Zelanda, Singapur, Australia, Canadá, México, Perú, Vietnam, Japón y Malasia.</li>
<li>Otras áreas de cooperación: Unión Africana, Liga Árabe, Unión Económica Euroasiática.</li></ul>
<p>La proliferación de acuerdos bilaterales y regionales superpuestos, con reglas de origen distintas, se conoce como <b>"spaghetti bowl"</b> (Bhagwati).</p>` },
{ t: '6. ¿Se ha hecho el mundo más pequeño? Evolución del comercio', html: `
<ul><li>El efecto negativo de la distancia se ha reducido con el tiempo gracias a las mejoras en <b>transporte y comunicaciones</b> (ferrocarril, telégrafo, avión, Internet, GPS…). Los <b>factores políticos</b> cambian el patrón de comercio de forma más brusca.</li>
<li><b>1870-1913</b>: el comercio crece rápidamente.</li>
<li><b>1914-1969</b>: el comercio cae por las guerras mundiales y la Gran Depresión; recuperación gradual desde 1945 (completa hacia 1970). España, desde los años 60.</li>
<li><b>Desde 1970</b>: el cociente comercio/PIB alcanza niveles nunca vistos.</li></ul>
<p><b>Composición actual</b>: ~<b>55 % manufacturas</b>, ~<b>20 % servicios</b> (transporte, seguros, turismo…) y una parte pequeña de minerales y productos agrícolas. Países de renta baja y media: en 1960 el 58 % de sus exportaciones eran agrícolas y el 12 % manufacturas; en 2001, 10 % y 65 %. Reino Unido en 1910 importaba productos primarios y exportaba manufacturas; hoy los dos países (RU y EE. UU.) exportan e importan sobre todo manufacturas.</p>
<p><b>Outsourcing (deslocalización de servicios)</b>: una empresa traslada a otro país una parte de su actividad de servicios que puede prestarse <b>electrónicamente</b>. Todavía no es una parte sustancial del comercio; los servicios que requieren cercanía al cliente no son comerciables.</p>` },
],

esquema: {
intro: `<p>Lo que más cae: <b>etapas de Balassa</b> (qué añade cada una), <b>creación frente a desviación</b>, <b>Maastricht y el euro</b> y el <b>modelo de gravedad</b>.</p>`,
registros: ['Gravedad', 'Balassa', 'Viner', 'UEM'],
casos: [
{ k: 'A', t: 'Etapas de Balassa',
  mapa: `<div class="chain"><span class="nd">Zona de libre comercio<br><span class="sm">sin aranceles internos</span></span><span class="ar">→</span><span class="nd">Unión aduanera<br><span class="sm">+ arancel exterior común</span></span><span class="ar">→</span><span class="nd">Mercado común<br><span class="sm">+ libre movilidad de factores</span></span><span class="ar">→</span><span class="nd k">Unión económica y monetaria<br><span class="sm">+ políticas comunes, moneda única</span></span><span class="ar">→</span><span class="nd">Integración total</span></div>` },
{ k: 'B', t: 'Viner paso a paso',
  pasos: ['Precio antes = P<sub>w</sub>(1 + t); recaudación = t·P<sub>w</sub>·M<sub>0</sub>.', 'Tras el acuerdo se compra al socio a P<sub>s</sub> sin arancel.', 'Consumidor: + (P<sub>antes</sub> − P<sub>s</sub>)·(M<sub>0</sub> + M<sub>1</sub>)/2.', 'Estado: − recaudación.', 'Creación = triángulo ½(P<sub>antes</sub> − P<sub>s</sub>)(M<sub>1</sub> − M<sub>0</sub>).', 'Desviación = −(P<sub>s</sub> − P<sub>w</sub>)·M<sub>0</sub>.', 'Neto = creación + desviación = consumidor − recaudación.'] },
{ k: 'C', t: 'Gravedad',
  mapa: `<div class="eq">T = A·Y<sub>i</sub>·Y<sub>j</sub>/D &nbsp;→&nbsp; si Y<sub>j</sub> se duplica, T se duplica; si D se duplica, T se reduce a la mitad</div><div class="eq">+1 % distancia → −0,7 % a −1 % comercio</div>` },
{ k: 'D', t: 'Euro',
  mapa: `<div class="mgrid"><div><div class="tt">Maastricht</div><div class="sm">inflación ≤ +1,5 · déficit ≤ 3 % · deuda ≤ 60 % · interés ≤ +2 · 2 años en el MTC</div></div><div><div class="tt">Coste principal</div><div class="sm">pérdida de la política monetaria y cambiaria propia</div></div></div>` },
],
claves: ['ZLC: cada uno su arancel exterior. UA: arancel común.', 'Mercado común = libre movilidad de factores.', 'Creación ↑ bienestar; desviación ↓ bienestar.', 'Maastricht: 3 % déficit, 60 % deuda.', 'España en la CEE: 1986. Brexit: 2020.', 'Comercio actual: 55 % manufacturas, 20 % servicios.'],
},

test: [
{ q: 'Una zona de libre comercio se caracteriza por:', o: ['Un arancel exterior común frente a terceros', 'La libre circulación de trabajo y capital', 'Una moneda común', 'La eliminación de aranceles entre los miembros, manteniendo cada uno su propio arancel frente a terceros'], a: 3, e: '', f: 'Examen (foto)', k: 'teoria' },
{ q: 'El mercado común añade a la unión aduanera:', o: ['El arancel exterior común', 'La moneda única', 'La eliminación de aranceles internos', 'La libre circulación de los factores de producción'], a: 3, e: '', f: 'Examen (foto)', k: 'teoria' },
{ q: 'La desviación de comercio se produce cuando:', o: ['Las importaciones de un proveedor más eficiente de fuera del acuerdo se sustituyen por importaciones de un socio menos eficiente', 'La producción interna se sustituye por importaciones más baratas del socio', 'Aumenta el comercio con todos los países', 'Se reduce el arancel exterior común'], a: 0, e: 'Sustituir producción interna por importaciones más baratas del socio es creación de comercio.', f: 'Examen (foto)', k: 'teoria' },
{ q: '¿Cuáles de estos países de la UE forman parte de la zona euro: Suecia, Dinamarca, Chequia, Polonia?', o: ['Todos', 'Suecia y Dinamarca', 'Polonia y Chequia', 'Ninguno'], a: 3, e: '', f: 'Examen (foto)', k: 'teoria' },
{ q: 'El fenómeno del "spaghetti bowl" hace referencia a:', o: ['La proliferación de acuerdos comerciales bilaterales y regionales superpuestos, con reglas de origen distintas', 'La política agrícola común', 'El comercio de productos alimentarios entre Italia y el resto de la UE', 'La creación de comercio'], a: 0, e: '', f: 'Examen (foto)', k: 'teoria' },
{ q: 'Sobre los procesos de integración económica:', o: ['Suponen una excepción a la cláusula de nación más favorecida', 'Discriminan a los países que no forman parte del acuerdo', 'Pueden generar creación y desviación de comercio', 'Todas las respuestas son correctas'], a: 3, e: '', f: 'Examen (foto)', k: 'teoria' },
{ q: 'Uno de los principales costes para un país de entrar en una unión monetaria es:', o: ['El aumento de los costes de transacción', 'La pérdida de la política monetaria y del tipo de cambio como instrumentos de ajuste', 'La mayor volatilidad del tipo de cambio con los socios', 'La desaparición del comercio intraindustrial'], a: 1, e: '', f: 'Examen (foto)', k: 'teoria' },
{ q: 'Según los criterios de Maastricht, el déficit público no debe superar:', o: ['El 1,5 % del PIB', 'El 3 % del PIB', 'El 60 % del PIB', 'El 2 % del PIB'], a: 1, e: 'El 60 % es el límite de la deuda.', f: 'Elaborado (exámenes)', k: 'teoria' },
{ q: 'Según el modelo de gravedad, un aumento del 1 % de la distancia entre dos países:', o: ['Aumenta el comercio un 1 %', 'Reduce el comercio entre un 0,7 % y un 1 %', 'No afecta al comercio', 'Reduce el comercio un 10 %'], a: 1, e: '', f: 'Diapositivas Topic 4.2', k: 'teoria' },
{ q: 'Con el modelo de gravedad simple T = A·Y<sub>i</sub>·Y<sub>j</sub>/D, si el PIB del país j se duplica:', o: ['El comercio se duplica', 'El comercio se reduce a la mitad', 'El comercio se cuadruplica', 'El comercio no cambia'], a: 0, e: '', f: 'Elaborado', k: 'calculo' },
{ q: 'España entró en la Comunidad Europea en:', o: ['1957', '1975', '1986', '1999'], a: 2, e: '', f: 'Diapositivas Topic 4.2', k: 'teoria' },
{ q: 'El Mercosur está formado por:', o: ['Canadá, México y EE. UU.', 'Brasil, Argentina, Uruguay, Paraguay y Venezuela', 'Diez países del sudeste asiático', 'Islandia, Noruega y Liechtenstein'], a: 1, e: 'NAFTA, ASEAN y EEE, respectivamente.', f: 'Diapositivas Topic 4.2', k: 'teoria' },
{ q: 'En la composición actual del comercio mundial:', o: ['Predominan los productos agrícolas', 'Las manufacturas suponen alrededor del 55 % y los servicios del 20 %', 'Los servicios suponen más del 70 %', 'Los minerales suponen la mitad'], a: 1, e: '', f: 'Diapositivas Topic 4.2', k: 'teoria' },
{ q: 'Sobre la evolución del comercio mundial, es correcto que:', o: ['Creció sin interrupción desde 1870', 'Entre 1914 y la posguerra cayó por las guerras mundiales y la Gran Depresión, y desde 1970 el cociente comercio/PIB alcanzó máximos', 'Cayó a partir de 1970', 'Las mejoras en transporte han aumentado el efecto de la distancia'], a: 1, e: '', f: 'Examen (foto) y Topic 4.2', k: 'teoria' },
{ q: 'Los países del Espacio Económico Europeo que no son de la UE (Islandia, Noruega, Liechtenstein):', o: ['Usan el euro', 'Participan en el mercado común sin estar sometidos a toda la legislación europea', 'Son miembros del NAFTA', 'Tienen el mismo arancel que Mercosur'], a: 1, e: '', f: 'Diapositivas Topic 4.2', k: 'teoria' },
{ q: 'H importa 100 unidades a 15 (precio mundial 10 más un arancel del 50 %). Tras un acuerdo con S, importa 130 unidades de S a 12. La desviación de comercio es:', o: ['−200', '+45', '−500', '+345'], a: 0, e: '(12 − 10) × 100 = 200 de coste adicional.', f: 'Caso resuelto 9 (otra universidad)', k: 'calculo' },
{ q: 'Un acuerdo de integración aumenta el bienestar del país cuando:', o: ['La desviación de comercio supera a la creación', 'La creación de comercio supera a la desviación', 'Aumenta la recaudación arancelaria', 'El socio es el productor menos eficiente'], a: 1, e: '', f: 'Elaborado (Viner)', k: 'teoria' },
{ q: 'El outsourcing (deslocalización de servicios) consiste en:', o: ['Importar materias primas', 'Que una empresa traslade a otro país servicios que pueden prestarse electrónicamente', 'Crear una unión aduanera', 'Vender bienes por debajo de su coste'], a: 1, e: '', f: 'Diapositivas Topic 4.2', k: 'teoria' },
{ q: 'Un país pasa de una zona de libre comercio a una unión aduanera. ¿Qué cambia?', o: ['Elimina los aranceles internos', 'Adopta un arancel exterior común con sus socios', 'Permite la libre circulación de trabajadores', 'Adopta una moneda única'], a: 1, e: '', f: 'Elaborado', k: 'caso' },
{ q: 'Un país de la zona euro sufre un shock negativo que no afecta al resto. ¿Qué instrumento ya no puede usar?', o: ['La política fiscal', 'La política monetaria y la devaluación de su moneda', 'Los impuestos', 'La política de empleo'], a: 1, e: 'Pérdida de soberanía monetaria: el principal coste del euro ante shocks asimétricos.', f: 'Elaborado', k: 'caso' },
{ q: 'Tras firmar un acuerdo, un país deja de importar del proveedor más barato del mundo para importar de su socio, algo más caro. Es:', o: ['Creación de comercio', 'Desviación de comercio', 'Comercio intraindustrial', 'Dumping'], a: 1, e: '', f: 'Elaborado', k: 'caso' },
],

ejercicios: [
{ id: 'w5x1', t: 'Creación y desviación de comercio', f: 'Caso resuelto 9 (otra universidad)',
  enun: `<p>El país H aplica un arancel del <b>50 %</b> a un bien cuyo precio mundial es <b>10</b>; H no produce el bien e importa <b>100</b> unidades. Firma un acuerdo de libre comercio con S, que produce el bien a <b>12</b>; el resto del mundo sigue pagando el arancel. Tras el acuerdo, H importa <b>130</b> unidades de S a 12.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Situación inicial', campos: [{ l: 'Precio interno antes del acuerdo', v: 15, fx: '10 × 1,5' }, { l: 'Recaudación arancelaria', v: 500, fx: '(15 − 10) × 100' }],
      sol: ['El precio interno es 15 y el Estado recauda 5 por unidad sobre 100 unidades.'] },
    { tipo: 'eleccion', c: '¿A quién compra H?', q: 'Tras el acuerdo, ¿por qué H compra a S y no al resto del mundo?', o: ['Porque S es el productor más eficiente', 'Porque S vende a 12 sin arancel, y el resto del mundo, a 15 con arancel', 'Porque el acuerdo prohíbe importar del resto del mundo', 'Porque el arancel se elimina para todos'], a: 1, e: 'Esto es lo que genera la desviación.' },
    { tipo: 'casillas', c: 'Consumidores y Estado', campos: [{ l: 'Ganancia de los consumidores', v: 345, fx: '(15 − 12) × (100 + 130)/2' }, { l: 'Pérdida de recaudación', v: 500, fx: 'antes 500, después 0' }],
      sol: ['El área entre los precios 15 y 12 bajo la demanda es un trapecio: 3 × 115 = 345.'] },
    { tipo: 'casillas', c: 'Descomposición de Viner', campos: [{ l: 'Creación de comercio', v: 45, fx: '½ × (15 − 12) × 30' }, { l: 'Desviación de comercio', v: -200, fx: '−(12 − 10) × 100' }, { l: 'Efecto neto', v: -155, fx: '45 − 200 = 345 − 500' }],
      sol: ['El acuerdo <b>perjudica</b> a H porque la desviación (−200) supera a la creación (+45).'] },
    { tipo: 'eleccion', c: 'Interpretación', q: '¿Qué cambiaría el resultado a favor de H?', o: ['Un socio con un coste más cercano a 10 o un arancel exterior más bajo', 'Un arancel exterior más alto', 'Un socio menos eficiente', 'Importar menos unidades'], a: 0, e: 'Con un socio más eficiente la desviación es menor; con arancel exterior bajo, la desviación también se reduce.' },
  ] },
{ id: 'w5x2', t: 'Etapas de integración', f: 'Exámenes (Balassa)',
  enun: `<p>Ordena las etapas e identifica cada caso.</p>`,
  pasos: [
    { tipo: 'cadena', c: 'Etapas de Balassa', q: 'Ordena de menor a mayor integración.', sol: ['Zona de libre comercio', 'Unión aduanera', 'Mercado común', 'Unión económica y monetaria', 'Integración total'], extra: ['Cláusula de nación más favorecida'] },
    { tipo: 'eleccion', c: 'Caso 1', q: 'Tres países eliminan los aranceles entre sí, pero cada uno mantiene su propio arancel frente a terceros. Necesitan reglas de origen.', o: ['Zona de libre comercio', 'Unión aduanera', 'Mercado común', 'Unión monetaria'], a: 0, e: 'Ej.: NAFTA.' },
    { tipo: 'eleccion', c: 'Caso 2', q: 'Además de eliminar aranceles internos, fijan un arancel exterior común; los trabajadores no pueden moverse libremente.', o: ['Zona de libre comercio', 'Unión aduanera', 'Mercado común', 'Unión económica'], a: 1, e: 'Ej.: Mercosur.' },
    { tipo: 'eleccion', c: 'Caso 3', q: 'Arancel exterior común y libre circulación de mercancías, trabajadores y capitales, pero cada país con su moneda.', o: ['Unión aduanera', 'Mercado común', 'Unión económica y monetaria', 'Zona de libre comercio'], a: 1, e: '' },
    { tipo: 'eleccion', c: 'Caso 4', q: 'Un país quiere entrar en el euro con un déficit del 4 % y una deuda del 55 % del PIB. ¿Cumple Maastricht?', o: ['Sí, cumple los dos', 'No: incumple el déficit (máximo 3 %)', 'No: incumple la deuda (máximo 50 %)', 'No: incumple los dos'], a: 1, e: 'Deuda ≤ 60 %: cumple. Déficit ≤ 3 %: no cumple.' },
  ] },
{ id: 'w5x3', t: 'Modelo de gravedad', f: 'Elaborado (fórmula del Topic 4.2)',
  enun: `<p>Usa T<sub>ij</sub> = A·Y<sub>i</sub>·Y<sub>j</sub>/D<sub>ij</sub> con A = 0,01. El PIB de España es <b>1.400</b> y el de Francia <b>2.800</b> (miles de millones); la distancia entre capitales es <b>1.000</b> km.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Comercio previsto', campos: [{ l: 'T España-Francia', v: 39.2, fx: '0,01 × 1.400 × 2.800 / 1.000' }],
      sol: ['T = 0,01 × 3.920.000 / 1.000 = <b>39,2</b> miles de millones.'] },
    { tipo: 'casillas', c: '¿Qué pasa si…?', campos: [{ l: 'T si el PIB de Francia sube a 4.200', v: 58.8, fx: '0,01 × 1.400 × 4.200 / 1.000' }, { l: 'T con un país a 2.000 km y PIB 2.800', v: 19.6, fx: '0,01 × 1.400 × 2.800 / 2.000' }],
      sol: ['El comercio es proporcional al PIB del socio (+50 % → +50 %) e inversamente proporcional a la distancia (el doble de distancia → la mitad de comercio).'] },
    { tipo: 'casillas', c: 'Forma general', q: 'Con T = A·Y<sub>i</sub>·Y<sub>j</sub>/D<sup>0,8</sup>, ¿cuánto cambia el comercio (en %) si la distancia aumenta un 10 %? Aproxima con la elasticidad.', campos: [{ l: 'Variación del comercio (%)', v: -8, fx: '−0,8 × 10', tol: 0.5 }],
      sol: ['La elasticidad del comercio a la distancia es −c = −0,8: +10 % distancia → aprox. −8 % comercio (exacto: 1,1<sup>−0,8</sup> − 1 = −7,3 %). Está dentro del rango de −0,7 a −1 de las estimaciones.'] },
    { tipo: 'eleccion', c: 'Acuerdos', q: 'España y Portugal comercian mucho más de lo que predice el modelo con su PIB y su distancia. La explicación más coherente con el tema es:', o: ['La pertenencia a la UE y al euro (sin aranceles ni costes de cambio), además de la frontera común', 'Que la fórmula está mal', 'Que tienen ventaja absoluta', 'El patrón oro'], a: 0, e: 'Los acuerdos comerciales hacen que los firmantes comercien más de lo esperado.' },
  ] },
],
});
})();
