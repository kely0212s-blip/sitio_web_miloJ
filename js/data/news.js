/**
 * ====================================================================
 * BASE DE DATOS DE NOTICIAS Y NOVEDADES - MILO J
 * ====================================================================
 * Contiene los artículos, comunicados de prensa y actualizaciones
 * sobre giras, lanzamientos y hitos en la carrera del artista.
 * 
 * Para añadir una noticia nueva:
 * 1. Copia uno de los bloques de objeto.
 * 2. Modifica los campos (id, title, date, category, summary, content, image).
 * 3. Agrégalo al inicio del array `newsData` para que aparezca primero.
 */

const newsData = [
  {
    id: "moron-estadio-historico",
    title: "Milo J consagró su historia ante más de 30.000 personas en el Estadio de Morón",
    date: "25 de Octubre, 2024",
    isoDate: "2024-10-25",
    category: "Conciertos & Giras",
    tag: "Hito Histórico",
    badgeColor: "moron-blue",
    featured: true,
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80",
    summary: "En el día de su cumpleaños número 18, Camilo cumplió el sueño de tocar en la cancha del Deportivo Morón, congregando a una multitud récord en una noche inolvidable.",
    content: `
      <p>Lo que ocurrió en el Estadio Nuevo Francisco Urbano no fue un concierto común: fue la confirmación del pacto inquebrantable entre <strong>Milo J</strong> y su barrio natal. Ante más de 30.000 fanáticos de todas las edades, Camilo celebró su cumpleaños número 18 sobre el escenario del club de sus amores.</p>
      
      <p>El show contó con una escenografía de primer nivel mundial que emulaba las calles de San José y paradas del colectivo 166. Acompañado por una banda de músicos en vivo impecable y una sección de cuerdas conmovedora, repasó temas de sus álbumes <em>111</em> y <em>166</em>.</p>
      
      <blockquote>«Vine acá a cantar con los míos. De Morón salimos y a Morón siempre volvemos», expresó visiblemente emocionado entre aplausos ensordecedores.</blockquote>

      <p>Invitados especiales como Yami Safdie y grandes referentes de la escena urbana subieron al escenario, coronando una de las jornadas más memorables de la historia reciente de la música popular argentina.</p>
    `,
    readTime: "3 min de lectura",
    source: "Prensa Oficial Milo J"
  },
  {
    id: "lanzamiento-album-166",
    title: "El lanzamiento de '166': Un homenaje conceptual a las raíces del conurbano",
    date: "12 de Julio, 2024",
    isoDate: "2024-07-12",
    category: "Lanzamientos",
    tag: "Nuevo Álbum",
    badgeColor: "amber",
    featured: false,
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    summary: "El segundo trabajo discográfico de estudio de Milo J rinde tributo a la línea de colectivos 166 y consolida su evolución lírica entre rap criollo, tango y cadencias modernas.",
    content: `
      <p>Tras el rotundo éxito de su debut <em>111</em>, Milo J presentó al mundo <strong>166</strong>, un disco de 12 canciones que profundiza en la identidad barrial y los contrastes de la fama a temprana edad.</p>
      
      <p>El álbum incluye piezas aclamadas como <em>Vitalicio</em>, <em>Niño Prodigio</em> y <em>Antes de los 20</em>, fusionando instrumentaciones acústicas con bajos potentes y arreglos que beben de la tradición del conurbano bonaerense.</p>
      
      <p>La crítica especializada destacó unánimemente la madurez del artista, catalogándolo como uno de los letristas jóvenes más importantes de la década en habla hispana.</p>
    `,
    readTime: "4 min de lectura",
    source: "Dale Play Records"
  },
  {
    id: "gira-internacional-166-tour",
    title: "166 Tour: Sold out absoluto en Madrid, Barcelona, Ciudad de México y Santiago",
    date: "18 de Septiembre, 2024",
    isoDate: "2024-09-18",
    category: "Giras Mundiales",
    tag: "Sold Out",
    badgeColor: "rose",
    featured: false,
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80",
    summary: "Milo J llevó su show a recintos emblemáticos de Europa y América Latina, agotando entradas en tiempo récord y cosechando ovaciones de pie.",
    content: `
      <p>El impacto internacional de Milo J se midió en boleterías durante las últimas semanas de su gira europea y latinoamericana. Ciudades como Madrid (Wizink Center en formato arena), Barcelona, México DF y Santiago de Chile colgaron el cartel de <em>entradas agotadas</em> a los pocos minutos de salir a la venta.</p>
      
      <p>Los fanáticos corearon cada verso de memoria, transformando recintos gigantescos en coros masivos que resonaron con clásicos como <em>Rara Vez</em>, <em>M.A.I</em> y <em>Fruto</em>.</p>
    `,
    readTime: "2 min de lectura",
    source: "Rolling Stone / Billboard"
  },
  {
    id: "nominaciones-latin-grammy",
    title: "Milo J entre los artistas más jóvenes en recibir múltiples nominaciones al Latin Grammy",
    date: "20 de Septiembre, 2023",
    isoDate: "2023-09-20",
    category: "Premios & Reconocimientos",
    tag: "Premios",
    badgeColor: "gold",
    featured: false,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
    summary: "La Academia Latina de la Grabación reconoció su meteórico ascenso y la calidad artística de sus producciones junto a Bizarrap y su disco propio.",
    content: `
      <p>Con apenas 16 años al momento de las votaciones, Camilo Joaquín Villarruel rompió marcas de precocidad al obtener nominaciones a los prestigiosos galardones <strong>Latin Grammy</strong>.</p>
      
      <p>Su capacidad para combinar el freestyle, el soul, la balada y la introspección social lo distanció de las tendencias pasajeras, posicionándolo como un verdadero artista de culto generacional.</p>
    `,
    readTime: "3 min de lectura",
    source: "Latin Recording Academy"
  }
];

// Soporte para navegadores directos (file://) y módulos
if (typeof window !== "undefined") {
  window.NEWS_DATA = newsData;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = newsData;
}
