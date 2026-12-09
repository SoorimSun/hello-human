# 2026년 12월 9일 일반뉴스 72호 조사 기록

확인일은 2026년 12월 9일(한국시간)이다. 제공 원고의 소식 선정 구간은 12월 8일 08:24부터 9일 08:24까지다. 공식 페이지에 날짜만 있는 경우 게시 분·초까지 구간 안에 있었다고 단정하지 않았다. 제품 기능·데모는 발표 자료로 검토했다.

## Muse Ember 1.1

- 연구 블로그 표기는 12월 8일, 개발자 가이드 표기는 7일이다. 개발자 가이드에서 Muse Code와 Meta Model API 제공, 문서 추출·도구 호출 용도와 텍스트·이미지·오디오·영상 입력을 확인했다. [Meta 연구 발표와 평가 원표](https://research.meta.ai/blog/muse-ember-1-1) · [Meta 개발자 가이드](https://dev.meta.ai/resources/blog/build-with-muse-ember-1-1)
- 100만 토큰당 달러 정규 요금. 1.0의 입력 20만 토큰 이하 구간은 새 입력 0.10, 출력 0.50, 캐시 조회 0.004다. 1.1은 모든 입력 길이에 각각 0.07, 0.35, 0.002다. 새 입력·출력 30%, 캐시 조회 50% 인하이며 1.0 장문 할증 폐지와 별개다. 무료 프로모션 종료는 12월 15일 23:59 PST, 한국시간 16일 16:59다. 이용량 제한, 다른 도구의 비용, 참여 경로별 조건이 있다. [Vercel 제공 경로 공지](https://vercel.com/changelog/muse-ember-1-1-now-available-on-ai-gateway-for-free) · [Meta API 요금표](https://dev.meta.ai/docs/pricing-rate-limits)
- Meta가 인용한 Artificial Analysis Intelligence Index v5.0.2. 각 모델의 최대 추론 설정에 해당하는 점수와 정규 가격 기준 과제당 비용을 같은 행으로 짝지었다. Ember 1.0 36.1점/$0.136, 1.1 40.8점/$0.077, Claude Haiku 5.5 36.5점/$0.411, GPT-6 Luna 27.9점/$0.152. 비용 감소는 (0.136−0.077)/0.136 ≈ 43.4%다. 업무 재현 비용으로 해석하지 않는다. [Meta 연구 발표와 평가 원표](https://research.meta.ai/blog/muse-ember-1-1)
- 16개 렉서를 옮긴 개발자 시연에서 1.0 작업 에이전트 41개와 계획 모델의 $5.78, 1.1 단독의 $0.24는 모델과 실행 구성이 동시에 바뀐 값이다. 통제 실험이나 분업의 평균 효율을 주장할 근거로 쓰지 않았다. [Meta 개발자 가이드](https://dev.meta.ai/resources/blog/build-with-muse-ember-1-1)

## Nano Banana 3

- 12월 8일 한국어 출시 안내와 모델사 자료에서 객체 선택 편집, 레이어 분리, 가려진 배경 보완, 색상·글꼴 지정 및 투명 배경 출력을 확인했다. API와 Flow에서 요청하는 SVG는 다시 편집할 수 있는 텍스트와 이미지 레이어를 함께 담을 수 있다. 전체 사진을 벡터로 변환한다거나 모든 제품 화면에서 SVG를 내려받는다고 쓰지 않았다. [Google 한국어 출시 안내](https://blog.google/intl/ko-kr/company-news/technology/nano-banana-3-gemini-app-kr/) · [DeepMind 모델 소개](https://deepmind.google/models/nano-banana/nano-banana-3/) · [Google Cloud 기능 설명](https://cloud.google.com/blog/products/ai-machine-learning/announcing-nano-banana-3)
- Google Pics의 빠른 출시와 예약 출시는 각각 12월 8일과 15일부터 1~3일에 걸쳐 배포한다는 공지다. 새 기능의 영어 우선 제공은 이 공지의 Pics 기능 범위다. Gemini와 모델 전체에 확대하지 않았다. [Google Pics 배포 일정](https://workspaceupdates.googleblog.com/2026/12/google-pics-upgrades-to-nano-banana-3-with-layer-editing-one-click-image-tools-and-visual-inspiration.html?m=1)
- 풍경 그림을 레이어로 펼치는 공식 인터랙티브 예제와 제품의 출력 품질을 구분했다. 기사 속 상품 배너는 업무 적용 예다. [Google 발표의 Split any image into layers](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) · [Google 레이어 시연 열기](https://storage.googleapis.com/deepmind-media/DeepMind.com/Models/nano-banana/layers/index.html)

## Ping Identity

- 회사 발표와 배포본에서 Identity for AI의 소비자 에이전트 지원 확대를 확인했다. 발표 시각은 미국 동부시간 12월 8일 09:00, 한국시간 23:00이다. 두 페이지는 같은 발표다. 고객 신원과 위임, 에이전트 신호, 기업 정책, 위험 정보를 행동 시점에 결합해 허용·확인 요청·거절할 수 있다는 공급사 설명이다. [Ping Identity 발표](https://press.pingidentity.com/2026-12-08-Ping-Identity-Expands-Identity-for-AI-to-Detect-and-Control-Agents-Acting-on-Behalf-of-Consumers) · [시각이 표시된 배포본](https://www.prnewswire.com/news-releases/ping-identity-expands-identity-for-ai-to-detect-and-control-agents-acting-on-behalf-of-consumers-302959714.html)
- 발표의 소매 결제 예를 바탕으로 5만 원 위임, 조회가 4만 8천 원, 결제가 5만 2천 원이라는 가상 사례를 구성했다. 거래에서의 실제 탐지율·응답속도 및 가격을 주장하지 않았다. [Ping Identity 발표](https://press.pingidentity.com/2026-12-08-Ping-Identity-Expands-Identity-for-AI-to-Detect-and-Control-Agents-Acting-on-Behalf-of-Consumers)

## Anthropic

- 12월 5일 공동 성명은 두 회사가 미공개 모델을 평가하며 각각 기존 암호의 수학적 약점을 발견했다고 설명했다. 당시 일반 대중에 즉각적인 위협이 없으며 NIST의 양자내성 표준에 영향을 주지 않는다는 발표다. 8일 소식은 그 후속 이용 정책이다. [OpenAI와 Anthropic 공동 성명](https://www.anthropic.com/news/joint-statement-cryptography)
- 12월 8일 변경 공지에서 널리 쓰이는 암호를 깨는 방법의 개발·개선과 기반 수학 문제 연구에 대한 정책, 세 모델의 보호 기능, 검증 프로그램 고객을 포함하는 적용 범위를 확인했다. 앱 암호화 추가와 구현 결함 수정은 제한 의도가 없는 업무다. 수학 연구·새 암호 설계의 오차단 가능성이 있다. Opus 세션 0.006% 미만은 회사 예상치다. [Claude 정책 변경 공지](https://claude.com/changelog/cyber-safeguards-cryptanalysis) · [AP 보도](https://apnews.com/article/d5b36b40e9086d99e62387ff016e37dc)

## AWS Strands Box

- 12월 1일 AgentCore 런타임 지원, 8일 운영 구조 해설이다. 개발자 문서는 Strands Box를 프리뷰로 표시한다. 새 서비스 정식 출시로 분류하지 않았다. [AgentCore 지원 공지](https://aws.amazon.com/about-aws/whats-new/2026/12/agentcore-runtime-strands-box/) · [AgentCore 개발자 문서](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-get-started-box.html)
- 세션별 microVM 안의 Box가 Dogwood 정책을 적용한다. 이전 행동도 조건이 될 수 있다. 외부 도구의 비밀은 Identity와 Gateway 쪽에 두며, Gateway는 허용한 목적지로 요청을 보낼 때 자격 증명을 붙인다. 실행 역할 자체의 권한은 별도로 존재한다. Gateway가 자동으로 Box 정책을 재검사한다는 보장은 없다. 별도 Gateway 정책, 최소 권한, 사설망, 로그 접근은 구성자의 몫이다. [AWS 기술 가이드와 원본 구성도](https://aws.amazon.com/blogs/machine-learning/deploy-ai-agents-with-layered-policy-governed-isolation-using-strands-box-on-amazon-bedrock-agentcore-runtime/)

## 상품정보 실험과 계산기

- 원고의 4단계 업무 배분, 가상 문서 100건(40/40/10/10), 3개 비교 경로, 핸드크림 기대 결과, 정확도와 모델 비용 비교를 보존했다. 앞선 호의 쿠폰 규칙 변경, 위임 후 검증과 달리 이번에는 근거 없는 필수값의 생성 여부와 검증 완료 건당 비용을 본다. 실험·제품 측정은 수행하지 않았다.
- 원산지 누락은 원문에 근거가 없으므로 재호출하지 않고 사람에게 보낸다. 재해석 가능한 충돌에만 상위 모델을 한 번 호출하며 재검증에 실패해도 검토로 보낸다. 총용량은 50mL × 2의 계산값이다.
- 월 1만 건은 20영업일 기준 하루 500건의 신규·변경 물량을 가정한다. 가상 문서에서 표가 있는 40건을 프로그램으로 처리한다고 놓았다. 15%는 경량 모델이 읽은 문서 중 재분석할 비율의 시나리오 값이다. 실제 상품군의 비율이나 100건의 실험 결과로 일반화할 근거는 없다. 경량 호출 6,000건 중 900건이 고성능 모델을 한 번 더 호출한다.
- [Meta Model API 표준 요금](https://dev.meta.ai/docs/pricing-rate-limits)을 12월 9일 확인했다. 100만 토큰당 새 입력/출력은 Muse Ember 1.1이 0.07/0.35달러, Muse Wonder 1.0이 4/20달러다. 캐시 할인과 출시 무료 행사는 제외했다. [12월 8일 서울 15시 30분 기준 환율](https://www.yna.co.kr/view/AKR20261208135900002)은 달러당 1,320.20원이다.
- 두 모델의 첫 추출은 입력 2,000/과금 출력 400토큰으로 가정했다. 재분석은 원문에 첫 답을 덧붙이고 더 긴 답을 받는 상황으로 3,000/800토큰을 잡았다. 사용량과 추출 품질은 측정하지 않았다. 원화 단가는 (입력 토큰 × 입력 요금 + 출력 토큰 × 출력 요금) ÷ 1,000,000 × 1,320.20을 소수 둘째 자리로 반올림해 경량 첫 추출 0.37원, 고성능 첫 추출 21.12원, 고성능 재분석 36.97원으로 정했다.
- 월 호출료는 A(고성능) 211,200원, B(경량) 3,700원, C(업무 배분) 35,493원이다. C는 6,000 × 0.37원 + 900 × 36.97원이다. A와 C의 차액은 175,707원(83.2%), 같은 조건으로 12개월이면 2,108,484원이다. C가 B보다 더 쓰는 31,793원은 시급 3만 원으로 환산한 2분짜리 검토 32건에 해당한다. 인건비 환산은 가정이며 계산기 합계에는 넣지 않는다.
- 공통 검증 비용은 세 방식에서 제외했다. C에만 생기는 추가 실행비를 전체 문서당 평균으로 넣을 수 있다. 실측값이 없어 기본은 0원이다. 별도 인프라, 구축, 유지보수, 세금과 사람의 작업 시간은 기본 추정액에서 제외한다.
- 월 문서 수는 0~50,000건(100건 간격), 두 비율은 0~100%다. 경량 단가는 0~100원, 고성능 첫 추출과 재분석은 각각 0~500원, 추가 실행비는 0~50원이다. 단가 간격은 0.01원이다. 단계별 문서 수는 정수로 반올림하고 기준 비용이 0원이면 비율을 산정하지 않는다.

[기사](../news/2026-12-09-task-routing.html) · [미디어와 도식 기록](../assets/news/task-routing-media.md)
