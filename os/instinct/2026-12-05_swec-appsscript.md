# Instinct 지시문: SWEC 크리스마스 신청폼 시트에 Apps Script 연결

메시지 1부터 하나씩 보내고, 보고를 받은 뒤 다음 메시지를 보낸다.

---

## 메시지 1
아래 구글 시트를 열어줘.
https://docs.google.com/spreadsheets/d/1IerL3oIEB5Mul_UAxo6pKOSxVIOcQRrwzYDPZNqkVmw/edit
상단 메뉴 확장 프로그램 > Apps Script 를 눌러서 새 탭에 스크립트 편집기가 열리면, 열렸다고만 보고해줘.

---

## 메시지 2
스크립트 편집기의 Code.gs 내용을 전부 지우고 아래 코드를 그대로 붙여넣어줘.
그 다음 왼쪽 위 프로젝트 이름(제목 없는 프로젝트)을 SWEC 신청폼 으로 바꾸고 저장(Ctrl+S 또는 디스크 아이콘)해줘.
저장 후 빨간 오류 표시가 있는지 보고해줘.

```
const SHEET_ID = '1IerL3oIEB5Mul_UAxo6pKOSxVIOcQRrwzYDPZNqkVmw';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
    const clean = v => String(v || '').replace(/^[=+\-@]/, "'$&").slice(0, 100);
    sheet.appendRow([
      Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd HH:mm:ss'),
      clean(d.name),
      clean(d.phone),
      clean(d.instagram),
      clean(d.referrer),
      clean(d.source || d.event)
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
```

---

## 메시지 3
오른쪽 위 파란 배포 버튼 > 새 배포 를 눌러줘.
유형 선택 옆 톱니바퀴 > 웹 앱 을 고르고 아래처럼 설정해줘.
- 설명: 크리스마스 신청폼
- 다음 사용자 인증 정보로 실행: 나
- 액세스 권한이 있는 사용자: 모든 사용자
배포 버튼을 누르고, 다음에 뜨는 화면을 보고해줘.

---

## 메시지 4
액세스 승인 창이 뜨면 액세스 승인 > 내 구글 계정 선택 을 눌러줘.
Google에서 확인하지 않은 앱 경고가 나오면 고급 > SWEC 신청폼(으)로 이동(안전하지 않음) > 허용 을 눌러줘.
(내가 만든 스크립트라서 나오는 경고야. 다른 프로젝트 이름이 보이면 멈추고 보고해줘.)
완료되면 다음 화면을 보고해줘.

---

## 메시지 5
배포 완료 화면의 웹 앱 URL(https://script.google.com/macros/s/ 로 시작하고 /exec 로 끝남)을 복사해서 그대로 보고해줘.
아무것도 더 누르지 말고 완료 버튼만 눌러줘.

---

## 완료 후
보고받은 웹 앱 URL을 Claude에게 붙여넣는다. Claude가 index.html의 EVENT.scriptUrl에 넣고 테스트 신청 1건으로 시트 저장을 확인한 뒤 테스트 행을 지운다.
