# H&M 프로젝트 v2 2차 평가 (강사 시점 모의 채점, 수정 반영 후)

평가 대상 (모두 v2, 현재 체크아웃 기준):
- 발표 덱: `presentation/hm_retention_deck_en_v2.pdf` — 53쪽 (본문 pp. 1–29, 부록 pp. 30–53, App. A–U)
- 스피커 스크립트: `presentation/hm_speaker_script_en_v2.docx` — 본문 2,443단어(스크립트 표기), 핸드오프 문장 제외 2,400단어
- Phase 4 보고서: `report/phase4/hm_phase4_final_report_v2.docx` — Word로 열면 **16쪽**, 6,905단어 (본문 pp. 1–14, 부록 pp. 15–16)

채점 기준: `report/reference/course_rubrics.txt` Phase 4 루브릭(100점), `course_template_phase1-4.txt` Phase 4 지침, `make_report.py` 6.3절의 Phase 1–3 강사 피드백 8개 항목. 1차 평가(`report/review_v2_evaluation.md`, 82점)의 쪽 번호는 30쪽 본문 기준이라 아래처럼 바꿔 읽었습니다. 옛 p.7(멤버 타임라인)이 App. U로 빠져서, **옛 p.8 이후 본문은 모두 한 쪽씩 당겨졌습니다** (옛 p.14 → 현 p.13, 옛 p.24 → 현 p.23, 옛 p.28 → 현 p.27). 부록은 옛 p.33 → 현 p.32, 옛 p.45 → 현 p.44(App. L), 옛 p.49 → 현 p.48(App. P)입니다.

검증 방법: 덱 PDF와 두 docx에서 텍스트를 뽑아 서로 대조했습니다. 수치는 `analysis/hm_tests_results.json`, `data/profile/analysis_seasonality_check.json`, `data/profile/analysis_closure_shift.json`, `analysis/hm_report_quarterly.csv`, `analysis/hm_report_statements_full.csv`와 맞춰 봤습니다. 표본 크기는 직접 다시 계산했고, 보고서는 Word로 PDF를 만들어 쪽수를 셌습니다. 덱의 주요 쪽(5, 19, 23, 25, 44, 53)은 이미지로 띄워 직접 확인했습니다.

> **요약: 예상 점수 89/100 (범위 86–92), 1차 82점보다 +7점.** 1차 평가가 지적한 큰 문제 세 가지가 모두 해결됐습니다. ① "Cause"를 "Signal"로 바꿨고, ② 블랙프라이데이 점검을 실제로 돌렸고(−3.8pp), ③ ROI를 크로나로 한 번 계산했습니다. 남은 감점은 작고 고치기 쉬운 것들입니다. 보고서 2쪽이 빈 페이지라 16쪽이 된 점, 스크립트가 슬라이드 수정을 따라가지 못한 몇 문장, 헤드라인 하락이 사실상 "9월 → 10월 한 번의 계단"이라는 점을 보고서가 아직 말하지 않는 점, 팀 운영에 대한 성찰이 없는 점입니다.

---

## 1. 루브릭별 예상 점수

| 기준 | 배점 | 1차 | 2차 | 한 줄 평 |
|---|---|---|---|---|
| a) 보고서 명료성과 구조 | 20 | 17 | **18** | 내부 수치 불일치와 자리표시자가 정리됐습니다. 대신 2쪽이 빈 페이지가 되어 16쪽입니다(상한 15쪽). |
| b) 분석과 결과 | 30 | 25 | **27** | 계절성 점검, 전체 고객 반복구매 비교, RQ 2.1 명칭 정정이 들어갔습니다. 헤드라인이 9월 한 코호트에 기대는 구조는 남아 있습니다. |
| c) 추천 | 30 | 23 | **26** | 돈 기준 예시, 위험 관리, 2pp 기준 표본 크기, 추천 2·3을 금액으로 추정하지 않는 이유가 들어갔습니다. 순위 근거는 여전히 비용과 근거 강도입니다. |
| d) 성찰 | 20 | 17 | **18** | "얇은 헤드라인" 행이 Table 7에 추가됐습니다. 팀 운영, 일정, 역할에 대한 성찰은 여전히 없습니다. |
| **합계** | 100 | 82 | **89** | |

### a) 보고서 명료성과 구조 — 18/20 (+1)
1. **좋아진 점: 1차 감점 항목이 대부분 해결됐습니다.**
   - 표지에 "Team: Derek, Juan, Juha, Saddam"이 들어갔습니다.
   - VIF가 "1.8 in the repurchase model and 2.1 in the lapse model"(3.3)로 바뀌어 부록 A와 맞습니다.
   - Figure 2 캡션 "n = 24,626 to 52,127 per cohort"가 덱 App. L 각주(p.44)와 같습니다.
   - 그룹 온라인 비중은 Exec Summary 마지막 문단, 4.7, Table 7에서 모두 "14.5–28%"로 통일됐습니다.
   - 4장 소제목이 4.1–4.7로 정리됐습니다.
   - Fader et al.과 Shadish et al.이 3.3에서 인용됩니다.
   - 1차 모순 #8이던 2020년 4월 분해(52%·36·14)가 4.4에 들어갔습니다.
