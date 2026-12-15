# 일반뉴스 78호 시각 자료

[기사](../../news/2026-12-15-computer-use-api.html) | [주장별 근거](../../research/2026-12-15-computer-use-api.md) | 확인일 2026-12-15

공식 자료의 공개일은 소개 글의 표기일을 따랐다. 이미지는 원본 서버가 제공한 버전을 그대로 보관했고, 로컬에서 자르거나 색을 고치지 않았다. 영상은 해당 글이 제공한 원본 URL을 직접 재생한다. 각 제공자의 별도 재배포 허가나 공개 라이선스는 확인하지 못했다.

## OpenAI

- [Meet Skydive, 12월 14일](https://openai.com/index/meet-skydive/)의 How we built this에 실린 화면 입력 방식 비교 그림이다. 스크린샷을 요청하고 전달한 다음 동작하는 절차와 화면 및 음성이 계속 들어오는 방식을 보여 준다. 웹페이지에 있는 시작 아이콘이나 Dock 이미지보다 본문의 비교 질문에 적합하다.
- [데스크톱 원본](https://images.ctfassets.net/kftzwdyauwt9/kelmdpx32kKDJ1PzZTPnX/9521875fc7cd549bdc03e5a3707488ec/meet-skydive-filmstrip-desktop-light.png?w=1920&q=90&fm=webp) → [computer-use-api-skydive.webp](computer-use-api-skydive.webp) 1650 × 993. [모바일 원본](https://images.ctfassets.net/kftzwdyauwt9/1rlsmQIH6jx7VSESHR5PaB/c304aa6a9db36bd9647353ea116db340/meet-skydive-filmstrip-mobile-light.png?w=828&q=85&fm=webp) → [computer-use-api-skydive-mobile.webp](computer-use-api-skydive-mobile.webp) 654 × 998. OpenAI의 밝은 버전 두 종을 확인했다. 가로 540px 이하에서는 세로형을 쓰고 확대 링크는 가로형이다.
- 원문에 연결된 [Use your computer at the speed of thought](https://www.youtube.com/watch?v=suIHOhNhgao)는 제목과 공식 발표의 연결만 확인해 링크로 남겼다. 영상 자체의 게시일과 개별 장면, 재생은 검증하지 않았다. 해당 영상에 의존한 주장은 없다.
- OSWorld 2.1 시간 막대는 발표문의 약 11분과 약 2분을 공통 0 기준으로 그렸다. 빠른 클릭의 17배와 26배는 시간 막대에 넣지 않았다.

## 구글 Gemini

- [구글코리아 발표, 12월 14일](https://blog.google/intl/ko-kr/company-news/technology/new-gemini-agent-kr/)에 연결된 동영상 세 개 중 '통화가 끝난 뒤에도 계속되는 작업'을 설명하는 [inline 3](https://storage.googleapis.com/gweb-uniblog-publish-prod/original_videos/vega_blog_inline3_261213a_blog.mp4)을 선택했다. 앞 두 영상은 상태 표시와 대화 기능에 관한 자료라 제외했다.
- 공식 시연은 1920 × 1080, 약 13초다. 약 1초의 입력 화면, 5초대의 식품 상자와 부탁, 10초대의 스프레드시트 열기, 12초대의 Gmail 초안 화면을 확인했다. 영상에 나오는 식품 목록과 기사에서 가정한 매장 상품 가격 비교를 구분했다.

## DeepSeek

- [발표, 12월 14일](https://api-docs.deepseek.com/news/news261214/)의 [과제 시간과 첫 시도 통과율 그래프](https://api-docs.deepseek.com/img/v4.1_261214_perf_time_en.png) → [computer-use-api-deepseek.png](computer-use-api-deepseek.png) 3279 × 1380. 왼쪽은 DeepSWE v1.1, 오른쪽은 Terminal-Bench 4.1이다. 1017과 1214의 Low, High, Max를 같은 설정끼리 비교한다.
- [공식 벤치마크 표](https://api-docs.deepseek.com/img/v4.1_261214_benchmark_table_en.png)의 두 버전 네 개 행을 본문 HTML 표로 다시 썼다. 숫자와 각주를 확대 대조했다. 다른 모델 점수와 내부 학습 벤치마크는 이번 비교에서 뺐다. [Cloudflare 변경 기록](https://developers.cloudflare.com/changelog/post/2026-12-14-deepseek-v4.1-flash-1214-workers-ai/)에서는 단가와 전환일을 확인했다.
- 같은 글의 Computer Use Agent 절에서 [첫 번째 시연](https://api-docs.deepseek.com/img/v4.1_261214_demo1.mp4)을 선택했다. 1066 × 720, 약 64.7초. 약 27초의 Blender 소재 화면과 62초의 Photoshop 포스터 화면을 확인했다. 병렬화 속도를 보여 주는 증거로 쓰지 않았다. 나머지 예시는 도구 호출 속도나 버전별 점수의 근거가 아니므로 넣지 않았다.
- 본문 순차와 병렬 호출 그림은 독립적인 조회 세 개가 각각 1초 걸리는 가정이다. 실제 대기 시간이나 모델별 성능을 측정한 그림이 아니다.

## ARD와 SAP

- [구글 개발자 블로그, 12월 14일](https://developers.googleblog.com/connecting-the-agentic-web-with-ard-and-ai-catalog/)의 [구매 업무 도식](https://storage.googleapis.com/gweb-developer-goog-blog-assets/images/agent-gateway-sourcing-scenario-6055b73c7b87191.original.png) → [computer-use-api-sap.png](computer-use-api-sap.png) 2782 × 944. 부족한 물품 6천 개에 대한 제안요청서 초안부터 사람의 승인과 등록 결과까지 담은 예시다. 검색과 권한 설정이 선행된 뒤의 실행 절차다. [SAP의 10월 27일 설명](https://architecture.learning.sap.com/news/2026/10/27/a2a-agent-gateway-interoperability)과 대조했다.
- 글에 있는 만화와 기술 계층 그림, 검색 경로 그림, 연구 설명 영상 링크도 확인했다. 사람의 승인을 보여 주는 업무 예시가 목적에 맞아 선택했다. 연구 영상은 재생 내용을 확인하지 못했다. ARD로 주문 취소 기능을 찾는 표는 이 기사에서 만든 가상 사례다.

## Vite와 개발 환경

- [개발팀의 11월 10일 권고](https://github.com/vitejs/vite/security/advisories/GHSA-p4f5-76q4-ffq7)와 [KISA 12월 1일 권고](https://www.boho.or.kr/kr/bbs/view.do?bbsId=B0000133&menuNo=205023&nttId=72334)의 영향 범위와 수정 버전을 대조했다. [Lupovis 12월 13일 분석](https://www.lupovis.io/blog/vite-sw-rpc-backdoor-claude-codex-antigravity)의 관측 내용과 [CSO Online 12월 14일 보도](https://www.csoonline.com/article/4260355/hackers-exploit-vite-flaw-to-steal-claude-code-codex-and-antigravity-credentials.html)를 확인했다. 공격 세부 자료나 보도용 사진 대신 날짜별 전개와 업데이트 판단에 쓰는 표를 구성했다.
- 날짜와 수정 버전은 기사의 텍스트로 제공한다. 실제 개발 서버, 계정 원본과 공격 실행 화면을 사용하지 않았다.

## 직접 구성한 실험과 확인 범위

제공 원고에 남은 표, 기본값, 문구와 산식으로 작성했다. 실제 실행 화면이나 원래 조작 코드는 제공되지 않았다. 아래 조작 범위와 예외 처리는 이번 구현에서 정한 것이다.

| 구성 | 동작과 검증 |
| --- | --- |
| 외부 조회부터 저장까지 | 판매자용 가상 실행 흐름이다. 담당자가 결정하는 지점을 별도로 표시했다. |
| 상품 조회 검증기 | D 배송비를 0원부터 6,000원까지 500원씩 바꾼다. 13개 값 모두에서 품절 제외와 최저가를 확인했다. 3,000원일 때 B와 D가 공동 최저가다. 방향키, Home, 터치로 확인했다. |
| 지침과 실측 비교 | 복사 성공과 실패 시 본문 선택을 확인했다. 시간은 0.1초 단위다. 전체 시간은 양수, 개입 시간은 0 이상 전체 시간 이하다. 서로 다른 쪽이 유리한 경우와 동률, 실패, 누락, 음수, 자릿수 오류, 초기화를 시험했다. 시험 입력을 실제 모델 측정치로 사용하지 않았다. |
| 비용 계산기 | 초기 개발비(0~10억 원)와 완료 건수(0~100만 건)는 정수로, 각 단가(0~100만 원)는 0.001원 단위로 입력한다. 5,555건과 5,556건, 비용 동률, 회수 불가, 개발비 0원, 상한과 오류, 기본값 복원을 확인했다. 단가 200.4원과 200.1원을 포함한 165개 조합의 누적 비용과 회수 건수를 별도 계산과 대조했다. |
| 뒤로 가기 | Edge에서 화면 폭 390px와 1280px로 기사 하단 링크를 눌러 목록에 갔다가 뒤로 돌아왔다. 배송비 4,000원일 때 상품 B가 31,000원으로 표시되고, 100건 기준 비용과 실측 시간 비교도 이동 전과 일치했다. 소수점 단가와 검증 실패 상태도 같은 방식으로 확인했다. |
| 화면과 미디어 | 로컬 HTTP에서 Edge로 데스크톱과 모바일 폭, 라이트와 다크 모드, 자바스크립트가 꺼진 화면과 인쇄용 표시를 점검했다. 그림 로딩과 비율, 두 동영상의 자동 재생과 반복 꺼짐, 키보드 재생과 시간 진행, 정지, 일부 장면과 모바일 비율을 확인했다. 영상 전체나 음성, 자막은 대조하지 않았다. 호스팅된 페이지에서의 재생은 미확인이다. |
