import { describe, expect, it } from 'vitest';
import {
  parseHierarchicalReviewerId,
  verifyManuscriptRevisionAnchors,
} from '../src/v2-hierarchical-anchors.js';

describe('dsh-response-letter v2 hierarchical numbering and revision anchors', () => {
  it('parses R1.2, Reviewer 2 - Comment 3, and Chinese reviewer formats', () => {
    expect(parseHierarchicalReviewerId('R1.2')).toEqual({ canonical: 'R1.2', reviewer: 1, comment: 2 });
    expect(parseHierarchicalReviewerId('Reviewer 2 - Comment 3')).toEqual({
      canonical: 'R2.3',
      reviewer: 2,
      comment: 3,
    });
    expect(parseHierarchicalReviewerId('审稿人1-意见4')).toEqual({
      canonical: 'R1.4',
      reviewer: 1,
      comment: 4,
    });
  });

  it('verifies claimed revision snippets against revised manuscript text', () => {
    const res = verifyManuscriptRevisionAnchors(
      [
        { id: 'R1.1', claimedAnchorSnippet: 'Table 2 now reports 95% CIs' },
        { id: 'R1.2', claimedAnchorSnippet: 'Nonexistent paragraph' },
      ],
      'In the revised version, Table 2 now reports 95% CIs for all models.',
    );
    expect(res.verified).toEqual(['R1.1']);
    expect(res.missingAnchors).toEqual(['R1.2']);
  });
});
