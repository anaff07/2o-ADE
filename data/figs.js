/* Figuras minimalistas (SVG) para explicaciones y ejercicios.
   Clave: 'temaId:indiceSeccion' para la explicación, 'ej:idEjercicio' para el enunciado. */
(() => {
const W = 360, H = 230;
const r = n => Math.round(n * 10) / 10;
const S = (body, cap, w = W, h = H) => `<figure class="fig"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${cap.replace(/<[^>]+>/g, '')}">${body}</svg><figcaption>${cap}</figcaption></figure>`;
const T = (x, y, s, o = '') => `<text x="${r(x)}" y="${r(y)}" ${o}>${s}</text>`;
const M = (x, y, s, o = '') => T(x, y, s, `text-anchor="middle" ${o}`);
const E = (x, y, s, o = '') => T(x, y, s, `text-anchor="end" ${o}`);
const L = (x1, y1, x2, y2, c = 'ln') => `<line class="${c}" x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}"/>`;
const PL = (pts, c = 'ln') => `<polyline class="${c}" points="${pts.map(p => r(p[0]) + ',' + r(p[1])).join(' ')}"/>`;
const PG = (pts, c = 'soft') => `<polygon class="${c}" points="${pts.map(p => r(p[0]) + ',' + r(p[1])).join(' ')}"/>`;
const R = (x, y, w, h, c = 'box', rx = 6) => `<rect class="${c}" x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" rx="${rx}"/>`;
const C = (x, y, rad, c = 'dot') => `<circle class="${c}" cx="${r(x)}" cy="${r(y)}" r="${r(rad)}"/>`;
const ARR = (x1, y1, x2, y2, c = 'ln') => { const a = Math.atan2(y2 - y1, x2 - x1), k = 6; return L(x1, y1, x2, y2, c) + PG([[x2, y2], [x2 - k * Math.cos(a - .45), y2 - k * Math.sin(a - .45)], [x2 - k * Math.cos(a + .45), y2 - k * Math.sin(a + .45)]], 'tip'); };
/* ejes: origen (x0,y0), extremos x1 / y1 */
const AX = (xl, yl, x0 = 44, y0 = 196, x1 = 344, y1 = 14) => L(x0, y0, x1, y0, 'ax') + L(x0, y0, x0, y1, 'ax') + E(x1, y0 + 16, xl, 'class="lb"') + T(x0 + 6, y1 + 2, yl, 'class="lb"');
/* mapeo de datos a pantalla */
const MAP = (xa, xb, ya, yb, x0 = 44, y0 = 196, x1 = 334, y1 = 22) => ({ x: v => x0 + (v - xa) / (xb - xa) * (x1 - x0), y: v => y0 - (v - ya) / (yb - ya) * (y0 - y1) });
const FN = (f, a, b, m, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const v = a + (b - a) * i / n; return [m.x(v), m.y(f(v))]; });
/* cajas encadenadas: etiquetas con '|' para salto de línea */
const CHAIN = (labels, y = 70, h = 64, opts = {}) => {
  const n = labels.length, gap = 14, w = (W - 20 - gap * (n - 1)) / n;
  return labels.map((s, i) => { const x = 10 + i * (w + gap); const ls = s.split('|'); const k = (opts.key || []).includes(i);
    return R(x, y, w, h, k ? 'box k' : 'box') + ls.map((l, j) => M(x + w / 2, y + h / 2 + (j - (ls.length - 1) / 2) * 13 + 4, l, j ? 'class="sm"' : '')).join('') + (i < n - 1 ? ARR(x + w + 2, y + h / 2, x + w + gap - 2, y + h / 2) : ''); }).join('');
};
/* asiento esquemático Debe | Haber */
const ASI = (x, y, w, tit, debe, haber) => {
  const rows = Math.max(debe.length, haber.length), h = 34 + rows * 18;
  return R(x, y, w, h, 'box') + T(x + 10, y + 15, tit, 'class="sm b"') + L(x, y + 22, x + w, y + 22, 'hair') + L(x + w / 2, y + 22, x + w / 2, y + h, 'hair')
    + debe.map((d, i) => T(x + 10, y + 38 + i * 18, d)).join('') + haber.map((d, i) => T(x + w / 2 + 10, y + 38 + i * 18, d)).join('');
};
const npdf = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);

const F = {};

/* ───────── CONTABILIDAD ───────── */
F['t1:3'] = S(
  ASI(8, 14, 344, '1 · Emisión y suscripción', ['(190) Acciones emitidas'], ['(194) Capital pdte. inscripción'])
  + ASI(8, 80, 344, '2 · Desembolso', ['(572) Bancos', '(1030) Socios desemb. no exigidos'], ['(190) Acciones emitidas'])
  + ASI(8, 164, 344, '3 · Inscripción en el Registro', ['(194) Capital pdte. inscripción'], ['(100) Capital social']),
  'Constitución: los tres asientos básicos (izquierda Debe, derecha Haber)', 360, 222);
F['ej:t1e1'] = F['t1:3'];
F['t1:1'] = S(CHAIN(['Acuerdo|de fundación', 'Escritura|pública', 'Inscripción|en el Registro', 'Personalidad|jurídica'], 72, 70, { key: [2] }) + M(180, 176, 'Hasta la inscripción, el capital se registra en la cuenta 194', 'class="sm"'), 'Constitución de una sociedad de capital', 360, 200);
F['t1:4'] = S(R(10, 20, 340, 60, 'box') + M(180, 44, 'A · Estado de ingresos y gastos reconocidos', 'class="b"') + M(180, 64, 'resultado de PyG + ingresos y gastos imputados al PN', 'class="sm"')
  + R(10, 96, 340, 92, 'box') + M(180, 118, 'B · Estado total de cambios en el PN', 'class="b"')
  + ['Capital', 'Prima', 'Reservas', 'Resultado', 'Subv.'].map((c, i) => R(22 + i * 65, 130, 58, 46, 'chipr') + M(51 + i * 65, 157, c, 'class="sm"')).join(''),
  'El ECPN tiene dos partes', 360, 200);
