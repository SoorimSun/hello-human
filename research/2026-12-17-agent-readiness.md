# 일반뉴스 80 근거와 편집 기록

[쇼핑몰의 새로운 고객, 사람을 대신하는 AI 에이전트](../news/2026-12-17-agent-readiness.html) · [원본 화면과 자체 도식](../assets/news/agent-readiness-media.md)

2026년 12월 17일 한국시간에 확인했다. 제공 원고의 소식 선정 구간은 12월 16일 08시 51분부터 17일 08시 51분까지다. 개별 발표의 정확한 게시 시각을 모두 확보하지 못해 날짜는 각 원문 기준으로 적었다. 네 회사의 16일 신규 발표와 피클의 국내 후속 발표를 구분했다. 12월 1일 통계, 규격과 기존 제품 문서는 배경 근거다.

## 상품 탐색과 판매

- [Adobe 뉴스룸, 12월 16일](https://news.adobe.com/news/2026/12/adobe-unveils-new-tools)의 Commerce Business Agent 설명에서 상점이 상품 선택과 판매가, 상품 표시만 할지 거래까지 허용할지 정함을 확인했다. 판매자와 이용자 동의 조건이 붙는 추천과 가격 및 프로모션, Personal Agent Optimization의 방문 의도 분석, AEM Sites Optimizer의 장애 파악, Poppy 기반 스킬과 Brand Concierge를 구분했다. [Commerce 제품 페이지](https://business.adobe.com/products/commerce)도 확인했다. 이번 기능의 구체적인 상용 일자는 확인하지 못했다. Reuters 원문과 발송 시각은 본문 근거에서 뺐다.
- 같은 발표가 제시한 소매 사이트 내 에이전트의 페이지 방문 10건 중 1건과 검색 8건 중 1건을 각각 10%, 12.5%로 환산했다. 오류의 세부 분류, 에이전트별 표본 수, 구매 중단 건수는 알 수 없다. 전체 방문 1조 회를 오류 비율의 분모로 놓지 않았다.
- [Adobe, 12월 1일 미국 사이버 먼데이 집계](https://news.adobe.com/news/2026/12/us-cyber-monday-hits-record)의 AI 유입 기준은 소비자의 링크 클릭이다. 전년 당일 대비 방문 91% 증가, 같은 날 비AI 채널 대비 구매 전환율이 상대적으로 72% 높음. 72%p 차이, 전체 구매 중 자율 거래 비중으로 읽지 않는다.
- [The Verge, 12월 16일](https://www.theverge.com/report/1054844/agentic-shopping-bots-blockers-capitalism)의 공개 기사 본문에서 Shopify 관계자의 소규모 구매 언급과 UST의 미국 연말 시즌 자율 구매 1% 미만 추정치를 확인했다. 서로 다른 주체의 발언과 전망이며 Adobe 통계와 비교하거나 합산하지 않는다.

## 에이전트 신원과 개별 거래

- [시에라 영문 공지 및 본문 하단 한국어 발표](https://sierra.ai/blog/pickle-joins-poppy)의 영문 날짜는 15일, 서울 발표는 16일이다. 시에라와 메타가 주도한 Poppy에 피클이 설계 파트너로 참여하고 식별부터 도입할 계획이라고 밝혔다. [머니투데이](https://www.mt.co.kr/future/2026/12/16/2026121617293420702)와 [이데일리](https://www4.edaily.co.kr/News/Read?mediaCodeNo=257&newsId=03407926645679176)의 16일 보도도 대조했다. 설계 참여나 기존 피클의 예약 및 주문 대행 사례를 국내 Poppy 결제 실적으로 확대하지 않았다.
- [시에라가 10월 9일 초안에 실은 그림](https://sierra.ai/blog/poppy#how-personal-agent-protocol-works)은 기업이 선택하는 접점과 채널 간 세션 연결을 설명하는 데 사용했다. [11월 13일 1.0 발표](https://sierra.ai/blog/releasing-poppy)와 현행 1.0 규격에 비춰 확인했다. 채널마다 인증정보를 전달하는 방법이 다르므로 초안의 동일 토큰 설명을 가져오지 않았다.
- [공식 재킷 예시](https://personalagentprotocol.org/#examples)에서 1단계 기능 탐색, 2단계 비로그인 문의, 3단계 쇼핑몰 로그인과 계정 접근 허용, 4단계 교환 제안, 5단계 승인 전달과 교환 접수를 확인했다. 실제 연동 테스트가 아닌 공개 시연이다.
- [Poppy 1.0 기본 규격](https://personalagentprotocol.org/docs/1.0/spec) 1~5절에서 공개 문서 경로와 채널, 요청을 보낸 운영자 확인, 세션, 계정 접근의 구분을, 6~9절의 개요에서 채널과 미지원 업무 처리를 확인했다. 로그인 없는 API에서 세션 신원에 의존하지 않는 경우와 고객 계정 접근을 구분했다. 본문 표는 단계 순서가 아니다.
- [선택 확장](https://personalagentprotocol.org/docs/1.0/extensions)과 [operations v3](https://personalagentprotocol.org/docs/1.0/extensions/operations)의 1절과 재시도 원칙을 확인했다. 특정 조건 버전에 대한 승인과 같은 승인으로 최대 한 번 실행하는 원칙이다. 규격은 이용자 지시에 따른 에이전트 승인도 다룬다. 직접 결제 승인과 한도 검사는 이번 가상 상점이 정한 조건이다. 피클이나 Adobe가 이 확장까지 제공한다고 쓰지 않았다.
- 공통 창구는 모임의 설계안이다. [UCP](https://ucp.dev/), [ACP](https://www.agenticcommerce.dev/), [MCP](https://modelcontextprotocol.io/docs/getting-started/intro), [OAuth 2.0](https://www.rfc-editor.org/rfc/rfc6749.html)에서 각 범위를 확인했다. Poppy의 UCP 확장이 두 규격의 역할을 나누는 사례다. 실제 플랫폼별 지원이나 상호운용 시험을 뜻하지 않는다.

## 마케팅과 클라우드

- [Salesforce, 12월 16일](https://www.salesforce.com/news/stories/expanded-marketing-cloud-portfolio-ai-era/)의 발표와 하단 일정표, [Palmata 한국어 설명](https://www.salesforce.com/kr/marketing/palmata/), [CIO 보도](https://www.cio.com/article/4261365/salesforce-unveils-new-marketing-cloud-portfolio-for-ai-era.html)를 확인했다. 제품군 확대 발표다. Palmata와 Listen Labs는 제공 중, Marketing Cloud Next의 Campaign Agent와 Commerce Cloud의 Agentic Commerce Search 및 Carter는 정식 제공이다. ChatGPT 내 마케팅 스킬 15개는 베타, Data 360 목표 기반 고객 세분화는 2027년 2월 베타 예정이다.
- 2만 3천 개가 넘는 구매 관련 프롬프트와 30일간 긍정적 브랜드 인식 17% 개선은 Salesforce 마케팅팀 자체 사례다. 절대 지표나 매출 변화로 환산하지 않았다. 패딩 조사와 캠페인을 연결한 과정은 가상 적용 예다.
- [Cloudflare 기술 블로그](https://blog.cloudflare.com/oidc-workers-bindings/), [16일 변경 기록](https://developers.cloudflare.com/changelog/post/2026-12-16-federated-credential-bindings/), [Workers 문서](https://developers.cloudflare.com/workers/configuration/federated-credentials/)를 대조했다. 베타인 `federated_credentials`에서 Worker 코드 밖에서 OIDC 토큰과 제공사 임시 인증정보를 처리하는 기본 지원 대상은 AWS, Google Cloud, Anthropic, OpenAI다. `oidc_tokens`로 코드가 토큰을 직접 얻는 방식과 구분했다. 권한 남용 방지와 쇼핑몰의 거래 승인은 별도 설계 대상이다. 독립적인 보안 검증은 하지 않았다.
- [Cloudflare의 AWS 연동 문서](https://developers.cloudflare.com/workers/configuration/federated-credentials/aws/), [인증정보 처리 절차](https://developers.cloudflare.com/workers/configuration/federated-credentials/), [AWS STS](https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRoleWithWebIdentity.html) 확인. 관리자가 Cloudflare의 발급자를 등록한 뒤 신뢰 정책에서 Worker 식별자와 대상(audience)을 제한하며, 역할에 필요한 권한을 부여한다. 캐시에 유효한 인증정보가 없을 때 Cloudflare가 서명하는 OIDC JWT의 유효시간은 5분이다. 이 바인딩으로 얻는 AWS STS 세션은 15분이며 AWS 일반 기본값으로 확대하지 않는다. 격리 영역에서 임시 인증정보를 보관하고 AWS 요청에 SigV4로 서명한다.
- [AWS의 S3 SDK 예제](https://docs.aws.amazon.com/ko_kr/sdk-for-javascript/v3/developer-guide/javascript_s3_code_examples.html)와 [S3 작업별 권한](https://docs.aws.amazon.com/ko_kr/AmazonS3/latest/userguide/using-with-s3-policy-actions.html)을 대조했다. 고정 키 코드는 장기 키를 직접 읽는 서버의 비교 예시다. SDK의 유일한 인증 방식으로 설명하지 않는다. 두 코드의 대상은 같은 가상 파일이다. 바인딩 이름, 리전과 파일명은 설명을 위해 정했다. 지정된 Worker에 재고 파일의 읽기 권한만 허용하고 다른 권한 부여가 없는 조건이다. 임시 인증정보 발급과 파일 삭제 권한 검사를 구분한다. 고객의 구매 승인 여부는 별도 업무 판단이다.

## 보안 모델

- [Google 영문 발표, 16일](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/)와 [한국어 발표, 17일](https://blog.google/intl/ko-kr/company-news/technology/gemini-titanium-frontier-cyber-defense-kr/), [TechCrunch 보도](https://techcrunch.com/2026/12/16/google-launches-titanium-its-first-dedicated-frontier-cyber-model/)를 확인했다. Fairwind Beacon 추가 심사를 거친 일부 파트너부터 이용한다. 발표 당시 입력과 출력 각각 100만 토큰에 6달러, 30달러다. Chrome 팀의 CodeMender 시험과 향후 파트너 대상 CodeMender 제공은 구분한다.
- 크로미엄 평가의 검증된 취약점 수는 동급 경쟁 모델 대비 5배이며 기존에 알려지지 않았던 140건을 포함한다. 별도 시험에서 외부 연구자 및 그룹 5곳이 48시간 동안 제보한 제로데이는 한국어판 기준 100건 이상이다. SEC-bench Pro의 탐지 pass@1은 92.2%다. 서로 다른 대상과 단위이며 수치의 출처는 Google이다. 일반 코드베이스의 발견율이나 실제 배포 성공률로 확대하지 않았다.
- 17일 확인 범위에서 위 핵심 내용을 뒤집는 정정이나 Adobe의 확정 제공일을 찾지 못했다. 가격과 접근 대상은 발표 시점 기준이다.

## 모임의 실험과 가정

- 77호의 계산 지침 비교, 78호의 화면과 API 비교, 79호의 주문 취소 정책 문서 실험과 달리 요청자와 위임 범위가 바뀌어도 공통 검사에서 같은 결과가 나오는지 묻는다. 실행 권한 명세는 설명용이다. 모의 서비스 연동 실험과 제품 도입은 수행하지 않았다.
- 원고의 방문 대비 6.5%, 주문서 대비 약 72.2%를 재현하려고 1,000건에서 90건을 거쳐 65건이 완료된 것으로 두었다. 중간 720건, 480건, 180건은 설명을 위해 추가했다. 같은 요청을 중복 집계하지 않는다.
- 개별 개발시간 = 에이전트 수 × 기능 수 × 개별 기능 시간. 공통 개발시간 = 초기 구축 + 기능 수 × 공통 기능 시간 + 에이전트 수 × 어댑터 시간. 기본값은 400시간과 320시간으로 차이는 80시간, 개별 방식 대비 20%다. 초기 200시간을 한 곳당 56시간씩 회수하므로 네 곳에서 처음 앞선다. 정확히 같아지는 경우와 시간 절감이 불가능한 경우도 구분한다. 실제 단가, 운영비나 회사 실적을 사용하지 않았다.
