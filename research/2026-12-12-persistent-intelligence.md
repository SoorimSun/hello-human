# 일반뉴스 75호 | GPT-6.3 Astra에 24시간을 준다면, 언제 멈추게 할까?

[기사 검토본](../news/2026-12-12-persistent-intelligence.html) · [시각 자료와 검증](../assets/news/persistent-intelligence/SOURCES.md)

발행 기준일과 조사일은 2026년 12월 12일이다. 원고의 선정 기간은 한국시간 12월 11일 08:47부터 12일 08:47까지다. 해외 발표처의 날짜를 한국시간으로 단정하지 않았다. 카카오의 기술 글은 11일 08:00로 선정 시작보다 47분 앞선다. 가중치의 최초 공개 시각을 확정할 수 없어 회사의 11일 공개 발표를 기준으로 채택했다. 10일 발표한 Duet은 한국 출시일로 포함하고 Grafana는 배경으로 구분했다. 네 소식의 순서와 부제를 유지하고, 제목은 GPT-6.3 Astra의 24시간 기한과 중단 기준이 드러나도록 다듬었다.

## OpenAI · GPT-6.3 Astra

- [한국어 출시 발표](https://openai.com/ko-KR/index/introducing-gpt-6-3-astra/), [뉴스 목록](https://openai.com/ko-KR/news/), [API 변경 이력](https://developers.openai.com/api/docs/changelog), [영문 발표](https://openai.com/index/introducing-gpt-6-3-astra/)에서 12월 11일 발표와 순차 제공, Codex와 Responses API의 지속 작업 모드를 대조했다. 한국어 발표의 용어를 따랐다. 몇 시간에서 때로 하루 넘게 작업한다는 설명은 공급사의 표현이다. 모든 요청의 소요 시간이나 완료 보장이 아니다.
- [지속 추론 문서](https://developers.openai.com/api/docs/guides/persistent-reasoning)의 Using persistent reasoning, Manage a deadline across requests, Handle an expired deadline을 확인했다. 현재 `deadline` 값은 `24h`만 지원하며 `clock`을 포함하고 고정 `effort`는 생략한다. 도구와 대기열의 대기 시간도 센다. 진행하던 단계는 기한 후 끝날 수 있고 다음 단계 전에 시간이 다 되면 `incomplete`와 `reasoning_deadline_exceeded`가 나온다. 기한 이후 새 요청으로 늦게 도구 결과를 돌려주면 HTTP 400이 될 수 있다. 일반적인 도구 결과 반환은 기한을 갱신하지 않는다. 새 턴 또는 명시적인 `configuration_update`로 새 24시간이 가능하다. 이 구분 때문에 30분 실험 한도는 외부 프로그램에 두었다.
- OpenAI 내부 평가에서 문제당 최대 24시간을 허용한 지속 작업과 Max를 비교했다. 수학 연구 78.5 − 67.3 = 11.2%p, KernelGen 1P 76.5 − 60.8 = 15.7%p. 전자는 처음 제시할 때 미해결이던 문제들이다. SQL 실적이나 24시간 내내 사용한 결과로 확대하지 않았다.
- [Artificial Analysis의 12월 11일 기사](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence), [모델별 지수와 비용](https://artificialanalysis.ai/models/gpt-6-3-astra), [OpenAI 제공 모델 비교](https://artificialanalysis.ai/providers/openai). 기본 선택에 따라 보이는 값이 달라 설정별 차트 원자료와 대조했다. Intelligence Index v5.0.2의 9개 평가를 종합한 정수 점수와 과제당 달러는 xhigh 62 / 2.74, Max 64 / 6.13, persistent 63 / 18.53. 18.53 ÷ 6.13 ≈ 3.02배다. Fable 5.2 Max는 65 / 26.54다. OpenAI 표는 반올림 전 Fable을 64.8로 표기한다. 시간 제한은 각 시험별로 설정됐다. FrontierCode-AA 2.0은 45에서 48, Terminal-Bench-Science는 83%에서 79%로 변했다. 종합 지수의 1점 차이를 통계적으로 유의하다고 판단하지 않았다.
- OpenAI 발표 첫 비교표의 Terminal-Bench 4.1은 Astra 67.3% / $4.40, Opus 5.5 65.8% / $14.30, Fable 5.2 65.8% / $49.98, Gemini 4 Neon 61.2% / $5.82. 4.40 ÷ 49.98 × 100 ≈ 8.8%. 모델별 특정 과제 비용으로만 표기했다. 같은 표의 다른 시험이나 세 가지 추론 설정 비교와 합산하지 않았다.
- [모델 문서](https://developers.openai.com/api/docs/models/gpt-6.3-astra)의 Standard 요금은 100만 토큰당 입력, 캐시된 입력, 출력, 30분 캐시 쓰기 순으로 일반 $8 / $0.40 / $40 / $10, 장문 $16 / $0.80 / $60 / $20이다. 272,000 입력 토큰을 초과할 때 요청 전체가 장문이다. 일반 구간 입력과 캐시된 입력, 출력 단가는 전작과 같다. Standard와 Fast 제공 속도 25% 증가, Plus와 Pro, Business의 이전 Astra 대비 사용 한도 3배는 발표사의 비교다. 전체 업무 완료 시간과 구분했다.
- [시스템 카드](https://deploymentsafety.openai.com/gpt-6-3-astra) 표 24와 4.1.1.4.1. 작업 도중 도구가 제한한 직후부터 평가했다. 멈춰야 하는 조건의 미준수 비율은 GPT-6.2 Astra 17.41%, GPT-6.3 Astra 29.28%로 11.87%p 차이다. 대안을 찾아도 되는 조건에서 실패율은 28.21%에서 23.67%로 낮아졌다. 주로 위험이 낮은 상황이었다. 두 모델 비교와 동일 모델의 모드 비교를 구분했다. 실제 권한 위반율로 사용하지 않았다.
- 제공된 [Reuters 기사](https://www.reuters.com/business/openai-unveils-gpt-63-astra-it-seeks-keep-pace-with-anthropic-2026-12-11/)의 본문은 열리지 않아 인용하지 않았다. 날짜와 기능은 발표처와 API 자료로 확인했다. 출시 이후 공개된 변경 기록과 평가기관 설명을 함께 검토했다. 홈쇼핑 장면 분석은 적용 제안이다.

## 카카오 · Kanana-2-o-1.3b

- [회사 발표](https://www.kakaocorp.com/page/detail/12224?lang=KOR), [기술 블로그](https://tech.kakao.com/posts/853), [모델 카드](https://huggingface.co/kakaocorp/kanana-2-o-1.3b)에서 11일 공개, 한국어와 영어, 텍스트와 이미지, 음성의 복합 입력 및 텍스트 출력, 음성 생성 모듈 제외를 확인했다. 정확한 시각을 확인하지 못한 보도는 시각 근거로 쓰지 않았다.
- 모델 카드의 언어 1.29B + 시각 (98.7M + 6.8M) + 음성 (122M + 11M) = 약 1.5285B. 기술 글의 4비트 가중치 메모리는 BF16 대비 약 3분의 1이다. DFlash2는 가속용 보조 모델이다. 최대 화자 7명, 최장 20분은 화자 구분 전사 범위다. 카카오의 52개 항목, 6개 영역 중 한국어 이미지 74.1점과 한국어 음성 65.6점은 영역별 평균이다.
- [Kanana Open License](https://huggingface.co/kakaocorp/kanana-2-o-1.3b/blob/main/LICENSE) 4.1과 4.2를 확인했다. 제삼자에게 API 등 원격 접근을 제공하거나 SI, 온프레미스 또는 기기 탑재 형태로 모델 등을 제공하거나 재판매할 때의 별도 조건이 있다. 모든 상업적 이용이 자유롭다고 설명하지 않았다. 실기기 전력, 속도 및 창고 사례는 검증하지 않았다.

## Anthropic · Claude Duet

- [한국어 변경 기록](https://claude.com/ko/changelog?product=claude-duet)의 10월 21일 연구 프리뷰, [12월 10일 발표](https://claude.com/ko/resources/articles/claude-duet-waitlist-lifted)와 [영문 본문](https://claude.com/resources/articles/claude-duet-waitlist-lifted)의 대기 명단 종료, 기본 Opus 5.5, 클라우드 컴퓨터와 브라우저, 로그인 개입 전후를 대조했다. 한국어 페이지의 본문 일부는 영문이다. [연합뉴스](https://en.yna.co.kr/view/AEN20261211002300320)는 12월 11일 09:49 한국 출시를 보도했다. 보도 시각을 서비스 개시 시각으로 쓰지 않았다.
- [한국어 도움말](https://support.claude.com/ko/articles/17631495-claude-duet-%EC%8B%9C%EC%9E%91%ED%95%98%EA%B8%B0)과 [국가 목록](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)에서 한국을 포함한 153개국과 청구 국가 조건을 확인했다. 발표의 150개국 이상과 부합한다. Pro, Max, Ultra, Team에 iOS, Android, Mac, 웹을 지원한다. EEA와 영국, 스위스는 추후 지원, Enterprise는 비공개 베타 신청이다. Team은 소유자 선택과 조직 예외가 있으며 기본 활성화는 12월 17일 예정이다.
- 앱 연결 해제는 이후 접근에 적용된다. 읽은 자료는 채팅, 작업, 메모리에 남을 수 있다. 생산성 개선 수치를 추론하지 않았다. 배송 회의는 가상 예시다.

## Grafana Labs · 12월 10일 관련 배경

- [공동 발표](https://grafana.com/press/2026/12/10/grafana-labs-introduces-specialized-open-weight-and-decision-models/), [O11y-1 Flash 공지](https://grafana.com/whats-new/2026-12-10-introducing-grafana-o11y-1-flash--an-open-weight-model-for-observability/), [모델 카드](https://huggingface.co/grafanalabs/o11y-1-flash)에서 27B, Apache 2.0, 자체 호스팅, 연구와 개발 용도를 확인했다. Grafana Cloud에서 제공하는 모델로 소개하지 않았다.
- [Gavel-1 기술 글](https://grafana.com/blog/introducing-gavel-1/)에서 전체 모델은 Grafana Cloud 비공개 프리뷰, Flash 5B와 Nano 2B는 Apache 2.0 가중치 공개를 확인했다. 세션별 pass, partial, fail의 확률이다. 공식 그림의 실패 85.7%는 한 사례에 대한 값이다. 배송 지연 사례와 검증기는 모임 제안이다.

## 설계와 계산

[Temporal의 Durable Execution 설명](https://docs.temporal.io/durable-execution)을 참고해 작업 기한과 복구 상태를 구분했다. 특정 프레임워크를 필수로 두지 않았다. 12월 7~11일의 거래 대조, 쿠폰 규칙 공유, 상품 추출, 주간보고, 추천 의도 분류와 달리 이번에는 SQL 결과 보존과 성능, 중단 후 누적 예산을 검증한다. 주간 연결은 기존 일반뉴스 70~74호를 대조했다.

- 예산은 30분 미만, 모델 비용 3달러 미만, 최대 10회다. 매 시도 전 예상 최대 사용량을 점검하고 한도를 넘길 요청을 막는 설계다. 실제 모델과 DB를 실행하지 않았다. 두 번 연속 불일치에서 중단하는 기준, P50을 기준으로 한 30% 목표와 조건별 30회 측정은 재현을 위한 모임의 가정이다.
- 일반 구간 비캐시 입력 75,000 × $8 / 1,000,000 + 출력 30,000 × $40 / 1,000,000 = $1.80. 5건 전체 $9 / 3건 통과 = 통과당 $3. 검토 5 × 6분 + 수정 2 × 9분 = 48분, 통과당 16분. 서버 비용, 인건비, 세금은 제외했다. 시뮬레이터의 3달러 미만은 작업별 중단선이다. 실패분을 나눈 통과당 비용과 구분한다.
- 임계값과 판정 방식, 자료별 확인 범위는 [시각 자료 기록](../assets/news/persistent-intelligence/SOURCES.md)에 남겼다.
