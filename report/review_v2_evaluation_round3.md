# H&M 프로젝트 v2 3차 평가 (강사 시점 모의 채점, 2차 이후 수정 반영)

평가 대상 (모두 v2, 현재 체크아웃 기준):
- 발표 덱: `presentation/hm_retention_deck_en_v2.pdf` — 53쪽 (본문 pp. 1–29, 부록 pp. 30–53, App. A–U). 노트는 같은 이름의 `.pptx`.
- 스피커 스크립트: `presentation/hm_speaker_script_en_v2.docx` — 본문 2,439단어(핸드오프 43단어 제외. 스크립트 표기는 2,482단어)
- Phase 4 보고서: `report/phase4/hm_phase4_final_report_v2.docx` — Word로 다시 페이지를 나눠 보니 **15쪽**, 7,171단어. 빈 페이지 없음.

채점 기준: `report/reference/course_rubrics.txt` Phase 4 루브릭(100점), `course_template_phase1-4.txt` Phase 4 지침, `make_report.py` 6.3절의 Phase 1–3 강사 피드백 8개 항목, 2차 평가(`report/review_v2_evaluation_round2.md`, 89점)의 5.1·5.2절.

검증 방법:
- 덱 PDF, 노트, 두 docx에서 텍스트를 뽑아 서로 대조했습니다.
- 보고서는 Word(읽기 전용 사본)로 PDF를 만들어 쪽수와 쪽별 내용을 셌습니다.
- 수치는 `data/profile/analysis_seasonality_check.json`, `data/profile/analysis_closure_shift.json`, `analysis/hm_report_quarterly.csv`, `analysis/hm_report_statements_full.csv`와 맞춰 봤습니다.
- 덱 pp. 19, 22, 25, 42, 53과 보고서 pp. 10–11은 이미지로 직접 확인했습니다.
- 새 문헌 5편은 초록과 2차 요약을 웹에서 찾아 인용 문장과 대조했습니다.
- 저장소의 다른 파일은 고치지 않았습니다.

> **요약: 예상 점수 92/100 (범위 89–94), 2차 89점보다 +3점.**
> 2차 5.1의 새 문제 8개는 7개가 고쳐졌고, 1개(4월 분해)는 보고서에서만 고쳐졌습니다. 5.2 Top 5 가운데 4개는 다 반영됐고, 나머지 1개(문헌 + 팀 성찰)는 문헌만 들어갔습니다.
> 보고서는 15쪽이 됐습니다. 9월 → 10월 계단과 KM 모집단 차이를 본문에서 설명하고, 문헌 5편으로 추천 전술의 외부 근거를 댑니다.
> 남은 감점은 네 가지입니다. ① 팀 운영 성찰이 없습니다(의도된 공백). ② 인용 하나(Kumar & Venkatesan)가 우리 RQ 2.2 결과와 긴장 관계에 있습니다. ③ p.25 "cheapest first"와 p.23 "✕ not supported" 같은 표현이 그대로입니다. ④ 마지막 장(p.29)과 스크립트 p.19·p.44가 보고서만큼 조심스럽게 말하지 않습니다.

---

## 1. 루브릭별 예상 점수

| 기준 | 배점 | 1차 | 2차 | 3차 | 한 줄 평 |
|---|---|---|---|---|---|
| a) 보고서 명료성과 구조 | 20 | 17 | 18 | **19** | 빈 페이지가 없어져 15쪽입니다. 용어와 수치를 덱에 맞췄습니다. Table 5가 두 쪽에 걸쳐 잘리는 등 작은 조판 문제가 남았습니다. |
| b) 분석과 결과 | 30 | 25 | 27 | **28** | 9월 → 10월 계단, 9월만 높을 가능성, KM 모집단 차이, 4월 분해 합계를 본문에서 설명합니다. 헤드라인이 비교 가능한 코호트 3개에 기대는 구조는 데이터의 한계라 남습니다. |
| c) 추천 | 30 | 23 | 26 | **27** | 문헌 5편이 전술의 방향을 받쳐 주고, "160 closures a year"로 덱과 보고서가 맞춰졌습니다. 순위 근거는 여전히 비용 순서이고, 인용 하나는 우리 결과와 부딪힙니다. |
| d) 성찰 | 20 | 17 | 18 | **18** | 6.1 마지막 줄이 문헌을 반영해 바뀌었습니다. 팀 운영 성찰은 여전히 없습니다(의도된 공백, 한 번만 감점). |
| **합계** | 100 | 82 | 89 | **92** | 범위 89–94 |

