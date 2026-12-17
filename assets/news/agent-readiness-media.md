# 일반뉴스 80 화면과 도식

[기사](../../news/2026-12-17-agent-readiness.html) · [주장별 확인 기록](../../research/2026-12-17-agent-readiness.md)

2026년 12월 17일에 확인했다. 제공 원고에 들어 있던 검색 서비스의 파비콘은 제외했다. 도표의 빈 자리와 조작 화면의 텍스트는 아래 가정에 따라 재구성했다.

## 기사에서 볼 수 있는 원본

| 글 안의 위치 | 제공자와 출처 | 파일과 쓰임새 |
| --- | --- | --- |
| 판매자 에이전트 | [Adobe, 12월 16일 발표 자료](https://news.adobe.com/news/2026/12/adobe-unveils-new-tools)의 [다운로드 이미지](https://news.adobe.com/news/downloads/images/2026/12/media_1ff0c4684f5db4bf74cb204077215fc9709a44e3a.jpg) | [1736 × 1416 JPEG](agent-readiness-merchant.jpg). 개인 에이전트 Muse가 제품 이미지의 메타데이터를 통해 판매자에게 연결돼 휴대전화 구매 조건을 묻는 예시다. 한 대화에서 실제 결제까지 끝냈다는 의미는 없다. |
| 오류 분석 | 같은 Adobe 발표의 [점검 목록](https://news.adobe.com/news/downloads/images/2026/12/media_1c5fe67fb3b7bfaed05a6e21de1a06e05c24f15f1.jpg) | [1442 × 422 JPEG](agent-readiness-fixes.jpg). 쿠키 배너가 페이지를 가리는 예다. 해당 행은 식당 페이지이고 패딩이 등장하는 쇼핑몰은 모임이 만든 사례다. |
| 코드와 인증 분리 | [Cloudflare, 12월 16일 기술 블로그](https://blog.cloudflare.com/oidc-workers-bindings/)의 [새 구조](https://blog.cloudflare.com/_emdash/api/media/file/01M9Y4A4RMYS19PK4SPS9P9C58.png) | [1999 × 974 PNG](agent-readiness-binding.png). Worker와 신원을 증명하고 토큰을 교환하는 실행 영역을 구분해 보여 준다. |
| 접힌 비교 자료 | 같은 Cloudflare 글의 [기존 구조](https://blog.cloudflare.com/_emdash/api/media/file/01M9Y4A2YFVN5YYCD8XMRT6SAC.png) | [1999 × 944 PNG](agent-readiness-oidc.png). 코드가 직접 토큰 교환을 처리하는 OIDC 예시다. 모든 OIDC 구현에 대한 설명으로 확대하지 않는다. |
| Poppy 연결 구조 | [시에라, 10월 9일 초안 발표](https://sierra.ai/blog/poppy#how-personal-agent-protocol-works)의 [원본 PNG](https://cdn.sanity.io/images/ca4jck6w/production/94d93af527e36c988094686a8afac7d4c9c99b12-2913x1639.png)와 [사이트용 WebP](https://sierra.ai/-/cdn/image?src=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fca4jck6w%2Fproduction%2F94d93af527e36c988094686a8afac7d4c9c99b12-2913x1639.png&width=1920&quality=75) | [1920 × 1080 WebP](agent-readiness-poppy.webp). 2913 × 1639 원본과 구성을 대조했다. 시에라가 제공하는 웹용 파일을 그대로 저장했다. 여러 개인 에이전트, 기업이 제공하는 접점과 세션의 관계를 보여 준다. |
| 재킷 교환 | [Poppy 공식 사이트의 Three everyday tasks](https://personalagentprotocol.org/#examples)에서 첫 번째 예시의 5단계 | [1105 × 807 PNG](agent-readiness-poppy-exchange.png). 12월 17일 공개 시연의 다음 화살표를 눌러 1~5단계 내용을 확인하고 마지막 시연 패널만 직접 캡처했다. 대화와 회사 측 처리 결과를 함께 담았다. 예시의 최초 공개일은 미확인이다. 피클의 동작이나 실제 주문 기록이 아니다. |

Adobe와 Cloudflare 파일 네 개는 투명 배경을 포함해 원본 바이트를 유지했다. 자르거나 덧그리지 않았다. Adobe 뉴스룸의 Downloads와 Cloudflare 공식 글에서 확인했다. 별도 재배포 허가 조건은 확인하지 못했다. 기사 안에서는 그림을 선택해 원본 크기로 볼 수 있다. 모든 원본이 브라우저에서 열리는지, 표시 비율과 대체 설명이 맞는지 확인했다.

## 확인한 다른 자료

- **Adobe** 점검 점수 예시와 호텔 문의 유형 화면도 살폈다. 점검 점수나 예약 페이지 도달 수가 판매 실적으로 읽히지 않도록 본문에는 오류 행과 판매자 대화를 골랐다. 직접 쇼핑과 위임 비교는 패딩 사례로 그렸다. 페이지 10칸과 검색 8칸은 발표의 오류 비율을 따로 표시한다.
- **시에라와 Poppy** [피클 발표](https://sierra.ai/blog/pickle-joins-poppy)의 파트너 로고 모음과 [규격](https://personalagentprotocol.org/docs/1.0/spec)의 구성 표를 확인했다. 파트너 로고는 제외했다. 초안 당시의 구조도와 현재 규격에 맞춘 공식 시연을 함께 실었다. 세션과 계정 권한을 나눈 표는 유지했다. 시에라와 Poppy 자료의 별도 재배포 허가 조건은 확인하지 못했다.
- **Salesforce** [12월 16일 발표](https://www.salesforce.com/news/stories/expanded-marketing-cloud-portfolio-ai-era/)의 대표 이미지와 [한국어 제품 페이지](https://www.salesforce.com/kr/marketing/palmata/)에 있는 [브랜드 인식 예시](https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/10/Card-1_-Steering-Control-webp.webp?w=1024)를 확인했다. 신발 브랜드의 언급과 인용, 인식 지표가 보인다. 제품 예시의 최초 게시일은 미확인이다. 자동 반복되는 WebP라서 해당 화면은 제품 페이지로 연결했다. 자사 팀의 17% 개선 수치를 입증하는 화면으로 쓰지 않았다. 인터뷰와 캠페인 도식은 각 도구의 용도를 이어 본 가상 업무다.
- **Google** [영문 발표](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/)의 [벤치마크 GIF](https://storage.googleapis.com/gweb-uniblog-publish-prod/original_images/gemini-titanium__benchmarks-table.gif)와 추천사 카드, [한국어 발표](https://blog.google/intl/ko-kr/company-news/technology/gemini-titanium-frontier-cyber-defense-kr/)의 평가 본문을 살폈다. Chrome 팀, 외부 연구자 시험과 SEC-bench Pro의 단위가 달라 비교 그래프 대신 각 평가 조건과 수치를 묶어 표시했다. 발표문 수치만 사용했다. 추천사와 GIF를 재사용하지 않았다.

## 모임이 만든 화면

- **Cloudflare 인증 흐름** 기사 안의 `#stock-auth`는 [공식 처리 순서](https://developers.cloudflare.com/workers/configuration/federated-credentials/)와 [AWS 바인딩 안내](https://developers.cloudflare.com/workers/configuration/federated-credentials/aws/)를 한국어로 재구성한 설명용 시퀀스 다이어그램이다. 2026년 12월 17일 확인했다. 서버 코드와 격리된 인증 처리 영역, AWS를 구분하며 AWS의 STS와 S3는 한 열에 표시했다. 미리 저장한 임시 인증정보가 없는 첫 요청을 가정한다. 요청에 따라 읽기 성공, 서명 후 S3의 삭제 거부, 신뢰 조건 불일치에 따른 STS의 발급 거절을 보여 준다. 키 표시는 서명 처리 위치를 나타낸다. 실제 키나 고객 자료, 네트워크 호출을 사용하지 않는다. 자바스크립트가 없으면 기본 조회 경로와 두 거절 사유를 본문에서 볼 수 있다.
- 어댑터와 공통 게이트웨이 구조는 제안이다. 방문과 주문서, 결제 완료를 포함한 여섯 단계 수치는 [가상 계산 근거](../../research/2026-12-17-agent-readiness.md)에 적었다. 상용 서비스를 연동하지 않았다.
- 권한 검사에는 원고의 여섯 업무, 신원, 고객 인증, 업무 위임과 거래 승인을 살렸다. 중복 처리 조건과 결제액 조작을 더했다. 원고에서 빠진 입력 범위는 1천 원부터 40만 원까지 1천 원 단위로 정했다. 결제 시 한도는 20만 원, 배송비를 포함한 결제액은 19만 8천 원으로 시작한다. 업무 변경 시 위임과 거래 승인, 재시도 표시가 초기화된다. 결제액이 바뀌면 이전 거래 승인을 해제한다. 조건을 바꿔 보는 정책 검사이며 실제 승인 증명이나 거래 저장 기능은 없다.
- 개발시간 계산기의 여섯 기본값은 원고를 따랐다. 조작 범위는 에이전트 1~15개, 업무 1~50개, 개별 1~16시간, 공통 1~20시간, 어댑터 0~160시간(4시간 간격), 초기 구축 0~400시간(10시간 간격)으로 정했다. 막대는 더 큰 총시간에 맞춰 그린다. 시간이 일치하는 경우와 처음 절약되는 지점을 구분한다.
- Chrome에서 화면 너비 320~1366px, 라이트와 다크 모드, 목차 이동, 터치와 키보드, 자바스크립트를 끈 경우의 표와 계산 예시, 메뉴와 탭, 글을 읽고 조작한 뒤 목록 재방문을 확인했다. 권한은 여섯 업무 × 체크 조건 32종 × 결제액 5종을 검사했다. 계산기 최솟값과 최댓값, 초기값과 동일 시간, 더 오래 걸리는 경우, 절감 불가 조건을 대조했다. 외부 웹폰트를 차단한 환경에서도 가로 넘침이 없었다.
