/** Viñeta simple, o con un inicio en negritas y subpuntos */
export type CaseListItem = string | { lead: string; text: string; items?: string[] };

/** Piezas con las que se arma el contenido de cada sección de un caso de estudio */
export type CaseBlock =
  | { type: "text"; text: string }
  | { type: "subtitle"; text: string }
  | { type: "list"; ordered?: boolean; items: CaseListItem[] }
  /** La primera celda de cada fila funciona como su encabezado */
  | { type: "table"; head?: string[]; rows: string[][] }
  /** Sin `src` se muestra un espacio reservado; `caption` describe la imagen */
  | { type: "image"; caption: string; src?: string };

export interface CaseSection {
  id: string;
  /** Nombre corto en la navegación lateral */
  label: string;
  /** Título de la sección, si es distinto al nombre corto */
  title?: string;
  blocks: CaseBlock[];
}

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
  /** Imagen del mockup para la página del proyecto; si falta se usa la portada */
  mockupImage?: string;
  /** Sitio web del proyecto, ej. "https://miproyecto.com" */
  website?: string;
  /** Enlace al archivo o prototipo de Figma */
  figmaUrl?: string;
  /** Contenido del caso de estudio, dividido en secciones */
  sections?: CaseSection[];
  /** Si el proyecto tiene un link externo (prototipo, artículo, etc.) */
  externalLink?: string;
}
