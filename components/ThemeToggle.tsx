"use client";

import { useLayoutEffect } from "react";
import { applyTheme, getPreferredTheme, getTheme, saveTheme } from "@/lib/theme";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  // En desarrollo React puede borrar el atributo al remontar; se vuelve a aplicar
  useLayoutEffect(() => {
    applyTheme(getPreferredTheme());
  }, []);

  const toggle = () => {
    const next = getTheme() === "dark" ? "light" : "dark";
    saveTheme(next);
    applyTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Cambiar entre modo claro y oscuro"
      title="Cambiar entre modo claro y oscuro"
      className={`liquid-glass flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink transition hover:scale-105 ${className}`}
    >
      {/* En modo oscuro se ofrece el sol; en modo claro, la luna */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="hidden size-[18px] dark:block"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-[18px] dark:hidden"
      >
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
      </svg>
    </button>
  );
}
