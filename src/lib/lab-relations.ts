import labSummariesRaw from "@/content/lab-summaries.json";
import { LabPieceSummary, LabSummariesPayload } from "@/types/lab";

const labSummaries = labSummariesRaw as unknown as LabSummariesPayload;

/**
 * Finds related pieces from the same project as well as broader related pieces in the lab.
 * Uses lightweight summaries (82KB) instead of the 1.4MB full lab archive.
 */
export function getRelatedPieces(
  piece: { slug: string; project_slug: string; content_type: string; topics: string[] },
  limit: number = 3
): { sameProject: LabPieceSummary[]; broaderLab: LabPieceSummary[] } {
  const pieceTopics = new Set(piece.topics.map((t) => t.toLowerCase()));

  // Same project pieces
  const sameProjectCandidates = labSummaries.pieces.filter(
    (p) => p.slug !== piece.slug && p.project_slug === piece.project_slug
  );

  // Score candidates by shared topics or matching content type
  const scoredSame = sameProjectCandidates.map((p) => {
    let score = 0;
    if (p.content_type === piece.content_type) score += 2;
    for (const t of p.topics) {
      if (pieceTopics.has(t.toLowerCase())) score += 3;
    }
    return { piece: p, score };
  });
  scoredSame.sort((a, b) => b.score - a.score || a.piece.order - b.piece.order);
  const sameProject = scoredSame.slice(0, limit).map((s) => s.piece);

  // Broader lab pieces (different projects)
  const broaderCandidates = labSummaries.pieces.filter(
    (p) => p.slug !== piece.slug && p.project_slug !== piece.project_slug
  );
  const scoredBroader = broaderCandidates.map((p) => {
    let score = 0;
    if (p.content_type === piece.content_type) score += 2;
    for (const t of p.topics) {
      if (pieceTopics.has(t.toLowerCase())) score += 3;
    }
    return { piece: p, score };
  });
  scoredBroader.sort((a, b) => b.score - a.score || a.piece.order - b.piece.order);
  const broaderLab = scoredBroader.slice(0, limit).map((s) => s.piece);

  return { sameProject, broaderLab };
}

/**
 * Retrieves the previous and next piece within the same project for sequential reading.
 */
export function getAdjacentPiecesInProject(piece: { slug: string; project_slug: string }): {
  prev: LabPieceSummary | null;
  next: LabPieceSummary | null;
} {
  let norm = piece.project_slug.toLowerCase().trim();
  if (norm === "aeon" || norm === "æon" || norm === "ashi") {
    norm = "aeon";
  }
  const projPieces = labSummaries.pieces.filter(
    (p) => p.project_slug.toLowerCase() === norm
  );
  const currentIndex = projPieces.findIndex((p) => p.slug === piece.slug);

  if (currentIndex === -1) {
    return { prev: null, next: null };
  }

  const prev = currentIndex > 0 ? projPieces[currentIndex - 1] : null;
  const next =
    currentIndex < projPieces.length - 1 ? projPieces[currentIndex + 1] : null;

  return { prev, next };
}
