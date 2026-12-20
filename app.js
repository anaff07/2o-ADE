{
const D = window.CFS || { temas: [], pgc: {} };
const LIB = [
  { id: 'cfs', corto: 'Contabilidad', titulo: 'Contabilidad Financiera de Sociedades', h1: 'Contabilidad Financiera de <em>Sociedades.</em>', tex: 'serpiente', data: D, conta: true,
    lead: 'Todo el temario en un sitio: explicación detallada tema a tema, esquemas de cada registro con sus fórmulas y práctica para el examen, test y asientos paso a paso.',
    pie: 'Elaborado a partir de las presentaciones, ejercicios y soluciones del curso 2026-27 y de exámenes de cursos anteriores.' },
  { id: 'dpo', corto: 'DPO', titulo: 'Dirección de Producción y Operaciones', h1: 'Dirección de Producción y <em>Operaciones.</em>', tex: 'mosaico', data: window.DPO || { temas: [] },
    lead: 'Teoría de las diapositivas explicada, esquemas con el paso a paso de cada tipo de problema y práctica de examen: test de teoría y problemas para rellenar cuadros, con corrección explicada por la IA.',
    pie: 'Elaborado a partir de las diapositivas del curso 2025-26, el temario de la asignatura, los problemas de clase y los exámenes resueltos.' },
  { id: 'macro', corto: 'Macro I', titulo: 'Macroeconomía I', h1: 'Macroeconomía <em>I.</em>', tex: 'jirafa', data: window.MACRO || { temas: [] },
    kinds: { caso: '¿Qué pasa si…? · Medidas y cambios', formula: 'Fórmulas', teoria: 'Teoría', calculo: 'Cálculos rápidos' },
    lvlTxt: '<b>Nivel 1 · Guiado:</b> ves la fórmula de cada casilla y cuántos términos lleva cada fórmula. En el tema 6 también ves cuántos eslabones tiene el proceso causal y las ideas que tiene que tener tu redacción. <b>Nivel 2 · Tú solo:</b> sin pistas, como en el examen. Al comprobar tienes la resolución paso a paso y la IA te explica cada fallo o corrige tu redacción.',
    lead: 'Explicación detallada de cada tema, esquemas de fórmulas encadenadas como en tu hoja de papel y práctica de examen: test de medidas y teoría, fórmulas tipo puzle, problemas con casillas y resolución paso a paso, y preguntas de desarrollo de IS-LM: eliges el gráfico, ordenas el proceso causal y redactas la conclusión.',
    pie: 'Elaborado a partir de los temas 1 a 5 del curso 2026-27, los boletines de cuestiones, las prácticas PoliMacro, los exámenes de noviembre de 2024 y los exámenes, simulacros y actividades resueltos de IS-LM (tema 6).' },
  { id: 'mee', corto: 'Estadística', titulo: 'Métodos Estadísticos en Economía', h1: 'Métodos Estadísticos en <em>Economía.</em>', tex: 'cromo', data: window.MEE || { temas: [] },
    kinds: { metodo: '¿Qué método uso? · Casos', codigo: 'Código de RStudio', teoria: 'Teoría e interpretación', calculo: 'Cálculos' },
    lvlTxt: '<b>Nivel 1 · Guiado:</b> ves la orden de la guía de R que toca (con su sección y página) y la fórmula de cada casilla. <b>Nivel 2 · Tú solo:</b> sin pistas, como en el examen. Al comprobar te digo qué argumento falla, te enseño la salida de R y la IA corrige tu conclusión.',
    lead: 'Explicación de cada tema, esquemas para decidir el método y práctica de examen: test de casos (qué método usar), test de código de RStudio tal cual la guía, problemas en los que escribes el código y la conclusión, y problemas de cálculo con la resolución paso a paso.',
    pie: 'Elaborado a partir de las diapositivas H1–H9 del curso 2026-27, la R course helping guide, el formulario, los labs 1–6 y el examen resuelto de enero de 2026.' },
  { id: 'em', corto: 'Economía Mundial', titulo: 'Economía Mundial', h1: 'Economía <em>Mundial.</em>', tex: 'tigre', data: window.EM || { temas: [] },
    kinds: { teoria: 'Teoría y conceptos', caso: '¿Qué pasa si…? · Casos', calculo: 'Cálculos e índices' },
    lvlTxt: '<b>Nivel 1 · Guiado:</b> ves la fórmula de cada casilla y de cada columna del cuadro, y cuántos eslabones tiene cada cadena. <b>Nivel 2 · Tú solo:</b> sin pistas, como en el examen. Al comprobar tienes la resolución paso a paso y la IA te explica cada fallo.',
    lead: 'Explicación de cada tema de las diapositivas, esquemas con las fórmulas y los conceptos que caen, y práctica con preguntas tipo test como las de tus exámenes (señale la incorrecta, las respuestas a y b son ciertas…) y problemas con casillas y cuadros: Ricardo, Heckscher-Ohlin, aranceles y excedentes, protección efectiva, IDH, Gini, creación y desviación de comercio.',
    pie: 'Elaborado a partir de las diapositivas de Economía Mundial (Unit 1 y Topics 2 a 5), los exámenes de cursos anteriores de las fotos y, como apoyo, un banco de test y casos resueltos de otra universidad.' },
];
LIB.forEach(A => { A.temas = (A.data.temas || []).sort((a, b) => a.n - b.n); A.temas.forEach(t => t.asig = A); });
const TEMAS = LIB.flatMap(A => A.temas);
const asigOf = t => t?.asig || LIB[0];
let CUR = LIB[0];
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = v => typeof v === 'number' ? v.toLocaleString('es-ES', { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 }) : esc(v);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const accName = c => D.pgc[c] || D.pgc[String(c).replace(/\D.*$/, '')] || '';
/* acabados metálicos (sustituyen a las texturas) */
const METAL_ASIG = { cfs: 0, dpo: 3, macro: 2, mee: 1, em: 4 };
const DARKM = [3];
const metal = k => `--tex:var(--m${k});--tx:var(${DARKM.includes(k) ? '--tx-d' : '--tx-l'});--txs:var(${DARKM.includes(k) ? '--txs-d' : '--txs-l'})`;
const tex = t => metal([0, 4, 2, 1, 5, 3][((t.n || 1) - 1 + (METAL_ASIG[asigOf(t).id] || 0)) % 6]);
const coverHTML = (A, nt, nq, ne, i) => `<div class="cover" role="img" aria-label="${esc(A.titulo)}" style="${metal(METAL_ASIG[A.id] || 0)}">
  <span class="c-tl">(${String(i + 1).padStart(2, '0')})</span><span class="c-tr">LIBRETA</span>
  <b class="c-t">${esc(A.corto)}.</b>
  <span class="c-bl">${esc(A.titulo.toUpperCase())}</span><span class="c-br">${nt} TEMAS · ${nq} PREG. · ${ne} EJ.</span></div>`;

/* ---------- progreso (en este navegador) ---------- */
const KEY = 'cfs-progreso-v1';
let P = { test: {}, ej: {}, last: '' };
try { P = Object.assign(P, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} };

const qid = (t, i) => `${t.id}-q${i}`;
function temaProg(t) {
  const tot = (t.test || []).length + (t.ejercicios || []).reduce((s, e) => s + e.pasos.length, 0);
  if (!tot) return 0;
  let ok = 0;
  (t.test || []).forEach((q, i) => { const r = P.test[qid(t, i)]; if (r && r.last) ok++; });
  (t.ejercicios || []).forEach(e => { const r = P.ej[e.id] || {}; ok += new Set([...(r.done || []), ...(r.done2 || [])]).size; });
  return Math.round(100 * ok / tot);
}

/* ---------- utilidades de render ---------- */
const accHTML = (code, name) => `<div class="ac"><code>(${esc(code)})</code>${esc(name || accName(code))}</div>`;
function asientoHTML(a, i, withVals) {
  const side = (arr, lbl) => `<div><div class="side">${lbl}</div>${(arr || []).map(l => `
    <div class="ln"><div>${accHTML(l[0], l[3])}${l[1] ? `<div class="fx">${esc(l[1])}</div>` : ''}</div>${withVals && l[2] != null ? `<div class="v">${fmt(l[2])}</div>` : ''}</div>`).join('')}</div>`;
  return `<article class="as">
    <h5>${i != null ? `<span>${i + 1}.</span>` : ''}${esc(a.t || a.c)}${a.cuando || a.fecha ? `<small>${esc(a.cuando || a.fecha)}</small>` : ''}</h5>
    <div class="lg">${side(a.d, 'Debe')}${side(a.h, 'Haber')}</div>
    ${a.nota || a.e ? `<div class="nt">${a.nota || a.e}</div>` : ''}
  </article>`;
}
const tablaHTML = t => `<div class="tbl"><table>${t.t ? `<caption style="text-align:left;padding:10px 12px;font-weight:700">${esc(t.t)}</caption>` : ''}
  <thead><tr>${t.cab.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead>
  <tbody>${t.filas.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

/* ---------- vistas ---------- */
const app = $('#app');
const crumbs = $('#crumbs');

function asigStats(A) {
  const nq = A.temas.reduce((s, t) => s + (t.test || []).length, 0);
  const ne = A.temas.reduce((s, t) => s + (t.ejercicios || []).length, 0);
  const listos = A.temas.filter(t => t.listo);
  const avg = listos.length ? Math.round(listos.reduce((s, t) => s + temaProg(t), 0) / listos.length) : 0;
  return { nq, ne, avg };
}
function viewLib() {
  crumbs.innerHTML = '';
  app.innerHTML = `
  <section class="hero"><div class="wrap" style="grid-template-columns:1fr">
    <div><p class="kicker">Curso 2026-27 · Biblioteca de estudio</p>
      <h1>Tus libretas.<br><em>Todo tu curso.</em></h1>
      <p class="lead">Cada asignatura es una libreta: dentro tienes la explicación, los esquemas y la práctica para el examen. El progreso se guarda en este dispositivo.</p></div>
  </div></section>
  <section class="band"><div class="wrap"><div class="shelf">${LIB.map(A => { const s = asigStats(A); return `
    <a class="book" href="#${A.id}">${coverHTML(A, A.temas.length, s.nq, s.ne, LIB.indexOf(A))}
    <div class="bmeta"><h3>${esc(A.titulo)}</h3><div class="bar"><i style="width:${s.avg}%"></i></div><small>${s.avg}% de progreso medio</small></div></a>`; }).join('')}</div></div></section>`;
}
function viewHome(A) {
  A = A || CUR;
  crumbs.innerHTML = `<a href="#inicio">Libretas</a><span>/</span><span>${esc(A.corto)}</span>`;
  const TEMAS = A.temas;
  const nq = TEMAS.reduce((s, t) => s + (t.test || []).length, 0);
  const ne = TEMAS.reduce((s, t) => s + (t.ejercicios || []).length, 0);
  const listos = TEMAS.filter(t => t.listo);
  const avg = listos.length ? Math.round(listos.reduce((s, t) => s + temaProg(t), 0) / listos.length) : 0;
  const lst = (P.lastBy || {})[A.id];
  const last = lst ? `<a class="btn pri" href="#${esc(lst)}">Seguir donde lo dejé</a>` : (TEMAS[0] ? `<a class="btn pri" href="#${TEMAS[0].id}">Empezar por el tema 1</a>` : '');
  app.innerHTML = `
  <section class="hero"><div class="wrap">
    <div>
      <p class="kicker">Curso 2026-27 · Libreta de estudio</p>
      <h1>${A.h1}</h1>
      <p class="lead">${A.lead}</p>
      <div class="row">${last}<a class="btn" href="#${A.id}-practica">Práctica</a></div>
    </div>
    ${coverHTML(A, TEMAS.length, nq, ne, LIB.indexOf(A))}
  </div></section>
  <div class="wrap"><div class="stats">
    <div><b>${TEMAS.length}</b><span>temas</span></div>
    <div><b>${nq}</b><span>preguntas tipo test</span></div>
    <div><b>${ne}</b><span>${A.conta ? 'ejercicios guiados' : 'problemas guiados'}</span></div>
    <div><b>${avg}%</b><span>progreso medio</span></div>
  </div></div>
  <section class="band"><div class="wrap">
    <h2>Temario</h2>
    <p class="sub">Cada carpeta es un tema. Dentro tienes la explicación, los esquemas ${A.conta ? 'de registro' : 'con el paso a paso de los problemas'} y la práctica.</p>
    <div class="folders">${TEMAS.map(folderHTML).join('')}</div>
  </div></section>`;
}
function folderHTML(t) {
  const p = temaProg(t);
  return `<a class="folder ${t.listo ? '' : 'soon'}" href="#${t.id}" style="${tex(t)}">
    <div class="fshape"><span class="num">${String(t.n).padStart(2, '0')}</span></div>
    <div class="fmeta"><h3>${esc(t.titulo)}</h3><p>${esc(t.sub || '')}</p><div class="bar"><i style="width:${p}%"></i></div></div></a>`;
}

function temaHead(t, tab) {
  crumbs.innerHTML = `<a href="#${asigOf(t).id}">${esc(asigOf(t).corto)}</a><span>/</span><span>Tema ${t.n}</span>`;
  const tabs = [['explicacion', 'Explicación'], ['esquemas', 'Esquemas'], ['practica', 'Práctica']];
  return `<div class="wrap"><div class="thead">
      <div><p class="kicker">Tema ${t.n}</p><h2>${esc(t.titulo)}</h2><p class="sub" style="margin:0">${esc(t.sub || '')}</p></div>
      <div class="fshape" style="${tex(t)}"><span class="num">${String(t.n).padStart(2, '0')}</span></div>
    </div>
    <nav class="tabs">${tabs.map(([k, l]) => `<a href="#${t.id}-${k}" class="${tab === k ? 'on' : ''}">${l}</a>`).join('')}</nav></div>`;
}
const notReady = t => `<div class="wrap" style="padding-block:40px"><div class="empty">Este tema todavía se está preparando a partir de tus documentos.</div></div>`;

function viewExplicacion(t) {
  const secs = t.explicacion || [];
  app.innerHTML = temaHead(t, 'explicacion') + (secs.length ? `<div class="wrap">
    <nav class="toc">${secs.map((s, i) => `<a href="#${t.id}-explicacion" data-go="sec${i}">${esc(s.t)}</a>`).join('')}</nav>
    <div class="doc">${secs.map((s, i) => `<section id="sec${i}"><h3>${esc(s.t)}</h3>${s.html}${(window.FIGS || {})[t.id + ':' + i] || ''}</section>`).join('')}</div></div>` : notReady(t));
}

function viewEsquemas(t) {
  const e = t.esquema;
  if (!e) { app.innerHTML = temaHead(t, 'esquemas') + notReady(t); return; }
  app.innerHTML = temaHead(t, 'esquemas') + `<div class="wrap">
    <div class="intro">
      <div class="card"><h4>${asigOf(t).conta ? 'Qué se registra' : 'De qué va el tema'}</h4>${e.intro}</div>
      <div class="card"><h4>${asigOf(t).conta ? 'Tipos de registro del tema' : 'Tipos de problema del tema'}</h4><ul>${e.registros.map(r => `<li>${r}</li>`).join('')}</ul></div>
    </div>
    <nav class="toc">${e.casos.map((c, i) => `<a href="#${t.id}-esquemas" data-go="caso${i}">${esc(c.k)} · ${esc(c.t)}</a>`).join('')}</nav>
    ${e.casos.map((c, i) => `<section class="caso" id="caso${i}">
      <header><span class="k">${esc(c.k)}</span><h3>${esc(c.t)}</h3></header>
      ${c.nota ? `<div class="note">${c.nota}</div>` : ''}
      ${c.mapa ? `<div class="mapa">${c.mapa}</div>` : ''}
      ${c.pasos ? `<ol class="steps">${c.pasos.map(x => `<li>${x}</li>`).join('')}</ol>` : ''}
      ${c.formulas ? `<div class="fgrid">${c.formulas.map(f => `<div><b>${esc(f[0])}</b><code>${esc(f[1])}</code>${f[2] ? `<small>${f[2]}</small>` : ''}</div>`).join('')}</div>` : ''}
      <div class="asientos">${(c.asientos || []).map((a, j) => asientoHTML(a, j, false)).join('')}</div>
      ${(c.tablas || []).map(tablaHTML).join('')}
      ${c.ejemplo ? `<div class="note"><b>Ejemplo.</b> ${c.ejemplo}</div>` : ''}
      ${c.despues ? `<div class="note">${c.despues}</div>` : ''}
    </section>`).join('')}
    ${e.claves ? `<div class="card" style="margin:10px 0 50px"><h4>Claves para el examen</h4><ul>${e.claves.map(k => `<li>${k}</li>`).join('')}</ul></div>` : ''}
  </div>`;
}

function viewPractica(t) {
  const ejs = t.ejercicios || [];
  const nq = (t.test || []).length;
  const fall = (t.test || []).filter((q, i) => P.test[qid(t, i)] && !P.test[qid(t, i)].last).length;
  app.innerHTML = temaHead(t, 'practica') + `<div class="wrap"><div class="pgrid">
    <div>
      <a class="big" href="#${t.id}-test" style="${tex(t)}"><h3>Tipo test${asigOf(t).kinds ? ' completo' : asigOf(t).conta ? '' : ' de teoría'}</h3><p>${nq} preguntas del temario${asigOf(t).kinds ? ', de los boletines y de exámenes' : asigOf(t).conta ? ' y de exámenes anteriores' : ' (diapositivas)'}. Corrección al momento.</p></a>
      <div class="kinds">${!kindsOf(asigOf(t)) ? '' : Object.entries(kindsOf(asigOf(t))).map(([k, l]) => { const n = (t.test || []).filter(q => qKind(q) === k).length; return n ? `<a class="kind" href="#${t.id}-test-${k}"><b>${l}</b><small>${n} preguntas</small></a>` : ''; }).join('')}</div>
      ${fall ? `<p style="margin-top:14px"><a class="btn sm" href="#${t.id}-falladas">Repasar ${fall} falladas</a></p>` : ''}
    </div>
    <div><h3 style="margin:0 0 4px;font-size:18px">${asigOf(t).conta ? 'Asientos paso a paso' : 'Problemas paso a paso'}</h3>
    <p class="sub" style="margin:0 0 12px;font-size:14px">${asigOf(t).lvlTxt ? asigOf(t).lvlTxt : asigOf(t).conta ? '<b>Nivel 1 · Guiado:</b> las cuentas vienen dadas; eliges la fórmula y calculas. <b>Nivel 2 · Tú solo:</b> eliges las cuentas, las colocas en el Debe o el Haber y escribes los importes.' : '<b>Nivel 1 · Guiado:</b> cada fila y columna muestra su fórmula. <b>Nivel 2 · Tú solo:</b> sin fórmulas, como en el examen. Tocas cada celda, la rellenas y, al comprobar, la IA te explica por qué está mal cada fallo.'}</p>
    <div class="plist">${ejs.length ? ejs.map(e => {
      const r = P.ej[e.id] || {}, d1 = (r.done || []).length, d2 = (r.done2 || []).length, n = e.pasos.length;
      return `<a class="pitem" href="#${e.id}"><span class="dot ${d2 >= n ? 'done' : ''}">${n}</span><span><b>${esc(e.t)}</b><small>${esc(e.f)}</small><small class="lv">N1 ${d1}/${n} · N2 ${d2}/${n}</small></span></a>`;
    }).join('') : '<div class="empty">En preparación.</div>'}</div></div>
  </div></div><div style="height:50px"></div>`;
}

/* ---------- test ---------- */
let Q = null;
const KINDS = { teoria: 'Teoría y normativa', cuenta: '¿Qué cuenta? · ¿PyG o PN?', calculo: 'Cálculos' };
const kindsOf = A => A.kinds || (A.conta ? KINDS : null);
function qKind(q) {
  if (q.k) return q.k;
  const s = (q.q + ' ' + q.o.join(' ')).toLowerCase();
  if (/se carga|se abona|cargo|abono|qué cuenta|que cuenta|cuenta \(?\d|pérdidas y ganancias|pyg|patrimonio neto|se registra|se contabiliza|imputa/.test(s)) return 'cuenta';
  if (/calcul|importe|cuánto|€|\d{3}\.\d{3}/.test(s)) return 'calculo';
  return 'teoria';
}
function viewTest(t, soloFalladas, all, kind) {
  let pool = all
    ? CUR.temas.flatMap(tt => (tt.test || []).map((q, i) => ({ q, id: qid(tt, i), tema: tt })))
    : (t.test || []).map((q, i) => ({ q, id: qid(t, i), tema: t })).filter(x => !soloFalladas || (P.test[x.id] && !P.test[x.id].last));
  if (kind) pool = pool.filter(x => qKind(x.q) === kind);
  Q = { items: shuffle(pool).slice(0, all ? 30 : pool.length), i: 0, ok: 0, answered: null, t, all };
  const kl = kind ? ` · ${(kindsOf(CUR) || KINDS)[kind] || ''}` : '';
  crumbs.innerHTML = all ? `<a href="#${CUR.id}">${esc(CUR.corto)}</a><span>/</span><a href="#${CUR.id}-practica">Práctica</a><span>/</span><span>Test mixto${kl}</span>` : `<a href="#${asigOf(t).id}">${esc(asigOf(t).corto)}</a><span>/</span><a href="#${t.id}-practica">Tema ${t.n}</a><span>/</span><span>Test${kl}</span>`;
  renderQ();
}
function renderQ() {
  const it = Q.items[Q.i];
  if (!it) {
    const pct = Q.items.length ? Math.round(100 * Q.ok / Q.items.length) : 0;
    app.innerHTML = `<div class="wrap"><div class="quiz" style="text-align:center">
      <p class="kicker">Resultado</p><div class="score">${Q.ok}/${Q.items.length}</div><p class="sub" style="margin:0 auto 24px">${pct >= 80 ? (CUR.conta ? 'Muy bien. Pasa a los asientos guiados.' : 'Muy bien. Pasa a los problemas guiados.') : pct >= 50 ? 'Vas bien; repasa las falladas y los esquemas.' : 'Vuelve a la explicación de los apartados que has fallado.'}</p>
      <div class="row" style="justify-content:center"><button class="btn pri" id="again">Repetir</button>${Q.all ? `<a class="btn" href="#${CUR.id}-practica">Volver</a>` : `<a class="btn" href="#${Q.t.id}-practica">Volver al tema</a>`}</div></div></div>`;
    $('#again').onclick = () => route(true);
    return;
  }
  const q = it.q, ans = Q.answered;
  const L = 'abcdefgh';
  app.innerHTML = `<div class="wrap"><div class="quiz">
    <div class="qmeta"><span>Pregunta ${Q.i + 1} de ${Q.items.length}${Q.all ? ` · Tema ${it.tema.n}` : ''}</span><span>${Q.ok} aciertos</span></div>
    <div class="bar"><i style="width:${100 * Q.i / Q.items.length}%"></i></div>
    <p class="qtxt">${q.q}</p>
    <div class="opts">${q.o.map((o, i) => `<button class="opt ${ans != null ? (i === q.a ? 'ok' : i === ans ? 'ko' : '') : ''}" data-i="${i}" ${ans != null ? 'disabled' : ''}><span class="l">${L[i]}</span><span>${o}</span></button>`).join('')}</div>
    ${ans != null ? `<div class="note exp"><b>${ans === q.a ? 'Correcto.' : 'No es correcto.'}</b> ${q.e || ''}${q.f ? `<div class="src">Fuente: ${esc(q.f)}</div>` : ''}</div>
    <div class="row" style="margin-top:18px;justify-content:flex-end"><button class="btn pri" id="next">${Q.i + 1 < Q.items.length ? 'Siguiente' : 'Ver resultado'}</button></div>` : ''}
  </div></div>`;
  app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    const i = +b.dataset.i; Q.answered = i;
    const ok = i === q.a; if (ok) Q.ok++;
    const r = P.test[it.id] || { ok: 0, ko: 0 }; r[ok ? 'ok' : 'ko']++; r.last = ok; P.test[it.id] = r; save();
    renderQ();
  });
  const n = $('#next'); if (n) { n.onclick = () => { Q.i++; Q.answered = null; renderQ(); window.scrollTo(0, 0); }; n.focus(); }
}

/* ---------- ejercicio interactivo (nivel 1 guiado · nivel 2 tú solo) ---------- */
let X = null;
function findEj(id) { for (const t of TEMAS) for (const e of (t.ejercicios || [])) if (e.id === id) return { t, e }; return null; }
const doneKey = l => l === 2 ? 'done2' : 'done';
function viewEj(t, e) {
  crumbs.innerHTML = `<a href="#${asigOf(t).id}">${esc(asigOf(t).corto)}</a><span>/</span><a href="#${t.id}-practica">Tema ${t.n}</a><span>/</span><span>${esc(e.t)}</span>`;
  const lvl = P.lvl === 2 ? 2 : 1;
  const done = P.ej[e.id]?.[doneKey(lvl)] || [];
  let start = 0; while (start < e.pasos.length - 1 && done.includes(start)) start++;
  X = { t, e, i: start, lvl };
  resetStep(); renderEj();
}
function resetStep() {
  Object.assign(X, { ph: 'work', perfect: false, lines: [], chk: null, chkMsg: null, showC: false, f: {}, v: {}, fchk: {}, end: false, tv: {}, tchk: null, showFx: false, sel: null, ai: null, pz: { t: [], sg: '+', chk: null }, cd: { t: [], chk: null, bank: [] }, rd: { txt: '', chk: null, ai: null }, rc: { code: '', chk: null, view: false, hint: false, concl: '', cchk: null, ai: null } });
  const p = X.e.pasos[X.i];
  if (p.tipo === 'cadena') X.cd.bank = shuffle([...p.sol, ...(p.extra || [])].map((t, k) => ({ t, k })));
  if (p.tipo) return;
  const all = [...new Set(X.e.pasos.filter(pp => pp.d).flatMap(pp => [...pp.d, ...pp.h].map(l => fx0(l[1]))).concat((X.t.formulas || []).map(fx0)).filter(Boolean))];
  X.opts = [...p.d, ...p.h].map(l => shuffle([fx0(l[1]), ...shuffle(all.filter(f => f !== fx0(l[1]))).slice(0, 3)]));
}
const fx0 = f => String(f || '').split(' = ')[0].trim();
const solLines = p => [...p.d.map(l => ({ l, s: 'd' })), ...p.h.map(l => ({ l, s: 'h' }))];
function parseNum(s) {
  if (s == null || String(s).trim() === '') return null;
  let t = String(s).replace(/\s|€/g, '');
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
  const n = Number(t); return isNaN(n) ? null : n;
}
const near = (a, b) => a != null && Math.abs(a - b) <= 0.51;
function markDone() {
  const r = P.ej[X.e.id] || { done: [] }; const k = doneKey(X.lvl); r[k] = r[k] || [];
  if (!r[k].includes(X.i)) r[k].push(X.i);
  P.ej[X.e.id] = r; save();
}

function renderEj() {
  const { e, i } = X, p = e.pasos[i];
  const done = P.ej[e.id]?.[doneKey(X.lvl)] || [];
  let body = '';
  if (p.tipo === 'tabla') body = tablaBody(p);
  else if (p.tipo === 'casillas') body = casillasBody(p);
  else if (p.tipo === 'puzle') body = puzleBody(p);
  else if (p.tipo === 'eleccion') body = eleccionBody(p);
  else if (p.tipo === 'rcode') body = rcodeBody(p);
  else if (p.tipo === 'cadena') body = cadenaBody(p);
  else if (p.tipo === 'redacta') body = redactaBody(p);
  else if (X.ph === 'sol') {
    body = `<div class="phase">${X.perfect ? '<div class="msg ok" style="margin:0 0 14px">Asiento perfecto.</div>' : ''}<h4>Solución</h4><div class="sol">${asientoHTML({ t: p.c, fecha: p.fecha, d: p.d, h: p.h, e: p.e }, i, true)}</div></div>
    <div class="foot"><button class="btn sm" id="repetir">Repetir este asiento</button>${i + 1 < e.pasos.length ? '<button class="btn pri sm" id="sig">Siguiente asiento</button>' : '<button class="btn pri sm" id="fin">Terminar</button>'}</div>`;
  } else if (X.lvl === 1) {
    const checked = Object.keys(X.fchk).length > 0;
    const side = s => `<div class="col"><div class="side">${s === 'd' ? 'Debe' : 'Haber'}</div>${solLines(p).map((o, k) => o.s !== s ? '' : lineL1(o.l, k)).join('')}</div>`;
    body = `<div class="phase"><h4>Elige la fórmula y calcula el importe</h4><p>Las cuentas ya están colocadas. Para cada una, elige cómo se calcula y escribe la cifra.</p>
      <div class="cols">${side('d')}${side('h')}</div></div>
      <div class="foot">${checked ? '<button class="btn sm" id="reintentar">Reintentar</button><button class="btn pri sm" id="versol">Ver solución</button>' : '<button class="btn sm" id="versol">Ver solución</button><button class="btn pri sm" id="checkf">Comprobar</button>'}</div>`;
  } else {
    const col = s => `<div class="col drop" data-side="${s}"><div class="side">${s === 'd' ? 'Debe' : 'Haber'}</div>
      ${X.lines.map((ln, k) => ln.s !== s ? '' : chipL2(ln, k)).join('')}
      <button class="add" data-add="${s}">+ Cuenta al ${s === 'd' ? 'Debe' : 'Haber'}</button>
      <div class="tot">Total ${s === 'd' ? 'Debe' : 'Haber'}: <b>${fmt(X.lines.filter(l => l.s === s).reduce((a, l) => a + (parseNum(l.v) || 0), 0))}</b></div></div>`;
    body = `<div class="phase"><h4>Hazlo tú: cuentas, lado e importes</h4><p>Añade las cuentas, muévelas al Debe o al Haber (arrastrando o con ⇄) y escribe cada importe.</p>
      <div class="cols">${col('d')}${col('h')}</div>
      ${X.chkMsg ? `<div class="msg ${X.chkMsg[0]}">${X.chkMsg[1]}</div>` : ''}
      ${X.showC ? `<div class="msg info"><b>Qué se registra:</b> ${esc(p.c)}</div>` : ''}</div>
      <div class="foot"><div class="row"><button class="btn sm" id="pista" ${X.showC ? 'disabled' : ''}>Pista</button><button class="btn sm" id="versol">Ver solución</button></div>
      <button class="btn pri sm" id="check2" ${X.lines.length ? '' : 'disabled'}>Comprobar asiento</button></div>`;
  }
  const head = p.tipo || X.ph === 'sol' || X.lvl === 1 || X.showC ? esc(p.c) : '¿Qué se registra ahora?';
  app.innerHTML = `<div class="wrap"><div class="ex">
    <aside class="enun"><div class="card"><p class="kicker" style="margin-bottom:6px">${esc(e.f)}</p><h3 style="margin:0 0 12px;font-size:20px">${esc(e.t)}</h3>${e.enun}${(window.FIGS || {})['ej:' + e.id] || ''}</div></aside>
    <div>
      <div class="lvl" role="tablist"><button class="${X.lvl === 1 ? 'on' : ''}" data-lvl="1">Nivel 1 · Guiado</button><button class="${X.lvl === 2 ? 'on' : ''}" data-lvl="2">Nivel 2 · Tú solo</button></div>
      <div class="stepbar">${e.pasos.map((_, k) => `<button class="${done.includes(k) ? 'done' : ''} ${k === i ? 'cur' : ''}" data-go="${k}" aria-label="Paso ${k + 1}">${k + 1}</button>`).join('')}</div>
      <div class="work"><header><div class="when">${({ tabla: 'Cuadro', eleccion: 'Pregunta', casillas: 'Resolución', puzle: 'Fórmula', rcode: 'Código R', cadena: 'Proceso causal', redacta: 'Redacción' })[p.tipo] || 'Asiento'} · paso ${i + 1} de ${e.pasos.length}${p.fecha ? ' · ' + esc(p.fecha) : ''}</div><h3>${head}</h3></header>${body}</div>
      ${X.end ? endHTML(e) : ''}
    </div></div></div>`;
  bindEj();
}
function lineL1(l, k) {
  const sel = X.f[k], fc = X.fchk[k];
  return `<div class="fl"><div class="head">${accHTML(l[0], l[3])}</div>
    <div class="fopts">${X.opts[k].map((o, j) => `<button class="fopt ${fc ? (o === fx0(l[1]) ? 'ok' : sel === j ? 'ko' : '') : sel === j ? 'sel' : ''}" data-f="${k}:${j}" ${fc ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>
    <div class="amt"><input inputmode="decimal" id="amt-${k}" placeholder="Importe" value="${esc(X.v[k] ?? '')}" class="${fc ? (fc.v ? 'ok' : 'ko') : ''}" ${fc ? 'disabled' : ''}>
    ${fc ? `<span class="res ${fc.f && fc.v ? 'ok' : 'ko'}">${fc.f ? 'Fórmula correcta' : 'Fórmula: ' + esc(l[1])}${fc.v ? ' · importe correcto' : ' · importe: ' + fmt(l[2])}</span>` : ''}</div></div>`;
}
function chipL2(ln, k) {
  const r = X.chk?.[k];
  return `<div class="chip ${r ? r.cls : ''}" data-k="${k}">
    <span class="grip" aria-hidden="true">⋮⋮</span>
    <span class="cbody"><span><code>(${esc(ln.c)})</code>${esc(accName(ln.c))}</span>
      <input inputmode="decimal" class="cin" id="v2-${k}" placeholder="Importe" value="${esc(ln.v ?? '')}">
      ${r ? `<span class="why">${r.why}</span>` : ''}</span>
    <span class="cbtns"><button class="x" data-mv="${k}" aria-label="Mover al otro lado" title="Mover al ${ln.s === 'd' ? 'Haber' : 'Debe'}">⇄</button><button class="x" data-del="${k}" aria-label="Quitar">×</button></span></div>`;
}
/* paso de tipo tabla: cuadros de amortización / imputación */
const isGiven = (p, r, c) => (p.dado || [0]).includes(c) || (r === 0 && !p.pedir0) || (p.dadoF || []).includes(r) || (p.dadoK || []).includes(r + '-' + c);
const cellTol = (v, p) => { const t = p?.tol ?? X?.e?.tol ?? X?.t?.tol; return t != null ? Math.max(t, Math.abs(v) * 0.002) : Math.max(1.01, Math.abs(v) * 0.001); };
/* paso de elección (decisiones de los problemas) */
function eleccionBody(p) {
  const L = 'abcdefgh', ans = X.sel != null;
  return `<div class="phase"><h4>${p.q || 'Elige la respuesta correcta'}</h4>
    <div class="opts">${p.o.map((o, i) => `<button class="opt ${ans ? (i === p.a ? 'ok' : i === X.sel ? 'ko' : '') : ''}" data-sel="${i}" ${ans ? 'disabled' : ''}><span class="l">${L[i]}</span><span>${o}</span></button>`).join('')}</div>
    ${ans ? `<div class="note exp" style="margin-top:14px"><b>${X.sel === p.a ? 'Correcto.' : 'No es correcto.'}</b> ${p.e || ''}</div>` : ''}</div>
    <div class="foot">${ans ? `<button class="btn sm" id="repetir">Repetir</button>${X.i + 1 < X.e.pasos.length ? '<button class="btn pri sm" id="sig">Siguiente</button>' : '<button class="btn pri sm" id="fin">Terminar</button>'}` : '<span></span>'}</div>`;
}
/* explicación de los fallos con IA (capacidad sample) */
let SAMPLE;
const getSample = () => SAMPLE ?? (SAMPLE = (window.claude?.use ? window.claude.use('sample').catch(() => null) : Promise.resolve(null)));
const plain = h => { const d = document.createElement('div'); d.innerHTML = String(h || ''); return d.textContent.replace(/\s+\n/g, '\n').replace(/[ \t]+/g, ' ').trim(); };
const cellName = (p, r, c) => `${typeof p.filas[r][0] === 'string' ? p.filas[r][0] : 'Fila ' + (r + 1)} · ${p.cab[c] || 'Columna ' + (c + 1)}`;
function wrongCells(p) {
  const out = [];
  if (p.tipo === 'casillas') { p.campos.forEach((f, j) => { if (X.tchk?.['f' + j] === false) out.push({ j, v: f.v, tu: X.tv['f' + j], name: f.l, fx: f.fx }); }); return out; }
  p.filas.forEach((row, r) => row.forEach((v, c) => { const k = r + '-' + c; if (X.tchk?.[k] === false) out.push({ r, c, v, tu: X.tv[k] }); }));
  return out;
}
const badName = (p, b) => b.name ?? cellName(p, b.r, b.c);
const badFx = (p, b) => b.name != null ? (b.fx || '') : cellFx(p, b.r, b.c);
function cellFx(p, r, c) { return [p.fxF?.[r], p.fx?.[c]].filter(Boolean).join(' · '); }
function mdLite(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n{2,}/g, '<br><br>').replace(/\n[-•] /g, '<br>• ').replace(/\n/g, '<br>'); }
async function explainAI() {
  const p = X.e.pasos[X.i], bad = wrongCells(p);
  if (!bad.length) return;
  const sample = await getSample();
  if (!sample) { X.ai = { st: 'off' }; renderEj(); return; }
  const prompt = p.tipo === 'casillas' ? promptCasillas(p, bad) : promptTabla(p, bad);
  X.ai = { st: 'load', text: '' }; renderEj();
  try {
    const ctl = new AbortController(); X.aiCtl = ctl;
    const r = await sample(prompt, { modelTier: 'default', signal: ctl.signal, onText: ({ text }) => { if (X.ai && X.aiCtl === ctl) { X.ai.text = text; const el = document.getElementById('aiout'); if (el) el.innerHTML = mdLite(text); } } });
    if (X.aiCtl === ctl) { X.ai = { st: 'ok', text: r.text }; renderEj(); }
  } catch (err) {
    X.ai = { st: err?.code === 'not_granted' ? 'off' : 'err', msg: err?.code === 'rate_limited' ? 'Se ha alcanzado el límite de consultas; prueba en un rato.' : 'No se ha podido generar la explicación.' }; renderEj();
  }
}
function promptCasillas(p, bad) {
  return `Eres profesor de ${asigOf(X.t).titulo} (ADE, UPV). Un alumno está resolviendo este problema de examen y ha escrito resultados incorrectos en algunas casillas. Explícale, en español y tuteándole, POR QUÉ está mal cada casilla incorrecta.

TEMA: ${X.t.titulo}
ENUNCIADO: ${plain(X.e.enun)}
APARTADO: ${p.c}${p.q ? '\n' + plain(p.q) : ''}
CASILLAS (valor correcto / lo que puso el alumno):
${p.campos.map((f, j) => `- ${f.l}: correcto ${fmt(f.v)} / alumno ${X.tv['f' + j] ? X.tv['f' + j] : '(vacío)'}${f.fx ? ' · fórmula: ' + f.fx : ''}`).join('\n')}
RESOLUCIÓN OFICIAL PASO A PASO:
${(p.sol || []).map((s, i) => `${i + 1}) ${plain(s)}`).join('\n')}

CASILLAS INCORRECTAS (${bad.length}):
${bad.map((b, i) => `${i + 1}. ${b.name}: correcto ${fmt(b.v)}; alumno ${b.tu ? b.tu : '(vacío)'}`).join('\n')}

Instrucciones:
- Una entrada por cada casilla incorrecta, en el mismo orden, empezando por **nombre de la casilla**.
- Deduce el error probable comparando su número con el correcto: signo cambiado (por ejemplo sumar el saldo de rentas primarias cuando es negativo, o restar la depreciación dos veces), olvidar un término (Ti − Subv, D, SBrs, Idp, Bnd…), confundir interior/nacional, bruto/neto o pm/pb, usar el multiplicador equivocado o arrastrar un fallo de una casilla anterior. Si la diferencia coincide exactamente con algún dato del enunciado, dilo.
- Muestra el cálculo correcto con los números del problema.
- Máximo 3 frases por casilla. Sin introducción ni despedida. No inventes datos.`;
}
function promptTabla(p, bad) {
  const tabla = [p.cab.join(' | ')].concat(p.filas.map((row, r) => row.map((v, c) => {
    if (v == null || v === '') return '—';
    if (typeof v === 'string') return v;
    const k = r + '-' + c;
    return isGiven(p, r, c) ? `${fmt(v)} (dato)` : `correcto ${fmt(v)} / alumno ${X.tv[k] ? X.tv[k] : '(vacío)'}`;
  }).join(' | '))).join('\n');
  const fx = (p.fxF || []).map((f, r) => f ? `Fila «${p.filas[r][0]}»: ${f}` : '').concat((p.fx || []).map((f, c) => f ? `Columna «${p.cab[c]}»: ${f}` : '')).filter(Boolean).join('\n');
  return `Eres profesor de la asignatura ${asigOf(X.t).titulo} (ADE, UPV). Un alumno está resolviendo este problema de examen y ha rellenado un cuadro con fallos. Explícale, en español y tuteándole, POR QUÉ está mal cada celda incorrecta.

TEMA: ${X.t.titulo}
ENUNCIADO: ${plain(X.e.enun)}
PASO: ${p.c}${p.e ? '\nNOTA DEL PASO: ' + plain(p.e) : ''}
FÓRMULAS DEL MÉTODO DE CLASE:
${fx || '(ver nombres de filas)'}
CUADRO (celda a celda: valor correcto y lo que puso el alumno):
${tabla}

CELDAS INCORRECTAS (${bad.length}):
${bad.map((b, i) => `${i + 1}. ${cellName(p, b.r, b.c)}: correcto ${fmt(b.v)}; alumno ${b.tu ? b.tu : '(vacío)'}`).join('\n')}

Instrucciones:
- Responde con una lista: una entrada por cada celda incorrecta, en el mismo orden, empezando por **nombre de la celda**.
- En cada una: di qué error ha cometido probablemente (compara su número con el correcto: ¿usó otra fila, olvidó el stock de seguridad, no redondeó al lote, se equivocó de periodo, arrastró un error de una celda anterior…?) y muestra el cálculo correcto con los números del problema.
- Si el fallo es consecuencia de otro fallo anterior del propio alumno, dilo.
- Máximo 3 frases por celda. Sin introducción ni despedida. Usa solo los datos dados; no inventes datos.`;
}
function fallosHTML(p) {
  const bad = wrongCells(p);
  if (!bad.length || X.ph === 'sol') return '';
  const det = `<ol class="fallos">${bad.map(b => `<li><b>${esc(badName(p, b))}</b>: has puesto ${b.tu ? esc(b.tu) : '<i>nada</i>'}; es <b>${fmt(b.v)}</b>.${badFx(p, b) ? ` <span class="fxi">Cómo se calcula: ${esc(badFx(p, b))}</span>` : ''}</li>`).join('')}</ol>`;
  const ai = X.ai;
  const aiHTML = !ai ? `<button class="btn sm" id="aibtn">Explícame los fallos (IA)</button>`
    : ai.st === 'load' ? `<div class="aibox"><div class="aih">La IA está revisando tus fallos…</div><div id="aiout">${mdLite(ai.text || '')}</div></div>`
    : ai.st === 'ok' ? `<div class="aibox"><div class="aih">Por qué está mal cada ${p.tipo === 'casillas' ? 'casilla' : 'celda'} · IA</div><div id="aiout">${mdLite(ai.text)}</div></div>`
    : ai.st === 'off' ? `<p class="sub" style="font-size:13px">La explicación con IA solo está disponible al abrir la libreta desde Claude.</p>`
    : `<p class="sub" style="font-size:13px">${esc(ai.msg)} <button class="btn sm" id="aibtn">Reintentar</button></p>`;
  return `<div class="card fcard"><h4>Qué tienes mal</h4>${det}${aiHTML}</div>`;
}
function tablaBody(p) {
  const sol = X.ph === 'sol', showFx = X.lvl === 1 || X.showFx || sol;
  const tieRow = p.tie ? `<div class="tie"><label for="tie-in"><b>${esc(p.tie.l || 'TIE')}</b>${showFx && p.tie.fx ? `<span class="fx">${esc(p.tie.fx)}</span>` : ''}</label>
    <span class="tiein"><input id="tie-in" inputmode="decimal" placeholder="0,000" value="${esc(sol ? fmtP(p.tie.v) : (X.tv.tie ?? ''))}" class="${X.tchk ? (X.tchk.tie ? 'ok' : 'ko') : ''}" ${sol ? 'disabled' : ''}><i>%</i></span>
    ${X.tchk && !X.tchk.tie && !sol ? `<small class="res ko">Es ${fmtP(p.tie.v)} %</small>` : ''}</div>` : '';
  const head = `<tr>${p.cab.map((h, c) => `<th>${esc(h)}${showFx && p.fx?.[c] ? `<span class="fx">${esc(p.fx[c])}</span>` : ''}</th>`).join('')}</tr>`;
  const rows = p.filas.map((row, r) => `<tr>${row.map((v, c) => {
    if (v == null || v === '') return '<td class="na"></td>';
    if (typeof v === 'string' && c === 0 && showFx && p.fxF?.[r]) return `<td class="lbl">${esc(v)}<span class="fx">${esc(p.fxF[r])}</span></td>`;
    if (typeof v === 'string' || isGiven(p, r, c) || sol) return `<td class="${typeof v === 'string' ? 'lbl' : 'giv'}${sol && !isGiven(p, r, c) && typeof v !== 'string' ? ' sv' : ''}">${typeof v === 'string' ? esc(v) : fmt(v)}</td>`;
    const k = r + '-' + c, ck = X.tchk?.[k];
    return `<td><input inputmode="decimal" data-cell="${k}" value="${esc(X.tv[k] ?? '')}" class="${ck == null ? '' : ck ? 'ok' : 'ko'}" aria-label="${esc(p.cab[c])}, fila ${r + 1}">${ck === false ? `<small>${fmt(v)}</small>` : ''}</td>`;
  }).join('')}</tr>`).join('');
  const nko = X.tchk ? Object.values(X.tchk).filter(x => x === false).length : 0;
  return `<div class="phase"><h4>${sol ? 'Solución' : 'Rellena el cuadro'}</h4>
    ${sol ? (X.perfect ? '<div class="msg ok" style="margin:0 0 14px">Cuadro perfecto.</div>' : '') : `<p>${X.lvl === 1 ? 'Tienes la fórmula debajo de cada columna o de cada fila. ' : 'Sin fórmulas: calcula cada celda tú. '}Las celdas en gris vienen dadas. ${asigOf(X.t).conta ? 'Puedes redondear a céntimos.' : 'Una celda vacía cuenta como 0. Redondea a dos decimales.'}</p>`}
    ${tieRow}
    <div class="tfill"><table><thead>${head}</thead><tbody>${rows}</tbody></table></div>
    ${X.tchk && !sol ? `<div class="msg ${nko ? 'ko' : 'ok'}">${nko ? `${nko} celda${nko > 1 ? 's' : ''} por corregir (debajo tienes el valor correcto).` : 'Todo correcto.'}</div>` : ''}
    ${X.tchk && !sol ? fallosHTML(p) : ''}
    ${sol && p.e ? `<div class="note" style="margin-top:14px">${p.e}</div>` : ''}</div>
    <div class="foot">${sol ? `<button class="btn sm" id="repetir">Repetir este cuadro</button>${X.i + 1 < X.e.pasos.length ? '<button class="btn pri sm" id="sig">Siguiente</button>' : '<button class="btn pri sm" id="fin">Terminar</button>'}`
      : `<div class="row">${X.lvl === 2 ? `<button class="btn sm" id="fxbtn" ${X.showFx ? 'disabled' : ''}>Ver fórmulas</button>` : ''}<button class="btn sm" id="versol">Ver solución</button></div><button class="btn pri sm" id="checkt">Comprobar cuadro</button>`}</div>`;
}
const fmtP = v => Number(v).toLocaleString('es-ES', { maximumFractionDigits: 6 });
function checkTabla() {
  const p = X.e.pasos[X.i]; X.tchk = {};
  if (p.tipo === 'casillas') return checkCasillas(p);
  if (p.tie) { const n = parseNum(X.tv.tie); X.tchk.tie = n != null && (Math.abs(n - p.tie.v) <= (p.tie.tol || 0.01) || Math.abs(n * 100 - p.tie.v) <= (p.tie.tol || 0.01)); }
  p.filas.forEach((row, r) => row.forEach((v, c) => {
    if (v == null || v === '' || typeof v === 'string' || isGiven(p, r, c)) return;
    const n = parseNum(X.tv[r + '-' + c]); X.tchk[r + '-' + c] = n == null ? v === 0 : Math.abs(n - v) <= cellTol(v, p);
  }));
  markDone();
  X.ai = null; if (X.aiCtl) { X.aiCtl.abort(); X.aiCtl = null; }
  if (Object.values(X.tchk).every(Boolean)) { X.ph = 'sol'; X.perfect = true; }
  renderEj();
  if (!X.perfect && wrongCells(p).length) explainAI();
}
/* paso de casillas: problemas con resultados y resolución paso a paso */
function casillasBody(p) {
  const sol = X.ph === 'sol', showFx = X.lvl === 1 || X.showFx || sol, chk = X.tchk;
  const nko = chk ? Object.values(chk).filter(x => x === false).length : 0;
  const rows = p.campos.map((f, j) => {
    const k = 'f' + j, ck = chk?.[k];
    return `<div class="cas"><label for="c-${k}"><b>${f.l}</b> =</label>
      <span class="cin2"><input id="c-${k}" inputmode="decimal" data-cell="${k}" value="${esc(sol ? fmt(f.v) : (X.tv[k] ?? ''))}" class="${sol ? 'sv' : ck == null ? '' : ck ? 'ok' : 'ko'}" ${sol ? 'disabled' : ''} placeholder="______">${f.u ? `<i>${esc(f.u)}</i>` : ''}</span>
      ${ck === false && !sol ? `<small class="res ko">Es ${fmt(f.v)}</small>` : ck && !sol ? '<small class="res ok">Bien</small>' : ''}
      ${showFx && f.fx ? `<span class="fx">${esc(f.fx)}</span>` : ''}</div>`;
  }).join('');
  const res = (chk || sol) && p.sol ? `<div class="card resol"><h4>Resolución paso a paso</h4><ol class="steps">${p.sol.map(s => `<li>${s}</li>`).join('')}</ol>${p.e ? `<div class="note" style="margin-top:12px">${p.e}</div>` : ''}</div>` : '';
  return `<div class="phase"><h4>${sol ? 'Solución' : 'Calcula y escribe tus resultados'}</h4>
    ${p.q ? `<p>${p.q}</p>` : ''}${!sol ? `<p class="sub" style="font-size:13px;margin:0 0 10px">${X.lvl === 1 ? 'Debajo de cada casilla tienes la fórmula. ' : ''}Escribe el número con coma decimal si hace falta (redondea a dos decimales).</p>` : ''}
    <div class="casillas">${rows}</div>
    ${chk && !sol ? `<div class="msg ${nko ? 'ko' : 'ok'}">${nko ? `${nko} resultado${nko > 1 ? 's' : ''} por corregir. Compara tu procedimiento con la resolución.` : 'Todo correcto. Compara tu procedimiento con la resolución.'}</div>` : ''}
    ${chk && !sol ? fallosHTML(p) : ''}
    ${res}</div>
    <div class="foot">${sol || (chk && !nko) ? `<button class="btn sm" id="repetir">Repetir</button>${X.i + 1 < X.e.pasos.length ? '<button class="btn pri sm" id="sig">Siguiente apartado</button>' : '<button class="btn pri sm" id="fin">Terminar</button>'}`
      : `<div class="row">${X.lvl === 2 ? `<button class="btn sm" id="fxbtn" ${X.showFx ? 'disabled' : ''}>Ver fórmulas</button>` : ''}<button class="btn sm" id="versol">Ver solución</button>${chk ? '<button class="btn sm" id="reset">Borrar</button>' : ''}</div><button class="btn pri sm" id="checkt">Comprobar</button>`}</div>`;
}
function checkCasillas(p) {
  X.tchk = {};
  p.campos.forEach((f, j) => { const n = parseNum(X.tv['f' + j]); X.tchk['f' + j] = n != null && Math.abs(n - f.v) <= cellTol(f.v, { tol: f.tol ?? p.tol }); });
  markDone();
  X.ai = null; if (X.aiCtl) { X.aiCtl.abort(); X.aiCtl = null; }
  if (Object.values(X.tchk).every(Boolean)) X.perfect = true;
  renderEj();
  if (!X.perfect && wrongCells(p).length) explainAI();
}
/* paso de puzle: construir una fórmula con + / − y variables */
const normT = s => String(s).replace(/\s+/g, '');
function puzleBody(p) {
  const pz = X.pz, sol = X.ph === 'sol', bank = p.vars || X.t.vars || [];
  const term = (t, k, ed) => `<span class="pt ${pz.chk ? (pz.chk.ok[k] ? 'ok' : 'ko') : ''}">${ed ? `<button class="sg" data-flip="${k}" title="Cambiar signo">${t[0]}</button>` : `<b class="sg">${t[0]}</b>`}<span>${esc(t[1])}</span>${ed ? `<button class="x" data-rm="${k}" aria-label="Quitar">×</button>` : ''}</span>`;
  const built = (sol ? p.sol : pz.t).map((t, k) => term(t, k, !sol)).join('') || '<span class="ph">Toca un signo y después una variable…</span>';
  const hint = X.lvl === 1 && !sol ? `<p class="sub" style="font-size:13px">Pista: la fórmula tiene <b>${p.sol.length}</b> términos.${p.pista ? ' ' + p.pista : ''}</p>` : '';
  const c = pz.chk;
  const fb = c && !sol ? `<div class="msg ${c.good ? 'ok' : 'ko'}">${c.good ? '¡Fórmula correcta!' : 'Todavía no es correcta:'}${c.good ? '' : `<ul style="margin:6px 0 0">${c.msgs.map(m => `<li>${m}</li>`).join('')}</ul>`}</div>` : '';
  return `<div class="phase"><h4>${sol ? 'Solución' : 'Construye la fórmula'}</h4>${p.q ? `<p>${p.q}</p>` : ''}${hint}
    <div class="pzf"><span class="lhs">${esc(p.lhs)} =</span>${built}</div>
    ${!sol ? `<div class="pzs"><span class="sub" style="font-size:13px">Signo:</span><button class="sgb ${pz.sg === '+' ? 'on' : ''}" data-sg="+">+</button><button class="sgb ${pz.sg === '−' ? 'on' : ''}" data-sg="−">−</button><button class="btn sm" id="pzclr" style="margin-left:auto">Borrar todo</button></div>
    <div class="pzbank">${bank.map(v => `<button class="tk" data-tk="${esc(v)}">${esc(v)}</button>`).join('')}</div>` : ''}
    ${fb}${(sol || c?.good) && p.e ? `<div class="note" style="margin-top:14px">${p.e}</div>` : ''}</div>
    <div class="foot">${sol || c?.good ? `<button class="btn sm" id="repetir">Repetir</button>${X.i + 1 < X.e.pasos.length ? '<button class="btn pri sm" id="sig">Siguiente</button>' : '<button class="btn pri sm" id="fin">Terminar</button>'}`
      : `<button class="btn sm" id="versol">Ver solución</button><button class="btn pri sm" id="pzchk" ${pz.t.length ? '' : 'disabled'}>Comprobar</button>`}</div>`;
}
function checkPuzle(p) {
  const pz = X.pz, used = p.sol.map(() => false), ok = [], msgs = [];
  const alt = p.alt || [];
  // ¿coincide con alguna solución alternativa completa?
  const same = (a, b) => a.length === b.length && a.every(t => b.some(u => u[0] === t[0] && normT(u[1]) === normT(t[1]))) && b.every(t => a.some(u => u[0] === t[0] && normT(u[1]) === normT(t[1])));
  if (alt.some(a => same(a, pz.t))) { pz.chk = { good: true, ok: pz.t.map(() => true), msgs: [] }; markDone(); X.perfect = true; renderEj(); return; }
  pz.t.forEach((t, k) => {
    const j = p.sol.findIndex((s, i) => !used[i] && normT(s[1]) === normT(t[1]));
    if (j < 0) { ok[k] = false; msgs.push(`<b>${esc(t[1])}</b> no forma parte de esta fórmula.`); return; }
    used[j] = true;
    if (p.sol[j][0] !== t[0]) { ok[k] = false; msgs.push(`<b>${esc(t[1])}</b> va con signo <b>${p.sol[j][0]}</b>.`); } else ok[k] = true;
  });
  const miss = p.sol.filter((_, i) => !used[i]).length;
  if (miss) msgs.push(`Te falta${miss > 1 ? 'n' : ''} ${miss} término${miss > 1 ? 's' : ''}.`);
  const good = !msgs.length;
  pz.chk = { good, ok, msgs }; markDone(); if (good) X.perfect = true;
  renderEj();
}
/* paso de cadena: ordenar el proceso causal (↑i → ↓I → ↓DA …) */
function cadenaBody(p) {
  const cd = X.cd, sol = X.ph === 'sol', c = cd.chk, good = c?.good;
  const items = sol ? p.sol : cd.t.map(k => cd.bank.find(b => b.k === k).t);
  const chip = (t, j) => `<span class="cdi ${!sol && c ? (c.ok[j] ? 'ok' : 'ko') : ''}">${t}${!sol && !good ? `<button class="x" data-cdrm="${j}" aria-label="Quitar">×</button>` : ''}</span>`;
  const built = items.map(chip).join('<span class="cda">→</span>') || '<span class="ph">Toca los eslabones en orden…</span>';
  const left = cd.bank.filter(b => !cd.t.includes(b.k));
  const hint = X.lvl === 1 && !sol ? `<p class="sub" style="font-size:13px">Pista: la cadena tiene <b>${p.sol.length}</b> eslabones${p.extra?.length ? ` y hay <b>${p.extra.length}</b> que sobran` : ''}.</p>` : '';
  const fb = c && !sol ? `<div class="msg ${good ? 'ok' : 'ko'}">${good ? '¡Proceso causal correcto!' : 'Todavía no es correcto:'}${good ? '' : `<ul style="margin:6px 0 0">${c.msgs.map(m => `<li>${m}</li>`).join('')}</ul>`}</div>` : '';
  const end = sol || good;
  return `<div class="phase"><h4>${sol ? 'Solución' : (p.q || 'Ordena el proceso causal')}</h4>${hint}
    <div class="cdf">${built}</div>
    ${!end ? `<div class="pzbank">${left.map(b => `<button class="tk cdt" data-cdk="${b.k}">${b.t}</button>`).join('')}</div>
    <div class="row" style="margin-top:6px"><button class="btn sm" id="cdundo" ${cd.t.length ? '' : 'disabled'}>Deshacer</button><button class="btn sm" id="cdclr" ${cd.t.length ? '' : 'disabled'}>Borrar todo</button></div>` : ''}
    ${fb}${end && p.e ? `<div class="note" style="margin-top:14px">${p.e}</div>` : ''}</div>
    <div class="foot">${end ? `<button class="btn sm" id="repetir">Repetir</button>${X.i + 1 < X.e.pasos.length ? '<button class="btn pri sm" id="sig">Siguiente</button>' : '<button class="btn pri sm" id="fin">Terminar</button>'}`
      : `<button class="btn sm" id="versol">Ver solución</button><button class="btn pri sm" id="cdchk" ${cd.t.length ? '' : 'disabled'}>Comprobar</button>`}</div>`;
}
function checkCadena(p) {
  const cd = X.cd, n = p.sol.length, msgs = [];
  const ok = cd.t.map((k, j) => k === j || (k < n && p.sol[k] === p.sol[j]));
  const extra = cd.t.filter(k => k >= n).length, missing = p.sol.filter((_, k) => !cd.t.includes(k)).length;
  const firstBad = ok.findIndex(v => !v);
  if (extra) msgs.push(`Has metido ${extra} ${extra > 1 ? 'eslabones' : 'eslabón'} que no forma${extra > 1 ? 'n' : ''} parte de este proceso.`);
  if (firstBad >= 0 && cd.t[firstBad] < n) msgs.push(`El orden falla a partir del eslabón ${firstBad + 1}.`);
  if (missing) msgs.push(`Te falta${missing > 1 ? 'n' : ''} ${missing} ${missing > 1 ? 'eslabones' : 'eslabón'}.`);
  const good = !msgs.length && cd.t.length === n;
  cd.chk = { good, ok, msgs }; markDone(); if (good) X.perfect = true;
  renderEj();
}
/* paso de redacción: explicación económica escrita, comprobada por ideas clave, modelo y corrección con IA */
function redactaBody(p) {
  const rd = X.rd, sol = X.ph === 'sol', c = rd.chk, end = sol || c;
  const ai = rd.ai;
  const aiHTML = !ai ? '' : ai.st === 'load' ? `<div class="aibox"><div class="aih">La IA está corrigiendo tu respuesta…</div><div id="aiout">${mdLite(ai.text || '')}</div></div>`
    : ai.st === 'ok' ? `<div class="aibox"><div class="aih">Corrección de tu respuesta · IA</div><div id="aiout">${mdLite(ai.text)}</div></div>`
    : ai.st === 'off' ? `<p class="sub" style="font-size:13px">La corrección con IA solo está disponible al abrir la libreta desde Claude. Compárala tú con la respuesta modelo.</p>`
    : `<p class="sub" style="font-size:13px">${esc(ai.msg)}</p>`;
  const ideas = X.lvl === 1 && !end && p.ck?.length ? `<div class="msg info" style="margin:0 0 12px"><b>Tiene que salir:</b> ${p.ck.map(k => k[1]).join(' · ')}</div>` : '';
  return `<div class="phase"><h4>${p.q || 'Explícalo por escrito'}</h4>${ideas}
    <textarea id="rdtxt" class="rta concl" rows="7" placeholder="Escribe tu respuesta como en el examen…" ${end ? 'disabled' : ''}>${esc(rd.txt || '')}</textarea>
    ${end ? `<div class="card fcard" style="margin-top:12px">${c ? `<h4>Ideas clave</h4><ul class="cklist">${c.map(k => `<li class="${k.ok ? 'ok' : 'ko'}">${k.ok ? '✓' : '✗'} ${k.t}</li>`).join('')}</ul>` : ''}
      <h4 style="margin-top:14px">Respuesta modelo</h4><div class="note">${p.modelo}</div>${aiHTML}</div>` : ''}</div>
    <div class="foot">${end ? `<button class="btn sm" id="repetir">Repetir</button>${X.i + 1 < X.e.pasos.length ? '<button class="btn pri sm" id="sig">Siguiente</button>' : '<button class="btn pri sm" id="fin">Terminar</button>'}`
      : `<button class="btn sm" id="rdsol">Ver respuesta modelo</button><button class="btn pri sm" id="rdchk">Corregir</button>`}</div>`;
}
function checkRedacta(p) {
  const t = X.rd.txt || '';
  X.rd.chk = (p.ck || []).map(([re, lab]) => ({ ok: new RegExp(re, 'i').test(t), t: lab }));
  if (!X.rd.chk.length) X.rd.chk = [{ ok: t.trim().length > 30, t: 'Has escrito una respuesta' }];
  X.rd.ai = null; markDone(); if (X.rd.chk.every(k => k.ok)) X.perfect = true; renderEj(); explainRedacta(p);
}
async function explainRedacta(p) {
  if (!(X.rd.txt || '').trim()) return;
  const sample = await getSample();
  if (!sample) { X.rd.ai = { st: 'off' }; renderEj(); return; }
  const prompt = `Eres profesor de ${asigOf(X.t).titulo}. Corrige, en español y tuteándole, la respuesta que ha escrito un alumno a este apartado de examen.

ENUNCIADO: ${plain(X.e.enun)}
APARTADO: ${plain(p.c)}${p.q ? '\nPREGUNTA: ' + plain(p.q) : ''}
RESPUESTA MODELO (solución de clase): ${plain(p.modelo)}
RESPUESTA DEL ALUMNO: ${X.rd.txt}

Instrucciones:
- Empieza con una valoración de una línea: Completa, Incompleta o Incorrecta.
- Después, en una lista breve, señala lo que falta o está mal comparando con la respuesta modelo: tipo de política, mercado y curva afectados, sentido del desplazamiento, pendiente de las curvas en el caso especial, proceso causal (orden y sentido de cada flecha), resultado final de Y e i, eficacia de la política y efecto expulsión.
- Si algo está bien, no inventes fallos. Máximo 7 líneas. Sin introducción ni despedida.`;
  X.rd.ai = { st: 'load', text: '' }; renderEj();
  try {
    const ctl = new AbortController(); X.aiCtl = ctl;
    const r = await sample(prompt, { modelTier: 'default', signal: ctl.signal, onText: ({ text }) => { if (X.rd.ai && X.aiCtl === ctl) { X.rd.ai.text = text; const el = document.getElementById('aiout'); if (el) el.innerHTML = mdLite(text); } } });
    if (X.aiCtl === ctl) { X.rd.ai = { st: 'ok', text: r.text }; renderEj(); }
  } catch (err) {
    X.rd.ai = { st: err?.code === 'not_granted' ? 'off' : 'err', msg: err?.code === 'rate_limited' ? 'Se ha alcanzado el límite de consultas; prueba en un rato.' : 'No se ha podido generar la corrección.' }; renderEj();
  }
}
/* paso de código R: escribir el código tal cual la guía y la conclusión */
const R_POS = { 't.test': ['x', 'y'], 'wilcox.test': ['x', 'y'], 'prop.test': ['x', 'n', 'p'], pnorm: ['q', 'mean', 'sd'], qnorm: ['p', 'mean', 'sd'], pt: ['q', 'df'], qt: ['p', 'df'], pchisq: ['q', 'df'], qchisq: ['p', 'df'], pf: ['q', 'df1', 'df2'], qf: ['p', 'df1', 'df2'], 'chisq.test': ['x', 'y'], aov: ['formula', 'data'], lm: ['formula', 'data'], 'kruskal.test': ['x', 'g'], tapply: ['X', 'INDEX', 'FUN'], 'prop.table': ['x', 'margin'], matrix: ['data', 'nrow', 'ncol', 'byrow'], cor: ['x', 'y'], TukeyHSD: ['x'], quantile: ['x', 'probs'], seq: ['from', 'to', 'by'], rep: ['x', 'times'], rnorm: ['n', 'mean', 'sd'], hist: ['x'], boxplot: ['x'], qqnorm: ['y'], predict: ['object', 'newdata'], subset: ['x', 'subset', 'select'], round: ['x', 'digits'], sort: ['x'], log: ['x', 'base'] };
const R_DEF = { 't.test': { alt: '"two.sided"', 'conf.level': '0.95', paired: 'F', mu: '0' }, 'wilcox.test': { alt: '"two.sided"', paired: 'F', mu: '0' }, 'prop.test': { alt: '"two.sided"', 'conf.level': '0.95' }, pnorm: { 'lower.tail': 'T', mean: '0', sd: '1' }, qnorm: { 'lower.tail': 'T', mean: '0', sd: '1' }, pt: { 'lower.tail': 'T' }, qt: { 'lower.tail': 'T' }, pchisq: { 'lower.tail': 'T' }, qchisq: { 'lower.tail': 'T' }, pf: { 'lower.tail': 'T' }, qf: { 'lower.tail': 'T' }, TukeyHSD: { 'conf.level': '0.95' }, sort: { decreasing: 'F' } };
const R_ALIAS = { alternative: 'alt', lower: 'lower.tail', conf: 'conf.level', decreasing: 'decreasing' };
function rTok(s) { // quita espacios fuera de comillas, unifica comillas, T/F
  let o = '', q = null;
  for (const ch of String(s)) {
    if (q) { if (ch === q) { o += '"'; q = null; } else o += ch; continue; }
    if (ch === '"' || ch === "'") { q = ch; o += '"'; continue; }
    if (/\s/.test(ch)) continue;
    o += ch;
  }
  o = o.replace(/<-/g, '=').replace(/(^|[^\w.$"])TRUE(?![\w.])/g, '$1T').replace(/(^|[^\w.$"])FALSE(?![\w.])/g, '$1F').replace(/;+$/, '');
  // números equivalentes: 0.90 = 0.9 = .9 (fuera de comillas)
  return o.split('"').map((seg, i) => i % 2 ? seg : seg.replace(/(^|[^\w.$])(\d*\.\d+|\d+\.\d*)(?![\w.])/g, (m0, pre, num) => pre + String(Number(num)))).join('"');
}
function rSplit(s, sep) { // separa por un carácter a nivel superior (fuera de paréntesis y comillas)
  const out = []; let d = 0, q = false, cur = '';
  for (const ch of s) {
    if (ch === '"') q = !q;
    if (!q) { if ('([{'.includes(ch)) d++; else if (')]}'.includes(ch)) d--; else if (ch === sep && d === 0) { out.push(cur); cur = ''; continue; } }
    cur += ch;
  }
  out.push(cur); return out.filter(x => x !== '');
}
function rStrip(line) { let q = false, o = ''; for (const ch of line) { if (ch === '"' || ch === "'") q = !q; if (ch === '#' && !q) break; o += ch; } return o; }
function rParse(raw) {
  const s = rTok(raw);
  let target = '', rest = s;
  const m = s.match(/^([A-Za-z_.][\w.$\[\]"]*?)=(?!=)(.+)$/);
  if (m && !/\(/.test(m[1])) { target = m[1]; rest = m[2]; }
  const c = rest.match(/^([A-Za-z_.][\w.]*)\((.*)\)((?:\$[\w.]+|\[[^\]]*\])*)$/);
  if (!c || rSplit(c[2] + ')', ')').length < 1) return { s, target, raw: rest };
  // comprueba que el paréntesis de apertura cierra al final
  let d = 0, q = false, closeAt = -1;
  for (let i = c[1].length; i < rest.length; i++) { const ch = rest[i]; if (ch === '"') q = !q; if (q) continue; if (ch === '(') d++; else if (ch === ')') { d--; if (d === 0) { closeAt = i; break; } } }
  if (closeAt !== c[1].length + 1 + c[2].length) return { s, target, raw: rest };
  const fn = c[1], pos = [], named = {};
  rSplit(c[2], ',').forEach(a => {
    const nm = a.match(/^([A-Za-z_.][\w.]*)=(?!=)(.*)$/);
    if (nm) named[R_ALIAS[nm[1]] || nm[1]] = nm[2]; else pos.push(a);
  });
  let pi = 0; const left = [];
  const names = pos[0]?.includes('~') ? ['formula', 'data'] : (R_POS[fn] || []);
  pos.forEach(a => { // posicionales → nombre según la firma
    while (pi < names.length && named[names[pi]] != null) pi++;
    if (pi < names.length) named[names[pi++]] = a; else left.push(a);
  });
  const def = R_DEF[fn] || {};
  Object.keys(def).forEach(k => { if (named[k] === def[k]) delete named[k]; });
  return { s, target, fn, named, left, suf: c[3] || '' };
}
function rSame(a, b) {
  if (a.target !== b.target) return false;
  if (!a.fn || !b.fn) return (a.raw ?? '') === (b.raw ?? '') && a.fn === b.fn && (a.fn ? true : a.s === b.s);
  if (a.fn !== b.fn || a.suf !== b.suf || a.left.join() !== b.left.join()) return false;
  const ka = Object.keys(a.named), kb = Object.keys(b.named);
  return ka.length === kb.length && ka.every(k => b.named[k] === a.named[k]);
}
function rDiff(exp, got) { // explica en qué se diferencia una línea de la esperada
  const m = [];
  if (exp.target !== got.target) m.push(exp.target ? `guarda el resultado en <code>${esc(exp.target)}</code>` : `aquí no hace falta asignar el resultado a <code>${esc(got.target)}</code>`);
  if (!exp.fn) return m.concat(['la expresión no es la esperada']).join('; ');
  if (got.fn && got.fn !== exp.fn) return m.concat([`la función es <code>${esc(exp.fn)}()</code>, no <code>${esc(got.fn)}()</code>`]).join('; ');
  if (!got.fn) return m.concat([`usa la función <code>${esc(exp.fn)}()</code>`]).join('; ');
  const all = new Set([...Object.keys(exp.named), ...Object.keys(got.named)]);
  all.forEach(k => {
    const e = exp.named[k], g = got.named[k];
    if (e === g) return;
    if (g == null) m.push(`falta el argumento <code>${esc(k)}=${esc(e)}</code>`);
    else if (e == null) m.push(`sobra <code>${esc(k)}=${esc(g)}</code>`);
    else m.push(`<code>${esc(k)}</code> debería ser <code>${esc(e)}</code> (has puesto <code>${esc(g)}</code>)`);
  });
  if (exp.suf !== got.suf) m.push(exp.suf ? `añade <code>${esc(exp.suf)}</code> al final para quedarte solo con esa parte` : `quita <code>${esc(got.suf)}</code> del final`);
  if (exp.left.join() !== got.left.join()) m.push('revisa los argumentos sin nombre');
  return m.join('; ') || 'revisa la línea';
}
const rLines = txt => String(txt || '').split('\n').map(rStrip).flatMap(l => rSplit(rTok(l), ';')).map(l => l.trim()).filter(Boolean);
function checkRcode(p) {
  const user = rLines(X.rc.code).map(rParse), used = user.map(() => false);
  const res = p.code.map(ex => {
    const vars = (Array.isArray(ex) ? ex : [ex]).map(rParse);
    const j = user.findIndex((u, k) => !used[k] && vars.some(v => rSame(v, u)));
    if (j >= 0) { used[j] = true; return { ok: true }; }
    const v = vars[0];
    const k = user.findIndex((u, k) => !used[k] && ((v.fn && u.fn === v.fn) || (v.target && u.target === v.target)));
    if (k >= 0) { used[k] = true; return { ok: false, why: rDiff(v, user[k]), tu: rLines(X.rc.code)[k] }; }
    return { ok: false, why: v.fn ? `falta la línea con <code>${esc(v.fn)}()</code>` : 'falta una línea', tu: null };
  });
  const extra = user.filter((_, k) => !used[k]).length;
  X.rc.chk = { res, extra, good: res.every(r => r.ok) };
  markDone();
  if (X.rc.chk.good) X.rc.view = true;
  renderEj();
}
const expLine = ex => Array.isArray(ex) ? ex[0] : ex;
function rcodeBody(p) {
  const rc = X.rc, c = rc.chk, showG = X.lvl === 1 || rc.hint;
  const codeSol = p.code.map(expLine).join('\n');
  const chkHTML = c ? `<div class="msg ${c.good ? 'ok' : 'ko'}">${c.good ? 'Código correcto: es el de la guía.' : 'El código todavía no es correcto:'}${c.good ? '' : `<ul style="margin:6px 0 0">${c.res.map((r, i) => r.ok ? `<li>Línea ${i + 1}: bien.</li>` : `<li>Línea ${i + 1}: ${r.why}.${r.tu ? ` <span class="sub">Tú: <code>${esc(r.tu)}</code></span>` : ''}</li>`).join('')}${c.extra ? `<li>Tienes ${c.extra} línea${c.extra > 1 ? 's' : ''} de más que no hacen falta.</li>` : ''}</ul>`}</div>` : '';
  const out = rc.view ? `<div class="card resol"><h4>${c?.good ? 'Tu código' : 'Código correcto (guía de R)'}</h4><pre class="rsol">${esc(codeSol)}</pre>${p.out ? `<h4 style="margin-top:14px">Salida de R</h4><pre class="rout">${esc(p.out)}</pre>` : ''}</div>` : '';
  const cc = rc.cchk;
  const conclArea = rc.view && p.concl ? `<div class="phase" style="padding-top:0"><h4>Ahora escribe la conclusión</h4><p class="sub" style="font-size:13px;margin:0 0 8px">${p.cq || 'Interpreta la salida en el contexto del problema, como en el examen: decisión sobre H₀ con el P-valor y α, y qué significa para la población.'}</p>
    <textarea id="rconcl" class="rta concl" rows="5" placeholder="As the P value (…) is lower than 0.05, we reject H0…" ${cc ? 'disabled' : ''}>${esc(rc.concl || '')}</textarea>
    ${cc ? `<div class="card fcard" style="margin-top:12px"><h4>Revisión de tu conclusión</h4><ul class="cklist">${cc.map(k => `<li class="${k.ok ? 'ok' : 'ko'}">${k.ok ? '✓' : '✗'} ${k.t}</li>`).join('')}</ul>
      <h4 style="margin-top:14px">Conclusión modelo</h4><div class="note">${p.concl}</div>${aiConclHTML()}</div>` : ''}</div>` : '';
  const finished = rc.view && (!p.concl || cc);
  return `<div class="phase"><h4>${p.q ? '' : 'Escribe el código de R'}</h4>${p.q ? `<p>${p.q}</p>` : ''}
    ${showG && p.guia ? `<div class="msg info" style="margin:0 0 12px"><b>Guía de R:</b> ${p.guia}</div>` : ''}
    <textarea id="rcode" class="rta" rows="${Math.max(3, p.code.length + 1)}" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off" placeholder="# escribe aquí tu código, una orden por línea" ${rc.view ? 'disabled' : ''}>${esc(rc.code || '')}</textarea>
    ${chkHTML}</div>${out}${conclArea}
    <div class="foot">${finished ? `<button class="btn sm" id="repetir">Repetir</button>${X.i + 1 < X.e.pasos.length ? '<button class="btn pri sm" id="sig">Siguiente</button>' : '<button class="btn pri sm" id="fin">Terminar</button>'}`
      : rc.view ? `<span></span><button class="btn pri sm" id="rconchk">Comprobar conclusión</button>`
      : `<div class="row">${X.lvl === 2 ? `<button class="btn sm" id="rhint" ${rc.hint ? 'disabled' : ''}>Pista</button>` : ''}<button class="btn sm" id="rsol">Ver solución</button></div><button class="btn pri sm" id="rchk">Comprobar código</button>`}</div>`;
}
function checkConcl(p) {
  const t = X.rc.concl || '';
  const ck = (p.ck || []).map(([re, lab]) => ({ ok: new RegExp(re, 'i').test(t), t: lab }));
  X.rc.cchk = ck.length ? ck : [{ ok: t.trim().length > 20, t: 'Has escrito una conclusión' }];
  X.rc.ai = null; markDone(); renderEj(); explainConcl(p);
}
function aiConclHTML() {
  const ai = X.rc.ai;
  if (!ai) return '';
  if (ai.st === 'load') return `<div class="aibox"><div class="aih">La IA está revisando tu conclusión…</div><div id="aiout">${mdLite(ai.text || '')}</div></div>`;
  if (ai.st === 'ok') return `<div class="aibox"><div class="aih">Corrección de tu conclusión · IA</div><div id="aiout">${mdLite(ai.text)}</div></div>`;
  if (ai.st === 'off') return `<p class="sub" style="font-size:13px">La corrección con IA solo está disponible al abrir la libreta desde Claude. Compárala tú con la conclusión modelo.</p>`;
  return `<p class="sub" style="font-size:13px">${esc(ai.msg)}</p>`;
}
async function explainConcl(p) {
  const sample = await getSample();
  if (!sample) { X.rc.ai = { st: 'off' }; renderEj(); return; }
  const prompt = `Eres profesor de Métodos Estadísticos en Economía (ADE, UPV). Corrige la conclusión que ha escrito un alumno para este ejercicio de R, en español y tuteándole.

ENUNCIADO: ${plain(X.e.enun)}
PREGUNTA: ${plain(p.q || p.c)}
CÓDIGO: ${p.code.map(expLine).join(' ; ')}
SALIDA DE R:
${p.out || '(no hay)'}
CONCLUSIÓN MODELO (de clase): ${plain(p.concl)}
CONCLUSIÓN DEL ALUMNO: ${X.rc.concl || '(vacía)'}

Instrucciones:
- Empieza con una valoración de una línea: Correcta, Incompleta o Incorrecta.
- Después, en una lista breve, señala lo que falta o está mal comparando con la conclusión modelo: decisión sobre H0, comparación del P-valor con α, si habla de la población (no de la muestra), dirección del efecto, intervalo de confianza si procede, y errores típicos (decir que H0 es cierta, confundir significativo con importante, hablar de causalidad en un estudio observacional).
- Si está bien, dilo y no inventes fallos. Máximo 6 líneas. Sin introducción ni despedida.`;
  X.rc.ai = { st: 'load', text: '' }; renderEj();
  try {
    const ctl = new AbortController(); X.aiCtl = ctl;
    const r = await sample(prompt, { modelTier: 'default', signal: ctl.signal, onText: ({ text }) => { if (X.rc?.ai && X.aiCtl === ctl) { X.rc.ai.text = text; const el = document.getElementById('aiout'); if (el) el.innerHTML = mdLite(text); } } });
    if (X.aiCtl === ctl) { X.rc.ai = { st: 'ok', text: r.text }; renderEj(); }
  } catch (err) { X.rc.ai = { st: err?.code === 'not_granted' ? 'off' : 'err', msg: 'No se ha podido generar la corrección.' }; renderEj(); }
}
function endHTML(e) {
  const d2 = (P.ej[e.id]?.done2 || []).length;
  return `<div class="card" style="margin-top:18px"><h4>Ejercicio completado</h4>
    ${(e.preguntas || []).map(q => `<details style="margin:10px 0"><summary style="cursor:pointer;font-weight:600">${q.q}</summary><div style="margin-top:8px">${q.a}</div></details>`).join('')}
    <div class="row" style="margin-top:12px">${X.lvl === 1 ? `<button class="btn pri sm" data-lvl="2">${d2 ? 'Seguir en el nivel 2' : 'Pasar al nivel 2'}</button>` : ''}<a class="btn sm" href="#${X.t.id}-practica">Volver a la práctica</a></div></div>`;
}
function syncInputs() {
  app.querySelectorAll('.amt input').forEach(inp => { X.v[+inp.id.split('-')[1]] = inp.value; });
  app.querySelectorAll('.cin').forEach(inp => { const k = +inp.id.split('-')[1]; if (X.lines[k]) X.lines[k].v = inp.value; });
  app.querySelectorAll('[data-cell]').forEach(inp => { X.tv[inp.dataset.cell] = inp.value; });
  const ti = app.querySelector('#tie-in'); if (ti && !ti.disabled) X.tv.tie = ti.value;
  const rc = app.querySelector('#rcode'); if (rc && !rc.disabled) X.rc.code = rc.value;
  const rq = app.querySelector('#rconcl'); if (rq && !rq.disabled) X.rc.concl = rq.value;
}
function bindEj() {
  const p = X.e.pasos[X.i];
  const on = (id, fn) => { const el = $('#' + id); if (el) el.onclick = fn; };
  app.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { syncInputs(); if (X.aiCtl) X.aiCtl.abort(); X.aiCtl = null; X.i = +b.dataset.go; resetStep(); renderEj(); });
  app.querySelectorAll('[data-lvl]').forEach(b => b.onclick = () => { const l = +b.dataset.lvl; P.lvl = l; save(); X.lvl = l; resetStep(); renderEj(); });
  app.querySelectorAll('[data-add]').forEach(b => b.onclick = () => { syncInputs(); openSheet(b.dataset.add); });
  app.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { syncInputs(); X.lines.splice(+b.dataset.del, 1); X.chk = null; X.chkMsg = null; renderEj(); });
  app.querySelectorAll('[data-mv]').forEach(b => b.onclick = () => { syncInputs(); const ln = X.lines[+b.dataset.mv]; ln.s = ln.s === 'd' ? 'h' : 'd'; X.chk = null; X.chkMsg = null; renderEj(); });
  app.querySelectorAll('.cin').forEach(inp => inp.oninput = () => { syncInputs(); app.querySelectorAll('.tot b').forEach((b, j) => { const s = j ? 'h' : 'd'; b.textContent = fmt(X.lines.filter(l => l.s === s).reduce((a, l) => a + (parseNum(l.v) || 0), 0)); }); });
  app.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { const [k, j] = b.dataset.f.split(':').map(Number); syncInputs(); X.f[k] = j; renderEj(); });
  on('pista', () => { syncInputs(); X.showC = true; renderEj(); });
  on('versol', () => { syncInputs(); markDone(); X.ph = 'sol'; renderEj(); });
  on('reintentar', () => { X.fchk = {}; X.f = {}; X.v = {}; renderEj(); });
  on('repetir', () => { resetStep(); renderEj(); });
  on('sig', () => { if (X.aiCtl) X.aiCtl.abort(); X.aiCtl = null; X.i++; resetStep(); renderEj(); window.scrollTo({ top: 0 }); });
  on('fin', () => { X.end = true; renderEj(); });
  on('checkf', () => {
    syncInputs();
    const ls = solLines(p);
    ls.forEach(({ l }, k) => { X.fchk[k] = { f: X.f[k] != null && X.opts[k][X.f[k]] === fx0(l[1]), v: near(parseNum(X.v[k]), l[2]) }; });
    markDone();
    if (ls.every((_, k) => X.fchk[k].f && X.fchk[k].v)) { X.ph = 'sol'; X.perfect = true; }
    renderEj();
  });
  on('check2', () => { syncInputs(); checkL2(); });
  on('checkt', () => { syncInputs(); checkTabla(); });
  on('fxbtn', () => { syncInputs(); X.showFx = true; renderEj(); });
  on('aibtn', () => { syncInputs(); explainAI(); });
  app.querySelectorAll('[data-sg]').forEach(b => b.onclick = () => { X.pz.sg = b.dataset.sg; renderEj(); });
  app.querySelectorAll('[data-tk]').forEach(b => b.onclick = () => { X.pz.t.push([X.pz.sg, b.dataset.tk]); X.pz.chk = null; renderEj(); });
  app.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { X.pz.t.splice(+b.dataset.rm, 1); X.pz.chk = null; renderEj(); });
  app.querySelectorAll('[data-flip]').forEach(b => b.onclick = () => { const t = X.pz.t[+b.dataset.flip]; t[0] = t[0] === '+' ? '−' : '+'; X.pz.chk = null; renderEj(); });
  on('pzclr', () => { X.pz.t = []; X.pz.chk = null; renderEj(); });
  on('pzchk', () => checkPuzle(p));
  app.querySelectorAll('[data-cdk]').forEach(b => b.onclick = () => { X.cd.t.push(+b.dataset.cdk); X.cd.chk = null; renderEj(); });
  app.querySelectorAll('[data-cdrm]').forEach(b => b.onclick = () => { X.cd.t.splice(+b.dataset.cdrm, 1); X.cd.chk = null; renderEj(); });
  on('cdclr', () => { X.cd.t = []; X.cd.chk = null; renderEj(); });
  on('cdundo', () => { X.cd.t.pop(); X.cd.chk = null; renderEj(); });
  on('cdchk', () => checkCadena(p));
  on('rdchk', () => { const el = $('#rdtxt'); if (el) X.rd.txt = el.value; checkRedacta(p); });
  on('rdsol', () => { const el = $('#rdtxt'); if (el) X.rd.txt = el.value; markDone(); X.ph = 'sol'; renderEj(); });
  { const el = $('#rdtxt'); if (el) el.oninput = () => { X.rd.txt = el.value; }; }
  on('rchk', () => { syncInputs(); checkRcode(p); });
  on('rsol', () => { syncInputs(); markDone(); X.rc.view = true; renderEj(); });
  on('rhint', () => { syncInputs(); X.rc.hint = true; renderEj(); });
  on('rconchk', () => { syncInputs(); checkConcl(p); });
  ['rcode', 'rconcl'].forEach(id => { const el = $('#' + id); if (el) el.oninput = () => { if (id === 'rcode') X.rc.code = el.value; else X.rc.concl = el.value; }; });
  on('reset', () => { X.tv = {}; X.tchk = null; X.ai = null; renderEj(); });
  app.querySelectorAll('[data-sel]').forEach(b => b.onclick = () => { X.sel = +b.dataset.sel; markDone(); if (X.sel === p.a) X.perfect = true; renderEj(); });
  const cells = [...app.querySelectorAll('#tie-in:not([disabled]), [data-cell]')];
  cells.forEach((inp, j) => inp.onkeydown = ev => { if (ev.key === 'Enter') { ev.preventDefault(); (cells[j + 1] || $('#checkt'))?.focus(); } });
  dragInit();
}
function checkL2() {
  const p = X.e.pasos[X.i];
  const sol = solLines(p).map(o => ({ c: String(o.l[0]), s: o.s, v: o.l[2], used: false }));
  const same = (u, s) => u === s || (u.length >= 2 && s.startsWith(u)) || (s.length >= 2 && u.startsWith(s) && u.length - s.length <= 2);
  X.chk = {};
  let ok = 0, bad = 0;
  X.lines.forEach((ln, k) => {
    const n = parseNum(ln.v);
    let m = sol.find(s => !s.used && s.s === ln.s && same(ln.c, s.c) && near(n, s.v)) || sol.find(s => !s.used && s.s === ln.s && same(ln.c, s.c)) || sol.find(s => !s.used && same(ln.c, s.c));
    if (!m) { bad++; X.chk[k] = { cls: 'ko', why: 'Esta cuenta no interviene en este asiento' }; return; }
    m.used = true;
    const sideOk = m.s === ln.s, vOk = near(n, m.v);
    if (sideOk && vOk) { ok++; X.chk[k] = { cls: 'ok', why: m.c === ln.c ? 'Correcta' : `Correcta (en la solución: ${m.c})` }; }
    else { bad++; X.chk[k] = { cls: sideOk ? 'ko' : 'side-ko', why: [!sideOk && `Va al ${m.s === 'd' ? 'Debe' : 'Haber'}`, !vOk && (n == null ? 'Falta el importe' : 'Importe incorrecto')].filter(Boolean).join(' · ') }; }
  });
  const missing = sol.filter(s => !s.used).length;
  if (!bad && !missing) { markDone(); X.ph = 'sol'; X.perfect = true; }
  else X.chkMsg = ['ko', `${ok} línea${ok === 1 ? '' : 's'} bien${bad ? ` · ${bad} por corregir` : ''}${missing ? ` · falta${missing > 1 ? 'n' : ''} ${missing} cuenta${missing > 1 ? 's' : ''}` : ''}. Corrige y vuelve a comprobar.`];
  renderEj();
}
/* arrastrar fichas entre Debe y Haber (táctil y ratón) */
function dragInit() {
  app.querySelectorAll('.chip[data-k] .grip, .chip[data-k] .cbody > span:first-child').forEach(h => {
    h.onpointerdown = ev => {
      const chip = h.closest('.chip'); const k = +chip.dataset.k;
      ev.preventDefault(); syncInputs();
      const r = chip.getBoundingClientRect(); const ghost = chip.cloneNode(true);
      Object.assign(ghost.style, { position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', zIndex: 60, pointerEvents: 'none', opacity: .9, boxShadow: '0 18px 40px rgba(0,0,0,.45)' });
      document.body.appendChild(ghost); chip.style.opacity = .35;
      const dx = ev.clientX - r.left, dy = ev.clientY - r.top;
      const move = e2 => { ghost.style.left = (e2.clientX - dx) + 'px'; ghost.style.top = (e2.clientY - dy) + 'px'; };
      const up = e2 => {
        removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); ghost.remove();
        const col = document.elementFromPoint(e2.clientX, e2.clientY)?.closest('.drop');
        if (col && X.lines[k] && col.dataset.side !== X.lines[k].s) { X.lines[k].s = col.dataset.side; X.chk = null; X.chkMsg = null; }
        renderEj();
      };
      addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    };
  });
}

/* hoja de cuentas */
const ACC = Object.entries(D.pgc).map(([c, n]) => ({ c, n, k: (c + ' ' + n).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase() }));
function openSheet(side) {
  let s = side;
  const el = document.createElement('div'); el.className = 'sheet';
  el.innerHTML = `<div role="dialog" aria-label="Buscar cuenta"><div class="row" style="justify-content:space-between;margin-bottom:10px"><b>Añadir cuenta</b><button class="iconbtn" id="cl">Cerrar</button></div>
    <input id="q" placeholder="Número o nombre: 572, bancos, reservas…" autocomplete="off">
    <div class="seg"><button data-s="d">Al Debe</button><button data-s="h">Al Haber</button></div><div class="res-list" id="rl"></div></div>`;
  document.body.appendChild(el);
  const q = $('#q', el), rl = $('#rl', el);
  const segs = () => el.querySelectorAll('.seg button').forEach(b => b.classList.toggle('on', b.dataset.s === s));
  const draw = () => {
    const v = q.value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    const ws = v.split(/\s+/).filter(Boolean);
    const r = ACC.filter(a => ws.every(w => a.k.includes(w))).sort((a, b) => (v && a.c.startsWith(v) ? -1 : 0) - (v && b.c.startsWith(v) ? -1 : 0) || a.c.localeCompare(b.c)).slice(0, 80);
    rl.innerHTML = r.map(a => `<button data-c="${esc(a.c)}"><code>${esc(a.c)}</code><span>${esc(a.n)}</span></button>`).join('') || '<p class="sub" style="padding:12px">Sin resultados.</p>';
  };
  const close = () => el.remove();
  segs(); draw(); setTimeout(() => q.focus(), 50);
  q.oninput = draw;
  el.querySelectorAll('.seg button').forEach(b => b.onclick = () => { s = b.dataset.s; segs(); });
  $('#cl', el).onclick = close;
  el.onclick = ev => { if (ev.target === el) close(); };
  rl.onclick = ev => {
    const b = ev.target.closest('[data-c]'); if (!b) return;
    X.lines.push({ c: b.dataset.c, s, v: '' }); X.chk = null; X.chkMsg = null; close(); renderEj();
    const last = app.querySelector(`#v2-${X.lines.length - 1}`); if (last) last.focus();
  };
  el.addEventListener('keydown', ev => { if (ev.key === 'Escape') close(); });
}

function viewPracticaGlobal(A) {
  A = A || CUR;
  crumbs.innerHTML = `<a href="#${A.id}">${esc(A.corto)}</a><span>/</span><span>Práctica</span>`;
  app.innerHTML = `<div class="wrap"><div class="thead" style="grid-template-columns:1fr"><div><h2>Práctica para el examen</h2><p class="sub" style="margin:0">Test mixto de todos los temas o ${A.conta ? 'asientos guiados' : 'problemas guiados'} por tema.</p></div></div>
  <div class="pgrid" style="margin-top:0">
    <div><a class="big" href="#${A.id}-test-mixto" style="${metal(3)}"><h3>Test mixto</h3><p>30 preguntas al azar de todos los temas disponibles.</p></a>
    ${kindsOf(A) ? `<div class="kinds">${Object.entries(kindsOf(A)).map(([k, l]) => `<a class="kind" href="#${A.id}-test-mixto-${k}"><b>${l}</b><small>Todos los temas</small></a>`).join('')}</div>` : ''}</div>
    <div class="plist">${A.temas.filter(t => t.listo).map(t => `<a class="pitem" href="#${t.id}-practica"><span class="dot">${t.n}</span><span><b>${esc(t.titulo)}</b><small>${(t.test || []).length} preguntas · ${(t.ejercicios || []).length} ejercicios · ${temaProg(t)}% hecho</small></span></a>`).join('')}</div>
  </div></div><div style="height:50px"></div>`;
}

/* ---------- router ---------- */
function route(force) {
  let h = location.hash.slice(1) || 'inicio';
  if (h === 'practica') h = 'cfs-practica';
  if (/^test-mixto/.test(h)) h = 'cfs-' + h;
  const m = h.match(/^([tdmew]\d+)(?:-(explicacion|esquemas|practica|test|falladas))?(?:-(teoria|cuenta|calculo|caso|formula|metodo|codigo))?$/);
  const ej = findEj(h);
  const tm = ej ? ej.t : m ? TEMAS.find(x => x.id === m[1]) : null;
  const am = h.match(/^(cfs|dpo|macro|mee|em)(?:-|$)/);
  CUR = tm ? asigOf(tm) : am ? LIB.find(A => A.id === am[1]) : CUR;
  if (h !== 'inicio' && !am) { P.lastBy = P.lastBy || {}; P.lastBy[CUR.id] = h; save(); }
  document.body.dataset.asig = h === 'inicio' ? '' : CUR.id;
  const pl = $('#plink'); if (pl) { pl.href = '#' + CUR.id + '-practica'; pl.style.visibility = h === 'inicio' ? 'hidden' : ''; }
  const fs = $('#pie'); if (fs) fs.textContent = (h === 'inicio' ? '' : CUR.pie + ' ') + 'El progreso se guarda en este dispositivo.';
  if (ej) viewEj(ej.t, ej.e);
  else if (m) {
    const t = tm;
    if (!t) viewHome();
    else if (m[2] === 'esquemas') viewEsquemas(t);
    else if (m[2] === 'practica') viewPractica(t);
    else if (m[2] === 'test') viewTest(t, false, false, m[3]);
    else if (m[2] === 'falladas') viewTest(t, true);
    else viewExplicacion(t);
  }
  else if (/^(cfs|dpo|macro|mee|em)-practica$/.test(h)) viewPracticaGlobal(CUR);
  else if (/^(cfs|dpo|macro|mee|em)-test-mixto(-(teoria|cuenta|calculo|caso|formula|metodo|codigo))?$/.test(h)) viewTest(null, false, true, h.split('-')[3]);
  else if (am) viewHome(CUR);
  else viewLib();
  if (!force) window.scrollTo(0, 0);
}
(() => { const b = document.getElementById('theme'); const set = v => { document.documentElement.dataset.theme = v; try { localStorage.setItem('libreta-tema', v); } catch (e) {} if (b) b.textContent = v === 'dark' ? 'Claro' : 'Oscuro'; };
  let v = 'light'; try { v = localStorage.getItem('libreta-tema') || 'light'; } catch (e) {} set(v);
  if (b) b.addEventListener('click', () => set(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark')); })();
addEventListener('hashchange', () => route());
app.addEventListener('click', ev => {
  const g = ev.target.closest('a[data-go]');
  if (g) { ev.preventDefault(); document.getElementById(g.dataset.go)?.scrollIntoView({ behavior: 'smooth' }); }
});
route();
}
