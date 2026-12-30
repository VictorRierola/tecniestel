"use client";
import { useState } from "react";
import type { Scene } from "@/content/images";
import { LightSwitch } from "./LightSwitch";
import { SceneImage } from "./SceneImage";

/** Escena grande con su propio interruptor. */
export function SceneViewer({ scene, className = "" }: { scene: Scene; className?: string }) {
  const [on, setOn] = useState(true);
  return (
    <div className={`relative ${className}`}>
      <SceneImage scene={scene} dark={!on} eager sizes="(min-width: 1024px) 60vw, 100vw" className="aspect-4/3 rounded-placa" />
      <LightSwitch on={on} onChange={setOn} label="Luz de la escena" className="absolute! right-5 bottom-5" />
    </div>
  );
}
