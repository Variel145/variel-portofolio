import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CaseStudyView } from "@/components/sections/CaseStudyView";
import { getProjectBySlug, projectsList } from "@/data/projects";

export function generateStaticParams() {
  return projectsList.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found — Variel Marasi Sirait" };
  }

  return {
    title: `${project.title.en} — Variel Marasi Sirait`,
    description: project.summary.en,
    openGraph: {
      title: `${project.title.en} (${project.bounty})`,
      description: project.summary.en,
      type: "article",
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <CaseStudyView project={project} />
      </main>
      <Footer />
    </div>
  );
}

