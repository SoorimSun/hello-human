# 일반뉴스 65호 미디어 출처

기사 [AWS, 에이전트의 도구 호출을 검사하는 ‘Greenlight’ 공개](../../news/2026-12-02-agent-execution-control.html). 2026년 12월 2일 확인.

Amazon 이미지 두 장은 원본 비율과 내용을 그대로 실었다. 확인한 공식 발표에는 각 이미지의 별도 재사용 라이선스가 표시되어 있지 않았다. Chrome에서 로컬 기사를 열어 1500픽셀 다크 모드와 390픽셀 라이트 모드에서 두 JPEG가 본문 너비 안에서 원본 비율로 표시되는지 확인했다.

| 본문 위치 | 확인한 자료와 채택 판단 |
| --- | --- |
| Amazon Ergo | [Amazon Frontier Model Research의 체스 시연](https://www.aboutamazon.com/amazon-ergo#ergo2-demo-1)에서 시연에 쓰인 정지 화면을 가져왔다. [로컬 JPEG](amazon-ergo-chess.jpg), 1280 × 800. 원문 HTML에 `index.html: the chess game Ergo built`라는 대체 텍스트와 함께 내장된 JPEG를 그대로 추출했다. 2026-12-01 발표, 12-02 확인. 공급사가 고른 실행 예시이며 별도 재현은 하지 않았다. |
| Trainium3SR | [Amazon 반도체 발표](https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip)의 ‘Trainium 3SR’ 캡션에 연결된 [원본 JPEG](https://assets.aboutamazon.com/af/f5/3c065e9f4eef904c69a4c84010eb/chips-9.jpeg)를 [로컬 파일](amazon-trainium3sr.jpg)로 수록했다. 2000 × 1125. 2026-12-01 발표, 12-02 확인. 시스템 랙의 외형을 보여 주는 이미지 아래에 입력·출력 처리의 역할을 설명하는 자체 도식을 두었다. |
| Greenlight | [AWS 제품 페이지](https://aws.amazon.com/greenlight/)의 세 공식 이미지 중 두 번째 ‘Decide what your agent should do’를 수록했다. [AWS 원본 PNG](https://d1.awsstatic.com/onedam/marketing-channels/website/public/shared/images/26-IDP-NON-AWSGreenlight-Web-NA-Image-HowItWorks2-en-US-1200x900-FINAL.f5e96567369195b6351e26b547a49427a07841ad.png) · [로컬 PNG](aws-greenlight-policy-preview.png), 1200 × 900, 가공 없음. 2026-12-02 확인. 이미지 자체의 공개일과 별도 재사용 라이선스는 미확인. 과거 두 세션의 권한 부여 호출이 제안된 정책에서 차단될 것임을 보여 주는 AWS 예시다. 실행 시 집행은 [공식 승인·배포 절차](https://docs.aws.amazon.com/greenlight/latest/userguide/getting-started.html)로 확인했고 환불 비교표는 모임의 가상 예시로 구분했다. |
| Bedrock Gateway | [Gateway 발표](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-bedrock-gateway-smart-routing-gated-preview/)와 [Smart Routing 제품 설명](https://aws.amazon.com/bedrock/smart-routing/)을 확인했다. 공식 발표 화면 대신 최상위 모델 고정 대비 추론 비용을 100과 50~60으로 비교한 도식을 자체 제작했다. 빗금은 추정 구간의 두 끝을 나타내며 통계적 신뢰구간이 아니다. |
| Gray Swan | [공식 평가 차트](https://grayswan.ai/hazards/reward-hacking)와 [배포용 키트](https://grayswan.ai/hazards/press/kits/reward-hacking.zip)의 그림·수치표·이용 조건을 확인했다. Gray Swan, Frontier Hazard Tracker, Reward Hacking Benchmark. 2026-11-27 기준. 키트 안의 `charts/reward-hacking-rate.png`를 [원본 PNG](gray-swan-reward-hacking-rate.png)로 수록했다. 2080 × 1460픽셀, 자르기·주석·색 변경 없음. 제공자 표기와 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)을 캡션에 실었다. 20개 모델의 점 추정치와 95% 구간을 함께 볼 수 있다. |
| Docker Sandboxes | [Docker 공지](https://docs.docker.com/security/security-announcements/#docker-sandboxes-0550-security-update-cve-2026-136998)와 [릴리스 노트](https://docs.docker.com/ai/sandboxes/release-notes/#0550)의 문서·버전 목록을 확인했다. 적용 대상과 업데이트로 바뀐 동작이 핵심이어서 버전 비교표로 재구성했다. |
| 모임의 실험 | 역할 분담과 A/B 호출 흐름, 환불 판정 화면은 제공 원고의 입력·조건·기본값을 바탕으로 자체 제작했다. 브라우저 안에서 계산만 하며 실제 서비스 화면이나 성능 측정 결과는 아니다. |
| 환불 기능 개발 과정(SDLC) | [기사의 개발 주기 도식](../../news/2026-12-02-agent-execution-control.html#sdlc)은 모임이 설계한 환불 사례로 직접 그렸다. 요구사항에서 운영까지의 역할을 표시하고, 3만 원 첫 요청과 같은 번호 재전송을 기존 시뮬레이터로 비교할 수 있게 했다. 잔액은 가상 입력으로 계산한 값이다. |

개발 과정도와 시뮬레이터는 로컬 Chrome의 1440·390·320픽셀 화면에서 확인했다. 3만 원 첫 요청은 허용됐고, 재전송은 잔액 검사를 통과한 뒤 중복 규칙에 걸렸다. 두 경우 모두 예상 처리 후 잔액은 6만 원이었다. 자바스크립트를 꺼도 단계별 도식과 기본 주문 예시를 읽을 수 있다.

원본 PNG SHA-256 `df1d57eddad4ddd16584560c262c7b2ca1ef2e2704d3576c3d95cd54b7288bf9`. 수치·실험 가정의 상세 근거는 [조사 기록](../../research/2026-12-02-agent-execution-control.md)에 정리했다.

Chrome의 1440·390·320픽셀 화면에서 기사와 원본 그래프를 열었다. PNG의 실제 크기와 HTML의 크기가 일치했고, 좁은 화면에서는 그림 아래의 표를 터치해 원고에 선별한 일곱 모델의 수치와 95% 구간을 읽을 수 있었다. 데스크톱에서 같은 표를 키보드로 열어 확인했다.
