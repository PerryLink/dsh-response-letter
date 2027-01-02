# dsh-response-letter

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]() [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Analise comentários de revisores, audite a cobertura ponto a ponto e exporte uma carta de resposta estruturada.**

![dsh-response-letter tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-response-letter-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^22.19.0 || >=24.9.0` · Apache-2.0 · Zero runtime dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **3,153** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-response-letter); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Visão geral

`dsh-response-letter` transforma e-mails brutos de decisão de revisão por pares em uma lista numerada de comentários, verifica se cada ponto do revisor recebe uma resposta substantiva e exporta uma carta de resposta em Markdown pronta para submissão com uma tabela resumo de cobertura. Tudo é executado localmente dentro do seu espaço de trabalho com zero requisições de rede e zero dependências de execução, evitando comentários ignorados acidentalmente ou numeração duplicada antes da ressubmissão.

## Início rápido

Instale o plugin e seu peer compartilhado do núcleo de pesquisa:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-response-letter
```

Habilite-o na sua configuração do DeepSeek Harness:

```yaml
plugins:
  "dsh-response-letter":
    enabled: true
    root: ".response-letter"
    persist: true
```

Cole uma carta de decisão (ou aponte para um arquivo do espaço de trabalho) e execute `letter_parse`, verifique os rascunhos de resposta com `letter_check` e gere a carta final com `letter_export`.

## Recursos principais

- **Análise multiformato de comentários (`letter_parse`)**: Detecta cabeçalhos de revisores em inglês e chinês (`Reviewer 1`, `Referee #2`, `审稿人 2`, `R1`) e marcadores numerados (`1.`, `2)`, `Comment 3:`, `Q4:`), atribuindo índices globais estáveis `1..N` com um fallback por parágrafos com aviso quando os cabeçalhos estão ausentes.
- **Auditoria de cobertura e qualidade (`letter_check`)**: Sinaliza números de comentário sem resposta, respostas muito curtas com menos de 20 caracteres, números de resposta duplicados e números extras que não correspondem a nenhum comentário analisado.
- **Exportação estruturada (`letter_export`)**: Produz uma carta de resposta limpa em Markdown contendo `#`, revisor, comentário original, resposta do autor e uma tabela resumo de cobertura no topo.
- **Persistência local determinística**: Opcionalmente salva conjuntos de comentários analisados e artefatos de auditoria em `.response-letter` dentro da raiz configurada do espaço de trabalho.

## Como funciona

![dsh-response-letter parsing, checking, and export workflow](docs/assets/dsh-response-letter-flow-v5-light.svg)

`letter_parse` segmenta o texto bruto do revisor por cabeçalhos de seção de revisor e marcadores de itens, emitindo um array normalizado de comentários numerados (ou recorrendo à divisão por parágrafos com aviso explícito). `letter_check` reconcilia os números de comentário analisados com seus rascunhos de resposta, relatando respostas ausentes, curtas (`<20` caracteres), duplicadas ou órfãs. `letter_export` renderiza os pares verificados comentário-resposta junto com uma tabela resumo de cobertura em Markdown.

## Comandos, ferramentas e interface

| Ferramenta | Finalidade | Saída principal |
|---|---|---|
| `letter_parse` | Analisar comentários brutos de revisores em itens numerados globalmente (`1..N`) | Seções de revisores, comentários numerados, avisos de fallback |
| `letter_check` | Verificar cobertura e comprimento dos rascunhos de resposta em relação aos comentários analisados | Números ausentes, curtos (`<20` caracteres), duplicados e extras |
| `letter_export` | Exportar respostas ponto a ponto verificadas em Markdown | Tabela de respostas (`#`, revisor, comentário, resposta) + tabela de cobertura |

## Configuração

As opções principais incluem `enabled` (`true`), `root` (`.response-letter`), `workspaceRoot` (`process.cwd()`), `maxChars` (`1000000`) e `persist` (`true`). Consulte [docs/configuration.md](docs/configuration.md) para o esquema completo e valores padrão.

## Limites de segurança, permissões e limitações conhecidas

- **Execução somente local**: Faz zero requisições de rede; toda análise, validação e exportação acontecem em processo sobre texto local ou arquivos do espaço de trabalho.
- **Limite de tamanho de entrada**: Entradas maiores que `maxChars` (padrão `1,000,000` caracteres) são rejeitadas para evitar uso excessivo de memória.
- **Persistência restrita ao espaço de trabalho**: Quando `persist` está habilitado, artefatos são gravados apenas em `root` relativo a `workspaceRoot`.
- **Segmentação heurística**: Prosa não estruturada sem cabeçalhos de revisor ou marcadores numerados aciona um fallback baseado em parágrafos com aviso; sempre inspecione a contagem analisada antes de redigir respostas.

## Compatibilidade

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0`
- **Node.js**: `^22.19.0 || >=24.9.0`
- **Dependências peer**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`
- **Dependências de execução**: Nenhuma (zero dependências)

## Extensões e uso avançado

- **Combine com `dsh-research-skills`**: Use a habilidade SOP `reviewer-response` para impor um ciclo completo analisar → redigir → verificar → exportar com zero comentários ignorados.
- **Combine com `dsh-research-report`**: Registre exportações verificadas de réplica em uma trilha de auditoria de sessão para revisão de coautores.

## Perguntas frequentes

**O `letter_parse` lida com cartas de revisão bilíngues ou em chinês?**
Sim. Ele reconhece `审稿人 2` junto com marcadores em inglês como `Reviewer 1`, `Referee #2`, `R1`, `Comment 3:` e `Q4:`.

**O que conta como uma resposta "curta" em `letter_check`?**
Qualquer resposta com menos de 20 caracteres é sinalizada para capturar respostas genéricas como "Done" ou "Fixed" antes da submissão.

**O `letter_export` modifica meu arquivo de manuscrito?**
Não. Ele apenas gera a carta de resposta em Markdown e artefatos opcionais em `.response-letter`.

## Ecossistema e interoperabilidade

`dsh-response-letter` integra-se com `dsh-research-core`, `dsh-research-skills` (`reviewer-response`) e `dsh-research-report`. Navegue por toda a família de plugins PerryLink em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```bash
pnpm install
pnpm test
pnpm run build
```

Licenciado sob a licença [Apache-2.0](LICENSE).

<!-- automd:footer -->
<!-- /automd:footer -->
