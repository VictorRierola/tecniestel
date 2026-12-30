/** Dato real pendiente: se ve a simple vista que hay que sustituirlo. */
export const Pending = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-block rounded-[3px] border border-dashed border-current px-1.5 text-[0.92em] opacity-75">{children}</span>
);
