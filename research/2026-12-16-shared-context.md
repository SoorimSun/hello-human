# 일반뉴스 79호 | 코드보다 먼저 공유해야 할 것, AI와 함께 일하는 조직의 의사결정

[기사](../news/2026-12-16-shared-context.html) · [그림, 영상과 구현 기록](../assets/news/shared-context-media.md)

- 2026년 12월 16일 확인. 제공 원고가 정한 선정 범위는 12월 15일 오전 8시 6분부터 16일 오전 8시 6분까지(한국시간)다. 정확한 발표 시각을 확인할 수 없는 경우 현지 발표일을 사용했다. 날짜만으로 24시간 내 공개를 단정하지 않는다.
- 제목과 부제, 소식 순서, 취소 정책 비교와 시간 계산기의 기본값은 제공 원고를 따랐다. 제품의 발표 범위와 공급사의 평가, 헬로우 휴먼의 적용 예를 분리했다. 아래 자료에서 16일 현재 제공 단계가 달라졌다는 후속 공지는 확인하지 못했다.
- ‘공유 개발 맥락’은 여러 소식을 읽는 편집 관점이다. 각 제품의 통합 사양이나 업계 공인 표준을 뜻하지 않는다.

## 1. Noodles에서 무엇을 넘길 수 있나

- [GitHub Changelog, 12월 15일](https://blog.github.com/changelog/2026-12-15-github-noodles-in-technical-preview/)의 Inside a noodle, Use agents with Noodles, Availability를 확인했다. 초대 방식 기술 프리뷰다. 대기 명단 신청으로 사용이 보장되지 않는다. 정식 출시일이나 생산성 향상률은 제시하지 않았다.
- Decisions에는 담당자와 기한, 판단 근거를 기록한다. Markdown 문서, Doodle 화이트보드, HTML 시제품과 체크리스트를 지원한다. 승인한 계획을 나눠 이슈로 만들고 PR 병합까지 추적할 수 있다. 이슈와 PR에도 기존부터 이유를 적을 수 있으므로 ‘결정을 그동안 기록할 수 없었다’고 서술하지 않았다.
- [GitHub Docs의 Availability와 How agent handoffs work](https://docs.github.com/en/github-noodles/about-github-noodles)에서 Copilot 유료 플랜, 지시문과 페이지 링크 및 ID 전달, 필요할 때 MCP를 통한 조회, 문서를 참고 자료로 다루는 조건, 푸시나 PR 생성 전 저장소와 브랜치 확인 지침을 대조했다. 로컬 플러그인의 도구와 스킬은 발표문 근거다. 한국어 개요는 본문을 확인하지 못해 영문을 연결했다.
- 게임의 도전 과제는 GitHub가 공개한 화면이다. 질문을 한국어로 옮겼다. 주문 취소 회의와 구현 비교는 가상 예다.

## 2. 공유 입력을 분류하는 두 모델

[Google Cloud의 12월 15일 릴리스 노트](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes)에 Decisions API와 Gemini Decision 2가 함께 프리뷰로 실렸다. 한국어 사양 페이지에서 최신 내용을 확인하지 못해 아래 영문 상세 문서를 사용했다.

| 대상 | 확인한 수치와 조건 | 기사에서 지킨 범위 |
| --- | --- | --- |
| [Gemini Decision 2](https://docs.cloud.google.com/gemini/platform/models/gemini/decision) | 최대 입력 262,144토큰(256K), 요청당 질문 1~1,000개, 생성 출력 토큰 0개 | 공통 입력과 질문이 모두 입력 한도와 과금에 포함된다. 출력 토큰 0은 답이 없거나 무료라는 의미가 아니다. |
| [Decisions API](https://docs.cloud.google.com/gemini/platform/models/capabilities/decisions) | 텍스트, 이미지, 음성, 영상, PDF를 공유 입력으로 지원한다. 질문 지시는 텍스트다. 예·아니요, 다지선다, 기준표 점수와 확률을 지원한다. | 프리뷰는 어떤 엔드포인트에서도 데이터 저장 지역을 보장하지 않는다. 파생 이미지 및 음성 토큰은 프로젝트별 메모리에 최대 24시간 캐시될 수 있다. 문서에 별도 시점과 엔드포인트 조건의 디스크 캐시도 있으므로 24시간이 전체 보유 상한이라고 쓰지 않았다. |
| [NVIDIA 한국어 소개, 12월 2일](https://blogs.nvidia.co.kr/blog/nvidia-open-models-advance-frontier-for-enterprises-and-industries/)와 [기술 발표, 12월 15일](https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/) | 2일에는 12월 중 제공 예고, 15일 글에서 실제 모델 제공 확인. 텍스트나 JSON으로 상황을 주면 선택지별 확률을 반환한다. | 자체 배포와 업무별 추가 학습을 지원한다. 단일 문의의 예측 확률을 모집단 정확도와 구분했다. |
| [BF16 모델 카드](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16)와 [NVFP4 모델 카드](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-NVFP4) | 8.49B 파라미터, 한 번 읽을 때 131,072토큰(128K), OpenMDW 1.1. BF16 약 17GB, NVFP4 약 7.09GB. | 두 수치는 가중치 용량이다. 추론과 동시 요청에 필요한 메모리는 별도다. BF16 추가 학습, NVFP4 네이티브 연산용 Blackwell 조건을 구분했다. |
| 모델 카드의 Attention Layouts 및 Evaluation과 NVIDIA 기술 발표 | 기본 accuracy 모드에서는 질문과 상태를 함께 읽는다. throughput 모드에서는 상태를 공유해 여러 질문에 답한다. NVIDIA가 소개한 Hugging Face Decision Index 0.4.1의 중앙값은 판단당 약 18ms다. | RTX PRO 6000 한 장, NVFP4, 처리량 우선 모드다. 같은 성능을 직접 측정하지 않았다. DGX Spark의 다른 평가나 Artificial Analysis 결과, 실제 주문 처리 시간으로 확대하지 않았다. |

[74호의 Google ADK](../news/2026-12-11-decision-engineering.html#adk)는 공통 판단 기능을 연결하는 사례다. 이번에는 직접 운영할 수 있는 모델과 관리형 API를 구분했다. 커머스 여섯 가지 분류 예와 확정 규칙은 모임이 제안한 역할 분담이다.

## 3. Mendix에서 바뀌는 개발 도구

- [Siemens 발표, 12월 15일](https://news.siemens.com/en-gb/siemens-mendix-headless/)과 [Mendix 발표](https://www.mendix.com/press/siemens-bridges-the-ai-governance-gap-letting-enterprises-safely-deploy-agent-built-apps/)에서 Headless Development의 범위를 확인했다. 코딩 에이전트와 CLI로 Studio Pro를 실행하지 않고도 기존과 같은 Mendix 앱 모델을 수정할 수 있다. 시각적으로 다시 검토할 수도 있다.
- Plan Mode의 사전 검토, 승인된 런타임과 구성 요소, 담당 팀, 자동화 검사와 승인 대기는 플랫폼이 지원하는 선택지다. 모든 앱이 자동으로 이 단계를 거치거나 업무 규칙이 맞는다는 뜻은 아니다.
- [CIO](https://www.cio.com/article/4260812/siemens-mendix-goes-headless.html)와 [TechTarget](https://www.techtarget.com/news/whither-the-ide-siemens-mendix-agentic-platform-goes-headless/877230/) 보도도 확인했다. 발표와 실제 공개를 구분했다. CLI 공개 베타는 2026년 12월 18일, 정식 제공은 2027년 1분기 계획이다. Studio Pro 안에서 에이전트를 쓰는 기존 기능의 제공 단계와 다르다.

## 4. 실행 전후와 과정을 평가하는 Harbor

- [12월 15일 릴리스 노트](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes)와 [Google Cloud 한국어 평가 문서](https://docs.cloud.google.com/gemini/platform/optimize/evaluation/evaluate-harbor?hl=ko), [영문 상세 지침](https://docs.cloud.google.com/gemini/platform/optimize/evaluation/evaluate-harbor)을 대조했다. Google Cloud의 Gemini 플랫폼이 오픈소스 Harbor 0.23.0을 활용하는 프리뷰다. 별도 범용 에이전트 출시로 다루지 않았다.
- 사용자 프로젝트의 임시 VM에서 격리된 컨테이너로 여러 단계의 과제를 실행한다. 판정 스크립트는 최종 상태를 검사한다. 도구 활용 과정은 실행 기록으로 별도 평가할 수 있다. 로그와 실행 기록은 Cloud Storage에 남는다. 고정한 데이터셋 버전으로 비교할 수 있다.
- 현재 실행 도구는 `antigravity-cli`다. 평가 실행에 VPC Service Controls와 전체 구간의 고객 관리 암호화 키를 지원하지 않는다. 컨테이너 격리가 모든 외부 통신을 차단한다고 가정하지 않았다. 기사 속 모의 환불 검사기는 독자가 구성할 사례다.

## 5. 기업의 사용량 격차와 분모

[Enterprise Signals 한국어 페이지와 내장 그래프](https://openai.com/ko-KR/signals/enterprise-data/), [영문 본문](https://openai.com/signals/enterprise-data/)과 [2027년 기업 AI 활용 전망](https://openai.com/index/enterprise-ai-in-2027/)을 확인했다. 12월 15일 공개, 관측은 2026년 11월까지다. 한국어 페이지 일부와 전망 링크는 영문으로 제공된다.

| 주장 | 분모와 산식 | 해석 범위 |
| --- | --- | --- |
| 격차 5월 4.9배, 11월 8.1배 | 매월 활성 사용자당 월간 출력 토큰으로 적격 ChatGPT Enterprise 고객사를 정렬한다. 상위 10% 평균을 가운데 10%(45~55백분위) 평균으로 나눈다. (8.1 ÷ 4.9 − 1) × 100 ≈ 65.3%. | 매달 다시 구성한 집단이다. 이번 발표가 갱신한 계산 방식의 값을 사용했다. 중간 기업의 사용량은 지난 1년간 두 배 넘게 늘었다. 구매 성과나 생산성 측정값은 없다. |
| 에이전트 제품 비중 3% → 38% → 76% | 공개 그래프의 2025년 11월, 2026년 5월과 11월 데이터에서 각각 0.03, 0.38, 0.76을 확인했다. Codex, ChatGPT Work, Dots의 출력을 세 제품과 ChatGPT의 출력 합계로 나눈다. | 다른 제품은 2026년 11월 관측 토큰의 3.5%로 이 비교에서 제외됐다. 제품으로 사용 방식을 추정했으며 위임 건수나 성공률은 집계하지 않았다. |
| 기능별 정기 사용 | 2026년 11월 15~21일 주간 활성 사용자 중 사흘 이상 해당 기능을 사용한 비율. 상위와 중간 순으로 컴퓨터 조작 15%와 2%, 플러그인 23%와 6%, 스킬 42%와 16%, 예약 10%와 5%. | 공급사가 각각 약 7배, 4배, 3배, 2배로 기술했다. 반올림된 정수 비율에서 재계산하지 않았다. 스킬은 42 − 16 = 26%포인트 차이다. Dots는 이 기능 비교에서 제외됐다. |

특정 기능의 인과 효과나 전체 시장의 성과를 주장하지 않았다. 전망에 다시 등장한 과거 고객 사례도 새 발표에 넣지 않았다.

## 실험과 계산의 경계

- [76호](../news/2026-12-13-outcome-engineering.html#experiment)는 화면 변경 뒤 결제 테스트 유지, [77호](../news/2026-12-14-adaptive-harness.html#experiment)는 쿠폰 계산 지침의 상세도, [78호](../news/2026-12-15-computer-use-api.html#experiment)는 화면과 API로 최저가를 찾는 비교다. 이번에는 취소 조건 변경의 근거를 전달했을 때 누락되는 예외와 사람의 설명 부담을 비교한다.
- 같은 테스트 프로젝트와 모의 서비스를 두 벌 준비해 공통 요청만 주는 A와 결정 기록도 주는 B를 나눈다. B는 정보량이 많다. 응답, 상태, 모의 환불 내역을 독립적으로 확인할 8가지 사례와 재요청 검사를 제안했다. 모델 비교와 동시성 시험은 수행하지 않았다.
- 독자가 조작하는 검증기는 위 실험의 정답을 설명하는 규칙이다. 가상 화면과 실제 출고 지시 기록이 다르면 후자를 우선한다. 중복 요청에서 취소와 환불을 추가로 실행하지 않는다는 가정을 명시했다. 모델 호출이나 결제 기능은 없다.
- 원고에 적힌 시간과 계산식은 그대로 사용했다. 한 건을 세 대상에게 따로 설명하는 상황을 한 건당 3회로 세고, 공유 문서는 한 건에 한 번 쓴다. 40 × 3 × 20분 = 2,400분, 40 × (15 + 3 × 3)분 = 960분. 차이는 1,440분으로 월 24시간, 60%, 같은 업무량을 가정한 연 288시간이다. 운영비나 실제 절감 실적을 추정한 수치가 아니다.
