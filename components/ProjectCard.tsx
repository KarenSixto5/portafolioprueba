import Link from "next/link";
import type { CaseStudy } from "@/content/types";
import ProjectCover from "./ProjectCover";

interface ProjectCardProps {
  project: CaseStudy;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const { slug, title, client, role, year, coverImage } = project;

  return (
    // Al pasar el cursor la card se eleva y la imagen se acerca un poco
    <article className="group liquid-glass glass-soft relative flex h-full flex-col rounded-3xl p-2 transition duration-300 ease-out motion-safe:hover:-translate-y-1.5">
      {/* La imagen es la protagonista: ocupa la mayor parte de la card */}
      <div className="relative aspect-video overflow-hidden rounded-2xl">
        <div className="absolute inset-0 transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.07]">
          <ProjectCover
            src={coverImage}
            alt={`Portada del proyecto ${title}`}
            index={index}
            sizes="(min-width: 768px) 240px, (min-width: 640px) 50vw, 384px"
          />
        </div>
      </div>

      <div className="px-2 pt-3 pb-2">
        <h2 className="font-accent text-base leading-snug text-ink italic">
          {/* El enlace se extiende por toda la card para que sea clicable completa */}
          <Link
            href={`/proyectos/${slug}`}
            className="outline-none after:absolute after:inset-0 after:rounded-3xl focus-visible:after:ring-2 focus-visible:after:ring-white"
          >
            {title}
          </Link>
        </h2>
        <p className="mt-2 text-[13px] leading-snug font-semibold text-ink">{client}</p>
        <p className="mt-1 text-[13px] leading-snug text-ink-soft">
          {year ? `${role}, ${year}` : role}
        </p>
      </div>
    </article>
  );
}
