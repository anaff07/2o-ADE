(() => {
EM.temas.push({
n: 2, id: 'w2', listo: true, tex: 'tinta', tol: 0.01,
titulo: 'Medir la economía mundial: PIB, desarrollo y desigualdad',
sub: 'Circuito económico, PIB (flujo) y sus limitaciones como medida de bienestar, PPA e índice Big Mac, tasa de crecimiento acumulada e índice simple, precios corrientes y constantes, curva de Lorenz e índice de Gini, IDH',
vars: ['Vt', 'V0', 'EV', 'EE', 'ER', 'IDH'],

explicacion: [
{ t: '1. Introducción: por qué medir', html: `
<ul>
<li>Interesa medir el <b>bienestar</b> y el <b>nivel económico</b>: hay que seguir los agregados económicos.</li>
<li>La economía es un <b>sistema de relaciones sociales</b> de producción, distribución y consumo, y necesita un <b>sistema de información</b> fiable y ordenado.</li>
<li>Sin metodologías comunes no se pueden comparar países: hay <b>metodologías armonizadas</b> internacionalmente (<b>Naciones Unidas</b>, <b>SEC 2010</b> en Europa).</li>
<li>Problema: las variables económicas <b>cambian con el tiempo</b> (precios y valores de las monedas distintos).</li>
</ul>` },
{ t: '2. El circuito económico', html: `
<p><b>Economía cerrada</b>: transacciones reales en <b>dos mercados</b> (bienes y servicios, y factores) entre <b>tres sectores</b>: hogares (unidades de consumo), empresas (unidades de producción) y administraciones públicas (unidades mixtas). La renta se puede aproximar en cualquier punto del circuito: por la <b>producción</b> de las empresas, por el <b>gasto</b> de los hogares o por las <b>rentas</b> que reciben hogares y AA. PP.</p>
<p><b>Economía abierta</b>: además hay <b>exportaciones e importaciones</b>, cobros por servicios de factores nacionales (L, K) en el exterior, pagos a factores extranjeros en el país y <b>transferencias</b> sin contrapartida.</p>` },
{ t: '3. El PIB y sus limitaciones', html: `
<p>El <b>PIB</b> es el <b>valor de los bienes y servicios finales producidos en un territorio durante un periodo</b>. Mide la capacidad productiva de una economía.</p>
<ul><li>Es una variable <b>flujo</b> (valor realizado a lo largo de un periodo, como las exportaciones), no <b>stock</b> (valor acumulado en un momento, como la deuda o la población).</li>
<li>Por eso <b>no mide la riqueza</b> ni el patrimonio neto: mide la capacidad de <b>generar renta</b>.</li></ul>
<p><b>PIB frente a bienestar</b>: problemas de cálculo del PIB:</p>
<ul>
<li>Al ser flujo, suma la <b>explotación de recursos naturales</b> sin restar su agotamiento.</li>
<li>No distingue el <b>fin de la producción</b> (por ejemplo, armamento).</li>
<li>No cuenta las <b>actividades fuera del mercado</b> (trabajo doméstico, voluntariado).</li>
<li>No puede valorar bien el <b>sector informal</b>, muy grande en los países en desarrollo.</li>
<li>El PIB per cápita es una <b>media</b>: no dice nada de la <b>distribución</b>.</li>
</ul>
<p><b>Índice Big Mac</b> (The Economist): compara el precio de una hamburguesa en distintos países para ver si los tipos de cambio son «correctos». Se basa en la teoría de la <b>paridad del poder adquisitivo (PPA)</b>:</p>
<p style="font-family:var(--mono)">tipo de cambio implícito (PPA) = precio local / precio en EE. UU.<br>sobre(infra)valoración = (tipo implícito / tipo de mercado − 1) × 100</p>
<p>Si el tipo implícito es menor que el de mercado (en unidades de moneda local por dólar), la moneda local está <b>infravalorada</b>.</p>` },
{ t: '4. Comparaciones en el tiempo', html: `
<p>Las variables cambian con el tiempo; hay que detectar tendencias e interpretar su evolución.</p>
<p style="font-family:var(--mono)"><b>Tasa de crecimiento acumulada</b>: TC<sub>0-t</sub> = (V<sub>t</sub> − V<sub>0</sub>)/V<sub>0</sub> × 100 = (V<sub>t</sub>/V<sub>0</sub> − 1) × 100</p>
<p style="font-family:var(--mono)"><b>Índice simple</b>: IS<sub>t</sub> = V<sub>t</sub>/V<sub>0</sub> × 100</p>
<p>El índice simple permite ver con facilidad la evolución de una variable (base 100 en el año 0).</p>
<p><b>Precios corrientes (nominales)</b>: los de cada momento. <b>Precios constantes (reales)</b>: los de un año base. Si suben los precios, una variable nominal crece en apariencia aunque no crezca en términos reales:</p>
<p style="font-family:var(--mono)">Valor real = valor nominal / índice de precios × 100</p>
<p>Otras herramientas (del banco de casos): <b>tasa media anual</b> (V<sub>t</sub>/V<sub>0</sub>)<sup>1/t</sup> − 1 y <b>regla del 70</b>: años para duplicar ≈ 70 / tasa de crecimiento (%).</p>` },
{ t: '5. Distribución de la renta: Lorenz y Gini', html: `
<p>El PIB per cápita no informa de la <b>distribución</b>. Para eso:</p>
<ul>
<li><b>Curva de Lorenz</b>: eje X, % acumulado de la población (ordenada de más pobre a más rica); eje Y, % acumulado de la renta. La diagonal es la <b>línea de equidistribución</b>.</li>
<li><b>Índice de Gini</b>: relación entre el área entre la curva de Lorenz y la diagonal, y el triángulo bajo la diagonal. Va de <b>0</b> (igualdad perfecta) a <b>1</b> (un solo individuo lo tiene todo).</li>
</ul>
<p style="font-family:var(--mono)">Gini = 1 − 2 × (área bajo la curva de Lorenz)<br>con quintiles: área = Σ 0,2 × (L<sub>k−1</sub> + L<sub>k</sub>)/2</p>
<p><b>Cuanto más alejada de la diagonal está la curva de Lorenz, mayor desigualdad y mayor Gini.</b></p>` },
{ t: '6. El índice de desarrollo humano (IDH)', html: `
<p>Lo elabora el <b>PNUD</b> (Programa de las Naciones Unidas para el Desarrollo), <b>no</b> el Banco Mundial. Combina tres dimensiones:</p>
<div class="tw"><table><thead><tr><th>Dimensión</th><th>Indicador</th><th>Mínimo</th><th>Máximo</th></tr></thead><tbody>
<tr><td>Salud</td><td>Esperanza de vida al nacer</td><td>20</td><td>85</td></tr>
<tr><td rowspan="2">Educación</td><td>Años esperados de escolarización</td><td>0</td><td>18</td></tr>
<tr><td>Años medios de escolarización</td><td>0</td><td>15</td></tr>
<tr><td>Recursos</td><td>RNB per cápita en PPA (en logaritmos)</td><td>100</td><td>75.000</td></tr></tbody></table></div>
<p>Pasos: <b>normalizar</b> cada dimensión entre 0 y 1 → <b>agregar</b> con la media geométrica.</p>
<p style="font-family:var(--mono)">Índice = (valor − mínimo)/(máximo − mínimo)<br>Educación = (años esperados/18 + años medios/15)/2<br>Renta = [ln(renta) − ln(100)]/[ln(75.000) − ln(100)]<br><b>IDH = (I<sub>salud</sub> · I<sub>educación</sub> · I<sub>renta</sub>)<sup>1/3</sup></b></p>
<p>El logaritmo recoge la <b>utilidad marginal decreciente</b> de la renta; la media geométrica impide que una dimensión muy buena compense del todo otra muy mala. El IDH no recoge la desigualdad ni la sostenibilidad.</p>
<p><b>Ejemplo de clase (Georgia)</b>: esperanza de vida 75, años medios 12,2, años esperados 13,9 y RNB en PPA 8.856 $ → IDH ≈ <b>0,769</b> (lo tienes resuelto en la práctica).</p>
<p>También se usa el <b>Better Life Index</b> de la OCDE.</p>` },
],

esquema: {
intro: `<p>Este tema tiene los cálculos que más caen: tasas e índices, Gini y el IDH. Aprende las fórmulas y el orden de los pasos.</p>`,
registros: ['Tasa de crecimiento acumulada', 'Índice simple', 'Precios constantes', 'Curva de Lorenz y Gini', 'IDH', 'Índice Big Mac'],
casos: [
{ k: 'A', t: 'Tasas e índices',
  mapa: `<div class="mgrid"><div><div class="eq"><span class="box">TC = (Vt/V0 − 1) × 100</span></div><div class="sm">crecimiento acumulado entre 0 y t</div></div><div><div class="eq"><span class="box">IS = Vt/V0 × 100</span></div><div class="sm">base 100 en el año 0</div></div></div>
<div class="eq">real = nominal / índice de precios × 100 · años para duplicar ≈ 70 / tasa</div>`,
  formulas: [['Tasa acumulada', '(Vt − V0)/V0 × 100'], ['Índice simple', 'Vt/V0 × 100'], ['Valor real', 'nominal / IP × 100'], ['Regla del 70', '70 / tasa (%)']] },
{ k: 'B', t: 'Lorenz y Gini',
  pasos: ['Ordena la población de más pobre a más rica.', 'Acumula los % de población (X) y de renta (Y).', 'Área bajo Lorenz = Σ ancho × (Y anterior + Y actual)/2.', 'Gini = 1 − 2 × área.'],
  mapa: `<div class="chain"><span class="nd">% renta por quintil</span><span class="ar">acumular</span><span class="nd">Lorenz</span><span class="ar">trapecios</span><span class="nd">área</span><span class="ar">1 − 2·área</span><span class="nd k">Gini</span></div>` },
{ k: 'C', t: 'IDH',
  pasos: ['Salud = (EV − 20)/65.', 'Educación = (años esperados/18 + años medios/15)/2.', 'Renta = (ln RNB − ln 100)/(ln 75.000 − ln 100).', 'IDH = raíz cúbica del producto (media geométrica).'],
  mapa: `<div class="chain"><span class="nd">EV, años, RNB</span><span class="ar">normalizar</span><span class="nd">3 índices 0-1</span><span class="ar">media geométrica</span><span class="nd k">IDH</span></div>`,
  formulas: [['Salud', '(EV − 20)/(85 − 20)'], ['Educación', '(AE/18 + AM/15)/2'], ['Renta', '(ln Y − ln 100)/(ln 75000 − ln 100)'], ['IDH', '(IS · IE · IR)^(1/3)']] },
{ k: 'D', t: 'Big Mac y PPA',
  mapa: `<div class="eq"><span class="box">tipo PPA = precio local / precio EE. UU.</span> <span class="nt">si tipo PPA &lt; tipo de mercado → moneda local infravalorada</span></div>` },
],
claves: ['El PIB es un flujo: no mide la riqueza.', 'El PIB no recoge actividades fuera del mercado ni el sector informal, ni la distribución.', 'Gini 0 = igualdad perfecta; más lejos de la diagonal = más desigualdad.', 'El IDH lo calcula el PNUD con la media geométrica y la renta en logaritmos.'],
},

test: [
{ q: 'El Índice de Desarrollo Humano (IDH):', o: ['Es un indicador elaborado por el Banco Mundial', 'Es un índice que nos permite conocer el nivel de desarrollo de los países', 'Su valor se compone únicamente de indicadores de tipo económico', 'Todas las respuestas anteriores son correctas'], a: 1, e: 'Lo elabora el PNUD y combina salud, educación e ingresos.', f: 'Examen (foto), pregunta 6', k: 'teoria' },
{ q: 'El índice de desarrollo humano se obtiene agregando sus tres dimensiones mediante:', o: ['Una media aritmética simple', 'Una media geométrica', 'Una media armónica ponderada', 'La suma de los valores de las dimensiones'], a: 1, e: 'La media geométrica impide que una dimensión compense del todo a otra.', f: 'Banco de test (otra universidad)', k: 'teoria' },
{ q: 'El PIB:', o: ['Es una variable stock que mide la riqueza de un país', 'Es una variable flujo que mide la capacidad de generar renta', 'Incluye las actividades domésticas no remuneradas', 'Mide correctamente la distribución de la renta'], a: 1, e: 'Mide el valor de los bienes y servicios finales producidos en un periodo.', f: 'Diapositivas Topic 2', k: 'teoria' },
{ q: 'Señale la opción INCORRECTA sobre las limitaciones del PIB como medida de bienestar:', o: ['No tiene en cuenta el agotamiento de los recursos naturales', 'No distingue la finalidad de la producción, como el armamento', 'Valora con precisión el sector informal de los países en desarrollo', 'El PIB per cápita es una media que no representa la distribución'], a: 2, e: 'El sector informal no se puede valorar bien.', f: 'Diapositivas Topic 2', k: 'teoria' },
{ q: 'El índice Big Mac:', o: ['Lo elabora el FMI', 'Se basa en la teoría de la paridad del poder adquisitivo y sirve para ver si el valor de las monedas es correcto', 'Mide la desigualdad', 'Mide la productividad de las cadenas de comida rápida'], a: 1, e: 'Lo creó The Economist.', f: 'Diapositivas Topic 2', k: 'teoria' },
{ q: 'Un Big Mac cuesta 5,00 $ en EE. UU. y 4,00 € en la zona euro, y el tipo de cambio de mercado es 0,92 € por dólar. Según el índice:', o: ['El euro está infravalorado un 13 %', 'El euro está sobrevalorado un 13 %', 'El tipo PPA es 1,25 € por dólar', 'El euro está en su valor de PPA'], a: 0, e: 'Tipo PPA = 4/5 = 0,80 €/$. Como 0,80 < 0,92, con menos euros se compra lo mismo: el euro está infravalorado (0,80/0,92 − 1 = −13 %).', f: 'Elaborado', k: 'calculo' },
{ q: 'El índice de Gini toma el valor cero cuando:', o: ['Una sola persona percibe toda la renta', 'La distribución de la renta es perfectamente igualitaria', 'La pobreza absoluta ha desaparecido', 'El PIB per cápita es igual a la media mundial'], a: 1, e: '', f: 'Banco de test (otra universidad)', k: 'teoria' },
{ q: 'Una curva de Lorenz más alejada de la línea de equidistribución indica:', o: ['Menor desigualdad', 'Mayor renta por habitante', 'Mayor desigualdad y mayor índice de Gini', 'Menor tasa de pobreza'], a: 2, e: '', f: 'Diapositivas Topic 2', k: 'teoria' },
{ q: 'En la curva de Lorenz:', o: ['El eje X es el % acumulado de renta y el eje Y el % acumulado de población', 'El eje X es el % acumulado de población y el eje Y el % acumulado de renta', 'Los dos ejes miden la renta per cápita', 'El eje Y mide el tipo de interés'], a: 1, e: '', f: 'Diapositivas Topic 2', k: 'teoria' },
{ q: 'El PIB de India pasa de 1.676 (2010) a 2.104 (2015). La tasa de crecimiento acumulada es:', o: ['25,5 %', '4,3 %', '125,5 %', '20,3 %'], a: 0, e: '(2.104/1.676 − 1) × 100 = 25,54 %.', f: 'Elaborado (como el ejercicio de India de clase)', k: 'calculo' },
{ q: 'Con 2010 como base, una variable vale 80 en 2010 y 92 en 2014. Su índice simple en 2014 es:', o: ['15', '115', '87', '1,15'], a: 1, e: '92/80 × 100 = 115.', f: 'Elaborado', k: 'calculo' },
{ q: 'Con una tasa de crecimiento del 7 %, la regla del 70 indica que la renta se duplica en:', o: ['7 años', '20 años', '49 años', '10 años'], a: 3, e: '70/7 = 10 años.', f: 'Banco de test (otra universidad)', k: 'calculo' },
{ q: 'Un país con esperanza de vida de 72,5 años tiene un índice de salud de:', o: ['0,808', '0,853', '0,725', '0,900'], a: 0, e: '(72,5 − 20)/(85 − 20) = 52,5/65 = 0,808.', f: 'Elaborado', k: 'calculo' },
{ q: 'Si los índices de un país son salud 0,9, educación 0,8 y renta 0,7, su IDH es aproximadamente:', o: ['0,800', '0,796', '2,400', '0,504'], a: 1, e: '(0,9 · 0,8 · 0,7)^(1/3) = 0,504^(1/3) = 0,796. La media aritmética daría 0,800.', f: 'Elaborado', k: 'calculo' },
{ q: 'Una variable a precios corrientes:', o: ['Está expresada con los precios de un año base', 'Está expresada con los precios de cada momento y puede crecer solo por el aumento de los precios', 'Ya está deflactada', 'Mide cantidades físicas'], a: 1, e: 'Crecimiento aparente: hay que pasarla a precios constantes.', f: 'Diapositivas Topic 2', k: 'teoria' },
{ q: 'El uso del logaritmo en la dimensión de renta del IDH refleja:', o: ['La utilidad marginal decreciente de la renta', 'Que la renta crece exponencialmente', 'Que se mide en PPA', 'La inflación'], a: 0, e: '', f: 'Banco de casos (otra universidad)', k: 'teoria' },
{ q: 'Si el PIB nominal de un país crece un 5 % y los precios un 3 %, el PIB real crece aproximadamente:', o: ['8 %', '2 %', '5 %', '1,67 %'], a: 1, e: 'Exacto: 1,05/1,03 − 1 = 1,94 %.', f: 'Elaborado', k: 'caso' },
{ q: 'Si la esperanza de vida de un país sube y su renta y educación no cambian, su IDH:', o: ['Baja', 'Sube', 'No cambia', 'Depende del índice de Gini'], a: 1, e: 'Sube el índice de salud y, con él, la media geométrica.', f: 'Elaborado', k: 'caso' },
{ q: 'Si se redistribuye renta del 20 % más rico al 20 % más pobre, la curva de Lorenz:', o: ['Se aleja de la diagonal y el Gini sube', 'Se acerca a la diagonal y el Gini baja', 'No cambia', 'Se convierte en la diagonal'], a: 1, e: '', f: 'Elaborado', k: 'caso' },
{ q: 'Si una Big Mac cuesta 5 $ en EE. UU. y 4 € en la zona euro, y el tipo de cambio es 1 € = 1,10 $, según el índice Big Mac el euro está:', o: ['Sobrevalorado', 'Infravalorado', 'En paridad', 'No se puede saber'], a: 1, e: 'Tipo implícito 5/4 = 1,25 $/€ > 1,10: el euro vale menos de lo que indica la PPA.', f: 'Elaborado (Big Mac Index)', k: 'caso' },
],

ejercicios: [
{ id: 'w2x1', t: 'IDH de Georgia (ejemplo de clase)', f: 'Diapositivas Topic 2 · Exercise',
  enun: `<p>Georgia: esperanza de vida <b>75 años</b>, años medios de educación <b>12,2</b>, años esperados de educación <b>13,9</b>, RNB per cápita en PPA <b>8.856 $</b>.</p><p>Mínimos y máximos: esperanza de vida 20-85; años esperados 0-18; años medios 0-15; renta 100-75.000 (en logaritmos).</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Normalizar las tres dimensiones', campos: [{ l: 'Índice de salud', v: 0.8462, fx: '(EV − 20)/(85 − 20)', tol: 0.001 }, { l: 'Índice de años esperados', v: 0.7722, fx: 'AE/18', tol: 0.001 }, { l: 'Índice de años medios', v: 0.8133, fx: 'AM/15', tol: 0.001 }, { l: 'Índice de educación', v: 0.7928, fx: 'media de los dos anteriores', tol: 0.001 }, { l: 'Índice de renta', v: 0.6773, fx: '(ln 8.856 − ln 100)/(ln 75.000 − ln 100)', tol: 0.001 }],
      sol: ['Salud: (75 − 20)/65 = 55/65 = <b>0,8462</b>.', 'Años esperados: 13,9/18 = <b>0,7722</b>; años medios: 12,2/15 = <b>0,8133</b>; educación = (0,7722 + 0,8133)/2 = <b>0,7928</b>.', 'Renta: (9,0889 − 4,6052)/(11,2252 − 4,6052) = 4,4837/6,6201 = <b>0,6773</b>.'] },
    { tipo: 'casillas', c: 'Agregar', campos: [{ l: 'IDH', v: 0.7688, fx: '(I salud · I educación · I renta)^(1/3)', tol: 0.001 }],
      sol: ['IDH = (0,8462 · 0,7928 · 0,6773)<sup>1/3</sup> = 0,4544<sup>1/3</sup> = <b>0,769</b>.', 'La dimensión más baja es la renta: es la que más tira del IDH hacia abajo.'] },
    { tipo: 'eleccion', c: 'Por qué la media geométrica', q: 'Si se usara la media aritmética, el IDH de Georgia sería…', o: ['Algo mayor (0,772), porque la aritmética deja que la salud compense la renta baja', 'Exactamente igual', 'Menor', 'Mayor que 1'], a: 0, e: '(0,8462 + 0,7928 + 0,6773)/3 = 0,772. La media geométrica penaliza los desequilibrios entre dimensiones.' },
  ] },
{ id: 'w2x2', t: 'IDH de dos países', f: 'Banco de casos resueltos (otra universidad) · Caso 3',
  enun: `<p>País X: esperanza de vida 80, años esperados 16, años medios 10, renta 30.000 $. País Y: 65, 11, 6 y 5.000 $.</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Índices de cada dimensión e IDH', cab: ['País', 'Salud', 'Educación', 'Renta', 'IDH'], pedir0: true, tol: 0.002,
      fx: ['', '(EV − 20)/65', '(AE/18 + AM/15)/2', '(ln Y − ln 100)/6,6201', 'media geométrica'],
      filas: [['País X', 0.9231, 0.7778, 0.8616, 0.852], ['País Y', 0.6923, 0.5056, 0.5909, 0.591]], e: 'X: (0,9231 · 0,7778 · 0,8616)^(1/3) = 0,852. Y: (0,6923 · 0,5056 · 0,5909)^(1/3) = 0,591.' },
  ] },
{ id: 'w2x3', t: 'Curva de Lorenz e índice de Gini', f: 'Banco de casos resueltos (otra universidad) · Caso 4',
  enun: `<p>Los cinco quintiles de la población, de más pobre a más rico, reciben el <b>5 %, 10 %, 15 %, 25 % y 45 %</b> de la renta.</p>`,
  pasos: [
    { tipo: 'tabla', c: 'Puntos de la curva de Lorenz y área', cab: ['Quintil', '% población acumulada', '% renta acumulada', 'Área del trapecio'], pedir0: true, tol: 0.001,
      fx: ['', '20 % por quintil', 'suma de % de renta', '0,2 × (L anterior + L)/2'],
      filas: [['1.º', 0.2, 0.05, 0.005], ['2.º', 0.4, 0.15, 0.02], ['3.º', 0.6, 0.3, 0.045], ['4.º', 0.8, 0.55, 0.085], ['5.º', 1, 1, 0.155]], e: 'Área total = 0,005 + 0,02 + 0,045 + 0,085 + 0,155 = 0,31.' },
    { tipo: 'casillas', c: 'Índice de Gini', campos: [{ l: 'Área bajo la curva de Lorenz', v: 0.31, fx: 'suma de los trapecios' }, { l: 'Gini', v: 0.38, fx: '1 − 2 × área' }, { l: 'Ratio quintil superior / inferior', v: 9, fx: '45/5' }],
      sol: ['Área = <b>0,31</b>; Gini = 1 − 2 · 0,31 = <b>0,38</b>.', 'Con quintiles el Gini se subestima un poco: ignora la desigualdad dentro de cada quintil.', 'Ratio 45/5 = <b>9</b>.'] },
    { tipo: 'eleccion', c: 'Comparación', q: 'Otro país tiene quintiles 4 %, 8 %, 14 %, 22 % y 52 % (Gini 0,44). Respecto al primero:', o: ['Su curva de Lorenz está más alejada de la diagonal: más desigualdad', 'Tiene menos desigualdad', 'Tiene la misma desigualdad', 'No se puede comparar'], a: 0, e: 'Área = 0,28 → Gini = 1 − 0,56 = 0,44 > 0,38.' },
  ] },
{ id: 'w2x4', t: 'Tasas, índice simple y precios constantes', f: 'Elaborado (fórmulas del Topic 2)',
  enun: `<p>PIB nominal de un país (miles de millones) e índice de precios (base 2015 = 100):</p>
<div class="tw"><table><thead><tr><th>Año</th><th>PIB nominal</th><th>Índice de precios</th></tr></thead><tbody><tr><td>2015</td><td>1.000</td><td>100</td></tr><tr><td>2018</td><td>1.150</td><td>106</td></tr><tr><td>2020</td><td>1.090</td><td>108</td></tr><tr><td>2023</td><td>1.380</td><td>120</td></tr></tbody></table></div>`,
  pasos: [
    { tipo: 'tabla', c: 'Índice simple y PIB real', cab: ['Año', 'Índice simple PIB nominal (2015 = 100)', 'PIB real (precios 2015)', 'Índice simple PIB real'], pedir0: true, tol: 0.1,
      fx: ['', 'Vt/V0 × 100', 'nominal / IP × 100', 'real t / real 2015 × 100'],
      filas: [['2015', 100, 1000, 100], ['2018', 115, 1084.91, 108.49], ['2020', 109, 1009.26, 100.93], ['2023', 138, 1150, 115]] },
    { tipo: 'casillas', c: 'Tasas acumuladas 2015-2023', campos: [{ l: 'Crecimiento nominal acumulado (%)', v: 38, fx: '(1.380/1.000 − 1) × 100' }, { l: 'Crecimiento real acumulado (%)', v: 15, fx: '(1.150/1.000 − 1) × 100' }, { l: 'Tasa media anual real (%)', v: 1.76, fx: '[(1.150/1.000)^(1/8) − 1] × 100', tol: 0.02 }],
      sol: ['Nominal: <b>38 %</b>, pero buena parte es subida de precios (20 %).', 'Real: 1.380/1,20 = 1.150 → <b>15 %</b>.', 'Tasa media anual: 1,15<sup>1/8</sup> − 1 = <b>1,76 %</b>.'] },
  ] },
{ id: 'w2x5', t: 'Crecimiento y convergencia', f: 'Banco de casos resueltos (otra universidad) · Caso 2',
  enun: `<p>(a) Un país crece al 3,5 % anual. (b) El país P tiene una renta per cápita de 5.000 y crece al 6 %; el país R tiene 20.000 y crece al 2 %.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Tiempo de duplicación y de alcance', campos: [{ l: 'Años para duplicar (exacto)', v: 20.15, fx: 'ln 2 / ln 1,035', tol: 0.02 }, { l: 'Años para duplicar (regla del 70)', v: 20, fx: '70 / 3,5' }, { l: 'Años para que P alcance a R', v: 36.04, fx: 'ln 4 / ln(1,06/1,02)', tol: 0.05 }],
      sol: ['ln 2/ln 1,035 = 0,6931/0,0344 = <b>20,15</b> años; regla del 70: <b>20</b>.', '5.000 · 1,06<sup>t</sup> = 20.000 · 1,02<sup>t</sup> → (1,06/1,02)<sup>t</sup> = 4 → t = 1,3863/0,03847 = <b>36,04</b> años.', 'Es un supuesto fuerte: las tasas suelen moderarse al subir la renta (convergencia condicional, no incondicional).'] },
  ] },
],
});
})();
