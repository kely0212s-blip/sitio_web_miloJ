/**
 * ====================================================================
 * BANCO OFFLINE DE PREGUNTAS - TRIVIA MILO J
 * ====================================================================
 * 100% local (cero internet). Cubre álbumes (111, 166, En Dormir Sin
 * Madrid, 511, La vida era más corta, Inicios), canciones y letras.
 */

const triviaData = [
  // ── ÁLBUMES Y DISCOGRAFÍA ──
  {
    id: 'q-album-166-bondi',
    category: 'Álbumes',
    question: '¿A qué hace homenaje el título del álbum "166" (2024)?',
    options: [
      'A la línea de colectivos 166 que une Morón con Palermo',
      'Al número de canciones grabadas en su habitación',
      'Al código postal de la Ciudad de Buenos Aires',
      'Al año de fundación del club Deportivo Morón'
    ],
    correctIndex: 0,
    explanation: 'El disco "166" rinde tributo a la línea de colectivos 166 que une su barrio Morón con Palermo.'
  },
  {
    id: 'q-album-111-debut',
    category: 'Álbumes',
    question: '¿Cómo se llama el álbum debut de estudio de Milo J lanzado en 2023?',
    options: ['111', '166', '511', '1708'],
    correctIndex: 0,
    explanation: '"111" fue su primer álbum de estudio (2023), con himnos como "M.A.I" y "Una Bala".'
  },
  {
    id: 'q-ep-madrid-bzrp',
    category: 'Álbumes',
    question: '¿Cuántos temas integraron el EP sorpresa "En Dormir Sin Madrid" junto a Bizarrap?',
    options: ['5 temas', '3 temas', '8 temas', '12 temas'],
    correctIndex: 0,
    explanation: '"En Dormir Sin Madrid" reunió 5 temas grabados en España junto a Bizarrap, incluyendo la Sesión #57.'
  },
  {
    id: 'q-bzrp-vol',
    category: 'Álbumes',
    question: '¿Qué número de BZRP Music Sessions protagonizó Milo J en 2023?',
    options: ['Vol. 57', 'Vol. 52', 'Vol. 55', 'Vol. 59'],
    correctIndex: 0,
    explanation: 'Milo J protagonizó la histórica BZRP Music Sessions, Vol. 57 con apenas 16 años.'
  },
  {
    id: 'q-album-lavida-silvio',
    category: 'Álbumes',
    question: '¿A qué álbum pertenece "Luciérnagas", su colaboración con Silvio Rodríguez?',
    options: ['La vida era más corta', '166', '111', 'En Dormir Sin Madrid'],
    correctIndex: 0,
    explanation: '"Luciérnagas" junto al legendario trovador cubano Silvio Rodríguez forma parte de "La vida era más corta" (2025).'
  },
  {
    id: 'q-ep-511-rnb',
    category: 'Álbumes',
    question: '¿Qué EP de 2023 marcó el crecimiento de Milo J en el R&B y rap melódico antes de "111"?',
    options: ['511', '1708', 'Inicios', '166 Deluxe'],
    correctIndex: 0,
    explanation: 'El EP "511" (2023) consolidó su faceta más melódica y R&B antes del lanzamiento de "111".'
  },
  {
    id: 'q-166-cierre',
    category: 'Álbumes',
    question: '¿Qué canción cierra el álbum "166" mirando todo lo vivido antes de la mayoría de edad?',
    options: ['Antes de los 20', 'Vitalicio', 'Retirada', 'Ni Carlos Ni José'],
    correctIndex: 0,
    explanation: '"Antes de los 20" es el cierre emotivo de "166", repasando su camino junto a su madre y su gente.'
  },
  {
    id: 'q-166-track3',
    category: 'Álbumes',
    question: '¿Qué track de "166" juega en su título con el nombre real de Milo J (Camilo Joaquín) y su barrio?',
    options: ['Ni Carlos Ni José', 'Niño', 'Vitalicio', 'Retirada'],
    correctIndex: 0,
    explanation: '"Ni Carlos Ni José" juega con Camilo Joaquín y el barrio San José de Morón.'
  },

  // ── CANCIONES Y DATOS ──
  {
    id: 'q-song-1708',
    category: 'Canciones',
    question: '¿Qué representa el número "1708" en la canción homónima de Milo J?',
    options: [
      'El código postal de Morón',
      'La fecha de su primer recital',
      'La altura de su calle en San José',
      'El minuto en que grabó su primer tema'
    ],
    correctIndex: 0,
    explanation: '1708 es el código postal de Morón, el partido del conurbano bonaerense donde creció Milo J.'
  },
  {
    id: 'q-song-mai-siglas',
    category: 'Canciones',
    question: '¿Qué significan las siglas "M.A.I", uno de los temas más emblemáticos de "111"?',
    options: [
      'Mi Amor Infinito',
      'Música Argentina Independiente',
      'Morón Antes del Invierno',
      'Mi Alma Inmortal'
    ],
    correctIndex: 0,
    explanation: '"M.A.I" significa "Mi Amor Infinito", una balada acústica dedicada a su pareja.'
  },
  {
    id: 'q-song-rara-vez-prod',
    category: 'Canciones',
    question: '¿Quién produjo el hit mundial "Rara Vez" junto a Milo J?',
    options: ['Taiu', 'Bizarrap', 'Evlay', 'Santiago Alvarado'],
    correctIndex: 0,
    explanation: '"Rara Vez" fue producida por Taiu y grabada cuando Milo tenía apenas 15 años.'
  },
  {
    id: 'q-song-una-bala-feat',
    category: 'Canciones',
    question: '¿Con qué artista mexicano colaboró Milo J en "Una Bala" del álbum "111"?',
    options: ['Peso Pluma', 'Natanael Cano', 'Junior H', 'Gabito Ballesteros'],
    correctIndex: 0,
    explanation: 'Peso Pluma viajó a Buenos Aires para rodar el videoclip de "Una Bala" junto a Milo J.'
  },
  {
    id: 'q-song-carencias-feat',
    category: 'Canciones',
    question: '¿Qué cantante argentina acompaña a Milo J en "Carencias de Cordura"?',
    options: ['Yami Safdie', 'Nicki Nicole', 'María Becerra', 'Emilia'],
    correctIndex: 0,
    explanation: 'Yami Safdie y Milo J fusionaron sus voces en la balada urbana "Carencias de Cordura".'
  },
  {
    id: 'q-song-tus-vueltas',
    category: 'Canciones',
    question: '¿Cuál fue el debut oficial de Milo J en plataformas, grabado a los 14 años en Morón?',
    options: ['Tus Vueltas', 'Milagrosa', 'Rara Vez', 'Fruto'],
    correctIndex: 0,
    explanation: '"Tus Vueltas" (2021) fue su primer lanzamiento oficial, grabado con un micrófono casero a los 14 años.'
  },
  {
    id: 'q-song-milagrosa-duki',
    category: 'Canciones',
    question: '¿Qué canción de "Inicios" (2022) llamó la atención de Duki y lo volvió fenómeno underground?',
    options: ['Milagrosa', 'Fruto', 'Vitalicio', 'Retirada'],
    correctIndex: 0,
    explanation: '"Milagrosa" (2022) impulsó su nombre de boca en boca y captó la atención de referentes como Duki.'
  },
  {
    id: 'q-news-francella',
    category: 'Canciones',
    question: '¿Qué actor argentino protagonizó el cortometraje previo a la BZRP Session #57?',
    options: ['Guillermo Francella', 'Ricardo Darín', 'Rodrigo de la Serna', 'Leonardo Sbaraglia'],
    correctIndex: 0,
    explanation: 'Guillermo Francella protagonizó el cortometraje cinematográfico que presentó "En Dormir Sin Madrid".'
  },
  {
    id: 'q-news-estadio-moron',
    category: 'Canciones',
    question: '¿Dónde celebró Milo J su cumpleaños 18 ante más de 30.000 personas?',
    options: [
      'En el Estadio de Morón (Nuevo Francisco Urbano)',
      'En el Estadio Monumental de Núñez',
      'En el Movistar Arena de Madrid',
      'En el Luna Park'
    ],
    correctIndex: 0,
    explanation: 'El 25 de octubre de 2024 tocó ante más de 30.000 personas en la cancha del Deportivo Morón.'
  },
  {
    id: 'q-song-fruto-fusion',
    category: 'Canciones',
    question: '¿Qué género tradicional argentino fusiona "Fruto" (con Bizarrap) junto al trap?',
    options: ['Folklore', 'Cuarteto', 'Cumbia villera', 'Chamamé electrónico'],
    correctIndex: 0,
    explanation: '"Fruto" combina raíces folklóricas argentinas con trap contemporáneo y suele abrir sus shows.'
  },

  // ── COMPLETA LA LETRA ──
  {
    id: 'q-lyric-rara-vez',
    category: 'Completa la letra',
    question: 'Completa "Rara Vez": "No sé si fue por el brillo de tus ojos o tu ____"',
    options: ['tez', 'voz', 'luz', 'piel'],
    correctIndex: 0,
    explanation: '"No sé si fue por el brillo de tus ojos o tu tez / O si fue por la forma en que miraste, tal vez".'
  },
  {
    id: 'q-lyric-mai-rio',
    category: 'Completa la letra',
    question: 'Completa "M.A.I": "Si algún día de estos se hace gris tu cielo / Lo pintarás mirando un ____"',
    options: ['río', 'mar', 'sol', 'sueño'],
    correctIndex: 0,
    explanation: '"Si algún día de estos se hace gris tu cielo / Lo pintarás mirando un río".'
  },
  {
    id: 'q-lyric-mai-laberinto',
    category: 'Completa la letra',
    question: 'Completa "M.A.I": "Te ofrezco amor real de un corazón sincero / Y quemar la llave que abrió el ____"',
    options: ['laberinto', 'destino', 'camino', 'secreto'],
    correctIndex: 0,
    explanation: 'El estribillo de "M.A.I" cierra diciendo: "Y quemar la llave que abrió el laberinto".'
  },
  {
    id: 'q-lyric-vitalicio',
    category: 'Completa la letra',
    question: 'Completa "Vitalicio": "Tengo contrato ____ con mi gente / Con las esquinas que me vieron crecer de repente"',
    options: ['vitalicio', 'eterno', 'sagrado', 'perfecto'],
    correctIndex: 0,
    explanation: '"Tengo contrato vitalicio con mi gente / Con las esquinas que me vieron crecer de repente".'
  },
  {
    id: 'q-lyric-fruto',
    category: 'Completa la letra',
    question: 'Completa "Fruto": "Hoy recojo el ____ de lo que sembré / Tantas madrugadas que no me frené"',
    options: ['fruto', 'premio', 'triunfo', 'oro'],
    correctIndex: 0,
    explanation: '"Hoy recojo el fruto de lo que sembré / Tantas madrugadas que no me frené".'
  },
  {
    id: 'q-lyric-bzrp57',
    category: 'Completa la letra',
    question: 'Completa "BZRP Session #57": "Pegué un par de temas sin haberlo buscado / Ahora los que no creían me saludan ____"',
    options: ['de al lado', 'en la calle', 'desde abajo', 'con cuidado'],
    correctIndex: 0,
    explanation: '"Pegué un par de temas sin haberlo buscado / Ahora los que no creían me saludan de al lado".'
  },
  {
    id: 'q-lyric-nino',
    category: 'Completa la letra',
    question: 'Completa "Niño": "Titulares que dicen que soy un ____ / Sin saber las noches que pasé en el filo"',
    options: ['prodigio', 'elegido', 'fenómeno', 'artista'],
    correctIndex: 0,
    explanation: '"Titulares que dicen que soy un prodigio / Sin saber las noches que pasé en el filo".'
  },
  {
    id: 'q-lyric-antes20',
    category: 'Completa la letra',
    question: 'Completa "Antes de los 20": "No hablo de plata, hablo de amor / De sacarle a mi ____ todo el dolor"',
    options: ['madre', 'gente', 'barrio', 'casa'],
    correctIndex: 0,
    explanation: '"De sacarle a mi madre todo el dolor / Antes de los veinte logré lo soñado".'
  },
  {
    id: 'q-lyric-luciernagas',
    category: 'Completa la letra',
    question: 'Completa "Luciérnagas": "Yo no veo tu cara en el ataúd, veo un ser de ____ desaparecer"',
    options: ['luz', 'paz', 'amor', 'fe'],
    correctIndex: 0,
    explanation: '"Si miro tu rostro, vuelvo a nacer... Yo no veo tu cara en el ataúd, veo un ser de luz desaparecer".'
  },
  {
    id: 'q-lyric-ni-carlos',
    category: 'Completa la letra',
    question: 'Completa "Ni Carlos Ni José": "Si dejé el colegio pa\' josear (No lo ____) / De a tres días sin dormir"',
    options: ['hagan', 'duden', 'canten', 'sigan'],
    correctIndex: 0,
    explanation: '"Si dejé el colegio pa\' josear (No lo hagan) / De a tres días sin dormir (No lo hagan)".'
  }
];

if (typeof window !== 'undefined') {
  window.TRIVIA_DATA = triviaData;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = triviaData;
}
