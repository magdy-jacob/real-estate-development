import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/data/projects";
import ProjectClient from "./ProjectClient";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  
  if (!project) return {};

  return {
    title: `${project.nameEn} | Real Estate Development`,
    description: project.visionEn,
    openGraph: {
      title: project.nameEn,
      description: project.visionEn,
      images: [project.heroImage],
    },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return <ProjectClient slug={slug} />;
}
