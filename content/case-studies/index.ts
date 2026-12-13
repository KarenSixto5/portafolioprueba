import type { CaseStudy } from "../types";
import obsidianUi from "./obsidian-ui";

/**
 * Para agregar un nuevo case study:
 * 1. Crea un archivo nuevo en /content/case-studies (usa uno existente como plantilla).
 * 2. Impórtalo aquí y agrégalo al arreglo `caseStudies`.
 * No es necesario tocar componentes ni páginas.
 */
const caseStudies: CaseStudy[] = [obsidianUi];

export default caseStudies;
