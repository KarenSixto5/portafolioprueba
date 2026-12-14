// Debe ser de cliente: así `typeof window` también se evalúa en el navegador
"use client";

/**
 * Script que el navegador ejecuta antes de pintar la página. En el cliente se
 * marca como texto para que React no avise que no lo volverá a ejecutar.
 * Ver node_modules/next/dist/docs/01-app/02-guides/preventing-flash-before-hydration.md
 */
export default function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
