"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Scene } from "@/content/images";

type Props = {
  scene: Scene;
  sizes: string;
  className?: string;
  /** Estado controlado. Si se omite, la escena se apaga al pasar el ratón o, en táctil, al llegar al centro. */
  dark?: boolean;
  eager?: boolean;
  position?: string;
  /** El apagón parpadea en lugar de fundirse. */
  flicker?: boolean;
};

export function SceneImage({ scene, sizes, className = "", dark, eager, position, flicker }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [centered, setCentered] = useState(false);

  useEffect(() => {
    if (dark !== undefined || !ref.current || !window.matchMedia("(hover: none)").matches) return;
    const io = new IntersectionObserver(([e]) => setCentered(e.isIntersecting), { rootMargin: "-42% 0px -42% 0px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [dark]);

  const style = position ? { objectPosition: position } : undefined;
  return (
    <div ref={ref} className={`escena ${className}`} data-oscuras={dark ?? centered}>
      <Image src={scene.light} alt={scene.alt} fill sizes={sizes} style={style} className="object-cover" placeholder="blur" loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} />
      <Image src={scene.dark} alt="" fill sizes={sizes} style={style} className={`oscuridad object-cover ${flicker && dark ? "parpadeo" : ""}`} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "low" : undefined} />
    </div>
  );
}
