# 微暖手作蛋糕屋 Warm Crumb Studio — 多頁式網站說明

本專案為純傳統多頁式靜態網站（HTML + CSS + Vanilla JS），無需任何前端框架或編譯步驟，可直接部署至 Vercel 並綁定自訂網域。

## 檔案結構

```text
warm-crumb-website/
├── index.html          # 首頁（Hero、小店堅持、人氣招牌、訂購流程）
├── products.html       # 產品頁（分類篩選、尺寸價錢切換、FAQ、WhatsApp 落單）
├── about.html          # 自我介紹頁（品牌故事、嚴選食材、大角咀工作室資訊）
├── css/
│   └── style.css       # 共用響應式樣式表
├── js/
│   └── main.js         # 導覽選單、分類篩選、尺寸價錢連動、GTM dataLayer 事件
├── images/             # 網站圖片（6 張蛋糕及工作室照片）
├── sitemap.xml         # 網站地圖（SEO）
├── robots.txt          # 搜尋引擎爬蟲設定（SEO）
└── vercel.json         # Vercel 靜態部署及 cleanUrls 設定
```

## 上線前必須替換的設定（搜尋並取代即可）

1. **WhatsApp 電話號碼**
   - 目前預留：`8526542xxxx` 與顯示文字 `852-6542xxxx`
   - 請將 `js/main.js` 內的 `WHATSAPP_NUMBER` 及三個 `.html` 檔中的 `8526542xxxx` / `852-6542xxxx` 替換為你的實際電話號碼。

2. **Google Tag Manager (GTM) 容器 ID**
   - 請將三個 `.html` 檔 `<head>` 及 `<body>` 內的 `GTM-P5VRVMFK` 替換為你的實際 GTM ID（例如 `GTM-ABC1234`）。
   - **GA4 事件設定**：`js/main.js` 已於所有 WhatsApp 連結綁定點擊事件，會自動推送以下物件至 `window.dataLayer`：
     ```js
     {
       event: "whatsapp_click",
       page_title: "...",
       page_path: "...",
       button_location: "products_card | home_featured | header_nav | floating_button | ...",
       product_name: "...",
       product_size: "...",
       product_price: "..."
     }
     ```
   - 在 GTM 後台只需新增一個「自訂事件觸發條件」（事件名稱填 `whatsapp_click`），再連結至你的 **GA4 事件代碼**即可。

3. **自訂網域（Canonical、OG、JSON-LD、Sitemap、Robots）**
   - 目前預設網域為 `https://www.warmcrumb.hk`
   - 部署至 Vercel 並綁定你的網域後，請於三個 `.html` 檔、`sitemap.xml` 及 `robots.txt` 中將 `https://www.warmcrumb.hk` 替換為你的實際網址。

## 部署到 Vercel 步驟

1. 將整個資料夾上載至 GitHub（或直接用 Vercel CLI `npx vercel`）。
2. 在 Vercel 匯入專案，Framework Preset 選擇 **Other**（無需 Build Command，Output Directory 留空或設為 `.`）。
3. 部署完成後，於 Vercel 專案 **Settings → Domains** 加入你的自訂網域即可。
