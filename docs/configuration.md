# Configuration & Tool Reference (`dsh-response-letter`)

## Plugin Configuration

| Key | Type | Default | Description |
|---|---|---|---|
| `enabled` | `boolean` | `true` | Set to `false` to disable mounting all tools. |
| `root` | `string` | `.response-letter` | Directory for storing parsed review REP evidence and records. |
| `workspaceRoot` | `string` | `process.cwd()` | Review and response file paths must resolve inside this root. |
| `maxChars` | `number` | `1000000` | Maximum input character length (fails loudly rather than truncating). |
| `persist` | `boolean` | `true` | Store parsed review text as immutable REP evidence + record. |

## Tools

| Tool | Inputs | Outputs |
|---|---|---|
| `letter_parse` | `{ text? \| path?, persist? }` | `{ ok, parse: { comments, reviewers, mode, warnings }, evidenceId?, recordPath? }` — recognizes `Reviewer 1`, `Referee #2`, `审稿人 2`, `R1` headers and numbered markers (`1.`, `2)`, `Comment 3:`, `Q4:`), assigning global numbers `1..N`. |
| `letter_check` | `{ comments? \| reviewText? \| reviewPath?, letterText? \| letterPath? }` | `{ ok, coverage, comments, responses, warnings }` — flags missing numbers, answers shorter than 20 characters, duplicate response numbers, and extra response numbers. |
| `letter_export` | `{ comments, responses? \| letterText?, title? }` | `{ ok, markdown, coverage }` — renders a Markdown point-by-point table (`#`, reviewer, comment, response) plus coverage summary. |

## Error Codes

`INVALID_INPUT`, `NOT_FOUND`, `PATH_ESCAPE`, `NOT_A_FILE`, `TOO_LARGE`, `UNSUPPORTED_FILE`, `STORE_ERROR`.
