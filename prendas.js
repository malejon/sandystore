/* Sandy's Finds
   Quitar una prenda vendida: borra su bloque, desde la línea de =====
   hasta el }); de esa prenda. Las demás siguen igual.
   Agregar una: copia un bloque, pégalo arriba del todo y cambia los datos.
   La primera prenda de este archivo es la primera de la tienda.

   para: "mujer", "hombre" o "unisex"
   precio: 2000  (sin puntos ni símbolo)
   foto: "fotos/crop-top.jpg"
   whatsapp: indicativo y número, sin + ni espacios.
*/

window.TIENDA = {
  whatsapp: "573103807113",
  ciudad: "Ibagué",
  moneda: "COP",
  ejemplos: false,
};

window.PRENDAS = [];

/* ========== Camiseta Adidas amarilla ========== */
PRENDAS.push({
  id: "camiseta-adidas-amarilla",
  nombre: "Camiseta deportiva Adidas",
  para: "hombre",
  tipo: "Camiseta",
  talla: "2XL",
  precio: 5000,
  marca: "Adidas",
  foto: "fotos/camiseta-adidas-amarilla.jpg",
  nota: "Deportiva. Solo una puesta. No es original.",
});

/* ========== Camiseta tiburón Pigmento ========== */
PRENDAS.push({
  id: "camiseta-tiburon-pigmento",
  nombre: "Camiseta tiburón",
  para: "hombre",
  tipo: "Camiseta",
  talla: "XS",
  precio: 5000,
  marca: "Pigmento",
  foto: "fotos/camiseta-tiburon-pigmento.jpg",
  nota: "Oversize.",
});

/* ========== Polo Seven Seven ========== */
PRENDAS.push({
  id: "polo-seven-seven",
  nombre: "Polo Seven Seven",
  para: "hombre",
  tipo: "Polo",
  talla: "S",
  precio: 8000,
  marca: "Seven Seven",
  foto: "fotos/polo-seven-seven.jpg",
  nota: "",
});

/* ========== Camiseta Root + Co ========== */
PRENDAS.push({
  id: "camiseta-roott-co",
  nombre: "Camiseta Root + Co",
  para: "hombre",
  tipo: "Camiseta",
  talla: "S",
  precio: 12000,
  marca: "Root + Co",
  foto: "fotos/camiseta-roott-co.jpg",
  nota: "Estampado 1996. Detalle en cuello.",
});

/* ========== Camiseta Basement ========== */
PRENDAS.push({
  id: "camiseta-basement-bolsillo",
  nombre: "Camiseta con bolsillo",
  para: "hombre",
  tipo: "Camiseta",
  talla: "S",
  precio: 5000,
  marca: "Basement",
  foto: "fotos/camiseta-basement-bolsillo.jpg",
  nota: "Bolsillo con estampado.",
});

/* ========== Camiseta verde Pigmento ========== */
PRENDAS.push({
  id: "camiseta-verde-pigmento",
  nombre: "Camiseta verde",
  para: "hombre",
  tipo: "Camiseta",
  talla: "S",
  precio: 5000,
  marca: "Pigmento",
  foto: "fotos/camiseta-verde-pigmento.jpg",
  nota: "Logo bordado.",
});

/* ========== Camisa puntos Pigmento ========== */
PRENDAS.push({
  id: "camisa-puntos-pigmento",
  nombre: "Camisa de puntos",
  para: "hombre",
  tipo: "Camisa",
  talla: "M",
  precio: 13000,
  marca: "Pigmento",
  foto: "fotos/camisa-puntos-pigmento.jpg",
  nota: "Manga corta. Detalle a rayas en cuello y bolsillo.",
});

/* ========== Camisa Blue Inc ========== */
PRENDAS.push({
  id: "camisa-blue-inc",
  nombre: "Camisa estampada",
  para: "hombre",
  tipo: "Camisa",
  talla: "M",
  precio: 13000,
  marca: "Blue Inc",
  foto: "fotos/camisa-blue-inc.jpg",
  nota: "Manga corta. Estampado de hojas.",
});

