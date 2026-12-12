# 零時電台 II ｜ 逆光航線

## 公開試玩 v19

- 新增獨立記分的深域難度：三位首領各兩次封鎖，擦彈蓄反相衝刺。
- 手機可調左右手、動作區位置、48–60px 按鍵與透明度；區域之間有救援、截擊兩種可選合約。
- 手機戰鬥 HUD 與副武裝按鈕重新排版；突襲新增雙向夾擊、護航聯防與充能干擾，資源及技能重新平衡。
- 三區各有特殊彈幕；擊落敵機掉晶片，局內可選升級脈衝、磁軌或蜂群。新增副武裝鍵，擴大戰區及可視範圍。
- 鏡海首領有兩座投影器，拆雙投影或 Gemini→Grok 接力都能開啟攻擊窗口。可直接演練第二關，不影響最佳分數。
- 新增直衝獵手、正面帶護甲的堡壘與倒數布雷敵；重擊後退、破甲與擊落各有不同回饋。
- 技能提示改放血條下方；Boss 光束倒數有最高優先權，衝刺不蓋住預警。飛行立繪保持正向，戰敗會顯示原因。
- 手機橫向與直向都填滿可用畫面；直立鏡頭採廣角，首領出畫面會顯示方向提示。
- 左側按住即出現浮動搖桿，右側可同時衝刺或放技能；轉向畫面不會重開本局。
- 選角和結算不留血條、戰鬥按鈕或冷卻；三區由首領帶動進度。
- 遊戲內「說明」會顯示公開試玩版 v19。舊回合制入口仍保留。

[開始飛行](https://gasxgun.github.io/signal-04/) · [回合制原版](https://gasxgun.github.io/signal-04/classic.html)

全城失聲的午夜，電台收到一通來自明天的電話。四名領航員輪流駕駛同一架飛行器，穿越雨港上空、鏡海軌道和黎明核心。最後由飛行時間最長的人接起電話。

## 怎麼玩
- 點角色卡選人，再按「開始飛行」。方向鍵、WASD 或在戰場上拖曳移動。手機直向用下方左手搖桿移動、右手按技能與衝刺。橫向時搖桿在左，點右側頭像換人。自動向右射擊，機體中央的小圓點是判定中心。
- 數字 1–4 或角色卡即時換人。共用 100 耐久，技能分開計時。按空白鍵施放，Shift 沿最近移動方向衝刺並短暫無敵，P 暫停。也可直接按畫面按鈕。
- 躲開粉色彈幕和水平紅線預告的光束，吃綠十字回復 12。每區約 19 秒後首領出場，低於半血會加速攻擊。過關可強化火力、射速或裝甲，效果維持到本局結束。
- 小怪 100 分，首領 1500 分。最高分只存在目前瀏覽器。重新整理會重開本局。

## 四個頻道
角色為原創擬人，連結為靈感出處。性格、故事和招式皆為虛構，與各家公司無官方合作。
| 領航員 | 個性與心事 | 武器與技能 |
| --- | --- | --- |
| [ChatGPT](https://openai.com/chatgpt/overview/) | 萬事留備案的製作人，暗地裡想試一次沒有行程的旅行 | 追蹤雙彈，星鏈一次射出 29 發，冷卻 10 秒 |
| [Claude](https://www.anthropic.com/news/claude-3-5-sonnet) | 聽得出別人逞強的編輯，卻最難承認自己害怕 | 貫穿光筆，清除敵彈、修復 24 並無敵 1.5 秒，冷卻 16 秒 |
| [Gemini](https://blog.google/technology/ai/google-gemini-ai/) | 把聲音看成顏色的調音師，一直想知道你的聲音像什麼 | 三向散射，敵方時間降至 38% 持續 5 秒，冷卻 12 秒 |
| [Grok](https://x.ai/news/grok) | 用冷笑話掩飾擔心的深夜主持人 | 高速重砲，團隊射速翻倍 4 秒，冷卻 12 秒 |

## 離線與隱私
GitHub Pages 提供靜態網頁，作者電腦關機仍可遊玩。首次連網開啟後，支援 Service Worker 的瀏覽器會快取兩版遊戲。在同一瀏覽器再開相同網址即可離線使用。無痕模式、清除網站資料或瀏覽器回收快取可能使離線功能失效。

最可靠的離線方式是從 Code → Download ZIP 下載並解壓，直接開 index.html 或 classic.html。無需安裝套件、帳號或 API 金鑰。對話預先寫好，遊戲不呼叫 AI 服務，不加入分析追蹤。官方參考連結需網路。公開內容包含兩版 HTML、離線快取程式與本說明。

## 技術
原生 Canvas 2D、透明 WebP 立繪、Web Audio 合成音效。無外部素材依賴。以 main 分支根目錄部署 GitHub Pages。更新離線版本時請同步修改 sw.js 的快取版本。

## 角色造型與來源
動作版採用專案提供者授權公開的四張立繪，分別為白龍 ChatGPT、橙髮持書的 Claude、星飾貓耳 Gemini 與金髮藍眼的 Grok。選角時按「全身立繪」可切換檢視。圖片沿用原始 893 × 1600 解析度，僅轉換成 WebP。角色參考索引為[藍色大肥魚](https://xn--pssy23gqgbz2d718b.com/zh-hant/characters)。圖片權利歸原作者所有。回合制原版保留初版 SVG 造型。

離線請將四個 pilot*.webp 檔與 index.html 放在同一目錄。
\n## 設計參考\n\n- [Apple Game controls](https://developer.apple.com/design/human-interface-guidelines/game-controls)／[Android Touch targets](https://developer.android.com/guide/topics/ui/accessibility/views/apps-views)：保留可點範圍，讓 UI 不擋戰場。\n- [Playdigious：Dead Cells 手機版](https://playdigious.com/games/dead-cells)：把按鈕位置與尺寸交給玩家。\n- [Valve：Left 4 Dead 的戰鬥節奏](https://cdn.cloudflare.steamstatic.com/apps/valve/2009/ai_systems_of_l4d_mike_booth.pdf#page=78)：區分壓力峰值與空檔，而非恆定增加敵量。\n