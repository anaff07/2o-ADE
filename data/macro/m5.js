MACRO.temas.push({
n: 5, id: 'm5', listo: true, tex: 'abanico', tol: 0.01,
titulo: 'El modelo IS-LM: mercado de bienes y mercado de dinero',
sub: 'Inversión y tipo de interés, curva IS, demanda de dinero, curva LM, equilibrio conjunto, multiplicadores fiscal y monetario, efecto expulsión',
vars: ['A0', 'b·i', 'αG', 'Y', 'i', 'k·Y', 'h·i', 'M/P', 'I0', 'I', 'G0', 'C0', 'c·TR0', 'c·T0', 'L'],

explicacion: [
{ t: '1. La inversión depende del tipo de interés', html: `
<p>Hasta ahora la inversión era autónoma. Ahora:</p>
<p style="font-family:var(--mono)"><b>I = I<sub>0</sub> − b·i</b> &nbsp;(b &gt; 0: sensibilidad de la inversión al tipo de interés)</p>
<p>Si el tipo de interés sube, financiarse es más caro y menos proyectos son rentables → la inversión baja.</p>
<p style="font-family:var(--mono)">DA = C + I + G = <b>A<sub>0</sub> + c(1 − t)·Y − b·i</b></p>` },
{ t: '2. La curva IS (mercado de bienes)', html: `
<p>La IS recoge las combinaciones de renta y tipo de interés con las que el <b>mercado de bienes está en equilibrio</b> (Y = DA):</p>
<p style="font-family:var(--mono)"><b>Y = α<sub>G</sub> · (A<sub>0</sub> − b·i)</b> &nbsp;con α<sub>G</sub> = 1/[1 − c(1 − t)]</p>
<ul><li><b>Pendiente negativa</b>: si i baja, sube la inversión, sube la DA y sube Y.</li>
<li>Es más <b>plana</b> cuanto mayor es b (inversión sensible) y cuanto mayor es el multiplicador α<sub>G</sub>.</li>
<li>Se <b>desplaza</b> con A<sub>0</sub>: ↑ G, ↑ TR, ↓ T<sub>0</sub>, ↑ C<sub>0</sub>, ↑ I<sub>0</sub> → hacia la derecha en α<sub>G</sub>·ΔA<sub>0</sub>. Un cambio de t gira la curva.</li>
<li>Fuera de la curva: a su <b>derecha</b> hay exceso de oferta de bienes (EOB); a su <b>izquierda</b>, exceso de demanda (EDB).</li></ul>` },
{ t: '3. La demanda de dinero', html: `
<p>La gente demanda saldos reales (L) por dos motivos:</p>
<ul><li><b>Transacción</b>: con más renta se hacen más compras → depende positivamente de Y (k).</li>
<li><b>Especulación</b> o cartera: tener dinero tiene un coste de oportunidad, el interés que no se cobra → depende negativamente de i (h).</li></ul>
<p style="font-family:var(--mono)"><b>L = k·Y − h·i</b></p>
<p>La oferta de saldos reales M/P la fija el banco central (precios constantes).</p>` },
{ t: '4. La curva LM (mercado de dinero)', html: `
<p>Combinaciones de renta y tipo de interés con las que el <b>mercado de dinero está en equilibrio</b>:</p>
<p style="font-family:var(--mono)"><b>M/P = k·Y − h·i</b> → <b>i = (k/h)·Y − (1/h)·M/P</b></p>
<ul><li><b>Pendiente positiva (k/h)</b>: si sube la renta, se demanda más dinero; como la oferta es fija, el tipo de interés tiene que subir para que se demande menos.</li>
<li>Es más plana cuanto mayor es h y menor es k.</li>
<li>Se <b>desplaza</b> con M/P: si aumenta, la LM va a la derecha (abajo).</li>
<li>Fuera de la curva: a su <b>derecha</b> (abajo) hay exceso de demanda de dinero (EDM); a su <b>izquierda</b> (arriba), exceso de oferta (EOM).</li></ul>` },
{ t: '5. Equilibrio y política económica', html: `
<p>El equilibrio está en el corte IS = LM: los dos mercados se vacían a la vez. Se resuelve sustituyendo una ecuación en la otra:</p>
<p style="font-family:var(--mono)">Y = γ·A<sub>0</sub> + γ·(b/h)·M/P &nbsp;con <b>γ = α<sub>G</sub> / (1 + α<sub>G</sub>·k·b/h)</b></p>
<ul><li><b>Multiplicador fiscal</b> γ: ΔY = γ·ΔG. Es <b>menor que α<sub>G</sub></b> porque, al subir la renta, sube la demanda de dinero, sube i y cae la inversión: es el <b>efecto expulsión</b> (crowding-out).</li>
<li><b>Multiplicador monetario</b> γ·b/h: ΔY = γ·(b/h)·Δ(M/P). Más dinero → baja i → sube la inversión → sube Y.</li></ul>
<div class="tbl"><table><thead><tr><th>Política</th><th>Curva</th><th>Y</th><th>i</th><th>I</th></tr></thead><tbody>
<tr><td>Fiscal expansiva (↑ G, ↑ TR, ↓ T)</td><td>IS →</td><td>↑</td><td>↑</td><td>↓</td></tr>
<tr><td>Fiscal contractiva</td><td>IS ←</td><td>↓</td><td>↓</td><td>↑</td></tr>
<tr><td>Monetaria expansiva (↑ M/P)</td><td>LM →</td><td>↑</td><td>↓</td><td>↑</td></tr>
<tr><td>Monetaria contractiva</td><td>LM ←</td><td>↓</td><td>↑</td><td>↓</td></tr></tbody></table></div>
<p>Con una política <b>mixta</b> (fiscal y monetaria expansivas a la vez) se puede subir Y sin que suba i, evitando el efecto expulsión.</p>` },
],

esquema: {
intro: `<p>Dos mercados, dos curvas. La IS sale del modelo renta-gasto con I = I<sub>0</sub> − b·i; la LM, del equilibrio del dinero. El equilibrio se calcula igualando.</p>`,
registros: ['IS', 'LM', 'Equilibrio', 'Multiplicadores', 'Efectos de las políticas', 'Desequilibrios'],
casos: [
{ k: 'A', t: 'Las dos curvas',
  mapa: `<div class="mgrid"><div><div class="tt">IS · bienes</div><div class="eq"><span class="box">Y = α<sub>G</sub>(A<sub>0</sub> − b·i)</span></div><div class="sm">pendiente negativa · se mueve con A<sub>0</sub> (política fiscal) · gira con t</div></div>
<div><div class="tt">LM · dinero</div><div class="eq"><span class="box">M/P = k·Y − h·i</span></div><div class="sm">pendiente k/h positiva · se mueve con M/P (política monetaria)</div></div></div>
<div class="eq"><span class="nt">A la derecha de la IS: EOB · izquierda: EDB · derecha/abajo de la LM: EDM · izquierda/arriba: EOM</span></div>` },
{ k: 'B', t: 'Resolver el equilibrio',
  pasos: ['A0 = C0 + I0 + G0 + c·TR0 − c·T0 y αG = 1/[1 − c(1 − t)].', 'IS: Y = αG·A0 − αG·b·i.', 'LM: i = (k·Y − M/P)/h.', 'Sustituye la LM en la IS y despeja Y; luego i con la LM; luego I = I0 − b·i.', 'Comprueba Y = C + I + G.'],
  mapa: `<div class="chain"><span class="nd">IS</span><span class="ar">sustituir i de la LM</span><span class="nd k">Y*</span><span class="ar">LM</span><span class="nd k">i*</span><span class="ar">I<sub>0</sub> − b·i</span><span class="nd">I</span></div>` },
{ k: 'C', t: 'Multiplicadores',
  mapa: `<div class="eq"><span class="box">γ = α<sub>G</sub> / (1 + α<sub>G</sub>·k·b/h)</span> <span class="nt">γ &lt; α<sub>G</sub> por el efecto expulsión</span></div>
<div class="mgrid"><div><div class="eq">Fiscal: <span class="hl">ΔY = γ·ΔA<sub>0</sub></span></div><div class="sm">ΔI = −b·Δi</div></div><div><div class="eq">Monetario: <span class="hl">ΔY = γ·(b/h)·Δ(M/P)</span></div></div></div>
<div class="eq">Efecto expulsión = α<sub>G</sub>·ΔG − γ·ΔG en renta (o −b·Δi en inversión)</div>`,
  formulas: [['Multiplicador fiscal', 'γ = αG / (1 + αG·k·b/h)'], ['Multiplicador monetario', 'γ · b / h'], ['Δi tras el cambio', 'Δi = (k·ΔY − Δ(M/P)) / h']] },
{ k: 'D', t: 'Efectos de las políticas',
  mapa: `<div class="mgrid"><div><div class="eq">↑ G → IS → : <span class="hl">Y ↑ · i ↑ · I ↓</span></div></div><div><div class="eq">↑ M/P → LM → : <span class="hl">Y ↑ · i ↓ · I ↑</span></div></div></div>
<div class="eq">Mixta (las dos expansivas) → Y ↑ con i constante</div>` },
],
claves: ['La IS baja: más tipo, menos inversión, menos renta.', 'La LM sube: más renta, más demanda de dinero, más tipo.', 'La política fiscal expansiva sube el tipo de interés y expulsa inversión privada.', 'La política monetaria expansiva baja el tipo de interés y estimula la inversión.'],
},

test: [
{ q: 'Aumenta el gasto público en el modelo IS-LM:', o: ['La IS se desplaza a la derecha: suben Y e i, baja la inversión', 'La LM se desplaza a la derecha: sube Y, baja i', 'Sube Y y baja i', 'Solo sube i'], a: 0, e: 'Efecto expulsión.', f: 'Diapositivas T5', k: 'caso' },
{ q: 'El banco central aumenta la oferta monetaria:', o: ['IS a la derecha', 'LM a la derecha: sube Y, baja i, sube I', 'LM a la izquierda', 'No cambia Y'], a: 1, e: '', f: 'Diapositivas T5', k: 'caso' },
{ q: 'La curva IS tiene pendiente negativa porque…', o: ['Al subir la renta sube la demanda de dinero', 'Al bajar el tipo de interés sube la inversión y la DA', 'Al subir los precios baja la renta', 'Al subir i sube el ahorro'], a: 1, e: '', f: 'Diapositivas T5', k: 'teoria' },
{ q: 'La curva LM tiene pendiente positiva porque…', o: ['Al subir Y sube la demanda de dinero y, con oferta fija, sube i', 'Al subir i sube la inversión', 'El banco central sube el tipo', 'Sube la inflación'], a: 0, e: '', f: 'Diapositivas T5', k: 'teoria' },
{ q: 'La ecuación de la IS es…', o: ['Y = αG(A0 − b·i)', 'M/P = kY − hi', 'Y = αG·A0', 'i = kY/h'], a: 0, e: '', f: 'Diapositivas T5', k: 'formula' },
{ q: 'La ecuación de la LM es…', o: ['Y = αG(A0 − bi)', 'M/P = kY − hi', 'L = hY − ki', 'M = E + D'], a: 1, e: '', f: 'Diapositivas T5', k: 'formula' },
{ q: 'El multiplicador de la política fiscal en IS-LM es…', o: ['αG', 'αG/(1 + αG·k·b/h)', 'αG·b/h', '1/(1 − c)'], a: 1, e: 'Menor que αG por el efecto expulsión.', f: 'Diapositivas T5', k: 'formula' },
{ q: 'La pendiente de la LM es…', o: ['h/k', 'k/h', '−1/(αG·b)', 'b/h'], a: 1, e: 'i = (k/h)Y − (1/h)M/P.', f: 'Diapositivas T5', k: 'formula' },
{ q: 'Si la inversión es muy sensible al tipo de interés (b grande), la IS es…', o: ['Más inclinada', 'Más plana', 'Vertical', 'No cambia'], a: 1, e: 'Un pequeño cambio de i mueve mucho Y.', f: 'Diapositivas T5', k: 'teoria' },
{ q: 'Un punto a la derecha de la IS indica…', o: ['Exceso de demanda de bienes', 'Exceso de oferta de bienes', 'Exceso de demanda de dinero', 'Equilibrio'], a: 1, e: 'Para ese tipo de interés la producción es mayor que la de equilibrio.', f: 'Diapositivas T5', k: 'teoria' },
{ q: 'Un punto a la derecha (debajo) de la LM indica…', o: ['Exceso de oferta de dinero', 'Exceso de demanda de dinero', 'Exceso de oferta de bienes', 'Equilibrio'], a: 1, e: 'Mucha renta o tipo bajo → se demanda más dinero del que hay.', f: 'Diapositivas T5', k: 'teoria' },
{ q: 'El gobierno sube G y el banco central aumenta a la vez M/P:', o: ['Sube Y y el tipo de interés puede mantenerse', 'Baja Y', 'Sube i seguro', 'No cambia nada'], a: 0, e: 'Política mixta: se evita el efecto expulsión.', f: 'Diapositivas T5', k: 'caso' },
{ q: 'Sube el tipo impositivo t:', o: ['La IS gira y se vuelve más inclinada; bajan Y e i', 'La LM se desplaza', 'Sube Y', 'La IS se desplaza en paralelo a la derecha'], a: 0, e: 'Baja αG.', f: 'Diapositivas T5', k: 'caso' },
{ q: 'Con αG = 2,5, k = 0,25, b = 20 y h = 50, el multiplicador fiscal es…', o: ['2,5', '2', '0,8', '1,25'], a: 1, e: '2,5/(1 + 2,5·0,25·20/50) = 2,5/1,25.', f: 'Elaborado', k: 'calculo' },
{ q: 'El banco central fija el tipo de interés (LM horizontal) y el Gobierno sube las pensiones. El efecto expulsión es…', o: ['Pleno', 'Nulo', 'Parcial', 'No tiene sentido con transferencias'], a: 1, e: 'El BC inyecta la liquidez necesaria para que i no suba: la inversión no cae.', f: 'Simulacro UIB · P29', k: 'caso' },
{ q: 'La inversión no depende de i, pero el consumo depende negativamente de i. Una política monetaria expansiva…', o: ['Rompe la transmisión en la primera etapa', 'La rompe en la segunda etapa', 'Es eficaz para estimular la DA y la producción', 'No rompe la transmisión pero es ineficaz'], a: 2, e: 'La bajada de i estimula el consumo aunque b = 0.', f: 'Simulacro UIB · P30', k: 'caso' },
{ q: 'Trampa de la liquidez (h → ∞): la LM es… y la política monetaria es…', o: ['Horizontal · ineficaz', 'Vertical · plenamente eficaz', 'Horizontal · muy eficaz', 'Vertical · ineficaz'], a: 0, e: 'Ver el tema 6 (exámenes resueltos).', f: 'Simulacro 3 (Sevilla)', k: 'teoria' },
{ q: 'Caso clásico (h = 0): una política fiscal expansiva…', o: ['No cambia la renta y sube i (expulsión total)', 'Sube la renta sin cambiar i', 'Baja i', 'Sube la renta y baja i'], a: 0, e: 'LM vertical en Y₀ = (1/k)·M/P.', f: 'Simulacro 4 (Sevilla)', k: 'caso' },
],

ejercicios: [
{ id: 'm5e1', t: 'Equilibrio IS-LM y políticas', f: 'Elaborado (método de clase)',
  enun: `<p>C = 100 + 0,8·Yd · T = 0,25·Y · TR<sub>0</sub> = 50 · I = 200 − 20·i · G<sub>0</sub> = 160 · L = 0,25·Y − 50·i · M/P = 250</p>`,
  pasos: [
    { tipo: 'casillas', c: 'a) Mercado de bienes: IS', campos: [{ l: 'αG', v: 2.5, fx: '1/[1 − c(1 − t)]' }, { l: 'A0', v: 500, fx: 'C0 + I0 + G0 + c·TR0' }, { l: 'Pendiente IS (Y = A − B·i): B', v: 50, fx: 'αG · b' }],
      sol: ['c(1 − t) = 0,8·0,75 = 0,6 → αG = <b>2,5</b>.', 'A0 = 100 + 200 + 160 + 0,8·50 = <b>500</b>.', 'IS: Y = 2,5(500 − 20i) = 1.250 − <b>50</b>i.'] },
    { tipo: 'casillas', c: 'b) Equilibrio', campos: [{ l: 'Y', v: 1200 }, { l: 'i', v: 1 }, { l: 'I', v: 180 }, { l: 'C', v: 860 }, { l: 'SPP', v: 90 }],
      sol: ['LM: 250 = 0,25Y − 50i → i = 0,005Y − 5.', 'Sustituyendo: Y = 1.250 − 50(0,005Y − 5) = 1.500 − 0,25Y → 1,25Y = 1.500 → <b>Y = 1.200</b>.', 'i = 6 − 5 = <b>1</b>; I = 200 − 20 = <b>180</b>.', 'Yd = 1.200 + 50 − 300 = 950 → C = 100 + 760 = <b>860</b>; comprobación 860 + 180 + 160 = 1.200 ✓.', 'SPP = 300 − 160 − 50 = <b>90</b>.'] },
    { tipo: 'casillas', c: 'c) Política fiscal: ΔG = +50', campos: [{ l: 'γ', v: 2, fx: 'αG / (1 + αG·k·b/h)' }, { l: 'Y', v: 1300 }, { l: 'i', v: 1.5 }, { l: 'I', v: 170 }, { l: 'Efecto expulsión en Y', v: 25, fx: 'αG·ΔG − γ·ΔG' }],
      sol: ['γ = 2,5/(1 + 2,5·0,25·20/50) = 2,5/1,25 = <b>2</b>.', 'ΔY = 2·50 = 100 → Y = <b>1.300</b>; i = 0,005·1.300 − 5 = <b>1,5</b>.', 'I = 200 − 30 = <b>170</b>: la inversión cae 10.', 'Sin efecto sobre el tipo, Y habría subido 2,5·50 = 125: se pierden <b>25</b> (= αG·ΔI = 2,5·10).'] },
    { tipo: 'casillas', c: 'd) Política monetaria: Δ(M/P) = +50 (desde el equilibrio inicial)', campos: [{ l: 'Multiplicador monetario', v: 0.8, fx: 'γ·b/h' }, { l: 'Y', v: 1240 }, { l: 'i', v: 0.2 }, { l: 'I', v: 196 }],
      sol: ['γ·b/h = 2·20/50 = <b>0,8</b> → ΔY = 40 → Y = <b>1.240</b>.', 'LM nueva: 300 = 0,25Y − 50i → i = (310 − 300)/50 = <b>0,2</b>.', 'I = 200 − 4 = <b>196</b>: la inversión sube.'] },
    { tipo: 'eleccion', c: 'e) Política mixta', q: '¿Cuánto debería aumentar M/P para que, con ΔG = +50, el tipo de interés siga en 1?', o: ['25', '31,25', '50', '62,5'], a: 1, e: 'Con i = 1 no hay expulsión: Y = 1.200 + 2,5·50 = 1.325. LM: M/P = 0,25·1.325 − 50·1 = 281,25 → +31,25.' },
  ] },
{ id: 'm5e2', t: 'Fórmulas IS-LM (puzle)', f: 'Esquema T5',
  enun: `<p>Construye cada expresión.</p>`,
  pasos: [
    { tipo: 'puzle', c: 'Inversión', lhs: 'I', sol: [['+', 'I0'], ['−', 'b·i']] },
    { tipo: 'puzle', c: 'Demanda de dinero (LM)', lhs: 'M/P', sol: [['+', 'k·Y'], ['−', 'h·i']] },
    { tipo: 'puzle', c: 'Demanda autónoma', lhs: 'A0', sol: [['+', 'C0'], ['+', 'I0'], ['+', 'G0'], ['+', 'c·TR0'], ['−', 'c·T0']] },
  ] },
],
});
