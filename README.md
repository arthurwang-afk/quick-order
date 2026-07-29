# 小木屋鬆餅 · 團購點餐

一頁式團購點餐網站。同仁填名字、選品項數量，系統自動控制在 **每人 $100** 以內，送出後寫入 Google 試算表。

- **站台**：GitHub Pages（純靜態）
- **後端**：Google Apps Script Web App（負責寫入試算表）
- **資料庫**：Google 試算表

```
同仁瀏覽器 ──POST──▶ Apps Script Web App ──寫一列──▶ Google 試算表
```

---

## 你要做的事：部署 Apps Script（約 2 分鐘）

> 我（GitHub 部分）沒辦法代做這步，因為它需要用你的 Google 帳號授權。

1. 打開你的試算表 👉 [點我](https://docs.google.com/spreadsheets/d/18wiLpIWv0wmuNoE4MedEIKj-vV39EzvbS8M9GlccPEc/edit)
2. 上方選單 **擴充功能 → Apps Script**
3. 把預設的內容全部刪掉，貼上本專案 **`Code.gs`** 的全部程式碼，按 💾 儲存
4. 右上角 **部署 → 新增部署作業**
   - 齒輪圖示選 **網頁應用程式 (Web app)**
   - **執行身分**：我（你自己）
   - **誰可以存取**：**所有人 (Anyone)**  ← 一定要選這個
   - 按 **部署**，第一次會要求授權 → 允許
5. 複製它給你的 **網頁應用程式網址**（長得像 `https://script.google.com/macros/s/AKfy...../exec`）
6. 把這個網址回貼給我，我會填進網站設定並重新發佈。

> 測試：把那個 `/exec` 網址直接貼到瀏覽器打開，看到 `{"ok":true,...}` 就代表部署成功。

---

## 網址設定（我幫你處理）

網址填在 `index.html` 最上面的設定區：

```js
const CONFIG = {
  BUDGET: 100,
  SCRIPT_URL: "把 Apps Script 的 /exec 網址貼這裡"
};
```

---

## 上線方式（我幫你處理）

- Repo：`arthurwang-afk/quick-order`（Public）
- GitHub Pages 由 `main` 分支根目錄發佈
- 點餐連結：`https://arthurwang-afk.github.io/quick-order/`

## 試算表欄位

| 時間 | 姓名 | 訂購明細 | 總金額 | 備註 |
|------|------|----------|--------|------|
| 自動 | 填寫者 | 品項×數量、… | 金額 | 甜度/冰塊等 |

## 改菜單 / 改價格 / 改預算

- 菜單與價格：改 `index.html` 裡的 `MENU` 陣列
- 每人預算：改 `CONFIG.BUDGET`
- 價格以官方網站為準
