(() => {
/* ---------- gráficos IS-LM en SVG ---------- */
const COL = ['var(--ink)', 'var(--gold)', 'var(--mute)'];
const cross = (a, b) => {
  const [x1, y1, x2, y2] = a, [x3, y3, x4, y4] = b;
  const d = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
  if (Math.abs(d) < 1e-9) return null;
  const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / d;
  return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)];
};
const cl = v => Math.max(3, Math.min(97, v));
let gid = 0;
function G({ L = [], E = [], ax = ['Y', 'i'], cap = '', arrows = [] }) {
  const X = x => 30 + x * 2.1, Y = y => 160 - y * 1.4, id = 'gc' + (++gid);
  const txt = (x, y, s, o = '') => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" style="fill:var(--ink);font:600 11px var(--mono)" ${o}>${s}</text>`;
  const lines = L.map(([x1, y1, x2, y2, , s = 0]) => `<line x1="${X(x1)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y2)}" style="stroke:${COL[s]};stroke-width:2.2${s === 2 ? ';stroke-dasharray:5 4' : ''}"/>`).join('');
  const labs = L.map(([, , x2, y2, l, s = 0]) => l ? txt(X(cl(x2)) + 3, Y(cl(y2)) - 3, l, `style="fill:${COL[s]};font:700 11px var(--mono)"`) : '').join('');
  const pts = E.map(({ a, b, l, g = [] }) => {
    const p = cross(L[a], L[b]); if (!p) return '';
    const px = X(p[0]), py = Y(p[1]);
    return `<line x1="${px}" y1="${py}" x2="${px}" y2="160" style="stroke:var(--mute);stroke-width:1;stroke-dasharray:3 3"/><line x1="30" y1="${py}" x2="${px}" y2="${py}" style="stroke:var(--mute);stroke-width:1;stroke-dasharray:3 3"/>
<circle cx="${px}" cy="${py}" r="3.6" style="fill:var(--gold)"/>${l ? txt(px + 5, py - 6, l) : ''}${g[0] ? txt(px, 173, g[0], 'text-anchor="middle"') : ''}${g[1] ? txt(26, py + 4, g[1], 'text-anchor="end"') : ''}`;
  }).join('');
  const arr = arrows.map(([x1, y1, x2, y2]) => `<line x1="${X(x1)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y2)}" marker-end="url(#${id}a)" style="stroke:var(--gold);stroke-width:1.6"/>`).join('');
  return `<svg class="gfx" viewBox="0 0 262 182" role="img" aria-label="${cap || 'Gráfico IS-LM'}"><defs><clipPath id="${id}"><rect x="30" y="14" width="214" height="146"/></clipPath><marker id="${id}a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--gold)"/></marker></defs>
<line x1="30" y1="160" x2="250" y2="160" style="stroke:var(--ink);stroke-width:1.3"/><line x1="30" y1="160" x2="30" y2="10" style="stroke:var(--ink);stroke-width:1.3"/>
${txt(250, 174, ax[0], 'text-anchor="end"')}${txt(8, 18, ax[1])}<g clip-path="url(#${id})">${lines}${arr}</g>${labs}${pts}</svg>`;
}
const fig = (...gs) => `<div class="gfxrow">${gs.map(([g, c]) => `<figure>${g}<figcaption>${c}</figcaption></figure>`).join('')}</div>`;

/* curvas tipo (coordenadas 0-100) */
const IS = [8, 90, 90, 12, 'IS'];
const LM = [8, 12, 88, 90, 'LM'];
const s = (l, dx, dy, lab, st = 1) => [l[0] + dx, l[1] + dy, l[2] + dx, l[3] + dy, lab, st];
const g = {
  // política monetaria restrictiva normal: LM a la izquierda
  lmIzq: (is = IS, lab = 'IS') => G({ L: [[...is.slice(0, 4), lab], LM, s(LM, -24, 0, 'LM′')], E: [{ a: 0, b: 1, l: 'E₀', g: ['Y₀', 'i₀'] }, { a: 0, b: 2, l: 'E₁', g: ['Y₁', 'i₁'] }] }),
  lmDer: (is = IS) => G({ L: [is, LM, s(LM, 24, 0, 'LM′')], E: [{ a: 0, b: 1, l: 'E₀', g: ['Y₀', 'i₀'] }, { a: 0, b: 2, l: 'E₁', g: ['Y₁', 'i₁'] }] }),
  isIzq: () => G({ L: [IS, LM, s(IS, -24, 0, 'IS′')], E: [{ a: 0, b: 1, l: 'E₀', g: ['Y₀', 'i₀'] }, { a: 2, b: 1, l: 'E₁', g: ['Y₁', 'i₁'] }] }),
  isDer: () => G({ L: [IS, LM, s(IS, 24, 0, 'IS′')], E: [{ a: 0, b: 1, l: 'E₀', g: ['Y₀', 'i₀'] }, { a: 2, b: 1, l: 'E₁', g: ['Y₁', 'i₁'] }] }),
  // LM horizontal (BC fija i o trampa de liquidez)
  lmHsube: (is = IS) => G({ L: [is, [0, 35, 100, 35, 'LM'], [0, 58, 100, 58, 'LM′', 1]], E: [{ a: 0, b: 1, l: 'E₀', g: ['Y₀', 'i₀'] }, { a: 0, b: 2, l: 'E₁', g: ['Y₁', 'i₁'] }] }),
  lmHbaja: () => G({ L: [IS, [0, 58, 100, 58, 'LM'], [0, 35, 100, 35, 'LM′', 1]], E: [{ a: 0, b: 1, l: 'E₀', g: ['Y₀', 'i₀'] }, { a: 0, b: 2, l: 'E₁', g: ['Y₁', 'i₁'] }] }),
  lmHisGiraDer: () => G({ L: [[8, 90, 62, 5, 'IS'], [0, 35, 100, 35, 'LM'], [8, 90, 92, 5, 'IS′', 1]], E: [{ a: 0, b: 1, l: 'E₀', g: ['Y₀', 'i₀'] }, { a: 2, b: 1, l: 'E₁', g: ['Y₁'] }] }),
  lmHisGiraIzq: () => G({ L: [[8, 90, 92, 5, 'IS'], [0, 35, 100, 35, 'LM'], [8, 90, 62, 5, 'IS′', 1]], E: [{ a: 0, b: 1, l: 'E₀', g: ['Y₀', 'i₀'] }, { a: 2, b: 1, l: 'E₁', g: ['Y₁'] }] }),
  lmHisDer: () => G({ L: [IS, [0, 35, 100, 35, 'LM'], s(IS, 24, 0, 'IS′')], E: [{ a: 0, b: 1, l: 'E₀', g: ['Y₀', 'i₀'] }, { a: 2, b: 1, l: 'E₁', g: ['Y₁'] }] }),
  lmHquieta: () => G({ L: [IS, [0, 22, 100, 22, 'LM = LM′']], E: [{ a: 0, b: 1, l: 'E₀ = E₁', g: ['Y₀ = Y₁', 'i mín'] }] }),
  // LM vertical (caso clásico, h = 0)
  lmVisIzq: () => G({ L: [[50, 2, 50, 98, 'LM'], IS, s(IS, -24, 0, 'IS′')], E: [{ a: 1, b: 0, l: 'E₀', g: ['Y₀', 'i₀'] }, { a: 2, b: 0, l: 'E₁', g: ['', 'i₁'] }] }),
  lmVisDer: () => G({ L: [[50, 2, 50, 98, 'LM'], IS, s(IS, 22, 0, 'IS′')], E: [{ a: 1, b: 0, l: 'E₀', g: ['Y₀', 'i₀'] }, { a: 2, b: 0, l: 'E₁', g: ['', 'i₁'] }] }),
  lmVisGiraDer: () => G({ L: [[50, 2, 50, 98, 'LM'], [8, 90, 62, 5, 'IS'], [8, 90, 92, 5, 'IS′', 1]], E: [{ a: 1, b: 0, l: 'E₀', g: ['Y₀', 'i₀'] }, { a: 2, b: 0, l: 'E₁', g: ['', 'i₁'] }] }),
  lmVisGiraIzq: () => G({ L: [[50, 2, 50, 98, 'LM'], [8, 90, 92, 5, 'IS'], [8, 90, 62, 5, 'IS′', 1]], E: [{ a: 1, b: 0, l: 'E₀', g: ['Y₀', 'i₀'] }, { a: 2, b: 0, l: 'E₁', g: ['', 'i₁'] }] }),
  lmVder: () => G({ L: [IS, [40, 2, 40, 98, 'LM'], [64, 2, 64, 98, 'LM′', 1]], E: [{ a: 0, b: 1, l: 'E₀', g: ['Y₀', 'i₀'] }, { a: 0, b: 2, l: 'E₁', g: ['Y₁', 'i₁'] }] }),
  lmVizq: () => G({ L: [IS, [60, 2, 60, 98, 'LM'], [36, 2, 36, 98, 'LM′', 1]], E: [{ a: 0, b: 1, l: 'E₀', g: ['Y₀', 'i₀'] }, { a: 0, b: 2, l: 'E₁', g: ['Y₁', 'i₁'] }] }),
  // IS vertical (b = 0)
  isVlmIzq: () => G({ L: [[50, 2, 50, 98, 'IS'], LM, s(LM, -24, 0, 'LM′')], E: [{ a: 0, b: 1, l: 'E₀', g: ['Y₀', 'i₀'] }, { a: 0, b: 2, l: 'E₁', g: ['', 'i₁'] }] }),
  isVlmHsube: () => G({ L: [[50, 2, 50, 98, 'IS'], [0, 35, 100, 35, 'LM'], [0, 60, 100, 60, 'LM′', 1]], E: [{ a: 0, b: 1, l: 'E₀', g: ['Y₀', 'i₀'] }, { a: 0, b: 2, l: 'E₁', g: ['', 'i₁'] }] }),
  isVderLmH: () => G({ L: [[40, 2, 40, 98, 'IS'], [0, 50, 100, 50, 'LM′'], [64, 2, 64, 98, 'IS′', 1]], E: [{ a: 0, b: 1, l: 'E₀', g: ['Y₀', 'i₁*'] }, { a: 2, b: 1, l: 'E₁', g: ['Y₁'] }] }),
  isVizqLm: () => G({ L: [[60, 2, 60, 98, 'IS'], LM, [36, 2, 36, 98, 'IS′', 1]], E: [{ a: 0, b: 1, l: 'E₁', g: ['Y₁', 'i₁'] }, { a: 2, b: 1, l: 'E₂', g: ['Y₂', 'i₂'] }] }),
  // pendientes extremas
  isPlanaLmIzq: () => G({ L: [[2, 62, 98, 32, 'IS'], LM, s(LM, -24, 0, 'LM′')], E: [{ a: 0, b: 1, l: 'E₀', g: ['Y₀', 'i₀'] }, { a: 0, b: 2, l: 'E₁', g: ['Y₁', 'i₁'] }] }),
  isEmpLmIzq: () => G({ L: [[38, 98, 62, 2, 'IS'], LM, s(LM, -24, 0, 'LM′')], E: [{ a: 0, b: 1, l: 'E₀', g: ['Y₀', 'i₀'] }, { a: 0, b: 2, l: 'E₁', g: ['Y₁', 'i₁'] }] }),
  lmEmpIzq: () => G({ L: [IS, [38, 2, 62, 98, 'LM'], [24, 2, 48, 98, 'LM′', 1]], E: [{ a: 0, b: 1, l: 'E₀', g: ['Y₀', 'i₀'] }, { a: 0, b: 2, l: 'E₁', g: ['Y₁', 'i₁'] }] }),
  lmPlanaIzq: () => G({ L: [IS, [2, 30, 98, 52, 'LM'], [2, 42, 98, 64, 'LM′', 1]], E: [{ a: 0, b: 1, l: 'E₀', g: ['Y₀', 'i₀'] }, { a: 0, b: 2, l: 'E₁', g: ['Y₁', 'i₁'] }] }),
  lmEmpIsDer: () => G({ L: [IS, [38, 2, 62, 98, 'LM'], s(IS, 24, 0, 'IS′')], E: [{ a: 0, b: 1, l: 'E₀', g: ['Y₀', 'i₀'] }, { a: 2, b: 1, l: 'E₁', g: ['Y₁', 'i₁'] }] }),
  // mercado de dinero
  dineroIzq: () => G({ ax: ['M/P, L', 'i'], L: [[60, 2, 60, 98, 'M/P₀'], [36, 2, 36, 98, 'M/P₁', 1], [10, 92, 92, 10, 'L(Y₀)']], E: [{ a: 0, b: 2, l: 'E₀', g: ['', 'i₀'] }, { a: 1, b: 2, l: 'E₁', g: ['', 'i₁'] }] }),
  dineroH: () => G({ ax: ['M/P, L', 'i'], L: [[2, 96, 30, 22, ''], [30, 22, 100, 22, 'L'], [45, 2, 45, 98, 'M/P₀'], [72, 2, 72, 98, 'M/P₁', 1]], E: [{ a: 1, b: 2, l: 'E₀', g: ['', 'i mín'] }, { a: 1, b: 3, l: 'E₁' }] }),
  dineroV: () => G({ ax: ['M/P, L', 'i'], L: [[50, 2, 50, 98, 'M/P = L(Y₀)'], [74, 2, 74, 98, 'L(Y₁)', 2]], E: [] }),
  dineroFijaI: () => G({ ax: ['M/P, L', 'i'], L: [[10, 92, 92, 10, 'L(Y₀)'], [0, 35, 100, 35, ''], [0, 58, 100, 58, '', 1]], E: [{ a: 0, b: 1, l: 'E₀', g: ['M/P₀', 'i₀*'] }, { a: 0, b: 2, l: 'E₁', g: ['M/P₁', 'i₁*'] }] }),
};
const ok = (t) => `<b style="color:var(--ok)">✓</b> ${t}`;

