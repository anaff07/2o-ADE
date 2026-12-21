/* Física · Física relativista, cuántica y nuclear (bloque 4). */
(() => {
const R = String.raw;

const figDesint = R`<figure><svg viewBox="0 0 640 220" role="img" aria-label="Curva de desintegración radiactiva">
  <line x1="60" y1="180" x2="600" y2="180" stroke="var(--ink)" stroke-width="1.5"/><line x1="60" y1="180" x2="60" y2="20" stroke="var(--ink)" stroke-width="1.5"/>
  <path d="M60 30 C 150 100, 220 135, 300 152 S 480 175, 600 178" fill="none" stroke="var(--c)" stroke-width="3"/>
  <line x1="60" y1="105" x2="160" y2="105" stroke="var(--ok)" stroke-dasharray="4 3"/><line x1="160" y1="105" x2="160" y2="180" stroke="var(--ok)" stroke-dasharray="4 3"/>
  <text x="140" y="198" font-family="Inter" font-size="12" fill="var(--ok)">T½</text><text x="20" y="110" font-family="Inter" font-size="12" fill="var(--ok)">N₀/2</text><text x="28" y="34" font-family="Inter" font-size="12" fill="currentColor">N₀</text>
  <line x1="60" y1="142" x2="260" y2="142" stroke="var(--ko)" stroke-dasharray="4 3"/><line x1="260" y1="142" x2="260" y2="180" stroke="var(--ko)" stroke-dasharray="4 3"/>
  <text x="246" y="198" font-family="Inter" font-size="12" fill="var(--ko)">2T½</text><text x="20" y="146" font-family="Inter" font-size="12" fill="var(--ko)">N₀/4</text>
  <text x="330" y="70" font-family="Caveat" font-size="24" fill="var(--c)">N = N₀ e^(−λt)</text>
  <text x="330" y="100" font-family="Inter" font-size="14" fill="currentColor">T½ = ln2 / λ   ·   A = λN</text>
</svg><figcaption>Cada periodo de semidesintegración, el número de núcleos (y la actividad) se reduce a la mitad.</figcaption></figure>`;

const T = {
  asig: 'fis', id: 'fis-moderna', titulo: 'Física relativista, cuántica y nuclear',
  sub: 'Bloque 4 · 2 puntos', marca: 'hν',
  explica: R`
<h2>1. Relatividad especial</h2>
<ul>
<li><b>Postulados de Einstein</b> (1905): las leyes de la física son iguales en todos los sistemas inerciales; la velocidad de la luz en el vacío es la misma para todos los observadores.</li>
<li>Factor de Lorentz: $\gamma=\dfrac{1}{\sqrt{1-v^2/c^2}}\ge1$.</li>
<li><b>Dilatación del tiempo</b>: $\Delta t=\gamma\,\Delta t_0$ ($\Delta t_0$ = tiempo propio, medido en reposo respecto al fenómeno).</li>
<li><b>Contracción de la longitud</b>: $L=L_0/\gamma$.</li>
<li><b>Energía</b>: $E=\gamma mc^2$; en reposo $E_0=mc^2$; cinética $E_c=(\gamma-1)mc^2$.</li>
</ul>
<div class="box">Ejemplo clásico: los <b>muones</b> creados en la alta atmósfera llegan al suelo porque, para nosotros, su vida media está dilatada.</div>

<h2>2. Física cuántica</h2>
<ul>
<li><b>Planck</b> (radiación del cuerpo negro): la energía se intercambia en cuantos $E=hf$, $h=6{,}63\cdot10^{-34}$ J·s.</li>
<li><b>Efecto fotoeléctrico</b> (Einstein): $\boxed{hf=W_0+E_{c,max}}$, $W_0=hf_0=\dfrac{hc}{\lambda_0}$. Por debajo de la frecuencia umbral no se emiten electrones, por intensa que sea la luz. Más intensidad = más electrones, no más energía.</li>
<li>Potencial de frenado: $eV_f=E_{c,max}$.</li>
<li><b>De Broglie</b>: toda partícula tiene asociada una onda $\lambda=\dfrac{h}{p}=\dfrac{h}{mv}$ (dualidad onda–corpúsculo).</li>
<li><b>Heisenberg</b>: $\Delta x\,\Delta p\ge\dfrac{h}{4\pi}$: no se pueden conocer a la vez con precisión posición y momento.</li>
</ul>

<h2>3. Física nuclear</h2>
${figDesint}
<ul>
<li><b>Radiactividad</b>: α (núcleo de He, poco penetrante), β⁻ (electrón: un neutrón se convierte en protón), γ (fotón de alta energía).</li>
<li><b>Ley de desintegración</b>: $N=N_0e^{-\lambda t}$, $A=\lambda N$ (Bq), $T_{1/2}=\dfrac{\ln2}{\lambda}$, vida media $\tau=1/\lambda$.</li>
<li><b>Defecto de masa y energía de enlace</b>: $\Delta m=Zm_p+(A-Z)m_n-m_{núcleo}$, $E_e=\Delta m\,c^2$. Los núcleos más estables (máxima energía de enlace por nucleón) están cerca del <u>hierro</u>.</li>
<li><b>Fisión</b> (núcleos pesados se rompen: centrales nucleares) y <b>fusión</b> (núcleos ligeros se unen: estrellas, ITER).</li>
<li>Aplicaciones médicas: el tecnecio-99m en diagnóstico, radioterapia, PET.</li>
</ul>
<div class="box ojo">1 eV $=1{,}6\cdot10^{-19}$ J; 1 u $=1{,}66\cdot10^{-27}$ kg ≈ 931,5 MeV/c². Pasa siempre a unidades SI.</div>
`,
  esquema: R`
<div class="row">
<div class="blk"><h4>Relatividad</h4><ul><li>$\gamma=1/\sqrt{1-v^2/c^2}$</li><li>$\Delta t=\gamma\Delta t_0$ · $L=L_0/\gamma$</li><li>$E=\gamma mc^2$ · $E_c=(\gamma-1)mc^2$</li></ul></div>
<div class="blk"><h4>Cuántica</h4><ul><li>$hf=W_0+E_c$</li><li>$\lambda=h/mv$ · $\Delta x\Delta p\ge h/4\pi$</li></ul></div>
</div>
<div class="blk"><h4>Nuclear</h4><div class="chips"><span class="chip">$N=N_0e^{-\lambda t}$</span><span class="chip">$A=\lambda N$</span><span class="chip">$T_{1/2}=\ln2/\lambda$</span><span class="chip">$E=\Delta m\,c^2$</span><span class="chip">fisión / fusión</span></div></div>`,
  pasos: [
    {
      fuente: 'Bloque 4 · Nuclear (estilo PAU)',
      enun: R`El tecnecio-99m, usado en diagnóstico médico, tiene un periodo de semidesintegración de 6 h. Cinco horas después de preparar una dosis, su actividad es de 400 MBq.<br>a) Calcula la constante de desintegración y la actividad inicial. b) Calcula el número de núcleos iniciales y la masa inicial de tecnecio.<br><small>Datos: masa atómica del $^{99}$Tc = 99 u; $N_A=6{,}022\cdot10^{23}$.</small>`,
      pasos: [
        { q: 'La constante de desintegración es…', o: ['$\\lambda=\\dfrac{\\ln2}{T_{1/2}}=3{,}21\\cdot10^{-5}\\ \\text{s}^{-1}$', '$\\lambda=T_{1/2}\\ln2$', '$\\lambda=1/T_{1/2}$', '$\\lambda=0{,}5$ h⁻¹'], a: 0, e: '$T_{1/2}=6\\cdot3600=21\\,600$ s.' },
        { q: 'Para la actividad inicial usamos…', o: ['$A=A_0e^{-\\lambda t}\\Rightarrow A_0=Ae^{\\lambda t}$', '$A_0=A/2$', '$A_0=A-\\lambda t$', '$A_0=\\lambda A$'], a: 0, e: 'La actividad sigue la misma ley exponencial que $N$.' },
        { q: 'El número de núcleos iniciales sale de…', o: ['$N_0=A_0/\\lambda$', '$N_0=\\lambda A_0$', '$N_0=A_0T_{1/2}$', '$N_0=A_0N_A$'], a: 0, e: '$A=\\lambda N$, con $A$ en Bq y $\\lambda$ en s⁻¹.' }
      ],
      final: {
        q: 'Escribe tus resultados:',
        campos: [
          { l: '$A_0$ (MBq)', v: 713, tol: 3, show: '≈ 713 MBq' },
          { l: '$N_0$ (×10¹³)', v: 2.22, tol: 0.03, show: '≈ 2,22·10¹³ núcleos' },
          { l: 'Masa (×10⁻⁹ g)', v: 3.65, tol: 0.05, show: '≈ 3,65·10⁻⁹ g' }
        ]
      },
      sol: [
        R`a) $\lambda=\dfrac{\ln2}{21\,600}=\boxed{3{,}21\cdot10^{-5}\ \text{s}^{-1}}$. $A_0=A\,e^{\lambda t}=400\,e^{3{,}21\cdot10^{-5}\cdot18\,000}=\boxed{713\ \text{MBq}}$.`,
        R`b) $N_0=\dfrac{A_0}{\lambda}=\dfrac{7{,}13\cdot10^8}{3{,}21\cdot10^{-5}}\approx\boxed{2{,}22\cdot10^{13}}$ núcleos.`,
        R`$m=\dfrac{N_0}{N_A}\cdot99=\dfrac{2{,}22\cdot10^{13}}{6{,}022\cdot10^{23}}\cdot99\approx\boxed{3{,}65\cdot10^{-9}\ \text{g}}$.`
      ],
      criterio: 'Planteamiento con la ley de desintegración, unidades coherentes (segundos) y resultados.'
    },
    {
      fuente: 'Bloque 4 · Relatividad (estilo PAU)',
      enun: R`Un mesón de masa en reposo $m_0c^2=139{,}6$ MeV se mueve a $v=0{,}95c$. Su vida media en reposo es $2{,}6\cdot10^{-8}$ s.<br>a) Calcula su vida media medida en el laboratorio. b) Calcula su energía total y su energía cinética en MeV.`,
      pasos: [
        { q: 'El factor de Lorentz vale…', o: ['$\\gamma=1/\\sqrt{1-0{,}95^2}=3{,}20$', '$\\gamma=0{,}31$', '$\\gamma=1{,}05$', '$\\gamma=0{,}95$'], a: 0, e: '$1-0{,}9025=0{,}0975$; $\\sqrt{0{,}0975}=0{,}312$.' },
        { q: 'En el laboratorio, la vida media…', o: ['se dilata: $\\tau=\\gamma\\tau_0$', 'se contrae: $\\tau=\\tau_0/\\gamma$', 'no cambia', 'es cero'], a: 0, e: 'El tiempo propio es el del sistema en reposo del mesón.' },
        { q: 'La energía cinética relativista es…', o: ['$E_c=(\\gamma-1)m_0c^2$', '$E_c=\\tfrac12m_0v^2$', '$E_c=\\gamma m_0c^2$', '$E_c=m_0c^2$'], a: 0, e: 'Energía total menos energía en reposo.' }
      ],
      final: {
        q: 'Escribe tus resultados:',
        campos: [
          { l: 'Vida media en el laboratorio (×10⁻⁸ s)', v: 8.33, tol: 0.05 },
          { l: 'Energía total (MeV)', v: 447, tol: 2 },
          { l: 'Energía cinética (MeV)', v: 307.5, tol: 2 }
        ]
      },
      sol: [
        R`a) $\gamma=\dfrac{1}{\sqrt{1-0{,}95^2}}=3{,}20$; $\tau=\gamma\tau_0=3{,}20\cdot2{,}6\cdot10^{-8}\approx\boxed{8{,}33\cdot10^{-8}\ \text{s}}$.`,
        R`b) $E=\gamma m_0c^2=3{,}20\cdot139{,}6\approx\boxed{447\ \text{MeV}}$; $E_c=E-m_0c^2\approx\boxed{307{,}5\ \text{MeV}}$.`
      ],
      criterio: 'Uso correcto del factor de Lorentz e identificación del tiempo propio; energías con unidades.'
    },
    {
      fuente: 'Bloque 4 · Efecto fotoeléctrico (estilo PAU)',
      enun: R`La longitud de onda umbral de un metal es 790 nm. Se ilumina con luz de 320 nm.<br>a) Calcula el trabajo de extracción (en J y eV) y la frecuencia umbral. b) Calcula la energía cinética máxima de los electrones emitidos.<br><small>Datos: $h=6{,}63\cdot10^{-34}$ J·s; $c=3\cdot10^8$ m/s; $e=1{,}6\cdot10^{-19}$ C.</small>`,
      pasos: [
        { q: 'El trabajo de extracción es…', o: ['$W_0=\\dfrac{hc}{\\lambda_0}$', '$W_0=h\\lambda_0$', '$W_0=\\dfrac{hc}{\\lambda}$', '$W_0=\\dfrac{h}{\\lambda_0}$'], a: 0, e: 'Energía del fotón de longitud de onda umbral.' },
        { q: 'La energía cinética máxima es…', o: ['$E_c=\\dfrac{hc}{\\lambda}-W_0$', '$E_c=W_0-\\dfrac{hc}{\\lambda}$', '$E_c=\\dfrac{hc}{\\lambda}$', '$E_c=h(\\lambda-\\lambda_0)$'], a: 0, e: 'Ecuación de Einstein del efecto fotoeléctrico.' }
      ],
      final: {
        q: 'Escribe tus resultados:',
        campos: [
          { l: '$W_0$ (eV)', v: 1.57, tol: 0.02 },
          { l: 'Frecuencia umbral (×10¹⁴ Hz)', v: 3.80, tol: 0.02 },
          { l: '$E_c$ máxima (eV)', v: 2.31, tol: 0.03 }
        ]
      },
      sol: [
        R`a) $W_0=\dfrac{hc}{\lambda_0}=\dfrac{6{,}63\cdot10^{-34}\cdot3\cdot10^8}{790\cdot10^{-9}}=2{,}52\cdot10^{-19}\ \text{J}=\boxed{1{,}57\ \text{eV}}$. $f_0=c/\lambda_0=\boxed{3{,}80\cdot10^{14}\ \text{Hz}}$.`,
        R`b) $E_{fotón}=\dfrac{hc}{320\cdot10^{-9}}=6{,}22\cdot10^{-19}$ J; $E_c=6{,}22\cdot10^{-19}-2{,}52\cdot10^{-19}=3{,}70\cdot10^{-19}\ \text{J}=\boxed{2{,}31\ \text{eV}}$.`
      ],
      criterio: 'Ecuación de Einstein y conversión de unidades (nm → m, J ↔ eV).'
    }
  ]
};
window.TEMAS.push(T);
})();
