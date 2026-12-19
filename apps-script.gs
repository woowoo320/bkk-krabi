// 여행 사이트 공유 저장소. 구글 시트 > 확장 프로그램 > Apps Script에 이 내용을 통째로 붙여 넣고
// 배포 > 새 배포 > 웹 앱 (실행: 나, 액세스: 모든 사용자)로 배포한 뒤 나온 주소를 사이트에 넣으세요.
function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName("data") || ss.insertSheet("data");
}
function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function doGet() {
  const rows = sheet_().getDataRange().getValues(), data = {};
  rows.forEach(r => {
    if (!r[0] || !r[1]) return;
    try { (data[r[0]] = data[r[0]] || {})[r[1]] = JSON.parse(r[2]); } catch (e) {}
  });
  return out_({ ok: true, data });
}
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const b = JSON.parse(e.postData.contents);
    const col = String(b.col || ""), id = String(b.id || "");
    if (!/^[a-z]{1,20}$/.test(col) || !/^[\w-]{1,60}$/.test(id)) return out_({ ok: false, error: "bad id" });
    const json = b.data === null ? null : JSON.stringify(b.data);
    if (json && json.length > 5000) return out_({ ok: false, error: "too big" });
    const sh = sheet_(), rows = sh.getDataRange().getValues();
    let at = -1;
    for (let i = 0; i < rows.length; i++) if (rows[i][0] === col && rows[i][1] === id) { at = i + 1; break; }
    if (json === null) { if (at > 0) sh.deleteRow(at); }
    else if (at > 0) sh.getRange(at, 3, 1, 2).setValues([[json, new Date()]]);
    else sh.appendRow([col, id, json, new Date()]);
    return out_({ ok: true });
  } finally { lock.releaseLock(); }
}
