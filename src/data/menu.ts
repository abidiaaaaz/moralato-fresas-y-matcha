import type { CookieMediaKey } from "@/assets/moralato";

export interface StrawberryItem {
  name: string;
  ingredients: string;
  priceM: number;
  priceGrd: number;
  featuredTag?: "Dubái" | "Lotus" | "Nutella" | "Chocolate";
  subcategory?: "chocolate de leche o semi amargo" | "chocolate sin azúcar";
}

export interface DrinkItem {
  name: string;
  description: string;
  price: number;
  category: "matcha" | "latte";
}

export interface MenuExtra {
  name: string;
  price: number;
}

export interface CookieItem {
  name: string;
  price: number;
  imageKey: CookieMediaKey;
}

export const fresasConCrema: StrawberryItem[] = [
  { name: "crema tradicionales", ingredients: "crema y fresa + 2 toppings", priceM: 110, priceGrd: 125 },
  { name: "congeladas trituradas", ingredients: "fresas y crema trituradas + 2 toppings", priceM: 110, priceGrd: 125 },
  { name: "crema de temporada", ingredients: "crema temporada + 2 toppings", priceM: 110, priceGrd: 125 },
  { name: "crema premium", ingredients: "crema + brownie o galleta + 2 toppings", priceM: 110, priceGrd: 125 },
  { name: "crema y nutella", ingredients: "crema + nutella + 2 toppings", priceM: 130, priceGrd: 160, featuredTag: "Nutella" },
  { name: "crema dubai", ingredients: "crema + dubai + kataifi + pistache", priceM: 170, priceGrd: 195, featuredTag: "Dubái" },
  { name: "mixtas crema y chocolate", ingredients: "crema + chocolate + 2 toppings", priceM: 130, priceGrd: 160, featuredTag: "Chocolate" },
  { name: "crema y lotus", ingredients: "crema + crema biscoff + lotus", priceM: 170, priceGrd: 195, featuredTag: "Lotus" },
];

export const fresasConChocolate: StrawberryItem[] = [
  { name: "chocolate tradicional", ingredients: "chocolate + 2 toppings", priceM: 130, priceGrd: 160, featuredTag: "Chocolate", subcategory: "chocolate de leche o semi amargo" },
  { name: "chocolate dubai", ingredients: "chocolate + dubai + kataifi + pistache", priceM: 180, priceGrd: 210, featuredTag: "Dubái", subcategory: "chocolate de leche o semi amargo" },
  { name: "chocolate sin azúcar", ingredients: "chocolate + 2 toppings", priceM: 160, priceGrd: 190, featuredTag: "Chocolate", subcategory: "chocolate sin azúcar" },
  { name: "chocolate sin azúcar dubai", ingredients: "chocolate + dubai + kataifi + pistache", priceM: 205, priceGrd: 230, featuredTag: "Dubái", subcategory: "chocolate sin azúcar" },
];

export const extrasFresas: MenuExtra[] = [
  { name: "topping", price: 5 },
  { name: "crema", price: 15 },
  { name: "chocolate tradicional", price: 15 },
  { name: "dubai", price: 35 },
];

export const bebidasMatcha: DrinkItem[] = [
  { name: "coconut matcha", description: "Agua de coco y foam de matcha ceremonial.", price: 155, category: "matcha" },
  { name: "strawberry matcha", description: "Coulis de fresa, leche de tu preferencia y matcha ceremonial.", price: 140, category: "matcha" },
  { name: "banana matcha", description: "Base de mapple, leche, matcha ceremonial y foam de banana.", price: 145, category: "matcha" },
  { name: "matcha latte", description: "Leche de tu preferencia, jarabe de vainilla y matcha ceremonial.", price: 145, category: "matcha" },
];

export const bebidasLattes: DrinkItem[] = [
  { name: "latte", description: "Leche de tu preferencia, shot espresso.", price: 85, category: "latte" },
  { name: "vainilla latte", description: "Leche de tu preferencia, jarabe de vainilla y shot de espresso.", price: 95, category: "latte" },
  { name: "caramel latte", description: "Leche de tu preferencia, jarabe caramelo y shot de espresso.", price: 95, category: "latte" },
  { name: "avellana latte", description: "Leche de tu preferencia, jarabe de avellana y shot de espresso.", price: 95, category: "latte" },
];

export const extrasBebidas: MenuExtra[] = [
  { name: "extra jarabe", price: 15 },
  { name: "extra foam", price: 20 },
];

/**
 * Categoría independiente de galletas.
 * Precios simulados únicamente para completar el proyecto académico;
 * no representan precios oficiales de Moralato.
 */
export const galletas: CookieItem[] = [
  { name: "Oreo Cookie", price: 55, imageKey: "oreo" },
  { name: "Mix Cookie", price: 60, imageKey: "mix" },
  { name: "Brownie Cookie", price: 55, imageKey: "brownie" },
  { name: "Churro Cookie", price: 50, imageKey: "churro" },
  { name: "Cheesecake Cookie", price: 60, imageKey: "cheesecake" },
  { name: "Triple Chocolate Chip", price: 55, imageKey: "tripleChocolateChip" },
  { name: "Lotus Cookie", price: 55, imageKey: "lotus" },
];

export const moralatoLocation = {
  address: "Calz. Federalistas 2236, Jardines del Valle, Zapopan, Jalisco, México.",
  mapsUrl: "https://maps.app.goo.gl/gAy6FTgrvteETRZ49",
} as const;