F['t2:1'] = (() => { const m = MAP(0, 4, 0, 12, 44, 190, 330, 26); const Va = 10, E = 6, A = 3, N = 1, Vd = (A * Va + N * E) / (A + N);
  return S(AX('', 'valor') + R(m.x(.5), m.y(Va), 60, m.y(0) - m.y(Va), 'fb2') + R(m.x(1.8), m.y(Vd), 60, m.y(0) - m.y(Vd), 'fb1') + R(m.x(3.1), m.y(E), 46, m.y(0) - m.y(E), 'fb1')
    + M(m.x(.5) + 30, m.y(Va) - 6, 'V<tspan dy="3" class="sub">a</tspan>') + M(m.x(1.8) + 30, m.y(Vd) - 6, 'V<tspan dy="3" class="sub">d</tspan>') + M(m.x(3.1) + 23, m.y(E) - 6, 'E')
    + L(m.x(.5) + 60, m.y(Va), m.x(1.8) + 60, m.y(Va), 'dash') + ARR(m.x(1.8) + 70, m.y(Va), m.x(1.8) + 70, m.y(Vd) + 2, 'ln2') + T(m.x(1.8) + 76, (m.y(Va) + m.y(Vd)) / 2 + 4, 'D = V<tspan dy="3" class="sub">a</tspan><tspan dy="-3"> − V</tspan><tspan dy="3" class="sub">d</tspan>', 'class="acc"')
    + M(m.x(.5) + 30, 208, 'antes', 'class="sm"') + M(m.x(1.8) + 30, 208, 'después', 'class="sm"') + M(m.x(3.1) + 23, 208, 'emisión', 'class="sm"'),
    'Derecho de suscripción: V<sub>d</sub> = (A·V<sub>a</sub> + N·E)/(A + N)', 360, 216); })();
F['t2:4'] = (() => { const m = MAP(0, 3, 0, 10, 44, 190, 330, 26);
  return S(AX('', 'capital') + PL([[m.x(0), m.y(6)], [m.x(1), m.y(6)], [m.x(1), m.y(0)], [m.x(1.6), m.y(0)], [m.x(1.6), m.y(8)], [m.x(3), m.y(8)]], 'ln2')
    + M(m.x(.5), m.y(6) - 8, 'capital inicial', 'class="sm"') + T(m.x(1.6) + 6, m.y(0) - 8, 'reducción a 0', 'class="sm"') + M(m.x(2.3), m.y(8) - 8, 'aumento simultáneo', 'class="sm"'),
    'Operación acordeón: se reduce (por pérdidas) y se amplía a la vez', 360, 210); })();
F['t3:1'] = (() => { const P0 = 1000, i = .1, n = 5, c = P0 * i / (1 - Math.pow(1 + i, -n)); let s = P0; const rows = []; for (let k = 1; k <= n; k++) { const int = s * i, am = c - int; rows.push([int, am]); s -= am; }
  const m = MAP(0, n + 1, 0, 300, 44, 190, 330, 26);
  return S(AX('año', 'cuota') + rows.map(([a, b], k) => R(m.x(k + 1) - 16, m.y(b), 32, m.y(0) - m.y(b), 'fb1', 2) + R(m.x(k + 1) - 16, m.y(a + b), 32, m.y(b) - m.y(a + b), 'fb2', 2) + M(m.x(k + 1), 208, k + 1, 'class="sm"')).join('')
    + R(60, 22, 10, 10, 'fb2', 2) + T(74, 31, 'intereses', 'class="sm"') + R(140, 22, 10, 10, 'fb1', 2) + T(154, 31, 'amortización', 'class="sm"'),
    'Préstamo francés: cuota constante; los intereses bajan y la amortización sube', 360, 216); })();
F['ej:t3e3'] = F['t3:1'];
F['t3:4'] = (() => { const m = MAP(0, 12, 0, 100, 44, 190, 330, 26);
  return S(AX('mes', 'saldo') + L(m.x(0), m.y(80), m.x(12), m.y(80), 'dash') + E(m.x(12), m.y(80) - 6, 'límite', 'class="sm"')
    + PG([[m.x(0), m.y(0)], [m.x(0), m.y(30)], [m.x(3), m.y(30)], [m.x(3), m.y(55)], [m.x(7), m.y(55)], [m.x(7), m.y(20)], [m.x(10), m.y(20)], [m.x(10), m.y(65)], [m.x(12), m.y(65)], [m.x(12), m.y(0)]], 'soft')
    + M(m.x(5), m.y(40), 'dispuesto → intereses', 'class="sm"') + M(m.x(5), m.y(68), 'no dispuesto → comisión', 'class="sm acc"'),
    'Póliza de crédito: intereses sobre lo dispuesto y comisión sobre lo no dispuesto', 360, 210); })();
F['t4:0'] = S(R(120, 12, 120, 34, 'box k') + M(180, 34, 'Activos financieros', 'class="b"')
  + [['Coste|amortizado', 10], ['VR con cambios|en PyG', 98], ['Coste', 186], ['VR con cambios|en PN', 274]].map(([s, x]) => ARR(180, 46, x + 38, 92) + R(x, 94, 76, 50, 'box') + s.split('|').map((l, j) => M(x + 38, 114 + j * 14, l, 'class="sm"')).join('')).join('')
  + M(180, 176, 'La categoría decide cómo se valora después de la compra', 'class="sm"'), 'Las cuatro categorías de activos financieros', 360, 190);
F['t4:1'] = (() => { const m = MAP(0, 4, 85, 102, 44, 190, 330, 26); const v = k => 100 / Math.pow(1.04, 4 - k); const p2 = [0, 1, 2, 3, 4].map(k => [m.x(k), m.y(v(k))]);
  return S(AX('año', 'valor') + L(m.x(0), m.y(100), m.x(4), m.y(100), 'dash') + E(m.x(4), m.y(100) - 6, 'valor de reembolso', 'class="sm"') + PL(p2, 'ln2') + p2.map(p => C(p[0], p[1], 3.2)).join('')
    + T(m.x(0) + 10, m.y(v(0)) + 4, 'coste inicial', 'class="sm"') + T(m.x(0) + 10, 74, 'CA<tspan dy="3" class="sub">t</tspan><tspan dy="-3"> = CA</tspan><tspan dy="3" class="sub">t−1</tspan><tspan dy="-3"> + intereses TIE − cobros</tspan>', 'class="sm"'),
    'Coste amortizado: converge al valor de reembolso con el tipo de interés efectivo', 360, 214); })();
F['t4:2'] = S(R(10, 96, 90, 44, 'box k') + M(55, 122, 'Empresa', 'class="b"') + R(135, 14, 90, 44, 'box') + M(180, 40, 'Factor', 'class="b"') + R(260, 96, 90, 44, 'box') + M(305, 122, 'Cliente', 'class="b"')
  + ARR(40, 94, 136, 38) + T(18, 56, 'cede el crédito', 'class="sm"') + ARR(150, 60, 76, 96, 'ln2') + T(116, 92, 'anticipo − comisión', 'class="sm acc"')
  + ARR(258, 130, 102, 130, 'dash') + M(180, 150, 'venta a crédito', 'class="sm"') + ARR(300, 94, 226, 40) + T(268, 60, 'paga al factor', 'class="sm"')
  + M(180, 178, 'Con recurso: el riesgo sigue en la empresa → deuda (5208)', 'class="sm"') + M(180, 194, 'Sin recurso: se da de baja el crédito', 'class="sm"'), 'Factoring', 360, 204);
