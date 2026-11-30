import { moralatoMedia } from "@/assets/moralato";
import {
  bebidasLattes,
  bebidasMatcha,
  extrasBebidas,
  extrasFresas,
  fresasConChocolate,
  fresasConCrema,
  galletas,
  type StrawberryItem,
} from "@/data/menu";

interface LightboxImage {
  url: string;
  alt: string;
  label: string;
}

interface MenuSectionsProps {
  onZoomImage: (img: LightboxImage) => void;
}

function StrawberryRow({ item }: { item: StrawberryItem }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-border/80 py-3.5 last:border-b-0">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h4 className="font-display text-2xl font-semibold leading-tight text-foreground">
            {item.name}
          </h4>
          {item.featuredTag && (
            <span className="rounded-full bg-sage-soft px-2.5 py-0.5 text-xs font-medium text-sage">
              {item.featuredTag}
            </span>
          )}
        </div>
        <p className="mt-0.5 text-sm text-muted-foreground">{item.ingredients}</p>
      </div>
      <div className="flex shrink-0 items-baseline gap-4 text-right tabular-nums">
        <div>
          <span className="mr-1 text-xs uppercase tracking-wider text-muted-foreground">m</span>
          <span className="text-base font-medium text-foreground">${item.priceM}</span>
        </div>
        <div>
          <span className="mr-1 text-xs uppercase tracking-wider text-muted-foreground">grd</span>
          <span className="text-base font-semibold text-foreground">${item.priceGrd}</span>
        </div>
      </div>
    </div>
  );
}

