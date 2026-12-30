"use client";
import { useSyncExternalStore } from "react";
import { emptyLead, type Lead } from "./schema";

/**
 * Estado de la solicitud. Vive fuera del formulario para que cualquier botón
 * de la web (una solución, un sector, el diseñador de señales) lo rellene.
 */
let lead: Lead = emptyLead;
const listeners = new Set<() => void>();

export function updateLead(patch: Partial<Lead>) {
  lead = { ...lead, ...patch };
  listeners.forEach((l) => l());
}

/** Rellena desde un botón de la web sin borrar lo que la persona ya haya escrito. */
let lastPrefill = "";
export function prefillLead({ message, ...rest }: Partial<Lead>) {
  if (!message) return updateLead(rest);
  const written = (lastPrefill ? lead.message.replace(lastPrefill, "") : lead.message).trim();
  lastPrefill = message;
  updateLead({ ...rest, message: written ? `${written}\n\n${message}` : message });
}
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
export const useLead = () => useSyncExternalStore(subscribe, () => lead, () => emptyLead);
