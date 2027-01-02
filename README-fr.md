# dsh-response-letter

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Analysez les commentaires des évaluateurs, auditez la couverture point par point et exportez une lettre de réponse structurée.**

![dsh-response-letter tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-response-letter-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode PTC par défaut `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Zéro dépendance d'exécution
<!-- /automd:compat -->

### Essayez d'abord ceci

> Utilisez `letter_parse` sur `./decision-letter.txt` pour numéroter chaque commentaire d'évaluateur, puis auditez mes réponses brouillons avec `letter_check`.

## Aperçu

`dsh-response-letter` transforme les e-mails bruts de décision d'évaluation par les pairs en une liste numérotée de commentaires, vérifie que chaque point reçoit une réponse substantielle et exporte une lettre de réponse Markdown prête à soumettre avec un tableau de couverture. Tout s'exécute localement dans votre espace de travail, sans requête réseau ni dépendance d'exécution, évitant tout oubli ou doublon de numérotation avant la resoumission.

## Démarrage rapide

Installez le plugin ainsi que son paquet pair partagé :

```bash
dsh plugin --profile <name> add dsh-research-core dsh-response-letter
```

Activez-le dans votre configuration DeepSeek Harness :

```yaml
plugins:
  "dsh-response-letter":
    enabled: true
    root: ".response-letter"
    persist: true
```

Essayez une première invite dans le chat : `Use letter_parse on ./decision-letter.txt to number every reviewer comment, then audit my draft replies with letter_check` (puis exportez le tableau final avec `letter_export`).

## Capacités principales

- **Analyse multi-format des commentaires (`letter_parse`)** : détecte les titres d'évaluateurs anglais et chinois (`Reviewer 1`, `Referee #2`, `审稿人 2`, `R1`) ainsi que les marqueurs numérotés (`1.`, `2)`, `Comment 3:`, `Q4:`), en attribuant des indices globaux stables `1..N` avec repli par paragraphe accompagné d'un avertissement.
- **Audit de couverture et de qualité (`letter_check`)** : signale les numéros sans réponse, les réponses trop courtes de moins de 20 caractères, les doublons et les numéros excédentaires ne correspondant à aucun commentaire.
- **Export structuré (`letter_export`)** : génère une lettre de réponse Markdown contenant `#`, évaluateur, commentaire original, réponse d'auteur et un tableau récapitulatif de couverture.
- **Persistance locale déterministe** : enregistre optionnellement les commentaires analysés et artefacts d'audit dans `.response-letter` sous la racine configurée.

## Fonctionnement

![dsh-response-letter parsing, checking, and export workflow](docs/assets/dsh-response-letter-flow-v5-light.svg)

`letter_parse` segmente le texte brut selon les en-têtes d'évaluateurs et les marqueurs numériques (ou par paragraphes avec avertissement explicite). `letter_check` rapproche les numéros analysés de vos réponses brouillons pour détecter les réponses manquantes, courtes (`<20` caractères), dupliquées ou orphelines. `letter_export` génère la lettre Markdown finale et son tableau de couverture.

## Commandes, outils et interface

| Outil | Objectif | Sortie clé |
|---|---|---|
| `letter_parse` | Découper les commentaires bruts en éléments numérotés (`1..N`) | Sections d'évaluateurs, commentaires numérotés, avertissements |
| `letter_check` | Vérifier couverture et longueur des réponses brouillons | Numéros manquants, courts (`<20` car.), dupliqués et en trop |
| `letter_export` | Exporter les réponses vérifiées en Markdown | Tableau de réponses (`#`, évaluateur, commentaire, réponse) + couverture |

## Configuration

Les options principales incluent `enabled` (`true`), `root` (`.response-letter`), `workspaceRoot` (`process.cwd()`), `maxChars` (`1000000`) et `persist` (`true`). Voir [docs/configuration.md](docs/configuration.md) pour le schéma complet.

## Limites de sécurité, permissions et limitations connues

- **Exécution strictement locale** : aucune requête réseau ; analyse, validation et export se font en mémoire sur les données locales.
- **Plafond de taille d'entrée** : les entrées dépassant `maxChars` (par défaut `1 000 000` caractères) sont rejetées.
- **Persistance limitée à l'espace de travail** : lorsque `persist` est actif, les artefacts sont écrits uniquement dans `root` sous `workspaceRoot`.
- **Segmentation heuristique** : une prose sans titres ni numéros déclenche un découpage par paragraphe avec avertissement ; vérifiez le nombre d'éléments avant de rédiger.

## Compatibilité

- **DeepSeek Harness** : `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode PTC par défaut `0.4.1-alpha.1`)
- **Node.js** : `^24.22.3 || >=26.13.1`
- **Dépendances peer** : `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`, `@perrylink/dsh-core`
- **Dépendances d'exécution** : aucune (zéro dépendance)

## Extensions et utilisation avancée

- **Associer à `dsh-research-skills`** : utilisez la compétence SOP `reviewer-response` pour imposer la boucle complète analyse → rédaction → vérification → export.
- **Associer à `dsh-research-report`** : consignez les exports vérifiés dans la piste d'audit de session pour la relecture des co-auteurs.

## FAQ

**`letter_parse` gère-t-il les lettres bilingues ou en chinois ?**
Oui. Il reconnaît `审稿人 2` ainsi que les marqueurs anglais tels que `Reviewer 1`, `Referee #2`, `R1`, `Comment 3:` et `Q4:`.

**Qu'est-ce qu'une réponse « courte » dans `letter_check` ?**
Toute réponse de moins de 20 caractères est signalée afin de repérer les réponses provisoires comme « Done » ou « Fixed » avant soumission.

**`letter_export` modifie-t-il mon manuscrit ?**
Non. Il génère uniquement la lettre de réponse Markdown et les artefacts optionnels sous `.response-letter`.

## Écosystème et interopérabilité

`dsh-response-letter` s'intègre à `dsh-research-core`, `dsh-research-skills` (`reviewer-response`) et `dsh-research-report`. Parcourez toute la famille PerryLink dans [docs/family.md](docs/family.md).

## Développement et licence

```bash
pnpm install
pnpm test
pnpm run build
```

Distribué sous licence [Apache-2.0](LICENSE).
