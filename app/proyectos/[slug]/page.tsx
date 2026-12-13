import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetail from "@/components/ProjectDetail";
import { getAllCaseStudies, getCaseStudyBySlug } from "@/lib/case-studies";

export function generateStaticParams() {
  return getAllCaseStudies().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/proyectos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);

  return {
    title: project ? `${project.title} — Karen Sixto` : "Proyecto — Karen Sixto",
    description: project?.summary,
  };
}

export default async function ProyectoPage({ params }: PageProps<"/proyectos/[slug]">) {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);
  if (!project) notFound();

  const index = getAllCaseStudies().findIndex((item) => item.slug === slug);

  return <ProjectDetail project={project} index={index} />;
}
