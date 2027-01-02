# dsh-response-letter

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**査読コメントを解析し、逐条回答のカバレッジを監査して、構造化された回答書をエクスポートします。**

![dsh-response-letter tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-response-letter-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応）· Node `^24.22.3 || >=26.13.1` · Apache-2.0 · ランタイム依存なし
<!-- /automd:compat -->

### まずはここから

> `./decision-letter.txt` に対して `letter_parse` を実行して全査読コメントに番号を振り、`letter_check` で回答ドラフトを監査してください。

## 概要

`dsh-response-letter` は、査読決定メールの原文を番号付きコメント一覧へ変換し、すべての指摘に実質的な回答があるかを検証したうえで、カバレッジ集計表付きの提出用 Markdown 回答書を出力します。ネットワーク通信もランタイム依存もゼロで、ワークスペース内で完結するため、再投稿前の回答漏れや番号重複を防げます。

## クイックスタート

本プラグインと共有コア peer パッケージをインストールします。

```bash
dsh plugin --profile <name> add dsh-research-core dsh-response-letter
```

DeepSeek Harness 設定で有効化します。

```yaml
plugins:
  "dsh-response-letter":
    enabled: true
    root: ".response-letter"
    persist: true
```

チャットで最初のプロンプト（`./decision-letter.txt を letter_parse で解析し、letter_check で回答ドラフトを監査してください`）を試し、最後に `letter_export` で回答書を出力します。

## 主な機能

- **多形式コメント解析（`letter_parse`）**：英語・中国語の査読者見出し（`Reviewer 1`、`Referee #2`、`审稿人 2`、`R1`）と番号表記（`1.`、`2)`、`Comment 3:`、`Q4:`）を検出し、安定した通し番号 `1..N` を付与します。見出しがない場合は警告付きで段落分割にフォールバックします。
- **カバレッジ・品質監査（`letter_check`）**：未回答番号、20 文字未満の短すぎる回答、重複番号、解析コメントに対応しない余剰番号を検出します。
- **構造化エクスポート（`letter_export`）**：`#`・査読者・元コメント・著者回答と冒頭のカバレッジ集計表を含む Markdown 回答書を生成します。
- **決定的なローカル永続化**：任意で解析結果と監査成果物をワークスペース内の `.response-letter` に保存します。

## 仕組み

![dsh-response-letter parsing, checking, and export workflow](docs/assets/dsh-response-letter-flow-v5-light.svg)

`letter_parse` が査読者見出しと項目マーカーで原文を分割して正規化済み番号配列を出力し、`letter_check` がドラフト回答と照合して欠落・短文（`<20` 文字）・重複・孤立回答を報告します。最後に `letter_export` が検証済みの質疑ペアとカバレッジ表を Markdown として出力します。

## コマンド・ツール・UI

| ツール | 用途 | 主な出力 |
|---|---|---|
| `letter_parse` | 査読コメント原文を通し番号項目（`1..N`）へ解析 | 査読者セクション、番号付きコメント、フォールバック警告 |
| `letter_check` | 回答ドラフトのカバレッジと文字数を検証 | 欠落・短文（`<20` 文字）・重複・余剰番号 |
| `letter_export` | 検証済みの逐条回答を Markdown で出力 | 回答表（`#`、査読者、コメント、回答）+ カバレッジ表 |

## 設定

主な設定項目は `enabled`（`true`）、`root`（`.response-letter`）、`workspaceRoot`（`process.cwd()`）、`maxChars`（`1000000`）、`persist`（`true`）です。完全なスキーマは [docs/configuration.md](docs/configuration.md) を参照してください。

## セキュリティ境界・権限・既知の制限

- **ローカル完結**：ネットワーク通信は一切行わず、解析・検証・出力はすべてローカルプロセス内で実行されます。
- **入力サイズ上限**：`maxChars`（デフォルト `1,000,000` 文字）を超える入力はメモリ保護のため拒否されます。
- **ワークスペース内永続化**：`persist` が有効な場合、成果物は `workspaceRoot` 配下の `root` にのみ書き込まれます。
- **ヒューリスティック分割**：見出しや番号のない自由文は警告付きで段落分割されるため、回答作成前に解析件数を確認してください。

## 互換性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応）
- **Node.js**：`^24.22.3 || >=26.13.1`
- **Peer 依存**：`dsh-research-core ^0.1.0`、`@deepseek-ai/cordis`、`@deepseek-ai/schemastery`、`@perrylink/dsh-core`
- **ランタイム依存**：なし（ゼロ依存）

## 拡張と高度な使い方

- **`dsh-research-skills` と併用**：`reviewer-response` SOP スキルにより「解析 → 起草 → 監査 → 出力」の一貫フローを強制できます。
- **`dsh-research-report` と併用**：検証済み回答書の出力をセッション監査証跡に記録し、共著者レビューに活用できます。

## よくある質問

**`letter_parse` は中国語やバイリンガルの査読レターにも対応していますか？**
はい。`审稿人 2` のほか、`Reviewer 1`、`Referee #2`、`R1`、`Comment 3:`、`Q4:` などの英語表記を認識します。

**`letter_check` で「短文（short）」と判定される基準は何ですか？**
20 文字未満の回答が対象となり、「Done」「Fixed」のような仮回答を提出前に検出できます。

**`letter_export` は原稿ファイルを書き換えますか？**
いいえ。Markdown 回答書と `.response-letter` 配下の任意成果物のみを生成します。

## エコシステムと相互運用性

`dsh-response-letter` は `dsh-research-core`、`dsh-research-skills`（`reviewer-response`）、`dsh-research-report` と連携します。PerryLink プラグイン一覧は [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```bash
pnpm install
pnpm test
pnpm run build
```

[Apache-2.0](LICENSE) ライセンスの下で公開されています。
