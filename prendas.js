/* Sandystore
   Quitar una prenda vendida: borra su bloque, desde la línea de =====
   hasta el }); de esa prenda. Las demás siguen igual.
   Agregar una: copia un bloque, pégalo arriba del todo y cambia los datos.
   La primera prenda de este archivo es la primera de la tienda.

   para: "mujer", "hombre" o "unisex"
   precio: 42000  (sin puntos ni símbolo)
   foto: "fotos/blusa-lino.jpg"  (el archivo va en la carpeta fotos/)
   whatsapp: indicativo y número, sin + ni espacios. Ejemplo: "573001234567"
   moneda: "COP", "MXN", "ARS", "CLP", "PEN", "EUR" o "USD"
   Cuando subas prendas reales, cambia ejemplos a false.
*/

window.TIENDA = {
  whatsapp: "",
  moneda: "COP",
  ejemplos: true,
};

window.PRENDAS = [];

/* ========== Blusa de lino arena ========== */
PRENDAS.push({
  id: "blusa-lino",
  nombre: "Blusa de lino arena",
  para: "mujer",
  tipo: "Blusa",
  talla: "M",
  precio: 42000,
  marca: "Zara",
  foto: "",
  nota: "Holgada, color parejo, sin manchas.",
});

/* ========== Vestido negro midi ========== */
PRENDAS.push({
  id: "vestido-negro",
  nombre: "Vestido negro midi",
  para: "mujer",
  tipo: "Vestido",
  talla: "S",
  precio: 65000,
  marca: "",
  foto: "",
  nota: "Largo abajo de la rodilla. El cierre funciona.",
});

/* ========== Jeans rectos ========== */
PRENDAS.push({
  id: "jeans-rectos",
  nombre: "Jeans rectos",
  para: "mujer",
  tipo: "Jeans",
  talla: "8",
  precio: 55000,
  marca: "Levi's",
  foto: "",
  nota: "Sin rotos. Tiro medio.",
});

/* ========== Chaqueta de mezclilla ========== */
PRENDAS.push({
  id: "chaqueta-mezclilla",
  nombre: "Chaqueta de mezclilla",
  para: "mujer",
  tipo: "Chaqueta",
  talla: "M",
  precio: 70000,
  marca: "",
  foto: "",
  nota: "Lavado claro. Botones completos.",
});

/* ========== Camisa oxford ========== */
PRENDAS.push({
  id: "camisa-oxford",
  nombre: "Camisa oxford blanca",
  para: "hombre",
  tipo: "Camisa",
  talla: "L",
  precio: 48000,
  marca: "",
  foto: "",
  nota: "Manga larga. Sin cuello gastado.",
});

/* ========== Chaqueta liviana ========== */
PRENDAS.push({
  id: "chaqueta-liviana",
  nombre: "Chaqueta liviana azul",
  para: "hombre",
  tipo: "Chaqueta",
  talla: "M",
  precio: 78000,
  marca: "",
  foto: "",
  nota: "Cremallera bien. Capucha ligera.",
});

/* ========== Pantalón chino ========== */
PRENDAS.push({
  id: "pantalon-chino",
  nombre: "Pantalón chino beige",
  para: "hombre",
  tipo: "Pantalón",
  talla: "32",
  precio: 50000,
  marca: "",
  foto: "",
  nota: "Tiro medio, sin desgaste en la basta.",
});

/* ========== Camiseta gris ========== */
PRENDAS.push({
  id: "camiseta-gris",
  nombre: "Camiseta gris",
  para: "hombre",
  tipo: "Camiseta",
  talla: "L",
  precio: 25000,
  marca: "",
  foto: "",
  nota: "Algodón, sin estampado.",
});

/*
Copia este bloque para una prenda nueva:

PRENDAS.push({
  id: "nueva-prenda",
  nombre: "Nombre de la prenda",
  para: "mujer",
  tipo: "Blusa",
  talla: "M",
  precio: 40000,
  marca: "",
  foto: "fotos/nueva-prenda.jpg",
  nota: "",
});
*/
