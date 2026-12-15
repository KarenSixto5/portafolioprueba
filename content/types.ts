/** Viñeta simple, o con un inicio en negritas y subpuntos */
export type CaseListItem = string | { lead: string; text: string; items?: string[] };

/** Piezas con las que se arma el contenido de cada sección de un caso de estudio */
export type CaseBlock =
  | { type: "text"; text: string }
  | { type: "subtitle"; text: string }
  | { type: "list"; ordered?: boolean; items: CaseListItem[] }
  /** La primera celda de cada fila funciona como su encabezado */
  | { type: "table"; head?: string[]; rows: string[][] }
  /** Sin `src` se muestra un espacio reservado; `caption` describe la imagen; `small` la muestra más angosta y centrada; `hideCaption` oculta el pie de foto (queda como descripción para lectores de pantalla) */
  /** Carrusel de imágenes verticales (pantallas), cada una con su pie de foto */
  | {
      type: "slider";
      /** Si es `false` no se muestran los pies de foto (el texto sigue como descripción para lectores de pantalla) */
      showCaptions?: boolean;
      /** `width` y `height` son el tamaño de la imagen: las horizontales ocupan todo el ancho y las verticales una columna angosta */
      images: { src: string; caption: string; width?: number; height?: number }[];
    }
  | { type: "image"; caption: string; src?: string; small?: boolean; hideCaption?: boolean };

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
  /** Si no se conoce, se omite y se muestra "No disponible" */
  year?: string;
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