2. **새 감점: 보고서가 16쪽이고 2쪽이 비어 있습니다.** Exec Summary가 블랙프라이데이 문장과 Scope 문단 때문에 길어져 1쪽을 꽉 채웁니다. 그 뒤 `make_report.py`의 `page_break()`(빈 문단 + 페이지 나누기, 114행과 146행)가 2쪽으로 밀려 백지 한 장이 생깁니다. 템플릿의 "10–15 pages"를 한 쪽 넘고, 제출본에서 바로 눈에 띕니다.
3. **남은 감점: 4장 도입부가 여전히 빽빽합니다.** 기술통계, 매출 분해, 신규고객 수, 좌측 검열이 두 문단(약 230단어)에 몰려 있습니다. 2.3에도 "converting store-only customers to **two channels**"가 남아 있습니다(Exec Summary와 덱은 "omnichannel"로 바뀌었습니다).
4. **경미: 회원 수가 덱과 다릅니다.** 보고서 4.7은 "107 million in FY2020 Q4"(full-year report)이고, 덱 App. U(p.53)는 FY20을 114로 그립니다(Annual Report 2020 p.5, "more than 114 million"). 출처는 둘 다 맞지만 기준일이 다르므로 한쪽으로 맞추거나 각주를 다는 편이 좋습니다.

### b) 분석과 결과 — 27/30 (+2)
1. **좋아진 점: 계절성 점검을 실제로 했고, 수치가 출력 파일과 맞습니다.** `analysis_seasonality_check.json` 기준으로 확인했습니다.
   - 블랙프라이데이 주간(2019-11-25~30)은 11월 코호트의 40.1%이고, 재구매율은 29.64%입니다.
   - 이 주간을 빼면 11월은 31.95%이고, 하락폭은 3.84pp입니다.
   - 블랙프라이데이 주간의 중위 단가는 9월 대비 0.875로, 보고서의 "12% lower"와 맞습니다.
   - 보고서 4.1 Caveats, Exec Summary, 덱 p.19 각주, App. L 표(p.44), 스크립트 p.19와 p.44가 모두 3.8pp로 같습니다.
2. **좋아진 점: 주장의 범위를 데이터로 좁혔습니다.** 전체 고객의 90일 반복구매율이 전년과 비슷했다는 비교(73.9→74.8, 73.3→73.6, 73.6→72.3, 4.1)를 넣어 "약해진 것은 신규고객뿐"이라고 범위를 정했습니다. 강사가 좋아할 자기 제한입니다. RQ 2.1도 "Prior-year baseline comparison (… not a difference-in-differences)"로 정정했습니다(Table 3, 덱 p.17·p.22, App. G).
3. **남은 감점: 헤드라인 하락은 사실상 9월 → 10월 한 번의 계단입니다. 보고서는 이 점을 해석하지 않습니다.** JSON의 주별 값은 다음과 같습니다.
   - 9월: 34.3–37.1%
   - 9/30 주부터 11/18 주까지: 31.5–32.8%
   - 월별: 10월 32.54%, 블랙프라이데이를 뺀 11월 31.95%

   그러니까 10월부터 11월까지는 거의 평평하고, 4.8pp 가운데 약 3.3pp가 9월과 10월 사이에서 생깁니다. 보고서는 이것을 "the step comes at the turn of the month"라고만 쓰고, 이상한 한 주가 아니라는 근거로 읽습니다. 그런데 이 모양은 **9월 신규고객만 유독 높은 계절 효과**(가을 시즌 시작)와도 똑같이 맞아떨어집니다. 전년 9월과 비교할 수 없다는 점(데이터가 2018-09-20에 시작)도 4.1에는 없고, 스크립트 p.44 노트에만 있습니다. 숫자도 조금 틀립니다. 4.1의 "32–33% from October"는 실제로 31.5–32.8%이므로 "31–33%"가 맞습니다.
4. **남은 감점: 모집단 차이를 보고서 본문에서 설명하지 않습니다.** KM 365일 58.1%(4.2)가 4.3의 365일 값(바스켓 1개 58.1%~7개 이상 65.2%, 채널 59.5%/67.0%)보다 낮거나 같습니다. 설명은 스크립트 p.39 노트에만 있습니다("covers all new customers from March 2019 with censoring … the two differ"). 보고서 독자는 이 노트를 볼 수 없습니다.
5. **경미:** 4.4의 "52% … 36 points from new customers and only 14 points from store-only"는 더해도 50입니다. `analysis_closure_shift.json`을 보면 나머지는 omni +12.5와 online-only −10.8입니다. 한 구절만 덧붙이면 됩니다.