/* ========== Camisa Arturo Calle ========== */
PRENDAS.push({
  id: "camisa-arturo-calle",
  nombre: "Camisa Arturo Calle",
  para: "hombre",
  tipo: "Camisa",
  talla: "M",
  precio: 18000,
  marca: "Arturo Calle",
  foto: "fotos/camisa-arturo-calle.jpg",
  nota: "Manga corta.",
});

/* ========== Camisa Kosta Azul ========== */
PRENDAS.push({
  id: "camisa-kosta-azul",
  nombre: "Camisa azul",
  para: "hombre",
  tipo: "Camisa",
  talla: "M",
  precio: 15000,
  marca: "Kosta Azul",
  foto: "fotos/camisa-kosta-azul.jpg",
  nota: "Manga corta. Dos bolsillos.",
});

/* ========== Bermuda Victor ========== */
PRENDAS.push({
  id: "bermuda-victor",
  nombre: "Bermuda Victor",
  para: "hombre",
  tipo: "Bermuda",
  talla: "34",
  precio: 18000,
  marca: "Victor",
  foto: "fotos/bermuda-victor.jpg",
  nota: "USA (~32 COL). Nueva, sin uso.",
});

/* ========== Bermuda Totto ========== */
PRENDAS.push({
  id: "bermuda-totto",
  nombre: "Bermuda Totto",
  para: "hombre",
  tipo: "Bermuda",
  talla: "S",
  precio: 5000,
  marca: "Totto",
  foto: "fotos/bermuda-totto.jpg",
  nota: "Cargo. Cintura con resorte.",
});

/* ========== Bermuda Koaj ========== */
PRENDAS.push({
  id: "bermuda-koaj",
  nombre: "Bermuda Koaj",
  para: "hombre",
  tipo: "Bermuda",
  talla: "30",
  precio: 8000,
  marca: "Koaj",
  foto: "fotos/bermuda-koaj.jpg",
  nota: "",
});

/* ========== Pantalón Arrow ========== */
PRENDAS.push({
  id: "pantalon-arrow",
  nombre: "Pantalón Arrow",
  para: "hombre",
  tipo: "Pantalón",
  talla: "32",
  precio: 20000,
  marca: "Arrow",
  foto: "fotos/pantalon-arrow.jpg",
  nota: "",
});

/* ========== Jogger Seven Seen ========== */
PRENDAS.push({
  id: "jogger-seven-seen",
  nombre: "Jogger cargo",
  para: "hombre",
  tipo: "Pantalón",
  talla: "M",
  precio: 12000,
  marca: "Seven Seen",
  foto: "fotos/jogger-seven-seen.jpg",
  nota: "Cintura con resorte.",
});

/* ========== Bermuda cargo Pigmento ========== */
PRENDAS.push({
  id: "bermuda-cargo-pigmento",
  nombre: "Bermuda cargo",
  para: "hombre",
  tipo: "Bermuda",
  talla: "32",
  precio: 8000,
  marca: "Pigmento",
  foto: "fotos/bermuda-cargo-pigmento.jpg",
  nota: "Cintura con resorte.",
});

/* ========== Pantalón formal prenses ========== */
PRENDAS.push({
  id: "pantalon-formal-prenses",
  nombre: "Pantalón formal",
  para: "hombre",
  tipo: "Pantalón",
  talla: "32",
  precio: 12000,
  marca: "",
  foto: "fotos/pantalon-formal-prenses.jpg",
  nota: "Con prenses.",
});

/* ========== Falda prensada ========== */
PRENDAS.push({
  id: "falda-prensada",
  vendido: true,
  nombre: "Falda prensada",
  para: "mujer",
  tipo: "Falda",
  talla: "10",
  precio: 20000,
  marca: "",
  foto: "fotos/falda-prensada.jpg",
  nota: "Denim. Puede ser 8 también.",
});

/* ========== Crop top ========== */
PRENDAS.push({
  id: "crop-top",
  nombre: "Crop top",
  para: "mujer",
  tipo: "Crop top",
  talla: "",
  precio: 2000,
  marca: "",
  foto: "fotos/crop-top.jpg",
  nota: "Detalle transparente en hombros y centro.",
});

