# 일반뉴스 64호 시각 자료

확인일 2026년 12월 1일. [기사](../../news/2026-12-01-work-completion.html) · [주장별 조사 기록](../../research/2026-12-01-work-completion.md)

## Quick의 파일 협업과 작업 인계

- 종합 발표 원문에 들어 있는 두 공식 YouTube 플레이어 중 AWS 전체 소개 영상을 채택했다. 영상 제목은 ‘Meet AWS Quick, the AI workspace built only for work’, 제작자는 Amazon Web Services, 길이는 1분 34초다. 공식 재생 페이지 메타데이터의 게시 시각은 2026년 11월 29일 22:45 PST(11월 30일 15:45 KST)다. [공식 영상](https://www.youtube.com/watch?v=-RXS0C9nrKU) · [원문 게재 위치](https://www.aboutamazon.com/news/aws/aws-quick-ai-for-work)
- 38초경 고객 Acme의 계약 갱신 계획 초안이 나타나는 장면을 확인했다. 기능 소개를 위해 구성한 AWS 영상으로, 고객 운영 실적이나 Quick Docs 프리뷰를 직접 사용한 화면으로 설명하지 않았다. 공식 원문과 동일한 플레이어를 로컬 HTTP 테스트 페이지에 넣어 초기 정지, 재생 시간 진행, 구간 탐색, K 키 일시정지를 확인했다. 영상을 사이트에 복제·가공하지 않았다. [38초 장면](https://www.youtube.com/watch?v=-RXS0C9nrKU&t=38s)
- 산업별 소개 영상과 파트너 로고 도표도 원문에서 확인했다. 파일 작업 비교와 직접 관련된 계약 초안 장면만 채택했다. [산업별 영상](https://www.youtube.com/watch?v=-BF2-EIoPgI)
- 원고에서 글자로만 남은 전후 비교는 4월 기존 Quick 공지와 11월 예고한 Quick Sheets의 같은 작업을 비교하는 편집부 표로 재구성했다.

## Accertify의 거래 집계와 로이터 기자의 구매

- **두 비율 및 선물 배송 결과**. 기사 안에서 HTML로 재구성한 설명용 도표. 판매자 비율(55%)과 주문 비율(1% 미만)의 분모를 각각 표시한다. 둘째 막대는 1% 상한선이며 실제 수치는 비공개다. 배송 결과는 Reuters의 관찰에 따라 산 5개만 2·2·1로 나눈다. 마무리 단계에서 막힌 11회는 별개다.
- **로이터 원본 취재 영상**. [Reuters Breakingviews 게재본과 자동 대본](https://www.breakingviews.com/video/watch/idRW068923112026RP1/), [공식 YouTube](https://www.youtube.com/watch?v=iYTskzRYvTo), 2026-11-30 공개. 기자가 선물의 대상과 일부 판매처의 제한을 설명하는 대본을 확인했다. YouTube oEmbed에서 제목 «Can an AI shopping assistant make Santa's job easier?», 제공자 Reuters와 임베드 코드를 확인했다. 원본 플레이어를 자동·반복 재생 없이 사용하며 영상 재편집이나 사진 재배포는 없다.
- **월마트 제품 화면**. 11월 24일 공식 페이지의 [세 장면 이미지](https://corporate.walmart.com/content/dam/corporate/images/newsroom/2026/11/shop-with-muse-from-meta/shop-with-muse-from-meta-screens.webp) 위치를 확인했다. 개발사에서 보여 준 구매 절차이며 Reuters의 구매 화면이 아니다. [월마트 사진·영상 정책](https://corporate.walmart.com/policies#photo-and-video-use-policy)과 [사이트 이용 조건](https://corporate.walmart.com/terms-of-use)을 확인해 월마트 발표로 연결했다.

## METR의 사람 작업시간·실행시간·토큰 지출

- 연구진의 [시간별 실행시간 원본 SVG](https://metr.org/assets/images/fixed-task-uplift/hybrid-runtime-over-time.svg)는 1471 × 1357이다. 원본 XML에서 가로축(사람 작업시간), 세로축(프로그램 실행시간, 로그 눈금), 기하평균, 95% 신뢰구간, 표본 수와 재표집 설명을 확인했다. [비용 대비 실행시간 원본](https://metr.org/assets/images/fixed-task-uplift/runtime-vs-expenditure.svg)도 같은 노트가 제공한다.
- 기사에는 확인된 수치로 한국어 HTML 비교표와 막대를 새로 그려 원본 SVG 링크를 함께 제공한다. 막대는 행마다 큰 값을 100%로 정규화했다(4.4/8, 14.7/29.5, 113/665). 단위가 다른 행끼리는 길이를 비교할 수 없다. 원본에 그래프 재배포 허가 표시를 찾지 못해 파일을 저장소에 복제하지 않았다. 최초 공개일 2026-11-30, 확인일 2026-12-01.

## Anthropic의 두 대기 기간

[11월 30일 아모데이의 에세이](https://darioamodei.com/post/we-must-pace-the-frontier-part-2) 본문은 글과 각주 중심으로, 6주·14일·60~90일을 비교한 그림을 제공하지 않는다. 취지와 적용 대상을 비교할 수 있도록 14일 회사 실험과 60~90일 입법 제안을 두 칸으로 배치했다. 학습 시작을 미룬 최소 6주는 본문에서 따로 설명한다. 이 표는 원문을 바탕으로 만든 편집부 설명 자료다.

## SQL 검증 순서와 비용 시뮬레이터

두 막대는 같은 원화 눈금으로 인건비, SQL 한 건에 배분한 Team Standard 구독료와 추가 인프라비를 비교한다. 검증 순서는 정답 일치, 성능 목표 달성, 재시도 한도에 따른 판정이다. 모임이 제안한 실험의 가정값을 썼다.

두 작업시간은 각각 0~1,000시간(0.1시간 단위), 시간당 환산액은 최대 1천만 원, 좌석 월 구독료·추가 인프라비는 각각 최대 1억 원(금액은 0 이상 정수)이다. 좌석당 월 완료 건수는 1~10,000건으로 설정했다. 기본값인 월 33,000원을 10건으로 나누면 건당 3,300원이다. 기존 비용은 240,000원, AI 활용 비용은 98,300원, 차이는 141,700원(약 59% 감소), 시간 차이는 2.5시간이다. 비용 증가 없이 배분할 수 있는 건당 구독료는 절약한 시간의 환산액에서 추가 인프라비를 뺀 145,000원이다. 한도가 음수면 구독료가 0원이어도 기존 비용을 넘는다고 표시한다. 기준 비용이 0원이면 비율을 산출하지 않는다. [산출 근거와 요금 출처](../../research/2026-12-01-work-completion.md)

## 기사 화면에서 확인한 범위

Chrome에서 기사에 삽입된 두 영상의 재생 버튼을 키보드로 눌렀다. Quick 영상은 약 1.3초에서 4.5초까지, 로이터 영상은 약 0.7초에서 4초까지 재생 시간이 진행됐다. 영상 전체 시청이나 제품 재현 실험을 뜻하지 않는다. 데스크톱과 모바일에서 목차와 표, 테마 전환을 확인했고, 최종 제목은 폭 320·360·390·1440픽셀에서 가로로 넘치지 않았다. 계산기의 입력란은 스크립트를 끄면 잠기고 기본 입력과 결과는 그대로 표시된다.
