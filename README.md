# 🥕 Plataforma Web para Fans de Milo J (Morón 166) • Anime & Soft UI Edition

Una aplicación web moderna, responsiva, con **estética de dibujo anime vibrante** (no opaca, con cel-shading, brillos neón y atardeceres urbanos) creada para los seguidores de **Milo J (Camilo Joaquín Villarruel)**. 

Equipada con:
1. **Reproductor Neumórfico (Soft UI) Persistente** con 3 modos (barra inferior, ventana flotante arrastrable y vista expandida con anillo de progreso radial).
2. **Mascota animada "Mini Milo J"** en estilo chibi que duerme con `zZz`, baila al reproducir y reacciona con expresiones y globos de texto al pausar.
3. **Cursor interactivo de zanahoria** en SVG con 4 estados, mordiscos, migas y física de gravedad.
4. **Catálogo interactivo con letras completas, historias de estudio, curiosidades y noticias**.

---

## 🌟 Características Principales

1. **Estética de Dibujo Anime Urbana (No opaca, vibrante y nítida):**
   - Paleta de color eléctrica: cian neón (`#00e5ff`), naranja fuego (`#ff6b00`), magenta (`#ff2a85`) y fondos de cielo crepuscular estrellado.
   - Tarjetas cel-shaded con sombras drop nítidas tipo manga/anime RPG, badges inclinados y efectos luminosos.

2. **Reproductor de Música Neumórfico (Soft UI) Persistente:**
   - Sigue sonando ininterrumpidamente al navegar por cualquier sección, buscador, letras o noticias.
   - Conectado a la **API oficial de YouTube Player** en segundo plano (reproducción legal sin almacenar MP3 propios).
   - **Colores dinámicos:** Adapta automáticamente el acento, las sombras luminosas y el anillo radial a la portada del tema en reproducción.
   - **3 Modos de visualización:**
     - **Barra inferior (Dock):** Barra fija al fondo con carátula en vinilo giratorio, controles suaves, barra de progreso hundida y volumen.
     - **Ventana flotante compacta (Draggable):** Tarjeta flotante que el usuario puede arrastrar libremente a cualquier posición de la pantalla.
     - **Vista completa expandida:** Gran portada circular centrada rodeada por un **anillo de progreso radial interactivo** (`stroke-dashoffset`), botón de favorito, controles táctiles y volumen.

3. **Mascota Animada "Mini Milo J" (Chibi SVG):**
   - **Sin música / detenido:** Acostado durmiendo boca abajo con buzo 166, respiración suave y partículas flotantes `zZz`.
   - **Reproduciendo:** Se despierta y baila al ritmo de la música con notas musicales luminosas flotando.
   - **En pausa:** Se detiene y muestra un globo de diálogo con una de 3 frases aleatorias y su gesto animado correspondiente:
     1. *"¿Ey, qué pasó?"* (Cabeza ladeada, ceja alzada y signo de interrogación `?`).
     2. *"Oye noo..."* (Ojos tiernos de cachorro con brillos de lágrimas anime y puchero).
     3. *"Eyy me la cortaste :("* (Mejillas rojas infladas, ceño fruncido y vena cómica de anime).
   - **Interactivo:** Al hacerle clic, dice frases del barrio como *"¡Aguante el 166!"* o *"¡De Morón pal mundo!"*.

4. **Buscador & Catálogo de Canciones en Tiempo Real:**
   - Búsqueda instantánea mientras escribes (por título, álbum, productor, género o palabras dentro de la letra).
   - Filtros rápidos por proyecto/álbum: *Todos*, *166 (2024)*, *111 (2023)*, *En Dormir Sin Madrid (EP BZRP)*, *EP 511* y *Sencillos & Hits*.

5. **Vista Detallada de Canción (Letra + Historia + Curiosidades):**
   - Modal completo con letra estructurada, botón de copiar, contexto histórico y anécdotas de estudio.

6. **🥕 Cursor de Zanahoria Interactivo (Solo Mouse en Escritorio):**
   - Punta superior/izquierda alineada a `(0,0)`.
   - 4 estados de mordiscos con partículas de migas animadas.
   - Al morder el rabito: cae con física de gravedad y aparece una nueva zanahoria con rebote suave.
   - Desactivado en pantallas táctiles y con `pointer-events: none`.

---

## 📁 Estructura del Proyecto

