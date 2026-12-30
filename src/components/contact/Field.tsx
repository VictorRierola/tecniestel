import type { ReactNode } from "react";

type Props = { id: string; label: string; required?: boolean; optional?: boolean; error?: string; hint?: string; className?: string; children: (a11y: { id: string; "aria-invalid"?: true; "aria-describedby"?: string; required?: boolean }) => ReactNode };

export function Field({ id, label, required, optional, error, hint, className = "", children }: Props) {
  const describedBy = [error && `${id}-error`, hint && `${id}-ayuda`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block font-medium">
        {label}{optional && <span className="font-light text-acero"> (opcional)</span>}
      </label>
      {children({ id, required, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy })}
      {hint && <p id={`${id}-ayuda`} className="mt-1.5 text-sm text-acero">{hint}</p>}
      <FieldError id={`${id}-error`} error={error} />
    </div>
  );
}

export const FieldError = ({ id, error }: { id: string; error?: string }) =>
  error ? (
    <p id={id} className="mt-1.5 flex gap-2 text-sm font-normal text-alerta">
      <svg viewBox="0 0 16 16" aria-hidden className="mt-[0.2em] size-4 shrink-0"><circle cx="8" cy="8" r="8" fill="currentColor" /><path d="M8 3.5V9M8 11v1.8" stroke="#fff" strokeWidth="1.8" /></svg>
      {error}
    </p>
  ) : null;
