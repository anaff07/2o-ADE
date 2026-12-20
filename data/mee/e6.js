(() => {
const { C, REJ, NOREJ, PV, ALFA, POB, CONF } = MEE;
MEE.temas.push({
n: 6, id: 'e6', listo: true, tex: 'glitter', tol: 0.01,
titulo: 'Inferencia sobre proporciones',
sub: 'Proporción muestral p̂, IC para p (Wald y más cuatro), tamaño de muestra, contraste z para p, comparación de dos proporciones y prop.test() · H6 · Lab 5 · guía de R, apartado 7',

explicacion: [
{ t: '1. La proporción muestral', html: `
<p>Variable <b>categórica</b> (sí/no) → el parámetro es la proporción <b>p</b> de la población; el estadístico es <b>p̂ = x/n</b> (x = número de éxitos).</p>
<p style="font-family:var(--mono)">E(p̂) = p &nbsp;·&nbsp; sd(p̂) = √(p(1 − p)/n) &nbsp;·&nbsp; con n grande, p̂ ≈ Normal</p>
<p>En R (guía 7): ${C('x = sum(q$handedness=="left", na.rm=TRUE)')} y ${C('n = sum(!is.na(q$handedness))')}.</p>` },
{ t: '2. Intervalo de confianza para p', html: `
<p style="font-family:var(--mono)"><b>p̂ ± z* · √(p̂(1 − p̂)/n)</b> &nbsp;(Wald, usa p̂ porque no hay H₀)</p>
<p><b>Condición</b>: al menos 15 éxitos y 15 fracasos (n·p̂ ≥ 15 y n(1 − p̂) ≥ 15), MAS y población ≥ 20·n.</p>
<p><b>Método “más cuatro”</b>: suma 2 éxitos y 2 fracasos: p̃ = (x + 2)/(n + 4) y IC = p̃ ± z*√(p̃(1 − p̃)/(n + 4)). Funciona bien incluso con muestras pequeñas (n ≥ 10, confianza ≥ 90 %).</p>
<p>R: ${C('prop.test(x, n, conf.level=0.95)$conf.int')} (usa el método de Wilson con corrección de continuidad, por eso difiere un poco de la fórmula a mano).</p>
<h4>Tamaño de muestra</h4>
<p style="font-family:var(--mono)"><b>n = (z*/m)² · p*(1 − p*)</b> &nbsp;· sin información previa p* = 0,5 (caso más desfavorable) → n = (z*/(2m))²</p>
<p>Ejemplo (ejercicio 5): m = 0,015, 95 %, p* = 0,2 → 2.732; sin información → 4.269.</p>` },
{ t: '3. Contraste para una proporción', html: `
<p>H₀: p = p₀. Bajo H₀ el error estándar usa <b>p₀</b> (no p̂):</p>
<p style="font-family:var(--mono)"><b>z = (p̂ − p₀)/√(p₀(1 − p₀)/n)</b> &nbsp;· condición: n·p₀ ≥ 10 y n(1 − p₀) ≥ 10</p>
<p>R (guía, p. 38): ${C('prop.test(x, n, p, alt)')}. Devuelve <b>X-squared</b> (≈ z²) y el P-valor. Ejemplo: ${C('prop.test(x, n, p= 0.1, alt="greater")')} → X² = 0,238, P = 0,6871: no hay evidencia de que más del 10 % de los estudiantes de la UPV sean zurdos.</p>
<p>Lab 5: x = 7.931 de n = 9.009 aceptan relaciones LGTBQ+ → z = 8,07; ${C('prop.test(x, n, p=0.85, alt="greater")')} → X² = 64,81, P ≈ 0: más del 85 % de <b>toda</b> la población española las acepta.</p>` },
{ t: '4. Comparar dos proporciones', html: `
<p>Una variable categórica en <b>dos grupos independientes</b>.</p>
<ul><li><b>IC</b> (sin H₀): (p̂₁ − p̂₂) ± z*√(p̂₁(1 − p̂₁)/n₁ + p̂₂(1 − p̂₂)/n₂).</li>
<li><b>Contraste</b> H₀: p₁ = p₂ → proporción <b>combinada</b> p̂ = (x₁ + x₂)/(n₁ + n₂) y z = (p̂₁ − p̂₂)/√(p̂(1 − p̂)(1/n₁ + 1/n₂)).</li></ul>
<p>R (guía, p. 39): ${C('prop.test(x=c(xmales,xfemales), n=c(nmales, nfemales), alt="two.sided")')} → X² = 4,9955, P = 0,0254: la proporción de religiosos difiere entre hombres y mujeres. IC: ${C('prop.test(x=c(xmales, xfemales), n=c(nmales, nfemales), conf.level=.95)$conf.int')} → [−0,265 ; −0,015].</p>
<p>Si el IC de p₁ − p₂ <b>no contiene el 0</b>, la diferencia es significativa (bilateral al α correspondiente).</p>` },
{ t: '5. Significación estadística y práctica', html: `
<p>Con muestras enormes, diferencias minúsculas salen significativas: en el Lab 5, hombres 87,1 % frente a mujeres 89,0 % → P = 0,006, pero la diferencia es de unos 2 puntos. El IC dice <b>cuánto</b>: [−0,033 ; −0,005].</p>
<p>Con 420.019 usuarios de móvil (ejercicio 7) se usa α = 0,005: un falso positivo (error de tipo I) sobre cáncer tendría consecuencias graves.</p>` },
],

esquema: {
intro: `<p>Datos sí/no → proporciones. Una proporción frente a un valor, o dos grupos entre sí. La clave: <b>en el IC se usa p̂; en el contraste, p₀ (o la combinada)</b>.</p>`,
registros: ['IC para p', 'Tamaño de muestra', 'Contraste z para p', 'Dos proporciones'],
casos: [
{ k: 'A', t: 'Una proporción',
  mapa: `<div class="chain"><span class="nd">x, n</span><span class="ar">p̂ = x/n</span><span class="nd">IC: p̂ ± z*√(p̂(1−p̂)/n)</span></div>
<div class="chain"><span class="nd">H₀: p = p₀</span><span class="ar">z = (p̂ − p₀)/√(p₀(1−p₀)/n)</span><span class="nd">P-valor</span><span class="ar">R</span><span class="nd k">prop.test(x, n, p, alt)</span></div>`,
  formulas: [['IC', 'p̂ ± z*·√(p̂(1 − p̂)/n)'], ['Más cuatro', 'p̃ = (x + 2)/(n + 4)'], ['Tamaño de muestra', 'n = (z*/m)²·p*(1 − p*) · p* = 0,5 si no se sabe'], ['Estadístico', 'z = (p̂ − p₀)/√(p₀(1 − p₀)/n)']] },
{ k: 'B', t: 'Dos proporciones',
  mapa: `<div class="chain"><span class="nd">x₁/n₁, x₂/n₂</span><span class="ar">combinada p̂ = (x₁+x₂)/(n₁+n₂)</span><span class="nd">z</span><span class="ar">R</span><span class="nd k">prop.test(x=c(x1,x2), n=c(n1,n2), alt)</span></div>`,
  formulas: [['Combinada', 'p̂ = (x₁ + x₂)/(n₁ + n₂)'], ['Estadístico', 'z = (p̂₁ − p̂₂)/√(p̂(1 − p̂)(1/n₁ + 1/n₂))'], ['IC', '(p̂₁ − p̂₂) ± z*·√(p̂₁(1−p̂₁)/n₁ + p̂₂(1−p̂₂)/n₂)']] },
{ k: 'C', t: 'Condiciones',
  mapa: `<div class="eq"><span class="box">IC: ≥ 15 éxitos y ≥ 15 fracasos</span> <span class="box">Contraste: n·p₀ ≥ 10 y n(1−p₀) ≥ 10</span> <span class="box">Dos muestras: ≥ 5 éxitos y fracasos en cada una</span></div>` },
],
claves: ['IC con p̂; contraste con p₀.', 'prop.test() da X-squared ≈ z².', 'Sin información previa, p* = 0,5 (n máximo).', 'IC de p₁ − p₂ sin el 0 ⇔ diferencia significativa.', 'Con alt="greater" el IC de R es unilateral.'],
},

test: [
{ q: 'Un banco quiere saber si la tasa de impago de sus clientes antiguos y la de los nuevos difieren. ¿Método?', o: ['t de dos muestras', 'Comparación de dos proporciones (prop.test con dos grupos)', 'χ² de bondad de ajuste', 'Contraste para una proporción'], a: 1, e: 'Impago sí/no en dos grupos independientes.', f: 'H6 · ejercicio 8', k: 'metodo' },
{ q: 'Un auditor quiere estimar qué fracción de las facturas tiene más de 30 días de retraso. ¿Método?', o: ['IC para una media', 'IC para una proporción', 'ANOVA', 'Regresión'], a: 1, e: 'Variable sí/no; se estima p.', f: 'H6 · ejercicio 3', k: 'metodo' },
{ q: 'Se quiere saber si el apoyo a la educación sexual (sí/no) depende del grupo de edad (4 grupos). ¿Método?', o: ['prop.test con 4 grupos', 'χ² de independencia en una tabla 4×2', 'ANOVA', 't de dos muestras'], a: 1, e: 'prop.test compara 2 grupos; con más, chisq.test().', f: 'Lab 5 · ejercicio 4', k: 'metodo' },
{ q: 'Contrasta si más del 10 % de los estudiantes son zurdos (x y n ya calculados):', o: [C('prop.test(x, n, p= 0.1, alt="greater")'), C('prop.test(x, n, p= 0.1)'), C('t.test(x, mu=0.1, alt="greater")'), C('prop.test(n, x, p= 0.1, alt="greater")')], a: 0, e: 'Guía 7, p. 38. Primero x (éxitos), luego n.', f: 'Guía 7', k: 'codigo' },
{ q: 'IC del 95 % para la proporción de zurdos:', o: [C('prop.test(x, n, conf.level=0.95)$conf.int'), C('prop.test(x, n, p= 0.1, alt="greater")$conf.int'), C('t.test(x/n)$conf.int'), C('prop.test(x/n, conf.level=0.95)')], a: 0, e: 'Sin alt, para que el IC sea bilateral.', f: 'Guía 7', k: 'codigo' },
{ q: 'Compara la proporción de religiosos entre hombres y mujeres:', o: [C('prop.test(x=c(xmales,xfemales), n=c(nmales, nfemales), alt="two.sided")'), C('prop.test(xmales, xfemales, alt="two.sided")'), C('prop.test(x=c(xmales,nmales), n=c(xfemales,nfemales))'), C('chisq.test(xmales, xfemales)')], a: 0, e: 'x = vector de éxitos, n = vector de tamaños.', f: 'Guía 7', k: 'codigo' },
{ q: 'Número de zurdos en el cuestionario, ignorando los NA:', o: [C('x = sum(q$handedness=="left", na.rm=TRUE)'), C('x = length(q$handedness=="left")'), C('x = sum(q$handedness="left")'), C('x = table(q$handedness)')], a: 0, e: 'Una comparación lógica sumada cuenta los TRUE.', f: 'Guía 7', k: 'codigo' },
{ q: 'En el estadístico z del contraste para una proporción, el error estándar usa…', o: ['p̂', 'p₀, porque se calcula suponiendo H₀ cierta', '0,5', 's'], a: 1, e: 'En el IC, en cambio, se usa p̂.', f: 'H6', k: 'teoria' },
{ q: 'IC del 95 % para p_mujeres − p_hombres = [0,155 ; 0,189]. ¿Cuál es correcta?', o: ['El margen de error es 0,189', 'Como el 0 no está dentro, la diferencia es significativa al 5 %', 'Al 99 % sería más estrecho', 'En las muestras, la diferencia está entre 0,155 y 0,189'], a: 1, e: 'ME = (0,189 − 0,155)/2 = 0,017. El IC habla de la población.', f: 'Lab 5 · ejercicio 5', k: 'teoria' },
{ q: 'Con n = 9.009, hombres 87,1 % y mujeres 89,0 %, P = 0,006. ¿Qué hay que añadir?', o: ['Nada: es significativo', 'Que la diferencia es significativa pero pequeña (unos 2 puntos): significación no es importancia práctica', 'Que el test está mal', 'Que hay que usar t'], a: 1, e: 'Con n enorme, diferencias pequeñas salen significativas.', f: 'Lab 5 · ejercicio 2', k: 'teoria' },
{ q: '¿Por qué conviene usar α = 0,005 al estudiar si el móvil aumenta el cáncer cerebral?', o: ['Para tener más potencia', 'Porque un error de tipo I (alarmar sin motivo) sería muy costoso', 'Porque n es pequeño', 'Porque la proporción es pequeña'], a: 1, e: 'Más exigencia contra los falsos positivos.', f: 'H6 · ejercicio 7', k: 'teoria' },
{ q: 'n para un margen de ±1,5 % al 95 % sin información previa:', o: ['4.269', '2.732', '4.268', '1.067'], a: 0, e: '(1,96/(2·0,015))² = 4.268,4 → 4.269.', f: 'H6 · ejercicio 5', k: 'calculo' },
{ q: '300 de 500 cuentas tienen retraso. IC del 90 % (Wald):', o: ['[0,564 ; 0,636]', '[0,557 ; 0,643]', '[0,578 ; 0,622]', '[0,55 ; 0,65]'], a: 0, e: '0,6 ± 1,645·√(0,6·0,4/500) = 0,6 ± 0,036.', f: 'H6 · ejercicio 3', k: 'calculo' },
],

ejercicios: [
{ id: 'e6x1', t: 'Cuentas con retraso', f: 'H6 · ejercicio 3',
  enun: `<p>Se revisan 500 cuentas por cobrar: <b>300</b> tienen más de 30 días de retraso. El objetivo interno es que la tasa esté por debajo del 55 %.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'a) IC del 90 %', campos: [{ l: 'p̂', v: 0.6 }, { l: 'SE', v: 0.0219, tol: 0.0002, fx: '√(p̂(1−p̂)/n)' }, { l: 'Límite inferior', v: 0.564, tol: 0.002, fx: 'p̂ − 1,645·SE' }, { l: 'Límite superior', v: 0.636, tol: 0.002 }],
      sol: ['p̂ = 300/500 = <b>0,6</b>.', 'SE = √(0,6·0,4/500) = <b>0,0219</b>.', 'IC = 0,6 ± 1,645·0,0219 = 0,6 ± 0,036 = <b>[0,564 ; 0,636]</b>.', 'Con un 90 % de confianza, entre el 56,4 % y el 63,6 % de todas las cuentas tienen más de 30 días de retraso.'] },
    { tipo: 'casillas', c: 'b) ¿Supera el 55 %? (α = 5 %)', campos: [{ l: 'SE bajo H₀', v: 0.02225, tol: 0.0002, fx: '√(0,55·0,45/500)' }, { l: 'z', v: 2.247, tol: 0.01 }, { l: 'P-valor', v: 0.0123, tol: 0.0005 }],
      sol: ['H₀: p = 0,55 · H₁: p &gt; 0,55.', 'Condición: 500·0,55 = 275 y 500·0,45 = 225, ambos ≥ 10.', 'SE₀ = √(0,55·0,45/500) = <b>0,02225</b> → z = 0,05/0,02225 = <b>2,247</b>.', 'P = P(Z &gt; 2,247) = <b>0,0123</b> &lt; 0,05 → se rechaza H₀: la tasa de retraso supera el objetivo del 55 %.', 'Error de tipo II: concluir que todo va bien cuando en realidad la tasa supera el 55 % (no se toman medidas de cobro).'] },
    { tipo: 'rcode', c: 'Con R', q: 'Haz el contraste y el IC del 90 % con prop.test().', guia: '<code>prop.test(x, n, p, alt)</code> y <code>prop.test(x, n, conf.level)$conf.int</code> (guía 7, p. 38)',
      code: ['prop.test(300, 500, p=0.55, alt="greater")', 'prop.test(300, 500, conf.level=0.90)$conf.int'],
      out: '\t1-sample proportions test with continuity correction\n\ndata:  300 out of 500, null probability 0.55\nX-squared = 4.8505, df = 1, p-value = 0.01382\nalternative hypothesis: true p is greater than 0.55\n95 percent confidence interval:\n 0.5625085 1.0000000\nsample estimates:\n  p \n0.6 \n\n[1] 0.5625085 0.6363853\nattr(,"conf.level")\n[1] 0.9',
      concl: 'p is the proportion of ALL accounts receivable more than 30 days overdue. As the P value (0.0138) is lower than 0.05, we reject H0: there is significant evidence that the overdue rate exceeds the 55% benchmark. We are 90% confident that between 56.3% and 63.6% of all accounts are overdue.',
      ck: [REJ, PV, ALFA, POB, CONF] },
  ] },
{ id: 'e6x2', t: 'Impagos en dos zonas', f: 'H6 · ejercicio 8',
  enun: `<p>Un banco toma 200 expedientes de cada zona: <b>20 impagos en A</b> y <b>12 en B</b>. ¿Difieren las tasas de impago (α = 10 %)?</p>`,
  pasos: [
    { tipo: 'casillas', c: 'A mano', campos: [{ l: 'p̂A', v: 0.1 }, { l: 'p̂B', v: 0.06 }, { l: 'Proporción combinada', v: 0.08 }, { l: 'z', v: 1.474, tol: 0.01, fx: '(p̂A − p̂B)/√(p̂(1−p̂)(1/200 + 1/200))' }, { l: 'P-valor (bilateral)', v: 0.1404, tol: 0.002 }],
      sol: ['p̂A = 0,10; p̂B = 0,06; combinada p̂ = 32/400 = <b>0,08</b>.', 'SE = √(0,08·0,92·(2/200)) = 0,02713 → z = 0,04/0,02713 = <b>1,474</b>.', 'P = 2·P(Z &gt; 1,474) = <b>0,1404</b> &gt; 0,10 → no se rechaza H₀.', 'No hay evidencia de que las tasas de impago de todos los clientes de las dos zonas difieran.'] },
    { tipo: 'casillas', c: 'IC del 90 % para pA − pB', campos: [{ l: 'SE (sin combinar)', v: 0.02706, tol: 0.0002 }, { l: 'Límite inferior', v: -0.0045, tol: 0.001 }, { l: 'Límite superior', v: 0.0845, tol: 0.001 }],
      sol: ['SE = √(0,1·0,9/200 + 0,06·0,94/200) = <b>0,02706</b>.', 'IC = 0,04 ± 1,645·0,02706 = <b>[−0,0045 ; 0,0845]</b>.', 'Contiene el 0 → coherente con no rechazar H₀.'] },
    { tipo: 'rcode', c: 'Con R', q: 'Verifica con prop.test(): el contraste y el IC del 90 %.', guia: '<code>prop.test(x=c(x1,x2), n=c(n1,n2), alt)</code> (guía 7, p. 39)',
      code: ['prop.test(x=c(20,12), n=c(200,200), alt="two.sided")', 'prop.test(x=c(20,12), n=c(200,200), conf.level=0.90)$conf.int'],
      out: '\t2-sample test for equality of proportions with continuity correction\n\ndata:  c(20, 12) out of c(200, 200)\nX-squared = 1.6644, df = 1, p-value = 0.197\nalternative hypothesis: two.sided\n95 percent confidence interval:\n -0.01804 0.09804\nsample estimates:\nprop 1 prop 2 \n  0.10   0.06 \n\n[1] -0.009502335  0.089502335\nattr(,"conf.level")\n[1] 0.9',
      concl: 'As the P value (0.197) is greater than 0.10, we do not reject H0. The data do not provide significant evidence that the default rates of ALL customers in areas A and B differ. The 90% confidence interval for pA − pB (−0.0095 to 0.0895) contains 0. (R uses a continuity correction, so its P value is larger than the hand-calculated 0.14.)',
      ck: [NOREJ, PV, ALFA, POB] },
  ] },
{ id: 'e6x3', t: 'Lab 5: ¿más del 85 %?', f: 'Lab 5 · ejercicios 1 y 2',
  enun: `<p>Encuesta a 9.009 personas residentes en España (${C('surv')}). La variable ${C('surv$accepts_lgtbq')} vale yes/no. En 2009 solo el 41 % aceptaba. ¿Supera ahora el 85 % en <b>toda</b> la población? ¿Difiere entre hombres y mujeres (${C('surv$gender')})?</p>`,
  pasos: [
    { tipo: 'rcode', c: 'a) x, n y contraste', q: 'Calcula x (yes, sin NA), n (no NA) y el contraste H₁: p > 0,85.', guia: 'Guía 7, p. 38: <code>sum(cond, na.rm=TRUE)</code>, <code>sum(!is.na(v))</code>, <code>prop.test(x, n, p, alt)</code>',
      code: ['x = sum(surv$accepts_lgtbq=="yes", na.rm=TRUE)', 'n = sum(!is.na(surv$accepts_lgtbq))', 'prop.test(x, n, p=0.85, alt="greater")'],
      out: '> x\n[1] 7931\n> n\n[1] 9009\n\n\t1-sample proportions test with continuity correction\n\ndata:  x out of n, null probability 0.85\nX-squared = 64.81, df = 1, p-value = 4.1e-16\nalternative hypothesis: true p is greater than 0.85\nsample estimates:\n        p \n0.8803419 ',
      concl: 'As the P value (≈ 0) is lower than 0.05, we reject H0. We conclude that more than 85% of ALL the Spanish population consider a same-sex relationship just as worthy of respect as a heterosexual one.',
      ck: [REJ, PV, ALFA, POB] },
    { tipo: 'casillas', c: 'b) z a mano', campos: [{ l: 'p̂', v: 0.8803, tol: 0.0002 }, { l: 'z', v: 8.07, tol: 0.03, fx: '(p̂ − 0,85)/√(0,85·0,15/9009)' }, { l: 'n·p₀', v: 7657.65, tol: 0.1 }],
      sol: ['p̂ = 7931/9009 = <b>0,8803</b>.', 'SE₀ = √(0,85·0,15/9009) = 0,00376 → z = 0,0303/0,00376 = <b>8,07</b> (X² = 64,81 ≈ z²).', 'Condición: n·p₀ = <b>7.657,65</b> y n(1 − p₀) = 1.351,35, ambos ≥ 10.'] },
    { tipo: 'rcode', c: 'c) Hombres frente a mujeres', q: 'Ya tienes xmales = 4020, nmales = 4615, xfemales = 3911, nfemales = 4394. Contraste bilateral e IC del 95 %.', guia: 'Guía 7, p. 39',
      code: ['prop.test(x=c(xmales,xfemales), n=c(nmales,nfemales), alt="two.sided")', 'prop.test(x=c(xmales,xfemales), n=c(nmales,nfemales), conf.level=.95)$conf.int'],
      out: '\t2-sample test for equality of proportions with continuity correction\n\nX-squared = 7.54, df = 1, p-value = 0.006\nalternative hypothesis: two.sided\nsample estimates:\n   prop 1    prop 2 \n0.8710726 0.8900774 \n\n[1] -0.0326 -0.0054',
      concl: 'As the P value (0.006) is lower than 0.05, we reject H0: the proportion of ALL Spanish men and women who accept LGBTQ+ relationships is not the same. We are 95% confident that the proportion among men is between 0.5 and 3.3 percentage points lower than among women: significant but small.',
      ck: [REJ, PV, ALFA, POB, CONF] },
  ] },
],
});
})();
