# 단신 19 · GitLab 이슈에 숨은 지시문

2026년 12월 11일(한국시간), 제공받은 단신 초안과 팩트체크 메모를 바탕으로 문제를 제기한 글, GitLab의 버전별 소스, 수정 내역과 병합 기록을 대조했다.

| 쟁점 | 기사에 반영한 근거와 범위 |
| --- | --- |
| 발견 경위 | 12월 10일 DeraPage의 필자는 코딩 에이전트가 자신의 사내 이슈에서 숨은 지시문을 발견했다고 썼다. 공격을 의심했다는 설명은 필자의 경험이다. [문제를 제기한 글](https://blog.dera.page/posts/gitlab-pushes-a-prompt-injection-to-every-instance/) |
| 도입 목적과 버전 | 이슈 주소만 받은 에이전트가 프로젝트의 문서와 작업 방식을 찾도록 안내하는 것이 도입 취지였다. 19.2.0의 헬퍼는 프로젝트를 대상으로 하며, 저장소 문서 링크에는 코드 열람 권한 검사가 있다. 19.4.0에서는 그룹 소유자가 설정한 지침도 포함할 수 있다. 두 버전의 헬퍼는 일반 화면에 숨겨지는 영역에 안내를 출력하며 Duo 활성화 여부를 검사하지 않는다. [도입 배경](https://gitlab.com/gitlab-org/gitlab/-/work_items/601517), [19.2.0 소스](https://gitlab.com/api/v4/projects/278964/repository/files/app%2Fhelpers%2Fai_context_helper.rb/raw?ref=v19.2.0-ee), [19.4.0 소스](https://gitlab.com/gitlab-org/gitlab/-/raw/v19.4.0-ee/app/helpers/ai_context_helper.rb), [그룹 지침 변경 내역](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/245563) |
| 외부 문서 | 기존 glab 링크는 설치 환경의 주소와 무관하게 GitLab.com에 있는 CLI 저장소의 최신 README를 가리킨다. 링크를 표시하는 코드는 외부 문서를 직접 가져오거나 실행하지 않는다. [19.2.0 소스](https://gitlab.com/api/v4/projects/278964/repository/files/app%2Fhelpers%2Fai_context_helper.rb/raw?ref=v19.2.0-ee) |
| 병합과 배포 | !280416은 12월 11일 02:49:03 UTC(한국시간 11:49)에 병합됐다. 문서와 도구를 소개하는 표현과 glab 링크가 바뀌었다. 변경 대상은 헬퍼와 테스트이며 숨김 처리 제거와 관리자용 설정 추가는 포함하지 않는다. 확인 당시 배포 시각 필드는 비어 있었고 병합 커밋을 포함하는 태그 조회 결과도 비어 있었다. 이 정보만으로 개별 환경의 배포 상태를 단정할 수 없다. [수정 내역](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/280416/diffs), [병합 기록](https://gitlab.com/api/v4/projects/278964/merge_requests/280416), [병합 커밋을 포함하는 태그](https://gitlab.com/api/v4/projects/278964/repository/commits/0cf55527da21f0bb5e70577feceb6c6e9af6b365/refs?type=tag) |
| 영향과 대응 | 필자의 글과 관련 변경 기록에 이 기능을 통한 침해 사례는 제시되지 않았다. 페이지를 읽는 방식과 에이전트의 판단 및 도구 권한에 따라 영향이 달라진다는 설명은 구현과 보안 문서를 종합한 해석이다. 이슈 요약에 필요한 권한을 다룬 예시는 편집부의 제안이다. [GitLab 보안 문서](https://docs.gitlab.com/user/duo_agent_platform/security_threats/) |
