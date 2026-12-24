/* Menús de lunes a viernes: desayuno, comida, merienda, cena. El miércoles es el día alto en hidratos.
   Cada comida de mediodía lleva además yogur sin lactosa de postre, como en la pauta, con 10 g de nueces. */
B.DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
B.POSTRE = [{ k: 'yogur', q: 125 }, { k: 'nuez', q: 10 }];
B.MENUS = `Mediterránea|LS02 LC03 LX02 LN01/LD01 LC02 LX17 LN02/HD02 HC01 HD04 HN02/LD04 LC01 LX05 LN06/LD07 LC05 LX14 LN10
Mar y huerta|LD05 LC10 LX05 LN05/LS03 LC06 LX01 LN04/HD01 HC10 HS03 HN03/LD02 LC19 LX07 LN14/LS02 LC16 LX09 LN11
Reconfortante|LD10 LC17 LX10 LN09/LD08 LC20 LX17 LN19/HD06 HC11 HD05 HN05/LD03 LC04 LX12 LN24/LS04 LC24 LX02 LN23
Rápida entre semana|LS04 LC12 LX01 LN22/LD09 LC23 LX04 LN07/HD08 HC07 HD10 HN20/LD06 LC09 LX07 LN13/LD05 LC08 LX12 LN30
De temporada|LD10 LC15 LX02 LN15/LS05 LC25 LX15 LN18/HD03 HC19 HS03 HN14/LD01 LC22 LX01 LN16/LS02 LC13 LX20 LN28
Sabores del mundo|LD04 LC30 LX14 LN10/LD02 LC07 LX08 LN12/HS03 HC14 HD07 HN15/LD09 LC27 LX05 LN20/LD05 LC26 LX17 LN29`.split('\n').map((l, i) => {
  const [n, d] = l.split('|');
  return { i, n, d: d.split('/').map(x => x.split(' ')) };
});