const T6 = {
n: 6, id: 'm6', listo: true, tex: 'croco', tol: 0.01,
titulo: 'Exámenes, simulacros y actividades resueltas (IS-LM)',
sub: 'Preguntas de desarrollo tipo examen: tipo de política, casos extremos (trampa de la liquidez, caso clásico, b = 0, b y h altas o bajas, BC que fija el tipo de interés), análisis gráfico, económico y analítico, proceso causal y conclusión. Incluye el simulacro tipo test de la UIB.',
vars: ['ΔY', 'Δi', 'αG', 'A0', 'b·i', 'k·Y', 'h·i', 'M/P'],

explicacion: [
{ t: '1. Cómo es la pregunta de examen y cómo se contesta', html: `
<p>Todos los exámenes, simulacros y actividades que me has pasado tienen la <b>misma estructura</b>: una política (fiscal o monetaria), un <b>caso especial</b> (una sensibilidad nula, infinita, alta o baja, o el banco central fijando el tipo de interés) y, casi siempre, una <b>segunda política</b> que parte del equilibrio anterior. Cada apartado pide explicarlo <b>gráfica, económica y analíticamente</b>.</p>
<ol>
<li><b>Tipo de política</b>: fiscal o monetaria, expansiva o restrictiva, a qué mercado afecta (bienes o dinero) y a qué curva (IS o LM), y hacia dónde se desplaza o gira.</li>
<li><b>El caso especial</b>: qué significa económicamente, cómo cambia la forma de la curva (y por qué, con su pendiente) y cómo se ve en el mercado de dinero o en la DA.</li>
<li><b>Efecto en el IS-LM</b>:
  <ul><li><i>Gráficamente</i>: dibuja IS y LM, el equilibrio inicial E₀ y el final E₁, con Y₀, Y₁, i₀, i₁ en los ejes.</li>
  <li><i>Económicamente</i>: el <b>proceso causal</b> con flechas (↑, ↓) en el orden correcto, hasta volver a DA = Y y L = M/P.</li>
  <li><i>Analíticamente</i>: las ecuaciones de la IS y la LM, y las expresiones de ΔY y Δi con su signo.</li></ul></li>
<li><b>Segunda política</b>: parte del equilibrio obtenido (renómbralo E₀ si te lo piden) y repite gráfico y proceso causal. Di cómo quedan <b>finalmente</b> Y e i.</li>
<li><b>Conclusión</b>: un párrafo con la eficacia de cada política en ese caso y si hay efecto expulsión (total, parcial o nulo).</li>
</ol>
<div class="note">En la práctica de este tema, cada ejercicio va por esos mismos pasos: eliges el tipo de política, eliges el gráfico correcto entre cuatro, ordenas el proceso causal, eliges la expresión analítica y escribes la conclusión, que se corrige con las ideas clave, la respuesta modelo y la IA.</div>` },
{ t: '2. Las dos formas de hacer política monetaria', html: `
<p><b>a) El BC controla la cantidad de dinero (M/P).</b> Lo hace con operaciones de mercado abierto: si <b>compra</b> bonos o deuda pública, los paga con reservas que crea (↑R → ↑B → ↑M → ↑M/P); si los <b>vende</b>, los compradores pagan con reservas (↓R → ↓B → ↓M → ↓M/P). El mercado fija el tipo de interés y la LM tiene <b>pendiente positiva</b> (k/h); se desplaza en horizontal <b>ΔY = (1/k)·Δ(M/P)</b>.</p>
<p><b>b) El BC controla el tipo de interés (i*).</b> Fija i* y ofrece todo el dinero que se demande a ese tipo: la LM es <b>horizontal en i*</b> y M/P es <b>endógena</b> (M/P = k·Y − h·i*). Si sube i*, la LM sube en paralelo y el BC reduce M/P (nos movemos a lo largo de L). Si sube la renta, sube L y el BC aumenta M/P para mantener el tipo.</p>
${fig([g.lmIzq(), 'Controla M/P: venta de bonos, LM a la izquierda'], [g.lmHsube(), 'Controla i: sube i*, la LM horizontal sube'], [g.dineroFijaI(), 'Mercado de dinero cuando el BC sube i*: ↓M/P a lo largo de L'])}
<p>Con el BC fijando i, <b>la política fiscal es plenamente eficaz</b> (no hay efecto expulsión, igual que en la trampa de la liquidez) y la monetaria actúa directamente: <b>ΔY = −α<sub>G</sub>·b·Δi*</b>.</p>` },
{ t: '3. Los casos especiales: forma de las curvas y eficacia', html: `
<p>Recuerda: <b>IS</b>: Y = α<sub>G</sub>·(A<sub>0</sub> − b·i), pendiente <b>−1/(α<sub>G</sub>·b)</b>. <b>LM</b>: M/P = k·Y − h·i → i = (k/h)·Y − (1/h)·M/P, pendiente <b>k/h</b>.</p>
<div class="tw"><table><thead><tr><th>Caso</th><th>Qué significa</th><th>Curva</th><th>Política fiscal</th><th>Política monetaria</th></tr></thead><tbody>
<tr><td><b>Trampa de la liquidez</b> (h → ∞)</td><td>Con i mínimo todos esperan que suba i: se atesora el dinero, no se compran bonos</td><td>LM horizontal en i mín</td><td>Plenamente eficaz (sin expulsión)</td><td>Ineficaz (ni Y ni i cambian)</td></tr>
<tr><td><b>Caso clásico</b> (h = 0)</td><td>El dinero solo se demanda para transacciones: L = k·Y</td><td>LM vertical en Y₀ = (1/k)·M/P</td><td>Ineficaz: solo cambia i (expulsión total)</td><td>Plenamente eficaz: ΔY = (1/k)·Δ(M/P)</td></tr>
<tr><td><b>h baja</b></td><td>La demanda de dinero reacciona poco a i</td><td>LM muy inclinada</td><td>Poco eficaz (gran expulsión)</td><td>Muy eficaz</td></tr>
<tr><td><b>b = 0</b> (restricciones de liquidez)</td><td>La inversión no reacciona a i</td><td>IS vertical en Y = α<sub>G</sub>·A<sub>0</sub></td><td>Plenamente eficaz</td><td>Ineficaz (solo cambia i)</td></tr>
<tr><td><b>b muy alta</b></td><td>Una pequeña subida de i reduce mucho la inversión</td><td>IS muy plana</td><td>Poco eficaz</td><td>Muy eficaz: ΔY → (1/k)·Δ(M/P), Δi → 0</td></tr>
<tr><td><b>b baja</b></td><td>La inversión reacciona poco a i</td><td>IS muy inclinada</td><td>Eficaz</td><td>Menos eficaz: Y cae menos, i sube más</td></tr>
<tr><td><b>El BC fija i</b></td><td>M/P endógena</td><td>LM horizontal en i*</td><td>Plenamente eficaz</td><td>ΔY = −α<sub>G</sub>·b·Δi*</td></tr>
</tbody></table></div>
${fig([g.dineroH(), 'Trampa: L horizontal en i mín; ↑M/P no baja i'], [g.dineroV(), 'Clásico: L vertical; solo hay equilibrio con Y₀'], [g.isVlmIzq(), 'b = 0: IS vertical; la PM solo cambia i'])}
<p class="note">Regla para recordar: <b>cuanto mayor es h, más eficaz la fiscal y menos la monetaria</b>; <b>cuanto mayor es b, más eficaz la monetaria y menos la fiscal</b>.</p>` },
{ t: '4. Cómo mueve cada política la DA, la IS y la LM', html: `
<div class="tw"><table><thead><tr><th>Política</th><th>DA</th><th>IS</th><th>Desplazamiento</th></tr></thead><tbody>
<tr><td>↑G o ↓G</td><td>Paralela (cambia A<sub>0</sub>)</td><td>Paralela a la derecha / izquierda</td><td>ΔY = α<sub>G</sub>·ΔG</td></tr>
<tr><td>↑Tr o ↓Tr (pensiones, transferencias)</td><td>Paralela: A<sub>0</sub>′ = A<sub>0</sub> + c·ΔTr</td><td>Paralela</td><td>ΔY = α<sub>G</sub>·c·ΔTr</td></tr>
<tr><td>↓t (rebaja de impuestos)</td><td>Gira: más inclinada, pendiente c(1 − t) ↑</td><td>Gira: más plana y a la derecha (↑α<sub>G</sub>), pivota en A<sub>0</sub>/b del eje i</td><td>ΔY = (α<sub>G1</sub> − α<sub>G0</sub>)·(A<sub>0</sub> − b·i)</td></tr>
<tr><td>↑t</td><td>Gira: más plana</td><td>Más inclinada y a la izquierda (↓α<sub>G</sub>)</td><td>idem, negativo</td></tr>
<tr><td>↓c (propensión a consumir)</td><td>Más plana (y A<sub>0</sub> baja si hay c·Tr o c·T<sub>0</sub>)</td><td>Más inclinada y a la izquierda (↓α<sub>G</sub>)</td><td>idem, negativo</td></tr>
<tr><td>Compra de bonos o deuda</td><td colspan="2">↑M/P: LM a la derecha (si el BC controla M/P)</td><td>ΔY = (1/k)·Δ(M/P) horizontal</td></tr>
<tr><td>Venta de bonos o deuda</td><td colspan="2">↓M/P: LM a la izquierda</td><td>ídem, negativo</td></tr>
<tr><td>↑i* (el BC fija i)</td><td colspan="2">LM horizontal sube; el BC reduce M/P</td><td>ΔY = −α<sub>G</sub>·b·Δi*</td></tr>
</tbody></table></div>
${fig([g.lmHisGiraDer(), '↓t con LM horizontal: la IS gira y Y sube'], [g.lmVisDer(), '↑G o ↑Tr con LM vertical: solo sube i'])}` },
{ t: '5. Las expresiones analíticas', html: `
<p><b>Solución general</b> (sustituyendo la LM en la IS):</p>
<p style="font-family:var(--mono)"><b>Y = [α<sub>G</sub> / (h + α<sub>G</sub>·b·k)] · (h·A<sub>0</sub> + b·M/P)</b></p>
<p style="font-family:var(--mono)">ΔY (fiscal) = [α<sub>G</sub>·h / (h + α<sub>G</sub>·b·k)] · ΔA<sub>0</sub> &nbsp;&nbsp; ΔY (monetaria) = [α<sub>G</sub>·b / (h + α<sub>G</sub>·b·k)] · Δ(M/P)</p>
<ul>
<li><b>Trampa (LM horizontal en i mín) o BC fija i*</b>: Y = α<sub>G</sub>·(A<sub>0</sub> − b·i*). Si cambia t: ΔY = (α<sub>G1</sub> − α<sub>G0</sub>)·(A<sub>0</sub> − b·i*), Δi = 0. Si cambia G: ΔY = α<sub>G</sub>·ΔG. Si el BC cambia i*: ΔY = −α<sub>G</sub>·b·Δi*. Con el BC fijando i, además ΔM/P = k·ΔY.</li>
<li><b>Caso clásico (h = 0)</b>: Y₀ = (1/k)·M/P, ΔY = 0 ante la fiscal. De la IS, i = A<sub>0</sub>/b − Y/(α<sub>G</sub>·b): con ↑G, Δi = ΔG/b; con ↑Tr, Δi = c·ΔTr/b y ΔI = −c·ΔTr (expulsión total); con un cambio de t o c, Δi = (Y₀/b)·(1/α<sub>G0</sub> − 1/α<sub>G1</sub>).</li>
<li><b>b = 0</b>: Y = α<sub>G</sub>·A<sub>0</sub>. La monetaria da ΔY = 0 y, de la LM, Δi = −(1/h)·Δ(M/P). La fiscal da ΔY = α<sub>G</sub>·ΔA<sub>0</sub>.</li>
<li><b>b → ∞</b>: ΔY → (1/k)·Δ(M/P) y Δi = [k·ΔY − Δ(M/P)]/h → 0.</li>
</ul>` },
{ t: '6. Procesos causales tipo', html: `
<p>El proceso causal es lo que más puntúa en la parte económica. Estos son los encadenamientos que se repiten:</p>
<ul>
<li><b>Venta de bonos</b>: ↓R → ↓B → ↓M → ↓M/P → M/P &lt; L → se venden bonos → ↓Pb → ↑i → ↓I → ↓DA → DA &lt; Y → ↓Y → ↓L (frena la subida de i) → hasta DA = Y y L = M/P.</li>
<li><b>Compra de bonos</b>: ↑R → ↑B → ↑M → ↑M/P → M/P &gt; L → se compran bonos → ↑Pb → ↓i → ↑I → ↑DA → ↑Y → ↑L → hasta L = M/P.</li>
<li><b>Fiscal expansiva con LM normal</b>: ↑G → ↑DA → DA &gt; Y → ↑Y → ↑L → L &gt; M/P → se venden bonos → ↓Pb → ↑i → ↓I (efecto expulsión).</li>
<li><b>El BC fija i</b>: ↑Y → ↑L → el BC ↑M/P para mantener i* → i no varía → no hay ↓I.</li>
<li><b>Trampa</b>: ↑M/P → M/P &gt; L → no se compran bonos (se atesora) → Pb e i no cambian → I, DA e Y no cambian.</li>
<li><b>Rebaja de impuestos</b>: ↓t → ↑Yd → ↑C → ↑DA → DA &gt; Y → ↑Y.</li>
</ul>` },
{ t: '7. Correcciones a las soluciones que me has pasado', html: `
<ul>
<li><b>1ª convocatoria 2026, apartado d</b>: la solución dice que, tras bajar t, «la inversión es más sensible al tipo de interés y la renta cae más». La sensibilidad de la inversión (b) no cambia: la inversión cae lo mismo (b·Δi*). La renta cae más porque ahora el <b>multiplicador α<sub>G1</sub> es mayor</b>: ΔY = −α<sub>G1</sub>·b·Δi*. En la app está explicado así.</li>
<li><b>2º parcial diciembre 2025, apartado 4</b>: escribe ΔY = −c·α<sub>G</sub>·ΔTr. Si ΔTr es la variación de las transferencias (negativa al bajar las pensiones), lo correcto es <b>ΔY = α<sub>G</sub>·c·ΔTr &lt; 0</b>; la expresión de la solución solo vale si ΔTr es el importe del recorte en positivo.</li>
<li><b>Actividad 4</b>: dice que al bajar c la DA «parte de un origen menor». Eso solo ocurre si A<sub>0</sub> incluye términos con c (c·Tr<sub>0</sub> o −c·T<sub>0</sub>); si no, la DA solo gira.</li>
</ul>` },
{ t: '8. El simulacro de la UIB', html: `
<p>Uno de los PDFs es un simulacro tipo test de la <b>Universidad de las Illes Balears</b>, no de tu temario. Tiene 30 preguntas y 5 de bonus, con solucionario.</p>
<ul>
<li>Las preguntas de <b>temas que sí tienes</b> están también en el test de su tema: tasas de paro y actividad, tipos de paro y curva de Phillips (tema 1); contabilidad nacional, IPC y valor añadido (tema 2); multiplicador monetario y balance del banco central (tema 4); efecto expulsión con el BC fijando i y mecanismo de transmisión (tema 5).</li>
<li>El resto (modelo WS-PS, curva de Beveridge, teorías del consumo e inversión, regla de Taylor, sostenibilidad de la deuda) es de <b>otro temario</b>. Está en dos ejercicios de esta práctica, por si te sirve, pero no es materia de tu examen salvo que tu profesor lo haya dado.</li>
</ul>` },
],

esquema: {
intro: `<p>Una plantilla para todas las preguntas de desarrollo: identifica la política, aplica la forma de la curva del caso especial, mueve las curvas y explica con el proceso causal. Después repite con la segunda política.</p>`,
registros: ['Tipo de política', 'Caso especial', 'Gráfico IS-LM', 'Proceso causal', 'Analítica', 'Segunda política', 'Conclusión'],
casos: [
{ k: 'A', t: 'Paso 1: ¿qué política es?',
  mapa: `<div class="mgrid"><div><div class="tt">Fiscal · mercado de bienes · IS</div><div class="eq">↑G, ↑Tr → IS paralela →</div><div class="eq">↓t → IS gira, más plana →</div><div class="sm">restrictivas: al revés · ↓c: IS más inclinada ←</div></div>
<div><div class="tt">Monetaria · mercado de dinero · LM</div><div class="eq">compra de bonos → ↑M/P → LM →</div><div class="eq">venta de bonos → ↓M/P → LM ←</div><div class="sm">BC fija i: LM horizontal; ↑i* → LM sube</div></div></div>` },
{ k: 'B', t: 'Paso 2: el caso especial',
  mapa: `<div class="mgrid"><div><div class="tt">Sobre la LM (h)</div><div class="eq">h → ∞ <span class="hl">LM horizontal</span></div><div class="eq">h = 0 <span class="hl">LM vertical</span></div><div class="eq">h baja <span class="hl">LM empinada</span></div></div>
<div><div class="tt">Sobre la IS (b)</div><div class="eq">b = 0 <span class="hl">IS vertical</span></div><div class="eq">b alta <span class="hl">IS plana</span></div><div class="eq">b baja <span class="hl">IS empinada</span></div></div></div>
<div class="eq"><span class="nt">Pendientes: IS −1/(αG·b) · LM k/h</span></div>`,
  formulas: [['Pendiente IS', '−1/(αG·b)'], ['Pendiente LM', 'k/h'], ['LM clásica', 'Y0 = (1/k)·M/P'], ['IS con b = 0', 'Y = αG·A0']] },
{ k: 'C', t: 'Paso 3: el gráfico',
  mapa: fig([g.lmVisDer(), 'h = 0 y ↑G: Y igual, ↑i'], [g.lmHisDer(), 'LM horizontal y ↑G: ↑Y, i igual'], [g.isVlmIzq(), 'b = 0 y venta de bonos: Y igual, ↑i'], [g.isPlanaLmIzq(), 'b alta y venta de bonos: ↓↓Y, ↑i poco']) },
{ k: 'D', t: 'Paso 4: proceso causal',
  pasos: ['Empieza por el instrumento (↑G, ↓t, venta de bonos, ↑i*).', 'Sigue por el mercado al que afecta directamente (DA en bienes; M/P y L en dinero).', 'Cruza al otro mercado (i → I → DA; o Y → L → i).', 'Para en el caso especial: «i no varía», «I no varía (b = 0)», «Y vuelve a Y₀».', 'Cierra con DA = Y y L = M/P.'] },
{ k: 'E', t: 'Paso 5: analítica',
  mapa: `<div class="eq"><span class="box">Y = [αG/(h + αG·b·k)]·(h·A0 + b·M/P)</span></div>
<div class="mgrid"><div><div class="eq">LM horizontal: <span class="hl">ΔY = αG·ΔA0</span>, Δi = 0</div><div class="eq">BC sube i*: <span class="hl">ΔY = −αG·b·Δi*</span></div></div><div><div class="eq">h = 0: <span class="hl">ΔY = 0</span>, Δi = ΔA0/b</div><div class="eq">b = 0: <span class="hl">ΔY = 0</span>, Δi = −Δ(M/P)/h</div></div></div>`,
  formulas: [['ΔY con ↓t (LM horizontal)', '(αG1 − αG0)·(A0 − b·i*)'], ['Δi con ↑Tr (h = 0)', 'c·ΔTr / b'], ['Δi con cambio de αG (h = 0)', '(Y0/b)·(1/αG0 − 1/αG1)'], ['ΔY con b → ∞', '(1/k)·Δ(M/P)']] },
],
claves: ['Mayor h: más eficaz la fiscal y menos la monetaria.', 'Mayor b: más eficaz la monetaria y menos la fiscal.', 'Si el BC fija i, la LM es horizontal y la fiscal es plenamente eficaz (como en la trampa).', 'En la segunda política, parte siempre del equilibrio obtenido antes.', 'Termina diciendo cómo quedan Y e i y si hay efecto expulsión.'],
},

test: [
{ q: 'Una venta de deuda pública por parte del BCE es…', o: ['Una política monetaria restrictiva que desplaza la LM a la izquierda', 'Una política fiscal restrictiva que desplaza la IS a la izquierda', 'Una política monetaria expansiva', 'Una política que desplaza la IS y la LM a la vez'], a: 0, e: 'Los compradores pagan con reservas: ↓R → ↓B → ↓M/P. Afecta al mercado de dinero.', f: '1ª convocatoria 2025', k: 'caso' },
{ q: 'Si la sensibilidad de la demanda de dinero al tipo de interés es nula (h = 0), la LM es…', o: ['Vertical en Y₀ = (1/k)·M/P', 'Horizontal', 'Muy plana', 'Con pendiente negativa'], a: 0, e: 'L = k·Y: solo hay equilibrio monetario con una renta, sea cual sea i.', f: 'Simulacro 1', k: 'teoria' },
{ q: 'En la trampa de la liquidez…', o: ['La LM es horizontal en i mínimo y la política monetaria es ineficaz', 'La LM es vertical y la política fiscal es ineficaz', 'La IS es vertical', 'La política fiscal es ineficaz'], a: 0, e: 'h → ∞: el dinero nuevo se atesora y el tipo no baja.', f: 'Simulacro 3', k: 'teoria' },
{ q: 'Si la sensibilidad de la inversión al tipo de interés es nula (b = 0), la IS es…', o: ['Vertical en Y = αG·A0', 'Horizontal', 'Muy plana', 'Igual que siempre'], a: 0, e: 'La pendiente −1/(αG·b) tiende a infinito.', f: 'Simulacro 2', k: 'teoria' },
{ q: 'Si el banco central controla el tipo de interés, la LM es…', o: ['Horizontal en i*, y M/P es endógena', 'Vertical', 'Con pendiente k/h', 'Inexistente'], a: 0, e: 'El BC ofrece todo el dinero que se demande a i*: M/P = k·Y − h·i*.', f: '1ª convocatoria 2026', k: 'teoria' },
{ q: 'Una bajada del tipo impositivo t…', o: ['Gira la DA (más inclinada) y la IS (más plana, a la derecha)', 'Desplaza la DA en paralelo', 'Desplaza la LM', 'Hace la IS más inclinada'], a: 0, e: 'Sube c(1 − t) y sube αG; la pendiente de la IS, −1/(αG·b), baja en valor absoluto.', f: 'Actividad 3', k: 'caso' },
{ q: 'Un aumento de las transferencias a las familias desplaza la IS…', o: ['En paralelo a la derecha, ΔY = αG·c·ΔTr', 'Girándola', 'A la izquierda', 'No la mueve: mueve la LM'], a: 0, e: 'A0′ = A0 + c·ΔTr.', f: 'Simulacro 4', k: 'formula' },
{ q: 'Caso clásico y aumento de las transferencias:', o: ['Y no cambia, sube i y la inversión cae justo lo que sube el consumo', 'Sube Y, i no cambia', 'Baja i', 'Sube Y y sube i'], a: 0, e: 'Δi = c·ΔTr/b y ΔI = −c·ΔTr: efecto expulsión total.', f: 'Simulacro 4', k: 'caso' },
{ q: 'Trampa de la liquidez y bajada de impuestos:', o: ['Sube Y y no cambia i: la política fiscal es plenamente eficaz', 'No cambia Y y sube i', 'Baja Y', 'Sube i y baja la inversión'], a: 0, e: 'ΔY = (αG1 − αG0)·(A0 − b·i0) > 0 y Δi = 0.', f: 'Simulacro 3', k: 'caso' },
{ q: 'El BC sube el tipo de interés y b = 0:', o: ['La renta no cambia; solo sube i', 'La renta baja mucho', 'La renta sube', 'Baja i'], a: 0, e: 'ΔY = −αG·b·Δi* = 0: la inversión no reacciona.', f: 'Simulacro 2', k: 'caso' },
{ q: 'Venta de bonos con h baja (LM muy inclinada):', o: ['El tipo de interés sube mucho y la renta cae más: la PM es muy eficaz', 'La renta casi no cambia', 'El tipo de interés baja', 'La renta sube'], a: 0, e: 'Con h baja hace falta una gran subida de i para reequilibrar el mercado de dinero.', f: 'Actividad 2', k: 'caso' },
{ q: 'Con h baja, una política fiscal expansiva…', o: ['Tiene poco efecto sobre Y: gran efecto expulsión', 'Es plenamente eficaz', 'No cambia i', 'Desplaza la LM'], a: 0, e: 'Al subir Y, i sube mucho y expulsa inversión.', f: 'Actividad 2', k: 'caso' },
{ q: 'Venta de deuda con b muy alta (IS muy plana):', o: ['La renta cae mucho y el tipo de interés sube muy poco', 'La renta no cambia', 'El tipo sube mucho y la renta cae poco', 'Sube la renta'], a: 0, e: 'ΔY → (1/k)·Δ(M/P) y Δi → 0.', f: '1ª convocatoria 2025', k: 'caso' },
{ q: 'La solución general del modelo IS-LM es Y = …', o: ['[αG/(h + αG·b·k)]·(h·A0 + b·M/P)', 'αG·(A0 − b·i)', '(1/k)·M/P', '[αG/(1 + αG·k·b/h)]·A0 + M/P'], a: 0, e: 'Se sustituye i = (k·Y − M/P)/h en la IS.', f: '1ª convocatoria 2025', k: 'formula' },
{ q: 'Caso clásico y bajada de t: Δi =', o: ['(Y0/b)·(1/αG0 − 1/αG1) > 0', '0', 'ΔG/b', '−(1/h)·Δ(M/P)'], a: 0, e: 'Y no cambia; de la IS i = A0/b − Y0/(αG·b) y αG sube.', f: 'Actividad 3', k: 'formula' },
{ q: 'b = 0 y venta de deuda: Δi =', o: ['−(1/h)·Δ(M/P) > 0', '0', 'ΔG/b', '(1/k)·Δ(M/P)'], a: 0, e: 'Con ΔY = 0, de la LM: i = (k/h)·Y − (1/h)·M/P.', f: '2º parcial diciembre 2025', k: 'formula' },
{ q: 'Si el BC fija i y baja t, ¿qué hace el BC en el mercado de dinero?', o: ['Aumenta M/P: ΔM/P = k·ΔY', 'Reduce M/P', 'No hace nada', 'Vende bonos'], a: 0, e: 'Al subir Y sube L; para que no suba i, el BC acomoda la demanda.', f: '1ª convocatoria 2026', k: 'caso' },
{ q: 'Caso clásico y compra de bonos del BC:', o: ['LM vertical a la derecha: sube Y y baja i; PM plenamente eficaz', 'No cambia nada', 'Sube i', 'Baja Y'], a: 0, e: 'ΔY = (1/k)·Δ(M/P).', f: 'Simulacro 4', k: 'caso' },
{ q: 'Una reducción de las pensiones es…', o: ['Una política fiscal restrictiva: ↓Tr, IS a la izquierda', 'Una política monetaria', 'Una política fiscal expansiva', 'Un estabilizador automático'], a: 0, e: '↓Tr → ↓Yd → ↓C → ↓DA.', f: '2º parcial diciembre 2025', k: 'caso' },
{ q: 'Si el BCE sube los tipos y después el gobierno baja los impuestos (con el BC fijando i):', o: ['La rebaja fiscal compensa total o parcialmente la caída de la renta, sin efecto expulsión', 'La rebaja no tiene efecto', 'La renta cae todavía más', 'Sube el tipo de interés'], a: 0, e: 'LM horizontal: la fiscal es plenamente eficaz.', f: '2º parcial diciembre 2026', k: 'caso' },
{ q: 'Al subir t (con el BC fijando i), la IS…', o: ['Se hace más inclinada y se desplaza a la izquierda, girando sobre A0/b', 'Se desplaza en paralelo a la derecha', 'Se hace más plana', 'No cambia'], a: 0, e: 'Baja αG.', f: 'Actividad 5', k: 'teoria' },
{ q: 'Con b pequeña, una política monetaria restrictiva (el BC controla M/P)…', o: ['Reduce poco la renta y sube mucho el tipo de interés: es menos eficaz', 'Reduce mucho la renta', 'No cambia el tipo', 'Sube la renta'], a: 0, e: 'IS muy inclinada.', f: 'Actividad 1', k: 'caso' },
],

ejercicios: [
/* ---------------- ACTIVIDAD 1 ---------------- */
{ id: 'm6a1', t: 'Actividad 1 · PM restrictiva controlando M/P o i, con b pequeña', f: 'Actividad 1 (2026)',
  enun: `<p>Efecto de una <b>política monetaria restrictiva</b> si el BC controla la cantidad de dinero o los tipos de interés. Determine cómo afecta una <b>reducción de la sensibilidad de la inversión al tipo de interés</b> al equilibrio.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'a) Opciones del BC', q: 'Si el BC controla la cantidad de dinero, la LM…', o: ['Tiene pendiente positiva y se desplaza cuando cambia M/P; el mercado fija i', 'Es horizontal en el tipo que fija el BC', 'Es vertical', 'Tiene pendiente negativa'], a: 0, e: 'Si controla el tipo de interés, en cambio, la LM es horizontal y se desplaza arriba o abajo cuando cambia i; M/P la determina el mercado.' },
    { tipo: 'eleccion', c: 'b) PM restrictiva controlando M/P con b pequeña', q: '¿Qué gráfico es el correcto?', o: [g.isEmpLmIzq(), g.isPlanaLmIzq(), g.lmDer([38, 98, 62, 2, 'IS']), g.isIzq()], a: 0, e: 'Con b pequeña la IS es muy inclinada (pendiente −1/(αG·b)). La LM se desplaza a la izquierda en (1/k)·Δ(M/P): la renta cae poco y el tipo de interés sube mucho.' },
    { tipo: 'cadena', c: 'b) Proceso causal controlando M/P', q: 'Ordena desde la venta de bonos hasta el nuevo equilibrio.', sol: ['El BC vende bonos', '↓R', '↓B', '↓M/P', 'M/P &lt; L', '↑i', '↓I (poco: b pequeña)', '↓DA', 'DA &lt; Y', '↓Y', '↓L', '↓i en parte, hasta DA = Y y L = M/P'], extra: ['↑M/P', '↑I', 'M/P &gt; L'], e: 'La caída de la renta reduce la demanda de dinero y compensa en parte la subida inicial de i.' },
    { tipo: 'eleccion', c: 'c) PM restrictiva controlando i', q: 'Si el BC controla el tipo de interés y lo sube…', o: ['La LM horizontal sube; la renta baja moviéndose a lo largo de la IS y M/P baja (es endógena)', 'La LM se desplaza a la izquierda y el mercado fija i', 'La IS se desplaza a la izquierda', 'La renta no cambia'], a: 0, e: `${fig([g.lmHsube([38, 98, 62, 2, 'IS']), 'IS inclinada (b pequeña): Y cae poco'])}La demanda de dinero baja y el BC reduce M/P: ↑i → ↓I → ↓DA → DA &lt; Y → ↓Y → ↓L → ↓M/P.` },
    { tipo: 'eleccion', c: 'c) b pequeña con el BC fijando i', q: 'Frente a una b normal, con b pequeña la misma subida de i…', o: ['Reduce menos la renta (Y₁′ > Y₁) con el mismo tipo de interés', 'Reduce más la renta', 'Sube menos el tipo de interés', 'No cambia la renta'], a: 0, e: 'ΔY = −αG·b·Δi*: con b menor, la inversión cae menos y la renta también.' },
    { tipo: 'cadena', c: 'd) Dónde actúa b en el proceso causal (control de i)', q: 'Ordena el proceso cuando el BC sube el tipo de interés.', sol: ['El BC sube i', '↓I (poco: b pequeña)', '↓DA (poco)', 'DA &lt; Y', '↓Y (poco)', 'hasta DA = Y'], extra: ['↓M/P', '↑I', 'M/P &lt; L'], e: 'Con el control de M/P, b actúa en el mismo sitio: entre ↑i y ↓I.' },
    { tipo: 'redacta', c: 'e) Resuma y concluya', q: 'Escribe la conclusión de la actividad.', ck: [['restrictiv', 'Política monetaria restrictiva'], ['sube|aument|↑', 'Sube el tipo de interés'], ['renta', 'Baja la renta'], ['inclinad|empinad|pendiente', 'La IS es más inclinada con b pequeña'], ['menos eficaz', 'La PM es menos eficaz']],
      modelo: 'Ante una política monetaria restrictiva el resultado es el mismo en ambos casos: <b>sube el tipo de interés y baja la renta</b>. Si el BC controla M/P, la LM se desplaza en paralelo a la izquierda y el tipo de interés lo fija el mercado de dinero. Si controla i, la LM horizontal sube y la renta se mueve a lo largo de la IS. Cuando la sensibilidad de la inversión al tipo de interés es menor, la <b>IS es más inclinada</b>, la inversión reacciona menos a la subida de i y la renta cae menos: la <b>política monetaria es menos eficaz</b>.' },
  ] },

/* ---------------- ACTIVIDAD 2 ---------------- */
{ id: 'm6a2', t: 'Actividad 2 · Venta de bonos con h baja y después ↑G', f: 'Actividad 2 (2026)',
  enun: `<p>Analice el efecto de una <b>venta de bonos por parte del BC</b> si la <b>sensibilidad de la demanda de dinero al tipo de interés es baja</b>. Después, el gobierno <b>aumenta el gasto en infraestructuras ferroviarias</b>.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'a) Tipo de política', q: 'Una venta de bonos por parte del BC es…', o: ['Una operación de mercado abierto de política monetaria restrictiva: ↓M/P y la LM se desplaza a la izquierda', 'Una política fiscal restrictiva: la IS se desplaza a la izquierda', 'Una política monetaria expansiva', 'Una política que no afecta a la LM'], a: 0, e: 'Los compradores pagan con reservas de los bancos: ↓R → ↓B (B = R + E) → ↓M/P. Afecta a la IS solo de forma indirecta, a través de i.' },
    { tipo: 'eleccion', c: 'b) h baja y la LM', q: 'Con h baja, la curva LM…', o: ['Es más inclinada: su pendiente k/h es mayor', 'Es más plana', 'Es horizontal', 'No cambia'], a: 0, e: 'L = k·Y − h·i → i = (k/h)·Y − (1/h)·M/P. La L también es más empinada (pendiente −1/h). Si varía la renta, i tiene que variar mucho para reequilibrar el mercado de dinero.' },
    { tipo: 'eleccion', c: 'c y d) Efecto en el IS-LM', q: '¿Qué gráfico representa la venta de bonos con h baja?', o: [g.lmEmpIzq(), g.lmPlanaIzq(), g.lmEmpIsDer(), g.isIzq()], a: 0, e: 'La LM muy inclinada se desplaza a la izquierda: el tipo de interés sube mucho y la renta cae más que con una LM normal (Y₂ &lt; Y₁). La política monetaria es <b>más eficaz</b>.' },
    { tipo: 'cadena', c: 'd) Proceso causal', q: 'Ordena el proceso causal de la venta de bonos.', sol: ['El BC vende bonos', '↓R', '↓M/P', 'M/P &lt; L', '↓Pb', '↑i (mucho: h baja)', '↓I', '↓DA', 'DA &lt; Y', '↓Y', '↓L', '↓i en parte, hasta M/P = L'], extra: ['↑Pb', '↑I', '↑M/P'] },
    { tipo: 'eleccion', c: 'e) Después, ↑G en infraestructuras', q: 'Con h baja, el aumento del gasto público…', o: ['Desplaza la IS a la derecha, sube mucho i y hay gran efecto expulsión: Y sube poco', 'Sube mucho Y sin que cambie i', 'No cambia Y y baja i', 'Desplaza la LM a la derecha'], a: 0, e: `${fig([g.lmEmpIsDer(), 'LM empinada: ↑G sube sobre todo i'])}` },
    { tipo: 'cadena', c: 'e) Proceso causal de la política fiscal', q: 'Ordena el proceso causal del aumento del gasto.', sol: ['↑G', '↑DA', 'DA &gt; Y', '↑Y', '↑L', 'L &gt; M/P', '↑i (mucho)', '↓I (efecto expulsión)'], extra: ['↓i', '↑M/P', '↑I'] },
    { tipo: 'redacta', c: 'f) Concluya', q: 'Escribe la conclusión.', ck: [['empinad|inclinad|pendiente', 'LM muy empinada con h baja'], ['sube mucho|↑↑|mucho', 'El tipo de interés sube mucho'], ['muy eficaz|más eficaz', 'La PM es muy eficaz'], ['expulsi', 'Gran efecto expulsión de la PF'], ['poco efecto|poco eficaz|sube poco', 'La PF tiene poco efecto sobre Y']],
      modelo: 'Con una sensibilidad baja de la demanda de dinero al tipo de interés, la <b>LM es muy empinada</b>. Por eso una venta de bonos hace <b>subir mucho el tipo de interés</b> y reduce más la renta: la <b>política monetaria es muy eficaz</b>. En el caso de las infraestructuras, sube mucho i y provoca un <b>gran efecto expulsión</b> de la inversión privada, por lo que la política fiscal tiene <b>poco efecto sobre la renta</b>.' },
  ] },