F['t5:4'] = (() => { const m = MAP(0, 5, 0, 1000, 44, 190, 330, 26);
  return S(AX('año', 'valor') + PL([[m.x(0), m.y(1000)], [m.x(5), m.y(200)]], 'ln2') + L(m.x(0), m.y(200), m.x(5), m.y(200), 'dash') + T(m.x(0) + 6, m.y(200) - 6, 'valor residual', 'class="sm"')
    + [1, 2, 3, 4, 5].map(k => R(m.x(k) - 9, m.y(160), 18, m.y(0) - m.y(160), 'fb1', 2)).join('')
    + T(m.x(2.2), m.y(648) - 10, 'valor neto contable', 'class="sm acc"'),
    'Amortización lineal: cuota = (precio − valor residual) / vida útil', 360, 210); })();
F['t5:5'] = (() => { const m = MAP(0, 4, 0, 100, 44, 190, 330, 26);
  return S(AX('', '') + R(m.x(.4), m.y(90), 50, m.y(0) - m.y(90), 'fb2') + M(m.x(.4) + 25, m.y(90) - 6, 'VNC') + R(m.x(1.6), m.y(62), 50, m.y(0) - m.y(62), 'fb1') + M(m.x(1.6) + 25, 208, 'VR − costes', 'class="sm"')
    + R(m.x(2.8), m.y(70), 50, m.y(0) - m.y(70), 'fb1') + M(m.x(2.8) + 25, 208, 'valor en uso', 'class="sm"') + L(m.x(.4) + 50, m.y(70), m.x(2.8), m.y(70), 'dash')
    + ARR(m.x(.4) + 60, m.y(90), m.x(.4) + 60, m.y(70) + 2, 'ln2') + T(m.x(.4) + 66, m.y(80) + 4, 'deterioro', 'class="acc"'),
    'Deterioro = VNC − importe recuperable (el mayor de VR − costes de venta y valor en uso)', 360, 210); })();
F['ej:t5e4'] = F['t5:5'];
F['t6:2'] = (() => { const m = MAP(0, 5, 0, 1000, 44, 190, 330, 26);
  return S(AX('año', 'saldo') + PL([[m.x(0), m.y(1000)], [m.x(5), m.y(0)]], 'ln') + PL([[m.x(0), m.y(400)], [m.x(5), m.y(0)]], 'ln2')
    + T(m.x(.3), m.y(1000) + 4, '  activo (VNC)', 'class="sm"') + T(m.x(.3), m.y(400) - 8, 'subvención (130)', 'class="sm acc"')
    + M(m.x(3.4), 40, 'cada año: (130) → (746)', 'class="sm"') + M(m.x(3.4), 56, 'en la misma proporción que la amortización', 'class="sm"'),
    'Subvención de capital: se imputa a resultados al ritmo de la amortización del activo', 360, 210); })();
F['ej:t6e1'] = F['t6:2'];
F['t6:0'] = S(CHAIN(['Resultado|de PyG', 'Ingresos y gastos|imputados al PN', 'Resultado|global'], 70, 64, { key: [2] }) + M(180, 168, 'Grupos 8 y 9 → subgrupo 13 (PN); transferencias → PyG', 'class="sm"'), 'Resultado global = PyG + lo imputado al patrimonio neto', 360, 186);

/* ───────── DPO ───────── */
F['d1:0'] = S(CHAIN(['Entradas|materiales, trabajo', 'Transformación', 'Salidas|bienes y servicios'], 50, 64, { key: [1] })
  + PL([[300, 118], [300, 150], [60, 150], [60, 118]], 'dash') + PG([[60, 116], [55, 124], [65, 124]], 'tip') + M(180, 166, 'retroalimentación y control', 'class="sm"'), 'La empresa como sistema productivo', 360, 184);
F['d1:4'] = S(PL([[30, 50], [330, 50]], 'ax') + ['Proyecto', 'Taller', 'Lotes', 'Línea', 'Continuo'].map((s, i) => C(48 + i * 66, 50, 6, i === 2 ? 'dot k' : 'dot') + M(48 + i * 66, 76, s, 'class="sm"')).join('')
  + E(330, 30, 'volumen ↑  ·  estandarización ↑', 'class="sm"') + T(30, 30, 'variedad ↑  ·  flexibilidad ↑', 'class="sm"'), 'Del sistema más flexible al más estandarizado', 360, 90);
F['d2:1'] = S(['Generación de ideas', 'Selección', 'Diseño preliminar', 'Diseño detallado', 'Lanzamiento'].map((s, i) => { const w = 320 - i * 52; return PG([[180 - w / 2, 14 + i * 38], [180 + w / 2, 14 + i * 38], [180 + w / 2 - 26, 46 + i * 38], [180 - w / 2 + 26, 46 + i * 38]], i === 4 ? 'soft k' : 'soft') + M(180, 34 + i * 38, s, 'class="sm"'); }).join(''), 'El embudo del desarrollo de producto: muchas ideas, pocos lanzamientos', 360, 210);
F['d3:4'] = S(AX('volumen →', 'flexibilidad') + L(64, 40, 320, 186, 'ln2') + [['Proyecto', 70, 44], ['Taller', 128, 77], ['Lotes', 186, 110], ['Línea', 244, 143], ['Continuo', 300, 172]].map(([s, x, y]) => C(x, y, 4, 'dot k') + T(x + 8, y - 6, s, 'class="sm"')).join('')
  + T(210, 50, 'fuera de la diagonal:', 'class="sm"') + T(210, 64, 'costes innecesarios', 'class="sm"'), 'Matriz producto-proceso', 360, 214);
F['d3:5'] = (() => { const b = [['M1', [[0, 4], [4, 8], [8, 12]]], ['M2', [[4, 10], [10, 16], [16, 22]]], ['M3', [[10, 13], [16, 19], [22, 25]]]];
  return S(b.map(([n, ts], i) => T(14, 52 + i * 40, n, 'class="b"') + ts.map(([a, c], k) => R(46 + a * 11.5, 38 + i * 40, (c - a) * 11.5 - 2, 22, i === 1 ? 'fb2' : 'fb1', 3) + M(46 + (a + c) / 2 * 11.5, 53 + i * 40, 'P' + (k + 1), 'class="sm inv"')).join('')).join('')
    + L(46, 162, 340, 162, 'ax') + [0, 5, 10, 15, 20, 25].map(v => M(46 + v * 11.5, 176, v, 'class="sm"')).join('') + T(46, 24, 'M2 es el cuello de botella: marca el ritmo de salida', 'class="sm acc"'),
    'Diagrama de Gantt de tres máquinas en serie', 360, 190); })();
