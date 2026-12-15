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
