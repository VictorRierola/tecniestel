import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/products/ProductCard";
import { buttonClass } from "@/components/ui/Button";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { SceneImage } from "@/components/ui/SceneImage";
import { SceneViewer } from "@/components/ui/SceneViewer";
import { getProductsByCategory } from "@/content/products";
import { getSolution, solutions } from "@/content/solutions";

export const dynamicParams = false;
export const generateStaticParams = () => solutions.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/soluciones/[slug]">): Promise<Metadata> {
  const solution = getSolution((await params).slug);
  return solution ? { title: solution.title, description: solution.intro, alternates: { canonical: `/soluciones/${solution.slug}` } } : {};
}

const List = ({ title, items }: { title: string; items: string[] }) => (
  <div>
    <h2 className="text-apartado">{title}</h2>
    <ul className="mt-5">{items.map((i) => <li key={i} className="border-t border-hormigon py-3.5 text-guia">{i}</li>)}</ul>
  </div>
);

export default async function SolutionPage({ params }: PageProps<"/soluciones/[slug]">) {
  const solution = getSolution((await params).slug);
  if (!solution) notFound();
  const products = getProductsByCategory(solution.slug);
  const others = solutions.filter((s) => s.slug !== solution.slug).slice(0, 3);
  const prefill = { solution: solution.slug, ...(solution.audience === "particular" && { clientType: "particular", installation: "vivienda" }) };

  return (
    <>
      <section className="bg-muro pt-32 pb-20 lg:pt-36">
        <div className="contenedor grid items-center gap-x-14 gap-y-10 lg:grid-cols-[1fr_1.35fr]">
          <div>
            <Link href="/#soluciones" className="enlace text-acero">Todas las soluciones</Link>
            <h1 className="mt-5 text-seccion">{solution.title}</h1>
            <p className="mt-6 text-guia text-acero">{solution.intro}</p>
            <QuoteLink prefill={prefill} className={buttonClass("principal", "mt-8")}>Solicitar presupuesto</QuoteLink>
          </div>
          <SceneViewer scene={solution.scene} />
        </div>
      </section>

      <section className="seccion">
        <div className="contenedor grid gap-x-20 gap-y-14 lg:grid-cols-2">
          <List title="Dónde se utiliza" items={solution.uses} />
          <List title="Qué definimos contigo" items={solution.adaptable} />
        </div>
      </section>

      <section className="bg-marfil py-20">
        <div className="contenedor">
          <h2 className="text-seccion">Productos</h2>
          {products.length ? (
            <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">{products.map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}</ul>
          ) : (
            <p className="mt-5 max-w-[40rem] text-guia">Estamos preparando el catálogo con referencias, medidas y fichas técnicas. Mientras tanto, descríbenos lo que necesitas y te propondremos una solución.</p>
          )}
        </div>
      </section>

      <section className="seccion">
        <div className="contenedor">
          <h2 className="text-seccion">Otras soluciones</h2>
          <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={`/soluciones/${s.slug}`} className="apaga-al-pasar group block">
                  <SceneImage scene={s.scene} sizes="(min-width: 640px) 32vw, 92vw" className="aspect-4/3 rounded-placa" />
                  <h3 className="enlace mt-4 text-apartado">{s.title}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
