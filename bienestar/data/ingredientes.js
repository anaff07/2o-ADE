/* Base de ingredientes. Valores aproximados por 100 g (crudo salvo que se indique).
   clave|nombre|categoría|unidad|kcal|proteína|hidratos|marcas|gramos por pieza
   marcas: * verdura limitada (solo una por comida) · H huevo · R carne roja · A pescado azul · S crucífera (azufre) · F fruta
   en normales: G gluten · L lactosa · O ajo, cebolla o puerro · P legumbre · M otro alimento alto en FODMAP */
window.B = window.B || {};
B.MAX = { calabacin: 75, calabaza: 75, pepino: 75, judiaverde: 75, berenjena: 75, bokchoy: 75, brocoli: 75, hinojo: 48, edamame: 90, boniato: 75, yuca: 75, chia: 5, lino: 5, bebidaavena: 100, choco: 20, avena: 60, huevo: 1, tomate: 150 };
B.ING = {};
B.addIng = t => t.trim().split('\n').forEach(l => {
  const [k, n, cat, u = '', kc = 0, p = 0, c = 0, f = '', g = 0] = l.split('|');
  B.ING[k] = { k, n, cat, u, kc: +kc, p: +p, c: +c, f, g: +g };
});
B.addIng(`acelga|Acelgas|Verdura||19|1.8|2.1
espinaca|Espinacas|Verdura||23|2.9|1.4
zanahoria|Zanahoria|Verdura||41|.9|6.8||80
tomate|Tomate|Verdura||18|.9|2.7||120
calabacin|Calabacín|Verdura||17|1.2|2.1|*
calabaza|Calabaza|Verdura||26|1|6|*
pepino|Pepino|Verdura||15|.7|2.2|*
judiaverde|Judías verdes|Verdura||31|1.8|4.3|*
berenjena|Berenjena|Verdura||25|1|3|*
bokchoy|Bok choy|Verdura||13|1.5|1.2|*
hinojo|Hinojo|Verdura||31|1.2|4.2|*
brocoli|Brócoli (solo cabezas)|Verdura||34|2.8|3.5|*S
kale|Kale|Verdura||35|2.9|2|S
berza|Berza|Verdura||32|3|1.6|S
endivia|Endivias|Verdura||17|.9|1.5||90
rucula|Rúcula|Verdura||25|2.6|2
canonigos|Canónigos|Verdura||21|2|1.6
roble|Lechuga hoja de roble|Verdura||16|1.4|1.6
nabo|Nabo|Verdura||28|.9|4.6||150
rabano|Rábanos|Verdura||16|.7|1.8||15
seta|Setas de ostra (champiñón ostra)|Verdura||33|3.3|4
cebollino|Cebollino|Verdura||30|3.3|1.8
edamame|Edamame congelado, sin vaina|Verdura||121|12|6
patata|Patata|Verdura||77|2|15.5||150
boniato|Boniato|Verdura||86|1.6|17
yuca|Yuca|Verdura||160|1.4|36
limon|Limón|Fruta||29|1|4||100
lima|Lima|Fruta||30|.7|5||70
arandano|Arándanos|Fruta||57|.7|12|F
naranja|Naranja|Fruta||47|.9|9|F|170
kiwi|Kiwi|Fruta||61|1.1|11.5|F|80
pina|Piña natural|Fruta||50|.5|12|F
papaya|Papaya|Fruta||43|.5|9|F
platano|Plátano poco maduro|Fruta||89|1.1|20|F|110
pomelo|Pomelo|Fruta||42|.8|8|F|250
maracuya|Maracuyá|Fruta||97|2.2|13|F|40
pollo|Pechuga de pollo|Carne||108|23|0
muslo|Muslo de pollo deshuesado sin piel|Carne||140|19.5|0
pavo|Pechuga de pavo|Carne||105|23.5|0
picada|Carne picada 100 % pollo o pavo|Carne||135|20|0
conejo|Conejo troceado|Carne||135|21|0
pato|Magret de pato sin piel|Carne||135|20|0
codorniz|Codorniz limpia|Carne||165|21|0||130
ternera|Ternera magra|Carne||130|21.5|0|R
cerdo|Solomillo de cerdo|Carne||115|21.5|0|R
cordero|Pierna de cordero magra|Carne||160|20|0|R
serrano|Jamón serrano sin gluten|Carne||240|31|.3
york|Jamón york >90 % carne|Carne||110|19|1
fiambre|Fiambre de pavo >90 % carne|Carne||100|20|1
lomo|Lomo embuchado sin gluten|Carne||330|38|.5
merluza|Merluza|Pescado||80|17|0
bacalao|Bacalao desalado|Pescado||82|18|0
lubina|Lubina en filetes|Pescado||110|19|0
dorada|Dorada en filetes|Pescado||110|19.5|0
lenguado|Lenguado o gallo|Pescado||82|17|0
rape|Rape|Pescado||75|16|0
calamar|Calamar limpio|Pescado||85|16|1.5
sepia|Sepia limpia|Pescado||80|16|.7
mejillon|Mejillones (peso sin concha)|Pescado||85|12|3.5
almeja|Almejas (peso sin concha)|Pescado||75|11|2.5
pulpo|Pulpo cocido|Pescado||100|18|1.5
vieira|Vieiras|Pescado||88|17|2.5
salmon|Salmón|Pescado||200|20|0|A
ahumado|Salmón ahumado|Pescado||180|22|.5|A
atun|Atún al natural (lata escurrida)|Pescado||110|25|0|A
caballa|Caballa en aceite de oliva (escurrida)|Pescado||200|23|0|A
sardina|Sardinas en aceite de oliva (escurridas)|Pescado||205|24|0|A
boqueron|Boquerones limpios|Pescado||130|18|0|A
trucha|Trucha en filetes|Pescado||120|20|0|A
huevo|Huevo|Lácteos y huevos|ud|140|12.5|.7|H|55
yogur|Yogur natural sin lactosa|Lácteos y huevos||60|4|4.5
batido|Queso fresco batido sin lactosa|Lácteos y huevos||50|8|3.8
kefir|Kéfir sin lactosa|Lácteos y huevos||55|3.5|4
leche|Leche sin lactosa|Lácteos y huevos|ml|46|3.3|4.7
quesosl|Queso en lonchas sin lactosa|Lácteos y huevos||330|24|.3
mozza|Mozzarella sin lactosa|Lácteos y huevos||240|18|.5
parmesano|Parmesano curado|Lácteos y huevos||400|33|0
curado|Queso curado de oveja o cabra|Lácteos y huevos||440|26|.3
mantequilla|Mantequilla|Lácteos y huevos||745|.6|.5
almendra|Bebida de almendra 0 % azúcar|Lácteos y huevos|ml|14|.5|.2
bebidaavena|Bebida de avena sin gluten|Lácteos y huevos|ml|45|.8|7
tofu|Tofu firme|Lácteos y huevos||130|14|1.5
nuez|Nueces peladas|Semillas y frutos secos||654|15|7
cacahuete|Cacahuetes naturales|Semillas y frutos secos||585|26|11
crema|Crema de cacahuete 100 %|Semillas y frutos secos||600|26|12
pinon|Piñones|Semillas y frutos secos||673|14|9
pipas|Pipas de calabaza|Semillas y frutos secos||560|30|5
sesamo|Semillas de sésamo|Semillas y frutos secos||573|18|9
tahini|Tahini|Semillas y frutos secos||595|17|12
chia|Semillas de chía|Semillas y frutos secos||486|17|2
lino|Lino molido|Semillas y frutos secos||534|18|2
coco|Coco rallado sin azúcar|Semillas y frutos secos||660|6.9|7
arroz|Arroz blanco|Despensa||360|7|79
quinoa|Quinoa|Despensa||368|14|57
sarraceno|Trigo sarraceno en grano, sin gluten|Despensa||343|13|66
mijo|Mijo|Despensa||378|11|69
avena|Copos de avena sin gluten|Despensa||370|13|58
fideos|Fideos de arroz|Despensa||360|7|80
pasta|Pasta de maíz y arroz sin gluten|Despensa||355|7|77
polenta|Polenta (sémola de maíz)|Despensa||360|8|74
palomitas|Maíz para palomitas|Despensa||370|11|62
pan|Pan sin gluten|Despensa||245|4|44
tortitamaiz|Tortillas de maíz 100 %|Despensa|ud|218|5.7|42||25
tortitaarroz|Tortitas de arroz|Despensa|ud|385|8|81||8
papel|Papel de arroz|Despensa|ud|340|5|80||10
harinasar|Harina de trigo sarraceno sin gluten|Despensa||343|12|66
harinaarroz|Harina de arroz|Despensa||360|6|79
maiz|Maíz dulce en lata|Despensa||86|2.9|16
maizena|Maicena|Despensa||360|0|87
triturado|Tomate triturado natural (sin ajo ni cebolla)|Despensa||28|1.3|4.5
caldo|Caldo casero sin ajo ni cebolla|Despensa|ml|8|1|.3
lechecoco|Leche de coco de lata|Despensa|ml|185|1.8|2.5
aove|AOVE|Despensa|cda|900|0|0
aceitecoco|Aceite de coco|Despensa|cda|900|0|0
aceituna|Aceitunas|Despensa||145|1|1
alcaparra|Alcaparras|Despensa||25|2.4|2
nori|Alga nori|Despensa|ud|300|35|10||3
tamari|Tamari (soja sin trigo)|Despensa|ml|60|10|5
mostaza|Mostaza sin gluten|Despensa||100|6|4
vinagre|Vinagre de vino|Despensa|ml|20|0|.5
cacao|Cacao puro en polvo|Despensa||350|22|12
choco|Chocolate negro ≥85 % (sin maltitol)|Despensa||600|11|19
gelatina|Gelatina neutra|Despensa||340|85|0
levadura|Levadura química sin gluten|Despensa||100|0|25
oregano|Orégano|Especias y hierbas|x
tomillo|Tomillo|Especias y hierbas|x
romero|Romero|Especias y hierbas|x
laurel|Laurel|Especias y hierbas|x
canela|Canela|Especias y hierbas|x
vainilla|Vainilla pura|Especias y hierbas|x
jengibre|Jengibre|Especias y hierbas|x
curcuma|Cúrcuma|Especias y hierbas|x
comino|Comino|Especias y hierbas|x
curry|Curry sin ajo ni cebolla|Especias y hierbas|x
pimenton|Pimentón ahumado (<1 cdta)|Especias y hierbas|x
albahaca|Albahaca fresca|Especias y hierbas|x
cilantro|Cilantro fresco|Especias y hierbas|x
perejil|Perejil fresco|Especias y hierbas|x
eneldo|Eneldo|Especias y hierbas|x
menta|Menta o hierbabuena|Especias y hierbas|x
moscada|Nuez moscada|Especias y hierbas|x`);
/* Recetas: una por línea → nombre ~ minutos ~ ingredientes para 1 ración ~ pasos separados por " / " ~ descripción para la imagen */
B.SEC = {
  LD: ['baja', 'Desayunos y snacks dulces'], LS: ['baja', 'Desayunos y snacks salados'], LC: ['baja', 'Comidas'], LN: ['baja', 'Cenas ligeras'], LX: ['baja', 'Snacks para los antojos'],
  HD: ['alta', 'Desayunos y snacks dulces'], HS: ['alta', 'Desayunos y snacks salados'], HC: ['alta', 'Comidas'], HN: ['alta', 'Cenas ligeras']
};
/* Las secciones normales (sin restricción de FODMAP) repiten categorías con una N delante */
Object.keys(B.SEC).forEach(k => B.SEC['N' + k] = B.SEC[k]);
B.REC = []; B.R = {};
B.add = (s, txt) => txt.trim().split('\n').forEach((l, i) => {
  const [n, min, ing, pasos, en] = l.split('~').map(x => x.trim()), id = s + String(i + 1).padStart(2, '0');
  const r = { id, s, n, min: +min, en, pasos: pasos.split(' / '), ing: ing.split(',').map(x => { const [k, q] = x.trim().split(' '); return { k, q: q ? +q : 0 }; }) };
  r.kc = r.p = r.c = 0;
  r.ing.forEach(({ k, q }) => { const g = B.ING[k]; if (!g) throw Error(id + ': ' + k); const w = (g.u === 'ud' ? q * g.g : q) / 100; r.kc += w * g.kc; r.p += w * g.p; r.c += w * g.c; });
  ['kc', 'p', 'c'].forEach(x => r[x] = Math.round(r[x]));
  B.REC.push(r); B.R[id] = r;
});
