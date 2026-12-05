import { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import {
  getProjectBySlug,
  getAllProjectSlugs,
  getAdjacentProjects,
} from "@/data/projects";
import { siteConfig } from "@/config/site";
import { ProjectJsonLd } from "@/components/seo/json-ld";
import { ProjectPageView } from "@/components/projects/project-page-view";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: `Project Not Found | ${siteConfig.name}`,
    };
  }

  const title = `${project.title} — ${project.subtitle} | Technical Case Study`;
  const description = project.summary;
  const canonicalUrl = `${siteConfig.url}/projects/${project.slug}`;

  return {
    title,
    description,
    keywords: [
      "Ashish Dhankecha",
      project.title,
      project.subtitle,
      ...(project.snapshot?.stack || []),
      "AI Systems Case Study",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: "article",
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@Ashishdhankecha",
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  if (slug === "ashi") {
    redirect("/projects/aeon");
  }

  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <>
      <ProjectJsonLd project={project} />
      <ProjectPageView
        project={project}
        previousProject={previous}
        nextProject={next}
      />
    </>
  );
}
