# dsh-response-letter

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**심사위원 의견을 파싱하고 항목별 답변 커버리지를 감사한 뒤 구조화된 답변서를 내보냅니다.**

![dsh-response-letter tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-response-letter-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC 기본 모드 호환) · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · 런타임 의존성 없음
<!-- /automd:compat -->

### 먼저 해보기

> `./decision-letter.txt`에 `letter_parse`를 실행해 모든 심사위원 의견에 번호를 매긴 뒤, `letter_check`로 내 답변 초안을 감사해 주세요.

## 개요

`dsh-response-letter`는 원본 동료심사 결정 메일을 번호가 매겨진 의견 목록으로 변환하고, 모든 심사 항목에 실질적인 답변이 작성되었는지 검증한 뒤 커버리지 요약 표가 포함된 제출용 Markdown 답변서를 내보냅니다. 네트워크 요청과 런타임 의존성 없이 로컬 워크스페이스에서만 실행되므로 재투고 전 의견 누락이나 번호 중복을 방지합니다.

## 빠른 시작

플러그인과 공용 코어 peer 패키지를 함께 설치합니다.

```bash
dsh plugin --profile <name> add dsh-research-core dsh-response-letter
```

DeepSeek Harness 설정에서 활성화합니다.

```yaml
plugins:
  "dsh-response-letter":
    enabled: true
    root: ".response-letter"
    persist: true
```

채팅에서 첫 프롬프트(`letter_parse로 ./decision-letter.txt의 심사위원 의견에 번호를 매기고 letter_check로 답변 초안을 감사해 주세요`)를 실행한 뒤 `letter_export`로 최종 표를 내보내세요.

## 핵심 기능

- **다중 형식 의견 파싱 (`letter_parse`)**: 영문 및 중문 심사위원 제목(`Reviewer 1`, `Referee #2`, `审稿人 2`, `R1`)과 번호 표기(`1.`, `2)`, `Comment 3:`, `Q4:`)를 인식해 전역 번호 `1..N`을 부여하며, 제목이 없으면 경고와 함께 문단 분할로 폴백합니다.
- **커버리지 및 품질 감사 (`letter_check`)**: 미응답 번호, 20자 미만의 지나치게 짧은 답변, 중복 응답 번호, 파싱된 의견과 일치하지 않는 여분 번호를 표시합니다.
- **구조화 내보내기 (`letter_export`)**: `#`, 심사위원, 원문 의견, 저자 답변과 상단 커버리지 요약 표를 포함한 깔끔한 Markdown 답변서를 생성합니다.
- **결정적 로컬 영속화**: 설정된 워크스페이스 루트 내 `.response-letter`에 파싱 결과와 감사 산출물을 선택 저장할 수 있습니다.

## 동작 방식

![dsh-response-letter parsing, checking, and export workflow](docs/assets/dsh-response-letter-flow-v5-light.svg)

`letter_parse`가 심사위원 구획 제목과 항목 마커를 기준으로 원문을 분할해 정규화된 번호 배열을 만들고, `letter_check`가 답변 초안과 대조해 누락·단문(`<20`자)·중복·고아 답변을 보고합니다. `letter_export`는 검증된 질의응답 쌍과 커버리지 요약 표를 Markdown으로 렌더링합니다.

## 명령어, 도구 및 UI

| 도구 | 용도 | 주요 출력 |
|---|---|---|
| `letter_parse` | 원문 심사위원 의견을 전역 번호 항목(`1..N`)으로 파싱 | 심사위원 구획, 번호별 의견, 폴백 경고 |
| `letter_check` | 파싱된 의견 대비 답변 초안의 커버리지와 길이 검증 | 누락, 단문(`<20`자), 중복, 여분 번호 |
| `letter_export` | 검증된 항목별 답변을 Markdown으로 내보내기 | 답변 표(`#`, 심사위원, 의견, 답변) + 커버리지 표 |

## 설정

주요 옵션은 `enabled`(`true`), `root`(`.response-letter`), `workspaceRoot`(`process.cwd()`), `maxChars`(`1000000`), `persist`(`true`)입니다. 전체 스키마와 기본값은 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 보안 경계, 권한 및 알려진 제한 사항

- **로컬 전용 실행**: 네트워크 요청을 전혀 보내지 않으며 모든 파싱·검증·내보내기가 로컬 프로세스에서 수행됩니다.
- **입력 크기 상한**: 과도한 메모리 사용을 막기 위해 `maxChars`(기본 `1,000,000`자)를 초과하는 입력은 거부됩니다.
- **워크스페이스 범위 저장**: `persist` 활성화 시 산출물은 `workspaceRoot` 기준 `root` 경로에만 기록됩니다.
- **휴리스틱 분할 주의**: 심사위원 제목이나 번호 마커가 없는 비정형 본문은 경고와 함께 문단 분할로 폴백되므로 답변 작성 전 파싱 건수를 확인하세요.

## 호환성

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC 기본 모드 호환)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **Peer 의존성**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`, `@perrylink/dsh-core`
- **런타임 의존성**: 없음(제로 의존성)

## 확장 및 고급 사용법

- **`dsh-research-skills`와 연계**: `reviewer-response` SOP 스킬을 사용하면 파싱 → 초안 작성 → 감사 → 내보내기 전체 루프를 누락 없이 강제할 수 있습니다.
- **`dsh-research-report`와 연계**: 검증된 답변서 내보내기 결과를 세션 감사 추적 기록에 남겨 공저자 검토에 활용할 수 있습니다.

## 자주 묻는 질문

**`letter_parse`가 중문 또는 이중언어 심사 서신도 처리할 수 있나요?**
네. `Reviewer 1`, `Referee #2`, `R1`, `Comment 3:`, `Q4:`와 함께 `审稿人 2` 같은 중문 표기도 인식합니다.

**`letter_check`에서 '단문(short)' 답변 기준은 무엇인가요?**
20자 미만인 답변을 모두 표시해 "Done"이나 "Fixed" 같은 임시 문구가 제출 전에 걸러지도록 합니다.

**`letter_export`가 원고 파일을 수정하나요?**
아니요. Markdown 답변서와 `.response-letter` 아래 선택적 산출물만 생성합니다.

## 생태계 및 상호운용성

`dsh-response-letter`는 `dsh-research-core`, `dsh-research-skills`(`reviewer-response`), `dsh-research-report`와 연동됩니다. 전체 PerryLink 플러그인 목록은 [docs/family.md](docs/family.md)에서 확인하세요.

## 개발 및 라이선스

```bash
pnpm install
pnpm test
pnpm run build
```

[Apache-2.0](LICENSE) 라이선스로 배포됩니다.
