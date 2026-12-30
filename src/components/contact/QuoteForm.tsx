"use client";
import Link from "next/link";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { clientTypes, emptyLead, installationOptions, leadToText, solutionOptions, validateLead, type Lead, type LeadErrors } from "@/lib/leads/schema";
import { updateLead, useLead } from "@/lib/leads/store";
import { Button } from "../ui/Button";
import { Field, FieldError } from "./Field";

type Status = "idle" | "sending" | "delivered" | "not_configured" | "failed";
const order: (keyof Lead)[] = ["clientType", "name", "company", "email", "phone", "installation", "solution", "message", "privacy"];

export function QuoteForm() {
  const lead = useLead();
  const [errors, setErrors] = useState<LeadErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const notice = useRef<HTMLDivElement>(null);

  const set = <K extends keyof Lead>(key: K, value: Lead[K]) => {
    const next = { ...lead, [key]: value };
    updateLead({ [key]: value });
    // Un error visible se retira en cuanto el dato es válido; no aparecen nuevos al escribir
    setErrors((prev) => (Object.keys(prev).length ? Object.fromEntries(Object.entries(validateLead(next)).filter(([k]) => k in prev)) : prev));
    if (status !== "sending") setStatus("idle");
  };
  const check = (key: keyof Lead) => {
    if (!lead[key]) return; // Los campos vacíos se revisan al enviar
    const error = validateLead(lead)[key];
    setErrors((prev) => ({ ...prev, [key]: error }));
  };
  const text = (key: "name" | "company" | "email" | "phone" | "message" | "installation" | "solution") => ({
    name: key,
    value: lead[key],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => set(key, e.target.value),
    onBlur: () => check(key),
  });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const found = validateLead(lead);
    setErrors(found);
    const first = order.find((k) => found[k]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    if (process.env.NEXT_PUBLIC_DEMO === "true") {
      // La demostración estática no tiene servidor: se dice claramente y no se simula el envío
      setStatus("not_configured");
      requestAnimationFrame(() => notice.current?.focus());
      return;
    }
    setStatus("sending");
    setCopied(false);
    let result: Status = "failed";
    try {
      const website = new FormData(form.current!).get("website");
      const res = await fetch("/api/contacto", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...lead, website }) });
      const data: { status?: string; errors?: LeadErrors } = await res.json();
      if (data.errors) setErrors(data.errors);
      if (data.status === "delivered" || data.status === "not_configured") result = data.status;
    } catch { /* sin conexión: se queda en «failed» */ }
    setStatus(result);
    if (result === "delivered") updateLead(emptyLead);
    requestAnimationFrame(() => notice.current?.focus());
  };

  const copy = async () => {
    try { await navigator.clipboard.writeText(leadToText(lead)); setCopied(true); } catch { setCopied(false); }
  };
  const download = () => {
    const url = URL.createObjectURL(new Blob([leadToText(lead)], { type: "text/plain;charset=utf-8" }));
    Object.assign(document.createElement("a"), { href: url, download: "solicitud-tecniestel.txt" }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  if (status === "delivered")
    return (
      <div ref={notice} tabIndex={-1} role="status" className="grid min-h-[28rem] content-center rounded-placa bg-white p-8 text-carbon outline-none sm:p-12">
        <h3 className="text-seccion">Solicitud enviada.</h3>
        <p className="mt-4 max-w-md text-guia text-acero">Hemos recibido los datos de tu proyecto. Te responderemos al correo que nos has indicado.</p>
        <Button variant="contorno" className="mt-8 justify-self-start" onClick={() => setStatus("idle")}>Enviar otra solicitud</Button>
      </div>
    );

  const isCompany = lead.clientType === "empresa";
  return (
    <form ref={form} noValidate onSubmit={submit} aria-labelledby="titulo-contacto" className="rounded-placa bg-white p-6 text-carbon sm:p-10">
      <fieldset>
        <legend className="mb-2 font-medium">Escribes como</legend>
        <div className="grid grid-cols-3 gap-1 rounded-placa bg-muro p-1">
          {clientTypes.map((c) => (
            <label key={c.value} className="grid min-h-12 place-items-center rounded-[3px] px-2 text-center font-normal transition-colors hover:bg-white has-checked:bg-carbon has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-senal">
              <input type="radio" name="clientType" value={c.value} checked={lead.clientType === c.value} onChange={() => set("clientType", c.value)} className="sr-only" />
              {c.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-x-5 gap-y-5 sm:grid-cols-2">
        <Field id="name" label="Nombre y apellidos" required error={errors.name}>
          {(a) => <input {...a} {...text("name")} className="campo" autoComplete="name" maxLength={120} />}
        </Field>
        <Field id="company" label="Empresa" required={isCompany} optional={!isCompany} error={errors.company}>
          {(a) => <input {...a} {...text("company")} className="campo" autoComplete="organization" maxLength={160} />}
        </Field>
        <Field id="email" label="Correo electrónico" required error={errors.email}>
          {(a) => <input {...a} {...text("email")} className="campo" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} maxLength={200} />}
        </Field>
        <Field id="phone" label="Teléfono" optional error={errors.phone}>
          {(a) => <input {...a} {...text("phone")} className="campo" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} />}
        </Field>
        <Field id="installation" label="Tipo de instalación" required error={errors.installation}>
          {(a) => <select {...a} {...text("installation")} className="campo"><option value="">Elige una opción</option>{installationOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>}
        </Field>
        <Field id="solution" label="Solución que necesitas" required error={errors.solution}>
          {(a) => <select {...a} {...text("solution")} className="campo"><option value="">Elige una opción</option>{solutionOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>}
        </Field>
        <Field id="message" label="Descripción del proyecto" required error={errors.message} hint="Superficie aproximada, número de plantas, qué quieres señalizar y para cuándo." className="sm:col-span-2">
          {(a) => <textarea {...a} {...text("message")} className="campo min-h-36 resize-y" rows={5} maxLength={3000} />}
        </Field>
      </div>

      <label className="mt-5 flex items-start gap-3 rounded-placa bg-muro p-4 transition-colors has-checked:bg-marfil">
        <input type="checkbox" name="hasDocuments" checked={lead.hasDocuments} onChange={(e) => set("hasDocuments", e.target.checked)} className="mt-1 size-5 shrink-0 accent-senal" />
        <span><span className="font-medium">Tengo planos o documentación</span><span className="block text-[0.95rem] text-acero">Márcalo y te indicaremos cómo hacérnoslos llegar al responderte.</span></span>
      </label>

      <div className="mt-5">
        <label className="flex items-start gap-3">
          <input type="checkbox" name="privacy" required checked={lead.privacy} aria-invalid={errors.privacy ? true : undefined} aria-describedby={errors.privacy ? "privacy-error" : undefined} onChange={(e) => set("privacy", e.target.checked)} className="mt-1 size-5 shrink-0 accent-senal" />
          <span>He leído y acepto la <Link href="/privacidad" target="_blank" className="enlace font-normal text-senal">política de privacidad<span className="sr-only"> (se abre en otra pestaña)</span></Link>.</span>
        </label>
        <FieldError id="privacy-error" error={errors.privacy} />
      </div>

      {/* Campo trampa para robots */}
      <div aria-hidden className="absolute -left-[9999px]"><input name="website" tabIndex={-1} autoComplete="off" /></div>

      <Button type="submit" disabled={status === "sending"} className="mt-7 w-full disabled:cursor-wait disabled:opacity-70">
        {status === "sending" ? "Enviando la solicitud…" : "Solicitar presupuesto"}
      </Button>
      <p aria-live="polite" className="sr-only">{Object.values(errors).filter(Boolean).length > 0 && `Hay ${Object.values(errors).filter(Boolean).length} campos por revisar.`}</p>

      <div ref={notice} tabIndex={-1} role="alert" className="outline-none">
        {(status === "not_configured" || status === "failed") && (
          <div className="mt-6 rounded-placa border-2 border-carbon p-5">
            <h3 className="text-xl">Tu solicitud no se ha enviado</h3>
            <p className="mt-2">
              {status === "not_configured"
                ? "Los datos son correctos, pero este formulario todavía no está conectado a ningún correo. Guarda una copia para no perder lo que has escrito."
                : "No hemos podido entregarla. Revisa tu conexión y vuelve a intentarlo, o guarda una copia de lo que has escrito."}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button variant="contorno" onClick={copy}>{copied ? "Solicitud copiada" : "Copiar solicitud"}</Button>
              <Button variant="contorno" onClick={download}>Descargar como texto</Button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
