import { moralatoLocation } from "@/data/menu";

const FOOTER_LINKS = [
  { href: "#destacado", label: "Destacado" },
  { href: "#fresas", label: "Fresas" },
  { href: "#bebidas", label: "Bebidas" },
  { href: "#galletas", label: "Galletas" },
  { href: "#galeria", label: "Galería" },
  { href: "#contacto", label: "Contacto" },
  { href: "#ubicacion", label: "Ubicación" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <a href="#portada" className="font-display text-3xl font-semibold text-sage">
              moralato
            </a>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {moralatoLocation.address}
            </p>
            <nav aria-label="Enlaces del pie de página" className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {FOOTER_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="md:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-sage">
              Proyecto académico
            </p>
            <dl className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              <div>
                <dt className="inline font-medium text-foreground">Alumna: </dt>
                <dd className="inline">Sofía Abigail Aranda Díaz.</dd>
              </div>
              <div>
                <dt className="inline font-medium text-foreground">Institución: </dt>
                <dd className="inline">CUCEI - Universidad de Guadalajara.</dd>
              </div>
              <div>
                <dt className="inline font-medium text-foreground">Materia: </dt>
                <dd className="inline">[Nombre de la materia]</dd>
              </div>
              <div>
                <dt className="inline font-medium text-foreground">Profesor: </dt>
                <dd className="inline">[Nombre del profesor]</dd>
              </div>
              <div>
                <dt className="inline font-medium text-foreground">Calendario: </dt>
                <dd className="inline">[Calendario escolar]</dd>
              </div>
            </dl>
          </div>

          <div className="md:col-span-3 md:flex md:justify-end">
            <div className="flex h-28 w-full max-w-[210px] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-linen/60 px-4 text-center">
              <span className="font-display text-lg font-semibold text-sage">CUCEI · UdeG</span>
              <span className="mt-1 text-[11px] leading-snug text-muted-foreground">
                Espacio reservado para logotipo oficial de CUCEI
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border/80 pt-6 text-xs text-muted-foreground">
          © 2026 Moralato. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}