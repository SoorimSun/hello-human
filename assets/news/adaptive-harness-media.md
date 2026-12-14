# 일반뉴스 77호 시각 자료와 실습 화면

2026년 12월 14일 확인했다. [기사](../../news/2026-12-14-adaptive-harness.html)와 [조사 기록](../../research/2026-12-14-adaptive-harness.md)을 함께 참조한다. 제공 원고에는 도식의 설명과 수치, 화면 문구가 있었고 실행 코드나 화면 원본은 없었다. 아이콘과 검색용 이미지 링크는 본문 근거로 쓰지 않았다.

## 원본 자료와 편집부 그림

- **Promptfoo.** [실행 이력 문서](https://www.promptfoo.dev/docs/tracing/)의 예시를 [0.128.0 태그의 원본 PNG](https://raw.githubusercontent.com/promptfoo/promptfoo/0.128.0/site/static/img/docs/trace.png)에서 가져왔다. [로컬 원본](adaptive-harness-promptfoo.png)은 3232 × 1904, 233,581바이트다. 변경하지 않았다. 이미지 자체의 최초 게시일은 미확인이다. Copyright (c) Promptfoo 2025. [라이선스 고지](adaptive-harness-promptfoo-LICENSE.txt)를 동봉했다. 문서 검색 690ms와 하위 조회 3개가 보이는 일반 예시다. 12월 13일 새로 공개된 [Claude Managed Agents 연동](https://www.promptfoo.dev/docs/providers/claude-managed-agents/)의 실측 화면으로 쓰지 않았다. 입문 문서의 번역 비교 화면은 주제와 거리가 있어 제외했다. 본문의 환불 조회 표는 중간 응답과 최종 결과의 차이를 설명하기 위해 구성했다.
- **Hermes Agent.** Nous Research의 [12월 13일 Canary](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261213T065224Z-v1.0.3), [공식 음성 안내](https://hermesagent.com/docs/user-guide/features/voice-mode)와 [수정 코드](https://github.com/NousResearch/hermes-agent/commit/b2cffb664c1be36ec2d74749aedd80584b4103c4)를 대조했다. 인계가 처음부터 없던 경우와 뒤늦게 도착한 경우를 구별할 수 있게 도식을 직접 구성했다. 통화 화면만으로는 복구 여부를 판정할 수 없다. 다섯 상태와 고객 안내는 가상 사례다.
- **WhatsApp.** [Meta의 시장별 안내](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/ai-providers/)와 [영국 CMA 기록](https://www.gov.uk/cma-cases/suspected-abuse-of-a-dominant-position-by-meta-in-relation-to-its-treatment-of-third-party-ai-assistants-and-agents-on-its-whatsapp-platform-in-the-uk)은 정책 문서다. [Engadget](https://www.engadget.com/2342919/meta-is-banning-instinct-from-whatsapp-in-the-us-and-most-other-countries-founder-says/)의 메신저 선택 화면은 계정과 업무의 이전 결과를 보여 주지 않는다. 반품 신청을 이어 가는 두 경로는 제안용 그림이며 Instinct의 실제 내부 구조나 고객 이전 성공 사례를 묘사하지 않는다.
- **Superpowers.** [올슨의 12월 12일 글](https://www.randalolson.com/2026/12/12/superpowers-plugin-coding-agent/)에 실린 해결률, 시간 분포, 추정 비용 그래프의 설명과 [점수표](https://github.com/rhiever/superpowers-benchmark/blob/main/data/scores.csv)를 확인했다. 해결률은 0~100%의 같은 축으로 재구성했다. Sol의 비용은 큰 값 $2.19를 막대의 끝으로 놓고 $0.75는 약 34.25% 너비로 표시했다. 시간 분포는 저자가 보고한 중앙값의 방향만 서술했다. 원본 도표를 복제하지 않았다.
- **FactorioBench.** Olam Labs의 [12월 12일 연구](https://olamlabs.ai/research/factorio-bench)와 [보고서 7쪽](https://olamlabs.ai/research/factorio-bench/paper.pdf#page=7)을 대조했다. 추론 강도, 표의 실행 횟수와 통과율을 8개 모델에 대해 다시 그렸다. [연구진이 공개한 Gemini 4 Neon의 벨트 배치 화면](https://assets.olamlabs.ai/platform-assets/olam/releases/factorio-bench/proofs/intro-1/neon-balancer-built-tall.5a4254f20906.webp)은 연구 페이지의 설명과 원본 주소를 확인해 별도 링크만 연결했다. 이미지의 재배포 권한은 확인하지 않았다. 게임 판매 페이지와 포럼의 일반 참고 사진은 연구 사례와 혼동할 수 있어 싣지 않았다.

## 제안과 입력 화면

- 적응형 하네스 그림은 공통 정책에서 A와 B로 갈라져 동일한 도구, 실행 기록, 검증기로 이어지는 편집부의 설계 예시다. 표와 막대 수치는 HTML에 기록했다.
- 두 요청은 각각 복사할 수 있다. 원고의 주문 1에 배송비 오적용을 가려낼 주문 2를 추가했다. 비교 대상이 요청 방법에 국한되도록 두 요청 모두 한도 적용 전후의 할인액, 근거, 테스트 사례를 받는다. 주문별로 금액과 시간을 입력하고 독자가 근거를 직접 확인한다. 금액 일치만으로 통과시키지 않는다. 네 응답이 모두 통과하고 시간을 채웠을 때만 합계를 표시한다. 실습은 모델이나 별도 서버에 연결하지 않는다.
- 비용 계산기의 10,000회, $0.12와 $0.06, 95%씩은 원고의 기본값이다. 조작 범위는 편집 과정에서 월 100~50,000회(100회 간격), 실행당 $0~1($0.01 간격), 통과율 0~100%(1%p 간격)로 정했다. 월 비용과 예상 통과 건수, 건당 비용, A 대비 B의 차이를 보여 준다. 업무량과 통과율은 가정이며 모델 청구 내역을 읽지 않는다.
- JS가 없을 때는 두 요청의 본문, 두 주문의 기대 금액과 검산 기준, 계산기의 기본값과 비교표가 남는다. JS는 원문을 기록한 뒤 `DOMContentLoaded`에서 초기화한다.

## 로컬 확인

Playwright Chromium에서 브라우저 요청을 로컬 파일로 연결해 프로젝트 하위 경로에서 검사했다. 외부 웹폰트는 제외했다. 320~1320px의 12개 너비에서 가로 넘침을 검사하고 데스크톱과 모바일 스크린샷으로 제목, 표, 그림과 원본 이미지를 대조했다. 밝은 화면과 어두운 화면, 인쇄용 계산기, 키보드와 터치, 주문별 입력 유지와 초기화, 요청 복사, 계산기 최솟값과 최댓값, 통과율 40%의 비용 역전, 통과 건수 0, 기준 비용 0, JS를 끈 화면을 점검했다. 홈과 목록에서 기사로 이동한 뒤 목록에 돌아가 필터별 편수 및 새로고침 뒤의 읽음 표시도 확인했다. 실서비스 배포나 실제 에이전트의 성능은 검증 대상에 포함하지 않았다.
