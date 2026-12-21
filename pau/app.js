{
/* ---------- utilidades ---------- */
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ASIG = window.PAU_ASIG, EXA = window.PAU_EXAMENES, DOCS = window.PAU_DOCS, FECHAS = window.PAU_FECHAS;
const TEMAS = window.TEMAS;
/* Baraja las opciones de todas las preguntas de elección ({o:[…], a:n}) al cargar,
   para que la respuesta correcta no esté siempre en la misma letra. */
(function barajarOpciones(x, vistos) {
  if (!x || typeof x !== 'object' || vistos.has(x)) return;
  vistos.add(x);
  if (Array.isArray(x.o) && Number.isInteger(x.a) && x.o.length > 1 && !x.o.some(s => /anteriores|todas las|ninguna de/i.test(String(s)))) {
    const ok = x.o[x.a], arr = x.o.slice();
    for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
    x.o = arr; x.a = arr.indexOf(ok);
  }
  for (const k in x) if (typeof x[k] === 'object') barajarOpciones(x[k], vistos);
})(TEMAS, new Set());
const asig = id => ASIG.find(a => a.id === id);
const temasDe = id => (asig(id).plan || []).map(p => TEMAS.find(t => t.id === p.id) || p);
const LS = {
  get(k, d) { try { const v = localStorage.getItem('pau27:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('pau27:' + k, JSON.stringify(v)); } catch (e) {} }
};
const math = el => { if (window.renderMathInElement) try { renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false }); } catch (e) {} };
const L = 'abcdefgh';
const daysTo = iso => { const [y, m, d] = iso.split('-').map(Number); const t = new Date(); t.setHours(0, 0, 0, 0); return Math.round((new Date(y, m - 1, d) - t) / 864e5); };
const CONV = { ord: 'Junio (ordinaria)', ext: 'Julio (extraordinaria)', 'extra-dana': 'Julio (extraordinaria DANA)' };
const VAR = { principal: '', reserva: 'Examen de reserva', solapamiento: 'Examen por solapamiento' };
const norm = s => String(s).trim().replace(',', '.').replace(/\s+/g, '');
const parseNum = s => { s = norm(s); if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(s)) { const [a, b] = s.split('/').map(Number); return a / b; } return s === '' ? NaN : Number(s); };

/* progreso */
const prog = id => LS.get('p:' + id, {});
const setProg = (id, k, v) => { const p = prog(id); p[k] = v; LS.set('p:' + id, p); };
function pctAsig(a) {
  const ts = temasDe(a.id).filter(t => t.titulo && t.explica);
  if (!ts.length) return 0;
  let tot = 0, ok = 0;
  ts.forEach(t => { const p = prog(t.id); tot += 3; ok += (p.leido ? 1 : 0) + (p.esq ? 1 : 0) + (p.ej ? 1 : 0); });
  return Math.round(ok / tot * 100);
}

/* ---------- rutas: #inicio · #mat · #mat-pau · #mat-examenes · #<tema> · #<tema>-esquema · #<tema>-ejercicios ---------- */
function route() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'inicio';
  window.scrollTo(0, 0);
  let r;
  if (h === 'inicio') { r = home(); sigue(); }
  else {
    const a = asig(h.split('-')[0]);
    if (!a) { r = home(); sigue(); }
    else if (h === a.id) r = subject(a, 'temas');
    else if (h === a.id + '-pau') r = subject(a, 'pau');
    else if (h === a.id + '-examenes') r = subject(a, 'examenes');
    else { const t = TEMAS.find(t => h === t.id || h.startsWith(t.id + '-')); r = t ? tema(t, h.slice(t.id.length + 1) || 'explica') : subject(a, 'temas'); }
  }
  document.querySelectorAll('.nav a').forEach(x => x.classList.toggle('on', h.split('-')[0] === x.getAttribute('href').slice(1)));
  creditos();
  return r;
}
function crumbs(items) { return items.length ? `<nav class="crumbs" aria-label="Ruta"><span><a href="#inicio">Inicio</a></span>${items.map(([h, l]) => `<span><a href="#${h}">${esc(l)}</a></span>`).join('')}</nav>` : ''; }
const heroImg = k => { const s = window.imgSrc(k); return s ? `<img src="${s}" alt="" data-k="${k}">` : ''; };
const nTemas = () => TEMAS.filter(t => t.explica).length;

/* créditos de las imágenes que hay en pantalla */
function creditos() {
  const ks = [...new Set([...app.querySelectorAll('img[data-k]')].map(i => i.dataset.k))].filter(k => window.PAU_IMG[k]);
  if (!ks.length) return;
  app.insertAdjacentHTML('beforeend', `<div class="wrap"><details class="creds"><summary>Créditos de las imágenes (${ks.length})</summary><ul>${ks.map(k => { const c = window.PAU_IMG[k]; return `<li>${esc(c.f.replace(/_/g, ' ').replace(/\.\w+$/, ''))} — ${esc(c.aut)} · ${esc(c.lic)} · <a href="${esc(c.url)}" target="_blank" rel="noopener">Wikimedia Commons</a></li>`; }).join('')}</ul></details></div>`);
}

/* ---------- portada ---------- */
function home() {
  document.documentElement.style.removeProperty('--c');
  const d = Math.max(0, daysTo(FECHAS.ordinaria.ini));
  const nEx = Object.values(EXA).reduce((s, v) => s + v.length, 0);
  const total = ASIG.reduce((s, a) => s + (a.plan || []).length, 0);
  app.innerHTML = `<div class="wrap">
  <section class="hero">${heroImg('home') || heroImg('hero-hfil')}<div class="in">
    <h1>Prepara la PAU 2027 <span class="gold">tema a tema</span></h1>
    <p>Explicaciones con imágenes, esquemas exprés y ejercicios de exámenes reales de la Comunitat Valenciana, corregidos con los criterios oficiales.</p>
    <button class="pillbtn" id="go">Empezar a estudiar</button></div></section>
  <section class="sec" id="sigue"></section>

  <section class="sec two">
    <div><h2>Tu PAU, en un solo sitio</h2>
      <p class="lead">Siete asignaturas con el temario oficial (Decreto 108/2022), el formato exacto del examen de 2027 y todos los exámenes oficiales desde 2010 con sus criterios de corrección. Tu progreso se guarda en este dispositivo.</p>
      <p class="lead">Convocatoria ordinaria: <b style="color:var(--ink)">${esc(FECHAS.ordinaria.txt)}</b>. Extraordinaria: ${esc(FECHAS.extraordinaria.txt)}.</p></div>
    <div class="stats">
      <div><b>${d}</b><span>días para la PAU</span></div>
      <div><b>${nEx}</b><span>exámenes oficiales con enlace</span></div>
      <div><b>${nTemas()}<span style="font-size:.45em;color:var(--mute)"> / ${total}</span></b><span>temas listos</span></div>
      <div><b>7</b><span>asignaturas</span></div>
    </div>
  </section>
  <div class="strip">${ASIG.map(a => `<a href="#${a.id}">${window.icono(a.id)}${esc(a.corto)}</a>`).join('')}</div>

  <section class="sec cat-layout" id="asigs">
    <div><h2>Tus asignaturas</h2><p class="lead">Elige una para ver sus temas, cómo es el examen y el banco de exámenes.</p></div>
    <div><div class="rail" id="rail">${ASIG.map(a => {
      const ts = temasDe(a.id), listos = ts.filter(t => t.explica).length, p = pctAsig(a), im = window.imgSrc('hero-' + a.id);
      return `<a class="pcard" href="#${a.id}"><div class="ph">${im ? `<img src="${im}" alt="" loading="lazy" data-k="hero-${a.id}">` : `<div class="ico">${window.icono(a.id)}</div>`}
        <div class="tags"><span>${listos}/${ts.length} temas</span></div></div>
        <h3>${esc(a.nombre)}</h3><small>${EXA[a.id]?.length || 0} exámenes oficiales · ${p}% hecho</small><div class="bar"><i style="width:${p}%"></i></div></a>`;
    }).join('')}</div>
    <div class="arrows"><button id="prev" aria-label="Anterior"><svg width="18" height="18" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2"/></svg></button><button id="next" aria-label="Siguiente"><svg width="18" height="18" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2"/></svg></button></div></div>
  </section>

  <section class="sec">
    <div class="sec-h"><div><h2>Cómo estudiar cada tema</h2><p class="lead" style="margin:0">El mismo método en todas las asignaturas, de la teoría al examen real.</p></div></div>
    <div class="how">
      <div class="picwrap"><div class="pic">${heroImg('hero-hesp') || heroImg('hero-hfil')}</div><div class="badge">Método en 5 pasos</div></div>
      <ol class="steplist">${[
        ['M4 5h16v14H4zM8 9h8M8 13h6', 'Explicación detallada', 'Con imágenes de los personajes y los hechos, mapas, líneas del tiempo y el texto marcado como en unos buenos apuntes.'],
        ['M5 6h14M5 12h10M5 18h6', 'Esquema exprés', 'Lo esencial del tema en una sola pantalla, para repasar justo antes del examen.'],
        ['M5 12l4 4 10-10', 'Test y problemas guiados', 'Preguntas rápidas de teoría y, en Matemáticas, Física y Dibujo, resolución paso a paso eligiendo el siguiente paso.'],
        ['M6 4h9l3 3v13H6zM9 12h6M9 16h4', 'Examen tipo PAU corregido', 'Preguntas reales de años anteriores; la IA te corrige con los criterios oficiales, faltas de ortografía incluidas.'],
        ['M4 7h16M4 12h16M4 17h16', 'Banco de exámenes oficiales', 'Todos los exámenes desde 2010 con sus criterios, para practicar el examen completo.']
      ].map(([d, h, p]) => `<li><span class="i"><svg viewBox="0 0 24 24"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><div><h3>${h}</h3><p>${p}</p></div></li>`).join('')}</ol>
    </div>
  </section></div>`;
  $('#go').onclick = () => $('#asigs').scrollIntoView({ behavior: 'smooth' });
  const rail = $('#rail'), step = () => rail.firstElementChild.getBoundingClientRect().width + 14;
  $('#prev').onclick = () => rail.scrollBy({ left: -step(), behavior: 'smooth' });
  $('#next').onclick = () => rail.scrollBy({ left: step(), behavior: 'smooth' });
}

