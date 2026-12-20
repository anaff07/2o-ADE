MACRO.temas.push({
n: 2, id: 'm2', listo: true, tex: 'tinta', tol: 0.01,
titulo: 'Medición de la actividad económica: macromagnitudes',
sub: 'PIB por producción, gasto y renta; interior/nacional, bruto/neto, pm/pb; rentas disponibles; sector público; balanza de pagos; identidad ahorro-inversión; IPC, deflactor e inflación',
vars: ['C', 'IB', 'IN', 'G', 'XN', 'X', 'M', 'D', 'Ti', 'Subv', 'Td', 'Css', 'TR', 'Idp', 'Bnd', 'RFN', 'RFE', 'SBrp', 'SBrs', 'SBcc', 'PIBpm', 'PIBpb', 'PNBpm', 'PNNpm', 'RN', 'RND', 'Yd', 'Sfam', 'SPP', 'CP', 'IP', 'FBCF', 'Var. exist.', 'SN', 'Sext'],

explicacion: [
{ t: '1. El PIB y lo que no incluye', html: `
<p>La <b>contabilidad nacional</b> es el sistema contable que mide la actividad económica agregada (en España, el INE, con periodicidad trimestral). El <b>PIB</b> es el <b>valor de mercado</b> de todos los <b>bienes y servicios finales</b> obtenidos por factores nacionales y extranjeros <b>en el territorio nacional</b> durante un periodo (en 2024, 1.687.152 M€ en España).</p>
<ol><li>Se valora a <b>precios de mercado</b> (unidad de cuenta común).</li>
<li>Solo producción que <b>pasa por el mercado</b>: no incluye producción ilegal, economía sumergida, ocio ni trabajo doméstico.</li>
<li>Solo bienes y servicios <b>finales</b>, no intermedios (se evitaría la doble contabilización).</li>
<li>Solo lo <b>producido en el periodo</b>: no cuentan las ventas de segunda mano (vivienda o coche usados).</li>
<li>Lo producido <b>dentro del territorio</b>, sean nacionales o extranjeros los dueños de los factores.</li></ol>
<h4>Flujo circular de la renta</h4>
<p>En una economía cerrada y sin gobierno, las familias venden factores a las empresas y reciben rentas (salarios, beneficios); con ellas compran todo lo producido. Por eso la actividad puede medirse de tres formas equivalentes: <b>PRODUCCIÓN ≡ GASTO (demanda) ≡ RENTA</b>.</p>` },

{ t: '2. Enfoque de la producción (valor añadido)', html: `
<p>Para evitar la doble contabilización se suma el <b>valor añadido bruto</b> de cada unidad productiva:</p>
<p style="font-family:var(--mono)">VAB = ventas − bienes intermedios comprados a otras empresas<br>PIB<sub>pb</sub> = Σ VAB<sub>pb</sub></p>
<div class="tbl"><table><thead><tr><th>Etapa</th><th>Ventas</th><th>Bienes intermedios</th><th>VA</th></tr></thead><tbody>
<tr><td>Trigo (agricultor)</td><td>20</td><td>0</td><td>20</td></tr><tr><td>Harina (molino)</td><td>40</td><td>20</td><td>20</td></tr><tr><td>Pan al por mayor</td><td>80</td><td>40</td><td>40</td></tr><tr><td>Bocatería</td><td>100</td><td>80</td><td>20</td></tr><tr><td><b>Total</b></td><td>240</td><td>140</td><td><b>100 = PIB</b></td></tr></tbody></table></div>
<p>Sumar las ventas (240) <b>no es el PIB</b>: es el valor del bien final (100) el que coincide con la suma de valores añadidos. Este enfoque da el PIB a <b>precios básicos</b> (coste de los factores).</p>` },

{ t: '3. Enfoque del gasto (demanda)', html: `
<p style="font-family:var(--mono);font-size:17px"><b>PIB<sub>pm</sub> = C + I<sub>B</sub> + G + (X − M)</b></p>
<ul><li><b>C</b>, consumo de las familias: bienes duraderos, no duraderos y servicios (no incluye vivienda).</li>
<li><b>I<sub>B</sub></b> (FBC), inversión bruta: capital fijo (FBCF: máquinas, reparaciones, plantas, <b>vivienda nueva</b>) + <b>variación de existencias</b> (Ef − Ei). Depende de las <b>expectativas</b> y del <b>tipo de interés</b> (coste de oportunidad).<br><span style="font-family:var(--mono)">I<sub>B</sub> = I<sub>N</sub> + D · I<sub>B</sub> = FBCF + Var. exist. · FBCF = FNCF + D</span></li>
<li><b>G</b>, gasto público en bienes, servicios e infraestructuras: <b>G = CP + IP</b> (consumo público: material, sueldos de funcionarios; inversión pública: carreteras, obras).</li>
<li><b>XN = X − M</b>, exportaciones netas (gasto neto del exterior).</li></ul>
<p>Como recoge lo que paga cada comprador, sale directamente a <b>precios de mercado</b>.</p>` },

{ t: '4. Interior/nacional, bruto/neto, pm/pb', html: `
<h4>Interior → nacional</h4>
<p>El PIB es lo producido dentro; el <b>PNB</b>, lo producido por los factores nacionales (dentro o fuera).</p>
<p style="font-family:var(--mono)">PNB<sub>pm</sub> = PIB<sub>pm</sub> + RFN − RFE = PIB<sub>pm</sub> + SBrp</p>
<p><b>RFN</b>: rentas percibidas del exterior por factores residentes (lo que cobraba Sergio Ramos en el PSG). <b>RFE</b>: rentas pagadas a factores no residentes (lo que cobraba Messi en el Barcelona). Su saldo es el de la <b>balanza de rentas primarias</b> (sueldos, intereses y dividendos).</p>
<h4>Bruto → neto</h4>
<p>El uso de los activos fijos los desgasta: <b>depreciación, amortización o consumo de capital fijo (D)</b>. <span style="font-family:var(--mono)">PIN = PIB − D · PNN = PNB − D · I<sub>N</sub> = I<sub>B</sub> − D</span></p>
<h4>Precios de mercado → precios básicos</h4>
<p>El precio de mercado incluye los impuestos indirectos (suben el precio) y descuenta las subvenciones (lo bajan); no retribuyen a los factores.</p>
<p style="font-family:var(--mono)">PIB<sub>pm</sub> = PIB<sub>pb</sub> + (Ti − Subv) → normalmente PIB<sub>pm</sub> &gt; PIB<sub>pb</sub></p>` },

{ t: '5. Enfoque de la renta y rentas disponibles', html: `
<p>Suma de las rentas que reciben los propietarios de los factores: trabajo (<b>salarios</b>), tierra (<b>alquileres</b>) y capital (<b>intereses</b> y <b>beneficios</b>).</p>
<p style="font-family:var(--mono)"><b>RN = PNN<sub>pb</sub> = Y</b> = salarios brutos + Bº empresariales + alquileres + intereses<br>PIB<sub>pm</sub> = RN + D + (Ti − Subv) − SBrp</p>
<div class="tbl"><table><thead><tr><th>Enfoque</th><th>Suma</th><th>Para llegar a PIB<sub>pm</sub></th></tr></thead><tbody>
<tr><td>Producción</td><td>Σ VAB</td><td>PIB<sub>pb</sub> + Ti − Subv</td></tr>
<tr><td>Gasto</td><td>C + I<sub>B</sub> + G + X − M</td><td>Ya está a pm</td></tr>
<tr><td>Renta</td><td>Salarios + alquileres + intereses + beneficios = PNN<sub>pb</sub></td><td>+ Ti − Subv + D − SBrp</td></tr></tbody></table></div>
<h4>Renta nacional disponible</h4>
<p style="font-family:var(--mono)">RND = PNN<sub>pm</sub> + SBrs (saldo de la balanza de rentas secundarias = transferencias corrientes netas con el exterior)</p>
<h4>Renta familiar disponible (Yd)</h4>
<p>No toda la RN llega a las familias: las empresas retienen <b>beneficios no distribuidos (Bnd)</b>; el Estado cobra <b>impuestos directos (Td)</b> a empresas y familias y <b>cotizaciones sociales (Css)</b>. A cambio las familias reciben <b>transferencias</b> (internas y del exterior) e <b>intereses de la deuda pública (Idp)</b>.</p>
<p style="font-family:var(--mono)"><b>Yd = RN − Bnd − Td − Css + TR + Idp + SBrs = C + S<sub>fam</sub></b></p>` },

{ t: '6. Sector público', html: `
<p style="font-family:var(--mono)">SPP = ingresos − gastos = T + Css − G − TR − Subv − Idp &nbsp;(T = Td + Ti; G = CP + IP)</p>
<p>SPP &gt; 0: <b>superávit</b>; SPP &lt; 0: <b>déficit</b>.</p>
<p style="font-family:var(--mono)">SPC = ingresos corrientes − gastos corrientes = T + Css − CP − TR − Subv − Idp = SPP + IP</p>
<p>El SPC es el <b>ahorro público</b> en sentido estricto, aunque en la práctica se usa el SPP. Al pasar del SPP al SPC se deja de restar la inversión pública.</p>
<div class="note">Si en un problema falta un impuesto, G o las TR, casi siempre se despeja del <b>SPP</b>.</div>` },

{ t: '7. Balanza de pagos y equilibrio exterior', html: `
<p>Registro sistemático (por <b>partida doble</b>, metodología del FMI) de las transacciones reales y financieras de los residentes con el resto del mundo, normalmente en un año.</p>
<ul><li><b>Cuenta corriente (BCC)</b>: bienes, servicios, rentas primarias y rentas secundarias. <span style="font-family:var(--mono)">SBcc = XN + SBrp + SBrs</span>. Equivale a la diferencia entre ahorro e inversión nacionales.</li>
<li><b>Cuenta de capital (BCK)</b>: transferencias para fines de capital sin contraprestación.</li>
<li><b>Cuenta financiera (BCF)</b>: variación de activos y pasivos financieros frente al exterior (inversión directa, de cartera, otras inversiones y reservas).</li></ul>
<p style="font-family:var(--mono)">BCF = BCC + BCK + EO (errores y omisiones) → siempre hay equilibrio contable</p>
<div class="tbl"><table><thead><tr><th>BCC + BCK</th><th>Situación</th><th>BCF</th></tr></thead><tbody>
<tr><td>Superávit (+)</td><td><b>Capacidad</b> de financiación: prestamos al exterior o acumulamos divisas → <b>acreedores</b></td><td>&gt; 0 (VA &gt; VP)</td></tr>
<tr><td>Déficit (−)</td><td><b>Necesidad</b> de financiación: nos endeudamos o perdemos divisas → <b>deudores</b></td><td>&lt; 0 (VA &lt; VP)</td></tr></tbody></table></div>
<p><b>Ahorro exterior</b>: S<sub>ext</sub> = −SBcc. Si la BCC tiene déficit, S<sub>ext</sub> &gt; 0: el exterior nos financia. En el análisis se desprecia la cuenta de capital.</p>` },

{ t: '8. Identidad ahorro-inversión', html: `
<p style="font-family:var(--mono)">Y = C + I + G + XN · Yd = Y + TR − T = C + S<br>⇒ S + (T − G − TR) = I + XN<br><b>Ahorro privado + SPP = I + saldo con el exterior</b></p>
<p>Ampliada (en neto):</p>
<p style="font-family:var(--mono)"><b>SN = S<sub>fam</sub> + Bnd + SPP = I<sub>N</sub> + SBcc</b> &nbsp;⇔&nbsp; S<sub>priv</sub> + SPP + S<sub>ext</sub> = I<sub>N</sub></p>
<p>El <b>ahorro nacional</b> financia: 1) la inversión privada, 2) el déficit público y 3) el préstamo al exterior.</p>
<div class="tbl"><table><thead><tr><th></th><th>S privado</th><th>Inversión</th><th>SPP</th><th>SBcc</th></tr></thead><tbody>
<tr><td>A</td><td>1.000</td><td>1.000</td><td>0</td><td>0</td></tr><tr><td>B</td><td>1.000</td><td>850</td><td>−150</td><td>0</td></tr><tr><td>C</td><td>1.000</td><td>1.100</td><td>+150</td><td>+50</td></tr></tbody></table></div>
<p>B: el déficit público absorbe ahorro privado y la inversión cae en esa cuantía. C: con superávit público se financia al exterior y aún sube la inversión.</p>` },

{ t: '9. Índices de precios e inflación', html: `
<p>Sintetizan la evolución del nivel general de precios y sirven para <b>deflactar</b> (pasar de nominal a real).</p>
<ul><li><b>IPC</b> (Laspeyres): coste de una cesta fija representativa del consumo de los hogares (EPF; 12 grupos, ≈ 490 artículos). <span style="font-family:var(--mono)">IPC<sub>t</sub> = coste cesta t / coste cesta base × 100</span></li>
<li><b>Deflactor del PIB</b> (Paasche): <span style="font-family:var(--mono)">PIB nominal / PIB real × 100</span>. Vale 100 en el año base; 110 → precios un 10 % más altos que en la base; 97 → un 3 % más bajos.</li></ul>
<div class="tbl"><table><thead><tr><th>IPC</th><th>Deflactor del PIB</th></tr></thead><tbody>
<tr><td>Solo bienes de consumo (no bienes de capital)</td><td>Todo lo producido, incluidos bienes de capital</td></tr>
<tr><td>Incluye importados de la cesta</td><td>Solo producción interior</td></tr>
<tr><td>Cesta fija, se actualiza poco · mensual</td><td>Cesta = producción de cada año · trimestral</td></tr></tbody></table></div>
<p style="font-family:var(--mono)">π<sub>t</sub> = (P<sub>t</sub> − P<sub>t−1</sub>) / P<sub>t−1</sub> × 100 &nbsp;(P = IPC o deflactor)</p>
<p>π &gt; 0: inflación; π &lt; 0: <b>deflación</b>. La <b>inflación subyacente</b> excluye energía y alimentos no elaborados (más estable). La inflación hace perder poder adquisitivo y genera incertidumbre; perjudica a prestamistas, pensionistas, trabajadores y ahorradores. La deflación hace posponer compras → menos ventas y empleo.</p>
<div class="note">El INE dijo “crecimiento en volumen del 3,2 %” en 2015 aunque la tabla a precios corrientes daba un 3,7 %: el 3,2 % es el PIB <b>real</b>.</div>` },
],

esquema: {
intro: `<p>Los problemas dan una <b>lista desordenada de datos</b> (con alguno que sobra) y piden PIB<sub>pm</sub>, RN, RND, Yd y comprobar S = I. Casi siempre falta un dato que hay que despejar de una identidad (SPP o SBcc). Las preguntas de test son de “si aumenta X, ¿qué pasa con…?”.</p>`,
registros: ['Etiquetar los datos (glosario)', 'PIB por gasto, producción y renta', 'Cadena PIB → PNB → PNN → RN → RND → Yd', 'SPP y SPC', 'Balanza de pagos y S<sub>ext</sub>', 'Identidad ahorro-inversión', 'Índices de precios'],
casos: [
{ k: 'A', t: 'Cálculos del PIB: producción ≡ gasto ≡ renta',
  mapa: `<div class="eq" style="text-align:center"><b>PRODUCCIÓN / OFERTA</b> ≡ <b>GASTO</b> ≡ <b>RENTA</b></div>
<div class="mgrid"><div><div class="eq"><span class="box">PIB<sub>pb</sub> = Σ VAB</span></div><div class="sm">VAB = ventas − prod. intermedios</div></div>
<div><div class="eq"><span class="box">PIB<sub>pm</sub> = C + I<sub>B</sub> + G + (X − M)</span></div><div class="eq">↳ G = CP + IP</div><div class="eq">▸ I<sub>B</sub> = I<sub>N</sub> + D <span class="nt">(CCF)</span></div><div class="eq">▸ I<sub>B</sub> = I<sub>BKF</sub> + Var. exist.</div><div class="eq">&nbsp;&nbsp;↳ I<sub>BKF</sub> = I<sub>NKF</sub> + D</div></div>
<div><div class="eq"><span class="box">RN = PNN<sub>pb</sub></span></div><div class="eq"><span class="box">RN = Sal. + Alq. + I + Bº</span></div></div></div>
<div class="eq">* INTERIOR ⟶ NACIONAL: <span class="hl">PNB = PIB + RFN − RFE</span> <span class="nt">SBrp (rentas primarias: salarios, intereses, dividendos)</span></div>
<div class="eq">* BRUTO ⟶ NETO: Neto = Bruto − D</div>
<div class="eq">* pb ⟶ pm: <span class="hl">pm = pb + (Ti − Subv)</span> <span class="nt">imp. indirectos netos</span></div>`,
  formulas: [['Gasto', 'PIBpm = C + IB + G + XN'], ['Renta → PIB', 'PIBpm = RN + D + (Ti − Subv) − SBrp'], ['Producción', 'PIBpm = Σ VAB + Ti − Subv']] },
{ k: 'B', t: 'La cadena de rentas (de PIB a Yd)',
  mapa: `<span class="tt">Rentas disponibles</span>
<div class="chain"><span class="nd">PIB<sub>pm</sub></span><span class="ar">+ SBrp<i>interior→nacional</i></span><span class="nd">PNB<sub>pm</sub></span><span class="ar">− D<i>bruto→neto</i></span><span class="nd">PNN<sub>pm</sub></span><span class="ar">− (Ti − Subv)<i>pm→pb</i></span><span class="nd k">PNN<sub>pb</sub> = RN</span></div>
<div class="chain"><span class="nd">PNN<sub>pm</sub></span><span class="ar">+ SBrs<i>transf. exterior</i></span><span class="nd k">RND</span><span class="sm">&nbsp;= RN + (Ti − Subv) + SBrs</span></div>
<div class="chain"><span class="nd">RN</span><span class="ar">− Bnd − Td − Css<i>lo que no llega</i></span><span class="nd">…</span><span class="ar">+ TR + Idp + SBrs<i>lo que reciben</i></span><span class="nd k">Yd (RFD)</span><span class="ar">− C</span><span class="nd">S<sub>fam</sub></span></div>
<div class="eq">RFD o Yd = RN − Bnd − Td − Css + TR + Idp + SBrs = <span class="hl">C + S<sub>fam</sub></span> <span class="nt">TR = TR int + TR ext · Idp = intereses deuda pública</span></div>`,
  pasos: ['De interior a nacional: + SBrp (RFN − RFE).', 'De bruto a neto: − D.', 'De pm a pb: − (Ti − Subv). Llegas a la RN.', 'RND = PNNpm + SBrs (no restes los impuestos indirectos).', 'Yd: resta Bnd, Td y Css y suma TR, Idp y SBrs.'] },
{ k: 'C', t: 'Sector público',
  mapa: `<span class="tt">Sector público</span>
<div class="eq"><span class="hl">SPP</span> = Ing. − Gto. = T + CSS − G − TR − Subv − IDP <span class="nt">+ superávit / − déficit</span></div>
<div class="eq">&nbsp;&nbsp;&nbsp;&nbsp;↳ G = CP + IP · T = Td + Ti</div>
<div class="eq">SPC <span class="sm">(ahorro público corriente)</span> = T + CSS − <b>CP</b> − TR − Subv − IDP ⟹ <span class="box">SPC = SPP + IP</span></div>
<div class="sm">Ojo: al pasar del SPP al SPC se deja de restar la inversión pública, por eso se <b>suma</b> IP.</div>`,
  formulas: [['SPP', 'Td + Ti − Subv + Css − G − TR − Idp'], ['SPC', 'SPP + IP'], ['Despejar un dato', 'Ti, G o TR salen del SPP dado']] },
{ k: 'D', t: 'Ahorro – inversión y exterior',
  mapa: `<span class="tt">Ahorro – inversión</span>
<div class="sm">↗ Financia: 1. inversión, 2. déficit público, 3. préstamo exterior</div>
<div class="eq"><span class="hl">SN</span> (ahorro nac.) = S.priv + SPP ⟹ <span class="hl">I<sub>N</sub> + SB c/co</span></div>
<div class="eq">&nbsp;&nbsp;S.priv = S.fam + S.emp &nbsp;&nbsp; ↳ I<sub>N</sub> = I<sub>NKF</sub> + Var. exist.</div>
<div class="eq">&nbsp;&nbsp;&nbsp;&nbsp;↳ S.emp = Bnd = Bº − dividendos</div>
<div class="eq">&nbsp;&nbsp;&nbsp;&nbsp;↳ S.fam = Yd − C</div>
<div class="eq">S ext. = −(SB c/co) <span class="nt">SBcc − (déficit) ⇒ Sext + ⇒ somos deudores · SBcc + (superávit) ⇒ Sext − ⇒ acreedores</span></div>
<div class="eq">↳ SB c/co = XN + SBr.prim + SBr.sec</div>
<div class="eq">S TOTAL = SN + S ext = I<sub>N</sub></div>`,
  pasos: ['Sfam = Yd − C; Semp = Bnd; SPP del enunciado o calculado.', 'SN = Sfam + Bnd + SPP.', 'I = IN + SBcc (IN = IB − D).', 'Comprueba que coinciden. En bruto, suma D a ambos lados.', 'Interpreta: SPP < 0 → el Estado necesita financiación; SBcc < 0 → nos financia el exterior.'] },
{ k: 'E', t: 'Receta de los problemas de examen',
  pasos: ['<b>Paso 0 · Etiqueta</b> cada dato: “ahorro empresarial” = Bnd; “existencias finales − iniciales” = Var. exist.; “transferencias del gobierno a las familias” = TR; “déficit de la BCC de 3.550” = SBcc = −3.550; “sueldos pagados a residentes en el extranjero” = RFE…', '<b>Paso 1 · Mini-fórmulas</b>: Var. exist. = Ef − Ei; IB = FBCF + Var. exist. = IN + D; Bnd = Bº − Div.; SBcc = XN + SBrp + SBrs (despeja XN); SPP (despeja Ti, G o TR).', '<b>Paso 2</b> · PIBpm = C + IB + G + XN.', '<b>Paso 3</b> · RN = PIBpm + SBrp − D − (Ti − Subv).', '<b>Paso 4</b> · Yd = RN − Bnd − Td − Css + TR + Idp + SBrs.', '<b>Paso 5</b> · S = I: Sfam + Bnd + SPP = IN + SBcc.', '<b>Paso 6</b> · Interpreta los signos.'],
  nota: 'Si te dan la RND y piden la Yd, usa la RND para despejar el SBrs. Si te dan la RN y piden el PIB, haz el camino a la inversa: PIBpm = RN + D + TiN − SBrp.' },
{ k: 'F', t: 'Tabla rápida de efectos (“si aumenta…”)',
  tablas: [{ cab: ['Si aumenta…', 'PIB', 'PNB', 'RN', 'RND', 'Yd', 'SPP', 'SBcc'], filas: [
    ['Ti netos (IVA…)', '↑', '↑', '=', '↑', '=', '↑', '='], ['Td o Css', '=', '=', '=', '=', '↓', '↑', '='], ['TR internas / Idp', '=', '=', '=', '=', '↑', '↓', '='], ['G (compras)', '↑', '↑', '↑', '↑', '·', '↓', '='], ['SBrp (RFN↑ o RFE↓)', '=', '↑', '↑', '↑', '↑', '=', '↑'], ['SBrs (TR del exterior)', '=', '=', '=', '↑', '↑', '=', '↑'], ['X (turismo extranjero)', '↑', '↑', '↑', '↑', '·', '=', '↑'], ['Dividendos (mismo Bº)', '=', '=', '=', '=', '↑', '=', '=']] }],
  nota: 'PIB y PNB a pm. “·” = depende de efectos de segunda ronda. Interior vs nacional: lo que se cobra o paga a factores del exterior mueve el PNB, no el PIB. Las transferencias (secundarias) solo mueven RND e Yd. Cambiar algo dentro de familias o Estado (TR, Idp, Td, Css) reparte la renta pero no cambia PIB, PNB ni RN.' },
{ k: 'G', t: 'Índices de precios',
  mapa: `<div class="mgrid"><div class="eq"><span class="box">IPC = cesta t / cesta base × 100</span><div class="sm">Laspeyres · consumo · incluye importados · mensual</div></div><div class="eq"><span class="box">Deflactor = PIB nom / PIB real × 100</span><div class="sm">Paasche · toda la producción interior · trimestral</div></div></div>
<div class="eq">π = (P<sub>t</sub> − P<sub>t−1</sub>) / P<sub>t−1</sub> × 100 · PIB real = PIB nom / deflactor × 100</div>` },
],
claves: ['Rentas primarias (sueldos, intereses, dividendos) → PNB y RN. Secundarias (transferencias) → solo RND e Yd.', 'La RN va a precios básicos: los impuestos indirectos no la cambian.', 'Sext = −SBcc.', 'SPC = SPP + IP.', 'Un dato que falta casi siempre sale del SPP o de la SBcc.'],
},

test: [
{ q: 'Durante 2025 cae con fuerza el turismo extranjero en las costas españolas. ¿Qué efecto tiene?', o: ['Disminuirá el PNBpm, dejando inalterado el PIBpm.', 'Disminuirá el PIBpm y mejorará el ahorro exterior.', 'Aumentarán el PNNpm y el PIBpm.', 'En ningún caso afectará al ahorro total.'], a: 1, e: 'El turismo extranjero es exportación de servicios: ↓ X → ↓ PIBpm; ↓ SBcc → ↑ Sext.', f: 'Boletín T2 · cuestión 1', k: 'caso' },
{ q: 'Si aumentan notablemente los intereses de la deuda pública:', o: ['No tendrá efecto sobre el crecimiento económico.', 'Se producirá un descenso del SPP.', 'No afectará ni al PIBpm ni a la renta nacional.', 'Todas las respuestas anteriores son correctas.'], a: 3, e: 'Idp no es producción: PIB y RN no cambian; el SPP baja.', f: 'Boletín T2 · cuestión 2', k: 'caso' },
{ q: 'Respecto a la identidad ahorro-inversión:', o: ['El ahorro de las familias y el exterior financian la inversión privada y el déficit público.', 'El ahorro nacional financia la inversión privada y el saldo de la BCC.', 'El ahorro nacional financia la inversión privada, el déficit público y el préstamo al sector exterior.', 'El ahorro nacional financia la inversión privada y solo el saldo comercial.'], a: 2, e: 'S nacional = inversión privada + déficit público + préstamo al exterior.', f: 'Boletín T2 · cuestión 3', k: 'teoria' },
{ q: 'El deflactor del PIB fue 105 en 2016 y 109,2 en 2017:', o: ['Crecen los precios de los bienes de consumo y de capital producidos en el interior.', 'En 2017 habrá una deflación del 4 %.', 'La inflación de los bienes de consumo será inferior al 4 %.', 'La economía está en inflación y también lo estaría con el IPC.'], a: 0, e: '+4 % en precios de lo producido dentro (consumo y capital). No dice nada del IPC.', f: 'Boletín T2 · cuestión 4', k: 'caso' },
{ q: 'Si las cotizaciones sociales aumentan en la misma cuantía que disminuyen los impuestos directos:', o: ['El SPP y la renta disponible de las familias permanecen constantes.', 'Aumenta la RN y disminuye la Yd.', 'Aumenta el SPP.', 'Disminuye el SPP.'], a: 0, e: 'Las dos restan igual en Yd y suman igual en el SPP.', f: 'Boletín T2 · cuestión 5', k: 'caso' },
{ q: 'La diferencia entre la renta nacional y la renta nacional disponible se debe a:', o: ['El saldo de rentas secundarias y los impuestos indirectos netos.', 'La depreciación y los impuestos directos.', 'Las rentas externas netas y el saldo de transferencias exteriores.', 'Ninguna.'], a: 0, e: 'RND = PNNpm + SBrs = RN + (Ti − Subv) + SBrs.', f: 'Boletín T2 · cuestión 6', k: 'formula' },
{ q: 'Respecto a los índices de precios para calcular la inflación:', o: ['Con el deflactor, la inflación es la tasa de variación del PIB nominal.', 'Con el IPC, se incluyen todos los bienes de consumo producidos en el interior.', 'Con el IPC o con el deflactor, la inflación es la tasa de variación de cada índice entre dos periodos.', 'Ninguna.'], a: 2, e: 'Ambos sirven; la inflación es su tasa de variación.', f: 'Boletín T2 · cuestión 7', k: 'teoria' },
{ q: 'El gobierno incrementa todas las variables de ingreso público, manteniendo el resto:', o: ['Se reducen la RN y la Yd.', 'Aumenta la RND y disminuye la Yd, mientras que la RN permanece constante.', 'Se reducen la RN, la Yd y el ahorro exterior y aumenta el SPP.', 'Mejoran las cuentas públicas, los beneficios y la Yd.'], a: 1, e: 'RND ↑ (por Ti), Yd ↓ (por Td y Css), RN constante (va a precios básicos).', f: 'Boletín T2 · cuestión 8', k: 'caso' },
{ q: 'Aumentan los intereses que un país paga a sus ciudadanos por la deuda pública:', o: ['Disminuyen el SPP y, necesariamente, el ahorro nacional.', 'Aumenta la Yd, permaneciendo constante el PIB.', 'Aumenta el PIB y no afecta al PNB.', 'Todas son correctas.'], a: 1, e: 'El ahorro nacional no baja “necesariamente”: las familias pueden ahorrar esos intereses.', f: 'Boletín T2 · cuestión 9', k: 'caso' },
{ q: 'Si el saldo de la balanza por cuenta financiera es positivo:', o: ['Siempre hay equilibrio en la balanza de pagos.', 'No se sabe si soy deudor o acreedor.', 'La BCC también será positiva, por lo que baja la deuda exterior.', 'Aumenta mi posición acreedora frente al resto del mundo.'], a: 3, e: 'VA > VP → posición acreedora.', f: 'Boletín T2 · cuestión 10', k: 'teoria' },
{ q: 'Mejora el SPP con los gastos públicos constantes. La diferencia entre RN y RND…', o: ['Aumentará.', 'Disminuirá.', 'Se mantendrá constante.', 'Ninguna de las anteriores.'], a: 3, e: 'Depende del ingreso que suba: si es Ti, la diferencia aumenta; si son Td o Css, no cambia. (Pregunta discutible.)', f: 'Boletín T2 · cuestión 11', k: 'caso' },
{ q: 'Si aumenta el saldo de la balanza de rentas secundarias:', o: ['Aumentan las TR del gobierno a las familias y baja el SPP.', 'Aumentan la RND, la Yd y la RN.', 'Podría aumentar el saldo de la balanza por cuenta financiera.', 'Aumenta el PIBpm.'], a: 2, e: 'Sube la BCC → podría subir la BCF. RN y PIB no cambian.', f: 'Boletín T2 · cuestión 12', k: 'caso' },
{ q: 'Un aumento de los dividendos sobre los mismos beneficios empresariales implica:', o: ['Más ahorro de las empresas y menos ahorro exterior.', 'Menos Yd y menos Bnd.', 'Más ahorro nacional y más ahorro exterior.', 'Menos ahorro de las empresas; el ahorro exterior no cambia.'], a: 3, e: '↓ Bnd = ↓ ahorro empresarial; la SBcc no cambia.', f: 'Boletín T2 · cuestión 13', k: 'caso' },
{ q: 'En una economía abierta, ¿qué es correcto?', o: ['PINpm = PNNpm − rfe + rfn.', 'PNNpm = C + IN + X − M.', 'Yd = PNNpm + transferencias externas netas.', 'PNNpb = PIBpb + rfn − rfe − depreciación.'], a: 3, e: 'De interior a nacional (+rfn − rfe) y de bruto a neto (−D).', f: 'Examen 04/11/2024 · Modelo A · 9', k: 'formula' },
{ q: 'Un aumento de los intereses que un país paga por su deuda pública:', o: ['Disminuirá su SPP.', 'Aumentará la Yd, con la RN constante.', 'No afectará al PIB ni al PNB.', 'Todas son correctas.'], a: 3, e: '↓ SPP, ↑ Yd con RN constante y PIB/PNB sin cambios.', f: 'Examen 04/11/2024 · Modelo A · 10', k: 'caso' },
{ q: 'Aumentan las transferencias que las familias españolas pagan al exterior:', o: ['Aumenta el PIB y disminuye el PNB.', 'Disminuye el PNB y el PIB no cambia.', 'Disminuye la renta disponible familiar y la RN no cambia.', 'Aumenta el saldo de rentas primarias.'], a: 2, e: 'Es renta secundaria: ↓ SBrs → ↓ Yd; la RN no cambia.', f: 'Examen 04/11/2024 · Modelo A · 11', k: 'caso' },
{ q: 'Unos residentes en Argentina trabajan para una empresa española y cobran 1.000 €:', o: ['Disminuyen el saldo de rentas secundarias y el PIBpm.', 'Disminuyen el saldo de rentas primarias y el PNBpm.', 'Aumentan el saldo financiero y el PNBpm.', 'Aumentan la BCC y el PIBpm.'], a: 1, e: 'Renta pagada a factores extranjeros: RFE ↑ → SBrp ↓ → PNBpm ↓. El PIB no cambia.', f: 'Examen 04/11/2024 · Modelo A · 12', k: 'caso' },
{ q: 'En una economía abierta con sector público:', o: ['El ahorro privado es siempre igual a la inversión privada.', 'El ahorro total siempre supera a la inversión neta.', 'El ahorro nacional menos el saldo de la BCC es siempre igual a la inversión privada neta.', 'El ahorro nacional es igual a la inversión privada neta más el ahorro exterior.'], a: 2, e: 'SN = IN + SBcc → SN − SBcc = IN.', f: 'Examen 04/11/2024 · Modelo A · 13', k: 'formula' },
{ q: 'En el enfoque del producto, el valor añadido de cada empresa es la diferencia entre:', o: ['Beneficios brutos y amortizaciones.', 'Valor de las ventas y valor de las materias primas y bienes intermedios utilizados.', 'Ingresos y coste de todos los factores.', 'Las ventas de cada empresa.'], a: 1, e: 'VAB = ventas − consumos intermedios.', f: 'Examen 04/11/2024 · Modelo A · 14', k: 'formula' },
{ q: 'El gobierno aumenta las transferencias y reduce las compras de bienes y servicios en la misma cuantía:', o: ['Aumenta la renta disponible de las economías domésticas.', 'Aumenta la renta nacional.', 'Aumenta el PIB.', 'Aumenta la inversión pública.'], a: 0, e: '↑ TR → ↑ Yd. El PIB y la RN bajan (G es demanda, TR no).', f: 'Examen 04/11/2024 · Modelo A · 15', k: 'caso' },
{ q: 'Indique la afirmación correcta sobre la balanza de pagos:', o: ['El saldo de la BCF informa de si el país es deudor o acreedor frente al exterior.', 'VA > VP implica una posición deudora.', 'VP > VA implica una posición acreedora.', 'Un aumento de los activos implica siempre una posición acreedora.'], a: 0, e: 'VA > VP → acreedores; VA < VP → deudores.', f: 'Examen 04/11/2024 · Modelo A · 16', k: 'teoria' },
{ q: 'Sube en 2023 el precio de un bien de consumo producido en el interior:', o: ['No podemos asegurar que haya subido el IPC de 2023.', 'Sin duda subirá el IPC.', 'Sin duda subirá el deflactor.', 'La subida del deflactor será mayor que la del IPC.'], a: 0, e: 'Depende de la cesta y del resto de precios.', f: 'Examen 04/11/2024 · Modelo A · 17', k: 'caso' },
{ q: 'Una economía tiene superávit público e inversión privada superior al ahorro privado:', o: ['El sector exterior está en equilibrio.', 'La BCC tiene saldo positivo.', 'La BCC tiene saldo negativo.', 'Las tres opciones pueden ser correctas.'], a: 3, e: 'SBcc = (Sp − I) + SPP = (−) + (+): puede ser +, − o 0 según cuantías.', f: 'Examen 04/11/2024 · Modelo A · 18', k: 'caso' },
{ q: 'Señala la correcta:', o: ['El IPC y el deflactor son índices válidos para calcular la variación de precios.', 'El IPC incluye el coste de todo lo que compran las familias.', 'El deflactor es constante cada año.', 'Ambos incluyen toda la cesta del INE si no son importados.'], a: 0, e: 'Ambos sirven para la inflación.', f: 'Examen 04/11/2024 · Modelo A · 19', k: 'teoria' },
{ q: 'Aumentan 100 u.m. los impuestos indirectos netos y se reduce 100 u.m. el saldo de rentas primarias:', o: ['El PIBpm aumenta más que el PNBpm.', 'El PIBpm aumenta menos que el PNBpm.', 'El PIBpm aumenta y el PNBpm se mantiene constante.', 'El PIBpm no cambia y el PNBpm aumenta.'], a: 2, e: 'PIBpm +100; PNBpm = PIBpm + SBrp → +100 − 100 = 0.', f: 'Examen 04/11/2024 · Modelo A · 20', k: 'caso' },
{ q: 'Señala la afirmación FALSA:', o: ['El PIB a precios básicos siempre es mayor que el PIBpm porque incluye los impuestos indirectos netos.', 'Si las rentas netas con el exterior son positivas, el PNBpm es mayor que el PIBpm.', 'El valor añadido es la producción menos los consumos intermedios.', 'Si el PIB nominal crece un 0,8 % sin inflación, el real también crece un 0,8 %.'], a: 0, e: 'Al revés: PIBpm = PIBpb + impuestos netos.', f: 'Simulacro de examen · 28', k: 'formula' },
{ q: 'Maíz 80 (sin consumos intermedios); harina 100 usando 80 de maíz; tortitas 200 usando 100 de harina. El PIB es:', o: ['380', '200', '180', '560'], a: 1, e: '80 + (100 − 80) + (200 − 100) = 200 = valor del bien final.', f: 'Simulacro de examen · bonus 5', k: 'calculo' },
{ q: 'El IPC pasa de 124,95 a 131,58. La inflación es:', o: ['6,63 %', '5,30 %', '7,66 %', '3,02 %'], a: 1, e: '(131,58 − 124,95)/124,95 = 5,30 %.', f: 'Simulacro de examen · bonus 2', k: 'calculo' },
{ q: '¿Cómo se calcula el PIBpm desde el enfoque del gasto?', o: ['C + IB + G + X − M', 'C + IN + G + X − M', 'Σ VAB', 'RN + D'], a: 0, e: 'Inversión BRUTA y exportaciones netas.', f: 'Diapositivas T2', k: 'formula' },
{ q: 'La renta nacional es igual a…', o: ['PNNpm', 'PNNpb', 'PIBpb', 'PNBpb'], a: 1, e: 'Nacional, neta y a precios básicos.', f: 'Diapositivas T2', k: 'formula' },
{ q: 'El ahorro exterior se define como…', o: ['SBcc', '−SBcc', 'X − M', 'SBrp + SBrs'], a: 1, e: 'Si la BCC tiene déficit, el exterior nos presta (Sext > 0).', f: 'Diapositivas T2', k: 'formula' },
{ q: 'El saldo de la balanza por cuenta corriente es…', o: ['XN + SBrp + SBrs', 'XN − SBrp', 'X − M', 'BCF − BCK'], a: 0, e: 'Bienes y servicios + rentas primarias + rentas secundarias.', f: 'Diapositivas T2', k: 'formula' },
{ q: 'La venta de un piso de segunda mano por 200.000 €:', o: ['Aumenta el PIB en 200.000 €', 'No se incluye en el PIB (no se ha producido en el periodo)', 'Aumenta la inversión neta', 'Aumenta el consumo'], a: 1, e: 'Solo cuenta lo producido en el periodo (la comisión de la inmobiliaria sí sería producción).', f: 'Diapositivas T2', k: 'caso' },
{ q: 'Una empresa española paga dividendos a accionistas alemanes. ¿Qué cambia?', o: ['↓ PIB', '↓ SBrp y ↓ PNB; el PIB no cambia', '↓ SBrs y ↓ RND, sin cambiar la RN', 'Nada'], a: 1, e: 'Los dividendos son rentas primarias pagadas al exterior (RFE ↑).', f: 'Elaborada · T2', k: 'caso' },
{ q: 'El Estado sube el IVA y no cambia nada más (efecto contable directo):', o: ['↑ RN', '↑ PIBpm y ↑ RND; la RN no cambia', '↓ Yd', '↑ PIBpb'], a: 1, e: 'Los Ti separan pm de pb: la RN (pb) no los ve.', f: 'Elaborada · T2 (tabla de efectos)', k: 'caso' },
{ q: 'Un emigrante español en Suiza envía remesas a su familia en España:', o: ['↑ SBrp', '↑ SBrs → ↑ RND y ↑ Yd', '↑ PIB', '↑ RN'], a: 1, e: 'Transferencia corriente del exterior: renta secundaria.', f: 'Elaborada · T2', k: 'caso' },
{ q: 'Señala la afirmación FALSA:', o: ['El PIB a precios básicos siempre es mayor que el PIB a precios de mercado', 'Si las rentas netas con el exterior son positivas, PNBpm > PIBpm', 'El valor añadido es la producción menos los consumos intermedios', 'Sin inflación, el PIB nominal y el real crecen lo mismo'], a: 0, e: 'PIBpm = PIBpb + impuestos netos sobre los productos: normalmente PIBpm > PIBpb.', f: 'Simulacro UIB · P28', k: 'teoria' },
{ q: 'El IPC pasa de 124,95 a 131,58. La tasa de inflación es…', o: ['6,63 %', '5,30 %', '7,66 %', '3,02 %'], a: 1, e: '(131,58 − 124,95)/124,95 = 5,30 %.', f: 'Simulacro UIB · Bonus 2', k: 'calculo' },
{ q: 'Maíz 80 (sin consumos intermedios), harina 100 (usa 80 de maíz) y tortitas 200 (usa 100 de harina). El PIB es…', o: ['380', '200', '180', '560'], a: 1, e: 'Suma de valores añadidos: 80 + 20 + 100 = 200 = valor del bien final.', f: 'Simulacro UIB · Bonus 5', k: 'calculo' },
],

ejercicios: [
{ id: 'm2e1', t: 'Contabilidad nacional: PIBpm, RN y S = I', f: 'Examen 04/11/2024 · problema 1',
  enun: `<div class="tbl"><table><tbody>
<tr><td>Ahorro empresarial</td><td>350</td></tr><tr><td>Consumo privado</td><td>10.000</td></tr><tr><td>Cotizaciones sociales</td><td>250</td></tr><tr><td>Depreciación</td><td>1.000</td></tr><tr><td>Existencias de bienes de consumo al principio del periodo</td><td>500</td></tr><tr><td>Existencias de bienes de consumo al final del periodo</td><td>800</td></tr><tr><td>Gasto público</td><td>18.000</td></tr><tr><td>Impuestos directos</td><td>1.000</td></tr><tr><td>Intereses de la deuda pública</td><td>150</td></tr><tr><td>Inversión neta en capital fijo</td><td>500</td></tr><tr><td>Déficit de la balanza por cuenta corriente</td><td>3.550</td></tr><tr><td>Saldo presupuestario público</td><td>−16.800</td></tr><tr><td>Transferencias del gobierno a las familias</td><td>500</td></tr><tr><td>Saldo de la balanza de rentas primarias</td><td>−5.500</td></tr><tr><td>Saldo de la balanza de rentas secundarias</td><td>500</td></tr></tbody></table></div>
<p>a) PIBpm. b) Renta nacional. c) Demuestra que S = I. d) ¿Es el sector privado el que financia al sector público y al exterior?</p>`,
  pasos: [
    { tipo: 'casillas', c: 'a) PIBpm', q: 'Antes del PIB necesitas la inversión bruta y las exportaciones netas, que no te dan directamente.', campos: [{ l: 'Var. exist.', v: 300, fx: 'Ef − Ei' }, { l: 'IB', v: 1800, fx: 'INKF + Var. exist. + D' }, { l: 'XN', v: 1450, fx: 'SBcc − SBrp − SBrs' }, { l: 'PIBpm', v: 31250, fx: 'C + IB + G + XN' }],
      sol: ['Var. exist. = 800 − 500 = <b>300</b>.', 'IB = INKF + Var. exist. + D = 500 + 300 + 1.000 = <b>1.800</b>.', 'No te dan X ni M: SBcc = XN + SBrp + SBrs → −3.550 = XN − 5.500 + 500 → <b>XN = 1.450</b>. (Déficit de la BCC → SBcc negativo.)', 'PIBpm = 10.000 + 1.800 + 18.000 + 1.450 = <b>31.250</b>.'] },
    { tipo: 'casillas', c: 'b) Renta nacional', q: 'Falta un dato para pasar de pm a pb: búscalo en otra identidad.', campos: [{ l: 'Ti − Subv', v: 600, fx: 'Despejar del SPP = Td + TiN + Css − G − TR − Idp' }, { l: 'RN', v: 24150, fx: 'PIBpm + SBrp − D − (Ti − Subv)' }],
      sol: ['No te dan los impuestos indirectos: siempre que falte uno, sale del SPP.', '−16.800 = 1.000 + TiN + 250 − 18.000 − 500 − 150 → <b>TiN = 600</b>.', 'RN = PNNpb = 31.250 + (−5.500) − 1.000 − 600 = <b>24.150</b>.'] },
    { tipo: 'casillas', c: 'c) Ahorro = inversión', campos: [{ l: 'Yd', v: 23700, fx: 'RN − Bnd − Td − Css + TR + Idp + SBrs' }, { l: 'Sfam', v: 13700, fx: 'Yd − C' }, { l: 'SN', v: -2750, fx: 'Sfam + Bnd + SPP' }, { l: 'IN + SBcc', v: -2750, fx: '(INKF + Var. exist.) + SBcc' }],
      sol: ['Yd = 24.150 − 350 − 1.000 − 250 + 500 + 150 + 500 = <b>23.700</b>.', 'Sfam = 23.700 − 10.000 = <b>13.700</b>.', 'SN = Sfam + Semp + SPP = 13.700 + 350 − 16.800 = <b>−2.750</b>.', 'IN = INKF + Var. exist. = 500 + 300 = 800 → IN + SBcc = 800 − 3.550 = <b>−2.750</b> ✓ S = I.'] },
    { tipo: 'eleccion', c: 'd) ¿Quién financia a quién?', q: '¿Es el sector privado el que financia al sector público y al exterior?', o: ['Sí: el sector privado financia al público y al exterior.', 'No del todo: el SPP es negativo y lo financian el ahorro privado (Sp > 0) y el exterior (Sext = +3.550 > 0); somos deudores frente al exterior.', 'El sector público financia al privado.', 'El exterior está financiado por nosotros (somos acreedores).'], a: 1, e: 'SPP = −16.800 (déficit). Sp = 13.700 + 350 = 14.050 > 0 y Sext = −SBcc = +3.550 > 0: el sector privado y el exterior financian al público. El exterior no es financiado: es él quien nos presta.' },
    { tipo: 'puzle', c: 'Repaso: la fórmula de la RN', q: 'Construye la RN partiendo del PIBpm.', lhs: 'RN', sol: [['+', 'PIBpm'], ['+', 'SBrp'], ['−', 'D'], ['−', 'Ti'], ['+', 'Subv']], alt: [[['+', 'PIBpm'], ['+', 'RFN'], ['−', 'RFE'], ['−', 'D'], ['−', 'Ti'], ['+', 'Subv']]], e: 'Interior → nacional (+SBrp), bruto → neto (−D) y pm → pb (−Ti + Subv).' },
  ] },
{ id: 'm2e2', t: 'Renta nacional, renta familiar y S = I', f: 'Examen 04/11/2024 · problema 2 (= boletín T2 · problema 3)',
  enun: `<div class="tbl"><table><tbody>
<tr><td>Beneficio empresarial</td><td>5.000</td></tr><tr><td>Consumo privado</td><td>50.000</td></tr><tr><td>Cotizaciones sociales</td><td>8.000</td></tr><tr><td>Depreciación</td><td>3.000</td></tr><tr><td>Dividendos</td><td>1.000</td></tr><tr><td>Exportaciones de bienes y servicios</td><td>10.140</td></tr><tr><td>Importaciones de bienes y servicios</td><td>11.580</td></tr><tr><td>Gasto público</td><td>17.000</td></tr><tr><td>Impuestos directos</td><td>13.800</td></tr><tr><td>Impuestos indirectos netos de subvenciones</td><td>10.000</td></tr><tr><td>PIBpm</td><td>90.340</td></tr><tr><td>Renta nacional disponible</td><td>85.463</td></tr><tr><td>Sueldos pagados por el país a residentes en el extranjero</td><td>800</td></tr><tr><td>Sueldos percibidos por residentes por trabajos en el resto del mundo</td><td>800</td></tr><tr><td>Intereses y dividendos percibidos del resto del mundo</td><td>40</td></tr><tr><td>Intereses y dividendos pagados a residentes en el extranjero</td><td>140</td></tr><tr><td>Transferencias del gobierno a las familias</td><td>9.000</td></tr></tbody></table></div><p>No existen intereses de la deuda pública. a) Renta nacional. b) Renta familiar disponible. c) Comprueba S = I.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'a) Renta nacional', campos: [{ l: 'SBrp', v: -100, fx: 'RFN − RFE = (800 + 40) − (800 + 140)' }, { l: 'RN', v: 77240, fx: 'PIBpm + SBrp − D − (Ti − Subv)' }],
      sol: ['SBrp = RFN − RFE = (800 + 40) − (800 + 140) = <b>−100</b>. Los sueldos e intereses/dividendos son rentas primarias.', 'RN = 90.340 − 100 − 3.000 − 10.000 = <b>77.240</b>.'] },
    { tipo: 'casillas', c: 'b) Renta familiar disponible', q: 'Necesitas el saldo de rentas secundarias: sácalo de la RND.', campos: [{ l: 'SBrs', v: -1777, fx: 'RND − PNNpm = RND − (RN + TiN)' }, { l: 'Bnd', v: 4000, fx: 'Bº − dividendos' }, { l: 'Yd', v: 58663, fx: 'RN − Bnd − Td − Css + TR + SBrs' }],
      sol: ['RND = PNNpm + SBrs → 85.463 = (77.240 + 10.000) + SBrs → <b>SBrs = −1.777</b>.', 'Bnd = 5.000 − 1.000 = <b>4.000</b>.', 'Yd = 77.240 − 4.000 − 13.800 − 8.000 + 9.000 − 1.777 = <b>58.663</b> (no hay Idp).'] },
    { tipo: 'casillas', c: 'c) S = I', campos: [{ l: 'SPP', v: 5800, fx: 'Td + TiN + Css − G − TR' }, { l: 'Sfam', v: 8663, fx: 'Yd − C' }, { l: 'SN', v: 18463, fx: 'Sfam + Bnd + SPP' }, { l: 'IB', v: 24780, fx: 'PIBpm − C − G − XN' }, { l: 'IN', v: 21780, fx: 'IB − D' }, { l: 'SBcc', v: -3317, fx: 'XN + SBrp + SBrs' }],
      sol: ['SPP = 13.800 + 10.000 + 8.000 − 17.000 − 9.000 = <b>5.800</b>.', 'Sfam = 58.663 − 50.000 = <b>8.663</b>; SN = 8.663 + 4.000 + 5.800 = <b>18.463</b>.', 'XN = 10.140 − 11.580 = −1.440 → IB = 90.340 − 50.000 − 17.000 + 1.440 = <b>24.780</b>; IN = <b>21.780</b>.', 'SBcc = −1.440 − 100 − 1.777 = <b>−3.317</b> → IN + SBcc = 21.780 − 3.317 = 18.463 ✓.'] },
    { tipo: 'puzle', c: 'Repaso: renta familiar disponible', q: 'Construye la Yd desde la RN.', lhs: 'Yd', sol: [['+', 'RN'], ['−', 'Bnd'], ['−', 'Td'], ['−', 'Css'], ['+', 'TR'], ['+', 'Idp'], ['+', 'SBrs']], e: 'Se quita lo que no reparten las empresas (Bnd) y lo que se lleva el Estado (Td, Css), y se suma lo que reciben las familias (TR, Idp, transferencias del exterior).' },
  ] },
{ id: 'm2e3', t: 'PIBpm, RN y Yd con datos que sobran', f: 'Boletín T2 · problema 1 (datos de la resolución)',
  enun: `<div class="tbl"><table><tbody>
<tr><td>Consumo privado</td><td>8.525</td></tr><tr><td>Formación bruta de capital fijo</td><td>6.415</td></tr><tr><td>Variación de existencias</td><td>−50</td></tr><tr><td>Gasto público</td><td>7.285</td></tr><tr><td>Saldo de la balanza por cuenta corriente</td><td>2.425</td></tr><tr><td>Saldo de la balanza de rentas primarias</td><td>−625</td></tr><tr><td>Saldo de la balanza de rentas secundarias</td><td>−575</td></tr><tr><td>Depreciación</td><td>1.340</td></tr><tr><td>Impuestos indirectos</td><td>3.525</td></tr><tr><td>Subvenciones</td><td>135</td></tr><tr><td>Beneficios empresariales</td><td>2.600</td></tr><tr><td>Dividendos</td><td>2.450</td></tr><tr><td>Impuestos directos</td><td>500</td></tr><tr><td>Cotizaciones sociales</td><td>100</td></tr><tr><td>Transferencias a las familias</td><td>2.000</td></tr><tr><td>Intereses de la deuda pública</td><td>350</td></tr></tbody></table></div><p>a) PIBpm. b) RN. c) Yd. (En el boletín también aparecen salarios y el SPP: no hacen falta.)</p>`,
  pasos: [
    { tipo: 'casillas', c: 'a) PIBpm', campos: [{ l: 'IB', v: 6365, fx: 'FBCF + Var. exist.' }, { l: 'XN', v: 3625, fx: 'SBcc − SBrp − SBrs' }, { l: 'PIBpm', v: 25800, fx: 'C + IB + G + XN' }],
      sol: ['IB = 6.415 − 50 = <b>6.365</b>.', 'XN = 2.425 − (−625) − (−575) = <b>3.625</b>.', 'PIBpm = 8.525 + 6.365 + 7.285 + 3.625 = <b>25.800</b>.'] },
    { tipo: 'casillas', c: 'b) RN', campos: [{ l: 'RN', v: 20445, fx: 'PIBpm + SBrp − D − (Ti − Subv)' }], sol: ['RN = 25.800 − 625 − 1.340 − (3.525 − 135) = <b>20.445</b>.'] },
    { tipo: 'casillas', c: 'c) Yd', campos: [{ l: 'Bnd', v: 150, fx: 'Bº − dividendos' }, { l: 'Yd', v: 21470, fx: 'RN − Bnd − Td − Css + TR + Idp + SBrs' }],
      sol: ['Bnd = 2.600 − 2.450 = <b>150</b>.', 'Yd = 20.445 − 150 − 500 − 100 + 2.000 + 350 − 575 = <b>21.470</b>.'], e: 'No hace falta usar todos los datos.' },
  ] },
{ id: 'm2e4', t: 'PNBpm sin conocer XN ni SBrp por separado', f: 'Boletín T2 · problema 4 (datos de la resolución)',
  enun: `<div class="tbl"><table><tbody>
<tr><td>Consumo privado</td><td>8.000</td></tr><tr><td>FBCF</td><td>350</td></tr><tr><td>Variación de existencias</td><td>80</td></tr><tr><td>Depreciación</td><td>25</td></tr><tr><td>Impuestos directos</td><td>525</td></tr><tr><td>Impuestos indirectos</td><td>120</td></tr><tr><td>Subvenciones</td><td>40</td></tr><tr><td>Cotizaciones sociales</td><td>200</td></tr><tr><td>Transferencias a las familias</td><td>105</td></tr><tr><td>Intereses de la deuda pública</td><td>20</td></tr><tr><td>Saldo presupuestario público</td><td>500</td></tr><tr><td>Saldo de la BCC</td><td>3.000</td></tr><tr><td>Saldo de rentas secundarias</td><td>1.000</td></tr><tr><td>Beneficios no distribuidos</td><td>150</td></tr></tbody></table></div><p>a) PNBpm. b) RND. c) Yd. d) S = I.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Datos que faltan', campos: [{ l: 'G', v: 180, fx: 'Despejar del SPP' }, { l: 'IB', v: 430, fx: 'FBCF + Var. exist.' }, { l: 'XN + SBrp', v: 2000, fx: 'SBcc − SBrs' }],
      sol: ['500 = 525 + (120 − 40) + 200 − G − 105 − 20 → <b>G = 180</b>.', 'IB = 350 + 80 = <b>430</b> → IN = 405.', 'No conoces XN ni SBrp por separado, pero sí su suma: XN + SBrp = 3.000 − 1.000 = <b>2.000</b>.'] },
    { tipo: 'casillas', c: 'a) PNBpm · b) RND · c) Yd', campos: [{ l: 'PNBpm', v: 10610, fx: 'C + IB + G + (XN + SBrp)' }, { l: 'RND', v: 11585, fx: 'PNNpm + SBrs' }, { l: 'RN', v: 10505, fx: 'PNNpm − (Ti − Subv)' }, { l: 'Yd', v: 10755, fx: 'RN − Bnd − Td − Css + TR + Idp + SBrs' }],
      sol: ['PNBpm = PIBpm + SBrp = 8.000 + 430 + 180 + 2.000 = <b>10.610</b>.', 'PNNpm = 10.610 − 25 = 10.585 → RND = 10.585 + 1.000 = <b>11.585</b>.', 'RN = 10.585 − 80 = <b>10.505</b>.', 'Yd = 10.505 − 150 − 525 − 200 + 105 + 20 + 1.000 = <b>10.755</b>.'] },
    { tipo: 'casillas', c: 'd) S = I', campos: [{ l: 'SN', v: 3405, fx: '(Yd − C) + Bnd + SPP' }, { l: 'IN + SBcc', v: 3405, fx: '405 + 3.000' }],
      sol: ['SN = (10.755 − 8.000) + 150 + 500 = <b>3.405</b>.', 'IN + SBcc = 405 + 3.000 = <b>3.405</b> ✓. Superávit exterior: prestamos al resto del mundo.'] },
  ] },
{ id: 'm2e5', t: 'De la RN “hacia arriba”', f: 'Boletín T2 · problema 5 (datos de la resolución)',
  enun: `<div class="tbl"><table><tbody>
<tr><td>Renta nacional</td><td>1.200</td></tr><tr><td>Inversión bruta</td><td>500</td></tr><tr><td>Inversión neta</td><td>400</td></tr><tr><td>Rentas de factores nacionales en el exterior</td><td>100</td></tr><tr><td>Rentas de factores extranjeros en el interior</td><td>80</td></tr><tr><td>Impuestos indirectos</td><td>80</td></tr><tr><td>Subvenciones</td><td>40</td></tr><tr><td>Impuestos directos</td><td>30</td></tr><tr><td>Cotizaciones sociales</td><td>20</td></tr><tr><td>Gasto público</td><td>100</td></tr><tr><td>Saldo presupuestario público</td><td>−400</td></tr><tr><td>Beneficios empresariales</td><td>45</td></tr><tr><td>Dividendos</td><td>20</td></tr><tr><td>Transferencias netas del exterior (SBrs)</td><td>30</td></tr><tr><td>Consumo privado</td><td>150</td></tr></tbody></table></div><p>a) PIBpm. b) Yd. c) Saldo comercial. d) Ahorro nacional y S = I. No hay intereses de la deuda.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'a) PIBpm', campos: [{ l: 'D', v: 100, fx: 'IB − IN' }, { l: 'SBrp', v: 20, fx: 'RFN − RFE' }, { l: 'PIBpm', v: 1320, fx: 'RN + D + (Ti − Subv) − SBrp' }],
      sol: ['D = 500 − 400 = <b>100</b>; SBrp = 100 − 80 = <b>20</b>; TiN = 80 − 40 = 40.', 'PIBpm = 1.200 + 100 + 40 − 20 = <b>1.320</b>.'] },
    { tipo: 'casillas', c: 'b) Yd', campos: [{ l: 'TR', v: 390, fx: 'Despejar del SPP = Td + TiN + Css − G − TR' }, { l: 'Yd', v: 1545, fx: 'RN − Bnd − Td − Css + TR + SBrs' }],
      sol: ['−400 = 30 + 40 + 20 − 100 − TR → <b>TR = 390</b>.', 'Bnd = 45 − 20 = 25 → Yd = 1.200 − 25 − 30 − 20 + 390 + 30 = <b>1.545</b>.'] },
    { tipo: 'casillas', c: 'c) Saldo comercial · d) Ahorro nacional', campos: [{ l: 'XN', v: 570, fx: 'PIBpm − C − IB − G' }, { l: 'SN', v: 1020, fx: '(Yd − C) + Bnd + SPP' }, { l: 'IN + SBcc', v: 1020, fx: 'IN + (XN + SBrp + SBrs)' }],
      sol: ['XN = 1.320 − 150 − 500 − 100 = <b>570</b>.', 'SN = (1.545 − 150) + 25 − 400 = <b>1.020</b>.', 'IN + SBcc = 400 + (570 + 20 + 30) = <b>1.020</b> ✓.'] },
  ] },
{ id: 'm2e6', t: 'La RN “hacia atrás” desde la Yd', f: 'Boletín T2 · problema 2 (datos de la resolución)',
  enun: `<div class="tbl"><table><tbody>
<tr><td>Consumo privado</td><td>1.750</td></tr><tr><td>FBCF</td><td>820</td></tr><tr><td>Formación neta de capital fijo</td><td>600</td></tr><tr><td>Variación de existencias</td><td>150</td></tr><tr><td>Gasto público</td><td>1.250</td></tr><tr><td>Saldo comercial</td><td>−850</td></tr><tr><td>Ahorro de las familias</td><td>500</td></tr><tr><td>Ahorro nacional</td><td>−400</td></tr><tr><td>Saldo presupuestario público</td><td>−1.000</td></tr><tr><td>Ingresos públicos (Td + Css + Ti)</td><td>760</td></tr><tr><td>Impuestos indirectos</td><td>310</td></tr><tr><td>Subvenciones</td><td>10</td></tr><tr><td>Saldo de rentas secundarias</td><td>500</td></tr></tbody></table></div><p>a) RN. b) Saldo de rentas primarias. c) S = I.</p>`,
  pasos: [
    { tipo: 'casillas', c: 'Pasos previos', campos: [{ l: 'D', v: 220, fx: 'FBCF − FNCF' }, { l: 'PIBpm', v: 3120, fx: 'C + IB + G + XN' }, { l: 'Bnd', v: 100, fx: 'SN − Sfam − SPP' }, { l: 'Yd', v: 2250, fx: 'C + Sfam' }, { l: 'TR + Idp', v: 500, fx: 'Gastos públicos − G − Subv' }],
      sol: ['D = 820 − 600 = <b>220</b>; IB = 820 + 150 = 970; IN = 750.', 'PIBpm = 1.750 + 970 + 1.250 − 850 = <b>3.120</b>.', 'SN = Sfam + Bnd + SPP → −400 = 500 + Bnd − 1.000 → <b>Bnd = 100</b>.', 'Yd = C + Sfam = 1.750 + 500 = <b>2.250</b>.', 'Td + Css = 760 − 310 = 450; gastos = ingresos − SPP = 760 + 1.000 = 1.760 = G + TR + Subv + Idp → <b>TR + Idp = 500</b>.'] },
    { tipo: 'casillas', c: 'a) RN · b) SBrp · c) S = I', campos: [{ l: 'RN', v: 1800, fx: 'Yd + Bnd + Td + Css − (TR + Idp) − SBrs' }, { l: 'SBrp', v: -800, fx: 'Despejar de RN = PIBpm + SBrp − D − TiN' }, { l: 'IN + SBcc', v: -400, fx: 'IN + (XN + SBrp + SBrs)' }],
      sol: ['RN = 2.250 + 100 + 450 − 500 − 500 = <b>1.800</b>.', '1.800 = 3.120 + SBrp − 220 − (310 − 10) → <b>SBrp = −800</b>.', 'SBcc = −850 − 800 + 500 = −1.150 → IN + SBcc = 750 − 1.150 = <b>−400</b> = SN ✓.'] },
  ] },
{ id: 'm2e7', t: 'Fórmulas de contabilidad nacional (puzle)', f: 'Esquema T2',
  enun: `<p>Construye cada fórmula eligiendo el signo y la variable. Si te equivocas, te digo qué término sobra, cuál falta o cuál lleva el signo cambiado.</p>`,
  pasos: [
    { tipo: 'puzle', c: 'PIBpm por el gasto', lhs: 'PIBpm', sol: [['+', 'C'], ['+', 'IB'], ['+', 'G'], ['+', 'XN']], alt: [[['+', 'C'], ['+', 'IB'], ['+', 'G'], ['+', 'X'], ['−', 'M']]], e: 'Inversión bruta. Si no tienes XN, sácalo de la SBcc.' },
    { tipo: 'puzle', c: 'PIBpm por la renta', lhs: 'PIBpm', sol: [['+', 'RN'], ['+', 'D'], ['+', 'Ti'], ['−', 'Subv'], ['−', 'SBrp']], e: 'El camino inverso al de la RN.' },
    { tipo: 'puzle', c: 'PNBpm', lhs: 'PNBpm', sol: [['+', 'PIBpm'], ['+', 'RFN'], ['−', 'RFE']], alt: [[['+', 'PIBpm'], ['+', 'SBrp']]], e: 'Interior → nacional.' },
    { tipo: 'puzle', c: 'Renta nacional disponible', lhs: 'RND', sol: [['+', 'PNNpm'], ['+', 'SBrs']], e: 'A precios de mercado: no se restan los impuestos indirectos.' },
    { tipo: 'puzle', c: 'Saldo presupuestario público', lhs: 'SPP', sol: [['+', 'Td'], ['+', 'Ti'], ['+', 'Css'], ['−', 'Subv'], ['−', 'G'], ['−', 'TR'], ['−', 'Idp']], e: 'Ingresos (impuestos y cotizaciones) menos gastos (G, TR, Subv, Idp).' },
    { tipo: 'puzle', c: 'Ahorro público corriente', lhs: 'SPC', sol: [['+', 'SPP'], ['+', 'IP']], pista: 'Parte del SPP.', e: 'SPC = T + Css − CP − TR − Subv − Idp: respecto al SPP se deja de restar la inversión pública.' },
    { tipo: 'puzle', c: 'Saldo de la balanza por cuenta corriente', lhs: 'SBcc', sol: [['+', 'XN'], ['+', 'SBrp'], ['+', 'SBrs']] },
    { tipo: 'puzle', c: 'Ahorro nacional (por los sectores)', lhs: 'SN', sol: [['+', 'Sfam'], ['+', 'Bnd'], ['+', 'SPP']], e: 'Familias + empresas (Bnd) + Estado.' },
    { tipo: 'puzle', c: 'Ahorro nacional (lo que financia)', lhs: 'SN', sol: [['+', 'IN'], ['+', 'SBcc']], alt: [[['+', 'IN'], ['−', 'Sext']]], e: 'Equivale a Spriv + SPP + Sext = IN.' },
    { tipo: 'puzle', c: 'Inversión bruta', lhs: 'IB', sol: [['+', 'FBCF'], ['+', 'Var. exist.']], alt: [[['+', 'IN'], ['+', 'D']]] },
  ] },
],
});
