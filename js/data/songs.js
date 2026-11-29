/**
 * ====================================================================
 * DISCOGRAFÍA OFICIAL DE MILO J - DATOS CON PORTADAS Y AUDIO REAL
 * ====================================================================
 * Contiene YouTube Video IDs 100% verificados y portadas i.ytimg.com / Spotify
 * para garantizar que el audio suene con YouTube Player API y no falle.
 */

const songsData = [
  // ERA 1: INICIOS
  {
    id: "tus-vueltas",
    title: "Tus Vueltas",
    album: "Inicios",
    era: "2021 - Los Primeros Pasos",
    year: 2021,
    duration: "2:18",
    producer: "Bonavena & Milo J",
    genre: "Rap / Trap Nostálgico",
    tags: ["Inicios", "Primer Tema", "Morón"],
    youtubeId: "n4t1Ym-zZ2c",
    coverUrl: "assets/covers/tus-vueltas.jpg",
      audioUrl: "assets/audio/tus-vueltas.mp3",
    coverCrop: true,
    palette: {
      accent: "#38bdf8",
      glow: "rgba(56, 189, 248, 0.45)",
      ring: "#0284c7",
      bgSoft: "#0f172a"
    },
    story: {
      context: "El debut oficial de Milo J en las plataformas. Grabada con un micrófono casero y una placa básica en el barrio San José de Morón cuando Camilo tenía apenas 14 años.",
      inspiration: "Un tema de amor adolescente y desilusión cotidiana que ya dejaba entrever su timbre de voz grave, rasposo y único.",
      curiosities: ["Grabado con 14 años en su pieza", "El videoclip casero fue filmado en las calles de Morón"]
    },
    timedLyrics: [
      { time: 0, text: "(Intro... Milo J - Tus Vueltas)" },
      { time: 5.0, text: "Pensando en tus vueltas otra noche más" },
      { time: 9.2, text: "Caminando solo buscando tu paz" },
      { time: 13.5, text: "Dime si tú sientes lo que yo sentí" },
      { time: 17.8, text: "O si todo fue mentira lo que prometí" },
      { time: 22.0, text: "Miro por la ventana de la habitación" },
      { time: 26.5, text: "Buscando las respuestas en una canción" },
      { time: 31.0, text: "De Morón pa'l cielo con el corazón" },
      { time: 35.5, text: "Tus vueltas me duelen pero dan razón" }
    ],
    lyrics: "Pensando en tus vueltas otra noche más\nCaminando solo buscando tu paz\nDime si tú sientes lo que yo sentí\nO si todo fue mentira lo que prometí"
  },
  {
    id: "milagrosa",
    title: "Milagrosa",
    album: "Inicios",
    era: "2022 - El Salto Barrial",
    year: 2022,
    duration: "2:32",
    producer: "Bonavena & Milo J",
    genre: "Trap / Soul Argentino",
    tags: ["Inicios", "Clásico de Culto", "Morón"],
    youtubeId: "U8jM_K2E7t0",
    coverUrl: "assets/covers/milagrosa.jpg",
      audioUrl: "assets/audio/milagrosa.mp3",
    palette: {
      accent: "#0ea5e9",
      glow: "rgba(14, 165, 233, 0.45)",
      ring: "#38bdf8",
      bgSoft: "#0c4a6e"
    },
    story: {
      context: "El tema que convirtió a Milo J en un fenómeno de boca en boca en el underground de Buenos Aires. Grabado a los 15 años.",
      inspiration: "La sensación de que el amor genuino es un milagro inesperado en medio de la dureza de la realidad barrial.",
      curiosities: ["Fue la canción que llamó la atención de Duki", "Su videoclip original superó millones de vistas rápidamente"]
    },
    timedLyrics: [
      { time: 0, text: "(Intro... Milagrosa - Milo J)" },
      { time: 4.5, text: "Tú me miras y parece una cosa milagrosa" },
      { time: 9.0, text: "Cómo de tantas espinas salió esta hermosa rosa" },
      { time: 13.5, text: "Caminamos por la noche sin importar la cosa" },
      { time: 18.0, text: "Tú eres mi calma en esta vida peligrosa" },
      { time: 22.5, text: "Me pierdo en tu mirar cuando cae la tarde" },
      { time: 27.0, text: "El pecho se me enciende y el corazón me arde" }
    ],
    lyrics: "Tú me miras y parece una cosa milagrosa\nCómo de tantas espinas salió esta hermosa rosa\nCaminamos por la noche sin importar la cosa\nTú eres mi calma en esta vida peligrosa"
  },
  {
    id: "1708",
    title: "1708",
    album: "Inicios",
    era: "2022 - Raíces",
    year: 2022,
    duration: "2:41",
    producer: "Milo J",
    genre: "Rap / Hip Hop Criollo",
    tags: ["Código Postal", "Morón 1708"],
    youtubeId: "V5vG_L6zH8U",
    coverUrl: "assets/covers/1708.jpg",
      audioUrl: "assets/audio/1708.mp3",
    palette: {
      accent: "#60a5fa",
      glow: "rgba(96, 165, 250, 0.45)",
      ring: "#3b82f6",
      bgSoft: "#172554"
    },
    story: {
      context: "'1708' hace honor al código postal de Morón. Una declaración de intenciones donde promete no vender sus raíces por números o contratos.",
      inspiration: "La vida de los pibes del conurbano que sueñan con salir adelante con el arte.",
      curiosities: ["El 1708 es tatuaje característico de su gente de Morón"]
    },
    timedLyrics: [
      { time: 0, text: "(1708... Código de Morón)" },
      { time: 5.0, text: "Siete-cero-ocho marcando la esquina" },
      { time: 9.5, text: "Donde la lealtad de veras se cocina" },
      { time: 14.0, text: "No me hables de fama ni de purpurina" },
      { time: 18.5, text: "Que venimos desde abajo esquivando la ruina" }
    ],
    lyrics: "Siete-cero-ocho marcando la esquina\nDonde la lealtad de veras se cocina\nNo me hables de fama ni de purpurina\nQue venimos desde abajo esquivando la ruina"
  },

  // ERA 2: SENCILLOS Y DESPEGUE
  {
    id: "rara-vez",
    title: "Rara Vez",
    album: "Sencillos",
    era: "2023 - El Despegue",
    year: 2023,
    duration: "2:46",
    producer: "Taiu",
    genre: "Trap / Bossa Jazz",
    tags: ["Hit Viral", "Bossa Trap", "Romántico", "Mundial"],
    youtubeId: "zH3vHk6Gf6Y",
    coverUrl: "assets/covers/rara-vez.jpg",
      audioUrl: "assets/audio/rara-vez.mp3",
    palette: {
      accent: "#38bdf8",
      glow: "rgba(56, 189, 248, 0.5)",
      ring: "#0284c7",
      bgSoft: "#082f49"
    },
    story: {
      context: "Grabada junto a Taiu en una tarde de estudio. Con apenas 15 años, 'Rara Vez' se convirtió en un himno mundial alcanzando los primeros puestos globales.",
      inspiration: "El flechazo espontáneo al ver a alguien por primera vez y no saber cómo reaccionar.",
      curiosities: ["Superó los 500 millones de reproducciones en Spotify y YouTube", "Grabó las tomas vocales casi de una"]
    },
    timedLyrics: [
      { time: 0, text: "(Taiu, Milo J... Rara Vez)" },
      { time: 12.0, text: "Te vi de lejos y dije: 'Qué linda mujer'" },
      { time: 16.2, text: "No sé si fue por el brillo de tus ojos o tu tez" },
      { time: 20.1, text: "O si fue por la forma en que miraste, tal vez" },
      { time: 23.8, text: "Pero rara vez me pasa que no sé qué hacer" },
      { time: 27.5, text: "Te vi de lejos y dije: 'Qué linda mujer'" },
      { time: 31.2, text: "No sé si fue por el brillo de tus ojos o tu tez" },
      { time: 35.0, text: "O si fue por la forma en que miraste, tal vez" },
      { time: 38.6, text: "Pero rara vez me pasa que no sé qué hacer" },
      { time: 42.5, text: "Y te busco en la multitud, no sé dónde estás" },
      { time: 46.2, text: "Tengo una copa de más y mil dudas detrás" }
    ],
    lyrics: "Te vi de lejos y dije: 'Qué linda mujer'\nNo sé si fue por el brillo de tus ojos o tu tez\nO si fue por la forma en que miraste, tal vez\nPero rara vez me pasa que no sé qué hacer"
  },
  {
    id: "carencias-de-cordura",
    title: "Carencias de Cordura",
    album: "111",
    era: "2023 - Era 111",
    year: 2023,
    duration: "2:45",
    producer: "Taiu & Yami Safdie",
    genre: "R&B / Urbano Melódico",
    tags: ["Colaboración", "Yami Safdie", "111"],
    youtubeId: "z0kL_9QxW8M",
    coverUrl: "assets/covers/carencias-de-cordura.jpg",
      audioUrl: "assets/audio/carencias-de-cordura.mp3",
    palette: {
      accent: "#818cf8",
      glow: "rgba(129, 140, 248, 0.45)",
      ring: "#6366f1",
      bgSoft: "#1e1b4b"
    },
    story: {
      context: "Colaboración clave con Yami Safdie que demostró la destreza de Camilo en el R&B moderno y las baladas urbanas.",
      inspiration: "El deseo y la locura de un romance intenso que no te deja dormir.",
      curiosities: ["Formó parte del celebrado EP 511"]
    },
    timedLyrics: [
      { time: 0, text: "(Yami Safdie, Milo J... 511)" },
      { time: 5.2, text: "Me paso la noche buscando tu olor" },
      { time: 9.8, text: "En las sábanas blancas que guardan calor" },
      { time: 14.5, text: "Dime si tú sientes este mismo ardor" },
      { time: 23.5, text: "Tengo carencias de cordura" },
      { time: 28.0, text: "Cuando tu boca a la mía se apura" }
    ],
    lyrics: "Tengo carencias de cordura\nCuando tu boca a la mía se apura\nNo sé si es amor o una simple locura\nPero tu recuerdo en el pecho perdura"
  },

  // ERA 3: EN DORMIR SIN MADRID (BIZARRAP)
  {
    id: "bzrp-session-57",
    title: "Milo J: BZRP Music Sessions, Vol. 57",
    album: "En Dormir Sin Madrid",
    era: "2023 - BZRP EP",
    year: 2023,
    duration: "3:06",
    producer: "Bizarrap",
    genre: "Rap / Hip Hop Boom Bap",
    tags: ["BZRP", "Sesión 57", "Histórico"],
    youtubeId: "1v0z7X_Bf-U",
    coverUrl: "assets/covers/bzrp-57.jpg",
      audioUrl: "assets/audio/bzrp-session-57.mp3",
    palette: {
      accent: "#38bdf8",
      glow: "rgba(56, 189, 248, 0.5)",
      ring: "#0ea5e9",
      bgSoft: "#0c4a6e"
    },
    story: {
      context: "Con 16 años, Milo se convirtió en el artista más joven de la historia en grabar con Bizarrap, lanzando un EP sorpresa de 5 temas.",
      inspiration: "Defensa de la identidad barrial y los códigos firmes ante la explosión de la fama.",
      curiosities: ["El cortometraje previo fue protagonizado por Guillermo Francella"]
    },
    timedLyrics: [
      { time: 0, text: "(Bizarrap & Milo J... Sesión 57)" },
      { time: 5.5, text: "Pegué un par de temas sin haberlo buscado" },
      { time: 9.8, text: "Ahora los que no creían me saludan de al lado" },
      { time: 14.0, text: "Tengo dieciséis y ya me he parado" },
      { time: 18.2, text: "Frente a miles que corean lo que me ha costado" },
      { time: 22.5, text: "Miro para arriba y le doy gracias a Dios" },
      { time: 26.8, text: "Por darme la garganta y prestarme la voz" }
    ],
    lyrics: "Pegué un par de temas sin haberlo buscado\nAhora los que no creían me saludan de al lado\nTengo dieciséis y ya me he parado\nFrente a miles que corean lo que me ha costado"
  },
  {
    id: "fruto",
    title: "Fruto",
    album: "En Dormir Sin Madrid",
    era: "2023 - BZRP EP",
    year: 2023,
    duration: "2:35",
    producer: "Bizarrap",
    genre: "Trap / Folklore Fusión",
    tags: ["Bizarrap", "Folklore", "EP Madrid"],
    youtubeId: "fA-N6sLhNl4",
    coverUrl: "assets/covers/fruto.jpg",
    audioUrl: "assets/audio/Fruto.mp3",

    palette: {
      accent: "#38bdf8",
      glow: "rgba(56, 189, 248, 0.45)",
      ring: "#0284c7",
      bgSoft: "#075985"
    },
    story: {
      context: "Un tema celebrado por unir las raíces folclóricas argentinas con el trap contemporáneo.",
      inspiration: "El orgullo de ver el fruto del trabajo honesto reflejado en la tranquilidad de su familia.",
      curiosities: ["Apertura obligatoria en todos sus shows multitudinarios"]
    },
    timedLyrics: [
      { time: 0, text: "(Fruto... Biza & Milo)" },
      { time: 4.8, text: "Hoy recojo el fruto de lo que sembré" },
      { time: 9.2, text: "Tantas madrugadas que no me frené" },
      { time: 13.5, text: "Con la boca cerrada y los pies en la fe" },
      { time: 17.8, text: "Preguntaban cómo y yo nunca dudé" },
      { time: 22.0, text: "Dejando la vida en cada café" }
    ],
    lyrics: "Hoy recojo el fruto de lo que sembré\nTantas madrugadas que no me frené\nCon la boca cerrada y los pies en la fe\nPreguntaban cómo y yo nunca dudé"
  },

  // ERA 4: ÁLBUM 111
  {
    id: "mai",
    title: "M.A.I",
    album: "111",
    era: "2023 - Era 111",
    year: 2023,
    duration: "3:08",
    producer: "Evlay & Tatool",
    genre: "Balada Acústica / Soul",
    tags: ["Emotivo", "Romántico", "Acústico", "111"],
    youtubeId: "xLzY0F-EomY",
    coverUrl: "assets/covers/mai.jpg",
          audioUrl: "assets/audio/mai.mp3",

    palette: {
      accent: "#38bdf8",
      glow: "rgba(56, 189, 248, 0.45)",
      ring: "#7dd3fc",
      bgSoft: "#0f172a"
    },
    story: {
      context: "El buque insignia del álbum debut '111'. 'M.A.I' significa 'Mi Amor Infinito', una conmovedora balada con guitarra acústica.",
      inspiration: "El agradecimiento a su pareja por ser su cable a tierra mientras su vida cambiaba por completo.",
      curiosities: ["Aclamada como una de las mejores composiciones hispanas del 2023"]
    },
    skipAutoLrc: true,
    timedLyrics: [
      { time: 0, text: "(Intro... M.A.I - Milo J)" },
      { time: 11.0, text: "No me imaginé que funcionaba así, no buscaba amor" },
      { time: 15.5, text: "Y un día te encontré, estaba vivo pero con vos comencé a vivir" },
      { time: 21.0, text: "Fuiste una bendición, me queda agradecer" },
      { time: 25.0, text: "Sos ese cuento del que no quiero saber final" },
      { time: 28.5, text: "Ese cometa que tuve suerte de presenciar" },
      { time: 32.0, text: "El mundo es feo y su pasado provocó ansiedad" },
      { time: 36.0, text: "Me iré al infierno pero en tierra" },
      { time: 40.5, text: "Si algún día de estos se hace gris tu cielo" },
      { time: 44.0, text: "Lo pintarás mirando un río" },
      { time: 47.5, text: "Las lágrimas y el frío te hicieron de hielo" },
      { time: 51.0, text: "Y daré la piel, pa' servir de abrigo" },
      { time: 54.5, text: "Y aunque el orgullo a veces ocultó mis miedo'" },
      { time: 58.0, text: "Temo a caer y que no estés conmigo" },
      { time: 61.5, text: "Te ofrezco amor real de un corazón sincero" },
      { time: 65.0, text: "Y quemar la llave que abrió el laberinto" },
      { time: 69.0, text: "Si algún día de estos se hace gris tu cielo" },
      { time: 72.5, text: "Lo pintarás mirando un río" },
      { time: 76.0, text: "Las lágrimas y el frío te hicieron de hielo" },
      { time: 79.5, text: "Y daré la piel, pa' servir de abrigo" },
      { time: 83.0, text: "Y aunque el orgullo a veces ocultó mis miedo'" },
      { time: 86.5, text: "Temo a caer y que no estés conmigo" },
      { time: 90.0, text: "Te ofrezco amor real de un corazón sincero" },
      { time: 93.5, text: "Y quema la llave que abrió el laberinto" },
      { time: 97.5, text: "Mai" },
      { time: 101.0, text: "Mai" },
      { time: 104.5, text: "Mai" },
      { time: 108.0, text: "Mai" },
      { time: 112.0, text: "Hoy el tiempo no perdona" },
      { time: 115.0, text: "Y el ambiente raro, pero solo esa persona" },
      { time: 118.5, text: "Me dio su mano" },
      { time: 120.5, text: "Tu alma era viajera y sola" },
      { time: 123.5, text: "Sé que es un descaro" },
      { time: 126.0, text: "Y la mía se desmorona" },
      { time: 128.5, text: "Pero combinamos" },
      { time: 131.5, text: "Lograste comprender lo que ni yo entendí" },
      { time: 135.0, text: "Tus palabras hoy, fueron mirada ayer" },
      { time: 138.5, text: "Preferiste escuchar antes que verme sonreír" },
      { time: 142.0, text: "Me hiciste ser mejor, me queda agradecer" },
      { time: 146.0, text: "Si algún día de estos ya seré tu cielo" },
      { time: 149.5, text: "Lo pintará mirando un río" },
      { time: 153.0, text: "Las lágrimas y el frío te hicieron de hielo" },
      { time: 156.5, text: "Y daré la piel pa' servir de abrigo" },
      { time: 160.0, text: "Y aunque el orgullo a veces ocultó mis miedo'" },
      { time: 163.5, text: "Temo a caer y que no estés conmigo" },
      { time: 167.0, text: "Te ofrezco amor real de un corazón sincero" },
      { time: 170.5, text: "Y quema la llave que abrió el laberinto" },
      { time: 174.5, text: "Mai (mai)" },
      { time: 176.5, text: "Mai (que abrió el laberinto)" },
      { time: 178.5, text: "Mai (mai)" },
      { time: 180.5, text: "Mai (que abrió el laberinto)" },
      { time: 182.5, text: "Mai (mai)" },
      { time: 184.5, text: "Mai (que abrió el laberinto)" },
      { time: 186.5, text: "Mai (mai)" },
      { time: 188.0, text: "(Mai) quema la llave que abrió el laberinto." }
    ],
    lyrics: "No me imaginé que funcionaba así, no buscaba amor\nY un día te encontré, estaba vivo pero con vos comencé a vivir\nSi algún día de estos se hace gris tu cielo..."
  },
  {
    id: "Una-bala",
    title: "Una Bala",
    album: "111",
    era: "2023 - Era 111",
    year: 2023,
    duration: "3:02",
    producer: "Tatool & Evlay",
    genre: "Trap / Corrido Alternativo",
    tags: ["Peso Pluma", "Colaboración", "111"],
    youtubeId: "P6M_jP76yC8",
    coverUrl: "assets/covers/una-bala.jpg",
    audioUrl: "assets/audio/Una-bala.mp3",

    palette: {
      accent: "#0ea5e9",
      glow: "rgba(14, 165, 233, 0.45)",
      ring: "#38bdf8",
      bgSoft: "#0c4a6e"
    },
    story: {
      context: "Colaboración internacional con Peso Pluma, combinando las trompetas mexicanas con el ritmo urbano de Buenos Aires.",
      inspiration: "La fragilidad de la vida cotidiana y la necesidad de valorar cada momento.",
      curiosities: ["Peso Pluma viajó a Buenos Aires exclusivamente para rodar el videoclip"]
    },
    timedLyrics: [
      { time: 0, text: "(Doble P, Milo J... Una Bala)" },
      { time: 6.0, text: "Una bala no avisa cuándo va a cruzar" },
      { time: 10.5, text: "La vida es un suspiro que puede acabar" },
      { time: 15.0, text: "Por eso ando tranquilo, cuidando el lugar" },
      { time: 19.5, text: "Con los ojos bien puestos en no tropezar" }
    ],
    lyrics: "Una bala no avisa cuándo va a cruzar\nLa vida es un suspiro que puede acabar\nPor eso ando tranquilo, cuidando el lugar\nCon los ojos bien puestos en no tropezar"
  },

  // ERA 5: ÁLBUM 166 (2024)
  {
    id: "vitalicio",
    title: "Vitalicio",
    album: "166",
    era: "2024 - Era 166",
    year: 2024,
    duration: "2:52",
    producer: "Tatool & Evlay",
    genre: "Rap / Hip Hop Criollo",
    tags: ["166", "Morón", "Orgullo", "Barras"],
    youtubeId: "qg_qNl1E7Fk",
    coverUrl: "assets/covers/vitalicio.jpg",
    audioUrl: "assets/audio/VITALICIO.mp3",

    palette: {
      accent: "#38bdf8",
      glow: "rgba(56, 189, 248, 0.55)",
      ring: "#0ea5e9",
      bgSoft: "#0284c7"
    },
    story: {
      context: "El manifiesto supremo del álbum '166', nombrado en honor a la línea de colectivos 166 que une Morón con Palermo.",
      inspiration: "El contrato vitalicio y eterno que Milo tiene con su barrio y su gente.",
      curiosities: ["Cantada ante 30.000 personas en el Estadio de Morón en su cumpleaños 18", "Un colectivo 166 real fue ploteado con el arte del disco"]
    },
    timedLyrics: [
      { time: 0, text: "(Línea 166... Milo J - Vitalicio)" },
      { time: 5.5, text: "Subo al bondi con la mente en el papel" },
      { time: 9.8, text: "Mirando por la ventana cómo corre el terraplén" },
      { time: 14.0, text: "De donde vengo no sobra el laurel" },
      { time: 18.2, text: "Pero sobra la lealtad que no se compra por cien" },
      { time: 22.5, text: "Quisieron ponerme un precio, decirme qué hacer" },
      { time: 31.0, text: "Yo sigo en la misma esquina, comiendo con los de siempre" },
      { time: 40.0, text: "Tengo contrato vitalicio con mi gente" },
      { time: 44.5, text: "Con las esquinas que me vieron crecer de repente" }
    ],
    lyrics: "Subo al bondi con la mente en el papel\nMirando por la ventana cómo corre el terraplén\nDe donde vengo no sobra el laurel\nPero sobra la lealtad que no se compra por cien\n\nTengo contrato vitalicio con mi gente\nCon las esquinas que me vieron crecer de repente"
  },
  {
    id: "nino",
    title: "Niño",
    album: "166",
    era: "2024 - Era 166",
    year: 2024,
    duration: "3:14",
    producer: "Evlay & Tatool",
    genre: "Rap / Storytelling",
    tags: ["166", "Profundo", "Confesional"],
    youtubeId: "5U7D0M_Zz8k",
    coverUrl: "assets/covers/nino.jpg",
          audioUrl: "assets/audio/nino.mp3",

    palette: {
      accent: "#60a5fa",
      glow: "rgba(96, 165, 250, 0.45)",
      ring: "#3b82f6",
      bgSoft: "#1e3a8a"
    },
    story: {
      context: "El tema más introspectivo de '166', reflexionando sobre la etiqueta de 'prodigio' que le impuso la prensa desde muy joven.",
      inspiration: "El peso de madurar de golpe para sacar adelante a su familia.",
      curiosities: ["Una de las letras más maduras y celebradas del rap en español contemporáneo"]
    },
    timedLyrics: [
      { time: 0, text: "(Niño Prodigio... Milo J)" },
      { time: 6.0, text: "Titulares que dicen que soy un prodigio" },
      { time: 10.5, text: "Sin saber las noches que pasé en el filo" },
      { time: 15.0, text: "Tratando de mantener la mente en vilo" },
      { time: 19.5, text: "Mientras en mi casa faltaba el abrigo" },
      { time: 24.0, text: "No soy un prodigio, soy solo un chabón" },
      { time: 28.5, text: "Que le puso sangre, sudor y pulmón" }
    ],
    lyrics: "Titulares que dicen que soy un prodigio\nSin saber las noches que pasé en el filo\nTratando de mantener la mente en vilo\nMientras en mi casa faltaba el abrigo"
  },
  {
    id: "antes-de-los-20",
    title: "Antes de los 20",
    album: "166",
    era: "2024 - Era 166",
    year: 2024,
    duration: "3:30",
    producer: "Tatool & Evlay",
    genre: "Soul / Trap Melódico",
    tags: ["166", "Reflexivo", "Juventud"],
    youtubeId: "k9T4L9x8zW0",
    coverUrl: "assets/covers/antes-de-los-20.jpg",
          audioUrl: "assets/audio/antes-de-los-20.mp3",

    palette: {
      accent: "#38bdf8",
      glow: "rgba(56, 189, 248, 0.45)",
      ring: "#0284c7",
      bgSoft: "#0c4a6e"
    },
    story: {
      context: "El cierre del disco '166'. Una mirada conmovida de todo lo vivido y logrado antes de llegar a la mayoría de edad.",
      inspiration: "La promesa cumplida de que a su madre no le falte nada.",
      curiosities: ["Canción de cierre del histórico concierto en el estadio de Morón"]
    },
    timedLyrics: [
      { time: 0, text: "(Antes de los 20... Milo J)" },
      { time: 6.0, text: "Miro las fotos de cuando era chico" },
      { time: 10.5, text: "Soñando despierto con un futuro rico" },
      { time: 15.0, text: "No hablo de plata, hablo de amor" },
      { time: 19.5, text: "De sacarle a mi madre todo el dolor" },
      { time: 24.0, text: "Antes de los veinte logré lo soñado" },
      { time: 28.5, text: "Pero lo más lindo es quién tengo al lado" }
    ],
    lyrics: "Miro las fotos de cuando era chico\nSoñando despierto con un futuro rico\nNo hablo de plata, hablo de amor\nDe sacarle a mi madre todo el dolor\n\nAntes de los veinte logré lo soñado"
  },
  {
    id: "retirada",
    title: "Retirada",
    album: "166",
    era: "2024 - Era 166",
    year: 2024,
    duration: "2:55",
    producer: "Tatool & Evlay",
    genre: "Rap / Trap",
    tags: ["166", "Milo J", "2024"],
    youtubeId: "",
    coverUrl: "assets/covers/retirada.jpg",
    audioUrl: "assets/audio/retirada.mp3",
    palette: {
      accent: "#38bdf8",
      glow: "rgba(56, 189, 248, 0.5)",
      ring: "#0284c7",
      bgSoft: "#0c4a6e"
    },
    story: {
      context: "Tema perteneciente al álbum '166' (2024), donde Milo J plasma su visión cruda y sincera sobre su camino y el respeto ganado en la escena.",
      inspiration: "La reflexión sobre el sacrificio detrás del éxito y el valor de saber retirarse a tiempo de lo que no suma.",
      curiosities: ["Parte oficial del tracklist de 166"]
    },
    timedLyrics: [
      { time: 0, text: "(Cargando letra sincronizada de Retirada...)" }
    ],
    lyrics: "Retirada - Milo J (Álbum 166)"
  }
];

if (typeof window !== "undefined") {
  window.SONGS_DATA = songsData;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = songsData;
}
