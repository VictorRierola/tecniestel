"use client";
import Image from "next/image";
import { useState } from "react";
import { scenes } from "@/content/images";

/** x, y en % sobre la imagen (referencias: líneas MARK de render/scenes.py). */
const points = [
  { id: "salida", x: 58.4, y: 38, title: "Salida", text: "La puerta y su señal quedan perfiladas: se sabe hacia dónde ir desde el primer peldaño." },
  { id: "planta", x: 52, y: 35, title: "Número de planta", text: "Saber en qué nivel se está ayuda a orientarse y a comunicar la posición." },
  { id: "peldanos", x: 46.6, y: 85.3, title: "Peldaños", text: "El borde de cada escalón marca dónde pisar, uno de los puntos delicados al bajar a oscuras." },
  { id: "pasamanos", x: 70, y: 67.5, title: "Pasamanos", text: "Una línea continua acompaña la mano y dibuja la dirección de la escalera." },
  { id: "plano", x: 17.3, y: 49, title: "Plano de evacuación", text: "Recorridos y equipos se pueden consultar sin luz ambiental." },
];
const { light, dark, alt } = scenes.escalera;

export function Compare() {
  const [split, setSplit] = useState(50); // % de la imagen con luz
  const [gliding, setGliding] = useState(false);
  const [selected, setSelected] = useState(points[0].id);
  const point = points.find((p) => p.id === selected)!;

  const go = (v: number) => { setGliding(true); setSplit(v); };
  const slide = gliding ? "0.9s cubic-bezier(0.22,0.8,0.24,1)" : "0s";
  const layer = "absolute top-0 left-1/2 h-full aspect-video min-w-full -translate-x-1/2";

  return (
    <section id="diferencia" className="a-oscuras bg-noche pt-[clamp(5rem,10vw,9.5rem)] text-white">
      <div className="contenedor flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
        <div className="max-w-3xl">
          <h2 className="text-seccion">El mismo lugar, un segundo después del apagón.</h2>
          <p className="mt-5 max-w-[36rem] text-guia text-hormigon">Arrastra el control. Lo que se pierde a un lado de la línea es lo que la señalización luminiscente conserva al otro.</p>
        </div>
        <div role="group" aria-label="Estado de la iluminación" className="flex rounded-placa border-[1.5px] border-white/30 p-1">
          {[{ v: 100, l: "Con luz" }, { v: 50, l: "Comparar" }, { v: 0, l: "Apagón" }].map(({ v, l }) => (
            <button key={v} type="button" aria-pressed={split === v} onClick={() => go(v)} className="min-h-11 rounded-[3px] px-4 font-normal transition-colors hover:text-fosforo aria-pressed:bg-white aria-pressed:text-noche">{l}</button>
          ))}
        </div>
      </div>

      <div className="relative mt-12 h-[clamp(26rem,56.25vw,92svh)] w-full overflow-hidden bg-noche select-none">
        <div className={layer}><Image src={dark} alt={`${alt}, a oscuras`} fill sizes="(max-aspect-ratio: 16/9) 160vh, 100vw" className="object-cover" /></div>
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - split}% 0 0)`, transition: `clip-path ${slide}` }}>
          <div className={layer}><Image src={light} alt={`${alt}, con luz`} fill sizes="(max-aspect-ratio: 16/9) 160vh, 100vw" className="object-cover" placeholder="blur" /></div>
        </div>

        {/* Un input nativo: funciona con ratón, dedo y flechas del teclado */}
        <input
          type="range" min={0} max={100} value={split} aria-label="Porcentaje de la escena con iluminación normal" aria-valuetext={`${split} % con luz, ${100 - split} % a oscuras`}
          onChange={(e) => { setGliding(false); setSplit(+e.target.value); }}
          className="peer absolute inset-0 z-10 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
        />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-white peer-focus-visible:[&>span]:outline-3 peer-focus-visible:[&>span]:outline-offset-3 peer-focus-visible:[&>span]:outline-fosforo" style={{ left: `${split}%`, transition: `left ${slide}` }}>
          <span className="absolute top-1/2 left-1/2 grid size-14 -translate-1/2 place-items-center rounded-full bg-white text-noche shadow-[0_4px_24px_rgb(0_0_0/0.5)]">
            <svg viewBox="0 0 28 14" className="w-7" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M8 1 2 7l6 6M20 1l6 6-6 6" /></svg>
          </span>
        </div>

        <div className={`${layer} pointer-events-none z-20`}>
          {points.map((p) => (
            <button
              key={p.id} type="button" aria-pressed={selected === p.id} aria-label={p.title}
              onClick={() => { setSelected(p.id); go(0); }}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              className="group pointer-events-auto absolute grid size-11 -translate-1/2 place-items-center"
            >
              <span className="size-5 rounded-full border-[5px] border-noche bg-white shadow-[0_0_0_2px_#fff] transition-transform duration-300 group-hover:scale-125 group-aria-pressed:scale-125 group-aria-pressed:bg-lima group-aria-pressed:shadow-[0_0_0_2px_var(--color-lima),0_0_22px_var(--color-lima)]" />
            </button>
          ))}
        </div>
      </div>

      <div className="contenedor grid gap-x-16 gap-y-6 py-10 lg:grid-cols-[auto_1fr] lg:py-14">
        <ul className="flex flex-wrap gap-2 lg:max-w-xl">
          {points.map((p) => (
            <li key={p.id}>
              <button type="button" aria-pressed={selected === p.id} onClick={() => { setSelected(p.id); go(0); }} className="min-h-11 rounded-placa border-[1.5px] border-white/25 px-4 font-normal transition-colors hover:border-fosforo aria-pressed:border-fosforo aria-pressed:text-fosforo">{p.title}</button>
            </li>
          ))}
        </ul>
        <p aria-live="polite" className="min-h-[5.5rem] max-w-[44rem] text-guia lg:min-h-0">{point.text}</p>
      </div>
    </section>
  );
}