F['ej:d3e4'] = F['d3:5'];
F['d4:1'] = S(T(10, 20, 'Por producto', 'class="b"') + [0, 1, 2, 3].map(i => R(10 + i * 30, 30, 22, 22, 'box') + (i < 3 ? ARR(33 + i * 30, 41, 39 + i * 30, 41) : '')).join('')
  + T(130, 20, 'Por proceso', 'class="b"') + [[130, 30], [180, 30], [130, 74], [180, 74]].map(([x, y]) => R(x, y, 40, 30, 'box')).join('') + ARR(170, 45, 180, 85, 'dash') + ARR(150, 60, 196, 74, 'dash') + ARR(196, 60, 152, 74, 'dash')
  + T(250, 20, 'Posición fija', 'class="b"') + R(278, 48, 44, 36, 'box k') + [[258, 36], [338, 36], [258, 98], [338, 98]].map(([x, y]) => C(x, y, 6) + L(x, y, 300, 66, 'dash')).join('')
  + M(60, 124, 'flujo en línea', 'class="sm"') + M(170, 124, 'flujo cruzado', 'class="sm"') + M(300, 124, 'los recursos van al producto', 'class="sm"'), 'Tipologías básicas de distribución en planta', 360, 136);
F['d5:3'] = (() => { const pts = [[2, 8, 3], [7, 9, 5], [8, 2, 2], [3, 3, 4]]; const sw = pts.reduce((s, p) => s + p[2], 0), cx = pts.reduce((s, p) => s + p[0] * p[2], 0) / sw, cy = pts.reduce((s, p) => s + p[1] * p[2], 0) / sw; const m = MAP(0, 10, 0, 10, 44, 196, 334, 18);
  return S(AX('x', 'y') + pts.map(([x, y, w]) => L(m.x(x), m.y(y), m.x(cx), m.y(cy), 'hair') + C(m.x(x), m.y(y), 4 + w * 2.2) + T(m.x(x) + 10 + w * 2, m.y(y) + 4, 'peso ' + w, 'class="sm"')).join('')
    + C(m.x(cx), m.y(cy), 6, 'dot k') + T(m.x(cx) + 10, m.y(cy) - 8, 'centro', 'class="acc"'),
    'Centro de gravedad: x* = Σ xᵢ·wᵢ / Σ wᵢ ; y* = Σ yᵢ·wᵢ / Σ wᵢ', 360, 214); })();
F['ej:d5e2'] = F['d5:3'];
F['d5:4'] = (() => { const m = MAP(0, 100, 0, 1000, 44, 190, 334, 26); const A = [300, 3], B = [500, 1.6], Cc = [150, 6];
  return S(AX('volumen', 'coste total') + [[A, 'A'], [B, 'B'], [Cc, 'C']].map(([[f, v], n]) => PL([[m.x(0), m.y(f)], [m.x(100), m.y(f + v * 100)]], 'ln') + T(m.x(100) - 2, m.y(Math.min(1000, f + v * 100)) - 4, n, 'class="b"')).join('')
    + PL([[m.x(0), m.y(150)], [m.x(50), m.y(450)], [m.x(100), m.y(600)]], 'ln2') + C(m.x(50), m.y(450), 4, 'dot k') + T(m.x(50) + 8, m.y(450) + 16, 'punto muerto C–A', 'class="sm acc"'),
    'Punto muerto: coste total = CF + cv·Q; se elige la recta más baja para cada volumen', 360, 210); })();
F['ej:d5e3'] = F['d5:4'];
F['d6:1'] = (() => { const m = MAP(0, 100, 0, 100, 44, 196, 334, 22); const f = x => 100 * (1 - Math.pow(1 - x / 100, 3.2));
  return S(AX('% artículos', '% valor') + PL(FN(f, 0, 100, m), 'ln2') + L(m.x(20), m.y(0), m.x(20), m.y(f(20)), 'dash') + L(m.x(50), m.y(0), m.x(50), m.y(f(50)), 'dash')
    + M(m.x(10), m.y(4), 'A', 'class="b"') + M(m.x(35), m.y(4), 'B', 'class="b"') + M(m.x(75), m.y(4), 'C', 'class="b"') + T(m.x(20) + 6, m.y(f(20)) + 14, '≈ 20 % de artículos → ≈ 80 % del valor', 'class="sm"'),
    'Análisis ABC (regla 80-20)', 360, 214); })();
F['d6:3'] = (() => { const m = MAP(0, 4, 0, 100, 44, 190, 334, 26); const pts = []; for (let k = 0; k < 4; k++) { pts.push([m.x(k), m.y(100)], [m.x(k + 1), m.y(0)]); }
  return S(AX('tiempo', 'stock') + PL(pts, 'ln2') + L(m.x(0), m.y(30), m.x(4), m.y(30), 'dash') + E(m.x(4), m.y(30) - 6, 'punto de pedido', 'class="sm"')
    + L(m.x(.7), m.y(-2), m.x(1), m.y(-2), 'ln') + M(m.x(.85), 204, 'L', 'class="sm"') + T(m.x(1) + 4, m.y(100) + 14, 'Q', 'class="b"'),
    'Modelo de cantidad fija: cuando el stock llega al punto de pedido se pide Q; llega tras el plazo L', 360, 212); })();
F['d6:4'] = (() => { const m = MAP(0, 10, 0, 10, 44, 190, 334, 26); const K = 9, h = 1;
  return S(AX('Q', 'coste') + PL(FN(q => K / q, .9, 10, m), 'ln') + PL(FN(q => h * q / 2.2, 0, 10, m), 'ln') + PL(FN(q => K / q + h * q / 2.2, 1.2, 10, m), 'ln2')
    + L(m.x(Math.sqrt(K * 2.2)), m.y(0), m.x(Math.sqrt(K * 2.2)), m.y(2 * Math.sqrt(K / 2.2)), 'dash') + M(m.x(Math.sqrt(K * 2.2)), 204, 'Q*', 'class="b"')
    + T(m.x(9), m.y(9 / 2.2) + 14, 'mantenimiento', 'class="sm"') + T(m.x(7.4), m.y(K / 7.4) + 14, 'pedido', 'class="sm"') + T(m.x(7.2), m.y(K / 7.2 + 7.2 / 2.2) - 8, 'total', 'class="sm acc"'),
    'Lote económico: Q* = √(2·D·S / H), donde el coste total es mínimo', 360, 214); })();
