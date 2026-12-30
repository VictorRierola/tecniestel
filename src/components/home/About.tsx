import { PhotoSlot } from "../ui/PhotoSlot";

const values = [
  { title: "Especialización", text: "Nos dedicamos a la luminiscencia aplicada a la señalización y la orientación." },
  { title: "Fabricación", text: "Diseño y producción van de la mano, desde el primer boceto hasta la pieza." },
  { title: "Personalización", text: "Contenido, formato y material se ajustan al lugar donde van a estar." },
  { title: "Seguridad", text: "Cada decisión parte de una pregunta: ¿se entenderá cuando no haya luz?" },
  { title: "Atención directa", text: "Escuchamos qué necesita cada cliente antes de proponer una solución." },
];

export function About() {
  return (
    <section id="sobre-nosotros" className="seccion bg-white">
      <div className="contenedor grid gap-x-16 gap-y-14 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="text-seccion">Fabricamos señales que se ven cuando hacen falta.</h2>
          <p className="mt-6 max-w-[34rem] text-guia text-acero">Tecniestel diseña y fabrica productos luminiscentes para señalización, orientación y seguridad. Trabajamos con empresas, técnicos y responsables de edificios que necesitan que un espacio se entienda en cualquier circunstancia.</p>
          <dl className="mt-10">
            {values.map((v) => (
              <div key={v.title} className="grid gap-x-6 gap-y-1 border-t border-hormigon py-4 sm:grid-cols-[11rem_1fr]">
                <dt className="font-semibold">{v.title}</dt>
                <dd className="text-acero">{v.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        {/* Para añadir una foto real: importa la imagen y pásala en `image` */}
        <div className="grid min-h-[30rem] grid-cols-2 grid-rows-[1.5fr_1fr] gap-4">
          <PhotoSlot label="Proceso de fabricación" className="col-span-2" />
          <PhotoSlot label="Instalaciones" />
          <PhotoSlot label="Equipo" />
        </div>
      </div>
    </section>
  );
}
