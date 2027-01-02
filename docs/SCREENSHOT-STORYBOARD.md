# Screenshot Storyboard — `dsh-response-letter`

Existing verified assets preserved on disk:
- `docs/assets/dsh-response-letter-tool-card-2026-12-13.png` (DSH Web UI tool-result card)
- `docs/assets/dsh-response-letter-flow-v5-light.svg` (parse -> check -> export workflow diagram)
- `docs/social-preview.png` (repository social card)

## Planned 3-Shot Real-UI Capture Set (1440x900, Sanitized)

1. **Shot 1 — `letter_parse` Numbered Comment Breakdown (`letter-parse-result.png`)**
   - Scene: DSH Web UI showing `letter_parse` parsing a bilingual decision letter (`Reviewer 1`, `审稿人 2`) into globally numbered items `1..N`.
   - Purpose: Demonstrate multi-format heading detection and stable global numbering.
2. **Shot 2 — `letter_check` Coverage Audit Warnings (`letter-check-audit.png`)**
   - Scene: Tool result card flagging 1 missing item, 1 short (`<20` chars) placeholder reply, and 1 duplicate response number.
   - Purpose: Highlight pre-submission quality guardrails.
3. **Shot 3 — `letter_export` Markdown Response Letter (`letter-export-preview.png`)**
   - Scene: Rendered Markdown response letter with top-level coverage summary table and verified point-by-point replies.
   - Purpose: Show submission-ready output without manual formatting drift.
