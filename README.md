# Astro 會員文章站範本

用 Astro 產生文章頁面、Pages CMS 編輯 Markdown、Cloudflare Pages Functions 驗證共用帳密。適合練習架站，不包含收款、個人帳號或訂閱資格同步。

## 建立自己的網站

1. 登入 GitHub，按 **Use this template → Create a new repository**，在自己的帳號下建立 **Private** 專案，例如 `vip-reading`。不要直接把會員教材寫在公開範本上。
2. Cloudflare Pages 匯入自己的專案。正式分支選 `main`，建置指令填 `npm run build`，輸出目錄填 `dist`，根目錄留空。保留 `functions/_middleware.js` 和 `public/_routes.json`。不要把 dist 單獨丟到公開空間。
3. 先用範例文章驗證。缺少密碼時應看到 HTTP 503。檢查 Pages 專案的 Settings → Runtime，若有 Fail open / closed 選項，請選 **Fail closed**，避免超過 Functions 額度時直接提供靜態檔。
4. 在 Production 的 Variables and Secrets 新增加密的 `MEMBER_PASSWORD`。建議用密碼管理器產生隨機 24 碼英數字，儲存後重新部署。不要把密碼提交到 GitHub。Preview 不設密碼，維持拒絕存取。
5. 用 HTTPS 開啟網站，帳號固定是 `vip`。另開無痕視窗，在未輸入帳密時確認下表的前三個網址都會要求登入。
6. 登入 [Pages CMS](https://app.pagescms.org/)，選自己的私人專案與 main 分支。文章在 `src/posts/`，關閉「草稿」並儲存後，等待 Cloudflare 部署完成。改站名請編輯 `src/Layout.astro`。

## 測試清單

| 路徑 | 未登入 | 已登入 |
| --- | --- | --- |
| `/` | 401 | 200 |
| `/posts/short-video/` | 401 | 200 |
| `/check.svg` | 401 | 200 |
| `/posts/next/` | 401 | 404，範例草稿 |

只有 `draft: false` 的文章會產生頁面。public 目錄的檔案會一起部署，請勿放私人草稿素材。更換密碼或下架內容時，請檢查歷史部署、預覽與自訂網域，清理仍可存取的舊版本。瀏覽器可能記住 HTTP Basic 帳密，這個範例沒有單獨的登出按鈕。

## 本機檢查

使用相容的 Node.js 執行 `npm ci` 和 `npm run build`。若已安裝 Wrangler，可從專案根目錄執行 `wrangler pages dev dist --ip 127.0.0.1`，本機測試密碼寫入不提交的 `.dev.vars`。單獨執行 `npm run dev` 只會啟動 Astro，沒有會員驗證。
