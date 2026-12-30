import Link from "next/link";
import { legalNavigation, navigation, site } from "@/content/site";
import { solutions } from "@/content/solutions";
import { Pending } from "../ui/Pending";
import { Logo } from "./Logo";

const Column = ({ title, links }: { title: string; links: { label: string; href: string }[] }) => (
  <nav aria-label={title}>
    <h2 className="mb-4 text-base font-medium tracking-normal text-white">{title}</h2>
    <ul className="space-y-1">
      {links.map((l) => <li key={l.href}><Link href={l.href} className="inline-block py-1 transition-colors hover:text-fosforo">{l.label}</Link></li>)}
    </ul>
  </nav>
);

export function Footer() {
  const { contact, social, legal } = site;
  return (
    <footer className="a-oscuras bg-noche text-hormigon">
      <div className="contenedor grid gap-12 pt-20 pb-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.4fr_1.4fr]">
        <div className="max-w-xs">
          <Logo className="text-white" />
          <p className="mt-5 text-[0.95rem]">Diseñamos y fabricamos señalización fotoluminiscente para orientar y proteger a las personas en edificios, empresas e instalaciones.</p>
        </div>
        <Column title="Navegación" links={navigation} />
        <Column title="Soluciones" links={[...solutions.map((s) => ({ label: s.title, href: `/soluciones/${s.slug}` })), { label: "Catálogo de productos", href: "/productos" }]} />
        <div>
          <h2 className="mb-4 text-base font-medium tracking-normal text-white">Contacto</h2>
          <ul className="space-y-2.5">
            <li>{contact.email ? <a href={`mailto:${contact.email}`} className="hover:text-fosforo">{contact.email}</a> : <Pending>Correo por confirmar</Pending>}</li>
            <li>{contact.phone ? <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="hover:text-fosforo">{contact.phone}</a> : <Pending>Teléfono por confirmar</Pending>}</li>
            <li>{contact.address ?? <Pending>Dirección por confirmar</Pending>}</li>
          </ul>
          <h2 className="mt-8 mb-3 text-base font-medium tracking-normal text-white">Redes sociales</h2>
          <ul className="flex flex-wrap gap-2">
            {social.map((s) => <li key={s.name}>{s.url ? <a href={s.url} rel="noopener" className="enlace hover:text-fosforo">{s.name}</a> : <Pending>{s.name}</Pending>}</li>)}
          </ul>
        </div>
      </div>
      <div className="contenedor flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-white/12 py-7 text-sm">
        <p>© {new Date().getFullYear()} {legal.companyName ?? site.name}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">{legalNavigation.map((l) => <li key={l.href}><Link href={l.href} className="hover:text-fosforo">{l.label}</Link></li>)}</ul>
      </div>
    </footer>
  );
}
