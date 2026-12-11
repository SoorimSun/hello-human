# 일반뉴스 74호 미디어 기록

확인일은 2026년 12월 11일이다. 정적 HTML의 그래프와 표는 설명용으로 편집했으며 화면에 원문과 자료 성격을 표시했다.

## Google ADK

- 12월 10일 Google Cloud 글의 [대표 이미지](https://storage.googleapis.com/gweb-cloudblog-publish/images/decision-models-in-adk-hero.max-2500x2500.jpg), [ADK 문서](https://github.com/google/adk-python/blob/main/docs/guides/labs/classifiers/classifier_node/index.md), [Google Codelabs 강의](https://codelabs.developers.google.com/codelabs/discriminative-models), [11월 11일 Gemini Decisions API 발표](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/)의 사진 분류 예제를 검토했다. 게임 수업 화면이나 다른 벤치마크 그림은 이번 265건 결과와 맥락이 달라 제외했다.
- `#adk`의 [공식 분류 예시 원본](https://storage.googleapis.com/gweb-uniblog-publish-prod/images/decisions-hero-hud_l8rnHOK.width-1200.format-webp.webp)은 11월 11일 Google이 제공한 예다. 사진에 대해 액체가 쏟아졌는지, 정리 방법과 심각도를 한 번에 묻는 입력과 결과를 원문 및 대체 텍스트에서 대조했다. 12월 11일 원본 HTTP 200과 1200×676 WebP를 확인했다. 기사에서 외부 원본을 가공 없이 참조한다. 12월 ADK 평가 자료와 구분해 캡션에 원래 발표 시점을 적었다.
- `#adk`의 문의 분류 비교 카드는 첨부의 설명용 가상 입력과 확률을 편집했다. 응답시간과 비용 막대는 위 표의 Google 자체 평가값을 별도 선형 축(0~7.239초, $0~$4.19)으로 그렸다.

## UCP와 NRF

- **UCP**. 헬로우 휴먼이 하나의 기준 상품에서 세 추천 관계로 갈라지는 비교 도식을 제작했다. 반자동 커피머신 M을 기준으로 외관이 닮은 머신 B, 함께 쓰는 원두와 그라인더, 고객의 설치 공간과 스팀 조건을 충족하는 머신 C를 나란히 보여 준다. 세 요청의 `references`에는 같은 상품 ID가 들어가고 `relation`이 달라진다. 필드와 관계 이름은 규격에 따랐고 상품, 치수와 판매자의 선별 기준은 가상 예시다. [공식 관계 표와 예시](https://ucp.dev/draft/specification/shopping/extensions/recommendations/#relations) · [병합 시점 규격](https://github.com/Universal-Commerce-Protocol/ucp/blob/0750cf0c8e1dc64b9eb882d014d536b90089a40d/docs/specification/shopping/extensions/recommendations.md)
- **NRF·PwC**. 보도자료 HTML의 이미지, 동영상 및 iframe 여부를 살폈다. 로고와 사이트 메뉴용 사진은 발표 내용을 설명하지 않아 제외했다. 3월 보고서는 선행 자료이므로 이번 발표 자료처럼 싣지 않았다. 의제 이름을 발표에서 가져와 가상 주문의 질문과 연결한 편집부 표를 사용했다. 이 표는 공식 도식 또는 법률상 책임 배분 기준이 아니다.

## OpenAI와 Ligo Biosciences

- OpenAI, 2026-12-10 발표, 2026-12-11 확인. 원문의 여섯 쌍 밀도 지도 비교 그림을 채택했다. 위쪽의 청록색 구조는 Astra가 만든 지도, 아래쪽의 보라색 구조는 전문가의 등록 지도다. 공식 모바일 버전은 같은 여섯 쌍을 세로로 배치한다. 그림에 포함된 결과는 연구진이 고른 예시다. 기사에서 전체 평가의 실패 비율을 함께 제시했다. [공식 원문](https://openai.com/index/reconstructing-molecular-structures-with-ai/)
- 로컬 `assets/news/decision-engineering/science-density-maps.webp`(1604×1170), `assets/news/decision-engineering/science-density-maps-mobile.webp`(654×2776). 공식 발표의 반응형 그림을 공식 CDN의 WebP 형식으로 받아 수록했다. 구조, 색, 수치, 축척, 주석은 그대로다. [데스크톱 원본](https://images.ctfassets.net/kftzwdyauwt9/2ZB4TBs3P595VGDCOqGcqJ/c1f70d67e00b5c2b20e8c399d5f0a252/cryo-em-astra-deposited-maps-desktop-light.png), [모바일 원본](https://images.ctfassets.net/kftzwdyauwt9/6zM5qHE3WtXiWS85NQeVQz/5d4b9b4f703f0a2f00982609ea48a003/cryo-em-astra-deposited-maps-mobile-light.png)
- 원문에는 분석 절차 그림, 과제 구성과 해상도 도표도 있다. 처음 보는 독자가 연구의 실제 결과를 볼 수 있는 지도를 골랐다. 첨부의 일반 참고 사진은 이 연구의 산출물이 아니어서 제외했다. 과제 구성은 한국어 표로, 평균 시간은 사전논문 수치에 근거한 편집부의 막대 비교로 표시했다.

## 편집부 제작

- 네 단계의 판단 흐름과 주간 기사 연결은 원고를 재구성한 HTML이다. 지난 글의 원래 사건 시점과 이번 주 기사 날짜를 구분했다.
- 시뮬레이터와 계산기는 첨부에 남은 레이블·기본 상태·계산값으로 다시 구현했다. 원본 UI 코드는 제공되지 않았다. 외부 모델을 호출하지 않으며 정적 HTML에도 기본 조건의 결과를 담았다. 자세한 범위와 계산 근거는 [조사 기록](../../../research/2026-12-11-decision-engineering.md)에 있다.
- 원 자료의 권리는 각 제공자에게 있다. 채택한 공식 이미지의 별도 재배포 라이선스는 확인되지 않았다.