/* ---------------- ACTIVIDAD 3 ---------------- */
{ id: 'm6a3', t: 'Actividad 3 · ↓t en la trampa de la liquidez y en el caso clásico', f: 'Actividad 3 (2026)',
  enun: `<p>Analice gráfica, económica y analíticamente el efecto de una <b>disminución del tipo impositivo</b>, en el caso de la <b>trampa de la liquidez</b> y en el <b>caso clásico</b>. Después el BC <b>disminuye la cantidad de dinero</b>.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'a) ↓t en la DA y la IS', q: '¿Cómo afecta una bajada del tipo impositivo?', o: ['La DA se hace más inclinada (pendiente c(1 − t)) y la IS más plana y a la derecha (↑αG)', 'La DA y la IS se desplazan en paralelo', 'La IS se hace más inclinada y se desplaza a la izquierda', 'Solo se mueve la LM'], a: 0, e: '↓t → ↑Yd → ↑C → ↑DA → DA &gt; Y → ↑Y. Para cada tipo de interés la renta es mayor.' },
    { tipo: 'eleccion', c: 'b) Los dos casos extremos', q: 'En la trampa de la liquidez la LM es ___ y en el caso clásico es ___.', o: ['horizontal (h → ∞) / vertical (h = 0)', 'vertical / horizontal', 'horizontal / horizontal', 'con pendiente positiva / vertical'], a: 0, e: `${fig([g.dineroH(), 'Trampa: L horizontal'], [g.dineroV(), 'Clásico: L vertical'])}En el clásico, si la renta fuera Y₁, L(Y₁) no cortaría nunca a M/P.` },
    { tipo: 'eleccion', c: 'c) ↓t en la trampa de la liquidez', q: '¿Qué gráfico es el correcto?', o: [g.lmHisGiraDer(), g.lmVisGiraDer(), g.lmHisGiraIzq(), g.lmHsube()], a: 0, e: 'La IS gira (más plana) y se desplaza a la derecha; con la LM horizontal, el equilibrio está al mismo tipo de interés con más renta (Y₁ &gt; Y₀). No hay efecto expulsión.' },
    { tipo: 'eleccion', c: 'c) Analíticamente (trampa)', q: 'En la trampa de la liquidez…', o: ['ΔY = (αG1 − αG0)·(A0 − b·i0) > 0 y Δi = 0', 'ΔY = 0 y Δi > 0', 'ΔY = αG·ΔG y Δi > 0', 'ΔY = (1/k)·Δ(M/P)'], a: 0, e: 'IS inicial Y₀ = αG0·(A0 − b·i0); final Y₁ = αG1·(A0 − b·i0), con αG1 &gt; αG0 porque baja 1 − c(1 − t).' },
    { tipo: 'eleccion', c: 'd) ↓t en el caso clásico', q: '¿Qué gráfico es el correcto?', o: [g.lmVisGiraDer(), g.lmHisGiraDer(), g.lmVisGiraIzq(), g.lmVder()], a: 0, e: 'Con la LM vertical, la renta no cambia y sube el tipo de interés: la inversión cae justo lo que sube el consumo (expulsión total).' },
    { tipo: 'cadena', c: 'd) Proceso causal (clásico)', q: 'Ordena el proceso causal en el caso clásico.', sol: ['↓t', '↑Yd', '↑C', '↑DA', 'DA &gt; Y', '↑Y', '↑L', 'L &gt; M/P', 'Se venden bonos', '↓Pb', '↑i', '↓I (expulsión total)'], extra: ['↑Pb', '↓i', '↑M/P'] },
    { tipo: 'eleccion', c: 'd) Analíticamente (clásico)', q: 'En el caso clásico…', o: ['ΔY = 0 y Δi = (Y0/b)·(1/αG0 − 1/αG1) > 0', 'ΔY > 0 y Δi = 0', 'ΔY = 0 y Δi < 0', 'ΔY = 0 y Δi = ΔG/b'], a: 0, e: 'De la IS, i = A0/b − Y0/(αG·b). Como αG1 &gt; αG0, Y0/αG1 &lt; Y0/αG0 y el tipo sube.' },
    { tipo: 'eleccion', c: 'f) Después el BC reduce la cantidad de dinero', q: '¿Qué ocurre en cada caso?', o: ['Trampa: no cambian Y ni i (PM ineficaz). Clásico: la LM se desplaza a la izquierda, baja Y y sube i (PM plenamente eficaz)', 'Trampa: baja Y. Clásico: no cambia Y', 'En los dos baja Y lo mismo', 'En los dos sube Y'], a: 0, e: `${fig([g.lmHquieta(), 'Trampa: la LM no se mueve'], [g.lmVizq(), 'Clásico: LM vertical a la izquierda'])}` },
    { tipo: 'redacta', c: 'e y g) Compare y concluya', q: 'Compara los dos casos y concluye.', ck: [['plana', 'La IS se hace más plana'], ['trampa', 'Trampa: Y sube, i no cambia'], ['cl[aá]sico', 'Clásico: Y no cambia, sube i'], ['expulsi', 'Efecto expulsión total en el clásico'], ['mayor es h|h mayor|cuanto mayor', 'Cuanto mayor h, más eficaz la fiscal']],
      modelo: 'Una bajada del tipo impositivo aumenta el multiplicador, hace la <b>IS más plana</b> y la desplaza a la derecha, pero su efecto en la renta depende de h. En la <b>trampa de la liquidez</b> la renta aumenta del todo (Y₁ &gt; Y₀) y el tipo de interés no varía. En el <b>caso clásico</b> la renta no cambia y el tipo de interés sube: <b>efecto expulsión total</b>. Si después el BC reduce la cantidad de dinero, no tiene efecto en la trampa y hace caer la renta en el caso clásico. <b>Cuanto mayor es h, más eficaz es la política fiscal</b> y menos la monetaria.' },
  ] },

/* ---------------- ACTIVIDAD 4 ---------------- */
{ id: 'm6a4', t: 'Actividad 4 · ↓c en la trampa de la liquidez y en el caso clásico', f: 'Actividad 4',
  enun: `<p>Analice gráfica, económica y analíticamente el efecto de una <b>disminución de la propensión marginal a consumir</b>, en el caso de la <b>trampa de liquidez</b> y en el <b>caso clásico</b>.</p>`,
  pasos: [
    { tipo: 'eleccion', c: '1) ↓c en la DA y la IS', q: '¿Cómo afecta una bajada de la propensión marginal a consumir?', o: ['La DA se hace más plana y la IS más inclinada y a la izquierda (↓αG)', 'La DA más inclinada y la IS más plana', 'La IS se desplaza en paralelo a la derecha', 'Solo se mueve la LM'], a: 0, e: 'Es lo contrario de una bajada de t. Ojo: la DA solo baja su origen si A0 tiene términos con c (c·Tr0 o −c·T0).' },
    { tipo: 'eleccion', c: '3) ↓c en la trampa de la liquidez', q: '¿Qué gráfico es el correcto?', o: [g.lmHisGiraIzq(), g.lmVisGiraIzq(), g.lmHisGiraDer(), g.lmHbaja()], a: 0, e: 'Con la LM horizontal, la renta cae del todo (Y₁ &lt; Y₀) y el tipo de interés no cambia.' },
    { tipo: 'cadena', c: '3) Proceso causal (trampa)', q: 'Ordena el proceso causal en la trampa de la liquidez.', sol: ['↓c', '↓C', '↓DA', 'DA &lt; Y', '↓Y', '↓L', 'i no varía (trampa)', 'no hay ↑I'], extra: ['↓i', '↑I', 'M/P &lt; L'], e: 'Analíticamente: ΔY = (αG1 − αG0)·(A0 − b·i0) &lt; 0 y Δi = 0.' },
    { tipo: 'eleccion', c: '4) ↓c en el caso clásico', q: '¿Qué gráfico es el correcto?', o: [g.lmVisGiraIzq(), g.lmHisGiraIzq(), g.lmVisGiraDer(), g.lmVizq()], a: 0, e: 'Con la LM vertical, la renta no cambia y baja el tipo de interés.' },
    { tipo: 'cadena', c: '4) Proceso causal (clásico)', q: 'Ordena el proceso causal en el caso clásico.', sol: ['↓c', '↓C', '↓DA', 'DA &lt; Y', '↓Y', '↓L', 'M/P &gt; L', 'Se compran bonos', '↑Pb', '↓i', '↑I', 'La renta vuelve a Y₀'], extra: ['↓Pb', '↑i', 'L &gt; M/P'] },
    { tipo: 'eleccion', c: '4) Analíticamente (clásico)', q: 'En el caso clásico…', o: ['ΔY = 0 y Δi = (Y0/b)·(1/αG0 − 1/αG1) < 0', 'ΔY = 0 y Δi > 0', 'ΔY < 0 y Δi = 0', 'ΔY = (1/k)·Δ(M/P)'], a: 0, e: 'Ahora αG1 &lt; αG0, así que 1/αG0 − 1/αG1 &lt; 0 y el tipo baja.' },
    { tipo: 'redacta', c: '5) Concluya comparando ambos casos', q: 'Escribe la conclusión.', ck: [['inclinad', 'La IS se hace más inclinada'], ['trampa', 'Trampa: Y baja del todo, i no varía'], ['cl[aá]sico', 'Clásico: Y no cambia, baja i'], ['compens', 'Efecto compensatorio total de la inversión'], ['mayor es h|cuanto mayor', 'Cuanto mayor h, más efecto sobre Y']],
      modelo: 'Una disminución de la propensión marginal a consumir reduce el multiplicador, hace la <b>IS más inclinada</b> y la desplaza a la izquierda, pero su efecto en la renta depende de h. En la <b>trampa de liquidez</b> la renta disminuye del todo (Y₁ &lt; Y₀) y el tipo de interés no varía, porque no hay efecto compensatorio. En el <b>caso clásico</b> la renta no cambia y el tipo de interés baja, lo que aumenta la inversión y <b>compensa totalmente</b> la caída del consumo. <b>Cuanto mayor es h</b>, más efecto tiene este cambio sobre la renta.' },
  ] },

/* ---------------- ACTIVIDAD 5 ---------------- */
{ id: 'm6a5', t: 'Actividad 5 · ↑t con el BCE fijando i, y después ↑i', f: 'Actividad 5',
  enun: `<p>Determine el efecto de un <b>aumento del tipo impositivo</b> sobre la economía a corto plazo, si el <b>Banco Central Europeo controla el tipo de interés</b>. Después, el BC <b>aumenta el tipo de interés</b>.</p>`,
  pasos: [
    { tipo: 'eleccion', c: '1) Tipo de política', q: 'Un aumento del tipo impositivo es…', o: ['Una política fiscal restrictiva: la DA se hace más plana y la IS más inclinada y a la izquierda', 'Una política fiscal restrictiva que desplaza la IS en paralelo', 'Una política monetaria restrictiva', 'Una política fiscal expansiva'], a: 0, e: 'Al subir t baja c(1 − t), sube 1 − c(1 − t) y baja αG. La IS gira sobre el punto en que corta al eje i (A0/b).' },
    { tipo: 'eleccion', c: '2) Gráficamente', q: 'Con el BCE fijando el tipo de interés, ¿qué gráfico es el correcto?', o: [g.lmHisGiraIzq(), g.lmVisGiraIzq(), g.isIzq(), g.lmHsube()], a: 0, e: 'La LM es horizontal en i* y no se mueve: la renta cae del todo, sin efecto compensatorio de la inversión.' },
    { tipo: 'eleccion', c: '2) Analíticamente', q: 'Con el BC fijando i*…', o: ['ΔY = (αG1 − αG0)·(A0 − b·i*) < 0 y Δi = 0', 'ΔY = 0 y Δi < 0', 'ΔY = −αG·b·Δi*', 'ΔY = (1/k)·Δ(M/P)'], a: 0, e: 'αG1 &lt; αG0 porque sube el denominador 1 − c(1 − t).' },
    { tipo: 'cadena', c: '2) Proceso causal', q: 'Ordena el proceso causal.', sol: ['↑t', '↓Yd', '↓C', '↓DA', 'DA &lt; Y', '↓Y', '↓L', 'El BC ↓M/P para mantener i*'], extra: ['↓i', '↑I', '↑i'] },
    { tipo: 'eleccion', c: '3) Después el BC sube el tipo de interés', q: '¿Qué ocurre?', o: ['La LM sube y el equilibrio se desliza por la IS′: Y₂ < Y₁ < Y₀ y sube i; ΔY = −αG1·b·Δi*', 'La renta vuelve a Y₀', 'La IS se desplaza a la derecha', 'La renta no cambia'], a: 0, e: `${fig([g.lmHsube([8, 90, 62, 5, 'IS′']), 'LM sube con la IS′ ya girada'])}↑i* → ↓I → ↓DA → DA &lt; Y → ↓Y. La cantidad de dinero se ajusta de forma endógena.` },
    { tipo: 'redacta', c: '4) Concluya', q: 'Escribe la conclusión.', ck: [['restrictiv', 'Política fiscal restrictiva'], ['horizontal', 'LM horizontal'], ['plenamente eficaz|sin efecto expulsi|no hay efecto expulsi', 'Fiscal plenamente eficaz, sin expulsión'], ['mismo sentido|todav[ií]a m[aá]s|aún más', 'Las dos políticas reducen Y en el mismo sentido']],
      modelo: 'Un aumento del tipo impositivo es una <b>política fiscal restrictiva</b> que reduce el multiplicador (αG), hace la IS más inclinada y la desplaza a la izquierda. Como el BCE controla el tipo de interés, la <b>LM es horizontal</b> y la política fiscal es <b>plenamente eficaz</b>: la renta cae del todo (Y₁ &lt; Y₀) sin que varíe i, sin efecto expulsión. Si después el BC sube el tipo de interés, la LM se desplaza hacia arriba y la renta cae <b>todavía más</b> (Y₂ &lt; Y₁), por la caída de la inversión. Las dos políticas restrictivas actúan en el <b>mismo sentido</b> sobre la renta.' },
  ] },

/* ---------------- SIMULACRO 1 ---------------- */
{ id: 'm6s1', t: 'Simulacro 1 · ↓G con h = 0 y después compra de deuda', f: 'Simulacro 1 (2026)',
  enun: `<p>El Gobierno español anuncia una <b>reducción del gasto público</b>. Analice gráfica, económica y analíticamente el efecto sobre la renta de equilibrio a corto plazo si la <b>sensibilidad de la demanda de dinero al tipo de interés es nula</b>. Después el <b>Banco Central compra deuda pública</b>.</p>`,
  pasos: [
    { tipo: 'eleccion', c: '1) Tipo de política', q: 'Una reducción del gasto público…', o: ['Es fiscal restrictiva: baja A0, la DA baja en paralelo y la IS se desplaza en paralelo a la izquierda en αG·ΔG', 'Es fiscal restrictiva y hace la IS más inclinada', 'Es monetaria restrictiva: LM a la izquierda', 'No afecta a la IS'], a: 0, e: 'G es un componente de la DA: afecta al mercado de bienes. La pendiente c(1 − t) no cambia.' },
    { tipo: 'eleccion', c: '2) h = 0', q: 'Si la demanda de dinero no depende del tipo de interés (h = 0)…', o: ['L = k·Y es vertical y la LM es vertical en Y₀ = (1/k)·M/P (caso clásico)', 'La LM es horizontal (trampa)', 'La IS es vertical', 'La LM tiene pendiente negativa'], a: 0, e: 'Solo hay demanda de dinero para transacciones: la renta la determina la cantidad de dinero.' },
    { tipo: 'eleccion', c: '3) Gráficamente', q: '¿Qué gráfico es el correcto?', o: [g.lmVisIzq(), g.lmHisGiraIzq(), g.isIzq(), g.lmVizq()], a: 0, e: 'La IS se desplaza a la izquierda y la LM vertical no se mueve: la renta no cambia (Y₀ = Y₁) y baja el tipo de interés.' },
    { tipo: 'cadena', c: '3) Proceso causal', q: 'Ordena el proceso causal.', sol: ['↓G', '↓DA', 'DA &lt; Y', '↓Y', '↓L', 'Exceso de oferta de dinero', '↑Pb', '↓i', '↑I', 'La renta vuelve a Y₀'], extra: ['↓Pb', '↑i', 'L &gt; M/P'] },
    { tipo: 'eleccion', c: '3) Analíticamente', q: 'Con h = 0…', o: ['ΔY = 0 y Δi = ΔG/b < 0', 'ΔY = αG·ΔG y Δi = 0', 'ΔY = 0 y Δi = −(1/h)·Δ(M/P)', 'ΔY = (1/k)·ΔG'], a: 0, e: 'LM: Y = (1/k)·M/P. IS: Y = αG·(A0 − b·i) → i = A0/b − Y/(αG·b), así que Δi = ΔA0/b = ΔG/b. <b>Política fiscal ineficaz</b> (expulsión total).' },
    { tipo: 'eleccion', c: '4) Después el BC compra deuda pública', q: '¿Cómo quedan finalmente la renta y el tipo de interés?', o: ['La LM vertical se desplaza a la derecha: Y₁ > Y₀ e i₁ < i₀; ΔY = (1/k)·Δ(M/P)', 'No cambia nada', 'Sube Y y sube i', 'Baja Y y baja i'], a: 0, e: `${fig([g.lmVder(), 'Compra de deuda con h = 0'])}La política monetaria es plenamente eficaz, al contrario que la fiscal.` },
    { tipo: 'cadena', c: '4) Proceso causal de la compra de deuda', q: 'Ordena el proceso causal.', sol: ['El BC compra deuda', '↑R', '↑B', '↑M/P', 'M/P &gt; L', '↑Pb', '↓i', '↑I', '↑DA', '↑Y', '↑L hasta L = M/P₁'], extra: ['↓Pb', '↑i', '↓I'] },
    { tipo: 'redacta', c: 'Conclusión', q: 'Concluye sobre la eficacia de ambas políticas.', ck: [['ineficaz', 'La fiscal es ineficaz sobre Y'], ['expulsi', 'Efecto expulsión total'], ['baja.*tipo|tipo.*baja|↓ ?i', 'Baja el tipo de interés'], ['monetaria.*eficaz|plenamente eficaz', 'La monetaria es plenamente eficaz']],
      modelo: 'Con h = 0 la LM es vertical. La reducción del gasto público desplaza la IS a la izquierda, pero <b>la renta no cambia</b> y <b>solo baja el tipo de interés</b>: la inversión sube justo lo que baja el gasto (<b>efecto expulsión total</b>: la compensación es completa). La política fiscal es <b>ineficaz</b>. La compra de deuda, en cambio, desplaza la LM a la derecha: la renta final es mayor (Y₁ &gt; Y₀) y el tipo menor; la <b>política monetaria es plenamente eficaz</b>, ΔY = (1/k)·Δ(M/P).' },
  ] },

/* ---------------- SIMULACRO 2 ---------------- */
{ id: 'm6s2', t: 'Simulacro 2 · El BCE sube i con b = 0 y después ↑G', f: 'Simulacro 2 (2026)',
  enun: `<p>El Banco Central Europeo decide <b>aumentar el tipo de interés de referencia</b>. Analice gráfica, económica y analíticamente el efecto sobre la renta de equilibrio a corto plazo si la <b>sensibilidad de la inversión al tipo de interés es nula</b>. Después el Gobierno <b>aumenta el gasto público</b>.</p>`,
  pasos: [
    { tipo: 'eleccion', c: '1) Tipo de política', q: 'Un aumento del tipo de interés por el BCE…', o: ['Es monetaria restrictiva: la LM horizontal sube y el BC reduce M/P (movimiento a lo largo de L)', 'Es fiscal restrictiva: la IS a la izquierda', 'Desplaza la L a la izquierda', 'Es monetaria expansiva'], a: 0, e: `${fig([g.dineroFijaI(), 'Mercado de dinero: la L no cambia, baja M/P'])}` },
    { tipo: 'eleccion', c: '2) b = 0', q: 'Si la inversión no depende del tipo de interés…', o: ['La DA no depende de i y la IS es vertical en Y = αG·A0 (restricciones de liquidez)', 'La IS es horizontal', 'La LM es vertical', 'La IS es muy plana'], a: 0, e: 'Pendiente −1/(αG·b) → ∞.' },
    { tipo: 'eleccion', c: '3) Gráficamente', q: '¿Qué gráfico es el correcto?', o: [g.isVlmHsube(), g.lmHsube(), g.isVlmIzq(), g.lmVisDer()], a: 0, e: 'La IS vertical no se mueve y la LM horizontal sube: Y₀ = Y₁ y sube i.' },
    { tipo: 'cadena', c: '3) Proceso causal', q: 'Ordena el proceso causal.', sol: ['El BC sube i*', '↓L (a lo largo de L)', 'El BC ↓M/P', 'I no cambia (b = 0)', 'DA no cambia', 'Y no cambia'], extra: ['↓I', '↓DA', '↓Y'], e: 'Analíticamente: Y* = αG·(A0 − b·i*) = αG·A0 y ΔY = −αG·b·Δi* = 0. La política monetaria restrictiva no tiene efecto sobre la renta.' },
    { tipo: 'eleccion', c: '4) Después ↑G', q: '¿Cómo quedan finalmente la renta y el tipo de interés?', o: ['La IS vertical se desplaza a la derecha: sube Y (ΔY = αG·ΔG) y el tipo no cambia; el BC aumenta M/P', 'Sube i y no cambia Y', 'No cambia nada', 'Sube Y y sube i'], a: 0, e: `${fig([g.isVderLmH(), 'IS vertical a la derecha con LM′ horizontal'])}La política fiscal es plenamente eficaz, a diferencia de la monetaria.` },
    { tipo: 'cadena', c: '4) Proceso causal de ↑G', q: 'Ordena el proceso causal.', sol: ['↑G', '↑DA', 'DA &gt; Y', '↑Y', '↑L', 'El BC ↑M/P para mantener i*'], extra: ['↑i', '↓I', 'Se venden bonos'] },
    { tipo: 'redacta', c: 'Conclusión', q: 'Concluye comparando ambas políticas.', ck: [['b ?= ?0|no depende|restricci', 'b = 0: la inversión no reacciona'], ['monetaria.*(ineficaz|no tiene efecto|sin efecto)|ineficaz', 'La monetaria no afecta a Y'], ['fiscal.*eficaz|plenamente eficaz', 'La fiscal es plenamente eficaz'], ['expulsi', 'No hay efecto expulsión']],
      modelo: 'Con b = 0 la IS es vertical. La subida del tipo por el BCE <b>no tiene efecto sobre la renta</b>: la inversión no reacciona y solo sube el tipo de interés; la <b>política monetaria es ineficaz</b>. El posterior aumento del gasto público desplaza la IS a la derecha y, como el BC mantiene el tipo, <b>no hay efecto expulsión</b>: la renta aumenta (Y₁ &gt; Y₀, ΔY = αG·ΔG) con el mismo tipo de interés. La <b>política fiscal es plenamente eficaz</b>.' },
  ] },

/* ---------------- SIMULACRO 3 ---------------- */
{ id: 'm6s3', t: 'Simulacro 3 · Compra de deuda en la trampa de la liquidez y después ↓t', f: 'Simulacro 3 (2026)',
  enun: `<p>El Banco Central Europeo ha comenzado a <b>comprar deuda pública</b>. Analice gráfica, económica y analíticamente el efecto sobre la renta de equilibrio a corto plazo si la economía se encuentra en una <b>trampa de liquidez</b>. Después el Gobierno <b>reduce el tipo impositivo</b>.</p>`,
  pasos: [
    { tipo: 'eleccion', c: '1) Tipo de política', q: 'Una compra de deuda pública por el BCE…', o: ['Es monetaria expansiva: ↑R → ↑B → ↑M/P; en general la LM se desplaza a la derecha', 'Es fiscal expansiva', 'Es monetaria restrictiva', 'Desplaza la IS a la derecha'], a: 0, e: 'El BC paga la deuda con reservas que crea.' },
    { tipo: 'eleccion', c: '2) Trampa de la liquidez', q: 'En la trampa de la liquidez…', o: ['La L es horizontal en i mín: todos esperan que i suba y prefieren dinero a bonos; la LM es horizontal y ↑M/P no la desplaza', 'La L es vertical', 'La LM es vertical', 'La IS es vertical'], a: 0, e: `${fig([g.dineroH(), 'Cualquier M/P se equilibra en i mín'])}` },
    { tipo: 'eleccion', c: '3) Gráficamente', q: '¿Qué gráfico es el correcto?', o: [g.lmHquieta(), g.lmHbaja(), g.lmVder(), g.lmHisDer()], a: 0, e: 'Ni la LM (horizontal en i mín) ni la IS se mueven: E₀ = E₁, con la misma renta y el mismo tipo.' },
    { tipo: 'cadena', c: '3) Proceso causal', q: 'Ordena el proceso causal.', sol: ['↑M/P', 'M/P &gt; L', 'No se compran bonos: se atesora el dinero', 'Pb e i no cambian (i mín)', 'I no cambia', 'DA no cambia', 'Y no cambia'], extra: ['↑Pb', '↓i', '↑I'] },
    { tipo: 'eleccion', c: '3) Analíticamente', q: 'En la trampa…', o: ['Y = αG·(A0 − b·i mín) no depende de M/P: ΔY = 0 y Δi = 0', 'ΔY = (1/k)·Δ(M/P)', 'ΔY = 0 y Δi < 0', 'ΔY > 0 y Δi = 0'], a: 0, e: 'La compra de deuda, aunque es expansiva, es ineficaz.' },
    { tipo: 'eleccion', c: '4) Después ↓t', q: '¿Cómo quedan la renta y el tipo de interés?', o: ['La IS gira a la derecha y es más plana: sube Y y el tipo sigue en i mín (fiscal plenamente eficaz)', 'Sube i y no cambia Y', 'Baja Y', 'No cambia nada'], a: 0, e: `${fig([g.lmHisGiraDer(), '↓t con la LM horizontal'])}Analíticamente: Y = αG·(A0 − b·i mín); al bajar t sube αG = 1/(1 − c(1 − t)), así que ΔY &gt; 0 y Δi = 0.` },
    { tipo: 'cadena', c: '4) Proceso causal de ↓t', q: 'Ordena el proceso causal.', sol: ['↓t', '↑Yd', '↑C', '↑DA', 'DA &gt; Y', '↑Y', 'i no cambia (trampa)', 'I no cambia: no hay expulsión'], extra: ['↑i', '↓I', '↑L, L &gt; M/P → ↑i'] },
    { tipo: 'redacta', c: 'Conclusión', q: 'Concluye sobre la eficacia de ambas políticas en la trampa.', ck: [['monetaria.*ineficaz|ineficaz', 'La monetaria es ineficaz'], ['atesor|no compra|no se compran', 'El dinero se atesora, no se compran bonos'], ['fiscal.*eficaz|plenamente eficaz', 'La fiscal es plenamente eficaz'], ['expulsi', 'Sin efecto expulsión']],
      modelo: 'En la trampa de la liquidez la LM es horizontal en i mín. La compra de deuda aumenta M/P, pero el dinero nuevo <b>se atesora</b> y no se compran bonos: el tipo de interés no baja, y la inversión, la DA y la renta no cambian. La <b>política monetaria es ineficaz</b>. La bajada del tipo impositivo, en cambio, aumenta αG y la renta sin que suba i: <b>no hay efecto expulsión</b> y la <b>política fiscal es plenamente eficaz</b>.' },
  ] },

/* ---------------- SIMULACRO 4 ---------------- */
{ id: 'm6s4', t: 'Simulacro 4 · ↑Tr en el caso clásico y después compra de bonos', f: 'Simulacro 4',
  enun: `<p>El gobierno decide <b>aumentar las transferencias a las familias</b>. Analice gráfica, económica y analíticamente su efecto sobre la renta y el tipo de interés de equilibrio a corto plazo en una economía donde <b>la demanda de dinero no depende del tipo de interés</b>. Después el Banco Central <b>compra bonos</b>.</p>`,
  pasos: [
    { tipo: 'eleccion', c: '1) Tipo de política', q: 'Un aumento de las transferencias…', o: ['Es fiscal expansiva: A0′ = A0 + c·ΔTr, la DA sube en paralelo y la IS se desplaza en paralelo a la derecha (αG·c·ΔTr)', 'Hace la IS más plana', 'Desplaza la LM a la derecha', 'Es fiscal restrictiva'], a: 0, e: '↑Tr → ↑Yd → ↑C → ↑DA.' },
    { tipo: 'eleccion', c: '2) Caso clásico', q: 'En el caso clásico…', o: ['L = k·Y, la LM es vertical en Y₀ con M/P = k·Y₀', 'La LM es horizontal', 'La IS es vertical', 'La L es horizontal'], a: 0, e: 'Si la renta fuera Y₁, L(Y₁) no cortaría nunca a M/P.' },
    { tipo: 'eleccion', c: '3) Gráficamente', q: '¿Qué gráfico es el correcto?', o: [g.lmVisDer(), g.lmHisDer(), g.isDer(), g.lmVder()], a: 0, e: 'La IS se desplaza a la derecha y la LM vertical no se mueve: misma renta (Y₀ = Y₁) y tipo de interés mayor.' },
    { tipo: 'cadena', c: '3) Proceso causal', q: 'Ordena el proceso causal.', sol: ['↑Tr', '↑Yd', '↑C', '↑DA', 'DA &gt; Y', '↑Y', '↑L', 'L &gt; M/P', 'Se venden bonos', '↓Pb', '↑i', '↓I', 'La renta vuelve a Y₀'], extra: ['↑Pb', '↓i', 'M/P &gt; L'] },
    { tipo: 'eleccion', c: '3) Analíticamente', q: 'En el caso clásico, con ↑Tr…', o: ['ΔY = 0, Δi = c·ΔTr/b > 0 y ΔI = −c·ΔTr (expulsión total)', 'ΔY = αG·c·ΔTr y Δi = 0', 'ΔY = 0 y Δi = ΔTr/b', 'ΔY = (1/k)·c·ΔTr'], a: 0, e: 'Y₀ = (M/P)/k. De la IS: i₁ − i₀ = (A0′ − A0)/b = c·ΔTr/b; y ΔI = −b·Δi = −c·ΔTr.' },
    { tipo: 'eleccion', c: '4) Después el BC compra bonos', q: '¿Qué efecto tiene?', o: ['La LM vertical se desplaza a la derecha hasta Y₁ (M/P₁ = k·Y₁): sube Y y baja i, sin efecto expulsión', 'No cambia nada', 'Solo baja i', 'Sube i'], a: 0, e: `${fig([g.lmVder(), 'Compra de bonos en el caso clásico'])}compra de bonos → ↑R → ↑B → ↑M/P → M/P &gt; L → ↑Pb → ↓i → ↑I → ↑DA → ↑Y → ↑L hasta L = M/P.` },
    { tipo: 'redacta', c: '5) Concluya comparando la eficacia', q: 'Compara la eficacia de la política fiscal y la monetaria en este caso.', ck: [['fiscal.*ineficaz|ineficaz', 'Fiscal ineficaz'], ['expulsi', 'Expulsión total (ΔI = −c·ΔTr)'], ['monetaria.*(muy |plenamente )?eficaz|plenamente eficaz', 'Monetaria muy eficaz'], ['menor es h|cuanto menor|h = 0|h=0', 'Cuanto menor h, más eficaz la monetaria']],
      modelo: 'En el caso clásico (h = 0) la <b>política fiscal es ineficaz</b>: el aumento de las transferencias desplaza la IS a la derecha, pero con la LM vertical la renta no cambia (ΔY = 0) y solo sube el tipo de interés (Δi &gt; 0). La subida de i reduce la inversión justo lo que aumenta el consumo: <b>efecto expulsión total</b> (ΔI = −c·ΔTr). La <b>política monetaria</b>, en cambio, es <b>muy eficaz</b>: la compra de bonos desplaza la LM a la derecha, aumenta la renta y baja el tipo de interés, sin efecto expulsión. <b>Cuanto menor es h</b>, más eficaz la monetaria y menos la fiscal.' },
  ] },

/* ---------------- 1ª CONVOCATORIA 2025 ---------------- */
{ id: 'm6c25', t: '1ª convocatoria 2025 · Venta de deuda con b muy alta', f: 'Examen 1ª convocatoria (enero 2025)',
  enun: `<p>Si el Banco Central Europeo decide realizar una <b>venta de deuda pública española</b>, ¿qué efectos tiene sobre la renta de equilibrio a corto plazo si la <b>sensibilidad de la inversión al tipo de interés es muy alta</b>? Analice gráfica, económica y analíticamente.</p>`,
  pasos: [
    { tipo: 'eleccion', c: '1) Tipo de política', q: '¿Qué tipo de política es y a qué curva afecta?', o: ['Monetaria restrictiva: mercado de dinero, la LM se desplaza a la izquierda en ΔY = (1/k)·Δ(M/P)', 'Fiscal restrictiva: IS a la izquierda', 'Monetaria expansiva: LM a la derecha', 'Afecta a la IS y a la LM'], a: 0, e: 'LM: i = (k/h)·Y − (1/h)·M/P. Para cada renta, el tipo de equilibrio del mercado de dinero es mayor.' },
    { tipo: 'cadena', c: '1) Proceso en el mercado de dinero', q: 'Ordena lo que pasa en el mercado de dinero.', sol: ['↓R', '↓B', '↓M', '↓M/P', 'M/P &lt; L', 'Se venden bonos', '↓Pb', '↑i', '↓L hasta L = M/P'], extra: ['↑Pb', '↓i', 'M/P &gt; L'] },
    { tipo: 'eleccion', c: '2) b muy alta', q: 'Que la sensibilidad de la inversión al tipo de interés sea muy alta significa…', o: ['Que una pequeña subida de i reduce mucho la inversión: la IS es muy plana (pendiente −1/(αG·b) pequeña)', 'Que la IS es vertical', 'Que la LM es muy plana', 'Que la inversión no depende de i'], a: 0, e: 'La IS pivota sobre su corte con el eje de la renta, αG·A0. ΔY = −αG·b·Δi.' },
    { tipo: 'eleccion', c: '3) Gráficamente', q: '¿Qué gráfico es el correcto?', o: [g.isPlanaLmIzq(), g.isEmpLmIzq(), g.isVlmIzq(), g.lmDer([2, 62, 98, 32, 'IS'])], a: 0, e: 'Con la IS muy plana, la renta cae mucho y el tipo de interés sube muy poco.' },
    { tipo: 'cadena', c: '3) Proceso causal en el IS-LM', q: 'Ordena el proceso causal.', sol: ['↓M/P', 'L &gt; M/P', '↑i (poco)', '↓↓I', '↓↓DA', 'DA &lt; Y', '↓↓Y', '↓L (frena la subida de i)'], extra: ['↑I', '↓i', '↑↑i'] },
    { tipo: 'eleccion', c: '3) Analíticamente', q: 'Sustituyendo la LM en la IS, ΔY =', o: ['[αG·b/(h + αG·b·k)]·Δ(M/P), y si b → ∞, ΔY → (1/k)·Δ(M/P) y Δi → 0', '−αG·b·Δi*', '0', '[αG·h/(h + αG·b·k)]·Δ(M/P)'], a: 0, e: 'Y = [αG/(h + αG·b·k)]·(h·A0 + b·M/P). Con b muy alta domina αG·b·k sobre h. Δi = [k·ΔY − Δ(M/P)]/h → 0.' },
    { tipo: 'redacta', c: '4) Concluya', q: 'Escribe la conclusión.', ck: [['restrictiv', 'Política monetaria restrictiva'], ['plana', 'IS muy plana'], ['muy eficaz|más eficaz', 'La PM es muy eficaz'], ['apenas|muy poco|poco', 'El tipo de interés apenas sube'], ['mayor es b|cuanto mayor', 'Cuanto mayor b, más eficaz la PM']],
      modelo: 'La venta de deuda pública por el BCE es una <b>política monetaria restrictiva</b> que desplaza la LM a la izquierda. Si la inversión es muy sensible al tipo de interés (<b>IS muy plana</b>), la política es <b>muy eficaz</b>: la renta disminuye mucho (casi ΔY = (1/k)·Δ(M/P)) y el tipo de interés <b>apenas sube</b>. <b>Cuanto mayor es b</b>, más eficaz es la política monetaria.' },
  ] },

/* ---------------- 1ª CONVOCATORIA 2026 ---------------- */
{ id: 'm6c26', t: '1ª convocatoria 2026 · ↓t con el BC fijando i, y después ↑i', f: 'Examen 1ª convocatoria (enero 2026)',
  enun: `<p>Si el <b>Banco Central controla el tipo de interés</b>, analice el efecto de una <b>reducción del tipo impositivo</b> sobre la renta de equilibrio a corto plazo. Después el BC <b>aumenta el tipo de interés</b>.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'a) La LM si el BC controla i', q: 'Gráfica y analíticamente, la LM…', o: ['Es horizontal en i*: M/P = k·Y − h·i*, con M/P endógena', 'Es vertical en Y = (1/k)·M/P', 'Tiene pendiente k/h', 'Tiene pendiente −1/h'], a: 0, e: '↑Y → ↑L → L &gt; M/P → el BC aumenta M/P → L = M/P al mismo i*.' },
    { tipo: 'eleccion', c: 'b) ↓t en el mercado de bienes', q: '¿Qué tipo de política es y cómo afecta a la IS?', o: ['Fiscal expansiva: la DA se hace más inclinada y la IS más plana y a la derecha', 'Fiscal expansiva: IS paralela a la derecha', 'Monetaria expansiva', 'Fiscal restrictiva'], a: 0, e: 'Al bajar t, el denominador de αG, 1 − c(1 − t), disminuye y αG aumenta.' },
    { tipo: 'eleccion', c: 'c) Gráficamente', q: '¿Qué gráfico es el correcto?', o: [g.lmHisGiraDer(), g.lmVisGiraDer(), g.lmHisGiraIzq(), g.lmEmpIsDer()], a: 0, e: 'Mismo tipo de interés, renta mayor (Y₁ &gt; Y₀). Para mantener i*, el BC aumenta M/P de M/P₀ a M/P₁.' },
    { tipo: 'cadena', c: 'c) Proceso causal', q: 'Ordena el proceso causal.', sol: ['↓t', '↑Yd', '↑C', '↑DA', 'DA &gt; Y', '↑Y', '↑L', 'L &gt; M/P', 'El BC ↑M/P', 'i* no varía', 'No hay ↓I'], extra: ['↑i', '↓I', 'Se venden bonos'] },
    { tipo: 'eleccion', c: 'c) Analíticamente', q: 'Con el BC fijando i*…', o: ['ΔY = (αG1 − αG0)·(A0 − b·i*) > 0, Δi = 0 y ΔM/P = k·ΔY > 0', 'ΔY = 0 y Δi > 0', 'ΔY > 0, Δi = 0 y ΔM/P = 0', 'ΔY = αG·ΔG'], a: 0, e: 'El BC acomoda la demanda de dinero: igual que en la trampa de la liquidez, la fiscal es plenamente eficaz.' },
    { tipo: 'eleccion', c: 'd) Después el BC sube el tipo de interés', q: '¿Por qué la renta cae más que si no se hubiera bajado t?', o: ['Porque αG1 es mayor: ΔY = −αG1·b·Δi*. La inversión cae lo mismo (b·Δi*), pero el multiplicador es mayor', 'Porque la inversión es más sensible al tipo de interés', 'Porque la LM es más inclinada', 'No cae más'], a: 0, e: `${fig([g.lmHsube([8, 90, 92, 5, 'IS′']), 'LM sube con la IS′ más plana'])}<b>Corrección:</b> la solución oficial dice que «la inversión es más sensible al tipo de interés». No es así: b no ha cambiado. Lo que cambia es el multiplicador.` },
    { tipo: 'cadena', c: 'd) Proceso causal', q: 'Ordena el proceso causal de la subida de i.', sol: ['↑i*', '↓I', '↓DA', '↓Y', '↓L', 'El BC ↓M/P para mantener i**'], extra: ['↑I', '↑M/P', '↑Y'] },
    { tipo: 'redacta', c: 'c) Explicación económica', q: 'Explica económicamente el efecto de la bajada de t con el BC fijando i.', ck: [['renta disponible|Yd', 'Sube la renta disponible'], ['consum', 'Sube el consumo y la DA'], ['multiplicador', 'Efecto multiplicador'], ['ofrece|aumenta (la )?(cantidad de dinero|M/P)|↑ ?M/P', 'El BC aumenta M/P'], ['expulsi', 'No hay efecto expulsión']],
      modelo: 'Al bajar t las familias disponen de más <b>renta disponible</b> y <b>consumen</b> más: aumenta la DA y, por el <b>multiplicador</b>, la renta. Al subir la renta sube la demanda de dinero (L &gt; M/P), pero el BC <b>ofrece más dinero</b> para mantener el tipo de interés. Como i no sube, la inversión no se reduce: <b>no hay efecto expulsión</b> y la política fiscal es plenamente eficaz, igual que en la trampa de la liquidez.' },
  ] },

