"use client";

import { useEffect, useState } from "react";

const LABELS = {
  idle: "Copiar",
  copied: "Copiado",
  error: "No se pudo",
};

export default function CopyButton({ value }: { value: string }) {
  const [status, setStatus] = useState<keyof typeof LABELS>("idle");

  // El aviso vuelve a "Copiar" después de un momento
  useEffect(() => {
    if (status === "idle") return;
    const timeout = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timeout);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copiar ${value}`}
      className="liquid-glass flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full px-2.5 text-sm font-semibold text-ink transition hover:bg-white/10 sm:px-4"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4"
      >
        {status === "copied" ? (
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        ) : (
          <>
            <rect x="9" y="9" width="11" height="11" rx="2.5" />
            <path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15" />
          </>
        )}
      </svg>
      {/* En móvil solo se ve el icono, pero el aviso se sigue anunciando */}
      <span aria-live="polite" className="sr-only sm:not-sr-only">
        {LABELS[status]}
      </span>
    </button>
  );
}
