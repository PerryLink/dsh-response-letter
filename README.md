# dsh-response-letter

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-339933?style=flat-square&labelColor=2B3245)](package.json) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

**Parse reviewer comments, audit point-by-point coverage, and export a structured response letter.**

![dsh-response-letter tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-response-letter-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Zero runtime dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**3,153**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-response-letter)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->


### Try This First

> Use `letter_parse` on `./decision-letter.txt` to number every reviewer comment, then audit my draft replies with `letter_check`.

## Overview

`dsh-response-letter` turns raw peer-review decision emails into a numbered comment list, verifies that every reviewer point receives a substantive reply, and exports a submission-ready Markdown response letter with a coverage summary table. Everything runs locally inside your workspace with zero network requests and zero runtime dependencies, preventing accidentally skipped reviewer comments or duplicate numbering before resubmission.

## Quick Start

Install the plugin and its shared research-core peer:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-response-letter
```

Enable it in your DeepSeek Harness configuration:

```yaml
plugins:
  "dsh-response-letter":
    enabled: true
    root: ".response-letter"
    persist: true
```

Try a first prompt in chat: `Use letter_parse on ./decision-letter.txt to number every reviewer comment, then audit my draft replies with letter_check` (and export the final table with `letter_export`).

## Core Capabilities

- **Multi-format comment parsing (`letter_parse`)**: Detects English and Chinese reviewer headings (`Reviewer 1`, `Referee #2`, `审稿人 2`, `R1`) and numbered markers (`1.`, `2)`, `Comment 3:`, `Q4:`), assigning stable global indices `1..N` with a warned paragraph fallback when headings are absent.
- **Coverage and quality audit (`letter_check`)**: Flags unanswered comment numbers, overly brief responses under 20 characters, duplicate response numbers, and extra response numbers that do not match any parsed comment.
- **Structured export (`letter_export`)**: Produces a clean Markdown response letter containing `#`, reviewer, original comment, author response, and a top-level coverage summary table.
- **Deterministic local persistence**: Optionally saves parsed comment sets and audit artifacts under `.response-letter` inside the configured workspace root.

## How It Works

![dsh-response-letter parsing, checking, and export workflow](docs/assets/dsh-response-letter-flow-v5-light.svg)

`letter_parse` segments raw reviewer text by reviewer section headers and item markers, emitting a normalized array of numbered comments (or falling back to paragraph splitting with an explicit warning). `letter_check` reconciles the parsed comment numbers against your draft responses, reporting missing, short (`<20` chars), duplicate, or orphan replies. `letter_export` renders the verified comment-response pairs alongside a coverage summary table in Markdown.

## Commands, Tools & UI

| Tool | Purpose | Key Output |
|---|---|---|
| `letter_parse` | Parse raw reviewer comments into globally numbered items (`1..N`) | Reviewer sections, numbered comments, fallback warnings |
| `letter_check` | Verify coverage and length of draft responses against parsed comments | Missing, short (`<20` chars), duplicate, and extra numbers |
| `letter_export` | Export verified point-by-point replies as Markdown | Response table (`#`, reviewer, comment, response) + coverage table |

## Configuration

Key options include `enabled` (`true`), `root` (`.response-letter`), `workspaceRoot` (`process.cwd()`), `maxChars` (`1000000`), and `persist` (`true`). See [docs/configuration.md](docs/configuration.md) for the complete schema and defaults.

## Security Boundaries, Permissions & Known Limitations

- **Local-only execution**: Makes zero network requests; all parsing, validation, and export happen in-process on local input text or workspace files.
- **Input size ceiling**: Inputs larger than `maxChars` (default `1,000,000` characters) are rejected to avoid excessive memory usage.
- **Workspace-scoped persistence**: When `persist` is enabled, artifacts are written only under `root` relative to `workspaceRoot`.
- **Heuristic segmentation**: Unstructured prose without reviewer headings or numbered markers triggers a paragraph-based fallback with a warning; always inspect the parsed count before drafting responses.

## Compatibility

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **Peer dependencies**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`
- **Runtime dependencies**: None (zero dependencies)

## Extensions & Advanced Usage

- **Pair with `dsh-research-skills`**: Use the `reviewer-response` SOP skill to enforce a complete parse → draft → check → export loop with zero skipped comments.
- **Pair with `dsh-research-report`**: Record verified rebuttal exports into a session audit trail for co-author review.

## FAQ

**Can `letter_parse` handle bilingual or Chinese reviewer letters?**
Yes. It recognizes `审稿人 2` alongside English markers such as `Reviewer 1`, `Referee #2`, `R1`, `Comment 3:`, and `Q4:`.

**What counts as a "short" response in `letter_check`?**
Any response shorter than 20 characters is flagged so placeholder answers like "Done" or "Fixed" are caught before submission.

**Does `letter_export` modify my manuscript file?**
No. It only generates the Markdown response letter and optional artifacts under `.response-letter`.

## Ecosystem & Interoperability

`dsh-response-letter` integrates with `dsh-research-core`, `dsh-research-skills` (`reviewer-response`), and `dsh-research-report`. Browse the full PerryLink plugin family in [docs/family.md](docs/family.md).

## Development & License

```bash
pnpm install
pnpm test
pnpm run build
```

Licensed under the [Apache-2.0](LICENSE) license.

<!-- automd:footer -->
<!-- /automd:footer -->

### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。
