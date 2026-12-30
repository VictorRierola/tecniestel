import { site } from "@/content/site";
import { Pending } from "../ui/Pending";

export function LegalData() {
  const rows = [
    ["Titular", site.legal.companyName], ["NIF", site.legal.taxId], ["Domicilio", site.contact.address],
    ["Correo electrónico", site.contact.email], ["Datos registrales", site.legal.registry],
  ] as const;
  return <dl>{rows.map(([k, v]) => <div key={k} className="grid grid-cols-[11rem_1fr] gap-3 border-b border-hormigon py-2.5"><dt>{k}</dt><dd className="text-carbon">{v ?? <Pending>Por completar</Pending>}</dd></div>)}</dl>;
}
