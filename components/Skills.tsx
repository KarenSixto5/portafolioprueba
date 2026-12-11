import { skillColumns, skillsLevel } from "@/content/skills";
import SkyPage from "./SkyPage";

export default function Skills() {
  return (
    <SkyPage align="top">
      <div className="text-center">
        <h1 className="font-accent text-4xl text-ink italic sm:text-5xl">
          Habilidades &amp; Herramientas
        </h1>
        <p className="mt-3 text-base text-ink-soft">
          Nivel {skillsLevel.toLowerCase()} en todas.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3 md:items-start">
        {skillColumns.map((column, columnIndex) => (
          <div key={columnIndex} className="flex flex-col gap-4">
            {column.map((group) => (
              <section
                key={group.title}
                className="liquid-glass glass-soft rounded-3xl p-5"
              >
                <h2 className="font-accent text-xl text-ink italic">{group.title}</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        ))}
      </div>
    </SkyPage>
  );
}
