import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { cuceiInstitutionLogo, moralatoCookies, moralatoMedia } from "@/assets/moralato";

const images = [
  ...Object.values(moralatoMedia),
  ...Object.values(moralatoCookies),
  cuceiInstitutionLogo,
];

describe("Fotografías originales disponibles para Vercel", () => {
  it("incluye las cinco imágenes iniciales, siete galletas y el logotipo", () => {
    expect(images).toHaveLength(13);
    expect(new Set(images.map((image) => image.url)).size).toBe(13);
  });

  it.each(images)("sirve $url desde un archivo público original", ({ url }) => {
    expect(url.startsWith("/images/moralato/")).toBe(true);
    const relative = url.replace("/images/moralato/", "");
    const bytes = readFileSync(resolve("public", url.slice(1)));
    const pointer = JSON.parse(
      readFileSync(resolve("src/assets/moralato", `${relative}.asset.json`), "utf8"),
    ) as { size: number };
    expect(bytes.length).toBe(pointer.size);
    if (url.endsWith(".jpg")) {
      expect([...bytes.subarray(0, 3)]).toEqual([255, 216, 255]);
    } else {
      expect(bytes.subarray(0, 4).toString()).toBe("RIFF");
      expect(bytes.subarray(8, 12).toString()).toBe("WEBP");
    }
  });
});
