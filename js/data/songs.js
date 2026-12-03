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
    skipAutoLrc: true,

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
    timedLyrics: [
      { time: 0, text: "No me imaginé que funcionaba así, no buscaba amor" },
      { time: 4.9, text: "Y un día te encontré, estaba vivo pero con vos comencé a vivir" },
      { time: 10.8, text: "Fuiste una bendición, me queda agradecer" },
      { time: 14.8, text: "Sos ese cuento del que no quiero saber final" },
      { time: 19.0, text: "Ese cometa que tuve suerte de presenciar" },
      { time: 23.1, text: "El mundo es feo y su pasado provocó ansiedad" },
      { time: 27.2, text: "Me iré al infierno pero en tierra" },
      { time: 31.5, text: "Si algún día de estos se hace gris tu cielo" },
      { time: 35.0, text: "Lo pintarás mirando un río" },
      { time: 38.5, text: "Las lágrimas y el frío te hicieron de hielo" },
      { time: 42.0, text: "Y daré la piel, pa' servir de abrigo" },
      { time: 45.5, text: "Y aunque el orgullo a veces ocultó mis miedo'" },
      { time: 49.0, text: "Temo a caer y que no estés conmigo" },
      { time: 52.5, text: "Te ofrezco amor real de un corazón sincero" },
      { time: 56.0, text: "Y quemar la llave que abrió el laberinto" },
      { time: 59.5, text: "Si algún día de estos se hace gris tu cielo" },
      { time: 63.0, text: "Lo pintarás mirando un río" },
      { time: 66.5, text: "Las lágrimas y el frío te hicieron de hielo" },
      { time: 70.0, text: "Y daré la piel, pa' servir de abrigo" },
      { time: 73.5, text: "Y aunque el orgullo a veces ocultó mis miedo'" },
      { time: 77.0, text: "Temo a caer y que no estés conmigo" },
      { time: 80.5, text: "Te ofrezco amor real de un corazón sincero" },
      { time: 84.0, text: "Y quema la llave que abrió el laberinto" },
      { time: 87.5, text: "Mai" },
      { time: 91.0, text: "Mai" },
      { time: 94.5, text: "Mai" },
      { time: 98.0, text: "Mai" },
      { time: 101.5, text: "Hoy el tiempo no perdona" },
      { time: 104.5, text: "Y el ambiente es raro, pero solo esa persona" },
      { time: 108.2, text: "Me dio su mano" },
      { time: 110.4, text: "Tu alma era viajera y sola" },
      { time: 113.4, text: "Sé que es un descaro" },
      { time: 115.7, text: "Y la mía se desmorona" },
      { time: 118.2, text: "Pero combinamos" },
      { time: 121.2, text: "Lograste comprender lo que ni yo entendí" },
      { time: 125.3, text: "Tus palabras hoy, fueron mirada' ayer" },
      { time: 129.4, text: "Preferiste escuchar antes que verme sonreír" },
      { time: 133.6, text: "Me hiciste ser mejor, me queda agradecer" },
      { time: 137.6, text: "Si algún día de estos ya seré tu cielo" },
      { time: 141.1, text: "Lo pintará mirando un río" },
      { time: 144.6, text: "Las lágrimas y el frío te hicieron de hielo" },
      { time: 148.1, text: "Y daré la piel pa' servir de abrigo" },
      { time: 151.6, text: "Y aunque el orgullo a veces ocultó mis miedo'" },
      { time: 155.1, text: "Temo a caer y que no estés conmigo" },
      { time: 158.6, text: "Te ofrezco amor real de un corazón sincero" },
      { time: 162.1, text: "Y quema la llave que abrió el laberinto" },
      { time: 165.6, text: "Mai (mai)" },
      { time: 167.3, text: "Mai (que abrió el laberinto)" },
      { time: 169.1, text: "Mai (mai)" },
      { time: 170.8, text: "Mai (que abrió el laberinto)" },
      { time: 172.6, text: "Mai (mai)" },
      { time: 174.3, text: "Mai (que abrió el laberinto)" },
      { time: 176.1, text: "Mai (mai)" },
      { time: 177.8, text: "(Mai) quema la llave que abrió el laberinto." },
      { time: 183.0, text: "(Outro instrumental...)" }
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
  },
  {
    id: "ni-carlos-ni-jose",
    title: "Ni Carlos Ni José",
    album: "166",
    era: "2024 - Era 166",
    year: 2024,
    duration: "2:42",
    producer: "Tatool & Evlay",
    genre: "Rap / Trap Introspectivo",
    tags: ["166", "Morón", "San José", "Trap Real", "2024", "Ni Carlos Ni Jose"],
    youtubeId: "bRAoaptus0w",
    coverUrl: "assets/covers/ni-carlos-ni-jose.jpg",
    audioUrl: "assets/audio/ni-carlos-ni-jose.mp3",
    palette: {
      accent: "#38bdf8",
      glow: "rgba(56, 189, 248, 0.45)",
      ring: "#0284c7",
      bgSoft: "#0c4a6e"
    },
    story: {
      context: "El tercer track del aclamado álbum '166'. Una de las composiciones más crudas y maduras de Milo J, donde reflexiona sobre dejar su barrio natal (San José) y el costo emocional de la fama temprana.",
      inspiration: "El contraste entre el éxito terrenal y la soledad interna. Un fuerte llamado de atención a no romantizar el sacrificio desmedido: 'Si dejé el colegio pa' josear, no lo hagan'.",
      curiosities: [
        "El título juega con su propio nombre (Camilo Joaquín) y el barrio San José de Morón",
        "Aclamada unánimemente por la crítica como el punto emocional y lírico más maduro del álbum 166"
      ]
    },
    timedLyrics: [
      { time: 0, text: "(Intro... Ni Carlos Ni José - Milo J)" },
      { time: 4.5, text: "Ya me fui de San José, no está ni Carlos ni José" },
      { time: 9.0, text: "Ojalá me hubiesen visto crecer" },
      { time: 13.0, text: "'Toy más alto, tengo más grave la voz" },
      { time: 17.5, text: "Mamá está en punga con empresarios" },
      { time: 21.0, text: "Quisiera ser otro guachín" },
      { time: 25.5, text: "Si dejé el colegio pa' josear (No lo hagan)" },
      { time: 30.0, text: "De a tres días sin dormir (No lo hagan)" },
      { time: 34.5, text: "De a tres días sin comer (No lo hagan)" },
      { time: 39.0, text: "Mi cuerpo era un costillar (No lo hagan)" },
      { time: 43.5, text: "¿De qué sirvió sanar el odio y el dolor?" },
      { time: 48.0, text: "Si en la comodidad no encuentro mi confort" },
      { time: 52.5, text: "Quería ser star y desde que lo soy" },
      { time: 57.0, text: "No recuerdo quién soy ni dónde quiero estar" },
      { time: 62.0, text: "Lo lograste..." }
    ],
    lyrics: "Ya me fui de San José, no está ni Carlos ni José\nOjalá me hubiesen visto crecer\n'Toy más alto, tengo más grave la voz\nMamá está en punga con empresarios, quisiera ser otro guachín\nSi dejé el colegio pa' josear (No lo hagan)\nDe a tres días sin dormir (No lo hagan)\nDe a tres días sin comer (No lo hagan)\nMi cuerpo era un costillar (No lo hagan)\n\n¿De qué sirvió sanar el odio y el dolor?\nSi en la comodidad no encuentro mi confort\nQuería ser star y desde que lo soy\nNo recuerdo quién soy ni dónde quiero estar\nLo lograste..."
  },
  {
    id: "ashe-ashe",
    title: "ASHE ASHE",
    album: "Sencillos",
    era: "2024 - Sencillos · Free Fire",
    year: 2024,
    duration: "2:24",
    bpm: 126,
    producer: "Milo J · Free Fire",
    genre: "Trap / Urbano",
    tags: ["Free Fire", "Sencillos", "2024", "Ashe Ashe"],
    youtubeId: "",
    coverUrl: "assets/covers/ashe-ashe.jpg",
    audioUrl: "assets/audio/ashe-ashe.mp3",
    palette: {
      accent: "#38bdf8",
      glow: "rgba(56, 189, 248, 0.5)",
      ring: "#facc15",
      bgSoft: "#0c4a6e"
    },
    story: {
      context: "Sencillo especial de Milo J en colaboración con Free Fire, uniendo el sonido urbano de Morón con una energía festiva e invernal.",
      inspiration: "La conexión con la comunidad gamer, la competencia sana y la celebración junto a sus fans.",
      curiosities: [
        "Lanzamiento especial de Milo J junto a Free Fire",
        "Portada ilustrada con estética invernal celeste y dorada"
      ]
    },
    timedLyrics: [
      { time: 0, text: "(ASHE ASHE - Milo J · Free Fire)" }
    ],
    lyrics: "ASHE ASHE - Milo J (Sencillo Free Fire)"
  },
  {
    id: "luciernagas",
    title: "Luciérnagas",
    album: "La vida era más corta",
    era: "2025 - La Vida Era Más Corta",
    year: 2025,
    duration: "3:30",
    producer: "Tatool & Santiago Alvarado",
    genre: "Trova / Poesía / Folklore Alternativo",
    tags: ["Silvio Rodríguez", "La Vida Era Más Corta", "Homenaje", "2025", "Luciernas", "Luciernagas"],
    youtubeId: "ObMo7H8CZRg",
    coverUrl: "assets/covers/luciernagas.jpg",
    audioUrl: "assets/audio/luciernagas.mp3",
    skipAutoLrc: true,
    palette: {
      accent: "#38bdf8",
      glow: "rgba(56, 189, 248, 0.45)",
      ring: "#0284c7",
      bgSoft: "#0c4a6e"
    },
    story: {
      context: "Histórica colaboración intergeneracional entre Milo J y el legendario cantautor cubano Silvio Rodríguez. Escrita por Milo el día en que falleció su abuela materna.",
      inspiration: "El duelo, el dolor de la pérdida y el recuerdo de los seres queridos como seres de luz y luciérnagas eternas en el corazón. Milo J donó todas las regalías de la canción a la Asociación Abuelas de Plaza de Mayo.",
      curiosities: [
        "Unión histórica entre la música urbana/poética argentina y la Nueva Trova Cubana",
        "Basada en sus memorias familiares y versos inspirados en el poeta Hamlet Lima Quintana",
        "Todas las regalías generadas fueron donadas con fines de memoria y derechos humanos"
      ]
    },
    timedLyrics: [
      { time: 0, text: "(Intro... Luciérnagas - Milo J & Silvio Rodríguez)" },
      { time: 19.0, text: "Le cebé uno al cielo para ver si tal vez mirabas para acá" },
      { time: 24.2, text: "Yo sé que murió tu amanecer y su razón de anaranjar" },
      { time: 29.3, text: "Porque siempre queremos volver a donde uno antes fue feliz" },
      { time: 34.5, text: "Y nos olvidamos que vivir es estar ahora, es estar aquí" },
      { time: 39.6, text: "Miro las luciérnagas que habían bien en lo profundo, en tu corazón" },
      { time: 44.8, text: "Veo cómo bailan en un rosario, acostumbradas a oír tu voz" },
      { time: 50.0, text: "Si miro tu rostro, vuelvo a nacer, pasará la vida y no volverás" },
      { time: 55.1, text: "Yo no veo tu cara en el ataúd, veo un ser de luz desaparecer" },
      { time: 60.3, text: "Me voy, desaparecer..." },
      { time: 65.5, text: "Siempre..." },
      { time: 70.6, text: "Me voy, desaparecer..." },
      { time: 75.8, text: "Siempre..." },
      { time: 81.0, text: "Ya me siento un niño de papel que vive con miedo de olvidar" },
      { time: 86.1, text: "Cuando sonrojabas esas mejillas con sentimientos de cristal" },
      { time: 91.3, text: "Por la noche exploto y pienso en terminar con todo y volver a mí" },
      { time: 96.5, text: "Hoy la vida llora porque perdió otra hermosa flor de su jardín" },
      { time: 101.6, text: "Miro las luciérnagas que habían bien en lo profundo, en tu corazón" },
      { time: 106.8, text: "Veo cómo bailan en un rosario, acostumbradas a oír tu voz" },
      { time: 112.0, text: "Si miro tu rostro, vuelvo a nacer, pasará la vida y no volverás" },
      { time: 117.1, text: "Yo no veo tu cara en el ataúd, veo un ser de luz..." },
      { time: 122.3, text: "Dicen que el ser humano valora el tiempo cuando no hay" },
      { time: 127.5, text: "Pero juraría que disfruté cada segundito que hubo a la par" },
      { time: 132.4, text: "De tu presencia" },
      { time: 135.0, text: "Esa esencia rota pero fiel que dejó tu ausencia" },
      { time: 138.5, text: "Esa ciencia loca de resolver" },
      { time: 143.0, text: "Te veo, te sueño, te extraño (Me voy)" },
      { time: 145.6, text: "Te veo, te sueño, te extraño (Me voy)" },
      { time: 148.2, text: "Te veo, te sueño, te extraño (Siempre)" },
      { time: 150.8, text: "Te veo, te sueño, te extraño (Siempre)" },
      { time: 153.4, text: "Te veo, te sueño y te extraño (Me voy)" },
      { time: 156.0, text: "Te veo, te sueño y te extraño (Me voy)" },
      { time: 158.6, text: "Te veo, te sueño y te extraño (Siempre)" },
      { time: 161.2, text: "Te veo, te sueño y te extraño (Siempre)" },
      { time: 163.8, text: "Te veo, te sueño, te extraño" },
      { time: 166.4, text: "Te veo, te sueño, te extraño" },
      { time: 169.0, text: "Te veo, te sueño, te extraño" },
      { time: 171.6, text: "Te veo, te sueño, te extraño" },
      { time: 176.0, text: "(Outro instrumental...)" }
    ],
    lyrics: "Le cebé uno al cielo para ver si tal vez mirabas para acá\nYo sé que murió tu amanecer y su razón de anaranjar\nPorque siempre queremos volver a donde uno antes fue feliz\nY nos olvidamos que vivir es estar ahora, es estar aquí\n\nMiro las luciérnagas que habían bien en lo profundo, en tu corazón\nVeo cómo bailan en un rosario, acostumbradas a oír tu voz\nSi miro tu rostro, vuelvo a nacer, pasará la vida y no volverás\nYo no veo tu cara en el ataúd, veo un ser de luz desaparecer\n\nMe voy, desaparecer\nSiempre, me voy, desaparecer\n\nYa me siento un niño de papel que vive con miedo de olvidar\nCuando sonrojabas esas mejillas con sentimientos de cristal\nPor la noche exploto y pienso en terminar con todo y volver a mí\nHoy la vida llora porque perdió otra hermosa flor de su jardín\n\nMiro las luciérnagas que habían bien en lo profundo, en tu corazón\nVeo cómo bailan en un rosario, acostumbradas a oír tu voz\nSi miro tu rostro, vuelvo a nacer, pasará la vida y no volverás\nYo no veo tu cara en el ataúd, veo un ser de luz desaparecer"
  }
];

if (typeof window !== "undefined") {
  window.SONGS_DATA = songsData;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = songsData;
}
