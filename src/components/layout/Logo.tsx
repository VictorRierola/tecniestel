/** Logotipo provisional: «estel» es estrella en catalán; media con luz, media en sombra. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 40 40" aria-hidden className="size-8">
        <rect width="40" height="40" rx="5" className="fill-carbon" />
        <path d="M20 6.5v22.2l-8.3 6 3.1-9.7-8.2-6h10.2Z" className="fill-fosforo" />
        <path d="M20 6.5v22.2l8.3 6-3.1-9.7 8.2-6H23.2Z" className="fill-senal" />
      </svg>
      <span className="text-[1.3rem] font-semibold tracking-[-0.045em]">tecniestel</span>
    </span>
  );
}