/* ========== Crop top deportivo ========== */
PRENDAS.push({
  id: "crop-top-deportivo",
  nombre: "Crop top deportivo",
  para: "mujer",
  tipo: "Crop top",
  talla: "S",
  precio: 5000,
  marca: "",
  foto: "fotos/crop-top-deportivo.jpg",
  nota: "Queda al cuerpo. Tela deportiva. Abertura cut-out en la espalda.",
});

/* ========== Vestido acanalado ========== */
PRENDAS.push({
  id: "vestido-acanalado",
  nombre: "Vestido al cuerpo",
  para: "mujer",
  tipo: "Vestido",
  talla: "S",
  precio: 10000,
  marca: "",
  foto: "fotos/vestido-acanalado.jpg",
  nota: "Tejido acanalado. Ajuste al cuerpo. Detalle de botones.",
});

/* ========== Vestido con botones ========== */
PRENDAS.push({
  id: "vestido-botones",
  nombre: "Vestido al cuerpo",
  para: "mujer",
  tipo: "Vestido",
  talla: "L",
  precio: 15000,
  marca: "",
  foto: "fotos/vestido-botones.jpg",
  nota: "Botones decorativos. Ajuste al cuerpo.",
});

/* ========== Pantalón de sudadera ========== */
PRENDAS.push({
  id: "pantalon-sudadera-rayas",
  nombre: "Pantalón de sudadera",
  para: "mujer",
  tipo: "Pantalón",
  talla: "6-8",
  precio: 5000,
  marca: "",
  foto: "fotos/pantalon-sudadera-rayas.jpg",
  nota: "Cintura con resorte. Estilo deportivo.",
});

/* ========== Jeans Koaj ========== */
PRENDAS.push({
  id: "jeans-koaj",
  nombre: "Jeans Koaj",
  para: "mujer",
  tipo: "Jeans",
  talla: "6",
  precio: 5000,
  marca: "Koaj",
  foto: "fotos/jeans-koaj.jpg",
  nota: "Corte skinny. Tela denim.",
});

/* ========== Camiseta de Colombia ========== */
PRENDAS.push({
  id: "camiseta-colombia",
  nombre: "Camiseta de Colombia",
  para: "mujer",
  tipo: "Camiseta",
  talla: "S",
  precio: 2000,
  marca: "",
  foto: "fotos/camiseta-colombia.jpg",
  nota: "Selección Colombia. Escudo bordado.",
});

/* ========== Crop top estampado ========== */
PRENDAS.push({
  id: "crop-top-estampado",
  nombre: "Crop top estampado",
  para: "mujer",
  tipo: "Crop top",
  talla: "M",
  precio: 8000,
  marca: "",
  foto: "fotos/crop-top-estampado.jpg",
  nota: "Nido de abeja. Ajuste cómodo.",
});

/* ========== Pantalón jogger ========== */
PRENDAS.push({
  id: "pantalon-jogger",
  nombre: "Pantalón sudadera",
  para: "mujer",
  tipo: "Pantalón",
  talla: "6",
  precio: 2000,
  marca: "",
  foto: "fotos/pantalon-jogger.jpg",
  nota: "Estilo jogger. Cintura con resorte.",
});

/* ========== Camiseta Koaj ========== */
PRENDAS.push({
  id: "camiseta-koaj",
  nombre: "Camiseta Koaj",
  para: "mujer",
  tipo: "Camiseta",
  talla: "S",
  precio: 2000,
  marca: "Koaj",
  foto: "fotos/camiseta-koaj.jpg",
  nota: "Manga raglán. Estampado.",
});

/* ========== Pantalón plisado ========== */
PRENDAS.push({
  id: "pantalon-plisado",
  nombre: "Pantalón plisado",
  para: "mujer",
  tipo: "Pantalón",
  talla: "6",
  precio: 8000,
  marca: "",
  foto: "fotos/pantalon-plisado.jpg",
  nota: "Cintura elástica. Textura plisada.",
});

