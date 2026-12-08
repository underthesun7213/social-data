# H&M 프로젝트 v2 평가 (강사 시점 모의 채점)

평가 대상 (모두 v2):
- 발표 덱: `presentation/hm_retention_deck_en_v2.pdf` (본문 pp. 1–30, 부록 pp. 31–53)
- 스피커 스크립트: `presentation/hm_speaker_script_en_v2.docx`
- Phase 4 보고서: `report/phase4/hm_phase4_final_report_v2.docx` (Word 기준 15쪽, 6,442단어)

채점 기준: `report/reference/course_rubrics.txt`의 Phase 4 루브릭(100점), `course_template_phase1-4.txt`의 Phase 4 지침, `make_report.py` 6.3절에 정리된 Phase 1–3 강사 피드백 8개 항목.

> 요약: **예상 점수 약 82/100 (범위 78–86).** 분석이 탄탄하고(검열 처리, 통제 변수, 효과크기), 성찰과 피드백 대응도 좋습니다. 감점은 주로 세 군데에서 나옵니다. ① 덱이 같은 결과를 "Cause"라고 부르는데 보고서는 "인과가 아니다"라고 말합니다. ② 4.8pp 헤드라인은 코호트 3개(9–11월)에만 기대고 있고, 계절성(블랙프라이데이)을 점검할 수 있었는데 하지 않았습니다. ③ ROI가 한 번도 돈으로 계산되지 않았고, 추천 2·3은 규모 추정이 아예 없습니다.

---

## 1. 루브릭별 예상 점수

| 기준 | 배점 | 예상 | 한 줄 평 |
|---|---|---|---|
| a) 보고서 명료성과 구조 | 20 | **17** | 템플릿 섹션을 모두 갖췄고 분량도 맞습니다. 다만 자리표시자, 내부 수치 불일치, 밀도 높은 문단이 남아 있습니다. |
| b) 분석과 결과 | 30 | **25** | 방법은 우수합니다. 헤드라인의 근거가 얇고, 표본 대표성과 계절성을 더 따져 봐야 합니다. |
| c) 추천 | 30 | **23** | 실행 가능하고 테스트 설계까지 좋습니다. ROI·비용이 정량화되지 않았고, 추천 3의 논리가 약합니다. |
| d) 성찰 | 20 | **17** | 도전–대응–교훈 표, AI 사용 공개, 피드백 대응이 좋습니다. 헤드라인에 대한 자기비판이 부족합니다. |
| **합계** | 100 | **82** | |

### a) 보고서 명료성과 구조 — 17/20
1. **좋은 점: 템플릿을 거의 그대로 충족합니다.** Executive Summary(1쪽, p.1) → Introduction(2.1–2.3, Phase 3 이후 변경 포함) → Methodology(3.1–3.5, 변경표 Table 4) → Findings(RQ별 Result/Test/Meaning/Caveat 반복 구조) → Recommendations(Table 5, 5.1, 5.2) → Reflection(Table 7, 6.1–6.3) → Conclusion(7) → 부록 A–D 순서입니다. 본문과 부록을 합쳐 15쪽으로 "10–15 pages" 상한에 딱 맞습니다. 그림 8개와 표 8개에 모두 번호와 캡션이 붙어 있습니다.
2. **감점: 마무리가 안 된 흔적이 있습니다.** 표지에 `Team: [team members]` 자리표시자가 그대로 남아 있습니다(p.1, 3번째 줄). 제출본이라면 바로 눈에 띄는 결함입니다.
3. **감점: 보고서 안에서 수치가 서로 다릅니다.** 3.3에는 "the maximum VIF is 2.1 in both logistic models"라고 썼는데, 부록 A의 M1 행에는 "max VIF 1.8"이 있습니다. Figure 2 캡션은 "n = 25,060 to 52,127"인데 덱 App. L(p.45)은 "25,060 to 51,185"입니다. 표본의 온라인 비중 비교 대상도 Exec Summary는 "about 30% for the group"(FY2025 수치)이고, 덱 p.49는 같은 기간의 "14.5–28%"입니다.
4. **감점: 가독성이 떨어지는 곳이 있습니다.** 4장 도입 문단(Findings 첫 문단)은 한 문단에 기술통계, 매출 분해, 신규고객 수, 좌측 검열 이야기가 다 들어가 있어 약 250단어입니다. 소제목 번호도 "RQ 1.1…RQ 2.3" 다음에 갑자기 "4.7 Synthesis"가 나옵니다. 부록 D의 Fader et al.(2005)와 Shadish et al.(2002)은 본문 어디에서도 인용되지 않습니다.

