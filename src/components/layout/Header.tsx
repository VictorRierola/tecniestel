"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/content/site";
import { useHeroDark } from "@/lib/hero-light";
import { buttonClass } from "../ui/Button";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const heroDark = useHeroDark();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Marca en el menú la sección que ocupa el centro de la pantalla
  useEffect(() => {
    if (pathname !== "/") return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`/#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navigation.forEach(({ href }) => {
      const el = document.getElementById(href.slice(2));
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  const current = pathname === "/" ? active : pathname.startsWith("/soluciones") || pathname.startsWith("/productos") ? "/#soluciones" : "";
  const onDark = pathname === "/" && heroDark && !scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,color,box-shadow,backdrop-filter] duration-500 ${scrolled ? "bg-white/90 shadow-[0_1px_0_var(--color-hormigon)] backdrop-blur-md" : ""} ${onDark ? "a-oscuras text-white" : "text-carbon"}`}
    >
      <div className={`contenedor flex items-center justify-between gap-6 transition-[height] duration-500 ${scrolled ? "h-17" : "h-22"}`}>
        <Link href="/#inicio" aria-label="Tecniestel, ir al inicio"><Logo /></Link>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex gap-1">
            {navigation.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={current === n.href ? "true" : undefined}
                  className="relative block px-3 py-2 text-[0.95rem] font-normal after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current]:after:scale-x-100"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/#contacto" className={buttonClass("principal", "min-h-11! px-5! py-2! text-[0.95rem] max-sm:hidden")}>Solicitar presupuesto</Link>
          <button
            type="button" aria-label="Abrir menú" aria-haspopup="dialog" aria-expanded={open}
            onClick={() => { menu.current?.showModal(); setOpen(true); }}
            className="grid size-12 place-items-center lg:hidden"
          >
            <svg viewBox="0 0 26 16" className="w-6.5" stroke="currentColor" strokeWidth="2.2" aria-hidden><path d="M0 2H26M8 14H26" /></svg>
          </button>
        </div>
      </div>

      <dialog
        ref={menu} aria-label="Menú" onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && menu.current?.close()}
        className="menu-movil a-oscuras fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(24rem,88vw)] max-w-none bg-noche text-white"
      >
        <div className="flex h-full flex-col overflow-y-auto p-6">
          <div className="flex items-center justify-between">
            <Logo />
            <button type="button" autoFocus aria-label="Cerrar menú" onClick={() => menu.current?.close()} className="-mr-2 grid size-12 place-items-center">
              <svg viewBox="0 0 20 20" className="w-5" stroke="currentColor" strokeWidth="2.2" aria-hidden><path d="m2 2 16 16M18 2 2 18" /></svg>
            </button>
          </div>
          <nav aria-label="Menú móvil" className="my-10">
            <ul className="relative before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-fosforo before:shadow-[0_0_18px_var(--color-fosforo)]">
              {navigation.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} onClick={() => menu.current?.close()} className="block py-3 pl-6 text-2xl font-medium tracking-tight hover:text-fosforo">{n.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link href="/#contacto" onClick={() => menu.current?.close()} className={buttonClass("principal", "mt-auto w-full")}>Solicitar presupuesto</Link>
        </div>
      </dialog>
    </header>
  );
}
