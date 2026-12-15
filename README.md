# Sandy's Finds

Catálogo de ropa usada. La tienda lee `prendas.js`.

## Quitar una prenda vendida

1. Abre `prendas.js` (en GitHub: el lápiz).
2. Borra el bloque de esa prenda, desde la línea `/* ==========` hasta su `});`.
3. Guarda. En GitHub: Commit changes.

En uno o dos minutos deja de verse en la página.

## Agregar una prenda

Copia un bloque, pégalo al inicio de la lista y cambia los datos. La primera prenda del archivo sale primera en la tienda.

La foto va en `fotos/` y se apunta así: `foto: "fotos/blusa-lino.jpg"`.

## WhatsApp y moneda

En `window.TIENDA`:

- `whatsapp`: indicativo y número, sin + ni espacios. Ejemplo: `"573103807113"`.
- `ciudad`: aparece en la página. Ahora es `"Ibagué"`.
- `moneda`: `"COP"`, `"MXN"`, `"ARS"`, `"CLP"`, `"PEN"`, `"EUR"` o `"USD"`.
- `ejemplos: false` cuando ya no uses las prendas de muestra.
