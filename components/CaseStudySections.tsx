"use client";

import { useRef, useState } from "react";
import type { CaseSection } from "@/content/types";
import CaseBlocks from "./CaseBlocks";

/** Navegación lateral del caso de estudio: se muestra una sección a la vez */
export default function CaseStudySections({ sections }: { sections: CaseSection[] }) {
  const [activeId, setActiveId] = useState(sections[0].id);
  const containerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (id: string) => {
    setActiveId(id);
    // En móvil la fila de secciones se desliza para que la elegida quede a la vista
    const tab = tabRefs.current[sections.findIndex((section) => section.id === id)];
    const list = tab?.parentElement;
    if (tab && list) {
      list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2 });
    }
    // Si ya se había bajado en una sección larga, se regresa al inicio de la nueva
    const container = containerRef.current;
    if (container && container.getBoundingClientRect().top < 80) {
      container.scrollIntoView({ block: "start" });
    }
  };

  // Las flechas del teclado mueven entre secciones
  const handleKeyDown = (event: React.KeyboardEvent, index: number) => {
    const moves: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: sections.length - 1,
    };
    if (!(event.key in moves)) return;

    event.preventDefault();
    const next = (moves[event.key] + sections.length) % sections.length;
    select(sections[next].id);
    tabRefs.current[next]?.focus({ preventScroll: true });
  };

  return (
    <div
      ref={containerRef}
      className="mt-12 grid scroll-mt-24 grid-cols-1 gap-6 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10"
    >
      {/* En móvil la lista se desliza en horizontal; en pantallas anchas queda fija al lado */}
      <div
        role="tablist"
        aria-label="Secciones del caso de estudio"
        className="relative flex min-w-0 gap-5 overflow-x-auto border-b border-white/15 [scrollbar-width:none] md:sticky md:top-28 md:flex-col md:gap-1 md:self-start md:overflow-visible md:border-b-0"
      >
        {sections.map((section, index) => {
          const active = section.id === activeId;
          return (
            <button
              key={section.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`tab-${section.id}`}
              aria-selected={active}
              aria-controls={`panel-${section.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => select(section.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`shrink-0 cursor-pointer border-b-2 py-2 text-left font-accent text-lg italic whitespace-nowrap transition-colors md:border-b-0 md:py-1.5 ${
                active
                  ? "border-ink font-semibold text-ink"
                  : "border-transparent text-ink-soft/65 hover:text-ink"
              }`}
            >
              {section.label}
            </button>
          );
        })}
      </div>

      <div className="min-w-0">
        {sections.map((section) => (
          <section
            key={section.id}
            role="tabpanel"
            id={`panel-${section.id}`}
            aria-labelledby={`tab-${section.id}`}
            hidden={section.id !== activeId}
          >
            <h2 className="font-accent text-2xl leading-snug text-ink italic sm:text-3xl">
              {section.title ?? section.label}
            </h2>
            <CaseBlocks blocks={section.blocks} />
          </section>
        ))}
      </div>
    </div>
  );
}
