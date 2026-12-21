/* Piezas visuales que usan los temas: retratos, fotos con créditos e iconos. Se carga antes que los temas. */
(() => {
const IMG = window.PAU_IMG || (window.PAU_IMG = {});
const hay = k => !!IMG[k];
const src = k => `img/${k}.jpg`;
const ini = n => n.split(/\s+/).filter(w => /^[A-ZÁÉÍÓÚÑ]/.test(w)).slice(0, 2).map(w => w[0]).join('');
const ph = (k, nombre) => hay(k) ? `<img src="${src(k)}" alt="${nombre}" loading="lazy" data-k="${k}">` : `<b aria-hidden="true">${ini(nombre)}</b>`;

/* Galería de personajes: [[clave, nombre, fechas, papel], …] */
window.personas = (arr, titulo = 'Personajes clave') => `<div class="gente" role="list" aria-label="${titulo}">${arr.map(([k, n, f, p]) => `<div class="per" role="listitem"><div class="ph">${ph(k, n)}</div><h4>${n}</h4><small>${f || ''}</small>${p ? `<p>${p}</p>` : ''}</div>`).join('')}</div>`;

/* Ficha de un personaje con texto o cita */
window.ficha = (k, nombre, fechas, texto, cita) => `<div class="duo"><div class="ph">${ph(k, nombre)}</div><div><h4>${nombre}</h4><small>${fechas || ''}</small>${texto ? `<p style="margin:6px 0 0">${texto}</p>` : ''}${cita ? `<blockquote>«${cita}»</blockquote>` : ''}</div></div>`;

/* Foto o cuadro con pie: clase '' (ancho), 'der', 'izq' o 'alta' */
window.foto = (k, pie, clase = '') => hay(k) ? `<figure class="foto ${clase}"><img src="${src(k)}" alt="${pie.replace(/<[^>]+>/g, '').replace(/"/g, '')}" loading="lazy" data-k="${k}"><figcaption>${pie}</figcaption></figure>` : '';

/* Mini caras para el esquema */
window.caras = arr => `<div class="faces">${arr.map(([k, n]) => `<span>${hay(k) ? `<img src="${src(k)}" alt="" loading="lazy" data-k="${k}">` : '<i></i>'}${n}</span>`).join('')}</div>`;

window.imgSrc = k => hay(k) ? src(k) : '';

/* Barra de etapas proporcional: [[nombre, fechas, peso, color], …] */
window.etapas = (arr, pie) => `<figure class="etapas"><div class="eb">${arr.map(([n, f, w, c]) => `<div style="flex:${w};background:${c}" title="${n} · ${f}"><b>${f}</b></div>`).join('')}</div>
  <div class="el">${arr.map(([n, f, w, c]) => `<span><i style="background:${c}"></i><b>${n}</b> ${f}</span>`).join('')}</div>${pie ? `<figcaption>${pie}</figcaption>` : ''}</figure>`;

/* Iconos monocromos por asignatura */
window.ICONOS = {
  mat: '<path d="M7 6h12M7 6l7 8-7 8h12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  fis: '<circle cx="13" cy="14" r="2.2" fill="currentColor"/><ellipse cx="13" cy="14" rx="10" ry="4" fill="none" stroke="currentColor" stroke-width="1.8"/><ellipse cx="13" cy="14" rx="10" ry="4" transform="rotate(60 13 14)" fill="none" stroke="currentColor" stroke-width="1.8"/><ellipse cx="13" cy="14" rx="10" ry="4" transform="rotate(-60 13 14)" fill="none" stroke="currentColor" stroke-width="1.8"/>',
  dib: '<path d="M13 4v3M13 7l-7 16M13 7l7 16M8.5 17h9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="13" cy="7" r="2" fill="currentColor"/>',
  cast: '<path d="M4 6h7a3 3 0 0 1 3 3v13a2.5 2.5 0 0 0-2.5-2.5H4zM24 6h-7a3 3 0 0 0-3 3v13a2.5 2.5 0 0 1 2.5-2.5H24z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  ing: '<path d="M4 6h14v10H9l-5 4zM12 19h7l4 3v-11h-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  hfil: '<path d="M4 7l9-4 9 4zM6 9h14M7 9v11M11 9v11M15 9v11M19 9v11M4 22h18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  hesp: '<path d="M5 23V11l2-2 2 2v-3h3v3l1-1 1 1V8h3v3l2-2 2 2v12zM11 23v-5a2 2 0 0 1 4 0v5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'
};
window.icono = (id, cls = '') => `<svg viewBox="0 0 26 26" class="${cls}" aria-hidden="true">${window.ICONOS[id] || ''}</svg>`;
})();
