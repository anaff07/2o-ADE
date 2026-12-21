/* Asignaturas PAU 2027 (Comunitat Valenciana).
   Fuentes oficiales:
   - Formato del examen: actas de coordinación de octubre de 2026 (PAU 2027) y modelos de examen PAU 2026
     publicados en universitats.gva.es. Las actas confirman que el modelo de 2027 es el mismo que el de 2026.
   - Temario: saberes básicos de 2.º de Bachillerato del Decreto 108/2022, de 5 de agosto (DOGV n.º 9404,
     12/08/2022), que es el currículo vigente para la PAU 2027 según todas las comisiones de materia. */
window.PAU_FECHAS = {
  ordinaria: { ini: '2027-06-01', txt: '1, 2 y 3 de junio de 2027', matricula: '17–21 de mayo', notas: '11 de junio' },
  extraordinaria: { ini: '2027-06-30', txt: '30 de junio, 1 y 2 de julio de 2027', matricula: '14–17 de junio', notas: '7 de julio' }
};

window.PAU_ASIG = [
  {
    id: 'mat', nombre: 'Matemáticas II', corto: 'Matemáticas', color: '#3b6fd4',
    formato: {
      resumen: '4 ejercicios de 2,5 puntos. El de Probabilidad y Estadística es obligatorio y sin optatividad; en los otros tres eliges entre apartados.',
      partes: [
        ['Ejercicio de Probabilidad y Estadística', '2,5 p', 'Obligatorio, sin apartados optativos.'],
        ['Tres ejercicios del resto de bloques', '3 × 2,5 p', 'Cada uno con varios apartados entre los que se puede elegir (álgebra, análisis, geometría).']
      ],
      notas: [
        'Novedad 2027: la tabla de la binomial que se facilita será la de probabilidad puntual P(X = k), no la acumulada.',
        'Se permite calculadora no gráfica ni programable.',
        'Las faltas de ortografía e incorrecciones gramaticales penalizan según la normativa general de la PAU.',
        'Para la PAU 2028 habrá cambios de formato (adaptación al modelo CRUE). No afectan a 2027.'
      ]
    },
    temario: [
      { b: 'Números y álgebra', items: [
        'Matrices: tipos, operaciones, propiedades y aplicaciones (grafos, modelización)',
        'Determinantes: propiedades y cálculo. Rango de una matriz',
        'Matriz inversa. Ecuaciones matriciales',
        'Sistemas de ecuaciones lineales: método de Gauss',
        'Discusión de sistemas con parámetros (Rouché-Frobenius) y regla de Cramer',
        'Resolución de problemas mediante matrices, determinantes y sistemas'
      ]},
      { b: 'Análisis: funciones, límites y continuidad', items: [
        'Funciones elementales y definidas a trozos. Características para su representación',
        'Límites en un punto y en el infinito. Indeterminaciones. Infinitos e infinitésimos',
        'Regla de L’Hôpital',
        'Continuidad y tipos de discontinuidad. Asíntotas y ramas infinitas',
        'Teoremas de Bolzano y de Weierstrass'
      ]},
      { b: 'Análisis: derivadas', items: [
        'Derivada: definición, interpretación geométrica y reglas de derivación',
        'Derivabilidad. Teoremas de Rolle y del valor medio',
        'Monotonía, extremos, curvatura y puntos de inflexión. Representación gráfica',
        'Problemas de optimización'
      ]},
      { b: 'Análisis: integrales', items: [
        'Primitivas: integrales inmediatas',
        'Integración por partes y por cambio de variable (sustitución). Racionales',
        'Integral definida. Teorema fundamental del cálculo. Regla de Barrow',
        'Áreas de recintos planos y volúmenes de revolución'
      ]},
      { b: 'Geometría en el espacio', items: [
        'Vectores en el espacio: dependencia lineal, bases, productos escalar, vectorial y mixto',
        'Ecuaciones de rectas y planos en el espacio',
        'Posiciones relativas de rectas y planos',
        'Problemas métricos: distancias, ángulos, áreas y volúmenes',
        'Proyecciones, simétricos y perpendicular común'
      ]},
      { b: 'Probabilidad (ejercicio obligatorio)', items: [
        'Sucesos, álgebra de sucesos, regla de Laplace, diagramas de árbol y tablas de contingencia',
        'Probabilidad condicionada. Sucesos dependientes e independientes',
        'Teorema de la probabilidad total y teorema de Bayes',
        'Distribución binomial (con tabla de probabilidad puntual)',
        'Distribución normal. Tipificación y uso de la tabla. Aproximación de la binomial por la normal'
      ]},
      { b: 'Pensamiento computacional y razonamiento', items: [
        'Sucesiones: término general, monotonía y acotación',
        'Demostraciones sencillas: reducción al absurdo, inducción, razonamiento deductivo'
      ]}
    ]
  },
  {
    id: 'fis', nombre: 'Física', corto: 'Física', color: '#d4673b',
    formato: {
      resumen: '4 apartados, uno por bloque del currículo. Los bloques 1 y 4 valen 2 puntos cada uno y los bloques 2 y 3, 3 puntos. Uno de los apartados es obligatorio; en los otros tres eliges una de dos opciones.',
      partes: [
        ['Bloque 1 · Campo gravitatorio', '2 p', ''],
        ['Bloque 2 · Campo electromagnético', '3 p', ''],
        ['Bloque 3 · Vibraciones y ondas (incluye óptica)', '3 p', ''],
        ['Bloque 4 · Física relativista, cuántica, nuclear y de partículas', '2 p', '']
      ],
      notas: [
        'Uno de los cuatro apartados no tiene optatividad. En 2026 fue el del bloque 1.',
        'Corrección: el 60 % de la nota es planteamiento, razonamiento y justificación; el 40 %, resultado numérico.',
        'Las unidades valen 0,1 puntos por apartado, y el resultado debe darse con las cifras significativas adecuadas.',
        'Puede haber preguntas de cálculo vectorial, gráficas, trazado de rayos, interpretación de resultados experimentales y preguntas conceptuales.',
        'Hay que tachar lo que no quieras que se corrija.',
        'La comisión de Física tiene un documento de orientación con los epígrafes detallados (ir.uv.es/gradofis/orientacio_fisica_PAU).'
      ]
    },
    temario: [
      { b: 'Bloque 1 · Campo gravitatorio', items: [
        'Ley de gravitación universal. Campo gravitatorio de masas puntuales (cálculo vectorial y principio de superposición)',
        'Potencial y energía potencial gravitatoria. Líneas de campo y superficies equipotenciales',
        'Energía mecánica de un cuerpo en un campo gravitatorio: tipo de trayectoria, velocidad de escape',
        'Momento angular y su conservación. Leyes de Kepler',
        'Satélites y planetas: órbitas, velocidad orbital, periodo, energía'
      ]},
      { b: 'Bloque 2 · Campo electromagnético', items: [
        'Campo y potencial eléctricos de cargas puntuales. Superposición',
        'Campo eléctrico de distribuciones continuas (teorema de Gauss: esfera, hilo, plano)',
        'Energía potencial eléctrica. Trabajo para desplazar cargas',
        'Movimiento de cargas en campos eléctricos y magnéticos (fuerza de Lorentz)',
        'Campo magnético creado por corrientes: hilo, espira, solenoide. Fuerza entre corrientes',
        'Flujo magnético. Inducción: leyes de Faraday y Lenz. Generadores y transformadores',
        'Relación entre campo eléctrico y magnético'
      ]},
      { b: 'Bloque 3 · Vibraciones y ondas', items: [
        'Movimiento armónico simple: cinemática, dinámica y energía. Gráficas',
        'Ondas mecánicas: tipos, magnitudes y ecuación de una onda armónica',
        'Energía e intensidad de las ondas. Sonido: cualidades, nivel de intensidad (dB), atenuación',
        'Fenómenos ondulatorios: reflexión, refracción, difracción, interferencias, ondas estacionarias, efecto Doppler',
        'Naturaleza de la luz. Experimento de la doble rendija. Espectro electromagnético',
        'Óptica geométrica: dioptrios, espejos y lentes. Trazado de rayos. Instrumentos ópticos y el ojo'
      ]},
      { b: 'Bloque 4 · Física moderna', items: [
        'Relatividad especial: postulados, dilatación del tiempo, contracción de longitudes, E = mc²',
        'Hipótesis de Planck. Efecto fotoeléctrico',
        'Dualidad onda-corpúsculo: hipótesis de De Broglie. Principio de incertidumbre',
        'Radiactividad: tipos, ley de desintegración, periodo de semidesintegración, actividad',
        'Núcleo atómico: energía de enlace, defecto de masa, estabilidad. Fisión y fusión',
        'Modelo estándar: partículas elementales e interacciones fundamentales'
      ]}
    ]
  },
  {
    id: 'dib', nombre: 'Dibujo Técnico II', corto: 'Dibujo Técnico', color: '#2f9e8f',
    formato: {
      resumen: '4 preguntas de 2,5 puntos que cubren todos los bloques. Son obligatorias la 2 (diédrico) y la 4 (normalización); en la 1 y la 3 eliges entre A y B.',
      partes: [
        ['1 · Geometría métrica (1.A o 1.B)', '2,5 p', 'Arco capaz, lugares geométricos, potencia, transformaciones, polígonos, equivalencias, tangencias (también por potencia e inversión), cónicas.'],
        ['2 · Sistema diédrico', '2,5 p', 'Obligatoria.'],
        ['3 · Sistemas de representación (3.A o 3.B)', '2,5 p', 'Diédrico, axonométrico, cónico o planos acotados. Si sale cónico o acotados, siempre con la alternativa de diédrico o axonométrico.'],
        ['4 · Normalización y documentación gráfica', '2,5 p', 'Obligatoria. Incluye croquis de parte o de todo el ejercicio.']
      ],
      notas: [
        'Se valoran las construcciones auxiliares y todos los pasos, no solo el resultado.',
        'La falta de precisión, claridad o limpieza puede restar hasta el 10 % de cada pregunta.',
        'Material permitido: el habitual de dibujo técnico, paralex, colores, transportador y calculadora (aunque no hace falta). Mejor construir los ángulos con escuadra, cartabón y compás, porque esas construcciones se valoran.',
        'En las axonometrías, el alzado de la pieza se ve siempre desde el eje axonométrico de la derecha.'
      ]
    },
    temario: [
      { b: 'Geometría métrica · Construcciones geométricas', items: [
        'Lugares geométricos y arco capaz',
        'Potencia de un punto respecto a una circunferencia. Eje y centro radical',
        'Transformaciones: traslación, giro, simetría, homotecia',
        'Transformaciones proyectivas: homología y afinidad. Inversión',
        'Polígonos: triángulos, cuadriláteros y regulares. Equivalencia entre polígonos',
        'Tangencias básicas y tangencias por potencia e inversión',
        'Curvas cónicas: elipse, hipérbola y parábola. Rectas tangentes'
      ]},
      { b: 'Sistema diédrico', items: [
        'Punto, recta y plano. Pertenencias e intersecciones',
        'Paralelismo, perpendicularidad y distancias',
        'Abatimientos, giros y cambios de plano. Verdaderas magnitudes',
        'Figuras contenidas en planos',
        'Poliedros regulares (tetraedro, hexaedro, octaedro)',
        'Pirámides y prismas: secciones planas',
        'Conos y cilindros rectos'
      ]},
      { b: 'Otros sistemas de representación', items: [
        'Axonometría ortogonal (isométrica) y oblicua (caballera): ejes y coeficientes de reducción',
        'Perspectiva axonométrica de piezas a partir de sus vistas',
        'Sistema cónico: fundamentos y perspectiva de formas sencillas',
        'Sistema de planos acotados: fundamentos y aplicaciones al terreno'
      ]},
      { b: 'Normalización y documentación gráfica de proyectos', items: [
        'Vistas normalizadas (método europeo) y elección de vistas',
        'Cortes, secciones y roturas',
        'Acotación normalizada (UNE/ISO)',
        'Croquis a mano alzada y escalas',
        'Documentación gráfica de proyectos de arquitectura e ingeniería'
      ]}
    ]
  },
  {
    id: 'cast', nombre: 'Lengua Castellana y Literatura II', corto: 'Castellano', color: '#b8457a',
    formato: {
      resumen: 'Tres bloques: Comunicación escrita (4 p), Conocimiento de la lengua (3 p) y Educación literaria (3 p). 90 minutos. Es el primer examen de la PAU.',
      partes: [
        ['I.1 Comprensión: resumen del texto', '1 p', 'En tercera persona.'],
        ['I.1 Comprensión: idea principal', '1 p', 'Máximo dos líneas.'],
        ['I.2 Producción: texto argumentativo', '2 p', 'De 200 a 300 palabras, en registro formal. Se corrige con rúbrica.'],
        ['II Conocimiento de la lengua', '3 p', 'Tres bloques de preguntas (sintaxis, morfología, léxico o modalización). En cada uno respondes 2 de 3, justificándolo con criterios lingüísticos.'],
        ['III Educación literaria', '2 × 1,5 p', 'Respondes 2 de 3 preguntas sobre un texto de las lecturas obligatorias; una de ellas es más general (relación con el autor, el movimiento o la época).']
      ],
      notas: [
        'Lecturas obligatorias (desde 2025-2026): Cuentos de Emilia Pardo Bazán (selección de 10), Tres sombreros de copa de Miguel Mihura y una selección poética de la Generación del 27 (18 poemas de 6 autores).',
        'Ortografía: se puede restar hasta 2 puntos en total. La primera falta no penaliza y una misma falta repetida cuenta como una sola. Desde la segunda se restan 0,10 por cada tilde y 0,20 por cada falta de otro tipo. Los errores de coherencia, cohesión, gramática o léxico restan 0,2 cada uno, con un máximo de 1 punto.',
        'La Universitat de València publica solucionarios de las últimas convocatorias (Departamento de Filología Española).',
        'Para la PAU 2028 se plantean cambios (tesis en lugar de idea principal, quitar la segmentación morfológica). No afectan a 2027.'
      ]
    },
    temario: [
      { b: 'Comunicación escrita', items: [
        'El texto: adecuación, coherencia y cohesión. Mecanismos de cohesión',
        'Resumen: técnica y redacción en tercera persona',
        'Tema, idea principal y tesis',
        'Textos argumentativos: estructura, tipos de argumentos y conectores',
        'Producción de un texto argumentativo de 200 a 300 palabras en registro formal'
      ]},
      { b: 'Conocimiento de la lengua · Sintaxis', items: [
        'Oración simple: funciones sintácticas y su justificación',
        'Oración compuesta: coordinación y yuxtaposición',
        'Subordinadas sustantivas',
        'Subordinadas de relativo (adjetivas)',
        'Construcciones adverbiales y otras subordinadas',
        'Valores de «se» y de «que»'
      ]},
      { b: 'Conocimiento de la lengua · Morfología, léxico y modalización', items: [
        'Clases de palabras y categorías gramaticales (justificación)',
        'Estructura de la palabra: segmentación en morfemas. Derivación, composición y parasíntesis',
        'Formas no personales del verbo, perífrasis verbales y valores de tiempos y modos',
        'Léxico: significado denotativo y connotativo, sinonimia, antonimia, polisemia, campos semánticos',
        'Modalización: marcas de la subjetividad del emisor (adjetivación valorativa, modalidades oracionales, etc.)'
      ]},
      { b: 'Educación literaria · Lecturas obligatorias', items: [
        'Emilia Pardo Bazán: realismo y naturalismo; el cuento en el siglo XIX',
        'Cuentos de Pardo Bazán: temas, personajes, técnica narrativa',
        'Generación del 27: contexto, características y autores',
        'Selección poética del 27: análisis de los 18 poemas',
        'Miguel Mihura y el teatro de humor; el teatro de posguerra',
        'Tres sombreros de copa: argumento, personajes, humor y temas'
      ]}
    ]
  },
  {
    id: 'ing', nombre: 'Inglés (Lengua Extranjera II)', corto: 'Inglés', color: '#7a5bd4',
    formato: {
      resumen: 'Comprensión (7 p) sobre un texto de 350 a 400 palabras, y expresión escrita (3 p). 90 minutos.',
      partes: [
        ['1 · True / False', '2 p', '4 afirmaciones. Cada una vale 0,5 y solo puntúa si la respuesta y la cita del texto que la justifica son correctas.'],
        ['2 · Preguntas abiertas', '2,5 p', 'Dos preguntas de 1,25 (0,75 por las ideas y 0,5 por la expresión). Con tus propias palabras, no copiando el texto.'],
        ['3 · Vocabulario', '1 p', 'Encontrar en el texto palabras o expresiones a partir de definiciones (4 × 0,25).'],
        ['4 · Elección múltiple', '1,5 p', '3 preguntas de 4 opciones (comprensión, uso del inglés o función comunicativa).'],
        ['5 · Writing', '3 p', 'De 130 a 150 palabras, eligiendo uno de dos temas: opinion essay, for and against o narrativo.']
      ],
      notas: [
        'Writing: estrategia hasta 0,25, corrección gramatical hasta 1, claridad y organización hasta 0,75, y riqueza y precisión del vocabulario hasta 1.',
        'Examen PAU 2027: 2 de junio, a las 9:30 (convocatoria ordinaria), y 1 de julio (extraordinaria).'
      ]
    },
    temario: [
      { b: 'Comprensión lectora', items: [
        'Estrategias para localizar información y justificar True/False con citas exactas',
        'Parafrasear: responder con tus propias palabras (sinónimos, cambios de estructura)',
        'Inferencia de significado por el contexto. Vocabulario a partir de definiciones',
        'Preguntas de elección múltiple: distractores habituales'
      ]},
      { b: 'Gramática (uso del inglés)', items: [
        'Tiempos verbales: present, past, perfect y future (simple y continuo)',
        'Pasiva e impersonales (It is said that… / He is said to…)',
        'Estilo indirecto (reported speech)',
        'Oraciones condicionales (0, 1, 2, 3 y mixtas) e I wish / If only',
        'Relativos (defining / non-defining)',
        'Verbos modales, incluidos los de pasado (must have, should have…)',
        'Gerundio e infinitivo',
        'Conectores: contraste, causa, consecuencia, finalidad, adición'
      ]},
      { b: 'Vocabulario', items: [
        'Formación de palabras: prefijos, sufijos, familias léxicas',
        'Phrasal verbs y colocaciones frecuentes',
        'Vocabulario temático: tecnología, medio ambiente, educación, trabajo, salud, sociedad'
      ]},
      { b: 'Expresión escrita (writing)', items: [
        'Opinion essay: estructura y expresiones de opinión',
        'For and against essay: ventajas, inconvenientes y postura final',
        'Narrativo: tiempos de pasado, secuenciación y descripción',
        'Control del número de palabras (130–150) y revisión de errores típicos'
      ]}
    ]
  },
  {
    id: 'hfil', nombre: 'Historia de la Filosofía', corto: 'H.ª Filosofía', color: '#c79a2b',
    formato: {
      resumen: 'Tres preguntas: comentario de texto (4 p), definición de un concepto (2 p) y redacción (4 p). 90 minutos. Puede preguntarse cualquier punto del temario.',
      partes: [
        ['1 · Comentario de texto (eliges 1 de 2 textos)', '4 p', '1.1 Tema o problema (1 p, 1 o 2 frases). 1.2 Tesis e ideas en que se apoya (1,5 p, unas 100 palabras). 1.3 Contexto historicofilosófico y relación con otros autores o corrientes (1,5 p, unas 200 palabras).'],
        ['2 · Concepto (eliges 1 de 4)', '2 p', 'Definición clara (1 p) y explicación dentro del autor o la época (1 p). Unas 100 palabras.'],
        ['3 · Redacción (tema a o b)', '4 p', '3.1 Desarrollo del tema (3 p, unas 600 palabras). 3.2 Relación con la actualidad (1 p, unas 200 palabras).']
      ],
      notas: [
        'Los textos tienen 15–20 líneas y pueden ser fuentes primarias o secundarias sobre los autores y corrientes del currículo.',
        'Si el enunciado de la redacción es general (un problema en una época), para la nota máxima no basta con hablar de un solo autor.',
        'Ortografía y expresión: hasta 1 punto de descuento (0,10 por falta desde la tercera).',
        'Si contestas más ítems de los pedidos, solo se corrige el primero.'
      ]
    },
    temario: [
      { b: 'Bloque 1 · Filosofía antigua', items: [
        '[C] Historicidad de los problemas y concepciones de la filosofía',
        '[NT] Cosmovisión mítica y explicación filosófica',
        '[NT] El problema de la realidad en los presocráticos',
        '[NT] Los sofistas y Sócrates. Aspasia de Mileto y la mujer en la cultura griega',
        '[NT] El mejor orden social: propuestas de Platón y Aristóteles',
        '[NT] Antropología: Sócrates y el conocimiento de sí; la psique en Platón y Aristóteles',
        '[NT] Ética: intelectualismo socrático-platónico, virtudes en Platón, eudaimonía en Aristóteles',
        '[C] Helenismo: estoicismo y epicureísmo'
      ]},
      { b: 'Bloque 2 · Filosofía medieval', items: [
        '[C] Cuestiones fundamentales de la filosofía medieval',
        '[NT] Fe y razón: la asimilación de la filosofía griega por la teología',
        '[NT] Agustín de Hipona e Hipatia de Alejandría',
        '[C] Filosofía y ciencia: Hildegarda de Bingen y Guillermo de Ockham',
        '[C] Filosofía árabe y judía'
      ]},
      { b: 'Bloque 3 · Filosofía moderna', items: [
        '[C] Renacimiento, protestantismo y revolución científica',
        '[NT] Racionalismo (Descartes) y empirismo (Hume): el fundamento del conocimiento',
        '[C] Origen y fundamento de la sociedad: el contrato social (Hobbes, Locke, Rousseau)',
        '[NT] Kant: filosofía crítica y la metafísica como saber',
        '[NT] El proyecto ilustrado: potencia y límites de la razón',
        '[C] Ilustración y democracia',
        '[NT] La lucha por los derechos: Mary Wollstonecraft y Olympe de Gouges'
      ]},
      { b: 'Bloque 4 · Filosofía contemporánea', items: [
        '[C] Crisis del proyecto ilustrado y crítica contemporánea',
        '[NT] Filosofía de la sospecha: Marx',
        '[NT] Filosofía de la sospecha: Nietzsche',
        '[C] Corrientes filosóficas del siglo XX',
        '[NT] El feminismo: Simone de Beauvoir',
        '[C] El desarraigo según Simone Weil',
        '[C] Hannah Arendt: el análisis del totalitarismo'
      ]}
    ],
    leyenda: 'NT = núcleo temático (de aquí salen textos, conceptos y redacciones). C = epígrafe de contexto (sirve para contextualizar cualquier pregunta). Clasificación de la comisión de materia, acta de octubre de 2026.'
  },
  {
    id: 'hesp', nombre: 'Historia de España', corto: 'H.ª España', color: '#9e3b3b',
    formato: {
      resumen: 'Tres apartados: definiciones (2 p), comentario de fuente (2,5 p) y exposición (3 p de tema a elegir + 2,5 p de pregunta transversal obligatoria).',
      partes: [
        ['1 · Definiciones', '2 p', 'De 4 conceptos, defines 2: breve pero preciso, con ejemplos históricos.'],
        ['2 · Comentario de fuente (eliges 1 de 2)', '2,5 p', 'Naturaleza y tipo de la fuente (0,5), análisis del contenido (1) y contexto histórico nacional e internacional (1). Puede ser un texto, un gráfico, una tabla, un mapa o una imagen.'],
        ['3 · Tema (3.1 o 3.2)', '3 p', 'Tema relacionado con la fuente: antecedentes, desarrollo y consecuencias.'],
        ['4 · Pregunta transversal', '2,5 p', 'Obligatoria. Sobre un aspecto que recorre los siglos XIX y XX.']
      ],
      notas: [
        'En un texto escrito hay que clasificarlo (primaria o secundaria, pública o privada, y por su naturaleza: política, jurídica, historiográfica, periodística, literaria o económica) y justificar la clasificación.',
        'En las imágenes no se exige indicar si la fuente es primaria o secundaria (acta de octubre de 2026).',
        'Gráficos: tipo de representación, serie cronológica, tendencia y fases, y contexto. Mapas: introducción, análisis y conclusión.',
        'La fuente de la pregunta 2 puede ser cualquiera de las que aparecen en los libros de texto de 2.º de Bachillerato.',
        'La evaluación competencial está en las preguntas 1 y 4.'
      ]
    },
    temario: [
      { b: 'Fundamentos', items: [
        'El trabajo del historiador: historiografía, fuentes y método histórico',
        'Situación geoestratégica de España: Europa occidental, Mediterráneo y Atlántico',
        'El Imperio español y su legado'
      ]},
      { b: 'Siglo XIX: crisis del Antiguo Régimen y Estado liberal', items: [
        'La crisis del Antiguo Régimen: Guerra de la Independencia y Cortes de Cádiz',
        'Fernando VII: absolutismo y liberalismo. Independencia de la América hispana',
        'La construcción del Estado liberal: centralización política y administrativa',
        'El constitucionalismo español (1812, 1837, 1845, 1869, 1876)',
        'El Sexenio Democrático',
        'La Restauración: sistema canovista, turnismo y caciquismo. Crisis del 98',
        'Transición al capitalismo: desamortizaciones, industrialización y sus debates',
        'De la sociedad estamental a la de clases: proletariado, clases medias y movimiento obrero'
      ]},
      { b: 'Siglo XX hasta 1939', items: [
        'Crisis de la Restauración (1902-1923)',
        'Dictadura de Primo de Rivera',
        'La II República: reformas estructurales y reacciones antidemocráticas',
        'La Guerra Civil'
      ]},
      { b: 'Franquismo y democracia', items: [
        'El franquismo: totalitarismo y autoritarismo; bases ideológicas',
        'Etapas de la dictadura y relaciones internacionales',
        'Represión, exilio y movimientos de oposición y protesta',
        'Desarrollismo y cambio económico y social',
        'La Transición y la Constitución de 1978',
        'España en la Unión Europea y en el mundo'
      ]},
      { b: 'Ejes transversales (pregunta 4)', items: [
        'Relaciones Iglesia-Estado: confesionalidad, laicismo, secularización y anticlericalismo',
        'Culturas políticas: partidos, movimientos y facciones',
        'Nacionalismos y regionalismos en la España contemporánea',
        'Evolución económica: ritmos, dependencia exterior y desequilibrios',
        'Mundo rural y mundo urbano: éxodo rural y España vaciada',
        'Trabajo, condiciones de vida, asociacionismo y Estado del bienestar',
        'Mujeres en la historia: sociabilidad, emancipación y feminismos',
        'Memoria democrática y reparación de las víctimas',
        'Estudio comparado de los regímenes liberales y desarrollo de la ciudadanía'
      ]}
    ]
  }
];

