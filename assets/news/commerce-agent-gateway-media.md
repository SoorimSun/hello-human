# 일반뉴스 68호 시각 자료

2026-12-05 확인. 첨부에서 출처 표시 역할만 하던 파비콘 및 과거 보도자료의 로고 사진은 기사 자료로 사용하지 않았다.

| 기사 위치 | 확인한 원본 | 채택과 범위 |
| --- | --- | --- |
| 쿠팡·G마켓 | [쿠팡 신·구 조문](https://partners.coupangeats.com/news/policies/12688/), [G마켓 발표](https://www.shinsegaegroupnewsroom.com/gmarket-launches-shopping-service-featuring-ai-agent-dots/), [보도 이미지](https://images.shinsegaegroupnewsroom.com/wp-content/uploads/2026/12/NR_Press_Details-4.png) | 12월 3일 발표 이미지는 G마켓과 닷츠 로고였다. 실제 쇼핑 화면으로 소개하지 않고, 공식 본문에서 상품 선택·로그인·구매 요청의 조건을 추려 한국어 표로 재구성했다. |
| Qwen4 구조 | [Hugging Face 해설](https://huggingface.co/blog/qwen4), [공식 PNG](https://huggingface.co/buckets/huggingface-projects/qwen-release-assets/resolve/qwen4-arch.png) | 원본(2945 × 2319)의 입력, 희소 어텐션, 전문가 선택 패널을 확인했다. 원본 주소로 표시하고 전체 크기로 볼 수 있게 연결했다. 원본 이미지를 저장소에 복제하지 않았다. 모델 라이선스와 이미지 이용 조건은 별개다. |
| PHOTON | [Fujitsu 12월 4일 설명과 그림 1~3](https://global.fujitsu/en-global/pr/news/2026/12/04-02) | 그림 2와 주석 1의 모델별 비교를 한국어 막대로 재구성했다. 각 모델의 변환 전은 1, 공통 축의 상한은 12다. 회사의 구조 소개 영상도 연결돼 있으나 플레이어에서 장면을 검증하지 못했다. 영상에 의존한 설명을 넣지 않았다. |
| Codex·Claude Code | [Codex 릴리스](https://github.com/openai/codex/releases/tag/rust-v0.174.0), [Claude Code 릴리스](https://github.com/anthropics/claude-code/releases/tag/v2.1.337) | 두 버전의 수정 사항을 세 가지 상황에서 출발하는 전후 흐름도로 재구성했다. 연결이 끊긴 긴 대화, 읽기 전용 대화의 반복 재개, 원본을 열어 둔 채 세션 전용 예약 작업을 분기한 경우다. 상황은 독자가 선택하며 인쇄 시 모두 표시한다. 터미널 명령은 Codex 릴리스의 대화 시작·재개 예다. |
| 권한표·검사기·시간 계산기 | 제공 원고의 제휴 유형, 여덟 업무, 여섯 조건, 네 개의 시간 계산 입력값 | 실제 제품 UI가 아닌 헬로우 휴먼의 설명용 설계다. 셀 복원 기준, 입력 범위, 시간 산식은 [조사 노트](../../research/2026-12-05-commerce-agent-gateway.md)에 기록했다. |

연결 복구 재생은 Codex 0.174.0의 Bug Fixes에 나온 순서(놓친 응답 복구 후 대기 메시지 전송)를 다섯 장면으로 나눴다. 테스트 세 건, 대기 메시지 한 건, 대화 문구와 재생 간격은 설명용 예시다. 실제 연결이나 응답 시간을 측정하지 않는다.

권한 유지 재생은 Codex의 읽기 전용 대화를 두 번 재개한 뒤 코드를 읽고 수정 요청을 받는 예다. 세션 분기 재생은 Claude Code의 원본과 분기 세션을 모두 열어 둔 채 오전 10시 예약 작업의 실행 횟수를 센다. 각 릴리스에서 확인한 사실은 반복 재개 후의 권한 유지와 분기 후 세션 전용 예약 작업의 중복 실행 수정이다. 재개 횟수, 요청 문구, 예약 시각과 빌드 결과는 설명을 위해 정했다.

각 장면의 왼쪽에는 수정 전 동작, 오른쪽에는 해당 버전의 동작을 표시한다. 수정 전의 응답 누락, 권한 제한 해제, 중복 실행은 릴리스에 보고된 문제가 발생한 경우로 한정했다. 연결 복구의 대기 메시지 전송 순서는 [OpenAI의 복구 변경 설명](https://github.com/openai/codex/pull/64770)과 대조했다. 분기 뒤 실제로 어느 세션이 작업을 실행하는지는 추정하지 않았다.
