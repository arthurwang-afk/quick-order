/**
 * 小木屋鬆餅 · 團購點餐 —— Google Apps Script 後端
 * 用途：接收點餐頁面送出的訂單，寫入 Google 試算表。
 *
 * 部署步驟見 README.md。
 */

// 你的試算表 ID（就是網址中 /d/ 後面那一長串）
var SHEET_ID = '18wiLpIWv0wmuNoE4MedEIKj-vV39EzvbS8M9GlccPEc';

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];

    // 若試算表是空的，先寫入標題列
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['時間', '姓名', '訂購明細', '總金額', '備註']);
    }

    var items = data.items || [];
    var detail = items.map(function (it) {
      return it.name + '×' + it.qty;
    }).join('、');

    sheet.appendRow([
      new Date(),
      data.name || '',
      detail,
      Number(data.total) || 0,
      data.note || ''
    ]);

    return jsonOut({ ok: true });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}

// 方便用瀏覽器測試部署是否成功
function doGet() {
  return jsonOut({ ok: true, msg: 'quick-order endpoint is alive' });
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
