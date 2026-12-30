import type { SectorPlan as Plan } from "@/content/sectors";

export const SectorPlan = ({ plan, id }: { plan: Plan; id: string }) => (
  <svg viewBox="0 0 240 150" aria-hidden className="planta w-full" fill="none" strokeLinejoin="round">
    <defs>
      <marker id={`fin-${id}`} viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.4" markerHeight="3.4" orient="auto-start-reverse"><path d="M0 0 10 5 0 10Z" className="fill-senal transition-colors duration-500 group-hover:fill-fosforo" /></marker>
    </defs>
    <path d={plan.detail} stroke="currentColor" strokeWidth="1.3" opacity="0.6" />
    <path d={plan.walls} stroke="currentColor" strokeWidth="3.6" />
    {plan.route.split(/(?=M)/).map((d) => (
      <path key={d} d={d} pathLength={1} markerEnd={`url(#fin-${id})`} strokeWidth="4.2" className="ruta stroke-senal transition-[stroke,filter] duration-500 group-hover:stroke-fosforo group-hover:drop-shadow-[0_0_6px_var(--color-fosforo)]" />
    ))}
    <circle cx={plan.start[0]} cy={plan.start[1]} r="5" className="fill-senal transition-colors duration-500 group-hover:fill-fosforo" />
  </svg>
);