### b) 분석과 결과 — 25/30
1. **좋은 점: 방법론이 수업 수준을 넘습니다.** 신규고객을 12개월 lookback으로 정의해 좌측 검열을 처리했고, 관측 가능한 고객만 분모로 써서 우측 검열을 처리했습니다. Kaplan–Meier와 조건부 30일 복귀확률을 썼고, 로지스틱으로 혼합 효과를 통제했으며, 큰 n에서는 p 대신 효과크기(V, η², OR)를 읽었습니다. 6개월 lookback 민감도(−12.4pp → −4.8pp, 덱 p.45)를 보고하면서 자기 결과를 스스로 줄인 점은 강사가 높이 평가할 부분입니다.
2. **좋은 점: 기대가 틀린 결과도 그대로 보고했습니다.** 보고서 2.3 "Not supported"와 RQ 1.3·2.2·2.3이 그렇습니다. 기초 생필품 가설, 옴니 고객 바스켓 가설, 55+ 매장 의존 가설이 기각됐고, RQ 2.2에서는 lapse 승산비가 7에서 1.3으로 줄었습니다. 이런 보고가 분석의 신뢰도를 높입니다.
3. **감점: 헤드라인(35.8% → 31.0%)이 얇습니다.** 비교 가능한 코호트가 3개뿐입니다. `hm_tests_results.json`의 원자료를 보면 7월 35.0%, 8월 34.8%, 9월 35.8%, 10월 32.5%, 11월 31.0%입니다. 7–8월은 lookback 편향 때문에 위로 부풀려져 있을 텐데도 9월보다 낮습니다. 즉 **9월은 국지적 고점**이고, 월별 변동 폭(±2–3pp)이 하락 폭(4.8pp)과 비슷합니다. 11월 코호트에는 블랙프라이데이·연말 프로모션으로 들어온 고객이 섞여 있을 가능성이 큽니다. 이런 고객은 원래 재구매율이 낮은 것으로 알려져 있습니다. 보고서는 "could be partly seasonal"(RQ 1.1 Caveats, 6.1)이라고 인정만 하고, 직접 점검할 수 있는 검증은 하지 않았습니다. 예를 들어 블랙프라이데이 주간 첫 구매를 빼고 다시 계산하거나, 첫 구매의 상대 단가를 비교해 볼 수 있습니다.
4. **감점: 표본의 대표성 문제를 끝까지 따라가지 않았습니다.** 2019-10~2020-02에 표본 매출은 −7.5%, 그룹 매출은 +5%였습니다(4장 도입, 덱 p.14). 이 정도 괴리는 Kaggle 표본이 어떻게 뽑혔는지(고정 고객 패널인지) 자체를 의심하게 만듭니다. 신규고객 수가 29k에서 25k로 줄어든 것도, 재구매율이 떨어진 것도 표본 추출 방식이 만든 결과일 수 있습니다. 덱 p.34 노트는 "H&M ... did not say which markets or customers it drew"라고 인정하면서도, p.14와 p.24에서는 이 괴리를 "the customer side was weakening"의 근거로 씁니다.
5. **경미: 모집단이 섞여 있습니다.** RQ 1.2·1.3과 임팩트 추정은 2019-03 이후 "earlier definition"을 씁니다. KM의 365일 복귀율 58.1%는 같은 슬라이드(p.22) 채널별 365일 값(online 59.5%, store 67.0%)보다 낮은데, 모집단이 달라서 생기는 차이입니다. 설명이 없으면 질의응답에서 바로 지적받습니다. RQ 2.1을 "simplified difference-in-differences"라고 부르는 것도 문제입니다. 실제로는 전년 동기 대비 비교이고, 통제 집단이 없습니다.

