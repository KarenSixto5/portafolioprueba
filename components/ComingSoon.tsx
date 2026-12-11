import Link from "next/link";
import SkyPage from "./SkyPage";

// Página temporal mientras construimos cada sección
export default function ComingSoon({ title }: { title: string }) {
  return (
    <SkyPage>
      <div className="flex flex-col items-center gap-6 text-center">
        <h1 className="font-accent text-4xl italic text-ink sm:text-5xl">
          {title}
        </h1>
        <p className="text-base text-ink-soft">Estoy preparando esta página.</p>
        <Link
          href="/"
          className="liquid-glass inline-flex h-12 items-center rounded-full px-7 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-white/10"
        >
          Volver al inicio
        </Link>
      </div>
    </SkyPage>
  );
}