/* ---------------- 2º PARCIAL DICIEMBRE 2025 ---------------- */
{ id: 'm6d25', t: '2º parcial diciembre 2025 · Venta de deuda con b = 0 y después ↓pensiones', f: 'Examen 2º parcial (diciembre 2025)',
  enun: `<p>El Banco Central Europeo ha comenzado a <b>vender deuda pública española</b>. Analice gráfica, económica y analíticamente el efecto sobre la renta de equilibrio a corto plazo si la <b>sensibilidad de la inversión al tipo de interés es nula</b>. Después el gobierno <b>reduce las pensiones</b>.</p>`,
  pasos: [
    { tipo: 'eleccion', c: '1) Tipo de política', q: 'La venta de deuda pública…', o: ['Es monetaria restrictiva: ↓M/P y la LM se desplaza hacia arriba y a la izquierda en ΔY = (1/k)·Δ(M/P)', 'Desplaza la IS a la izquierda', 'Es monetaria expansiva', 'Es fiscal restrictiva'], a: 0, e: `${fig([g.dineroIzq(), 'Mercado de dinero: M/P a la izquierda, sube i'])}Con L(Y₁) y L(Y₀) se obtienen dos puntos de cada LM.` },
    { tipo: 'eleccion', c: '2) b = 0', q: 'Si la inversión no reacciona a i…', o: ['La IS es vertical: Y = αG·A0; la LM mantiene su pendiente positiva', 'La LM es vertical', 'La IS es horizontal', 'La IS es muy plana'], a: 0, e: 'Aunque i suba o baje, las empresas invierten lo mismo.' },
    { tipo: 'eleccion', c: '3) Gráficamente', q: '¿Qué gráfico es el correcto?', o: [g.isVlmIzq(), g.isVlmHsube(), g.lmIzq(), g.lmVizq()], a: 0, e: 'La LM se desplaza hacia arriba y a la izquierda y la IS vertical no se mueve: sube i y Y₀ = Y₁.' },
    { tipo: 'cadena', c: '3) Proceso causal', q: 'Ordena el proceso causal.', sol: ['Venta de deuda', '↓B', '↓M/P', 'L &gt; M/P', 'Se venden bonos', '↓Pb', '↑i', 'I no varía (b = 0)', 'DA no varía', 'Y no varía'], extra: ['↓I', '↓Y', '↑Pb'] },
    { tipo: 'eleccion', c: '3) Analíticamente', q: 'Con b = 0…', o: ['ΔY = [αG·b/(h + αG·b·k)]·Δ(M/P) = 0 y Δi = −(1/h)·Δ(M/P) > 0', 'ΔY = (1/k)·Δ(M/P)', 'ΔY = 0 y Δi = 0', 'ΔY = −αG·b·Δi'], a: 0, e: 'Con ΔY = 0, de la LM: i = (k/h)·Y − (1/h)·M/P.' },
    { tipo: 'eleccion', c: '4) Después se reducen las pensiones', q: 'Partiendo del equilibrio de 3, ¿cómo quedan Y e i?', o: ['La IS vertical se desplaza a la izquierda: baja Y (ΔY = αG·c·ΔTr < 0) y baja i', 'Baja Y y sube i', 'No cambia Y', 'Sube Y'], a: 0, e: `${fig([g.isVizqLm(), 'IS vertical a la izquierda sobre la LM′'])}Con b = 0 no hay efecto expulsión: la fiscal es plenamente eficaz. <b>Corrección:</b> la solución escribe ΔY = −c·αG·ΔTr; con ΔTr negativo lo correcto es ΔY = αG·c·ΔTr &lt; 0.` },
    { tipo: 'cadena', c: '4) Proceso causal', q: 'Ordena el proceso causal de la bajada de pensiones.', sol: ['↓Tr', '↓Yd', '↓C', '↓DA', 'DA &lt; Y', '↓Y', '↓L', 'Exceso de oferta de dinero', '↑Pb', '↓i'], extra: ['↑i', '↓Pb', '↑I'] },
    { tipo: 'eleccion', c: '4) Respecto al punto de partida', q: 'Respecto al equilibrio anterior a la venta de deuda (E₀)…', o: ['La renta es menor y el tipo puede ser mayor o menor, según cuánto bajen las pensiones', 'La renta y el tipo son mayores', 'La renta es igual y el tipo menor', 'Todo vuelve a E₀'], a: 0, e: 'La venta de deuda subió i sin cambiar Y; la bajada de pensiones baja Y e i.' },
  ] },

