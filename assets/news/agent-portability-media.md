# 일반뉴스 63호 시각 자료

2026년 11월 30일에 원본 링크와 로컬 이미지 세 장을 확인했다. 공개 당시의 제품 예시에는 제작 주체와 시점을 붙였다.

## OpenCode 자동화 목록

[로컬 PNG](opencode-automations-243.png)는 OpenCode 기여자 neriousy가 PR #66393에 첨부한 데스크톱 화면이다. 왼쪽의 자동화 목록에서 평일 오전 9시의 ‘Morning release brief’를 고르면, 오른쪽에 지시를 받을 ‘Release notes’ 세션, 작업 폴더, 자동화를 만든 ‘Release planning’ 세션과 일시 정지 버튼이 보인다. PNG는 1440 × 900픽셀, 72,938바이트다. [화면을 제안한 PR](https://github.com/anomalyco/opencode/pull/66393) · [첨부 원본](https://github.com/user-attachments/assets/375050da-3957-4cf4-88df-1cdf09fa36cd)

PR #66899에서 실험 설정을 없애고 목록 표시를 정리했다. 이때 이미지의 ‘Runs on’ 서버 주소 행이 빠졌다. 기사의 이미지는 배포 전 개발 예시로 표시하고, 최종 기능 설명은 v2.4.3 릴리스에 맞춘다. [후속 변경](https://github.com/anomalyco/opencode/pull/66899) · [릴리스 설명](https://github.com/anomalyco/opencode/releases/tag/v2.4.3)

본문의 두 칸 비교는 같은 ‘아침 릴리스 요약’ 예약을 일시정지하는 예시다. 2.4.0의 프로젝트 대화에서 명령으로 관리하는 과정과 2.4.3의 데스크톱 화면에서 관리하는 과정을 릴리스 자료로 재구성했다. [2.4.0 명령 안내](https://github.com/anomalyco/opencode/blob/v2.4.0/packages/core/src/plugin/command/automation.txt) · [2.4.3 릴리스](https://github.com/anomalyco/opencode/releases/tag/v2.4.3)

## OpenAI Agent Builder 내보내기

[로컬 PNG](agent-builder-sdk-export.png)는 OpenAI의 Agent Builder 이전 문서 ‘Export your workflow’에 실린 예시다. ‘Get code’ 대화 상자에서 Agents SDK 탭과 TypeScript가 선택돼 있고 Python 선택지, 복사 버튼도 보인다. PNG는 1722 × 810픽셀, 203,056바이트다. 이 화면이 보여 주는 작업은 코드 복사까지다. 그 뒤 분기와 도구, 권한과 기대 결과를 다시 확인하는 절차는 가이드 본문을 토대로 설명한다. [OpenAI 이전 가이드](https://developers.openai.com/api/docs/guides/agent-builder/migrate-from-agent-builder) · [원본 PNG](https://developers.openai.com/images/platform/guides/agent-builder/agents-sdk-export.png)

## Stripe Link 지출 승인

[로컬 JPEG](stripe-link-spend-request.jpg)는 Stripe가 4월 29일 공개한 Link 모바일 화면이다. ShoppingBot이 Powdur의 스킨케어 제품을 사려고 10달러를 요청한다. 이용자는 판매처, 결제 수단과 10분의 유효 시간을 확인한 뒤 승인하거나 거절한다. 원본을 가공 없이 저장했다. JPEG 파일은 1616 × 1616픽셀, 71,505바이트다. 블랙프라이데이 거래 사례와 별개인 제품 예시이며, 현재 Link는 예산을 사전 승인하는 방식도 제공한다. [Stripe 제품 발표](https://stripe.com/blog/giving-agents-the-ability-to-pay) · [원본 JPEG](https://images.stripeassets.com/fzn2n1nzq965/5EweExhDQ2XnXmoaAcQHxN/96934c4364e7fa43cae704bc358ab5fc/Blog-inline-spend-request-mobile.jpg?q=80&w=1616) · [현재 Link 제품 설명](https://link.com/agents)

## 지수 그래프와 실험 예시

- **블랙프라이데이 결제 그래프**는 Stripe 수석 이코노미스트가 관찰한 증가율을 한국어로 재구성했다. 11월 20일의 결제금액과 구매 건수를 각각 100으로 놓으면 11월 27일은 195와 171이다. 지수와 실제 결제금액·건수를 구분하며, 첫 구매 고객의 구성 비율은 별도 분모를 쓴다. 저자의 게시글은 공개 미러에서 전문과 첨부 차트를 확인했다. [11월 28일 게시물](https://x.com/ernietedeschi/status/2126761033972727947) · [기사 전문과 원본 차트](https://nitter.cf/ernietedeschi/article/2126761033972727947)
- **이전 경로와 업무 자산 구조**는 첨부 원고의 내용을 바탕으로 만든 설명이다. Agent Builder에서 두 환경으로 옮기는 경로는 공식 가이드가 근거다. 업무 정책, 공통 도구 명세, 검증 입력과 실행기별 연결 코드를 나누는 구성은 모임 제안이다. [공식 이전 경로](https://developers.openai.com/api/docs/guides/agent-builder/migrate-from-agent-builder)
- **상품 비교 실험과 작업시간 계산**은 가상 상품 50개와 비교 요청 20건을 준비해 두 환경에 넣는 제안이다. 다시 만드는 데 30시간, 작업량의 80% 재사용과 연결 작업 4시간을 적용하면 10시간이라는 기본값은 첨부 원고에서 가져왔다. 차이인 20시간과 66.7%는 가정에 따른 산술 결과다. 에이전트를 연결해 실행하거나 도입 효과를 실측한 기록은 없다. [계산식과 이전 호 실험 비교](../../research/2026-11-30-agent-portability.md)
