import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import SkyPage from "./SkyPage";

// Guarda tu foto en la carpeta /public con cualquiera de estos nombres
const PHOTO_FILES = ["foto.jpg", "foto.jpeg", "foto.png", "foto.webp"];

function findPhoto() {
  const file = PHOTO_FILES.find((name) =>
    existsSync(join(process.cwd(), "public", name))
  );
  return file ? `/${file}` : null;
}

export default function About() {
  const photo = findPhoto();

  return (
    <SkyPage>
      <div className="grid items-center gap-12 md:grid-cols-[5fr_7fr] md:gap-16">
        {/* Retrato en forma de arco, como una ventana al cielo */}
        <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-t-[12rem] rounded-b-3xl border border-white/30 shadow-[0_0_80px_rgb(255_135_90/0.4)] dark:border-white/20 dark:shadow-[0_0_80px_rgb(110_130_220/0.25)] md:max-w-sm">
          {photo ? (
            <Image
              src={photo}
              alt="Retrato de Karen Sixto"
              fill
              sizes="(min-width: 768px) 384px, 320px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 bg-[linear-gradient(180deg,#432070_0%,#b8446f_65%,#f08a48_100%)] dark:bg-[linear-gradient(180deg,#1d2759_0%,#35467f_70%,#1b2444_100%)]">
              <span className="font-accent text-7xl italic text-ink/80">
                KS
              </span>
              <span className="text-sm text-ink-soft">Foto próximamente</span>
            </div>
          )}
        </div>

        <div className="max-w-xl">
          <h1 className="font-accent text-4xl italic text-ink sm:text-5xl">
            Sobre mí
          </h1>

          <p className="mt-6 text-xl leading-relaxed text-ink sm:text-2xl">
            Soy Karen, ingeniera de software especializada en experiencia de
            usuario y front end.
          </p>

          <div className="mt-6 flex flex-col gap-4 text-base leading-relaxed text-ink-soft">
            <p>
              Me gusta estar en el punto donde el diseño y el código se
              encuentran: investigo qué necesitan las personas, diseño la
              interfaz y entiendo cómo construirla para que funcione igual de
              bien que se ve.
            </p>
            <p>
              He trabajado en banca, fintech, capital humano y automotriz.
              Cada sector tiene usuarios y reglas distintas, y disfruto
              aprenderlas rápido para convertir procesos complejos en
              experiencias claras.
            </p>
            <p>
              Los sistemas de diseño son mi especialidad: componentes y tokens
              que ayudan a los equipos a avanzar más rápido sin perder
              consistencia.
            </p>
          </div>
        </div>
      </div>
    </SkyPage>
  );
}