### a) 보고서 명료성과 구조 — 19/20 (+1)
1. **좋아진 점**
   - **15쪽, 빈 페이지 없음.** Word로 확인했습니다. 1쪽은 Exec Summary(624단어)가 "...come from H&M's reports."로 끝나고, 2쪽은 "2. Introduction"으로 바로 시작합니다. 부록 C·D는 15쪽에 있습니다. 템플릿의 "10–15 pages" 안에 들어옵니다.
   - **용어 정리.** 2.3이 "converting store-only customers to omnichannel before a store closes"로 바뀌어 Exec Summary, 덱 p.25, p.29와 같아졌습니다.
   - **회원 수 기준 명시.** 4.7이 "about 107 million in the FY2020 full-year report, more than 114 million in the Annual Report 2020"으로 두 값을 출처와 함께 적습니다. 덱 App. U 각주 "FY20 = annual report, 114M (full-year report: about 107M)"과 같습니다. 같은 문장의 "35 million in FY2019 Q1"도 `hm_report_quarterly.csv`(FY2019 Q1 = 35)와 맞습니다.
2. **남은 감점**
   - **Table 5(추천표)가 10–11쪽에 걸쳐 잘립니다.** 순위 3 행이 쪽 경계에서 나뉩니다. 또 "Test" 열이 좁아 순위 2 행이 한 단어씩 13줄로 내려갑니다(보고서 p.10 이미지로 확인). 표에서 가장 중요한 추천표라 눈에 띕니다. 행 나눔을 막거나 열 너비를 조정하면 됩니다.
   - **4장 도입부가 여전히 빽빽합니다.** 기술통계, 매출 분해, 신규고객 수, 좌측 검열이 두 문단(약 230단어)에 몰려 있습니다(2차와 같음).
   - **참고문헌 순서.** 부록 D는 Kaplan → Fader → Shadish 뒤에 Gallino, Kumar, Lewis, Sahni를 덧붙였습니다. 알파벳 순서도, 인용 순서도 아닙니다. 사소합니다.

### b) 분석과 결과 — 28/30 (+1)
1. **좋아진 점: 2차 b-3, b-4, b-5가 본문에서 해결됐습니다.**
   - **4.1 Caveats:** "Weekly rates sit at 34–37% through September and 31–33% from October, so most of the drop is one step at the turn of the month, and with no comparable September 2018 cohort a September-specific high cannot be ruled out." JSON과 맞습니다(9월 주별 34.32–37.05%, 9/30 주부터 11/18 주까지 31.48–32.84%, 블랙프라이데이 주 29.64%는 따로 다룸). 2차에서 요구한 해석, 즉 "9월만 높은 것일 수 있다"를 정직하게 인정합니다.
   - **4.2:** "The 58.1% covers all new customers from March 2019 with censoring, so it differs from the 365-day rates in RQ 1.3, which count only customers observable for a full year, mostly earlier cohorts with higher rates." 보고서 독자도 이제 설명을 볼 수 있습니다.
   - **4.4:** "(omni customers added about 13 points and online-only customers about −11)". `analysis_closure_shift.json`의 store-only 14.22, online-only −10.81과 맞고, 36 + 14 + 13 − 11 = 52로 합계가 맞습니다.
2. **남은 감점**
   - **헤드라인의 구조적 한계.** 4.8pp 하락 가운데 약 3.3pp가 9월 → 10월 한 번의 계단이고, 비교 가능한 코호트는 3개뿐입니다. 이제 보고서가 이를 스스로 말하므로 감점은 작습니다. 하지만 강사가 "그러면 이 신호는 얼마나 믿을 만한가"를 물을 여지는 남습니다. 데이터가 2018-09-20에 시작하므로 더 고칠 수는 없습니다.
   - **발표 노트와 보고서의 톤 차이.** 스크립트 p.44는 "the step comes at the turn of the month, not from one odd week"으로 끝납니다. 계단을 견고함의 근거로만 읽고, 보고서 4.1의 "September-specific high cannot be ruled out"은 말하지 않습니다. p.19 대사에는 계단 이야기가 없습니다(3장, 5.1 참고).

### c) 추천 — 27/30 (+1)
1. **좋아진 점**
   - **외부 근거가 생겼습니다.** 5장 도입부가 "not checked against marketing theory"에서 다음으로 바뀌었습니다: "Published field studies support their direction: personalised email lifts response in randomised tests (Sahni, Wheeler & Chintagunta, 2018), free-shipping thresholds raise order size (Lewis, Singh & Fay, 2006), multichannel customers tend to be more valuable (Kumar & Venkatesan, 2005), and buy-online-pick-up-in-store changes how customers use stores and online (Gallino & Moreno, 2014)."
     - 5.2 위험 문단에 Lewis (2006)가 추가됐습니다.
     - 6.1 마지막 줄과 덱 p.25 Scope("backed in direction by published field studies (App. J)"), App. J(p.42) "Tactics:" 목록이 같은 내용을 말합니다.
     - 2차 c-4의 "현실성" 약점이 대부분 풀렸습니다.
   - **표현이 맞춰졌습니다.** 덱 p.25 "about 160 closures a year, so a quasi-experiment"와 보고서 Table 5가 같습니다.
   - **크로나 수치를 질문에 대비해 넣었습니다.** 스크립트 p.26: "three points would be about SEK 2.1 billion of sales and about 1.1 billion of gross profit a year, before offer costs". 보고서 5.1과 같습니다.
