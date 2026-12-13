# 일반뉴스 76호 근거와 검토 기록

[주문 테스트를 AI에 맡기면, 통과 기준은 누가 정할까?](../news/2026-12-13-outcome-engineering.html) · 2026년 12월 13일 확인

선정 기간은 한국시간 12월 12일 오전 8시 45분부터 13일 오전 8시 45분까지다. 선정 시각과 원고 검토 시점을 구분했다. 11일 Meta 연구는 관련 배경이다. 행사 소개와 원문의 발행 시각, 저장소 반영 시각을 같은 시점으로 취급하지 않았다.

## 1. OpenAI의 수학 원고

- [변경 이력](https://github.com/openai/math/blob/main/history.md#december-12-2026)과 [PR #8](https://github.com/openai/math/pull/8)에서 12편을 확인했다. 초월수 관련 8편, 디오판토스 문제 3편, 데데킨트 제타 함수의 확장 리만 가설 1편이다. 원고 파일의 12월 11일과 이력의 12일을 구분했다. [기본 브랜치 병합](https://github.com/openai/math/commit/0a7d702ba75d)은 GitHub의 커미터 시각으로 12월 12일 17시 28분 30초 UTC, 한국시간 13일 2시 28분 30초다. 기사에는 분 단위로 썼다. 확인 당시 더 최근의 정정 기록은 보이지 않았다.
- [저장소 설명](https://github.com/openai/math)에는 이름을 밝히지 않은 내부 모델, 원고 748편과 주요 결과 약 42% 정형화가 나온다. 신규 12편의 통과율로 계산하지 않는다. [10월 7일 변경](https://github.com/openai/math/blob/main/history.md#october-7-2026)의 부호 오류와 의존 관계로 철회한 원고는 3편이다. 별도 14편의 수정 사유는 증명 보완, 조건과 인용 수정 등으로 나뉜다. 추가 13편의 참조 갱신은 제외했다.
- [정형화 목록](https://github.com/openai/math/blob/main/lean/formalization.yaml)의 출처 목록에 신규 12편의 경로가 모두 있다. PR에 명시된 신규 3개 묶음의 Comparator 검사 과제는 27개다. 이전 묶음의 2개는 별도다. [382의 범위](https://github.com/openai/math/blob/2c4c41bc28c6b9ea621a8ca587988cfff55c269c/lean/docs/382.md), [383](https://github.com/openai/math/blob/2c4c41bc28c6b9ea621a8ca587988cfff55c269c/lean/docs/383.md), [384](https://github.com/openai/math/blob/2c4c41bc28c6b9ea621a8ca587988cfff55c269c/lean/docs/384.md)와 대조했다. 각 원고의 모든 정리를 포괄하지 않는다. PR을 준비할 때 Lean 및 Comparator를 실행하지 않았다는 문장은 PR 작성 단계에 한정했다.
- [OpenAI의 리만 가설 검사 과제](https://github.com/openai/math/blob/2c4c41bc28c6b9ea621a8ca587988cfff55c269c/lean/ComparatorChallenges/ExtendedRiemannHypothesis.lean#L45-L60)에는 고전 리만 가설과 확장 리만 가설이 따로 있다. 설명 상자에서는 고전 리만 가설의 주석에 인용된 Mathlib 정의를 읽었다. ∀는 모든 복소수를 대상으로 하며, 제타 함수의 영점이면서 음의 짝수가 아니고 1도 아니라는 조건 아래 실수부가 ½이라는 결론을 요구한다. 그림의 여섯 점은 설명용이다. 검사 과제 파일은 증명할 명제를 정하고, 실제 증명 코드는 별도 파일에 있다.
- [마이클 루빈스타인의 독립 검사](https://www.math.uwaterloo.ca/~mrubinst/openai_erh/) 및 [공개 코드](https://github.com/mrubinst/openai-erh-lean-check)를 확인했다. 12일 자 기록은 해당 1,083개 파일의 컴파일, 공리 점검, 커널 재검사와 여러 검사기의 통과를 보고한다. 수학적 명제가 의도한 문제와 일치하는지는 따로 검토해야 한다. [MIT에 공개된 검사](https://math.mit.edu/~drew/schanuel/)에서는 Schanuel 항목과 증명 내보내기 검사가 통과로 나왔다. 전체 실행은 확인 당시 진행 중으로 표시됐다. 모듈별 재검사는 5,993개 중 Lean 커널 1,896개, lean4lean 1,177개에서 멈췄다. MIT의 기록은 메모리 부족으로 모듈별 검사를 중단한 사실과 내보낸 증명 전체의 검사 결과를 구분한다. 이 기록들은 검토 시점의 보충 근거다. 전 과제에 관한 학계의 최종 판단으로 확대하지 않았다.
- 원고가 언급한 Business Insider의 기사는 원문을 확인하지 못해 보도 시각을 싣지 않았다. 기존 [55호](../news/2026-11-22-riemann-proof.html)의 증명을 이번 작업과 구별했다. OpenAI가 기록한 알푀게 측의 12월 7일 발표는 관련 문제의 명제 공개다.

### 세 질문을 풀어 쓴 그림의 근거

2026년 12월 13일 확인했다. 설명용 계산 예와 원고의 증명 검사는 구별했다.

- 리만 가설은 [클레이 수학연구소의 설명](https://www.claymath.org/millennium/riemann-hypothesis/)과 [NIST DLMF 25.10](https://dlmf.nist.gov/25.10)의 실수부 ½ 조건을 따랐다. 모든 비자명한 영점이 대상이다. [MathWorld 표](https://mathworld.wolfram.com/RiemannZetaFunctionZeros.html)에서 허수부가 양수인 첫 여섯 값의 근사치 14.134725, 21.022040, 25.010858, 30.424876, 32.935062, 37.586178을 확인했다. 실제 영점의 위치를 새로 계산하지 않았다.
- abc 추측의 [서로 다른 소인수의 곱 R](https://mathworld.wolfram.com/abcConjecture.html)과 [유한 예외 형식](https://en.wikipedia.org/wiki/Abc_conjecture)을 대조했다. 서로소인 양의 정수 a, b와 c = a + b를 놓고, 1보다 큰 임의의 지수 t를 먼저 고정하면 c > Rᵗ인 세 수의 조합은 유한하다는 내용이다. 세 예는 모두 R = 2 × 3 × 5 = 30이다. 30의 1.1제곱은 약 42.1535이므로 5와 32는 이보다 작고 128은 크다. R이 30인 예만으로 일반적인 결론을 낼 수 없다.
- [샤누엘 추측의 범위](https://github.com/openai/math/blob/2c4c41bc28c6b9ea621a8ca587988cfff55c269c/lean/docs/382.md)와 [대수적 독립의 정의](https://en.wikipedia.org/wiki/Algebraic_independence)를 확인했다. 1과 2는 2 × 1 − 2 = 0이라는 관계가 있어 출발 조건에서 벗어난다. 1과 √2는 유리수 위에서 선형 독립인 대수적 수다. e와 e의 √2제곱이 대수적으로 독립이라는 특수 사례는 [린데만·바이어슈트라스 정리](https://mathworld.wolfram.com/Lindemann-WeierstrassTheorem.html)로도 확인된다. 소수점 근삿값은 크기를 짐작하도록 적은 값이다.

### 세 질문의 활용 분야

2026년 12월 13일에 각 명제를 가정했을 때의 연구 결과를 확인했다. 표의 예는 원고의 실제 적용 실적과 구분했다.

- [클레이 수학연구소의 리만 원고 해설](https://www.claymath.org/collections/riemanns-1859-manuscript/)은 제타 함수의 영점과 소수 개수의 추정 오차를 연결한다.
- [미셸 발트슈미트의 abc 추측 해설 3.2절](https://webusers.imj-prg.fr/~michel.waldschmidt/articles/pdf/abcLahoreProceedings.pdf#page=6)에서 abc 추측이 참이면 양의 정수 k를 고정했을 때 차이가 k인 거듭제곱수 쌍이 유한하다는 필라이 추측이 따라온다. 그림의 3 + 125 = 128은 2⁷ − 5³ = 3인 예다.
- [샤누엘 추측의 알고리즘 활용 연구 2.1절](https://people.mpi-sws.org/~mvahanwa/publications/schanuel-survey.pdf#page=3)은 지수와 로그 등을 포함하는 식의 값이 0인지 판별하는 특정 절차를 다룬다. 이 절차가 답을 내면 그 답은 추측 없이도 옳다. 추측은 절차가 반드시 종료한다는 보장에 필요하다.

## 2. Zalo의 앱 테스트와 제품 데이터 분석

- [공식 행사 페이지](https://summit.zalo.ai/)의 12월 12일 오전 8시 현지시각, VNG Campus, 호찌민시와 세 번째 기조발표 연사를 확인했다. [현장 기록](https://tinhte.vn/thread/tuong-thuat-truc-tiep-su-kien-zalo-ai-summit-2026-viet-nam-trong-lan-song-ai-tac-nhan.4200360/)에서 친구의 별명 변경과 검색, Zalo Graph, 품질 담당자 승인, 기기 실행, 화면 변경 뒤 수정안 작성을 확인했다. 기존 운영 사례를 발표한 날이다.
- [Znews 원문](https://znews.vn/zalo-ai-summit-2026-viec-don-gian-de-ai-giai-quyet-theo-cach-don-gian-post1703000.html)은 12월 12일 오후 8시 베트남 시각, 한국시간 오후 10시 보도다. [한국어 전재본](https://www.vietnam.vn/ko/zalo-ai-summit-2026-viec-don-gian-de-ai-giai-quyet-theo-cach-don-gian)의 ‘성공률’ 표현은 원문의 자동화 비율 및 현장 기록의 자동 실행 테스트 비중과 차이가 있다. 5개월 동안 43%에서 85%로 42%포인트 올랐다고 썼다. 모집단의 건수, 테스트 통과율, 결함 감소율은 확인되지 않았다.
- Zalo 측의 별도 분석 도구 수치는 데이터 분석 도우미 내부 평가 정확도 99.2%, 제품팀 월간 분석 횟수 도입 전의 11배, A/B 평가 도우미가 분석할 수 있는 지표 3,000개 초과, 보고서 작성 시간 3일에서 수분이다. 정확도 산식과 평가 표본은 확인되지 않았다. 업무 생산성 배수로 쓰지 않았다.

## 3. Qwen Code 0.29.10

- [공식 릴리스](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.10)와 [공개 시각](https://api.github.com/repos/QwenLM/qwen-code/releases/tags/v0.29.10)을 확인했다. 12월 12일 05시 17분 57초 UTC, 한국시간 14시 17분 57초다. [릴리스 목록](https://github.com/QwenLM/qwen-code/releases)에서 같은 날짜의 데스크톱 버전과 구분했다.
- [PR #19935](https://github.com/QwenLM/qwen-code/pull/19935)의 시험은 같은 작업 공간에서 Web Shell을 사용하고 승인 모드는 기본값이다. 도구로 시작한 일반 sent 하위 세션의 승인과 질문이 원래 작업 표시줄에 나타난다. 표시를 누르면 오른쪽 패널에서 답한다. 완료를 원래 모델에 통지하는 기능으로 확대하지 않았다. 예약 작업은 이 목록에서 제외되며 표시 수에도 제한이 있다.
- [체크포인트](https://github.com/QwenLM/qwen-code/pull/19810)의 저장 순서, [다음 실행 예약](https://github.com/QwenLM/qwen-code/pull/19940)이 남은 데몬 세션의 유지, [Hosted Harness 추적](https://github.com/QwenLM/qwen-code/pull/19902)의 재개 시 모델 및 승인 방식과 도구 거절 사유를 대조했다. 지침 고정, 생성물의 대화 차례 추적과 모델 전환 오류는 릴리스 설명을 따랐다. 장기 장애 복구율이나 외부 결제의 복원까지 확인한 자료는 없다.

## 4. Meta PSIVal

- [12월 11일 연구 발표](https://research.meta.ai/blog/psival)의 PSIVal v0.2.5 표와 채점 설명, 난방 예시, 실패 유형 및 비공개 범위를 확인했다. 시나리오 37개, 각 설정당 5회, 문맥 창 256K, 한 실행에서 문맥 압축 최대 38회다. 주간 연산량을 제한한 난방 사례에서 Muse Spark 1.3은 주초에 한도를 다 쓰고, Muse Wonder는 한 차례 소진 이후 온도 범위와 확인 빈도를 조정했다. 이 사례와 전체 평가표를 구분한다. Muse Spark 1.3의 xhigh는 제외하고 max만 비교했다. 서비스 실적이나 독립 평가로 읽지 않는다.
- Muse Wonder Full에서 실행 단위 평균 27.6%, 다섯 번 중 한 번 이상 통과한 시나리오 51.4%(19/37), 다섯 번 모두 통과한 시나리오 5.4%(2/37)다. 최고 평균 통과율 모델을 기준으로 2개라고 썼다. 실행 건별 로그 없이 반올림된 비율로 정확한 성공 횟수를 역산하지 않았다.
- 달러 환산액은 발표표의 실행당 비용을 공개 통과율로 나눠 소수 둘째 자리까지 반올림했다. 아래 결과는 API 가격을 적용한 평가 비용의 근사치다. 재시도 횟수, 실패 손실이나 사람의 복구 비용은 반영하지 않았다.

| 모델 | 산식 | 통과 1건당 환산액 |
| --- | --- | ---: |
| Wonder Full | 23 ÷ 0.276 | $83.33 |
| Wonder | 20 ÷ 0.178 | $112.36 |
| Spark 1.3 | 13 ÷ 0.168 | $77.38 |
| Ember 1.1 | 0.25 ÷ 0.109 | $2.29 |
| Ember 1.0 | 0.40 ÷ 0.081 | $4.94 |

## 모임의 가상 실험

- 8일에는 서로 다른 에이전트가 같은 정책을 읽는지, 11일에는 추천 상품과 대체 상품을 구분하는지, 12일에는 쿼리를 바꾼 뒤 집계가 유지되는지 다뤘다. 이번에는 화면을 고친 뒤에도 의도적으로 심은 두 오류를 잡는지 측정한다. 화면 3종과 합성 주문 3종을 조합한다. 정상 3건과 오류 6건의 기대 판정을 분리하고 사람의 직접 수정과 비교한다. 잘못된 통과 및 검사 삭제 0건, 수정과 검토 시간 50% 절감은 제안한 목표다.
- 기본 주문은 상품 30,000 × 2, 할인 min(6,000, 5,000), 배송 3,000으로 합계 58,000원이다. 할인 한도를 누락하면 57,000원, 배송비까지 4,000원으로 잘못 쓰면 58,000원이다. 마지막 사례는 두 세부 항목 오류를 한 금액 검사에서 잡는다. 60,000원 직접 입력과 검사 삭제 사례도 각각 4/5다.
- 시간 계산은 N = 반올림(테스트 수 × 영향 비율), 기존 = N × 직접 수정 시간, 변경 = N × 검토 시간 + 공통 관리 시간이다. 20건에서 300분과 110분의 차이 190분은 약 3.2시간, 63.3% 감소다. 2건이면 30분에서 38분으로 8분 늘어난다. 기본값에서 영향 비율만 3%로 바꾸면 3건이며 직접 수정 45분, AI 검토와 관리 42분으로 3분 줄어든다. 15N > 4N + 30인 최소 정수 N은 3이다. 기존 0분이면 비율을 계산하지 않는다. 모델 이용료와 초기 구축비, 자동 실행 시간을 금액으로 추정하지 않았다.
- 제품 실행과 논문 검증은 직접 재현하지 않았다. [시각 자료와 조작 범위](../assets/news/outcome-engineering-media.md)에 구체적인 출처와 한계를 적었다.
