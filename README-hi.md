<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-response-letter/main/docs/assets/dsh-response-letter-tool-card-2026-12-13.png" width="100%" alt="dsh-response-letter का वास्तविक टूल-परिणाम कार्ड: DeepSeek Harness Web UI में letter_check कॉल खुला हुआ, उसके इनपुट आर्ग्युमेंट और उत्तर-कवरेज जाँच (letter_check: 2/2 उत्तरित = 100%, missing 0, too short 0, extra 0; उसी टर्न का letter_parse Reviewer 1 के 2 क्रमांकित कमेंट पढ़ता है और letter_export कवरेज टेबल के साथ बिंदु-वार Markdown पत्र बनाता है)">

<sub>वास्तविक स्क्रीनशॉट (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): <code>letter_check</code> टूल-परिणाम का Web UI रेंडर — इनपुट रिपॉज़िटरी के `test/runtime-tools.spec.ts` के इनलाइन समीक्षा/उत्तर fixtures है और आउटपुट उत्तर-कवरेज जाँच (letter_check: 2/2 उत्तरित = 100%, missing 0, too short 0, extra 0; उसी टर्न का letter_parse Reviewer 1 के 2 क्रमांकित कमेंट पढ़ता है और letter_export कवरेज टेबल के साथ बिंदु-वार Markdown पत्र बनाता है)। सत्र वास्तविक टूल-आउटपुट से बनाए fixture से लोड हुआ, कोई mockup नहीं।</sub>

# dsh-response-letter

वर्तमान संस्करण `0.1.13`।

**हर रिव्यूअर कमेंट का जवाब — और नंबर से सिद्ध।**

*रिव्यूअर कमेंट्स (Reviewer/Referee/审稿人 हेडर, नंबर वाला या पैराग्राफ़ मोड) पढ़कर पॉइंट-बाय-पॉइंट लेटर को रिस्पॉन्स नंबर से जाँचता है (छूटे, बहुत छोटे, अतिरिक्त, डुप्लिकेट) और कवरेज टेबल के साथ Markdown लेटर एक्सपोर्ट करता है।*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## यह क्या करता है

- **`letter_parse`** — `Reviewer 1`, `Referee #2`, `审稿人 2`, `R1` हेडर और नंबर वाले मार्कर (`1.`, `2)`, `Comment 3:`, `Q4:`) पहचानता है और हर कमेंट को एक **ग्लोबल नंबर** (यही नंबर रिस्पॉन्स में देना होता है), रिव्यूअर लेबल और कैरेक्टर लोकेटर देता है। नंबरिंग न मिलने पर स्पष्ट चेतावनी के साथ पैराग्राफ़ मोड पर चला जाता है।
- **`letter_check`** — रिस्पॉन्स नंबरों को कमेंट नंबरों से मिलाता है और बताता है: छूटे नंबर, 20 अक्षरों से छोटी रिस्पॉन्स, डुप्लिकेट रिस्पॉन्स नंबर, और ऐसी रिस्पॉन्स जो किसी कमेंट में मौजूद ही नहीं ऐसा नंबर देती हैं।
- **`letter_export`** — Markdown टेबल (#, रिव्यूअर, कमेंट, रिस्पॉन्स), जिसमें बिना जवाब वाले पॉइंट बोल्ड होते हैं, और कवरेज टेबल भी। डिलीवरेबल Markdown है; कुछ भी ई-मेल या अपलोड नहीं होता।

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-response-letter/main/docs/assets/dsh-response-letter-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-response-letter/main/docs/assets/dsh-response-letter-flow-v5-light.svg" width="100%" alt="dsh-response-letter संरचना: रिव्यूअर कमेंट्स ग्लोबल नंबर 1..N वाले कमेंट्स में बदलते हैं, पॉइंट-बाय-पॉइंट लेटर रिस्पॉन्स नंबर से मिलाया जाता है (छूटा, 20 अक्षरों से छोटा, अतिरिक्त, डुप्लिकेट), और नतीजा कवरेज गिनती प्लस Markdown लेटर है; आरेख के लेबल असली टूल, मार्कर और फ़ील्ड नाम हैं, इसलिए पाँचों भाषाएँ एक ही चित्र इस्तेमाल करती हैं">
</picture>

*संरचना: पार्स → जाँच → एक्सपोर्ट; `coverage` और `findings[]` जाँच के दो आउटपुट हैं, और `letter_export` सिर्फ़ Markdown बनाता है। आरेख के अंदर के लेबल असली टूल, मार्कर और फ़ील्ड नाम हैं, इसलिए वही चित्र पाँचों भाषाओं के काम आता है।*

README का hero अब **वास्तविक टूल-परिणाम स्क्रीनशॉट** है, `docs/assets/dsh-response-letter-tool-card-2026-12-13.png`: `letter_check` रिपॉज़िटरी के `test/runtime-tools.spec.ts` के इनलाइन समीक्षा/उत्तर fixtures पर वास्तव में चलाया गया (स्थानीय रूप से `tool.execute()` + `tool.output.render()`; इनपुट और provider उत्तर रिपॉज़िटरी के टेस्ट fixtures या बंडल संसाधनों से हैं, और इनपुट निर्माण पास के `capture.json` में दर्ज है); इसका आउटपुट `make-session.mjs` से होस्ट द्वारा सत्यापित v4 सत्र fixture बनाया गया, अलग `DSH_HOME` में DSH dsh-v0.3.0-rc.1 Web UI ने उसे रेंडर किया और Playwright से स्क्रीनशॉट लिया गया (2026-12-13; कैप्चर पाइपलाइन: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md))। पुराने प्रोग्रामेटिक hero, फ़्लो डायग्राम और डेमो चित्र बाहरी लिंक के लिए `docs/assets/` में बने रहते हैं और इलस्ट्रेटिव mockups ही हैं।