### c) 추천 — 26/30 (+3)
1. **좋아진 점: ROI를 돈으로 한 번 계산했습니다(5.1 "Illustration in money").** +3pp → 0.9% × FY2019 순매출 SEK 232.8bn ≈ SEK 2.1bn이고, 매출총이익률 52.6%를 적용하면 ≈ SEK 1.1bn입니다. 직접 검산해 보니 맞습니다. "which is an assumption"이라는 라벨도 붙어 있고, 손익분기 조건("pays for itself as long as the offers it redeems cost less than that")도 적혀 있습니다. 추천 2·3을 금액으로 추정하지 않는 이유(혼란변수, 일시 폐쇄)도 명시했습니다. 1차 평가에서 가장 큰 감점이던 부분입니다.
2. **좋아진 점: 테스트 설계와 위험 관리가 보강됐습니다.**
   - 확대 기준이 +2pp이므로 그룹당 약 8,500명으로 바뀌었습니다(검산: 31% 기준, 5%, 80% → 8,538명. +3pp는 3,825명). 보고서 5.1, 덱 App. O(p.47), 스크립트 p.47이 같습니다.
   - 5.2에 할인 학습, 마진, 마케팅 동의와 개인정보, 매장 인력 부담이 들어갔습니다.
   - 7장의 근거 없던 "cheaper than assuming they will follow" 문장이 빠졌습니다.
3. **남은 감점: 순위의 근거가 여전히 "비용 순서 = 영향/비용 순서"라는 주장입니다.** 보고서는 "(which here also runs from lowest to highest cost)"라고 솔직히 쓰지만, 덱 p.25 제목은 여전히 "cheapest first"입니다. 금액 예시가 추천 1에만 있으니 비교 기준이 하나뿐입니다.
4. **남은 감점: 전술의 외부 근거가 없다고 스스로 밝힙니다.** 5장 도입부와 6.1의 "not checked against marketing theory, market or competitor data"는 정직하지만, 강사에게는 "현실성(realistic)" 항목의 약점으로 읽힐 수 있습니다. 두 번째 구매 유도나 온보딩 CRM 효과에 대한 문헌이나 업계 사례를 한두 개만 인용해도 이 문장을 "외부 근거는 X, Y 수준"으로 바꿀 수 있습니다.
5. **경미:** 금액 예시는 "신규고객 첫 해 지출 비중 28.4%"를 그룹 매출에 그대로 옮깁니다. 이 28.4%에는 2019-03 이후 처음 관찰된 고객이 모두 들어 있어서(좌측 검열 포함) 신규고객 몫이 크게 잡혀 있을 수 있습니다. "upper bound"라는 표현이 이를 일부 덮습니다. 덱에는 이 금액 예시가 없습니다(p.26·p.27은 "Money and cost are measured in an A/B test"). 질문이 나오면 보고서 수치로 답할 수 있게 해 두는 편이 좋습니다.

### d) 성찰 — 18/20 (+1)
1. **좋아진 점:** Table 7에 "A thin headline" 행이 생겼습니다("The 4.8-point drop rests on three cohorts … Stress-test the one number the story rests on"). 1차 감점 사유였던 헤드라인 자기비판이 직접 들어갔습니다. AI 사용 공개(6.2)와 피드백 대응(6.3)도 그대로 좋습니다.
2. **남은 감점:** 팀 운영, 역할 분담, 일정, 협업에 대한 성찰이 없습니다. 템플릿은 "Reflect on every aspect of the project"를 요구하고, 그룹 과제이며 동료평가도 있습니다. 한두 줄(예: 정의를 먼저 고정한 뒤 나눠서 분석, 리뷰 순서)이면 됩니다.

---

## 2. 1차 평가 지적사항 대비 수정 현황

판정: ✅ 수정됨 · ◐ 부분 수정 · ✗ 미수정 · (확인 위치는 현재 쪽 번호)

### 2.1 1차 개선 우선순위 8개

