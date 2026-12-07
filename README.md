# 헬로우 휴먼 · Workless Engineering Club

사내 동호회 사이트입니다. → https://soorimsun.github.io/hello-human/

## 콘텐츠 올리기 전에 꼭 읽어주세요

이 사이트는 **검색엔진에 노출되지 않도록(noindex)** 설정되어 있습니다.
하지만 **링크를 아는 사람은 누구나 볼 수 있고, 이 리포의 내용도 공개되어 있습니다.**

- 회사명, 실명·연락처, 사내 시스템 이름·URL, 실제 로그·코드·데이터는 올리지 마세요.
- 외부 자료에 공식 한국어 페이지가 있으면 한국어 링크를 우선 사용하세요. `en`을 `ko`로 바꾸기만 하지 말고, 해당 번역 페이지가 실제로 제공되는지 확인합니다.
- 글을 작성할 때 엠대시를 사용하지 않습니다. 굵기나 서체로 이미 구분되는 항목명 뒤에는 콜론 등 별도 구분 기호를 붙이지 않습니다. 그 밖에는 문맥에 맞게 쉼표나 괄호를 쓰거나 문장을 나눕니다.
- 본문에서는 가운데점(·)으로 단어를 나열하기보다 단어 사이의 관계가 드러나도록 자연스럽게 풀어 씁니다. 각주나 출처 표기에서는 항목을 구분할 때 가운데점을 써도 됩니다.
- 새 페이지는 `.md` 파일로 올리면 됩니다. `_layouts/default.html`이 자동으로 적용되어 noindex가 붙습니다.
- `.html` 파일을 직접 만들 때는 `<head>`에 아래 태그를 반드시 넣어주세요.

  ```html
  <meta name="robots" content="noindex, nofollow, noarchive">
  ```

## 방문 추이 확인 (Cloudflare Web Analytics)

GitHub Pages에 분석 스크립트를 직접 연결합니다. DNS나 호스팅을 옮길 필요는 없습니다.

1. [Cloudflare 대시보드](https://dash.cloudflare.com/)에서 **Web Analytics → Add a site**를 선택합니다.
2. 호스트 이름에 `soorimsun.github.io`를 입력합니다. `https://`나 `/hello-human/` 경로는 넣지 않습니다.
3. **Manage site → JS snippet**의 `data-cf-beacon` 안에 있는 `token` 값을 `assets/analytics.js`의 `SITE_TOKEN`에 넣습니다. 계정 API 토큰이 아닌, HTML에 공개하는 사이트 식별용 토큰입니다.
4. 변경을 GitHub Pages 배포 브랜치에 반영하고 배포가 완료되면 사이트를 방문합니다. 대시보드에 표시되기까지 몇 분 걸릴 수 있습니다.
5. **Web Analytics → 해당 사이트**에서 기간을 바꾸며 **Visits**와 **Page views** 추이를 확인합니다. **Path**로 `/hello-human/`과 `/hello-human/jobsim.html`을 구분하고, 유입 사이트와 기기별 내역도 볼 수 있습니다.

`SITE_TOKEN`이 비어 있으면 수집하지 않습니다. 토큰 설정 후에도 `soorimsun.github.io`에서만 수집하므로 로컬 서버와 파일 미리보기는 집계되지 않습니다. 커스텀 도메인으로 바꿀 때는 Cloudflare의 등록 호스트와 `SITE_HOSTNAME`을 함께 수정하세요.

기본 페이지, 게임 페이지, 회원 작업물 페이지, Markdown 공통 레이아웃이 같은 스크립트를 사용합니다. 각 페이지에 Cloudflare 스크립트를 중복으로 붙이지 마세요. `spa: false`로 설정해 페이지 안의 섹션 이동을 추가 페이지뷰로 측정하지 않습니다. `assets/analytics.js`를 수정하면 이 스크립트를 불러오는 모든 HTML 파일의 `?v=` 값도 함께 올려 캐시를 갱신하세요.

**Visits는 고유 방문자 수가 아닌 방문 횟수입니다.** 외부 사이트나 직접 링크로 들어온 방문을 세며, 한 번의 방문에서 여러 페이지뷰가 발생할 수 있습니다. 광고 차단 확장 프로그램 등으로 분석 스크립트가 차단된 방문은 누락될 수 있습니다.

설치 확인은 브라우저 개발자 도구의 Network에서 `beacon.min.js`와 `cloudflareinsights.com/cdn-cgi/rum` 요청을 확인하면 됩니다. 로컬에서는 요청이 발생하지 않는 것이 정상입니다. 데이터는 적용 이후부터 쌓입니다.

공식 안내: [설치 방법](https://developers.cloudflare.com/web-analytics/get-started/), [지표의 의미](https://developers.cloudflare.com/web-analytics/data-metrics/high-level-metrics/), [기간과 필터](https://developers.cloudflare.com/web-analytics/configuration-options/filters/), [SPA 측정 설정](https://developers.cloudflare.com/web-analytics/get-started/web-analytics-spa/).

## 운영 문서

콘텐츠를 추가하거나 사이트를 수정할 때는 해당 지침을 먼저 확인하세요.

| 문서 | 내용 |
| --- | --- |
| [파일 구성](docs/file-structure.md) | 폴더별 역할, 파일 이름 규칙, 공통 자산 |
| [콘텐츠 발행 지침](docs/publishing.md) | 뉴스레터·AI뉴스·사례연구·가이드·인사이트 작성과 목록·홈 반영 |
| [사이트 운영 지침](docs/site-operations.md) | 화면 모드, New/Updated 표시, 모델별 웹 제작 실험 갤러리 |

개별 글 목록은 각 콘텐츠의 목록 페이지에서 관리합니다. 새 글마다 이 README를 늘리지 않고, 운영 방식이 바뀔 때 해당 지침을 수정합니다.