### c) 추천 — 23/30
1. **좋은 점: 근거, 실행 방법, 지표, 테스트가 한 줄로 이어집니다.** Table 5와 덱 p.26 모두 각 추천을 RQ에 연결하고, 비용 수준, 1차 지표, 무작위 holdout이나 ITT, staggered DiD까지 적었습니다. 5.1의 표본 크기 계산(+3pp, 31% 기준 → 그룹당 약 3,800명)을 직접 검산해 보니 맞습니다(≈3,818). 기각 규칙(5.2 "if ... 2023–2025 cohorts has recovered ... deprioritised")도 강사의 "2018–20 vs 2025–26" 지적에 정면으로 답합니다.
2. **감점: ROI가 돈으로 한 번도 계산되지 않았습니다.** 템플릿은 "Evaluate the recommendations in terms of feasibility, doability, and ROI"와 "prioritizing actions that offer the highest impact relative to cost"를 요구합니다. 5.1은 공식(ΔRevenue = N × Δp × V − Cost)만 제시하고 V와 Cost를 비워 둡니다. 추천 1만 표본 안 비율(+0.9%)로 추정했고, 추천 2·3은 효과 크기 추정이 전혀 없습니다. 그런데도 표는 "ranked by expected impact relative to cost"라고 주장해서, 순위의 근거가 사실상 비용 순서뿐입니다. 덱 p.26 제목도 "cheapest first"입니다.
3. **감점: 추천 3의 논리가 약합니다.** 2020년 매장 전용 고객은 온라인으로 옮기지 않았지만, 재개장 후에는 전년보다 +8.1pp **더** 돌아왔습니다(RQ 2.1). 이 자료 안에서는 손실이 관찰되지 않은 것입니다. 그러니 영구 폐점에 대비해 고객을 두 채널로 전환하자는 결론은 거의 전적으로 가정에 기댑니다. 보고서 7장의 "makes a bridge to other channels cheaper than assuming they will follow"는 비용을 비교한 근거가 없는 주장입니다.
4. **감점: 설계와 넓은 영향(broader implications)에 빈틈이 있습니다.** 확대 기준은 "uplift is at least 2 points"인데, 3,800명/군은 +3pp를 검출하도록 설계된 크기입니다. 2pp 기준으로 판단하려면 약 8,500명/군이 필요합니다(보고서 5.1에 이 숫자가 이미 있습니다). 5.2의 조직 영향은 한 문단뿐이고, 할인 의존(discount conditioning), 마진 잠식, CRM 발송에 필요한 동의와 개인정보, 매장 인력 부담 같은 위험은 다루지 않습니다.

### d) 성찰 — 17/20
1. **좋은 점: Table 7이 무엇이 일어났고, 어떻게 대응했고, 무엇을 배웠는지를 7가지 도전마다 정리합니다.** 첫 100만 행이 22일치였다는 사실, 양쪽 검열, 자기 기대, 혼합과 인과, 표본과 그룹의 차이, 시간 간격, 큰 n이 그 7가지입니다. 구체적이고 다음 프로젝트에 그대로 옮길 수 있습니다.
2. **좋은 점: AI 사용을 공개하고(6.2), AI가 낸 오류를 어떻게 잡았는지 적었습니다.** 6.3에서 피드백 8개 항목에 하나씩 답한 것도 강사가 원하는 형식입니다.
3. **감점: 헤드라인 자체에 대한 자기비판이 약합니다.** 성찰은 "window problems"를 주된 교훈으로 꼽으면서도, 결론을 이끄는 4.8pp가 3개 코호트에 기댄다는 위험은 Limitations의 한 줄로만 처리합니다. 팀 운영이나 협업, 일정에 대한 성찰도 없습니다. 템플릿은 "Reflect on every aspect of the project"를 요구합니다.

