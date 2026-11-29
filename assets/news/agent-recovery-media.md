# 일반뉴스 62호 시각 자료

2026년 11월 29일 확인했다. 첨부 원고에는 지표와 시뮬레이터의 선택지·기본 결과가 텍스트로 남아 있다. 기능 설명에 맞는 공식 자료를 대조해 다음과 같이 재구성했다.

Qwen Code 흐름도는 편집 프로그램이 같은 서버에서 계속 실행되는 동안 새 브로커가 작업을 인계한 시험을 따라간다. 수정 전 경로의 약 38초는 개발팀이 원래 요청의 상태를 다시 확인한 시점이다. [개발팀의 수정 전후 시험](https://github.com/QwenLM/qwen-code/pull/18455)

| 기사 자료 | 원본과 편집 판단 |
| --- | --- |
| 블랙프라이데이 매출과 AI 유입 지표 | 어도비의 갱신형 대시보드와 원표에서 미국 블랙프라이데이 전체 온라인 매출을 확인했다. CMSWire가 전재한 당일 지표 중 방문량은 전년 대비 증가율로, 나머지 네 행동 지표는 각 연도 비AI 경유 방문 대비 상대 차이로 표시한다. 어도비의 2025년 PDF 8쪽에 나온 선 그래프는 월별 추이여서 이틀의 행동을 비교하는 자료는 원고 순서에 따라 한글 표로 다시 구성했다. [공식 대시보드](https://business.adobe.com/resources/holiday-shopping-report.html) · [공식 주요 날짜 원표](https://business.adobe.com/resources/holiday-shopping-report/2026/table/spending-on-key-dates.html) · [CMSWire 비교표](https://www.cmswire.com/digital-experience/who-won-black-friday-conversions-ai-in-a-landslide/) · [어도비 PDF, 8쪽](https://business.adobe.com/assets/pdfs/resources/reports/ai-traffic-report/ai-sourced-traffic-insights-2025.pdf#page=8) |
| 쇼핑몰 방문 전후의 상품 비교 | 원고에 제시된 두 경로를 편집부 사례로 구성했다. 고객이 쇼핑몰 안에서 상품을 고르는 경우와 외부 AI에서 비교한 뒤 상품 페이지로 들어오는 경우를 나란히 놓았다. 각 경로의 인원이나 단계별 이탈률은 측정한 바 없다. |
| Qwen Code의 Broker 교체와 파일 편집 | 공식 릴리스와 개발팀의 PR에는 이 실험의 조건과 파일 변경 전후 값이 텍스트로 기록돼 있다. 살아 있는 작업자에게 원래 실행 결과를 확인하고 같은 턴을 계속하는 과정을 기사에서 풀었다. 파일이 한 번만 바뀐 예는 개발팀의 동일 호스트 실험이다. Helm 기본 배포의 같은 Pod 안 두 Harness와 이 실험의 두 Broker는 별개의 구성이다. [공식 릴리스](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.0) · [개발팀 파일 편집 실험](https://github.com/QwenLM/qwen-code/pull/18455) · [원본 설계](https://github.com/QwenLM/qwen-code/blob/v0.29.0/docs/design/2026-11-26-managed-broker-turn-recovery.md) |
| Hermes Agent의 세션과 실행 기록 | 공식 개발자 문서의 도식은 메시지 크기에 따른 게이트웨이 점검과 에이전트 내부 압축을 보여 준다. 새 패치가 다룬 유휴 시간 기준과 차이가 있어 해당 조건은 설정 문서를 바탕으로 설명했다. 원고의 Context·Memory·State·Evidence·Profile은 상품 업무를 운영하는 사람이 어떤 기록을 확인할지 설명하기 위한 편집부 분류다. [공식 릴리스](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.5) · [압축 구조 원본](https://hermes-agent.nousresearch.com/docs/developer-guide/context-compression-and-caching#dual-compression-system) · [v0.23.5 설정 문서](https://github.com/NousResearch/hermes-agent/blob/v0.23.5/website/docs/user-guide/configuration.md) |
| 상품 등록 복구 시뮬레이터 | 첨부 원고의 상품 100개·기술서 20개, 다섯 단계와 네 중단 지점을 유지했다. 모의 등록 응답을 잃어 결과가 불확실한 경우에만 독자가 조회 결과를 바꾼다. 등록 확인 시 완료 단계 4개를 재사용하고 최종 대조로 이동한다. 미등록이면 앞 세 단계의 기록을 유지하고 같은 키로 등록을 요청한다. 확인할 수 없으면 앞 세 단계만 재사용할 수 있어 등록 요청을 보류한다. 원고의 기본값은 ‘등록 요청 직후 응답 유실’과 ‘이미 등록됨’이다. 수치는 선택한 가상 상태에서 도출한 단계 수이며, API를 호출해 측정한 성과는 없다. |

쇼핑 지표의 기준 시점, 릴리스 게시 시각과 기능 검증 조건은 [근거 기록](../../research/2026-11-29-agent-recovery.md)에 정리했다.
