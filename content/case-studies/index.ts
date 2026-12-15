import type { CaseStudy } from "../types";
import bancaEnLinea from "./banca-en-linea";
import rpi from "./rpi";

/**
 * Para agregar un nuevo case study:
 * 1. Crea un archivo nuevo en /content/case-studies (usa uno existente como plantilla).
 * 2. Impórtalo aquí y agrégalo al arreglo `caseStudies`.
 * No es necesario tocar componentes ni páginas.
 */
const caseStudies: CaseStudy[] = [bancaEnLinea, rpi];

export default caseStudies;
