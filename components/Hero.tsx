import Container from "./Container";
import GalaxyBackground from "./GalaxyBackground";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-black py-20"
    >
      <GalaxyBackground />

      <Container>
        <div className="relative z-10 flex max-w-3xl flex-col gap-6">
          <p className="text-sm font-medium tracking-wide text-zinc-400 uppercase">
            Product Designer &middot; UX/UI Designer
          </p>

          <h1 className="font-accent text-5xl italic text-zinc-50 sm:text-6xl md:text-7xl">
            Karen Sixto
          </h1>

          <p className="text-xl leading-relaxed text-zinc-300 sm:text-2xl">
            Diseño interfaces para banca digital con el rigor de quien
            también piensa como{" "}
            <span className="font-accent italic text-zinc-100">
              ingeniera de software
            </span>
            .
          </p>

          <p className="max-w-xl text-base leading-relaxed text-zinc-400">
            4+ años diseñando producto en el sector fintech —en Grupo
            Salinas / Banco Azteca y una plataforma de banca digital—, con
            foco en sistemas de diseño, tokenización y arquitectura de
            componentes.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <a
              href="#proyectos"
              className="inline-flex h-11 items-center rounded-full bg-zinc-50 px-6 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              Ver proyectos
            </a>
            <a
              href="#contacto"
              className="inline-flex h-11 items-center rounded-full border border-zinc-700 px-6 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-900"
            >
              Contáctame
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
