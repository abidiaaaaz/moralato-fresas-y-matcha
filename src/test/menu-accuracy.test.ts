import { describe, expect, it } from "vitest";
import {
  bebidasLattes,
  bebidasMatcha,
  extrasBebidas,
  extrasFresas,
  fresasConChocolate,
  fresasConCrema,
  galletas,
  moralatoLocation,
} from "@/data/menu";
import { validateContactForm } from "@/components/ContactLocationSection";

describe("Menú original de Moralato", () => {
  it("incluye todas las fresas con crema y sus precios exactos", () => {
    expect(fresasConCrema).toHaveLength(8);
    expect(fresasConCrema.find((i) => i.name === "crema dubai")).toMatchObject({
      priceM: 170,
      priceGrd: 195,
    });
    expect(fresasConCrema.find((i) => i.name === "crema y lotus")).toMatchObject({
      priceM: 170,
      priceGrd: 195,
    });
    expect(fresasConCrema.find((i) => i.name === "crema y nutella")).toMatchObject({
      priceM: 130,
      priceGrd: 160,
    });
  });

  it("incluye todas las fresas con chocolate y sus precios exactos", () => {
    expect(fresasConChocolate).toHaveLength(4);
    expect(fresasConChocolate.find((i) => i.name === "chocolate dubai")).toMatchObject({
      priceM: 180,
      priceGrd: 210,
    });
    expect(fresasConChocolate.find((i) => i.name === "chocolate sin azúcar dubai")).toMatchObject({
      priceM: 205,
      priceGrd: 230,
    });
  });

  it("incluye todos los extras de fresas", () => {
    expect(extrasFresas).toEqual([
      { name: "topping", price: 5 },
      { name: "crema", price: 15 },
      { name: "chocolate tradicional", price: 15 },
      { name: "dubai", price: 35 },
    ]);
  });

  it("incluye todas las variedades de matcha, lattes y extras de bebidas", () => {
    expect(bebidasMatcha).toHaveLength(4);
    expect(bebidasLattes).toHaveLength(4);
    expect(bebidasMatcha.find((i) => i.name === "coconut matcha")?.price).toBe(155);
    expect(bebidasMatcha.find((i) => i.name === "strawberry matcha")?.price).toBe(140);
    expect(bebidasLattes.find((i) => i.name === "latte")?.price).toBe(85);
    expect(bebidasLattes.find((i) => i.name === "avellana latte")?.price).toBe(95);
    expect(extrasBebidas).toEqual([
      { name: "extra jarabe", price: 15 },
      { name: "extra foam", price: 20 },
    ]);
  });

  it("incluye las siete variedades de galletas con los precios simulados solicitados", () => {
    expect(galletas.map(({ name, price }) => ({ name, price }))).toEqual([
      { name: "Oreo Cookie", price: 55 },
      { name: "Mix Cookie", price: 60 },
      { name: "Brownie Cookie", price: 55 },
      { name: "Churro Cookie", price: 50 },
      { name: "Cheesecake Cookie", price: 60 },
      { name: "Triple Chocolate Chip", price: 55 },
      { name: "Lotus Cookie", price: 55 },
    ]);
  });

  it("valida campos obligatorios y teléfono en el formulario de contacto", () => {
    const invalid = validateContactForm({
      fullName: "",
      phone: "12345",
      product: "",
      size: "",
      quantity: "0",
      message: "",
    });
    expect(invalid.fullName).toBeDefined();
    expect(invalid.phone).toBeDefined();
    expect(invalid.product).toBeDefined();
    expect(invalid.size).toBeDefined();
    expect(invalid.quantity).toBeDefined();

    const valid = validateContactForm({
      fullName: "Sofía Aranda",
      phone: "33 1234 5678",
      product: "crema dubai",
      size: "Grande (grd)",
      quantity: "2",
      message: "Sin nuez",
    });
    expect(valid).toEqual({});
  });

  it("conserva la dirección y enlace oficial de Google Maps", () => {
    expect(moralatoLocation.address).toBe(
      "Calz. Federalistas 2236, Jardines del Valle, Zapopan, Jalisco, México.",
    );
    expect(moralatoLocation.mapsUrl).toBe("https://maps.app.goo.gl/gAy6FTgrvteETRZ49");
  });
});