---

## 2. 발표 평가

### 설득력과 스토리라인
- **강점:** 제목, 질문, 결론이 한 줄로 이어집니다("Win back the new customer's second purchase" → Q1–Q4 → 3개 추천 → p.30 결론). 각 Finding 슬라이드가 같은 틀(METHOD 4단계 → 차트 → Test/Model/Split → "Next, Q…")을 쓰기 때문에 청중이 길을 잃지 않습니다. 매번 "seasonality is not ruled out" 같은 caveat을 말하는 정직함도 설득력에 보탬이 됩니다.
- **약점 1: 핵심 결과가 늦게 나옵니다.** 스크립트 기준으로 Speaker 1–2(pp.1–15)가 1,192단어로 전체의 48%, 약 8분을 씁니다. Finding 1–4(pp.20–23)는 약 520단어, 3.5분밖에 안 됩니다. 첫 Finding은 대략 11분쯤에야 나옵니다. 보고서 텍스트마이닝(pp.6–7)과 기술통계(pp.11–12)가 본론보다 시간을 더 쓰고 있습니다. "focus on a few well-executed analyses"라는 피드백과도 맞지 않습니다.
- **약점 2: 가설 틀이 헷갈립니다.** p.5는 문제를 "stalled sales"로 정의하면서 곧바로 "The odd part: stores fell, yet sales held"라고 하고, 질문을 "Why did sales hold with fewer stores?"로 바꿉니다. 매출이 정체된 이유를 묻는 건지, 버틴 이유를 묻는 건지가 섞여 있습니다. p.24의 결론("data back only 'paid more'")이 어느 질문에 대한 답인지도 분명하지 않습니다.
- **약점 3: 용어가 보고서와 다릅니다.** 덱은 신규고객의 두 번째 구매를 **②Acquisition**으로 분류하고("Questions one to three check acquisition", 스크립트 p.15), "closed-store customers followed"를 **①Retention**이라고 부릅니다. 보고서에서는 Issue 1이 "weak retention"이고 RQ 1.x가 retention입니다. 두 번째 구매율은 일반적으로 초기 retention 지표입니다. "Clear definitions"를 요구한 강사라면 지적할 가능성이 큽니다.

### 주장의 정직성 (과장으로 보이는 곳)
| 위치 | 문구 | 문제 |
|---|---|---|
| p.28 | "**Cause**: Before COVID, new-customer 90-day repurchase fell …" | 보고서 4.7은 "not that this caused the group's stagnation"이라고 씁니다. 덱의 다른 곳(p.2 "cause inferred", p.6·p.8 "infer the cause of the stall")도 보고서보다 세게 말합니다. |
| p.1, p.28 제목 | "H&M's new customers come back less" / "new customers come back less" | 2019년 표본의 결과를 현재형으로, H&M 전체에 대한 말처럼 썼습니다. p.30의 "were coming back less from 2019"가 정확한 표현입니다. |
| p.14, p.24 | "the customer side was weakening before the store cuts" | 표본 매출(−7.5%)과 그룹 매출(+5%)이 반대로 움직였다는 사실은 오히려 표본이 그룹을 대표하지 못한다는 증거입니다. 이것으로 H&M 고객 측의 약화를 말하면 피드백 #2를 어기게 됩니다. |
| p.24 | "①Retention ✕ not supported" | 다른 매장으로 옮긴 경우는 관찰할 수 없다고 같은 행에 적어 놓고 "not supported"라고 판정합니다. "online: not seen / other stores: unknown"이 정확합니다. 게다가 재개장 후 +8.1pp 복귀는 약화가 아니라 회복입니다. |
| p.24 | "Fewer new customers … 29k → 25k" | 중간인 11월이 37k입니다(p.13 차트). 9월과 2월이라는 양 끝점만 고른 비교이고, 같은 행에 "seasonal"이라고 적어 두었습니다. |
| p.10 | "One market (70% online)" | 표본이 단일 시장이라는 근거가 없습니다. p.34 노트에는 "did not say which markets"라고 되어 있어 덱 안에서 모순됩니다. |
| p.22 | "the only factor that is higher at every step" | 같은 표에서 First channel 행도 "holds"(90일·365일 모두 store가 높음, OR 1.34)입니다. "the only *multi-level* factor…"처럼 범위를 좁히거나 채널도 언급해야 합니다. |
| 보고서 Exec Summary | "A second purchase is worth more than the first." | 데이터가 보여 주는 것은 90일 안에 돌아온 고객의 1년 지출이 2.7배라는 상관관계입니다. 표현이 비표준적이고 과장돼 있습니다. |
| 보고서 Table 5 | "return chance halves between day 30 and 270" | 10.6% → 3.6%는 절반이 아니라 약 1/3로 떨어진 것입니다. |

