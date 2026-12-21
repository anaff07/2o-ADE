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

/* Historia de la Filosofía: examen PAU 2025-2027 (comentario 4 p, concepto 2 p, redacción 4 p) con los criterios oficiales generales. */
window.pauFil = o => ({
  corto: o.corto, fuente: o.fuente,
  intro: o.intro || 'Formato oficial desde 2025: comentario de texto (4 p), un concepto (2 p) y una redacción con pregunta de actualidad (4 p).',
  doc: `${o.texto}<cite>${o.cita}</cite>`,
  orto: 'Los dos primeros errores ortográficos no se penalizan; si se repite la misma falta cuenta una vez; desde la tercera, −0,10 por falta. Por redacción, presentación, coherencia, cohesión, léxico y gramática se puede bajar hasta 0,5. Máximo total: 1 punto.',
  preguntas: [
    { id: '1.1', pts: 1, alto: 80, pal: '1 o 2 frases', enun: '1.1. Especifique el tema y/o problemática del texto',
      crit: `Hasta 1 punto: identificación del tema o asunto general del texto y, si es el caso, de la problemática o pregunta que plantea. Orientación: ${o.tema}` },
    { id: '1.2', pts: 1.5, alto: 150, pal: '100 palabras aprox.', enun: '1.2. Indique la tesis defendida y explique las ideas en las que se apoya en el texto y la relación que guardan entre ellas',
      crit: `Hasta 1,5 puntos: a) identificación explícita de la tesis o idea principal en relación con el tema o problema (hasta 0,5); b) identificación explícita y explicación clara de las ideas del texto y de su relación, evitando la mera repetición del texto (hasta 1). Orientación: ${o.tesis}` },
    { id: '1.3', pts: 1.5, alto: 220, pal: '200 palabras aprox.', enun: '1.3. Sitúe el tema o problemática del texto en su contexto histórico-filosófico y relaciónelo con otros autores/as y/o corrientes que se enfrenten al mismo problema',
      crit: `Hasta 1,5 puntos: a) contextualización histórico-filosófica, con las circunstancias sociales, políticas y/o culturales relevantes (hasta 0,5); b) relación con al menos otro autor/a o corriente del mismo periodo o de otro que aborde un problema semejante, mencionando sus ideas y analizando críticamente semejanzas y diferencias (hasta 1). Orientación: ${o.contexto}` },
    { id: '2', pts: 2, alto: 130, pal: '100 palabras aprox.', enun: `2. Defina UNO de estos conceptos teniendo en cuenta su época y/o autor/a de referencia: ${o.conceptos.map(c => c[0]).join(' · ')}`,
      crit: `Hasta 2 puntos: a) definición clara y concisa del concepto (hasta 1); b) ampliación con los conocimientos pertinentes de la época y/o autor/a de referencia (hasta 1). Orientación: ${o.conceptos.map(c => `${c[0]}: ${c[1]}`).join(' ')}` },
    { id: '3', pts: 3, alto: 380, pal: '600 palabras aprox.', enun: `3. Redacción: ${o.redaccion}`,
      crit: `Hasta 3 puntos: 1) estructura de introducción, desarrollo y conclusión, coherencia argumentativa y uso adecuado de la terminología (hasta 1); 2) desarrollo adecuado y completo del tema según el epígrafe de los saberes básicos (hasta 2). Orientación: ${o.redGuia}` },
    { id: '3.1', pts: 1, alto: 160, pal: '200 palabras aprox.', enun: `3.1. ${o.actual}`,
      crit: 'Hasta 1 punto, valorado globalmente: identificación fundamentada de la problemática en la actualidad, relación significativa con aspectos actuales (científicos, artísticos, históricos, éticos, políticos, filosóficos…) y profundidad del análisis.' }
  ]
});

/* Castellano: criterios oficiales comunes (curso 2025-2026, vigentes en 2027) */
window.CAST_ORTO = 'Criterio oficial: la nota global puede bajar hasta 2 puntos. La primera falta de ortografía no penaliza y la misma falta repetida cuenta una vez. A partir de la segunda: −0,10 por cada tilde y −0,20 por cada otra falta. Por errores de coherencia, cohesión, gramática o léxico, −0,2 cada uno, hasta un máximo de 1 punto (incluido en los 2).';
window.CAST_CRIT = {
  resumen: 'Criterio oficial (1 p): capacidad de síntesis con un texto coherente y cohesionado, de extensión adecuada y fiel al contenido. Se aconseja no superar el 25 % de la extensión del texto y redactar siempre en tercera persona.',
  idea: 'Criterio oficial (1 p): identificar correctamente la idea principal, respetando la extensión máxima indicada (dos líneas).',
  argu: 'Criterio oficial (2 p): texto expositivo-argumentativo en registro formal de 200-300 palabras. Rúbrica oficial, 0,5 p por dimensión: A) coherencia: exhaustividad y precisión en el desarrollo de la idea, sin desviaciones; B) calidad y eficacia argumentativa: claridad, orden, solidez y capacidad de captar al lector; C) adecuación: registro formal, tono y extensión requerida; D) cohesión: conectores y redes léxicas que relacionan las partes.',
  lengua: 'Criterio oficial: cada nivel (sintaxis, morfología, léxico o modalización) vale 1 punto y se responden 2 de las 3 preguntas (0,5 cada una). Se valora la respuesta correcta y, sobre todo, la justificación con criterios lingüísticos (pruebas de conmutación, concordancia, sustitución, etc.).',
  lit: 'Criterio oficial: se contestan 2 de las 3 preguntas (1,5 p cada una). Se valora la comprensión de la obra, el conocimiento de temas, personajes y estilo, su lugar en la producción del autor y su relación con movimientos literarios y el contexto. Respuestas breves dentro de la extensión indicada; cuentan también la redacción y el estilo.'
};
