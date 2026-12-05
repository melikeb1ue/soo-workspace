/**
 * SWEC 상세페이지 신청폼 -> 구글 시트 저장용 Apps Script
 * 대상 시트: [SWEC] 2026 크리스마스 파티 신청 (웹 상세페이지)
 * 시트 메뉴 > 확장 프로그램 > Apps Script 에 붙여넣고 웹 앱으로 배포합니다.
 */
const SHEET_ID = '1IerL3oIEB5Mul_UAxo6pKOSxVIOcQRrwzYDPZNqkVmw';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
    const clean = v => String(v || '').replace(/^[=+\-@]/, "'$&").slice(0, 100); // 수식 주입 방지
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
