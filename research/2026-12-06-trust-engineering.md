# 2026년 12월 6일 일반뉴스 69호 조사 기록

원고의 선정 기간은 한국시간 12월 5일 08:35부터 6일 08:35까지다. 12월 6일에 원문을 대조했다. 시각이 없는 Berkeley 해설은 현지 12월 5일자 자료로 포함했다.

## 암호체계 전환

| 확인한 주장 | 근거와 기사 표기 |
| --- | --- |
| 12월 5일 OpenAI와 Anthropic이 각각 미공개 모델 시험 중 일부 인터넷 암호의 기초 수학에서 기존 약점을 발견해 미국 정부에 알렸다고 발표했다. | 양사 발표로 귀속한다. 대상 알고리즘·모델명·재현 절차·실제 통신 해독은 성명에 공개되지 않았다. 일반인에 대한 당장의 위협과 NIST PQC 표준에 대한 영향이 없다는 판단도 양사의 설명이다. [OpenAI·Anthropic 공동 성명](https://openai.com/index/joint-statement-recent-advances-cryptography/) · [Anthropic 공동 성명 원문](https://www.anthropic.com/news/joint-statement-cryptography) |
| 12월 2일 미국 정부 권고, 업계 9개 기업의 지지 성명 | NSA 보도자료에서 국가안보시스템 운영자에게 제시한 의존성 조사·전환 계획의 대상 범위를 확인했다. 민간 쇼핑몰에 같은 의무가 있다고 쓰지 않는다. [NSA의 국가안보시스템 전환 권고](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) · [9개 기업의 전환 지지 성명](https://openai.com/index/joint-statement-post-quantum-cryptography/) |
| 전환 시점 | 12월 5일 양사는 핵심 시스템을 먼저 전환하고 자체 시스템은 2027년 상반기를 목표로 제시했다. 12월 3일 Cloudflare는 기존 2029년 목표를 2027년 말로 당겼다. 제품·내부 인프라의 향후 목표로 표기한다. [OpenAI·Anthropic 공동 성명](https://openai.com/index/joint-statement-recent-advances-cryptography/) · [Cloudflare의 전환 일정](https://blog.cloudflare.com/project-quantum-leap/) |
| 양자내성암호 표준 | 2024년 8월 13일 확정한 FIPS 203은 키 설정(ML-KEM), FIPS 204·205는 전자서명(ML-DSA·SLH-DSA)이다. 사이트 접속, 회원 토큰, 결제 서명과 배포 키는 모임의 조사 예시다. [NIST의 세 가지 양자내성암호 표준](https://csrc.nist.gov/News/2024/postquantum-cryptography-fips-approved/) |

OpenAI 한국어 주소는 영문 성명으로 연결됐다. Cloudflare 한국어 메뉴는 블로그 목록으로 연결됐으며 해당 글의 한국어 본문은 확인하지 못해 영문 원문을 썼다. 같은 성명을 인용한 통신 보도를 수학적 발견의 독립 검증으로 세지 않았다.

### 국내 쇼핑몰의 PQC 적용 범위와 점검 예시

2026년 12월 6일 기준으로 확인한 국내 근거다. 위 표의 미국 권고와 두 기업의 2027년 목표는 국내 일반 가맹점의 전환 기한으로 옮기지 않았다.

- 개인정보보호위원회 고시 제7조 제2항은 이용자의 계좌번호 등을 저장할 때 안전한 암호 알고리즘을 적용하도록 한다. 기사에는 이용자의 환불 계좌번호를 예로 들었다. [개인정보의 안전성 확보조치 기준 제7조](https://www.law.go.kr/LSW/admRulInfoP.do?admRulSeq=2100000281400)
- 양자산업법 제18조의2 제2항은 정부가 관계 중앙행정기관·지자체·공공기관 및 주요정보통신기반시설 관리기관의 장에게 양자보안체계 구축 계획 수립·시행을 요구할 수 있도록 한다. 요구를 받은 기관장은 따라야 한다. 이 조항 및 확인한 국내 자료에서 일반 쇼핑몰 전체의 PQC 완료 기한은 확인되지 않았다. 과기정통부는 12월 4일 민간 기업용 안내 지침을 준비 중이라고 설명했다. [양자산업법 제18조의2](https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=286075) · [과기정통부 관계자 설명을 담은 연합뉴스 보도](https://www.yna.co.kr/amp/view/AKR20261204120551017)
- 전자금융감독규정 제19조의 적용 주체는 금융회사와 전자금융업자다. 등록 PG의 암호프로그램·키 관리 의무와, 외부 PG를 쓰는 가맹점이 계약 상대와 연동 규격을 확인하는 일을 구분했다. [전자금융감독규정 제19조](https://www.law.go.kr/admRulInfoP.do?admRulSeq=2100000282622)
- 공급사 지침은 기밀 유지 기간과 인증·키 교환에 쓰는 암호, 공급사의 전환 계획을 확인하도록 권한다. 고객정보를 오래 보호할 구간을 우선 조사하고 PG사에 가맹점 연동 변경 여부와 지원 일정을 묻는 것은 이 지침을 가상의 쇼핑몰에 적용한 제안이다. [호주 사이버보안센터의 공급사 점검 질문](https://www.cyber.gov.au/publication/post-quantum-questions-to-ask-your-vendors)
- CDN에서 TLS가 종료되면 브라우저와 CDN, CDN과 원본 서버의 키 교환 결과는 서로 다를 수 있다. TLS 1.3에서 실제로 선택한 그룹을 보는 방법과 X25519MLKEM768의 의미를 확인했다. 본문에 제시한 배송지 주문, 출고 API, 앱 내 브라우저 점검은 가상 사례다. 특정 쇼핑몰이나 물류사의 운영 환경을 측정한 결과가 아니다. [브라우저 키 교환 확인 예](https://blog.cloudflare.com/post-quantum-zero-trust/) · [원본 서버의 키 교환 지원·선호 차이](https://blog.cloudflare.com/radar-origin-pq-key-transparency-aspa/)
- 토스페이먼츠의 외부 결제창에서는 고객 인증 뒤 가맹점이 주문번호·금액을 확인하고 서버에서 승인 API를 호출한다. 결제창과 가맹점 API의 PQC 일정은 각각 PG사에 물을 항목이다. 환불 계좌번호를 전송하는 가맹점에만 해당 API를 우선 시험하도록 제안했다. [결제 흐름](https://docs.tosspayments.com/guides/v2/get-started/payment-flow) · [통합결제창 연동 안내](https://docs.tosspayments.com/guides/v2/payment-window/integration)
- AWS Encryption SDK 문서는 데이터 키로 파일을 암호화하고, 별도 키로 데이터 키를 암호화해서 암호문과 함께 보관하는 구성을 설명한다. 데이터 키를 보호하는 방식에는 대칭키와 RSA 공개키를 쓰는 예가 모두 있다. 본문은 장기 백업에 RSA를 쓰는 구성에 한해 그 단계를 전환 대상으로 들었다. [데이터 키와 래핑 키](https://docs.aws.amazon.com/encryption-sdk/latest/developer-guide/concepts.html)
- 토스페이먼츠 정산 문서에서 지급 금액·지급일·수수료를 확인했다. 일반 가맹점이 PG에서 자기 매출을 정산받는 경우를 다뤘고, 고객 계좌가 담긴 정산 파일을 받는다고 전제하지 않았다. [정산 조회 항목](https://docs.tosspayments.com/reference#정산)

## Pipedream과 Perplexity

| 사건 또는 게시 시점 | 확인 범위 |
| --- | --- |
| Pipedream이 기재한 12월 2~4일 | 개발 환경 접근과 일부 코드 복사, 다음 날 별개 문제로 일부 작업공간의 정적 키 유출 및 일부 사용자 명의의 제3자 호출, 4일 추가 접근 시도 순서다. 시도와 성공을 구분한다. |
| 12월 4일 17:27 UTC → 5일 02:27 KST | Pipedream의 최초 서비스 중단 공지 시각. 12월 5일 20:22 UTC → 6일 05:22 KST에 추가 조사 결과와 업체에 대한 키 폐기 요청을 게시했다. 사고의 원인 제공 모델, 정확한 피해 규모·복구 완료 시점은 확정하지 않았다. [Pipedream 사고 조사 경과](https://status.pipedream.com/incidents/b0z0nrj3gdk9) |
| 12월 5일 02:03 UTC → 11:03 KST | Perplexity는 영향받은 인증정보의 고객에게 연락했고 Pipedream 기반 커넥터 중단을 유지했다. 공지 내용은 당사자 페이지, UTC 환산은 같은 공지의 모니터링 기록으로 대조했다. [Perplexity Computer 커넥터 공지](https://status.perplexity.com/incidents/01M915PACNW98P5015NZ4NTQHE) · [UTC 변경 이력](https://rewindex.com/change/r034f41d6a336c5) |
| Perplexity 자체 시스템과 Slack | Perplexity는 자체 저장 정보가 침해되지 않았고 사용자 OAuth 토큰 피해 징후가 없다고 설명했다. 별도 공지에서 일부 고객의 Slack API 키 접근과 Slack for Computer 중단을 밝혔다. 전체 Slack 시스템 침해로 확대하지 않는다. [Perplexity Computer 커넥터 공지](https://status.perplexity.com/incidents/01M915PACNW98P5015NZ4NTQHE) · [Perplexity의 Slack 연동 공지](https://status.perplexity.com/incidents/01M910J9KVFNZVQ1SESSS2VFZF) |
| DoorDash 배경 | 11월 발견한 별도 사건. 자동화된 AI 도구 사용, 주로 연락처·배송 정보에 미친 영향, 전체 계좌·카드 정보·비밀번호 제외를 회사 FAQ로 확인했다. Pipedream과 공격 주체나 방식이 같다고 결론 내리지 않았다. [DoorDash의 11월 사고 안내](https://help.doordash.com/en-us/dashers/article/dx-november-2026-security-incident) |

## FantasticML

- 12월 2일 arXiv v1 등록, 12월 5일 BAIR 공동 연구진 해설. 48개 과제, 7개 모델, 재현한 비교 방법은 과제당 중앙값 10개다. 최적화 과제의 27개 방법·세 가지 모델 크기는 한 과제의 예다. 약 3,000 H100 GPU·시간은 모델 하나를 48개 과제 전체에서 평가하는 연산량이다. [FantasticML 논문](https://arxiv.org/abs/2612.03329) · [Berkeley AI Research의 FantasticML 해설](https://bair.berkeley.edu/blog/2026/12/05/fantasticml/)
- 연구진이 보고한 성과의 분모는 연구 과제다. 거의 모든 과제에서 한 모델 이상이 동일 환경에서 재현한 최고 공개 방법의 점수를 넘어섰다. 다수 상위 방법은 기존 기술의 조합, 일부는 전문가가 새롭다고 평가했다. 이 결과를 독립 재현하지 않았다. [Berkeley AI Research의 FantasticML 해설](https://bair.berkeley.edu/blog/2026/12/05/fantasticml/)
- 로봇의 연속 동작 제어 과제에서 Gemini 4 Carbon이 낸 방법은 다섯 평가 조건 모두에서 비교 대상인 기존 기법을 앞섰고, 동작 명령 간 변화도 더 부드러웠다. 이 다섯 조건은 로봇 과제 하나에 속한다. [연구진 해설의 로봇 제어 사례](https://bair.berkeley.edu/blog/2026/12/05/fantasticml/#agents-surpass-the-human-state-of-the-art-on-nearly-every-task)
- 논문 3절 및 그림 5에서 지정 코드의 편집, 제출 파일만 전달, 새 검증 컨테이너에서 보류 데이터와 채점 규칙으로 독립 실행하는 구조를 확인했다. ‘독립’은 환경 분리의 의미다. [논문 3절](https://arxiv.org/html/2612.03329v1#S3)

## 하네스 연구 두 편

| 범위 | 확인한 수치와 한계 |
| --- | --- |
| HarnessTax (12월 3일 등록) | 8개 모델·하네스 3종·벤치마크 4종의 주 비교 7,092회. 모든 조합을 같은 횟수로 돌린 것은 아니다. 표 1과 부록의 실험별 실행 수를 대조했으며 서브에이전트 통제 실험은 별도로 다뤘다. [HarnessTax 논문](https://arxiv.org/abs/2612.05657) · [HarnessTax 실험 설계와 원자료 표](https://arxiv.org/html/2612.05657v1) |
| Claude Fable 5, Terminal-Bench 4.0 | 논문 초록의 실행당 비용은 Claude Code가 Pi의 2.1배, 성공률 차이는 통계적으로 검출되지 않았다. 각 조건에 대한 상대 비용으로만 표시했다. [HarnessTax 논문](https://arxiv.org/abs/2612.05657) |
| GPT-5.6 Sol, Codex, Terminal-Bench 2.0 | 별도 비교는 15개 과제, 높은 추론 설정, 기본 지시 대 위임 허용 지시다. 기본 지시에서는 명시적 요청 때만 위임한다. 실행당 평균 0.93 → 2.84달러, 저자 보고 비율 3.0배, 성공률 개선 없음. 제품의 일반 켜기·끄기 설정으로 표현하지 않았다. [HarnessTax 실험 설계와 원자료 표](https://arxiv.org/html/2612.05657v1) |
| Freehand (12월 1일 arXiv 등록) | Microsoft Research와 대학 공동 연구진. 셸 하나, 약 200단어 지시문, 모델이 정리하는 기록, 비용·시간 계기를 제공한다. 다섯 영역의 고성능 모델 11개 비교 조건에서 모델별 공식 하네스 대비 평균 5.1점 높고 비용 49% 낮았다고 보고했다. 하위 모델에서는 순서가 바뀌었다. 논문의 실험 조건에 한정한다. [Freehand 논문](https://arxiv.org/abs/2612.02442) · [Freehand 연구팀의 비교 결과](https://microsoft.github.io/FreeHand/) · [Freehand 공개 코드](https://github.com/microsoft/FreeHand) |

금융 공시 분석 과제 한 건에서 OpenCode·Freehand의 실행 비용은 각각 13.09달러·2.66달러였다. 연구팀 소개 페이지에서는 최종 점수가 같다고 요약하지만, 논문 본문은 0.915와 0.914를 제시해 기사에는 ‘비슷했다’고 썼다. 11개 조건의 평균과 구분한다. [Freehand 논문 그림 7과 사례 설명](https://arxiv.org/html/2612.02442v1)

## 자체 실험과 계산 근거

- 앞선 12월 5일자 제휴 에이전트 접근 정책 검사기와 달리 이번 실험의 결과물은 근거를 달아 검증한 서비스별 의존성 목록이다. 5개 프로젝트, 외부 연동 10개, 암호 15건과 인증정보 참조 15건을 사람이 미리 정의한 제안이다. 실제 인증정보나 사내 시스템은 사용하지 않았다.
- 가상 목록의 회원·주문·결제·상품·배치 총건수는 6+7+8+4+5=30건, 추가 검토는 2+2+3+0+1=8건이다. 중요 항목 누락 0건, 비밀값 노출 0건, 수작업 대비 조사·정리 시간 절반은 목표다.
- 별도의 첫해 시간 모형은 10개 × 연 4회 × 6시간 = 240시간이다. 자동화 방식은 10 × 4 × 1.5시간 + 초기 40시간 + 4 × 8시간 = 132시간이다. 차이 108시간, 기존 대비 45.0%다. 유지보수는 회차당 전체 프로젝트에 한 번, 초기 구축은 첫해 한 번 반영한다. 모델 및 인프라 비용을 합산하지 않았다.
- 원본 자료 이용 조건과 편집한 도식의 범위는 [미디어 기록](../assets/news/trust-engineering-media.md)에 남겼다.
