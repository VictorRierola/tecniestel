import { ExitSign } from "@/components/signs/ExitSign";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-muro pt-36 pb-28">
      <div className="contenedor grid items-center gap-14 lg:grid-cols-2">
        <div>
          <h1 className="text-seccion">Esta puerta no lleva a ninguna parte.</h1>
          <p className="mt-6 max-w-[30rem] text-guia text-acero">La página que buscas no existe o ha cambiado de dirección.</p>
          <ButtonLink href="/" className="mt-8">Volver al inicio</ButtonLink>
        </div>
        <ExitSign direction="izquierda" className="w-full max-w-xl" />
      </div>
    </section>
  );
}