2. **남은 감점**
   - **문헌 하나가 우리 결과와 긴장 관계입니다(4장 표의 Kumar & Venkatesan 행 참고).** "multichannel customers tend to be more valuable"은 상관관계 결과입니다. 그런데 보고서 4.5는 바로 그 차이의 대부분(36pp 가운데 31pp)이 구매 빈도, 즉 선택 효과라고 보여 줍니다. 그 문헌을 추천 3의 근거로 쓰면 우리 분석이 이미 깎아 낸 주장을 다시 끌어오는 셈입니다. 게다가 이 문헌의 데이터는 B2B 하이테크 제조사입니다.
   - **순위 근거.** 보고서는 "(which here also runs from lowest to highest cost)"라고 솔직히 쓰지만, 덱 p.25 제목은 여전히 "cheapest first"이고 스크립트 p.25도 "cheapest first"라고 말합니다. 금액 비교는 추천 1에만 있습니다(추천 2·3을 금액으로 추정하지 않는 이유는 5.1에 적혀 있습니다).
   - **경미: 스크립트 p.47(App. O 노트)의 "For the first two tests, the +2 point bar … about 8,500".** 8,500명은 기준선 31%의 90일 재구매율로 계산한 값이라 추천 1에 해당합니다. 추천 2의 1차 지표는 "Items in first basket"(Table 5)입니다. 보고서 5.1은 추천 1에 한정해 씁니다.

### d) 성찰 — 18/20 (±0)
1. **좋아진 점:** 6.1 마지막 줄이 "supported in direction by published field studies but not by H&M's own market or competitor data; the pilots, not this report, establish whether they work for H&M"으로 바뀌어 5장과 같은 말을 합니다. Table 7의 "A thin headline" 행, AI 사용 공개(6.2), 피드백 대응(6.3)은 그대로 좋습니다.
2. **남은 감점(의도된 공백, 한 번만 계산):** 팀 운영, 역할 분담, 일정, 협업에 대한 성찰이 없습니다. 템플릿은 "Reflect on every aspect of the project"를 요구하고, 그룹 과제입니다. 팀 입력을 기다리는 상태라고 들었으므로 여기서만 −1–2점으로 봤습니다. 스크립트의 화자 이름 공란도 같은 이유라 따로 감점하지 않았습니다.

---

## 2. 2차 평가 5.1·5.2 항목 점검

판정: ✅ 수정됨 · ◐ 부분 수정 · ✗ 미수정. 모두 현재 파일에서 직접 확인했습니다.

### 2.1 2차 5.1 (새로 생기거나 드러난 문제 8개)

| # | 2차 지적 | 판정 | 확인 위치 |
|---|---|---|---|
| 1 | 보고서 2쪽 빈 페이지, 16쪽 | ✅ | Word 재페이지 결과 15쪽. 1쪽 끝은 Exec Summary, 2쪽 시작은 "2. Introduction" |
| 2a | 스크립트 p.13 "weakening before the cuts" 한정어 없음 | ✅ | p.13 "in the sample the customer side was already weakening before the cuts" |
| 2b | 스크립트 p.23 "levers were already running down" | ✅ | p.23 "the levers in the sample were already weakening when the cuts began" |
| 2c | 스크립트 p.25·p.29 "two channels" | ✅ | p.25 "move its customers to omnichannel", p.29 "omnichannel conversion before closing" |
| 2d | p.4 Fast Retailing ↔ Uniqlo | ✅ | 슬라이드 p.4 "after Inditex (Zara) and Fast Retailing (Uniqlo)", 스크립트 "Inditex and Fast Retailing" |
| 3 | 4.1 "32–33% from October" | ✅ | 4.1 "31–33% from October". JSON 31.48–32.84%와 맞음 |
| 4 | 회원 수 107 ↔ 114, App. U "stopped in FY22" | ✅ | 보고서 4.7에 두 값과 출처. App. U 각주 "FY20 = annual report, 114M (full-year report: about 107M)", 빨간 박스 "Members only, rarely reported after FY21". 스크립트 p.53도 "then almost never" |
| 5 | p.25 "few stores" ↔ "160 closures a year" | ✅ | 덱 p.25 "about 160 closures a year, so a quasi-experiment (staggered rollout + DiD)" |
| 6 | 4월 분해 36 + 14 ≠ 52 | ◐ | 보고서 4.4 ✅ ("omni … about 13 points and online-only … about −11"). 덱 p.22 박스는 여전히 "Of the 52% made up online, 36 points came from new customers"뿐이고, 노트에도 나머지 설명이 없음 |
| 7 | 덱 p.21 "VIF ≤ 2.1" | ✅ | p.21 "VIF ≤ 1.8 · robust SEs within 2.3% · AUC 0.59". App. G p.38의 "max VIF 2.1"은 같은 표에 lapse 모델(A)이 있어 맞는 값 |
| 8 | p.38, p.40, p.52 노트 없음 | ✅ | 세 쪽 모두 "Q&A only." 노트 추가. p.52는 43–52%, 약 2pp를 설명 |

