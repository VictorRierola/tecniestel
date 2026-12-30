import type { ReactNode } from "react";

/** Página legal. `sections` admite texto o elementos. */
export function LegalPage({ title, sections }: { title: string; sections: { title: string; body: ReactNode }[] }) {
  return (
    <div className="pt-36 pb-24">
      <div className="contenedor">
        <h1 className="text-seccion">{title}</h1>
        <p className="mt-6 max-w-[46rem] rounded-placa border-2 border-dashed border-carbon bg-marfil p-4 font-normal">Borrador provisional. Los datos marcados con línea discontinua están pendientes y el texto debe revisarlo un profesional antes de publicar la web.</p>
        <div className="mt-12 max-w-[46rem] space-y-10">
          {sections.map((s) => <section key={s.title}><h2 className="text-apartado">{s.title}</h2><div className="mt-3 space-y-3 text-acero">{s.body}</div></section>)}
        </div>
      </div>
    </div>
  );
}
