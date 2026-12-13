import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import SkyPage from "@/components/SkyPage";
import { getAllCaseStudies } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "Proyectos — Karen Sixto",
};

export default function ProyectosPage() {
  const projects = getAllCaseStudies();

  return (
    <SkyPage align="top">
      {/* Sin título visible; se conserva para lectores de pantalla */}
      <h1 className="sr-only">Proyectos</h1>

      {/* Cuatro por fila; los proyectos nuevos pasan a la siguiente */}
      <ul className="mx-auto grid max-w-sm gap-4 sm:max-w-none sm:grid-cols-2 md:grid-cols-4">
        {projects.map((project, index) => (
          <li key={project.slug}>
            <ProjectCard project={project} index={index} />
          </li>
        ))}
      </ul>
    </SkyPage>
  );
}
