import "server-only";
import nodemailer from "nodemailer";
import { leadToText, type Lead } from "./schema";

const env = process.env;

/** Hay correo configurado cuando existen el servidor y la dirección de destino. */
export const emailConfigured = () => Boolean(env.SMTP_HOST && env.LEADS_EMAIL_TO);

const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();

/** Envía la solicitud. Lanza un error si el servidor de correo no la acepta. */
export async function sendLeadEmail(lead: Lead): Promise<void> {
  const port = Number(env.SMTP_PORT ?? 587);
  const local = env.SMTP_HOST === "localhost" || env.SMTP_HOST === "127.0.0.1";
  const transport = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465 && !local, // nunca enviar datos personales sin cifrar
    auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASSWORD } : undefined,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
  const info = await transport.sendMail({
    // El remitente es el buzón propio; al responder, la respuesta va al cliente
    from: { name: "Web de Tecniestel", address: env.LEADS_EMAIL_FROM || env.SMTP_USER || env.LEADS_EMAIL_TO! },
    to: env.LEADS_EMAIL_TO,
    replyTo: { name: oneLine(lead.name), address: lead.email },
    subject: `Solicitud de presupuesto: ${oneLine(lead.company || lead.name)}`,
    text: leadToText(lead),
  });
  if (!info.accepted.length) throw new Error("El servidor no aceptó ningún destinatario");
}
