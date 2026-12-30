import type { StaticImageData } from "next/image";
import emergenciaLuz from "@/assets/emergencia-luz.jpg";
import emergenciaOscuridad from "@/assets/emergencia-oscuridad.jpg";
import escaleraLuz from "@/assets/escalera-luz.jpg";
import escaleraOscuridad from "@/assets/escalera-oscuridad.jpg";
import hogarLuz from "@/assets/hogar-luz.jpg";
import hogarOscuridad from "@/assets/hogar-oscuridad.jpg";
import industriaLuz from "@/assets/industria-luz.jpg";
import industriaOscuridad from "@/assets/industria-oscuridad.jpg";
import mapaLuz from "@/assets/mapa-luz.jpg";
import mapaOscuridad from "@/assets/mapa-oscuridad.jpg";
import medidaLuz from "@/assets/medida-luz.jpg";
import medidaOscuridad from "@/assets/medida-oscuridad.jpg";
import pasilloLuz from "@/assets/pasillo-luz.jpg";
import pasilloOscuridad from "@/assets/pasillo-oscuridad.jpg";
import planoLuz from "@/assets/plano-luz.jpg";
import planoOscuridad from "@/assets/plano-oscuridad.jpg";

/** Un mismo encuadre con luz y a oscuras. Imágenes conceptuales (carpeta /render). */
export type Scene = { light: StaticImageData; dark: StaticImageData; alt: string };

export const scenes = {
  pasillo: { light: pasilloLuz, dark: pasilloOscuridad, alt: "Pasillo industrial con señales de salida, bandas guía y puerta de evacuación" },
  escalera: { light: escaleraLuz, dark: escaleraOscuridad, alt: "Escalera de edificio con peldaños, pasamanos y salida señalizados" },
  plano: { light: planoLuz, dark: planoOscuridad, alt: "Plano de evacuación enmarcado junto a una puerta" },
  mapa: { light: mapaLuz, dark: mapaOscuridad, alt: "Mapa de un edificio por plantas en la pared de un vestíbulo" },
  emergencia: { light: emergenciaLuz, dark: emergenciaOscuridad, alt: "Señal de salida suspendida del techo de un pasillo" },
  industria: { light: industriaLuz, dark: industriaOscuridad, alt: "Pasillo de almacén con estanterías, líneas de suelo y señal de calle" },
  medida: { light: medidaLuz, dark: medidaOscuridad, alt: "Placas de señalización de distintos formatos sobre una mesa de taller" },
  hogar: { light: hogarLuz, dark: hogarOscuridad, alt: "Dormitorio con una luna y una constelación decorativas en la pared" },
} satisfies Record<string, Scene>;
