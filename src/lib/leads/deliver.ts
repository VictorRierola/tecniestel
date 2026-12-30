import "server-only";
import { emailConfigured, sendLeadEmail } from "./email";
import type { Lead } from "./schema";

export type DeliveryResult = "delivered" | "not_configured" | "failed";

async function sendToWebhook(url: string, lead: Lead) {
  const token = process.env.LEADS_WEBHOOK_TOKEN;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify({ ...lead, source: "web", receivedAt: new Date().toISOString() }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`El webhook respondió ${res.status}`);
}

/**
 * Entrega la solicitud por correo (SMTP) y, si está definido, también a un CRM (webhook).
 * Se da por entregada si llega al menos a un destino; cada fallo queda en el registro del servidor.
 */
export async function deliverLead(lead: Lead): Promise<DeliveryResult> {
  const webhook = process.env.LEADS_WEBHOOK_URL;
  const jobs: Promise<void>[] = [];
  if (emailConfigured()) jobs.push(sendLeadEmail(lead));
  if (webhook) jobs.push(sendToWebhook(webhook, lead));
  if (!jobs.length) return "not_configured";

  const results = await Promise.allSettled(jobs);
  // Solo el motivo: los datos personales no se escriben en el registro
  for (const r of results) if (r.status === "rejected") console.error("[solicitudes] Entrega fallida:", r.reason instanceof Error ? r.reason.message : "error desconocido");
  return results.some((r) => r.status === "fulfilled") ? "delivered" : "failed";
}
