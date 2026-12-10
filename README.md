# 湯旅 YU ATLAS — Taiwan Hot Spring Guide

為日本、韓國與國際旅客設計的台灣溫泉地圖，支援繁體中文、英文、日文、韓文。

GitHub Pages 網址：<https://stevemarauder.github.io/hotspring_in_Taiwan/>

## 功能

- 新增[高雄地景與特色景點](https://stevemarauder.github.io/hotspring_in_Taiwan/zh-TW/kaohsiung/)分頁：8 個景點實景、四語旅行筆記、分類與交通篩選、中文地名複製、Google Maps 及官方來源。
- 19 個溫泉區與 12 家飯店／浴場；互動地圖、區域示意圖、清單與條件篩選。
- 每張卡片都有對應設施的官網實景照片，點選可查看大圖、照片來源及原圖。
- 地點搜尋支援四語名稱；可依地區、體驗及已知成人入場預算篩選。
- 三組有理由的編輯行程選單、泡湯指南、價格條件與來源說明。
- 四語網址、語系記憶及僅儲存在目前瀏覽器的收藏。
- 手機與桌面版面、圖片載入失敗提示及鍵盤可操作詳情視窗。

## 開發與檢查

Node.js 18+；沒有 npm 安裝依賴。

```sh
npm start
npm run check
npm run check:photos
npm run check:kaohsiung-photos
npm run build
node scripts/check-pages.mjs
```

一般本機預覽：<http://127.0.0.1:4173/zh-TW/>。

要模擬 GitHub Pages 的子目錄路徑：

```sh
node server.mjs --pages
```

開啟 <http://127.0.0.1:4173/hotspring_in_Taiwan/zh-TW/>。

## GitHub Pages 發布

`npm run build` 產生 `docs/`。Pages 設定為從 `main` 分支的 `/docs` 發布；每次修改原始碼後，重新產生 `docs/`，一起 commit 並 push。

建置工具處理專案子目錄、四語入口、canonical、hreflang、sitemap 與 `.nojekyll`，不需要伺服器或付費 API。

單檔預覽可由 `npm run preview:bundle` 產生 `preview.html`。示意圖與介面可離線操作，官網照片仍需要網路。

## 結構

- `dist/`：可維護的網站原始碼與本地資產。
- `dist/data.js`：區域、設施、公開價格方案及來源。
- `dist/photos.js`：12 張官網照片、圖像類型、來源與權利人。
- `dist/i18n.js`：四語介面與指南內容。
- `dist/app.js`：互動與支援部署子目錄的語系路徑。
- `dist/kaohsiung*`：高雄分頁、8 個景點資料、四語內容、外部照片及互動；四語路徑為 `/{locale}/kaohsiung/`。
- `scripts/`：資料檢查、照片連線檢查、Pages 建置與單檔打包。
- `docs/`：已產生的 GitHub Pages 發布內容。
- `PHOTO_SOURCES.md`、`ASSETS.md`：照片來源與其他素材說明。

## 內容界線

價格是截至 2026-11-22 查核的官網參考方案，不是即時報價或空房保證。沒有可比較價格的住宿連至官網查詢；預算只涵蓋已知成人入場起價，不混入套裝或住宿。

圖釘為溫泉區概略中心，不是飯店地址；各店導航以店名及城市開啟 Google Maps 搜尋。外文內容為編輯翻譯初稿，仍可持續校對。

卡片及詳情照片由飯店官方來源外部載入，不將第三方照片檔案打包進 repository，來源連結與版權歸屬不代表取得再利用授權。第三方來源可能更換網址或限制外連；失敗時提供明確提示與官方來源入口。

溫泉首頁主視覺為 AI 生成的氛圍圖，不代表任何實際飯店；高雄分頁主視覺為田寮月世界官方實景照片。詳細素材資訊見 `ASSETS.md`。

高雄資料於 2026-12-10 查核官方來源。停留時間、交通便利分類及三組路線為編輯建議，並非票選排名或即時交通資訊；開放、票價與班次連至官方確認。


## 高雄與台南地圖・v0.4.0

- 高雄9處、台南8處景點，均有官方來源座標、實景照片與中英日韓內容。
- 兩頁互動地圖：圖釘開啟照片簡介；密集點位分組放大；卡片可定位；搜尋、分類與交通篩選同步地圖。
- 溫泉：高雄寶來花賞溫泉公園、台南關子嶺泥漿溫泉及龜丹溫泉體驗池，附實際泡湯連結。關子嶺可連回原溫泉地圖的住宿選擇。
- 外國旅客評分：滿分5分；交通便利度60%＋熱門度參考40%，可切換交通或熱門度排序。熱門度是官方觀光代表性與地標辨識度的編輯估計，非即時旅客人次、熱搜或第三方星等。每處詳情列理由；頁面可展開完整分級。
- `npm run check` 檢查城市資料、溫泉實際設施、四語、座標、來源與評分；`npm run check:city-photos` 檢查17張圖片HTTP；`npm run check:pages` 驗證12條部署路徑。
- 台南入口：`/{locale}/tainan/`；高雄：`/{locale}/kaohsiung/`。共12條四語路徑，沿用Pages子目錄。
- 地圖使用本地Leaflet及OpenStreetMap公開圖磚，需要網路；圖釘代表官方景點定位，非步道路線，詳情與Google Maps供旅客自行規劃。
