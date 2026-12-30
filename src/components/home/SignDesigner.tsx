"use client";
import { motion } from "motion/react";
import { useState, type ComponentType, type ReactNode } from "react";
import { Arrow, Extinguisher, Meeting, Runner, Stairs, type Direction } from "../signs/Pictograms";
import { buttonClass } from "../ui/Button";
import { LightSwitch } from "../ui/LightSwitch";
import { QuoteLink } from "../ui/QuoteLink";

const pictograms: { id: string; label: string; Icon: ComponentType<{ className?: string }> | null }[] = [
  { id: "salida", label: "Salida", Icon: Runner },
  { id: "escaleras", label: "Escaleras", Icon: Stairs },
  { id: "extintor", label: "Extintor", Icon: Extinguisher },
  { id: "encuentro", label: "Punto de encuentro", Icon: Meeting },
  { id: "ninguno", label: "Sin pictograma", Icon: null },
];
const directions: (Direction | "ninguna")[] = ["izquierda", "arriba", "abajo", "derecha", "ninguna"];
const backgrounds = [
  { id: "verde", label: "Fondo verde", day: "bg-senal text-marfil", swatch: "bg-senal" },
  { id: "negro", label: "Fondo negro", day: "bg-carbon text-marfil", swatch: "bg-carbon" },
  { id: "luminiscente", label: "Fondo luminiscente", day: "bg-marfil text-carbon", swatch: "bg-marfil" },
];
const MAX = 22;

const Option = ({ name, value, checked, onChange, label, children }: { name: string; value: string; checked: boolean; onChange: () => void; label: string; children: ReactNode }) => (
  <label title={label} className="grid size-[3.1rem] place-items-center rounded-placa border-[1.5px] border-hormigon bg-white transition-colors hover:border-acero has-checked:border-senal has-checked:bg-marfil has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-senal">
    <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="sr-only" aria-label={label} />
    {children}
  </label>
);

export function SignDesigner() {
  const [text, setText] = useState("Sala de máquinas");
  const [picto, setPicto] = useState("escaleras");
  const [direction, setDirection] = useState<Direction | "ninguna">("derecha");
  const [bg, setBg] = useState(backgrounds[0]);
  const [on, setOn] = useState(true);

  const { Icon, label } = pictograms.find((p) => p.id === picto)!;
  const glowing = bg.id === "luminiscente";
  const plate = on ? bg.day : glowing ? "bg-fosforo text-noche shadow-[0_0_70px_rgb(125_255_166/0.4)]" : "bg-[#0a100e] text-fosforo";
  const message = [
    "Me interesa una señal a medida con este punto de partida:",
    `Texto: ${text.trim() || "sin texto"}`,
    `Pictograma: ${label.toLowerCase()}`,
    `Flecha: ${direction}`,
    `Acabado: ${bg.label.toLowerCase()}`,
    "", "Detalles del espacio: ",
  ].join("\n");

  return (
    <div className="grid overflow-hidden rounded-placa bg-white lg:grid-cols-[1.45fr_1fr]">
      <div className={`relative grid min-h-[22rem] place-items-center px-6 pt-12 pb-32 transition-colors duration-500 lg:pb-12 ${on ? "bg-hormigon" : "a-oscuras bg-noche"}`}>
        <motion.div layout transition={{ type: "spring", stiffness: 260, damping: 30 }} className={`flex max-w-full items-center gap-[clamp(0.8rem,2vw,1.8rem)] rounded-[4px] px-[clamp(1rem,2.6vw,2.2rem)] py-[clamp(1rem,2.2vw,1.8rem)] transition-[background-color,color,box-shadow] duration-500 ${on ? "shadow-[0_18px_34px_-14px_rgb(19_26_25/0.5)]" : ""} ${plate}`}>
          {Icon && <motion.span layout="position"><Icon className="size-[clamp(3rem,6.5vw,5.8rem)] shrink-0" /></motion.span>}
          {text.trim() && <motion.span layout="position" className="min-w-0 text-[clamp(1.25rem,2.7vw,2.5rem)] leading-[1.05] font-semibold tracking-tight wrap-anywhere">{text}</motion.span>}
          {direction !== "ninguna" && <motion.span layout="position"><Arrow direction={direction} className="size-[clamp(2.4rem,5vw,4.4rem)] shrink-0" /></motion.span>}
          {!Icon && !text.trim() && direction === "ninguna" && <span className="px-8 py-4 font-normal">Escribe un texto o elige un pictograma</span>}
        </motion.div>
        <div className={`absolute bottom-5 left-5 flex items-center gap-3 ${on ? "" : "text-white"}`}>
          <LightSwitch on={on} onChange={setOn} label="Luz sobre la señal" className="h-19! w-14!" />
          <span className="text-sm font-normal">{on ? "Con luz" : "A oscuras"}</span>
        </div>
      </div>

      <div className="flex flex-col gap-6 p-6 sm:p-9">
        <div>
          <label htmlFor="texto-senal" className="mb-2 block font-medium">Texto de la señal</label>
          <input id="texto-senal" className="campo" value={text} maxLength={MAX} autoComplete="off" onChange={(e) => setText(e.target.value)} aria-describedby="texto-ayuda" />
          <p id="texto-ayuda" className="mt-1.5 text-sm text-acero">Hasta {MAX} caracteres en este boceto.</p>
        </div>
        <fieldset>
          <legend className="mb-2 font-medium">Pictograma</legend>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {pictograms.map((p) => (
              <Option key={p.id} name="pictograma" value={p.id} label={p.label} checked={picto === p.id} onChange={() => setPicto(p.id)}>
                {p.Icon ? <p.Icon className="size-7" /> : <span className="h-0.5 w-5 -rotate-45 bg-acero" />}
              </Option>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 font-medium">Flecha</legend>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {directions.map((d) => (
              <Option key={d} name="flecha" value={d} label={d === "ninguna" ? "Sin flecha" : `Hacia ${d === "izquierda" || d === "derecha" ? `la ${d}` : d}`} checked={direction === d} onChange={() => setDirection(d)}>
                {d === "ninguna" ? <span className="h-0.5 w-5 -rotate-45 bg-acero" /> : <Arrow direction={d} className="size-6" />}
              </Option>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 font-medium">Acabado</legend>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {backgrounds.map((b) => (
              <Option key={b.id} name="acabado" value={b.id} label={b.label} checked={bg.id === b.id} onChange={() => setBg(b)}>
                <span className={`size-7 rounded-[3px] ring-1 ring-carbon/25 ${b.swatch}`} />
              </Option>
            ))}
          </div>
        </fieldset>
        <div className="mt-auto">
          <QuoteLink prefill={{ solution: "senalizacion-personalizada", message }} className={buttonClass("principal", "w-full")}>Solicitar esta solución a medida</QuoteLink>
          <p className="mt-3 text-sm text-acero">Es un boceto orientativo: el diseño final se define contigo.</p>
        </div>
      </div>
    </div>
  );
}
