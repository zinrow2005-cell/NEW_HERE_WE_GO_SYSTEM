NEW HERE WE GO! v2.24 | 四冊故事播放修復與部署驗證版
2026-12-21

【更新方式】適用已完整解壓並上傳 NHWG223 九個分包的專案。
1. 確認 GitHub Desktop Current branch 為 main、沒有尚未處理的合併衝突。
2. 保留 backup-book4 備份分支；將此 ZIP 解壓縮到臨時資料夾。
3. 把 ZIP 內所有檔案與資料夾複製到 NEW_HERE_WE_GO_SYSTEM 專案根目錄；同名檔案選擇取代。
   不要把整個解壓縮資料夾另放一層！既有 audio、storyboards112、media144 等資料夾不可刪除。
4. GitHub Desktop -> Commit to main（例如 v2.24 Story playback repair）-> Push origin。
5. GitHub Actions pages build and deployment 綠色勾勾後：
   https://zinrow2005-cell.github.io/NEW_HERE_WE_GO_SYSTEM/verify224.html
   點「檢查版本與全部故事資源」，等待驗證結束（需下載原音及圖片以核對 SHA-256，可能需數分鐘）。
   若有檔案不符，依列出的精確路徑從原本九個分包補上，再 Commit / Push。
6. 直接播放網址：
   https://zinrow2005-cell.github.io/NEW_HERE_WE_GO_SYSTEM/stories224.html?book=3&unit=1
   https://zinrow2005-cell.github.io/NEW_HERE_WE_GO_SYSTEM/stories224.html?book=4&unit=1
7. 正常首頁應顯示 v2.24，以及「四冊故事繪本」。若仍顯示舊版，關閉本站所有分頁及 PWA，再開啟。
   不要清除網站儲存或 IndexedDB，以免遺失學習記錄。舊版 update169.html 會引導到新版驗證工具。

【功能】
保留 v2.23 主程式與原本的學習記錄鍵值、教材及舊播放器功能。修補 Book4 trackKey 及字幕／跟讀功能開關。
獨立故事頁使用 v2.23 現有的28個故事，每冊7課。支援原音、分鏡、已有轉錄、進度定位、翻頁及本幕跟讀。
無新增或替換原音／插畫；Book1 只有現有分鏡英文重點，Book2～4 使用既有轉錄時間碼。尚未逐句聽核，不宣稱為正式逐字稿。
PWA 版本更新為 v224；新版資源加入hash檢查，保留既有離線資源遷移策略。
影片為同步有聲繪本，而非 MP4 影片。

【驗證範圍及限制】
28個故事／287幕，全部圖片可解碼、28首故事音檔時間長度與資料吻合，160首原音存在。
1628個離線資源SHA-256、329個部署驗證檔案均在本機核對一致。
Book2～4共21個故事，沿用登錄函式驗證通過；獨立頁的28故事以模擬DOM測試點選、進退、同步切換及播放按鈕狀態。
實際瀏覽器無法連到本機測試網站，且本機檔案導航受限，因此尚未完成桌面及手機瀏覽器渲染、真實音訊播放、PWA離線及部署實測。
驗證頁內可用真實網站播放器切換桌面寬度與390px手機尺寸，手動播放並核對檔案。未完成項目不得視為通過。