/* ---------- asignatura ---------- */
const VISTA = { explica: 'Explicación', esquema: 'Esquema', ejercicios: 'Ejercicios' };
function sigue() {
  const el = $('#sigue'); if (!el) return;
  const u = LS.get('ultimo', null), ut = u && TEMAS.find(t => u.h === t.id || u.h.startsWith(t.id + '-'));
  const pend = pendientes(), sin = pend.filter(p => !p.corregida), hechas = pend.length - sin.length;
  const fecha = ts => ts ? new Date(ts).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }) : '';
  el.innerHTML = `<div class="card"><h2 style="margin-top:0">Sigue donde lo dejaste</h2>
    ${ut ? `<p><a class="btn pri" href="#${esc(u.h)}">${esc(asig(ut.asig).corto)} · ${esc(ut.titulo)} · ${VISTA[u.h.slice(ut.id.length + 1)] || 'Explicación'}</a> <small style="color:var(--mute)">${fecha(u.ts)}</small></p>` : '<p style="color:var(--mute)">Aún no has abierto ningún tema en este dispositivo.</p>'}
    ${sin.length ? `<h3 style="margin-bottom:6px">Respuestas escritas sin corregir (${sin.length})</h3><ul class="pend" style="margin-top:0">${sin.map(p => `<li><a href="#${p.t.id}-ejercicios" data-pt="${p.t.id}" data-pk="${p.k}">${esc(asig(p.t.asig).corto)} · ${esc(p.t.titulo)} · ${esc(p.t.pau[p.k].corto)}</a> <small style="color:var(--mute)">${fecha(p.ts)}</small></li>`).join('')}</ul>` : ''}
    ${hechas ? `<p style="color:var(--mute)">${hechas} respuesta${hechas > 1 ? 's' : ''} ya corregida${hechas > 1 ? 's' : ''}.</p>` : ''}
    <div class="foot" style="justify-content:flex-start"><button class="btn" id="sync">Pasar el progreso entre iPad y móvil</button></div><div id="syncout"></div></div>`;
  el.querySelectorAll('[data-pt]').forEach(x => x.onclick = () => { LS.set('modo:' + x.dataset.pt, 'pau'); LS.set('pauk:' + x.dataset.pt, +x.dataset.pk); });
  $('#sync').onclick = () => { const o = $('#syncout'); if (o.innerHTML) { o.innerHTML = ''; return; } panelPasar(o, null, () => route()); };
}
function subject(a, tab) {
  document.documentElement.style.setProperty('--c', a.color);
  const tabs = [['temas', 'Temas', a.id], ['pau', 'El examen PAU 2027', a.id + '-pau'], ['examenes', 'Exámenes oficiales', a.id + '-examenes']];
  const ts = temasDe(a.id);
  app.innerHTML = `<div class="wrap">${crumbs([[a.id, a.corto]])}
  <section class="hero sm">${heroImg('hero-' + a.id)}<div class="in"><h1>${esc(a.nombre)}</h1><p>${esc(a.formato.resumen)}</p>
    <div class="meta"><span>${ts.filter(t => t.explica).length} de ${ts.length} temas listos</span><span>${EXA[a.id]?.length || 0} exámenes oficiales</span></div></div></section>
  <div class="headrow"><div class="tabs">${tabs.map(([k, l, h]) => `<a class="tab ${k === tab ? 'on' : ''}" href="#${h}">${l}</a>`).join('')}</div></div>
  <div id="sbody"></div></div>`;
  const b = $('#sbody');
  if (tab === 'temas') b.innerHTML = `<div class="tgrid">${ts.map((t, i) => {
    const ok = !!t.explica, p = prog(t.id), im = t.img && window.imgSrc(t.img);
    const st = !ok ? 'En preparación' : p.ej ? 'Ejercicios hechos' : p.leido ? 'Leído' : 'Disponible';
    const n = ok ? [t.test && `${t.test.length} preguntas`, t.pau && `${t.pau.length} examen${t.pau.length > 1 ? 'es' : ''} PAU`, t.pasos && `${t.pasos.length} problemas guiados`].filter(Boolean).join(' · ') : 'Próximamente';
    return `<a class="pcard ${ok ? '' : 'off'}" ${ok ? `href="#${t.id}"` : ''}><div class="ph">${im ? `<img src="${im}" alt="" loading="lazy" data-k="${t.img}">` : `<span class="big">${i + 1}</span><div class="ico">${window.icono(a.id)}</div>`}<div class="tags"><span>${st}</span>${t.marca ? `<span>${esc(t.marca)}</span>` : ''}</div></div>
      <h3>${i + 1}. ${esc(t.titulo)}</h3><small>${esc(t.sub || '')}</small><br><small>${n}</small></a>`;
  }).join('')}</div>`;
  if (tab === 'pau') b.innerHTML = pauInfo(a);
  if (tab === 'examenes') b.innerHTML = banco(a);
}
function pauInfo(a) {
  const f = a.formato;
  return `<div class="tview"><div class="prose" style="max-width:900px">
    <h2>Estructura del examen</h2>
    <div class="scroll"><table class="tbl"><thead><tr><th>Pregunta</th><th>Puntos</th><th>Detalles</th></tr></thead><tbody>
    ${f.partes.map(p => `<tr><td><b>${esc(p[0])}</b></td><td>${esc(p[1])}</td><td>${esc(p[2])}</td></tr>`).join('')}</tbody></table></div>
    <h2>Lo que tienes que saber</h2><ul>${f.notas.map(n => `<li>${esc(n)}</li>`).join('')}</ul>
    <h2>Temario oficial que entra</h2>
    ${a.leyenda ? `<p class="box">${esc(a.leyenda)}</p>` : ''}
    <div class="esq">${a.temario.map(b => `<div class="blk"><h4>${esc(b.b)}</h4><ul>${b.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}</div>
    <p style="color:var(--mute);font-size:14px;margin-top:18px">Fuentes: actas de coordinación de octubre de 2026 para la PAU 2027, modelo de examen PAU 2026 y Decreto 108/2022 (DOGV n.º 9404). Fechas PAU 2027: ${esc(FECHAS.ordinaria.txt)} (ordinaria) y ${esc(FECHAS.extraordinaria.txt)} (extraordinaria).</p>
  </div></div>`;
}
function banco(a) {
  const rows = EXA[a.id] || [], docs = DOCS[a.id] || [];
  const link = (arr, l) => arr.map((u, i) => `<a href="${esc(u)}" target="_blank" rel="noopener">${l}${arr.length > 1 ? ' ' + 'AB'[i] : ''}</a>`).join('');
  return `<div class="tview"><div style="max-width:900px">
    <p style="color:var(--mute)">Cada enlace abre el PDF oficial en universitats.gva.es. Marca los que ya hayas hecho.</p>
    <div class="scroll"><table class="tbl" id="banco"><thead><tr><th>Año</th><th>Convocatoria</th><th>Documentos</th><th>Hecho</th></tr></thead><tbody>
    ${rows.map(r => { const k = `${a.id}-${r.y}-${r.c}-${r.v}`; return `<tr><td><b>${r.y}</b></td><td>${CONV[r.c]}${r.v !== 'principal' ? `<br><small style="color:var(--mute)">${VAR[r.v]}</small>` : ''}</td>
      <td>${link(r.ex, 'Examen')}${r.cr.length ? link(r.cr, 'Criterios') : '<small style="color:var(--mute);margin-left:10px">sin criterios publicados</small>'}</td>
      <td><input type="checkbox" id="bx-${k}" data-bx="${k}" ${LS.get('bx:' + k, false) ? 'checked' : ''} aria-label="Hecho" style="width:22px;height:22px"></td></tr>`; }).join('')}
    </tbody></table></div>
    <h2 style="margin-top:30px">Modelo de examen y actas de coordinación</h2>
    <table class="tbl"><tbody>${docs.map(d => `<tr><td>${d.tipo === 'modelo' ? '<b>Modelo de examen</b>' : 'Acta de coordinación'}</td><td><a href="${esc(d.url)}" target="_blank" rel="noopener">${esc(d.name)}</a></td></tr>`).join('')}</tbody></table>
  </div></div>`;
}
app.addEventListener('change', e => { const k = e.target.dataset.bx; if (k) LS.set('bx:' + k, e.target.checked); });

/* ---------- tema ---------- */
function tema(t, tab) {
  const a = asig(t.asig);
  LS.set('ultimo', { h: t.id + (tab === 'explica' ? '' : '-' + tab), ts: Date.now() });
  document.documentElement.style.setProperty('--c', a.color);
  const tabs = [['explica', 'Explicación'], ['esquema', 'Esquema'], ['ejercicios', 'Ejercicios']];
  app.innerHTML = `<div class="wrap">${crumbs([[a.id, a.corto], [t.id, t.titulo]])}
  <section class="hero sm">${heroImg(t.img) || heroImg('hero-' + a.id)}<div class="in"><h1>${esc(t.titulo)}</h1><p>${esc(t.sub || '')}</p></div></section>
  <div class="headrow">${t.marca ? `<span class="marca" aria-hidden="true">${esc(t.marca)}</span>` : ''}<div class="tabs">${tabs.map(([k, l]) => `<a class="tab ${k === tab ? 'on' : ''}" href="#${t.id}${k === 'explica' ? '' : '-' + k}">${l}</a>`).join('')}</div></div>
  <div class="tview" id="tbody"></div></div>`;
  const b = $('#tbody');
  if (tab === 'explica') { b.innerHTML = `<article class="prose">${t.explica}</article><div class="foot" style="max-width:800px"><a class="btn pri" href="#${t.id}-esquema" id="leido">Leído · ir al esquema</a></div>`; $('#leido').onclick = () => setProg(t.id, 'leido', true); }
  if (tab === 'esquema') { b.innerHTML = `<div class="esq">${t.esquema}</div><div class="foot" style="max-width:960px"><a class="btn pri" href="#${t.id}-ejercicios" id="esqok">Repasado · a los ejercicios</a></div>`; $('#esqok').onclick = () => setProg(t.id, 'esq', true); }
  if (tab === 'ejercicios') ejercicios(t, b);
  math(app);
}

/* ---------- ejercicios ---------- */
function ejercicios(t, b) {
  if (t.pasos) { // asignaturas de problemas: lista de ejercicios guiados
    b.innerHTML = `<div class="ejlist">${t.pasos.map((e, i) => `<div class="card" id="ej${i}">${ejHead(e)}<div class="foot"><button class="btn pri" data-go="${i}">${prog(t.id)['e' + i] != null ? 'Repetir' : 'Resolver paso a paso'}</button></div></div>`).join('')}</div>`;
    b.onclick = ev => { const g = ev.target.closest('[data-go]'); if (g) stepper(t, +g.dataset.go); };
    return;
  }
  let modo = LS.get('modo:' + t.id, t.lab ? 'lab' : 'test');
  if (modo === 'lab' && !t.lab) modo = 'test';
  b.innerHTML = `<div><div class="seg" role="tablist">${t.lab ? `<button id="m-lab" class="${modo === 'lab' ? 'on' : ''}">Práctica interactiva · ${t.lab.length}</button>` : ''}<button id="m-test" class="${modo === 'test' ? 'on' : ''}">Test de teoría · ${t.test.length} preguntas</button><button id="m-pau" class="${modo === 'pau' ? 'on' : ''}">Tipo PAU · corrección con IA</button></div><div id="ejb"></div></div>`;
  if (t.lab) $('#m-lab').onclick = () => { LS.set('modo:' + t.id, 'lab'); ejercicios(t, b); };
  $('#m-test').onclick = () => { LS.set('modo:' + t.id, 'test'); ejercicios(t, b); };
  $('#m-pau').onclick = () => { LS.set('modo:' + t.id, 'pau'); ejercicios(t, b); };
  if (modo === 'lab') labList(t, $('#ejb')); else if (modo === 'test') testView(t, $('#ejb')); else pauView(t, $('#ejb'), Math.min(LS.get('pauk:' + t.id, 0), (t.pau || []).length - 1) || 0);
  math(b);
}
const ejHead = (e, small) => `<span class="src">${esc(e.fuente)}</span><div class="enun ${small ? 'small' : ''}">${e.enun}</div>`;

/* --- motor 1: resolución guiada paso a paso (Matemáticas, Física, Dibujo) --- */
function stepper(t, idx) {
  const e = t.pasos[idx], card = $('#ej' + idx);
  const S = { i: 0, sel: null, res: [], fase: 'pasos', vals: {} };
  const draw = () => {
    const bar = `<div class="steps">${e.pasos.map((_, j) => `<i class="${j < S.res.length ? (S.res[j] ? 'ok' : 'ko') : j === S.i && S.fase === 'pasos' ? 'now' : ''}"></i>`).join('')}<i class="${S.fase === 'final' ? 'now' : S.fase === 'sol' ? 'ok' : ''}"></i></div>`;
    let body = '';
    if (S.fase === 'pasos') {
      const p = e.pasos[S.i], ans = S.sel != null;
      body = `${p.ctx ? `<div class="enun small" style="margin-top:10px">${p.ctx}</div>` : ''}
      <p class="q">Paso ${S.i + 1} de ${e.pasos.length}. ${p.q}</p>
      <div class="opts">${p.o.map((o, j) => `<button class="opt ${ans ? (j === p.a ? 'ok' : j === S.sel ? 'ko' : '') : ''}" data-o="${j}" ${ans ? 'disabled' : ''}><span class="l">${L[j]}</span><span>${o}</span></button>`).join('')}</div>
      ${ans ? `<div class="fb ${S.sel === p.a ? 'ok' : 'ko'}"><b>${S.sel === p.a ? 'Correcto.' : 'No.'}</b> ${p.e}</div>` : ''}
      <div class="foot">${ans ? `<button class="btn pri" id="nx">${S.i + 1 < e.pasos.length ? 'Siguiente paso' : 'Escribir mi resultado'}</button>` : ''}</div>`;
    } else {
      const done = S.fase === 'sol';
      body = `<p class="q">${e.final.q}</p><div class="fields">${e.final.campos.map((c, j) => {
        const v = S.vals[j] ?? '', ok = done ? check(c, v) : null;
        const inp = c.opc ? `<select id="f${idx}-${j}" ${done ? 'disabled' : ''}><option value="">Elige…</option>${c.opc.map((o, k) => `<option value="${k}" ${String(v) === String(k) ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`
          : `<input class="num" id="f${idx}-${j}" inputmode="decimal" placeholder="${esc(c.ph || 'Tu resultado')}" value="${esc(v)}" ${done ? 'disabled' : ''}>`;
        return `<div class="field"><label for="f${idx}-${j}">${c.l}</label>${inp}<span class="r ${ok == null ? '' : ok ? 'ok' : 'ko'}">${ok == null ? '' : ok ? '✓' : '✗'}</span></div>`;
      }).join('')}</div>
      ${done ? resumen(e, S) : `<div class="foot"><button class="btn pri" id="chk">Comprobar y ver la resolución</button></div>`}`;
    }
    card.innerHTML = ejHead(e, true) + bar + body;
    math(card);
  };
  const check = (c, v) => c.opc ? String(v) === String(c.v) : Math.abs(parseNum(v) - c.v) <= (c.tol ?? 0.01);
  card.onclick = ev => {
    const o = ev.target.closest('[data-o]');
    if (o && S.sel == null) { S.sel = +o.dataset.o; S.res.push(S.sel === e.pasos[S.i].a); draw(); return; }
    if (ev.target.id === 'nx') { S.sel = null; if (S.i + 1 < e.pasos.length) S.i++; else S.fase = 'final'; draw(); return; }
    if (ev.target.id === 'chk') {
      e.final.campos.forEach((c, j) => { S.vals[j] = $(`#f${idx}-${j}`).value; });
      S.fase = 'sol';
      const nOk = e.final.campos.filter((c, j) => check(c, S.vals[j])).length;
      setProg(t.id, 'e' + idx, { pasos: S.res.filter(Boolean).length, de: S.res.length, final: nOk, defin: e.final.campos.length });
      if (t.pasos.every((_, j) => prog(t.id)['e' + j])) setProg(t.id, 'ej', true);
      draw(); return;
    }
    if (ev.target.id === 'rep') stepper(t, idx);
  };
  draw();
  card.scrollIntoView({ block: 'start', behavior: 'smooth' });
}
function resumen(e, S) {
  const ok = S.res.filter(Boolean).length;
  const fin = e.final.campos.filter((c, j) => c.opc ? String(S.vals[j]) === String(c.v) : Math.abs(parseNum(S.vals[j]) - c.v) <= (c.tol ?? 0.01)).length;
  return `<div class="fb ${fin === e.final.campos.length ? 'ok' : 'ko'}" style="margin-top:14px"><span class="score">${ok}/${S.res.length}</span> pasos elegidos bien · <b>${fin}/${e.final.campos.length}</b> resultados correctos.
    ${fin === e.final.campos.length ? ' ¡Ejercicio resuelto!' : ' Revisa la resolución: los resultados correctos están en verde abajo.'}</div>
    <div class="sol"><h3>Resolución completa paso a paso</h3><ol>${e.sol.map(s => `<li>${s}</li>`).join('')}</ol>
    <p><b>Resultado:</b> ${e.final.campos.map(c => `${c.l} <ins>${c.opc ? esc(c.opc[c.v]) : esc(c.show ?? c.v)}</ins>`).join(' · ')}</p>
    ${e.criterio ? `<div class="box"><b>Cómo puntúa la PAU:</b> ${e.criterio}</div>` : ''}</div>
    <div class="foot"><button class="btn" id="rep">Repetir el ejercicio</button></div>`;
}

/* --- motor 2: test de teoría --- */
function testView(t, b) {
  const S = { ord: shuffle(t.test.map((_, i) => i)), i: 0, sel: null, ok: 0, fails: [] };
  const draw = () => {
    if (S.i >= S.ord.length) {
      const best = Math.max(prog(t.id).test || 0, S.ok); setProg(t.id, 'test', best);
      if (S.ok / S.ord.length >= .7) setProg(t.id, 'ej', true);
      b.innerHTML = `<div class="card" style="max-width:860px"><p class="score">${S.ok} / ${S.ord.length}</p><p>${S.ok / S.ord.length >= .8 ? 'Muy bien: dominas este tema.' : S.ok / S.ord.length >= .5 ? 'Bien, pero repasa las que has fallado.' : 'Vuelve al esquema y repite el test.'} Tu mejor resultado: ${best}.</p>
        ${S.fails.length ? `<h3>Para repasar</h3><ul>${S.fails.map(i => `<li><b>${t.test[i].q}</b><br>${t.test[i].o[t.test[i].a]} — <span style="color:var(--mute)">${t.test[i].e || ''}</span></li>`).join('')}</ul>` : ''}
        <div class="foot"><button class="btn pri" id="again">Repetir el test</button></div></div>`;
      $('#again').onclick = () => testView(t, b); return;
    }
    const q = t.test[S.ord[S.i]], ans = S.sel != null;
    b.innerHTML = `<div class="card" style="max-width:860px"><div class="steps">${S.ord.map((_, j) => `<i class="${j < S.i ? 'ok' : j === S.i ? 'now' : ''}"></i>`).join('')}</div>
      <p class="q">${S.i + 1}. ${q.q}</p>
      <div class="opts">${q.o.map((o, j) => `<button class="opt ${ans ? (j === q.a ? 'ok' : j === S.sel ? 'ko' : '') : ''}" data-o="${j}" ${ans ? 'disabled' : ''}><span class="l">${L[j]}</span><span>${o}</span></button>`).join('')}</div>
      ${ans && q.e ? `<div class="fb ${S.sel === q.a ? 'ok' : 'ko'}">${q.e}</div>` : ''}
      <div class="foot"><span style="margin-right:auto;color:var(--mute)">Aciertos: ${S.ok}</span>${ans ? '<button class="btn pri" id="nx">Siguiente</button>' : ''}</div></div>`;
  };
  b.onclick = ev => {
    const o = ev.target.closest('[data-o]');
    if (o && S.sel == null) { S.sel = +o.dataset.o; const q = t.test[S.ord[S.i]]; if (S.sel === q.a) S.ok++; else S.fails.push(S.ord[S.i]); draw(); }
    if (ev.target.id === 'nx') { S.i++; S.sel = null; draw(); }
  };
  draw();
}
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* --- motor 4: práctica interactiva de Lengua (sintaxis, morfología, marcar en el texto) --- */
const TIPOLAB = { sint: 'Análisis sintáctico', morf: 'Análisis morfológico', marca: 'Marca en el texto' };
function labList(t, b) {
  const p = prog(t.id);
  b.innerHTML = `<div class="ejlist">${t.lab.map((e, i) => `<div class="card" id="lab${i}"><span class="src">${TIPOLAB[e.tipo]}${e.fuente ? ' · ' + esc(e.fuente) : ''}</span>
    <div class="enun small">${e.tipo === 'morf' ? `Palabra: <b class="lw">${esc(e.palabra)}</b>${e.ctx ? ` <span style="color:var(--mute)">(${e.ctx})</span>` : ''}` : e.tipo === 'sint' ? `<span class="lf">${esc(e.frase)}</span>` : e.q}</div>
    <div class="foot"><button class="btn pri" data-lab="${i}">${p['l' + i] != null ? `Repetir · ${p['l' + i]}%` : 'Empezar'}</button></div></div>`).join('')}</div>`;
  b.onclick = ev => { const g = ev.target.closest('[data-lab]'); if (g) ({ sint: labSint, morf: labMorf, marca: labMarca })[t.lab[+g.dataset.lab].tipo](t, +g.dataset.lab); };
}
const labDone = (t, i, pct) => { setProg(t.id, 'l' + i, pct); if (t.lab.every((_, j) => prog(t.id)['l' + j] != null)) setProg(t.id, 'ej', true); };
const toks = s => s.split(/\s+/).filter(Boolean);

/* análisis en cajas: filas de constituyentes [desde, hasta, etiqueta] por niveles */
function cajas(w, niveles) {
  return `<div class="cajas scroll"><div class="cg" style="grid-template-columns:repeat(${w.length},auto)">${w.map((x, i) => `<span class="cw" style="grid-column:${i + 1};grid-row:1">${esc(x)}</span>`).join('')}
  ${niveles.map((fila, r) => fila.map(([a, z, l]) => `<span class="cb" style="grid-column:${a + 1}/${z + 2};grid-row:${r + 2}">${l}</span>`).join('')).join('')}</div></div>`;
}
function labSint(t, idx) {
  const e = t.lab[idx], card = $('#lab' + idx), w = toks(e.frase);
  const S = { i: 0, sel: null, pick: new Set(), checked: false, res: [] };
  const draw = () => {
    const bar = `<div class="steps">${e.pasos.map((_, j) => `<i class="${j < S.res.length ? (S.res[j] ? 'ok' : 'ko') : j === S.i ? 'now' : ''}"></i>`).join('')}</div>`;
    let body;
    if (S.i >= e.pasos.length) {
      const n = S.res.filter(Boolean).length, pct = Math.round(100 * n / S.res.length);
      body = `<div class="fb ${pct >= 70 ? 'ok' : 'ko'}" style="margin-top:12px"><span class="score">${n}/${S.res.length}</span> pasos correctos.</div>
      <div class="sol"><h3>Análisis completo</h3>${cajas(w, e.arbol)}${e.clase ? `<p><b>Clasificación:</b> ${e.clase}</p>` : ''}${e.nota ? `<div class="box clave">${e.nota}</div>` : ''}</div>
      <div class="foot"><button class="btn" id="rep">Repetir</button></div>`;
      labDone(t, idx, pct);
    } else {
      const p = e.pasos[S.i], [a0, z0] = p.r || p.span || [-1, -2];
      const hl = i => p.span && i >= p.span[0] && i <= p.span[1];
      if (p.r) { // marcar palabras
        const ok = i => i >= a0 && i <= z0;
        body = `<p class="q">Paso ${S.i + 1}. Toca las palabras que forman <b>${p.q}</b>.</p>
        <div class="toks">${w.map((x, i) => `<button class="tk ${S.checked ? (ok(i) ? (S.pick.has(i) ? 'hit' : 'miss') : S.pick.has(i) ? 'bad' : '') : S.pick.has(i) ? 'on' : ''}" data-t="${i}" ${S.checked ? 'disabled' : ''}>${esc(x)}</button>`).join('')}</div>
        ${S.checked ? `<div class="fb ${S.res[S.i] ? 'ok' : 'ko'}"><b>${S.res[S.i] ? 'Correcto.' : 'No del todo.'}</b> ${p.q[0].toUpperCase() + p.q.slice(1)}: <i>${esc(w.slice(a0, z0 + 1).join(' '))}</i>. ${p.e || ''}</div>` : ''}
        <div class="foot">${S.checked ? '<button class="btn pri" id="nx">Siguiente</button>' : `<button class="btn" id="clr">Borrar</button><button class="btn pri" id="chk" ${S.pick.size ? '' : 'disabled'}>Comprobar</button>`}</div>`;
      } else { // elegir la función o la clase
        const ans = S.sel != null;
        body = `${p.span ? `<div class="toks ro">${w.map((x, i) => `<span class="tk ${hl(i) ? 'on' : ''}">${esc(x)}</span>`).join('')}</div>` : ''}
        <p class="q">Paso ${S.i + 1}. ${p.q}</p>
        <div class="opts">${p.o.map((o, j) => `<button class="opt ${ans ? (j === p.a ? 'ok' : j === S.sel ? 'ko' : '') : ''}" data-o="${j}" ${ans ? 'disabled' : ''}><span class="l">${L[j]}</span><span>${o}</span></button>`).join('')}</div>
        ${ans ? `<div class="fb ${S.sel === p.a ? 'ok' : 'ko'}"><b>${S.sel === p.a ? 'Correcto.' : 'No.'}</b> ${p.e || ''}</div><div class="foot"><button class="btn pri" id="nx">Siguiente</button></div>` : ''}`;
      }
    }
    card.innerHTML = `<span class="src">${TIPOLAB.sint}${e.fuente ? ' · ' + esc(e.fuente) : ''}</span><div class="enun small"><span class="lf">${esc(e.frase)}</span></div>` + bar + body;
  };
  card.onclick = ev => {
    const tk = ev.target.closest('[data-t]'), o = ev.target.closest('[data-o]'), id = ev.target.id, p = e.pasos[S.i];
    if (tk) { const i = +tk.dataset.t; S.pick.has(i) ? S.pick.delete(i) : S.pick.add(i); draw(); return; }
    if (o && S.sel == null) { S.sel = +o.dataset.o; S.res.push(S.sel === p.a); draw(); return; }
    if (id === 'clr') { S.pick.clear(); draw(); return; }
    if (id === 'chk') { const [a, z] = p.r; S.res.push(S.pick.size === z - a + 1 && [...S.pick].every(i => i >= a && i <= z)); S.checked = true; draw(); return; }
    if (id === 'nx') { S.i++; S.sel = null; S.pick.clear(); S.checked = false; draw(); return; }
    if (id === 'rep') labSint(t, idx);
  };
  draw(); card.scrollIntoView({ block: 'start', behavior: 'smooth' });
}

const MORF = ['lexema (raíz)', 'prefijo', 'sufijo derivativo', 'interfijo', 'morfema flexivo de género', 'morfema flexivo de número', 'vocal temática', 'morfema flexivo verbal (TMA)', 'morfema flexivo verbal (persona y número)'];
const FORM = ['simple', 'derivada', 'compuesta', 'parasintética', 'acrónimo / sigla', 'acortamiento'];
function labMorf(t, idx) {
  const e = t.lab[idx], card = $('#lab' + idx), word = e.seg.map(s => s[0]).join('');
  const ok = []; let n = 0; e.seg.slice(0, -1).forEach(s => { n += s[0].length; ok.push(n); });
  const S = { f: 0, cuts: new Set(), lab: {}, cat: null, form: null, sc: [] };
  const draw = () => {
    let body = '';
    const pieces = cs => { const c = [0, ...[...cs].sort((a, b) => a - b), word.length]; return c.slice(0, -1).map((x, i) => word.slice(x, c[i + 1])); };
    if (S.f === 0) body = `<p class="q">1. Segmenta la palabra: toca entre las letras para separar sus morfemas.</p>
      <div class="lets">${[...word].map((c, i) => `${i ? `<button class="gap ${S.cuts.has(i) ? 'on' : ''}" data-g="${i}" aria-label="cortar antes de ${esc(c)}"></button>` : ''}<span>${esc(c)}</span>`).join('')}</div>
      <p style="color:var(--mute);font-size:14px">${pieces(S.cuts).join(' – ')}</p>
      <div class="foot"><button class="btn pri" id="chk">Comprobar la segmentación</button></div>`;
    if (S.f === 1) {
      const good = ok.length === S.cuts.size && ok.every(x => S.cuts.has(x));
      body = `<div class="fb ${good ? 'ok' : 'ko'}"><b>${good ? 'Segmentación correcta.' : 'La segmentación correcta es:'}</b> ${e.seg.map(s => `<b>${esc(s[0])}</b>`).join(' – ')}</div>
      <p class="q">2. ¿Qué es cada morfema?</p><div class="fields">${e.seg.map((s, i) => `<div class="field"><label for="mg${i}"><b class="lw">${esc(s[0])}</b></label><select id="mg${i}"><option value="">Elige…</option>${MORF.map((m, k) => `<option value="${k}">${m}</option>`).join('')}</select></div>`).join('')}</div>
      <div class="foot"><button class="btn pri" id="chk2">Comprobar</button></div>`;
    }
    if (S.f === 2) body = `<div class="segs">${e.seg.map((s, i) => `<div class="sg ${S.lab[i] === s[1] ? 'ok' : 'ko'}"><b>${esc(s[0])}</b><small>${MORF[s[1]]}</small>${S.lab[i] === s[1] ? '' : `<del>${S.lab[i] == null ? 'sin responder' : MORF[S.lab[i]]}</del>`}</div>`).join('')}</div>
      <p class="q">3. Categoría gramatical y procedimiento de formación</p>
      <div class="fields"><div class="field"><label for="mcat">Categoría</label><select id="mcat"><option value="">Elige…</option>${['sustantivo', 'adjetivo', 'verbo', 'adverbio', 'pronombre', 'determinante', 'preposición', 'conjunción'].map(c => `<option>${c}</option>`).join('')}</select></div>
      <div class="field"><label for="mform">Formación</label><select id="mform"><option value="">Elige…</option>${FORM.map((c, k) => `<option value="${k}">${c}</option>`).join('')}</select></div></div>
      <div class="foot"><button class="btn pri" id="chk3">Comprobar y ver la solución</button></div>`;
    if (S.f === 3) {
      const pct = Math.round(100 * S.sc.filter(Boolean).length / S.sc.length);
      labDone(t, idx, pct);
      body = `<div class="fb ${pct >= 70 ? 'ok' : 'ko'}"><span class="score">${pct}%</span> · categoría ${S.cat === e.cat ? '✓' : `✗ (es <b>${e.cat}</b>)`} · formación ${S.form === e.form ? '✓' : `✗ (es <b>${FORM[e.form]}</b>)`}</div>
      <div class="sol"><h3>Solución modelo</h3><div class="segs">${e.seg.map(s => `<div class="sg"><b>${esc(s[0])}</b><small>${MORF[s[1]]}</small></div>`).join('')}</div><p>${e.exp}</p></div>
      <div class="foot"><button class="btn" id="rep">Repetir</button></div>`;
    }
    card.innerHTML = `<span class="src">${TIPOLAB.morf}${e.fuente ? ' · ' + esc(e.fuente) : ''}</span><div class="enun small">Palabra: <b class="lw">${esc(e.palabra)}</b>${e.ctx ? ` <span style="color:var(--mute)">(${e.ctx})</span>` : ''}</div>` + body;
  };
  card.onclick = ev => {
    const g = ev.target.closest('[data-g]'), id = ev.target.id;
    if (g) { const i = +g.dataset.g; S.cuts.has(i) ? S.cuts.delete(i) : S.cuts.add(i); draw(); return; }
    if (id === 'chk') { S.sc.push(ok.length === S.cuts.size && ok.every(x => S.cuts.has(x))); S.f = 1; draw(); return; }
    if (id === 'chk2') { e.seg.forEach((s, i) => { const v = $('#mg' + i).value; S.lab[i] = v === '' ? null : +v; S.sc.push(S.lab[i] === s[1]); }); S.f = 2; draw(); return; }
    if (id === 'chk3') { S.cat = $('#mcat').value; const f = $('#mform').value; S.form = f === '' ? null : +f; S.sc.push(S.cat === e.cat, S.form === e.form); S.f = 3; draw(); return; }
    if (id === 'rep') labMorf(t, idx);
  };
  draw(); card.scrollIntoView({ block: 'start', behavior: 'smooth' });
}

/* marcar en el texto: las palabras objetivo van entre llaves {palabra|explicación} */
function labMarca(t, idx) {
  const e = t.lab[idx], card = $('#lab' + idx);
  const T = []; e.texto.replace(/\{([^}|]+)(?:\|([^}]*))?\}([.,;:!?»)]*)|(\S+)/g, (m, a, x, p, w) => { T.push(a ? { w: a.trim() + (p || ''), b: a.trim().replace(/[.,;:]+$/, ''), ok: true, x } : { w }); });
  const S = { pick: new Set(), done: false };
  const draw = () => {
    const hit = T.filter((x, i) => x.ok && S.pick.has(i)).length, tot = T.filter(x => x.ok).length, bad = [...S.pick].filter(i => !T[i].ok).length;
    const pct = Math.max(0, Math.round(100 * (hit - bad) / tot));
    if (S.done) labDone(t, idx, pct);
    card.innerHTML = `<span class="src">${TIPOLAB.marca}${e.fuente ? ' · ' + esc(e.fuente) : ''}</span><p class="q">${e.q}</p>
      <div class="mtext">${T.map((x, i) => `<button class="tk ${S.done ? (x.ok ? (S.pick.has(i) ? 'hit' : 'miss') : S.pick.has(i) ? 'bad' : '') : S.pick.has(i) ? 'on' : ''}" data-t="${i}" ${S.done ? 'disabled' : ''}>${esc(x.w)}</button>`).join(' ')}</div>
      ${S.done ? `<div class="fb ${pct >= 70 ? 'ok' : 'ko'}"><span class="score">${hit}/${tot}</span> encontrados${bad ? ` · ${bad} marcados de más` : ''}. <span style="color:var(--mute)">Verde: bien · ámbar: te faltó · rojo: no era.</span></div>
        <div class="sol"><h3>Explicación</h3><ul>${T.filter(x => x.ok).map(x => `<li><b>${esc(x.b)}</b>${x.x ? ': ' + x.x : ''}</li>`).join('')}</ul>${e.nota ? `<div class="box clave">${e.nota}</div>` : ''}</div>
        <div class="foot"><button class="btn" id="rep">Repetir</button></div>` : `<div class="foot"><span style="margin-right:auto;color:var(--mute)">${S.pick.size} marcadas</span><button class="btn pri" id="chk">Comprobar</button></div>`}`;
  };
  card.onclick = ev => {
    const tk = ev.target.closest('[data-t]');
    if (tk && !S.done) { const i = +tk.dataset.t; S.pick.has(i) ? S.pick.delete(i) : S.pick.add(i); draw(); return; }
    if (ev.target.id === 'chk') { S.done = true; draw(); return; }
    if (ev.target.id === 'rep') labMarca(t, idx);
  };
  draw(); card.scrollIntoView({ block: 'start', behavior: 'smooth' });
}