### 2.2 2차 5.2 (Top 5)

| 순위 | 2차 개선안 | 판정 | 확인 위치와 남은 것 |
|---|---|---|---|
| 1 | 보고서 빈 페이지 제거 | ✅ | 15쪽 |
| 2 | 스크립트·보고서 문구를 슬라이드에 맞추기 | ✅ | 2.1의 2a–2d, 보고서 2.3 "omnichannel", 4.1 "31–33%", p.25 "160 closures", 4.4 나머지 분해, App. U 각주. 덱 p.22는 위 #6 참고 |
| 3 | 9월 → 10월 계단과 KM 모집단 차이를 보고서에서 해석 | ✅(보고서) / ◐(노트) | 4.1 "a September-specific high cannot be ruled out", 4.2 KM 문장. 2차가 함께 권한 "p.19 노트에도 같은 답"은 반영되지 않음. p.44 노트는 계단을 "not from one odd week"으로만 읽음 |
| 4 | 덱 Q&A 보강(SEK, p.38·40·52 노트, p.19 블랙프라이데이) | ✅ | p.26 노트 SEK 2.1bn / 1.1bn. 세 노트 추가. p.19 Test 박스 "−3.8 pp without Black Friday week" (이미지로 확인) |
| 5 | 전술 외부 근거 + 팀 성찰 한 줄 | ◐ | 문헌 5편 ✅(5장 도입부, 5.2, 6.1, 덱 p.25·App. J). 팀 성찰 ✗(의도된 공백) |

### 2.3 2차에서 지적했지만 Top 5 밖이던 항목

| 항목 | 판정 | 현재 |
|---|---|---|
| p.25 제목 "cheapest first" | ✗ | 슬라이드와 스크립트 p.25 그대로 |
| p.23 "①②✕ not supported" 이중부정 | ✗ | 그대로 |
| "Retention"이 덱(기존 고객)과 보고서 Issue 1(신규고객)에서 다른 대상 | ◐ | 보고서 2.3 "Narrowed. Phases 1–3 described weak retention … what weakened was new customers' second purchase"가 일부 풀어 줌. Table 1 Issue 1 이름과 덱 p.28 "Split acquisition vs retention"은 그대로 |
| "pre-cut customer data", "cut years" | ✗ | p.2, p.27 그대로 |
| 발표 시간을 Finding 쪽으로 | ✗ | 첫 Finding(p.19)까지 1,365단어, 145wpm 9.4분 / 130wpm 10.5분으로 2차와 같음 |

---

## 3. 발표 평가

### 설득력과 흐름
- **강점: 이야기 줄기는 2차와 같이 분명합니다.** 문제(p.5) → 보고서로는 알 수 없음(p.6) → 데이터와 단서(pp.8–13) → 질문 4개(p.14) → 방법(pp.16–18) → Finding 1–4(pp.19–22) → 가설 정리(p.23) → 추천·임팩트·결론·한계(pp.25–28)입니다. 모든 Finding 슬라이드가 같은 틀(METHOD 4단계 → 차트 → Test/Model/Split → "Next, Q…")이라 따라가기 쉽습니다.
- **정직성.** 슬라이드와 스크립트가 이제 같은 한정어를 씁니다(p.13·p.23 "in the sample"). p.19는 차트 옆 Test 박스에서 블랙프라이데이 −3.8pp를 바로 보여 줍니다. p.27은 Problem / Signal / Link(ASSUMPTION) / Proposal / Impact(ESTIMATE)로 데이터, 추정, 가정을 나눕니다.
- **설득력 보강.** p.25 Scope 한 줄 "backed in direction by published field studies (App. J)"로 "그 전술이 실제로 먹히나?"라는 질문에 미리 답합니다. 단, 스크립트 p.25는 "The tactics themselves are hypotheses from standard retail practice"까지만 말하고 문헌은 말하지 않습니다. 말로 한 구절("published field studies point the same way")을 더하면 청중도 듣게 됩니다.
- **약점 1: 마지막 장의 한정어.** p.29 슬라이드와 스크립트는 "New customers were coming back less from 2019."라고 말합니다. p.1 "(2019 sample)"과 p.27 "(2019 sample)"에 비해 한정어가 빠졌습니다. "from 2019"는 그 뒤로도 계속됐다는 뜻으로 들릴 수 있습니다. 청중이 마지막으로 듣는 문장입니다.
- **약점 2: p.23.** ①② 배지가 여전히 "✕ not supported"입니다("매출을 받쳐 준 것이 아니다" = "약해지고 있었다"는 이중부정). 하단 결론 "the growth levers were already weakening in the sample"과 같은 방향으로 "✕ weakening"처럼 쓰면 바로 읽힙니다. 같은 쪽 하단 문장은 "Right before the store cuts (2019)" 아래에 2020 셧다운 결과(①)를 함께 놓아 시점이 섞여 보입니다.

