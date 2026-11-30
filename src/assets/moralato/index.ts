import portadaFresas from "./portada-fresas.jpg.asset.json";
import presentacionEspecial from "./presentacion-especial-editada.jpg.asset.json";
import procesoPreparacion from "./proceso-preparacion-editada.jpg.asset.json";
import menuFresas from "./menu-fresas.jpg.asset.json";
import menuBebidas from "./menu-bebidas.jpg.asset.json";
import oreoCookie from "./galletas/oreo-cookie.jpg.asset.json";
import mixCookie from "./galletas/mix-cookie.jpg.asset.json";
import brownieCookie from "./galletas/brownie-cookie.jpg.asset.json";
import churroCookie from "./galletas/churro-cookie.jpg.asset.json";
import cheesecakeCookie from "./galletas/cheesecake-cookie.jpg.asset.json";
import tripleChocolateChip from "./galletas/triple-chocolate-chip.jpg.asset.json";
import lotusCookie from "./galletas/lotus-cookie.jpg.asset.json";
import cuceiLogo from "./cucei-logo.webp.asset.json";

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

export const moralatoCookies = {
  oreo: {
    url: oreoCookie.url,
    alt: "Oreo Cookie de Moralato con crema y galleta Oreo encima",
    label: "Oreo Cookie",
  },
  mix: {
    url: mixCookie.url,
    alt: "Mix Cookie de Moralato con selección de galletas recién horneadas",
    label: "Mix Cookie",
  },
  brownie: {
    url: brownieCookie.url,
    alt: "Brownie Cookie de Moralato de chocolate intenso",
    label: "Brownie Cookie",
  },
  churro: {
    url: churroCookie.url,
    alt: "Churro Cookie de Moralato con cobertura cremosa y canela",
    label: "Churro Cookie",
  },
  cheesecake: {
    url: cheesecakeCookie.url,
    alt: "Cheesecake Cookie de Moralato con queso crema y mermelada de frutos rojos",
    label: "Cheesecake Cookie",
  },
  tripleChocolateChip: {
    url: tripleChocolateChip.url,
    alt: "Triple Chocolate Chip de Moralato con trozos de chocolate",
    label: "Triple Chocolate Chip",
  },
  lotus: {
    url: lotusCookie.url,
    alt: "Lotus Cookie de Moralato con crema y galleta Lotus Biscoff",
    label: "Lotus Cookie",
  },
} as const;

export type CookieMediaKey = keyof typeof moralatoCookies;

export const cuceiInstitutionLogo = {
  url: cuceiLogo.url,
  alt: "Logotipo oficial de CUCEI - Universidad de Guadalajara",
} as const;