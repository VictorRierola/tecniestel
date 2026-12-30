import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { buttonClass } from "@/components/ui/Button";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { getProduct, products, productTemplate } from "@/content/products";
import { getSolution } from "@/content/solutions";

export const dynamicParams = false;
export const generateStaticParams = () => [productTemplate, ...products].map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/productos/[slug]">): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  if (product === productTemplate) return { title: "Plantilla de ficha de producto", robots: { index: false, follow: false } };
  return { title: product.name, description: product.description, alternates: { canonical: `/productos/${product.slug}` } };
}

const Block = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="border-t-4 border-marfil pt-5"><h2 className="text-apartado">{title}</h2><div className="mt-4">{children}</div></section>
);
const Rows = ({ rows }: { rows: { label: string; value: string }[] }) => (
  <dl>{rows.map((r, i) => <div key={i} className="grid grid-cols-2 gap-4 border-b border-hormigon py-3"><dt className="text-acero">{r.label}</dt><dd className="font-normal">{r.value}</dd></div>)}</dl>
);
const price = (p: { amount: number; currency: string }) => new Intl.NumberFormat("es-ES", { style: "currency", currency: p.currency }).format(p.amount);

export default async function ProductPage({ params }: PageProps<"/productos/[slug]">) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const isTemplate = product === productTemplate;
  const category = getSolution(product.category);
  const [main, ...rest] = product.images;

  return (
    <article className="pt-32 pb-24">
      <div className="contenedor">
        {isTemplate && <p className="mb-8 rounded-placa border-2 border-dashed border-carbon bg-marfil p-4 font-normal">Plantilla interna: muestra cómo será la ficha de un producto. No es un producto real y no aparece en el catálogo ni en buscadores.</p>}
        <nav aria-label="Ruta" className="flex flex-wrap gap-x-5 text-acero">
          <Link href="/productos" className="enlace">Catálogo</Link>
          {category && <Link href={`/soluciones/${category.slug}`} className="enlace">{category.title}</Link>}
        </nav>
        <div className="mt-8 grid gap-x-16 gap-y-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="grid grid-cols-4 gap-3 self-start">
            {main ? <Image src={main.src} alt={main.alt} width={main.width} height={main.height} preload sizes="(min-width: 1024px) 52vw, 92vw" className="col-span-4 aspect-square rounded-placa bg-muro object-contain" /> : <PhotoSlot label="Fotografía principal" className="col-span-4 aspect-4/3" />}
            {rest.map((i) => <Image key={i.src} src={i.src} alt={i.alt} width={i.width} height={i.height} sizes="13vw" className="aspect-square rounded-placa bg-muro object-contain" />)}
          </div>
          <div>
            <p className="text-acero">Ref. {product.reference}</p>
            <h1 className="mt-1 text-seccion">{product.name}</h1>
            <p className="mt-6 text-guia text-acero">{product.description}</p>
            <p className="mt-6 text-2xl font-semibold">{product.price ? price(product.price) : "Precio según proyecto"}</p>
            {product.price?.note && <p className="text-acero">{product.price.note}</p>}
            <QuoteLink prefill={{ solution: product.category, message: `Me interesa el producto ${product.name} (ref. ${product.reference}).\nCantidad aproximada: ` }} className={buttonClass("principal", "mt-7")}>Solicitar presupuesto de este producto</QuoteLink>
          </div>
        </div>
        <div className="mt-20 grid gap-x-16 gap-y-14 lg:grid-cols-2">
          {product.features && <Block title="Características técnicas"><Rows rows={product.features} /></Block>}
          {product.dimensions && <Block title="Dimensiones"><Rows rows={product.dimensions} /></Block>}
          {product.materials && <Block title="Materiales"><ul className="flex flex-wrap gap-2">{product.materials.map((m) => <li key={m} className="rounded-placa bg-muro px-4 py-2">{m}</li>)}</ul></Block>}
          {product.certifications && <Block title="Certificaciones"><ul>{product.certifications.map((c) => <li key={c.name}><span className="font-normal">{c.name}</span>{c.detail && <span className="text-acero">, {c.detail}</span>}</li>)}</ul></Block>}
          {product.documents && (
            <Block title="Documentación">
              <ul>{product.documents.map((d) => (
                <li key={d.title} className="flex justify-between gap-4 border-b border-hormigon py-3">
                  {d.title}{d.href ? <a href={d.href} download className="enlace font-medium text-senal">Descargar</a> : <span className="text-acero">Disponible próximamente</span>}
                </li>
              ))}</ul>
            </Block>
          )}
        </div>
      </div>
    </article>
  );
}