### 슬라이드 가독성
- 이미지로 본 pp. 19, 22, 25, 42, 53에서 넘치거나 겹치는 텍스트는 없었습니다. p.19의 "31.0%" 라벨에 조정 예측 점선이 살짝 걸치는 정도입니다.
- 각주 크기는 2차와 같습니다(p.19에 9pt 미만 조각 32개). 다만 핵심 방어 논리(−3.8pp)가 Test 박스로 올라와 각주에 의존하지 않게 됐습니다.
- App. J(p.42)의 "Tactics:" 목록이 Methods 열 안에 이어 붙어 있습니다. 읽는 데 문제는 없지만, 소제목을 따로 두면 Q&A에서 찾기 쉽습니다.
- 부록 → 본문 링크와 목차 쪽 번호("p. 3–6 / 7–14 / 15–23 / 24–29", "Appendix A–U (pp. 30–53)")는 그대로 맞습니다. p.25 Scope의 "(App. J)", "(design: App. O)" 참조도 맞습니다.

### Q&A 준비도
- **강점:** 2차의 빈틈이 대부분 메워졌습니다. 크로나 질문(p.26 노트), App. T 노트(p.52), 공식·방법표 노트(p.38, p.40), 블랙프라이데이(p.19 박스), KM 차이(p.39 노트, 보고서 4.2)가 준비됐습니다.
- **남은 빈틈:**
  1. "10월과 11월은 거의 같은데, 결국 9월만 높았던 것 아닌가요?" → 보고서는 답하지만, 노트(p.19, p.44)는 "not from one odd week"으로 반대 방향만 말합니다. p.44 노트에 보고서 4.1의 문장을 한 줄 넣어 두면 됩니다.
  2. "추천 3의 근거로 Kumar & Venkatesan을 드셨는데, 여러분 분석(App. M)은 그 차이의 대부분이 구매 빈도라고 하지 않았나요?" → 답이 준비돼 있지 않습니다.
  3. "무료배송 임계값은 주문당 금액은 올려도 주문 빈도를 줄일 수 있지 않나요? 추천 2의 목표는 재구매인데요." → Lewis, Singh & Fay (2006)와 후속 연구는 배송비 정책이 주문 발생과 주문 크기 사이에서 맞교환된다고 봅니다. 노트에 한 줄이 있으면 좋습니다.
  4. "4월에 52% 가운데 나머지 2pp는?" → 보고서 4.4에는 있고, p.22 노트에는 없습니다.

### 시간 배분 (화자별, 스크립트 본문 기준, 핸드오프 제외)

| 화자 | 페이지 | 단어 | 145 wpm | 130 wpm | 2차 대비 |
|---|---|---|---|---|---|
| Speaker 1 | 1–7 | 513 | 3.5분 | 3.9분 | ±0 |
| Speaker 2 | 8–14 | 602 | 4.2분 | 4.6분 | +3 |
| Speaker 3 | 15–21 | 633 | 4.4분 | 4.9분 | ±0 |
| Speaker 4 | 22–29 | 691 | 4.8분 | 5.3분 | +36 (p.26 SEK 문장) |
| 합계 | | 2,439 (+핸드오프 43) | 16.8분 | 18.8분 | +39 |

- 130 wpm에 p.4 손들기 질문과 화자 교대 3번(약 1분)을 더하면 **약 20분으로 목표에 딱 맞고, 2차보다 여유가 조금 더 줄었습니다.** 리허설로 실제 시간을 재야 합니다.
- Speaker 4의 짐이 가장 큽니다. Finding 4, 가설 정리, 추천, 임팩트, 결론, 한계를 맡고 p.26만 142단어입니다. p.26의 SEK 문장은 노트로 옮기고 말로는 "about two billion kronor of sales, as an upper bound" 정도로 줄여도 됩니다.
- 첫 Finding은 9.4–10.5분에 나옵니다(2차와 같음).
- 스크립트 머리말 "Times assume about 145 words a minute"는 낙관적입니다. 130 wpm 기준 시간도 함께 적어 두면 팀이 덜 놀랍니다.
- 화자 이름 공란, "(draft)", "[Speaker 2]" 핸드오프 자리표시자는 의도된 상태라 감점하지 않았습니다(1장 d-2에서 한 번만 언급).

---

## 4. 강사 피드백 8개 항목

