import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { moralatoCookies, moralatoMedia } from "@/assets/moralato";
import { MenuSections } from "@/components/MenuSections";
import { ContactLocationSection } from "@/components/ContactLocationSection";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Moralato — Fresas con crema, chocolate Dubái y matcha" },
      {
        name: "description",
        content:
          "Descubre el menú real de Moralato: fresas con crema, Dubái, Lotus, Nutella, chocolate, matcha ceremonial y lattes.",
      },
      { property: "og:title", content: "Moralato — Fresas con crema, chocolate Dubái y matcha" },
      {
        property: "og:description",
        content:
          "Fotografías reales y menú original de Moralato: fresas con crema y chocolate, matcha ceremonial y lattes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const featuredHighlights = [
  { name: "crema dubai", detail: "crema + dubai + kataifi + pistache", prices: "m $170 · grd $195" },
  { name: "chocolate dubai", detail: "chocolate + dubai + kataifi + pistache", prices: "m $180 · grd $210" },
  { name: "crema y lotus", detail: "crema + crema biscoff + lotus", prices: "m $170 · grd $195" },
  { name: "crema y nutella", detail: "crema + nutella + 2 toppings", prices: "m $130 · grd $160" },
];

const NAV_LINKS = [
  { href: "#destacado", label: "Destacado" },
  { href: "#fresas", label: "Fresas" },
  { href: "#bebidas", label: "Bebidas" },
  { href: "#galletas", label: "Galletas" },
  { href: "#galeria", label: "Galería" },
  { href: "#contacto", label: "Contacto" },
  { href: "#ubicacion", label: "Ubicación" },
] as const;

