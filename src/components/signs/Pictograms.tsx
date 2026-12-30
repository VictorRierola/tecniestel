type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", viewBox: "0 0 100 100", "aria-hidden": true } as const;

export const Runner = ({ className }: P) => (
  <svg {...base} className={className} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="63" cy="15" r="8.5" fill="currentColor" stroke="none" />
    <path d="M57 31 47 54" strokeWidth="14" />
    <path d="M58 31 72 43 84 35M55 30 38 33 30 46" strokeWidth="7" />
    <path d="M48 55 65 64 62 86M46 55 37 73 17 78" strokeWidth="9.5" />
  </svg>
);

export type Direction = "derecha" | "abajo" | "izquierda" | "arriba";
const angle: Record<Direction, number> = { derecha: 0, abajo: 90, izquierda: 180, arriba: 270 };

export const Arrow = ({ className, direction = "derecha" }: P & { direction?: Direction }) => (
  <svg {...base} className={className} style={{ rotate: `${angle[direction]}deg` }}>
    <path d="M10 50H80M51 18 85 50 51 82" strokeWidth="15" />
  </svg>
);

export const Stairs = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M8 86H28V66H48V46H68V26H92" strokeWidth="11" />
  </svg>
);

export const Extinguisher = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M44 34H68V88H44ZM50 34V22H62V34M36 16H70" strokeWidth="8" strokeLinejoin="round" />
    <path d="M46 22C24 24 26 44 27 62" strokeWidth="6" />
  </svg>
);

export const Meeting = ({ className }: P) => (
  <svg {...base} className={className} strokeLinecap="round">
    <circle cx="50" cy="28" r="7" fill="currentColor" stroke="none" />
    <path d="M50 42V60M42 82 50 60 58 82M40 47H60" strokeWidth="7" />
    <path d="M8 8 26 26M92 8 74 26M8 92 26 74M92 92 74 74M28 13V28H13M72 13V28H87M28 87V72H13M72 87V72H87" strokeWidth="6" />
  </svg>
);
