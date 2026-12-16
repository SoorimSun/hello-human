# 일반뉴스 79호의 화면과 도식

[기사](../../news/2026-12-16-shared-context.html) · [근거와 편집 판단](../../research/2026-12-16-shared-context.md)

2026년 12월 16일 확인했다. 제공된 원고에는 공식 페이지의 파비콘 주소와 표, 그래프, 조작 화면에서 추출한 글이 있었다. 파비콘은 기사 그림으로 쓰지 않았다. 아래 자체 도식은 공식 UI나 측정 결과를 대신하는 화면으로 표시하지 않았다.

## 채택한 발표 자료

### GitHub Noodles 화면

- 2026년 12월 15일 [GitHub Changelog](https://blog.github.com/changelog/2026-12-15-github-noodles-in-technical-preview/)의 [헤더 원본](https://blog.github.com/media/changelog/github-noodles-in-technical-preview/noodles_header.jpg)을 [shared-context-noodles.jpg](shared-context-noodles.jpg)로 보존했다. 2400 × 1260 JPEG, 자르거나 변경하지 않았다. 게시물과 공식 개요 문서에서 확인한 자료 중 미결 질문과 PR 연결이 함께 보이는 화면을 골랐다.
- 왼쪽의 Decisions와 페이지 목록, 오른쪽의 완료 항목 두 개와 Open Decisions를 확인했다. 예제 프로젝트의 일정은 Noodles 출시 일정과 무관하다. 모바일에서도 전체 비율을 유지하며 선택하면 원본이 열린다. 본문에서 게임의 질문을 옮겨 적고 한국어 대체 설명을 넣었다.
- GitHub의 공식 예시다. 직접 접속해 만든 화면이 아니다. 별도 재배포 허용 조건은 확인하지 못했다.

### NVIDIA의 긴급도 판단 예시

- 2026년 12월 15일 [NVIDIA 기술 블로그](https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/)의 [그림 1 원본 GIF](https://developer-blogs.nvidia.com/wp-content/uploads/2026/12/fig1-what-is-decision.gif)를 [shared-context-decision.webm](shared-context-decision.webm)으로 변환했다. 1280 × 720, 375프레임, 초당 25프레임, 15초, 무음이다. 크기와 순서를 유지하고 자동 반복을 피하려고 재생 컨트롤이 있는 WebM(VP9)으로 인코딩했다. 추가 편집이나 별도 음성은 없다.
- 재생 시작, 약 4.5초의 결제 오류 문의와 Yes 98% 및 No 2%, 9초의 입력 JSON, 13.9초의 응답에서 확률 0.982와 생성 출력 0토큰을 확인했다. 앞 화면과 뒤 화면의 표시 정밀도가 다르다. 공급사가 원리를 설명하려고 만든 예시로, 실제 서비스의 정확도나 지연 시간 측정 영상이 아니다.
- 본문에서 자동 재생과 반복이 꺼져 있는지 확인했다. 키보드로 재생과 일시 정지, 구간 이동과 종료 상태를 확인했다. 확인 범위는 위 장면과 재생 동작이다. 모든 프레임을 원본과 대조하지 않았다. 별도 재배포 허용 조건은 확인하지 못했다.
- 같은 글의 DGX Spark 산점도는 본문의 RTX PRO 6000 조건과 다르다. 파트너별 추가 학습 비교 그래프도 업무마다 지표가 달라 제외했다.

## 원문 확인 범위와 자체 시각화

| 기사 위치 | 원본과 선택 근거 | 구현 |
| --- | --- | --- |
| `#noodles` | [공식 작업 인계 흐름](https://docs.github.com/en/github-noodles/about-github-noodles)과 발표 화면을 대조했다. | 회의에서만 정했을 때와 결정 및 시제품을 연결했을 때 같은 질문에 답하는 경로를 가상의 주문 사례로 비교했다. |
| `#models` | [Google 모델 사양](https://docs.cloud.google.com/gemini/platform/models/gemini/decision)과 [API 개요](https://docs.cloud.google.com/gemini/platform/models/capabilities/decisions)의 표, 입력 형식과 사용 조건을 확인했다. 사양을 함께 담은 제품 화면은 확인되지 않았다. | 최대 입력, 질문 수와 생성 출력을 서로 다른 단위로 표시했다. 모델 카드로 가중치 용량을 비교했다. 별도 표에 모임의 분류 예시를 두었다. |
| `#mendix` | [Siemens](https://news.siemens.com/en-gb/siemens-mendix-headless/)의 [보도자료 대표 이미지](https://assets.new.siemens.com/dam-asset/7e5e75fe-0cd7-42c8-ab08-6cb4b37e4555/siemens-mendix-headless.png?auto=format%2Ccompress&w=1280&h=720&fit=crop&crop=faces%2Cedges&q=60)는 인물과 도식을 합친 연출 이미지다. Mendix 발표와 [TechTarget](https://www.techtarget.com/news/whither-the-ide-siemens-mendix-agentic-platform-goes-headless/877230/) 보도도 확인했다. | 같은 주문 조건을 고치는 두 도구가 공통 앱 모델을 수정한다는 점을 직접 그렸다. 하단에는 구성 가능한 검사와 승인 예를 넣었다. 공개 베타 예정일을 표시했다. |
| `#harbor` | [한국어 평가 문서](https://docs.cloud.google.com/gemini/platform/optimize/evaluation/evaluate-harbor?hl=ko)와 [영문 가이드](https://docs.cloud.google.com/gemini/platform/optimize/evaluation/evaluate-harbor)의 과제 파일, 실행 환경, 평가 결과와 저장 항목을 확인했다. 관리형 평가 구조 전체를 그린 공식 그림은 확인하지 못했다. | 헬로우 휴먼이 가상의 주문 취소 사례로 만든 설명도다. Cloud Storage의 평가 자료, Batch 임시 VM의 Harbor 컨테이너, 최종 상태 검사와 선택적인 실행 과정 평가, 저장되는 기록을 HTML과 SVG로 그렸다. 아래 표에는 두 검사에서 확인할 예를 담았다. |
| `#signals` | 12월 15일 [OpenAI 한국어 페이지](https://openai.com/ko-KR/signals/enterprise-data/)에 표시된 그래프, 공개 월별 데이터와 영문 본문 설명을 대조했다. | 배율 막대의 상한은 10배다. 제품 구성비는 100% 누적으로 표현했다. 정기 사용은 해당 주간의 사용자 비율과 공급사가 제시한 배수를 나란히 표시했다. 모두 원자료를 이용해 직접 만든 HTML이다. |
| `#intent` | 제공 원고의 여섯 개발 자산과 가상 정책을 적용했다. | 목적에서 결정과 명세, 구현, 검사, 증거로 이어지는 한 건의 기록을 순서대로 읽게 했다. |

## 조작 화면의 가정과 검증

제공 텍스트에서 원래 슬라이더 범위나 코드는 확인할 수 없었다. [기사 전용 스크립트](../news-shared-context.js)와 [스타일](../news-shared-context.css)을 작성했다.

- 공통 요청과 B에만 첨부할 Markdown을 각각 복사할 수 있다. 제시한 A/B 과제는 실험 제안이다. 복사 버튼은 텍스트만 복사하며 모델에 전송하지 않는다.
- `#check`의 기본값은 상품 준비 중, 출고 지시 전, 취소와 환불 이력 없음이다. 기존 불가와 변경 가능을 보여 준다. 결제 완료와 상품 준비 중에는 갱신이 늦은 화면을 가정해 출고 지시를 따로 켤 수 있다. 출고 지시 완료 이후 세 단계에서는 해당 조건을 자동으로 선택하고 해제할 수 없게 했다. 취소 또는 환불 이력이 있으면 양쪽 모두 새 취소를 막는다. 서로 다른 유효 조합 2 × 8 + 3 × 4 = 28개와 초기화 동작을 대조했다.
- `#time`은 변경 1~200건, 따로 설명하는 횟수 1~10회, 매회 1~60분, 한 건당 작성 0~120분, 추가 설명 0~60분을 1단위로 바꾸게 했다. 기본값은 40건, 3회, 20분, 15분, 3분이다. 원고의 대상 수를 개별 설명 횟수로 표시했다. 월간 절감분은 기존 시간에서 문서 작성과 추가 설명 시간을 뺀 값이다. 기본값에서 40.0시간과 16.0시간, 월 24.0시간 절약, 60.0% 감소, 연 288.0시간 절약을 확인했다. 양쪽이 같은 경우와 공유하는 쪽이 더 오래 걸리는 경우도 확인했다.
- 로컬 Chromium에 프로젝트 하위 경로로 파일을 연결해 점검했다. 320~1280px 화면에서 가로 넘침, 라이트와 다크, 키보드와 터치 에뮬레이션, 목차, 필터, 목록 복귀 후 새로고침을 확인했다. 스크립트를 끄면 입력 도구가 숨겨지고 정책표, 기본 판정과 계산식이 남는다. 외부 웹폰트를 제외한 로컬 점검으로, 실제 단말이나 배포 환경 확인은 포함하지 않는다.
