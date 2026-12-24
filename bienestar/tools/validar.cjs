/* Comprueba recetas y menús contra las reglas de la pauta. Uso: node tools/validar.cjs */
const fs = require('fs'), vm = require('vm'), path = require('path'), D = path.join(__dirname, '../data/');
const c = { window: {} }; c.window = c; vm.createContext(c);
for (const f of ['ingredientes', 'recetas-baja', 'recetas-alta', 'normales-baja', 'normales-alta', 'menus']) vm.runInContext(fs.readFileSync(D + f + '.js', 'utf8'), c);
const B = c.B, err = [], has = (r, f) => r.ing.some(x => B.ING[x.k].f.includes(f));
const N = { LD: 10, LS: 5, LC: 30, LN: 30, LX: 20, HD: 10, HS: 5, HC: 30, HN: 30 };
const CH = { LD: [0, 25], LS: [0, 15], LC: [0, 25], LN: [0, 22], LX: [0, 15], HD: [40, 90], HS: [35, 90], HC: [52, 110], HN: [28, 65] };
const KC = { LD: [300, 500], LS: [300, 500], LC: [480, 720], LN: [280, 430], LX: [90, 260], HD: [330, 560], HS: [330, 560], HC: [550, 780], HN: [320, 480] };
const PR = { LC: 30, LN: 18, HC: 20, HN: 9 };
for (const t of [N, CH, KC, PR]) for (const k of Object.keys(t)) t['N' + k] = t[k];
Object.assign(N, { LC: 31, HC: 31, HN: 32, NLD: 12, NLS: 7, NLC: 34, NLN: 33, NLX: 23, NHC: 35, NHN: 33 });
for (const s in N) { const n = B.REC.filter(r => r.s === s).length; if (n !== N[s]) err.push(`${s}: ${n} recetas, deben ser ${N[s]}`); }
const names = {};
for (const k of ['atun', 'aceituna']) if (B.ING[k]) err.push('ingrediente retirado: ' + k);
for (const r of B.REC) {
  const e = m => err.push(`${r.id} ${r.n}: ${m} [${r.kc} kcal P${r.p} C${r.c}]`);
  if (names[r.n]) e('nombre repetido'); names[r.n] = 1;
  if (!r.en || r.pasos.length < 1 || !r.min) e('incompleta');
  const libre = r.s[0] === 'N', prohibido = r.ing.filter(x => /[GLOPM]/.test(B.ING[x.k].f));
  if (!libre && prohibido.length) e('no apta: ' + prohibido.map(x => x.k));
  if (r.ing.some(x => x.k === 'huevo' && x.q > 2)) e('más de 2 huevos');
  if (!libre && r.ing.filter(x => B.ING[x.k].f.includes('*')).length > 1) e('más de una verdura con asterisco');
  for (const x of r.ing) { if (!libre && x.q > (B.MAX[x.k] || 1e9)) e(`${x.k} ${x.q} supera el máximo`); if (!x.q && B.ING[x.k].u !== 'x') e(x.k + ' sin cantidad'); }
  if (r.ing.reduce((a, x) => a + (B.ING[x.k].f.includes('F') ? x.q : 0), 0) > (libre ? 200 : 150)) e('demasiada fruta');
  if (r.c < CH[r.s][0] || r.c > CH[r.s][1]) e('hidratos'); if (r.kc < KC[r.s][0] || r.kc > KC[r.s][1]) e('energía');
  if (PR[r.s] && r.p < PR[r.s]) e('poca proteína');
}
for (const m of B.MENUS) {
  const cnt = { R: 0, A: 0, S: 0 }, seen = {}; let out = [];
  m.d.forEach((d, i) => {
    const rs = d.map(x => B.R[x] || err.push(m.n + ' ' + x)), alta = i === 2;
    d.forEach(x => { if (seen[x]) err.push(m.n + ': repite ' + x); seen[x] = 1; });
    if (rs.some(r => (r.s[0] === 'H') !== alta)) err.push(`${m.n} día ${i + 1}: receta de otro tipo de día`);
    ['R', 'A', 'S'].forEach(f => rs.forEach(r => { if (has(r, f)) cnt[f]++; }));
    const eg = rs.filter(r => has(r, 'H')).length; if (eg > 1 || (eg && i % 2)) err.push(`${m.n} ${B.DIAS[i]}: huevo x${eg}`);
    const t = k => rs.reduce((a, r) => a + r[k], 0), kc = t('kc') + 140; out.push(`${kc}/P${t('p') + 6}/C${t('c') + 6}`);
    if (kc < 1580 || kc > 2200) err.push(`${m.n} ${B.DIAS[i]}: ${kc} kcal`); if (t('p') < 80) err.push(`${m.n} ${B.DIAS[i]}: proteína ${t('p')}`);
  });
  if (cnt.R > 2) err.push(m.n + ': carne roja x' + cnt.R); if (cnt.A > 2) err.push(m.n + ': pescado azul x' + cnt.A); if (cnt.S > 3) err.push(m.n + ': crucíferas x' + cnt.S);
  console.log(m.n, JSON.stringify(cnt), out.join('  '));
}
console.log(B.REC.length, 'recetas'); console.log(err.length ? err.join('\n') : 'Todo correcto'); process.exit(err.length ? 1 : 0);
