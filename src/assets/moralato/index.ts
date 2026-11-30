import portadaFresas from "./portada-fresas.jpg.asset.json";
import presentacionEspecial from "./presentacion-especial-editada.jpg.asset.json";
import procesoPreparacion from "./proceso-preparacion-editada.jpg.asset.json";
import menuFresas from "./menu-fresas.jpg.asset.json";
import menuBebidas from "./menu-bebidas.jpg.asset.json";

/**
 * Carpeta centralizada de recursos reales de Moralato.
 * Para reemplazar cualquier fotografía, sustituye el archivo correspondiente
 * en src/assets/moralato/ y actualiza su importación aquí.
 */
export const moralatoMedia = {
  portadaFresas: {
    url: portadaFresas.url,
    alt: "Fotografía promocional de fresas frescas con vaso Moralato Dubái al centro",
    label: "Portada promocional",
  },
  presentacionEspecial: {
    url: presentacionEspecial.url,
    alt: "Presentación especial Moralato con campana plateada, vaso de fresas Dubái y barra de chocolate con pistache y kataifi",
    label: "Presentación especial",
    edited: "Encuadre limpio, luz y contraste ajustados sutilmente",
  },
  procesoPreparacion: {
    url: procesoPreparacion.url,
    alt: "Proceso de preparación en Moralato sirviendo crema, chocolate y crema de pistache Dubái en vasos con fresas frescas",
    label: "Proceso de preparación",
    edited: "Iluminación, contraste y recorte refinados",
  },
  menuFresas: {
    url: menuFresas.url,
    alt: "Menú original de fresas con crema y fresas con chocolate de Moralato",
    label: "Menú original de fresas",
  },
  menuBebidas: {
    url: menuBebidas.url,
    alt: "Menú original de bebidas matcha y lattes de Moralato",
    label: "Menú original de bebidas",
  },
} as const;