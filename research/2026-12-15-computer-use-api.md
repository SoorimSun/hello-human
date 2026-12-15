# 일반뉴스 78호 근거 기록

[에이전트가 화면을 조작해도 API는 여전히 필요한가](../news/2026-12-15-computer-use-api.html) | 원문 확인 2026-12-15 KST

제공 원고의 선정 구간은 12월 14일 오전 8시 46분부터 15일 오전 8시 46분까지(한국시간)다. 세 제품 발표와 두 후속 소식을 원고 순서대로 다룬다. 정확한 발행 시각이 없는 항목은 원문 표기일과 후속 기사 날짜를 썼다. 다섯 원자료의 최초 공개가 모두 이 24시간 안이었다고 단정하지 않는다. 제품 계정에 로그인하거나 모델을 실행해 성능과 지역별 제공 여부를 재현하지 않았다.

## 1. OpenAI Skydive와 ChatGPT 변경

| 근거와 기준일 | 원문에서 확인한 내용 | 기사 적용 범위 |
| --- | --- | --- |
| [OpenAI 발표](https://openai.com/index/meet-skydive/) 12월 14일, [맥 도움말](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac) | 화면 접근과 앱 제어에 대한 사용자 승인이 필요하다. 맥용 앱에서 음성 또는 글로 요청하면 화면에 안내를 그리거나 클릭하고 입력한다. 화면과 음성이 연속 전달된다. | 맥용 Pro 100, 200, 500과 Business Premium 좌석 순차 제공. Pro는 EEA와 영국, 스위스 제외. Windows는 개발 중이며 날짜를 확정하지 않았다. |
| 맥 도움말의 Take over or stop a task | 마우스나 키보드 입력으로 일시 정지할 수 있지만 일부 동작은 이어질 수 있다. 사용자가 마우스를 멈추면 Skydive가 포인터를 다시 제어할 수 있다. | 직접 개입과 종료를 구분했다. 현재 작업을 종료하려면 Stop을 누르도록 안내했다. |
| 같은 발표의 A new era of computing, How we built this, Limitations | 기존 컴퓨터 사용 기능의 GPT-6.1 Terra Fast가 비교 기준이다. 화면에 새 정보가 나타난 뒤 클릭하는 속도는 Default 17배, Fastest 26배라고 발표했다. OSWorld 2.1에서 같은 모델의 과제당 시간은 약 11분과 약 2분, 정확도는 유사하다고 설명했다. | 공급사 자체 평가다. 11 ÷ 2 ≈ 5.5는 공개한 근삿값의 비율이고 원문 표현은 5배 초과다. 페이지 로딩은 별도 대기이며 실제 업무의 26배 향상으로 쓰지 않는다. |
| 같은 발표의 How Skydive works, A faster safety stack | 공용 한도 전부를 쓸 때 주당 Pro 100은 5시간, 200은 10시간, 500 기본은 25시간, 500 Fastest는 2.7시간, Business Premium은 5시간이다. 동작과 듣기 중 한도 사용. | 전용 보너스 시간이 아니다. 이미지와 영상, 음성을 저장하지 않는다는 설명과 안전 검사에 걸리면 대화 텍스트, 화면 요약과 동작 기록을 보관할 수 있다는 설명을 함께 썼다. |
| [영문 릴리스 노트](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) 12월 14일 | 별도 Chat과 Work 탭을 없애고 ChatGPT와 Codex가 사용 한도를 공유한다. Instant 텍스트 대화는 한도 도달 뒤에도 무제한이다. Plus, Pro, Business 순차 적용. Enterprise는 베타로 시작한다. | 차트 변경은 도움말의 예를 각색했다. 탭 통합의 대상과 Skydive의 대상을 구분했다. |

[한국어 발표 경로](https://openai.com/ko-KR/index/meet-skydive/)는 영문으로 연결됐고 [한국어 릴리스 노트](https://help.openai.com/ko-kr/articles/6825453-chatgpt-release-notes)의 최신 표제는 확인 당시 11월 30일이었다. 맥 도움말도 한국어 경로에서 본문은 영문이었다. 12월 14일 내용은 영문으로 연결했다. 원고에 있던 언론 보도 분 단위 시각은 본문에서 뺐다.

## 2. 개인용 Gemini Agent와 Gemini Live

- [구글코리아 발표](https://blog.google/intl/ko-kr/company-news/technology/new-gemini-agent-kr/) 12월 14일 본문과 각주 1~4를 확인했다. 한국, 미국, 캐나다, 호주에서 수일에 걸쳐 대상자에게 무료 출시한다. 모바일과 웹, 맥과 Windows에서 연속 대화, 브리핑, 제품과 가격 조사, 백그라운드 웹 작업을 제공한다. 활동 화면으로 진행 상황을 볼 수 있다.
- [한국어 도움말](https://support.google.com/gemini/answer/19051148?hl=ko)의 필요 조건과 설정 절에 따르면 만 18세 이상 개인 계정이 대상이다. 직장, 학교, 감독 대상 계정은 제외된다. 기록과 태스크 활성화, 개인 인텔리전스를 통한 Workspace 연결이 필요하다. 설정을 마치기 전에는 읽기 전용이다.
- 모바일 Live의 카메라와 화면 공유, 통화 뒤 작업과 알림은 별도로 발표한 기능이다. 개인용 에이전트 탭 출시 4개국과 Live 지원 지역은 서로 다르다. 한국의 출시와 미국 한정 구매 및 결제, 업체 전화 기능을 분리했다. 메시지는 발표문에 미국 모바일 한정과 안드로이드 베타 예고가 함께 있어 계획으로 썼다. 일부 상품의 UCP 결제도 계획이다. 국내 구매가 가능하다는 근거로 삼지 않았다.
- 식품 목록과 이메일 초안은 공식 시연 내용이다. 매장 상품 비교는 발표가 설명한 기능을 조합한 예시다. 지난 호의 팀용 Gemini Minis와 동일한 제품으로 연결하지 않았다.

## 3. DeepSeek와 Workers AI

[DeepSeek 발표](https://api-docs.deepseek.com/news/news261214/), [변경 이력](https://api-docs.deepseek.com/updates/), [컴퓨터 사용 안내](https://api-docs.deepseek.com/guides/computer_use/), [공식 성능표](https://api-docs.deepseek.com/img/v4.1_261214_benchmark_table_en.png), [Cloudflare 기록](https://developers.cloudflare.com/changelog/post/2026-12-14-deepseek-v4.1-flash-1214-workers-ai/)을 대조했다.

| 주장 | 확인한 범위와 한계 |
| --- | --- |
| 12월 14일 Flash 1214 공개 | 웹, 앱, API에 반영. DeepSeek API의 `deepseek-flash`로 호출한다. 화면을 조작할 때는 별도의 실행 환경과 권한이 필요하다. |
| 비슷한 출력 길이에서 병렬 호출로 대기 횟수와 작업 시간이 줄었다는 설명 | DeepSeek 주장이다. 공개한 그래프에서 같은 추론 설정끼리 걸린 시간과 첫 시도 통과율을 비교했다. 단독 변수 실험이 아니며 쇼핑몰 조회를 직접 측정한 자료가 아니다. |
| 1017에서 1214로 바뀐 점수 | Terminal-Bench 4.1은 39.2에서 61.1, Science 0.1은 11.3에서 46.5, OSWorld V2.1은 74.9에서 83.3, THU-ResearchMath는 42.7에서 65.7이다. 1214 코딩 점수에 Claude Code를 썼다. 두 OSWorld 점수는 별표가 있는 오프라인 82과제다. 수학은 비공개 65문제다. Cloudflare 인용을 별도 실측으로 세지 않는다. OpenAI의 과제당 시간과도 비교하지 않는다. |
| Workers AI의 12월 14일 단가와 12월 28일 계획 | 100만 토큰당 입력 0.30달러, 캐시 입력 0.006달러, 출력 1.20달러로 1017과 같다. Workers 유료 요금제 또는 선불 AI Gateway 크레딧이 필요하다. 12월 28일 기존 1017 ID 요청을 1214로 연결할 계획이다. 모델 전환 전 회귀 시험은 편집 제안이다. |

## 4. ARD, AI Catalog와 SAP

- [구글 개발자 블로그](https://developers.googleblog.com/connecting-the-agentic-web-with-ard-and-ai-catalog/)의 12월 14일 글은 채택 사례와 MIT 미디어랩, Cisco Outshift, 구글 공동 연구 소개다. [최초 소개](https://developers.googleblog.com/announcing-the-agentic-resource-discovery-specification/)는 6월 17일이다. 독립적으로 연구의 성능이나 보안성을 입증하지 않았다.
- [ARD 공식 규격](https://agenticresourcediscovery.org/)과 구글 글에서 AI Catalog는 목록 공개, ARD는 기능 검색, MCP는 도구 연결, A2A는 에이전트 위임으로 구분했다. 스킬도 찾을 수 있다. 설명 조회와 실행 승인은 별개다. 본문의 주문 취소는 가상 예시다.
- [SAP Architecture Center](https://architecture.learning.sap.com/news/2026/10/27/a2a-agent-gateway-interoperability) 10월 27일 글은 외부 에이전트의 A2A 요청을 받는 기능의 정식 제공을 확인한다. 구글의 조달 예시에서 권한과 신원 확인, 초안 검토, 승인 후 등록을 구분했다. 12월 신규 출시나 고객 운영 실적으로 쓰지 않았다.

## 5. Vite 개발 서버와 코딩 도구 인증 정보

- [Vite 개발팀](https://github.com/vitejs/vite/security/advisories/GHSA-p4f5-76q4-ffq7)의 11월 10일 권고와 [KISA](https://www.boho.or.kr/kr/bbs/view.do?bbsId=B0000133&menuNo=205023&nttId=72334)의 12월 1일 원문 표를 확인했다. CVE-2026-140097은 CVSS v4 기준 9.1점이다. 네트워크 접속을 명시적으로 허용한 취약한 개발 서버가 영향 대상이다. 정적 배포 사이트 전반으로 확대하지 않는다.
- Vite 4.0.0~6.4.5, 7.0.0~7.3.7, 8.0.0~8.1.6, 8.2.0~8.2.4, 8.3.0~8.3.6의 첫 수정 버전은 각각 6.4.6, 7.3.8, 8.1.7, 8.2.5, 8.3.7이다. vite-plus 1.5.0 이하는 1.5.1에서 수정됐다. 권고에 적힌 첫 수정 버전을 현재 최신 버전이라고 쓰지 않는다.
- [Lupovis 분석](https://www.lupovis.io/blog/vite-sw-rpc-backdoor-claude-codex-antigravity)에 기록한 최초 관측 12월 12일 15시 41분 UTC는 한국시간 13일 0시 41분이다. 13일 분석 공개와 [CSO Online](https://www.csoonline.com/article/4260355/hackers-exploit-vite-flaw-to-steal-claude-code-codex-and-antigravity-credentials.html)의 14일 보도를 구분했다. 관측용 서버에서 수집한 프로그램이 Claude Code, Codex, Antigravity, Gemini CLI 인증 정보를 노렸다. 실제 피해자 수와 탈취 성공 여부는 확인하지 못했다. 대상 소프트웨어나 공격 코드를 실행하지 않았다.
- 설치 버전 확인, 노출 제한, 의심 환경 격리와 증거 보존, 안전한 환경에서 세션 및 키 폐기와 재발급, 재구축 검토는 방어 목적의 점검 제안이다. 패치만으로 이미 노출된 키가 무효화된다고 가정하지 않는다.

## 적용과 실험

- 제목은 화면을 조작하는 에이전트와 API의 관계를 묻는 문장으로 다듬고 원고의 소식 순서를 유지했다. 부제 마지막 두 항목에 ARD와 Vite를 명시했다. 실제 사내 이름을 제외하고 가상의 판매자 사례를 썼다. 화면과 API 혼용은 설계 제안이다. 요청 번호와 버전 검사는 별도 구현이 필요하다.
- [74호](../news/2026-12-11-decision-engineering.html#experiment)의 추천 관계, [75호](../news/2026-12-12-persistent-intelligence.html#experiment)의 SQL 결과, [76호](../news/2026-12-13-outcome-engineering.html#experiment)의 화면 변경, [77호](../news/2026-12-14-adaptive-harness.html#experiment)의 계산 지침 유무와 구분했다. 이번에는 같은 데이터와 지침에 대해 화면과 API 중 어느 쪽에서 정답을 지키면서 사람 개입을 줄이는지 확인한다.
- A는 32,000원, B는 31,000원, C는 27,000원이지만 품절, D는 28,000원에 배송비를 더한다. D 배송비 2,000원에서 D, 3,000원에서 B와 D, 4,000원에서 B다. 누락 시 보류를 추가했다. 실험의 결과와 권한 준수 여부는 독자가 직접 검증하고 입력한다. 이 페이지가 모델을 채점한 것은 아니다.
- 비교표 검토 시간을 시간당 36,000원으로 가정하면 1초당 10원이다. 원고의 200원과 20원에 해당하는 예시를 각각 20초와 2초로 가정했다. 실측이나 청구 요금이 아니다. 화면 연동비 0원, API 개발비 1,000,000원, 10,000건이면 200 × 10,000 = 2,000,000원과 1,000,000 + 20 × 10,000 = 1,200,000원이다. 절감액 180원으로 초기비를 나눠 올리면 5,556건이다. 5,555건은 100원 미회수, 5,556건은 80원 절감이다. 모델 이용료, 운영과 복구, 보안 및 인프라 비용은 기본값에서 제외했다.
- 건당 평균 비용은 0.001원 단위로 계산한다. 예를 들어 각각 10건에 2,004원과 2,001원이 들면 단가는 200.4원과 200.1원이다. 건당 0.3원씩 절약하면 초기 개발비 100만 원을 회수하는 데 3,333,334건이 필요하다. 원 단위로 미리 반올림하지 않고 회수에 필요한 건수만 올린다.
- [시각 자료와 상호작용 기록](../assets/news/computer-use-api-media.md)에 출처와 검증 범위를 따로 남겼다.
