import labDataRaw from "@/content/lab-generated.json";
import labSummariesRaw from "@/content/lab-summaries.json";
import {
  LabPayload,
  LabSummariesPayload,
  LabMetrics,
  LabProject,
  LabPiece,
  LabPieceSummary,
} from "@/types/lab";

const labData = labDataRaw as unknown as LabPayload;
const labSummaries = labSummariesRaw as unknown as LabSummariesPayload;

/**
 * Returns dynamically computed archive metrics (total pieces, by project, by type).
 * UI components must consume this instead of hard-coding counts.
 */
export function getLabMetrics(): LabMetrics {
  return labSummaries.metrics;
}

/**
 * Returns all ingested lab projects.
 */
export function getAllProjects(): LabProject[] {
  return labSummaries.projects;
}

/**
 * Returns lightweight summaries of all 62 pieces (omits full markdown bodies).
 * Used for fast catalog listing and index pages without 1.4MB payload bloat.
 */
export function getAllLabPieceSummaries(): LabPieceSummary[] {
  return labSummaries.pieces;
}

/**
 * Retrieves a specific project dossier by its slug.
 */
export function getProjectBySlug(slug: string): LabProject | undefined {
  const norm = slug.toLowerCase().trim();
  if (norm === "aeon" || norm === "æon" || norm === "ashi") {
    return labData.projects.find(
      (p) =>
        p.id.toLowerCase() === "aeon" ||
        p.short_name.toLowerCase() === "æon" ||
        p.short_name.toLowerCase() === "aeon"
    );
  }
  return labData.projects.find(
    (p) => p.id.toLowerCase() === norm || p.short_name.toLowerCase() === norm
  );
}

/**
 * Returns all 62 ingested pieces, ordered by project and file sequence.
 */
export function getAllLabPieces(): LabPiece[] {
  return labData.pieces;
}

/**
 * Retrieves a single content piece by slug, with backward compatibility for legacy slugs.
 */
export function getLabPieceBySlug(slug: string): LabPiece | undefined {
  const norm = slug.toLowerCase().trim();
  const directMatch = labData.pieces.find((p) => p.slug.toLowerCase() === norm);
  if (directMatch) return directMatch;

  // Backward compatibility: map legacy -ashi slug to -aeon
  if (norm.endsWith("-ashi")) {
    const aeonSlug = norm.replace(/-ashi$/, "-aeon");
    return labData.pieces.find((p) => p.slug.toLowerCase() === aeonSlug);
  }
  if (norm.startsWith("ashi-")) {
    const aeonSlug = norm.replace(/^ashi-/, "aeon-");
    return labData.pieces.find((p) => p.slug.toLowerCase() === aeonSlug);
  }

  return undefined;
}

/**
 * Retrieves all pieces belonging to a specific project.
 */
export function getLabPiecesByProject(projectSlug: string): LabPiece[] {
  let norm = projectSlug.toLowerCase().trim();
  if (norm === "aeon" || norm === "æon" || norm === "ashi") {
    norm = "aeon";
  }
  return labData.pieces.filter((p) => p.project_slug.toLowerCase() === norm);
}

export { getRelatedPieces, getAdjacentPiecesInProject } from "./lab-relations";
