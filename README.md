# 暖焙小館 WarmCrumb Bakery — 繁體中文多頁蛋糕小店網站

傳統多頁靜態 HTML 網站，專為香港手作蛋糕小店設計，可直接部署至 **Vercel** 並綁定自訂網域。

## 檔案結構

```text
warmcrumb-hk/
├── index.html          # 首頁（品牌介紹、招牌推介、顧客評價）
├── products.html       # 產品目錄（分類篩選、尺寸價格切換、WhatsApp 落單）
├── about.html          # 自我介紹（主理人故事、嚴選食材、FAQ）
├── css/
│   └── style.css       # 獨立樣式表（支援響應式排版及日夜間模式）
├── js/
│   └── main.js         # 獨立腳本（GTM dataLayer 事件、篩選、尺寸切換）
├── images/             # 本地圖片資源
├── sitemap.xml         # 搜尋引擎網站地圖
├── robots.txt          # 爬蟲指引
└── vercel.json         # Vercel 部署設定
```

---

## 上線前 3 個必改項目

### 1. 更換 WhatsApp 電話號碼
目前範例使用 `8526542xxxx`（顯示為 `852-6542xxxx`）。請在整個資料夾全域搜尋並替換為你的實際 8 位香港電話號碼：
- `index.html`、`products.html`、`about.html` 中的 `8526542xxxx` 與 `852-6542xxxx`
- `js/main.js` 第 10 行：`var WHATSAPP_NUMBER = '8526542xxxx';`

### 2. 更換你自己的網址（Custom Domain）
目前範例網域為 `https://www.warmcrumb-hk.com`。綁定自己的 Vercel 網域後，請全域替換成你的實際網址（例如 `https://yourcake.hk`）：
- `index.html`、`products.html`、`about.html` 中的 `canonical`、`og:url`、`og:image` 及 `JSON-LD`
- `sitemap.xml` 及 `robots.txt`

### 3. 接駁 Google Tag Manager (GTM) 與 GA4 `whatsapp_click` 事件
網站已於 3 頁 HTML 的 `<head>` 及 `<body>` 預留 GTM 代碼，並於 `js/main.js` 內建 `whatsapp_click` 事件推送。

**上線設定步驟：**
1. 在 `index.html`、`products.html`、`about.html` 中，將 `GTM-XXXXXXX` 換成你的實際 GTM 容器 ID。
2. 登入 **Google Tag Manager**，建立以下 **Data Layer 變數（Data Layer Variable）**：
   - `button_location`
   - `product_name`
   - `product_size`
   - `product_price`
3. 建立 **觸發條件（Trigger）**：
   - 類型：`自訂事件（Custom Event）`
   - 事件名稱：`whatsapp_click`
4. 建立 **代碼（Tag）**：
   - 類型：`Google Analytics: GA4 事件`
   - 事件名稱：`whatsapp_click`
   - 事件參數：將上述 4 個變數對應填入，並套用步驟 3 的觸發條件後發佈容器。

---

## 部署到 Vercel

1. 將整個 `warmcrumb-hk` 資料夾上傳至 GitHub Repository，或在資料夾內執行 `npx vercel`。
2. Vercel 偵測為純靜態網站後會自動發佈（無需任何 Build Command）。
3. 進入 Vercel 專案 **Settings → Domains**，輸入你的自訂網域並按指示更新 DNS 記錄（A Record / CNAME）即可。