```text
sitio_web_miloJ/
├── index.html            # Maquetación semántica principal, modales y secciones
├── package.json          # Metadatos del proyecto y script de inicio
├── server.js             # Servidor local Node.js puro (cero dependencias externas)
├── README.md             # Esta documentación
│
├── css/
│   ├── main.css          # Estilos globales, paleta, glassmorphism, modales y responsive
│   └── cursor.css        # Estilos, keyframes del cursor zanahoria, migas y física
│
└── js/
    ├── app.js            # Controlador del catálogo, buscador, modales, pestañas y toasts
    ├── cursor.js         # Motor SVG del cursor de zanahoria, clics, partículas y ciclo infinito
    └── data/
        ├── songs.js      # Base de datos de canciones (letras, historias, embeds, etc.)
        └── news.js       # Base de datos de noticias y comunicados
```

---

## 🚀 Cómo Ejecutar la Aplicación

Tienes dos opciones sumamente fáciles:

### Opción 1: Con Node.js (Recomendado)
Abre tu terminal en la carpeta del proyecto y ejecuta:
```bash
npm start
```
O bien:
```bash
node server.js
```
Abre tu navegador en: **`http://localhost:3000`**

### Opción 2: Doble clic directo (Sin servidor)
Haz doble clic sobre el archivo **`index.html`** para abrirlo en Chrome, Edge, Firefox, Brave o Safari. Todo funcionará directamente.

---

## ✍️ Cómo Agregar Nuevas Canciones o Noticias

Los datos están totalmente desacoplados de la interfaz para que editarlos sea rápido y seguro.

### 1. Agregar una Canción Nueva
Abre el archivo [`js/data/songs.js`](file:///c:/Users/Usuario/Documents/proyectos%20kely/sitio_web_miloJ/js/data/songs.js) y añade un nuevo objeto al arreglo `songsData`:

```javascript
{
  id: "mi-nueva-cancion",             // Identificador único sin espacios (slug)
  title: "Nombre del Tema",           // Título visible
  album: "166",                       // Nombre del álbum o "Sencillos"
  era: "2024 - Era 166",              // Era o época
  year: 2024,                         // Año de lanzamiento
  duration: "3:10",                   // Minutos y segundos
  producer: "Evlay & Tatool",         // Productor musical
  genre: "Rap / Trap",                // Género musical
  tags: ["Morón", "Nuevo"],           // Etiquetas para filtrar o buscar
  coverUrl: "https://url-de-tu-imagen.jpg", // Portada cuadrada o rectangular
  featuredQuote: "«Frase destacada de la canción...»",
  youtubeEmbed: "https://www.youtube-nocookie.com/embed/CODIGO_DEL_VIDEO",
  spotifyEmbed: "https://open.spotify.com/embed/track/CODIGO_SPOTIFY?utm_source=generator&theme=0",
  officialLinks: {
    spotify: "https://open.spotify.com/track/CODIGO_SPOTIFY",
    youtube: "https://www.youtube.com/watch?v=CODIGO_DEL_VIDEO"
  },
  story: {
    context: "Explicación del momento en que se compuso el tema...",
    inspiration: "¿Qué inspiró a Milo a escribir la letra?",
    production: "Detalles sobre los instrumentos o beats utilizados...",
    curiosities: [
      "Curiosidad 1...",
      "Curiosidad 2..."
    ]
  },
  lyrics: `[Intro]
Letra aquí...

[Estribillo]
Estribillo aquí...`
}
```

### 2. Agregar una Noticia Nueva
Abre el archivo [`js/data/news.js`](file:///c:/Users/Usuario/Documents/proyectos%20kely/sitio_web_miloJ/js/data/news.js) y añade un nuevo objeto al inicio del arreglo `newsData`:

```javascript
{
  id: "titulo-noticia-slug",
  title: "Título llamativo de la noticia",
  date: "10 de Noviembre, 2024",
  isoDate: "2024-11-10",
  category: "Giras",                   // "Lanzamientos", "Giras", "Premios", etc.
  tag: "Nuevo",
  image: "https://url-de-la-foto.jpg",
  summary: "Resumen corto que aparece en la tarjeta...",
  content: `
    <p>Párrafo principal de la noticia...</p>
    <p>Detalles adicionales...</p>
  `,
  readTime: "2 min de lectura",
  source: "Prensa Oficial Milo J"
}
```

¡Guarda el archivo y al refrescar la página verás los nuevos contenidos inmediatamente!
