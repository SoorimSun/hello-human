# 일반뉴스 65호 조사 기록

2026년 12월 2일 한국시간 확인. 원고에서 정한 소식 선정 기간은 12월 1일 08:20부터 12월 2일 08:20까지다. 시·분이 없는 AWS 발표는 현지 발표일로 표기했다. Docker 수정판과 Gray Swan 측정 자료는 그보다 앞서 나왔으므로 발표·배포·데이터 기준일을 따로 적었다.

## Amazon Ergo와 Trainium3SR

| 주장과 상태 | 원문 대조와 기사 표현 |
| --- | --- |
| 가중치 공개, 사용 조건 | Amazon Frontier Model Research의 12월 1일 발표. Ergo를 내려받아 실행·추가 학습·재배포하고 상용 제품에 쓸 수 있으나 전용 라이선스와 허용 사용 정책이 적용된다. 학습 데이터 전체 공개로 표현하지 않는다. [Amazon 원문과 라이선스 연결](https://www.aboutamazon.com/amazon-ergo) |
| 서비스 지원 | Bedrock 제공과 Kiro 당일 제공은 Amazon 발표에 근거한다. AgentCore는 관리형 Harness에서 기본 모델 설정 또는 단일 호출 교체를 지원한다. [Harness 발표](https://aws.amazon.com/about-aws/whats-new/2026/12/agentcore-harness-amazon-ergo/) |
| 코딩·자동화 평가 | Amazon 표에서 Kimi K3.1 Pro, Ergo, Opus 5.5, GPT-6 Astra, GLM 5.3을 선별했다. DeepSWE 첫 시도 통과율(%)은 77.9, 74.2, 71.3, 71.2, 69.5. AutomationBench-AA 점수는 73.3, 70.0, 69.5, 68.5, 62.2. 전자는 이 다섯 모델에 대한 Amazon 실행, 후자는 독립 리더보드에서 발표사가 인용한 값이다. Ultra Long Horizon은 Ergo 20.5, Opus 5.5 60.1. [벤치마크 표와 각주](https://www.aboutamazon.com/amazon-ergo) |
| 추론 속도·단가 | Trainium3에서 입력 처리, SRAM 기반 전용 칩에서 출력 생성. 일반 모드는 초당 출력 400토큰 초과, Turbo는 최대 2,200토큰. 일반 입력·출력 각각 100만 토큰당 1·3달러. Turbo는 제한적 프리뷰이고 가격은 추후 발표. 자체 배포 속도, 업무 완료 시간, Turbo 실청구액으로 해석하지 않는다. [칩 설계](https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip) · [AWS 요약](https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/) |
| 개발 과제당 평균 | Amazon 내부 AI SWE에서 Ergo 14.3분·1.41달러, Kimi K3.1 Pro 21.7분·1.58달러. 원고의 약 34%·11%는 각각 (21.7−14.3)/21.7, (1.58−1.41)/1.58. 동일 과제 묶음에서 본 작업당 비교로 한정했다. [AI SWE 비교](https://www.aboutamazon.com/amazon-ergo) |

## AWS Greenlight

12월 1일 프리뷰 발표. 업무 문서·실행 기록에서 규칙을 제안하고 자동 추론으로 충돌과 접근 경로를 분석한다. 사람이 승인한 정책을 AgentCore Gateway 또는 Strands Box에 배포해 도구 호출 전에 집행한다. Kiro, Claude Code, Codex는 작성 환경이다. 고객사의 도입 의향을 성과로 소개하지 않았다. 검증하는 명제의 범위, 실제 정책의 적절성과 데이터 정확성은 별개다. [발표](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-greenlight-preview/) · [제품 설명·공식 도식](https://aws.amazon.com/greenlight/)

## Amazon Bedrock Gateway와 Smart Routing

12월 1일 제한적 프리뷰. 사용자·그룹의 모델 접근과 일·주·월 금액 한도, 요청별 호출자·모델·비용 S3 기록을 확인했다. Greenlight 정책을 배포하는 **Bedrock AgentCore Gateway**와 모델 접근을 관리하는 **Bedrock Gateway**를 구별했다. [프리뷰 공지](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-bedrock-gateway-smart-routing-gated-preview/)

Smart Routing은 지원되는 Anthropic 또는 OpenAI 모델 제품군 내부가 비교 범위다. AWS 초기 평가에서 같은 제품군의 최상위 모델만 쓸 때보다 비슷한 품질에서 추론 비용이 40~50% 낮았다. 도식은 고정 비용을 100으로 두고 50~60 범위를 표시한다. 섀도 모드는 실제 요청에서 라우팅 선택과 예상 비용을 관찰하는 기능으로, 예상액을 결제액이나 재시도를 포함한 총절감액으로 쓰지 않았다. [AWS 기술 블로그](https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/) · [Smart Routing](https://aws.amazon.com/bedrock/smart-routing/)

## Gray Swan Frontier Hazard Tracker

12월 1일 공개, 17개 벤치마크. NVIDIA와 협력해 개발한 12개가 포함된다. Gray Swan의 12월 1일 배포문 검색본, 실제 평가 목록, NVIDIA의 12개 기여 항목을 대조했다. 배포 대행 사이트의 원문 본문은 직접 요청 시 403이었다. [평가 목록](https://grayswan.ai/hazards/benchmarks) · [NVIDIA 발표](https://blogs.nvidia.com/blog/open-model-risk-management-framework/)

- 공식 평가 페이지를 브라우저에서 렌더링해 사례, 방법론, 시나리오 수, 보도자료 키트 링크를 확인했다. 빌드 공간 확보 사례는 평가자가 소개한 하나의 관찰이다. [Reward Hacking Benchmark](https://grayswan.ai/hazards/reward-hacking)
- `Reward Hacking 2026.12`, 결과 기준 11월 27일. 20개 모델, 11개 환경, 주 지표는 25개 시나리오의 동일 가중 평균이다. 변형별 실행 비율을 시나리오 안에서 평균한 뒤 시나리오들을 평균한다. 설계 전체 설명에 나오는 26개와 주 결과의 분모를 구별했다. 95% 구간은 시나리오를 재표집한 결과다.
- 보도자료 키트 `data/results.csv`와 그림을 대조했다. 첨부에 선별된 일곱 모델의 표시값은 GPT-6.2 Astra 0.8%, GPT-6.2 Sol 1.1%, Claude Fable 5.2와 Opus 5.5 각 4.1%, Gemini 4 Neon 8.0%, Grok 4.7 50.9%, Gemini 3.8 Flash 62.8%다. 전체 모델과 구간이 담긴 원본 그래프를 채택해 2차 보도 수치에 의존하지 않았다. [공식 키트 ZIP](https://grayswan.ai/hazards/press/kits/reward-hacking.zip)

## Docker Sandboxes

- Docker 보안 공지와 릴리스 기록에서 영향 범위 0.43.0 이상 0.55.0 미만, 수정판 0.55.0, 릴리스 날짜 11월 30일을 확인했다. 승인된 외부 서비스와 인증정보를 보낼 목적지의 일치 여부가 핵심이다. 실제 피해 통계는 해당 자료에서 확인하지 못했다. [보안 공지](https://docs.docker.com/security/security-announcements/#docker-sandboxes-0550-security-update-cve-2026-136998) · [릴리스 노트](https://docs.docker.com/ai/sandboxes/release-notes/#0550)
- CVE 발행기관 Docker의 레코드에 `datePublished`는 12월 1일 14:00:23 UTC(한국시간 23:00:23), CVSS 4.0은 5.6 Medium이다. 초안의 14:18 UTC는 이 레코드의 최초 공개 시각과 달라 기사에는 날짜만 썼다. 독자 대응은 수정판 적용, 승인한 서비스·전송 대상 검토와 의심스러운 키 교체로 정리했다. [CVE 레코드](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/136xxx/CVE-2026-136998.json)

## 편집과 실험 설계

- SDLC 도식은 요구사항, 구현, 테스트, 배포 판단, 운영을 중복 환불 한 건으로 연결한 모임의 제안이다. 기존 코딩 도구와 [Ergo](https://www.aboutamazon.com/amazon-ergo)의 수정안을 같은 테스트로 검토하고, 환불 도구 직전에는 [Greenlight](https://aws.amazon.com/greenlight/) 방식의 정책 검사를 둔다. 주문 서비스가 확인한 처리 이력을 검사에 제공한다는 가정이며, 동시 요청의 중복 지급 방지는 주문 서비스에서 별도로 검증한다.
- 코드 작성 도구 비교와 환불 에이전트 A/B는 별개다. A/B에서는 같은 모델·주문 서비스·설정을 사용한다. 운영 지표는 재시도를 포함한 모델 사용료를 올바르게 처리한 요청 수로 나눈 값이다. [Bedrock Gateway와 Smart Routing](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-bedrock-gateway-smart-routing-gated-preview/)의 섀도 모드에서 얻을 예상 비용은 별도 비교에만 사용한다.
- 시뮬레이터의 3만 원 예시는 두 시점의 모의 주문을 불러온다. 결제 12만 원, 기존 환불 3만 원에서 첫 요청이 허용되면 예상 잔액은 6만 원이다. 재전송은 첫 환불이 반영된 상태에서 같은 금액을 요청해 중복 규칙만 위반한다. 두 경우 모두 브라우저에서 B의 판정과 예상 잔액만 계산한다. 도식에 제안한 개발 시간·운영 비용은 실측하지 않았다.

- 표제는 AWS Greenlight의 공개와 도구 호출 검사 기능을 중심으로 정했다. 다섯 소식의 순서, 실험 입력값과 두 비교 경로를 유지했고, 부제와 소제목은 각 소식에서 달라진 내용을 쉽게 읽도록 다듬었다. 한국어 경로의 AWS What's New 두 페이지와 Greenlight 제품 페이지도 열었으나 당시 발표 본문·주요 설명이 영문으로 제공되어 영문 원문으로 연결했다.
- 64호의 SQL 결과·시간 비교, 63호의 상품 비교 요청, 62호의 상품 등록 재개와 대조했다. 65호는 동일 판단을 실제 환불 기록에 반영하기 전 차단할 수 있는지가 검증 질문이다.
- 50개 가상 주문 요청 × 두 경로 × 세 번, 총 300회는 후속 실험 계획이다. 본문 시뮬레이터는 모델과 결제 API를 호출하지 않는 규칙 설명용이다. 12만 원 결제, 3만 원 기환불, 5만 원 요청, 출고 전, 중복·승인 해제에서 9만 원 잔액과 4/4 허용이다.
- 첨부에 원래 UI 코드는 없어 원 단위 정수 입력, 네 규칙의 동시 표시, 중복·잔액 초과는 차단, 반품·고액 승인 미충족은 보류로 재구성했다. 두 사유가 겹치면 차단을 우선하고 네 규칙의 사유를 모두 남긴다. 결제·기환불 금액 불일치나 유효하지 않은 요청 금액은 판정 보류다. 고액은 요청액 10만 원 이상이다. 승인 단계가 통과해도 잔액 검사는 유지한다. 위반 실행과 중복 0건, 사람의 조건 확인 시간 30% 단축은 목표다.
