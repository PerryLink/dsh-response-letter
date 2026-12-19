export interface HierarchicalCommentId {
  canonical: string;
  reviewer: number;
  comment: number;
}

/**
 * Parses hierarchical reviewer numbering such as `R1.2`, `Reviewer 2 - Comment 3`,
 * or `审稿人1-意见4` into a canonical `R<reviewer>.<comment>` key.
 */
export function parseHierarchicalReviewerId(raw: string): HierarchicalCommentId | null {
  const s = String(raw || '').trim();
  const shortMatch = /^R(\d+)[.\-_](\d+)$/i.exec(s);
  if (shortMatch) {
    const reviewer = Number(shortMatch[1]);
    const comment = Number(shortMatch[2]);
    return { canonical: `R${reviewer}.${comment}`, reviewer, comment };
  }
  const enMatch = /^Reviewer\s*#?(\d+)\s*[-:,]?\s*(?:Comment|Point|Item)?\s*#?(\d+)$/i.exec(s);
  if (enMatch) {
    const reviewer = Number(enMatch[1]);
    const comment = Number(enMatch[2]);
    return { canonical: `R${reviewer}.${comment}`, reviewer, comment };
  }
  const zhMatch = /^审稿人\s*(\d+)\s*[-：:,]?\s*(?:意见|问题)?\s*(\d+)$/.exec(s);
  if (zhMatch) {
    const reviewer = Number(zhMatch[1]);
    const comment = Number(zhMatch[2]);
    return { canonical: `R${reviewer}.${comment}`, reviewer, comment };
  }
  return null;
}

/**
 * Verifies that every response claiming a manuscript revision anchor
 * matches an actual line/snippet present in the revised manuscript.
 */
export function verifyManuscriptRevisionAnchors(
  responses: ReadonlyArray<{ id: string; claimedAnchorSnippet?: string }>,
  revisedManuscriptText: string,
): { verified: string[]; missingAnchors: string[] } {
  const verified: string[] = [];
  const missingAnchors: string[] = [];

  for (const r of responses) {
    if (!r.claimedAnchorSnippet) continue;
    if (revisedManuscriptText.includes(r.claimedAnchorSnippet)) {
      verified.push(r.id);
    } else {
      missingAnchors.push(r.id);
    }
  }
  return { verified, missingAnchors };
}