F['ej:d6e3'] = F['d6:4'];
F['d7:4'] = (() => { const d = [60, 80, 120, 140, 100, 70]; const m = MAP(0, 6, 0, 160, 44, 190, 334, 26);
  return S(AX('mes', 'unidades') + d.map((v, i) => R(m.x(i) + 8, m.y(v), 30, m.y(0) - m.y(v), 'fb1', 2)).join('') + L(m.x(0), m.y(95), m.x(6), m.y(95), 'ln2')
    + T(m.x(4.1), m.y(95) - 6, 'nivelación', 'class="sm acc"') + PL(d.map((v, i) => [m.x(i) + 23, m.y(v)]), 'dash') + T(m.x(2.4), m.y(146), 'caza', 'class="sm"'),
    'Estrategias puras: caza (la producción sigue a la demanda) o nivelación (producción constante con inventario)', 360, 210); })();
F['ej:d7e1'] = F['d7:4'];
F['d8:4'] = S(['1', '2', '3', '4', '5', '6'].map((s, i) => R(30 + i * 52, 40, 46, 30, 'box') + M(53 + i * 52, 60, 'sem ' + s, 'class="sm"')).join('')
  + R(30, 84, 150, 26, 'fb2', 4) + M(105, 101, 'pedidos comprometidos', 'class="sm inv"') + R(186, 84, 150, 26, 'soft', 4) + M(261, 101, 'libre para prometer', 'class="sm"')
  + M(180, 140, 'DPP = PMP del periodo − pedidos hasta el siguiente PMP', 'class="sm b"') + M(180, 158, '(en el primer periodo se suma el stock inicial)', 'class="sm"'), 'Disponible para prometer', 360, 172);
F['d9:0'] = S(R(150, 12, 60, 30, 'box k') + M(180, 32, 'A', 'class="b"') + ARR(170, 42, 90, 82) + ARR(190, 42, 270, 82) + R(60, 84, 60, 30, 'box') + M(90, 104, 'B ×2', 'class="b"') + R(240, 84, 60, 30, 'box') + M(270, 104, 'C ×1', 'class="b"')
  + ARR(90, 114, 60, 150) + ARR(90, 114, 120, 150) + R(30, 152, 60, 30, 'box') + M(60, 172, 'D ×3', 'class="b"') + R(100, 152, 60, 30, 'box') + M(130, 172, 'E ×1', 'class="b"')
  + T(210, 150, 'nivel 0: producto final', 'class="sm"') + T(210, 166, 'nivel 1, 2: componentes', 'class="sm"') + T(210, 182, 'necesidad de D = 2 × 3 por A', 'class="sm acc"'), 'Lista de materiales (estructura del producto)', 360, 196);
F['ej:d9e1'] = F['d9:0'];

/* ───────── MACRO ───────── */
F['m1:4'] = (() => { const m = MAP(0, 10, 0, 10, 44, 190, 334, 26);
  return S(AX('tiempo', 'PIB') + PL([[m.x(0), m.y(3)], [m.x(10), m.y(7)]], 'dash') + PL(FN(t => 3 + .4 * t + 1.2 * Math.sin(t * 1.25), 0, 10, m), 'ln2')
    + T(m.x(1.3), m.y(3 + .52 + 1.2) - 8, 'pico', 'class="sm"') + T(m.x(3.8), m.y(3 + 1.5 - 1.2) + 18, 'valle', 'class="sm"') + E(m.x(10), m.y(4.4), 'tendencia (potencial)', 'class="sm"'),
    'Ciclo económico: expansión, pico, recesión y valle alrededor de la tendencia', 360, 210); })();
F['m2:1'] = S(R(130, 70, 100, 50, 'box k') + M(180, 100, 'PIB', 'class="b"') + [['Producción|Σ valor añadido', 6, 10], ['Gasto|C + I + G + X − M', 234, 10], ['Renta|salarios + EBE + imp. netos', 120, 150]].map(([s, x, y]) => R(x, y, 120, 46, 'box') + s.split('|').map((l, j) => M(x + 60, y + 20 + j * 14, l, j ? 'class="sm"' : 'class="b"')).join('')).join('')
  + ARR(110, 46, 140, 70) + ARR(250, 46, 220, 70) + ARR(180, 150, 180, 122), 'Los tres enfoques miden lo mismo', 360, 204);
F['m3:1'] = (() => { const m = MAP(0, 10, 0, 10, 44, 196, 334, 18);
  return S(AX('Y', 'DA') + PL([[m.x(0), m.y(0)], [m.x(10), m.y(10)]], 'dash') + T(m.x(9), m.y(9.6), '45°', 'class="sm"') + PL([[m.x(0), m.y(2)], [m.x(10), m.y(8)]], 'ln') + PL([[m.x(0), m.y(3.2)], [m.x(10), m.y(9.2)]], 'ln2')
    + L(m.x(5), m.y(0), m.x(5), m.y(5), 'hair') + L(m.x(8), m.y(0), m.x(8), m.y(8), 'hair') + M(m.x(5), 210, 'Y₀', 'class="sm"') + M(m.x(8), 210, 'Y₁', 'class="sm"') + T(m.x(.2), m.y(2) + 14, 'DA₀', 'class="sm"') + T(m.x(.2), m.y(3.2) - 6, 'DA₁ (↑A)', 'class="sm acc"')
    + T(m.x(5.4), m.y(1), 'ΔY = α·ΔA', 'class="acc"'),
    'Cruz keynesiana: un aumento del gasto autónomo eleva Y en un múltiplo (multiplicador)', 360, 220); })();
F['ej:m3e1'] = F['m3:1'];
F['m4:4'] = (() => { const r0 = .2, m = MAP(0, 8, 0, 100, 44, 190, 334, 26);
  return S(AX('banco', 'depósito nuevo') + Array.from({ length: 7 }, (_, k) => R(m.x(k) + 8, m.y(100 * Math.pow(1 - r0, k)), 26, m.y(0) - m.y(100 * Math.pow(1 - r0, k)), k ? 'fb1' : 'fb2', 2)).join('')
    + T(m.x(4), m.y(80), 'cada banco presta (1 − r)', 'class="sm"') + T(m.x(4), m.y(68), 'total = depósito inicial / r', 'class="sm acc"'),
    'Creación de dinero bancario: los depósitos se multiplican por 1/r', 360, 210); })();
F['ej:m4e2'] = F['m4:4'];
F['m5:0'] = (() => { const m = MAP(0, 10, 0, 10, 44, 196, 334, 18);
  return S(AX('I', 'i') + PL([[m.x(1), m.y(9)], [m.x(9), m.y(1.5)]], 'ln2') + T(m.x(8.2), m.y(2.4) - 8, 'I = I₀ − b·i', 'class="sm"'), 'La inversión depende negativamente del tipo de interés', 360, 214); })();
