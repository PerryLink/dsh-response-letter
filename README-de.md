# dsh-response-letter

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Gutachterkommentare parsen, Punkt-für-Punkt-Abdeckung prüfen und ein strukturiertes Antwortschreiben exportieren.**

![dsh-response-letter tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-response-letter-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (angepasst an den Standard-PTC-Modus `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Keine Laufzeitabhängigkeiten
<!-- /automd:compat -->

### Zuerst ausprobieren

> Nutze `letter_parse` für `./decision-letter.txt`, um jeden Gutachterkommentar zu nummerieren, und prüfe dann meine Antwortentwürfe mit `letter_check`.

## Überblick

`dsh-response-letter` verwandelt rohe Peer-Review-Entscheidungs-E-Mails in eine nummerierte Kommentarliste, prüft, ob jeder Gutachterpunkt substanziell beantwortet wurde, und exportiert ein einreichungsfertiges Markdown-Antwortschreiben samt Abdeckungstabelle. Alles läuft lokal im Workspace ohne Netzwerkanfragen und ohne Laufzeitabhängigkeiten — so werden vergessene Punkte oder doppelte Nummern vor der Wiedereinreichung vermieden.

## Schnellstart

Plugin zusammen mit dem gemeinsamen Core-Peer installieren:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-response-letter
```

In der DeepSeek-Harness-Konfiguration aktivieren:

```yaml
plugins:
  "dsh-response-letter":
    enabled: true
    root: ".response-letter"
    persist: true
```

Ersten Prompt im Chat testen: `Use letter_parse on ./decision-letter.txt to number every reviewer comment, then audit my draft replies with letter_check` (und das finale Ergebnis per `letter_export` exportieren).

## Kernfunktionen

- **Multi-Format-Kommentarparser (`letter_parse`)**: Erkennt englische und chinesische Gutachterüberschriften (`Reviewer 1`, `Referee #2`, `审稿人 2`, `R1`) sowie Nummernmarker (`1.`, `2)`, `Comment 3:`, `Q4:`), vergibt stabile globale Indizes `1..N` und nutzt bei fehlenden Überschriften einen gewarnten Absatz-Fallback.
- **Abdeckungs- und Qualitätsprüfung (`letter_check`)**: Meldet unbeantwortete Nummern, zu kurze Antworten unter 20 Zeichen, doppelte Antwortnummern und überzählige Nummern ohne zugehörigen Kommentar.
- **Strukturierter Export (`letter_export`)**: Erzeugt ein sauberes Markdown-Antwortschreiben mit `#`, Gutachter, Originalkommentar, Autorenantwort und übergeordneter Abdeckungsübersicht.
- **Deterministische lokale Speicherung**: Speichert geparste Kommentarsätze und Prüfartefakte optional unter `.response-letter` im Workspace.

## Funktionsweise

![dsh-response-letter parsing, checking, and export workflow](docs/assets/dsh-response-letter-flow-v5-light.svg)

`letter_parse` zerlegt Rohtext anhand von Gutachterabschnitten und Nummernmarkern in ein normalisiertes Array nummerierter Kommentare (oder fällt mit Warnung auf Absätze zurück). `letter_check` gleicht die Kommentarnummern mit den Antwortentwürfen ab und meldet fehlende, kurze (`<20` Zeichen), doppelte oder verwaiste Antworten. `letter_export` rendert die geprüften Paare inklusive Abdeckungstabelle als Markdown.

## Befehle, Tools & UI

| Tool | Zweck | Zentrale Ausgabe |
|---|---|---|
| `letter_parse` | Rohe Gutachterkommentare global nummerieren (`1..N`) | Gutachterabschnitte, nummerierte Kommentare, Fallback-Warnungen |
| `letter_check` | Abdeckung und Länge von Antwortentwürfen prüfen | Fehlende, kurze (`<20` Zeichen), doppelte und überzählige Nummern |
| `letter_export` | Geprüfte Punkt-für-Punkt-Antworten als Markdown exportieren | Antworttabelle (`#`, Gutachter, Kommentar, Antwort) + Abdeckungstabelle |

## Konfiguration

Wichtige Optionen sind `enabled` (`true`), `root` (`.response-letter`), `workspaceRoot` (`process.cwd()`), `maxChars` (`1000000`) und `persist` (`true`). Das vollständige Schema finden Sie in [docs/configuration.md](docs/configuration.md).

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Rein lokale Ausführung**: Keine Netzwerkanfragen; Parsing, Prüfung und Export laufen lokal im Prozess.
- **Eingabegrößenlimit**: Eingaben oberhalb von `maxChars` (Standard `1.000.000` Zeichen) werden zum Speicherschutz abgelehnt.
- **Workspace-gebundene Persistenz**: Bei aktivem `persist` werden Artefakte nur unter `root` relativ zu `workspaceRoot` geschrieben.
- **Heuristische Segmentierung**: Unstrukturierte Prosa ohne Überschriften oder Nummern löst einen gewarnten Absatz-Fallback aus; prüfen Sie die erkannte Anzahl vor dem Entwerfen.

## Kompatibilität

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (angepasst an den Standard-PTC-Modus `0.4.1-alpha.1`)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **Peer-Abhängigkeiten**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`, `@perrylink/dsh-core`
- **Laufzeitabhängigkeiten**: Keine

## Erweiterungen & fortgeschrittene Nutzung

- **Mit `dsh-research-skills` kombinieren**: Mit dem SOP-Skill `reviewer-response` wird der komplette Zyklus Parse → Entwurf → Check → Export durchgesetzt.
- **Mit `dsh-research-report` kombinieren**: Geprüfte Exporte für die Durchsicht mit Koautorinnen und Koautoren im Sitzungs-Audit-Trail festhalten.

## FAQ

**Verarbeitet `letter_parse` zweisprachige oder chinesische Gutachterbriefe?**
Ja. Es erkennt `审稿人 2` ebenso wie englische Marker wie `Reviewer 1`, `Referee #2`, `R1`, `Comment 3:` und `Q4:`.

**Was gilt in `letter_check` als „kurze“ Antwort?**
Jede Antwort mit weniger als 20 Zeichen wird markiert, damit Platzhalter wie „Done“ oder „Fixed“ vor der Einreichung auffallen.

**Verändert `letter_export` meine Manuskriptdatei?**
Nein. Es erzeugt lediglich das Markdown-Antwortschreiben und optionale Artefakte unter `.response-letter`.

## Ökosystem & Interoperabilität

`dsh-response-letter` integriert sich mit `dsh-research-core`, `dsh-research-skills` (`reviewer-response`) und `dsh-research-report`. Die vollständige PerryLink-Familie finden Sie in [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

```bash
pnpm install
pnpm test
pnpm run build
```

Lizenziert unter [Apache-2.0](LICENSE).
