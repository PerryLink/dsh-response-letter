# dsh-response-letter

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**解析審稿人意見、稽核逐條回覆覆蓋率，並匯出結構化審稿回覆信。**

![dsh-response-letter tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-response-letter-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式）· Node `^24.22.3 || >=26.13.1` · Apache-2.0 · 零執行期依賴
<!-- /automd:compat -->

### 首次體驗

> 對 `./decision-letter.txt` 執行 `letter_parse` 為所有審稿意見統一編號，再用 `letter_check` 稽核回覆草稿。

## 概覽

`dsh-response-letter` 將原始同行評審決定郵件轉換為統一編號的意見清單，驗證每條審稿意見都獲得實質回覆，並匯出附帶覆蓋率統計表的可直接提交 Markdown 回覆信。全部流程在本地工作區內執行，零網路請求、零執行期依賴，避免重投前漏答意見或編號重複。

## 快速上手

安裝本外掛及其共用核心 peer 套件：

```bash
dsh plugin --profile <name> add dsh-research-core dsh-response-letter
```

於 DeepSeek Harness 設定中啟用：

```yaml
plugins:
  "dsh-response-letter":
    enabled: true
    root: ".response-letter"
    persist: true
```

在對話中輸入首條指令：`對 ./decision-letter.txt 執行 letter_parse 為審稿意見編號，並用 letter_check 稽核回覆草稿`（最後以 `letter_export` 匯出最終回覆表）。

## 核心能力

- **多格式意見解析（`letter_parse`）**：自動識別中英文審稿人標題（`Reviewer 1`、`Referee #2`、`审稿人 2`、`R1`）與編號標記（`1.`、`2)`、`Comment 3:`、`Q4:`），分配穩定全域序號 `1..N`，無標題時會帶警告降級為段落切分。
- **覆蓋率與品質稽核（`letter_check`）**：標出未回覆編號、少於 20 字元的過短回覆、重複回覆編號，以及無法對應任何已解析意見的多餘編號。
- **結構化匯出（`letter_export`）**：產出整潔的 Markdown 回覆信，內含 `#`、審稿人、原始意見、作者回覆及頂部覆蓋率彙總表。
- **確定性本地持久化**：可選擇將解析結果與稽核產物儲存在工作區內的 `.response-letter` 目錄。

## 運作原理

![dsh-response-letter parsing, checking, and export workflow](docs/assets/dsh-response-letter-flow-v5-light.svg)

`letter_parse` 依審稿人分段標題與條目標記切分原始文字，輸出標準化編號意見陣列（若缺少標題則附帶明確警告按段落切分）；`letter_check` 將意見編號與回覆草稿逐一對帳，回報缺失、過短（`<20` 字元）、重複或孤立回覆；`letter_export` 將核驗通過的問答對與覆蓋率統計表渲染為 Markdown。

## 指令、工具與介面

| 工具 | 用途 | 核心輸出 |
|---|---|---|
| `letter_parse` | 將原始審稿意見解析為全域編號清單（`1..N`） | 審稿人分組、編號意見、降級警告 |
| `letter_check` | 核驗回覆草稿的覆蓋率與字數 | 缺失、過短（`<20` 字元）、重複與多餘編號 |
| `letter_export` | 將通過核驗的逐條回覆匯出為 Markdown | 回覆表（`#`、審稿人、意見、回覆）+ 覆蓋率表 |

## 設定

主要選項包含 `enabled`（`true`）、`root`（`.response-letter`）、`workspaceRoot`（`process.cwd()`）、`maxChars`（`1000000`）與 `persist`（`true`）。完整設定結構請見 [docs/configuration.md](docs/configuration.md)。

## 安全邊界、權限與已知限制

- **純本地執行**：不發起任何網路請求；解析、驗證與匯出皆於本機處理程序內完成。
- **輸入長度上限**：超過 `maxChars`（預設 `1,000,000` 字元）的輸入將被拒絕，以防記憶體過載。
- **工作區範圍寫入**：啟用 `persist` 時，產物僅寫入相對於 `workspaceRoot` 的 `root` 目錄。
- **啟發式分段限制**：缺少審稿人標題或編號標記的純散文會觸發帶警告的段落切分，草擬回覆前請先核對解析條數。

## 相容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式）
- **Node.js**：`^24.22.3 || >=26.13.1`
- **Peer 依賴**：`dsh-research-core ^0.1.0`、`@deepseek-ai/cordis`、`@deepseek-ai/schemastery`、`@perrylink/dsh-core`
- **執行期依賴**：無（零依賴）

## 擴充與進階用法

- **搭配 `dsh-research-skills`**：使用 `reviewer-response` SOP 技能強制執行「解析 → 草擬 → 稽核 → 匯出」完整閉環。
- **搭配 `dsh-research-report`**：將通過核驗的回覆匯出記錄納入會話稽核軌跡，方便共同作者審閱。

## 常見問題

**`letter_parse` 支援中英雙語或中文審稿信嗎？**
支援。可同時識別 `审稿人 2` 以及 `Reviewer 1`、`Referee #2`、`R1`、`Comment 3:`、`Q4:` 等英文標記。

**`letter_check` 如何判定「過短」回覆？**
凡少於 20 字元的回覆都會被標記，避免提交前遺留「Done」「已修改」等敷衍佔位文字。

**`letter_export` 會修改我的稿件原檔嗎？**
不會。僅會產生 Markdown 回覆信，並依設定在 `.response-letter` 下寫入輔助產物。

## 生態與互通性

`dsh-response-letter` 與 `dsh-research-core`、`dsh-research-skills`（`reviewer-response`）及 `dsh-research-report` 深度整合。完整 PerryLink 外掛家族目錄見 [docs/family.md](docs/family.md)。

## 開發與授權

```bash
pnpm install
pnpm test
pnpm run build
```

採用 [Apache-2.0](LICENSE) 授權條款。
