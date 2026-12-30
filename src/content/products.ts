/**
 * CATÁLOGO (segunda fase).
 * Añadir un producto = añadir un objeto a `products`. Al hacerlo aparecen solos
 * el listado, los filtros, la ficha, la solicitud de presupuesto y el sitemap.
 * Los campos opcionales que no se rellenen no se muestran.
 */
export type ProductDocument = {
  title: string;
  kind: "ficha-tecnica" | "certificado" | "manual" | "plano";
  /** Ruta en /public o URL. Sin archivo, no se ofrece la descarga. */
  href: string | null;
};

export type Product = {
  slug: string;
  name: string;
  reference: string;
  /** slug de una categoría de `solutions.ts` */
  category: string;
  description: string;
  images: { src: string; alt: string; width: number; height: number }[];
  features?: { label: string; value: string }[];
  materials?: string[];
  dimensions?: { label: string; value: string }[];
  documents?: ProductDocument[];
  /** Solo certificaciones reales y vigentes. */
  certifications?: { name: string; detail?: string }[];
  /** Sin precio se muestra «Precio según proyecto». */
  price?: { amount: number; currency: "EUR"; note?: string };
};

export const products: Product[] = [];

/** Ficha vacía para revisar el diseño en /productos/plantilla. No es un producto. */
export const productTemplate: Product = {
  slug: "plantilla",
  name: "[Nombre del producto]",
  reference: "[Referencia]",
  category: "senalizacion-de-emergencia",
  description: "[Descripción: qué es, para qué sirve y en qué espacios se utiliza.]",
  images: [],
  features: [
    { label: "[Característica]", value: "[Valor]" },
    { label: "[Característica]", value: "[Valor]" },
    { label: "[Característica]", value: "[Valor]" },
  ],
  materials: ["[Material]", "[Acabado]"],
  dimensions: [
    { label: "[Formato A]", value: "[ancho × alto]" },
    { label: "[Formato B]", value: "[ancho × alto]" },
  ],
  documents: [
    { title: "[Ficha técnica]", kind: "ficha-tecnica", href: null },
    { title: "[Certificado]", kind: "certificado", href: null },
  ],
  certifications: [{ name: "[Certificación, si la hay]" }],
};

export const getProduct = (slug: string) =>
  slug === productTemplate.slug ? productTemplate : products.find((p) => p.slug === slug);
export const getProductsByCategory = (category: string) => products.filter((p) => p.category === category);