F['m5:4'] = (() => { const m = MAP(0, 10, 0, 10, 44, 196, 334, 18);
  return S(AX('Y', 'i') + PL([[m.x(1), m.y(9)], [m.x(8), m.y(1.5)]], 'ln') + PL([[m.x(3), m.y(9.5)], [m.x(10), m.y(2)]], 'dash') + PL([[m.x(1.5), m.y(1.5)], [m.x(9.5), m.y(9)]], 'ln2')
    + T(m.x(7.6), m.y(1.5) + 14, 'IS₀', 'class="sm"') + T(m.x(9.6), m.y(2) + 14, 'IS₁', 'class="sm"') + T(m.x(9.3), m.y(9) - 6, 'LM', 'class="sm acc"')
    + C(m.x(4.967), m.y(5.21), 3.5, 'dot') + C(m.x(6.282), m.y(6.0), 3.5, 'dot k') + T(m.x(6.282) + 10, m.y(6.0) + 14, '↑G: ↑Y, ↑i', 'class="sm acc"'),
    'IS-LM: una política fiscal expansiva desplaza la IS a la derecha', 360, 214); })();
F['ej:m5e1'] = F['m5:4'];

/* ───────── MÉTODOS ESTADÍSTICOS ───────── */
const NORMAL = (a, b, cap, lab) => { const m = MAP(-3.6, 3.6, 0, .42, 30, 180, 330, 20); const sh = FN(npdf, a, b, m, 60);
  return S(L(30, 180, 330, 180, 'ax') + PG([[m.x(a), m.y(0)], ...sh, [m.x(b), m.y(0)]], 'acc') + PL(FN(npdf, -3.6, 3.6, m), 'ln') + L(m.x(0), m.y(0), m.x(0), m.y(npdf(0)), 'hair')
    + M(m.x(0), 196, 'μ', 'class="sm"') + (lab || ''), cap, 360, 206); };
F['e1:5'] = NORMAL(-3.6, 1, 'pnorm(x, μ, σ) = área a la izquierda de x; qnorm(p) hace el camino inverso', T(242, 160, 'x', 'class="b"') + T(130, 150, 'P(X ≤ x)', 'class="b"'));
F['ej:e1x3'] = F['e1:5'];
F['e1:3'] = (() => { const v = [3, 6, 9, 12, 8, 5, 3, 1]; const m = MAP(0, 8, 0, 14, 44, 140, 334, 20);
  return S(L(44, 140, 334, 140, 'ax') + v.map((h, i) => R(m.x(i) + 1, m.y(h), (m.x(1) - m.x(0)) - 2, m.y(0) - m.y(h), 'fb1', 1)).join('')
    + L(m.x(.5), 176, m.x(1.8), 176, 'ln') + R(m.x(1.8), 166, m.x(4.6) - m.x(1.8), 20, 'soft', 3) + L(m.x(3.1), 166, m.x(3.1), 186, 'ln2') + L(m.x(4.6), 176, m.x(7.6), 176, 'ln')
    + M(m.x(1.8), 202, 'Q1', 'class="sm"') + M(m.x(3.1), 202, 'mediana', 'class="sm"') + M(m.x(4.6), 202, 'Q3', 'class="sm"'),
    'Histograma y diagrama de caja de una variable numérica (asimetría a la derecha)', 360, 210); })();
F['e2:0'] = S(`<ellipse class="soft" cx="100" cy="94" rx="86" ry="66"/>` + Array.from({ length: 34 }, (_, i) => C(40 + (i * 37) % 120, 50 + (i * 53) % 88, 2.6, i % 5 ? 'dot' : 'dot k')).join('')
  + `<circle class="box" cx="280" cy="94" r="44"/>` + [0, 1, 2, 3, 4, 5, 6].map(i => C(262 + (i % 3) * 18, 78 + Math.floor(i / 3) * 16, 2.6, 'dot k')).join('')
  + ARR(190, 74, 232, 74) + M(212, 64, 'muestreo', 'class="sm"') + ARR(234, 116, 190, 116, 'ln2') + M(212, 134, 'inferencia', 'class="sm acc"')
  + M(100, 178, 'población: parámetro (μ, p)', 'class="sm"') + M(280, 178, 'muestra: estadístico (x̄, p̂)', 'class="sm"'), 'Población, muestra e inferencia', 360, 190);
F['e2:2'] = S([['Aleatorio simple', 10], ['Estratificado', 128], ['Por conglomerados', 246]].map(([s, x], g) => R(x, 20, 104, 104, 'box') + M(x + 52, 144, s, 'class="sm"')
  + (g === 1 ? L(x, 54, x + 104, 54, 'hair') + L(x, 88, x + 104, 88, 'hair') : '') + (g === 2 ? L(x + 52, 20, x + 52, 124, 'hair') + L(x, 72, x + 104, 72, 'hair') + R(x + 54, 74, 48, 48, 'soft', 3) : '')
  + Array.from({ length: 25 }, (_, i) => { const cx = x + 12 + (i % 5) * 20, cy = 32 + Math.floor(i / 5) * 20; const sel = g === 0 ? [2, 8, 11, 19, 23].includes(i) : g === 1 ? [1, 3, 7, 13, 17, 21].includes(i) : (i % 5 > 2 && i > 14);
    return C(cx, cy, 3, sel ? 'dot k' : 'dot'); }).join('')).join(''), 'Diseños muestrales: los puntos oscuros entran en la muestra', 360, 156);
F['e3:1'] = (() => { let s = 7, sum = 0; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; const pts = []; const m = MAP(0, 200, 0, 1, 44, 190, 334, 26);
  for (let n = 1; n <= 200; n++) { sum += rnd() < .5 ? 1 : 0; pts.push([m.x(n), m.y(sum / n)]); }
  return S(AX('n', 'media') + L(m.x(0), m.y(.5), m.x(200), m.y(.5), 'dash') + PL(pts, 'ln2') + E(m.x(200), m.y(.5) - 6, 'μ', 'class="b"'), 'Ley de los grandes números: la media muestral se acerca a μ al crecer n', 360, 212); })();
F['e3:2'] = (() => { const m = MAP(-4, 4, 0, 1.25, 30, 180, 330, 20); const p = (z, s) => npdf(z / s) / s;
  return S(L(30, 180, 330, 180, 'ax') + PL(FN(z => p(z, 1.6), -4, 4, m), 'ln') + PL(FN(z => p(z, .4), -4, 4, m, 120), 'ln2') + T(m.x(1.9), m.y(.2), 'población (σ)', 'class="sm"') + T(m.x(.5), m.y(.9), 'x̄ (σ/√n)', 'class="sm acc"') + M(m.x(0), 196, 'μ', 'class="sm"'),
    'La distribución de x̄ tiene la misma media y menos dispersión: σ/√n', 360, 206); })();
