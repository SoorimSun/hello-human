# 일반뉴스 81 원본 자료와 도식

[기사](../../news/2026-12-18-agent-enterprise.html) · [주장별 근거](../../research/2026-12-18-agent-enterprise.md)

2026년 12월 18일 확인했다. 첨부 원고의 파비콘과 빈 도식 자리 대신 아래 발표 자료와 가상 사례를 사용했다. 공식 이미지 네 장은 제공사가 배포한 파일을 내려받아 크기와 내용, 형식을 그대로 유지했다. 기사에서 각 이미지를 선택하면 큰 그림이 열린다. 각 자료에 대해 별도 재배포 허가 조건까지 확인하지는 못했다.

## 기사에 실은 그림

| 위치 | 제공자와 원문 | 용도와 확인 범위 |
| --- | --- | --- |
| 국내 기업의 Poppy 합류 | 시에라 [12월 17일 서울 발표](https://sierra.ai/kr/blog/poppy-in-korea)의 [원본 PNG](https://cdn.sanity.io/images/ca4jck6w/production/12bf0dfe0bd8baf7b08bd88cf7de8d90144555d7-1600x900.png) | [1600 × 900](agent-enterprise-poppy.png). 이번 소식의 대상인 국내 참여사와 먼저 참여한 글로벌 기업을 구분할 수 있어 명단을 실었다. 업종과 이름은 본문을 바탕으로 접이식 표에도 정리했다. 서비스 제공 목록으로 해석하지 않는다. |
| 업무별 모델 선택 | Kong [Intelligent Routing](https://konghq.com/blog/product-releases/intelligent-routing)의 [공식 도식](https://prd-mktg-konghq-com.imgix.net/images/2026/12/6b204e1c-image3.png?auto=format&fit=max&w=2560) | [1999 × 707 PNG](agent-enterprise-route.png). 12월 17일자 2.4 발표에서 연결한 자료다. 디버깅 업무에서 등급별 점수와 상대 비용을 비교하는 예시다. 실측 비용이나 제품의 실제 관리 화면으로 설명하지 않았다. |
| 정책 적용 순서 | Kong [Policies in Konnect](https://konghq.com/blog/product-releases/policies-in-konnect)의 [공식 도식](https://prd-mktg-konghq-com.imgix.net/images/2026/12/6b12f06f-blog-widget-2.png?auto=format&fit=max&w=2560) | [1344 × 508 JPEG](agent-enterprise-access.jpeg). 2.4 발표에 연결된 자료다. 접근 규칙과 지출 한도에 따라 403과 429로 갈리는 지점을 보여 준다. CDN 주소는 png를 포함하지만 제공된 응답은 JPEG다. |
| 자동화에 대한 설문 | Anthropic [12월 15일 Economic Index](https://www.anthropic.com/research/economic-index-december-2026-report)의 [그림 5](https://assets.claude.com/3a340bb1eaef40ed9c8aa45f0e254a7cf4163f3e.png?w=2560&q=70&fm=webp&fit=max) | [1920 × 1080 WebP](agent-enterprise-survey.webp). 2026년 4월과 10월의 응답, 2027년 4월에 대한 응답자의 전망을 분리했다. 전망을 나타내는 점선 테두리와 신뢰구간이 보이도록 전체를 유지했다. |

## Meta의 공식 시연

- [12월 17일 개발자 가이드의 Talk to your coding agent](https://dev.meta.ai/resources/blog/introducing-muse-realtime-voice#example-talk-to-your-coding-agent)에서 제공한 [영어 영상](https://dev.meta.ai/media/1453)을 원격 재생한다. 1920 × 1080, 55.4초다. 첫 장면과 약 28초 지점에서 테스트 점검 요청, 사용자 승인, 작업 기록 및 진행 상황 질문을 화면의 대화로 확인했다. 쇼핑 바구니 예제와 Muse Code 연결은 개발자 가이드 설명을 대조했다. 종합 소개 영상과 Mac 조작 예시보다 기존 에이전트에 위임하는 절차가 직접 보이는 이 영상을 골랐다.
- 같은 날 [연구 발표의 Languages](https://research.meta.ai/blog/muse-realtime-voice#languages)가 제공하는 [한국어 샘플](https://research.meta.ai/articles/muse-realtime-voice/audio/languages/korean-v2.m4a)도 원격 재생한다. 6.65초다. [항공 상담 시연](https://research.meta.ai/blog/muse-realtime-voice#delegation)은 발표 페이지로 연결하고 임시 미디어 주소는 옮기지 않았다. 위임 기능과 언어 예시를 구분했다.
- 두 파일 모두 공식 원문 링크를 남겼고, 자동 재생과 반복 재생을 사용하지 않는다. 로컬 기사에서 Chrome으로 두 플레이어의 초기 정지 상태, 키보드 재생, 시간 진행 및 일시정지를 확인했다. 음소거 상태에서 확인했으므로 발음과 대화 품질이나 전체 음성 내용은 검증하지 않았다. 제공사 주소와 네트워크에 의존한다.
- [연구 발표의 산점도와 점수표](https://research.meta.ai/blog/muse-realtime-voice#agentic-voice-and-conversational-quality)를 대조했다. 설정을 구분할 수 있도록 5개 모델의 평가 점수와 질문 음성 1시간당 비용을 한글로 다시 그렸다. 서로 다른 평가 설정을 썼고 Muse는 비공개 평가다.

## 기사에서 구성한 예시

- [같은 재고 문의가 답변이 되기까지](../../news/2026-12-18-agent-enterprise.html#voice-comparison)는 12월 18일 [LiveKit의 구조 비교](https://docs.livekit.io/agents/models/pipelines/)와 [Meta의 음성 API 문서](https://dev.meta.ai/docs/muse-realtime-voice)를 바탕으로 만든 HTML 도식이다. 가상 문의와 답변, 업무 에이전트와 재고 시스템은 같게 두고 STT, LLM, TTS 세 단계와 Muse의 직접 음성 입출력을 비교했다. 양방향 화살표는 업무 요청과 응답을 표시한다. 파형 아이콘은 장식이며 실제 통화 녹음, 응답 시간 또는 처리 성능을 나타내지 않는다. Chrome에서 너비 320, 390, 768, 1366px와 기본 웹폰트, 대체 글꼴로 확인했다.

- [시에라 발표문](https://sierra.ai/kr/blog/poppy-in-korea)과 [Poppy 1.0](https://personalagentprotocol.org/docs/1.0/spec)을 토대로 비서의 신원과 회원의 계정 접근을 구분했다. 80호에 이미 실은 시에라 구조도와 재킷 교환 화면은 반복하지 않았다.
- [UCP의 링크 변경](https://github.com/Universal-Commerce-Protocol/ucp/pull/793)과 [WebMCP 스키마 변경](https://github.com/Universal-Commerce-Protocol/ucp/pull/1183)은 텍스트와 코드 중심이다. [Chrome의 WebMCP 설명](https://developer.chrome.com/docs/modern-web-guidance/guides/webmcp/webmcp?hl=ko)도 확인했다. 상품 번호와 수량, 버전과 우편번호가 담긴 링크, 같은 원두를 화면과 도구로 찾는 두 경로를 새로 구성했다. 실제 구현 화면이 아니다.
- [Kong의 정책 통합 그림](https://prd-mktg-konghq-com.imgix.net/images/2026/12/6b12efd7-blog-widget-1.png?auto=format&fit=max&w=2560)도 확인했다. 본문에는 두 가지 차단 결과가 함께 보이는 흐름도를 골랐다. 자체 비서와 외부 비서를 한 장바구니에 연결한 그림은 모임의 설계 제안이다.
- 위임 검증기는 원고의 가상 회원과 비서, 초기 한도 5만 원, 총액 4만 원, 유효기간 30분을 따랐다. 원고에 없던 조작 범위는 한도와 총액 모두 1천~10만 원 사이 1천 원 단위로 정했다. 예시 버튼은 기본 조건에 이번 요청 취소, 위임 철회, 총액 5만 원, 총액 6만 원, 만료를 각각 적용한다. 장바구니 추가 외에는 금액을 판정하지 않는다.
- 시각별 도식은 원두 추가 한 건의 취소와 위임 철회의 차이를 보여 준다. 검증기는 선택한 업무와 같은 위임으로 별도로 요청한 상품 비교를 각각 판정한다. 업무를 바꾸면 이번 요청의 취소 표시는 해제하고 위임 상태는 유지한다. 회원 계정, 실제 시계, 장바구니 저장소나 실거래 API에 연결하지 않는다.

## 사이트 확인

- Chrome에서 라이트와 다크, 너비 320~1366px, 실제 웹폰트와 대체 글꼴, 좁은 화면과 데스크톱 스크린샷을 확인했다. 네 이미지의 로딩과 원본 크기, 목차 이동, 홈과 목록의 기사 연결, 필터 전환과 목록 복귀 후 읽음 표시도 확인했다.
- 검증기는 다섯 업무, 다섯 체크박스의 32가지 조합, 한도 3가지와 총액 6가지로 만든 2,880개 조건에서 이번 요청과 새 상품 비교의 판정을 대조했다. 예시 버튼과 초기화, 업무 변경, 키보드 및 모의 터치, 자바스크립트가 없거나 인쇄할 때의 대체 표도 확인했다. 이 검사는 설명 화면의 동작에 한정된다.
