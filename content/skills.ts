export interface SkillGroup {
  title: string;
  items: string[];
}

/** Nivel que se muestra en la página; todas las habilidades están en el mismo */
export const skillsLevel = "Avanzado";

/**
 * Cada arreglo interno es una columna de la página.
 * Para agregar una habilidad, añádela a la lista de su grupo.
 */
export const skillColumns: SkillGroup[][] = [
  [
    {
      title: "Diseño & Producto",
      items: [
        "UX Research & User Testing",
        "Design Systems",
        "Prototipado alta fidelidad",
        "Arquitectura de información",
        "Evaluaciones heurísticas",
        "Benchmarking competitivo",
        "Mobile-first / Responsive",
        "Interaction Design",
        "Flujos corporativos y B2B",
      ],
    },
  ],
  [
    {
      title: "Herramientas",
      items: [
        "Figma (variables, auto-layout)",
        "Notion",
        "Jira",
        "Miro",
        "Whimsical",
        "Framer",
        "WordPress",
        "HTML5/CSS3",
        "Canva",
      ],
    },
    {
      title: "IA & nuevas herramientas",
      items: ["Claude AI", "ChatGPT", "IA aplicada al diseño UX/UI"],
    },
  ],
  [
    {
      title: "Metodologías",
      items: [
        "Scrum / Kanban",
        "Design Thinking",
        "Lean UX",
        "Handoff de diseño",
        "Gestión de stakeholders",
      ],
    },
  ],
];
