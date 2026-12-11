import GalaxyBackground from "./GalaxyBackground";

function Cloud({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 200 80"
      fill="currentColor"
      className={`absolute h-auto animate-drift motion-reduce:animate-none dark:hidden ${className}`}
    >
      <ellipse cx="100" cy="56" rx="92" ry="22" />
      <circle cx="70" cy="46" r="28" />
      <circle cx="112" cy="36" r="34" />
      <circle cx="146" cy="52" r="22" />
    </svg>
  );
}

const TOP_CORNER = "top-28 right-[7%] size-14 sm:size-20";
const BOTTOM_CORNER = "right-[7%] bottom-5 size-14 sm:bottom-24 sm:size-20";

const POSITIONS = {
  top: { sun: TOP_CORNER, moon: TOP_CORNER },
  bottom: { sun: BOTTOM_CORNER, moon: BOTTOM_CORNER },
  // Donde hay prado, el sol se está metiendo detrás de él
  horizon: { sun: "right-[6%] bottom-[4.5rem] size-20 sm:bottom-24 sm:size-32", moon: TOP_CORNER },
};

/**
 * Lo que hay en el cielo: sol y nubes al atardecer; luna y estrellas de noche.
 * Va detrás del contenido, pegado a las orillas para no competir con el texto.
 */
export default function Sky({ placement = "top" }: { placement?: keyof typeof POSITIONS }) {
  const { sun, moon } = POSITIONS[placement];

  return (
    <>
      <GalaxyBackground />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Sol del atardecer */}
        <div
          className={`absolute rounded-full bg-[linear-gradient(180deg,#fff1a8_0%,#ffb347_50%,#ff6a4d_100%)] shadow-[0_0_45px_14px_rgb(255_160_80/0.6),0_0_130px_60px_rgb(255_110_100/0.4)] dark:hidden ${sun}`}
        />

        {/* Luna creciente */}
        <svg
          viewBox="0 0 100 100"
          className={`absolute hidden drop-shadow-[0_0_18px_rgb(214_224_255/0.65)] dark:block ${moon}`}
        >
          <path d="M62 10A42 42 0 1 0 91 68 35 35 0 0 1 62 10Z" fill="#f3f1e2" />
          <circle cx="30" cy="42" r="6" fill="#dcd9c6" />
          <circle cx="42" cy="72" r="8" fill="#dcd9c6" />
          <circle cx="23" cy="62" r="3.5" fill="#dcd9c6" />
        </svg>

        {/* Nubes teñidas por la luz: moradas arriba, naranjas cerca del horizonte */}
        <Cloud className="top-[15%] left-[3%] w-28 text-[#b377d1] opacity-50 sm:w-48" />
        <Cloud className="top-[42%] -right-8 w-28 text-[#ff8f9c] opacity-40 [animation-delay:-20s] sm:w-40" />
        <Cloud className="top-[58%] -left-10 hidden w-44 text-[#ffad7a] opacity-50 [animation-delay:-35s] sm:block" />
      </div>
    </>
  );
}
