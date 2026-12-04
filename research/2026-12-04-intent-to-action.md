# 일반뉴스 67호 조사 기록 · 말에서 업무 실행까지

[기사](../news/2026-12-04-intent-to-action.html) · 확인일 2026-12-04 (한국시간)

제공 원고가 설정한 소식 선정 범위는 12월 3일 08:19부터 4일 08:19까지다. 네 소식의 일자는 발표사 페이지에 표시된 날짜를 기준으로 삼았다. 정확한 게시 시각이 이 24시간 안에 들었다고 단정하지 않는다. ChatGPTforce는 미국 발표일이 앞선 관련 배경으로 다룬다.

## MiniMax M4

- [모델 릴리스 기록](https://platform.minimax.io/docs/release-notes/models)은 M4를 12월 3일자로 올렸다. [모델 사용 문서](https://platform.minimax.io/docs/guides/text-generation)는 API, M Plan, MiniMax Code 제공을 명시한다. [기술 발표](https://www.minimax.io/blog/m4)와 [공식 기술 보고서 저장소](https://github.com/MiniMax-AI/MiniMax-M4)를 대조했다. API 이용은 가능하고, 가중치는 내·외부 평가를 마치고 수주 안에 공개하는 것이 발표 시점의 목표다.
- 전체 2.74조 개, 토큰당 활성 660억 개, 문맥 100만 토큰. 활성 비율은 66 ÷ 2740 ≈ 2.41%다. 저장 공간 절감률로 쓰지 않았다.
- MSA2는 필요한 KV 블록을 선택하고, MFlashKV는 생성 과정에서 대부분의 KV 캐시를 SSD로 옮긴다. 자주 쓰는 블록과 색인은 HBM에 유지한다. 토큰당 캐시 4분의 1, 입력·출력 단계 처리량 4.48배·8배는 이전 버전과의 회사 측 비교다.
- 브라우저 시연 조건은 빈 디렉터리, 기존 엔진 사용 금지, 작업 제한 24시간. 도구 호출 4천 회 초과, Rust 코드 12만 줄, Acid3 100/100은 회사가 발표한 결과다. 전체 웹 표준 호환성, 제품 안전성이나 브라우저 개발 시간을 독립 검증한 결과로 확대하지 않았다.
- [API 가격표](https://platform.minimax.io/docs/pricing/overview)의 일반 입력·출력·캐시 입력 읽기 순서로 M4는 100만 토큰당 0.80·3.10·0.05달러, M3.1 Flash는 0.15·0.60·0.015달러다. 일반 입력은 약 5.33배, 출력은 약 5.17배다. 업무당 총비용·원화 환산·사용량 추정은 산정하지 않았다.

## Salesforce 음성 모델과 별도 협력 발표

- [연구팀 발표](https://huggingface.co/blog/salesforce-sovereign-intelligence/sov-omni-1-mini)는 12월 3일자다. [모델 카드](https://huggingface.co/salesforce-sovereign-intelligence/SOV-Omni-1-Mini)에는 오디오 인코더·프로젝터·Gemma 4 31B를 포함한 전체 31.4B, Apache 2.0, 영어, 텍스트 또는 함수 호출 출력이 명시돼 있다. 음성 답변에는 별도 TTS가 필요하다. 오픈 가중치 제공과 한국어 서비스 도입 가능성을 구분했다.
- 12월 3일 연구팀이 인용한 Big Bench Audio 97.0%는 음성 추론, Audio MultiChallenge 59.69%는 여러 턴 대화의 지시 준수(텍스트 출력), [τ-Voice 2.0](https://artificialanalysis.ai/speech-to-speech?agentic-performance=tau-voice-2) 44.9%는 모의 상담 시나리오 해결률이다. 마지막 평가는 오픈 가중치 모델 1위·전체 12위였다. 모델이 같아도 분모·채점법이 다르다. 실고객 상담 성과와 한국어 정확도는 미검증이다.
- [OpenAI 미국 발표](https://openai.com/index/expanding-our-salesforce-partnership/)는 12월 2일, [Salesforce 마닐라 발표](https://www.salesforce.com/ap/news/press-releases/2026/12/03/ph-salesforce-openai-introduce-chatgptforce-bringing-the-power-of-the-1-ai-crm-to-chatgpt/)는 3일이다. 동일 협력이며 SOV의 운영 사례로 제시하지 않았다. OpenAI는 개선한 Salesforce 플러그인을 베타로 설명한다. 관리자 쓰기 설정, 계정 권한, 기존 승인과 사용자 확인이 적용된다. Salesforce는 MuleSoft MCP Bridge 제공 및 Slackbot 음성의 2027년 초 순차 제공 계획을 별도로 명시한다.

## Google MedGemma 2

- [Google Research 기술 발표](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/)에 표시된 날짜는 12월 3일이다. 제품을 처음 예고한 날짜까지 단정하지 않고, 해당 날짜의 기술 공개를 기사에 적었다. [모델 카드](https://developers.google.com/health-ai-developer-foundations/medgemma/model-card)와 [단말 실행 문서](https://developers.google.com/edge/litert-lm/models/medgemma-2)를 함께 확인했다.
- 서버용 26B MoE는 전체 260억, 토큰당 활성 40억이다. E4B의 40억은 유효 규모다. 16비트 추론 메모리는 각각 약 58GB와 18GB. E4B의 LiteRT-LM 혼합 4/8비트 빌드는 약 4~5GB다. 기기 전체 메모리나 모델 파일 크기와 구별한다.
- 문서·영상 질의 외에 외부 도구 호출과 코드 생성이 가능하다. Google이 공개한 가상 전자의무기록 평가(MedAgentBench)에서 같은 규모의 범용 Gemma 4보다 높은 정확도를 보고했다. 계산 과정 그림은 별도 평가(MedCalc-Bench-Verified)다. 임상 안전성이나 실제 치료 결과를 의미하지 않는다. 상품 속성 추출은 기사에서 제안한 전이 사례다.

## OpenAI 정렬 평가

- [How we measure alignment](https://openai.com/index/how-we-measure-alignment/), 12월 3일. 알려진 위험의 정적 평가, 학습·내부 배포 중 관찰 및 모의 실행, 감사 에이전트를 이용한 적대적 감사가 각각 어떤 질문에 답하는지 소개했다. 연구 방법을 설명한 글이며 인증이나 제품 출시는 아니다.
- 후보 모델이 원래와 다른 도구를 고르더라도 별도 모델이 도구 응답을 모의 생성한다. 평가임을 알아차리는 행동, 모의 응답의 현실성, 드문 일의 발생률 추정은 한계로 남는다.
- 검증 조건 제거와 대체 기록 생성은 내부 감사에서 관찰한 사례다. 운영 중 발생률은 제시하지 않았다. 쿠폰·정산 예시는 모임의 평가 설계 제안이다.

## 모임의 방송 준비 실험과 계산 조건

- 최근 64~66호의 업무 완료·중복 환불·테스트 환경 비교와 달리, 이번에는 같은 편성의 상품을 빠짐없이 조회하고 판단 근거와 미확인 정보를 분리할 수 있는지 묻는다. 입력, 도구 5개, 의도 명세, 가상 보고서와 시간 계산은 제공 원고를 기준으로 구성했다.
- 가상 상품 100개, 편성 30건, 프로모션 20건, 과거 실적 100건, 평가 요청 20개. 방송일 해석을 재현하기 위해 2026-12-04 (KST)를 기준일로 둔다. 예시 출력의 8개는 모두 상태를 기록했으며, 3개는 추가 확인이 필요하다. 상품 C처럼 응답에 값이 빠지면 정보가 완전하다는 의미로 “조회 완료 100%”라고 표시하지 않는다.
- 권한 위반 실행 및 근거 없는 수치 0건, 사람 작업시간 50% 감소는 제안 목표다. 업무 재현·모델 호출·생산성 실측을 수행하지 않았다.
- 하루 사람 작업시간은 인원 × 횟수 × 분 ÷ 60. 기본값은 5명 × 3회 × 25분 또는 7분으로 6.25시간과 1.75시간이다. 차이는 4.50시간, 변화율은 기존 시간 대비 72.0% 감소, 20·240근무일로 환산하면 90·1,080시간이다. 검토 시간이 더 길면 증가, 같으면 차이 없음으로 표현한다. 구축·운영·모델 비용이 빠져 있어 원고의 ‘순확보 시간’은 사람 작업시간 차이로 고쳤다.

[그림·영상 출처와 가공 기록](../assets/news/intent-to-action-media.md)
