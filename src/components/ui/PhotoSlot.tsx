import Image, { type StaticImageData } from "next/image";

/** Hueco para una foto real. Al pasar `image`, el marcador desaparece. */
export function PhotoSlot({ label, image, className = "" }: { label: string; image?: StaticImageData; className?: string }) {
  if (image)
    return (
      <div className={`relative overflow-hidden rounded-placa ${className}`}>
        <Image src={image} alt={label} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" placeholder="blur" />
      </div>
    );
  return (
    <div className={`reticula relative flex items-end rounded-placa bg-muro p-5 text-acero ${className}`}>
      <svg aria-hidden className="absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] opacity-50" stroke="currentColor" fill="none">
        <path d="M0 14V0H14" /><svg x="100%" overflow="visible"><path d="M-14 0H0V14" /></svg>
        <svg y="100%" overflow="visible"><path d="M0 -14V0H14" /></svg><svg x="100%" y="100%" overflow="visible"><path d="M0 -14V0H-14" /></svg>
      </svg>
      <p className="relative max-w-[24ch] text-sm leading-snug">
        <span className="block font-medium text-carbon">{label}</span>Espacio reservado para fotografía real
      </p>
    </div>
  );
}
