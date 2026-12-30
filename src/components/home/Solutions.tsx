import Link from "next/link";
import { solutions } from "@/content/solutions";
import { SceneImage } from "../ui/SceneImage";

// Ritmo de la composición en escritorio (12 columnas)
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-8", "lg:col-span-4"];

export function Solutions() {
  return (
    <section id="soluciones" className="seccion bg-muro">
      <div className="contenedor">
        <div className="max-w-3xl">
          <h2 className="text-seccion">Una solución para cada punto del recorrido.</h2>
          <p className="mt-5 max-w-[36rem] text-guia text-acero">
            <span className="hidden [@media(hover:hover)]:inline">Pasa por encima de cada imagen para apagar la luz y ver qué permanece.</span>
            <span className="[@media(hover:hover)]:hidden">Desplázate: cada imagen se apaga al llegar al centro de la pantalla.</span>
          </p>
        </div>
        <ul className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-12">
          {solutions.map((s, i) => (
            <li key={s.slug} className={`aparece ${spans[i]}`}>
              <Link href={`/soluciones/${s.slug}`} className="apaga-al-pasar group block">
                <SceneImage scene={s.scene} sizes="(min-width: 1024px) 58vw, (min-width: 640px) 48vw, 92vw" className="aspect-4/3 rounded-placa transition-shadow duration-500 group-hover:shadow-[0_22px_60px_-18px_rgb(0_112_74/0.55)] lg:aspect-auto lg:h-[27rem]" />
                <h3 className="mt-5 text-apartado">{s.title}</h3>
                <p className="mt-1.5 max-w-[46ch] text-acero">{s.summary}</p>
                <span className="enlace mt-3 inline-block font-medium text-senal">Conocer la solución</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
