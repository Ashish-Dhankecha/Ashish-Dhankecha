import { ProjectCaseStudy } from "@/types/project-case-study";
import { aeonCaseStudy, ashiCaseStudy } from "./aeon";
import { sihCaseStudy } from "./sih";

export const allProjects: ProjectCaseStudy[] = [
  aeonCaseStudy,
  sihCaseStudy,
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  const s = slug.toLowerCase();
  return allProjects.find(
    (p) =>
      p.slug === s ||
      p.id === s ||
      ((s === "aeon" || s === "æon" || s === "ashi") && (p.slug === "aeon" || p.id === "aeon"))
  );
}

export function getAllProjectSlugs(): string[] {
  return ["aeon", "sih", "ashi"];
}

export function getAdjacentProjects(currentSlug: string): {
  previous: ProjectCaseStudy | null;
  next: ProjectCaseStudy | null;
} {
  const norm = currentSlug.toLowerCase();
  const index = allProjects.findIndex(
    (p) =>
      p.slug === norm ||
      p.id === norm ||
      ((norm === "aeon" || norm === "æon" || norm === "ashi") &&
        (p.slug === "aeon" || p.id === "aeon"))
  );
  if (index === -1) {
    return { previous: null, next: null };
  }
  const previous = index > 0 ? allProjects[index - 1] : null;
  const next = index < allProjects.length - 1 ? allProjects[index + 1] : null;
  return { previous, next };
}

export { aeonCaseStudy, ashiCaseStudy, sihCaseStudy };
