"use client";
import { useState } from "react";
import { Button } from "../ui/Button";
import { TorchCanvas } from "./TorchCanvas";

const phases = [
  { title: "Absorbe", text: "La luz natural o artificial del espacio carga el material." },
  { title: "Conserva", text: "La energía queda retenida en los pigmentos de la señal." },
  { title: "Emite", text: "Al faltar la luz, la devuelve poco a poco en forma de brillo." },
];
const advantages = [
  { title: "Visible sin alimentación eléctrica", text: "La señal emite por sí misma la luz que ha recibido antes. No depende de cables ni baterías." },
  { title: "Orientación en una emergencia", text: "Salidas, recorridos y obstáculos siguen siendo reconocibles cuando falla la iluminación." },
  { title: "Adaptable a cada espacio", text: "Placas, planos, bandas y carteles con el formato y el contenido que pide cada instalación." },
];

export function Technology() {
  const [flash, setFlash] = useState(0);
  return (
    <section id="como-funciona" className="seccion bg-white">
      <div className="contenedor">
        <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.25fr_1fr]">
          <h2 className="text-seccion">Seguridad visible, incluso en la oscuridad.</h2>
          <p className="max-w-[32rem] text-guia text-acero">Los materiales fotoluminiscentes guardan la luz del entorno y la devuelven cuando se apaga. Compruébalo: pasa la linterna por la señal.</p>
        </div>

        <figure className="a-oscuras mt-12 grid overflow-hidden rounded-placa bg-noche text-white lg:grid-cols-[1.7fr_1fr]">
          <div className="grid place-items-center px-5 py-10 sm:p-14">
            <TorchCanvas flash={flash} className="w-full max-w-3xl cursor-crosshair rounded-[4px] drop-shadow-[0_0_26px_rgb(125_255_166/0.22)]" />
          </div>
          <figcaption className="flex flex-col justify-between gap-8 border-t border-white/12 p-7 sm:p-10 lg:border-t-0 lg:border-l">
            <ol className="space-y-6">
              {phases.map((p, i) => (
                <li key={p.title} className="grid grid-cols-[2.6rem_1fr] gap-4">
                  <svg viewBox="0 0 40 40" aria-hidden className="w-10 text-fosforo" fill="none" stroke="currentColor" strokeWidth="2.4">
                    <rect x="9" y="19" width="22" height="13" rx="1.5" fill={i ? "currentColor" : "none"} fillOpacity={i === 1 ? 0.35 : 1} />
                    {i === 0 && <path d="M12 3v11m-4-4 4 4 4-4M28 3v11m-4-4 4 4 4-4" />}
                    {i === 2 && <path d="M20 14V4M10 14 5 6M30 14l5-8" />}
                  </svg>
                  <div>
                    <h3 className="text-xl">{p.title}</h3>
                    <p className="mt-0.5 text-hormigon">{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div>
              <Button variant="contornoClaro" onClick={() => setFlash((n) => n + 1)}>Iluminar toda la señal</Button>
              <p className="mt-4 text-sm text-hormigon/80">Representación ilustrativa. El brillo y su duración dependen del material y de la luz recibida.</p>
            </div>
          </figcaption>
        </figure>

        <ul className="aparece mt-16 grid gap-x-12 gap-y-8 md:grid-cols-3">
          {advantages.map((a) => (
            <li key={a.title} className="border-t-4 border-marfil pt-5">
              <h3 className="text-apartado">{a.title}</h3>
              <p className="mt-3 text-acero">{a.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
