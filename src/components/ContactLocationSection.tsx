import { useState, type FormEvent } from "react";
import { CheckCircle2, ExternalLink, MapPin } from "lucide-react";
import {
  bebidasLattes,
  bebidasMatcha,
  fresasConChocolate,
  fresasConCrema,
  galletas,
  moralatoLocation,
} from "@/data/menu";

export interface ContactFormValues {
  fullName: string;
  phone: string;
  product: string;
  size: string;
  quantity: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const INITIAL_VALUES: ContactFormValues = {
  fullName: "",
  phone: "",
  product: "",
  size: "",
  quantity: "1",
  message: "",
};

const SIZE_OPTIONS = [
  "Mediana (m)",
  "Grande (grd)",
  "Bebida estándar",
  "Pieza individual",
] as const;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (values.fullName.trim().length < 3) {
    errors.fullName = "Ingresa tu nombre completo.";
  }

  const trimmedPhone = values.phone.trim();
  const digitsOnly = trimmedPhone.replace(/\D/g, "");
  const hasInvalidChars = /[^\d\s()+-]/.test(trimmedPhone);
  if (!trimmedPhone) {
    errors.phone = "Ingresa un número de teléfono.";
  } else if (hasInvalidChars || digitsOnly.length < 10 || digitsOnly.length > 13) {
    errors.phone = "Ingresa un teléfono válido de 10 dígitos.";
  }

  if (!values.product) {
    errors.product = "Selecciona el producto de tu interés.";
  }

  if (!values.size) {
    errors.size = "Selecciona un tamaño o presentación.";
  }

  const qty = Number(values.quantity);
  if (!Number.isInteger(qty) || qty < 1 || qty > 50) {
    errors.quantity = "Indica una cantidad válida entre 1 y 50.";
  }

  return errors;
}

export function ContactLocationSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState<ContactFormValues | null>(null);

  function handleChange(field: keyof ContactFormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContactForm(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(null);
      return;
    }
    setSubmitted({ ...values });
    setErrors({});
    setValues(INITIAL_VALUES);
  }

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-input bg-card px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-sage focus:ring-2 focus:ring-sage/20";

  return (
    <>
      {/* Contacto */}
      <section id="contacto" className="scroll-mt-16 bg-background py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-start">
            <div className="max-w-md">
              <h2 className="font-display text-4xl font-semibold tracking-tight text-sage sm:text-5xl">
                contacto y pedidos
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Completa el formulario para registrar tu producto de interés, tamaño y cantidad.
              </p>
              <p className="mt-4 rounded-xl border border-border/80 bg-linen/70 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                Aviso: este formulario funciona como demostración académica sin envío a un sistema
                de cobro o pedidos externo y no representa una compra confirmada.
              </p>
            </div>

            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border/80 bg-card p-6 sm:p-8"
            >
              {submitted && (
                <div
                  role="status"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-sage/35 bg-sage-soft/70 p-4 text-sm text-foreground"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
                  <div>
                    <p className="font-medium">Solicitud registrada en modo demostración.</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Gracias, {submitted.fullName}. Registramos {submitted.quantity} ×{" "}
                      {submitted.product} ({submitted.size}). Esta demostración no genera una compra
                      confirmada.
                    </p>
                  </div>
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-foreground">
                    Nombre completo *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    placeholder="Ej. Sofía Aranda"
                    aria-invalid={Boolean(errors.fullName)}
                    className={inputClass}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-destructive">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-foreground">
                    Número de teléfono *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={values.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    placeholder="Ej. 33 1234 5678"
                    aria-invalid={Boolean(errors.phone)}
                    className={inputClass}
                  />
                  {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="contact-product" className="block text-sm font-medium text-foreground">
                    Producto de interés *
                  </label>
                  <select
                    id="contact-product"
                    value={values.product}
                    onChange={(e) => handleChange("product", e.target.value)}
                    aria-invalid={Boolean(errors.product)}
                    className={inputClass}
                  >
                    <option value="">Selecciona un producto</option>
                    <optgroup label="Fresas con crema">
                      {fresasConCrema.map((i) => (
                        <option key={i.name} value={i.name}>
                          {i.name}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Fresas con chocolate">
                      {fresasConChocolate.map((i) => (
                        <option key={i.name} value={i.name}>
                          {i.name}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Bebidas — Matcha y Lattes">
                      {[...bebidasMatcha, ...bebidasLattes].map((i) => (
                        <option key={i.name} value={i.name}>
                          {i.name}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Galletas">
                      {galletas.map((i) => (
                        <option key={i.name} value={i.name}>
                          {i.name}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  {errors.product && (
                    <p className="mt-1 text-xs text-destructive">{errors.product}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-size" className="block text-sm font-medium text-foreground">
                    Tamaño o presentación *
                  </label>
                  <select
                    id="contact-size"
                    value={values.size}
                    onChange={(e) => handleChange("size", e.target.value)}
                    aria-invalid={Boolean(errors.size)}
                    className={inputClass}
                  >
                    <option value="">Selecciona presentación</option>
                    {SIZE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.size && <p className="mt-1 text-xs text-destructive">{errors.size}</p>}
                </div>

                <div>
                  <label htmlFor="contact-qty" className="block text-sm font-medium text-foreground">
                    Cantidad *
                  </label>
                  <input
                    id="contact-qty"
                    type="number"
                    min={1}
                    max={50}
                    value={values.quantity}
                    onChange={(e) => handleChange("quantity", e.target.value)}
                    aria-invalid={Boolean(errors.quantity)}
                    className={inputClass}
                  />
                  {errors.quantity && (
                    <p className="mt-1 text-xs text-destructive">{errors.quantity}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="contact-msg" className="block text-sm font-medium text-foreground">
                    Mensaje adicional
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={3}
                    value={values.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    placeholder="Toppings, tipo de leche o indicaciones opcionales"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-muted-foreground">* Campos obligatorios</span>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-sage px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Enviar solicitud
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Ubicación */}
      <section id="ubicacion" className="scroll-mt-16 bg-linen py-20 md:py-24">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-4xl font-semibold tracking-tight text-sage sm:text-5xl">
              ubicación
            </h2>
            <p className="mt-4 flex items-start gap-2.5 text-base text-foreground">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-sage" />
              <span>{moralatoLocation.address}</span>
            </p>
          </div>
          <a
            href={moralatoLocation.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Abrir en Google Maps
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </section>
    </>
  );
}