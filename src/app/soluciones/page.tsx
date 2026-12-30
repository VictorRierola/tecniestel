import type { Metadata } from "next";
import { Compare } from "@/components/home/Compare";
import { Solutions } from "@/components/home/Solutions";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Soluciones de señalización luminiscente",
  description: "Planos de evacuación, mapas de edificios, señalización de emergencia, industrial y a medida, fabricados en material fotoluminiscente.",
  alternates: { canonical: "/soluciones" },
};

export default function SolutionsPage() {
  return (
    <>
      <h1 className="sr-only">Soluciones de Tecniestel</h1>
      <Solutions />
      <Compare />
      <section className="bg-marfil py-20">
        <div className="contenedor flex flex-wrap items-center justify-between gap-8">
          <h2 className="max-w-2xl text-seccion">¿No sabes cuál necesitas?</h2>
          <ButtonLink href="/#contacto">Solicitar presupuesto</ButtonLink>
        </div>
      </section>
    </>
  );
}
