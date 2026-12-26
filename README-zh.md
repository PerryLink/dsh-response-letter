# dsh-response-letter

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]() [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[English](README.md) | 简体中文

**解析同行评审意见、核查逐条回复覆盖率，并导出结构化 Markdown 回复信。**

![dsh-response-letter 在 DeepSeek Harness Web UI 中的工具结果卡片](docs/assets/dsh-response-letter-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-alpha.1 <0.5.0-0` · Node `^22.19.0 || >=24.9.0` · Apache-2.0 · 零运行时依赖
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**3,153**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-response-letter)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 简介

`dsh-response-letter` 将原始审稿决定邮件解析为全局编号的意见清单，核查每条审稿意见是否都有实质性回复，并导出带覆盖率汇总表的 Markdown 回复信。全部处理在本地工作区完成，零网络请求、零运行时依赖，帮助作者在返修提交前杜绝漏答、错号或敷衍占位回复。

## 快速上手

安装插件及其共享核心对等依赖：

```bash
dsh plugin --profile <name> add dsh-research-core dsh-response-letter
```

在 DeepSeek Harness 配置中启用插件：

```yaml
plugins:
  "dsh-response-letter":
    enabled: true
    root: ".response-letter"
    persist: true
```

安装后在对话中直接试一句：`用 letter_parse 解析 ./decision-letter.txt 里的全部审稿意见并统一编号，再用 letter_check 核查我的回复草稿覆盖率`（定稿后用 `letter_export` 导出回复信）。

## 核心能力

- **多格式审稿意见解析（`letter_parse`）**：识别中英文审稿人标题（`Reviewer 1`、`Referee #2`、`审稿人 2`、`R1`）及条目标记（`1.`、`2)`、`Comment 3:`、`Q4:`），分配全局连续编号 `1..N`；缺乏结构标记时自动降级为按段落切分并给出明确警告。
- **回复覆盖率与质量核查（`letter_check`）**：检测漏答编号、少于 20 字符的过短回复、重复回复编号以及超出意见清单范围的多余编号。
- **结构化 Markdown 导出（`letter_export`）**：输出包含序号 `#`、审稿人、原意见、作者回复的逐条对照表，并附带顶层覆盖率汇总表。
- **本地可追溯落盘**：开启 `persist` 后自动将解析结果与核查记录保存在工作区 `.response-letter` 目录下。

## 工作原理

![dsh-response-letter 解析、核查与导出流程图](docs/assets/dsh-response-letter-flow-v5-light.svg)

`letter_parse` 按审稿人区块与条目编号对原始文本分段并统一编号（无标记时带警告回退至段落切分）；`letter_check` 将回复草稿编号与解析清单逐一比对，标记缺失、过短（`<20` 字符）、重复和多余条目；`letter_export` 将核查后的问答对渲染为规范 Markdown 回复信及覆盖率表。

## 命令、工具与界面

| 工具 | 用途 | 核心输出 |
|---|---|---|
| `letter_parse` | 将原始审稿意见解析为全局编号条目（`1..N`） | 审稿人分组、编号意见清单、降级警告 |
| `letter_check` | 核查回复草稿的完整性、长度与编号一致性 | 漏答、过短（`<20` 字符）、重复与多余编号列表 |
| `letter_export` | 导出逐条审稿回复信与覆盖率统计表 | Markdown 对照表（`#`、审稿人、意见、回复）+ 覆盖率表 |

## 配置

主要配置项包括 `enabled`（默认 `true`）、`root`（`.response-letter`）、`workspaceRoot`（`process.cwd()`）、`maxChars`（`1000000`）与 `persist`（`true`）。完整参数定义见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **纯本地执行**：不发起任何网络请求，全部解析、核查与导出在本地进程内完成。
- **输入长度上限**：超过 `maxChars`（默认 `1,000,000` 字符）的文本将被拒绝，以防内存占用过高。
- **工作区目录隔离**：启用 `persist` 时仅向 `workspaceRoot` 下的 `root` 目录写入产物。
- **启发式分段边界**：完全无标题和编号的自由文本会触发段落回退警告，起草回复前请人工复核解析条数。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-alpha.1 <0.5.0-0`
- **Node.js**：`^22.19.0 || >=24.9.0`
- **对等依赖**：`dsh-research-core ^0.1.0`、`@deepseek-ai/cordis`、`@deepseek-ai/schemastery`
- **运行时依赖**：无（零依赖）

## 扩展与进阶

- **搭配 `dsh-research-skills`**：启用 `reviewer-response` 技能可自动约束“解析 → 起草 → 核查 → 导出”闭环，防止遗漏任何审稿点。
- **搭配 `dsh-research-report`**：可将最终导出的回复信与覆盖率结果纳入研究审计链路，方便合作者复核。

## FAQ

**`letter_parse` 支持中文审稿意见吗？**
支持。除 `Reviewer 1`、`Referee #2`、`R1`、`Comment 3:`、`Q4:` 外，同样识别 `审稿人 2` 等中文标题格式。

**`letter_check` 中过短回复的判定阈值是多少？**
少于 20 个字符的回复会被标记为过短，用于在返修前拦截“已修改”“Done”等占位文本。

**`letter_export` 会直接修改我的论文原稿吗？**
不会。它仅生成 Markdown 回复信及 `.response-letter` 下的可选落盘文件。

## 生态与互操作

`dsh-response-letter` 与 `dsh-research-core`、`dsh-research-skills`（`reviewer-response`）及 `dsh-research-report` 协同工作。完整 PerryLink 插件家族见 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
pnpm install
pnpm test
pnpm run build
```

基于 [Apache-2.0](LICENSE) 许可证开源。

<!-- automd:footer -->
<!-- /automd:footer -->