/* ---------------- 2º PARCIAL DICIEMBRE 2026 ---------------- */
{ id: 'm6d26', t: '2º parcial diciembre 2026 · El BCE sube tipos y después rebaja fiscal', f: 'Examen 2º parcial (10 de diciembre de 2026)',
  enun: `<p>En el contexto de inflación actual se espera que el <b>BCE suba los tipos de interés</b>. Analice el efecto sobre la renta de equilibrio española a corto plazo. Durante la campaña electoral se anunció el compromiso de <b>reducir la fiscalidad a las familias</b>. Analice cómo afectaría esa política al equilibrio a corto plazo tras el aumento de tipos.</p>`,
  pasos: [
    { tipo: 'eleccion', c: '1) Efecto en el mercado de dinero y la LM', q: 'La subida de tipos por el BCE…', o: ['Es monetaria restrictiva con el BC fijando i: la LM horizontal sube en Δi* y el BC reduce M/P', 'Desplaza la LM con pendiente positiva a la izquierda', 'Desplaza la IS', 'Aumenta M/P'], a: 0, e: `${fig([g.dineroFijaI(), 'Panel izquierdo: mercado de dinero'], [g.lmHsube(), 'Panel derecho: la LM sube'])}` },
    { tipo: 'eleccion', c: '2) Efecto en el IS-LM', q: '¿Qué ocurre con la renta?', o: ['La IS no se mueve; el equilibrio sube por la IS: ↑i y ↓Y, con ΔY = −αG·b·Δi* < 0', 'La renta no cambia', 'La IS se desplaza a la izquierda', 'Sube la renta'], a: 0, e: 'IS: Y = αG·(A0 − b·i); con i = i*: Y = αG·(A0 − b·i*).' },
    { tipo: 'cadena', c: '2) Proceso causal', q: 'Ordena el proceso causal.', sol: ['↑i*', '↓I', '↓DA', 'DA &lt; Y', '↓Y', '↓L', 'El BC ajusta M/P para mantener i*'], extra: ['↑I', '↑Y', 'Se compran bonos'] },
    { tipo: 'eleccion', c: '3) La rebaja fiscal en la IS', q: '¿Cómo afecta la reducción de impuestos a la DA y la IS?', o: ['La DA gira hacia arriba con el mismo origen (A0 − b·i) y la IS se hace más plana y se desplaza a la derecha, pivotando en A0/b', 'La DA y la IS se desplazan en paralelo', 'La IS se hace más inclinada', 'Mueve la LM'], a: 0, e: 'Se dibuja la DA para dos tipos de interés y se llevan las rentas de equilibrio a la IS.' },
    { tipo: 'eleccion', c: '4) La rebaja fiscal tras la subida de tipos', q: '¿Qué gráfico es el correcto (partiendo del equilibrio de 2)?', o: [g.lmHisGiraDer(), g.lmVisGiraDer(), g.lmHisGiraIzq(), g.lmEmpIsDer()], a: 0, e: 'Con el BC fijando i, la renta sube sin que suba el tipo: la fiscal es plenamente eficaz.' },
    { tipo: 'cadena', c: '4) Proceso causal', q: 'Ordena el proceso causal de la rebaja fiscal.', sol: ['↓t', '↑C', '↑DA', 'DA &gt; Y', '↑Y', '↑L', 'L &gt; M/P', 'El BC ↑M/P para mantener i*', 'i no varía', 'No hay ↓I'], extra: ['↑i', '↓I', 'Se venden bonos'] },
    { tipo: 'redacta', c: '5) Concluya', q: 'Concluye en un párrafo.', ck: [['↓ ?Y|reduce la renta|baja la renta|cae la renta|caída de (la )?renta', 'La subida de tipos reduce la renta'], ['−?αG·b·Δi|αg.?b', 'ΔY = −αG·b·Δi*'], ['expulsi', 'La rebaja fiscal sin efecto expulsión'], ['compens', 'Compensa total o parcialmente la caída de la renta']],
      modelo: 'La subida de tipos del BCE desplaza la LM hacia arriba y <b>reduce la renta</b> de equilibrio (<b>ΔY = −αG·b·Δi*</b>), con una caída de la inversión. La reducción de la fiscalidad desplaza la IS a la derecha y, como el BC mantiene fijo el tipo de interés, aumenta la renta <b>sin efecto expulsión</b>: la política fiscal es plenamente eficaz. Por tanto, la medida <b>compensaría total o parcialmente</b> la caída de renta provocada por la subida de tipos, según el tamaño de cada política.' },
  ] },