function Index() {
  const [lightbox, setLightbox] = useState<{ url: string; alt: string; label: string } | null>(
    null,
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#portada"
            onClick={() => setMobileMenuOpen(false)}
            className="shrink-0 font-display text-2xl font-semibold tracking-tight text-sage sm:text-3xl"
          >
            moralato
          </a>
          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-6 text-sm md:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border/80 text-foreground transition-colors hover:bg-linen md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Menú móvil"
            className="border-t border-border/70 bg-background px-5 py-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-linen"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* Portada principal con fotografía promocional real de las fresas */}
        <section id="portada" className="relative flex min-h-[82vh] items-end overflow-hidden">
          <img
            src={moralatoMedia.portadaFresas.url}
            alt={moralatoMedia.portadaFresas.alt}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="hero-scrim absolute inset-0" />
          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-14 pt-32 sm:px-8 md:pb-20">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-hero-ink/85">
              Fresas · Chocolate Dubái · Matcha ceremonial
            </p>
            <h1 className="mt-3 font-display text-6xl font-semibold leading-[0.95] tracking-tight text-hero-ink sm:text-7xl md:text-8xl">
              moralato
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-hero-ink/90 sm:text-lg">
              Fresas con crema, combinaciones con Dubái, Lotus, Nutella y chocolate, junto con
              nuestra barra de matcha ceremonial y lattes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#fresas"
                className="hero-cta inline-flex items-center rounded-full px-6 py-3 text-sm font-medium transition-colors"
              >
                Ver menú de fresas
              </a>
              <a
                href="#bebidas"
                className="hero-outline inline-flex items-center rounded-full px-6 py-3 text-sm font-medium transition-colors"
              >
                Ver bebidas
              </a>
            </div>
          </div>
        </section>

        {/* Sección destacada: Presentación especial */}
        <section id="destacado" className="scroll-mt-16 bg-linen py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
            <button
              type="button"
              onClick={() => setLightbox(moralatoMedia.presentacionEspecial)}
              className="overflow-hidden rounded-2xl border border-border/80 bg-card text-left transition-opacity hover:opacity-95"
            >
              <img
                src={moralatoMedia.presentacionEspecial.url}
                alt={moralatoMedia.presentacionEspecial.alt}
                className="w-full object-cover"
              />
            </button>

            <div>
              <h2 className="font-display text-4xl font-semibold leading-tight tracking-tight text-sage sm:text-5xl">
                Presentación especial
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Nuestras combinaciones más pedidas combinan fresas frescas con crema de pistache
                estilo Dubái y kataifi crujiente, crema Biscoff Lotus, Nutella y chocolate.
              </p>

              <div className="mt-8 border-t border-border">
                {featuredHighlights.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-baseline justify-between gap-4 border-b border-border py-3.5"
                  >
                    <div>
                      <p className="font-display text-2xl font-semibold text-foreground">
                        {item.name}
                      </p>
                      <p className="text-sm text-muted-foreground">{item.detail}</p>
                    </div>
                    <span className="shrink-0 text-sm font-medium tabular-nums text-foreground">
                      {item.prices}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Menús completos extraídos de las fotografías originales */}
        <MenuSections onZoomImage={setLightbox} />

        {/* Galería mosaico con fotografías reales de Moralato */}
        <section id="galeria" className="scroll-mt-16 bg-linen py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-4xl font-semibold tracking-tight text-sage sm:text-5xl">
                galería moralato
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                Fresas, preparación al momento, bebidas, presentaciones especiales y galletas
                recién horneadas. Toca cualquier fotografía para ampliarla.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 md:grid-cols-12">
              <figure className="flex flex-col sm:col-span-2 md:col-span-7 md:row-span-2">
                <button
                  type="button"
                  onClick={() => setLightbox(moralatoMedia.procesoPreparacion)}
                  className="group block min-h-0 w-full flex-1 overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <img
                    src={moralatoMedia.procesoPreparacion.url}
                    alt={moralatoMedia.procesoPreparacion.alt}
                    loading="lazy"
                    className="h-full min-h-[320px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
                <figcaption className="mt-2.5 text-xs text-muted-foreground">
                  Proceso de preparación en Moralato
                </figcaption>
              </figure>

              <figure className="md:col-span-5">
                <button
                  type="button"
                  onClick={() => setLightbox(moralatoMedia.portadaFresas)}
                  className="group block w-full overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <img
                    src={moralatoMedia.portadaFresas.url}
                    alt={moralatoMedia.portadaFresas.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
                <figcaption className="mt-2 text-xs text-muted-foreground">
                  Fresas frescas y vaso Moralato
                </figcaption>
              </figure>

              <figure className="md:col-span-5">
                <button
                  type="button"
                  onClick={() => setLightbox(moralatoCookies.mix)}
                  className="group block w-full overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <img
                    src={moralatoCookies.mix.url}
                    alt={moralatoCookies.mix.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
                <figcaption className="mt-2 text-xs text-muted-foreground">
                  Galletas artesanales Moralato
                </figcaption>
              </figure>

              <figure className="md:col-span-4">
                <button
                  type="button"
                  onClick={() => setLightbox(moralatoMedia.presentacionEspecial)}
                  className="group block w-full overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <img
                    src={moralatoMedia.presentacionEspecial.url}
                    alt={moralatoMedia.presentacionEspecial.alt}
                    loading="lazy"
                    className="aspect-[4/4.2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
                <figcaption className="mt-2 text-xs text-muted-foreground">
                  Presentación especial Dubái
                </figcaption>
              </figure>

              <figure className="md:col-span-4">
                <button
                  type="button"
                  onClick={() => setLightbox(moralatoMedia.menuBebidas)}
                  className="group block w-full overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <img
                    src={moralatoMedia.menuBebidas.url}
                    alt={moralatoMedia.menuBebidas.alt}
                    loading="lazy"
                    className="aspect-[4/4.2] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
                <figcaption className="mt-2 text-xs text-muted-foreground">
                  Matchas ceremoniales y lattes
                </figcaption>
              </figure>

              <figure className="sm:col-span-2 md:col-span-4">
                <button
                  type="button"
                  onClick={() => setLightbox(moralatoCookies.cheesecake)}
                  className="group block w-full overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <img
                    src={moralatoCookies.cheesecake.url}
                    alt={moralatoCookies.cheesecake.alt}
                    loading="lazy"
                    className="aspect-[4/4.2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
                <figcaption className="mt-2 text-xs text-muted-foreground">
                  Cheesecake Cookie recién horneada
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <ContactLocationSection />
      </main>

      <SiteFooter />

      {/* Visor ampliado para fotografías y menús originales */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.label}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-3xl overflow-hidden rounded-2xl bg-card p-2 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Cerrar imagen"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-foreground transition-colors hover:bg-background"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightbox.url}
              alt={lightbox.alt}
              className="max-h-[84vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