export function MenuSections({ onZoomImage }: MenuSectionsProps) {
  const chocoLeche = fresasConChocolate.filter(
    (i) => i.subcategory === "chocolate de leche o semi amargo",
  );
  const chocoSinAzucar = fresasConChocolate.filter(
    (i) => i.subcategory === "chocolate sin azúcar",
  );

  return (
    <>
      {/* Menú de Fresas */}
      <section id="fresas" className="scroll-mt-16 bg-background py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl font-semibold tracking-tight text-sage sm:text-5xl">
              fresas con crema y chocolate
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Precios y combinaciones originales del menú de Moralato, destacando Dubái, Lotus,
              Nutella y chocolate.
            </p>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_360px] lg:items-start">
            <div className="space-y-12">
              <div>
                <h3 className="font-display text-3xl font-semibold text-foreground">
                  fresas con crema
                </h3>
                <div className="mt-4">
                  {fresasConCrema.map((item) => (
                    <StrawberryRow key={item.name} item={item} />
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-3xl font-semibold text-foreground">
                  fresas con chocolate
                </h3>

                <p className="mt-5 text-xs font-medium uppercase tracking-[0.16em] text-sage">
                  chocolate de leche o semi amargo
                </p>
                <div className="mt-2">
                  {chocoLeche.map((item) => (
                    <StrawberryRow key={item.name} item={item} />
                  ))}
                </div>

                <p className="mt-7 text-xs font-medium uppercase tracking-[0.16em] text-sage">
                  chocolate sin azúcar
                </p>
                <div className="mt-2">
                  {chocoSinAzucar.map((item) => (
                    <StrawberryRow key={item.name} item={item} />
                  ))}
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-sage">extras</p>
                <div className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-sm tabular-nums">
                  {extrasFresas.map((extra) => (
                    <div key={extra.name} className="flex items-baseline gap-2">
                      <span className="text-muted-foreground">{extra.name}</span>
                      <span className="font-semibold text-foreground">${extra.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <figure className="lg:sticky lg:top-24">
              <button
                type="button"
                onClick={() => onZoomImage(moralatoMedia.menuFresas)}
                className="group block w-full overflow-hidden rounded-xl border border-border bg-card text-left transition-opacity hover:opacity-95"
              >
                <img
                  src={moralatoMedia.menuFresas.url}
                  alt={moralatoMedia.menuFresas.alt}
                  loading="lazy"
                  className="w-full object-cover"
                />
              </button>
              <figcaption className="mt-2.5 flex items-center justify-between text-xs text-muted-foreground">
                <span>Menú original de fresas</span>
                <button
                  type="button"
                  onClick={() => onZoomImage(moralatoMedia.menuFresas)}
                  className="font-medium text-sage underline-offset-4 transition-colors hover:text-foreground hover:underline"
                >
                  Ver foto completa
                </button>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Menú de Bebidas */}
      <section id="bebidas" className="scroll-mt-16 bg-linen py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl font-semibold tracking-tight text-sage sm:text-5xl">
              matcha ceremonial y lattes
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Nuestras variedades de matcha ceremonial y barra de lattes con espresso, tal como
              aparecen en el menú original.
            </p>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-[360px_1fr] lg:items-start">
            <figure className="order-2 lg:order-1 lg:sticky lg:top-24">
              <button
                type="button"
                onClick={() => onZoomImage(moralatoMedia.menuBebidas)}
                className="group block w-full overflow-hidden rounded-xl border border-border bg-card text-left transition-opacity hover:opacity-95"
              >
                <img
                  src={moralatoMedia.menuBebidas.url}
                  alt={moralatoMedia.menuBebidas.alt}
                  loading="lazy"
                  className="w-full object-cover"
                />
              </button>
              <figcaption className="mt-2.5 flex items-center justify-between text-xs text-muted-foreground">
                <span>Menú original de bebidas</span>
                <button
                  type="button"
                  onClick={() => onZoomImage(moralatoMedia.menuBebidas)}
                  className="font-medium text-sage underline-offset-4 transition-colors hover:text-foreground hover:underline"
                >
                  Ver foto completa
                </button>
              </figcaption>
            </figure>

            <div className="order-1 space-y-12 lg:order-2">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="font-display text-3xl font-semibold text-foreground">matcha</h3>
                  <span className="rounded-full bg-matcha-soft px-2.5 py-0.5 text-xs font-medium text-matcha">
                    ceremonial
                  </span>
                </div>
                <div className="mt-4">
                  {bebidasMatcha.map((drink) => (
                    <div
                      key={drink.name}
                      className="flex items-baseline justify-between gap-4 border-b border-border/80 py-3.5 last:border-b-0"
                    >
                      <div>
                        <h4 className="font-display text-2xl font-semibold leading-tight text-foreground">
                          {drink.name}
                        </h4>
                        <p className="mt-0.5 text-sm text-muted-foreground">{drink.description}</p>
                      </div>
                      <span className="shrink-0 text-base font-semibold tabular-nums text-foreground">
                        ${drink.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-3xl font-semibold text-foreground">lattes</h3>
                <div className="mt-4">
                  {bebidasLattes.map((drink) => (
                    <div
                      key={drink.name}
                      className="flex items-baseline justify-between gap-4 border-b border-border/80 py-3.5 last:border-b-0"
                    >
                      <div>
                        <h4 className="font-display text-2xl font-semibold leading-tight text-foreground">
                          {drink.name}
                        </h4>
                        <p className="mt-0.5 text-sm text-muted-foreground">{drink.description}</p>
                      </div>
                      <span className="shrink-0 text-base font-semibold tabular-nums text-foreground">
                        ${drink.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-sage">extras</p>
                <div className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-sm tabular-nums">
                  {extrasBebidas.map((extra) => (
                    <div key={extra.name} className="flex items-baseline gap-2">
                      <span className="text-muted-foreground">{extra.name}</span>
                      <span className="font-semibold text-foreground">${extra.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categoría independiente: Galletas */}
      <section id="galletas" className="scroll-mt-16 bg-background py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl font-semibold tracking-tight text-sage sm:text-5xl">
              galletas
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Espacio reservado para incorporar las variedades, precios y fotografías reales de
              nuestras galletas.
            </p>
          </div>

          {galletas.length > 0 ? (
            <div className="mt-10 divide-y divide-border/80">
              {galletas.map((cookie) => (
                <div key={cookie.name} className="flex items-baseline justify-between gap-4 py-4">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-foreground">
                      {cookie.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">{cookie.description}</p>
                  </div>
                  {cookie.price !== undefined && (
                    <span className="shrink-0 text-base font-semibold tabular-nums text-foreground">
                      ${cookie.price}
                    </span>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
              <div className="divide-y divide-border/80 border-y border-border/80">
                {[1, 2, 3].map((slot) => (
                  <div
                    key={slot}
                    className="flex items-baseline justify-between gap-4 py-5 text-muted-foreground"
                  >
                    <div>
                      <p className="font-display text-2xl font-medium text-foreground/75">
                        Variedad de galleta {slot}
                      </p>
                      <p className="mt-0.5 text-sm">
                        Nombre e ingredientes reales pendientes de confirmar.
                      </p>
                    </div>
                    <span className="shrink-0 text-xs uppercase tracking-[0.14em] text-sage">
                      Por confirmar
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex aspect-[4/5] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-linen/60 p-8 text-center">
                <p className="font-display text-2xl font-semibold text-sage">
                  Fotografía real de galletas
                </p>
                <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                  Espacio listo para agregar la foto del menú o de las galletas reales de Moralato.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}