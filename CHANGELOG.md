# Changelog

## [Unreleased]

## [0.1.20] - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## [0.1.19] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.1.18] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.1.17] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.16] - 2026-12-22

- Migrate peer/dev dependency from scoped `@perrylink/dsh-research-core` to bare `dsh-research-core`.

## [0.1.15] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.14] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.

## [0.1.13] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.12] - 2026-12-15

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies aligned to the 0.3 line.

### Fixed

- Docs: fix the version line in `README.md` — the English edition carried the Chinese sentence — and add the version line to the Chinese, Spanish, Portuguese and Hindi READMEs (`0.1.11`). No code/API change.

## [0.1.11] - 2026-12-13

### Changed

- Docs: the five-language README hero is now a **real tool-result-card screenshot** instead of an illustrative banner — `docs/assets/dsh-response-letter-tool-card-2026-12-13.png`, captured with Playwright from the live DeepSeek Harness `dsh-v0.3.0-rc.1` Web UI rendering a fixture session whose tool results are this plugin's genuine `letter_parse` + `letter_check` + `letter_export` output on the repo's inline test fixtures: 2/2 numbered comments answered (100%, missing 0, too short 0, extra 0) and a point-by-point Markdown letter with a coverage table. `capture.json` (new) and `screenshots.json` (new) record the capture as `real: true` together with the session fixture, generation command, selectors, assertions and sha256, plus how the input was constructed (inline test fixtures; no network). README version line synced to 0.1.11; `src/version.ts` bumped with `package.json`. Generated banner/flow/demo images stay in docs/assets as illustrative mockups. No code/API change.

## [0.1.10] - 2026-12-13

### Changed

- Docs structure: added the canonical PerryLink family table where missing, made relative image URLs absolute (raw.githubusercontent.com), and added a compatibility section where absent. No code/API change.

## [0.1.9] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.1.8] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.1.7] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.6] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.5] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.1.4] - 2026-11-22

### Changed

- Marketplace display metadata: icon, localized title/description, author.

## [0.1.3] - 2026-11-22

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.1 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.1] - 2026-11-08

### Changed

- Release-engineering refresh: CHANGELOG accuracy, package metadata and authors; no runtime changes.

## [0.1.0] - 2026-11-08

### Fixed

- `R1`/`R2` reviewer headers are now recognized; the README, module docs and
  changelog promised them but the header regex only matched Reviewer/Referee/
  审稿人/专家.
- Malformed `comments`/`responses` JSON now returns `INVALID_INPUT` from
  `letter_check`/`letter_export` instead of leaking a `TypeError`.
- `letter_export` shows the same (first) answer for a repeated response number
  that `letter_check` reported on; it previously rendered the last duplicate.
- Corrected the `letter_export` response parameter type (`ParsedResponse[]`).
- CRLF review and letter text is now parsed: the numbered-line regex rejected
  the trailing `\r`, so Windows files silently fell back to paragraph mode and
  produced no response matches.
- Duplicate response numbers are warned about even when no comment has that
  number (previously the duplicate was only reported for matched numbers).

### Added

- Tests for `R1` headers, CRLF text, duplicate-answer consistency, symlink
  escape, malformed JSON payloads and the function-plugin mount contract (21
  tests total).

First release: reviewer-comment parsing and response coverage.

### Added

- `letter_parse`: reviewer headers (`Reviewer`/`Referee`/`审稿人`/`R`) and
  numbered markers, global numbering with character locators, paragraph
  fallback with an explicit warning.
- `letter_check`: coverage by response number — missing, shorter than 20
  characters, duplicate, extra — with a coverage ratio.
- `letter_export`: Markdown point-by-point table, unanswered points in bold,
  and the coverage table.
- REP v1 integration: the parsed review becomes immutable evidence with parse
  checks and a valid record.
- 15 tests.

### Notes

- Coverage counts answers; it does not judge whether an answer is adequate.
- Numbering must be global (1..N across reviewers); per-reviewer numbering is
  reported as a mismatch rather than silently remapped.
