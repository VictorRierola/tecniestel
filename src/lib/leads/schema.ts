import { sectors } from "@/content/sectors";
import { solutions } from "@/content/solutions";

export const clientTypes = [
  { value: "empresa", label: "Empresa" },
  { value: "profesional", label: "Profesional" },
  { value: "particular", label: "Particular" },
] as const;

export const installationOptions = [
  ...sectors.map((s) => ({ value: s.id, label: s.name })),
  { value: "vivienda", label: "Vivienda particular" },
  { value: "otro", label: "Otro tipo de espacio" },
];

export const solutionOptions = [
  ...solutions.map((s) => ({ value: s.slug, label: s.title })),
  { value: "por-definir", label: "Todavía no lo sé" },
];

export type Lead = {
  clientType: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  installation: string;
  solution: string;
  message: string;
  hasDocuments: boolean;
  privacy: boolean;
};
export type LeadErrors = Partial<Record<keyof Lead, string>>;

export const emptyLead: Lead = {
  clientType: "empresa", name: "", company: "", email: "", phone: "",
  installation: "", solution: "", message: "", hasDocuments: false, privacy: false,
};

const has = (options: readonly { value: string }[], v: string) => options.some((o) => o.value === v);

/** La misma validación se usa en el navegador y en el servidor. */
export function validateLead(l: Lead): LeadErrors {
  const e: LeadErrors = {};
  if (!has(clientTypes, l.clientType)) e.clientType = "Elige un tipo de cliente.";
  if (l.name.trim().length < 3) e.name = "Escribe tu nombre y apellidos.";
  else if (l.name.length > 120) e.name = "El nombre no puede superar los 120 caracteres.";
  if (l.clientType === "empresa" && !l.company.trim()) e.company = "Escribe el nombre de la empresa.";
  else if (l.company.length > 160) e.company = "El nombre no puede superar los 160 caracteres.";
  if (!l.email.trim()) e.email = "Escribe un correo para poder responderte.";
  else if (l.email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(l.email.trim())) e.email = "Revisa el correo. Ejemplo: nombre@empresa.com";
  if (l.phone.trim() && !/^\+?[\d\s().-]{9,20}$/.test(l.phone.trim())) e.phone = "Revisa el teléfono: debe tener al menos 9 cifras.";
  if (!has(installationOptions, l.installation)) e.installation = "Elige el tipo de instalación.";
  if (!has(solutionOptions, l.solution)) e.solution = "Elige una solución o «Todavía no lo sé».";
  if (l.message.trim().length < 20) e.message = "Describe el proyecto con al menos 20 caracteres.";
  else if (l.message.length > 3000) e.message = "La descripción no puede superar los 3000 caracteres.";
  if (!l.privacy) e.privacy = "Acepta la política de privacidad para continuar.";
  return e;
}

/** Convierte datos desconocidos en un Lead; descarta campos y tipos inesperados. */
export function parseLead(input: unknown): Lead {
  const d = (typeof input === "object" && input ? input : {}) as Record<string, unknown>;
  const s = (k: string) => (typeof d[k] === "string" ? (d[k] as string).trim() : "");
  return {
    clientType: s("clientType"), name: s("name"), company: s("company"), email: s("email"), phone: s("phone"),
    installation: s("installation"), solution: s("solution"), message: s("message"),
    hasDocuments: d.hasDocuments === true, privacy: d.privacy === true,
  };
}

const label = (o: readonly { value: string; label: string }[], v: string) => o.find((x) => x.value === v)?.label ?? v;

export function leadToText(l: Lead): string {
  const lines: (string | null)[] = [
    "Solicitud de presupuesto para Tecniestel", "",
    `Tipo de cliente: ${label(clientTypes, l.clientType)}`,
    `Nombre: ${l.name}`,
    !l.company ? null : `Empresa: ${l.company}`,
    `Correo: ${l.email}`,
    !l.phone ? null : `Teléfono: ${l.phone}`,
    `Instalación: ${label(installationOptions, l.installation)}`,
    `Solución: ${label(solutionOptions, l.solution)}`,
    `Planos o documentación: ${l.hasDocuments ? "sí, quiere aportarlos" : "no"}`,
    "", l.message,
  ];
  return lines.filter((x) => x !== null).join("\n");
}