| # | 1차 지적 | 판정 | 확인 위치와 남은 문제 |
|---|---|---|---|
| 1 | "Cause" 프레이밍 | ✅ | 덱 p.27 행 이름이 "Signal", Link 행에 ASSUMPTION 라벨. p.1 "were coming back less … (2019 sample)", p.2 "an early signal sought", p.6 "look for an early signal". 남은 것: 스크립트 p.23 "the levers were already running down when the cuts began"(슬라이드는 "weakening in the sample"). |
| 2 | 헤드라인 계절성 점검 | ✅ | `hm_seasonality_check.py`: 블랙프라이데이 제외 시 −3.8pp, 주별 값, 단가 비교. 보고서 4.1, 덱 p.19, App. L p.44, 스크립트 p.19·p.44. 남은 것: 9월 → 10월 계단의 해석(1장 b-3 참고). |
| 3 | ROI를 돈으로 | ✅(보고서) / ◐(덱) | 보고서 5.1 SEK 2.1bn / 1.1bn. 덱 p.26·p.27·App. O에는 금액이 없습니다. |
| 4 | 내부 불일치와 자리표시자 | ✅ | VIF, n, 온라인 비중, "One market", "halves", "only factor", 표지 팀명. 스크립트 화자 이름과 "(draft)"는 의도된 자리표시자입니다(중복 감점 안 함). |
| 5 | 발표 시간을 Finding 쪽으로 | ◐ | 옛 p.7을 App. U로 옮겨 첫 Finding(p.19)이 약 9.4분(145wpm)~10.5분(130wpm)에 나옵니다. 1차의 약 11분보다 앞당겨졌지만, 목표인 7–8분에는 못 미칩니다. p.11(구매 빈도)과 p.18(도구 설명)은 그대로입니다. |
| 6 | p.24(현 p.23) 판정 문구 | ◐ | "29k → 25k after a November peak (37k)", 빨간 박스 "in the sample"은 반영됐습니다. ①Retention은 여전히 "✕ not supported"입니다. "Not visible" 열에 "Moves to another store"가 있어 덜 과장돼 보이긴 합니다. |
| 7 | 용어 통일 | ◐ | ②가 "New customers: came in and came back"으로 바뀌었고, 스크립트 p.5·p.14가 "early retention"이라고 설명합니다. 그러나 덱의 "①Retention"은 기존 고객이 폐점을 따라오는지(Q4)를 뜻하고, 보고서 Issue 1의 "weak retention"은 RQ 1.x(신규고객)입니다. 같은 단어가 다른 대상을 가리킵니다. p.28에는 "Split acquisition vs retention"도 남아 있습니다. |
| 8 | 테스트 설계와 broader implications | ✅ | 8,500명/군(5.1, App. O, 스크립트 p.47), 5.2 위험 문단, 7장 근거 없던 문장 삭제. |

### 2.2 1차 모순 목록 12개

| # | 1차 모순 | 판정 | 현재 확인 |
|---|---|---|---|
| 1 | Cause ↔ "not that this caused" | ✅ | p.27 Signal, 보고서 4.7과 같은 방향 |
| 2 | ②Acquisition ↔ Issue 1 retention | ◐ | 위 #7 참고 |
| 3 | 그룹 온라인 "about 30%" ↔ "14.5–28%" | ✅ | 보고서 Exec Summary와 4.7 모두 14.5–28%. 2.1의 "just over 30%"는 FY2025 회사 소개라 문제없음 |
| 4 | VIF 2.1 ↔ 1.8 | ✅ | 3.3 "1.8 … and 2.1". 덱 p.21 "VIF ≤ 2.1"은 틀리지는 않지만 해당 모델은 1.8 |
| 5 | n 52,127 ↔ 51,185 | ✅ | 보고서 Fig. 2와 덱 p.44 모두 24,626–52,127 |
| 6 | p.33 매장·시장 수 ↔ 노트 | ✅ | 현 p.32 노트가 "4,101 as of 30 Nov 2025 … 3,579, 82 and 62 as of 31 Aug 2026, must not be mixed"로 차이를 설명 |
| 7 | "One market" ↔ "did not say which markets" | ✅ | p.9 "Unknown markets (70% online)" |
| 8 | 4월 분해가 보고서에 없음 | ✅ | 보고서 4.4에 추가. 단 14 + 36 ≠ 52의 나머지 설명은 없음 |
| 9 | "only factor" ↔ 채널 "holds" | ✅ | p.21·보고서 4.3 "Among traits with several bands … (store first purchases also stay higher, but channel has two groups)" |
| 10 | "halves" ↔ 10.6% → 3.6% | ✅ | Table 5 "falls to about a third" |
| 11 | ≥2pp 기준 ↔ 3,800명 | ✅ | 8,500명/군 |
| 12 | Fast Retailing ↔ Uniqlo | ✗ | p.4 슬라이드 "after Inditex (Zara) and Uniqlo", 출처 "Fast Retailing", 스크립트 "after Inditex and Fast Retailing". 사소함 |

### 2.3 과장 표현 표