### 슬라이드 가독성
- 디자인은 일관되고 깔끔합니다(빨강 강조, 상단 내비게이션, 가설 배지). 차트도 직접 만든 것이라 출처 표기가 명확합니다.
- 다만 본문 30장을 약 20분에 넘기면 슬라이드당 약 40초인데, 텍스트가 많은 슬라이드가 여럿입니다. p.6(패널 3개), p.14, p.22(OR 차트와 일관성 표), p.24(4열 표와 빨간 결론 박스)가 그렇습니다. 하단 출처와 각주는 화면에서 거의 읽히지 않는 크기입니다(약 7pt). METHOD 4단계 띠는 Finding마다 반복되는데, 발표에서는 말로 하지 않으니 축소해도 됩니다.
- p.23의 "14% … Of the 52% made up online, most came from new customers (36%)"는 한 번 보고 이해하기 어렵습니다. 14와 36을 더해도 52가 되지 않고, 이 분석은 보고서에 아예 없습니다.

### Q&A 준비도
- **강점:** 부록 23장에 본문으로 돌아가는 링크(‹ Main p.)가 있고, 정의(K), 검열(L), 시간 간격(P), lookback 편향(T), 계산 방법(H) 등 예상 질문을 대부분 덮습니다. 스크립트에도 부록용 노트가 있습니다.
- **빈틈과 예상 질문:**
  1. "9월이 7–8월보다 높은데, 9월을 고른 것 아닌가요? 11월은 블랙프라이데이 효과 아닌가요?" → 지금은 준비된 답이 없습니다.
  2. p.20 차트 오른쪽에서 2020-03~06 코호트가 약 37%로 다시 올라갑니다. "회복된 것 아닌가요?" → 회색 처리만 되어 있고 노트에 설명이 없습니다.
  3. "Kaggle 표본은 어떻게 뽑혔나요? 표본 매출이 줄었다면 패널 효과 아닌가요?"
  4. "KM 365일 58.1%가 채널별 59.5%와 67.0%보다 낮은 이유는?" (모집단 차이)
  5. "ROI를 실제 크로나로 말해 보세요."
  6. "2.7배는 원래 충성도가 높은 고객을 고른 결과(selection) 아닌가요?" → 스크립트 p.27에는 "correlation"이라고 되어 있지만, 슬라이드에는 [ASSUMPTION] 박스만 있습니다.
- 스크립트에 부록 p.39, p.41, p.53 노트가 없습니다. p.33 슬라이드("H&M brand 3,660; 81 store / 61 online markets")와 그 노트("3,579, 82 and 62 … as of 31 August 2026")의 수치가 다릅니다.

### 시간 배분 (화자별)
| 화자 | 페이지 | 단어 | 145 wpm | 130 wpm(비원어민 발표 속도) |
|---|---|---|---|---|
| Speaker 1 | 1–8 | 550 | 3.8분 | 4.2분 |
| Speaker 2 | 9–15 | 642 | 4.4분 | 4.9분 |
| Speaker 3 | 16–22 | 619 | 4.3분 | 4.8분 |
| Speaker 4 | 23–30 | 652 | 4.5분 | 5.0분 |
| 합계 | | 2,463 | 17.0분 | 18.9분 |

