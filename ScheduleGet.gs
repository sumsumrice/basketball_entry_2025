function ScheduleGet() {
  const url = "https://circle-book.com/s/2456BE2DaEsE61UIYDyC4Gvl/attendances/new";
  const options = {
    method: "get",
    headers: {
      'User-Agent': 'PostmanRuntime/7.36.3',
      'Accept': '*/*',
      'Accept-Encoding': 'gzip, deflate, br',
      'Connection': 'keep-alive',
      'Accept-Language': 'ja,en-US;q=0.9,en;q=0.8',
      'Cache-Control': 'max-age=0',
      'Content-Type': 'application/x-www-form-urlencoded',
      'Origin': 'https://circle-book.com',
    }
  };
  const response = UrlFetchApp.fetch(url, options);
  

  // すべてのヘッダーを取得
 const allHeaders = response.getAllHeaders();
  const headers = response.getHeaders();

  // 各値を返す
  return {
    allHeaders: allHeaders,
    headers: headers
  };
}
