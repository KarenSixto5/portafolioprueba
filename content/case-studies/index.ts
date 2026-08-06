import type { CaseStudy } from "../types";
import ejemploOnboardingDigital from "./ejemplo-onboarding-digital";
import ejemploDesignSystem from "./ejemplo-design-system";
import ejemploInvestigacionUsuarios from "./ejemplo-investigacion-usuarios";

/**
 * Para agregar un nuevo case study:
 * 1. Crea un archivo nuevo en /content/case-studies (usa uno existente como plantilla).
 * 2. Impórtalo aquí y agrégalo al arreglo `caseStudies`.
 * No es necesario tocar componentes ni páginas.
 */
const caseStudies: CaseStudy[] = [
  ejemploOnboardingDigital,
  ejemploDesignSystem,
  ejemploInvestigacionUsuarios,
];

export default caseStudies;