F['e4:0'] = (() => { const iv = [[-.4, 1.6], [-1.3, .7], [.2, 2.2], [-.9, 1.1], [1.3, 3.3], [-1.6, .4], [-.2, 1.8]];
  return S(L(180, 16, 180, 196, 'dash') + M(180, 210, 'μ', 'class="b"') + iv.map(([a, b], i) => { const out = a > 0 || b < 0; return L(180 + a * 48, 30 + i * 24, 180 + b * 48, 30 + i * 24, out ? 'ln2' : 'ln') + C(180 + (a + b) / 2 * 48, 30 + i * 24, 3, out ? 'dot k' : 'dot'); }).join('')
    + T(250, 148, 'no contiene μ', 'class="sm acc"'), 'Con un 95 % de confianza, el 95 % de los intervalos así construidos contiene μ', 360, 220); })();
F['e4:2'] = NORMAL(1.96, 3.6, 'Contraste bilateral: se rechaza H₀ si |z| > z<sub>α/2</sub> (áreas en las colas)',
  PG([[30 + (-3.6 + 3.6) / 7.2 * 300, 180], ...FN(npdf, -3.6, -1.96, MAP(-3.6, 3.6, 0, .42, 30, 180, 330, 20), 30), [30 + (-1.96 + 3.6) / 7.2 * 300, 180]], 'acc') + M(30 + (5.56) / 7.2 * 300 + 18, 150, 'α/2', 'class="sm acc"') + M(30 + 1.64 / 7.2 * 300 - 18, 150, 'α/2', 'class="sm acc"') + M(180, 120, 'no rechazo', 'class="sm"'));
F['ej:e4x1'] = F['e4:2'];
F['e5:0'] = (() => { const m = MAP(-4, 4, 0, .42, 30, 180, 330, 20); const t3 = x => 2 / (Math.PI * Math.sqrt(3) * Math.pow(1 + x * x / 3, 2));
  return S(L(30, 180, 330, 180, 'ax') + PL(FN(npdf, -4, 4, m), 'dash') + PL(FN(t3, -4, 4, m), 'ln2') + T(m.x(.4), m.y(.405), 'Normal', 'class="sm"') + T(m.x(2.2), m.y(.06), 't (colas más pesadas)', 'class="sm acc"'),
    'La t de Student: como la Normal pero con más probabilidad en las colas; se acerca a ella al crecer los gl', 360, 196); })();
F['e6:1'] = S(L(30, 90, 330, 90, 'ax') + [0, .2, .4, .6, .8, 1].map(v => L(30 + v * 300, 86, 30 + v * 300, 94, 'ax') + M(30 + v * 300, 110, v, 'class="sm"')).join('') + L(30 + .52 * 300, 70, 30 + .68 * 300, 70, 'ln2') + C(30 + .6 * 300, 70, 4, 'dot k')
  + M(30 + .6 * 300, 56, 'p̂ ± z·√(p̂(1 − p̂)/n)', 'class="sm acc"'), 'Intervalo de confianza para una proporción', 360, 124);
F['e7:0'] = (() => { const f = x => x * Math.exp(-x / 2) / 4; const m = MAP(0, 16, 0, .2, 40, 180, 334, 24);
  return S(L(40, 180, 334, 180, 'ax') + PG([[m.x(9.49), m.y(0)], ...FN(f, 9.49, 16, m, 40), [m.x(16), m.y(0)]], 'acc') + PL(FN(f, 0, 16, m), 'ln') + M(m.x(9.49), 196, 'χ²crítico', 'class="sm"') + T(m.x(11), m.y(.05), 'rechazo (α)', 'class="sm acc"'),
    'χ² con 4 gl: siempre positiva y asimétrica; se rechaza solo en la cola derecha', 360, 206); })();
F['e8:1'] = (() => { const g = [[3, 4, 5, 4.5, 3.5], [6, 7, 6.5, 7.5, 6], [4.5, 5.5, 5, 6, 4]]; const m = MAP(0, 3, 0, 9, 44, 190, 334, 20); const gm = 5.27;
  return S(AX('', 'y') + L(m.x(0), m.y(gm), m.x(3), m.y(gm), 'dash') + T(m.x(0) + 4, m.y(gm) - 6, 'media global', 'class="sm"')
    + g.map((v, i) => { const mu = v.reduce((a, b) => a + b) / v.length; return v.map((y, k) => C(m.x(i + .3 + k * .1), m.y(y), 3)).join('') + L(m.x(i + .2), m.y(mu), m.x(i + .8), m.y(mu), 'ln2') + M(m.x(i + .5), 206, 'grupo ' + (i + 1), 'class="sm"'); }).join(''),
    'ANOVA: variabilidad entre grupos (medias) frente a variabilidad dentro de los grupos', 360, 214); })();
F['e9:1'] = (() => { const d = [[1, 2.2], [2, 2.8], [3, 4.1], [4, 4.3], [5, 5.6], [6, 5.9], [7, 7.4], [8, 7.6]]; const m = MAP(0, 9, 0, 9, 44, 196, 334, 18); const a = 1.2, b = .82;
  return S(AX('x', 'y') + PL([[m.x(.3), m.y(a + b * .3)], [m.x(8.7), m.y(a + b * 8.7)]], 'ln2') + d.map(([x, y]) => L(m.x(x), m.y(y), m.x(x), m.y(a + b * x), 'hair') + C(m.x(x), m.y(y), 3.4)).join('')
    + T(m.x(5.4), m.y(4.2), 'residuo = y − ŷ', 'class="sm"') + T(m.x(6.6), m.y(8.4), 'ŷ = b₀ + b₁x', 'class="sm acc"'),
    'Mínimos cuadrados: la recta que minimiza la suma de residuos al cuadrado', 360, 214); })();
F['ej:e9x1'] = F['e9:1'];

/* ───────── ECONOMÍA MUNDIAL ───────── */
F['w1:1'] = S([[90, [62, 54, 46, 38, 30, 22, 14, 8], 'país joven'], [270, [30, 34, 38, 40, 40, 36, 30, 20], 'país envejecido']].map(([cx, v, s]) => v.map((w, i) => R(cx - w, 150 - i * 16, w - 1, 13, 'fb1', 2) + R(cx + 1, 150 - i * 16, w - 1, 13, 'fb2', 2)).join('') + M(cx, 186, s, 'class="sm"')).join('')
  + T(160, 30, 'edad ↑', 'class="sm"'), 'Pirámides de población: la estructura por edades cambia la tasa de dependencia', 360, 196);
