# 일반뉴스 81 근거와 편집 기록

[국내 기업 20여 곳, 개인 AI 비서를 맞을 준비에 나서다](../news/2026-12-18-agent-enterprise.html) · [원본 화면과 도식](../assets/news/agent-enterprise-media.md)

2026년 12월 18일 한국시간에 확인했다. 제공 원고의 선정 범위는 12월 17일 08시 40분부터 18일 08시 40분까지다. UCP는 병합 시각까지 확인했다. 시에라는 한국어 발표문의 서울 날짜와 국내 보도를, Meta와 Kong은 현지 발표일을 기준으로 삼았다. 모든 자료의 최초 공개 분까지 확인한 것은 아니다. 15일자 조사와 기존 규격은 배경이다.

## Poppy에 참여한 국내 기업

- [시에라 한국어 발표](https://sierra.ai/kr/blog/poppy-in-korea)의 페이지 상단은 12월 16일이다. 본문 첫 문장에는 17일 서울로 명시했고, [헤럴드경제](https://biz.heraldcorp.com/article/10972967)가 17일 16시 03분 보도했다. [피클의 국내 발표](https://sierra.ai/blog/pickle-joins-poppy)는 16일이다. 원고에서 언급한 이데일리 보도 시각은 이번 기사에 쓰지 않았다.
- 시에라와 Meta가 주도하는 규격의 설계 파트너에 국내 기업 20여 곳이 참여한다는 발표다. BGF리테일, 카카오뱅크, 대한항공, LG유플러스 등은 보도자료의 분야별 명단에서 확인했다. 이름은 발표문에 따라 페이싸인, 헬로우봇으로 썼고 피클과 피클플러스를 구분했다. Shopify, Stripe, Walmart는 글로벌 참여사다. 개별 기업에서 실제 지원하는 기능이나 서비스 개시 여부는 이 자료만으로 확인할 수 없다.
- [Poppy 1.0](https://personalagentprotocol.org/docs/1.0/spec)의 구성 표와 3~6절을 대조했다. 탐색, 세션, 로그인, 연속성, 채널은 시에라가 소개한 다섯 관점이다. 세션의 에이전트 및 가명 이용자 식별, OAuth의 계정 접근, 브라우저 쿠키를 구분한다. 하나의 토큰이 모든 채널의 권한을 준다고 해석하지 않았다. 공개 조회와 회원 대리 요청도 다르다.

## UCP의 두 변경과 WebMCP의 단계

- [#793](https://github.com/Universal-Commerce-Protocol/ucp/pull/793)은 12월 17일 14시 39분 52초, [#1183](https://github.com/Universal-Commerce-Protocol/ucp/pull/1183)은 14시 40분 18초에 main으로 병합됐다(한국시간). GitHub 병합 정보와 변경 파일을 직접 대조했다. [릴리스 목록](https://github.com/Universal-Commerce-Protocol/ucp/releases)에서 확인한 최신 정식 버전은 v2026-08-25다.
- [퍼머링크 기본 설명](https://ucp.dev/specification/permalink/)에서 브라우저가 여는 GET 링크와 구매 승인을 구분했다. [#793 병합본의 Versioning 절](https://github.com/Universal-Commerce-Protocol/ucp/blob/d5d3d692ecbd01019b0cc82d8168f45da0fe98f3/docs/specification/permalink.md#versioning)을 우선했다. PR의 초기 설명과 달리 선택한 상점 프로필의 `ucp/version`은 생략할 수 있다. 이 값은 UCP 핵심 필드 경로의 해석 버전이다. 경로나 상품 표기 자체가 달라지는 호환 불가능한 변경에는 다른 엔드포인트를 쓴다.
- 버전 미지정만으로 거절하면 안 되고 문서화한 기본 버전을 쓴다. 형식은 맞지만 미지원인 경우 명시적인 호환 규칙을 적용할 수 있다. 없으면 UCP 필드 경로로 주어진 값을 적용하지 않으며 안전하게 해석할 수 있으면 고객이 해결할 화면으로 안내하도록 권고한다. 중복과 잘못된 형식은 별도의 오류 처리 대상이다. 본문의 도메인과 원두 상품, 수량 및 우편번호는 설명용이다.
- [#1183의 서비스 스키마 변경](https://github.com/Universal-Commerce-Protocol/ucp/pull/1183/files)에서 허용 값에 webmcp를 추가하고 플랫폼 선언의 schema 조건 등을 반영했다. 전체 연결 방법을 담은 [#1073](https://github.com/Universal-Commerce-Protocol/ucp/pull/1073)은 확인 당시 열려 있었다. 2027-01-07 버전에도 추후 반영한다는 계획에는 WebMCP 규격 확정 조건이 붙는다. [12월 16일 커뮤니티 그룹 초안](https://webmachinelearning.github.io/webmcp/)과 [Chrome의 한국어 설명](https://developer.chrome.com/docs/modern-web-guidance/guides/webmcp/webmcp?hl=ko)에서 페이지가 브라우저 안에 도구를 등록한다는 점을 확인했다. 최종 표준이나 UCP 전체 구현으로 표현하지 않았다.
- [MCP](https://modelcontextprotocol.io/docs/getting-started/intro)와 [A2A](https://a2a-protocol.org/latest/)의 역할은 각각 도구 및 데이터 연결, 에이전트 간 협력으로 소개했다. 이 규격들을 함께 배포하거나 상호운용성을 시험한 결과는 없다.

## Meta의 음성 대화

- [Meta AI Research](https://research.meta.ai/blog/muse-realtime-voice)와 [개발자 블로그](https://dev.meta.ai/resources/blog/introducing-muse-realtime-voice)에 12월 17일 출시로 표시된다. 개인 비서 Muse에 적용했고 Meta Model API로 개발자가 쓸 수 있다. [음성 API 안내](https://dev.meta.ai/docs/muse-realtime-voice)에 한국어 포함 11개 언어가 나온다. 음성 선택지 200종 이상은 전 언어를 통틀어 센 값이다. 클라이언트 쪽 기존 에이전트에 위임하는 방식과 서버 쪽 Muse 모델이 도구를 쓰는 방식을 구분했다. 코딩 예시는 전자다.
- [요금표](https://dev.meta.ai/docs/pricing-rate-limits)와 개발자 설명 기준 세션은 최대 60분, 연결 중 침묵 포함 초 단위 계측이다. 60분 × 분당 0.02달러 = 음성 연결 1.20달러다. 위임한 추론과 도구 요금은 별개다. 실제 상담원가나 운영 시간을 추정하지 않았다.
- [Meta 연구진의 비교 그래프와 표](https://research.meta.ai/blog/muse-realtime-voice#agentic-voice-and-conversational-quality)에서 평가 점수와 질문 입력 음성 1시간당 달러를 대조했다. Gemini Live Duplex 1 Medium 91점과 8.12달러, Gemini Live 1 High 90점과 3.59달러, Muse Realtime Voice와 Muse Ember 1.0 Max 87점과 1.41달러, Gemini 4 Live High 87점과 4.15달러, GPT-Live-1 Astra medium 84점과 5.83달러다. 전체 순위의 상위 다섯 개가 아니라 원고가 고른 다섯 설정이다. Muse는 Artificial Analysis의 비공개 평가이며 음성 1.20달러에 Ember 토큰 비용 0.21달러를 합산했다. 경쟁 모델은 Meta가 12월 16일 기준으로 인용한 공개 순위다. 자체 재측정하지 않았다.

### 추가 확인한 음성 처리 구조와 컨택센터 사례

- 12월 18일 [LiveKit의 구조 비교](https://docs.livekit.io/agents/models/pipelines/)와 [발화 순서 및 끼어들기 설정](https://docs.livekit.io/agents/logic/turns/tuning/)을 확인했다. STT가 옮긴 글을 LLM이 읽고 응답을 작성한 뒤 TTS가 음성으로 합성하는 구성과 음성을 직접 입출력하는 모델을 비교했다. 기존 방식도 스트리밍과 끼어들기를 지원할 수 있다. 중간 텍스트를 통한 오류 추적, 고정 문구 읽기, 말의 높낮이와 강세 등은 두 구성의 특성을 설명하는 예시다. 특정 모델의 한국어 인식률이나 지연을 측정하지 않았다.
- [Meta의 음성 API 사용 순서](https://dev.meta.ai/docs/muse-realtime-voice) 3~5단계에서 발화가 끝난 뒤 응답, 사용자 발화 시 응답 중단, 양쪽 발화의 전사 이벤트, 위임을 명시적으로 설정해야 하는 조건을 확인했다. 실시간 처리, 동시 발화 및 업무의 비동기 실행을 구분했다. 음성 입출력에 별도 STT와 TTS를 붙일 필요가 없다는 설명은 앱 관점이다. 응답 재생을 멈추면 이미 시작한 거래도 취소된다고 가정하지 않았다.
- [Amazon Connect의 Nova Sonic 설정](https://docs.aws.amazon.com/ko_kr/connect/latest/adminguide/nova-sonic-speech-to-speech.html)에 따르면 음성 응답은 모델이 처리하고 상담 흐름과 의도 관리는 Connect에 남는다. [AWS의 AICC 구축 예시](https://aws.amazon.com/ko/blogs/tech/aicc-builder-series-1/)에서 전화 흐름과 도구 호출, 업무 시스템과 사람 상담원 연결을 확인했다. 기존 제품 안에서도 음성 모델을 교체할 수 있는 사례로 썼다. 특정 지역의 지원 언어, 시장점유율, 비용 절감이나 실제 상담 성과는 추정하지 않았다. AICC 업체의 경쟁 요소 변화와 평가 기준은 헬로우 휴먼의 해석이다.
- [Genesys의 분석 기능과 콜센터 통계](https://www.genesys.com/ko-kr/capabilities/reporting-analytics)에서 고객 의도 분석과 최초 통화 해결 비율을 확인했다. 기존 컨택센터도 다루는 업무다. 비교표는 음성 기술과 향후 비중이 커질 것으로 보는 업무 역량을 나눴다.

## Kong AI Management 2.4

- [12월 17일 발표](https://konghq.com/company/press-room/press-release/kong-brings-automated-model-selection-and-interoperable-policy-enforcement-to-konnect)와 [2.4 제품 설명](https://konghq.com/blog/product-releases/ai-management-2-4)을 대조했다. Intelligent Routing은 비공개 베타다. Policies in Konnect와 kong-harnesses CLI는 정식 제공이며 CLI의 최초 대상은 Claude Code다. CLI 지원을 쇼핑몰에 적용된 자동 주문 기능으로 확대하지 않았다.
- [모델 선택 설명](https://konghq.com/blog/product-releases/intelligent-routing)과 2.4 설명에서 후보 모델, 업무별 공개 평가, 고객 계약 가격과 우선순위를 확인했다. 캐시를 위해 대화 안에서 선택을 유지하는 것이 원칙이며 맥락 압축 시 재평가, 하위 에이전트 별도 선택, 장애 시 전환 등 예외가 있다.
- [정책 설명](https://konghq.com/blog/product-releases/policies-in-konnect)의 허용 규칙, 거절 우선과 평가 불가 시 차단은 Kong의 동작 설명이다. 정책 평가 오류 처리를 Cedar 자체의 일반 동작으로 옮기지 않았다. 지출 한도는 모델과 도구 사용 정책이다. 고객의 원두 구매 예산은 모임 사례이며 별도 업무 규칙이다.

## 배경과 실험

- [Anthropic Economic Index, 12월 15일](https://www.anthropic.com/research/economic-index-december-2026-report)의 그림 5와 설명에 따르면 2026년 4월과 10월 설문에 모두 응한 Claude 개인 구독자 중 취업자 약 650명이 스스로 추정한 업무 비중이다. 범위형 응답의 중간값을 사용한 비가중 평균은 36.3%와 44.2%다. 50.8%는 4월 기준으로 2027년 4월을 내다본 값이다. 실제 자동화율이나 노동시간 절감률과 구분했다. 미국의 AI 노출도별 산업 생산성 변화는 다른 경제적 요인의 영향도 가능하다. 직업군별 실업률과 임금의 상대적 차이에 대한 해석은 보고서의 관찰 기간에 한정한다.
- 78호는 가격과 배송비를 화면과 API에서 비교했고 79호는 주문 취소의 업무 기준을 공유했다. 80호는 공개 조회와 결제 권한, 재시도를 다뤘다. 81호에서는 요청 취소, 위임 철회와 만료, 총액 변경을 저장 직전에 확인한다. 10시 위임, 10시 28분 접수, 4초 뒤 취소 또는 철회 기록, 접수 5초 뒤 재고 응답과 10초 뒤 새 비교 요청은 가상 시각이다.
- 도입부의 “담지 마”는 대기 중인 원두 추가 한 건을 취소해 달라는 뜻으로 해석했다. 이번 요청만 취소하면 위임은 유효하고, 위임을 철회하면 같은 위임으로 보낸 새 상품 비교까지 차단한다. 쇼핑몰이 저장 전에 변경을 기록한 경우만 비교한다. 이미 저장했다면 별도 삭제가 필요하다. 모두 실험을 위해 정한 규칙이다.
- 위임 명세는 제공 원고를 따랐다. 주문은 현 위임으로 실행하지 않고 유효한 고객에게 새 승인이 필요함을 알린다. 결제는 차단한다. 유효한 위임으로 보낸 회원 대리 요청만 대상으로 하므로 만료 후 검색 차단과 80호의 익명 공개 검색 허용은 양립한다. 모의 서비스 실험은 제안이며 실제 권한 관리, 외부 API 연동, 성능 및 비용 실측은 하지 않았다.
