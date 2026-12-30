import { site } from "@/content/site";
import { QuoteForm } from "../contact/QuoteForm";
import { Pending } from "../ui/Pending";

export function Contact() {
  const { contact } = site;
  const rows = [
    { label: "Correo", value: contact.email, href: contact.email && `mailto:${contact.email}` },
    { label: "Teléfono", value: contact.phone, href: contact.phone && `tel:${contact.phone.replace(/\s/g, "")}` },
    { label: "Dirección", value: contact.address },
    { label: "Horario", value: contact.hours },
  ];
  return (
    <section id="contacto" className="seccion a-oscuras relative overflow-clip bg-carbon text-white">
      <div className="contenedor grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.25fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="titulo-contacto" className="text-seccion">Cuéntanos qué necesitas señalizar.</h2>
          <p className="mt-6 max-w-[30rem] text-guia text-hormigon">Con el tipo de espacio y una breve descripción podemos empezar a preparar tu presupuesto. Si todavía no tienes claro qué necesitas, también es un buen punto de partida.</p>
          <dl className="mt-10 max-w-md">
            {rows.map((r) => (
              <div key={r.label} className="grid grid-cols-[7rem_1fr] border-t border-white/15 py-3.5">
                <dt className="text-hormigon">{r.label}</dt>
                <dd>{r.value ? (r.href ? <a href={r.href} className="enlace">{r.value}</a> : r.value) : <Pending>Por confirmar</Pending>}</dd>
              </div>
            ))}
          </dl>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}
