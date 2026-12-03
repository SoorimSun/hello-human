# 일반뉴스 66호 조사 기록

[기사](../news/2026-12-03-agent-infrastructure.html) · 확인일 2026-12-03 KST. 제공 원고의 소식 선정 기간은 12월 2일 08:35부터 12월 3일 08:35까지다. 정확한 공개 시각을 일괄 확인할 수 없어 각 기관이 밝힌 현지 발표일을 사용했다. 연관 소식인 Managed Agents의 최초 발표는 12월 1일이다.

| 항목 | 확인한 근거와 기사에 반영한 범위 |
| --- | --- |
| Claude 온프레미스 | [Amazon 12월 2일 발표](https://www.aboutamazon.com/news/aws/aws-anthropic-claude-on-premises-managed-agents)에서 고객 시설 내 Bedrock 추론, 고객의 공간·전력 제공, AWS의 설치·운영, 네 모델 계열과 Claude Code·Cowork 연동을 확인했다. Nitro v7과 Zero Operator Access, 학습 데이터로 쓰지 않는다는 보장은 공급사 설명으로 표기했다. 모델 가중치의 배포나 고객사 도입 성과로 해석하지 않았다. |
| 리전과 비용 | [AWS AI Factories FAQ](https://aws.amazon.com/about-aws/global-infrastructure/ai-factories/faqs/)에서 관리 콘솔·API가 상위 리전을 사용한다는 점과 설치 장소·규모 등에 따라 공동 평가 후 가격을 정한다는 설명을 확인했다. 추론 위치와 다른 관리·도구 경로를 구분했다. |
| Claude Managed Agents | [12월 1일 릴리스](https://aws.amazon.com/about-aws/whats-new/2026/12/claude-managed-agents-amazon-bedrock-preview/)에서 프리뷰, 14개 리전, 고객 AWS 계정에서 실행되는 도구와 코드, 서비스 추가 요금 없이 모델·AWS 자원을 과금하는 조건을 확인했다. 이 조건을 온프레미스 비용에 적용하지 않았다. |
| Aurora DB 브랜칭 | [12월 2일 릴리스](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-postgresql-branching-preview/)와 [사용자 가이드](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-branching-how-it-works.html)에서 쓰기 시 복사, 전용 접속 주소·서버리스 연산, 유휴 시 0까지 축소, 필수 TTL, 원본 권한·마스킹 상속을 확인했다. PostgreSQL 17 이상, 오하이오·프랑크푸르트·뭄바이 프리뷰다. 브랜치에서 변경한 데이터와 연산 사용량에 비용이 발생한다. 앱 분리·통합 검증은 별도 실험 설계다. |
| Aurora와 S3 Tables | [12월 2일 릴리스](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-postgresql-s3-tables-preview/)에서 Apache Iceberg 테이블로 수분 내 데이터 변경을 복제하는 프리뷰임을 확인했다. 분석 복제와 거래 DB를 구분했다. |
| AWS Ops Agent | [정식 출시 발표](https://aws.amazon.com/about-aws/whats-new/2026/12/ops-agent-code-change-analysis/)와 [검토 깊이 설정](https://docs.aws.amazon.com/devopsagent/latest/userguide/code-change-risk-analysis-reviewing-code-changes.html)에서 PR·채팅·웹훅 등 요청 경로, 코드 의존성과 운영 환경의 연결, 권한·경보·데이터 흐름 검사, 브랜치별 정적 분석 및 실행 검증을 확인했다. 2027-02-02까지 추가 비용 없음, 이후 분석 종류별 과금. Release Testing 종료와 Release Readiness Review의 명칭 변경을 구분했다. 영수증 및 여섯 가지 커머스 질문은 설명용 예시다. 실제 장애 감소율은 제시하지 않았다. |
| Ai2 MolmoWeb 2 | [발표](https://allenai.org/blog/molmoweb2), [기술 보고서 소개](https://allenai.org/papers/molmoweb2), [저장소](https://github.com/allenai/molmoweb)에서 4B·9B·27B와 가중치·학습 데이터·코드·평가 환경 공개를 확인했다. 평가값과 비교 조건은 연구팀 발표에 귀속했다. |
| Online-Mind2Web | [Ai2 발표와 원본 그래프](https://allenai.org/blog/molmoweb2) 기준 과제 성공률은 MolmoWeb 2 27B 75.3%, GLM-5.3-Flash 70.7%, Claude Opus 4.6 65.8%, MolmoWeb 2 4B 60.3%. 발표는 27B의 GPT-6 Luna 판정을 밝히고 타 출처의 보고값과 평가 방법 차이를 설명한다. |
| Odysseys 및 거부 평가 | 같은 발표에서 긴 과제의 완전 성공률은 MolmoWeb 2 27B 46.0%, Claude Opus 4.6의 보고값 44.5%. WebTailBench-Refusals에서 27B의 유해 요청 거부율은 지도학습 1단계 61.9%, 추가 학습 뒤 95.5%, 이후 강화학습 뒤에도 95.5%. 서로 다른 분모의 지표로 구분했다. |

AWS의 네 릴리스와 AI Factories FAQ는 한국어 경로에도 요청해 확인했다. 확인 당시 모두 영문 제목이었고 한국어 본문 문단을 찾지 못해 영문 발표로 연결했다.

## 모임 실험과 계산 가정

원고의 상품·쿠폰·주문·정산 각 세 가지 변경, 총 12개 작업을 비교하는 제안을 유지했다. 성공률은 통합 검증을 통과한 작업만 세고, 관리 인력 시간 50% 감소는 목표로 표시했다. 실험을 수행하거나 모델 및 클라우드 자원을 호출하지 않았다.

시뮬레이터에서 에이전트 하나는 한 작업을 맡는다. 개발 시간 D, 테스트 시간 T, 작업마다 독립 환경을 준비하는 시간 P, 동시 사용 가능한 독립 환경 K개를 둔다. 먼저 자리가 난 작업부터 배정하고, 각 자리에서 준비와 테스트를 모두 마쳐야 다음 작업을 배정한다. 작업 번호 i를 0부터 셀 때 공유 환경의 대기는 i × T, 독립 환경의 대기는 floor(i / K) × (P + T)다. 마지막 완료 시각과 모든 작업의 대기 합을 따로 표시했다. 원고에 없던 자원 부족 시의 준비 순서를 계산기 하단에 명시했다.

기본값 4작업, D=30, T=15, P=5, K=4에서 공유 완료 90분, 독립 완료 50분. 대기 합은 90분(0+15+30+45)과 0분. 전체 완료 시간 차이는 40분, 공유 대비 44.4%다. K=1이면 독립 완료 110분, 대기 합 120분이다. 실험에서 재려는 총시간에는 통합 검증이 포함되지만 이 단순 계산에서는 제외한다.

미디어별 출처·형태·가공 여부는 [미디어 기록](../assets/news/agent-infrastructure-media.md)에 정리했다.