- 화자 간 분량 균형은 좋습니다(각 4–5분). 130 wpm에 p.4의 손들기 질문과 화자 교대 시간(약 1분)을 더하면 **약 20분으로, 여유가 없습니다.** 실제 리허설로 측정해야 합니다.
- 화자 이름 칸이 비어 있고(스크립트 "Who says what" 표), 제목이 "(draft)"인 데다, 핸드오프 문구가 "[Speaker 2]" 같은 자리표시자로 남아 있습니다.
- 내용 배분이 불균형합니다. Speaker 3의 7장 가운데 4장(pp.16–19)이 방법 설명이고, 실제 Finding은 3장입니다. Speaker 4는 Finding 4, 가설 정리, 추천, 임팩트, 결론, 한계를 혼자 맡습니다.

---

## 3. 강사 피드백 8개 항목 충족 여부

| # | 피드백 | 보고서 | 발표 | 판정 | 근거와 남은 문제 |
|---|---|---|---|---|---|
| 1 | 높은 단가 ≠ 높은 마진 | 충족 | 충족 | **충족** | 보고서 3.2 "Neither is profit or margin", RQ 2.3 "(a price, not a margin)". 덱 p.10 "Real prices, costs → no margins", App. K. |
| 2 | 표본 온라인 비중 ≠ H&M 전체 | 대체로 충족 | 부분 | **부분** | 보고서 3.1, 4.7, 6.1은 "direction inside the sample"로 한정합니다. 그러나 덱 p.14와 p.24는 표본 매출 하락을 "customer side was weakening"의 근거로 씁니다. 비교 대상 비중도 보고서 "about 30%"와 덱 "14.5–28%"로 다릅니다. |
| 3 | 2018–20 데이터 vs 2025–26 이슈 | 충족 | 부분 | **부분** | 보고서 4.7(4단계)과 5.2 기각 규칙, 덱 App. P와 p.29는 좋습니다. 그러나 덱 p.28이 같은 내용을 "**Cause**"라고 부르고, p.2·p.6·p.8에도 "infer the cause"라는 표현이 있습니다. |
| 4 | 구매 간격으로 영구 이탈 시점을 알 수 없음 | 충족 | 충족 | **충족** | "lapsed" 정의(3.2, App. K), RQ 1.2 Caveat, 덱 p.21 "not when they leave for good". |
| 5 | 개별 매장 폐점은 데이터에 없음 | 충족 | 대체로 충족 | **충족(경미한 문제)** | RQ 2.1 Caveat, 덱 p.23 [ASSUMPTION]. 다만 p.24의 "Retention ✕ not supported" 판정은 관찰할 수 없는 부분까지 판정한 것입니다. |
| 6 | 첫 구매 고객, 재구매율, 바스켓 정의 | 충족 | 충족 | **충족** | 보고서 3.2, 덱 p.17, App. K, App. H. 그러나 덱과 보고서가 retention과 acquisition이라는 용어를 다르게 씁니다(2장 참고). |
| 7 | 소수의 잘 수행된 분석에 집중 | 충족 | 부분 | **부분** | 보고서는 4개 핵심 RQ와 2개 보조 RQ로 정리했습니다. 덱은 본문 30장 가운데 Finding이 4장(약 3.5분)뿐이고, 보고서 텍스트마이닝(pp.6–7, App. Q–S 3장)과 기술통계에 시간을 더 씁니다. |
| 8 | 데이터/추정/가정 구분 | 부분 | 대체로 충족 | **대체로 충족** | 덱은 ASSUMPTION/ESTIMATE 라벨을 일관되게 붙입니다. 보고서는 라벨 없이 문장 속에 섞어 쓰고, 6.3은 "so does this report"라고 주장하지만 Exec Summary의 +0.9%에는 라벨이 없습니다. 덱 p.28 "Cause" 행에도 ASSUMPTION 라벨이 없습니다. |