/* ========== Crop top de terciopelo ========== */
PRENDAS.push({
  id: "crop-top-terciopelo",
  nombre: "Crop top de terciopelo",
  para: "mujer",
  tipo: "Crop top",
  talla: "M",
  precio: 15000,
  marca: "Sybilla",
  foto: "fotos/crop-top-terciopelo.jpg",
  nota: "Tela de terciopelo.",
});

/* ========== Pantalón negro ========== */
PRENDAS.push({
  id: "pantalon-negro",
  nombre: "Pantalón negro",
  para: "mujer",
  tipo: "Pantalón",
  talla: "6",
  precio: 5000,
  marca: "",
  foto: "fotos/pantalon-negro.jpg",
  nota: "Básico. Ajuste cómodo.",
});

/* ========== Chaqueta al cuerpo ========== */
PRENDAS.push({
  id: "chaqueta-al-cuerpo",
  nombre: "Chaqueta al cuerpo",
  para: "mujer",
  tipo: "Chaqueta",
  talla: "S",
  precio: 15000,
  marca: "",
  foto: "fotos/chaqueta-al-cuerpo.jpg",
  nota: "Entallada, con detalles metálicos. Hay que cambiar la cremallera principal.",
});

/* ========== Leggings ========== */
PRENDAS.push({
  id: "leggings-serpiente",
  nombre: "Leggings",
  para: "mujer",
  tipo: "Leggings",
  talla: "6-8",
  precio: 10000,
  marca: "Ela",
  foto: "fotos/leggings-serpiente.jpg",
  nota: "Estampado de serpiente. Cremallera en ambas botas.",
});

/* ========== Buso con parches ========== */
PRENDAS.push({
  id: "buso-parches",
  nombre: "Buso con parches",
  para: "mujer",
  tipo: "Buso",
  talla: "S",
  precio: 10000,
  marca: "",
  foto: "fotos/buso-parches.jpg",
  nota: "Parches bordados. Puede llegar a ser M.",
});

/* ========== Camiseta Green Day ========== */
PRENDAS.push({
  id: "camiseta-green-day",
  nombre: "Camiseta Green Day",
  para: "mujer",
  tipo: "Camiseta",
  talla: "M",
  precio: 8000,
  marca: "",
  foto: "fotos/camiseta-green-day.jpg",
  nota: "Estampado American Idiot. Puede llegar a ser S.",
});

/* ========== Pantalón Ann Taylor ========== */
PRENDAS.push({
  id: "pantalon-ann-taylor",
  nombre: "Pantalón naranja",
  para: "mujer",
  tipo: "Pantalón",
  talla: "6",
  precio: 10000,
  marca: "Ann Taylor",
  foto: "fotos/pantalon-ann-taylor.jpg",
  nota: "",
});

/* ========== Camisa blanca ========== */
PRENDAS.push({
  id: "camisa-blanca",
  nombre: "Camisa blanca",
  para: "mujer",
  tipo: "Camisa",
  talla: "4",
  precio: 3000,
  marca: "",
  foto: "fotos/camisa-blanca.jpg",
  nota: "",
});

/* ========== Falda cargo ========== */
PRENDAS.push({
  id: "falda-cargo",
  vendido: true,
  nombre: "Falda cargo",
  para: "mujer",
  tipo: "Falda",
  talla: "10",
  precio: 15000,
  marca: "",
  foto: "fotos/falda-cargo.jpg",
  nota: "Puede ser 8 también.",
});

/* ========== Falda denim ========== */
PRENDAS.push({
  id: "falda-denim",
  vendido: true,
  nombre: "Falda denim",
  para: "mujer",
  tipo: "Falda",
  talla: "10",
  precio: 10000,
  marca: "",
  foto: "fotos/falda-denim.jpg",
  nota: "",
});

/* ========== Camisa crop ========== */
PRENDAS.push({
  id: "camisa-crop",
  nombre: "Camisa crop",
  para: "mujer",
  tipo: "Camisa",
  talla: "S",
  precio: 2000,
  marca: "",
  foto: "fotos/camisa-crop.jpg",
  nota: "Tela acanalada, con botones.",
});

/* ========== Top negro ========== */
PRENDAS.push({
  id: "top-negro",
  nombre: "Top negro",
  para: "mujer",
  tipo: "Top",
  talla: "S",
  precio: 10000,
  marca: "",
  foto: "fotos/top-negro.jpg",
  nota: "Nueva, sin utilizar.",
});

