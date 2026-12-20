CFS.temas.push({
n: 2, id: 't2', listo: true, tex: 'mosaico',
titulo: 'Ampliaciones y reducciones de capital',
sub: 'Derecho de preferencia, aumentos, reducciones por pérdidas y operación acordeón',
formulas: ['Nº acciones nuevas × VE', 'Pérdidas − reservas aplicadas', '3/2 × PN', 'VC deuda − VR deuda', 'Gasto × 25%', 'CS × 10%', 'Saldo de (129)'],

explicacion: [
{ t: '1. Normativa legal', html: `
<h4>Ampliaciones de capital</h4>
<p>Arts. <b>295 a 316 TRLSC</b>, arts. 165 a 169 del RRM y la <b>Resolución del ICAC de 5 de marzo de 2019</b> (presentación de instrumentos financieros y aspectos contables de la regulación mercantil).</p>
<div class="tbl"><table><thead><tr><th>Requisitos legales</th><th>Requisitos económicos</th></tr></thead><tbody>
<tr><td>Aprobación de la junta general, con informe que justifique la propuesta, convocatoria con los puntos a modificar, derecho de los socios a los documentos y quórum reforzado (arts. 194 y 201)</td><td>Suscripción total de las acciones emitidas, o previsión expresa de suscripción incompleta</td></tr>
<tr><td>Inscripción en el RM y publicación en el BORME: <b>6 meses</b> desde la suscripción; si cotiza, <b>1 año</b> desde el fin del periodo de suscripción</td><td>Desembolso mínimo legal: SA, 25 % del nominal y 100 % de la prima; SL, 100 %</td></tr>
</tbody></table></div>
<h4>Reducciones de capital</h4>
<p>Arts. <b>317 a 342 TRLSC</b>, arts. 170 a 173 del RRM y la RICAC de 5/3/2019. Requisitos:</p>
<ul><li>Acuerdo de la junta general formalizado en <b>escritura pública</b> <span class="ley">art. 318</span>.</li><li>Inscripción de la escritura en el Registro Mercantil.</li><li>En la SA, publicación en el <b>BORME</b> y en la web de la sociedad o, si no tiene, en un periódico de gran circulación de la provincia <span class="ley">art. 319</span>.</li></ul>` },

{ t: '2. El derecho de preferencia', html: `
<p>Es el derecho del antiguo accionista a <b>mantener su porcentaje de participación</b> en la sociedad. Tiene naturaleza <b>mixta</b>:</p>
<ul><li><b>Política</b>: conserva su porcentaje de voto.</li><li><b>Económica</b>: corrige la pérdida de valor de sus acciones por el «efecto dilución».</li></ul>
<p>Es proporcional al valor nominal de las acciones que ya posee. Se regula en los <b>arts. 304 a 308 TRLSC</b>.</p>
<h4>Valores de la acción</h4>
<ul>
<li><b>Valor nominal</b> = Capital social / Nº de acciones: la parte del capital que representa cada título.</li>
<li><b>Valor de emisión</b> = VN + prima de emisión: el precio de adquisición al suscribir.</li>
<li><b>Valor teórico o contable</b> = Patrimonio neto / Nº de acciones = (Activo − Pasivo) / Nº de acciones.</li>
<li><b>Valor de mercado</b> = VN × cotización: el precio en el mercado secundario.</li>
</ul>
<h4>Valoración económica del derecho (D)</h4>
<ul>
<li><b>Según balance</b>: D = Vt − Vt'. Vt es el valor teórico antes de la ampliación y Vt', el posterior.</li>
<li><b>Según mercado</b>: D = n × (Vc − Ve) / (a + n). n = acciones nuevas; a = antiguas; Vc = cotización de las antiguas; Ve = valor de emisión de las nuevas.</li>
<li><b>Coste teórico para cada accionista</b>: D = n × (P. adq. − Ve) / (a + n), donde P. adq. es lo que pagó por su acción antigua.</li>
</ul>
<div class="note"><b>Ejemplo según balance.</b> CS de 100.000 € (2.000 acciones de 50 €), reservas de 50.000 € y PN de 150.000 €: Vt = 75 €. Ampliación 1×1 a la par (100.000 €): PN de 250.000 € entre 4.000 acciones, Vt' = 62,5 €. <b>D = 75 − 62,5 = 12,5 €.</b></div>
<div class="note"><b>Ejemplo según mercado.</b> Ampliación 2 nuevas × 3 antiguas; VN 10 € emitidas al 110 % (Ve = 11) y cotización al 150 % (Vc = 15). <b>D = 2 × (15 − 11) / (3 + 2) = 1,6 €.</b></div>
<h4>¿Cuándo hay derecho de preferencia?</h4>
<ul>
<li><b>Sí</b>: en las ampliaciones dinerarias con <b>emisión de nuevas acciones</b> y en las <b>parcialmente liberadas</b>.</li>
<li><b>No</b>: si se amplía <b>aumentando el nominal</b> (no hay dilución), en las aportaciones no dinerarias, en la compensación de créditos y en la absorción de otra sociedad (las acciones son para el canje).</li>
<li>En las <b>totalmente liberadas</b> hay <b>derecho de asignación gratuita</b>.</li>
</ul>` },

{ t: '3. El aumento de capital social', html: `
<h4>3.1 Condiciones generales</h4>
<p>Dos procedimientos: <b>emisión de nuevas acciones</b> o <b>aumento del valor nominal</b> de las existentes.</p>
<ul>
<li><b>Aprobación en junta</b> <span class="ley">art. 296.1</span>: informe escrito que justifique la modificación, puntos a modificar en la convocatoria, derecho de inspección y quórum especial (arts. 194 y 201).
  <ul><li>1ª convocatoria: 50 % del capital, y se decide por mayoría.</li><li>2ª convocatoria: 25 %. Si concurre más del 50 %, basta la mayoría; si concurre menos, hacen falta 2/3.</li><li>Si se aumenta el nominal, hace falta <b>unanimidad</b>, salvo que la ampliación sea totalmente liberada.</li></ul></li>
<li><b>Inscripción y BORME</b> <span class="ley">art. 290 TRLSC y 166 RRM</span>: 6 meses desde la suscripción; 1 año si cotiza.</li>
<li><b>Requisitos económicos</b>: suscripción total (en la SA puede preverse la suscripción incompleta) y desembolso mínimo (SA, 25 % del VN + 100 % de la prima; SL, 100 %).</li>
</ul>
<p><b>Contraprestaciones posibles</b>: aportaciones dinerarias o no dinerarias (arts. 299-300), compensación de créditos (art. 301), conversión de obligaciones (art. 302, no se desarrolla), cargo a reservas (art. 303) y absorción de otra sociedad (Ley 3/2009).</p>
<h4>3.2 Nuevas aportaciones dinerarias <span class="ley">art. 299</span></h4>
<ul><li>Las acciones anteriores deben estar <b>totalmente desembolsadas</b>, salvo un máximo del <b>3 % del capital</b> (acciones en mora).</li><li>Puede hacerse con nuevas acciones o aumentando el nominal.</li><li><b>Aumenta el patrimonio neto.</b></li><li>Hay derecho de preferencia si hay efecto dilución; no lo hay si se aumenta el nominal.</li></ul>
<p>Asientos: emisión (190) a (194); suscripción y desembolso (572) y (1034) a (190); inscripción (194) a (100) y (110); reclasificación (1030) a (1034).</p>
<h4>3.3 Nuevas aportaciones no dinerarias</h4>
<ul><li>Dos informes: el de los <b>administradores</b> (art. 300), en SA y SL, y el del <b>experto</b> nombrado por el RM (art. 67), solo en la SA.</li><li>Desembolso íntegro en un máximo de <b>5 años</b> (SA).</li><li>Con nuevas acciones. No hace falta que las antiguas estén totalmente desembolsadas.</li><li>Aumenta el PN. <b>No hay derecho de preferencia</b>, pero debería haber prima por la diferencia con el valor teórico contable.</li></ul>
<p>Asientos: emisión; suscripción con (x) bienes y (1044) a (190); inscripción; reclasificación (1040) a (1044); entrega (x) a (1040).</p>
<h4>3.4 Compensación de créditos <span class="ley">art. 301</span></h4>
<ul>
<li><b>SA</b>: al menos el <b>25 %</b> de los créditos debe ser <b>líquido, vencido y exigible</b>, y el resto debe vencer en un máximo de <b>5 años</b>. Hace falta una <b>certificación del auditor</b> de la sociedad (o de uno nombrado por el RM) que acredite los datos de los créditos.</li>
<li><b>SL</b>: el <b>100 %</b> del crédito debe ser líquido y exigible.</li>
<li>En ambas: <b>informe del órgano de administración</b> a disposición de los socios (naturaleza de los créditos, identidad de los aportantes, número de acciones, cuantía y concordancia con la contabilidad).</li>
<li>Se emiten nuevos títulos, aumenta el PN y no hay derecho de preferencia.</li>
</ul>
<div class="note"><b>Valoración (RICAC 5/3/2019, art. 33).</b> El aumento de fondos propios se registra por el <b>valor razonable (VR)</b> de la deuda que se cancela. La diferencia entre el <b>valor en libros (VC)</b> y el VR es un <b>resultado financiero</b> (769 si es ingreso). Si el aumento de capital y prima se acuerda por el VC, ese resultado se registra contra la <b>(110) Prima de emisión</b>.
<ul><li><b>Ejemplo A</b> (VR 80, VC 100, ampliación a la par por el VR): deudas 100 a (190) 80 y (769) 20; inscripción (194) a (100) 80.</li>
<li><b>Ejemplo B</b> (ampliación por el VC: CS 90 y prima 10): deudas 100 a (190) 100; inscripción (194) 100 a (100) 90 y (110) 10; ajuste (110) 20 a (769) 20.</li></ul></div>
<h4>3.5 Ampliación con cargo a reservas <span class="ley">art. 303</span></h4>
<ul>
<li><b>Totalmente liberada</b>: todo con cargo a reservas. El <b>PN no cambia</b>. Hay derecho de <b>asignación</b>.</li>
<li><b>Parcialmente liberada</b>: una parte con reservas y el resto con aportaciones. El PN aumenta por las aportaciones. Hay <b>derecho de preferencia</b>.</li>
<li><b>Reservas utilizables</b>: las de libre disposición, la prima de emisión y la reserva legal. En la SL, toda la reserva legal. En la SA, <b>solo la parte que exceda del 10 % del capital ya aumentado</b>.</li>
<li>Balance aprobado con una antigüedad máxima de <b>6 meses</b> antes del acuerdo, verificado por auditor (si no hay obligación de auditar, por uno que nombre el registrador).</li>
<li>Los gastos de una ampliación totalmente liberada van a <b>pérdidas y ganancias</b>, no a reservas (art. 6, RICAC 2019), porque los fondos propios no cambian.</li>
</ul>
<div class="note"><b>Ampliación liberada máxima en una SA.</b> Si x es la ampliación, la reserva legal que puede usarse es RL − 10 % × (CS + x). Se resuelve x = Prima + RV + [RL − 0,10 × (CS + x)]. <b>No pueden usarse</b> los resultados del ejercicio aún no aprobados.</div>
<h4>3.6 Absorción de otra sociedad</h4>
<p>Se emiten nuevas acciones a cambio de los bienes, derechos y obligaciones recibidos: patrimonio total en la <b>fusión</b> (arts. 22-67 de la Ley 3/2009) o parcial en la <b>escisión</b> (arts. 68-80). El PN aumenta por el valor del patrimonio adquirido y <b>no hay derecho de preferencia</b>. Asiento: (x) activos a (190) y (x) pasivos.</p>` },

{ t: '4. La reducción de capital social', html: `
<h4>4.1 Condiciones</h4>
<ul>
<li><b>Acuerdo de la junta</b> <span class="ley">art. 318.2</span>, que fije la cuantía, la finalidad, el procedimiento, el plazo de ejecución y, en su caso, el reembolso a los accionistas.</li>
<li><b>Inscripción</b> de la escritura, con el importe y la identificación de las acciones amortizadas o la reducción del nominal. <b>Publicación</b> en el BORME y en la web de la sociedad o en un periódico <span class="ley">art. 319</span>.</li>
<li>Si la reducción no afecta por igual a todas las acciones, hace falta además el acuerdo de la mayoría de los accionistas afectados.</li>
</ul>
<h4>4.2 Procedimientos y modalidades <span class="ley">art. 317</span></h4>
<p>Se hace <b>disminuyendo el nominal</b>, <b>amortizando acciones</b> o <b>agrupándolas para canjearlas</b>. Las finalidades pueden ser: devolver aportaciones, condonar dividendos pasivos (solo en la SA), constituir o incrementar reservas, o <b>restablecer el equilibrio entre capital y patrimonio neto</b> tras pérdidas.</p>
<p>Los acreedores de la SA tienen <b>derecho de oposición</b> (art. 334); en la SL, solo si lo prevén los estatutos (art. 333).</p>
<h4>4.3 Reducción para compensar pérdidas</h4>
<p>Es el <b>saneamiento</b>: se eliminan contablemente los resultados negativos con cargo a reservas y a capital. Rige el <b>principio de paridad de trato</b> (art. 320). <b>No hay derecho de oposición</b> de los acreedores y el <b>PN no cambia</b>.</p>
<ul>
<li>Antes deben usarse las <b>reservas de libre disposición</b>.</li>
<li><b>SA</b>: después de la reducción, la reserva legal <b>no puede superar el 10 % del nuevo capital</b> (RL' ≤ 10 % CS') <span class="ley">art. 322</span>.</li>
<li><b>SL</b>: no se puede reducir el capital por pérdidas mientras haya <b>cualquier clase de reservas</b>, así que hay que agotarlas todas, incluida la legal <span class="ley">art. 322</span>.</li>
<li>Balance aprobado por la junta, auditado, de los 6 meses anteriores.</li>
<li>No puede dar lugar a reembolsos ni a condonar dividendos pasivos.</li>
<li><b>Para repartir dividendos después</b> deben cumplirse <b>RL' ≥ 10 % CS'</b> <span class="ley">art. 326</span> y <b>PN mercantil ≥ CS'</b> <span class="ley">art. 273</span>.</li>
</ul>
<div class="tbl"><table><thead><tr><th>Situación (SA)</th><th>Condición</th><th>Consecuencia</th></tr></thead><tbody>
<tr><td>Reducción <b>obligatoria</b> <span class="ley">art. 327</span></td><td>PN mercantil &lt; 2/3 del CS, y pasa <b>un ejercicio</b> sin recuperarse</td><td>Reducir el capital</td></tr>
<tr><td><b>Disolución</b> obligatoria <span class="ley">art. 363.1.e</span></td><td>PN mercantil &lt; 1/2 del CS</td><td>Disolver en 2 meses, salvo que se amplíe o se reduzca el capital lo suficiente</td></tr>
</tbody></table></div>
<p>El art. 327 solo se aplica a la SA. Una SL con un PN entre 1/2 y 2/3 del CS no está en causa de reducción obligatoria.</p>
<p><b>Moratorias</b>: el RDL 7/2026 permite no computar las pérdidas de 2020 y 2021 a efectos de la disolución hasta el cierre del ejercicio que empiece en 2026. El RDL 1/2025 excluye las pérdidas de la DANA hasta el mismo ejercicio, informándolo en la memoria.</p>
<p><b>Asiento tipo</b>: (100) Capital social, (110) Prima, (112) Reserva legal y (113) Reservas voluntarias <b>a</b> (121) Resultados negativos de ejercicios anteriores.</p>
<div class="note"><b>Presentación (RICAC 2019, art. 36; BOICAC 134/2023).</b> La reducción acordada en un ejercicio se muestra en el balance de ese ejercicio si la escritura se inscribe <b>antes de formular las cuentas</b>, dentro del plazo legal. Se registra en el ejercicio en que la junta la acuerda.</div>
<h4>Ecuaciones de la reducción por pérdidas</h4>
<ul>
<li><b>Restablecer el equilibrio mínimo legal</b>: PN = 2/3 × CS', es decir, <b>CS' = 3/2 × PN</b>. Reducción = CS − CS'.</li>
<li><b>Compensar todas las pérdidas sin reparto futuro</b>: Pérdidas = Prima + RV + RL aplicada + reducción de CS. Si se aplica toda la RL, el nuevo CS es igual al PN.</li>
<li><b>Compensar todas las pérdidas y poder repartir dividendos</b>: RL − X = 10 % × (CS − Y) y X + Y = Pérdidas − RV − Prima, siendo X la RL aplicada e Y la reducción de capital.</li>
<li><b>Equilibrio con reparto futuro</b>: CS' = PN (art. 273) y RL' = 10 % × CS'.</li>
</ul>
<h4>4.4 Otras finalidades</h4>
<ul><li>Anular acciones en mora o duplicados no colocados.</li><li><b>Separación de accionistas</b> (reembolso, art. 356), por ejemplo por cambio del objeto social, traslado del domicilio al extranjero o transformación en colectiva o comanditaria (art. 346).</li><li>Adquirir acciones propias para amortizarlas (art. 338).</li></ul>` },

{ t: '5. Reducción y aumento simultáneos (operación acordeón)', html: `
<p>Si la reducción deja el capital <b>por debajo del mínimo legal</b> (arts. 343-345), la sociedad puede:</p>
<ol><li><b>Transformarse</b>, por ejemplo de SA a SL.</li><li>Hacer una <b>ampliación simultánea</b>, con estas condiciones:
<ul><li>reducción y ampliación acordadas en la <b>misma junta</b>;</li><li>se respeta el derecho de preferencia;</li><li>se inscriben <b>simultáneamente</b> en el RM;</li><li>la eficacia de la reducción queda condicionada a que se ejecute el aumento.</li></ul></li></ol>
<p>Es la «operación acordeón». Si la ampliación es por compensación de créditos, se aplican además los requisitos del art. 301.</p>` },

{ t: 'Anexo: patrimonio neto contable y mercantil', html: `
<p>Partiendo del <b>PN contable</b>, se hacen estos ajustes para obtener el PN mercantil a cada efecto:</p>
<div class="tbl"><table><thead><tr><th>Ajuste</th><th>Reparto de dividendos (art. 273)</th><th>Reducción obligatoria (art. 327)</th><th>Disolución (art. 363.1.e)</th></tr></thead><tbody>
<tr><td>+ CS suscrito no exigido</td><td>Sí</td><td>Sí</td><td>Sí</td></tr>
<tr><td>+ CS suscrito contabilizado como pasivo</td><td>Sí</td><td>Sí</td><td>Sí</td></tr>
<tr><td>+ Prima contabilizada como pasivo</td><td>Sí</td><td>Sí</td><td>Sí</td></tr>
<tr><td>− Ingresos imputados a PN (subvenciones…)</td><td><b>Sí</b></td><td>No</td><td>No</td></tr>
<tr><td>± Ajustes por cambios de valor de coberturas de flujos de efectivo</td><td>Sí</td><td>Sí</td><td>Sí</td></tr>
<tr><td>+ Préstamos participativos (art. 20 RDL 7/1996)</td><td>No</td><td><b>Sí</b></td><td><b>Sí</b></td></tr>
</tbody></table></div>
<p>El PN mercantil del art. 327 coincide con el del art. 363.1.e. Si hay gastos de I+D en el balance, no pueden repartirse beneficios salvo que las reservas disponibles sean al menos iguales a esos gastos.</p>
<div class="note"><b>Ejemplo (ejercicio 7).</b> PN contable de 0 €, con un préstamo participativo de 40.000 €: el PN mercantil a efectos del art. 363 es de 40.000 € &lt; 1/2 × 100.000 €, así que hay <b>causa de disolución</b>. Se resuelve ampliando el capital en ΔCS, con 40.000 + ΔCS = 1/2 × (100.000 + ΔCS): <b>ΔCS = 20.000 €</b> (200 € más de nominal por acción).</div>` }
],

esquema: {
intro: `<p>Este tema registra los <b>cambios en la cifra de capital</b>. Los <b>aumentos</b> pueden ser con dinero, con bienes, compensando deudas, con cargo a reservas o absorbiendo otra sociedad. Las <b>reducciones</b> sirven sobre todo para sanear pérdidas. Antes de registrar hay que <b>calcular</b>: el derecho de preferencia, la ampliación máxima liberada, la situación patrimonial (2/3 y 1/2 del CS) y la reducción necesaria.</p>`,
registros: [
  'Distribución del resultado negativo a (121)',
  'Ampliación con <b>aportaciones dinerarias</b> o <b>no dinerarias</b>',
  'Ampliación por <b>compensación de créditos</b> (VR frente a VC)',
  'Ampliación <b>totalmente o parcialmente liberada</b> (con cargo a reservas)',
  'Ampliación por <b>absorción</b> de otra sociedad',
  '<b>Reducción para compensar pérdidas</b>: equilibrio mínimo o compensación total, con o sin reparto futuro',
  '<b>Operación acordeón</b> y gastos (a reservas o a PyG)'
],
casos: [
{ k: 'A', t: 'Cálculos previos: valores y derecho de preferencia',
  tablas: [{ cab: ['Concepto', 'Fórmula'], filas: [
    ['Valor nominal', 'CS / Nº acciones'], ['Valor de emisión', 'VN + prima'], ['Valor teórico', 'PN / Nº acciones'], ['Valor de mercado', 'VN × % cotización'],
    ['D según balance', 'Vt antes − Vt después'], ['D según mercado', 'n × (Vc − Ve) / (a + n)'], ['Coste para el accionista', 'n × (P. adquisición − Ve) / (a + n)']] }] },
{ k: 'B', t: 'Ampliación con aportaciones dinerarias',
  nota: 'Requisito: acciones anteriores totalmente desembolsadas (salvo un 3 % del CS). Hay derecho de preferencia si se emiten acciones nuevas.',
  asientos: [
    { t: 'Por la emisión', cuando: 'Escritura', d: [['190', 'Nº acciones nuevas × VE']], h: [['194', 'Nº acciones nuevas × VE']] },
    { t: 'Por la suscripción y el desembolso', d: [['572', 'Nº nuevas × (25% VN + prima) en SA; × VE en SL'], ['1034', 'Nº nuevas × 75% VN']], h: [['190', 'Nº nuevas × VE']] },
    { t: 'Por la inscripción', d: [['194', 'Nº nuevas × VE']], h: [['100', 'Nº nuevas × VN'], ['110', 'Nº nuevas × (VE − VN)']] },
    { t: 'Por la reclasificación', d: [['1030', 'Saldo de (1034)']], h: [['1034', 'Saldo de (1034)']] },
    { t: 'Por los gastos de la ampliación', d: [['113', 'Notaría + registro'], ['472', 'Gastos × 21%']], h: [['4751', 'Honorarios × 15%'], ['572', 'Gastos + IVA − retención']] },
    { t: 'Por el efecto impositivo', d: [['6301', 'Gastos en reservas × t']], h: [['113', 'Gastos en reservas × t']] },
  ] },
{ k: 'C', t: 'Ampliación con aportaciones no dinerarias',
  nota: 'Informe de los administradores (SA y SL) y del experto del RM (solo SA). Sin derecho de preferencia. Plazo máximo de 5 años.',
  asientos: [
    { t: 'Por la emisión', d: [['190', 'Nº nuevas × VE']], h: [['194', 'Nº nuevas × VE']] },
    { t: 'Por la suscripción y la aportación inicial', d: [['21x', 'Bienes ya entregados'], ['1044', 'Parte pendiente']], h: [['190', 'Nº nuevas × VE']] },
    { t: 'Por la inscripción', d: [['194', 'Nº nuevas × VE']], h: [['100', 'Nº × VN'], ['110', 'Nº × (VE − VN)']] },
    { t: 'Por la reclasificación', d: [['1040', 'Saldo de (1044)']], h: [['1044', 'Saldo de (1044)']] },
    { t: 'Por la entrega pendiente', d: [['21x', 'Valoración del experto']], h: [['1040', 'Valoración del experto']] },
  ] },
{ k: 'D', t: 'Compensación de créditos',
  nota: 'SA: al menos el 25 % del crédito líquido, vencido y exigible; el resto, vencimiento máximo de 5 años; certificación del auditor. SL: el 100 % líquido y exigible. Se valora por el <b>VR de la deuda</b> (RICAC 2019, art. 33).',
  asientos: [
    { t: 'Por la emisión (ampliación por el VR de la deuda)', d: [['190', 'VR de la deuda']], h: [['194', 'VR de la deuda']] },
    { t: 'Por la compensación de las deudas', d: [['521', 'Parte a corto plazo (VC) (≥ 25 % vencida)'], ['171', 'Parte a largo plazo (VC) (≤ 5 años)']], h: [['190', 'VR de la deuda'], ['769', 'VC − VR (si VC > VR)']] },
    { t: 'Por la inscripción', d: [['194', 'VR de la deuda']], h: [['100', 'Nº × VN'], ['110', 'Nº × (VE − VN), si la hay']] },
    { t: 'Variante: ampliación acordada por el VC de la deuda (CS + prima = VC)', d: [['110', 'VC − VR']], h: [['769', 'VC − VR']], nota: 'El resultado financiero se registra contra la prima de emisión.' },
  ] },
{ k: 'E', t: 'Ampliación con cargo a reservas (liberada)',
  nota: 'Reservas utilizables: libre disposición, prima y reserva legal. En la SA, solo la RL que exceda del 10 % del CS ya aumentado; en la SL, toda. Balance auditado de menos de 6 meses. En la totalmente liberada, los gastos van a <b>PyG</b>.',
  asientos: [
    { t: 'Por la emisión', d: [['190', 'Nº nuevas × VE']], h: [['194', 'Nº nuevas × VE']] },
    { t: 'Totalmente liberada: por la asignación de los títulos', d: [['110', 'Prima disponible'], ['112', 'RL − 10% × (CS + ampliación) (SA)'], ['113', 'Resto con reservas voluntarias']], h: [['190', 'Nº nuevas × VE']] },
    { t: 'Parcialmente liberada: por la asignación y el desembolso', d: [['572', 'Parte dineraria desembolsada'], ['1034', 'Parte dineraria pendiente'], ['110', 'Prima aplicada'], ['112', 'RL aplicable'], ['113', 'RV aplicada']], h: [['190', 'Nº nuevas × VE']] },
    { t: 'Por la inscripción', d: [['194', 'Nº nuevas × VE']], h: [['100', 'Nº nuevas × VN'], ['110', 'Prima, si la hay']] },
    { t: 'Gastos de una ampliación totalmente liberada (no cambia el PN)', d: [['623', 'Notaría y registro'], ['472', 'Gastos × 21%']], h: [['4751', 'Honorarios × 15%'], ['572', 'Neto pagado']] },
  ],
  despues: '<b>Ampliación liberada máxima en una SA</b>: x = Prima + RV + RL − 10 % × (CS + x), así que x = (Prima + RV + RL − 0,1 × CS) / 1,1, ajustada a múltiplos del nominal y de la proporción.' },
{ k: 'F', t: 'Absorción de otra sociedad (fusión o escisión)',
  asientos: [
    { t: 'Por la emisión', d: [['190', 'Nº acciones para el canje × VE']], h: [['194', 'Nº acciones × VE']] },
    { t: 'Por la recepción del patrimonio', d: [['2xx', 'Activos recibidos (VR)']], h: [['190', 'Nº acciones × VE'], ['4xx', 'Pasivos asumidos']] },
    { t: 'Por la inscripción', d: [['194', 'Nº × VE']], h: [['100', 'Nº × VN'], ['110', 'Nº × (VE − VN)']] },
  ] },
{ k: 'G', t: 'Distribución del resultado negativo',
  asientos: [{ t: 'Por la aplicación de la pérdida del ejercicio (junta que aprueba las cuentas)', d: [['121', 'Pérdida del ejercicio']], h: [['129', 'Pérdida del ejercicio']], nota: 'El PN no cambia: es un traspaso entre cuentas de neto.' }] },
{ k: 'H', t: 'Reducción de capital para compensar pérdidas',
  nota: '<b>1º</b> Calcula el PN mercantil (anexo) y compáralo con 2/3 y con 1/2 del CS. <b>2º</b> Usa antes las reservas voluntarias y la prima. <b>3º</b> Reserva legal: en la SA, RL′ ≤ 10 % CS′; en la SL, agotarla.',
  asientos: [
    { t: 'Por la reducción (asiento único)', cuando: 'Fecha de inscripción, o la del acuerdo si se inscribe antes de formular', d: [['113', 'Saldo de las reservas voluntarias'], ['110', 'Saldo de la prima'], ['112', 'RL aplicada'], ['100', 'Reducción de CS (según el caso)']], h: [['121', 'Pérdidas compensadas = suma del Debe']] },
    { t: 'Por los gastos de la reducción (reducen el PN)', d: [['113', 'Notaría + registro'], ['472', 'Gastos × 21%']], h: [['4751', 'Honorarios × 15%'], ['572', 'Neto pagado']] },
    { t: 'Por el efecto impositivo', d: [['6301', 'Gastos × t']], h: [['113', 'Gastos × t']] },
  ],
  tablas: [{ t: 'Fórmulas para calcular la reducción', cab: ['Objetivo', 'Ecuación'], filas: [
    ['Equilibrio mínimo legal (sin reparto)', 'CS\' = 3/2 × PN; reducción = CS − CS\''],
    ['Compensación total (sin reparto)', 'Reducción CS = Pérdidas − RV − Prima − RL'],
    ['Compensación total con reparto futuro', 'RL − X = 0,10 × (CS − Y); X + Y = Pérdidas − RV − Prima'],
    ['Equilibrio con reparto futuro (art. 273)', 'CS\' = PN; RL\' = 0,10 × CS\''],
    ['Evitar la disolución ampliando capital', 'PNm + ΔCS = 1/2 × (CS + ΔCS), restando los gastos netos si los hay'],
    ['SL que permita repartir dividendos', 'CS\' = PN mercantil (art. 273), agotando todas las reservas']] }] },
{ k: 'I', t: 'Operación acordeón (reducción y aumento simultáneos)',
  nota: 'Cuando la reducción deja el CS por debajo del mínimo legal. Ambas operaciones se acuerdan en la misma junta y se inscriben a la vez.',
  asientos: [
    { t: 'Por la emisión de la ampliación', d: [['190', 'Nº nuevas × VE']], h: [['194', 'Nº nuevas × VE']] },
    { t: 'Por la suscripción (por ejemplo, compensando créditos)', d: [['521', 'Créditos a corto compensados'], ['171', 'Créditos a largo compensados']], h: [['190', 'Nº nuevas × VE']] },
    { t: 'Por la inscripción de la ampliación', d: [['194', 'Nº nuevas × VE']], h: [['100', 'Nº nuevas × VN']] },
    { t: 'Por la reducción', d: [['110', 'Prima'], ['113', 'RV'], ['112', 'RL'], ['100', 'Pérdidas − reservas']], h: [['121', 'Pérdidas']] },
  ] },
],
claves: [
  'Antes de cualquier reducción, <b>calcula la situación</b>: PN mercantil frente a 2/3 del CS (reducción obligatoria en la SA si pasa 1 año) y frente a 1/2 del CS (disolución).',
  'Recuerda los ajustes del PN mercantil: <b>+ préstamo participativo</b> (arts. 327 y 363) y <b>− subvenciones</b> solo para dividendos (art. 273). El CS no exigido suma en los tres casos.',
  'SA: RL\' ≤ 10 % CS\' tras la reducción. SL: hay que agotar todas las reservas.',
  'Las reducciones para compensar pérdidas y las ampliaciones totalmente liberadas <b>no cambian el PN</b>; solo los gastos lo reducen.',
  'Compensación de créditos en la SA: <b>≥ 25 % vencido, líquido y exigible</b>, el resto a ≤ 5 años, y certificación del auditor. Se valora por el VR y la diferencia va a (769).',
  'Dinerarias: antiguas desembolsadas (máximo 3 % pendiente). Liberada en SA: la RL solo por encima del 10 % del CS ya aumentado.'
]
},

test: [
{ q: 'En una ampliación del capital social no se modifica la cifra de patrimonio neto cuando:', o: ['Hay dividendos por desembolsos no exigidos.', 'Es una ampliación totalmente liberada.', 'Es una «operación acordeón».', 'Es una ampliación por compensación de créditos.'], a: 1, e: 'En la totalmente liberada solo se traspasan reservas a capital: el PN es el mismo. La compensación de créditos sí aumenta el PN (desaparece una deuda).', f: 'Test Temas 1-4, marzo 2017 (modelo A), pregunta 6' },
{ q: 'Una SA con acciones de 100 € y balance: activo 300.000; CS 100.000; reservas 50.000; pasivo 150.000. Amplía 100.000 € a la par con acciones nuevas de 100 €. Señale la correcta:', o: ['El derecho de preferencia que pagará quien quiera ser accionista será exactamente de 25 €.', 'En una ampliación con cargo a créditos, el acreedor debe adquirir derechos de preferencia.', 'Si la ampliación fuese parcialmente liberada, no habría derecho de preferencia.', 'Si se ampliara aumentando el nominal en lugar de emitir acciones, no habría derecho de preferencia.'], a: 3, e: 'Sin acciones nuevas no hay dilución, así que no hay derecho de preferencia. El valor teórico (25 €) no fija el precio de mercado del derecho, y en la parcialmente liberada sí hay derecho.', f: 'Test Temas 1-4, marzo 2017 (modelo A), pregunta 7' },
{ q: 'Sobre la reducción del capital social:', o: ['Si no afecta por igual a todas las acciones, requiere la aprobación del órgano de administración.', 'En las SL, como en las SA, la ley da derecho de oposición a los acreedores cuando se devuelven aportaciones.', 'En las SL no se puede reducir el capital por pérdidas mientras haya cualquier clase de reservas.', 'Solo puede hacerse disminuyendo el valor nominal.'], a: 2, e: 'Art. 322 TRLSC. Si no afecta por igual, hace falta la mayoría de los accionistas afectados; en la SL la oposición depende de los estatutos; y hay tres procedimientos (nominal, amortización y agrupación).', f: 'Test Temas 1-4, marzo 2017 (modelo A), pregunta 8' },
{ q: 'Una SA con capital de 60.000 € tiene, por pérdidas, un PN de 25.000 €:', o: ['Puede esperar hasta un año.', 'Está en causa de disolución y la única salida es una reducción y aumento simultáneos.', 'Está en causa de disolución y puede ampliar capital, totalmente desembolsado, en al menos 45.000 € más los gastos.', 'Está en causa de disolución y puede ampliar capital, totalmente desembolsado, en al menos 10.000 € más los gastos.'], a: 3, e: '25.000 &lt; 1/2 × 60.000. Ampliando x: 25.000 + x ≥ (60.000 + x)/2, así que x ≥ 10.000, más los gastos para que no reduzcan el PN. Hay que resolverlo en 2 meses.', f: 'Test Temas 1-4, marzo 2017 (modelo A), pregunta 9' },
{ q: 'Una SL quiere ampliar capital, totalmente liberada y por la cuantía máxima, antes de aprobar las cuentas de 2016. Saldos: CS 100.000; prima 15.000; RL 20.000; RV 30.000; resultado de 2016, 10.000. La ampliación será de:', o: ['65.000 €', '75.000 €', '50.000 €', '60.000 €'], a: 0, e: 'En la SL puede usarse toda la RL: 15.000 + 20.000 + 30.000 = 65.000. El resultado de 2016 aún no está aprobado y no puede usarse.', f: 'Test Temas 1-4, marzo 2017 (modelo A), pregunta 10' },
{ q: 'Ampliación de 2 acciones nuevas por cada 3 antiguas. VN 10 € al 110 %; las antiguas cotizan al 150 %. Valor teórico del derecho de preferencia:', o: ['1,6 €', '4 €', '2,4 €', '0,8 €'], a: 0, e: 'D = n × (Vc − Ve)/(a + n) = 2 × (15 − 11)/5 = 1,6 €.', f: 'Tema 2, ejemplo de las presentaciones' },
{ q: 'En una ampliación con cargo a reservas de una SA, la reserva legal:', o: ['Puede usarse entera', 'No puede usarse', 'Solo puede usarse en la parte que exceda del 10 % del capital ya aumentado', 'Solo puede usarse en la parte que exceda del 20 % del capital'], a: 2, e: 'Art. 303 TRLSC. En la SL sí puede usarse entera.', f: 'Tema 2, apartado 3.5' },
{ q: 'Requisito para ampliar capital por compensación de créditos en una SA:', o: ['Que el 100 % del crédito esté vencido', 'Que al menos el 25 % sea líquido, vencido y exigible y el resto venza en un máximo de 5 años', 'Que el acreedor sea ya accionista', 'Que el crédito sea comercial'], a: 1, e: 'Art. 301 TRLSC, con certificación del auditor. En la SL, el 100 % debe ser líquido y exigible.', f: 'Tema 2, apartado 3.4' },
{ q: 'Una deuda con VC de 100 y VR de 80 se compensa con acciones emitidas a la par por 80. La diferencia de 20 se registra:', o: ['En (110) Prima de emisión', 'En (769) Otros ingresos financieros', 'En (113) Reservas voluntarias', 'No se registra'], a: 1, e: 'RICAC 2019, art. 33: el aumento se registra por el VR y la diferencia con el VC es un resultado financiero. Solo si la ampliación se acuerda por el VC se lleva contra la prima.', f: 'Tema 2, ejemplo A' },
{ q: '¿Cuándo es obligatoria la reducción de capital por pérdidas en una SA?', o: ['Cuando el PN es inferior al CS', 'Cuando el PN mercantil es inferior a 2/3 del CS y pasa un ejercicio sin recuperarse', 'Cuando el PN es inferior a 1/2 del CS', 'Nunca es obligatoria'], a: 1, e: 'Art. 327. Por debajo de 1/2 del CS ya hay causa de disolución (art. 363.1.e).', f: 'Tema 2, apartado 4.3' },
{ q: 'A efectos de la causa de disolución (art. 363.1.e), un préstamo participativo:', o: ['Se suma al PN contable', 'Se resta del PN contable', 'No afecta', 'Solo se suma en las SL'], a: 0, e: 'El préstamo participativo (art. 20 RDL 7/1996) se suma para los arts. 327 y 363, pero no para el reparto de dividendos (art. 273).', f: 'Tema 2, anexo' },
{ q: 'Las subvenciones de capital, al calcular el PN mercantil para repartir dividendos (art. 273):', o: ['Se suman', 'Se restan', 'No se ajustan', 'Se suman solo si están cobradas'], a: 1, e: 'Para el art. 273 se restan los ingresos imputados al PN. Para la reducción obligatoria y la disolución, no.', f: 'Tema 2, anexo' },
{ q: 'Tras una reducción por pérdidas en una SA, para poder repartir dividendos hace falta:', o: ['RL\' ≥ 10 % CS\' y PN ≥ CS\'', 'RL\' ≥ 20 % CS\'', 'Solo PN ≥ CS\'', 'Agotar la reserva legal'], a: 0, e: 'Art. 326 (reserva legal) y art. 273 (patrimonio neto no inferior al capital).', f: 'Tema 2, apartado 4.3' },
{ q: 'Una SA con PN de 344.000 € quiere restablecer el equilibrio mínimo legal. El capital resultante será:', o: ['344.000 €', '516.000 €', '688.000 €', '229.333 €'], a: 1, e: 'CS\' = 3/2 × PN = 516.000 €, de modo que PN = 2/3 del CS\'.', f: 'Ejercicio 5 del Tema 2 (RURAL, SA)' },
{ q: 'En una ampliación de capital con cargo a reservas, los gastos de notaría y registro:', o: ['Van a (113)', 'Van a pérdidas y ganancias', 'Van a (110)', 'Se activan'], a: 1, e: 'No cambia el importe de los fondos propios (art. 6, RICAC 2019).', f: 'Tema 2, apartado 3.5' },
{ q: 'Una reducción de capital acordada por la junta en noviembre de 2022, escriturada en febrero de 2023 e inscrita antes de formular las cuentas de 2022, se registra:', o: ['En 2023, al inscribirse', 'En 2022, cuando la acuerda la junta', 'Cuando se escritura', 'Cuando se aprueban las cuentas de 2023'], a: 1, e: 'BOICAC 134/2023, consulta 4, y art. 36 de la RICAC 2019.', f: 'Tema 2, apartado 4.3' },
{ q: 'Para ampliar capital con nuevas aportaciones dinerarias, las acciones anteriores:', o: ['Pueden tener cualquier desembolso pendiente', 'Deben estar totalmente desembolsadas, salvo un máximo del 3 % del capital', 'Deben estar desembolsadas al 25 %', 'No importa si es una SL'], a: 1, e: 'Art. 299 TRLSC. Para las aportaciones no dinerarias no hace falta.', f: 'Tema 2, apartado 3.2' },
{ q: 'En la «operación acordeón»:', o: ['La reducción y el aumento se acuerdan en juntas distintas', 'La eficacia de la reducción queda condicionada a que se ejecute el aumento y se inscriben a la vez', 'No hay derecho de preferencia', 'Solo puede hacerse en las SL'], a: 1, e: 'Arts. 343-345 TRLSC.', f: 'Tema 2, apartado 5' },
{ k: 'cuenta', q: 'En una ampliación de capital por compensación de créditos, si el valor razonable de las acciones entregadas es menor que el valor contable de la deuda, la diferencia se registra:', o: ['En (113) Reservas voluntarias', 'Como ingreso financiero en PyG (769)', 'En (110) Prima de emisión', 'No se registra'], a: 1, e: 'La deuda se cancela por su valor contable y el instrumento de patrimonio se registra por su valor razonable; la diferencia es un resultado del ejercicio (RICAC 5/3/2019, art. 33).', f: 'Tema 2, apartado 3.4' },
{ k: 'cuenta', q: 'Los gastos de una ampliación de capital con nuevas aportaciones dinerarias (notaría, registro, comisiones) se cargan a:', o: ['(623) Servicios de profesionales independientes', '(113) Reservas voluntarias, netos del efecto impositivo', '(110) Prima de emisión, siempre', '(129) Resultado del ejercicio'], a: 1, e: 'Son gastos de emisión de instrumentos de patrimonio: van contra reservas, con el efecto impositivo (6301) a (113).', f: 'Tema 2, apartado 3.2' },
{ k: 'cuenta', q: 'En una reducción de capital por condonación de dividendos pasivos, el asiento es:', o: ['(100) Capital social a (1030) Socios por desembolsos no exigidos', '(1030) a (100)', '(100) a (572) Bancos', '(558) a (100)'], a: 0, e: 'Se libera a los socios de la obligación de desembolsar lo pendiente: baja el capital y desaparece el crédito contra los socios. No hay movimiento de tesorería ni efecto en PyG.', f: 'Tema 2, apartado 4' },
{ k: 'cuenta', q: 'En una reducción de capital para compensar pérdidas, la contrapartida del cargo a (100) Capital social es:', o: ['(121) Resultados negativos de ejercicios anteriores', '(572) Bancos', '(129) Resultado del ejercicio, siempre', '(678) Gastos excepcionales'], a: 0, e: 'Se compensan las pérdidas acumuladas: (100) a (121). No pasa por PyG porque es una operación entre partidas del patrimonio neto.', f: 'Tema 2, apartado 4.3' },
{ k: 'cuenta', q: 'Cuando la reducción de capital se hace para dotar la reserva legal o reservas voluntarias:', o: ['Se registra (100) a (112)/(113), sin efecto en PyG', 'Se registra un ingreso en PyG', 'Se registra (100) a (572)', 'No se puede hacer'], a: 0, e: 'Es un traspaso entre partidas del patrimonio neto: el PN total no cambia.', f: 'Tema 2, apartado 4.4' },
{ k: 'cuenta', q: 'En una ampliación totalmente liberada con cargo a reservas, el asiento es:', o: ['(572) a (100)', '(113)/(110)/(112) a (100)', '(100) a (113)', '(190) a (194)'], a: 1, e: 'Se traspasan reservas disponibles a capital. La reserva legal solo en la parte que exceda del 10 % del capital ya aumentado (art. 303 TRLSC).', f: 'Tema 2, apartado 3.5' },
],

ejercicios: [
{ id: 't2e1', t: 'Ejercicio 1 · Ampliación parcialmente liberada (SA Y)', f: 'Ejercicios Tema 2 · solución oficial',
  enun: `<p>La junta de la <b>SA Y</b> acuerda el <b>10/4/2021</b> una ampliación <b>parcialmente liberada</b>, usando las cuentas de neto en la cuantía máxima legal. Acciones de <b>20 €</b> de VN; ampliación <b>1×3</b> (1 nueva por 3 antiguas) a la par. El resto, en metálico, con un desembolso inicial del <b>30 %</b>.</p>
<div class="tbl"><table><tbody><tr><td>Inmovilizado 250.000</td><td>Capital social 120.000</td></tr><tr><td>Existencias 100.000</td><td>Prima de emisión 10.000</td></tr><tr><td>Clientes 94.000</td><td>Reserva legal 24.000</td></tr><tr><td></td><td>Reserva voluntaria 2.000</td></tr><tr><td></td><td>Deudas a L/P 238.000 · Deudas a C/P 50.000</td></tr></tbody></table></div>
<p>El <b>30/4/2021</b> se inscribe en el RM y se pagan notaría y registro: <b>800 €</b> (IVA 21 %, retención 15 %, IS 25 %).</p>`,
  pasos: [
    { fecha: '10/04/2021', c: 'Por la emisión de las acciones', d: [['190', '(120.000/20)/3 = 2.000 acciones × 20', 40000]], h: [['194', '2.000 × 20', 40000]], e: '6.000 acciones antiguas: 1 nueva por cada 3 da 2.000 nuevas, por 40.000 €.' },
    { fecha: '10/04/2021', c: 'Por la parte liberada y el desembolso del mínimo legal', d: [['572', '30% × (40.000 − reservas aplicadas) = 30% × 20.000', 6000], ['1034', '70% × 20.000', 14000], ['110', 'Saldo de la prima', 10000], ['112', 'RL − 10% × CS aumentado = 24.000 − 16.000', 8000], ['113', 'Saldo de la RV', 2000]], h: [['190', '2.000 × 20', 40000]], e: 'Reservas aplicables: prima 10.000 + RL por encima del 10 % de 160.000 (24.000 − 16.000 = 8.000) + RV 2.000 = 20.000. Los otros 20.000 se aportan en dinero.' },
    { fecha: '30/04/2021', c: 'Por la inscripción en el RM', d: [['194', 'Saldo de (194)', 40000]], h: [['100', '2.000 × 20', 40000]] },
    { fecha: '30/04/2021', c: 'Por la reclasificación de los dividendos pasivos', d: [['1030', 'Saldo de (1034)', 14000]], h: [['1034', 'Saldo de (1034)', 14000]] },
    { fecha: '30/04/2021', c: 'Por los gastos de la ampliación', d: [['113', 'Notaría y registro', 800], ['472', '800 × 21%', 168]], h: [['4751', '800 × 15%', 120], ['572', '800 + 168 − 120', 848]], e: 'Es parcialmente liberada (el PN aumenta): los gastos van a reservas.' },
    { fecha: '30/04/2021', c: 'Por el efecto impositivo', d: [['6301', '800 × 25%', 200]], h: [['113', '800 × 25%', 200]] },
  ],
  preguntas: [{ q: '2) Saldos de las cuentas de neto después de las operaciones', a: 'CS 160.000; (1030) −14.000; RL 16.000; RV −600 (2.000 − 2.000 − 800 + 200); prima 0. <b>Total: 161.400 €.</b>' }] },
{ id: 't2e2', t: 'Ejercicio 2 · Compensación de créditos con VIDRIO, SA', f: 'Ejercicios Tema 2 · solución elaborada con el método de clase',
  enun: `<p>El <b>1/2/N</b> se constituye una SA por fundación simultánea con el <b>capital mínimo legal</b>, en acciones de <b>10 €</b> emitidas al <b>120 %</b> y con el desembolso mínimo legal. La escritura se formaliza el <b>25/2</b> y se inscribe el <b>1/3</b>.</p>
<p>El <b>15/3</b> llegan las facturas de constitución (notaría y registro): <b>3.000 €</b> (IVA 21 %, retención 15 %, IS 25 %). El <b>1/4</b> se exige todo el dividendo pasivo, que se atiende.</p>
<p>El 1/9, la cuenta (523) recoge una deuda de <b>23.200 €</b> con VIDRIO, SA por suministros de abril, con pago a 30 días, que no se ha pagado. El <b>5/11</b> se acuerda compensar ese crédito (art. 301), con certificación del auditor. <b>VR de la deuda: 20.000 €.</b> Se emiten <b>2.000 acciones a la par</b>. Escritura el 5/11 e inscripción el <b>20/11</b>.</p>`,
  pasos: [
    { fecha: '25/02/N', c: 'Por la emisión de las acciones', d: [['190', '60.000/10 = 6.000 acciones × 12', 72000]], h: [['194', '6.000 × 12', 72000]] },
    { fecha: '25/02/N', c: 'Por la suscripción y el desembolso mínimo', d: [['572', '6.000 × (2,5 + 2)', 27000], ['1034', '6.000 × 7,5', 45000]], h: [['190', '6.000 × 12', 72000]] },
    { fecha: '01/03/N', c: 'Por la inscripción', d: [['194', 'Saldo de (194)', 72000]], h: [['100', '6.000 × 10', 60000], ['110', '6.000 × 2', 12000]] },
    { fecha: '01/03/N', c: 'Por la reclasificación', d: [['1030', 'Saldo de (1034)', 45000]], h: [['1034', 'Saldo de (1034)', 45000]] },
    { fecha: '15/03/N', c: 'Por los gastos de constitución', d: [['113', 'Notaría y registro', 3000], ['472', '3.000 × 21%', 630]], h: [['4751', '3.000 × 15%', 450], ['572', '3.000 + 630 − 450', 3180]] },
    { fecha: '15/03/N', c: 'Por el efecto impositivo', d: [['6301', '3.000 × 25%', 750]], h: [['113', '3.000 × 25%', 750]] },
    { fecha: '01/04/N', c: 'Por la exigencia del dividendo pasivo', d: [['558', '6.000 × 7,5', 45000]], h: [['1030', '6.000 × 7,5', 45000]] },
    { fecha: '01/04/N', c: 'Por el desembolso', d: [['572', 'Importe exigido', 45000]], h: [['558', 'Importe exigido', 45000]] },
    { fecha: '05/11/N', c: 'Por la emisión de las acciones para compensar el crédito', d: [['190', '2.000 × 10 (a la par, = VR de la deuda)', 20000]], h: [['194', '2.000 × 10', 20000]] },
    { fecha: '05/11/N', c: 'Por la compensación de la deuda', d: [['523', 'VC de la deuda', 23200]], h: [['190', 'VR = 2.000 × 10', 20000], ['769', 'VC − VR = 23.200 − 20.000', 3200]], e: 'RICAC 2019, art. 33: la ampliación se valora por el VR y la diferencia con el VC es un ingreso financiero.' },
    { fecha: '20/11/N', c: 'Por la inscripción de la ampliación', d: [['194', 'Saldo de (194)', 20000]], h: [['100', '2.000 × 10', 20000]] },
  ],
  preguntas: [{ q: 'b) ¿Se cumplen los requisitos económicos del art. 301?', a: 'Sí. La deuda (suministros de abril con pago a 30 días) estaba <b>vencida, líquida y exigible</b> en su totalidad, por encima del 25 % exigido a una SA. Además, el auditor ha certificado el crédito. Falta solo el informe de los administradores a disposición de los socios.' }] },
{ id: 't2e3', t: 'Ejercicio 3 · ALFA, SL: reducción por pérdidas', f: 'Ejercicios Tema 2 · solución oficial',
  enun: `<p><b>ALFA, SL</b>. PN a 31/12/N: CS 100.000; prima 10.000; RL 20.000; RV 15.000; resultados negativos de ejercicios anteriores −80.000; resultado del ejercicio −18.000; subvenciones de capital 15.000. <b>PN = 62.000 €.</b></p>
<p>El <b>20/2/N+1</b> la junta aprueba las cuentas y aplica la pérdida a resultados negativos.</p>
<p>Se acuerda <b>absorber todas las pérdidas</b> reduciendo el capital: junta el 1/4, escritura el 10/4 e inscripción el <b>11/5/N+1</b>. El <b>13/5</b> se pagan el notario (300 €) y el registrador (400 €), con IVA 21 %, retención 15 % e IS 25 %.</p>`,
  pasos: [
    { fecha: '20/02/N+1', c: 'Por la distribución del resultado', d: [['121', 'Pérdida del ejercicio', 18000]], h: [['129', 'Pérdida del ejercicio', 18000]] },
    { fecha: '11/05/N+1', c: 'Por la reducción de capital (absorción de todas las pérdidas)', d: [['110', 'Saldo de la prima', 10000], ['113', 'Saldo de la RV', 15000], ['112', 'Saldo de la RL (SL: agotar las reservas)', 20000], ['100', 'Pérdidas − reservas = 98.000 − 45.000', 53000]], h: [['121', '80.000 + 18.000', 98000]], e: 'En la SL no puede reducirse el capital mientras haya reservas (art. 322): se agotan todas. CS\' = 47.000 = PN mercantil del art. 273 (62.000 − 15.000 de subvención).' },
    { fecha: '13/05/N+1', c: 'Por los gastos', d: [['113', 'Notario + registrador', 700], ['472', '700 × 21%', 147]], h: [['4751', '700 × 15%', 105], ['572', '700 + 147 − 105', 742]] },
    { fecha: '13/05/N+1', c: 'Por el efecto impositivo de los gastos', d: [['6301', '700 × 25%', 175]], h: [['113', '700 × 25%', 175]] },
  ],
  preguntas: [
    { q: '1) ¿Hay causa de reducción obligatoria?', a: 'PN = 62.000, el 62 % del CS (&lt; 2/3). Pero la reducción obligatoria del art. 327 <b>solo se aplica a la SA</b>. No hay causa de disolución (62 % &gt; 50 %).' },
    { q: '3) Reducción mínima que permite repartir dividendos', a: 'En la SL hay que agotar todas las reservas. CS\' = PN mercantil (art. 273) = 62.000 − 15.000 = <b>47.000</b>. Reducción: 53.000, absorbida junto con la RV (15.000), la prima (10.000) y la RL (20.000), por un total de 98.000 €: se absorben todas las pérdidas.' },
    { q: '5) PN final', a: 'CS 47.000 + RV (−525) + subvención 15.000 = <b>61.475 €</b>. El PN baja en 525 €, los gastos netos de impuesto; sin ellos no habría cambiado.' },
    { q: '6) ¿Cómo se pagan necesariamente las facturas?', a: 'Por bancos: no hay saldo en caja.' }
  ] },
{ id: 't2e4', t: 'Ejercicio 4 · Reducción por pérdidas: cuatro supuestos', f: 'Ejercicios Tema 2 · solución oficial (Ej. 4)',
  enun: `<p>Una SA presenta a 31/12/N (en euros): CS <b>21.000.000</b>; RL <b>3.000.000</b>; RV <b>500.000</b>; resultados negativos <b>(10.600.000)</b>. PN = 13.900.000 € (por debajo de 2/3 del CS, que son 14.000.000).</p>
<p>Registra la reducción en cuatro supuestos: <b>1.1</b> compensación total aplicando toda la RL; <b>1.2</b> compensación total dejando la RL en el 10 % del nuevo capital; <b>2.1</b> equilibrio mínimo legal aplicando toda la RL; <b>2.2</b> equilibrio con reparto futuro de dividendos.</p>`,
  pasos: [
    { fecha: 'Supuesto 1.1', c: 'Compensación total aplicando toda la reserva legal', d: [['113', 'Saldo de la RV', 500000], ['112', 'Saldo de la RL', 3000000], ['100', '10.600.000 − 500.000 − 3.000.000', 7100000]], h: [['121', 'Pérdidas totales', 10600000]], e: 'Nuevo CS = 13.900.000.' },
    { fecha: 'Supuesto 1.2', c: 'Compensación total con RL\' = 10 % CS\' (para repartir dividendos)', d: [['113', 'Saldo de la RV', 500000], ['112', 'X: 3.000.000 − X = 0,1 × (21.000.000 − Y)', 1736363], ['100', 'Y: X + Y = 10.100.000', 8363637]], h: [['121', 'Pérdidas totales', 10600000]], e: 'Resolviendo: Y ≈ 8.363.637 y X = 1.736.363. Nuevo CS 12.636.363, RL 1.263.637 y PN 13.900.000 ≥ CS (cumple el art. 273).' },
    { fecha: 'Supuesto 2.1', c: 'Equilibrio mínimo legal aplicando toda la RL', d: [['113', 'Saldo de la RV', 500000], ['112', 'Saldo de la RL', 3000000], ['100', 'CS − 3/2 × PN = 21.000.000 − 20.850.000', 150000]], h: [['121', 'Suma de lo aplicado', 3650000]], e: 'CS\' = 3/2 × 13.900.000 = 20.850.000. Quedan pérdidas sin compensar por 6.950.000.' },
    { fecha: 'Supuesto 2.2', c: 'Equilibrio con reparto futuro de dividendos', d: [['113', 'Saldo de la RV', 500000], ['112', '3.000.000 − 10% × 13.900.000', 1610000], ['100', 'CS − PN = 21.000.000 − 13.900.000', 7100000]], h: [['121', 'Suma de lo aplicado', 9210000]], e: 'Para repartir dividendos: CS\' = PN = 13.900.000 (art. 273) y RL\' = 10 % CS\' = 1.390.000. Quedan (121) por −1.390.000.' },
  ] },
{ id: 't2e5', t: 'Ejercicio 5 · RURAL, SA: equilibrio frente a compensación total', f: 'Ejercicios Tema 2 · solución oficial',
  enun: `<p><b>RURAL, SA</b>, a 31/12/2020: CS <b>600.000</b>; prima <b>60.000</b>; RL <b>14.000</b>; RV <b>2.000</b>; resultados negativos <b>−280.000</b>; resultado del ejercicio <b>−52.000</b>.</p>
<p>La junta del <b>20/6/2021</b> aprueba las cuentas, aplica el resultado a (121) y pide estudiar la reducción: <b>b.1</b> para restablecer el equilibrio mínimo legal; <b>b.2</b> para compensar todas las pérdidas. No hay reparto futuro. Escritura el 25/6 e inscripción el <b>1/7/2021</b>.</p>`,
  pasos: [
    { fecha: '20/06/2021', c: 'Por la imputación del resultado a resultados negativos', d: [['121', 'Pérdida de 2020', 52000]], h: [['129', 'Pérdida de 2020', 52000]] },
    { fecha: '01/07/2021 (b.1)', c: 'Reducción para restablecer el equilibrio mínimo legal', d: [['100', 'CS − 3/2 × PN = 600.000 − 516.000', 84000], ['110', 'Saldo de la prima', 60000], ['112', 'Saldo de la RL', 14000], ['113', 'Saldo de la RV', 2000]], h: [['121', 'Suma de lo aplicado', 160000]], e: 'PN = 344.000; CS de equilibrio = 3/2 × 344.000 = 516.000. Quedan (121) por −172.000. PN = 344.000 = 2/3 de 516.000.' },
    { fecha: '01/07/2021 (b.2)', c: 'Reducción para compensar todas las pérdidas', d: [['100', 'Pérdidas − reservas = 332.000 − 76.000', 256000], ['110', 'Saldo de la prima', 60000], ['112', 'Saldo de la RL', 14000], ['113', 'Saldo de la RV', 2000]], h: [['121', '280.000 + 52.000', 332000]], e: 'Sin reparto futuro: el CS final es igual al PN, 344.000.' },
  ],
  preguntas: [{ q: '3) Ecuaciones para compensar todas las pérdidas permitiendo dividendos futuros', a: 'Pérdidas = Prima + RV + disminución de la RL + disminución del CS, y RL − disminución de la RL = 0,10 × (CS − disminución del CS).' }] },
{ id: 't2e6', t: 'Ejercicio 6 · Constitución y ampliación con un nuevo socio', f: 'Ejercicios Tema 2 · solución oficial',
  enun: `<p>El <b>1/2/2021</b> se constituye una SA por fundación simultánea: <b>5.000 acciones de 100 €</b> al <b>110 %</b>, con el desembolso mínimo. Se inscribe el <b>15/2/2021</b>.</p>
<p>Gastos (facturas del <b>1/3/2021</b>): notario 700, registro 500, abogado 600 e informe de viabilidad de una empresa 1.000 (IVA 21 %, retención 15 %, IS 25 %). El resto del capital se desembolsa a los 3 meses de la escritura.</p>
<p>Junta del <b>2/8/2021</b>. Propuesta a): compensar la deuda de <b>150.000 €</b> con el proveedor de dos máquinas recibidas el 15/7, con pago a 30 días, entregándole 1.500 acciones B a la par. Propuesta b): un nuevo socio suscribe <b>1.000 acciones C de 100 € al 120 %</b>, totalmente desembolsadas, el <b>15/8/2021</b>. Inscripción el <b>1/9/2021</b>.</p>`,
  pasos: [
    { fecha: '01/02/2021', c: 'Por la emisión de las acciones', d: [['190', '5.000 × 110', 550000]], h: [['194', '5.000 × 110', 550000]] },
    { fecha: '01/02/2021', c: 'Por la suscripción y el desembolso mínimo', d: [['572', '5.000 × (25 + 10)', 175000], ['1034', '5.000 × 75', 375000]], h: [['190', '5.000 × 110', 550000]] },
    { fecha: '15/02/2021', c: 'Por la inscripción', d: [['194', 'Saldo de (194)', 550000]], h: [['100', '5.000 × 100', 500000], ['110', '5.000 × 10', 50000]] },
    { fecha: '15/02/2021', c: 'Por la reclasificación', d: [['1030', 'Saldo de (1034)', 375000]], h: [['1034', 'Saldo de (1034)', 375000]] },
    { fecha: '01/03/2021', c: 'Por los gastos', d: [['113', 'Notario + registro + abogado = 700 + 500 + 600', 1800], ['629', 'Informe de viabilidad', 1000], ['472', '2.800 × 21%', 588]], h: [['4751', '1.800 × 15%', 270], ['572', '2.800 + 588 − 270', 3118]] },
    { fecha: '01/03/2021', c: 'Por el efecto impositivo', d: [['6301', '1.800 × 25%', 450]], h: [['113', '1.800 × 25%', 450]] },
    { fecha: '01/05/2021', c: 'Por la exigencia del dividendo pasivo (75 % del nominal)', d: [['558', '5.000 × 75', 375000]], h: [['1030', '5.000 × 75', 375000]] },
    { fecha: '01/05/2021', c: 'Por el desembolso', d: [['572', 'Importe exigido', 375000]], h: [['558', 'Importe exigido', 375000]], e: 'El préstamo es de los socios, no de la sociedad: ella solo recibe el dinero.' },
    { fecha: '15/08/2021', c: 'Por la emisión de las acciones de clase C', d: [['190', '1.000 × 120', 120000]], h: [['194', '1.000 × 120', 120000]], e: 'La propuesta a) no es posible: el 1/8 la deuda aún no está vencida (vence el 14/8), así que no se cumple el 25 % vencido del art. 301.' },
    { fecha: '15/08/2021', c: 'Por la suscripción y el desembolso total', d: [['572', '1.000 × 120', 120000]], h: [['190', '1.000 × 120', 120000]] },
    { fecha: '01/09/2021', c: 'Por la inscripción de la ampliación', d: [['194', 'Saldo de (194)', 120000]], h: [['100', '1.000 × 100', 100000], ['110', '1.000 × 20', 20000]] },
  ],
  preguntas: [{ q: '4) PN tras las operaciones', a: 'CS 600.000 + prima 70.000 + RV −1.350 = <b>668.650 €</b>.' }] },
{ id: 't2e7', t: 'Ejercicio 7 · EL NORTE, SA: préstamo participativo y disolución', f: 'Ejercicios Tema 2 · solución oficial',
  enun: `<p><b>EL NORTE, SA</b> (VN de 1.000 €), a 31/12/N: CS 100.000; prima 10.000; RL 20.000; RV 5.000; (121) −125.000; (129) −25.000; subvenciones 15.000. <b>PN contable = 0.</b> Tiene un <b>préstamo participativo</b> (170) de 40.000 €.</p>
<p>El <b>10/2/N+1</b> se aprueban las cuentas y se aplica el resultado a (121). La sociedad resuelve su situación ampliando capital <b>aumentando el nominal</b>, con escritura el <b>13/3/N+1</b> e inscripción el <b>15/4/N+1</b>, sin gastos.</p>`,
  pasos: [
    { fecha: '10/02/N+1', c: 'Por la distribución del resultado', d: [['121', 'Pérdida del ejercicio', 25000]], h: [['129', 'Pérdida del ejercicio', 25000]] },
    { fecha: '13/03/N+1', c: 'Por la ampliación del nominal (escritura)', d: [['190', 'ΔCS: 40.000 + ΔCS = 1/2 × (100.000 + ΔCS)', 20000]], h: [['194', 'ΔCS', 20000]], e: 'PN mercantil (art. 363) = 0 + 40.000 (préstamo participativo) = 40.000 &lt; 50.000: causa de disolución. ΔCS = 20.000, 200 € más de nominal por acción.' },
    { fecha: '13/03/N+1', c: 'Por el desembolso', d: [['572', 'ΔCS', 20000]], h: [['190', 'ΔCS', 20000]] },
    { fecha: '15/04/N+1', c: 'Por la inscripción', d: [['194', 'Saldo de (194)', 20000]], h: [['100', 'ΔCS', 20000]] },
  ],
  preguntas: [
    { q: '5) PN contable y mercantil final', a: 'PN contable = 20.000 (CS 120.000 + prima 10.000 + RL 20.000 + RV 5.000 − 150.000 + subvención 15.000). PN mercantil (art. 363) = 20.000 + 40.000 = 60.000 = 1/2 × 120.000: equilibrio restablecido.' },
    { q: '6) Con gastos estimados de 1.000 € (IS del 25 %)', a: 'Los gastos netos (750 €) reducen el PN: 40.000 + ΔCS − 750 = 1/2 × (100.000 + ΔCS), así que <b>ΔCS = 21.500</b>, 215 € por acción.' }
  ] },
{ id: 't2e8', t: 'Ejercicio 8 · Operación acordeón con compensación de créditos', f: 'Ejercicios Tema 2 · solución oficial',
  enun: `<p>SA a 31/12/N: CS 100.000; prima 10.000; RL 20.000; RV 5.000; (121) −80.000; (129) −25.000; subvenciones 10.000. PN = 40.000. Otros pasivos financieros: <b>40.000 a L/P</b> (vencen en 4 años) y <b>20.000 a C/P</b> (vencidos), del mismo acreedor no comercial. VR = VC.</p>
<p>El <b>30/1/N+1</b> se aprueban las cuentas y se aplica el resultado a (121). Se acuerda una <b>reducción</b> que absorba todas las pérdidas agotando las reservas, y un <b>aumento a la par</b> compensando todos esos créditos. Escritura el <b>25/2/N+1</b> e inscripción el <b>25/3/N+1</b>.</p>`,
  pasos: [
    { fecha: '30/01/N+1', c: 'Por la distribución del resultado', d: [['121', 'Pérdida del ejercicio', 25000]], h: [['129', 'Pérdida del ejercicio', 25000]] },
    { fecha: '25/02/N+1', c: 'Por la emisión de las acciones (ampliación)', d: [['190', 'Créditos a compensar = 40.000 + 20.000', 60000]], h: [['194', 'Créditos a compensar', 60000]] },
    { fecha: '25/02/N+1', c: 'Por la suscripción y entrega de los créditos', d: [['521', 'Créditos a C/P (vencidos: 33 % ≥ 25 %)', 20000], ['171', 'Créditos a L/P (vencen en 4 años ≤ 5)', 40000]], h: [['190', 'Total compensado', 60000]] },
    { fecha: '25/03/N+1', c: 'Por la inscripción de la ampliación', d: [['194', 'Saldo de (194)', 60000]], h: [['100', 'A la par', 60000]] },
    { fecha: '25/03/N+1', c: 'Por la reducción de capital', d: [['110', 'Saldo de la prima', 10000], ['113', 'Saldo de la RV', 5000], ['112', 'Saldo de la RL', 20000], ['100', '105.000 − 35.000', 70000]], h: [['121', '80.000 + 25.000', 105000]], e: 'Sin la ampliación, el CS quedaría en 30.000 €, por debajo del mínimo de la SA: habría que transformarla en SL.' },
  ],
  preguntas: [
    { q: '2) Situación a 31/12/N', a: 'PN contable = 40.000 = PN mercantil (art. 363.1.e) = 1/2 del CS: la solución oficial lo trata como <b>causa de disolución obligatoria</b>.' },
    { q: '3) ¿Puede hacerse la ampliación? ¿Qué documentos hacen falta?', a: 'Sí: el 33,33 % de los créditos está vencido (≥ 25 %) y el resto vence en 4 años (≤ 5). Hacen falta el <b>informe de los administradores</b> sobre los créditos y una <b>certificación del auditor</b> (o de uno nombrado por el RM) que acredite los datos.' }
  ] },
{ id: 't2e11', t: 'Ejercicio 11 · POLI ARENA, SA: reducción de 2025', f: 'Problema 1, Prueba de evaluación 1, curso 23/24 (2ª parte) · solución oficial',
  enun: `<p>Continuación del ejercicio 9 del Tema 1. A 31/12/2024: CS 6.200.000; (1030) −4.500.000; prima 620.000; RL 140.000; RV −10.387,5; (121) −580.000; (129) −252.000; subvenciones 170.000.</p>
<p>La junta del <b>20/6/2025</b> aprueba las cuentas y aplica el resultado a (121). Si hay desequilibrio, se reduce lo mínimo para restablecerlo; si no, se compensan todas las pérdidas. No hay reparto futuro. Escritura el <b>1/7/2025</b>.</p>`,
  pasos: [
    { fecha: '20/06/2025', c: 'Por la imputación del resultado', d: [['121', 'Pérdida de 2024', 252000]], h: [['129', 'Pérdida de 2024', 252000]] },
    { fecha: '01/07/2025', c: 'Por la reducción de capital (compensación total)', d: [['100', 'X = Pérdidas − prima − RL = 832.000 − 620.000 − 140.000', 72000], ['110', 'Saldo de la prima', 620000], ['112', 'Saldo de la RL', 140000]], h: [['121', '580.000 + 252.000', 832000]], e: 'PN contable = 1.787.612,5. PN mercantil (arts. 327 y 363) = 1.787.612,5 + 4.500.000 (no exigido) = 6.287.612,5, por encima de 2/3 del CS (4.133.333). No hay desequilibrio, así que se compensan todas las pérdidas. Nuevo VN = 6.128.000/310.000 = 19,77 €.' },
  ] },
]
});
