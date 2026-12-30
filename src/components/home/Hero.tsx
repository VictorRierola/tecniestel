"use client";
import { useEffect, useRef, useState } from "react";
import { scenes } from "@/content/images";
import { setHeroDark, useHeroDark } from "@/lib/hero-light";
import { ButtonLink } from "../ui/Button";
import { LightSwitch } from "../ui/LightSwitch";
import { SceneImage } from "../ui/SceneImage";

const BLACKOUT_DELAY = 1700;

export function Hero() {
  const dark = useHeroDark();
  const [flicker, setFlicker] = useState(false);
  const touched = useRef(false);

  // La portada carga con luz y, al poco, se va: el titular en acción.
  useEffect(() => {
    const t = setTimeout(() => {
      if (touched.current) return;
      setFlicker(true);
      setHeroDark(true);
    }, BLACKOUT_DELAY);
    return () => clearTimeout(t);
  }, []);

  const toggle = (on: boolean) => {
    touched.current = true;
    setFlicker(false);
    setHeroDark(!on);
  };

  return (
    <section id="inicio" className={`relative isolate flex min-h-[max(100svh,42rem)] items-end overflow-hidden transition-colors duration-500 lg:items-center ${dark ? "a-oscuras bg-noche text-white" : "bg-muro text-carbon"}`}>
      <SceneImage scene={scenes.pasillo} sizes="(max-aspect-ratio: 16/9) 180vh, 100vw" dark={dark} flicker={flicker} eager position="64% 50%" className="absolute! inset-x-0 top-0 -z-20 h-[44%] lg:h-full" />
      {/* Velos de legibilidad: vertical en móvil, horizontal en escritorio */}
      <div aria-hidden className={`absolute inset-0 -z-10 bg-linear-to-t from-muro from-64% to-transparent to-83% lg:from-0% lg:to-transparent transition-opacity duration-500 lg:bg-linear-to-r lg:via-muro/72 lg:via-34% lg:to-62% ${dark ? "opacity-0" : ""}`} />
      <div aria-hidden className={`absolute inset-0 -z-10 bg-linear-to-t from-noche from-64% to-transparent to-83% lg:from-0% lg:to-transparent transition-opacity duration-500 lg:bg-linear-to-r lg:via-noche/45 lg:via-34% lg:to-62% ${dark ? "" : "opacity-0"}`} />

      <div className="contenedor flex flex-col gap-9 pt-54 pb-10 lg:pt-32 lg:pb-24">
        <div className="max-w-[46rem]">
          <h1 className="text-titular">Cuando la luz desaparece, la seguridad permanece.</h1>
          <p className="mt-6 max-w-[34rem] text-guia lg:mt-8">
            Soluciones luminiscentes para señalizar, orientar y proteger espacios. Diseñamos y fabricamos señalización fotoluminiscente adaptada a las necesidades de cada instalación.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/#contacto">Solicitar presupuesto</ButtonLink>
            <ButtonLink href="/#soluciones" variant={dark ? "contornoClaro" : "contorno"}>Descubrir soluciones</ButtonLink>
          </div>
        </div>
        <div className="flex items-center gap-4 lg:absolute lg:right-[max(3.5vw,calc(50vw-44rem))] lg:bottom-10 lg:flex-row-reverse lg:text-right">
          <LightSwitch on={!dark} onChange={toggle} label="Luz del pasillo" />
          <p className={`max-w-[17ch] text-[0.95rem] leading-snug font-normal lg:rounded-placa lg:px-3 lg:py-2 ${dark ? "lg:bg-noche/70" : "lg:bg-white/85"}`}>
            {dark ? "Sin luz. Pulsa para encender el pasillo." : "Con luz. Pulsa para provocar un apagón."}
          </p>
        </div>
      </div>
    </section>
  );
}