| # | 피드백 | 판정 | 근거(현재 위치)와 남은 문제 |
|---|---|---|---|
| 1 | 높은 단가 ≠ 높은 마진 | **충족** | 보고서 3.2 "Neither is profit or margin", 4.6 "(a price, not a margin)". 덱 p.9 "Real prices, costs → no margins", App. K, p.23 "it is about profit, not sales" |
| 2 | 표본 온라인 비중 ≠ H&M 전체 | **충족** | Exec Scope, 4.7 (4), 6.1. 덱 p.10 "not H&M-wide figures", p.13·p.23 "in the sample". 스크립트 p.13·p.23도 이제 한정함. 남은 것: p.29 한정어 없음(3장) |
| 3 | 2018–20 데이터 vs 2025–26 이슈 | **충족** | 보고서 4.7 네 단계, 5.2 기각 규칙. 덱 p.27 Link ASSUMPTION, p.28, App. P. 스크립트 p.23 "That the stall since then comes from here is our assumption" |
| 4 | 구매 간격으로 영구 이탈 시점을 알 수 없음 | **충족** | 3.2 "Lapsed … not permanent churn", 4.2 Caveat. 덱 p.20 "not when they leave for good", App. K·M |
| 5 | 개별 매장 폐점은 데이터에 없음 | **충족** | 4.4 Caveat, 5.2 "assumed, not observed". 덱 p.22 [ASSUMPTION], p.23 "Not visible: moves to another store". p.23 ✕ 배지는 다소 강함 |
| 6 | 첫 구매 고객, 재구매율, 바스켓 정의 | **충족** | 3.2(분석 테이블 크기 포함), 부록 B 공식. 덱 p.16, App. K, App. H(p.39·p.40, 이제 노트 포함) |
| 7 | 소수의 잘 수행된 분석에 집중 | **대체로 충족** | 보고서는 핵심 RQ 4개와 보조 2개로 나눔(4장 도입, 6.3). 덱도 보조 분석을 App. M·N으로 뺌. 남은 것: 첫 Finding이 약 10분에 나오고, 리포트 텍스트 분석이 본문 p.6과 부록 4쪽(Q·R·S·U)을 차지함(2차와 같음) |
| 8 | 데이터 / 추정 / 가정 구분 | **충족** | 덱 ASSUMPTION/ESTIMATE 라벨, p.27 행별 라벨. 보고서 3.2 "an assumption with support", 5.1 "which is an assumption", "upper bound", 5장 도입 "the specific tactics are hypotheses". 새 문헌도 "support their direction"으로 강도를 낮춰 씀 |

2차(충족 7, 대체로 1) → 3차(**충족 7, 대체로 충족 1**). 변화는 없지만 #2와 #3의 근거가 스크립트까지 일관돼졌습니다.

### 새 문헌 5편 인용 점검

| 문헌 | 인용 위치와 주장 | 문헌이 실제로 보여 주는 것 | 판정 |
|---|---|---|---|
| Sahni, Wheeler & Chintagunta (2018), *Marketing Science* 37(2) | 5장 도입: "personalised email lifts response in randomised tests" → 추천 1 | 세 회사, 수백만 명 대상 무작위 현장실험. 제목에 이름을 넣으면 오픈율 약 +20%, 리드 +31%, 수신거부 −17%. 할인 제안은 개인화된 이메일에서만 리드를 늘렸다는 요약도 있음 | **적절**. 다만 이 연구의 개인화는 정보가 없는 "이름" 개인화이고, 추천 1의 "personalised picks"(상품 추천)와는 다릅니다. "personalised email (even just the recipient's name)"처럼 범위를 밝히면 더 정확합니다 |
| Lewis, Singh & Fay (2006), *Marketing Science* 25(1) | "free-shipping thresholds raise order size" → 추천 2 | 온라인 소매 데이터로 비선형 배송비가 주문 발생과 바스켓 크기에 미치는 영향을 추정. 소비자가 배송비에 매우 민감하고, 정책에 따라 주문 발생과 주문 크기가 맞교환됨(무조건 무료배송은 발생을 늘리고 주문 크기를 줄인다는 2차 요약) | **대체로 적절, 약간 일방적**. "임계값이 주문 크기를 키운다"는 방향은 맞지만, 추천 2의 목표인 재구매(주문 발생)에는 역효과 가능성이 있다는 점이 빠졌습니다. 5.2 위험 문단에 한 구절을 넣거나 측정 지표에 주문 빈도를 넣으면 됩니다 |
| Lewis (2006), *JMR* 43(2) | 5.2: "customers won with deeper discounts tend to repeat less" → 위험 | 신문 구독과 온라인 식료품 데이터에서 획득 할인 폭이 클수록 재구매율과 고객 자산가치가 낮음 | **정확**. 가장 잘 쓰인 인용입니다 |
| Kumar & Venkatesan (2005), *J. Interactive Marketing* 19(2) | "multichannel customers tend to be more valuable" → 추천 3 | 하이테크 하드웨어·소프트웨어 제조사(B2B) 고객 데이터. 다채널 쇼핑과 고객 성과의 상관(비선형). 인과가 아님 | **문제 있음(과장은 아니나 맥락 충돌)**. 문장 자체는 맞습니다. 하지만 보고서 4.5와 App. M은 바로 이 "다채널 = 더 가치 있음" 차이의 대부분이 구매 빈도(선택)라고 보여 줍니다. 근거로 쓰려면 "(a correlation; in our data most of it is purchase frequency, Section 4.5)"를 붙이거나, 이 인용을 빼고 Gallino & Moreno로 대체하는 편이 일관됩니다. B2B 맥락도 밝히는 편이 좋습니다 |
| Gallino & Moreno (2014), *Management Science* 60(6) | "buy-online-pick-up-in-store changes how customers use stores and online" → 추천 3 | BOPS 도입 뒤 온라인 매출은 줄고 매장 매출과 방문은 늘어남(교차판매, 채널 이동). 핵심 기제는 재고 정보 신뢰성 | **정확하지만 관련성은 약함**. 표현이 중립적이라 과장은 없습니다. 다만 이 연구는 "온라인 고객이 매장으로 오게 되는 것"이고, 추천 3은 "폐점 매장 고객을 앱·온라인에 붙잡는 것"이라 방향이 거의 반대입니다. "click-and-collect brings customers into the remaining stores"처럼 추천 3의 "nearest store" 부분에 연결하면 맞습니다 |

