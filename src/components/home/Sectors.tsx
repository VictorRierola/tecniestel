import { sectors } from "@/content/sectors";
import { QuoteLink } from "../ui/QuoteLink";
import { SectorPlan } from "./SectorPlan";

export function Sectors() {
  return (
    <section id="aplicaciones" className="seccion bg-white">
      <div className="contenedor">
        <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.25fr_1fr]">
          <h2 className="text-seccion">Cada edificio se evacua de una manera.</h2>
          <p className="max-w-[32rem] text-guia text-acero">La distribución, las personas y el uso del espacio cambian lo que hay que señalizar. Elige el tuyo y lo indicamos en tu solicitud.</p>
        </div>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {sectors.map((s) => (
            <li key={s.id} className="aparece">
              <QuoteLink prefill={{ installation: s.id }} className="sector group grid h-full grid-cols-[6.5rem_1fr] content-start gap-x-5 rounded-placa bg-muro p-4 sm:flex sm:flex-col sm:p-6 transition-colors duration-500 hover:bg-noche hover:text-white">
                <div className="row-span-3 self-center"><SectorPlan plan={s.plan} id={s.id} /></div>
                <h3 className="text-lg leading-tight sm:mt-6 sm:text-xl">{s.name}</h3>
                <p className="mt-1 mb-2 text-[0.97rem] leading-snug text-acero sm:mb-5 sm:leading-relaxed transition-colors duration-500 group-hover:text-hormigon">{s.need}</p>
                <span className="enlace mt-auto self-start font-medium text-senal transition-colors duration-500 group-hover:text-fosforo">Consultar<span className="max-sm:sr-only"> para este espacio</span></span>
              </QuoteLink>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-acero">Plantas esquemáticas a título ilustrativo.</p>
      </div>
    </section>
  );
}