F['w2:1'] = S(R(20, 70, 100, 50, 'box') + M(70, 100, 'Familias', 'class="b"') + R(240, 70, 100, 50, 'box') + M(290, 100, 'Empresas', 'class="b"')
  + `<path class="ln2" d="M120 82 C180 30 180 30 240 82" fill="none"/>` + M(180, 30, 'gasto (bienes y servicios)', 'class="sm acc"') + `<path class="ln" d="M240 108 C180 160 180 160 120 108" fill="none"/>` + M(180, 166, 'rentas (salarios, beneficios)', 'class="sm"')
  + PG([[240, 82], [230, 74], [232, 86]], 'tip') + PG([[120, 108], [130, 116], [128, 104]], 'tip'), 'El flujo circular de la renta', 360, 184);
F['w2:4'] = (() => { const q = [[0, 0], [20, 5], [40, 15], [60, 30], [80, 52], [100, 100]]; const m = MAP(0, 100, 0, 100, 44, 196, 304, 22);
  return S(AX('% población', '% renta') + PG([[m.x(0), m.y(0)], [m.x(100), m.y(100)], ...q.slice().reverse().map(([x, y]) => [m.x(x), m.y(y)])], 'acc') + PL([[m.x(0), m.y(0)], [m.x(100), m.y(100)]], 'dash') + PL(q.map(([x, y]) => [m.x(x), m.y(y)]), 'ln')
    + q.map(([x, y]) => C(m.x(x), m.y(y), 3)).join('') + T(m.x(52), m.y(60), 'A', 'class="b acc"') + T(m.x(70), m.y(78), 'igualdad', 'class="sm"'),
    'Curva de Lorenz: Gini = A / (A + B) = 1 − Σ (x<sub>k</sub> − x<sub>k−1</sub>)(y<sub>k</sub> + y<sub>k−1</sub>)', 360, 214); })();
F['ej:w2x3'] = F['w2:4'];
F['w3:0'] = S(L(20, 90, 340, 90, 'ax') + [[1870, 'patrón oro', 0], [1914, 'guerra', 0], [1944, 'Bretton Woods', -14], [1971, 'fin conv.', -8], [1973, 'flotación', 14], [1995, 'OMC', 0], [2015, 'ODS', 0]].map(([y, s, dx], i) => { const x = 20 + (y - 1860) / 165 * 320; return C(x, 90, 4, i === 2 ? 'dot k' : 'dot') + M(x + dx, i % 2 ? 116 : 70, y, 'class="sm b"') + M(x + dx, i % 2 ? 130 : 56, s, 'class="sm"'); }).join(''), 'Cronología del sistema económico internacional', 360, 146);
F['w4:1'] = (() => { const m = MAP(0, 70, 0, 45, 44, 196, 334, 22);
  return S(AX('tela', 'vino') + PL([[m.x(0), m.y(30)], [m.x(60), m.y(0)]], 'ln') + PL([[m.x(0), m.y(40)], [m.x(40), m.y(0)]], 'ln2') + C(m.x(30), m.y(15), 3) + C(m.x(20), m.y(20), 3, 'dot k')
    + T(m.x(52), m.y(6) - 8, 'A', 'class="b"') + T(m.x(4), m.y(37), 'B', 'class="b acc"') + T(m.x(30) + 8, m.y(15) + 14, 'autarquía A', 'class="sm"') + E(m.x(20) - 8, m.y(20) - 6, 'autarquía B', 'class="sm"'),
    'Fronteras de posibilidades lineales (costes constantes): la pendiente es el coste de oportunidad', 360, 214); })();
F['ej:w4x1'] = F['w4:1'];
F['w5:0'] = (() => { const m = MAP(0, 10, 0, 10, 44, 196, 334, 22);
  return S(AX('distancia', 'comercio') + PL(FN(d => 9 / (d + .6), .3, 10, m), 'ln2') + T(m.x(3.5), m.y(3.5), 'T = A·Yᵢ·Yⱼ / D', 'class="acc"') + T(m.x(5.2), m.y(2.3), '+1 % D → −0,7 a −1 % T', 'class="sm"'), 'Modelo de gravedad', 360, 214); })();
F['w5:1'] = S(['ZLC', 'Unión|aduanera', 'Mercado|común', 'Unión|económica', 'Integración|total'].map((s, i) => R(10 + i * 68, 150 - i * 28, 64, 30 + i * 28, i === 3 ? 'fb2' : 'fb1', 3) + s.split('|').map((l, j) => M(42 + i * 68, 166 - i * 28 + j * 12, l, 'class="sm inv"')).join('')).join('')
  + T(10, 22, 'cada peldaño añade algo al anterior', 'class="sm"'), 'Etapas de integración económica (Balassa)', 360, 196);
F['w5:2'] = (() => { const m = MAP(0, 160, 0, 18, 44, 196, 334, 22);
  return S(AX('Q', 'P') + PL([[m.x(70), m.y(18)], [m.x(160), m.y(9)]], 'ln') + [[15, 'P con arancel = 15'], [12, 'socio S = 12'], [10, 'mundial = 10']].map(([p, s]) => L(m.x(0), m.y(p), m.x(160), m.y(p), 'dash') + T(m.x(2), m.y(p) - 4, s, 'class="sm"')).join('')
    + R(m.x(0), m.y(12), m.x(100) - m.x(0), m.y(10) - m.y(12), 'acc', 0) + PG([[m.x(100), m.y(15)], [m.x(130), m.y(12)], [m.x(100), m.y(12)]], 'soft k') + T(m.x(40), m.y(11) + 4, 'desviación', 'class="sm"') + T(m.x(104), m.y(12) - 8, 'creación', 'class="sm"'),
    'Viner: creación (triángulo) frente a desviación (rectángulo)', 360, 214); })();
F['ej:w5x1'] = F['w5:2'];
F['w6:2'] = S(`<circle class="soft" cx="140" cy="82" r="58"/><circle class="soft" cx="220" cy="82" r="58"/><circle class="soft" cx="180" cy="148" r="58"/>` + M(112, 62, 'Universidad', 'class="b"') + M(248, 62, 'Industria', 'class="b"') + M(180, 184, 'Estado', 'class="b"')
  + C(180, 106, 5, 'dot k') + M(180, 126, 'organizaciones', 'class="sm"') + M(180, 138, 'híbridas', 'class="sm"'), 'Triple hélice: la innovación nace de la interacción de tres agentes', 360, 214);
F['w6:1'] = S(R(10, 20, 160, 120, 'box') + M(90, 40, 'Tecnológica', 'class="b"') + M(90, 70, 'producto', 'class="sm"') + M(90, 90, 'proceso', 'class="sm"')
  + R(190, 20, 160, 120, 'box') + M(270, 40, 'No tecnológica', 'class="b"') + M(270, 70, 'marketing', 'class="sm"') + M(270, 90, 'organizativa', 'class="sm"')
  + M(180, 166, 'grado de novedad: radical ↔ incremental', 'class="sm acc"'), 'Tipos de innovación según el Manual de Oslo', 360, 178);

window.FIGS = F;
})();
