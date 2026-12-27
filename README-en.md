# dsh-response-letter

[![npm version](https://img.shields.io/npm/v/dsh-response-letter?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-response-letter)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![dshfind downloads](https://dshfind.com/api/badge/PerryLink/dsh-response-letter?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-response-letter?ref=badge)

[简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

**Reviewer-response workflow for DeepSeek Harness: parses reviewer comments with global numbering and locators, checks point-by-point response coverage (missing, short, extra, duplicates), stores REP evidence, and exports a Markdown response letter.**

<!-- automd:compat -->
> Compatibility: DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · License `Apache-2.0`
<!-- /automd:compat -->

> Community plugin maintained by PerryLink (not affiliated with DeepSeek).

## Quick Start

1. Install in your DSH profile:

```bash
dsh plugin --profile <name> add dsh-response-letter
```

2. Verify the plugin is mounted:

```bash
# macOS / Linux
dsh --profile <name> --dump-config | grep -A4 'perrylink-response-letter'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String 'perrylink-response-letter' -Context 0,4
```

3. Uninstall anytime:

```bash
dsh plugin --profile <name> remove dsh-response-letter
```

### Try this first after install

> Use dsh-response-letter to run a quick dry-run check on my current workspace and summarize the results.

### Install from DSH Desktop Marketplace

Browse all PerryLink plugins inside DSH Desktop: **Marketplace -> Sources -> Add Source -> paste** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **-> Select**. Installation still goes through npm identity verification and your confirmation.

## Tools & Capabilities

| Tool | Permission / Risk | Purpose |
| --- | --- | --- |
| `letter_parse` | Parse raw reviewer comments into globally numbered items (`1..N`) | Reviewer sections, numbered comments, fallback warnings |
| `letter_check` | Verify coverage and length of draft responses against parsed comments | Missing, short (`<20` chars), duplicate, and extra numbers |
| `letter_export` | Export verified point-by-point replies as Markdown | Response table (`#`, reviewer, comment, response) + coverage table |

## Permissions & Security Boundary

- **Declared Capabilities**: `tools:register`
- **Local-First Execution**: Runs inside your local DeepSeek Harness runtime with zero telemetry sent to PerryLink.
- **Compatibility**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `>=24.9.0 <25 || >=26.13.1`.

## Development & License

```bash
pnpm install
pnpm test
```

Released under the Apache-2.0 License.

## DSH Compatibility

- Verified compatible with **DeepSeek Harness `0.4.0-rc.1`** (Cordis 4.x lifecycle & plugin contract, `engines.dsh`: `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`).
