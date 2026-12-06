# 일반뉴스 69호 시각 자료

확인일은 2026년 12월 6일이다. 본문 위치는 [일반뉴스 69호](../../news/2026-12-06-trust-engineering.html)를 기준으로 한다.

## FantasticML 그림 5

- 로컬 파일은 [2026-12-06-fantasticml-evaluation.png](2026-12-06-fantasticml-evaluation.png)다. Bohan Lyu 외 연구진의 12월 2일자 논문 v1에 실린 과제·검증 환경 그림을 원래 크기 1250 × 532픽셀로 보존했다. 크롭·번역·색상 변경 없이 반응형으로 표시한다. 왼쪽은 에이전트가 받은 과제, 오른쪽은 제출 파일과 검증 컨테이너다. [논문 그림 5 원본](https://arxiv.org/html/2612.03329v1/workflow_eval.png) · [원문 그림 설명](https://arxiv.org/html/2612.03329v1#S1.F5)
- 논문 페이지의 라이선스 링크를 확인했고 본문 캡션에 저자·자료·원본·라이선스를 표기했다. BAIR 블로그의 과제 구축 과정 그림도 검토했다. 기사에서는 독립 채점에 초점을 맞춰 논문 그림 5를 사용했다. [FantasticML 논문](https://arxiv.org/abs/2612.03329) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Berkeley AI Research의 FantasticML 해설](https://bair.berkeley.edu/blog/2026/12/05/fantasticml/)

## 자료별 편집 범위

| 본문 위치 | 자료 선택과 가공 |
| --- | --- |
| 암호체계 | 공동 성명·NIST 공지와 Cloudflare 일정표에서 발표일·향후 목표를 뽑아 한국어 표로 정리했다. 비공개 발견의 구현이나 성능을 그린 자료는 사용하지 않았다. [OpenAI·Anthropic 공동 성명](https://openai.com/index/joint-statement-recent-advances-cryptography/) · [Cloudflare의 전환 일정](https://blog.cloudflare.com/project-quantum-leap/) · [NIST의 세 가지 양자내성암호 표준](https://csrc.nist.gov/News/2024/postquantum-cryptography-fips-approved/) |
| Pipedream | 양사 상태 공지의 시간·서비스 관계를 바탕으로 표와 3단계 설명도를 작성했다. 실제 트래픽 캡처가 아니다. 공급자 파비콘과 Pipedream 상태 페이지의 전체 서비스 목록은 피해 근거에서 제외했다. [Pipedream 사고 조사 경과](https://status.pipedream.com/incidents/b0z0nrj3gdk9) · [Perplexity Computer 커넥터 공지](https://status.perplexity.com/incidents/01M915PACNW98P5015NZ4NTQHE) · [Perplexity의 Slack 연동 공지](https://status.perplexity.com/incidents/01M910J9KVFNZVQ1SESSS2VFZF) |
| HarnessTax | 논문 초록·실험 표에서 두 비교를 골라 각각의 기준값을 100으로 두고 막대로 다시 그렸다. 그래프 사이의 절대 비용 비교는 불가능하다. [HarnessTax 논문](https://arxiv.org/abs/2612.05657) · [HarnessTax 실험 설계와 원자료 표](https://arxiv.org/html/2612.05657v1) |
| Freehand | 연구 페이지의 하네스 구성 비교와 금융 문서 실행 기록을 검토했다. 긴 문서와 선별한 줄을 읽은 예를 본문에 쓰고 전체 다중 벤치마크 차트는 연구진 페이지로 연결했다. [Freehand 연구팀의 비교 결과](https://microsoft.github.io/FreeHand/) |
| 모임 실험 | 첨부에 텍스트로 남은 조사 방식, JSON, 5개 서비스의 검토 건수, 시뮬레이터 입력 6개와 기본값을 HTML로 재구성했다. 실험 도식과 관측 표는 가상 예시, 계산기는 사람의 첫해 작업시간 모형이다. |

원고에 슬라이더 범위는 없었다. 프로젝트 1~40개, 연 1~12회, 기존 조사 0.5~24시간, 검토 0~24시간, 초기 구축 0~160시간, 주기 유지보수 0~40시간으로 설정했다. 유지보수·건당 소요시간은 0.5시간 단위로 조정한다. 결과에는 두 방식의 차이와 증가·감소 방향을 함께 표시한다.

## 로컬 화면 확인

Chrome에서 논문 그림의 로딩과 고유 크기, 모바일 본문 비율, 크게 여는 로컬 링크를 확인했다. 320·390·768·1366픽셀 너비에서 접힌 표를 펼쳐도 가로 스크롤이 생기지 않았다. 계산기는 기본값, 최소·최대, 두 방식의 시간이 같아지는 경우와 자동화가 더 오래 걸리는 경우를 대조했다. 키보드와 터치로 가정을 바꿀 수 있고 자바스크립트가 꺼지면 기본 가정과 결과를 읽을 수 있다.
