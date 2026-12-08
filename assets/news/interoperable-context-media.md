# 일반뉴스 71호 미디어 기록

2026년 12월 8일 확인. 본문 원고에는 도식의 제목과 설명, 두 계산기의 기본 상태가 텍스트로 남았다. 아래 비교표와 계산기는 이를 기사에 맞게 다시 구성했다.

| 대상 | 확인한 원본과 채택한 표현 |
| --- | --- |
| Interoperable Context | [공동 선언문](https://interoperable-context.org/letter)에 참여사 로고와 설명이 있다. 원본 재사용과 정보 보호의 관계는 쿠폰 정책을 고치는 편집부의 전후 비교로 설명했다. |
| Muse EU | [Meta EU 뉴스룸](https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/)이 보도용 이미지 다운로드를 제공한다. [대표 원본](https://about.fb.com/wp-content/uploads/2026/12/Jolly-EU-2-1.png)의 [공식 768px 버전](https://about.fb.com/wp-content/uploads/2026/12/Jolly-EU-2-1.png?w=768)을 `interoperable-context-muse-eu.png`로 저장했다. 768×960 PNG 전체 프레임이다. 공항의 Muse와 여행 가방은 EU 출시 홍보물이다. 옆의 협력사 목록은 각국 발표에 근거한다. |
| Muse 구매 승인 | [영국 출시 원문](https://about.fb.com/news/2026/11/introducing-muse-in-the-uk-a-personal-ai-agent-you-control/)의 [Meta 제품 시연](https://about.fb.com/wp-content/uploads/2026/11/009_3018_Hatch-Sizzle_NAM_Acq_EN_UAC_1920x1080_83s_Null_Muse_M0-1996.mp4?_=1)을 공식 서버에서 재생한다. 포스터 `muse-uk-purchase-poster.jpg`는 이미 저장소에 있는 약 28초 지점의 예상 금액과 승인·거절 화면이다. [기존 프레임 출처](docker-mcp-events-media.md). EU 제휴 상점에서 거래한 기록으로 쓰지 않았다. |
| Kimi Code | [CLI](https://github.com/MoonshotAI/kimi-code/releases/tag/@moonshot-ai%2Fkimi-code@2.9.1)와 [Desktop](https://github.com/MoonshotAI/kimi-code/releases/tag/kimi-code-desktop@1.6.1)의 릴리스 설명, [오류 처리 변경 내역](https://github.com/MoonshotAI/kimi-code/pull/5970)에 근거한 자체 도식이다. 파일 경로에 숫자를 보낸 예에서 이전의 두 가능성과 새 버전의 실패 반환·입력 수정 순서를 비교한다. 파일명, 입력값, 오류 설명은 예시이며 실제 실행 로그가 아니다. |
| JD.com JoyAI | [당일 영문 발표](https://jdcorporateblog.com/jd-com-launches-joyai-beta-a-personal-ai-agent-that-turns-everyday-requests-into-action/)에서 소개한 서비스 범위를 확인했다. [중국 App Store](https://apps.apple.com/cn/app/id6738300386)의 개발사 제공 iPhone 이미지 다섯 장 중 JD 직영점 주문과 여행 계획을 보여 주는 두 장을 인용했다. Meta와 JD의 전략 비교는 편집부가 작성했다. |
| AWS Context와 주문 취소 | [AWS 한국어 설명](https://aws.amazon.com/ko/blogs/korea/aws-helps-agents-do-more-with-your-data/)을 배경으로 인용했다. 주문 취소 정책 원본에서 개발·쇼핑·운영 에이전트로 이어지는 그림과 최종 주문 서비스의 역할은 모임의 제안이다. |
| 두 계산기 | 실제 모델 호출이나 거래가 없는 브라우저 내 계산이다. 원고에서 정한 입력과 기본 결과를 보존하고 입력 범위, 동률, 작업시간 증가도 구현했다. 계산식과 범위는 [조사 기록](../../research/2026-12-08-interoperable-context.md)에 있다. |

Chrome에서 EU 이미지가 원본 비율로 로드되고, 영국 시연이 1920×1080·83초로 인식되는 것을 확인했다. 키보드로 재생해 시간이 진행한 뒤 일시 정지했다. 포스터에 예상 금액과 Deny·Allow 선택지가 보인다. 재생과 해당 장면을 확인한 범위이며 영상 속 구매를 재현하지 않았다.

## JoyAI 공식 앱 소개 화면

2026년 12월 8일 중국 App Store에 표시된 앱은 3.0.2, 개발자 표기는 宿迁伴心智能科技有限公司다. 스토어에서 제공하는 WebP 전체 프레임 두 장(각 459×998)을 자르거나 재인코딩하지 않고 보관했다. 원문은 이미지에, 한국어 설명은 캡션에 두었다.

- [직영점 주문 원본](https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/45/f2/99/45f29902-2ebc-66ba-c87f-584e27f440da/2.png/460x998bb.webp) → `joyai-jd-shopping.webp`. 300위안 이하 징둥 직영 상품 요청, 6단계 완료 표시, 1.98m 세트와 86.4위안 주문 카드의 已支付(결제 완료)를 확인했다. 카드 앞에 사용자 승인 화면은 보이지 않는다.
- [여행 계획 원본](https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/70/79/76/707976fe-e3c7-8a9b-04db-edb33df3aa0b/3.png/460x998bb.webp) → `joyai-travel-plan.webp`. 아이와 모간산에 이틀간 여행하는 조건, 멀미와 휴식 요청, 1,000위안 이하 예산, 총 950위안이라는 제안이 보인다. 숙소를 골랐다는 답변까지 담겼으며 예약 확인서는 보이지 않는다.
