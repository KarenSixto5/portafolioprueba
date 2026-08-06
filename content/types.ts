export interface CaseStudy {
  /** Identificador único usado en la URL, ej. "banca-digital-onboarding" */
  slug: string;
  /** Orden de aparición en el listado (menor = primero) */
  order: number;
  title: string;
  /** Descripción corta para la card del listado */
  summary: string;
  /** Rol desempeñado en el proyecto */
  role: string;
  /** Empresa o producto, ej. "Banco Azteca" */
  client: string;
  year: string;
  tags: string[];
  /** Ruta de la imagen de portada dentro de /public, ej. "/case-studies/onboarding-cover.png" */
  coverImage?: string;
  /** Contenido largo del case study, en párrafos */
  content?: {
    problem?: string;
    process?: string;
    outcome?: string;
  };
  /** Si el proyecto tiene un link externo (prototipo, artículo, etc.) */
  externalLink?: string;
}