/* ---------------- SIMULACRO UIB ---------------- */
{ id: 'm6u1', t: 'Simulacro UIB · Parte I (30 preguntas tipo test)', f: 'Simulacro de examen · Universidad de las Illes Balears (otro temario)',
  enun: `<p>Simulacro tipo test de otra universidad, con su solucionario. Muchas preguntas (mercado de trabajo WS-PS, curva de Beveridge, consumo, inversión, regla de Taylor, deuda) <b>no son de tu temario</b>: las he marcado con <i>(otro temario)</i>.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'P1 · WS-PS (otro temario)', q: 'En equilibrio: N = 200, PMeN = 15, PA = 250 y W/P = 10. Señala la correcta:', o: ['La renta natural es 3.000', 'Los sueldos y salarios son 2.500', 'El EBE es 1.250', 'La tasa de paro es del 25 %'], a: 0, e: 'Yn = 15·200 = 3.000. Salarios 10·200 = 2.000; EBE 1.000; paro (250 − 200)/250 = 20 %.' },
    { tipo: 'eleccion', c: 'P2 · WS-PS (otro temario)', q: 'Si los trabajadores negocian según la PMeN, un aumento de la productividad media a largo plazo…', o: ['Aumenta el empleo y la renta sin cambiar el salario real', 'Aumenta el salario real y la renta sin cambiar la tasa de paro ni el empleo', 'Reduce el paro y sube el salario real', 'Aumenta la renta sin cambiar salario real ni empleo'], a: 1, e: 'PS y WS suben en la misma proporción: un y Nn no cambian.' },
    { tipo: 'eleccion', c: 'P3 · WS-PS (otro temario)', q: 'Si aumentan las cotizaciones a cargo de los trabajadores (tSST):', o: ['El salario neto aumenta y sube el empleo natural', 'La PS baja y cae el salario real bruto', 'El salario neto cae, piden más salario bruto y baja el empleo natural, salvo que bajen suficientemente los impuestos directos (tIRPF)', 'No tiene efectos porque se negocia en bruto'], a: 2, e: 'Baja el denominador (1 − tIRPF − tSST): la WS sube.' },
    { tipo: 'eleccion', c: 'P4 · WS-PS (otro temario)', q: 'Si el Gobierno reduce los impuestos indirectos (tIVA):', o: ['El salario real compatible con el margen supera al exigido y aumenta el empleo efectivo y natural', 'La WS sube y aumenta el paro', 'La PS baja y se reduce el salario real', 'No varía el salario real pero sube el paro'], a: 0, e: 'Bajar tIVA desplaza la PS hacia arriba.' },
    { tipo: 'eleccion', c: 'P5 · Beveridge (otro temario)', q: 'Una mejora de la eficiencia del emparejamiento (h):', o: ['Sube θ y la PS', 'Desplaza la curva de Beveridge hacia el origen y reduce el paro sin alterar θ', 'Reduce el paro y el salario real', 'Sube la WSB y la tasa de separación'], a: 1, e: 'θ lo fija el cruce PS-WSB.' },
    { tipo: 'eleccion', c: 'P6 · Beveridge (otro temario)', q: 'Prestaciones más generosas y a la vez peor emparejamiento:', o: ['Reducen el paro', 'Lo dejan igual', 'Aumentan con seguridad el paro de equilibrio', 'Efecto incierto'], a: 2, e: 'Los dos empujan el paro al alza.' },
    { tipo: 'eleccion', c: 'P7 · Tasas de paro y actividad', q: 'Población 200.000, en edad de trabajar 160.000, inactivos 70.000, ocupados 60.000:', o: ['Paro 43,75 % y actividad 45 %', 'Paro 18,75 % y actividad 56,25 %', 'Paro 33,33 % y actividad 56,25 %', 'Paro 30 % y actividad 80 %'], a: 2, e: 'PA = 160.000 − 70.000 = 90.000; parados 30.000; paro 30.000/90.000 = 33,33 %; actividad 90.000/160.000 = 56,25 %.' },
    { tipo: 'eleccion', c: 'P8 · Tipos de paro', q: 'Señala la correcta:', o: ['Los trabajadores en ERTE cuentan como parados', 'El estructural engloba a quienes dejan voluntariamente su empleo para buscar otro', 'El friccional engloba a quienes están entre un empleo y otro o buscan el primero', 'El estacional equivale al cíclico'], a: 2, e: 'Los ERTE computan como ocupados.' },
    { tipo: 'eleccion', c: 'P9 · Curva de Phillips', q: 'Con expectativas adaptativas y u = uN, una política de demanda expansiva genera:', o: ['Menos paro permanente e inflación constante', 'Menos paro a corto plazo y más inflación a largo (el paro vuelve a uN)', 'Ningún efecto a corto', 'Ninguna relación entre inflación y paro'], a: 1, e: '' },
    { tipo: 'eleccion', c: 'P10 · Expectativas racionales (otro temario)', q: 'Precios flexibles, competencia perfecta y expectativas racionales: una PM expansiva anticipada a corto plazo…', o: ['Sube C, I y precios', 'Sube renta y precios', 'Sube los precios, sin efecto en renta ni inversión', 'Baja el tipo real y sube el empleo'], a: 2, e: 'Pe = P: M/P no cambia.' },
    { tipo: 'eleccion', c: 'P11 · Objetivo de inflación', q: 'Para que el BC logre su objetivo de inflación con producción natural es necesario que…', o: ['πe > π*', 'πe < π*', 'πe = π*', 'u < NAIRU'], a: 2, e: 'π = πe − α(u − uN): con u = uN, π = πe.' },
    { tipo: 'eleccion', c: 'P12 · Aplanamiento de la curva de Phillips', q: 'Entre sus razones está:', o: ['Menor beligerancia salarial y más globalización', 'Más poder de monopolio y rigidez de tipos', 'Expectativas adaptativas', 'Más coste de materias primas'], a: 0, e: '' },
    { tipo: 'eleccion', c: 'P13 · Shock de oferta', q: 'Recorte de producción de petróleo (OPEP, 1973):', o: ['Deflación; fiscal expansiva', 'Estanflación; políticas de oferta, estructurales y de rentas', 'Estanflación; monetaria expansiva', 'Más precios y menos paro; fiscal contractiva'], a: 1, e: 'Shock negativo de oferta: ↑P y ↓Y.' },
    { tipo: 'eleccion', c: 'P14 · Deflación y Phillips', q: 'Deflación persistente con expectativas adaptativas: la curva de Phillips a corto plazo…', o: ['A largo se desplaza a la derecha', 'Se desplaza hacia arriba', 'Se desplaza hacia abajo o a la izquierda', 'No cambia'], a: 2, e: 'πe baja.' },
    { tipo: 'eleccion', c: 'P15 · Consumo (otro temario)', q: 'Con restricciones de crédito…', o: ['Los cambios transitorios de impuestos afectan mucho al consumo, que depende más de la renta corriente', 'El momento de la renta es irrelevante', 'Los parados mantienen el consumo endeudándose', 'El consumo sigue la renta permanente sin fricciones'], a: 0, e: '' },
    { tipo: 'eleccion', c: 'P16 · Renta permanente (otro temario)', q: 'Convertir contratos temporales en indefinidos…', o: ['Aumenta el ahorro sin cambiar el consumo', 'Aumenta el consumo presente: sube la renta permanente percibida', 'No tiene efecto', 'Reduce el consumo'], a: 1, e: '' },
    { tipo: 'eleccion', c: 'P17 · Ciclo vital (otro temario)', q: 'Según Modigliani, el consumo presente disminuye si…', o: ['Se retrasa la jubilación', 'Baja la esperanza de vida', 'Sube la esperanza de vida o baja la pensión esperada', 'Sube la riqueza en bolsa'], a: 2, e: 'Hay que ahorrar más durante la vida laboral.' },
    { tipo: 'eleccion', c: 'P18 · Equivalencia ricardiana (otro temario)', q: 'Según la equivalencia ricardiana:', o: ['Una rebaja de impuestos financiada con deuda no altera el consumo: se ahorra previendo impuestos futuros', 'Aumenta el consumo y el ahorro nacional', 'La fiscal expansiva es lo más eficaz', 'El ahorro privado baja con el déficit'], a: 0, e: '' },
    { tipo: 'eleccion', c: 'P19 · Inversión (otro temario)', q: 'Inmigración que aumenta la población activa (Cobb-Douglas):', o: ['Menos inversión y más capital', 'Menos inversión y menos capital', 'Más inversión y más capital (sube la PMgK)', 'Sin efecto si r es constante'], a: 2, e: '' },
    { tipo: 'eleccion', c: 'P20 · Inversión (otro temario)', q: 'Sube la tasa de depreciación δ:', o: ['Sube el coste de uso, baja K* y la inversión neta', 'Sube K*', 'No afecta a K*', 'Sube la inversión'], a: 0, e: 'Coste de uso (r + δ).' },
    { tipo: 'eleccion', c: 'P21 · Multiplicador monetario', q: 'Efectivo 500, depósitos 5.000, encaje 125, P = 1,1. Si la base monetaria sube 10, ¿cuánto sube M/P?', o: ['88', '80', '10', '1,033'], a: 1, e: 'e = 0,1; r = 0,025; m = 1,1/0,125 = 8,8; ΔM = 88; Δ(M/P) = 88/1,1 = <b>80</b>.' },
    { tipo: 'eleccion', c: 'P22 · Multiplicador monetario', q: 'En una crisis el BC sube la base monetaria pero M no crece como se esperaba porque…', o: ['El multiplicador baja: los bancos guardan más reservas que las legales y el público prefiere efectivo', 'Los bancos tienen menos reservas de las legales', 'Las compras reducen la base', 'El multiplicador sube'], a: 0, e: 'Sube e y sube r: baja m = (1 + e)/(e + r).' },
    { tipo: 'eleccion', c: 'P23 · Tipos a largo (otro temario)', q: 'Se espera que suba el tipo de los ACPS:', o: ['Sube el de los ALPA sin afectar al esperado de los ACPS', 'Suben el de los ALPA y el esperado futuro de los ACPS', 'Baja la prima de riesgo', 'Solo sube el actual de los ACPS'], a: 1, e: '' },
    { tipo: 'eleccion', c: 'P24 · Regla de Taylor (otro temario)', q: 'Inflación por encima del objetivo y PIB por debajo del potencial:', o: ['El tipo baja con seguridad', 'El tipo nominal sube igual que la inflación', 'No se sabe: los dos factores empujan en sentidos opuestos', 'Baja el coeficiente de caja'], a: 2, e: '' },
    { tipo: 'eleccion', c: 'P25 · Teoría cuantitativa', q: 'Inflación 2 %, PIB real 4 %, dinero 5,5 %. ¿Cuánto crece la velocidad?', o: ['1 %', '1,5 %', '0,5 %', '2,5 %'], a: 2, e: 'Δ%M + Δ%V = π + Δ%Y → 5,5 + Δ%V = 6 → <b>0,5 %</b>.' },
    { tipo: 'eleccion', c: 'P26 · Déficit (otro temario)', q: 'Déficit estructural 300 € y tendencial 200 €:', o: ['Política fiscal expansiva (impulso discrecional)', 'Fiscal contractiva', 'Monetaria expansiva', 'Expansión por encima del potencial'], a: 0, e: '' },
    { tipo: 'eleccion', c: 'P27 · Deuda (otro temario)', q: '¿Cuándo está garantizada la sostenibilidad de deuda/PIB?', o: ['g < r y superávit primario', 'g > r y superávit primario', 'g < r y déficit primario', 'Si el BC compra bonos'], a: 1, e: 'Δb = (r − g)·b − sp.' },
    { tipo: 'eleccion', c: 'P28 · Contabilidad nacional', q: 'Señala la FALSA:', o: ['El PIBpb siempre es mayor que el PIBpm', 'Si las rentas netas del exterior son positivas, PNBpm > PIBpm', 'VAB = producción − consumos intermedios', 'Sin inflación, PIB nominal y real crecen igual'], a: 0, e: 'PIBpm = PIBpb + impuestos netos sobre productos: normalmente PIBpm &gt; PIBpb.' },
    { tipo: 'eleccion', c: 'P29 · IS-LM con el BC fijando i', q: 'El BC fija el tipo de interés y el Gobierno sube las pensiones. El efecto expulsión es…', o: ['Pleno', 'Nulo', 'Parcial', 'No tiene sentido con transferencias'], a: 1, e: 'LM horizontal: el BC inyecta liquidez y i no sube.' },
    { tipo: 'eleccion', c: 'P30 · Mecanismo de transmisión', q: 'Inversión insensible a i, pero el consumo depende negativamente de i. Una PM expansiva…', o: ['Rompe la transmisión en la 1ª etapa', 'La rompe en la 2ª', 'Es eficaz para estimular la DA y la producción', 'No rompe la transmisión pero es ineficaz'], a: 2, e: 'Aunque b = 0, la bajada de i estimula el consumo.' },
  ] },
{ id: 'm6u2', t: 'Simulacro UIB · 5 preguntas bonus', f: 'Simulacro de examen · Universidad de las Illes Balears',
  enun: `<p>Preguntas bonus de nivel avanzado del simulacro de la UIB.</p>`,
  pasos: [
    { tipo: 'eleccion', c: 'Bonus 1 · Tipo real', q: 'Préstamo a tipo nominal fijo y baja inesperadamente la inflación. Como deudor…', o: ['Mejoras: baja el tipo real', 'Empeoras: sube el tipo real y el valor real de la deuda', 'No varía', 'Mejoras si los salarios son rígidos'], a: 1, e: 'r = i − π.' },
    { tipo: 'eleccion', c: 'Bonus 2 · Inflación con el IPC', q: 'El IPC pasa de 124,95 a 131,58. La inflación es…', o: ['6,63 %', '5,30 %', '7,66 %', '3,02 %'], a: 1, e: '(131,58 − 124,95)/124,95 = <b>5,30 %</b>.' },
    { tipo: 'eleccion', c: 'Bonus 3 · Balance del banco central', q: '¿Qué partida NO está en el activo del Banco Central?', o: ['Préstamos a las entidades de crédito', 'Reservas de oro y divisas', 'El encaje de los bancos comerciales', 'Activos de operaciones de mercado abierto'], a: 2, e: 'El encaje es pasivo del BC (forma parte de la base monetaria).' },
    { tipo: 'eleccion', c: 'Bonus 4 · Corredor de tipos (otro temario)', q: 'Con exceso de liquidez estructural, el tipo de los ACPS se sitúa…', o: ['Cerca de la facilidad marginal de crédito', 'Cerca de la facilidad de depósito', 'En la media de las dos', 'Por encima de las OPF'], a: 1, e: 'Converge al suelo del corredor.' },
    { tipo: 'eleccion', c: 'Bonus 5 · Valor añadido', q: 'Maíz 80 (sin consumos intermedios), harina 100 (usa 80 de maíz), tortitas 200 (usa 100 de harina). El PIB es…', o: ['380', '200', '180', '560'], a: 1, e: '80 + (100 − 80) + (200 − 100) = <b>200</b>: se evita la doble contabilización.' },
  ] },
],
};
/* baraja las opciones con semilla fija: la correcta no queda siempre en la a */
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const mix = q => { const idx = q.o.map((_, i) => i); for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } q.o = idx.map(i => q.o[i]); q.a = idx.indexOf(q.a); };
T6.test.forEach(mix);
T6.ejercicios.forEach(e => e.pasos.forEach(p => { if (p.tipo === 'eleccion' && !/^m6u/.test(e.id)) mix(p); }));
MACRO.temas.push(T6);
})();