/* --- motor 3: pregunta tipo PAU con corrección por IA --- */
let SAMPLE;
const getSample = () => SAMPLE ?? (SAMPLE = (window.claude?.use ? window.claude.use('sample').catch(() => null) : Promise.resolve(null)));
const words = s => (String(s).trim().match(/\S+/g) || []).length;
function pauView(t, b, k = 0) {
  LS.set('pauk:' + t.id, k);
  const ex = t.pau[k], key = `pau:${t.id}:${k}`, saved = LS.get(key, {});
  b.innerHTML = `<div class="card" style="max-width:900px">
    ${t.pau.length > 1 ? `<div class="seg">${t.pau.map((p, i) => `<button class="${i === k ? 'on' : ''}" data-px="${i}">${esc(p.corto)}</button>`).join('')}</div>` : ''}
    <span class="src">${esc(ex.fuente)}</span>
    ${ex.intro ? `<p style="color:var(--mute);margin:4px 0 0">${ex.intro}</p>` : ''}
    ${ex.doc ? `<div class="box doc" style="margin-top:14px">${ex.doc}</div>` : ''}
    ${ex.preguntas.map(q => `<div class="pq"><h4>${q.enun} <small style="color:var(--mute);font-weight:500">(${q.pts} p)</small></h4>
      ${q.doc ? `<div class="box doc">${q.doc}</div>` : ''}
      <textarea id="r-${q.id}" data-q="${q.id}" placeholder="Escribe tu respuesta como en el examen…" style="min-height:${q.alto || 160}px">${esc(saved[q.id] || '')}</textarea>
      <div class="wc" id="wc-${q.id}">${words(saved[q.id] || '')} palabras${q.pal ? ` · orientativo ${q.pal}` : ''}</div></div>`).join('')}
    <div class="foot"><button class="btn" id="pasar" style="margin-right:auto">Pasar a otro dispositivo</button><button class="btn" id="vercrit">Ver criterios oficiales</button><button class="btn pri" id="corr">Corregir con IA</button></div>
    <div id="crit"></div><div id="aiout"></div></div>`;
  b.querySelectorAll('[data-px]').forEach(x => x.onclick = () => pauView(t, b, +x.dataset.px));
  b.oninput = ev => { const q = ev.target.dataset.q; if (!q) return; const s = LS.get(key, {}); s[q] = ev.target.value; LS.set(key, s); LS.set('ts:' + key, Date.now()); const qq = ex.preguntas.find(p => p.id === q); document.getElementById('wc-' + q).textContent = `${words(ev.target.value)} palabras${qq.pal ? ` · orientativo ${qq.pal}` : ''}`; };
  $('#vercrit').onclick = () => { delete $('#crit').dataset.pasar; $('#crit').innerHTML = `<div class="ai"><h4>Criterios de corrección oficiales</h4>${ex.preguntas.map(q => `<p><b>${q.enun}</b><br>${esc(q.crit)}</p>`).join('')}<p><b>Ortografía y expresión:</b> ${esc(ex.orto)}</p></div>`; };
  $('#corr').onclick = () => corregir(t, ex, key);
  $('#pasar').onclick = () => { const c = $('#crit'); if (c.dataset.pasar) { c.innerHTML = ''; delete c.dataset.pasar; return; } c.dataset.pasar = 1; panelPasar(c, { v: 1, t: t.id, k, f: ex.fuente, r: LS.get(key, {}), ts: LS.get('ts:' + key, Date.now()) }, () => pauView(t, b, k)); };
}
/* combina el progreso de otro dispositivo sin perder lo de este: gana la respuesta escrita más tarde */
function combinar(todo) {
  const P = 'pau27:', raw = k => { try { return localStorage.getItem(P + k); } catch (e) { return null; } };
  const J = v => { try { return JSON.parse(v); } catch (e) { return null; } };
  const put = (k, v) => { try { localStorage.setItem(P + k, v); } catch (e) {} };
  const inc = {}; for (const [k, v] of Object.entries(todo)) if (k.startsWith(P) && typeof v === 'string' && J(v) !== null) inc[k.slice(P.length)] = v;
  let n = 0;
  for (const [k, v] of Object.entries(inc)) {
    const mio = raw(k);
    if (mio === v) continue;
    if (k.startsWith('pau:')) {
      const ti = +J(inc['ts:' + k] || '0') || 0, tm = +J(raw('ts:' + k) || '0') || 0;
      if (mio && Object.values(J(mio) || {}).some(x => String(x).trim()) && tm > ti) continue;
      put(k, v); if (inc['ts:' + k]) put('ts:' + k, inc['ts:' + k]); if (inc['corr:' + k]) put('corr:' + k, inc['corr:' + k]); n++;
    } else if (k.startsWith('ts:') || k.startsWith('corr:')) continue;
    else if (k.startsWith('p:')) {
      const a = J(mio) || {}, b = J(v) || {}; let cambia = false;
      for (const [f, x] of Object.entries(b)) { const y = a[f]; const z = typeof x === 'number' && typeof y === 'number' ? Math.max(x, y) : (y || x); if (z !== y) { a[f] = z; cambia = true; } }
      if (cambia) { put(k, JSON.stringify(a)); n++; }
    } else if (k.startsWith('nota:')) { if ((+J(v) || 0) > (+J(mio || '0') || 0)) { put(k, v); n++; } }
    else if (k.startsWith('bx:')) { if (J(v) === true && J(mio) !== true) { put(k, v); n++; } }
    else if (k === 'ultimo') { if ((J(v)?.ts || 0) > (J(mio || 'null')?.ts || 0)) put(k, v); }
    else if (mio == null) put(k, v);
  }
  return n;
}
/* respuestas abiertas escritas y aún sin corregir (o cambiadas después de corregir) */
function pendientes() {
  const out = [];
  let keys = []; try { keys = Object.keys(localStorage); } catch (e) {}
  for (const full of keys) {
    const m = /^pau27:pau:(.+):(\d+)$/.exec(full); if (!m) continue;
    const t = TEMAS.find(x => x.id === m[1]), k = +m[2]; if (!t || !t.pau || !t.pau[k]) continue;
    const key = `pau:${t.id}:${k}`, r = LS.get(key, {});
    if (!Object.values(r).some(x => String(x).trim())) continue;
    out.push({ t, k, key, ts: LS.get('ts:' + key, 0), corregida: LS.get('corr:' + key, null) === JSON.stringify(r) });
  }
  return out.sort((a, b) => b.ts - a.ts);
}
/* --- pasar respuestas entre dispositivos (sin servidor: código para copiar y pegar) --- */
const COD = 'PAU27·';
function panelPasar(el, dato, alCargar) {
  const todo = !dato;
  el.innerHTML = `<div class="ai"><h4>${todo ? 'Pasar todo tu progreso (todas las asignaturas)' : 'Pasar estas respuestas a otro dispositivo'}</h4>
    <p style="color:var(--mute)">Lo que escribes se guarda solo en este dispositivo. Para seguir en otro (por ejemplo, escribir en el iPad y corregir con IA en el móvil):</p>
    <ol style="color:var(--mute);margin-top:0"><li>Aquí, pulsa <b>Copiar código</b>.</li><li>Pásalo al otro dispositivo: pegándolo directamente si los dos usan el mismo ID de Apple, o enviándotelo por WhatsApp, AirDrop, Notas o correo.</li><li>${todo ? 'Allí, en <b>Inicio</b>, pulsa <b>Pasar el progreso entre iPad y móvil</b>, pega el código abajo y pulsa <b>Cargar</b>. Se suma a lo que ya hubiera allí: no se borra nada.' : 'Allí, abre esta misma pregunta (o cualquier pregunta tipo PAU), pulsa <b>Pasar a otro dispositivo</b>, pega el código abajo y pulsa <b>Cargar</b>. Para pasar varias respuestas a la vez, usa mejor <b>Pasar el progreso entre iPad y móvil</b> en Inicio.'}</li></ol>
    <div class="foot" style="justify-content:flex-start;margin-top:6px"><button class="btn pri" id="pz-copiar">Copiar código</button><span id="pz-ok" style="align-self:center;color:var(--mute)"></span></div>
    <textarea id="pz-out" readonly style="display:none;min-height:90px;font-size:13px"></textarea>
    <label for="pz-in" style="display:block;font-weight:600;margin:16px 0 6px">Pega aquí un código traído de otro dispositivo</label>
    <textarea id="pz-in" placeholder="PAU27·{…}" style="min-height:90px;font-size:13px"></textarea>
    <div class="foot" style="justify-content:flex-start"><button class="btn" id="pz-cargar">Cargar</button><span id="pz-msg" style="align-self:center"></span></div></div>`;
  const q = s => el.querySelector(s);
  q('#pz-copiar').onclick = async () => {
    const d = todo ? { v: 1, todo: Object.fromEntries(Object.keys(localStorage).filter(k => k.startsWith('pau27:')).map(k => [k, localStorage.getItem(k)])) } : dato;
    const code = COD + JSON.stringify(d), out = q('#pz-out');
    out.value = code; out.style.display = 'block';
    try { await navigator.clipboard.writeText(code); q('#pz-ok').textContent = 'Copiado. Ya puedes pegarlo en el otro dispositivo.'; }
    catch (e) { out.focus(); out.select(); q('#pz-ok').textContent = 'Selecciona el texto de abajo y cópialo (mantén pulsado → Copiar).'; }
  };
  q('#pz-cargar').onclick = () => {
    const msg = q('#pz-msg'), raw = q('#pz-in').value, i = raw.indexOf('{'), j = raw.lastIndexOf('}');
    let d; try { d = JSON.parse(raw.slice(i, j + 1)); } catch (e) { d = null; }
    const mal = m => { msg.className = 'fb ko'; msg.style.margin = 0; msg.textContent = m; };
    if (!d || i < 0) return mal('Ese texto no es un código válido. Cópialo entero, desde «PAU27·» hasta la última llave.');
    if (d.todo && typeof d.todo === 'object') {
      const n = combinar(d.todo);
      msg.className = 'fb ok'; msg.style.margin = 0; msg.textContent = n ? `Progreso combinado: ${n} respuestas o avances nuevos. Lo que ya tenías aquí se conserva.` : 'Ya tenías todo eso en este dispositivo.';
      if (alCargar) setTimeout(alCargar, 1400); return;
    }
    const tt = TEMAS.find(x => x.id === d.t);
    if (!tt || !tt.pau || !tt.pau[d.k] || !d.r || typeof d.r !== 'object') return mal('El código no corresponde a ninguna pregunta de la app.');
    const r = {}; for (const p of tt.pau[d.k].preguntas) if (typeof d.r[p.id] === 'string') r[p.id] = d.r[p.id];
    LS.set(`pau:${tt.id}:${d.k}`, r); LS.set(`ts:pau:${tt.id}:${d.k}`, +d.ts || Date.now()); LS.set('modo:' + tt.id, 'pau'); LS.set('pauk:' + tt.id, +d.k);
    if (dato && tt.id === dato.t && +d.k === dato.k) return alCargar();
    msg.className = 'fb ok'; msg.style.margin = 0;
    msg.innerHTML = `Respuestas cargadas en <a href="#${tt.id}-ejercicios">${esc(tt.titulo)} · ${esc(tt.pau[d.k].corto)}</a>.`;
  };
}
async function corregir(t, ex, key) {
  const out = $('#aiout'), resp = LS.get(key, {});
  if (!ex.preguntas.some(q => (resp[q.id] || '').trim())) { out.innerHTML = '<div class="fb ko">Escribe al menos una respuesta antes de corregir.</div>'; return; }
  const sample = await getSample();
  if (!sample) { out.innerHTML = '<div class="fb ko">La corrección con IA solo funciona al abrir la app en Claude. Mientras tanto, pulsa «Ver criterios oficiales» y autoevalúate.</div>'; return; }
  out.innerHTML = '<div class="ai"><h4>Corrigiendo…</h4><p style="color:var(--mute)">Leyendo tus respuestas con los criterios oficiales de la Conselleria.</p></div>';
  const prompt = `Eres corrector de la PAU de la Comunitat Valenciana, asignatura ${asig(t.asig).nombre}. Corrige las respuestas de un alumno de 2.º de Bachillerato aplicando ESTRICTAMENTE los criterios oficiales de corrección que se indican. Sé justo y exigente como un corrector real, pero explica en español, tuteando, de forma clara y constructiva.

EXAMEN: ${ex.fuente}${ex.doc ? `\nTEXTO DEL EXAMEN: ${ex.doc.replace(/<[^>]+>/g, ' ')}` : ''}
${ex.preguntas.map(q => `### Pregunta ${q.id} (máximo ${q.pts} puntos)
Enunciado: ${q.enun}${q.doc ? `\nFuente: ${q.doc.replace(/<[^>]+>/g, ' ')}` : ''}
Criterio oficial: ${q.crit}
Respuesta del alumno: """${(resp[q.id] || '').trim() || '(en blanco)'}"""`).join('\n\n')}

CRITERIO DE ORTOGRAFÍA Y EXPRESIÓN: ${ex.orto}
CONTEXTO DEL TEMA (apuntes): ${t.contexto || ''}

Devuelve SOLO un JSON con esta forma:
{"apartados":[{"id":"…","nota":número,"max":número,"bien":["…"],"mal":["…"],"mejora":["…"]}],
 "ortografia":{"faltas":[{"escrito":"…","correcto":"…","tipo":"tilde|ortografía|gramática|léxico|cohesión"}],"descuento":número,"explicacion":"…"},
 "total":número,"comentario":"…"}
Reglas: nota de cada apartado en múltiplos de 0,25 sin pasar del máximo; una pregunta en blanco vale 0; en "mal" señala errores de contenido concretos (fechas, personajes, conceptos) y lo que falta según el criterio; en "mejora", qué añadir o cómo redactarlo para la nota máxima; lista TODAS las faltas de ortografía con su forma correcta; "total" = suma de apartados − descuento, sin bajar de 0.`;
  try {
    const r = await sample.json(prompt, { modelTier: 'default' });
    out.innerHTML = informe(r, ex);
    LS.set('corr:' + key, JSON.stringify(resp)); const ap = LS.get('nota:' + key, 0); LS.set('nota:' + key, Math.max(ap, +r.total || 0)); setProg(t.id, 'ej', true);
  } catch (err) {
    out.innerHTML = `<div class="fb ko">${err?.code === 'rate_limited' ? 'Has llegado al límite de correcciones por ahora; prueba dentro de un rato.' : err?.code === 'not_granted' ? 'Para corregir con IA tienes que dar permiso cuando Claude lo pida.' : 'No se ha podido corregir. Inténtalo de nuevo.'}</div>`;
  }
}
function informe(r, ex) {
  const maxT = ex.preguntas.reduce((s, q) => s + q.pts, 0);
  const li = a => (a || []).map(x => `<li>${esc(x)}</li>`).join('');
  const o = r.ortografia || {};
  return `<div class="ai"><h4><span>Corrección</span><span class="score">${esc(String(r.total ?? '—').replace('.', ','))} <small style="font-size:15px;color:var(--mute)">/ ${maxT}</small></span></h4>
    <p>${esc(r.comentario || '')}</p>
    ${(r.apartados || []).map(a => `<div class="ap"><b>Pregunta ${esc(a.id)}</b> · <b>${esc(String(a.nota).replace('.', ','))}</b> / ${esc(String(a.max).replace('.', ','))}
      ${a.bien?.length ? `<div class="k" style="color:var(--ok)">Bien</div><ul>${li(a.bien)}</ul>` : ''}
      ${a.mal?.length ? `<div class="k" style="color:var(--ko)">Errores o lo que falta</div><ul>${li(a.mal)}</ul>` : ''}
      ${a.mejora?.length ? `<div class="k">Para la nota máxima</div><ul>${li(a.mejora)}</ul>` : ''}</div>`).join('')}
    <div class="ap"><b>Ortografía y expresión</b> · descuento −${esc(String(o.descuento ?? 0).replace('.', ','))}
      ${o.faltas?.length ? `<ul>${o.faltas.map(f => `<li><del>${esc(f.escrito)}</del> → <ins>${esc(f.correcto)}</ins> <small style="color:var(--mute)">(${esc(f.tipo)})</small></li>`).join('')}</ul>` : '<p>Sin faltas detectadas.</p>'}
      ${o.explicacion ? `<p style="color:var(--mute)">${esc(o.explicacion)}</p>` : ''}</div></div>`;
}

{ const bt = $('#copia'), out = $('#copiaout'); if (bt) bt.onclick = () => { if (out.innerHTML) { out.innerHTML = ''; return; } panelPasar(out, null); }; }
addEventListener('hashchange', route);
route();
}