| 1차 위치 → 현재 | 1차 문구 | 판정 | 현재 |
|---|---|---|---|
| p.28 → p.27 | "Cause: …" | ✅ | "Signal: Before COVID, new-customer 90-day repurchase fell 36% → 31%" |
| p.1, p.28 → p.1, p.27 | 현재형 "come back less" | ✅ | "were coming back less … (2019 sample)", "came back less (2019 sample)" |
| p.14, p.24 → p.13, p.23 | "customer side was weakening" | ◐ | 슬라이드는 "in the sample"로 한정. **스크립트 p.13은 "the customer side was already weakening before the cuts"로 한정어 없음** |
| p.24 → p.23 | "①Retention ✕ not supported" | ◐ | 그대로. "Not visible" 열이 보완 |
| p.24 → p.23 | "29k → 25k" | ✅ | "after a November peak (37k)", 계절성 단서 |
| p.10 → p.9 | "One market" | ✅ | "Unknown markets" |
| p.22 → p.21 | "the only factor" | ✅ | 범위를 좁힘 |
| 보고서 Exec | "A second purchase is worth more than the first" | ✅ | "New customers who return early spend more … this is a correlation" |
| 보고서 Table 5 | "halves" | ✅ | "about a third" |

### 2.4 어색한 표현 목록

| 1차 표현 | 판정 | 현재 |
|---|---|---|
| "Win back the new customer's second purchase" | ✅ | "Secure the new customer's second purchase" (p.1, p.29) |
| "A second purchase is worth more than the first" | ✅ | 바뀜 |
| "before the cuts" / "pre-cut customer data" / "the cut years" | ✗ | p.2 "pre-cut customer data", p.7·p.8 "before the cuts", p.27 "cut years", 스크립트 p.7·p.13·p.23 |
| "The factor that fell most = the leak" | ✅ | p.13 "Find the largest decline" |
| "the levers were already running down" | ◐ | 슬라이드 p.23은 "already weakening in the sample", 스크립트 p.23은 그대로 |
| "Convert to two channels" | ◐ | 덱 p.25 "Go omnichannel before closing", 보고서 Exec "to omnichannel". 보고서 2.3, 스크립트 p.25 "two channels", p.29 "two-channel conversion"은 그대로 |
| "simplified DiD" | ✅ | "Prior-year baseline comparison", App. G "(no control market, so not a DiD)" |
| "Sales (relative)" 정의 | ✅ | p.10 각주, 보고서 3.2, App. K |

### 2.5 1차 Q&A 빈틈 6개

| 예상 질문 | 판정 | 준비된 답 |
|---|---|---|
| 9월을 고른 것 아닌가? 11월은 블랙프라이데이? | ◐ | 블랙프라이데이는 답이 준비됨(−3.8pp). "9월이 국지적 고점"이라는 질문에는 주별 값만 있고, 9월 → 10월 계단의 해석은 없음 |
| 2020-03~06 코호트 반등 | ✅ | 스크립트 p.44 노트: "windows include the closures and the reopening rush" |
| Kaggle 표본 추출 방식, 패널 효과 | ✅ | p.33 노트, p.48 노트, 보고서 4.7 (4) |
| KM 58.1% vs 채널별 365일 값 | ✅(덱) / ✗(보고서) | 스크립트 p.39 노트에만 있음 |
| ROI를 크로나로 | ◐ | 보고서 5.1에는 있고, 덱과 노트에는 없음 |
| 2.7배는 selection 아닌가 | ✅ | p.26 슬라이드 "A correlation: keen customers may both return and spend more" |

---

## 3. 발표 평가

