# ShiuCoda 詩雨蔻達個人網站 — 專案說明（Claude 專用）

---

## 🚨 最高優先規則：執行前確認制度

- ✅ 每次操作前，先說明「要執行什麼操作」
- ✅ 等待用戶明確確認後才執行
- ✅ 禁止自作主張修改任何文件

---

## 🔴 HTML 檔案編碼安全規則

**Rule E-1：禁止用 Edit tool 批次修改含中文的 HTML 檔案**
- ❌ 禁止對含中文的 HTML 使用 Edit tool 進行批次/正則替換
- ✅ 正確：用 PowerShell 字串替換搭配 UTF8NoBOM 儲存

**Rule E-2：寫入 HTML 檔案必須用 UTF-8 without BOM**
```powershell
$utf8NoBOM = New-Object System.Text.UTF8Encoding($false)
$content = [IO.File]::ReadAllText("file.html", [System.Text.Encoding]::UTF8)
# 修改 $content ...
[IO.File]::WriteAllText("file.html", $content, $utf8NoBOM)
```

**Rule E-3：PowerShell 字串比對前統一正規化換行符**
```powershell
$contentNorm = $content.Replace("`r`n", "`n")
# 比對和替換都在 $contentNorm 上進行
```

---

## 📋 專案概述

詩雨蔻達（ShiuCoda）個人粉絲網站，純靜態 HTML + CSS + JS，部署於 GitHub Pages。

- **GitHub Repo**：ShiuKonata/ShiuCoda
- **線上網址**：https://shiukonata.github.io/ShiuCoda/
- **本地路徑**：`C:\Claude Ai\網站\SHIUCODA`
- **部署方式**：git push → GitHub Pages 自動部署（約 1~3 分鐘生效）

---

## 📁 檔案結構

```
SHIUCODA/
├── index.html        關於 Coda（個人資料、三視圖、口頭禪）
├── timeline.html     人生足跡
├── music.html        歌曲作品（原創曲 / Cover / 翻唱 / 直播生涯歌曲統計）
├── videos.html       精選影片
├── gallery.html      回憶牆（直播截圖 / 線下活動）
├── postcards.html    明信片牆
├── artwork.html      Coda 的畫廊（第一彈 / 第二彈呱民委託：有背景 / 無背景）
├── fortune.html      詩雨國抽籤
├── css/
│   └── shared.css    全站共用樣式
├── js/
│   └── mascot.js     吉祥物腳本
└── images/           圖片資源
```

---

## 🎵 歌曲統計資料來源

- **Google 試算表 ID**：`1hC-VJ2lyGj_uBfgybDi4ycdmQlxera42o1rNtdFXdH0`
- **各年度 GID**：
  - 2026：`1765508669`
  - 2025：`197402931`
  - 2024：`1363418050`
  - 2023：`695777376`
- **CSV 存取格式**：`https://docs.google.com/spreadsheets/d/{ID}/pub?gid={GID}&single=true&output=csv`

---

## 🖼️ 圖片資料夾對應

| 功能 | 路徑 |
|------|------|
| 回憶牆 / 直播截圖 | R2 `gallery/live/` |
| 回憶牆 / 線下活動 | R2 `gallery/event/` |
| 明信片牆 | `images/postcards/` |
| 畫廊 / 第一彈 | `images/artwork/第一彈呱民委託/` |
| 畫廊 / 第二彈有背景 | `images/artwork/第二彈呱民委託/有背景/` |
| 畫廊 / 第二彈無背景 | `images/artwork/第二彈呱民委託/無背景/` |
| 角色 / 三視圖 | `images/character/三視圖/` |
| 預覽圖（OG） | `images/預覽圖.jpg` |

---

## 🔧 各頁面重要功能備注

### music.html
- 分頁：每頁 6 首，播放器與歌單等高
- 空欄位補足（`song-row-empty`）維持固定高度
- 歌曲統計分頁：讀取 Google 試算表 CSV，每頁顯示 10 首，支援年份切換 / 語系篩選 / 搜尋

### gallery.html
- 分頁：2023 / 2024 / 2025 / 2026 / 其他 / 活動・線下（預設 2023，無「全部」分頁）
- 直播截圖每頁 30 張、最舊在前（grid 左→右）；活動・線下每頁 10 張；支援 Lightbox 放大
- 圖片清單在 `js/gallery-data.js`，圖片本體在 Cloudflare R2（`gallery/live/年份/`、`gallery/event/`），不放進 repo

### artwork.html
- 第二彈呱民委託：有背景 / 無背景 子分頁
- 各分類顯示圖片數量，第二彈以檔名去重計算總數
- 每頁 10 張
- 搜尋框：跨全部分類比對圖片說明（caption），不分大小寫／全半形／空格

### postcards.html
- 最舊的明信片顯示在最前面（左上角）
- 使用 CSS Grid 排列（非 columns），保持左→右、上→下順序
- 每頁 9 張

### index.html
- 包含三視圖區塊（無 lightbox，`cursor:default`）
- 所有圖片禁止右鍵（`contextmenu` 防護）

---

## 🚫 圖片保護

gallery.html、artwork.html、index.html 的圖片均已加入右鍵防護：
```javascript
document.addEventListener('contextmenu', e => {
  if (e.target.tagName === 'IMG') e.preventDefault();
});
```

---

## 📤 部署流程

```bash
cd "C:/Claude Ai/網站/SHIUCODA"
git add <檔案>
git commit -m "說明"
git push origin main
```

部署後約等 1~3 分鐘，GitHub Pages 才會更新。

---

## 🔗 關聯網站

- **MCStudio 粉絲站**：`C:\Claude Ai\網站\MCStudio`（預見娛樂全員介紹，另有獨立 CLAUDE.md）
- **追思紀念頁**：https://shiukonata.github.io/MCStudio/追思會/shiucoda.html
