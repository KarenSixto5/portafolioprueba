import Image from "next/image";

// Fondos provisionales para los proyectos que todavía no tienen imagen
const PLACEHOLDER_COVERS = [
  "bg-[linear-gradient(160deg,#3d1f6e_0%,#b8446f_60%,#ff9a52_100%)]",
  "bg-[linear-gradient(160deg,#1d2759_0%,#5b3a8c_55%,#d46a8c_100%)]",
  "bg-[linear-gradient(160deg,#6a2a78_0%,#d95b6c_60%,#ffc56e_100%)]",
  "bg-[linear-gradient(160deg,#16335c_0%,#6b4a99_55%,#f28b6b_100%)]",
];

interface ProjectCoverProps {
  src?: string;
  alt: string;
  /** Posición del proyecto en el listado; elige el color del fondo provisional */
  index: number;
  sizes: string;
  placeholderLabel?: string;
}

/** Llena a su contenedor: muestra la imagen del proyecto o un fondo provisional */
export default function ProjectCover({
  src,
  alt,
  index,
  sizes,
  placeholderLabel = "Imagen próximamente",
}: ProjectCoverProps) {
  if (src) {
    return <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />;
  }

  return (
    <div
      className={`flex h-full flex-col items-center justify-center gap-2 px-2 text-center text-white/85 ${
        PLACEHOLDER_COVERS[index % PLACEHOLDER_COVERS.length]
      }`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-8"
      >
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <circle cx="9" cy="10" r="1.6" />
        <path d="m4 18 5-5 4 4 3-3 4 4" />
      </svg>
      <span className="text-sm">{placeholderLabel}</span>
    </div>
  );
}
