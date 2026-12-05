# SWEC 2026 크리스마스 파티 상세페이지

- index.html: 모바일 상세페이지 (단일 파일)
- apps-script.gs: 신청폼 -> 구글 시트 저장 스크립트
- 응답 시트: 드라이브 SWEC 폴더 > [SWEC] 2026 크리스마스 파티 신청 (웹 상세페이지)

## 1. 모임마다 바꿀 곳
index.html 하단 EVENT 설정 블록: date, scriptUrl, eventName, bank, holder, kakaoUrl
본문 문구(날짜·장소·메뉴)는 HTML에서 직접 수정

## 2. 시트 연결 (최초 1회, 약 3분)
1. 응답 시트 열기 > 확장 프로그램 > Apps Script
2. apps-script.gs 내용 전체 붙여넣기 > 저장
3. 배포 > 새 배포 > 유형: 웹 앱
   - 다음 사용자로 실행: 나
   - 액세스 권한: 모든 사용자
4. 권한 승인 후 나오는 웹 앱 URL(…/exec)을 EVENT.scriptUrl 에 붙여넣기

## 3. Cloudflare Pages 배포
1. dash.cloudflare.com > Workers & Pages > Create > Pages > Upload assets
2. 프로젝트 이름 입력(예: swec-christmas) > 이 폴더의 index.html 업로드 > Deploy
3. 주소: https://<프로젝트이름>.pages.dev
