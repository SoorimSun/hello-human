# 일반뉴스 77호 | 모델이 발전하면 기존 개발 지침도 다시 검증해야 한다

- 발행일과 확인일은 2026년 12월 14일(한국시간)이다. 제공 원고의 선정 범위는 12월 13일 08:48부터 14일 08:48까지다. 발표 시각이 명시되지 않은 글은 현지 표기일로 분류했다.
- [Promptfoo](https://github.com/promptfoo/promptfoo/releases/tag/0.128.0)와 [Hermes Agent](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261213T065224Z-v1.0.3)의 13일 릴리스, [Notebookcheck](https://www.notebookcheck.net/WhatsApp-drops-rival-AI-agents-on-December-14-except-in-Europe.1476825.0.html)의 13일 후속 보도를 새 소식으로 골랐다. 12일 공개된 두 실험은 관련 배경으로 나눴다. 발표를 직접 읽고 공개 점수표를 재집계했으며 제품 실행과 벤치마크 재현은 하지 않았다.
- 76호는 12월 13일자 [주문 화면 테스트](../news/2026-12-13-outcome-engineering.html#experiment)다. 77호에서는 주문 화면과 검사 코드를 고정하는 이전 실험에서 더 나아가 모델에 계산 방법을 지정하는 정도를 바꾸고, 한도에 가려지는 오류를 두 번째 주문으로 드러낸다.

## Promptfoo 0.128.0

- [13일 변경 기록](https://github.com/promptfoo/promptfoo/releases/tag/0.128.0)에는 Claude Managed Agents 제공자 추가, OpenAI 텍스트 생성 기본값을 Responses로 변경, GPT-6.3 Astra 지원 확대, 호환 요청의 Gemini Interactions 우선 사용, Gemini 음성과 받아쓰기, ModelAudit 0.3.0 및 SARIF 기준선, 긴 trace 처리 오류 수정이 있다. OpenCode와 Docker 관련 npm 패키지는 선택 설치로 바뀌었다. [릴리스 목록](https://github.com/promptfoo/promptfoo/releases)에서도 0.128.0을 확인했다.
- [제품 문서의 Workflows와 응답 설명](https://www.promptfoo.dev/docs/providers/claude-managed-agents/) 및 [연동 변경 내역](https://github.com/promptfoo/promptfoo/pull/11550)을 대조했다. 각 호출은 새 세션에서 실행한다. 관찰한 워크플로가 모두 끝나고 세션이 `end_turn`으로 쉬는 상태가 되면 마지막 실행 종료 후의 최종 답변을 평가 대상으로 받는다. 실패, 중단, 시작 거부 등은 오류다. 호출한 도구의 이름과 오류 상태 등은 반환하지만 도구 입출력은 호스팅 세션에 남는다.
- 기존 버전이 중간 응답을 오채점했다는 근거는 없다. 표는 첫 응답만 받도록 직접 구성한 평가 예시와 새 연동을 비교한다. 환불액, 주문 소유자 대조 등은 독자가 설계할 검사다. [Trace 예제](https://www.promptfoo.dev/docs/tracing/)도 해당 주문을 실행한 자료가 아니다.

## Hermes Agent의 음성 인계

- [Nous Research 사전 배포판](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261213T065224Z-v1.0.3)의 태그는 `canary.20261213T065224Z-v1.0.3`이다. [릴리스 목록](https://github.com/NousResearch/hermes-agent/releases), [데스크톱 실시간 통화 설명](https://hermesagent.com/docs/user-guide/features/voice-mode), [누락된 인계 처리](https://github.com/NousResearch/hermes-agent/commit/c316f6118a348628147cb107c9bf512943347449)와 [후속 수정](https://github.com/NousResearch/hermes-agent/commit/b2cffb664c1be36ec2d74749aedd80584b4103c4)을 확인했다.
- GPT-Live에서 조회를 약속하고도 답이나 실제 위임이 없는 경우를 다룬다. 복구한 작업이 여전히 진행 중일 때 짧은 시간 안에 도착하는 뒤늦은 인계를 연결한다. 모든 발화를 무조건 복구하거나 외부 요청의 중복 처리를 항상 막는다고 확대하지 않았다. 초기 모델 전환 안내, 플러그인 자동 갱신 해제 유지도 해당 릴리스에 포함된다.
- 주문 조회의 5가지 상태와 2만 원 환불 예시는 편집부가 만든 상담 시스템 예시다. 안정판 적용, 운영 성공률과 장시간 신뢰성은 이 자료로 판단하지 않았다.

## WhatsApp과 Instinct

- **시점을 구분했다.** [TechCrunch가 인용한 창업자 발표](https://techcrunch.com/2026/12/10/ai-agent-instinct-rolls-out-its-own-app-ahead-of-whatsapp-removal/)는 12월 10일, [미국과 인도를 거론한 후속 보도](https://www.notebookcheck.net/WhatsApp-drops-rival-AI-agents-on-December-14-except-in-Europe.1476825.0.html)는 13일, 접근 제한에 따른 서비스 변경 예정일은 14일이다. [Engadget에 실린 Meta의 답변](https://www.engadget.com/2342919/meta-is-banning-instinct-from-whatsapp-in-the-us-and-most-other-countries-founder-says/)은 범용 AI 비서의 Business API 사용 제한을 설명한다. 확정 시행 시각이나 실제 차단이 끝났다는 독립 근거는 없어 예고로 썼다.
- [Meta 개발자 문서](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/ai-providers/)는 1월 15일 약관 변경과 외부 범용 비서를 법적으로 허용해야 하는 시장을 안내한다. 브라질과 튀르키예, 유럽경제지역 국가 번호 목록을 확인했다. Instinct의 14일 일정이 모든 서비스에 일괄 적용되는 새 정책인 것처럼 쓰지 않는다. [약관 원문](https://www.whatsapp.com/legal/business-solution-terms/)은 영어와 한국어로 열었으나 본문을 직접 읽을 수 없었다. 직접 확인한 Meta의 현행 안내와 [EU 집행위원회의 주된 서비스와 보조 기능 구분](https://digital-strategy.ec.europa.eu/en/news/commission-opens-antitrust-investigation-metas-new-policy-regarding-ai-providers-access-whatsapp), [결정문 11쪽 부근의 인용 조항](https://ec.europa.eu/competition/antitrust/cases1/202643/AT_41034_1087.pdf#page=11)을 근거로 삼았다.
- [영국 CMA 사건 페이지](https://www.gov.uk/cma-cases/suspected-abuse-of-a-dominant-position-by-meta-in-relation-to-its-treatment-of-third-party-ai-assistants-and-agents-on-its-whatsapp-platform-in-the-uk)에 12월 9일 조사 개시가 기재됐다. 위법 판정이나 임시 조치 확정으로 표현하지 않았다.
- Telegram, Signal, Android 앱, 미국 RCS는 위 TechCrunch 보도에 근거했다. 기억, 계정, 진행 중 업무 유지 주장은 Notebookcheck가 전한 창업자 설명이다. 전환 뒤 완전성을 검증한 자료는 없다. 주문 상태를 자사 시스템에 두는 그림은 가상 설계다.

## Superpowers

[랜들 올슨의 12월 12일 글](https://www.randalolson.com/2026/12/12/superpowers-plugin-coding-agent/)과 [공개 저장소](https://github.com/rhiever/superpowers-benchmark), [방법 문서](https://github.com/rhiever/superpowers-benchmark/blob/main/docs/methods.md)를 대조했다. 개인 실험이다. 블로그는 약칭을 썼지만 저장소에 모델과 도구 버전이 있다. Codex CLI 0.174.0에서 세 모델의 추론 강도는 high다. 기본 Codex와 Superpowers 7.0.2를 바탕으로 만든 변형을 비교했다. 요구가 확정됐다고 보고 대화식 승인 단계를 거치지 않고 구현하며 설계 문서와 테스트 우선 규칙은 유지한다. 각 단계가 미친 효과나 사람의 검토 시간은 분리해서 평가하지 않았다.

[점수표](https://github.com/rhiever/superpowers-benchmark/blob/main/data/scores.csv)와 [원본 CSV](https://raw.githubusercontent.com/rhiever/superpowers-benchmark/main/data/scores.csv)의 공개 판정 432건을 읽어 모델, 이슈, 절차별로 묶었다. Longtail-SWE 30개는 두 번의 0/1 점수 평균을, SWE-bench-Live 12개는 한 번의 점수를 사용했다. 모델마다 (30 × 2 + 12) × 두 조건 = 144건이다. 이슈 42개에 같은 가중치를 줬다. 단순히 실행 건수를 분모로 삼지 않았다.

| 모델 | 기본 → 절차 적용 | 차이 | 점수 상승 / 하락 / 동일 이슈 수 |
| --- | --- | --- | --- |
| GPT-6.2 Sol | 65.4762% → 54.7619% | −10.7%p | 1 / 8 / 33 |
| GPT-6.1 Terra | 55.9524% → 53.5714% | −2.4%p | 3 / 4 / 35 |
| GPT-6 Luna | 27.3810% → 34.5238% | +7.1%p | 8 / 5 / 29 |

블로그와 소수 첫째 자리까지 일치했다. 상승과 하락 건수는 편집부의 재집계이며 이슈별 두 번의 점수가 절반만 바뀐 경우도 포함한다. 통계적 유의성이나 다른 도구에서의 결과를 주장하지 않는다. 실행 시간 중앙값이 모두 증가했다는 설명과 Sol의 하위 에이전트 포함 추정 비용 중앙값 $0.75 → $2.19는 올슨의 보고다. 양쪽 기록이 있는 실행끼리 비교했다. 2.19 ÷ 0.75 = 2.92배다. 실제 청구 비용과 구분했다.

## FactorioBench

- [Olam Labs 12월 12일 발표](https://olamlabs.ai/research/factorio-bench), [보고서 7쪽 결과 표](https://olamlabs.ai/research/factorio-bench/paper.pdf#page=7), [공개 저장소](https://github.com/olamlabs/factorio-bench)를 확인했다. 제3자 소개나 별도 모델 저장소의 점수는 사용하지 않았다.
- 41개 게임 세계에서 작업하고, 행동을 보내야 게임 속 시간이 흐른다. 제출하거나 실제 시간 6시간이 지나면 저장한 세계에서 예고하지 않은 부하나 정전 등을 재현해 0 또는 1로 판정한다. 실제 물류시설 성능으로 일반화하지 않는다.
- 본문의 8개 조합은 GPT-6.3 Astra max 79.3%(82회), GPT-6.2 Astra max 58.5%(82회), Claude Fable 5.2 high 45.1%(82회), Gemini 4 Neon xhigh 36.6%(82회), GPT-6.2 Sol xhigh 33.8%(80회), Claude Opus 5.5 high 25.6%(82회), Gemini 4 Hydrogen xhigh 18.5%(81회), Claude Sonnet 5.5 high 7.3%(82회)다. 대표 점수를 발췌했고 발표 상단 그래프의 표준오차는 옮기지 않았다. 실행 수와 과제 수를 구분했다.
- 컨베이어 벨트 13개 입력과 13개 출력, Neon의 물 저장량 초기화 오류는 연구진의 관찰이다. Antigravity CLI 1.5.18에서 대략 다섯 단계마다 주던 안내가 1.5.21에서 빠지고 Neon과 Hydrogen의 점수가 개선됐다는 연구진의 해석을 소개했다. 같은 버전에서 해당 문구만 따로 바꿔 대조한 결과로 서술하지 않았다.

## 쿠폰 실습과 비용 계산

- 모임이 제안하는 적응형 하네스는 새 표준이나 도입 사례가 아니다. 기사의 입력값은 모두 가상이다. 지침 비교에서 모델과 추론 설정, 입력, 필수 산출물은 같게 했다. 절차 전체를 바꿔 보고 이후 한 줄씩 분리하는 방식이다. 제시한 두 주문으로 일반화하지 않는다.
- 첫 주문은 50,000 − min(5,000, 4,000) + 3,000 = 49,000원이다. 배송비 포함 53,000원으로 계산해도 한도 때문에 결과가 같다. 추가한 주문은 30,000 − 3,000 + 3,000 = 30,000원이다. 잘못된 식에서는 33,000 − 3,300 = 29,700원으로 300원 차이가 난다. 12월 8일의 공통 정책 동기화, 9일의 문서 추출, 10일의 주간보고, 11일의 상품 관계, 12일의 SQL 개선, 13일의 화면 테스트 복구와 비교했다.
- [OpenAI API 표준 요금표](https://developers.openai.com/api/docs/pricing)와 [모델별 단가](https://developers.openai.com/api/docs/models/gpt-6.2-sol)를 12월 14일 대조했다. GPT-6.2 Sol의 표준 단문맥 요금으로 100만 토큰당 비캐시 입력 $2, 출력 $10이다. 단순 산수 예제와 별개로 긴 주문 이력과 정책을 대조하는 가상 할인 오류 보고서를 가정했다. A는 (30,000 × 2 + 6,000 × 10) ÷ 1,000,000 = $0.12, B는 (15,000 × 2 + 3,000 × 10) ÷ 1,000,000 = $0.06이다. 지침을 줄이면 사용량이 절반이 된다는 실측 근거는 없다. 캐시, 배치와 백그라운드 할인, 재시도 추가분, 사람의 검토와 수정, 구축비, 세금은 제외했다.
- 기본값 10,000회에 95%씩이면 각각 9,500건을 통과한다. 월 $1,200과 $600, 건당 약 $0.126316과 $0.063158이다. B는 월 $600, 건당 50.0% 감소한다. B 40%면 4,000건 통과에 $0.150으로 A보다 18.75% 높다. 화면에는 건당 달러 소수 셋째 자리, 변화율은 반올림 전 값으로 계산해 소수 첫째 자리까지 표시한다. 0건인 경우 단가를 계산하지 않는다. A의 단가가 0이면 감소율을 구하지 않는다.
- [화면과 자료 출처](../assets/news/adaptive-harness-media.md)에 조작 범위와 미디어의 성격을 기록했다.
