/**
 * Carpeta centralizada de recursos reales de Moralato.
 * Las imágenes se sirven desde public/images/moralato/ tanto en Lovable como
 * en Vercel. Los punteros originales se conservan como respaldo de procedencia.
 * Para reemplazar una fotografía, sustituye el archivo público correspondiente.
 */
export const moralatoMedia = {
  portadaFresas: {
    url: "/images/moralato/portada-fresas.jpg",
    alt: "Fotografía promocional de fresas frescas con vaso Moralato Dubái al centro",
    label: "Portada promocional",
  },
  presentacionEspecial: {
    url: "/images/moralato/presentacion-especial-editada.jpg",
    alt: "Presentación especial Moralato con campana plateada, vaso de fresas Dubái y barra de chocolate con pistache y kataifi",
    label: "Presentación especial",
    edited: "Encuadre limpio, luz y contraste ajustados sutilmente",
  },
  procesoPreparacion: {
    url: "/images/moralato/proceso-preparacion-editada.jpg",
    alt: "Proceso de preparación en Moralato sirviendo crema, chocolate y crema de pistache Dubái en vasos con fresas frescas",
    label: "Proceso de preparación",
    edited: "Iluminación, contraste y recorte refinados",
  },
  menuFresas: {
    url: "/images/moralato/menu-fresas.jpg",
    alt: "Menú original de fresas con crema y fresas con chocolate de Moralato",
    label: "Menú original de fresas",
  },
  menuBebidas: {
    url: "/images/moralato/menu-bebidas.jpg",
    alt: "Menú original de bebidas matcha y lattes de Moralato",
    label: "Menú original de bebidas",
  },
} as const;

export const moralatoCookies = {
  oreo: {
    url: "/images/moralato/galletas/oreo-cookie.jpg",
    alt: "Oreo Cookie de Moralato con crema y galleta Oreo encima",
    label: "Oreo Cookie",
  },
  mix: {
    url: "/images/moralato/galletas/mix-cookie.jpg",
    alt: "Mix Cookie de Moralato con selección de galletas recién horneadas",
    label: "Mix Cookie",
  },
  brownie: {
    url: "/images/moralato/galletas/brownie-cookie.jpg",
    alt: "Brownie Cookie de Moralato de chocolate intenso",
    label: "Brownie Cookie",
  },
  churro: {
    url: "/images/moralato/galletas/churro-cookie.jpg",
    alt: "Churro Cookie de Moralato con cobertura cremosa y canela",
    label: "Churro Cookie",
  },
  cheesecake: {
    url: "/images/moralato/galletas/cheesecake-cookie.jpg",
    alt: "Cheesecake Cookie de Moralato con queso crema y mermelada de frutos rojos",
    label: "Cheesecake Cookie",
  },
  tripleChocolateChip: {
    url: "/images/moralato/galletas/triple-chocolate-chip.jpg",
    alt: "Triple Chocolate Chip de Moralato con trozos de chocolate",
    label: "Triple Chocolate Chip",
  },
  lotus: {
    url: "/images/moralato/galletas/lotus-cookie.jpg",
    alt: "Lotus Cookie de Moralato con crema y galleta Lotus Biscoff",
    label: "Lotus Cookie",
  },
} as const;

export type CookieMediaKey = keyof typeof moralatoCookies;

export const cuceiInstitutionLogo = {
  url: "/images/moralato/cucei-logo.webp",
  alt: "Logotipo oficial de CUCEI - Universidad de Guadalajara",
} as const;
