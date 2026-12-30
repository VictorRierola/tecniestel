import type { Metadata } from "next";
import Link from "next/link";
import { Catalog } from "@/components/products/Catalog";
import { ButtonLink } from "@/components/ui/Button";
import { SceneImage } from "@/components/ui/SceneImage";
import { products } from "@/content/products";
import { solutions } from "@/content/solutions";

export const metadata: Metadata = {
  title: "Catálogo de productos",
  description: "Catálogo de señalización luminiscente de Tecniestel.",
  alternates: { canonical: "/productos" },
  ...(products.length === 0 && { robots: { index: false } }),
};

export default function ProductsPage() {
  return (
    <section className="seccion pt-36!">
      <div className="contenedor">
        <h1 className="text-seccion">Catálogo de productos</h1>
        {products.length ? (
          <div className="mt-10"><Catalog products={products} categories={solutions.map(({ slug, title }) => ({ slug, title }))} /></div>
        ) : (
          <>
            <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
              <p className="max-w-[38rem] text-guia text-acero">Estamos preparando las referencias, medidas y fichas técnicas. Estas son las categorías que incluirá; ya puedes pedir presupuesto de cualquiera de ellas.</p>
              <ButtonLink href="/#contacto">Solicitar presupuesto</ButtonLink>
            </div>
            <ul className="mt-14 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {solutions.map((s) => (
                <li key={s.slug}>
                  <Link href={`/soluciones/${s.slug}`} className="apaga-al-pasar group block">
                    <SceneImage scene={s.scene} sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 92vw" className="aspect-4/3 rounded-placa" />
                    <h2 className="mt-4 text-apartado">{s.title}</h2>
                    <p className="text-acero">Referencias en preparación</p>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
