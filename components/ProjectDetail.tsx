import Link from "next/link";
import type { CaseStudy } from "@/content/types";
import CaseStudySections from "./CaseStudySections";
import ProjectCover from "./ProjectCover";
import SkyPage from "./SkyPage";
import ZoomableImage from "./ZoomableImage";

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4 text-ink-soft"
    >
      {children}
    </svg>
  );
}

interface InfoTileProps {
  icon: React.ReactNode;
  label: string;
  /** Texto del dato; si no hay, se muestra "No disponible" */
  value?: string;
  /** Si existe, la tarjeta es un enlace externo y muestra la flecha */
  href?: string;
}

function InfoTile({ icon, label, value, href }: InfoTileProps) {
  const base = "liquid-glass glass-soft flex flex-col rounded-2xl px-4 py-3";
  const isLink = Boolean(href && value);

  const content = (
    <>
      <div className="flex items-start justify-between">
        {icon}
        {isLink && (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-3.5 text-ink-soft transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
          >
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        )}
      </div>
      <div className="mt-2">
        <p className="text-xs text-ink-soft">{label}</p>
        <p
          className={`mt-0.5 text-sm leading-snug font-semibold break-words ${
            value ? "text-ink" : "text-ink-soft"
          }`}
        >
          {value ?? "No disponible"}
        </p>
      </div>
    </>
  );

  if (isLink) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label}: ${value} (se abre en una pestaña nueva)`}
        className={`${base} group transition duration-300 ease-out hover:border-white/30 motion-safe:hover:-translate-y-1`}
      >
        {content}
      </a>
    );
  }

  return <div className={base}>{content}</div>;
}

// "https://www.sitio.com/ruta" → "sitio.com"
const displayHost = (url: string) => new URL(url).host.replace(/^www\./, "");

export default function ProjectDetail({
  project,
  index,
}: {
  project: CaseStudy;
  /** Posición en el listado; se usa para el fondo provisional de la imagen */
  index: number;
}) {
  const { title, summary, year, role, website, figmaUrl, mockupImage, coverImage, sections } =
    project;

  const mockup = mockupImage ?? coverImage;
  const mockupView = (
    <ProjectCover
      src={mockup}
      alt={`Mockup del proyecto ${title}`}
      index={index}
      sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"
      placeholderLabel="Mockup próximamente"
    />
  );

  return (
    <SkyPage align="top">
      <Link
        href="/proyectos"
        className="inline-flex items-center gap-2 text-sm font-semibold text-ink-soft transition-colors hover:text-ink"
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
          <path d="m15 6-6 6 6 6" />
        </svg>
        Proyectos
      </Link>

      {/* Dos mitades: el mockup a la izquierda y el nombre con la descripción a la derecha */}
      <div className="mt-4 grid gap-6 md:grid-cols-2 md:items-center md:gap-10">
        <div className="liquid-glass glass-soft rounded-3xl p-2.5">
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
            {mockup ? (
              <ZoomableImage
                src={mockup}
                alt={`Mockup del proyecto ${title}`}
                className="absolute inset-0"
              >
                {mockupView}
              </ZoomableImage>
            ) : (
              mockupView
            )}
          </div>
        </div>

        <div>
          <h1 className="font-accent text-3xl leading-tight text-ink italic sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">{summary}</p>
        </div>
      </div>

      {/* Datos del proyecto, uno por cuadrante */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        <InfoTile
          label="Año"
          value={year ?? "No disponible"}
          icon={
            <Icon>
              <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
              <path d="M3.5 10h17M8 3v4M16 3v4" />
            </Icon>
          }
        />
        <InfoTile
          label="Rol"
          value={role}
          icon={
            <Icon>
              <circle cx="12" cy="8" r="3.5" />
              <path d="M5 20c.7-3.6 3.4-5.5 7-5.5s6.3 1.9 7 5.5" />
            </Icon>
          }
        />
        <InfoTile
          label="Sitio web"
          value={website ? displayHost(website) : undefined}
          href={website}
          icon={
            <Icon>
              <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
              <path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1" />
            </Icon>
          }
        />
        <InfoTile
          label="UI Kit"
          value={figmaUrl ? "Figma" : undefined}
          href={figmaUrl}
          icon={
            <Icon>
              <path d="m12 3 9 5-9 5-9-5 9-5Z" />
              <path d="m3 12.5 9 5 9-5M3 16.5l9 5 9-5" />
            </Icon>
          }
        />
      </div>

      {sections && <CaseStudySections sections={sections} />}
    </SkyPage>
  );
}
