import { Arrow, Runner, type Direction } from "./Pictograms";

/** Señal de salida dibujada. `lit`: color de la parte luminiscente. */
export function ExitSign({ direction = "derecha", dark = false, className = "" }: { direction?: Direction; dark?: boolean; className?: string }) {
  return (
    <div
      aria-hidden
      className={`grid aspect-[2/1] grid-cols-2 items-center gap-[4%] rounded-[3px] p-[4.5%] transition-colors duration-500 ${dark ? "bg-noche text-fosforo" : "bg-senal text-marfil"} ${className}`}
    >
      <span className={`grid h-full place-items-center ${dark ? "bg-fosforo text-noche" : "bg-marfil text-senal"} transition-colors duration-500`}>
        <Runner className={`h-[86%] ${direction === "izquierda" ? "-scale-x-100" : ""}`} />
      </span>
      <Arrow direction={direction} className="mx-auto w-[78%]" />
    </div>
  );
}
