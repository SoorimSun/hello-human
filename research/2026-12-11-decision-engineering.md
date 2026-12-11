# 2026-12-11 일반뉴스 74호 조사 기록

**AI가 판단하고, 소프트웨어가 업무의 의미를 결정한다**

선정 창은 2026년 12월 10일 08:05부터 11일 08:05까지(KST). 12월 11일에 확인했다. 분 단위로 판정할 수 있는 병합 시각과 현지 발표일만 표시한 게시물은 구분했다. 앞선 릴리스와 11월 모델 발표는 새 소식의 배경으로 사용했다.

## Google ADK와 디시전 모델

확인일은 2026년 12월 11일(한국시간). 아래 일자는 각 공식 문서가 표시한 게시일이며, Google Cloud 게시물은 시각이 표시되지 않는다.

| 검증 항목 | 확인 내용과 기사 적용 범위 | 근거 |
| --- | --- | --- |
| 통합 설명과 배포 시점 | 12월 10일 Google Cloud가 분류 인터페이스, 워크플로 분기, 도구 승인 및 자체 평가를 설명했다. ADK Python 2.16.0의 12월 3일 릴리스에 새로 들어간 구현은 `GeminiDecisionsClassifier`다. Gemini Decision 1 자체는 11월 11일 공개됐다. | [Google Cloud 발표](https://cloud.google.com/blog/topics/developers-practitioners/decision-models-in-adk), [2.16.0 릴리스](https://github.com/google/adk-python/releases/tag/v2.16.0), [모델 발표](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/) |
| 분류 결과 | `Choice`는 선택지와 각각의 확률, `Binary`는 참일 확률, `Score`는 등급의 기댓값과 등급별 확률을 반환한다. 분류기 전체의 세 가지 질문과 `ClassifierNode`가 단일 질문으로 곧바로 분기할 때의 두 유형(Choice, Binary)을 구분했다. 배송 91%, 상품 5%, 주문 4%는 저자 가정이다. | [ClassifierNode 문서](https://github.com/google/adk-python/blob/main/docs/guides/labs/classifiers/classifier_node/index.md), [발표의 세 질문 유형](https://cloud.google.com/blog/topics/developers-practitioners/decision-models-in-adk) |
| 연결 모델 및 안정성 | Gemini Decision 1, OpenAI Decisions API의 GPT-6 Luna, TypeSafe AI의 Jev, 그리고 ADK가 지원하는 범용 모델을 같은 인터페이스로 사용할 수 있다. `google.adk.labs.classifiers`는 실험적 인터페이스이고 Jev는 초기 접근 단계. | [Google Cloud의 구현체와 상태](https://cloud.google.com/blog/topics/developers-practitioners/decision-models-in-adk) |
| 평가 조건과 수치 | Google이 사람이 라벨링한 265개 사례로 과제별 평균 정확도, 호출당 지연시간 중앙값, 1,000회 비용을 공개했다. Decision 1 99.4% / 205ms / $0.027, Flash 100% / 2,813ms / $0.86, Hydrogen 100% / 2,838ms / $2.86, Carbon 99.6% / 7,239ms / $4.19. Carbon과 Flash는 기본 추론, 범용 모델 세 종은 `LlmClassifier`. 지연시간 비율은 2,813÷205~7,239÷205로 약 14~35배. 외부 재현이나 전체 서비스 비용 비교는 수행하지 않았다. | [Google 자체 평가 원표](https://cloud.google.com/blog/topics/developers-practitioners/decision-models-in-adk) |
| 비용의 의미 | Gemini Decision 1 공개 단가는 입력 토큰 100만 개에 $0.10, 출력 토큰 과금 없음. 265건 평가에서 공개한 호출당 267토큰으로 1,000회면 $0.0267, 원표 반올림 $0.027. 범용 모델 비용도 이 평가의 입력과 출력 조건에 해당한다. | [Google 모델 가격 발표](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/), [ADK 평가 표](https://cloud.google.com/blog/topics/developers-practitioners/decision-models-in-adk) |
| 사람이 승인하는 예제 | Google 예제는 데이터 변경 여부를 분류해 승인을 요청하며 분류 호출에 예외가 나도 승인을 요청한다. 주문자 권한 및 배송 상태 검사는 모임의 커머스 적용 예시다. | [Google 분류기와 확인 절차](https://cloud.google.com/blog/topics/developers-practitioners/decision-models-in-adk) |

## UCP 상품 추천 확장

확인일은 2026년 12월 11일 한국시간이다.

| 확인한 주장 | 근거와 확인 결과 | 본문에서의 범위 |
| --- | --- | --- |
| Catalog Recommendations를 기본 브랜치에 병합 | [공식 PR #1097](https://github.com/Universal-Commerce-Protocol/ucp/pull/1097) 본문, 병합 이벤트 및 [공개 PR API](https://api.github.com/repos/Universal-Commerce-Protocol/ucp/pulls/1097) 응답 대조. 생성 11월 14일 23:28:36 UTC(한국 11월 15일 08:28:36), 병합 12월 10일 06:59:09 UTC(한국 12월 10일 15:59:09). 병합 커밋 `0750cf0c8e1dc64b9eb882d014d536b90089a40d`. 날짜 필드는 최상위 created_at, merged_at. | 원고의 ‘11월 14일’은 UTC 날짜. 본문에는 국내 독자에게 필요한 병합 시각만 표기. |
| 현 문서의 지위 | [UCP 추천 초안](https://ucp.dev/draft/specification/shopping/extensions/recommendations/)과 [공식 최신 릴리스](https://github.com/Universal-Commerce-Protocol/ucp/releases/latest) 확인. 확인일 현재 latest는 [v2026-08-25](https://github.com/Universal-Commerce-Protocol/ucp/releases/tag/v2026-08-25)로 연결. | 추천 확장은 Draft. 실제 상용 플랫폼 도입이나 특정 판매자의 지원을 확인한 자료로 쓰지 않음. |
| 두 입력과 추천 관계 | 초안 Overview, Discovery, Relations, Rules, Examples 대조. `dev.ucp.shopping.catalog.recommendations`는 Catalog Search 확장. `relation`은 관계, `references`는 기준 항목. 문서가 정의한 기준은 카탈로그 상품 또는 옵션의 ID. 기본 세 관계는 `similar`, `complementary`, `substitute`. 어휘는 열려 있고 판매자는 지원 관계와 허용 기준을 알린다. 관계를 생략하면 일반 검색이며 판매자가 지원하면 참조 항목을 순위에 활용할 수도 있음. | 전체 UCP 카탈로그의 기존 검색 능력을 제한하는 설명을 피하고, 일반 검색과 관계를 지정한 요청의 차이를 한 상황에서 비교. 세 구매 요청은 편집 예시. |
| 결과가 보장하는 범위 | 같은 초안의 Rules 9에서 대체 요청만으로 단위, 묶음 크기, 호환성을 보장하지 않으며 구매 시 거래 조건은 체크아웃이 결정한다고 명시. 접근 협상에서는 양측의 확장 선언 및 Catalog Search 지원 필요. | 추천을 거래 성립과 구분. 1L/500mL는 용량 차이를 보여 주려고 만든 예시. |

## NRF 및 PwC의 거래 신뢰 협력

| 확인한 주장 | 근거와 확인 결과 | 본문에서의 범위 |
| --- | --- | --- |
| 미국 현지 12월 10일 출시 발표 | [NRF 보도자료](https://nrf.com/media-center/press-releases/nrf-launches-trusted-agentic-commerce-initiative-to-promote-responsible-innovation)와 [Mass Market Retailers 기사](https://massmarketretailers.com/nrf-pwc-launch-trusted-agentic-commerce-initiative/) 본문을 대조. 전자는 발행일만 신뢰해 사용했다. HTML의 발행 메타는 시간대 없는 자정이며 수정 시각은 발행 시각에서 제외했다. | NRF가 PwC US와 함께 추진하는 업계 협력 출범. MMR은 NRF 발표를 인용한 별도 보도. |
| 누가 무엇을 다루나 | NRF Center for Digital Risk & Innovation 주관, PwC US 협력. 소매기업의 기술, 사이버 보안, 법무, 재무, 영업 부문이 업계의 공동 관심사와 위험을 찾아 정책 및 규제 권고를 논의. 공식 발표에 다섯 우선 분야가 명시돼 있다. [3월 19일 공동 보고서](https://nrf.com/research/managing-and-governing-agentic-ai-in-retail)는 협력의 배경이다. | 출범 이후 권고안 마련 계획이며 최종 표준이나 법적 결론은 이번 발표에 없음. 5만 원 한도, 4만 8천 원 상품 + 3천 원 배송비, 단계별 질문과 기록 연결은 편집부 가상 예시로 구분. |

## OpenAI와 Ligo Biosciences의 CryoAnalysisBench

- 2026-12-10 발표, 2026-12-11 KST 확인. OpenAI 연구 목록, 영문 원문의 「Inside CryoAnalysisBench」와 「Results」, 원문에서 연결한 사전논문 3.1절과 그림 3을 대조했다. 공식 한국어 경로는 영어 페이지로 연결됐다. [OpenAI 원문](https://openai.com/index/reconstructing-molecular-structures-with-ai/), [사전논문](https://cdn.openai.com/pdf/cryoanalysisbench.pdf#page=5)
- 연구진의 자체 평가. 촬영을 마친 실험 데이터를 컴퓨터에서 분석한다. 인터넷이 차단된 컨테이너에서 지시문, 데이터, 계산 자원을 주고 공개된 전문가 구조와 대조한다. 전체 과제 100개는 밀도 지도 재구성 50개, 원자 모델 작성 30개, 원영상부터 원자 모델까지 10개, 국소 해상도 향상 10개다. 이 분모가 실행시간 비교 분모와 다르다. [발표](https://openai.com/index/reconstructing-molecular-structures-with-ai/)
- 연구진의 보고에 따르면 아포페리틴, 베타갈락토시다아제, 20S 프로테아좀에서 보정한 지도 해상도가 전문가 등록값과 0.1 Å 이내였다. 이미 주어진 지도에 원자 모델을 맞추는 별도 과제에서는 복합체의 80%를 넘는 사례에서 골격 비교 지표 Cα lDDT가 0.85 이상이었다. 정답률이나 완전한 원자 좌표 재현율로 표현하지 않았다. [발표](https://openai.com/index/reconstructing-molecular-structures-with-ai/)
- RELION을 제공하거나 제공하지 않는 실험은 Codex 환경에서 같은 GPT-6.2 Astra로 밀도 지도 재구성 과제 30개를 비교한 결과다. 사전논문 5쪽의 평균 실행시간은 각각 8.8시간, 4.4시간이다. 촬영·실험실 작업과 사람의 소요시간은 포함하지 않는다. 논문은 전체 지도 재구성 과제의 60%를 넘는 경우에 제출물이 전문가 지도와 거의 닮지 않았다고 보고했다. 전문 도구의 전반적인 성능이나 에이전트의 보편적인 우위를 주장하지 않는다. 독립적인 재현 결과는 이번 확인 범위에서 찾지 못했다. [발표](https://openai.com/index/reconstructing-molecular-structures-with-ai/), [사전논문 5~6쪽](https://cdn.openai.com/pdf/cryoanalysisbench.pdf#page=5)

## 커머스 실험 및 비용 산정

- 추천 관계를 알아내는 모델과 판매자의 카탈로그 검색, 재고·예산 검사, 고객의 구매 승인을 나눈 설계는 편집부 제안이다. ADK와 UCP가 공동 제품이나 실제 운영 환경으로 통합됐다는 주장을 하지 않는다. 실험의 다섯 출력 중 SEARCH와 CLARIFY는 실험용 분류다. 나머지 세 관계도 내부 출력에서 UCP 필드와 상품 식별자로 변환해야 한다.
- 첨부 원고의 다섯 분류 × 20건, 가상 상품 50개, 기준선 A·전용 모델 B·혼합 C 비교를 보존했다. 분류 정확도 95%, 중요 정책 위반 0건, 판단 비용 50% 감소는 앞으로 검증할 목표다. 지난 3호의 업무 기록 취합, 상품기술서 보강, 쿠폰 규칙 공유 실험과 달리 어떤 추천 관계를 요청하고 언제 상품 반환을 보류해야 하는지 검사한다.
- 시뮬레이터는 점수 94%, 기준 90%, 예산 30,000원, 배송비 포함 27,000원에서 시작한다. 기준 미달이나 모호한 의도이면 조회 전 고객 확인으로 돌린다. 일반 검색은 상품 관계 확인을 생략한다. 추천 요청은 재고, 관계, 가격이 모두 맞아야 후보를 돌려준다. 점수는 보정된 실제 모델 확률이 아니며 모든 조건과 업무 기능 이름은 기사에서 정한 예시다. UI의 편집 한계는 점수와 비율 0~100, 금액 0~1억 원이다.
- 1,000회당 $2.86과 $0.027은 Google ADK의 265건 벤치마크에서 나온 비교값. 고정된 1회 호출 요율로 간주하지 않는다. [공식 평가](https://cloud.google.com/blog/topics/developers-practitioners/decision-models-in-adk), [Gemini Decision 1 공식 과금 설명](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/)
- 원고의 월 업무량과 판단 횟수로 모델 호출비만 계산했다. 월 100,000건 × 5 = 500,000회. 전부 범용 모델이면 500 × $2.86 = $1,430.00. 전용 모델이면 500 × $0.027 = $13.50. 10% 재분류 비용은 50 × $2.86 = $143. 혼합 합계 $156.50. 차이는 $1,273.50, 기준 비용 대비 89.0559% 감소(표시 89.1%). 12월 10일 달러당 1,321.2원으로 차이를 환산하면 1,682,548.2원(약 168만 원). [한국은행 ECOS 종가를 인용한 코리안투데이 보도](https://thekoreantoday.com/gangnam/a/63047)
- 비용 계산기는 원래 텍스트의 다섯 입력과 초깃값을 복원했다. 월 요청 0~1억, 판단 횟수 1~1,000, 1,000회당 비용 $0~$10,000, 추가 비율 0~100%는 기사에서 정한 조작 범위다. 추가 호출 건수는 비율을 곱한 기대값이다. 차이가 음수이면 증가를 표시하고 기준 비용이 0일 때는 비율을 산정하지 않는다. 동일한 판단 품질을 가정하며 개발비, 재고 조회, 데이터 비용, 검토와 재처리는 합산하지 않았다. 해당 모델을 호출해 이 업무의 성능이나 절감액을 실측하지 않았다.

## 로컬 사이트 확인

- UCP 추천 도식의 세 요청에서 `references[0].id`가 모두 `machine-m`이고 `relation`은 각각 `similar`, `complementary`, `substitute`인지 대조했다. 실버 머신 B, 원두와 그라인더, 검은색 머신 C를 선택 조작 없이 함께 표시한다. 머신의 치수와 색상, 스팀 기능, 고객의 25cm 설치 공간은 비교를 위한 가정이다.

- Chrome 158에서 1440px 라이트, 390px 다크, 320px 라이트로 기사와 표, 두 도구를 확인했다. 가로 넘침, 본문 로컬 리소스 404와 페이지 스크립트 오류가 없었다. Google 공식 이미지와 데스크톱·모바일용 연구 그림이 각각 로드됐다.
- 시뮬레이터에서 점수와 기준이 같은 경우, 기준 미달, 모호한 요청, 품절, 상품 관계 미확인, 일반 검색 및 예산 1원 초과를 확인했다. 계산기는 초기 산출값, 추가 비율 100%일 때 비용 증가, 빈 입력, 0건과 기준 비용 0달러를 확인했다. 키보드와 터치 입력, 자바스크립트 비활성 상태의 초기 결과, 인쇄 시 결과 표시도 확인했다.
- 홈페이지 최신 카드와 뉴스 목록을 대조했다. 일반뉴스 74편, 속보·단신 18편, 전체 92편이며 목록에 새 호가 한 번만 나온다. 글 안에서 값을 변경한 뒤 목록으로 돌아가 새로고침해도 읽은 글에 Updated가 다시 붙지 않았다.

[기사](../news/2026-12-11-decision-engineering.html) · [미디어 출처와 제작 기록](../assets/news/decision-engineering/SOURCES.md)
