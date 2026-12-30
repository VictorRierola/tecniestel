/**
 * Datos de la empresa. Todo lo que sea `null` se muestra en la web como
 * «pendiente» de forma visible, y desaparece al escribir el dato real.
 */
export const site = {
  name: "Tecniestel",
  /** Dominio definitivo: NEXT_PUBLIC_SITE_URL en .env */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** Mientras sea false, los buscadores no indexan la web. */
  indexable: process.env.NEXT_PUBLIC_INDEXABLE === "true",
  description:
    "Diseño y fabricación de señalización fotoluminiscente para edificios, empresas e instalaciones: planos de evacuación, señales de emergencia y soluciones a medida.",
  contact: {
    email: null as string | null,
    phone: null as string | null,
    address: null as string | null,
    hours: null as string | null,
  },
  legal: {
    companyName: null as string | null,
    taxId: null as string | null,
    registry: null as string | null,
  },
  social: [
    { name: "LinkedIn", url: null as string | null },
    { name: "Instagram", url: null as string | null },
    { name: "YouTube", url: null as string | null },
  ],
};

export const navigation = [
  { label: "Inicio", href: "/#inicio" },
  { label: "Soluciones", href: "/#soluciones" },
  { label: "Aplicaciones", href: "/#aplicaciones" },
  { label: "Cómo funciona", href: "/#como-funciona" },
  { label: "Sobre nosotros", href: "/#sobre-nosotros" },
  { label: "Contacto", href: "/#contacto" },
];

export const legalNavigation = [
  { label: "Política de privacidad", href: "/privacidad" },
  { label: "Política de cookies", href: "/cookies" },
  { label: "Aviso legal", href: "/aviso-legal" },
];
