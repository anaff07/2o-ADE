MACRO.temas.push({
n: 1, id: 'm1', listo: true, tex: 'pluma', tol: 0.01,
titulo: 'Introducción: crecimiento y ciclos económicos',
sub: 'Objetivos macroeconómicos, PIB nominal y real, pleno empleo y tipos de paro, Ley de Okun, curva de Phillips, ciclos, brecha de producción, instrumentos de política y corto frente a largo plazo',
vars: ['Y', 'Y*', 'g nominal', 'g real', 'π', 'Δu', 'PIB nominal', 'PIB real', 'Deflactor', 'u natural', 'u friccional', 'u estructural', 'u cíclico'],

explicacion: [
{ t: '1. ¿Qué es la macroeconomía?', html: `
<p>La <b>macroeconomía</b> estudia el comportamiento global del sistema económico, es decir, <b>la economía en su conjunto</b>. Se centra en las <b>variables agregadas</b> (producción, empleo, precios…) y no en las decisiones individuales. Responde a preguntas como: ¿por qué crece o se contrae la economía?, ¿por qué sube el paro?, ¿por qué suben los precios?</p>
<div class="tbl"><table><thead><tr><th>Macroeconomía</th><th>Microeconomía</th></tr></thead><tbody>
<tr><td>Estudia la economía en su conjunto: el nivel general de actividad.</td><td>Estudia las decisiones individuales de consumidores y empresas.</td></tr>
<tr><td>¿Cómo se mide? → <b>Contabilidad nacional</b>. ¿Cómo se actúa? → <b>políticas macroeconómicas</b>.</td><td>Analiza mercados concretos: precios y cantidades de bienes o factores específicos.</td></tr></tbody></table></div>` },

{ t: '2. Los tres grandes objetivos', html: `
<div class="tbl"><table><thead><tr><th>Objetivo</th><th>Qué buscamos</th><th>Cómo se mide</th></tr></thead><tbody>
<tr><td><b>Producción</b></td><td>Tasas de crecimiento altas y sostenidas</td><td>PIB (nominal y, sobre todo, <b>real</b>)</td></tr>
<tr><td><b>Empleo</b></td><td>Alto empleo y bajo desempleo (pleno empleo económico)</td><td>Tasa de paro</td></tr>
<tr><td><b>Estabilidad de precios</b></td><td>Inflación controlada</td><td>IPC y deflactor del PIB</td></tr></tbody></table></div>
<p>La <b>inflación</b> es la subida <b>generalizada y persistente</b> del nivel general de precios. La tasa de inflación es la proporción en que sube un índice de precios en un periodo (en %).</p>
<p>Se consiguen mediante las <b>políticas macroeconómicas</b>, que tratan de influir en las variables para alcanzar un objetivo:</p>
<div class="tbl"><table><thead><tr><th>Política</th><th>Quién / sobre qué actúa</th><th>Objetivo principal</th></tr></thead><tbody>
<tr><td>Monetaria</td><td>Banco Central: cantidad de dinero → tipos de interés</td><td>Inflación</td></tr>
<tr><td>Fiscal</td><td>Gobierno: gasto público (G y TR) e impuestos</td><td>Crecimiento · déficit público</td></tr>
<tr><td>De oferta</td><td>Mercado de factores (trabajo, capital, tecnología)</td><td>Crecimiento · desempleo</td></tr>
<tr><td>Cambiaria</td><td>Tipo de cambio de la moneda</td><td>Déficit exterior</td></tr></tbody></table></div>
<p>La política fiscal puede ser <b>expansiva</b> (↑ G, ↑ TR o ↓ impuestos → ↑ demanda) o <b>contractiva</b> (lo contrario).</p>` },

{ t: '3. PIB nominal y PIB real', html: `
<p>El PIB se mide en unidades monetarias: hay que combinar cantidades producidas con sus precios.</p>
<ul><li><b>PIB nominal</b> (precios corrientes): valora la producción a los precios del propio periodo. Varía porque cambian las cantidades <b>y</b> los precios. <span style="font-family:var(--mono)">PIB<sub>t</sub> = Σ P<sub>i,t</sub> · Q<sub>i,t</sub></span></li>
<li><b>PIB real</b> (precios constantes): valora la producción a los precios de un <b>año base</b>. Solo varía por cambios en las cantidades. <span style="font-family:var(--mono)">PIB<sub>t</sub><sup>t0</sup> = Σ P<sub>i,t0</sub> · Q<sub>i,t</sub></span></li></ul>
<p style="font-family:var(--mono)">Cto. PIB nominal = Cto. producción + Cto. precios<br>Cto. PIB real = Cto. producción<br>Cto. PIB nominal − Cto. PIB real = Cto. precios (inflación)</p>
<p>Siempre que haya inflación, el PIB nominal crece más que el real. La relación exacta es (1 + g<sub>nom</sub>) = (1 + g<sub>real</sub>)(1 + π); la aproximada, g<sub>nom</sub> ≈ g<sub>real</sub> + π.</p>
<p><b>Tasa de crecimiento</b> = (PIB<sub>t</sub> − PIB<sub>t−1</sub>) / PIB<sub>t−1</sub> × 100. El <b>crecimiento económico</b> se mide con el <b>PIB real</b>.</p>
<div class="note"><b>Ejemplo de clase.</b> Bien A: 10 uds a 20.500 € (2015) y 12 a 21.000 € (2019). Bien B: 13 a 1.800 € y 15 a 2.000 €. PIB nominal 2015 = 228.400; 2019 = 282.000 (+23,4 %). PIB real 2019 (precios 2015) = 273.000 (+19,5 %). La diferencia se debe solo a los precios.</div>` },

{ t: '4. Empleo: pleno empleo, tipos de paro y Okun', html: `
<p>El <b>pleno empleo</b> no es un paro del 0 % (sería una utopía): la economía opera a su máxima capacidad <b>sostenible</b> de uso de la mano de obra. Se alcanza cuando la tasa de paro iguala la <b>tasa natural de desempleo</b> (friccional + estructural), ≈ <b>4,5–5 %</b>. En pleno empleo se produce el <b>PIB potencial</b>.</p>
<div class="tbl"><table><thead><tr><th>Friccional</th><th>Estructural</th><th>Cíclico</th></tr></thead><tbody><tr>
<td>Corta duración por transición entre empleos o primer empleo. Natural e incluso deseable.</td>
<td>Desajuste duradero entre habilidades ofrecidas y demandadas (cambio tecnológico, sectorial, geográfico). Exige reciclaje o reubicación.</td>
<td>Ligado al ciclo: en recesión cae la demanda y se destruye empleo. Es el que más preocupa a la política económica.</td></tr></tbody></table></div>
<h4>Ley de Okun</h4>
<p>Relaciona el crecimiento de la producción con la variación de la tasa de paro: un crecimiento elevado del PIB real suele acompañarse de una caída del paro.</p>
<p style="font-family:var(--mono)">Δu = −0,5 · (g<sub>Y</sub> − g<sub>Y*</sub>)</p>
<p>Si la economía crece <b>por encima</b> del potencial, el paro <b>baja</b>; si crece por debajo, <b>sube</b>. Ejemplo: g<sub>Y*</sub> = 2,25 % y se quiere bajar el paro 1 punto → −1 = −0,5(g − 2,25) → g = 4,25 %. No es exacta, pero es una guía útil.</p>
<h4>Curva de Phillips</h4>
<p>Phillips (mediados del s. XX) encontró una <b>relación inversa</b> entre inflación (originalmente salarios) y desempleo: curva de <b>pendiente negativa</b>. La relación se ha debilitado con el tiempo: no es estable ni explica por sí sola el fenómeno.</p>` },

{ t: '5. Ciclos económicos y brecha de producción', html: `
<p>La producción no evoluciona de forma lineal: <b>oscila</b> alrededor de una trayectoria creciente. La <b>producción potencial</b> crece con el tiempo por el aumento de recursos y la mejora tecnológica.</p>
<ul><li><b>PIB efectivo</b>: el que registra la contabilidad nacional, en términos reales.</li>
<li><b>PIB potencial</b> (Y*): variable teórica, no observable, que hay que estimar. También llamado <b>senda tendencial</b> o producción de pleno empleo (plena utilización de los factores).</li></ul>
<p>Los <b>ciclos</b> son variaciones repetitivas en el ritmo de crecimiento del PIB efectivo en torno a la tendencia.</p>
<div class="tbl"><table><thead><tr><th>Valle</th><th>Recuperación</th><th>Pico</th><th>Contracción / recesión</th></tr></thead><tbody><tr>
<td>Punto más bajo. Capacidad infrautilizada, paro alto, inversión estancada.</td>
<td>Crecen ventas y beneficios, se retoma la inversión, los precios suben lentamente.</td>
<td>Actividad elevada, capacidad plenamente utilizada, fuertes tensiones de precios.</td>
<td>Sube el paro y cae la producción (2 trimestres consecutivos de PIB negativo).</td></tr></tbody></table></div>
<p><b>Brecha de producción = Y − Y*</b> (efectiva − potencial). Mide la producción perdida por recursos desempleados o ganada por sobreempleo.</p>
<ul><li><b>Negativa</b>: recursos infrautilizados, paro elevado; producción por debajo del potencial.</li>
<li><b>Positiva</b>: recursos sobreutilizados; la demanda supera la capacidad sostenible → presiones <b>inflacionistas</b>. La producción efectiva <b>sí puede</b> superar a la potencial durante un tiempo.</li></ul>` },

{ t: '6. Modelos de crecimiento: corto y largo plazo', html: `
<p>La <b>OA</b> es la producción que ofrecen las empresas para cada nivel de precios; la <b>DA</b>, la producción que se desea gastar para cada nivel de precios.</p>
<div class="tbl"><table><thead><tr><th>Plazo</th><th>OA</th><th>Qué determina Y</th></tr></thead><tbody>
<tr><td>Corto</td><td>Horizontal (precios fijos)</td><td>La <b>DA</b> → PIB efectivo (confianza, política fiscal y monetaria, competitividad…)</td></tr>
<tr><td>Medio</td><td>Pendiente positiva</td><td>OA y DA</td></tr>
<tr><td>Largo</td><td>Vertical (pleno empleo)</td><td>La <b>oferta</b> → PIB potencial; precios por OA y DA</td></tr></tbody></table></div>
<p>El <b>crecimiento a largo plazo</b> (muy largo plazo: teoría del crecimiento) procede de la acumulación de factores de producción y de la tecnología/productividad. El <b>ciclo</b> se refiere al PIB efectivo; la <b>teoría del crecimiento</b>, al PIB potencial.</p>
<div class="note"><b>No me puedo olvidar de…</b> los objetivos macro; cómo se calcula la tasa de crecimiento; PIB potencial vs efectivo; PIB nominal vs real; ciclo = PIB efectivo y crecimiento a largo plazo = PIB potencial.</div>` },
],

esquema: {
intro: `<p>Tema de conceptos, con tres cálculos que caen en el test: <b>tasas de crecimiento</b> (PIB nominal, real, deflactor e inflación), <b>Ley de Okun</b> y <b>brecha de producción</b>. Las preguntas suelen ser de “qué pasa si…”.</p>`,
registros: ['Objetivos ↔ indicadores ↔ políticas', 'PIB nominal, real, deflactor y crecimiento', 'Okun: Δu = −0,5 (g − g*)', 'Brecha Y − Y* y fases del ciclo', 'Corto vs largo plazo (pendiente de la OA)'],
casos: [
{ k: 'A', t: 'Objetivos y políticas',
  mapa: `<span class="tt">Objetivos</span>
<div class="eq">Prod. ↗ ⟹ <b>PIB real</b></div>
<div class="eq">Empleo ⟹ <b>tasa de paro</b> <span class="nt">* natural 4,5–5 %</span></div>
<div class="eq">Estab. P ⟹ <b>IPC</b> y <b>deflactor del PIB</b></div>
<span class="tt">Política</span>
<div class="eq">MONET. (BC → cant. dinero e i) → inflación</div>
<div class="eq">FISCAL (Gob. → G, TR, imp.) → ↑Y y déf. públ. <span class="nt">expansiva / contractiva</span></div>
<div class="eq">DE OFERTA (factores prod.) → ↑Y y desempleo</div>
<div class="eq">CAMBIARIA (tipo de cambio) → déf. exterior</div>` },
{ k: 'B', t: 'PIB nominal, real e inflación',
  mapa: `<div class="mgrid"><div><div class="eq"><span class="box">PIB nom<sub>t</sub> = Σ P<sub>i,t</sub>·Q<sub>i,t</sub></span> ⟺ <span class="box">PIB real<sub>t</sub> = Σ P<sub>base</sub>·Q<sub>i,t</sub></span></div>
<div class="eq">* TASA CRECIM. = <span class="hl">(PIB<sub>t</sub> − PIB<sub>t−1</sub>) / PIB<sub>t−1</sub> × 100</span></div>
<div class="eq">↳ Cto. PIB nom − Cto. PIB real = Cto. precios (inflación)</div></div>
<div><div class="eq">Deflactor = PIB nom / PIB real × 100</div><div class="eq">π = (P<sub>t</sub> − P<sub>t−1</sub>) / P<sub>t−1</sub> × 100</div><div class="eq">exacto: (1+g<sub>nom</sub>) = (1+g<sub>real</sub>)(1+π)</div></div></div>`,
  pasos: ['Calcula el PIB nominal de cada año con los precios de ese año.', 'Calcula el PIB real con los precios del año base (en el año base nominal = real).', 'Tasas de crecimiento de cada uno.', 'Deflactor = nominal/real × 100 → inflación = variación del deflactor.', 'Comprueba: g nominal ≈ g real + π.'] },
{ k: 'C', t: 'Okun y Phillips',
  mapa: `<div class="eq">* Ley de Okun: <span class="hl">Δu = −0,5 · (Y − Y*)</span> <span class="sm">(en tasas de crecimiento)</span></div>
<div class="chain"><span class="nd">g &gt; g*</span><span class="ar">Okun</span><span class="nd">paro ↓</span></div>
<div class="chain"><span class="nd">g &lt; g*</span><span class="ar">Okun</span><span class="nd">paro ↑</span></div>
<div class="eq">* Curva de Phillips: ↑ inflación ⟹ ↓ desempleo <span class="nt">pendiente negativa, inestable</span></div>`,
  formulas: [['Okun', 'Δu = −0,5 · (g − g*)', 'Despeja g para un objetivo de paro: g = g* − Δu/0,5'], ['Phillips', 'π ↑ ⇔ u ↓', 'Relación empírica inversa']] },
{ k: 'D', t: 'Ciclo y brecha',
  mapa: `<div class="eq"><span class="box">Brecha = Y − Y*</span></div>
<div class="chain"><span class="nd">Brecha &gt; 0</span><span class="ar">sobreutilización</span><span class="nd k">inflación ↑</span></div>
<div class="chain"><span class="nd">Brecha &lt; 0</span><span class="ar">recursos ociosos</span><span class="nd k">paro ↑</span></div>
<div class="eq">Valle → Recuperación → Pico → Recesión <span class="nt">recesión = 2 trimestres PIB &lt; 0</span></div>`,
  pasos: ['“Positiva y decreciente”: Y crece menos que Y* → por Okun aumenta el paro.', 'En expansión el efectivo puede crecer más rápido que el potencial.', 'Y* puede cambiar a largo plazo (más factores, más productividad).'] },
{ k: 'E', t: 'Corto vs largo plazo',
  mapa: `<div class="mgrid"><div class="eq"><b>CORTO</b>: OA horizontal · P fijos · <span class="hl">la DA</span> fija Y (efectivo)</div><div class="eq"><b>LARGO</b>: OA vertical · pleno empleo · <span class="hl">la oferta</span> fija Y* (potencial)</div></div>`,
  formulas: [['Crecimiento a largo plazo', '↑ factores (L, K) y/o ↑ productividad'], ['Crecimiento a corto plazo', '↑ demanda agregada']] },
],
claves: ['“Únicamente”, “siempre”, “en ningún caso” suelen ser la opción falsa.', 'El crecimiento se mide con el PIB real; el nominal mezcla precios.', 'Pleno empleo ≠ paro 0 %.', 'La brecha compara efectivo con POTENCIAL (no con “real”).', 'La pendiente de la OA separa corto (horizontal) y largo plazo (vertical).'],
},

test: [
{ q: '¿De qué depende el crecimiento económico a largo plazo?', o: ['El PIB potencial es el de pleno empleo y por ello en ninguna circunstancia puede modificarse.', 'Puede producirse por un incremento de productividad y/o una mayor cantidad o utilización de recursos productivos.', 'El PIB efectivo solo se modifica cuando varía la cantidad de recursos disponibles.', 'El PIB real determina el desarrollo económico y solo en ocasiones aumenta por la productividad.'], a: 1, e: 'Más productividad y/o más (o mejor uso de) recursos. El PIB potencial sí puede cambiar a largo plazo.', f: 'Boletín T1 · cuestión 1', k: 'teoria' },
{ q: 'En los periodos de recesión económica, normalmente:', o: ['El desempleo y la inflación se reducen.', 'El empleo y la inflación aumentan.', 'El crecimiento es negativo y los precios bajan.', 'Los salarios suben y los precios bajan.'], a: 2, e: 'Crecimiento negativo y presión a la baja de los precios (cae la inflación); el paro sube.', f: 'Boletín T1 · cuestión 2', k: 'caso' },
{ q: 'Indique la afirmación correcta:', o: ['La Ley de Okun indica que hay una relación proporcional entre el crecimiento de la producción real y la tasa de desempleo.', 'La curva de Phillips tiene pendiente negativa porque representa la relación inversa entre inflación y desempleo.', 'Los ciclos indican una relación directa entre la brecha de producción y la inflación de salarios y precios.', 'Todas las respuestas anteriores son correctas.'], a: 3, e: 'Las tres afirmaciones son correctas.', f: 'Boletín T1 · cuestión 3', k: 'teoria' },
{ q: 'La brecha de la producción:', o: ['Determina el exceso de oferta o de demanda de la economía en un periodo.', 'Será cero cuando la producción efectiva coincida con la producción real.', 'Estará condicionada por la tasa de inflación del periodo.', 'Es la diferencia entre la producción efectiva y la producción potencial de un año determinado.'], a: 3, e: 'Brecha = Y − Y*. Trampa en b: compara con la “real”, no con la potencial.', f: 'Boletín T1 · cuestión 4', k: 'teoria' },
{ q: 'Respecto a los ciclos económicos:', o: ['Son variaciones de expansión y contracción del PIB potencial a lo largo del PIB real.', 'En la recuperación la producción y el desempleo aumentan y la inflación disminuye.', 'En la recesión disminuyen la producción, el empleo y la inflación.', 'El valle es el punto más bajo del ciclo y la capacidad productiva está plenamente utilizada.'], a: 2, e: 'En recesión bajan producción, empleo e inflación. En el valle la capacidad está infrautilizada.', f: 'Boletín T1 · cuestión 5', k: 'teoria' },
{ q: 'Para aumentar la producción potencial de una economía:', o: ['Se podría lograr con un aumento de la población activa.', 'No es posible porque la producción ya está en su máximo.', 'Hay que disminuir la cantidad de factores para que aumente la productividad.', 'Ninguna es correcta.'], a: 0, e: 'Más población activa = más factor trabajo → más PIB potencial.', f: 'Boletín T1 · cuestión 6', k: 'caso' },
{ q: 'Señala la afirmación INCORRECTA:', o: ['La producción de pleno empleo se llama también producción potencial.', 'La producción efectiva no puede superar durante un año a la producción potencial.', 'La brecha es la diferencia entre la producción efectiva y la de pleno empleo de los recursos.', 'La tendencia del PIB es la trayectoria que seguiría si se usaran plenamente los factores.'], a: 1, e: 'Es falsa: con brecha positiva la efectiva supera a la potencial.', f: 'Boletín T1 · cuestión 7', k: 'teoria' },
{ q: 'En macroeconomía la diferencia entre corto y largo plazo viene determinada por:', o: ['La pendiente de la OA: si es vertical se asocia al pleno empleo y al largo plazo.', 'La pendiente de la DA: cuanto más vertical, más cerca del pleno empleo.', 'Las pendientes de la OA y la DA.', 'La pendiente de la OA: cuanto más horizontal, más cerca del pleno empleo y del largo plazo.'], a: 0, e: 'OA horizontal = corto plazo; OA vertical = pleno empleo = largo plazo.', f: 'Boletín T1 · cuestión 8', k: 'teoria' },
{ q: 'El crecimiento económico a largo plazo:', o: ['Se produce únicamente por mejoras tecnológicas.', 'Únicamente se produce por incrementos de la demanda agregada.', 'Se produce por aumentos del PIB nominal.', 'Se puede producir si aumenta la disponibilidad de factores de producción.'], a: 3, e: 'Ojo con “únicamente”: casi siempre es falso.', f: 'Boletín T1 · cuestión 9', k: 'teoria' },
{ q: 'Una economía presenta una brecha de producción positiva (Y > Y*). ¿Qué describe mejor la situación?', o: ['Recursos infrautilizados y paro alto.', 'La política monetaria debería ser expansiva.', 'La economía opera por encima de su capacidad, lo que genera presiones inflacionistas.', 'El PIB efectivo coincide con el potencial.'], a: 2, e: 'Sobreutilización de recursos → inflación.', f: 'Boletín T1 · cuestión 10', k: 'caso' },
{ q: 'Según la Ley de Okun, si el PIB efectivo crece menos que el potencial:', o: ['El desempleo se mantiene constante.', 'La tasa de paro disminuye porque la productividad sube más que la producción.', 'La tasa de paro tiende a aumentar, reflejando una menor utilización de los factores.', 'El empleo aumenta solo en el sector público.'], a: 2, e: 'Δu = −0,5 (g − g*) > 0 cuando g < g*.', f: 'Boletín T1 · cuestión 11', k: 'caso' },
{ q: 'Una brecha de producción negativa podría significar que:', o: ['La economía está en auge.', 'El PIB efectivo es menor que el potencial.', 'Hay un riesgo significativo de inflación alta.', 'Los recursos están sobreutilizados.'], a: 1, e: 'Y < Y*: recursos ociosos y paro.', f: 'Boletín T1 · cuestión 12', k: 'teoria' },
{ q: 'La brecha de producción:', o: ['Si es decreciente y positiva, estarán aumentando los problemas de desempleo.', 'Solo puede ser cero en el año base.', 'Siempre es creciente si es positiva.', 'Si es negativa no existirán problemas de producción y empleo.'], a: 0, e: 'Positiva y decreciente: Y crece menos que Y* → por Okun aumenta el paro.', f: 'Examen 04/11/2024 · Modelo A · 1', k: 'caso' },
{ q: 'En cuanto al crecimiento económico:', o: ['Únicamente se puede producir a largo plazo si aumentan los factores de producción.', 'A corto plazo únicamente se produce por mejoras tecnológicas.', 'A largo plazo únicamente se produce por incrementos de la demanda agregada.', 'A corto plazo se produce por aumentos de la demanda agregada.'], a: 3, e: 'A corto plazo la OA es horizontal y lo mueve la DA.', f: 'Examen 04/11/2024 · Modelo A · 2', k: 'teoria' },
{ q: 'En cuanto a los objetivos de la macroeconomía:', o: ['Las altas tasas de paro se alcanzan siempre que la brecha sea positiva.', 'Si aumenta la inflación es porque la producción crece, según la Ley de Okun.', 'La curva de Phillips establece una relación inversa y se ha observado que siempre se cumple.', 'Cuando existe pleno empleo económico la tasa de desempleo no es cero.'], a: 3, e: 'Pleno empleo ≈ paro del 4,5–5 %. Phillips no se cumple “siempre”.', f: 'Examen 04/11/2024 · Modelo A · 3', k: 'teoria' },
{ q: 'Indique la afirmación correcta sobre los indicadores de crecimiento:', o: ['La tasa de variación del PIB per cápita nominal es un buen indicador del crecimiento.', 'La tendencia creciente del PIB nominal representa el pleno empleo.', 'La tasa de variación del PIB real es el indicador más adecuado del crecimiento económico.', 'La tasa de variación del PIB potencial es el mejor indicador porque solo refleja la inflación.'], a: 2, e: 'El nominal mezcla precios; el crecimiento se mide con el real.', f: 'Examen 04/11/2024 · Modelo A · 4', k: 'teoria' },
{ q: 'Indique la afirmación que NO es correcta:', o: ['La curva de Phillips establece la disyuntiva entre la producción y la inflación de precios.', 'La Ley de Okun indica una relación entre el crecimiento real de la producción y la tasa de desempleo.', 'La curva de Phillips tiene pendiente negativa (relación inversa inflación–desempleo).', 'Phillips y Okun se obtuvieron de análisis empíricos.'], a: 0, e: 'Phillips relaciona inflación y DESEMPLEO, no producción e inflación.', f: 'Examen 04/11/2024 · Modelo A · 5', k: 'teoria' },
{ q: 'Indique la afirmación correcta:', o: ['El crecimiento a largo plazo puede producirse por un descenso de la productividad.', 'El PIB potencial puede modificarse en el largo plazo.', 'La producción potencial se mantiene constante a diferencia de la real.', 'El PIB efectivo se modifica exclusivamente con los recursos disponibles.'], a: 1, e: 'El potencial cambia a largo plazo con más factores o mejor tecnología.', f: 'Examen 04/11/2024 · Modelo A · 6', k: 'teoria' },
{ q: 'Si una economía entra en un periodo de expansión:', o: ['El PIB potencial y el efectivo crecen igual de rápido.', 'Crece más rápido el potencial que el efectivo.', 'Decrece el potencial y crece el efectivo.', 'El PIB efectivo podría crecer más rápido que el potencial.'], a: 3, e: 'En expansión la brecha aumenta: el efectivo puede crecer por encima del potencial.', f: 'Examen 04/11/2024 · Modelo A · 7', k: 'caso' },
{ q: 'El deflactor pasa de 105,5 (2022) a 108,5 (2023) y el PIB nominal crece un 4 %. El PIB real crece:', o: ['Menos del 1 %.', 'No se puede saber.', 'Más del 1 %.', 'Más que el nominal por el efecto precios.'], a: 2, e: 'π = 3/105,5 = 2,84 % → g real ≈ 4 − 2,84 = 1,16 % (exacto 1,12 %) > 1 %.', f: 'Examen 04/11/2024 · Modelo A · 8', k: 'calculo' },
{ q: 'El PIB potencial crece al 2,25 % y el gobierno quiere reducir el paro en 1 punto. Según Okun, el PIB debe crecer:', o: ['3,25 %', '4,25 %', '0,25 %', '2,75 %'], a: 1, e: '−1 = −0,5 (g − 2,25) → g − 2,25 = 2 → g = 4,25 %.', f: 'Diapositivas T1 (ejemplo de Okun)', k: 'calculo' },
{ q: 'El PIB nominal crece un 6 % y la inflación es del 4 %. El crecimiento real aproximado es:', o: ['10 %', '2 %', '1,5 %', '−2 %'], a: 1, e: 'g real ≈ g nominal − π = 6 − 4.', f: 'Elaborada · T1', k: 'calculo' },
{ q: 'El gobierno quiere reducir una inflación elevada provocada por una brecha positiva. ¿Qué medida es coherente?', o: ['Subir el gasto público y las transferencias', 'Una política fiscal contractiva (bajar G o subir impuestos)', 'Bajar los tipos de interés', 'Bajar los impuestos directos'], a: 1, e: 'Con brecha positiva hay exceso de demanda: hay que enfriar la DA. La monetaria también subiría tipos, no bajarlos.', f: 'Elaborada · T1', k: 'caso' },
{ q: 'Una reforma que mejora la formación y el emparejamiento entre vacantes y parados reduce sobre todo el desempleo…', o: ['Cíclico', 'Estructural', 'Friccional y estructural (la tasa natural)', 'No afecta al paro'], a: 2, e: 'Actúa sobre el desajuste y la búsqueda: baja la tasa natural (política de oferta).', f: 'Elaborada · T1', k: 'caso' },
{ q: 'Una recesión destruye empleo porque cae la demanda agregada. Ese desempleo es:', o: ['Friccional', 'Estructural', 'Cíclico', 'Natural'], a: 2, e: 'El cíclico está ligado a las fases del ciclo.', f: 'Diapositivas T1', k: 'teoria' },
{ q: 'Brecha de producción = …', o: ['PIB nominal − PIB real', 'Y − Y* (efectivo − potencial)', 'Y* − Y', 'PIB real − PIB del año base'], a: 1, e: 'Producción efectiva menos potencial.', f: 'Diapositivas T1', k: 'formula' },
{ q: 'La Ley de Okun se expresa como…', o: ['Δu = 0,5 · (g − g*)', 'Δu = −0,5 · (g − g*)', 'π = −0,5 · u', 'g = 0,5 · Δu'], a: 1, e: 'Si g > g*, Δu < 0.', f: 'Diapositivas T1', k: 'formula' },
{ q: 'El PIB real del año t se calcula como…', o: ['Σ P(t) · Q(t)', 'Σ P(base) · Q(t)', 'Σ P(t) · Q(base)', 'PIB nominal × deflactor'], a: 1, e: 'Precios del año base y cantidades del año t.', f: 'Diapositivas T1', k: 'formula' },
{ q: 'Población 200.000, en edad de trabajar 160.000, inactivos 70.000 y ocupados 60.000. Entonces…', o: ['Paro 43,75 % y actividad 45 %', 'Paro 18,75 % y actividad 56,25 %', 'Paro 33,33 % y actividad 56,25 %', 'Paro 30 % y actividad 80 %'], a: 2, e: 'PA = 160.000 − 70.000 = 90.000; parados = 90.000 − 60.000 = 30.000; paro = 30.000/90.000 = 33,33 %; actividad = 90.000/160.000 = 56,25 %.', f: 'Simulacro UIB · P7', k: 'calculo' },
{ q: 'Sobre los tipos de desempleo, señala la correcta:', o: ['Los trabajadores en ERTE cuentan como parados', 'El paro estructural es el de quienes dejan voluntariamente su empleo para buscar otro mejor', 'El paro friccional es el de quienes están entre un empleo y otro o buscan el primero', 'El paro estacional equivale al cíclico'], a: 2, e: 'Los ERTE computan como ocupados.', f: 'Simulacro UIB · P8', k: 'teoria' },
{ q: 'Con expectativas adaptativas y la economía en u = uN, una política de demanda expansiva genera…', o: ['Una reducción permanente del paro con inflación constante', 'Menos paro a corto plazo y más inflación a largo plazo, volviendo el paro a uN', 'Ningún efecto a corto plazo', 'Ninguna relación entre inflación y paro'], a: 1, e: 'A largo plazo la curva de Phillips es vertical en uN.', f: 'Simulacro UIB · P9', k: 'teoria' },
{ q: 'Una crisis por recorte de la producción de petróleo (OPEP, 1973) provoca a corto plazo…', o: ['Deflación', 'Estanflación: suben los precios y baja la producción', 'Más precios y menos paro', 'Solo más paro'], a: 1, e: 'Shock negativo de oferta. La UIB recomienda políticas de oferta, estructurales y de rentas.', f: 'Simulacro UIB · P13', k: 'caso' },
],

ejercicios: [
{ id: 'm1e1', t: 'PIB nominal, real, deflactor e inflación', f: 'Diapositivas T1 · ejemplo de clase',
  enun: `<p>Economía con dos bienes. Año base 2015.</p><div class="tbl"><table><thead><tr><th>Año</th><th>Cant. A</th><th>Precio A</th><th>Cant. B</th><th>Precio B</th></tr></thead><tbody><tr><td>2015</td><td>10</td><td>20.500</td><td>13</td><td>1.800</td></tr><tr><td>2019</td><td>12</td><td>21.000</td><td>15</td><td>2.000</td></tr></tbody></table></div><p>Calcula el PIB nominal y real de cada año, las tasas de crecimiento, el deflactor de 2019 y la inflación entre ambos años.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'a) PIB nominal', campos: [{ l: 'PIB nominal 2015', v: 228400, fx: 'Σ P2015 · Q2015' }, { l: 'PIB nominal 2019', v: 282000, fx: 'Σ P2019 · Q2019' }],
      sol: ['2015: 10 × 20.500 + 13 × 1.800 = 205.000 + 23.400 = <b>228.400</b>.', '2019: 12 × 21.000 + 15 × 2.000 = 252.000 + 30.000 = <b>282.000</b>.'] },
    { tipo: 'casillas', c: 'b) PIB real (precios de 2015)', campos: [{ l: 'PIB real 2015', v: 228400, fx: 'En el año base, real = nominal' }, { l: 'PIB real 2019', v: 273000, fx: 'Σ P2015 · Q2019' }],
      sol: ['En el año base el PIB real coincide con el nominal: <b>228.400</b>.', '2019 a precios de 2015: 12 × 20.500 + 15 × 1.800 = 246.000 + 27.000 = <b>273.000</b>.'] },
    { tipo: 'casillas', c: 'c) Tasas de crecimiento 2015–2019 (%)', campos: [{ l: 'g nominal', v: 23.47, u: '%', tol: 0.05, fx: '(282.000 − 228.400) / 228.400 × 100' }, { l: 'g real', v: 19.53, u: '%', tol: 0.05, fx: '(273.000 − 228.400) / 228.400 × 100' }],
      sol: ['Nominal: 53.600 / 228.400 × 100 = <b>23,47 %</b> (cambian cantidades y precios).', 'Real: 44.600 / 228.400 × 100 = <b>19,53 %</b> (solo cantidades).', 'La diferencia (≈ 3,9 puntos) se debe exclusivamente a los precios.'] },
    { tipo: 'casillas', c: 'd) Deflactor e inflación', campos: [{ l: 'Deflactor 2019', v: 103.30, tol: 0.02, fx: 'PIB nominal / PIB real × 100' }, { l: 'Inflación 2015–2019', v: 3.30, u: '%', tol: 0.02, fx: '(Deflactor 2019 − 100) / 100 × 100' }],
      sol: ['Deflactor 2019 = 282.000 / 273.000 × 100 = <b>103,30</b> (2015 = 100).', 'Inflación = (103,30 − 100)/100 = <b>3,30 %</b>.', 'Comprobación exacta: 1,2347 = 1,1953 × 1,0330 ✓.'] },
    { tipo: 'puzle', c: 'e) Relación entre las tasas', q: 'Construye la relación aproximada entre crecimiento nominal, real e inflación.', lhs: 'g nominal', sol: [['+', 'g real'], ['+', 'π']], e: 'Cto. PIB nominal = Cto. producción (real) + Cto. precios (π). Es aproximada: el término g·π es pequeño.' },
  ] },
{ id: 'm1e2', t: 'Deflactor y crecimiento real', f: 'Examen 04/11/2024 · Modelo A · 8',
  enun: `<p>El deflactor del PIB de una economía es 105,5 en 2022 y 108,5 en 2023. El PIB nominal crece un 4 % en ese periodo.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Inflación y crecimiento real', campos: [{ l: 'π 2023', v: 2.84, u: '%', tol: 0.02, fx: '(108,5 − 105,5) / 105,5 × 100' }, { l: 'g real (aproximado)', v: 1.16, u: '%', tol: 0.02, fx: 'g nominal − π' }, { l: 'g real (exacto)', v: 1.12, u: '%', tol: 0.02, fx: '(1,04 / 1,0284 − 1) × 100' }],
      sol: ['π = (108,5 − 105,5)/105,5 = 0,0284 → <b>2,84 %</b>.', 'Aproximado: g real ≈ 4 − 2,84 = <b>1,16 %</b>.', 'Exacto: 1,04 / 1,0284 = 1,0112 → <b>1,12 %</b>. En el test: “mayor del 1 %” (c).'] },
  ] },
{ id: 'm1e3', t: 'Ley de Okun', f: 'Diapositivas T1 · ejemplo y variantes',
  enun: `<p>Utiliza Δu = −0,5 · (g − g*).</p><ol><li>El PIB potencial crece al 2,25 % y el gobierno quiere reducir el paro en 1 punto.</li><li>El PIB potencial crece al 2,5 % y la economía crece solo un 1 %.</li><li>El paro ha bajado 0,75 puntos con un potencial del 2 %.</li></ol>`,
  pasos: [
    { tipo: 'casillas', c: 'a) Crecimiento necesario', campos: [{ l: 'g necesario', v: 4.25, u: '%', fx: 'g = g* − Δu / 0,5' }], sol: ['−1 = −0,5 (g − 2,25)', 'g − 2,25 = 2 → <b>g = 4,25 %</b>.'] },
    { tipo: 'casillas', c: 'b) Variación del paro', campos: [{ l: 'Δu', v: 0.75, u: 'p.p.', fx: '−0,5 · (1 − 2,5)' }], sol: ['Δu = −0,5 (1 − 2,5) = −0,5 × (−1,5) = <b>+0,75</b> puntos: el paro sube porque la economía crece por debajo del potencial (brecha cada vez más negativa).'] },
    { tipo: 'casillas', c: 'c) Crecimiento observado', campos: [{ l: 'g', v: 3.5, u: '%', fx: 'g = g* − Δu / 0,5' }], sol: ['−0,75 = −0,5 (g − 2)', 'g − 2 = 1,5 → <b>g = 3,5 %</b>.'] },
    { tipo: 'puzle', c: 'd) Brecha de producción', q: 'Construye la definición de la brecha de producción.', lhs: 'Brecha', sol: [['+', 'Y'], ['−', 'Y*']], e: 'Producción efectiva menos producción potencial (pleno empleo).' },
  ] },
],
});
