import Link from "next/link";
import Container from "./Container";
import FlowerField from "./FlowerField";
import Sky from "./Sky";

export default function Hero() {
  return (
    <section
      className="sky-hero relative flex min-h-screen items-center overflow-hidden pt-56 pb-40 sm:pt-48 sm:pb-52"
    >
      <Sky placement="horizon" />
      <FlowerField />

      <Container>
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <p className="flex items-center gap-3 text-sm text-ink-soft sm:text-base">
            <span
              aria-hidden="true"
              className="size-2.5 shrink-0 animate-breathe rounded-full bg-[#3df58b] motion-reduce:animate-none"
            />
            Disponible para nuevos proyectos
          </p>

          <h1 className="font-accent text-5xl italic text-ink sm:text-6xl md:text-7xl">
            Karen Sixto
          </h1>

          <p className="text-xl leading-relaxed text-ink-soft sm:text-2xl">
            Product Designer &middot; Design Engineer &middot; Design Systems
            Specialist
          </p>

          <p className="max-w-xl text-base leading-relaxed text-ink-soft">
            4+ años diseñando productos en sectores Bancarios, Fintech, Capital
            Humano y Automotriz, con foco en sistemas de diseño, UI y
            desarrollo de software.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/proyectos"
              className="glass-primary liquid-glass inline-flex h-12 items-center rounded-full bg-[#fff0e2] px-7 text-sm font-semibold text-[#3d1a5c] transition hover:-translate-y-0.5 hover:bg-white dark:bg-white/25 dark:text-white dark:hover:bg-white/35"
            >
              Ver proyectos
            </Link>
            <Link
              href="/contacto"
              className="liquid-glass inline-flex h-12 items-center rounded-full px-7 text-sm font-semibold text-ink transition hover:-translate-y-0.5 bg-[#3d1a5c]/30 hover:bg-[#3d1a5c]/50 dark:bg-transparent dark:hover:bg-white/10"
            >
              Contáctame
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
