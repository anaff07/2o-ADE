/* Dibujo Técnico II · Normalización (pregunta 4, obligatoria). */
(() => {
const R = String.raw;

const figVistas = R`<figure><svg viewBox="0 0 640 300" role="img" aria-label="Disposición de vistas en el sistema europeo">
  <g fill="rgba(70,110,180,.08)" stroke="var(--ink)" stroke-width="2.2">
    <path d="M60 140 h140 v-100 h-60 v50 h-80 z"/>
    <path d="M240 40 h80 v100 h-80 z"/>
    <path d="M60 180 h140 v80 h-140 z"/>
  </g>
  <line x1="140" y1="180" x2="140" y2="260" stroke="var(--ink)" stroke-width="2.2"/>
  <line x1="240" y1="90" x2="320" y2="90" stroke="var(--ink)" stroke-width="2.2"/><line x1="266" y1="40" x2="266" y2="140" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="6 4"/><line x1="294" y1="40" x2="294" y2="140" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="6 4"/><circle cx="170" cy="220" r="14" fill="none" stroke="var(--ink)" stroke-width="2.2"/><line x1="156" y1="40" x2="156" y2="140" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="6 4"/><line x1="184" y1="40" x2="184" y2="140" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="6 4"/><line x1="170" y1="30" x2="170" y2="150" stroke="var(--ok)" stroke-width="1" stroke-dasharray="12 3 2 3"/>
  <g font-family="Inter" font-size="13" fill="var(--c)"><text x="100" y="30">ALZADO</text><text x="244" y="30">PERFIL IZQ.</text><text x="104" y="282">PLANTA</text></g>
  <g stroke="var(--line)" stroke-dasharray="3 4"><line x1="200" y1="40" x2="240" y2="40"/><line x1="200" y1="140" x2="240" y2="140"/><line x1="60" y1="140" x2="60" y2="180"/><line x1="200" y1="140" x2="200" y2="180"/></g>
  <text x="380" y="60" font-family="Caveat" font-size="23" fill="var(--c)">Sistema europeo (1.er diedro)</text>
  <text x="380" y="92" font-family="Inter" font-size="13" fill="currentColor">planta DEBAJO del alzado</text>
  <text x="380" y="114" font-family="Inter" font-size="13" fill="currentColor">perfil izquierdo a la DERECHA</text>
  <text x="380" y="136" font-family="Inter" font-size="13" fill="currentColor">vistas alineadas: misma altura y anchura</text>
  <text x="380" y="176" font-family="Caveat" font-size="23" fill="var(--ko)">Aristas ocultas: discontinua</text>
  <text x="380" y="206" font-family="Caveat" font-size="23" fill="var(--ok)">Ejes y simetrías: trazo y punto</text>
</svg><figcaption>En la pregunta 4 de junio de 2026 se daban el perfil izquierdo y la planta y había que dibujar el alzado: se obtiene trasladando alturas desde el perfil y anchuras desde la planta.</figcaption></figure>`;

const figCota = R`<figure><svg viewBox="0 0 640 200" role="img" aria-label="Elementos de una cota">
  <rect x="80" y="80" width="240" height="80" fill="rgba(70,110,180,.08)" stroke="var(--ink)" stroke-width="2.5"/>
  <g stroke="var(--ink)" stroke-width="1"><line x1="80" y1="76" x2="80" y2="34"/><line x1="320" y1="76" x2="320" y2="34"/><line x1="80" y1="42" x2="320" y2="42"/></g>
  <path d="M80 42 l10 -3 v6 z M320 42 l-10 -3 v6 z" fill="var(--ink)"/>
  <text x="190" y="36" font-family="Inter" font-size="15" fill="currentColor">60</text>
  <text x="360" y="44" font-family="Inter" font-size="13" fill="var(--c)">línea de cota (fina, paralela)</text>
  <text x="360" y="72" font-family="Inter" font-size="13" fill="var(--ok)">líneas auxiliares (sobresalen 2 mm)</text>
  <text x="360" y="100" font-family="Inter" font-size="13" fill="var(--ko)">cifra encima, centrada, sin unidades</text>
  <text x="360" y="128" font-family="Inter" font-size="13" fill="currentColor">flechas: punta cerrada a 15°</text>
  <text x="360" y="160" font-family="Caveat" font-size="22" fill="var(--c)">Ø diámetro · R radio · □ cuadrado</text>
</svg><figcaption>Una cota tiene línea de cota, líneas auxiliares, extremos (flechas) y cifra. Las medidas van en milímetros y no se escribe la unidad.</figcaption></figure>`;

const T = {
  asig: 'dib', id: 'dib-normalizacion', titulo: 'Normalización: vistas, cortes y acotación',
  sub: 'Pregunta 4 · obligatoria · 2,5 puntos', marca: 'Ø',
  explica: R`
<p>La <b>pregunta 4</b> es <span class="mk">obligatoria</span>. El esquema habitual (junio de 2026): te dan dos vistas de una pieza y te piden <b>la tercera vista delineada</b> con aristas ocultas (0,8 p), <b>un croquis axonométrico a mano alzada</b> (0,9 p) y <b>acotar la pieza</b> según norma (0,8 p).</p>

<h2>1. Vistas</h2>
${figVistas}
<ul>
<li>Seis vistas posibles; con <b>alzado, planta y perfil</b> suele bastar. Elige como alzado la vista que más información da.</li>
<li><b>Sistema europeo</b> (UNE-EN ISO 5456-2, método de primer diedro): la planta va debajo del alzado y el perfil izquierdo a su derecha. En el sistema americano es al revés.</li>
<li>Correspondencia: alzado y planta comparten anchuras; alzado y perfil, alturas; planta y perfil, profundidades.</li>
</ul>

<h2>2. Líneas normalizadas</h2>
<div class="tbl"><table><thead><tr><th>Tipo</th><th>Uso</th></tr></thead><tbody>
<tr><td><b>Continua gruesa</b></td><td>contornos y aristas vistas</td></tr>
<tr><td><b>Continua fina</b></td><td>líneas de cota y auxiliares, rayado, aristas ficticias</td></tr>
<tr><td><b>Discontinua fina</b></td><td>aristas y contornos ocultos</td></tr>
<tr><td><b>Trazo y punto fina</b></td><td>ejes de simetría y de revolución, trayectorias</td></tr>
<tr><td><b>Trazo y punto, gruesa en extremos</b></td><td>indicación de planos de corte</td></tr>
</tbody></table></div>

<h2>3. Cortes y secciones</h2>
<ul>
<li>Un <b>corte</b> muestra el interior de la pieza: se elimina la parte situada entre el observador y el plano de corte. La superficie cortada se <b>raya a 45°</b> con línea fina.</li>
<li>Tipos: <b>total</b>, <b>semicorte</b> o medio corte (en piezas simétricas: media vista y medio corte), <b>quebrado</b> (planos paralelos), <b>parcial</b> (limitado por línea a mano alzada) y <b>girado</b>.</li>
<li><b>No se cortan</b> longitudinalmente los nervios, tornillos, ejes macizos, chavetas ni radios.</li>
<li>Una <b>sección</b> muestra solo la superficie cortada (puede ser abatida o desplazada).</li>
</ul>

<h2>4. Acotación (UNE 1039)</h2>
${figCota}
<ul>
<li>Cada medida se acota <u>una sola vez</u>, en la vista que mejor la muestre. <b>No se acotan aristas ocultas</b>.</li>
<li>Las líneas de cota no deben cruzarse con otras líneas, a ser posible. Las cotas pequeñas se ponen dentro y las grandes fuera.</li>
<li>Sistemas: <b>en serie</b>, <b>en paralelo</b> (desde una referencia), <b>combinada</b> y <b>por coordenadas</b>.</li>
<li>Símbolos: Ø diámetro, R radio, □ cuadrado, SØ esfera. Los <b>chaflanes</b> se acotan con la medida y el ángulo (2 × 45°).</li>
<li>Hay que dar las <b>cotas de dimensión</b> (tamaño) y las de <b>situación</b> (posición de taladros y elementos).</li>
</ul>

<h2>5. Escalas y croquis</h2>
<ul>
<li>Escala = dibujo : realidad. <b>Ampliación</b> 2:1, 5:1; <b>reducción</b> 1:2, 1:50, 1:500. La cota escrita siempre es la <u>medida real</u>.</li>
<li><b>Croquis</b>: dibujo a mano alzada, proporcionado, con todas las vistas y cotas necesarias. En el examen se pide en axonometría.</li>
<li>Formatos de papel serie A (A4 = 210 × 297 mm; cada formato es la mitad del anterior).</li>
</ul>
`,
  esquema: R`
<div class="row">
<div class="blk"><h4>Vistas</h4><ul><li>europeo: planta debajo, perfil izq. a la derecha</li><li>alturas, anchuras y profundidades alineadas</li></ul></div>
<div class="blk"><h4>Líneas</h4><ul><li>gruesa: visto · discontinua: oculto</li><li>trazo y punto: ejes</li><li>fina: cotas y rayado</li></ul></div>
</div>
<div class="row">
<div class="blk"><h4>Cortes</h4><ul><li>rayado a 45°</li><li>total, medio, quebrado, parcial</li><li>no se cortan nervios ni tornillos</li></ul></div>
<div class="blk"><h4>Acotación</h4><ul><li>una vez cada medida · no ocultas</li><li>Ø, R, □ · cifra real sin unidades</li></ul></div>
</div>`,
  pasos: [
    {
      fuente: 'Basado en PAU Junio 2026 · Pregunta 4',
      enun: R`Se dan el <b>perfil izquierdo</b> y la <b>planta</b> de una pieza simétrica a escala 1:1 con todas sus líneas ocultas. Se pide: representar el <b>alzado</b> delineado con sus aristas ocultas (0,8 p), un <b>croquis axonométrico</b> a mano alzada (0,9 p) y <b>acotar</b> completamente la pieza (0,8 p).`,
      pasos: [
        { q: 'En el sistema europeo, ¿dónde va el alzado respecto al perfil izquierdo?', o: ['A la izquierda del perfil', 'A la derecha del perfil', 'Debajo del perfil', 'Encima del perfil'], a: 0, e: 'El perfil izquierdo se dibuja a la derecha del alzado.' },
        { q: '¿De qué vista sacas las alturas del alzado?', o: ['Del perfil izquierdo', 'De la planta', 'De ninguna: se miden a ojo', 'Del croquis'], a: 0, e: 'Alzado y perfil comparten alturas; alzado y planta, anchuras.' },
        { q: 'Una arista que en el alzado queda detrás de una superficie se dibuja…', o: ['Con línea discontinua fina', 'Con línea continua gruesa', 'No se dibuja', 'Con trazo y punto'], a: 0, e: 'El enunciado pide expresamente las aristas ocultas.' },
        { q: '¿Cómo se marca el plano de simetría de la pieza?', o: ['Con un eje de trazo y punto fino', 'Con línea gruesa', 'Con rayado', 'No se marca'], a: 0, e: 'Los ejes de simetría deben aparecer en todas las vistas donde se vean.' },
        { q: 'Al acotar, ¿qué es incorrecto?', o: ['Acotar sobre aristas ocultas y repetir cotas', 'Acotar en la vista más clara', 'Poner Ø en los diámetros', 'Dar cotas de situación de los taladros'], a: 0, e: 'Cada cota una sola vez y siempre sobre aristas vistas.' }
      ],
      final: {
        q: 'Comprueba tus conocimientos de escalas:',
        campos: [
          { l: 'Un plano a 1:50 mide 84 mm. Medida real (m)', v: 4.2, tol: 0.01 },
          { l: 'Una arista de 35 mm a escala 2:1 mide en el papel (mm)', v: 70, tol: 0.1 },
          { l: '¿Qué número escribes en esa cota?', v: 35 }
        ]
      },
      sol: [
        figVistas,
        R`Alzado a la izquierda del perfil: alturas desde el perfil, anchuras desde la planta. Las aristas ocultas, en discontinua; el plano de simetría, con eje de trazo y punto.`,
        R`Croquis: caja envolvente en isométrico a mano alzada, restando volúmenes, con proporciones correctas.`,
        R`Acotación: cotas de dimensión y de situación, cada una una vez, sin acotar aristas ocultas. A escala 2:1 la arista mide 70 mm en el papel, pero la cifra que se escribe es <b>35</b> (medida real).`
      ],
      criterio: 'Alzado 0,8 p, croquis axonométrico 0,9 p, acotación según norma 0,8 p. La precisión y la limpieza pueden restar hasta un 10 %.'
    }
  ]
};
window.TEMAS.push(T);
})();
