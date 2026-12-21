{
/* ---------- utilidades ---------- */
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ASIG = window.PAU_ASIG, EXA = window.PAU_EXAMENES, DOCS = window.PAU_DOCS, FECHAS = window.PAU_FECHAS;
const TEMAS = window.TEMAS;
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
  if (h === 'inicio') r = home();
  else {
    const a = asig(h.split('-')[0]);
    if (!a) r = home();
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
  const modo = LS.get('modo:' + t.id, 'test');
  b.innerHTML = `<div><div class="seg" role="tablist"><button id="m-test" class="${modo === 'test' ? 'on' : ''}">Test de teoría · ${t.test.length} preguntas</button><button id="m-pau" class="${modo === 'pau' ? 'on' : ''}">Tipo PAU · corrección con IA</button></div><div id="ejb"></div></div>`;
  $('#m-test').onclick = () => { LS.set('modo:' + t.id, 'test'); ejercicios(t, b); };
  $('#m-pau').onclick = () => { LS.set('modo:' + t.id, 'pau'); ejercicios(t, b); };
  if (modo === 'test') testView(t, $('#ejb')); else pauView(t, $('#ejb'));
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

/* --- motor 3: pregunta tipo PAU con corrección por IA --- */
let SAMPLE;
const getSample = () => SAMPLE ?? (SAMPLE = (window.claude?.use ? window.claude.use('sample').catch(() => null) : Promise.resolve(null)));
const words = s => (String(s).trim().match(/\S+/g) || []).length;
function pauView(t, b, k = 0) {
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
    <div class="foot"><button class="btn" id="vercrit">Ver criterios oficiales</button><button class="btn pri" id="corr">Corregir con IA</button></div>
    <div id="crit"></div><div id="aiout"></div></div>`;
  b.querySelectorAll('[data-px]').forEach(x => x.onclick = () => pauView(t, b, +x.dataset.px));
  b.oninput = ev => { const q = ev.target.dataset.q; if (!q) return; const s = LS.get(key, {}); s[q] = ev.target.value; LS.set(key, s); const qq = ex.preguntas.find(p => p.id === q); $('#wc-' + q).textContent = `${words(ev.target.value)} palabras${qq.pal ? ` · orientativo ${qq.pal}` : ''}`; };
  $('#vercrit').onclick = () => { $('#crit').innerHTML = `<div class="ai"><h4>Criterios de corrección oficiales</h4>${ex.preguntas.map(q => `<p><b>${q.enun}</b><br>${esc(q.crit)}</p>`).join('')}<p><b>Ortografía y expresión:</b> ${esc(ex.orto)}</p></div>`; };
  $('#corr').onclick = () => corregir(t, ex, key);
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
    const ap = LS.get('nota:' + key, 0); LS.set('nota:' + key, Math.max(ap, +r.total || 0)); setProg(t.id, 'ej', true);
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

addEventListener('hashchange', route);
route();
}
