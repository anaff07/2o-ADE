(() => {
const { C } = MEE;
MEE.temas.push({
n: 2, id: 'e2', listo: true, tex: 'pluma', tol: 0.01,
titulo: 'Muestreo y diseño de experimentos',
sub: 'Población y muestra, estudios observacionales frente a experimentos, confusión, diseños muestrales (MAS, estratificado, sistemático, conglomerados), sesgos en encuestas y principios del diseño de experimentos · H1 · Lab 2 · examen de enero de 2026 (pregunta 1)',

explicacion: [
{ t: '1. Población, muestra e inferencia', html: `
<ul><li><b>Población</b>: el conjunto completo que nos interesa (todos los clientes, todas las facturas…). <b>Muestra</b>: la parte que observamos para sacar conclusiones sobre la población.</li>
<li><b>Análisis exploratorio</b>: conclusiones solo sobre los datos disponibles. <b>Inferencia</b>: conclusiones sobre la población, con un nivel de confianza explícito.</li></ul>
<p>Una muestra <b>representativa</b> tiene las mismas características que la población de la que procede. Para conseguirla, el azar decide quién entra.</p>` },
{ t: '2. Estudio observacional frente a experimento', html: `
<ul><li><b>Estudio observacional</b>: se observa y se mide sin intervenir. Solo muestra <b>asociación</b>.</li>
<li><b>Experimento</b>: el investigador <b>impone</b> deliberadamente un tratamiento, idealmente asignado al azar. Es la única forma de establecer <b>causa y efecto</b>.</li></ul>
<p><b>Confusión</b>: el efecto de la variable explicativa no se puede separar del de otras variables (<b>variables ocultas</b> o <i>lurking variables</i>). Ejemplo: más seguidores en Instagram y más ventas pueden deberse ambos al tamaño de la marca o a su presupuesto de marketing. Solución: aleatorizar (experimentos) o medir y controlar las variables de confusión (observacionales).</p>
<div class="note">En el examen: si el estudio es observacional, <b>nunca</b> concluyas que X causa Y, aunque el test sea muy significativo.</div>` },
{ t: '3. Diseños muestrales', html: `
<p><b>Diseños sesgados</b> (no probabilísticos): <b>respuesta voluntaria</b> (contestan quienes tienen opiniones fuertes, normalmente negativas) y <b>muestras de conveniencia</b>. Una muestra grande pero sesgada sigue sesgada: el tamaño reduce el error aleatorio, no el sesgo.</p>
<p><b>Muestreo probabilístico</b>: cada individuo tiene una probabilidad conocida y positiva de ser elegido. Elimina el sesgo de selección y permite cuantificar el error de muestreo.</p>
<div class="tbl"><table><thead><tr><th>Diseño</th><th>Cómo se hace</th><th>Cuándo</th></tr></thead><tbody>
<tr><td><b>Aleatorio simple (MAS)</b></td><td>Todo conjunto de n individuos tiene la misma probabilidad: censo, numerar y elegir n al azar.</td><td>Población homogénea con censo completo.</td></tr>
<tr><td><b>Estratificado</b></td><td>Dividir en estratos homogéneos y hacer un MAS en cada uno.</td><td>Subgrupos conocidos que deben estar representados (regiones, sexo, titulación). Más preciso que un MAS del mismo tamaño.</td></tr>
<tr><td><b>Sistemático</b></td><td>k = N/n; inicio al azar entre 1 y k; luego i₀, i₀ + k, i₀ + 2k…</td><td>Lista ordenada sin ciclos (inventario). No es un MAS.</td></tr>
<tr><td><b>Por conglomerados</b></td><td>Elegir al azar grupos naturales y estudiar a todos sus miembros.</td><td>Población dispersa sin censo individual (oficinas en 40 países).</td></tr></tbody></table></div>
<p><b>Precauciones en encuestas</b>: falta de cobertura (grupos excluidos), falta de respuesta, sesgo de respuesta (mentiras, influencia del entrevistador, memoria) y redacción de las preguntas. El margen de error <b>solo</b> cubre el error aleatorio de muestreo.</p>` },
{ t: '4. Diseño de experimentos', html: `
<p><b>Vocabulario</b>: unidades experimentales (sujetos, si son personas); <b>factor</b> (variable explicativa que se manipula); <b>niveles</b>; <b>tratamiento</b> = combinación de niveles de todos los factores (n.º de tratamientos = producto del n.º de niveles); <b>variable respuesta</b>.</p>
<p><b>Principios</b>: (1) <b>comparación</b> de al menos dos tratamientos (grupo de control); (2) <b>aleatorización</b> de las unidades a los tratamientos; (3) <b>replicación</b> en suficientes unidades.</p>
<ul><li><b>Placebo</b> y efecto placebo; <b>doble ciego</b>: ni los sujetos ni quienes recogen los datos saben qué tratamiento recibe cada uno.</li>
<li><b>Diseño en bloques</b>: se agrupan unidades parecidas (por ejemplo hombres y mujeres) y se aleatoriza dentro de cada bloque. Controla una variable conocida que puede influir.</li>
<li><b>Datos emparejados</b>: bloques de dos unidades, o cada sujeto recibe los dos tratamientos en orden aleatorio.</li></ul>
<p><b>Significación estadística</b>: un efecto tan grande que rara vez ocurriría por azar. Significativo ≠ importante.</p>` },
{ t: '5. Cómo se escribe el esquema de un experimento (examen)', html: `
<p>Examen de enero de 2026, “Dormimos poco y mal”: 100 estudiantes de la UPV (50 hombres y 50 mujeres); se quiere ver si la privación de sueño (máximo 6 h/día) tiene efectos, diferenciando entre hombres y mujeres. El esquema debe mostrar el tamaño de los grupos, los tratamientos, la asignación y la variable respuesta:</p>
<ol><li>Como importa el sexo, se forman <b>dos bloques</b>: hombres (50) y mujeres (50).</li>
<li>En cada bloque, <b>asignación aleatoria</b> a dos grupos de <b>25</b>: se numeran del 1 al 50 y se eligen 25 números al azar.</li>
<li>Tratamientos: <b>control</b> (duermen sin restricción) y <b>privación</b> (máximo 6 h/día durante 2 meses).</li>
<li>Variable respuesta: aumento de peso y/o del nivel de estrés. Se compara dentro de cada bloque y, después, entre bloques.</li></ol>
<div class="note">Usar personas exige su consentimiento informado y explicarles los riesgos.</div>` },
],

esquema: {
intro: `<p>Dos preguntas: <b>¿cómo se eligieron los individuos?</b> (muestreo) y <b>¿se impuso un tratamiento al azar?</b> (experimento o no). Solo con azar en la selección hay inferencia, y solo con azar en la asignación hay causalidad.</p>`,
registros: ['Observacional o experimento', 'Diseño muestral', 'Sesgos', 'Factores, niveles y tratamientos', 'Esquema del experimento'],
casos: [
{ k: 'A', t: '¿Qué tipo de estudio es?',
  mapa: `<div class="chain"><span class="nd">¿El investigador impone el tratamiento?</span><span class="ar">no</span><span class="nd">Observacional</span><span class="ar">solo</span><span class="nd k">asociación</span></div>
<div class="chain"><span class="nd">¿El investigador impone el tratamiento?</span><span class="ar">sí, al azar</span><span class="nd">Experimento</span><span class="ar">permite</span><span class="nd k">causalidad</span></div>
<div class="eq"><span class="nt">Variables ocultas → confusión. Correlación ≠ causalidad.</span></div>` },
{ k: 'B', t: '¿Qué diseño muestral?',
  mapa: `<div class="mgrid"><div><div class="tt">MAS</div><div class="sm">censo completo y población homogénea</div></div><div><div class="tt">Estratificado</div><div class="sm">hay subgrupos que deben estar representados (regiones, sexo, cuentas grandes y pequeñas)</div></div>
<div><div class="tt">Sistemático</div><div class="sm">lista ordenada: k = N/n, inicio al azar</div></div><div><div class="tt">Conglomerados</div><div class="sm">grupos naturales dispersos, sin censo individual</div></div></div>
<div class="eq"><span class="box">No probabilístico</span> respuesta voluntaria · conveniencia · juicio → sesgado, sin inferencia</div>`,
  formulas: [['Salto sistemático', 'k = N / n'], ['N.º de tratamientos', 'producto del n.º de niveles de cada factor']] },
{ k: 'C', t: 'Esquema del experimento (examen)',
  pasos: ['Unidades experimentales y tamaño de la muestra.', 'Bloques, si hay una variable conocida que influye (sexo, edad…).', 'Asignación aleatoria a grupos del tamaño indicado (numerar y elegir al azar).', 'Tratamientos concretos, incluido el grupo de control.', 'Variable respuesta que se mide y comparación final.'],
  mapa: `<div class="chain"><span class="nd">100 estudiantes</span><span class="ar">bloques</span><span class="nd">50 H · 50 M</span><span class="ar">al azar</span><span class="nd">25 control · 25 privación</span><span class="ar">2 meses</span><span class="nd k">Δ peso / estrés</span></div>` },
],
claves: ['Experimento aleatorizado → causa; observacional → solo asociación.', 'Más tamaño no corrige el sesgo.', 'Estratificado cuando hay subgrupos importantes; sistemático no es MAS.', 'N.º de tratamientos = producto de niveles.', 'El margen de error no cubre los sesgos de la encuesta.'],
},

test: [
{ q: 'Un banco quiere estimar la satisfacción de sus 50.000 clientes y tiene su base de datos completa. ¿Qué diseño muestral?', o: ['Respuesta voluntaria', 'Muestreo aleatorio simple', 'Conglomerados', 'Muestra de conveniencia'], a: 1, e: 'Hay censo completo y la población es homogénea: MAS.', f: 'H1 · ejercicio 4', k: 'metodo' },
{ q: 'Se quiere conocer la opinión de los españoles sobre la reforma de las pensiones garantizando que estén representadas todas las comunidades autónomas.', o: ['MAS', 'Estratificado por comunidad autónoma', 'Sistemático', 'Respuesta voluntaria'], a: 1, e: 'Subgrupos conocidos que deben estar representados → estratos.', f: 'H1 · ejercicio 4', k: 'metodo' },
{ q: 'Una consultora estudia la cultura de una multinacional con oficinas en 40 países.', o: ['MAS de empleados', 'Conglomerados: elegir oficinas al azar y estudiar a todos sus empleados', 'Sistemático', 'Conveniencia'], a: 1, e: 'Población dispersa en grupos naturales (oficinas).', f: 'H1 · ejercicio 4', k: 'metodo' },
{ q: 'Una empresa de distribución quiere verificar su inventario y tiene una lista de 8.000 artículos.', o: ['Sistemático (k = N/n con inicio aleatorio)', 'Respuesta voluntaria', 'Estratificado por color', 'Conglomerados'], a: 0, e: 'Lista ordenada sin ciclos: el sistemático es cómodo y sin sesgo.', f: 'H1 · ejercicio 4', k: 'metodo' },
{ q: 'Un auditor tiene 2.000 proveedores: 50 con saldo de más de 60.000 € y 1.950 con menos. ¿Qué diseño recomiendas?', o: ['MAS de 100 cuentas', 'Estratificado: los dos grupos por separado, revisando más (o todas) las cuentas grandes', 'Solo las 50 grandes', 'Conveniencia'], a: 1, e: 'Las cuentas grandes tienen más peso: estratos con más intensidad de muestreo en el estrato de saldos altos.', f: 'H1 · ejercicio 10', k: 'metodo' },
{ q: 'Quieres saber si un vídeo promocional aumenta la conversión. ¿Qué tipo de estudio permite concluir causalidad?', o: ['Comparar a quienes lo vieron con quienes no, en los datos históricos', 'Un experimento con asignación aleatoria al vídeo y a un control', 'Una encuesta online', 'Un estudio de correlación'], a: 1, e: 'Solo la asignación aleatoria reparte las variables ocultas por igual entre grupos.', f: 'H1 · ejercicio 12', k: 'metodo' },
{ q: 'Seleccionar al azar 10 filas (alumnos) del data frame q, como en la guía:', o: [C('q[sample(nrow(q), 10) , ]'), C('sample(q, 10)'), C('q[1:10 , ]'), C('head(q, 10)')], a: 0, e: 'sample(nrow(q), 10) elige 10 números de fila al azar; luego se seleccionan esas filas.', f: 'Guía de R · ejercicio 6.7, p. 48', k: 'codigo' },
{ q: 'Un experimento tiene 3 factores: duración del vídeo (60 o 90 s), voz (masculina o femenina) y oferta (enlace o descuento). ¿Cuántos tratamientos hay?', o: ['3', '6', '8', '2'], a: 2, e: '2 × 2 × 2 = 8.', f: 'H1 · ejercicio 12', k: 'calculo' },
{ q: 'Muestra sistemática de 100 clientes entre 2.000 registros. ¿Cada cuántos se elige uno?', o: ['Cada 10', 'Cada 20', 'Cada 200', 'Cada 100'], a: 1, e: 'k = N/n = 2.000/100 = 20, con inicio aleatorio entre 1 y 20.', f: 'H1 · ejercicio 6', k: 'calculo' },
{ q: 'Una encuesta online con 5.324 respuestas dice que el 76 % apoya prohibir la publicidad de comida rápida. ¿Sirve para toda España?', o: ['Sí, porque la muestra es muy grande', 'No: es respuesta voluntaria y está sesgada, aunque sea grande', 'Sí, si el margen de error es pequeño', 'Solo para los jóvenes'], a: 1, e: 'Contestan quienes tienen opiniones fuertes. El tamaño no corrige el sesgo.', f: 'H1 · ejercicio 3', k: 'teoria' },
{ q: '“De dos muestras, la más fiable es siempre la de mayor tamaño.”', o: ['Verdadero', 'Falso: una muestra pequeña probabilística puede ser más fiable que una grande sesgada', 'Verdadero si n > 1.000', 'Solo en experimentos'], a: 1, e: 'El tamaño reduce el error aleatorio, no el sesgo.', f: 'H1 · ejercicio 11', k: 'teoria' },
{ q: 'Fuerte correlación entre seguidores de Instagram y ventas en 50 marcas. ¿Puede el directivo concluir que ganar seguidores aumentará las ventas?', o: ['Sí, la correlación es fuerte', 'No: es observacional y puede haber variables ocultas (tamaño de la marca, presupuesto de marketing)', 'Sí, si p < 0,05', 'Solo si r > 0,9'], a: 1, e: 'Asociación no es causalidad.', f: 'H1 · ejercicio 2', k: 'teoria' },
{ q: 'Una investigadora envía un cuestionario a todas las empresas textiles valencianas del censo y usa el 35 % que contesta. ¿Qué problema tiene?', o: ['Ninguno: es un censo', 'Falta de respuesta: quienes contestan pueden ser distintos de quienes no', 'Falta de cobertura', 'Es un experimento'], a: 1, e: 'Es, en la práctica, una muestra de respuesta voluntaria.', f: 'H1 · ejercicio 8', k: 'teoria' },
{ q: '¿Por qué un muestreo sistemático no es un MAS?', o: ['Porque no es aleatorio', 'Porque no todos los conjuntos de n individuos tienen la misma probabilidad (dos vecinos de la lista nunca salen juntos)', 'Porque no tiene sesgo', 'Sí que es un MAS'], a: 1, e: 'Cada individuo tiene la misma probabilidad, pero no cada muestra posible.', f: 'H1 · ejercicio 6', k: 'teoria' },
{ q: '¿Qué significa que un experimento es doble ciego?', o: ['Que hay dos grupos de control', 'Que ni los sujetos ni quienes miden la respuesta saben qué tratamiento recibe cada uno', 'Que se repite dos veces', 'Que hay dos factores'], a: 1, e: 'Evita el efecto placebo y el sesgo del evaluador.', f: 'H1 · ejercicio 15', k: 'teoria' },
{ q: 'Pacientes asignados al azar a midazolam o a música relajante antes de operarse; se mide la ansiedad. ¿Qué es?', o: ['Observacional con una variable respuesta categórica', 'Experimento con un factor de dos niveles y respuesta cuantitativa (test STAI)', 'Experimento con dos factores', 'Encuesta'], a: 1, e: 'Los investigadores imponen el tratamiento al azar.', f: 'Práctica 2 · ejercicio 1', k: 'teoria' },
],

ejercicios: [
{ id: 'e2x1', t: 'Dormimos poco y mal', f: 'Examen de enero de 2026 · pregunta 1',
  enun: `<p>Se quiere comprobar si la privación del sueño (no dormir más de 6 h/día) tiene efectos en los estudiantes universitarios, <b>diferenciando entre hombres y mujeres</b>. El estudio dura 2 meses y usa una muestra aleatoria de 100 estudiantes de la UPV (50 hombres y 50 mujeres).</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'a) Tipo de diseño', q: '¿Qué diseño permite cumplir el objetivo?', o: ['Completamente aleatorizado: 50 y 50 al azar entre los 100', 'Diseño en bloques por sexo y, dentro de cada bloque, asignación aleatoria a control o privación', 'Estudio observacional preguntando cuánto duermen', 'Datos emparejados por edad'], a: 1, e: 'Como interesa la diferencia entre hombres y mujeres, se controla su efecto formando dos bloques y se aleatoriza dentro de cada uno.' },
    { tipo: 'casillas', c: 'b) Tamaño de los grupos', campos: [{ l: 'N.º de bloques', v: 2 }, { l: 'Grupos por bloque', v: 2 }, { l: 'Estudiantes por grupo', v: 25, fx: '50 / 2' }],
      sol: ['Dos bloques: hombres y mujeres (50 cada uno).', 'En cada bloque, dos tratamientos: control (sin restricción) y privación (máximo 6 h/día).', 'Grupos de <b>25</b>: se numeran del 1 al 50 y se eligen 25 números al azar para el control; el resto, privación.', 'Variable respuesta: aumento de peso y/o del estrés al cabo de 2 meses; se compara dentro de cada bloque y entre bloques.'] },
    { tipo: 'eleccion', c: 'c) Hipótesis del estudio observacional', q: 'Otro estudio pregunta a 50 estudiantes cuántas horas duermen (x̄ = 7,5 h) para ver si duermen más que la media española (6,43 h). ¿Qué hipótesis?', o: ['H₀: µ₁ = µ₂ frente a H₁: µ₁ > µ₂', 'H₀: µ ≤ 6,43 h frente a H₁: µ > 6,43 h, con µ = horas medias que duermen TODOS los estudiantes de la UPV', 'H₀: x̄ = 6,43 frente a H₁: x̄ > 6,43', 'H₀: µ = 7,5 frente a H₁: µ ≠ 7,5'], a: 1, e: 'Es una sola muestra comparada con un valor de referencia (no es comparación de medias) y las hipótesis van sobre el parámetro µ, nunca sobre x̄.' },
  ] },
{ id: 'e2x2', t: 'Descuentos frente a comunicación en tienda', f: 'Lab 2 · ejercicio 1',
  enun: `<p>24 tiendas parecidas se asignan al azar a: solo descuento, solo comunicación en tienda, las dos o ninguna. Se mide la venta diaria de los productos promocionados.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'a) Tipo de estudio', q: '¿Observacional o experimento?', o: ['Observacional', 'Experimento: los investigadores asignan al azar los tratamientos a las tiendas', 'Encuesta', 'Estudio de casos'], a: 1, e: 'Se imponen el descuento y la comunicación.' },
    { tipo: 'casillas', c: 'b) Factores y tratamientos', campos: [{ l: 'N.º de factores', v: 2 }, { l: 'Niveles de cada factor', v: 2 }, { l: 'N.º de tratamientos', v: 4, fx: '2 × 2' }, { l: 'Tiendas por tratamiento', v: 6, fx: '24 / 4' }],
      sol: ['Factores: descuento (sí/no) y comunicación (sí/no), con 2 niveles cada uno.', 'Tratamientos = 2 × 2 = <b>4</b>: solo descuento, solo comunicación, ambos y ninguno (control).', 'Con 24 tiendas: <b>6</b> por tratamiento, asignadas al azar.', 'Variable respuesta: ventas diarias (cuantitativa).'] },
    { tipo: 'eleccion', c: 'c) Causalidad', q: '¿Se puede atribuir la diferencia de ventas a la combinación de tratamientos?', o: ['No, nunca', 'Sí: las tiendas eran parecidas y se asignaron al azar, así que las variables ocultas se reparten por igual y hay grupo de control', 'Solo si las ventas suben más del 10 %', 'Solo con un estudio observacional'], a: 1, e: 'Aleatorización + control = se puede hablar de efecto causal.' },
  ] },
{ id: 'e2x3', t: 'Auditar páginas de un e-commerce', f: 'H1 · ejercicio 7',
  enun: `<p>Una web tiene 5.000 páginas activas y puedes revisar 200 por semana. Quieres auditar una muestra representativa.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Muestreo sistemático', campos: [{ l: 'Semanas para revisarlas todas', v: 25, fx: '5.000 / 200' }, { l: 'k para una muestra de 200', v: 25, fx: 'N / n' }],
      sol: ['Revisar todas: 5.000/200 = <b>25 semanas</b>.', 'Para una muestra sistemática de 200: k = 5.000/200 = <b>25</b>; se elige al azar un inicio entre 1 y 25 y luego cada 25 páginas.', 'Las páginas de conversión (checkout, pago) deberían ir en un estrato aparte con más peso: su fallo tiene más impacto.'] },
    { tipo: 'eleccion', c: 'Peso de cada página', q: '¿Darías el mismo peso a las páginas de pago que a las informativas?', o: ['Sí, todas iguales', 'No: estratificar y revisar más las de conversión, porque un fallo ahí cuesta más', 'No revisar las de pago', 'Solo las de pago'], a: 1, e: 'Es la misma idea que la auditoría basada en riesgo.' },
  ] },
],
});
})();