---

## 4. 개선 우선순위 (점수 이득 ÷ 노력)

| 순위 | 개선 | 위치와 구체적 변경 | 예상 이득 | 노력 |
|---|---|---|---|---|
| 1 | **"Cause" 프레이밍을 보고서와 맞추기** | 덱 p.28 "Cause" → "Signal (2019 sample)"로 바꾸고 ASSUMPTION 라벨을 붙입니다. p.2 "cause inferred", p.6·p.8 "infer the cause of the stall" → "look for an early signal"로 바꿉니다. p.1 부제와 p.28 제목은 과거형으로("were coming back less, 2019 sample"). 스크립트 p.6, p.8, p.28 노트도 같이 고칩니다. | b·c +1–2, 피드백 #3 충족 | 낮음 |
| 2 | **헤드라인 계절성 점검 추가** | 블랙프라이데이·사이버위크(2019-11-25~12-02) 첫 구매를 뺀 11월 코호트의 90일 재구매율을 다시 계산하고, 첫 구매의 상대 단가(할인 유입 여부)를 9월·11월로 비교합니다. 결과를 보고서 RQ 1.1 Caveats와 덱 App. L에 넣습니다. 덱 p.20 노트에 "9월은 7–8월보다 높은 국지적 고점"이라는 질의응답 답변도 준비합니다. | b +1–2 | 중간 (스크립트 1개) |
| 3 | **ROI를 돈으로 한 번 계산하기** | 보고서 5.1에 명시적 가정을 붙인 예시를 하나 넣습니다. 예: FY2019 순매출 SEK 232.8bn × 신규고객 매출 비중(가정) × 0.9%, 쿠폰 비용 = 발송 수 × 사용률 × 할인액으로 손익분기 uplift를 계산합니다. 추천 2·3도 범위(예: 바스켓 +1개당 재구매 +x pp)를 주거나, 추정하지 않는 이유를 적습니다. Table 5의 "impact relative to cost" 순위 근거를 한 줄로 보완합니다. 덱 p.27과 App. O에 한 줄씩 반영합니다. | c +2–3 | 중간 |
| 4 | **내부 불일치와 자리표시자 정리** | 보고서 표지 `[team members]`, 스크립트 화자 이름, "(draft)", 핸드오프 자리표시자를 채웁니다. VIF(3.3의 2.1 vs 부록 A의 1.8), Figure 2 n(52,127 vs 51,185), 그룹 온라인 비중("about 30%" → 같은 기간 "14.5–28%")을 맞춥니다. p.33 슬라이드와 노트의 매장·시장 수를 맞추고, p.10 "One market"을 삭제하고, Table 5 "halves" → "falls to about a third", p.22 "only factor" 범위를 좁힙니다. | a +1–2 | 낮음 |
| 5 | **발표 시간을 Finding 쪽으로 옮기기** | p.7(멤버 성장 타임라인)과 p.12(구매 빈도)를 부록으로 보내거나 다른 슬라이드에 합칩니다. p.19(도구 설명)는 p.18과 합칩니다. 그렇게 확보한 약 2분을 Finding 1(계절성 답변 포함)과 추천에 씁니다. 첫 Finding이 7–8분 안에 나오도록 합니다. | 발표 설득력, 피드백 #7 | 중간 |
| 6 | **p.24 판정과 근거 문구 다듬기** | Retention: "✕ not supported" → "online: not seen · other stores: unknown"으로 바꾸고, +8.1pp 복귀를 약화 근거에서 뺍니다. Acquisition의 "29k → 25k"는 "fell after a November peak (37k); may be seasonal"로 바꿉니다. 빨간 박스의 "the customer side was weakening"은 "in the sample"로 한정합니다. p.14의 같은 문장도 고칩니다. | b +1, 피드백 #2 | 낮음 |
| 7 | **용어 통일 (retention / acquisition)** | 덱 p.5, p.15, p.24의 가설 이름을 보고서와 맞춥니다. ①"Store-closure follow-through", ②"New-customer retention (second purchase)", ③"Spend"처럼 바꾸고, 스크립트 p.15 "check acquisition" → "check new-customer retention"으로 고칩니다. | a·b +0.5–1 | 낮음 |
| 8 | **테스트 설계와 broader implications 보강** | 확대 기준이 ≥2pp이므로 표본을 그룹당 약 8,500명으로 맞춥니다(보고서 5.1, 덱 App. O, 스크립트 p.48). 5.2에 할인 의존, 마진, CRM 동의와 개인정보, 매장 인력 위험을 한 문단 추가합니다. 7장의 "cheaper than assuming they will follow"는 삭제하거나 근거를 답니다. | c +1 | 낮음 |

