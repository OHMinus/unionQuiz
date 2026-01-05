// GAS環境では require が使えないため、logic.js の内容を含めるか、ライブラリとして追加する必要があります。
// 実際の運用では、このファイルをApps Scriptエディタにコピペし、logic.js の中身もコピペして使用します。
// ここでは、logic.js の関数が存在するものとして記述します。

/**
 * Web APIのエントリーポイント
 * GETリクエストを受け取り、JSONを返す
 */
function doGet(e) {
  const data = getQuizData();
  const scores = calculateUniversityScores(data);

  return ContentService.createTextOutput(JSON.stringify(scores))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * スプレッドシートまたはフォームからデータを取得する関数
 * (実環境に合わせて実装が必要)
 */
function getQuizData() {
  // フォームの回答が保存されているシートを取得する想定
  // 1列目: タイムスタンプ, 2列目: 大学名, 3列目以降: 回答 と仮定

  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    const rows = sheet.getDataRange().getValues();

    // ヘッダー行を除く
    const dataRows = rows.slice(1);

    const formattedData = dataRows.map(row => {
      // row[0] is Timestamp
      const university = row[1];
      const answers = row.slice(2); // 3列目以降が回答

      return {
        university: university,
        answers: answers
      };
    });

    return formattedData;

  } catch (e) {
    // ローカルテスト等でSpreadsheetAppがない場合はダミーデータを返す（オプション）
    // console.log("SpreadsheetApp not found, returning empty array or mock.");
    return [];
  }
}

// ----------------------------------------------------------------
// 以下、backend/logic.js の内容をGASエディタにコピーしてください
// ----------------------------------------------------------------

// (logic.js の中身がここに入ると想定)
