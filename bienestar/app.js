{
const $ = s => document.querySelector(s), app = $('#app'), KEY = 'bienestar-v1';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
/* ---------- Estado: solo en este dispositivo ---------- */
let S = { menu: 0, pers: 1, kcal: false, compra: {}, extra: [], plan: null, ini: null, check: [], toma: {}, sint: {}, propios: [], off: [], cuerpo: {}, fav: [] };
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
const tag = a => `<span class="tag ${a ? 'alta' : ''}">${a ? 'Alto en hidratos' : 'Bajo en hidratos'}</span>`;
const tabs = (l, cur) => `<div class="tabs">${l.map(([h, t]) => `<a href="#${h}"${h === cur ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</div>`;
const SUBS = [['suplementos', 'Guía'], ['registro', 'Registro']], DIE = [['dieta', 'Mi pauta'], ['recetas', 'Recetas'], ['menus', 'Menús'], ['compra', 'Compra'], ['alimentos', 'Alimentos']];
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
  return ['Verdura', 'Fruta', 'Carne', 'Pescado', 'Lácteos SL y huevos', 'Semillas y frutos secos', 'Despensa', 'Especias y hierbas'].filter(c => cats[c]).map(c => [c, cats[c].sort((a, b) => a.n.localeCompare(b.n, 'es'))]);
};
let q = '', tipo = dow(hoy()), sec = '', antojo = 0;
/* ---------- Vistas ---------- */
const V = {
  hoy() {
    const i = dow(hoy()), m = B.MENUS[S.menu], a = alta(i), [h, t] = hechas(hoy()), lx = B.REC.filter(r => r.s === 'LX'), f = new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
    const finde = i > 4 ? ['HD', 'HC', 'LX', 'HN'].map((s, j) => { const l = B.REC.filter(r => r.s === s); return l[(mk(hoy()).getDate() * 3 + j) % l.length].id; }) : null;
    return head('Hoy', f[0].toUpperCase() + f.slice(1)) + `<div class="pad">
    <h2>Qué como hoy</h2><p>${tag(a)} <small>${finde ? 'Sugerencias para el fin de semana' : 'Menú ' + esc(m.n)}</small></p>
    ${(finde || m.d[i]).map((id, j) => meal(id, COM[j])).join('')}
    <h2>Suplementos</h2>${S.plan ? `<div class="box"><h3>${t ? `${h} de ${t} tomas hechas` : fase(hoy()).n < 1 ? 'Tu plan aún no ha empezado' : 'Plan terminado'}</h3><div class="bar"><i style="width:${t ? h / t * 100 : 0}%"></i></div><a class="btn" href="#registro">Abrir registro</a></div>` : `<div class="box"><p>Aún no has elegido un plan.</p><a class="btn" href="#registro">Elegir plan</a></div>`}
    <h2>Tengo un antojo</h2><p>En los días antes de la regla el hambre sube de verdad. Come algo con calma, sin compensar después.</p>
    ${[0, 1, 2].map(j => meal(lx[(antojo * 3 + j + i * 2) % lx.length].id, 'Snack bajo en hidratos')).join('')}
    <p style="margin-top:14px"><button class="sec" data-a="antojo">Ver otras ideas</button></p>
    <h2>Próximamente</h2><div class="pron"><div class="box"><h3>Deporte</h3><small>Apartado 2</small></div><div class="box"><h3>Rutinas</h3><small>Apartado 3</small></div></div></div>`;
  },
  suplementos() {
    return head('Suplementos', 'Ronda herbal de 6 semanas para una recaída de sulfuro, y qué tomar después.') + tabs(SUBS, 'suplementos') + `<div class="pad">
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
    <h2>Tu semana</h2><div class="week">${NOM.map((x, i) => `<div style="border-radius:14px;padding:10px 0;text-align:center;font-weight:700;${alta(i) ? 'background:var(--acc);color:#2a1200' : 'background:var(--soft)'}">${i === 2 ? 'X' : x[0]}</div>`).join('')}</div><p>${tag(1)} miércoles, sábado y domingo. ${tag(0)} el resto. «Bajo» aquí son entre 30 y 55 g al día. Si entrenas fuerte, duermes mal o estás en los días previos a la regla, pasa ese día a alto.</p>
    <h2>Reglas de tu nutricionista</h2><div class="box"><ul><li>3 comidas, con unas 4 horas entre ellas. La merienda, solo si tienes hambre</li><li>1,7 litros de agua, mejor entre horas</li><li>Masticar bien y sin prisa</li><li>60 minutos de ejercicio casi todos los días</li><li>Una sola verdura limitada por comida</li><li>Huevo en días alternos</li><li>Carne roja y pescado azul, 2 veces por semana cada uno</li></ul></div>
    <h2>En la etiqueta</h2><div class="box"><ul><li>Sin gluten</li><li>Azúcar por debajo de 6 g por 100 g</li><li>Quesos: menos de 0,5 g de azúcar por 100 g</li><li>Ningún edulcorante acabado en «-ol»</li></ul></div>
    <div class="box warn"><h3>Si hay atracones</h3><p>Comer muy poco o saltarse comidas suele provocarlos. Si te pasa a menudo, prioriza comer suficiente y regular antes que perder peso, y cuéntaselo a tu médico o a una psicóloga. Las guías clínicas desaconsejan la dieta FODMAP estricta sin supervisión en ese caso, y se trata bien.</p></div>
    <h2>Mis datos</h2><p><small>Se guardan solo en este móvil.</small></p><div class="row">${[['peso', 'Peso (kg)'], ['altura', 'Altura (cm)'], ['edad', 'Edad'], ['magra', 'Masa magra (kg)'], ['objetivo', 'Peso objetivo (kg)']].map(([k, t]) => `<label>${t}<input id="c-${k}" data-c="${k}" inputmode="decimal" value="${esc(c[k] || '')}"></label>`).join('')}</div><p style="margin-top:14px"><button data-a="calc">Calcular</button></p>${r}
    <label class="chk"><input type="checkbox" id="kcal" data-a="kcal" ${S.kcal ? 'checked' : ''}><span style="text-decoration:none;opacity:1">Mostrar calorías en la app<small>Apagado por defecto: verás proteína e hidratos.</small></span></label></div>`;
  },
  recetas() {
    const a = alta(tipo), tp = a ? 'alta' : 'baja', secs = Object.entries(B.SEC).filter(([, v]) => v[0] === tp), nq = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const ok = r => (!q || nq(r.n + ' ' + r.ing.map(x => B.ING[x.k].n).join(' ')).includes(nq(q))) && (sec !== 'fav' || S.fav.includes(r.id));
    const vis = secs.filter(([s]) => !sec || sec === 'fav' || s.slice(1) === sec).map(([s, v]) => [v[1], B.REC.filter(r => r.s === s && ok(r))]).filter(x => x[1].length);
    return head('Recetas', '170 recetas para una ración.') + tabs(DIE, 'recetas') + `<div class="pad"><div class="row" style="margin:12px 0"><button data-tipo="0" class="${a ? 'sec' : ''}" aria-pressed="${!a}">Bajas en hidratos</button><button data-tipo="2" class="${a ? '' : 'sec'}" aria-pressed="${a}">Altas en hidratos</button></div><input id="q" type="search" placeholder="Busca una receta o un ingrediente" aria-label="Buscar" value="${esc(q)}"></div>
    <div class="tabs">${[['', 'Todas'], ['D', 'Dulces'], ['S', 'Salados'], ['C', 'Comidas'], ['N', 'Cenas'], ['X', 'Antojos'], ['fav', 'Favoritas']].filter(x => !(a && x[0] === 'X')).map(([k, t]) => `<button data-sec="${k}" aria-pressed="${sec === k}">${t}</button>`).join('')}</div>
    <div class="pad" id="res">${vis.map(([t, l]) => `<h2>${t} <small>${l.length}</small></h2><div class="grid">${l.map(r => `<a class="card" href="#receta-${r.id}">${pic(r)}<b>${esc(r.n)}</b><small>${hechos(r)}</small></a>`).join('')}</div>`).join('') || '<p style="margin-top:20px">No hay recetas con ese filtro.</p>'}</div>`;
  },
  receta(id) {
    const r = B.R[id]; if (!r) return V.recetas(); const [t, s] = B.SEC[r.s];
    return `${pic(r, 'hero').replace('loading="lazy" ', '')}<div class="pad"><p style="margin:10px 0 0"><button class="link" data-a="volver">‹ Volver</button></p><h1>${esc(r.n)}</h1><p style="margin:10px 0">${tag(t === 'alta')} <small>${s}</small></p>
    <div class="facts"><span>${r.min} min</span><span>${r.p} g proteína</span><span>${r.c} g hidratos</span>${S.kcal ? `<span>${r.kc} kcal</span>` : ''}</div>
    <button class="sec" data-fav="${id}" aria-pressed="${S.fav.includes(id)}">${S.fav.includes(id) ? 'Quitar de favoritas' : 'Guardar en favoritas'}</button>
    <h2>Ingredientes para 1 persona</h2><ul class="ings">${r.ing.map(x => `<li><span>${B.ING[x.k].n}</span><span>${cant(x.k, x.q)}</span></li>`).join('')}</ul>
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
    return head('Lista de la compra', 'Lunes a viernes, sumando todas las recetas del menú.') + tabs(DIE, 'compra') + `<div class="pad"><div class="row" style="margin-top:12px"><label>Menú<select id="smenu">${B.MENUS.map(m => `<option value="${m.i}" ${m.i === S.menu ? 'selected' : ''}>${m.n}</option>`).join('')}</select></label><label>Personas<select id="spers">${[1, 2, 3, 4].map(n => `<option ${n === S.pers ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>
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
const ICO = { hoy: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', suplementos: 'M8 3h8v4H8zM6 7h12v14H6zM9 14h6M12 11v6', recetas: 'M6 3v8M3 3v5a3 3 0 006 0V3M6 11v10M17 3c-3 1-4 5-4 9h4v9V3z', menus: 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4', compra: 'M3 4h3l2 11h10l2-8H7M9 20h.01M17 20h.01' };
const NAV = [['hoy', 'Hoy'], ['suplementos', 'Suplem.'], ['recetas', 'Recetas'], ['menus', 'Menús'], ['compra', 'Compra']], GR = { registro: 'suplementos', receta: 'recetas', dieta: 'recetas', alimentos: 'recetas', menu: 'menus' };
let prev = '';
const pinta = () => {
  const h = location.hash.slice(1) || 'hoy', m = h.match(/^(receta|menu)-(.+)$/), v = m ? m[1] : V[h] ? h : 'hoy', y = scrollY;
  app.innerHTML = V[v](m && m[2]);
  $('#nav').innerHTML = NAV.map(([k, t]) => `<a href="#${k}" ${(GR[v] || v) === k ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[k]}"/></svg>${t}</a>`).join('');
  scrollTo(0, h === prev ? y : 0); prev = h;
};
const pos = {}; let old = location.hash;
addEventListener('hashchange', () => { pos[old] = lastY; old = location.hash; if (!old.startsWith('#receta-')) q = old === '#recetas' ? q : ''; pinta(); if (volviendo) scrollTo(0, pos[old] || 0); volviendo = false; });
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
  if (t.id === 'q') { q = t.value; const x = document.createElement('div'); x.innerHTML = V.recetas(); $('#res').replaceWith(x.querySelector('#res')); }
});
app.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'en') app.querySelector('[data-a=extra]').click(); });
let dia = hoy(); document.addEventListener('visibilitychange', () => { if (!document.hidden && hoy() !== dia) { dia = sel = hoy(); pinta(); } });
pinta();
if (!window.claude && 'serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