## यह क्या नहीं करता

- **पर्याप्तता का फ़ैसला नहीं।** कवरेज नंबर वाले जवाब गिनता है; यह नहीं बताता कि जवाब विश्वसनीय, विनम्र या साक्ष्य-आधारित है।
- **रिव्यूअर टेक्स्ट में बदलाव नहीं।** कमेंट्स जैसे हैं वैसे ही रखे जाते हैं; जवाब लेखक लिखता है।
- **DOCX/PDF नहीं।** `.md`/`.txt` में बदलें (PDF टेक्स्ट: `dsh-doc-anchor`)।
- **सबमिशन नहीं।** जर्नल सिस्टम को छूता ही नहीं।
- **AI से बना रिबटल नहीं।** प्लगइन सिर्फ़ पार्स और चेक करता है; शब्द लेखक के ही रहते हैं।

## नंबरिंग कैसे काम करती है

कमेंट्स दस्तावेज़ के क्रम में सभी रिव्यूअरों के बीच 1..N नंबर पाते हैं (हर रिव्यूअर के लिए अलग नहीं)। रिस्पॉन्स लेटर को वही ग्लोबल नंबर देने होते हैं। अगर लेटर अपनी अलग प्रति-रिव्यूअर नंबरिंग इस्तेमाल करता है तो नंबर मेल नहीं खाएँगे और चेक अनुमान लगाने के बजाय यही बताता है।

## टूल्स

### `letter_parse`

`{ text? | path?, persist? }` → `{ ok, parse: {comments, reviewers, mode, warnings}, evidenceId?, recordPath? }`.

### `letter_check`

`{ comments? | reviewText? | reviewPath?, letterText? | letterPath? }` → `{ ok, coverage, comments, responses, warnings }`.

### `letter_export`

`{ comments, responses? | letterText?, title? }` → `{ ok, markdown, coverage }`.

### एरर कोड

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `TOO_LARGE` · `UNSUPPORTED_FILE` · `STORE_ERROR`

## संगतता और इंस्टॉल