### 비표준적이거나 어색한 표현
- **"Win back the new customer's second purchase"** (덱 제목, p.30): "win back"은 잃었던 고객을 되찾는다는 뜻인데, 두 번째 구매는 아직 일어난 적이 없습니다. "Win the second purchase"나 "Secure new customers' second purchase"가 낫습니다.
- **"A second purchase is worth more than the first"** (보고서 Exec Summary): "New customers who returned within 90 days spent 2.7× as much in year one (correlation)"으로 바꾸는 것이 좋습니다.
- **"before the cuts" / "pre-cut customer data" / "the cut years"** (덱 전반): "before the store-count reductions (2019–20)"처럼 쓰는 것이 일반적입니다.
- **"The factor that fell most = the leak"** (p.14), **"the levers were already running down"** (p.24): 은유적 표현입니다. "largest decline", "were already weakening"으로 바꿀 수 있습니다.
- **"Convert to two channels"** (p.26): "make them omnichannel customers"나 "cross-channel conversion"이 표준 표현입니다.
- **"simplified DiD"** (p.18, p.23, App. G/H): 통제 집단이 없으므로 "year-over-year comparison with a prior-year baseline"이 정확합니다. DiD라는 이름은 질의응답에서 공격받기 쉽습니다.
- **"Sales (relative)"**, **"sample sales"**: 처음 나올 때 "price-index units"라고 한 번 정의해 두면 좋습니다.

---

## 5. 덱·스크립트·보고서 사이의 모순 목록 (수정 체크리스트)

1. 덱 p.28 "Cause"(덱 p.2·p.6·p.8 "infer the cause") ↔ 보고서 4.7 "not that this caused".
2. 덱의 ②Acquisition = 두 번째 구매 ↔ 보고서 Issue 1의 "weak retention" = RQ 1.x.
3. 그룹 온라인 비중: 보고서 Exec Summary와 3.1 "about 30%" ↔ 덱 p.11·p.49 "14.5–28%"(같은 기간).
4. VIF: 보고서 3.3 "2.1 in both" ↔ 보고서 부록 A M1 "1.8".
5. 코호트 n: 보고서 Figure 2 "52,127" ↔ 덱 App. L "51,185".
6. 덱 p.33 "3,660; 81/61 markets" ↔ 스크립트 p.33 노트 "3,579, 82 and 62".
7. 덱 p.10 "One market" ↔ 스크립트 p.34 노트 "did not say which markets".
8. 덱 p.23의 April 2020 분해(14%, 36%, 52%) ↔ 보고서에 없음.
9. 덱 p.22 "only factor … higher at every step" ↔ 같은 표 채널 행 "holds".
10. 보고서 Table 5 "halves" ↔ 실제 수치 10.6% → 3.6%(약 1/3).
11. 확대 기준 ≥2pp ↔ 표본 3,800명/군(+3pp 검출용).
12. 스크립트 p.4 "Fast Retailing" ↔ 슬라이드 p.4 "Uniqlo"(같은 회사이지만 표기를 통일하는 편이 낫습니다).