종합: 5편 모두 실재하고 서지사항(권호, 쪽)도 맞습니다. 주장 강도를 "support their direction"으로 낮춘 점이 좋습니다. 하나(Kumar & Venkatesan)는 우리 결과와 부딪히고, 둘(Lewis et al., Gallino & Moreno)은 한 구절씩 범위를 좁히면 더 정확해집니다.

---

## 5. 수정 과정에서 새로 생긴 문제와 남은 개선 우선순위

### 5.1 새로 생기거나 새로 드러난 문제
1. **인용 맥락 충돌:** Kumar & Venkatesan (2005)을 "multichannel customers tend to be more valuable"의 근거로 들지만, 보고서 4.5(약 31 of 36 points = 구매 빈도)와 App. M이 같은 종류의 차이를 선택 효과로 설명합니다. 강사가 알아챌 수 있는 내적 긴장입니다(4장 표).
2. **노트와 보고서의 계절성 해석 차이:** 보고서 4.1은 "a September-specific high cannot be ruled out"이라고 하고, 스크립트 p.44 노트는 "the step comes at the turn of the month, not from one odd week"이라고만 합니다. p.19 대사에는 계단 이야기가 없습니다.
3. **p.29 한정어 누락:** 슬라이드와 스크립트 모두 "New customers were coming back less from 2019."입니다. p.1과 p.27의 "(2019 sample)"과 맞지 않습니다.
4. **Speaker 4 시간 증가:** p.26 노트에 SEK 문장이 들어가 691단어(130wpm 5.3분)가 됐습니다. 전체 18.8분 + 상호작용이면 20분 상한에 닿습니다.
5. **스크립트 p.47 "For the first two tests … 8,500":** 8,500명은 추천 1(기준선 31%)의 계산입니다. 추천 2의 1차 지표는 바스켓 아이템 수입니다(보고서 Table 5, 5.1).
6. **덱 p.22 4월 분해:** 보고서는 고쳤지만 덱 박스와 노트에는 36과 14만 있습니다(52의 나머지 없음).
7. **조판:** 보고서 Table 5가 10–11쪽에 걸쳐 잘리고 "Test" 열이 좁습니다. 부록 D 참고문헌이 정렬되어 있지 않습니다.

**잘못된 쪽 번호 참조는 찾지 못했습니다.** 확인한 범위는 목차, 부록 ↔ 본문 링크, p.25의 App. J·O·M, 보고서의 Section 참조, 스크립트의 "page 21"·"Appendix U/T/O"입니다. 확인한 쪽(19, 22, 25, 42, 53)에서는 텍스트가 넘치지 않았습니다. **분석 출력과 다른 수치도 없었습니다**(주별 34–37 / 31–33%, 블랙프라이데이 40%·29.6%·32.0%·−3.8pp, 단가 −12%, 4월 14 / 36 / 13 / −11, 회원 35 / 107 / 114).

### 5.2 남은 개선 Top 5 (점수 이득 ÷ 노력 순)

