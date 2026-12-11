"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import ThemeToggle from "./ThemeToggle";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

const navLinks = [
  { href: "/proyectos", label: "Proyectos" },
  { href: "/sobre-mi", label: "Sobre mí" },
  { href: "/skills", label: "Skills" },
  { href: "/contacto", label: "Contacto" },
];

export default function Header() {
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 10,
    () => false // en el servidor la página siempre empieza arriba
  );

  // Se guarda la página donde se abrió: al navegar a otra, el menú queda cerrado
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Se cierra con Escape o al tocar fuera del menú
  useEffect(() => {
    if (!menuOpen) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuPath(null);
      menuButtonRef.current?.focus();
    };
    const handlePointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuPath(null);
    };

    document.addEventListener("keydown", handleKey);
    document.addEventListener("pointerdown", handlePointer);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("pointerdown", handlePointer);
    };
  }, [menuOpen]);

  // También se marca en subpáginas, como /proyectos/un-caso
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50">
      {/* Barra rectangular de lado a lado; el vidrio aparece al hacer scroll o con el menú abierto */}
      <div
        className={`border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled || menuOpen
            ? "border-white/15 bg-white/[0.07] shadow-[0_8px_24px_-14px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            : "border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[68px] w-full max-w-5xl items-center justify-between px-6 sm:h-20 sm:px-8">
          <Link href="/" className="font-accent text-2xl italic text-ink sm:text-3xl">
            Karen Sixto
          </Link>

          <div className="flex items-center gap-2 md:gap-3">
            <nav className="hidden items-center gap-x-1 md:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`rounded-full border px-4 py-1.5 text-base font-semibold transition-colors ${
                    isActive(link.href)
                      ? "border-white/30 bg-white/20 text-ink"
                      : "border-transparent text-ink-soft hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <ThemeToggle />

            {/* Menú hamburguesa, solo en pantallas angostas */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuPath(menuOpen ? null : pathname)}
              aria-expanded={menuOpen}
              aria-controls="menu-movil"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              className="liquid-glass flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink md:hidden"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="size-5"
              >
                <path d={menuOpen ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Menú desplegable: panel rectangular de lado a lado, debajo de la barra */}
        {menuOpen && (
          <nav
            id="menu-movil"
            className="border-t border-white/15 bg-[#26134a]/95 md:hidden dark:bg-[#0b1026]/95"
          >
            <div className="mx-auto flex max-w-5xl flex-col px-3 py-2 sm:px-5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuPath(null)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`rounded-md px-3 py-3 text-lg font-semibold transition-colors ${
                    isActive(link.href)
                      ? "bg-white/15 text-ink"
                      : "text-ink-soft hover:bg-white/10 hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
