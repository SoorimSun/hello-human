# 일반뉴스 63호 근거 기록

확인일은 2026년 11월 30일이다. 첨부 원고의 소식 선별 구간은 한국시간 11월 29일 08:42부터 30일 08:42까지다. OpenCode는 이 구간의 릴리스, OpenAI는 6월에 예고한 일정, Stripe는 미국 현지 11월 27일 거래를 다룬 후속 보도로 구분했다.

## OpenCode Automations

| 확인한 항목 | 기사에 사용할 범위와 근거 |
| --- | --- |
| 릴리스 시각 | GitHub의 v2.4.3 공개 시각은 11월 29일 19:38:33 UTC, 한국시간 11월 30일 04:38:33이다. 날짜만 쓸 때는 기준 시간대를 붙인다. [v2.4.3 릴리스](https://github.com/anomalyco/opencode/releases/tag/v2.4.3) · [GitHub 릴리스 메타데이터](https://api.github.com/repos/anomalyco/opencode/releases/tags/v2.4.3) |
| 예약 기능의 도입과 화면 공개 | v2.4.0에서 지정 시각·반복 일정이나 연결한 MCP 서버의 이벤트에 맞춰 프롬프트, 스크립트, 고정 셸 명령을 실행할 수 있었다. v2.4.3은 데스크톱의 모든 빌드에 Automations 진입점을 열었다. 연결한 여러 서버의 작업을 모아 보고 일시 정지·재개·삭제할 수 있다. 서버 쪽에서는 여전히 자동화를 끌 수 있다. [v2.4.0](https://github.com/anomalyco/opencode/releases/tag/v2.4.0) · [v2.4.3](https://github.com/anomalyco/opencode/releases/tag/v2.4.3) · [배포 직전 UI 변경](https://github.com/anomalyco/opencode/pull/66899) |
| 어떤 작업이 어느 세션을 깨우는가 | 실행 조건, 폴더, 작업을 만든 세션과 깨울 세션을 확인한다. 제작 세션을 식별할 수 있을 때만 이름을 표시한다. 초기 PR 스크린샷의 서버 주소 표시 항목은 후속 변경에서 빠졌다. 자동화 화면의 기능을 운영 환경의 장애 탐지·복구 실적으로 해석하지 않았다. [초기 화면과 사용 예](https://github.com/anomalyco/opencode/pull/66393) · [목록·상태 표시 변경](https://github.com/anomalyco/opencode/pull/66899) |
| MCP 서버가 제공하는 스킬 승인 | `mcp_skills`가 켜져 있을 때 적용된다. 기본 권한 규칙에서는 서버·스킬 URI·파일별 URI와 다이제스트를 반영한 버전이 바뀌면 다시 확인한다. 지속 승인은 그 버전에 적용된다. 명시적인 권한 설정이 우선하며 로컬 스킬은 이 변경 대상 밖이다. 승인은 내용의 안전성을 검사한 결과를 뜻하지 않는다. [PR #66731](https://github.com/anomalyco/opencode/pull/66731) |
| Code Mode의 두 호출 | 기본으로 꺼진 `codemode_agents`를 켜면 `agent()`는 자식 세션에 하위 에이전트를 띄워 결과를 기다린다. `llm()`은 기존 대화 기록과 업무 도구 없이 모델을 호출한다. 둘 다 선택 사항인 JSON Schema로 출력 형식을 지정할 수 있다. 상품 속성 추출과 검토를 연결하는 예시는 편집부가 가정한 사용법이다. [릴리스 설명](https://github.com/anomalyco/opencode/releases/tag/v2.4.3) · [PR #66278](https://github.com/anomalyco/opencode/pull/66278) |

같은 예약을 멈추는 예를 비교했다. 2.4.0에서 인자 없이 `/automation`을 입력하면 현재 프로젝트의 자동화 이름, 트리거, 상태, 다음 실행을 조회할 수 있었다. 일시정지와 재개도 이미 지원했다. 2.4.3에서 새로 공개한 범위는 여러 서버의 작업과 대상 세션을 데스크톱 한 화면에서 보고 조작하는 경로다. [2.4.0 태그의 명령 설명](https://github.com/anomalyco/opencode/blob/v2.4.0/packages/core/src/plugin/command/automation.txt) · [2.4.3 릴리스](https://github.com/anomalyco/opencode/releases/tag/v2.4.3)

## OpenAI Agent Builder와 Evals 종료 일정

6월 3일 고지한 공식 표에 아래 세 항목의 종료 예정일이 11월 30일로 기재돼 있다. 공지 표의 Evals 상태는 읽기 전용이다. 계정에 로그인해 실제 차단 시각이나 전 고객 적용 여부를 확인하지 않았다. [공식 종료 일정](https://developers.openai.com/api/docs/deprecations)

| 대상 | 권장 대안과 이전할 때 확인할 점 |
| --- | --- |
| Agent Builder | 기존 워크플로의 Code 메뉴에서 Agents SDK를 골라 Python 또는 TypeScript 코드를 복사한다. 자체 앱에 옮겨 SDK로 실행하거나 ChatGPT Workspace Agent를 다시 구성할 때 입력으로 사용한다. 워크플로 그래프가 자동 변환되지는 않는다. 고정 순서와 분기, 연결 도구, 인증과 권한을 대표 입력으로 다시 확인한다. Workspace Agent 구성에는 지원되는 워크스페이스와 생성 권한이 필요하다. [이전 가이드](https://developers.openai.com/api/docs/guides/agent-builder/migrate-from-agent-builder) |
| Evals 대시보드·API·해당 평가 흐름의 채점기 | OpenAI Cookbook은 프롬프트와 제공자, 테스트 입력, 판정 조건을 Promptfoo 설정으로 옮기고 새 평가를 실행하는 예를 보여 준다. 과거 실행 기록과는 별개다. 유사도나 모델 기반 채점 결과는 재구성한 채점기로 다시 검증한다. 파인튜닝용 채점기의 일정은 별도다. [Evals → Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo) · [종료 대상 표](https://developers.openai.com/api/docs/deprecations) |
| 재사용 프롬프트 객체와 `/v1/prompts` | 지시문과 변수를 앱 코드로 옮기고 기존 프롬프트 ID를 참조하는 호출을 바꾼다. [프롬프트 객체 이전 안내](https://developers.openai.com/api/docs/guides/prompting/migrate-from-prompt-object) |
| ChatKit | OpenAI는 ChatKit을 계속 제공한다고 명시한다. 화면을 계속 쓰려면 그 화면 뒤에서 실행할 워크플로와 백엔드도 확인해야 한다. [종료 일정](https://developers.openai.com/api/docs/deprecations) · [ChatKit 문서](https://developers.openai.com/api/docs/guides/chatkit) |

## Stripe Link의 블랙프라이데이 결제

Stripe 수석 이코노미스트 어니 테데스키는 미국 현지 11월 28일 블랙프라이데이(11월 27일)의 **Link를 통한 에이전트 거래**를 공개했다. X 직접 접속은 HTTP 403이었고, 공개 미러에서 저자의 기사 전문과 첨부 차트를 열었다. 11월 29일 The Decoder와 Sulat이 같은 발표를 인용했다. Stripe 전체와 전자상거래 시장에서 Link가 차지하는 비중, 총 결제액, 절대 구매 건수는 이 자료로 알 수 없다. [저자의 X 게시물](https://x.com/ernietedeschi/status/2126761033972727947) · [열람한 기사 전문](https://nitter.cf/ernietedeschi/article/2126761033972727947) · [Sulat](https://news.sulat.com/2026/11/29/stripe-link-agent-black-friday/) · [The Decoder](https://the-decoder.com/some-shoppers-let-ai-agents-spend-more-than-10000-on-black-friday-stripe-data-shows/)

| 지표 | 분모·기간과 확인값 |
| --- | --- |
| 결제금액 | 11월 20일 금요일 대비 11월 27일 금요일 **95% 증가**. 11월 20일의 금액을 100으로 놓으면 195다. |
| 구매 건수 | 같은 두 금요일 사이 **71% 증가**. 11월 20일의 건수를 100으로 놓으면 171이다. 두 지수는 각 지표의 기준값을 따로 100으로 둔다. |
| 구매자 수 | 저자는 같은 비교 단락에서 전주보다 **49% 증가**했다고 설명했다. 구매자의 수와 구매 건수는 단위가 다르다. |
| 첫 구매 고객 | 블랙프라이데이에 Link로 에이전트 구매를 한 사람 중 **약 3분의 1**이 에이전트를 통해 처음 구매했다. 이날 구매자의 구성 비율이다. |
| 소매 상품 | 당일 Link 에이전트 결제금액에서 소매의 비중이 가장 컸고, 그 비중이 10월 평균의 두 배였다. 소매 결제금액 자체가 두 배가 됐다는 뜻으로 쓰지 않는다. |

4월 29일 Stripe는 이용자가 지출 요청을 승인하면 원래 카드 정보를 노출하지 않고 일회용 카드나 공유 결제 토큰(SPT)을 제공하는 방식을 소개했다. 현재 Link 제품 설명에서는 구매 건별 승인과 예산 사전 승인을 모두 안내한다. 4월 모바일 화면은 건별 승인 흐름의 제품 예시다. [4월 제품 발표](https://stripe.com/blog/giving-agents-the-ability-to-pay) · [현재 Link 제품 안내](https://link.com/agents)

## 업무 자산 이식 실험과 시간 계산

가상 상품 50개와 비교 요청 20건은 첨부 원고에 담긴 실험 제안이다. 두 실행 환경에서 같은 가격·판매 상태·옵션·배송 정책, 읽기 전용 조회 도구, 기대 결과를 사용한다. 품절·변경된 가격·누락된 속성을 처리하는지 별도 검증기로 확인한다. 가능하면 모델과 추론 설정을 고정하고, 다를 경우 그 차이를 결과에 남긴다. 두 에이전트의 수행 결과나 재사용률 실측 자료는 없다.

원고가 가정한 사람 작업시간은 업무 지식·프롬프트 10시간, 도구·절차 8시간, 평가·판정 기준 12시간이다. 처음부터 다시 만들면 합계 30시간이다. 기존 작업량의 80%를 재사용하고 새 환경 연결에 4시간을 쓴다고 놓으면 `30 × (1 − 0.8) + 4 = 10`시간이다. 두 방식의 차이는 20시간이고 `20 ÷ 30 × 100 ≈ 66.7%`다. 재사용률은 가정한 **사람 작업량 비율**이다. 기존 자산을 처음 만드는 비용과 유지보수, 최종 회귀 테스트의 별도 비용은 이 비교에 넣지 않았다.

| 최근 호에서 물었던 질문 | 이번 실험과의 관계 |
| --- | --- |
| [11월 29일 62호](../news/2026-11-29-agent-recovery.html) | 상품 등록이 끊겼을 때 어느 단계부터 재개할지 모의했다. 이번 입력은 상품 **비교**이고, 실행기를 바꿔도 같은 정책과 판정기가 작동하는지를 관찰한다. |
| [11월 28일 61호](../news/2026-11-28-black-friday-referrals.html) | 호환성 문제 20건을 세 방식으로 조사하고 준비 시간을 만회하는 시점을 계산했다. 이번 20건은 두 실행 환경에 공통으로 주는 비교 요청이다. 결과물은 요청별 판정과 환경별 수정 범위다. |
| [11월 27일 60호](../news/2026-11-27-opencode-scheduled-runs.html) | 검색 시점과 실제 재고가 다른 상품을 추천하는지 확인하는 제안이었다. 이번에는 예외 사례를 고정해 이식 전후에 같은 판정이 나오는지 비교한다. |

기사에 사용한 공식 화면과 편집 도식의 출처는 [미디어 기록](../assets/news/agent-portability-media.md)에 정리했다.