| 순위 | 개선 | 구체적 변경 | 예상 이득 | 노력 |
|---|---|---|---|---|
| 1 | **팀 성찰 2–3줄과 화자 이름** (팀 입력 후) | Table 7에 한 행 추가 또는 6.2 앞에 한 문단: 역할 분담, 정의를 먼저 고정한 뒤 나눠 분석한 순서, 서로 검산한 방식, 일정에서 배운 점. 스크립트 표에 이름 넣고 "(draft)" 제거 | d +1–2 | 낮음(입력만 오면) |
| 2 | **인용 범위 다듬기** | Kumar & Venkatesan에 "(B2B data; a correlation — in our data most of the gap is purchase frequency, Section 4.5)"를 붙이거나 삭제. Lewis, Singh & Fay에 "though thresholds can trade order frequency for order size, so the test also tracks repurchase". Sahni et al.에 "(even a name in the subject line)". Gallino & Moreno는 "click-and-collect draws online buyers into stores"로 추천 3의 nearest-store 부분에 연결. 같은 답을 p.25 노트에 한 줄 | c +0.5–1, Q&A | 낮음 |
| 3 | **마지막 장과 노트의 정직성 맞추기** | p.29 슬라이드와 대사 "New customers in the 2019 sample were coming back less". p.44 노트와 p.19 대사 끝에 "most of the drop is one step from September to October, and with no September 2018 cohort a September-specific high cannot be ruled out". p.22 노트에 "omni +13, online-only −11". p.47 노트를 "For the first test" | 발표 정직성, b +0.5 | 매우 낮음 |
| 4 | **남은 표현 정리** | p.25 제목 "ranked by impact for cost (here also cheapest first)" 또는 "lowest cost and strongest evidence first". p.23 ①② 배지 "✕ weakening". p.2 "pre-cut customer data" → "pre-closure (2018–20) customer data", p.27 "cut years" → "years of store cuts". 보고서 Table 5 행 나눔 금지와 "Test" 열 너비 조정, 부록 D 알파벳 정렬 | a +0.5, c +0.5 | 낮음 |
| 5 | **발표 시간 확보** | p.26 SEK 문장은 노트에만 두고 말로는 한 구절로. p.11(구매 빈도)이나 p.18(도구 설명)을 짧게 해 약 150단어(1분)를 줄임. 그 시간을 Speaker 4의 p.25 문헌 한 구절과 p.19 계절성 답에 씀. 130wpm으로 리허설해 화자별 시간 확정 | 발표 평가(루브릭 직접 영향 작음) | 중간 |

---

## 6. 요약

- **새 예상 총점: 92/100** (a 19, b 28, c 27, d 18. 범위 89–94). 2차 89점보다 **+3점**입니다.
- **오른 이유:** 2차가 지적한 문제 8개 가운데 7개를 고쳤습니다(4월 분해는 보고서만). 구체적으로는 다음과 같습니다.
  - 보고서가 15쪽이 됐습니다.
  - 스크립트·덱·보고서 문구가 맞춰졌습니다("in the sample", "omnichannel", "Fast Retailing (Uniqlo)", "160 closures", "31–33%", 107/114).
  - 9월 → 10월 계단과 KM 모집단 차이를 보고서 본문에서 설명합니다.
  - 문헌 5편으로 추천 전술의 외부 근거를 갖췄습니다.
  - Q&A 노트(SEK, p.38·40·52)를 채웠습니다.
- **남은 최우선 수정:**
  1. 팀 성찰 몇 줄과 화자 이름(팀 입력 대기).
  2. Kumar & Venkatesan 인용을 우리 RQ 2.2 결과와 맞추고, 나머지 인용 셋의 범위를 한 구절씩 좁히기.
  3. p.29와 p.19·p.44 노트를 보고서 4.1만큼 조심스럽게 고치기.
  4. "cheapest first", "✕ not supported", "cut years" 표현과 보고서 Table 5 조판 정리.
  5. Speaker 4 분량을 줄이고 130wpm으로 리허설하기.

### 참고한 문헌 초록·요약 출처
- [Sahni, Wheeler & Chintagunta (2018), EconPapers](https://econpapers.repec.org/RePEc:inm:ormksc:v:37:y:2018:i:2:p:236-258), [Chicago Booth Review 요약](https://www.chicagobooth.edu/review/open-name-why-personalized-email-subject-lines-work)
- [Lewis, Singh & Fay (2006), EconPapers](https://econpapers.repec.org/RePEc:inm:ormksc:v:25:y:2006:i:1:p:51-64), [INFORMS](https://pubsonline.informs.org/doi/fpi/10.1287/mksc.1050.0150)
- [Lewis (2006), Scilit](https://www.scilit.net/publications/90673934af444a370ed2306eb1842b25)
- [Kumar & Venkatesan (2005), Scilit](https://www.scilit.net/publications/88a3fa1f84130c1a98a3a44105d10aea)
- [Gallino & Moreno (2014), EconPapers](https://econpapers.repec.org/RePEc:inm:ormnsc:v:60:y:2014:i:6:p:1434-1451), [Kellogg Insight 요약](https://insight.kellogg.northwestern.edu/article/shop_online_pick_up_in_store/amp)
