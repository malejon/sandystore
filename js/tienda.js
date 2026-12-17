(function () {
  const LOCALES = {
    COP: "es-CO",
    MXN: "es-MX",
    ARS: "es-AR",
    CLP: "es-CL",
    PEN: "es-PE",
    EUR: "es-ES",
    USD: "en-US",
  };
  const ORDEN_TALLA = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];
  const TONOS = ["#e7dcc8", "#efe4d4", "#e3d3c4", "#eadfd0", "#e8d5c8", "#e5d8c6"];

  const tienda = Object.assign(
    { whatsapp: "", ciudad: "", moneda: "COP", ejemplos: false },
    window.TIENDA || {}
  );
  const dialog = document.querySelector("#ficha");
  const grid = document.querySelector("#grid");
  const cuenta = document.querySelector("#cuenta");
  const aviso = document.querySelector("#aviso");

  function esc(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c]));
  }

  function norm(valor) {
    return String(valor ?? "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{M}/gu, "");
  }

  function slug(valor) {
    const base = norm(valor).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return base || "prenda";
  }

  function aPrecio(valor) {
    if (typeof valor === "number" && Number.isFinite(valor)) return valor;
    let s = String(valor ?? "").trim().replace(/[^\d.,]/g, "");
    if (!s) return NaN;
    if (/^\d{1,3}(\.\d{3})+$/.test(s)) return Number(s.replace(/\./g, ""));
    if (/^\d{1,3}(,\d{3})+$/.test(s)) return Number(s.replace(/,/g, ""));
    if (/^\d+,\d{1,2}$/.test(s)) return Number(s.replace(",", "."));
    const n = Number(s);
    return Number.isFinite(n) ? n : NaN;
  }

  function idSeguro(id, nombre, vistos) {
    let base = String(id || "").trim();
    if (!/^[a-zA-Z0-9_-]+$/.test(base)) base = slug(base || nombre);
    let unico = base;
    let n = 2;
    while (vistos.has(unico)) unico = base + "-" + n++;
    vistos.add(unico);
    return unico;
  }

  function etiquetaPara(para) {
    if (para === "mujer") return "Mujer";
    if (para === "hombre") return "Hombre";
    if (para === "unisex") return "Mujer y hombre";
    return "";
  }

  function limpiar(cruda, vistos) {
    const nombre = String(cruda.nombre || "").trim();
    if (!nombre) return null;
    const para = norm(cruda.para);
    return {
      id: idSeguro(cruda.id, nombre, vistos),
      nombre,
      para: para === "mujer" || para === "hombre" || para === "unisex" ? para : "",
      tipo: String(cruda.tipo || "").trim(),
      talla: String(cruda.talla || "").trim(),
      precio: aPrecio(cruda.precio),
      marca: String(cruda.marca || "").trim(),
      foto: String(cruda.foto || "").trim(),
      nota: String(cruda.nota || "").trim(),
      vendido: cruda.vendido === true,
    };
  }

  const vistos = new Set();
  const PRENDAS = Array.isArray(window.PRENDAS)
    ? window.PRENDAS.map((p) => limpiar(p, vistos)).filter(Boolean)
    : [];
  const porId = new Map(PRENDAS.map((p) => [p.id, p]));
  const archivoRoto = !Array.isArray(window.PRENDAS);

  function tono(id) {
    let h = 0;
    for (const c of id) h = (h * 33 + c.charCodeAt(0)) >>> 0;
    return TONOS[h % TONOS.length];
  }

  function textoPrecio(p) {
    if (!Number.isFinite(p.precio)) return "A convenir";
    const moneda = String(tienda.moneda || "COP").toUpperCase();
    try {
      return new Intl.NumberFormat(LOCALES[moneda] || "es-CO", {
        style: "currency",
        currency: moneda,
        maximumFractionDigits: Number.isInteger(p.precio) ? 0 : 2,
      }).format(p.precio);
    } catch (e) {
      return String(p.precio);
    }
  }

  function srcFoto(foto) {
    const s = String(foto || "").trim();
    if (!s || s.includes("..")) return "";
    if (/^https:\/\/\S+$/i.test(s)) return s;
    if (!/^fotos\/[^\\:*?"<>|]+$/i.test(s)) return "";
    return s.split("/").map(encodeURIComponent).join("/");
  }

  function inicial(nombre) {
    const c = Array.from(nombre)[0] || "·";
    return c.toLocaleUpperCase("es");
  }

  function fotoHTML(p, lazy) {
    const src = srcFoto(p.foto);
    const img = src
      ? `<img alt="" src="${esc(src)}" decoding="async" loading="${lazy ? "lazy" : "eager"}" onerror="this.remove(); this.parentElement.classList.add('sin-foto')">`
      : "";
    const chip = p.talla ? `<span class="chip">${esc(p.talla)}</span>` : "";
    const cinta = p.vendido ? '<img class="cinta-vendido" src="fotos/cinta-vendido.png" alt="Vendido">' : "";
    return `<div class="photo${src ? "" : " sin-foto"}" style="--tono:${tono(p.id)}">${img}<div class="ph" aria-hidden="true"><span class="letra">${esc(inicial(p.nombre))}</span><span class="tipo-ph">${esc(p.tipo || "Ropa")}</span></div>${chip}${cinta}</div>`;
  }

  function tarjeta(p) {
    const sub = [etiquetaPara(p.para), p.tipo, p.marca].filter(Boolean).join(" · ");
    const card = `class="card${p.vendido ? " vendido" : ""}"`;
    const inicio = p.vendido ? `<div ${card} aria-disabled="true">` : `<a ${card} href="#${esc(p.id)}">`;
    const fin = p.vendido ? "</div>" : "</a>";
    return `<li>${inicio}${fotoHTML(p, true)}<div class="info"><h2>${esc(p.nombre)}</h2>${sub ? `<p class="sub">${esc(sub)}</p>` : ""}<p class="precio">${esc(textoPrecio(p))}</p></div>${fin}</li>`;
  }

  function numeroWhatsapp() {
    return String(tienda.whatsapp || "").replace(/\D/g, "");
  }

  function whatsapp(p) {
    const n = numeroWhatsapp();
    if (n.length < 10) return "";
    const extra = [p.tipo, p.talla ? "talla " + p.talla : ""].filter(Boolean).join(", ");
    const texto = `Hola, me interesa: ${p.nombre}${extra ? " (" + extra + ")" : ""}. ¿Sigue disponible?`;
    return "https://wa.me/" + n + "?text=" + encodeURIComponent(texto);
  }

  function htmlFicha(p) {
    const wa = whatsapp(p);
    const detalle = [p.tipo, p.talla ? "Talla " + p.talla : "", p.marca].filter(Boolean).join(" · ");
    const contacto = wa
      ? `<a class="wapp" href="${esc(wa)}" target="_blank" rel="noopener noreferrer">Preguntar por WhatsApp</a>`
      : tienda.ejemplos
        ? `<p class="falta">Aquí va el botón de WhatsApp cuando pongas el número en prendas.js.</p>`
        : "";
    return `<article class="ficha"><button type="button" class="cerrar" data-cerrar aria-label="Cerrar">×</button>${fotoHTML(p, false)}<div class="cuerpo">${p.para ? `<p class="para">${esc(etiquetaPara(p.para))}</p>` : ""}<h2 id="ficha-titulo">${esc(p.nombre)}</h2>${detalle ? `<p class="detalle">${esc(detalle)}</p>` : ""}<p class="precio">${esc(textoPrecio(p))}</p>${p.nota ? `<p class="nota">${esc(p.nota)}</p>` : ""}${contacto}</div></article>`;
  }

  function htmlAusente() {
    return `<article class="ficha"><button type="button" class="cerrar" data-cerrar aria-label="Cerrar">×</button><div class="cuerpo"><h2 id="ficha-titulo">Esta prenda ya no está.</h2><p class="nota">Se vendió o salió del catálogo.</p><button type="button" class="wapp" data-cerrar>Volver a la tienda</button></div></article>`;
  }

  function paraActivo() {
    const activo = document.querySelector('.seg button[aria-pressed="true"]');
    return activo ? activo.dataset.para : "todas";
  }

  function listaVisible() {
    const para = paraActivo();
    const talla = document.querySelector("#talla").value.trim().toLowerCase();
    const q = norm(document.querySelector("#q").value.trim());
    return PRENDAS.filter((p) => {
      if (para !== "todas" && p.para !== para && p.para !== "unisex") return false;
      if (talla && p.talla.toLowerCase() !== talla) return false;
      if (!q) return true;
      const bolsa = norm([p.nombre, p.tipo, p.marca, p.talla, p.nota, etiquetaPara(p.para)].join(" "));
      return bolsa.includes(q);
    });
  }

  function textoCuenta(n, total) {
    if (n === total) return n === 1 ? "1 prenda" : n + " prendas";
    return n + " de " + total;
  }

  function pintar() {
    if (archivoRoto) {
      grid.innerHTML = `<li class="vacio"><p>No se pudo leer el catálogo. Revisa el último cambio en prendas.js: cada prenda tiene que cerrar con <strong>});</strong></p></li>`;
      cuenta.textContent = "";
      return;
    }
    if (!PRENDAS.length) {
      grid.innerHTML = `<li class="vacio"><p>Ahora no hay prendas publicadas.</p></li>`;
      cuenta.textContent = "0 prendas";
      return;
    }
    const items = listaVisible();
    cuenta.textContent = textoCuenta(items.length, PRENDAS.length);
    if (!items.length) {
      grid.innerHTML = `<li class="vacio"><p>Ninguna prenda coincide.</p><button type="button" id="limpiar">Ver todas</button></li>`;
      return;
    }
    grid.innerHTML = items.map(tarjeta).join("");
  }

  function ordenTalla(a, b) {
    const ia = ORDEN_TALLA.indexOf(a.toUpperCase());
    const ib = ORDEN_TALLA.indexOf(b.toUpperCase());
    if (ia !== -1 || ib !== -1) {
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    }
    return a.localeCompare(b, "es", { numeric: true });
  }

  function llenarTallas() {
    const sel = document.querySelector("#talla");
    const tallas = [...new Set(PRENDAS.map((p) => p.talla).filter(Boolean))].sort(ordenTalla);
    sel.innerHTML = `<option value="">Todas las tallas</option>` + tallas.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join("");
  }

  function verTodas() {
    document.querySelector("#q").value = "";
    document.querySelector("#talla").value = "";
    for (const boton of document.querySelectorAll(".seg button")) {
      boton.setAttribute("aria-pressed", boton.dataset.para === "todas" ? "true" : "false");
    }
    pintar();
  }

  function abrir(id) {
    const p = porId.get(id);
    dialog.innerHTML = p ? htmlFicha(p) : htmlAusente();
    if (!dialog.open) dialog.showModal();
  }

  function sincronizar() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) {
      if (dialog.open) dialog.close();
      return;
    }
    abrir(id);
  }

  function cerrar() {
    if (dialog.open) dialog.close();
  }

  const lugar = document.querySelector("#lugar");
  if (lugar && tienda.ciudad) lugar.textContent = tienda.ciudad;
  const pie = document.querySelector("#pie");
  if (pie) pie.textContent = "Sandy's Finds" + (tienda.ciudad ? " · " + tienda.ciudad : "");
  const boton = document.querySelector("#whatsapp");
  const n = numeroWhatsapp();
  if (boton && n.length >= 10) {
    const donde = tienda.ciudad ? " en " + tienda.ciudad : "";
    boton.href = "https://wa.me/" + n + "?text=" + encodeURIComponent("Hola, vi Sandy's Finds" + donde + ". Quiero preguntar por una prenda.");
    boton.hidden = false;
  }

  if (tienda.ejemplos && !archivoRoto) {
    aviso.hidden = false;
    aviso.textContent = "Estas prendas son de muestra. Para publicar las tuyas, edita prendas.js y cambia ejemplos a false.";
  } else if (archivoRoto) {
    aviso.hidden = false;
    aviso.textContent = "prendas.js tiene un error. Cada bloque debe terminar en });";
  }

  llenarTallas();
  document.querySelector(".seg").addEventListener("click", (e) => {
    const boton = e.target.closest("button");
    if (!boton) return;
    for (const x of document.querySelectorAll(".seg button")) {
      x.setAttribute("aria-pressed", x === boton ? "true" : "false");
    }
    pintar();
  });
  document.querySelector("#q").addEventListener("input", pintar);
  document.querySelector("#talla").addEventListener("change", pintar);
  grid.addEventListener("click", (e) => {
    if (e.target.closest("#limpiar")) verTodas();
  });
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog || e.target.closest("[data-cerrar]")) {
      e.preventDefault();
      cerrar();
    }
  });
  dialog.addEventListener("close", () => {
    if (!location.hash) return;
    history.replaceState(null, "", location.pathname + location.search);
  });
  window.addEventListener("hashchange", sincronizar);
  pintar();
  sincronizar();
})();
