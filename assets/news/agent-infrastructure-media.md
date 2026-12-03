# 일반뉴스 66호 시각 자료

[기사](../../news/2026-12-03-agent-infrastructure.html) · 원본 발표일 2026-12-02, 확인일 2026-12-03. 첨부 원고는 텍스트 형식이었다. 출처 옆 파비콘은 제외하고, 남아 있는 도식 라벨·캡션·표·비교 수치를 토대로 읽을 수 있는 HTML로 구성했다.

| 위치 | 출처, 원본과 편집 방식 |
| --- | --- |
| Claude의 추론 위치 | [Amazon 발표](https://www.aboutamazon.com/news/aws/aws-anthropic-claude-on-premises-managed-agents)에 실린 [원본 JPEG](https://assets.aboutamazon.com/ef/2f/1bc6c51d4f7789d76f6ed8c1c4ee/claude-aws-amazon-news-inline.jpeg)를 [로컬 JPEG](agent-infrastructure-claude.jpg)로 수록했다. 1600 × 900. 고객 시설·AWS 관리 인프라·상위 리전의 경계를 보여준다. 위쪽의 한국어 추론 경로는 제공 원고와 공식 발표를 바탕으로 재구성한 설명도다. |
| Aurora | [AWS 발표](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-postgresql-branching-preview/) 및 [브랜치 동작 문서](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-branching-how-it-works.html)는 쓰기 시 복사, 연산 분리와 전용 접속 주소를 글로 설명한다. 가상의 상품·주문 작업이 공유 DB 또는 작업별 DB를 쓰는 원고의 비교를 두 칸 도식으로 표현했다. |
| Ops Agent | [정식 출시 발표](https://aws.amazon.com/about-aws/whats-new/2026/12/ops-agent-code-change-analysis/)와 [검토 설정 가이드](https://docs.aws.amazon.com/devopsagent/latest/userguide/code-change-risk-analysis-reviewing-code-changes.html)를 참고했다. 영수증 저장 변경을 정적 분석과 실행 검증으로 보는 과정은 모임의 설명도이며, 실제 고객 화면이나 검토 결과가 아니다. |
| MolmoWeb 2 · Online-Mind2Web | [Ai2 발표](https://allenai.org/blog/molmoweb2)의 [원본 PNG](https://www.datocms-assets.com/64837/1796199096-molmoweb2-online-mind2web-pareto-fixed-v2.png), [수록 파일](agent-infrastructure-mind2web.png), 2320 × 1754. 모델 크기·미공개 그룹·비교 조건을 담은 산점도를 보존했다. 아래 한국어 막대는 첨부 원고가 선별한 네 값으로 별도 작성했다. |
| MolmoWeb 2 · Odysseys | [원본 PNG](https://www.datocms-assets.com/64837/1796199113-molmoweb2-odysseys-pareto-fixed-v2.png), [수록 파일](agent-infrastructure-odysseys.png), 2320 × 1754. 복잡한 작업에서 모든 요구를 만족한 비율이다. 발췌 비교는 Ai2 27B와 Claude Opus 4.6의 수치만 표시한다. |
| MolmoWeb 2 · 유해 요청 거부 | [원본 PNG](https://www.datocms-assets.com/64837/1796195576-image5.png), [수록 파일](agent-infrastructure-refusals.png), 2048 × 1059. 지도학습 두 단계와 강화학습을 포함한 세 지점을 보존하고 캡션·대체 텍스트에 값을 옮겼다. |
| 임시 실행환경과 병렬화 | 원고의 공유·독립 환경도, 개발·대기·테스트 시간표, 환경 수명주기, 시뮬레이터를 한글 도식과 조작 가능한 시간표로 재구성했다. 실제 성능 측정이나 제품 UI가 아니다. 조건과 공식은 [조사 기록](../../research/2026-12-03-agent-infrastructure.md)에 있다. |

네 원본 이미지는 크롭·재색상·번역 오버레이 없이 수록했다. 각 그림을 누르면 같은 파일을 원래 해상도로 열 수 있다. 발표 페이지에서 이미지별 별도 재사용 라이선스는 확인되지 않았다.

로컬 Chrome에서 320·390·768·1440픽셀 화면과 라이트·다크 모드를 확인했다. 외부 웹폰트는 제외하고 기기 기본 글꼴로 검사했다. 모바일에서 구조도를 터치해 원본을 연 뒤 기사로 돌아왔고, 이미지 네 장의 파일 해시와 크기가 받은 원본과 일치했다. 시뮬레이터의 키보드·터치 입력, 독립 환경이 빠른 경우·느린 경우·동률, 자바스크립트를 끈 기본 시간표, 목록 복귀 후 읽음 표시를 확인했다.
