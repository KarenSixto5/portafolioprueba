"use client";

import Image from "next/image";
import { useRef, useState } from "react";

interface ZoomableImageProps {
  src: string;
  alt: string;
  /** Miniatura que se ve en la página */
  children: React.ReactNode;
  /** Clases del botón que envuelve la miniatura */
  className?: string;
}

/** Al hacer clic muestra la imagen en grande, sin salir de la página */
export default function ZoomableImage({
  src,
  alt,
  children,
  className = "",
}: ZoomableImageProps) {
  // <dialog> ya cierra con Escape y regresa el foco a la miniatura
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    setOpen(true);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-label={`Ampliar imagen: ${alt}`}
        aria-haspopup="dialog"
        className={`cursor-zoom-in ${className}`}
      >
        {children}
      </button>

      <dialog
        ref={dialogRef}
        aria-label={alt}
        onClose={() => setOpen(false)}
        // Un clic en el fondo oscuro, fuera de la imagen, también cierra
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none cursor-zoom-out flex-col items-center justify-center bg-black/90 px-3 py-16 text-white backdrop-blur-sm open:flex sm:px-10"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Cerrar imagen"
          className="absolute top-3 right-3 flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 transition-colors hover:bg-white/25 sm:top-5 sm:right-5"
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
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        {/* La versión grande solo se descarga al abrirla */}
        {open && (
          <Image
            src={src}
            alt={alt}
            width={2000}
            height={1333}
            sizes="100vw"
            className="h-auto max-h-full min-h-0 w-auto max-w-full cursor-default rounded-xl object-contain"
          />
        )}
      </dialog>
    </>
  );
}
