function pushMessage(schedule) {
  var channelAccessToken = 'gsIZbgjTMB1hHfG2pPFCdlzORalZV6iGHsPIVyveXoBECSHbgyK+lWolbmSWBuWP2UQl+1r7bBfkI5CkhTkTmk7IH+/pENyn/DNu2tzSHRx0eld0YrI89NH9RHEcQK6fMhhIYXrRzalNywcNCTSk+AdB04t89/1O/w1cDnyilFU='; // LINE Developerコンソールから取得したチャネルアクセストークン  

  for (var i = 0; i < schedule.length; i++) {
    var row = schedule[i];
    console.log(row);
    if (!row.includes('10月25日(土)')) {
      continue;
    }
    if (row.includes('10月25日(土)') && !row.includes('満員御礼')) {
      //return;

     //var result =  schedulePost();
     //var result = getAuthToken();
     //var result =  ScheduleGet();
     //console.log(result);

      //　冒頭メッセージ付与
      //schedule.unshift("3月30日(土)の空き枠出たよ。いつもありがとう。さっさん。");
      var message = "スケジュールが更新されたよ！※不要な方はミュートにしてください。"
      var message_URL = "https://circle-book.com/s/2456BE2DaEsE61UIYDyC4Gvl/attendances"


      //Line通知がぼこぼこでないようにを通知一つにする
      var combinedMessage = schedule.join("\n");

      // 送信メッセージ作成
      var message = {
        to: 'Uda3d8f4892d9392b9d028b785ccbffe1',
        messages: [
          {
            type: 'text',
            text: message + message_URL
          }
        ]
      };
      var url = 'https://api.line.me/v2/bot/message/broadcast';
      //var url = 'https://api.line.me/v2/bot/message/push';
      var headers = {
        'Authorization': 'Bearer ' + channelAccessToken,
        'Content-Type': 'application/json'
      };
      var options = {
        'method': 'post',
        'headers': headers,
        'payload': JSON.stringify(message)
      };

      var response = UrlFetchApp.fetch(url, options);
      Logger.log(response.getContentText());
      return;
    }
  }
  
}
