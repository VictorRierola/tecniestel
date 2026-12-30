"use client";

/** Interruptor de pared. `on` = hay luz. */
export function LightSwitch({ on, onChange, label, className = "" }: { on: boolean; onChange: (on: boolean) => void; label: string; className?: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={`group relative h-24 w-[4.4rem] shrink-0 rounded-[7px] p-[7px] transition-all duration-500 ${on ? "bg-white shadow-[0_8px_26px_rgb(19_26_25/0.28)]" : "bg-grafito shadow-[0_0_0_1.5px_var(--color-fosforo),0_0_34px_rgb(125_255_166/0.35)]"} ${className}`}
    >
      <span
        className={`flex h-full flex-col items-center justify-between rounded-[4px] py-3 transition-all duration-300 ${on ? "bg-gradient-to-b from-[#dfe4e1] to-white shadow-[inset_0_7px_9px_-6px_rgb(19_26_25/0.45)]" : "bg-gradient-to-t from-[#0c1211] to-grafito shadow-[inset_0_-7px_9px_-6px_rgb(0_0_0/0.9)]"}`}
      >
        <span className={`h-3.5 w-[3px] rounded-full ${on ? "bg-senal" : "bg-acero"}`} />
        <span className={`size-3.5 rounded-full border-[3px] ${on ? "border-hormigon" : "border-fosforo shadow-[0_0_12px_var(--color-fosforo)]"}`} />
      </span>
    </button>
  );
}
