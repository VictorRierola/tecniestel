"use client";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { ExitSign } from "../signs/ExitSign";
import { Arrow, Runner } from "../signs/Pictograms";

const steps = [
  { title: "Analizamos las necesidades", text: "Estudiamos el espacio, sus recorridos y lo que necesitas señalizar, con tus planos si los tienes." },
  { title: "Diseñamos la solución", text: "Definimos contenidos, formatos y ubicación de cada elemento, y lo revisamos contigo." },
  { title: "Fabricamos los elementos", text: "Producimos las piezas con el material luminiscente y las medidas acordadas." },
  { title: "Entregamos la solución", text: "Recibes las piezas acordadas, adaptadas a tu espacio y listas para colocar." },
];

const panel = "relative grid aspect-[4/3] place-items-center overflow-hidden rounded-placa";

/** La misma señal, del plano a la pieza terminada. */
function Stage({ index }: { index: number }) {
  if (index === 0)
    return (
      <div aria-hidden className={`${panel} reticula bg-muro text-carbon`}>
        <svg viewBox="0 0 240 180" className="w-[84%]" fill="none" stroke="currentColor">
          <path d="M30 30H210V150H138M110 150H30Z" strokeWidth="4" /><path d="M30 84H86M114 84H156M184 84H210M100 30V84" strokeWidth="2" />
          <path d="M30 14H210M30 9V19M210 9V19M226 30V150M221 30H231M221 150H231" strokeWidth="1.2" opacity=".6" />
          <circle cx="66" cy="58" r="7" className="fill-senal stroke-none" /><circle cx="124" cy="150" r="15" className="stroke-senal" strokeWidth="2.5" strokeDasharray="5 4" />
        </svg>
      </div>
    );
  if (index === 1)
    return (
      <div aria-hidden className={`${panel} reticula bg-white text-carbon ring-1 ring-hormigon ring-inset`}>
        <div className="relative grid aspect-[2/1] w-[66%] grid-cols-2 items-center border-2 border-dashed border-carbon p-[3%]">
          <span className="grid h-full place-items-center border-[1.5px] border-carbon"><Runner className="h-[80%] opacity-35" /></span>
          <Arrow className="mx-auto w-[70%] opacity-35" direction="derecha" />
          <svg className="absolute inset-x-0 -bottom-7 h-4 w-full overflow-visible" stroke="currentColor" strokeWidth="1.3"><path d="M0 3V13" /><line x1="0" x2="100%" y1="8" y2="8" /><line x1="100%" x2="100%" y1="3" y2="13" /></svg>
          <svg className="absolute inset-y-0 -left-7 h-full w-4 overflow-visible" stroke="currentColor" strokeWidth="1.3"><path d="M3 0H13" /><line x1="8" x2="8" y1="0" y2="100%" /><line x1="3" x2="13" y1="100%" y2="100%" /></svg>
        </div>
      </div>
    );
  if (index === 2)
    return (
      <div aria-hidden className={`${panel} bg-marfil`}>
        <div className="relative w-[66%]">
          <span className="absolute inset-0 translate-x-4 translate-y-4 rounded-[3px] bg-carbon/15" />
          <span className="absolute inset-0 translate-x-2 translate-y-2 rounded-[3px] bg-white" />
          <ExitSign className="relative" />
        </div>
      </div>
    );
  return (
    <div aria-hidden className={`${panel} bg-noche`}>
      <ExitSign dark className="w-[66%] shadow-[0_0_60px_rgb(125_255_166/0.35)] ring-1 ring-fosforo" />
    </div>
  );
}

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const progress = reduced ? 1 : smooth;

  return (
    <section id="proceso" className="seccion bg-white pt-0!">
      <div className="contenedor">
        <h2 className="max-w-3xl text-seccion">Del plano a la pieza terminada.</h2>
        <ol ref={ref} className="relative mt-14 grid gap-x-5 gap-y-12 pl-9 lg:grid-cols-4 lg:pt-10 lg:pl-0">
          {/* Línea guía: vertical en móvil, horizontal en escritorio */}
          <li aria-hidden role="presentation" className="absolute inset-y-0 left-1 w-1 bg-muro lg:inset-x-0 lg:inset-y-auto lg:top-2 lg:h-1 lg:w-full">
            <motion.span style={{ scaleY: progress }} className="absolute inset-0 origin-top bg-senal lg:hidden" />
            <motion.span style={{ scaleX: progress }} className="absolute inset-0 hidden origin-left bg-senal lg:block" />
          </li>
          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <span aria-hidden className="absolute top-1 -left-[2.35rem] size-4 rounded-full border-4 border-senal bg-white lg:-top-[2.35rem] lg:left-0" />
              <Stage index={i} />
              <h3 className="mt-5 text-apartado">{i + 1}. {s.title}</h3>
              <p className="mt-2 text-acero">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
