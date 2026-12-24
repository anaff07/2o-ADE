{
const $ = s => document.querySelector(s), app = $('#app'), KEY = 'bienestar-v1';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
/* ---------- Estado: solo en este dispositivo ---------- */
let S = { menu: 0, pers: 1, kcal: false, compra: {}, extra: [], plan: null, ini: null, check: [], toma: {}, sint: {}, propios: [], off: [], cuerpo: {}, fav: [], ent: {}, kg: {}, ses: [] };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
/* ---------- Fechas locales ---------- */
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const mk = s => { const [y, m, d] = s.split('-'); return new Date(y, m - 1, d, 12); };
const add = (s, n) => { const d = mk(s); d.setDate(d.getDate() + n); return iso(d); };
const hoy = () => iso(new Date()), dow = s => (mk(s).getDay() + 6) % 7;
const alta = i => i === 2 || i > 4;
const NOM = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'], COM = ['Desayuno', 'Comida', 'Merienda', 'Cena'];
let sel = hoy();
/* ---------- Piezas ---------- */
const num = n => String(Math.round(n * 10) / 10).replace('.', ',');
const cant = (k, q, corta) => {
  const g = B.ING[k]; if (g.u === 'x') return corta ? '1 bote o manojo' : 'al gusto';
  if (g.u === 'cda') return corta ? `${q} ml` : q < 5 ? `${q} ml` : q < 10 ? `${num(q / 5)} cdta (${q} ml)` : `${num(q / 10)} cda (${q} ml)`;
  if (g.u === 'ud') return `${num(q)} ud`;
  const u = g.u || 'g', p = g.g && q / g.g >= .4 ? (corta ? Math.ceil(q / g.g) : Math.round(q / g.g * 2) / 2) : 0;
  if (corta && q >= 1000) return `${num(q / 1000)} ${u === 'g' ? 'kg' : 'l'}` + (p ? ` (${p} ud)` : '');
  return `${num(q)} ${u}` + (p ? ` (${p === .5 ? '½' : num(p)} ud)` : '');
};
const pic = (r, c = 'pic') => `<img class="${c}" src="img/${r.id}.webp" alt="${esc(r.n)}" loading="lazy" width="512" height="512">`;
const hechos = r => `${r.min} min · ${r.c} g hidratos` + (S.kcal ? ` · ${r.kc} kcal` : ` · ${r.p} g proteína`);
const meal = (id, t) => { const r = B.R[id]; return `<a class="meal" href="#receta-${id}">${pic(r)}<span><small>${t}</small><b>${esc(r.n)}</b><small>${hechos(r)}</small></span></a>`; };
const head = (t, p, back) => `<header class="head">${back ? `<a class="back" href="#${back[0]}">‹ ${back[1]}</a>` : ''}<h1>${t}</h1>${p ? `<p>${p}</p>` : ''}</header>`;
/* Título en dos tonos: lo que va tras la preposición, en cursiva */
const titulo = n => { const i = n.search(/ (con|de|del|en|al|a la|y) /); return i < 0 ? esc(n) : `${esc(n.slice(0, i))} <i>${esc(n.slice(i + 1))}</i>`; };
const foto = k => `sec/${k}.webp`;
/* Portadas que ya llevan el título dibujado en la foto */
const C = window.CUBIERTAS || {}, port = (f, t) => C[f] ? `<header class="port ${f}"><img src="${foto(f)}" alt="" width="864" height="1080"><h1 class="vh">${t}</h1></header>` : cover(f, t);
const tile = (h, f, t, s, c = '') => C[f] ? `<a class="tile lisa ${c}" href="#${h}"><img src="${foto(f)}" alt="${t}" width="864" height="1080"></a>` : `<a class="tile ${c}" href="#${h}">${f ? `<img src="${foto(f)}" alt="" width="512" height="640">` : ''}<span class="t">${t}</span>${s ? `<span class="s">${s}</span>` : ''}</a>`;
/* Etiqueta entre corchetes de las portadas de deporte */
const corch = t => `<span class="corch">[ ${t} ]</span>`;
const sil = id => { const s = B.SIL[id], e = 1.12; return `<div class="sil" role="img" aria-label="Ilustración: ${B.EJ[id].n}">${s.f.map(([x, d], i) => `<figure style="width:${s.w * e}px"><svg viewBox="${x} ${2 - s.h} ${s.w} ${s.h}">${d}</svg>${s.f.length > 1 ? `<figcaption>${i + 1}</figcaption>` : ''}</figure>`).join('')}</div>`; };
const ejs = i => B.DEP[i].b.flatMap(b => b[3].map(e => e[0])), entHoy = i => (S.ent[hoy()] || {})[i] || {}, nEj = i => ejs(i).filter(k => entHoy(i)[k]).length;
const semana = () => { const l = add(hoy(), -dow(hoy())); return S.ses.filter(x => x[0] >= l && x[0] <= add(l, 6)); };
const cover = (f, t) => `<header class="cover"><img src="${foto(f)}" alt="" width="512" height="640"><h1>${t}</h1></header>`;
const tag = a => `<span class="tag ${a ? 'alta' : ''}">${a ? 'Alto en hidratos' : 'Bajo en hidratos'}</span>`;
const tabs = (l, cur) => `<div class="tabs">${l.map(([h, t]) => `<a href="#${h}"${h === cur ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</div>`;
const SUBS = [['suplementos', 'Guía'], ['registro', 'Registro']], DIE = [['recetas', 'Recetas'], ['menus', 'Menús'], ['compra', 'Compra'], ['dieta', 'Mi pauta'], ['alimentos', 'Alimentos']];
/* ---------- Suplementos ---------- */
const fase = d => { if (!S.plan || !S.ini) return null; const n = Math.round((mk(d) - mk(S.ini)) / 864e5) + 1; if (n < 1) return { n }; const f = B.PLANES[S.plan].fases.find(f => n <= f.hasta); return { n, f }; };
const tomas = d => { const f = fase(d); if (!f || !f.f) return []; return f.f.t.concat(S.propios.map((p, i) => ['propio' + p.id, p.n, p.d, p.m])).filter(t => !S.off.includes(t[0])).map(t => ({ id: t[0] + '-' + t[3], k: t[0], n: t[1], d: t[2], m: t[3] })); };
const hechas = d => { const t = tomas(d), h = S.toma[d] || {}; return [t.filter(x => h[x.id]).length, t.length]; };
/* ---------- Compra ---------- */
const lista = i => {
  const t = {}, m = B.MENUS[i], sum = (k, q) => t[k] = (t[k] || 0) + q * S.pers;
  m.d.forEach(d => { d.forEach(id => B.R[id].ing.forEach(x => sum(x.k, x.q))); B.POSTRE.forEach(x => sum(x.k, x.q)); });
  const cats = {};
  Object.entries(t).forEach(([k, q]) => { const g = B.ING[k], s = g.u === 'ud' ? 1 : q > 1000 ? 100 : q > 200 ? 50 : 10; (cats[g.cat] ||= []).push({ k, n: g.n, q: Math.ceil(q / s - 1e-9) * s }); });
  return ['Verdura', 'Fruta', 'Carne', 'Pescado', 'Lácteos y huevos', 'Semillas y frutos secos', 'Despensa', 'Especias y hierbas'].filter(c => cats[c]).map(c => [c, cats[c].sort((a, b) => a.n.localeCompare(b.n, 'es'))]);
};
let q = '', tipo = dow(hoy()), sec = '', antojo = 0;
/* ---------- Vistas ---------- */
const V = {
  inicio() {
    const i = dow(hoy()), a = alta(i), m = B.MENUS[S.menu], [h, t] = hechas(hoy());
    return `<header class="marca"><h1>Mi <i>bienestar</i></h1><small>${new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })}</small></header><div class="mos">
    ${tile('nutricion', 'nutricion', 'Nutrición', 'Recetas, menús y suplementos', 'ancho')}
    ${tile('hoy', '', NOM[i], (i > 4 ? 'Ideas para el fin de semana' : esc(B.R[m.d[i][1]].n)) + '<br><br>' + (a ? 'Día alto en hidratos' : 'Día bajo en hidratos'), 'papel')}
    ${tile('deporte', 'deporte', corch('Deporte'), '', 'medio')}
    ${tile('rutinas', 'rutinas', 'Rutinas', '', 'medio')}
    ${tile('registro', '', S.plan && t ? `${h} <i>de</i> ${t}` : 'Registro', S.plan && t ? 'Tomas de suplementos hechas hoy' : 'Marca tus suplementos y cómo te sientes', 'papel')}
    ${tile('recetas', 'recetas', 'Recetas', '', 'arriba')}${tile('compra', 'compra', 'Compra', '', '')}</div>`;
  },
  nutricion() {
    return `<header class="marca"><h1>Nutrición</h1></header><div class="mos">
    ${tile('recetas', 'recetas', 'Recetas', 'Bajas en FODMAP y normales', 'ancho')}
    ${tile('menus', 'menus', 'Menús', 'Seis semanas para rotar', 'arriba')}${tile('compra', 'compra', 'Compra', esc(B.MENUS[S.menu].n))}
    ${tile('suplementos', 'suplementos', 'Suplementos', 'Guía del tratamiento')}${tile('registro', '', 'Registro', 'Tomas, síntomas y comidas que te sientan mal', 'papel')}
    ${tile('dieta', '', 'Mi pauta', 'Las reglas de tu nutricionista y tus datos', 'papel')}${tile('alimentos', 'alimentos', 'Alimentos', 'Qué sí y qué no', 'arriba')}</div>`;
  },
  recetas() {
    const n = f => B.REC.filter(r => (r.s[0] === 'N') === f).length;
    return port('recetas', 'Recetas') + tabs(DIE, 'recetas') + `<div class="mos">${tile('fodmap', 'fodmap', 'Bajas en <i>FODMAP</i>', n(false) + ' recetas con la pauta de tu nutricionista', 'ancho')}${tile('normales', 'normales', 'Normales', n(true) + ' recetas sin restricción de FODMAP', 'ancho')}</div>`;
  },
  fodmap() { return V.listado(false); },
  normales() { return V.listado(true); },
  deporte() {
    const w = semana();
    return `<header class="cover dep"><img src="${foto('deporte')}" alt="" width="900" height="1140"><h1>${corch('Deporte')}</h1></header>
    <div class="pad"><h2>Tres días <i>por semana</i></h2><p>Unas dos horas cada uno, siempre en el mismo orden: calentamiento, abdomen, fuerza por parejas, pilates en esterilla, cardio y estiramientos.</p><p><b>${w.length ? `Esta semana llevas ${w.length} de 3.` : 'Esta semana aún no has entrenado.'}</b></p></div>
    <div class="mos">${B.DEP.map((x, i) => `<a class="tile medio ${i ? '' : 'ancho'}" href="#entreno-${i + 1}"><img src="${foto('dia' + (i + 1))}" alt="" width="900" height="1000"><span class="t">${corch(x.n)}</span><span class="s">${x.dia}${w.some(y => y[1] === i) ? ' · hecho' : ''}<br>${x.s}</span></a>`).join('')}
    ${tile('cuando', '', 'Cuándo <i>entrenar</i>', 'Mejor hora, ayunas y qué comer', 'papel')}<a class="tile medio" href="#cuando"><img src="${foto('cuando')}" alt="" width="900" height="857"></a>
    <a class="tile medio" href="#progreso"><img style="object-position:35% 100%" src="${foto('progreso')}" alt="" width="900" height="643"></a>${tile('progreso', '', 'Cómo <i>avanzar</i>', 'Qué peso coger y cómo medir tus resultados', 'papel')}</div>`;
  },
  entreno(n) {
    const i = n - 1, x = B.DEP[i]; if (!x) return V.deporte(); const col = (window.COLLAGE || [])[i], t = ejs(i).length, h = nEj(i), ya = S.ses.some(y => y[0] === hoy() && y[1] === i);
    return `<header class="cover dep baja ${col ? 'col c' + col.length + ' d' + n : ''}">${(col || ['dia' + n]).map(f => `<img src="${foto(f)}" alt="" width="900" height="1000">`).join('')}<h1>${corch(x.n)}</h1></header><div class="pad"><a class="back" href="#deporte" style="margin:8px 0 0">‹ Deporte</a><h2 style="margin-top:6px">${x.dia}</h2><p>${x.s}. En total, 1 h 55 min.</p></div>
    <div class="tabs">${x.b.map((b, j) => `<button data-ir="b${j}">${b[0]}</button>`).join('')}</div><div class="pad">
    ${x.b.map(([tt, m, nota, l, par], j) => `<h2 id="b${j}">${tt} <small>${m} min</small></h2>${nota ? `<p>${nota}</p>` : ''}${l.map(([k, r], q) => { const e = B.EJ[k]; return `${par && q % 2 === 0 ? `<div class="par"><h3>Pareja ${q / 2 + 1}</h3><p>${par[q / 2]}</p></div>` : ''}<article class="ej ${par && q % 2 === 0 ? 'une' : ''}">${sil(k)}<label class="chk"><input type="checkbox" id="ej-${k}" data-ej="${k}" data-dia="${i}" ${entHoy(i)[k] ? 'checked' : ''}><span><b>${par ? `<i>${'AB'[q % 2]}.</i> ` : ''}${e.n}</b><small>${e.m}</small></span><em>${r}</em></label>
      <details><summary>Cómo se hace</summary><ol class="como">${e.c.map(c => `<li>${c}</li>`).join('')}</ol><p><b>Evita:</b> ${e.o[0].toLowerCase() + e.o.slice(1)}</p>${e.kg ? `<label class="kg">Mi peso (para empezar: ${e.kg})<input id="kg-${k}" data-kg="${k}" value="${esc(S.kg[k] || '')}" placeholder="Anota el que uses"></label>` : ''}</details></article>`; }).join('')}`).join('')}
    <div class="bar" style="margin-top:40px"><i id="ebar" style="width:${h / t * 100}%"></i></div><p id="etx"><b>${h} de ${t}</b> ejercicios hechos hoy</p>
    <button data-fin="${i}" style="width:100%" class="${ya ? 'sec' : ''}">${ya ? 'Sesión guardada. Deshacer' : 'Terminar sesión'}</button></div>`;
  },
  cuando() {
    return head('Cuándo <i>entrenar</i>', 'La mejor hora es la que puedas repetir cada semana.', ['deporte', 'Deporte']) + `<div class="pad">
    <h2>La hora</h2><p>Si puedes elegir, entrena <b>por la tarde, entre las 17:00 y las 20:00</b>. Se suele tener algo más de fuerza que por la mañana y ya habrás hecho dos comidas. A largo plazo el músculo que ganas es el mismo a cualquier hora. Acaba al menos dos horas antes de acostarte.</p>
    <table><tr><th>Lunes</th><td>Día 1. Aprovecha los hidratos del domingo</td></tr><tr><th>Miércoles</th><td>Día 2, día alto en hidratos</td></tr><tr><th>Sábado</th><td>Día 3, día alto en hidratos</td></tr></table><p style="margin-top:12px">Si cambias los días, deja al menos uno de descanso entre sesiones y come más hidratos el día que entrenes.</p>
    <div class="box warn"><h3>¿En ayunas?</h3><p>No te lo recomiendo. Es verdad que durante esa hora quemas más grasa, pero el cuerpo lo compensa el resto del día: en los estudios, quienes entrenan en ayunas y quienes desayunan antes acaban perdiendo lo mismo.</p><p>Además, son dos horas con fuerza. Sin comer rindes menos, puedes marearte y llegas con un hambre que favorece los atracones.</p></div>
    <h2>Qué comer</h2><table><tr><th>2-3 h antes</th><td>Una comida normal con proteína e hidratos: arroz con pollo, patata con merluza</td></tr><tr><th>45-60 min antes</th><td>Si han pasado más de 3 horas: tortitas de arroz o maíz con crema de cacahuete, o yogur sin lactosa con arándanos</td></tr><tr><th>Durante</th><td>Medio litro de agua o algo más, a sorbos</td></tr><tr><th>Después</th><td>En las 2 horas siguientes, 25-30 g de proteína e hidratos. Vale tu cena</td></tr></table>
    <p style="margin-top:12px"><b>Si solo puedes entrenar temprano,</b> toma el snack 30-45 minutos antes y desayuna completo al terminar.</p>
    <h2>Come más los días de entreno</h2><p>Dos horas gastan bastante. El lunes, que es día bajo, añade el snack de antes y una ración de arroz o patata después. Comer de menos frena el músculo y dispara el hambre.</p>
    <h2>En los días de la regla</h2><p>Si estás cansada, quita una ronda de cada bloque y cambia el cardio por una caminata. No pierdes nada.</p>
    <div class="box warn"><h3>Para y consulta</h3><ul><li>Se te retrasa o desaparece la regla</li><li>Mareos, palpitaciones o dolor en el pecho</li><li>Cansancio que no se va, lesiones repetidas o mucho frío</li><li>Entrenas para compensar lo que has comido</li></ul></div>
    <p><small><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4242477/">Ayunas en mujeres jóvenes (2014)</a> · <a href="https://www.mdpi.com/2411-5142/2/4/43/html">Revisión sobre ayunas (2017)</a> · <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10198889/">Hora del día (2023)</a> · <a href="https://pubmed.ncbi.nlm.nih.gov/37752011/">Falta de energía en el deporte, COI (2023)</a></small></p></div>`;
  },
  progreso() {
    return `<header class="cover baja"><img src="${foto('risa')}" alt="" width="900" height="1000"><h1>Cómo <i>avanzar</i></h1></header><div class="pad"><a class="back" href="#deporte" style="margin:8px 0 0">‹ Deporte</a>
    <h2 style="margin-top:6px">Qué peso coger</h2><p>Poco peso y muchas repeticiones funciona, <b>siempre que las 2 o 3 últimas cuesten de verdad</b>. Si podrías hacer cinco más, es demasiado ligero y el músculo apenas cambia.</p><p>Cuando completes todas las repeticiones dos sesiones seguidas con buena técnica, sube 1 o 2 kg, o la siguiente placa.</p>
    <h2>¿Me pondré musculada?</h2><p>No por accidente. En mujeres el músculo crece despacio, y un cuerpo muy musculado exige años de entrenar y comer para eso. Lo que llamamos «tonificada» es justo esto: algo más de músculo y algo menos de grasa.</p>
    <h2>Las primeras semanas</h2><table><tr><th>Semanas 1-2</th><td>2 rondas de cada bloque y 15 min de cardio. Unos 85 minutos</td></tr><tr><th>Semanas 3-4</th><td>La sesión completa, con los pesos de inicio</td></tr><tr><th>Semanas 5-8</th><td>Sube peso poco a poco</td></tr><tr><th>Cada 8 semanas</th><td>Una semana suave, con la mitad de series</td></tr></table>
    <h2>Cómo medirlo</h2><p>La báscula engaña cuando ganas músculo y pierdes grasa a la vez. Mira mejor esto, una vez al mes:</p><div class="box"><ul><li>Los kilos que levantas en cada ejercicio</li><li>El contorno de cintura y cadera</li><li>Cómo te queda la misma ropa</li><li>Tu energía, tu sueño y que la regla siga regular</li></ul></div><p>Los primeros cambios se notan en la fuerza, a las 3 o 4 semanas. En el cuerpo, a partir de 8 o 12.</p>
    <p>Las fotos de esta sección están para animarte, no para compararte: cada cuerpo tiene su estructura.</p>
    <p><small><a href="https://pubmed.ncbi.nlm.nih.gov/28834797/">Poco peso frente a mucho peso (2017)</a></small></p></div>`;
  },
  rutinas() { return cover('rutinas', 'Rutinas') + '<div class="pad"><h2>En preparación</h2><p>Aquí irán tus rutinas de salud.</p></div>'; },
  hoy() {
    const i = dow(hoy()), m = B.MENUS[S.menu], a = alta(i), [h, t] = hechas(hoy()), lx = B.REC.filter(r => r.s === 'LX'), f = new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
    const finde = i > 4 ? ['HD', 'HC', 'LX', 'HN'].map((s, j) => { const l = B.REC.filter(r => r.s === s); return l[(mk(hoy()).getDate() * 3 + j) % l.length].id; }) : null;
    return head('Hoy', f[0].toUpperCase() + f.slice(1)) + `<div class="pad">
    <h2>Qué como hoy</h2><p>${tag(a)} <small>${finde ? 'Sugerencias para el fin de semana' : 'Menú ' + esc(m.n)}</small></p>
    ${(finde || m.d[i]).map((id, j) => meal(id, COM[j])).join('')}
    ${B.DEP.map((x, k) => x.d === i ? `<h2>Entreno de hoy</h2><div class="box"><h3>${x.n}</h3><p>${x.s}</p><a class="btn" href="#entreno-${k + 1}">${nEj(k) ? `Seguir: ${nEj(k)} de ${ejs(k).length}` : 'Empezar'}</a></div>` : '').join('')}
    <h2>Suplementos</h2>${S.plan ? `<div class="box"><h3>${t ? `${h} de ${t} tomas hechas` : fase(hoy()).n < 1 ? 'Tu plan aún no ha empezado' : 'Plan terminado'}</h3><div class="bar"><i style="width:${t ? h / t * 100 : 0}%"></i></div><a class="btn" href="#registro">Abrir registro</a></div>` : `<div class="box"><p>Aún no has elegido un plan.</p><a class="btn" href="#registro">Elegir plan</a></div>`}
    <h2>Tengo un antojo</h2><p>En los días antes de la regla el hambre sube de verdad. Come algo con calma, sin compensar después.</p>
    ${[0, 1, 2].map(j => meal(lx[(antojo * 3 + j + i * 2) % lx.length].id, 'Snack bajo en hidratos')).join('')}
    <p style="margin-top:14px"><button class="sec" data-a="antojo">Ver otras ideas</button></p></div>`;
  },
  suplementos() {
    return port('suplementos', 'Suplementos') + tabs(SUBS, 'suplementos') + `<div class="pad"><p style="margin-top:18px">Ronda herbal de 6 semanas para una recaída de sulfuro, y qué tomar después.</p>
    <h2>¿Mala digestión o recaída?</h2><div class="box"><ul><li><b>Una comida que sienta mal:</b> vuelve a la dieta base de 5 a 7 días y anota los síntomas. No hace falta ningún antimicrobiano.</li><li><b>Posible recaída:</b> los síntomas siguen tras esos días, sobre todo gas con olor a azufre. Llama a tu médico o nutricionista antes de empezar la ronda.</li></ul></div>
    <h2>Los cuatro elegidos</h2>${B.SUP.map(s => `<div class="box"><small>${s.rol}</small><h3>${s.n}</h3><p>${s.para}</p><table><tr><th>Semanas 1-2</th><td>${s.suave}</td></tr><tr><th>Semanas 3-6</th><td>${s.plena}</td></tr></table><p style="margin-top:12px"><b>Cuidado:</b> ${s.ojo}</p></div>`).join('')}
    <h2>Horario del día</h2>${B.PLANES.ronda.fases.map(f => `<h3>${f.n}, ${f.sem.toLowerCase()}</h3><table style="margin:8px 0 20px">${Object.keys(B.MOM).filter(m => f.t.some(t => t[3] === m)).map(m => `<tr><th>${B.MOM[m]}</th><td>${f.t.filter(t => t[3] === m).map(t => `${t[1]} ${t[2]}`).join('<br>')}</td></tr>`).join('')}</table>`).join('')}
    <div class="box warn"><h3>Para y consulta si aparece</h3><ul><li>Dolor de más de 2 horas, vómitos o fiebre</li><li>Mareo, temblor o sudor frío: puede ser una bajada de azúcar</li><li>Piel u ojos amarillos, orina oscura o erupción</li><li>Confusión, temblores o inestabilidad al caminar</li><li>Empeoramiento claro durante más de 3 días. No lo aguantes pensando que «están muriendo las bacterias»</li></ul></div>
    <h2>Los que he dejado fuera</h2>${B.FUERA.map(([n, t]) => `<p><b>${n}.</b> ${t}</p>`).join('')}
    <h2>Después de la ronda</h2><table><tr><th>Al terminar</th><td>L-glutamina, 5 g en agua fría en ayunas, 2-3 meses<br>Jengibre, 1-2 cápsulas antes de la comida principal<br>Kéfir sin lactosa a diario</td></tr><tr><th>Meses 1-3</th><td>Zinc carnosina o aloe vera, opcionales. Tus guías no dan dosis: pregúntala.</td></tr><tr><th>Probióticos</th><td>Una guía dice esperar 4 semanas y otra, 5-7 días. Que lo decida tu nutricionista.</td></tr><tr><th>Siempre</th><td>Jengibre, kéfir, 3-4 horas entre comidas y ejercicio diario</td></tr></table>
    <h2>Qué se sabe</h2><p>En un estudio de 2014, 17 de 37 personas (46 %) normalizaron la prueba de aliento con hierbas, frente al 34 % con rifaximina. Fue pequeño, no aleatorizado y no trataba el sulfuro en concreto. El 85 % que cita tu guía no sale de ahí. Esta página ordena tus documentos y no sustituye a tu médico.</p>
    <p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4030608">Estudio de 2014</a> · <a href="https://www.anses.fr/en/news/use-berberine-containing-plants-food-supplements">Avisos sobre la berberina (ANSES)</a> · <a href="https://cima.aemps.es/cima/dochtml/ft/58263/FT_58263.html">Ficha de Gastrodenol (AEMPS)</a></p></div>`;
  },
  registro() {
    let h = head('Registro', 'Marca cada toma. Si se te pasa una, sigue con la siguiente sin doblar dosis.') + tabs(SUBS, 'registro') + '<div class="pad">';
    if (!S.plan) return h + `<h2>Elige tu plan</h2>${['mant', 'post', 'ronda'].map(k => { const p = B.PLANES[k]; return `<div class="box ${k === 'ronda' ? 'warn' : ''}"><h3>${p.n}</h3><p>${p.d}</p>${k === 'ronda' ? '<p>Confirma los cinco puntos para poder empezar:</p>' + B.CHECK.map((c, i) => `<label class="chk"><input type="checkbox" id="ck${i}" data-ck="${i}" ${S.check.includes(i) ? 'checked' : ''}><span>${c}</span></label>`).join('') + '<br>' : ''}<button data-plan="${k}" id="pl-${k}" ${k === 'ronda' && S.check.length < 5 ? 'disabled' : ''}>Empezar hoy</button></div>`; }).join('')}</div>`;
    const f = fase(sel), t = tomas(sel), done = S.toma[sel] || {}, lun = add(sel, -dow(sel)), sin = S.sint[sel] || {}, fut = sel > hoy();
    const dias = Array.from({ length: 28 }, (_, i) => add(hoy(), i - 27)).filter(d => d >= S.ini).map(hechas).filter(x => x[1]), pct = dias.length ? Math.round(dias.reduce((a, x) => a + x[0], 0) / dias.reduce((a, x) => a + x[1], 0) * 100) : 0;
    h += `<div class="week">${NOM.map((n, i) => { const d = add(lun, i), [a, b] = hechas(d); return `<button data-dia="${d}" aria-pressed="${d === sel}" aria-label="${n} ${mk(d).getDate()}, ${a} de ${b}"><span>${n[0] === 'M' && i === 2 ? 'X' : n[0]}</span><b>${mk(d).getDate()}</b><i><s style="width:${b ? a / b * 100 : 0}%"></s></i></button>`; }).join('')}</div>
    <div class="row"><button class="sec" data-dia="${add(sel, -7)}">‹ Semana anterior</button><button class="sec" data-dia="${add(sel, 7)}">Semana siguiente ›</button></div>
    <h2>${B.PLANES[S.plan].n}${f.f ? ', día ' + f.n : ''}</h2>${f.f ? `<p>${f.f.n} · ${f.f.sem}</p>` : `<p>${f.n < 1 ? 'El plan todavía no había empezado este día.' : 'Has completado este plan. Habla con tu nutricionista sobre el siguiente paso.'}</p>`}
    <div class="track">${Object.keys(B.MOM).filter(m => t.some(x => x.m === m)).map(m => `<h3 style="margin-top:20px">${B.MOM[m]}</h3>${t.filter(x => x.m === m).map(x => `<label class="chk"><input type="checkbox" id="t-${x.id}" data-t="${x.id}" ${done[x.id] ? 'checked' : ''} ${fut ? 'disabled' : ''}><span>${esc(x.n)}</span><em>${esc(x.d)}</em></label>`).join('')}`).join('')}</div>
    <h2>Cómo te has sentido</h2><p><small>0 nada · 3 mucho</small></p>${B.SINT.map((s, i) => `<div class="lev"><span>${s}</span>${[0, 1, 2, 3].map(n => `<button data-s="${i}" data-n="${n}" aria-pressed="${sin[i] === n}" aria-label="${s}: ${n}" ${fut ? 'disabled' : ''}>${n}</button>`).join('')}</div>`).join('')}
    <label style="display:grid;gap:4px;margin-top:12px">Comida que me ha sentado mal<input id="nota" value="${esc(sin.nota || '')}" ${fut ? 'disabled' : ''}></label>
    <h2>Últimos 28 días</h2><p>Has hecho el ${pct} % de las tomas previstas.</p>${Object.entries(S.sint).filter(([, v]) => v.nota || [0, 1, 2, 3].some(i => v[i] > 1)).sort().reverse().slice(0, 8).map(([d, v]) => `<p><b>${mk(d).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}</b> ${esc([v.nota, B.SINT.filter((_, i) => v[i] > 1).join(', ')].filter(Boolean).join(' · '))}</p>`).join('') || '<p><small>Aquí verás los días con síntomas y las comidas que anotes.</small></p>'}
    <h2>Ajustar el plan</h2>${[...new Map((B.PLANES[S.plan].fases.flatMap(x => x.t)).map(x => [x[0], x[1]])), ...S.propios.map(p => ['propio' + p.id, p.n])].map(([k, n]) => `<label class="chk"><input type="checkbox" id="on-${k}" data-on="${k}" ${S.off.includes(k) ? '' : 'checked'}><span style="text-decoration:none;opacity:1">${esc(n)}</span></label>`).join('')}
    <h3 style="margin:20px 0 8px">Añadir otro suplemento</h3><div class="row"><input id="pn" placeholder="Nombre" aria-label="Nombre"><input id="pd" placeholder="Dosis" aria-label="Dosis"><select id="pm" aria-label="Momento">${Object.entries(B.MOM).map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select><button data-a="propio">Añadir</button></div>
    <p style="margin-top:20px"><label style="display:grid;gap:4px">Fecha de inicio<input type="date" id="ini" value="${S.ini}"></label></p><button class="link" data-a="cambiar">Cambiar de plan</button> <small>Tu historial se conserva.</small></div>`;
    return h;
  },
  dieta() {
    const c = S.cuerpo, n = k => parseFloat(String(c[k] || '').replace(',', '.')) || 0, p = n('peso'), al = n('altura'), ed = n('edad'), mg = n('magra'), ob = n('objetivo');
    let r = '';
    if (p && al && ed) {
      const imc = p / (al / 100) ** 2, man = (10 * p + 6.25 * al - 5 * ed - 161) * 1.55, gr = mg && ob ? (1 - mg / ob) * 100 : 0;
      r = `<div class="box"><ul><li><b>IMC ${num(imc)}.</b> El rango saludable adulto va de 18,5 a 25.</li><li><b>Proteína:</b> unos ${Math.round(p * 1.6)} g al día, repartidos entre las comidas.</li>${S.kcal ? `<li><b>Energía:</b> mantienes el peso con unas ${Math.round(man / 50) * 50} kcal si haces ejercicio casi a diario. No bajes de ${Math.round(man * .85 / 50) * 50} de media semanal.</li>` : ''}${mg ? `<li><b>Peso con un 20-25 % de grasa y tu músculo actual:</b> de ${num(mg / .8)} a ${num(mg / .75)} kg.</li>` : ''}</ul></div>`;
      if (ob && (ob / (al / 100) ** 2 < 18.5 || (gr && gr < 18))) r += `<div class="box warn"><h3>Revisa ese objetivo</h3><p>${gr ? `Pesar ${num(ob)} kg conservando tu músculo supondría un ${num(Math.max(gr, 0))} % de grasa. ` : ''}Por debajo del 18 % aproximadamente puedes perder la regla, hueso y energía. Para llegar tendrías que perder músculo, justo lo contrario de lo que buscas. Mejor mide el avance con fuerza, contorno y cómo te queda la ropa.</p></div>`;
    }
    return head('Mi pauta', 'Bajo en FODMAP y azufre, con ciclado de hidratos.') + tabs(DIE, 'dieta') + `<div class="pad">
    <h2>Tu semana</h2><div class="week">${NOM.map((x, i) => `<div class="${alta(i) ? 'a' : ''}">${i === 2 ? 'X' : x[0]}</div>`).join('')}</div><p>${tag(1)} miércoles, sábado y domingo. ${tag(0)} el resto. «Bajo» aquí son entre 30 y 55 g al día. Si entrenas fuerte, duermes mal o estás en los días previos a la regla, pasa ese día a alto.</p>
    <h2>Reglas de tu nutricionista</h2><div class="box"><ul><li>3 comidas, con unas 4 horas entre ellas. La merienda, solo si tienes hambre</li><li>1,7 litros de agua, mejor entre horas</li><li>Masticar bien y sin prisa</li><li>60 minutos de ejercicio casi todos los días</li><li>Una sola verdura limitada por comida</li><li>Huevo en días alternos</li><li>Carne roja y pescado azul, 2 veces por semana cada uno</li></ul></div>
    <h2>En la etiqueta</h2><div class="box"><ul><li>Sin gluten</li><li>Azúcar por debajo de 6 g por 100 g</li><li>Quesos: menos de 0,5 g de azúcar por 100 g</li><li>Ningún edulcorante acabado en «-ol»</li></ul></div>
    <div class="box warn"><h3>Si hay atracones</h3><p>Comer muy poco o saltarse comidas suele provocarlos. Si te pasa a menudo, prioriza comer suficiente y regular antes que perder peso, y cuéntaselo a tu médico o a una psicóloga. Las guías clínicas desaconsejan la dieta FODMAP estricta sin supervisión en ese caso, y se trata bien.</p></div>
    <h2>Mis datos</h2><p><small>Se guardan solo en este móvil.</small></p><div class="row">${[['peso', 'Peso (kg)'], ['altura', 'Altura (cm)'], ['edad', 'Edad'], ['magra', 'Masa magra (kg)'], ['objetivo', 'Peso objetivo (kg)']].map(([k, t]) => `<label>${t}<input id="c-${k}" data-c="${k}" inputmode="decimal" value="${esc(c[k] || '')}"></label>`).join('')}</div><p style="margin-top:14px"><button data-a="calc">Calcular</button></p>${r}
    <label class="chk"><input type="checkbox" id="kcal" data-a="kcal" ${S.kcal ? 'checked' : ''}><span style="text-decoration:none;opacity:1">Mostrar calorías en la app<small>Apagado por defecto: verás proteína e hidratos.</small></span></label></div>`;
  },
  listado(libre) {
    const a = alta(tipo), tp = a ? 'alta' : 'baja', secs = Object.entries(B.SEC).filter(([k, v]) => v[0] === tp && (k[0] === 'N') === libre), nq = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const ok = r => (!q || nq(r.n + ' ' + r.ing.map(x => B.ING[x.k].n).join(' ')).includes(nq(q))) && (sec !== 'fav' || S.fav.includes(r.id));
    const vis = secs.filter(([s]) => !sec || sec === 'fav' || s.slice(-1) === sec).map(([s, v]) => [v[1], B.REC.filter(r => r.s === s && ok(r))]).filter(x => x[1].length);
    return head(libre ? 'Recetas <i>normales</i>' : 'Bajas en <i>FODMAP</i>', libre ? 'Llevan gluten, lactosa, ajo, cebolla o legumbres. Si tienes síntomas o estás en la ronda, usa las bajas en FODMAP.' : 'Siguen la pauta de tu nutricionista.', ['recetas', 'Recetas']) + `<div class="pad"><div class="seg"><button data-tipo="0" class="${a ? 'sec' : ''}" aria-pressed="${!a}">Bajas en hidratos</button><button data-tipo="2" class="${a ? '' : 'sec'}" aria-pressed="${a}">Altas en hidratos</button></div><input id="q" type="search" placeholder="Busca una receta o un ingrediente" aria-label="Buscar" value="${esc(q)}"></div>
    <div class="tabs">${[['', 'Todas'], ['D', 'Desayunos dulces'], ['S', 'Desayunos salados'], ['C', 'Comidas'], ['N', 'Cenas'], ['X', 'Snacks'], ['fav', 'Favoritas']].filter(x => !(a && x[0] === 'X')).map(([k, t]) => `<button data-sec="${k}" aria-pressed="${sec === k}">${t}</button>`).join('')}</div>
    <div class="pad" id="res">${vis.map(([t, l]) => `<h2>${t} <small>${l.length}</small></h2><div class="grid">${l.map(r => `<a class="card" href="#receta-${r.id}">${pic(r)}<b>${esc(r.n)}</b><small>${hechos(r)}</small></a>`).join('')}</div>`).join('') || '<p style="margin-top:20px">No hay recetas con ese filtro.</p>'}</div>`;
  },
  receta(id) {
    const r = B.R[id]; if (!r) return V.recetas(); const [t, s] = B.SEC[r.s], libre = r.s[0] === 'N';
    const top = r.ing.filter(x => !['Especias y hierbas'].includes(B.ING[x.k].cat) && !['aove', 'caldo'].includes(x.k)).slice(0, 4).map(x => B.ING[x.k].n.replace(/ \(.*|,.*| sin .*| cocid.*| de bote.*| 100 %.*| de oveja.*| pelad.*/g, '').toLowerCase());
    const lleva = Object.entries({ G: 'gluten', L: 'lactosa', O: 'ajo, cebolla o puerro', P: 'legumbre', M: 'otros alimentos altos en FODMAP' }).filter(([f]) => r.ing.some(x => B.ING[x.k].f.includes(f))).map(x => x[1]);
    return `<div class="pad"><button class="link" data-a="volver" style="margin-top:calc(8px + env(safe-area-inset-top,0px));text-decoration:none">‹ Volver</button></div>
    <div class="poster"><small>${s} · ${t === 'alta' ? 'altas' : 'bajas'} en hidratos</small><h1>${titulo(r.n)}</h1>${pic(r, 'hero').replace('loading="lazy" ', '')}<p class="con">${esc(top.join(' · '))}</p>
    <div class="facts"><span><b>${r.min}</b>minutos</span><span><b>${r.p} g</b>proteína</span><span><b>${r.c} g</b>hidratos</span>${S.kcal ? `<span><b>${r.kc}</b>kcal</span>` : ''}</div></div>
    <div class="pad"><button class="sec" style="width:100%" data-fav="${id}" aria-pressed="${S.fav.includes(id)}">${S.fav.includes(id) ? 'Quitar de favoritas' : 'Guardar en favoritas'}</button>
    ${libre && lleva.length ? `<p style="margin:18px 0 0"><b>Contiene:</b> ${lleva.join('; ')}.</p>` : ''}
    <h2>Ingredientes <i>para una persona</i></h2><ul class="ings">${r.ing.map(x => `<li><span>${B.ING[x.k].n}</span><span>${cant(x.k, x.q)}</span></li>`).join('')}</ul>
    <h2>Preparación</h2><ol class="pasos">${r.pasos.map(p => `<li><span>${esc(p)}</span></li>`).join('')}</ol><p><small>Pesos en crudo. Valores aproximados. La imagen es orientativa.</small></p></div>`;
  },
  menus() {
    return head('Menús semanales', 'De lunes a viernes, con el miércoles alto en hidratos. Elige uno y rota cada semana.') + tabs(DIE, 'menus') + `<div class="pad">${B.MENUS.map(m => `<div class="box"><h3>${m.n}${S.menu === m.i ? ' <span class="tag alta">Esta semana</span>' : ''}</h3><p>${m.d.map(d => esc(B.R[d[1]].n)).slice(0, 3).join(', ')}…</p><div class="row"><a class="btn sec" href="#menu-${m.i + 1}">Ver menú</a>${S.menu === m.i ? '<a class="btn" href="#compra">Lista de la compra</a>' : `<button data-menu="${m.i}">Usar esta semana</button>`}</div></div>`).join('')}</div>`;
  },
  menu(n) {
    const m = B.MENUS[n - 1]; if (!m) return V.menus();
    return head(m.n, 'Una ración por plato.', ['menus', 'Menús']) + `<div class="pad"><p style="margin-top:16px">${S.menu === m.i ? '<a class="btn" href="#compra">Lista de la compra</a>' : `<button data-menu="${m.i}">Usar esta semana</button>`}</p>${m.d.map((d, i) => `<h2>${B.DIAS[i]} ${tag(alta(i))}</h2>${d.map((id, j) => meal(id, COM[j] + (j === 1 ? ' · y de postre, yogur sin lactosa con nueces' : ''))).join('')}`).join('')}</div>`;
  },
  compra() {
    const l = lista(S.menu), c = S.compra[S.menu] || {}, tot = l.reduce((a, x) => a + x[1].length, 0) + S.extra.length, h = l.reduce((a, x) => a + x[1].filter(y => c[y.k]).length, 0) + S.extra.filter(e => e.ok).length;
    return port('compra', 'Compra') + tabs(DIE, 'compra') + `<div class="pad"><p style="margin-top:18px">De lunes a viernes, sumando todas las recetas del menú.</p><div class="row" style="margin-top:12px"><label>Menú<select id="smenu">${B.MENUS.map(m => `<option value="${m.i}" ${m.i === S.menu ? 'selected' : ''}>${m.n}</option>`).join('')}</select></label><label>Personas<select id="spers">${[1, 2, 3, 4].map(n => `<option ${n === S.pers ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>
    <div class="bar"><i id="cbar" style="width:${h / tot * 100}%"></i></div><p id="ctx"><b>${h} de ${tot}</b> en el carro</p>
    ${l.map(([n, it]) => `<h2>${n}</h2>${it.map(x => `<label class="chk"><input type="checkbox" id="k-${x.k}" data-k="${x.k}" ${c[x.k] ? 'checked' : ''}><span>${x.n}${x.k === 'caldo' ? '<small>Hiérvelo con huesos de pollo, zanahoria, nabo y laurel</small>' : ''}</span><em>${cant(x.k, x.q, 1)}</em></label>`).join('')}`).join('')}
    <h2>Otras cosas</h2>${S.extra.map((e, i) => `<label class="chk"><input type="checkbox" id="e-${i}" data-e="${i}" ${e.ok ? 'checked' : ''}><span>${esc(e.n)}</span><button class="link" data-del="${i}" aria-label="Borrar ${esc(e.n)}">Borrar</button></label>`).join('')}
    <div class="row" style="margin:14px 0"><input id="en" placeholder="Añadir producto" aria-label="Añadir producto"><button data-a="extra">Añadir</button></div><button class="sec" data-a="limpiar">Desmarcar todo</button></div>`;
  },
  alimentos() {
    return head('Alimentos', 'La tabla de tu nutricionista, que manda sobre los demás documentos.') + tabs(DIE, 'alimentos') + `<div class="pad"><br>${B.ALI.map(([g, s, n, o], i) => `<details ${i ? '' : 'open'}><summary>${g}</summary><div class="si"><p><b>Sí.</b> ${s}.</p></div>${n ? `<div class="no"><p><b>No.</b> ${n}.</p></div>` : ''}${o ? `<p>${o}</p>` : ''}</details>`).join('')}</div>`;
  }
};
/* ---------- Navegación ---------- */
const NAV = [['inicio', 'Inicio'], ['hoy', 'Hoy'], ['nutricion', 'Nutrición'], ['deporte', 'Deporte'], ['rutinas', 'Rutinas']], GR = Object.fromEntries('suplementos registro recetas fodmap normales receta dieta alimentos menus menu compra'.split(' ').map(k => [k, 'nutricion']).concat(['entreno', 'cuando', 'progreso'].map(k => [k, 'deporte'])));
let prev = '';
const pinta = () => {
  const h = location.hash.slice(1) || 'inicio', m = h.match(/^(receta|menu|entreno)-(.+)$/), v = m ? m[1] : V[h] && h !== 'listado' ? h : 'inicio', y = scrollY;
  app.innerHTML = V[v](m && m[2]);
  $('#nav').innerHTML = NAV.map(([k, t]) => `<a href="#${k}" ${(GR[v] || v) === k ? 'aria-current="page"' : ''}>${t}</a>`).join('');
  scrollTo(0, h === prev ? y : 0); prev = h;
};
const pos = {}; let old = location.hash;
addEventListener('hashchange', () => { pos[old] = lastY; old = location.hash; if (!old.startsWith('#receta-')) q = /^#(fodmap|normales)$/.test(old) ? q : ''; pinta(); if (volviendo) scrollTo(0, pos[old] || 0); volviendo = false; });
let lastY = 0, volviendo = false; addEventListener('scroll', () => { if (location.hash === old) lastY = scrollY; }, { passive: true });
addEventListener('popstate', () => { volviendo = pos[location.hash] != null && old.startsWith('#receta-'); });
const re = () => { save(); pinta(); };
app.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.plan) { S.plan = d.plan; S.ini = sel = hoy(); re(); }
  else if (d.dia) { sel = d.dia; pinta(); }
  else if (d.s) { const o = S.sint[sel] ||= {}; if (o[d.s] === +d.n) delete o[d.s]; else o[d.s] = +d.n; re(); }
  else if (d.tipo) { tipo = +d.tipo; if (sec === 'X') sec = ''; pinta(); }
  else if (d.sec != null) { sec = d.sec; pinta(); }
  else if (d.menu) { S.menu = +d.menu; re(); }
  else if (d.fav) { S.fav = S.fav.includes(d.fav) ? S.fav.filter(x => x !== d.fav) : [...S.fav, d.fav]; re(); }
  else if (d.ir) document.getElementById(d.ir).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  else if (d.fin) { const i = +d.fin, ya = S.ses.findIndex(y => y[0] === hoy() && y[1] === i); if (ya < 0) S.ses.push([hoy(), i]); else S.ses.splice(ya, 1); re(); }
  else if (d.del) { e.preventDefault(); S.extra.splice(d.del, 1); re(); }
  else ({
    antojo() { antojo++; pinta(); }, volver() { history.length > 1 ? history.back() : location.hash = 'recetas'; },
    cambiar() { S.plan = null; S.check = []; re(); }, calc() { re(); },
    propio() { const n = $('#pn').value.trim(); if (n) { S.propios.push({ id: Date.now(), n, d: $('#pd').value.trim(), m: $('#pm').value }); re(); } },
    extra() { const n = $('#en').value.trim(); if (n) { S.extra.push({ n }); re(); } },
    limpiar() { S.compra[S.menu] = {}; S.extra.forEach(x => x.ok = false); re(); }
  })[d.a]?.();
});
app.addEventListener('change', e => {
  const t = e.target, d = t.dataset;
  if (d.ck) S.check = t.checked ? [...S.check, +d.ck] : S.check.filter(x => x !== +d.ck);
  else if (d.ej) { const i = +d.dia, o = (S.ent[hoy()] ||= {})[i] ||= {}; o[d.ej] = t.checked; save(); const h = nEj(i), n = ejs(i).length; $('#ebar').style.width = h / n * 100 + '%'; $('#etx').innerHTML = `<b>${h} de ${n}</b> ejercicios hechos hoy`; return; }
  else if (d.t) (S.toma[sel] ||= {})[d.t] = t.checked;
  else if (d.on) S.off = t.checked ? S.off.filter(x => x !== d.on) : [...S.off, d.on];
  else if (d.k) (S.compra[S.menu] ||= {})[d.k] = t.checked;
  else if (d.e) S.extra[d.e].ok = t.checked;
  else if (d.a === 'kcal') S.kcal = t.checked;
  else if (t.id === 'nota') { (S.sint[sel] ||= {}).nota = t.value.trim(); return save(); }
  else if (t.id === 'ini') { if (t.value) S.ini = t.value; }
  else if (t.id === 'smenu') S.menu = +t.value;
  else if (t.id === 'spers') S.pers = +t.value;
  else return;
  re(); if (t.id) document.getElementById(t.id)?.focus({ preventScroll: true });
});
app.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.c) { S.cuerpo[t.dataset.c] = t.value; save(); }
  if (t.dataset.kg) { S.kg[t.dataset.kg] = t.value; save(); }
  if (t.id === 'q') { q = t.value; const x = document.createElement('div'); x.innerHTML = V[location.hash.slice(1)](); $('#res').replaceWith(x.querySelector('#res')); }
});
app.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'en') app.querySelector('[data-a=extra]').click(); });
let dia = hoy(); document.addEventListener('visibilitychange', () => { if (!document.hidden && hoy() !== dia) { dia = sel = hoy(); pinta(); } });
pinta();
if (!window.claude && 'serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