| | |
|---|---|
| DeepSeek Harness | **`dsh-v0.3.0-rc.4`** (2026-12-18 को सत्यापित); peer `>=0.1.2-rc.1 <0.2.0 \|\| >=0.1.5-alpha.1 <0.2.0 \|\| >=0.1.6-0 <0.2.0 \|\| >=0.1.7-0 <0.2.0 \|\| >=0.2.0-0 <0.4.0-0 \|\| >=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0 \|\| >=0.3.0-0 <0.4.0-0` |
| Node | `^22.19.0 \|\| >=24.9.0` (`24.22.1` पर टेस्टेड), केवल ESM |
| पीयर्स | `@perrylink/dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 \|\| ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 \|\| ~3.20.0-alpha.3` |
| रनटाइम डिपेंडेंसी | **शून्य** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-response-letter
dsh --profile <name> --dump-config | grep dsh-response-letter
```

## कॉन्फ़िगरेशन

| कुंजी | डिफ़ॉल्ट | अर्थ |
|---|---|---|
| `enabled` | `true` | `false` होने पर कुछ भी माउंट नहीं होता |
| `root` | `.response-letter` | स्टोर और रिकॉर्ड की जड़ |
| `workspaceRoot` | `process.cwd()` | रास्ते इसी के अंदर सुलझने चाहिए |
| `maxChars` | `1000000` | अक्षर सीमा (सीमा पार होने पर फेल, कभी काटता नहीं) |
| `persist` | `true` | पार्स किए रिव्यू को REP एविडेंस + रिकॉर्ड के रूप में सहेजता है |

## सुरक्षा सीमाएँ

- रिव्यू और लेटर फ़ाइलों पर सिर्फ़ पढ़ना; लिखना केवल `root` के अंदर।
- `realpath` के ज़रिए कंटेनमेंट सिमलिंक एस्केप को अस्वीकार करता है।
- अक्षर सीमा पार होने पर साफ़ फेल; DOCX/PDF कन्वर्ज़न संकेत के साथ अस्वीकार।
- कमेंट्स को डेटा माना जाता है; उनमें निर्देश जैसा कोई भी टेक्स्ट कभी निष्पादित नहीं होता (प्लगइन में कोई एक्ज़ीक्यूटर नहीं है)।

## मूल्यांकन

![dsh-response-letter मूल्यांकन: इस checkout की असली टेस्ट सूट — 4 फ़ाइलों में 22 टेस्ट पास, जो पार्सिंग, कवरेज, रनटाइम, टूल्स और प्लगइन/पैकेज कॉन्ट्रैक्ट को कवर करते हैं](https://raw.githubusercontent.com/PerryLink/dsh-response-letter/main/docs/assets/dsh-response-letter-demo.gif)

*इलस्ट्रेटिव मॉकअप — वास्तविक कमांड आउटपुट से रेंडर किए गए फ़्रेम; यह स्क्रीनशॉट नहीं है।*

*एनिमेटेड: असली `pnpm exec vitest run --reporter=verbose` आउटपुट और पैकेज गेट (2026-11-21 को दोबारा चलाया गया; आज सूट में 22 टेस्ट हैं)। पार्सिंग और कवरेज स्पष्ट fixtures पर जाँचे जाते हैं; इसमें कुछ भी नेटवर्क को नहीं छूता।*

**22 टेस्ट**: रिव्यूअर हेडर (जिसमें `R1` भी) और CRLF टेक्स्ट के साथ नंबर वाली पार्सिंग, चेतावनी के साथ पैराग्राफ़ फ़ॉलबैक, खाली टेक्स्ट की अस्वीकृति, रिस्पॉन्स निकालना, पूरा/आंशिक कवरेज (छूटा, छोटा, अतिरिक्त), डुप्लिकेट नंबर और डुप्लिकेट एक्सपोर्ट की संगति, रनटाइम (वैध REP रिकॉर्ड, फ़ाइल और टेक्स्ट पाथ, traversal/symlink/DOCX/बहुत बड़े की अस्वीकृति, खराब JSON पेलोड), टूल्स (स्कीमा, parse→check→export एंड-टू-एंड, फ़ेल ब्रांच), प्लगइन कॉन्ट्रैक्ट, पैकेज कॉन्ट्रैक्ट।

कोई बेंचमार्क नहीं बताया गया: यहाँ शुद्धता स्पष्ट फ़ॉर्मैट पर पार्सर का व्यवहार है, जिसे fixtures से जाँचा जाता है; असली रिस्पॉन्स लेटरों का कोई लेबल किया हुआ कॉर्पस नहीं है।

## ज्ञात सीमाएँ (v0.1)

- पार्सर हर नंबर वाली पंक्ति/ब्लॉक में एक कमेंट मानता है; कई बिना नंबर वाले पैराग्राफ़ में फैला कमेंट टूट जाता है।
- प्रति-रिव्यूअर नंबरिंग अपने आप रीमैप नहीं होती; चेक बेमेल बताता है।
- रिस्पॉन्स की गुणवत्ता (लहजा, साक्ष्य) दायरे से बाहर है।
- केवल अंग्रेज़ी/चीनी मार्कर; दूसरी भाषाओं के लिए नए पैटर्न चाहिए।

## लाइसेंस

Apache-2.0. रनटाइम में कोई तृतीय-पक्ष कोड नहीं।

## परिवार और आभार

<details>
<summary>सभी प्लगइन खोलें</summary>

| प्लगइन | स्थिति |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
