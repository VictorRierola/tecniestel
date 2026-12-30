import { scenes } from "@/content/images";
import { SceneImage } from "../ui/SceneImage";
import { SignDesigner } from "./SignDesigner";

const examples = [
  { scene: scenes.plano, title: "Planos de tu edificio", text: "Dibujados a partir de la distribución real de cada planta." },
  { scene: scenes.medida, title: "Placas y carteles", text: "Con tus textos, idiomas, pictogramas y medidas." },
  { scene: scenes.escalera, title: "Recorridos completos", text: "Escaleras, puertas y pasillos tratados como un solo sistema." },
];

export function Custom() {
  return (
    <section id="a-medida" className="seccion bg-marfil">
      <div className="contenedor">
        <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.25fr_1fr]">
          <h2 className="text-seccion">Cada espacio necesita una solución.</h2>
          <p className="max-w-[32rem] text-guia">Cuando la señal estándar no encaja, la diseñamos. Haz un primer boceto aquí mismo y envíanoslo con tu solicitud.</p>
        </div>
        <div className="mt-12"><SignDesigner /></div>
        <ul className="mt-14 grid gap-x-6 gap-y-10 md:grid-cols-3">
          {examples.map((e) => (
            <li key={e.title} className="aparece apaga-al-pasar">
              <SceneImage scene={e.scene} sizes="(min-width: 768px) 32vw, 92vw" className="aspect-4/3 rounded-placa" />
              <h3 className="mt-4 text-apartado">{e.title}</h3>
              <p className="mt-1">{e.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