### 설득력과 흐름
- **강점: 이야기 줄기가 분명합니다.** 문제(p.5) → 보고서로는 알 수 없음(p.6) → 데이터와 첫 단서(pp.8–13) → 질문 4개(p.14) → 방법(pp.16–18) → Finding 1–4(pp.19–22) → 가설 정리(p.23) → 추천·임팩트·결론·한계(pp.25–28)로 이어집니다. 모든 Finding 슬라이드가 같은 틀(METHOD 4단계 → 차트 → Test/Model/Split → "Next, Q…")이라 따라가기 쉽습니다.
- **정직성이 크게 좋아졌습니다.** p.27이 Problem / Signal / Link(ASSUMPTION) / Proposal / Impact(ESTIMATE)로 데이터, 추정, 가정을 행마다 나눕니다. 강사 피드백 #8을 한 장으로 보여 주는 슬라이드입니다. p.19 각주에 블랙프라이데이와 "seasonality is not ruled out"이 있고, p.28 "All-customer repeat held"로 범위를 좁힌 것도 설득력을 높입니다.
- **약점 1: 질문의 틀이 여전히 둘로 갈립니다.** p.5 제목은 "stalled sales"인데 빨간 박스 질문은 "Why did sales hold with fewer stores?"입니다. "What holds sales is also what grows them"이 두 질문을 잇긴 하지만, p.23에서 ①②가 모두 "✕ not supported"가 되는 이유를 청중이 바로 이해하기 어렵습니다. "매출을 받쳐 준 것이 아니다" = "약해지고 있었다"라는 이중부정 구조이기 때문입니다. p.23 배지를 "✕ weakening"이나 "not holding sales"처럼 결과 방향으로 쓰면 바로 읽힙니다.
- **약점 2: "Retention"이라는 단어가 덱과 보고서에서 다른 대상을 가리킵니다(2.1 #7).** 보고서를 먼저 읽은 강사는 혼동할 수 있습니다.

### 슬라이드 가독성
- 디자인은 일관되고 깔끔합니다. 빨강 강조, 상단 내비게이션, 가설 배지를 씁니다. 부록 24쪽 가운데 14쪽 이상에 "‹ Main p." 링크가 있고, **링크된 쪽 번호를 모두 확인했더니 전부 맞았습니다**(D·E→p.8, F→p.9, G→p.17, H→p.13·p.18, K·T→p.12, L→p.19, M→p.22, N→p.10, O→p.25, P→p.23, Q·S·U→p.6). p.2 목차의 "p. 3–6 / 7–14 / 15–23 / 24–29", "Appendix A–U (pp. 30–53)"도 맞습니다.
- 본문 슬라이드의 각주는 7.6–8pt라 화면에서 거의 읽히지 않습니다. 예를 들어 p.5에는 9pt 미만 텍스트 조각이 30개, p.6에는 69개 있습니다(PDF 글꼴 크기 측정). 블랙프라이데이 −3.8pp처럼 핵심 방어 논리가 p.19 각주에만 있다는 점이 아쉽습니다. 오른쪽 "Test" 박스에 한 줄로 올리는 편이 낫습니다.
- 텍스트가 넘치거나 겹치는 슬라이드는 이미지로 본 쪽(5, 19, 23, 25, 44, 53)에서는 찾지 못했습니다. 다만 p.6(패널 3개)과 p.21(OR 차트와 일관성 표)은 여전히 약 40초 안에 읽기에는 밀도가 높습니다.

### Q&A 준비도
- **강점:** 부록 노트가 정의(K), 검열과 민감도(L), 시간 간격(P), 추출 방식(C), KM 차이(H), 2020 반등(L)을 덮습니다. 1차의 빈틈 6개 가운데 4개가 해결됐습니다(2.5 표).
- **남은 빈틈:**
  1. **스크립트에 노트가 없는 부록 쪽:** p.38(App. G 상세), p.40(App. H 공식), **p.52(App. T, 짧은 lookback 편향)**. App. T는 p.12와 p.19에서 두 번 언급되고, "9월 이전은 왜 뺐나?"라는 질문에 바로 쓰이는 핵심 부록입니다.
  2. "10월과 11월은 거의 같은데, 결국 9월만 높은 것 아닌가요?" → 답이 없습니다(1장 b-3).
  3. "크로나로 얼마인가요?" → 보고서 5.1의 SEK 2.1bn / 1.1bn 숫자를 p.26 노트나 App. O에 한 줄 넣어 두면 됩니다.
  4. "추천 3은 매장이 적다면서(p.25 'few stores') 보고서는 연간 약 160곳 폐점이라고 하는데요?" → 표현이 서로 맞지 않습니다.

### 시간 배분 (화자별, 스크립트 본문 기준, 핸드오프 제외)

| 화자 | 페이지 | 단어 | 145 wpm | 130 wpm |
|---|---|---|---|---|
| Speaker 1 | 1–7 | 513 | 3.5분 | 3.9분 |
| Speaker 2 | 8–14 | 599 | 4.1분 | 4.6분 |
| Speaker 3 | 15–21 | 633 | 4.4분 | 4.9분 |
| Speaker 4 | 22–29 | 655 | 4.5분 | 5.0분 |
| 합계 | | 2,400 (+핸드오프 43) | 16.8분 | 18.8분 |

- 분량 균형은 좋습니다(3.5–5분). 130 wpm에 p.4 손들기 질문과 화자 교대 3번(약 1분)을 더하면 **약 20분으로, 목표에 딱 맞고 여유가 없습니다.** 리허설로 실제 시간을 재야 합니다.
- 첫 Finding(p.19)은 약 9.4–10.5분에 나옵니다. Finding 1–4(pp.19–22)는 492단어, 약 3.4–3.8분입니다.
- Speaker 1은 Finding이 없는 도입만 맡아 가장 짧습니다. Speaker 4는 Finding 4, 가설 정리, 추천, 임팩트, 결론, 한계를 모두 맡습니다. 내용상 무게가 Speaker 4에 몰려 있으니 Q&A 분담도 미리 정해 두는 편이 좋습니다.
- 화자 이름이 비어 있고, 제목이 "(draft)"이며, "[Speaker 2]" 같은 핸드오프 자리표시자가 남아 있습니다. 의도된 상태라 감점하지 않았습니다. 다만 p.1 대사에는 이미 네 이름이 들어가 있습니다("We are Derek, Juan, Juha and Saddam").

---

## 4. 강사 피드백 8개 항목

| # | 피드백 | 보고서 | 발표 | 판정 | 근거와 남은 문제 |
|---|---|---|---|---|---|
| 1 | 높은 단가 ≠ 높은 마진 | 충족 | 충족 | **충족** | 3.2 "Neither is profit or margin", 4.6 "(a price, not a margin)". 덱 p.9 "Real prices, costs → no margins", App. K, p.23 "it is about profit, not sales". |
| 2 | 표본 온라인 비중 ≠ H&M 전체 | 충족 | 대체로 충족 | **충족** | 보고서 Exec Scope, 4.7 (4), 6.1. 덱 p.10 "not H&M-wide figures", p.13·p.23 "in the sample", App. P. 남은 것: 스크립트 p.13 한정어 누락. |
| 3 | 2018–20 데이터 vs 2025–26 이슈 | 충족 | 충족 | **충족** | 보고서 4.7의 4단계, 5.2 기각 규칙. 덱 p.27 Link에 ASSUMPTION, p.28 "Data end in 2020 … reject if they recovered", App. P. 스크립트 p.23 "running down"은 표현 문제일 뿐 바로 뒤에 "our assumption"이 이어집니다. |
| 4 | 구매 간격으로 영구 이탈 시점을 알 수 없음 | 충족 | 충족 | **충족** | 3.2 "Lapsed … not permanent churn", 4.2 Caveat. 덱 p.20 "not when they leave for good", App. K·M. |
| 5 | 개별 매장 폐점은 데이터에 없음 | 충족 | 대체로 충족 | **충족** | 4.4 Caveat, 5.2 "assumed, not observed". 덱 p.22 [ASSUMPTION], p.23 "Not visible: moves to another store". p.23의 ✕ 배지만 다소 강합니다. |
| 6 | 첫 구매 고객, 재구매율, 바스켓 정의 | 충족 | 충족 | **충족** | 3.2(분석 테이블 크기까지 포함), 덱 p.16, App. K, App. H. 용어 "retention" 혼용은 2.1 #7 참고. |
| 7 | 소수의 잘 수행된 분석에 집중 | 충족 | 대체로 충족 | **대체로 충족** | 보고서는 4개 핵심 RQ와 2개 보조 RQ로 정리했고(6.3), 덱도 보조 분석을 App. M·N으로 뺐습니다. 다만 덱에서 첫 Finding이 약 10분에 나오고, 보고서 텍스트마이닝(p.6, App. Q·R·S·U 4쪽)의 비중이 여전히 큽니다. |
| 8 | 데이터 / 추정 / 가정 구분 | 대체로 충족 | 충족 | **충족** | 덱의 ASSUMPTION/ESTIMATE 라벨, p.27 행별 라벨. 보고서도 3.2 "This is an assumption with support", 5.1 "which is an assumption", "upper bound"로 문장 안에 표시합니다. 형식적인 라벨은 없지만 6.3의 주장과 맞습니다. |

1차(충족 4, 부분 3, 대체로 1) → 2차(**충족 7, 대체로 충족 1**).

---

## 5. 수정 과정에서 새로 생긴 문제와 남은 개선 우선순위

### 5.1 새로 생기거나 새로 드러난 문제
1. **보고서 2쪽 빈 페이지, 총 16쪽**: Exec Summary가 1쪽을 꽉 채운 뒤 `page_break()`의 빈 문단이 2쪽으로 넘어갑니다(Word로 PDF를 만들어 확인). 템플릿 상한인 15쪽을 넘습니다.
2. **슬라이드는 고쳤는데 스크립트가 그대로인 곳** (발표에서 강사가 듣는 것은 스크립트입니다):
   - 스크립트 p.13: "the customer side was already weakening before the cuts" ↔ 슬라이드 "in the sample, the customer side was weakening"
   - 스크립트 p.23: "the levers were already running down when the cuts began" ↔ 슬라이드 "already weakening in the sample"
   - 스크립트 p.25 "convert its customers to two channels", p.29 "two-channel conversion" ↔ 슬라이드 "Go omnichannel", "Turn store customers into omnichannel customers"
   - 스크립트 p.4 "Fast Retailing" ↔ 슬라이드 "Uniqlo"
3. **보고서 4.1 주별 수치 범위**: "32–33% from October" ↔ JSON 31.48–32.84%(11/11 주 31.48, 11/18 주 31.74). → "31–33%"
4. **회원 수 기준 불일치**: 보고서 4.7 "107 million in FY2020 Q4" ↔ 덱 App. U FY20 "114"(Annual Report 2020). App. U 빨간 박스의 "Members only, stopped in FY22"도 같은 차트의 FY24 "200+"와 어긋나 보입니다.
5. **추천 3 설계 표현**: 덱 p.25 "few stores, so a quasi-experiment" ↔ 보고서 Table 5 "with about 160 closures a year this is a quasi-experiment".
6. **4월 분해 합계**: "52% … 36 points … 14 points"(보고서 4.4, 덱 p.22)에서 36 + 14 = 50입니다. 나머지(omni +12.5, online-only −10.8)를 설명하지 않습니다.
7. **덱 p.21 "VIF ≤ 2.1"**: 이 슬라이드의 모델(재구매 M1)은 1.8입니다. 틀린 말은 아니지만 보고서 3.3과 같은 정밀도로 쓰는 편이 좋습니다.
8. **스크립트 노트가 없는 부록**: p.38, p.40, p.52(App. T).

잘못된 쪽 번호 참조는 찾지 못했습니다(본문 → 부록, 부록 → 본문, 목차, 각주의 "page 12/13/22" 모두 확인). 텍스트가 넘치는 슬라이드도 확인한 쪽에서는 없었습니다.

### 5.2 남은 개선 Top 5 (점수 이득 ÷ 노력 순)

| 순위 | 개선 | 구체적 변경 | 예상 이득 | 노력 |
|---|---|---|---|---|
| 1 | **보고서 빈 페이지 제거** | `make_report.py`의 `page_break()`를 다음 제목의 `paragraph_format.page_break_before = True`로 바꾸거나, Exec Summary를 2–3줄 줄입니다. 15쪽이 됩니다. | a +0.5–1 | 매우 낮음 |
| 2 | **스크립트와 보고서 문구를 슬라이드에 맞추기** | 5.1의 2번 항목 4곳, 보고서 2.3 "two channels" → "omnichannel", 4.1 "32–33%" → "31–33%", 덱 p.25 "few stores" → 보고서 표현에 맞추기, 4.4에 "(the rest: omni +12.5, online-only −10.8)" 추가, App. U FY20 값 각주. | 발표 정직성, a +0.5 | 낮음 |
| 3 | **9월 → 10월 계단과 모집단 차이를 보고서에서 해석하기** | 4.1 Caveats에 한 문장: "Most of the drop is a single step from September to October (32.5%), with November without Black Friday at 32.0%; with no September 2018 cohort to compare, a September-specific high cannot be ruled out." 4.2에 한 문장: KM 58.1%는 2019-03 이후 전체를 검열 포함으로 본 값이고, 4.3의 365일 값은 1년 관찰 가능한 이른 코호트뿐이라 다르다. p.19 노트에도 같은 답을 넣습니다. | b +1 | 낮음 |
| 4 | **덱 Q&A 보강** | p.26 노트나 App. O에 "≈ SEK 2.1bn sales / 1.1bn gross profit if the sample ratio held (assumption)" 한 줄. p.38, p.40, p.52 노트 추가(특히 App. T). p.19 오른쪽 Test 박스에 "w/o Black Friday wk: −3.8 pp" 한 줄. | 발표 Q&A, c +0.5 | 낮음 |
| 5 | **추천 전술의 외부 근거와 팀 성찰 한 줄씩** | 5장 도입부의 "not checked against marketing theory"를 대표 문헌이나 업계 사례 1–2개(두 번째 구매 유도, 온보딩 CRM, 바스켓 임계값 효과)로 바꿉니다. Table 7이나 6.2에 팀 운영 교훈 1–2줄(정의를 먼저 고정한 뒤 분담, 상호 검증 순서)을 넣습니다. | c +1, d +1 | 중간 |

발표 시간만 놓고 보면, p.18(도구 설명)을 p.17에 합치거나 p.11(구매 빈도)을 부록으로 옮겨 약 1분을 확보하고, 그 시간을 p.19(계절성 답변)와 p.25에 쓰는 것이 다음 순위입니다. 루브릭 점수에는 직접 영향이 없어 Top 5에서는 뺐습니다.

---

## 6. 요약

- **새 예상 총점: 89/100** (a 18, b 27, c 26, d 18. 범위 86–92). 1차 82점보다 **+7점**입니다.
- 오른 이유: "Cause"가 "Signal"로 바뀌어 덱과 보고서의 주장 강도가 같아졌습니다. 블랙프라이데이 점검(−3.8pp)과 전체 고객 비교로 헤드라인을 방어했습니다. 크로나 기준 ROI 예시, 2pp 기준 8,500명/군, 위험 문단을 넣었습니다. 1차 모순 12개 가운데 10개를 고쳤고, 피드백 8개 가운데 7개가 완전히 충족됩니다.
- 남은 최우선 수정: ① 보고서 2쪽 백지 제거(16 → 15쪽). ② 스크립트의 "before the cuts / running down / two channels" 문장을 슬라이드에 맞추기. ③ 헤드라인 하락이 9월 → 10월 한 번의 계단이라는 점과 KM 58.1%의 모집단 차이를 보고서 본문에서 한 문장씩 설명하기. ④ 덱 노트에 크로나 수치와 App. T 노트 추가. ⑤ 추천 전술의 외부 근거와 팀 성찰 한 줄.
