const bot = new LineBotSdk.client("gsIZbgjTMB1hHfG2pPFCdlzORalZV6iGHsPIVyveXoBECSHbgyK+lWolbmSWBuWP2UQl+1r7bBfkI5CkhTkTmk7IH+/pENyn/DNu2tzSHRx0eld0YrI89NH9RHEcQK6fMhhIYXrRzalNywcNCTSk+AdB04t89/1O/w1cDnyilFU=");
//RXS2T7P1fF7ZLeuFSuuyaCdQawd+dqAg0iNyrQPhgkN4QTE3PnsD8KG1oJRTtai/2UQl+1r7bBfkI5CkhTkTmk7IH+/pENyn/DNu2tzSHRzdyoFPDikMjS/fm+WTGJnZRDVzY9p9plOHu983QdoyjAdB04t89/1O/w1cDnyilFU=
function doPost(e) { bot.call(e, callback) };
function callback(e) {
  // 中原バスケのサイトURL直指定。。。
  let response = UrlFetchApp.fetch("https://circle-book.com/s/2456BE2DaEsE61UIYDyC4Gvl/attendances");
  let text = response.getContentText();
  //console.log(text);  Get:https://circle-book.com/s/2456BE2DaEsE61UIYDyC4Gvl/attendances と同じレスポンスが来る。Postmanで確認・調整した。

  // スクレイピング範囲を指定
  const schedule_day = Parser.data(text).from('<td class=\'day fixed\'>').to('<!-- ▲日程の行 表示▲ -->').iterate();
  console.log(schedule_day);
  

  // ★★★　怒涛の加工処理開始～ ★★★　　全体的にリファクタすること　　★★★
  let replaced_array = [];
  for (value of schedule_day) {
    let idnex = schedule_day.indexOf(value);
    replaced_array[idnex] = value.replace('<a href="/schedules/2456BE2DaEsE61UIYDyC4Gvl/', '');
  }
  //console.log(replaced_array)

  let re_replaced_array = [];
  for (re_value of replaced_array) {
    let re_idnex = replaced_array.indexOf(re_value);
    re_replaced_array[re_idnex] = re_value.replace('"><div class=\'schedule_day_link\'>\n', ',');
  }

  let re2_replaced_array = [];
  for (re2_value of re_replaced_array) {
    let re2_idnex = re_replaced_array.indexOf(re2_value);
    re2_replaced_array[re2_idnex] = re2_value.replace('\n<br>\n', ',');
  }

  let re3_replaced_array = [];
  for (re3_value of re2_replaced_array) {
    let re3_idnex = re2_replaced_array.indexOf(re3_value);
    re3_replaced_array[re3_idnex] = re3_value.replace(/\n<\/div>\n<div class='recruitment_numbers_wrap'>\n(\d{2})\n<span class='small_font'>\n／\d{2}名\n<\/span>\n<\/div>\n<\/a><\/td>\n<td class='status'>\n<span class='set mark_[a-zA-Z]+'>/, ',');
  }
  let re4_replaced_array = [];
  for (re4_value of re3_replaced_array) {
    let re4_idnex = re3_replaced_array.indexOf(re4_value);
    re4_replaced_array[re4_idnex] = re4_value.replace('</span>\n</td>\n', ',');
  }

  let re5_replaced_array = [];
  for (re5_value of re4_replaced_array) {
    let re5_idnex = re4_replaced_array.indexOf(re5_value);
    re5_replaced_array[re5_idnex] = re5_value.replace('\n-', '~');
  }
  //console.log(re5_replaced_array)
  // ★★★　怒涛の加工処理終了～ ★★★　


  //スプレッドシート接続処理・・・本来はいらない
  const testSpreadSheet = SpreadsheetApp.openById("12YaG7hM0fWBLpZ_PUvkrP1U_O1WVmTzLzfOmMof-m9U");
  const ss = SpreadsheetApp.setActiveSpreadsheet(testSpreadSheet);
  //console.log(SpreadsheetApp.getActiveSpreadsheet().getName());
  const sheet = testSpreadSheet.getSheetByName('バスケスケジュール');

  let newArray = re5_replaced_array.map(item => [item.trim()]);
  // console.log(newArray);
  var range = sheet.getRange(1, 1, newArray.length, newArray[0].length);
  // 配列の各要素を文字列に変換し、","で連結する
  var formattedData = newArray.map(row => row.map(cell => cell.toString()).join(','));
  let new_formattedData = formattedData.map(item => [item.trim()]);
  // console.log(new_formattedData);
  // DB書き込み
  range.setValues(new_formattedData);

  // 後続処理用
  var send_formattedData = newArray.map(row => row.map(cell => cell.toString().replace(/^\d{5},/, '')).join(','));
  var send_scheduleData = send_formattedData.map(item => item.trim());
  console.log(send_scheduleData);
  console.log("aaa");
  pushMessage(send_scheduleData);
 
  //　LINEBotのやり取り処理　・・・　今はてきとうで動きをみただけ
  //if (bot.bool(e, "message", "text", "スケジュール")) {
 if (bot.bool(e, "message", "text") && e.message.text.includes("スケジュール")) {
    bot.replyMessage(e, [bot.textMessage("こちらが中原バスケのスケジュールになります"), bot.textMessage("https://circle-book.com/s/2456BE2DaEsE61UIYDyC4Gvl/attendances")]);
  } else if (bot.bool(e, "message", "text") && e.message.text.includes("予約")) {
    bot.replyMessage(e, [bot.textMessage("予約サイトです。ログインしてください。"),
    bot.textMessage("https://miyamiya-basketball-site.on.drv.tw/WebSite/login.html")]);
  } else {
    bot.replyMessage(e, [bot.textMessage("こんにちは！コアラだよー！以下のように返信してください('◇')ゞ"),
    bot.textMessage("「中原バスケのスケジュール教えて！」"),
    bot.textMessage("「予約したい！」")]);
  }
};