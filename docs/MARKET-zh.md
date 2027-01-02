# 审稿回复信（`dsh-response-letter`）

> 面向 DeepSeek Harness 的审稿回复核验插件：解析中英文审稿人意见并统一全局编号，核查逐条回复覆盖率（缺失、过短、重复、多余），并导出附带覆盖率统计表的 Markdown 回复信。

## 适用人群与场景

- **大修 / 小修返稿**：将零散的审稿决定邮件解析为 `1..N` 全局编号条目，避免漏答某位审稿人的子问题。
- **多作者协同校对**：通过 `letter_check` 自动标出未回复编号、少于 20 字符的敷衍占位回复、重复编号与孤立编号。
- **投稿前结构化输出**：用 `letter_export` 生成可直接提交的 Markdown 回复信与覆盖率统计表，并可选落盘 REP 证据记录。

## 核心工具

- `letter_parse`：识别中英文审稿人标题（`Reviewer 1`、`Referee #2`、`审稿人 2`、`R1`）与编号标记，无标题时附警告按段落切分。
- `letter_check`：对照已解析意见核验草稿覆盖率与回复长度。
- `letter_export`：渲染逐条问答表格与顶部覆盖率汇总表。

## 快速安装

```bash
dsh plugin --profile <name> add dsh-research-core dsh-response-letter
```

可搭配 `dsh-research-skills`（`reviewer-response` SOP）与 `dsh-research-report` 实现端到端审稿回复与审计留痕。

## 安全与权限边界

- 纯本地执行，零网络请求、零运行时依赖。
- 受 `maxChars`（默认 `1,000,000` 字符）上限保护，防止超大输入耗尽内存。
- 启用 `persist` 时，产物仅写入工作区内的 `.response-letter` 目录，不修改原稿文件。
- 兼容 DSH `>=0.4.0-rc.1 <0.5.0-0` 与 Node `^24.22.3 || >=26.13.1`；Apache-2.0 开源协议。
