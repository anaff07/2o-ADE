(() => {
EM.temas.push({
n: 4, id: 'w4', listo: true, tex: 'caviar', tol: 0.01,
titulo: 'Comercio internacional y especialización',
sub: 'Ventaja absoluta (Smith) y comparativa (Ricardo), Heckscher-Ohlin y Stolper-Samuelson, comercio inter e intraindustrial, saldo comercial relativo, índice de Grubel-Lloyd y coeficiente de especialización',
vars: [],

explicacion: [
{ t: '1. Por qué comercian los países', html: `
<p>Los países comercian porque son <b>diferentes</b> (tecnología, dotación de trabajo, capital, cualificación, tierra…) y porque la especialización permite producir más con los mismos recursos. Las ganancias del comercio surgen de las <b>diferencias de precios</b> entre países.</p>
<ul><li>Alemania: automóvil · Francia: piezas aeronáuticas · España: servicios turísticos · EE. UU.: bienes de alta tecnología · Canadá: tierra y bosques.</li>
<li>Ejemplo de clase: EE. UU. es más eficiente que México en todo, pero se especializa en los sectores donde su <b>ventaja tecnológica es mayor</b>, y México en los que su <b>desventaja es menor</b>.</li></ul>` },
{ t: '2. Ventaja absoluta y ventaja comparativa', html: `
<ul><li><b>Adam Smith (ventaja absoluta)</b>: cada país se especializa en el bien que produce con <b>menos coste absoluto</b> (menos horas) que el otro país.</li>
<li><b>David Ricardo (ventaja comparativa)</b>: cada país debe especializarse en el bien cuyo coste, <b>en relación con el coste de los otros bienes</b>, sea menor que en el otro país. Aunque un país sea más eficiente en todo, ambos ganan con el comercio.</li></ul>
<p><b>Cómo se calcula</b> (con requerimientos de trabajo por unidad a<sub>L</sub>):</p>
<div class="eq">Coste de oportunidad de X en el país = a<sub>LX</sub> / a<sub>LY</sub> (unidades de Y a las que se renuncia por cada X)</div>
<div class="eq">El país tiene VC en X si a<sub>LX</sub>/a<sub>LY</sub> &lt; a*<sub>LX</sub>/a*<sub>LY</sub></div>
<p>La relación real de intercambio con comercio debe quedar <b>entre los dos costes de oportunidad</b> de autarquía; si no, uno de los países no gana. Del mismo modo, el <b>salario relativo</b> debe quedar entre las ventajas de productividad del país más eficiente en cada bien.</p>
<p><b>Supuestos del modelo ricardiano</b>: un solo factor (trabajo), productividad distinta entre países, costes de oportunidad <b>constantes</b> (frontera de posibilidades lineal: los factores se comportan como <b>sustitutos perfectos</b> entre sectores). No considera economías de escala, costes de transporte ni la dotación de recursos.</p>` },
{ t: '3. Modelo de Heckscher-Ohlin (H-O)', html: `
<p>La tecnología es <b>igual</b> en los países; lo que difiere es la <b>dotación relativa de factores</b> (trabajo, capital, tierra).</p>
<div class="eq">Cada país exporta el bien que usa intensivamente el factor relativamente abundante en él e importa el que usa intensivamente el factor escaso.</div>
<ul><li>Un país abundante en trabajo exporta bienes intensivos en trabajo; uno abundante en capital, bienes intensivos en capital.</li>
<li><b>Teorema de Stolper-Samuelson</b>: si sube el precio relativo de un bien, sube la remuneración real del factor que ese bien usa intensivamente y <b>baja</b> la del otro factor. Con el comercio ganan los propietarios del factor <b>abundante</b> y pierden los del factor <b>escaso</b>.</li>
<li><b>Igualación del precio de los factores</b>: el comercio tiende a igualar las remuneraciones de los factores entre países.</li>
<li>Con H-O los costes de oportunidad son <b>crecientes</b> (frontera cóncava).</li></ul>
<p><b>Herramientas gráficas</b>: la <b>recta isovalor</b> une combinaciones de producción con el <b>mismo valor</b> a los precios dados; la producción óptima es el punto de la frontera tangente a la isovalor más alta. Las <b>curvas de indiferencia</b> representan combinaciones de consumo con la misma utilidad; el consumo óptimo es la tangencia con la recta de precios. Con comercio, el país consume fuera de su frontera de posibilidades.</p>
<p>H-O explica bien el comercio entre países <b>distintos</b>, pero no el comercio entre países similares.</p>` },
{ t: '4. Comercio interindustrial e intraindustrial', html: `
<div class="tw"><table><thead><tr><th></th><th>Interindustrial</th><th>Intraindustrial</th></tr></thead><tbody>
<tr><td>Qué se intercambia</td><td>Bienes de <b>sectores distintos</b></td><td>Bienes y servicios del <b>mismo sector</b> (se exporta e importa a la vez)</td></tr>
<tr><td>Entre qué países</td><td>Países <b>diferentes</b> en dotación o tecnología</td><td>Países <b>similares</b> en renta y dotación</td></tr>
<tr><td>Explicación</td><td>Ventaja comparativa (Ricardo, H-O)</td><td><b>Diferenciación de producto</b> y <b>economías de escala</b>, gustos por la variedad</td></tr></tbody></table></div>
<ul><li><b>Diferenciación horizontal</b>: variedades de <b>calidad similar</b> que se diferencian por características (color, diseño, marca). Típica entre países desarrollados similares.</li>
<li><b>Diferenciación vertical</b>: variedades de <b>distinta calidad</b> y precio. Puede darse entre países de distinto nivel de desarrollo.</li>
<li>Los países desarrollados se especializan en manufacturas y tienen más comercio intraindustrial; los países en desarrollo, en productos primarios y menos comercio intraindustrial.</li></ul>` },
{ t: '5. Indicadores de especialización', html: `
<p><b>Saldo comercial relativo (ventaja comercial revelada)</b>: supone que las exportaciones expresan ventajas y las importaciones, carencias.</p>
<div class="eq">SCR<sub>i</sub> = (X<sub>i</sub> − M<sub>i</sub>) / (X<sub>i</sub> + M<sub>i</sub>) × 100 &nbsp; ∈ [−100, +100]</div>
<p>+100: solo exporta (ventaja máxima). −100: solo importa (desventaja máxima).</p>
<p><b>Índice de Grubel-Lloyd (comercio intraindustrial)</b>:</p>
<div class="eq">GL<sub>i</sub> = [(X<sub>i</sub> + M<sub>i</sub>) − |X<sub>i</sub> − M<sub>i</sub>|] / (X<sub>i</sub> + M<sub>i</sub>) × 100 &nbsp; ∈ [0, 100]</div>
<p>0: todo el comercio es interindustrial (X o M es cero). 100: todo es intraindustrial (X = M). Para varios sectores juntos se suman X, M y los |X − M| de cada sector.</p>
<p><b>Coeficiente de especialización</b>: cuota de la región en las exportaciones mundiales de un tipo de bien, dividida entre su cuota en el comercio total, por 100.</p>
<div class="eq">CE = (X<sub>ij</sub> / Σ<sub>j</sub> X<sub>ij</sub>) / (Σ<sub>i</sub> X<sub>ij</sub> / Σ<sub>i</sub>Σ<sub>j</sub> X<sub>ij</sub>) × 100</div>
<p>&gt; 100: la región está especializada en ese bien. &lt; 100: depende de sus importaciones.</p>
<p><b>Países en desarrollo y bienes primarios</b>: su especialización tradicional se ha juzgado negativamente porque los precios primarios son volátiles, pierden en la relación de intercambio (los precios de las manufacturas crecen más) y les cuesta acumular capacidades tecnológicas. Los que más han crecido cambiaron su perfil exportador hacia productos industriales.</p>` },
],

esquema: {
intro: `<p>Dos tipos de preguntas: <b>teoría</b> (qué dice cada modelo) y <b>cálculo</b> (costes de oportunidad con tablas de horas, y los índices SCR y Grubel-Lloyd).</p>`,
registros: ['Ventaja comparativa', 'Ganancias del comercio', 'Heckscher-Ohlin', 'Índices'],
casos: [
{ k: 'A', t: 'Cómo resolver un problema de Ricardo',
  pasos: ['Escribe las horas por unidad: a<sub>LX</sub>, a<sub>LY</sub>, a*<sub>LX</sub>, a*<sub>LY</sub>.', 'Ventaja absoluta: quién necesita menos horas en cada bien.', 'Coste de oportunidad de X: a<sub>LX</sub>/a<sub>LY</sub> en cada país. El país con el menor tiene VC en X; el otro, en Y.', 'Autarquía: producción = horas dedicadas / horas por unidad.', 'Especialización completa: cada país produce solo su bien → total mundial mayor.', 'Relación de intercambio: entre los dos costes de oportunidad.'] },
{ k: 'B', t: 'Salarios relativos',
  mapa: `<div class="eq">Si A necesita k veces más horas que B en el bien 1 y k' veces más en el bien 2 (k &gt; k'): <span class="box">k' &lt; w<sub>B</sub>/w<sub>A</sub> &lt; k</span> para que haya comercio.</div><div class="eq">B exporta el bien en el que su ventaja de productividad es mayor (k).</div>` },
{ k: 'C', t: 'Ricardo frente a Heckscher-Ohlin',
  mapa: `<div class="mgrid"><div><div class="tt">Ricardo</div><div class="sm">1 factor · tecnología distinta · costes constantes (FPP lineal)</div></div><div><div class="tt">Heckscher-Ohlin</div><div class="sm">2 factores · tecnología igual · dotación distinta · costes crecientes · Stolper-Samuelson</div></div></div>` },
{ k: 'D', t: 'Índices',
  mapa: `<div class="eq">SCR = (X − M)/(X + M)·100</div><div class="eq">GL = (X + M − |X − M|)/(X + M)·100</div><div class="eq">CE = cuota en el bien / cuota total · 100</div>` },
],
claves: ['VC: comparar a<sub>LX</sub>/a<sub>LY</sub> entre países.', 'Costes de oportunidad constantes ↔ factores sustitutos perfectos.', 'H-O: se exporta el bien intensivo en el factor abundante.', 'Stolper-Samuelson: gana el factor abundante.', 'Intraindustrial: países similares, diferenciación y economías de escala.', 'GL = 100 si X = M; GL = 0 si X o M es 0.'],
},

test: [
{ q: 'Los costes de oportunidad (tasas de transformación) son constantes cuando:', o: ['Los factores productivos son sustitutos perfectos en la producción de los bienes', 'Los factores son complementarios perfectos', 'Hay rendimientos crecientes a escala', 'Los países tienen la misma tecnología'], a: 0, e: 'La frontera de posibilidades es una recta.', f: 'Examen (foto), pregunta 1', k: 'teoria' },
{ q: 'La recta isovalor representa:', o: ['Las combinaciones de consumo con la misma utilidad', 'Las combinaciones de producción con un valor de la producción constante', 'La frontera de posibilidades de producción', 'La relación real de intercambio de autarquía'], a: 1, e: 'Las combinaciones con la misma utilidad son las curvas de indiferencia.', f: 'Examen (foto), pregunta 3', k: 'teoria' },
{ q: 'Según el modelo de Heckscher-Ohlin, el comercio internacional se explica por:', o: ['Las diferencias de tecnología', 'Las diferencias en la dotación relativa de factores', 'Las economías de escala', 'La diferenciación del producto'], a: 1, e: '', f: 'Examen (foto), pregunta 4', k: 'teoria' },
{ q: 'Señale la afirmación INCORRECTA:', o: ['Según H-O, un país exporta el bien que utiliza intensivamente su factor abundante', 'El comercio tiende a igualar la remuneración de los factores entre países', 'Según Stolper-Samuelson, un aumento del precio relativo de un bien reduce la remuneración del factor que se usa intensivamente en él', 'El modelo de Ricardo supone un único factor de producción'], a: 2, e: 'Es al revés: aumenta la remuneración del factor intensivo en ese bien y reduce la del otro.', f: 'Examen (foto), pregunta 5', k: 'teoria' },
{ q: 'El comercio intraindustrial es:', o: ['El comercio entre países distintos de productos distintos', 'El comercio entre países similares de productos semejantes', 'El comercio dentro de una misma empresa multinacional', 'El comercio de materias primas'], a: 1, e: '', f: 'Examen (foto)', k: 'teoria' },
{ q: 'Cuando se intercambian variedades de un producto de calidad similar que se diferencian por su diseño o marca, se habla de:', o: ['Diferenciación vertical', 'Comercio interindustrial', 'Diferenciación horizontal', 'Dumping'], a: 2, e: 'La vertical es entre calidades distintas.', f: 'Examen (foto)', k: 'teoria' },
{ q: 'Según el principio de ventaja comparativa de Ricardo:', o: ['Un país solo puede ganar con el comercio si tiene ventaja absoluta en algún bien', 'Cada país debe especializarse en el bien cuyo coste relativo es menor que en el otro país, aunque sea menos eficiente en todos', 'El país más eficiente debe producir todos los bienes', 'El comercio solo beneficia al país más productivo'], a: 1, e: '', f: 'Diapositivas Topic 4.1', k: 'teoria' },
{ q: 'El país A necesita 2 h para producir una unidad de X y 4 h para una de Y; el país B, 3 h y 9 h. ¿Quién tiene ventaja comparativa en X?', o: ['A, porque necesita menos horas', 'B, porque su coste de oportunidad de X (1/3 de Y) es menor que el de A (1/2 de Y)', 'Ninguno', 'Los dos'], a: 1, e: 'A: 2/4 = 0,5 Y por X. B: 3/9 = 0,33 Y por X. A tiene VA en los dos, pero VC en Y.', f: 'Elaborado', k: 'calculo' },
{ q: 'Con los datos anteriores (A: 2 h y 4 h; B: 3 h y 9 h), ¿qué relación de intercambio permite que ambos ganen?', o: ['1 X = 0,25 Y', '1 X = 0,4 Y', '1 X = 0,6 Y', '1 X = 1 Y'], a: 1, e: 'Debe estar entre 0,33 y 0,5 unidades de Y por X.', f: 'Elaborado', k: 'calculo' },
{ q: 'Un sector con exportaciones de 60 y importaciones de 40 tiene un índice de Grubel-Lloyd de:', o: ['20', '50', '80', '100'], a: 2, e: '(100 − 20)/100 × 100 = 80.', f: 'Elaborado (fórmula del Topic 4.1)', k: 'calculo' },
{ q: 'Un saldo comercial relativo de −100 en un sector indica que:', o: ['El país solo exporta en ese sector', 'El país solo importa en ese sector (desventaja máxima)', 'Todo el comercio es intraindustrial', 'Exporta lo mismo que importa'], a: 1, e: '', f: 'Diapositivas Topic 4.1', k: 'teoria' },
{ q: 'Un índice de Grubel-Lloyd igual a 100 indica que:', o: ['Todo el comercio del sector es interindustrial', 'Exportaciones e importaciones del sector son iguales: todo el comercio es intraindustrial', 'El país no comercia en ese sector', 'El sector tiene ventaja comparativa máxima'], a: 1, e: '', f: 'Diapositivas Topic 4.1', k: 'teoria' },
{ q: 'Un coeficiente de especialización de una región en combustibles de 250 indica que:', o: ['La región depende de las importaciones de combustibles', 'La región está especializada en la exportación de combustibles', 'La región no comercia combustibles', 'Los combustibles son el 250 % de sus exportaciones'], a: 1, e: 'Mayor que 100 → especialización.', f: 'Diapositivas Topic 4.1', k: 'teoria' },
{ q: 'La especialización tradicional de los países en desarrollo en bienes primarios se ha valorado negativamente porque:', o: ['Los precios primarios son volátiles', 'Pierden en la relación real de intercambio frente a las manufacturas', 'Dificulta acumular capacidades tecnológicas', 'Todas las anteriores son correctas'], a: 3, e: '', f: 'Diapositivas Topic 4.1', k: 'teoria' },
{ q: 'Las economías de escala y la diferenciación de producto explican sobre todo:', o: ['El comercio interindustrial entre países distintos', 'El comercio intraindustrial entre países similares', 'El patrón oro', 'La ventaja absoluta'], a: 1, e: '', f: 'Diapositivas Topic 4.1', k: 'teoria' },
{ q: 'Según el teorema de Stolper-Samuelson, al abrirse al comercio un país abundante en trabajo:', o: ['Ganan los trabajadores y pierden los propietarios del capital', 'Ganan los propietarios del capital y pierden los trabajadores', 'Ganan todos por igual', 'No cambia la distribución de la renta'], a: 0, e: 'Sube el precio relativo del bien intensivo en trabajo, que exporta.', f: 'Elaborado (Topic 4.1)', k: 'caso' },
{ q: 'Con comercio, en el modelo de Ricardo con especialización completa, el país:', o: ['Consume dentro de su frontera de posibilidades', 'Puede consumir fuera de su frontera de posibilidades de producción', 'Produce los dos bienes', 'Reduce su producción total'], a: 1, e: '', f: 'Elaborado (Topic 4.1)', k: 'teoria' },
{ q: 'Si en el modelo de Ricardo un país mejora la productividad en el bien en que ya tenía ventaja comparativa:', o: ['Pierde la ventaja comparativa', 'Refuerza su ventaja comparativa y se mantiene el patrón de comercio', 'Deja de comerciar', 'Pasa a exportar el otro bien'], a: 1, e: '', f: 'Elaborado', k: 'caso' },
{ q: 'Si dos países con la misma dotación de factores y renta similar comercian mucho entre sí en el mismo sector, la teoría que mejor lo explica es:', o: ['Ricardo', 'Heckscher-Ohlin', 'El comercio intraindustrial por diferenciación y economías de escala', 'El patrón oro'], a: 2, e: '', f: 'Elaborado', k: 'caso' },
],

ejercicios: [
{ id: 'w4x1', t: 'Ricardo: tela y vino', f: 'Caso resuelto 1 (otra universidad)',
  enun: `<p>Dos países disponen de <b>600 horas</b> de trabajo cada uno. Horas necesarias por unidad:</p>
<div class="tw"><table><thead><tr><th></th><th>Tela</th><th>Vino</th></tr></thead><tbody><tr><td>País A</td><td>10</td><td>20</td></tr><tr><td>País B</td><td>15</td><td>15</td></tr></tbody></table></div>
<p>En autarquía, cada país dedica la mitad de sus horas a cada bien.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Costes de oportunidad', q: 'Unidades de vino a las que se renuncia por cada unidad de tela.', campos: [{ l: 'País A', v: 0.5, fx: 'a<sub>L,tela</sub>/a<sub>L,vino</sub> = 10/20' }, { l: 'País B', v: 1, fx: '15/15' }],
      sol: ['A renuncia a 0,5 de vino por cada tela; B, a 1. A produce tela relativamente más barata.'] },
    { tipo: 'eleccion', c: 'Ventajas', q: '¿Cuál es el patrón de ventajas?', o: ['A tiene ventaja absoluta y comparativa en los dos bienes', 'A tiene ventaja absoluta en tela; B en vino. A tiene VC en tela y B en vino', 'B tiene ventaja comparativa en tela', 'No hay ventajas comparativas'], a: 1, e: 'Tela: A 10 h &lt; B 15 h. Vino: B 15 h &lt; A 20 h. Coste de oportunidad de la tela: A 0,5 &lt; B 1.' },
    { tipo: 'tabla', c: 'Producción en autarquía y con especialización', cab: ['', 'Tela', 'Vino'], pedir0: true, tol: 0.01,
      fx: ['', 'horas dedicadas / horas por unidad', 'horas dedicadas / horas por unidad'],
      filas: [['A (autarquía)', 30, 15], ['B (autarquía)', 20, 20], ['Total autarquía', 50, 35], ['A especializado', 60, 0], ['B especializado', 0, 40], ['Total especialización', 60, 40]],
      e: 'A: 300/10 = 30 tela y 300/20 = 15 vino. B: 300/15 = 20 y 20. Especializado: A 600/10 = 60 tela; B 600/15 = 40 vino. Ganancia: +10 tela y +5 vino.' },
    { tipo: 'eleccion', c: 'Relación de intercambio', q: 'Se acuerda 1 vino = 1,5 telas. ¿Ganan los dos?', o: ['Sí: 1 tela = 0,67 vino, que está entre 0,5 (A) y 1 (B)', 'No: solo gana A', 'No: solo gana B', 'No se puede saber'], a: 0, e: 'A obtiene por cada tela 0,67 vino en vez de 0,5; B paga 0,67 vino por cada tela en vez de 1.' },
    { tipo: 'casillas', c: 'Consumo con comercio', q: 'A exporta 30 telas a B al precio 1 vino = 1,5 telas.', campos: [{ l: 'Vino que recibe A', v: 20, fx: '30 / 1,5' }, { l: 'Ganancia de A en vino (vs. autarquía)', v: 5, fx: '20 − 15' }, { l: 'Ganancia de B en tela (vs. autarquía)', v: 10, fx: '30 − 20' }],
      sol: ['A consume 30 tela y 20 vino (antes 30 y 15). B consume 30 tela y 20 vino (antes 20 y 20). Los dos ganan.'] },
  ] },
{ id: 'w4x2', t: 'Ventaja comparativa y salarios relativos', f: 'Examen (foto), pregunta 16 (cifras legibles)',
  enun: `<p>Horas necesarias por unidad:</p>
<div class="tw"><table><thead><tr><th></th><th>Nuevos productos (NP)</th><th>Recursos minerales (RM)</th></tr></thead><tbody><tr><td>País A</td><td>8</td><td>9</td></tr><tr><td>País B</td><td>2</td><td>3</td></tr></tbody></table></div>`,
  pasos: [
    { tipo: 'casillas', c: 'Ventajas de productividad de B', campos: [{ l: 'Horas de A / horas de B en NP', v: 4, fx: '8/2' }, { l: 'Horas de A / horas de B en RM', v: 3, fx: '9/3' }],
      sol: ['B es 4 veces más productivo en NP y 3 veces en RM: tiene ventaja absoluta en los dos, pero su ventaja es <b>mayor en NP</b>.'] },
    { tipo: 'casillas', c: 'Costes de oportunidad de NP', q: 'Unidades de RM por cada NP.', campos: [{ l: 'País A', v: 0.889, fx: '8/9', tol: 0.005 }, { l: 'País B', v: 0.667, fx: '2/3', tol: 0.005 }],
      sol: ['B tiene el menor coste de oportunidad de NP → <b>VC de B en NP</b> y <b>de A en RM</b>.'] },
    { tipo: 'eleccion', c: 'Salario relativo', q: '¿Entre qué valores debe estar el salario de B respecto al de A (w<sub>B</sub>/w<sub>A</sub>) para que haya comercio?', o: ['Entre 0,67 y 0,89', 'Entre 3 y 4', 'Entre 2 y 8', 'Debe ser igual a 1'], a: 1, e: 'Si w<sub>B</sub>/w<sub>A</sub> = 3,5, NP es más barato en B (2·3,5 = 7 &lt; 8) y RM más barato en A (9 &lt; 3·3,5 = 10,5).' },
    { tipo: 'eleccion', c: 'Pregunta tipo examen', q: 'Señale la afirmación INCORRECTA:', o: ['B tiene ventaja absoluta en los dos bienes', 'B tiene ventaja comparativa en nuevos productos', 'Si w<sub>B</sub>/w<sub>A</sub> = 3,5 no habrá comercio entre los países', 'A exportará recursos minerales'], a: 2, e: '3,5 está entre 3 y 4: sí hay comercio.' },
  ] },
{ id: 'w4x3', t: 'Saldo comercial relativo y Grubel-Lloyd', f: 'Elaborado (fórmulas del Topic 4.1)',
  enun: `<p>Comercio de un país (millones de €):</p>
<div class="tw"><table><thead><tr><th>Sector</th><th>X</th><th>M</th></tr></thead><tbody><tr><td>Automóviles</td><td>50</td><td>40</td></tr><tr><td>Textil</td><td>10</td><td>40</td></tr><tr><td>Agrícola</td><td>30</td><td>0</td></tr></tbody></table></div>`,
  pasos: [
    { tipo: 'tabla', c: 'Índices por sector', cab: ['Sector', 'X + M', '|X − M|', 'SCR', 'GL'], pedir0: true, tol: 0.01,
      fx: ['', 'X + M', '|X − M|', '(X − M)/(X + M)·100', '(X + M − |X − M|)/(X + M)·100'],
      filas: [['Automóviles', 90, 10, 11.11, 88.89], ['Textil', 50, 30, -60, 40], ['Agrícola', 30, 30, 100, 0], ['Total', 170, 70, 5.88, 58.82]],
      e: 'Total: X = 90, M = 80. El SCR total es (90 − 80)/170 = 5,88. El GL agregado suma los |X − M| de cada sector: (170 − 70)/170 = 58,82.' },
    { tipo: 'eleccion', c: 'Interpretación', q: '¿Qué sector tiene más comercio intraindustrial y cuál muestra mayor ventaja revelada?', o: ['Intraindustrial: automóviles; ventaja: agrícola', 'Intraindustrial: agrícola; ventaja: textil', 'Intraindustrial: textil; ventaja: automóviles', 'Intraindustrial: agrícola; ventaja: agrícola'], a: 0, e: 'Agrícola: solo exporta (SCR 100, GL 0: interindustrial puro). Textil: desventaja (SCR −60).' },
  ] },
{ id: 'w4x4', t: 'Coeficiente de especialización', f: 'Elaborado (fórmula del Topic 4.1)',
  enun: `<p>Las exportaciones mundiales totales son <b>5.000</b>, de las que <b>400</b> son combustibles y <b>3.000</b> manufacturas. África exporta en total <b>200</b>: <b>40</b> de combustibles y <b>60</b> de manufacturas.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Cuotas de África', campos: [{ l: 'Cuota en combustibles (%)', v: 10, fx: '40/400·100' }, { l: 'Cuota en manufacturas (%)', v: 2, fx: '60/3.000·100' }, { l: 'Cuota en el comercio total (%)', v: 4, fx: '200/5.000·100' }],
      sol: ['África exporta el 10 % de los combustibles del mundo, el 2 % de las manufacturas y el 4 % del total.'] },
    { tipo: 'casillas', c: 'Coeficientes', campos: [{ l: 'CE combustibles', v: 250, fx: '10/4·100' }, { l: 'CE manufacturas', v: 50, fx: '2/4·100' }],
      sol: ['Combustibles 250 &gt; 100: <b>especializada</b>. Manufacturas 50 &lt; 100: <b>dependiente de importaciones</b>. Es el perfil típico de economías en desarrollo.'] },
  ] },
{ id: 'w4x5', t: 'Heckscher-Ohlin: ¿qué pasa si…?', f: 'Elaborado (Topic 4.1)',
  enun: `<p>China es abundante en trabajo y Alemania en capital. Hay dos bienes: textil (intensivo en trabajo) y maquinaria (intensiva en capital). Ambos países se abren al comercio.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'Patrón de comercio', q: '¿Qué exporta China?', o: ['Maquinaria', 'Textil', 'Los dos', 'Ninguno'], a: 1, e: 'El bien intensivo en su factor abundante.' },
    { tipo: 'cadena', c: 'Efectos en China', q: 'Ordena la cadena de efectos (Stolper-Samuelson).', sol: ['Apertura al comercio', 'Sube el precio relativo del textil en China', 'Se reasignan recursos hacia el textil', 'Sube la demanda de trabajo', 'Sube el salario real y baja la remuneración del capital'], extra: ['Baja el salario real'], e: 'En Alemania ocurre lo contrario: gana el capital y pierden los trabajadores.' },
    { tipo: 'eleccion', c: 'Remuneración de los factores', q: 'A largo plazo, según H-O, el comercio tiende a:', o: ['Separar los salarios de ambos países', 'Igualar las remuneraciones de los factores entre países', 'Igualar las dotaciones de factores', 'Eliminar el comercio'], a: 1, e: '' },
  ] },
],
});
})();
