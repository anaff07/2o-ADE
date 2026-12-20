(() => {
const FIG = `<div class="gfxrow"><figure><svg class="gfx" viewBox="0 0 320 250" role="img" aria-label="Arancel en país pequeño">
<g font-family="inherit" font-size="11" fill="currentColor">
<line x1="40" y1="10" x2="40" y2="220" stroke="currentColor"/><line x1="40" y1="220" x2="310" y2="220" stroke="currentColor"/>
<text x="30" y="16" text-anchor="end">P</text><text x="306" y="236" text-anchor="end">Q</text>
<polygon points="40,124 133.6,124 118,140 40,140" fill="#c9a96e" opacity=".45"/>
<polygon points="118,140 133.6,124 133.6,140" fill="#d9534f" opacity=".55"/>
<rect x="133.6" y="124" width="41.6" height="16" fill="#5b8def" opacity=".45"/>
<polygon points="175.2,124 196,140 175.2,140" fill="#d9534f" opacity=".55"/>
<line x1="40" y1="20" x2="300" y2="220" stroke="currentColor" stroke-width="1.6"/><text x="292" y="208">D</text>
<line x1="40" y1="220" x2="235" y2="20" stroke="currentColor" stroke-width="1.6"/><text x="238" y="30">S</text>
<line x1="40" y1="140" x2="300" y2="140" stroke="currentColor" stroke-dasharray="4 3"/><text x="34" y="144" text-anchor="end">P<tspan font-size="8" dy="2">w</tspan></text>
<line x1="40" y1="124" x2="300" y2="124" stroke="currentColor" stroke-dasharray="4 3"/><text x="34" y="122" text-anchor="end">P<tspan font-size="8" dy="2">w</tspan><tspan dy="-2">+t</tspan></text>
<text x="80" y="136" font-weight="700">a</text><text x="124" y="137" font-weight="700">b</text><text x="150" y="136" font-weight="700">c</text><text x="179" y="137" font-weight="700">d</text>
<line x1="118" y1="140" x2="118" y2="220" stroke="currentColor" stroke-dasharray="2 3" opacity=".6"/><line x1="133.6" y1="124" x2="133.6" y2="220" stroke="currentColor" stroke-dasharray="2 3" opacity=".6"/>
<line x1="175.2" y1="124" x2="175.2" y2="220" stroke="currentColor" stroke-dasharray="2 3" opacity=".6"/><line x1="196" y1="140" x2="196" y2="220" stroke="currentColor" stroke-dasharray="2 3" opacity=".6"/>
<text x="118" y="232" text-anchor="middle" font-size="9">S₀</text><text x="134" y="244" text-anchor="middle" font-size="9">S₁</text><text x="175" y="244" text-anchor="middle" font-size="9">D₁</text><text x="196" y="232" text-anchor="middle" font-size="9">D₀</text>
</g></svg><figcaption>País pequeño: a = productores, c = recaudación, b + d = pérdida irrecuperable</figcaption></figure></div>`;

EM.temas.push({
n: 7, id: 'w7', listo: true, tex: 'croco', tol: 0.01,
titulo: 'Política comercial: aranceles, cuotas y otros instrumentos',
sub: 'Instrumentos de política comercial, efectos de un arancel en un país pequeño y en un país grande, cuotas y restricciones voluntarias, protección efectiva y dilema del prisionero comercial. Tema de los exámenes que no aparece en las diapositivas recibidas',
vars: [],

explicacion: [
{ t: 'Aviso sobre este tema', html: `
<p class="note">La política comercial aparece en los exámenes de las fotos, pero no venía en las diapositivas que me pasaste (Unit 1 y Topics 2 a 5). Lo he elaborado con la teoría estándar (Krugman-Obstfeld-Melitz, el manual que citan las diapositivas) y con los casos resueltos de otra universidad. Comprueba con tus apuntes si en clase se usa otra notación.</p>` },
{ t: '1. Instrumentos de política comercial', html: `
<div class="tw"><table><thead><tr><th>Instrumento</th><th>Qué es</th></tr></thead><tbody>
<tr><td><b>Arancel ad valorem</b></td><td>Impuesto sobre las importaciones como <b>porcentaje del valor</b> (p. ej., 20 %)</td></tr>
<tr><td><b>Arancel específico</b></td><td>Cantidad fija <b>por unidad</b> importada (p. ej., 3 € por kg)</td></tr>
<tr><td><b>Cuota (contingente)</b></td><td><b>Limita la cantidad</b> que se puede importar</td></tr>
<tr><td><b>Restricción voluntaria a las exportaciones (RVE/VER)</b></td><td>Cuota que aplica el <b>país exportador</b> a petición del importador; las rentas de la cuota se quedan los exportadores extranjeros</td></tr>
<tr><td><b>Subsidio a la exportación</b></td><td>Pago a las empresas que exportan; sube el precio interno y abarata el bien en el exterior</td></tr>
<tr><td><b>Barreras no arancelarias</b></td><td>Normas técnicas, sanitarias, requisitos de contenido nacional, trámites, compras públicas</td></tr></tbody></table></div>` },
{ t: '2. Arancel en un país pequeño', html: `
<p>Un país <b>pequeño</b> no influye en el precio mundial P<sub>w</sub>. Con un arancel t el precio interno sube a P<sub>w</sub> + t (o P<sub>w</sub>·(1 + t) si es ad valorem): <b>baja el consumo, sube la producción y caen las importaciones</b>.</p>
${FIG}
<div class="tw"><table><thead><tr><th>Agente</th><th>Efecto</th></tr></thead><tbody>
<tr><td>Consumidores</td><td><b>−(a + b + c + d)</b></td></tr>
<tr><td>Productores</td><td><b>+a</b></td></tr>
<tr><td>Estado (recaudación)</td><td><b>+c</b> = t × importaciones con arancel</td></tr>
<tr><td><b>Bienestar nacional</b></td><td><b>−(b + d)</b>: b = distorsión (ineficiencia) en la <b>producción</b>, d = distorsión en el <b>consumo</b></td></tr></tbody></table></div>
<p>En un país pequeño el arancel <b>siempre reduce el bienestar</b>.</p>` },
{ t: '3. Arancel en un país grande', html: `
<p>Un país <b>grande</b> reduce la demanda mundial y hace <b>bajar el precio mundial</b> (P* &lt; P<sub>w</sub>). El precio interno sube menos que el arancel: P = P* + t.</p>
<ul><li>Consumidores: −(a + b + c + d). Productores: +a. Recaudación: <b>c + e</b>, donde <b>e</b> = (P<sub>w</sub> − P*) × importaciones la pagan los <b>extranjeros</b>.</li>
<li><b>Bienestar nacional = e − (b + d)</b>: puede aumentar si la <b>ganancia de la relación de intercambio</b> (e) supera a las distorsiones. Existe un <b>arancel óptimo</b>.</li>
<li>El mundo en conjunto <b>pierde</b>: la ganancia e del país es una pérdida del exportador extranjero.</li></ul>` },
{ t: '4. Cuotas y restricciones voluntarias', html: `
<ul><li>Una cuota sube el precio interno hasta que las importaciones igualan la cuota. Tiene los mismos efectos en precio, producción y consumo que el <b>arancel equivalente</b> (el que lleva al mismo precio).</li>
<li>Diferencia: el área c no es recaudación, sino <b>rentas de la cuota</b>, que se lleva quien tiene las licencias de importación. Si las licencias se subastan, el Estado recupera c.</li>
<li>En una <b>RVE</b> las rentas van a los <b>exportadores extranjeros</b>: la pérdida nacional es b + c + d, mayor que con un arancel.</li></ul>` },
{ t: '5. Protección efectiva', html: `
<p>El arancel nominal no mide toda la protección de una industria que usa insumos importados. La <b>tasa de protección efectiva</b> mide cuánto aumenta el <b>valor añadido</b> interno por la estructura arancelaria:</p>
<div class="eq">TPE = (t − a·t<sub>i</sub>) / (1 − a)</div>
<p>t = arancel del producto final; t<sub>i</sub> = arancel de los insumos; a = peso de los insumos en el precio del producto final (en libre comercio).</p>
<ul><li>Si t &gt; t<sub>i</sub>, la TPE es mayor que el arancel nominal (<b>escalada arancelaria</b>).</li>
<li>Si los insumos pagan más arancel que el producto, la TPE puede ser negativa.</li></ul>` },
{ t: '6. Guerras comerciales: el dilema del prisionero', html: `
<p>Cada país tiene incentivos a proteger aunque el libre comercio sea mejor para los dos. Ejemplo (ganancias de A, B):</p>
<div class="tw"><table><thead><tr><th></th><th>B libre comercio</th><th>B protege</th></tr></thead><tbody>
<tr><td>A libre comercio</td><td>10, 10</td><td>−10, 20</td></tr>
<tr><td>A protege</td><td>20, −10</td><td>−5, −5</td></tr></tbody></table></div>
<ul><li>Proteger es la <b>estrategia dominante</b> de cada país: el <b>equilibrio de Nash</b> es (protege, protege) con −5, −5.</li>
<li>Los dos estarían mejor con libre comercio (10, 10). Por eso son útiles los <b>acuerdos internacionales</b> (GATT/OMC), que comprometen a no proteger.</li></ul>` },
],

esquema: {
intro: `<p>En el examen cae: <b>qué área es de quién</b> en el gráfico del arancel, la diferencia entre país pequeño y grande, cuotas y RVE, y el cálculo de la protección efectiva.</p>`,
registros: ['Arancel país pequeño', 'Arancel país grande', 'Cuotas', 'TPE', 'Nash'],
casos: [
{ k: 'A', t: 'Arancel en país pequeño paso a paso',
  pasos: ['Libre comercio: P<sub>w</sub>; D<sub>0</sub> y S<sub>0</sub> en las funciones; M<sub>0</sub> = D<sub>0</sub> − S<sub>0</sub>.', 'Con arancel: P<sub>1</sub> = P<sub>w</sub>(1 + t) o P<sub>w</sub> + t; D<sub>1</sub>, S<sub>1</sub>, M<sub>1</sub>.', 'ΔEC = −(P<sub>1</sub> − P<sub>w</sub>)·(D<sub>0</sub> + D<sub>1</sub>)/2.', 'ΔEP = +(P<sub>1</sub> − P<sub>w</sub>)·(S<sub>0</sub> + S<sub>1</sub>)/2.', 'Recaudación = (P<sub>1</sub> − P<sub>w</sub>)·M<sub>1</sub>.', 'b = ½(P<sub>1</sub> − P<sub>w</sub>)(S<sub>1</sub> − S<sub>0</sub>); d = ½(P<sub>1</sub> − P<sub>w</sub>)(D<sub>0</sub> − D<sub>1</sub>).', 'Bienestar = ΔEC + ΔEP + recaudación = −(b + d).'] },
{ k: 'B', t: 'País grande',
  pasos: ['Demanda de importaciones del país: MD = D − S. Oferta de exportaciones del extranjero: XS = S* − D*.', 'Libre comercio: MD(P) = XS(P).', 'Con arancel t: P = P* + t y MD(P* + t) = XS(P*).', 'e = (P<sub>w</sub> − P*)·M<sub>1</sub> (lo pagan los extranjeros).', 'Bienestar = e − (b + d).'] },
{ k: 'C', t: 'Cuota',
  mapa: `<div class="eq">D(P) − S(P) = cuota → P con cuota · arancel equivalente = P − P<sub>w</sub> · rentas = (P − P<sub>w</sub>)·cuota</div>` },
{ k: 'D', t: 'Protección efectiva',
  mapa: `<div class="eq"><span class="box">TPE = (t − a·t<sub>i</sub>)/(1 − a)</span></div>` },
],
claves: ['País pequeño: bienestar −(b + d), siempre baja.', 'b = ineficiencia en la producción; d = en el consumo.', 'País grande: + e (relación de intercambio).', 'Cuota = limita la cantidad; rentas en lugar de recaudación.', 'RVE: las rentas van al extranjero.', 'Nash del dilema: los dos protegen.'],
},

test: [
{ q: 'Un arancel a las importaciones en un país pequeño provoca:', o: ['Una bajada del precio interno', 'Un aumento del consumo interno', 'Un aumento del precio interno, de la producción nacional y una reducción de las importaciones', 'Una bajada del precio mundial'], a: 2, e: 'La bajada del precio mundial solo ocurre en un país grande.', f: 'Examen (foto)', k: 'teoria' },
{ q: 'En un país pequeño, la imposición de un arancel:', o: ['Aumenta siempre el bienestar', 'Puede aumentar el bienestar si mejora la relación de intercambio', 'No afecta al bienestar', 'Reduce siempre el bienestar'], a: 3, e: 'No influye en el precio mundial, así que no hay ganancia e.', f: 'Examen (foto)', k: 'teoria' },
{ q: 'En el gráfico del arancel de un país grande, la pérdida del excedente de los consumidores corresponde a las áreas:', o: ['A', 'A y C', 'B y D', 'A, B, C y D'], a: 3, e: 'A va a los productores, C al Estado; B y D son pérdidas irrecuperables.', f: 'Examen (foto)', k: 'teoria' },
{ q: 'Señale la afirmación FALSA sobre un arancel:', o: ['Aumenta el excedente de los productores nacionales', 'Genera ingresos para el Estado', 'Aumenta el bienestar del consumidor', 'Reduce las importaciones'], a: 2, e: 'El consumidor siempre pierde.', f: 'Examen (foto)', k: 'teoria' },
{ q: 'Un arancel genera ineficiencias:', o: ['Solo en la producción', 'Solo en el consumo', 'En la producción y en el consumo', 'Ninguna'], a: 2, e: 'b: producción nacional más cara que la importación; d: consumidores que dejan de comprar.', f: 'Examen (foto)', k: 'teoria' },
{ q: 'La ineficiencia en la producción provocada por un arancel se debe a que:', o: ['Se producen en el país unidades con un coste mayor que el precio mundial', 'Se usa más el factor relativamente escaso', 'Los recursos se desplazan hacia un sector protegido menos eficiente', 'Todas las anteriores'], a: 3, e: '', f: 'Examen (foto)', k: 'teoria' },
{ q: 'Una cuota a la importación:', o: ['Es un impuesto sobre el valor de las importaciones', 'Limita la cantidad que se puede importar', 'Es un pago a los exportadores', 'Reduce el precio interno'], a: 1, e: '', f: 'Examen (foto)', k: 'teoria' },
{ q: 'Sobre las restricciones voluntarias a las exportaciones:', o: ['Las aplica el país exportador a petición del importador', 'Funcionan como una cuota', 'Las rentas de la cuota se las quedan los exportadores extranjeros', 'Todas las anteriores son correctas'], a: 3, e: '', f: 'Examen (foto)', k: 'teoria' },
{ q: 'En el juego de la guerra comercial con forma de dilema del prisionero, el equilibrio de Nash:', o: ['Es que los dos países practiquen libre comercio', 'Es que un país proteja y el otro no', 'Es el resultado que maximiza el bienestar conjunto', 'Ninguna de las anteriores'], a: 3, e: 'El Nash es que los dos protejan, y no maximiza el bienestar conjunto.', f: 'Examen (foto)', k: 'teoria' },
{ q: 'En un país grande, un arancel puede aumentar el bienestar nacional porque:', o: ['Aumenta el excedente de los consumidores', 'Hace bajar el precio mundial y parte del arancel lo pagan los exportadores extranjeros', 'Elimina las distorsiones', 'Aumenta las importaciones'], a: 1, e: 'Ganancia e de la relación de intercambio.', f: 'Elaborado', k: 'teoria' },
{ q: 'El arancel de un producto final es del 45 %; el de sus insumos, del 20 %, y los insumos suponen el 15 % del precio. La tasa de protección efectiva es aproximadamente:', o: ['45 %', '25 %', '49 %', '53 %'], a: 2, e: '(0,45 − 0,15·0,20)/(1 − 0,15) = 0,42/0,85 = 0,494.', f: 'Examen (foto), pregunta 20', k: 'calculo' },
{ q: 'Si el arancel de los insumos es mayor que el del producto final, la protección efectiva:', o: ['Es mayor que el arancel nominal', 'Es menor que el arancel nominal y puede ser negativa', 'Es igual al arancel nominal', 'Es siempre cero'], a: 1, e: '', f: 'Elaborado', k: 'teoria' },
{ q: 'D = 30 − 2P, O = 15 + 3P, precio mundial 1,5. Con una cuota de 5 unidades, el precio interno es:', o: ['1,5', '2', '2,5', '3'], a: 1, e: '30 − 2P − (15 + 3P) = 5 → P = 2.', f: 'Examen (foto), pregunta 19', k: 'calculo' },
{ q: 'Un arancel específico es:', o: ['Un porcentaje sobre el valor del bien', 'Una cantidad fija por unidad importada', 'Un límite a la cantidad', 'Una subvención'], a: 1, e: '', f: 'Elaborado', k: 'teoria' },
{ q: 'Con una cuota cuyas licencias se regalan a los importadores, el área c del gráfico:', o: ['Es recaudación del Estado', 'Son rentas de la cuota para quien tiene las licencias', 'Desaparece', 'La ganan los consumidores'], a: 1, e: 'Si las licencias se subastan, las recupera el Estado.', f: 'Elaborado', k: 'teoria' },
{ q: 'Un subsidio a la exportación en un país pequeño:', o: ['Baja el precio interno del bien', 'Sube el precio interno, beneficia a los productores, perjudica a los consumidores y cuesta al Estado', 'Aumenta el bienestar nacional', 'No afecta al consumo'], a: 1, e: 'El bienestar nacional cae.', f: 'Elaborado', k: 'teoria' },
{ q: 'Si un país pequeño sustituye un arancel por una cuota que lleva al mismo precio interno y regala las licencias, su bienestar nacional:', o: ['No cambia si las licencias son de residentes nacionales', 'Mejora', 'Empeora si las rentas van a extranjeros', 'Las respuestas a y c son correctas'], a: 3, e: 'Las rentas sustituyen a la recaudación; si las capturan extranjeros, se pierden.', f: 'Elaborado (estilo examen)', k: 'caso' },
{ q: 'Si un país grande sube su arancel, el precio mundial del bien:', o: ['Sube', 'Baja', 'No cambia', 'Se iguala al precio interno'], a: 1, e: 'Cae la demanda mundial de importaciones; mejora su relación de intercambio.', f: 'Elaborado', k: 'caso' },
{ q: 'Si se elimina un arancel en un país pequeño, ¿qué ocurre?', o: ['Ganan los productores nacionales', 'Ganan los consumidores más de lo que pierden productores y Estado', 'Pierde el país en su conjunto', 'Suben las importaciones y los precios'], a: 1, e: 'Se recuperan b + d.', f: 'Elaborado', k: 'caso' },
],

ejercicios: [
{ id: 'w7x1', t: 'Arancel en un país pequeño', f: 'Caso resuelto 5 (otra universidad)',
  enun: `<p>Demanda: Q<sub>d</sub> = 100 − 4P. Oferta: Q<sub>s</sub> = 3P. El país es pequeño y el precio mundial es <b>10</b>. Se impone un arancel <b>ad valorem del 20 %</b>.</p>${FIG}`,
  pasos: [
    { tipo: 'tabla', c: 'Antes y después del arancel', cab: ['', 'Precio', 'Demanda', 'Oferta', 'Importaciones'], pedir0: true, tol: 0.01,
      fx: ['', 'P<sub>w</sub> · (1 + t)', '100 − 4P', '3P', 'D − S'],
      filas: [['Libre comercio', 10, 60, 30, 30], ['Con arancel', 12, 52, 36, 16]],
      e: 'P = 10 × 1,2 = 12. Las importaciones caen de 30 a 16.' },
    { tipo: 'casillas', c: 'Efectos sobre el bienestar', campos: [{ l: 'ΔEC', v: -112, fx: '−2 × (60 + 52)/2' }, { l: 'ΔEP (área a)', v: 66, fx: '2 × (30 + 36)/2' }, { l: 'Recaudación (área c)', v: 32, fx: '2 × 16' }],
      sol: ['Consumidores −112; productores +66; Estado +32.'] },
    { tipo: 'casillas', c: 'Pérdida irrecuperable', campos: [{ l: 'Área b (producción)', v: 6, fx: '½ × 2 × (36 − 30)' }, { l: 'Área d (consumo)', v: 8, fx: '½ × 2 × (60 − 52)' }, { l: 'Bienestar nacional', v: -14, fx: '−112 + 66 + 32' }],
      sol: ['−14 = −(6 + 8). En un país pequeño el arancel siempre reduce el bienestar.'] },
    { tipo: 'cadena', c: 'Cadena de efectos', q: 'Ordena los efectos del arancel.', sol: ['Se impone el arancel', 'Sube el precio interno', 'Los productores nacionales producen más y los consumidores compran menos', 'Caen las importaciones', 'El Estado recauda y aparecen pérdidas de eficiencia'], extra: ['Baja el precio mundial'], e: 'La bajada del precio mundial solo ocurre en un país grande.' },
  ] },
{ id: 'w7x2', t: 'Cuota y arancel equivalente', f: 'Examen (foto), pregunta 19',
  enun: `<p>Demanda: D = 30 − 2P. Oferta: O = 15 + 3P. Precio mundial: <b>1,5</b>. El Gobierno fija una cuota de importación de <b>5</b> unidades.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Libre comercio', campos: [{ l: 'Demanda', v: 27, fx: '30 − 2 × 1,5' }, { l: 'Oferta', v: 19.5, fx: '15 + 3 × 1,5' }, { l: 'Importaciones', v: 7.5, fx: '27 − 19,5' }],
      sol: ['Sin restricciones se importan 7,5 unidades; la cuota de 5 es restrictiva.'] },
    { tipo: 'casillas', c: 'Con la cuota', campos: [{ l: 'Precio interno', v: 2, fx: '30 − 2P − 15 − 3P = 5' }, { l: 'Arancel equivalente', v: 0.5, fx: '2 − 1,5' }, { l: 'Rentas de la cuota', v: 2.5, fx: '0,5 × 5' }],
      sol: ['15 − 5P = 5 → <b>P = 2</b>. Un arancel de 0,5 por unidad tendría el mismo efecto.'] },
    { tipo: 'casillas', c: 'Pérdida irrecuperable', campos: [{ l: 'Distorsión en la producción', v: 0.375, fx: '½ × 0,5 × (21 − 19,5)' }, { l: 'Distorsión en el consumo', v: 0.25, fx: '½ × 0,5 × (27 − 26)' }, { l: 'Pérdida total', v: 0.625, fx: '0,375 + 0,25' }],
      sol: ['Con P = 2: D = 26 y O = 21. Pérdida irrecuperable = <b>0,625</b>.'] },
    { tipo: 'eleccion', c: 'Rentas', q: 'Si la cuota se convierte en una restricción voluntaria a las exportaciones, ¿cuánto pierde el país importador?', o: ['0,625', '2,5', '3,125', '0'], a: 2, e: 'Pierde también las rentas (2,5), que van a los exportadores extranjeros: 0,625 + 2,5 = 3,125.' },
  ] },
{ id: 'w7x3', t: 'Arancel en un país grande', f: 'Elaborado (modelo de país grande)',
  enun: `<p>País nacional: D = 100 − 20P; S = 20 + 20P. Extranjero: D* = 80 − 20P*; S* = 40 + 20P*. El país nacional impone un arancel específico de <b>0,5</b> por unidad.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Libre comercio', q: 'Iguala la demanda de importaciones (D − S) con la oferta de exportaciones (S* − D*).', campos: [{ l: 'Precio mundial', v: 1.5, fx: '80 − 40P = −40 + 40P' }, { l: 'Importaciones', v: 20, fx: '80 − 40 × 1,5' }],
      sol: ['D − S = 80 − 40P; S* − D* = −40 + 40P* → <b>P = 1,5</b> y <b>M = 20</b>.'] },
    { tipo: 'casillas', c: 'Con el arancel', q: 'P = P* + 0,5.', campos: [{ l: 'P* (precio mundial)', v: 1.25, fx: '80 − 40(P* + 0,5) = −40 + 40P*' }, { l: 'P (precio interno)', v: 1.75, fx: 'P* + 0,5' }, { l: 'Importaciones', v: 10, fx: '−40 + 40 × 1,25' }],
      sol: ['El precio interno sube solo 0,25 y el mundial baja 0,25: la carga del arancel se reparte.'] },
    { tipo: 'casillas', c: 'Bienestar del país nacional', campos: [{ l: 'ΔEC', v: -16.875, fx: '−0,25 × (70 + 65)/2' }, { l: 'ΔEP', v: 13.125, fx: '0,25 × (50 + 55)/2' }, { l: 'Recaudación', v: 5, fx: '0,5 × 10' }, { l: 'Efecto neto', v: 1.25, fx: 'ΔEC + ΔEP + recaudación' }],
      sol: ['Con P = 1,75: D = 65 y S = 55 (antes 70 y 50).'] },
    { tipo: 'casillas', c: 'Descomposición', campos: [{ l: 'e (relación de intercambio)', v: 2.5, fx: '(1,5 − 1,25) × 10' }, { l: 'b + d', v: 1.25, fx: '½·0,25·5 + ½·0,25·5' }],
      sol: ['Neto = e − (b + d) = 2,5 − 1,25 = <b>+1,25</b>. El país grande gana porque la ganancia de la relación de intercambio supera las distorsiones; el extranjero pierde.'] },
  ] },
{ id: 'w7x4', t: 'Protección efectiva', f: 'Examen (foto), pregunta 20',
  enun: `<p>Un automóvil se vende en el mercado mundial a <b>10.000 €</b>; sus piezas importadas cuestan <b>1.500 €</b>. El arancel del automóvil es del <b>45 %</b> y el de las piezas, del <b>20 %</b>.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Valor añadido', campos: [{ l: 'a (peso de los insumos)', v: 0.15, fx: '1.500/10.000' }, { l: 'VA en libre comercio', v: 8500, fx: '10.000 − 1.500' }, { l: 'VA con aranceles', v: 12700, fx: '10.000·1,45 − 1.500·1,20' }],
      sol: ['Con aranceles el coche se vende a 14.500 y las piezas cuestan 1.800.'] },
    { tipo: 'casillas', c: 'Tasa de protección efectiva', campos: [{ l: 'TPE (en tanto por uno)', v: 0.4941, fx: '(0,45 − 0,15·0,20)/(1 − 0,15)', tol: 0.001 }],
      sol: ['(12.700 − 8.500)/8.500 = 0,4941 = (0,45 − 0,03)/0,85. La protección efectiva (49,4 %) es mayor que la nominal (45 %).'] },
    { tipo: 'eleccion', c: '¿Qué pasa si…?', q: 'Si se eliminara el arancel de las piezas (t<sub>i</sub> = 0), la TPE sería:', o: ['45 %', '52,9 %', '38,2 %', '0 %'], a: 1, e: '0,45/0,85 = 0,529.' },
  ] },
{ id: 'w7x5', t: 'Guerra comercial', f: 'Elaborado (exámenes)',
  enun: `<p>Ganancias (A, B):</p><div class="tw"><table><thead><tr><th></th><th>B libre comercio</th><th>B protege</th></tr></thead><tbody><tr><td>A libre comercio</td><td>10, 10</td><td>−10, 20</td></tr><tr><td>A protege</td><td>20, −10</td><td>−5, −5</td></tr></tbody></table></div>`,
  pasos: [
    { tipo: 'eleccion', c: 'Estrategia de A', q: 'Si B elige libre comercio, ¿qué le conviene a A? ¿Y si B protege?', o: ['Libre comercio en los dos casos', 'Proteger en los dos casos: es su estrategia dominante', 'Hacer lo mismo que B', 'Lo contrario que B'], a: 1, e: 'Si B libre: 20 &gt; 10. Si B protege: −5 &gt; −10.' },
    { tipo: 'eleccion', c: 'Equilibrio', q: '¿Cuál es el equilibrio de Nash?', o: ['(Libre, libre)', '(Protege, protege)', '(Libre, protege)', 'No hay equilibrio'], a: 1, e: '−5, −5: peor para los dos que (10, 10).' },
    { tipo: 'eleccion', c: 'Solución', q: '¿Cómo pueden alcanzar el resultado (10, 10)?', o: ['Con un acuerdo vinculante de libre comercio, como los de la OMC', 'Subiendo aranceles', 'Con devaluaciones competitivas', 'No es posible'], a: 0, e: '' },
  ] },
],
});
})();

/* Baraja con semilla fija las opciones que no dependen de su posición */
(() => {
  const POS = /anterior|respuestas|^todas|^ninguna|^los dos|^ambas|^ninguno$/i;
  let s = 20261220;
  const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const mix = q => {
    if (q.o.some(o => POS.test(o.replace(/<[^>]+>/g, '').trim()))) return;
    const idx = q.o.map((_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    q.o = idx.map(i => q.o[i]); q.a = idx.indexOf(q.a);
  };
  for (const t of EM.temas) {
    t.test.forEach(mix);
    t.ejercicios.forEach(e => e.pasos.forEach(p => { if (p.tipo === 'eleccion') mix(p); }));
  }
})();
