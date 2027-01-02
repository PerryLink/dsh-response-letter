# Response Letter Checker (`dsh-response-letter`)

> Reviewer-response verification plugin for DeepSeek Harness: parses English and Chinese reviewer comments into globally numbered items, audits point-by-point coverage (missing, short, duplicate, extra), and exports a structured Markdown response letter.

## Who It Is For

- **Major & minor revisions**: Turn raw peer-review emails into a stable `1..N` numbered checklist so no reviewer point is accidentally skipped.
- **Co-author quality checks**: Catch unanswered items, placeholder replies under 20 characters, duplicate numbers, and orphan entries with `letter_check`.
- **Submission-ready export**: Generate a clean Markdown response letter with a coverage summary table and optional REP artifacts via `letter_export`.

## Core Tools

- `letter_parse`: Detects English/Chinese reviewer headings (`Reviewer 1`, `Referee #2`, `审稿人 2`, `R1`) and numbered markers, with a warned paragraph fallback.
- `letter_check`: Audits draft replies against parsed comments for missing, short (`<20` chars), duplicate, and extra numbers.
- `letter_export`: Renders the verified point-by-point response table and top-level coverage summary in Markdown.

## Quick Install

```bash
dsh plugin --profile <name> add dsh-research-core dsh-response-letter
```

Pair with `dsh-research-skills` (`reviewer-response`) and `dsh-research-report` for an end-to-end audited rebuttal loop.

## Security & Compatibility

- Local-only execution with zero network requests and zero runtime dependencies.
- Enforces `maxChars` (default `1,000,000` characters) to bound memory usage.
- Writes optional persisted artifacts only inside `.response-letter` under the workspace root; never modifies manuscript files.
- Compatible with DSH `>=0.4.0-rc.1 <0.5.0-0` and Node `^24.22.3 || >=26.13.1`; Apache-2.0 license.