/* ========== Camisa de gatos ========== */
PRENDAS.push({
  id: "camisa-gatos",
  nombre: "Camisa de gatos",
  para: "mujer",
  tipo: "Camisa",
  talla: "XS",
  precio: 8000,
  marca: "Koaj",
  foto: "fotos/camisa-gatos.jpg",
  nota: "Estampado de gatos.",
});

/* ========== Jeans con cadenas ========== */
PRENDAS.push({
  id: "jeans-cadenas",
  nombre: "Jeans con cadenas",
  para: "mujer",
  tipo: "Jeans",
  talla: "6",
  precio: 15000,
  marca: "",
  foto: "fotos/jeans-cadenas.jpg",
  nota: "Rotos, con cadenas a los lados.",
});

/* ========== Jeans FDS ========== */
PRENDAS.push({
  id: "jeans-fds",
  nombre: "Jeans grises",
  para: "mujer",
  tipo: "Jeans",
  talla: "6",
  precio: 20000,
  marca: "FDS",
  foto: "fotos/jeans-fds.jpg",
  nota: "",
});

/* ========== Buso Forever 21 ========== */
PRENDAS.push({
  id: "buso-forever",
  nombre: "Buso crop",
  para: "mujer",
  tipo: "Buso",
  talla: "S",
  precio: 15000,
  marca: "Forever 21",
  foto: "fotos/buso-forever.jpg",
  nota: "Con capucha y rayas en el ruedo.",
});

/* ========== Crop top cuellito ========== */
PRENDAS.push({
  id: "crop-top-cuellito",
  nombre: "Crop top cuellito",
  para: "mujer",
  tipo: "Crop top",
  talla: "XS",
  precio: 5000,
  marca: "",
  foto: "fotos/crop-top-cuellito.jpg",
  nota: "",
});

/* ========== Falda larga ========== */
PRENDAS.push({
  id: "falda-larga",
  nombre: "Falda larga",
  para: "mujer",
  tipo: "Falda",
  talla: "S-M",
  precio: 8000,
  marca: "",
  foto: "fotos/falda-larga.jpg",
  nota: "Blanca, con abertura.",
});

/* ========== Pantalón Naf Naf ========== */
PRENDAS.push({
  id: "pantalon-naf-naf",
  nombre: "Pantalón café",
  para: "mujer",
  tipo: "Pantalón",
  talla: "6",
  precio: 30000,
  marca: "Naf Naf",
  foto: "fotos/pantalon-naf-naf.jpg",
  nota: "",
});

/* ========== Jeans Ela ========== */
PRENDAS.push({
  id: "jeans-ela",
  nombre: "Jeans grises anchos",
  para: "mujer",
  tipo: "Jeans",
  talla: "6",
  precio: 30000,
  marca: "Ela",
  foto: "fotos/jeans-ela.jpg",
  nota: "Bota ancha, con detalles desgastados.",
});

/* ========== Blusa naranja ========== */
PRENDAS.push({
  id: "blusa-naranja",
  nombre: "Blusa naranja",
  para: "mujer",
  tipo: "Blusa",
  talla: "M-L",
  precio: 10000,
  marca: "",
  foto: "fotos/blusa-naranja.jpg",
  nota: "Escote en V y amarre al frente.",
});

/* ========== Camiseta Revolution Radio ========== */
PRENDAS.push({
  id: "camiseta-revolution",
  nombre: "Camiseta Green Day Revolution",
  para: "mujer",
  tipo: "Camiseta",
  talla: "M",
  precio: 5000,
  marca: "",
  foto: "fotos/camiseta-revolution.jpg",
  nota: "",
});

/*
Copia este bloque para una prenda nueva:

PRENDAS.push({
  id: "nueva-prenda",
  nombre: "Nombre de la prenda",
  para: "mujer",
  tipo: "Blusa",
  talla: "M",
  precio: 2000,
  marca: "",
  foto: "fotos/nueva-prenda.jpg",
  nota: "",
});
*/
