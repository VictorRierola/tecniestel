import { deliverLead } from "@/lib/leads/deliver";
import { parseLead, validateLead } from "@/lib/leads/schema";

const MAX_BYTES = 20_000;

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > MAX_BYTES) return Response.json({ status: "invalid" }, { status: 413 });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ status: "invalid" }, { status: 400 });
  }

  // Campo trampa: las personas no lo ven; si llega relleno, es un robot.
  if (typeof body === "object" && body && "website" in body && body.website) {
    return Response.json({ status: "invalid" }, { status: 400 });
  }

  const lead = parseLead(body);
  const errors = validateLead(lead);
  if (Object.keys(errors).length) return Response.json({ status: "invalid", errors }, { status: 422 });

  const result = await deliverLead(lead);
  const status = { delivered: 200, not_configured: 503, failed: 502 }[result];
  return Response.json({ status: result }, { status });
}
