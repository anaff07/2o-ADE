(() => {
EM.temas.push({
n: 1, id: 'w1', listo: true, tex: 'pluma', tol: 0.01,
titulo: 'Visión general de la economía mundial',
sub: 'Población, densidad y tasa de dependencia; reparto del PIB mundial y estructura productiva; logros sociales y pobreza; un mundo multipolar: emergentes, G7 y G20',
vars: [],

explicacion: [
{ t: '1. Un panorama global', html: `
<p>Cada país y cada región tiene características distintas, y eso genera un <b>contexto internacional muy variado</b>. El tema responde a cinco preguntas:</p>
<ol>
<li>¿Cómo se distribuye la <b>población</b> mundial sobre el planeta?</li>
<li>¿Qué <b>aportación</b> hace cada región al PIB mundial?</li>
<li>¿Qué <b>niveles de desarrollo</b> ha alcanzado cada una?</li>
<li>¿Qué grado de cobertura de las <b>necesidades sociales</b> se ha logrado en cada parte del mundo?</li>
<li>¿Dónde están los <b>centros más dinámicos</b> de la economía mundial?</li>
</ol>` },
{ t: '2. Población', html: `
<ul>
<li><b>Densidad de población</b> (habitantes por km²): indica cómo se reparte la población en el mundo. <b>No hay relación</b> entre la densidad de población y el nivel de desarrollo de las regiones.</li>
<li>La relación entre la <b>tasa de crecimiento de la población</b> y la <b>tasa de fecundidad</b> es <b>positiva</b>.</li>
<li><b>Tasa de dependencia</b>: peso de la población no activa sobre la población en edad de trabajar.
<p style="font-family:var(--mono)">Tasa de dependencia = (población &lt; 15 años + población ≥ 65 años) / población de 15 a 64 años × 100</p>
Los <b>países pobres</b> tienen tasas de dependencia <b>más altas</b> (muchos niños por la elevada fecundidad).</li>
<li>Hay <b>diferencias de dinámica demográfica</b> entre regiones: natalidad, fecundidad, crecimiento de la población.</li>
</ul>` },
{ t: '3. Distribución del producto', html: `
<ul>
<li><b>Norteamérica, la Unión Europea y Asia</b> concentran casi el <b>66 % del PIB mundial</b>. Están formadas por estados pequeños con economías muy abiertas, lo que estimula el comercio intrarregional.</li>
<li>Los países de <b>renta baja</b> reciben el <b>0,6 % del PIB</b> mundial siendo el <b>8 % de la población</b>; los <b>ricos</b>, el <b>63 % del PIB</b> con el <b>16 % de la población</b>.</li>
<li>Hay relación entre el <b>nivel de desarrollo</b> y la <b>estructura del PIB</b>:
<div class="tw"><table><thead><tr><th>Regiones</th><th>Sector dominante</th></tr></thead><tbody>
<tr><td>Pobres</td><td>Primario (agricultura)</td></tr>
<tr><td>Renta media</td><td>Industrial</td></tr>
<tr><td>Desarrolladas</td><td>Servicios y tecnología</td></tr></tbody></table></div></li>
<li>Las <b>tecnologías de la información y la comunicación</b> (TIC) son clave para la economía presente y futura.</li>
</ul>` },
{ t: '4. Logros sociales y pobreza', html: `
<p>Además de las diferencias económicas, hay <b>grandes desigualdades sociales</b> entre regiones:</p>
<ul>
<li><b>Esperanza de vida</b>: grandes diferencias entre regiones, que aumentan en la <b>mortalidad infantil</b> y la <b>mortalidad materna</b>.</li>
<li><b>Educación</b>: casi se ha logrado el acceso universal a la <b>primaria</b>, pero <b>no</b> a la <b>secundaria</b>. La <b>tasa neta de escolarización en secundaria</b> mide la integración de la población en ese nivel. Ha habido <b>grandes avances en igualdad de género</b> en el acceso a la educación.</li>
<li><b>Hambre</b>: la población desnutrida es un porcentaje mínimo en las regiones desarrolladas y bastante alto en las pobres.</li>
<li><b>Pobreza</b>: estado de vulnerabilidad de quien no tiene los medios para cubrir sus necesidades básicas. Umbral internacional de pobreza extrema: <b>1,90 $ al día</b> (actualizado a <b>3 $ al día</b>).</li>
</ul>
<div class="tw"><table><thead><tr><th>Año</th><th>Personas con menos de 1,90 $/día</th><th>% de la población mundial</th></tr></thead><tbody>
<tr><td>1990</td><td>1.908 millones</td><td>41 %</td></tr><tr><td>2008</td><td>1.289 millones</td><td>22 %</td></tr><tr><td>2013</td><td>767 millones</td><td>10 %</td></tr></tbody></table></div>
<p>La pobreza extrema se ha <b>reducido</b>, pero <b>persiste la desigualdad internacional</b>.</p>` },
{ t: '5. Un mundo más multipolar', html: `
<ul>
<li>Durante décadas hubo <b>convergencia</b> entre <b>Estados Unidos, la UE y Japón</b>. La URSS creció mucho y después su ritmo se frenó.</li>
<li><b>Tres cambios en los años 90</b> transformaron el sistema internacional:
<ol><li><b>Colapso de las economías socialistas</b>, que pasan a ser economías de mercado.</li>
<li><b>Estancamiento del crecimiento de Japón</b>.</li>
<li><b>Aparición de un grupo de economías dinámicas</b> (por ejemplo, China): los <b>mercados emergentes</b>, con más dinamismo, más inestabilidad y tasas de crecimiento altas.</li></ol></li>
<li><b>Consecuencia: un mundo multipolar</b>. EE. UU., la UE y Japón siguen siendo importantes, pero hay <b>nuevos centros</b>: Brasil, México, China, India, Indonesia, Turquía, Irán, Rusia y Sudáfrica.</li>
<li>EE. UU., UE y Japón pesan cerca del <b>58 %</b> del PIB mundial (<b>42 % en PPA</b>). Los emergentes aportarán el <b>57 %</b> (<b>67 % en PPA</b>) en 2030.</li>
<li><b>G5, G6, G7</b>: órganos de coordinación creados <b>fuera de Naciones Unidas</b>; su inconveniente es que excluían economías importantes y con proyección. El <b>G20</b> concentra hoy el <b>61 % de la población</b> y el <b>79 % del PIB</b> mundial.</li>
</ul>` },
],

esquema: {
intro: `<p>Un tema descriptivo: lo que cae son los <b>hechos</b> (qué regiones, qué porcentajes) y las <b>relaciones</b> (qué variables están relacionadas y cuáles no).</p>`,
registros: ['Población y dependencia', 'Reparto del PIB', 'Estructura productiva', 'Indicadores sociales', 'Mundo multipolar'],
casos: [
{ k: 'A', t: 'Relaciones que hay que saber',
  mapa: `<div class="mgrid"><div><div class="tt">Sí hay relación</div><div class="eq">crecimiento de la población ↔ fecundidad <span class="hl">positiva</span></div><div class="eq">desarrollo ↔ estructura del PIB</div><div class="eq">pobreza ↔ tasa de dependencia alta</div></div>
<div><div class="tt">No hay relación</div><div class="eq">densidad de población ↔ desarrollo</div></div></div>`,
  formulas: [['Tasa de dependencia', '(<15 + ≥65) / (15-64) × 100'], ['Densidad', 'habitantes / km²']] },
{ k: 'B', t: 'Cifras clave',
  mapa: `<div class="mgrid"><div><div class="eq">NA + UE + Asia ≈ <span class="hl">66 % del PIB</span></div><div class="eq">ricos: 16 % población, 63 % PIB</div><div class="eq">renta baja: 8 % población, 0,6 % PIB</div></div>
<div><div class="eq">EE. UU. + UE + Japón ≈ 58 % (42 % PPA)</div><div class="eq">emergentes 2030 ≈ 57 % (67 % PPA)</div><div class="eq">G20: 61 % población, 79 % PIB</div></div></div>` },
{ k: 'C', t: 'Pobreza extrema (< 1,90 $/día)',
  mapa: `<div class="chain"><span class="nd">1990 · 41 %</span><span class="ar">↓</span><span class="nd">2008 · 22 %</span><span class="ar">↓</span><span class="nd k">2013 · 10 %</span></div>` },
{ k: 'D', t: 'Años 90: tres cambios',
  pasos: ['Colapso de las economías socialistas (pasan a economías de mercado).', 'Estancamiento de Japón.', 'Emergen economías dinámicas (China): más crecimiento y más inestabilidad.', 'Resultado: un mundo multipolar con nuevos centros (BRICS, México, Indonesia, Turquía, Irán).'] },
],
claves: ['La densidad de población no tiene relación con el desarrollo.', 'Los países pobres tienen mayor tasa de dependencia.', 'Pobres: sector primario; renta media: industria; ricos: servicios.', 'La primaria es casi universal; la secundaria no.', 'El G20 reúne el 79 % del PIB mundial.'],
},

test: [
{ q: 'Señale la opción CORRECTA respecto a la población mundial:', o: ['Existe una relación directa entre la densidad de población y el nivel de desarrollo de las regiones', 'La relación entre la tasa de crecimiento de la población y la tasa de fecundidad es positiva', 'Los países pobres presentan tasas de dependencia más bajas', 'Todas las respuestas anteriores son correctas'], a: 1, e: 'No hay relación entre densidad y desarrollo, y los países pobres tienen tasas de dependencia más altas.', f: 'Diapositivas Unit 1', k: 'teoria' },
{ q: 'La tasa de dependencia es:', o: ['El peso de la población no activa sobre la población en edad de trabajar', 'El porcentaje de parados sobre la población activa', 'El número de habitantes por km²', 'El peso de las importaciones sobre el PIB'], a: 0, e: 'Es mayor en los países pobres.', f: 'Diapositivas Unit 1', k: 'teoria' },
{ q: 'Norteamérica, la Unión Europea y Asia concentran aproximadamente:', o: ['El 25 % del PIB mundial', 'El 45 % del PIB mundial', 'El 66 % del PIB mundial', 'El 90 % del PIB mundial'], a: 2, e: 'Casi dos tercios del PIB mundial.', f: 'Diapositivas Unit 1', k: 'teoria' },
{ q: 'En relación con la estructura productiva y el nivel de desarrollo:', o: ['Las regiones pobres se especializan en servicios', 'Las regiones de renta media se especializan en el sector industrial', 'Las regiones desarrolladas se especializan en el sector agrícola', 'No existe relación entre desarrollo y estructura del PIB'], a: 1, e: 'Pobres: primario; renta media: industria; desarrolladas: servicios y tecnología.', f: 'Diapositivas Unit 1', k: 'teoria' },
{ q: 'Señale la opción INCORRECTA sobre los logros sociales:', o: ['Se está cerca del acceso universal a la educación primaria', 'Se ha logrado el acceso universal a la educación secundaria', 'Ha habido grandes avances en igualdad de género en el acceso a la educación', 'Las diferencias de esperanza de vida aumentan en la mortalidad infantil y materna'], a: 1, e: 'El acceso universal NO se cumple en secundaria.', f: 'Diapositivas Unit 1', k: 'teoria' },
{ q: 'El porcentaje de la población mundial que vivía con menos de 1,90 $ al día pasó…', o: ['Del 41 % en 1990 al 10 % en 2013', 'Del 22 % en 1990 al 41 % en 2013', 'Del 10 % en 1990 al 22 % en 2013', 'Se mantuvo estable en torno al 40 %'], a: 0, e: '1.908 millones (41 %) en 1990, 1.289 millones (22 %) en 2008 y 767 millones (10 %) en 2013.', f: 'Diapositivas Unit 1', k: 'teoria' },
{ q: 'Entre los cambios que alteraron el sistema internacional en los años 90 NO se encuentra:', o: ['El colapso de las economías socialistas', 'El estancamiento del crecimiento de Japón', 'La aparición de economías dinámicas como China', 'La creación de la Unión Monetaria con el euro como moneda única'], a: 3, e: 'Los tres cambios son los de a, b y c. El euro llega en 1999 y no es uno de ellos.', f: 'Diapositivas Unit 1', k: 'teoria' },
{ q: 'Los mercados emergentes se caracterizan por:', o: ['Mayor dinamismo, mayor inestabilidad y altas tasas de crecimiento', 'Bajo crecimiento y gran estabilidad', 'Una economía planificada', 'Estar todos en Europa del Este'], a: 0, e: '', f: 'Diapositivas Unit 1', k: 'teoria' },
{ q: 'El G20 concentra aproximadamente:', o: ['El 79 % del PIB y el 61 % de la población mundial', 'El 50 % del PIB y el 20 % de la población', 'El 95 % del PIB y el 90 % de la población', 'El 58 % del PIB y el 42 % de la población'], a: 0, e: '', f: 'Diapositivas Unit 1', k: 'teoria' },
{ q: 'Un inconveniente de los grupos G5, G6 y G7 era que:', o: ['Dependían de Naciones Unidas', 'Excluían economías importantes y con proyección futura', 'Incluían a todos los países del mundo', 'Solo trataban asuntos militares'], a: 1, e: 'Son órganos creados fuera de la ONU.', f: 'Diapositivas Unit 1', k: 'teoria' },
{ q: 'El peso de EE. UU., la UE y Japón en el PIB mundial es cercano al 58 %, pero en PPA es del 42 %. Esto se debe a que:', o: ['En PPA se corrigen las diferencias de precios, y los precios son más bajos en los países emergentes', 'En PPA se mide la población', 'La PPA solo incluye bienes industriales', 'Es un error de las estadísticas'], a: 0, e: 'En PPA, la producción de los países con precios bajos pesa más.', f: 'Diapositivas Unit 1', k: 'caso' },
{ q: 'Los países ricos suponen el 16 % de la población mundial y reciben el 63 % del PIB. Su PIB per cápita es, respecto a la media mundial, unas…', o: ['3,9 veces', '1,6 veces', '0,25 veces', '63 veces'], a: 0, e: '63/16 = 3,94.', f: 'Elaborado', k: 'calculo' },
{ q: 'Un país tiene 30 millones de menores de 15 años, 10 millones de 65 o más años y 50 millones entre 15 y 64. Su tasa de dependencia es:', o: ['44,4 %', '80 %', '60 %', '20 %'], a: 1, e: '(30 + 10)/50 × 100 = 80 %.', f: 'Elaborado', k: 'calculo' },
{ q: 'Señale la opción CORRECTA sobre el nuevo mundo multipolar:', o: ['Estados Unidos, la UE y Japón han perdido toda importancia', 'Brasil, México, China, India, Indonesia, Turquía, Irán, Rusia y Sudáfrica son nuevos centros económicos', 'Los emergentes aportarán menos del 20 % del PIB en 2030', 'Las respuestas a y c son ciertas'], a: 1, e: 'EE. UU., la UE y Japón siguen siendo importantes.', f: 'Diapositivas Unit 1', k: 'teoria' },
{ q: 'Si un país aumenta mucho sus exportaciones e importaciones en relación con su PIB, su grado de apertura:', o: ['Disminuye', 'Aumenta', 'No cambia', 'Depende solo de las exportaciones'], a: 1, e: 'Apertura = (X + M)/PIB.', f: 'Elaborado (Unit 1)', k: 'caso' },
{ q: 'Si una economía concentra el 80 % de sus exportaciones en un solo producto primario y su precio mundial cae, lo más probable es que:', o: ['Mejore su relación real de intercambio', 'Sufra una caída de ingresos por exportación por su alta dependencia', 'No le afecte', 'Aumente su comercio intraindustrial'], a: 1, e: '', f: 'Elaborado (Unit 1)', k: 'caso' },
],

ejercicios: [
{ id: 'w1x1', t: 'Población y dependencia de dos países', f: 'Elaborado (con los conceptos de la Unit 1)',
  enun: `<p>Datos (millones de habitantes y miles de km²):</p>
<div class="tw"><table><thead><tr><th></th><th>&lt; 15 años</th><th>15-64 años</th><th>≥ 65 años</th><th>Superficie</th></tr></thead><tbody>
<tr><td>País A (desarrollado)</td><td>7</td><td>32</td><td>11</td><td>500</td></tr>
<tr><td>País B (en desarrollo)</td><td>36</td><td>56</td><td>4</td><td>1.200</td></tr></tbody></table></div>`,
  pasos: [
    { tipo: 'tabla', c: 'Indicadores demográficos', cab: ['País', 'Población total', 'Densidad (hab/km²)', 'Tasa de dependencia (%)'], pedir0: true, tol: 0.1,
      fx: ['', '<15 + 15-64 + ≥65', 'población / superficie', '(<15 + ≥65) / (15-64) × 100'],
      filas: [['País A', 50, 100, 56.25], ['País B', 96, 80, 71.43]], e: 'A: 50 millones / 500 mil km² = 100 hab/km²; (7 + 11)/32 = 56,25 %. B: 96/1.200 = 80 hab/km²; (36 + 4)/56 = 71,43 %.' },
    { tipo: 'eleccion', c: 'Interpretación', q: '¿Qué conclusión es correcta?', o: ['B tiene más dependencia, sobre todo por los jóvenes; la densidad no sirve para saber cuál es más desarrollado', 'A es más desarrollado porque tiene más densidad', 'B tiene más dependencia por los mayores', 'Los dos tienen la misma estructura de edades'], a: 0, e: 'En los países pobres la dependencia es alta por la elevada fecundidad (muchos menores de 15). No hay relación entre densidad y desarrollo.' },
  ] },
{ id: 'w1x2', t: 'Reparto del PIB mundial', f: 'Elaborado (con las cifras de la Unit 1)',
  enun: `<p>Los países ricos son el <b>16 %</b> de la población mundial y reciben el <b>63 %</b> del PIB. Los países de renta baja son el <b>8 %</b> de la población y reciben el <b>0,6 %</b>. La renta per cápita media mundial es <b>13.000 $</b>.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Renta per cápita relativa', campos: [{ l: 'Ricos: veces la media mundial', v: 3.94, fx: '% PIB / % población', tol: 0.01 }, { l: 'Renta baja: veces la media mundial', v: 0.075, fx: '% PIB / % población', tol: 0.001 }, { l: 'Renta per cápita de los ricos ($)', v: 51187.5, fx: 'veces la media × 13.000', tol: 1 }, { l: 'Renta per cápita de renta baja ($)', v: 975, fx: 'veces la media × 13.000', tol: 1 }, { l: 'Ratio ricos / renta baja', v: 52.5, fx: 'cociente de las dos rentas', tol: 0.1 }],
      sol: ['Ricos: 63/16 = <b>3,94</b> veces la media → 3,9375 × 13.000 = <b>51.187,5 $</b>.', 'Renta baja: 0,6/8 = <b>0,075</b> veces la media → 0,075 × 13.000 = <b>975 $</b>.', 'Ratio: 3,9375/0,075 = <b>52,5</b>: un habitante de un país rico tiene de media 52 veces más renta.'] },
  ] },
],
});
})();
