# 일반뉴스 62호 근거 기록

확인일은 2026년 11월 29일이다. 원고의 소식 선별 구간은 한국시간 11월 28일 08:55부터 29일 08:55까지다. 미국 쇼핑 날짜는 현지 기준이며 전년도 통계, 사전 전망과 두 프로젝트의 개발 문서는 배경 자료다.

## 블랙프라이데이 온라인 매출과 AI 경유 방문

| 확인한 주장 | 근거와 기사에 쓸 범위 |
| --- | --- |
| 2026년 11월 27일 미국 온라인 매출은 131억 달러, 전년 대비 11.1% 증가 | 어도비의 대시보드 본문과 주요 날짜별 원표에서 실제 집계를 확인했다. AP는 같은 집계를 131억 달러, 약 11% 증가로 보도했다. 모든 유입 경로를 합친 하루 매출이다. [어도비 대시보드](https://business.adobe.com/resources/holiday-shopping-report.html) · [어도비 원표](https://business.adobe.com/resources/holiday-shopping-report/2026/table/spending-on-key-dates.html) · [AP 현장 보도](https://apnews.com/article/black-friday-shopping-spending-data-202af21d2cc7899131eaf7ecbf171b1b) |
| 앞서 어도비가 예상한 매출은 129억 달러 | 9월 28일 발표한 당일 전망으로, 전날 일반뉴스 61호가 이 수치를 소개했다. 오늘의 131억 달러는 같은 날을 집계한 결과다. [당초 전망](https://news.adobe.com/news/2026/09/adobe-us-holiday-shopping-season-to-hit-record) · [61호 근거 기록](2026-11-28-black-friday-referrals.md) |
| AI 서비스 링크에서 쇼핑몰로 들어온 방문은 전년 블랙프라이데이보다 100% 증가 | CMSWire가 11월 28일 공개된 Adobe Analytics 당일 집계를 인용했다. 기사 게시 시각은 11월 28일 17:38:25 UTC, 한국시간 29일 02:38:25다. 사이트 방문 건수를 비교한 수치다. 고유 방문자 수, 채널 점유율, 주문 건수는 제시되지 않았다. [CMSWire 보도와 비교표](https://www.cmswire.com/digital-experience/who-won-black-friday-conversions-ai-in-a-landslide/) |
| AI 경유 방문과 비AI 경유 방문의 지표 차이 | 같은 기사의 연도별 비교표를 확인했다. 아래 네 지표 각각의 기준은 해당 연도 블랙프라이데이의 비AI 경유 방문이다. 2025년 전환율 차이 38%는 어도비 공식 PDF 8쪽에서도 확인했다. 네 지표를 함께 실은 2026년 어도비 원표는 공개 대시보드에서 찾지 못해 기사에 보도 경로를 표시한다. [CMSWire 비교표](https://www.cmswire.com/digital-experience/who-won-black-friday-conversions-ai-in-a-landslide/) · [어도비 2025년 분석, 8쪽](https://business.adobe.com/assets/pdfs/resources/reports/ai-traffic-report/ai-sourced-traffic-insights-2025.pdf#page=8) |

| 같은 날 비AI 경유 방문 대비 | 2025년 | 2026년 |
| --- | ---: | ---: |
| 구매 전환율 | +38% | +68% |
| 방문당 매출 | +74% | +126% |
| 체류 시간 | +44% | +84% |
| 방문당 페이지 조회 수 | +17% | +43% |

가령 비AI 경유 방문의 전환율이 5%라면, 상대적으로 68% 높은 전환율은 8.4%다. 두 절대 전환율은 계산을 설명하려고 가정한 값이다. 고객이 이미 살 상품을 정하고 링크를 눌렀을 가능성이 있어 집계만으로 AI의 인과 효과를 추정하기 어렵다. 쇼핑몰 안에서 비교하는 경로와 외부 AI에서 먼저 비교하는 경로도 이 관측을 설명하기 위한 가상 사례다.

## Qwen Code v0.29.0

- [Qwen Code 공식 소개](https://github.com/QwenLM/qwen-code)에서 터미널에서 프로젝트를 열고 자연어로 코드 작업을 요청하는 사용 방식과 테스트 실행 사례를 확인했다. 로그인 실패 문구 수정은 개발자의 입장에서 증상을 설명하는 가상 예시다. 개발팀이 실제로 시험한 입력은 아래의 파일 편집이다.

- [PR #18455의 수정 전후 시험](https://github.com/QwenLM/qwen-code/pull/18455)에서 수정 전의 두 증상을 대조했다. 브로커를 바로 교체하면 결과를 회수하고도 원래 요청의 재개가 막혔고, 편집 중에 새 브로커가 인계하면 파일 편집이 끝난 뒤에도 상태 조회가 실행 중에 머물렀다. 두 경우 모두 약 38초 후에도 요청은 진행 중이었다. 이 시간은 개발팀이 상태를 확인한 시점이다. 수정 뒤에는 두 경우 모두 파일 한 번 수정과 원래 요청의 최종 답변을 확인했다. 이전에 파일이 두 번 수정됐다는 증거는 없어 Qwen Code 본문과 비교 도식의 초점을 답변 재개에 맞췄다.

- GitHub 등록 시각은 11월 28일 10:00:05 UTC, 한국시간 19:00:05다. 그날의 안정판 릴리스 및 후속 목록을 확인했다. [릴리스 노트](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.0) · [등록 시각](https://api.github.com/repos/QwenLM/qwen-code/releases/tags/v0.29.0) · [공식 릴리스 목록](https://github.com/QwenLM/qwen-code/releases)
- 개발팀의 검증에서는 서로 다른 Broker를 내장한 서버 프로세스 두 개가 한 호스트의 MySQL을 공유했다. 하나가 파일 편집 도중 멈추자 다른 쪽이 원래 작업자에게 실행 상태를 확인했다. 살아 있던 Hosted Harness가 도구 결과를 기록하고 원래 요청과 체크포인트가 일치하는지 확인한 뒤 같은 턴을 재개했다. 두 가지 전환 시점 모두 파일은 `x`에서 `xx`로 한 번 바뀌고, 같은 턴의 최종 응답이 한 번 나왔다. 작업자 증거를 확인할 수 없으면 실행은 미확정으로 남는다. 이 실험에서 노드 전체의 장애나 처리 중인 외부 주문의 복구를 시험한 기록은 없다. [개발팀 실험](https://github.com/QwenLM/qwen-code/pull/18455) · [상태 조회 중 연결이 끊긴 후속 시나리오](https://github.com/QwenLM/qwen-code/pull/18463) · [v0.29.0의 설계 문서](https://github.com/QwenLM/qwen-code/blob/v0.29.0/docs/design/2026-11-26-managed-broker-turn-recovery.md)
- Kubernetes용 Helm 배포 설정은 같은 Pod 안에 Hosted Harness 두 개를 기본으로 둔다. 두 구성원이 Pod의 장애 범위를 공유한다. [배포 설정 변경](https://github.com/QwenLM/qwen-code/pull/18444)
- 작업용 Git worktree에서 쓰는 프로젝트 메모리는 세션을 시작한 디렉터리 또는 서버에 등록한 작업 공간에 연결된다. 별도의 체크아웃에서 직접 시작한 세션은 자체 메모리를 쓴다. 웹 셸은 해당 대화에 연결된 예약 작업의 일시 정지·즉시 실행 등 조작을 지원한다. [메모리 변경](https://github.com/QwenLM/qwen-code/pull/18230) · [릴리스 노트](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.0)
- 로컬 `/verify-pr`에서 호스트 또는 VM을 선택할 때 신뢰·승인 조건을 먼저 확인한다. Linux KVM과 Apple Silicon macOS의 호스트 기능을 점검하고 검증 회차마다 VM 실행 공간을 준비하는 절차가 추가됐다. 확인된 변경 범위는 개발팀의 PR 검증 도구다. [실행 전 확인](https://github.com/QwenLM/qwen-code/pull/18064) · [VM 지원 조건](https://github.com/QwenLM/qwen-code/pull/18552)

## Hermes Agent v0.23.5

- [개발팀의 제품 소개](https://github.com/NousResearch/hermes-agent)에서 터미널·슬랙 등의 대화 인터페이스, 파일·명령 도구와 작업 예약을 확인했다. [0.23.4 설정 문서](https://raw.githubusercontent.com/NousResearch/hermes-agent/v0.23.4/website/docs/user-guide/configuration.md)는 유휴 시간 기준 압축을 켰을 때 세션을 재개한 뒤 첫 답변 전에 대화를 요약하는 동작을 설명한다. [0.23.5 설정 문서](https://raw.githubusercontent.com/NousResearch/hermes-agent/v0.23.5/website/docs/user-guide/configuration.md)에는 메신저 게이트웨이가 캐시한 긴 대화를 유휴 시간에 정리하는 동작이 명시돼 있다. 점심 전후에 슬랙에서 테스트 로그를 살피는 상황과 개발용 프로필 예시는 이 차이를 설명하려고 구성했다. 실제 대기 시간은 측정하지 않았다.

- 릴리스 본문 날짜는 11월 27일, GitHub 게시 시각은 28일 03:20:13 UTC, 한국시간 12:20:13이다. 개발팀은 v0.23.4 이후 병합한 PR 338건을 안정판에 묶었다고 밝혔다. 상세 설명은 v0.24.0에 실을 예정이며, 확인 당시 v0.23.5에 최신 안정판 표시가 붙어 있었다. [릴리스 노트](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.5) · [등록 시각](https://api.github.com/repos/NousResearch/hermes-agent/releases/tags/v0.23.5) · [공식 릴리스 목록](https://github.com/NousResearch/hermes-agent/releases)
- 유휴 시간 기준 압축은 기본값이 0으로 꺼져 있다. 사용자가 시간을 지정하면 메시징 게이트웨이가 5분 간격으로 캐시된 대화를 점검한다. 설정한 시간 동안 멈춰 있었고 대화가 압축 목표 크기를 넘는 등 조건을 충족하면 다음 메시지 전에 압축한다. 로컬 모델과 사용자 지정 엔드포인트에도 적용하며 진행 중인 턴이나 대기 메시지가 있으면 건너뛴다. [릴리스 당시 설정 문서](https://github.com/NousResearch/hermes-agent/blob/v0.23.5/website/docs/user-guide/configuration.md) · [공식 설정 안내](https://hermes-agent.nousresearch.com/docs/user-guide/configuration)
- 새 플러그인 인터페이스는 턴이 어디서 왔는지, 세션을 어떻게 만들었는지 알려 주며 예약 실행도 지원한다. 프로필을 옮기거나 이름을 바꾸거나 삭제했을 때 플러그인 작업의 연결을 바로잡았다. Context·Memory·State·Evidence·Profile의 역할 분류는 첨부 원고에서 가져온 편집부의 설계 예시다. [공식 변경 요약](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.5)

## 모임에서 제안한 상품 등록 복구 실험

가상 상품 100개와 기술서 20개, 동일한 작업 지시와 장애 지점을 이용해 대화 기록만으로 재개하는 방식과 단계별 실행 상태·증거를 저장하는 방식을 비교한다. 흐름은 자료 분석, 속성 추출, 정책 검증, 모의 등록, 결과 대조 순서다. 등록 요청 직후 응답을 잃으면 `UNKNOWN`으로 남겨 모의 등록 서비스에서 같은 키로 조회한다. 이미 등록됐으면 결과를 재사용하고, 미등록이 확인되면 같은 키로 요청한다. 확인이 안 되면 보류한다. 나머지 중단점은 속성 추출 후, 정책 검증 후, 등록 확인 기록이 남고 최종 대조가 끝나기 전이다.

등록 서비스가 동일 키의 재요청에 기존 결과를 돌려준다는 가정에서 중복 등록 0건, 결과 미확정 상태에서 무조건 재실행 0건을 목표로 삼는다. 완료 단계 재실행 횟수, 독립 검증기로 확인한 상품 정확성, 복구 시간과 사람의 개입, 재시도 비용은 직접 실험할 때 비교할 값이다. 기사의 시뮬레이터는 분기별 판단을 보여 준다. 앞선 61호의 결과물은 코드 호환성 점검 보고서였고, 이번 호는 응답이 유실됐을 때 실제 등록 결과를 대조할 수 있는 작업 기록이다. [직전 호](../news/2026-11-28-black-friday-referrals.html) · [시각 자료 기록](../assets/news/agent-recovery-media.md)
