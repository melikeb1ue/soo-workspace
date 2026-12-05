# Claude 작업 규칙

## 작업 영역 자동 판단 (사용자가 구분해 말하지 않아도 된다)
요청 내용을 보고 Claude가 스스로 영역을 정한다. 애매할 때만 한 번 묻는다.
- 파고다, 파미스, UGC, 챌린지, 강사, 수강생, 사업부, 브랜드콘텐츠, IP바이블 → 파고다 업무: melikeb1ue/pagodaclass 를 세션에 붙여 작업하고, 드라이브는 pagoda 폴더, Notion은 WORKLOG
- 술디터, Drink Editor → soolditor/, 드라이브 side project > 02_술디터
- SWEC → swec/, 드라이브 side project > 03_SWEC
- 디마럽, D-LOVE, 디마이너스러브 → 드라이브 side project > 01_D-LOVE, Notion D-LOVE
- 드라이브·Notion 정리, Instinct, 일상, 커리어 → os/, 드라이브 private, Notion Life OS

- 이 저장소는 개인용이다. 파고다 회사 자료(매출, 강사, 수강생 정보, 내부 보고서 내용)는 넣지 않는다. 파고다 작업은 melikeb1ue/pagodaclass 를 세션에 붙여서 한다.
## Notion 연동 (사용자가 매번 요청하지 않아도 된다)
허브: 2026 OS https://www.notion.so/3db0a158b01f804dbe40eddb94cef0b4
- WORKLOG (파고다 업무): https://www.notion.so/3db0a158b01f80ff9e5cf91b2b873000
- Life OS (일상·커리어·자산·아카이브): https://www.notion.so/3fc0a158b01f819abe06c6d677bf38bf
- D-LOVE (모임 운영): https://www.notion.so/3db0a158b01f8073a7d8f33840c1447d
- 세컨브레인 DB: https://www.notion.so/b342bd5fe0f448589e0bd561325567fe

1. 읽기: 작업을 시작할 때 위 영역 판단에 맞는 Notion 허브를 먼저 검색해 관련 페이지(진행 상황, 이전 결정, 회의록)를 확인하고 그 내용을 바탕으로 작업한다. 무엇을 참고했는지 답변에 링크로 밝힌다.
2. 쓰기: 작업 결과물(계획, 보고서, 정리안)은 해당 허브 아래 새 페이지로 저장하고 링크를 알려준다.
3. 기존 페이지 수정·삭제·이동은 사용자가 요청할 때만 한다. 업무일지(일자별 페이지)는 건드리지 않는다.
4. Notion에는 파일을 올리지 않고 드라이브 링크만 붙인다.

## 기타
- 작업 대상 프로젝트의 폴더(os/, soolditor/, swec/) 안에서만 파일을 만든다.
- 사용자 개인정보나 타인 실명은 문서에 쓰지 않는다.
- 브라우저 조작이 필요한 일(드라이브 기존 파일 이동·삭제 등)은 Instinct 지시문으로 만들어 os/instinct/ 와 구글 드라이브 side project > 05_AI 도구 에 저장한다. 메시지는 한 번에 하나씩 보낼 수 있게 짧게 나눈다.