/* Plan de temas de la app (los que aún no tienen contenido salen como «En preparación»). */
(() => {
  const P = {
    mat: [['mat-algebra', 'Matrices, determinantes y sistemas', 'Álgebra · pregunta 2'], ['mat-geometria', 'Geometría en el espacio', 'Rectas, planos, distancias y ángulos · pregunta 3'], ['mat-limites', 'Funciones, límites y continuidad', 'Análisis · pregunta 4'], ['mat-derivadas', 'Derivadas y aplicaciones', 'Monotonía, extremos, optimización · pregunta 4'], ['mat-integrales', 'Integrales', 'Primitivas, áreas y volúmenes · pregunta 4'], ['mat-probabilidad', 'Probabilidad y distribuciones', 'Bayes, binomial y normal · pregunta 1 (obligatoria)']],
    fis: [['fis-gravitatorio', 'Campo gravitatorio', 'Bloque 1 · 2 puntos'], ['fis-electrico', 'Campo eléctrico', 'Bloque 2 · 3 puntos'], ['fis-magnetico', 'Campo magnético e inducción', 'Bloque 2 · 3 puntos'], ['fis-ondas', 'Vibraciones y ondas', 'MAS, ondas y sonido · bloque 3'], ['fis-optica', 'Luz y óptica geométrica', 'Bloque 3 · 3 puntos'], ['fis-moderna', 'Física relativista, cuántica y nuclear', 'Bloque 4 · 2 puntos']],
    dib: [['dib-metrica', 'Geometría métrica', 'Tangencias, potencia, inversión, cónicas · pregunta 1'], ['dib-diedrico', 'Sistema diédrico', 'Abatimientos, giros, cambios de plano, sólidos · pregunta 2'], ['dib-axonometrico', 'Axonometría, cónico y planos acotados', 'Pregunta 3'], ['dib-normalizacion', 'Normalización: vistas, cortes y acotación', 'Pregunta 4 · croquis']],
    cast: [['cast-texto', 'Comprensión y producción de textos', 'Resumen, idea principal y texto argumentativo · 4 puntos'], ['cast-sintaxis', 'Sintaxis', 'Oración simple y compuesta'], ['cast-morfologia', 'Morfología, léxico y modalización', 'Segmentación, categorías, léxico'], ['cast-pardo-bazan', 'Emilia Pardo Bazán: Cuentos', 'Lectura obligatoria'], ['cast-27', 'La Generación del 27', 'Selección poética · lectura obligatoria'], ['cast-mihura', 'Miguel Mihura: Tres sombreros de copa', 'Lectura obligatoria']],
    ing: [['ing-reading', 'Reading comprehension', 'True/False, preguntas abiertas, vocabulario y test · 7 puntos'], ['ing-grammar', 'Grammar', 'Tiempos, pasiva, estilo indirecto, condicionales, relativos'], ['ing-vocabulary', 'Vocabulary', 'Formación de palabras, phrasal verbs, temas frecuentes'], ['ing-writing', 'Writing', 'Opinion, for and against y narrativo · 3 puntos']],
    hfil: [['hfil-presocraticos', 'Del mito al logos: los presocráticos', 'Filosofía antigua'], ['hfil-socrates-sofistas', 'Sofistas, Sócrates y Aspasia', 'Filosofía antigua'], ['hfil-platon', 'Platón', 'Filosofía antigua'], ['hfil-aristoteles', 'Aristóteles y el helenismo', 'Filosofía antigua'], ['hfil-medieval', 'Filosofía medieval: fe y razón', 'Agustín de Hipona, Hipatia, Ockham'], ['hfil-moderna', 'Racionalismo y empirismo', 'Descartes y Hume'], ['hfil-kant-ilustracion', 'Kant y la Ilustración', 'Wollstonecraft, Olympe de Gouges, contrato social'], ['hfil-marx-nietzsche', 'Marx y Nietzsche', 'Filosofía de la sospecha'], ['hfil-siglo-xx', 'Filosofía del siglo XX', 'Beauvoir, Weil y Arendt']],
    hesp: [['hesp-antiguo-regimen', 'La crisis del Antiguo Régimen', '1808-1833 · Cortes de Cádiz, Fernando VII'], ['hesp-isabel-ii', 'El reinado de Isabel II', '1833-1868 · Estado liberal y carlismo'], ['hesp-sexenio', 'El Sexenio Democrático', '1868-1874 · Amadeo I y I República'], ['hesp-restauracion', 'La monarquía de la Restauración', '1874-1902 · Cánovas y el turnismo'], ['hesp-crisis-restauracion', 'Crisis de la Restauración y dictadura de Primo de Rivera', '1902-1931'], ['hesp-segunda-republica', 'La Segunda República', '1931-1936'], ['hesp-guerra-civil', 'La Guerra Civil', '1936-1939'], ['hesp-posguerra', 'Posguerra y construcción del Estado franquista', '1939-1959'], ['hesp-franquismo-final', 'Consolidación y final del franquismo', '1959-1975'], ['hesp-transicion', 'La Transición a la democracia', '1975-1982']]
  };
  window.PAU_ASIG.forEach(a => { a.plan = (P[a.id] || []).map(([id, titulo, sub]) => ({ id, titulo, sub })); });
})();
