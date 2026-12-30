"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { prefillLead } from "@/lib/leads/store";
import type { Lead } from "@/lib/leads/schema";

/** Lleva al formulario con los datos ya elegidos. */
export function QuoteLink({ prefill, className, children }: { prefill?: Partial<Lead>; className?: string; children: ReactNode }) {
  return (
    <Link href="/#contacto" className={className} onClick={() => prefill && prefillLead(prefill)}>
      {children}
    </Link>
  );
}
