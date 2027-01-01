/* 職場／工程提示詞資料
   來源：
   - bnext: 數位時代《17組萬用提示詞快收藏》https://www.bnext.com.tw/article/91079/17-essential-ai-prompts
   - vocus: Q kangber《AI 指令怎麼下？2026 最新指令大全》https://vocus.cc/article/6aa80c49fd897800016bf0ef
   這些是「站內可直接生成」的 AI 小幫手卡：可以按「生成」用你的 Gemini 金鑰直接跑，
   也可以按「複製指令」把填好的完整指令複製到 ChatGPT／Claude／Gemini 官網使用。
*/
window.WORK_PROMPTS = [

/* ========== bnext：寫作 / 研究 / 溝通 / 時間管理（17組） ========== */
{ id:'wp-long-article', ico:'✍️', title:'長文撰寫', cat:'worklife', type:'ai', price:0, perUse:15,
  desc:'寫部落格、內部報告、年度檢討，省下從零想結構的時間。',
  fields:[{key:'topic',type:'text',label:'主題',ph:'例：遠距團隊的溝通節奏'}],
  prompt:v=>`寫一篇關於 ${v.topic} 的 1,500 字文章，包含實例、小標題，以及一個讓讀者印象深刻的結尾。` },
{ id:'wp-newsletter', ico:'📰', title:'電子報一篇', cat:'worklife', type:'ai', price:0, perUse:12,
  desc:'公司週報、客戶更新信、自經營 newsletter，格式穩定不重複。',
  fields:[{key:'topic',type:'textarea',label:'本期主題 / 重點',ph:'例：這個月我們上線了新的訂閱制度，用戶反應...'}],
  prompt:v=>`幫我寫一篇電子報，主題是 ${v.topic}。包含吸引人的開頭、一個核心洞察、一個可立即執行的 takeaway、一段收尾。` },
{ id:'wp-linkedin', ico:'💼', title:'LinkedIn 貼文', cat:'worklife', type:'ai', price:0, perUse:10,
  desc:'個人品牌經營、找新工作前暖場，落在「太隨意」與「太官方」中間。',
  fields:[{key:'topic',type:'text',label:'主題',ph:'例：從工程師轉職產品經理的心得'}],
  prompt:v=>`寫一篇 LinkedIn 貼文，主題是 ${v.topic}。語氣專業但個人化，結尾用一個能引發互動的問句。` },
{ id:'wp-product-desc', ico:'🏷️', title:'產品描述', cat:'worklife', type:'ai', price:0, perUse:10,
  desc:'電商上架、提案附錄、行銷簡報，強制從功能列表轉成客戶價值。',
  fields:[{key:'desc',type:'textarea',label:'產品描述',ph:'例：無線降噪耳機，續航30小時，IPX4防水'}],
  prompt:v=>`寫一段產品描述，聚焦在三件事：這個產品解決的痛點、實際帶來的好處、可用的客戶見證。產品是 ${v.desc}。` },
{ id:'wp-press-release', ico:'📢', title:'新聞稿撰寫', cat:'worklife', type:'ai', price:0, perUse:12,
  desc:'公司對外宣布新合作、產品發表、人事異動，AI 一次到位、你審稿即可。',
  fields:[{key:'event',type:'textarea',label:'要宣布的事件',ph:'例：與 XX 公司達成策略合作，將於下季推出聯名產品'}],
  prompt:v=>`用 AP 新聞通訊社的格式，撰寫一篇宣布 ${v.event} 的新聞稿。` },
{ id:'wp-research-brief', ico:'🔍', title:'深度研究 brief', cat:'worklife', type:'ai', price:0, perUse:14,
  desc:'接到陌生領域案子、開會但對方產業不熟，AI 給結構化的入門地圖。',
  fields:[{key:'topic',type:'text',label:'研究主題',ph:'例：東南亞跨境電商市場'}],
  prompt:v=>`全面研究 ${v.topic}：目前發展狀態、關鍵玩家、近期重要事件、產業內的爭議與專家分歧。` },
{ id:'wp-competitor', ico:'🥊', title:'競品分析', cat:'worklife', type:'ai', price:0, perUse:14,
  desc:'業務簡報、新人 onboarding、換工作前研究目標公司，把零散資訊整理成對照表。',
  fields:[{key:'companyA',type:'text',label:'主要公司 / 產品',ph:'例：Notion'},{key:'competitors',type:'text',label:'主要競爭對手',ph:'例：Obsidian、Craft'}],
  prompt:v=>`分析 ${v.companyA} 與主要競爭對手 ${v.competitors} 在以下面向的差異：定價、市場定位、優勢、弱點、機會點。` },
{ id:'wp-data-read', ico:'📊', title:'資料解讀', cat:'worklife', type:'ai', price:0, perUse:10,
  desc:'看老闆轉來的銷售報表、市調結果、產品使用統計，先看出重點。',
  fields:[{key:'data',type:'textarea',label:'資料內容',ph:'貼上你的數字/表格資料'}],
  prompt:v=>`幫我解讀這份資料，指出關鍵洞察、異常值，以及這份資料可以支持哪些決策。資料如下：${v.data}` },
{ id:'wp-swot', ico:'🧭', title:'SWOT 分析', cat:'worklife', type:'ai', price:0, perUse:12,
  desc:'寫商業計畫書、新專案評估、面試前準備，強迫考慮原本忽略的角度。',
  fields:[{key:'subject',type:'text',label:'公司 / 產品 / 點子',ph:'例：開一家個人工作室接案'}],
  prompt:v=>`針對 ${v.subject} 做一份深度 SWOT 分析，包含優勢、劣勢、機會、威脅。` },
{ id:'wp-email-3step', ico:'✉️', title:'三封式 Email 行銷序列', cat:'worklife', type:'ai', price:0, perUse:14,
  desc:'辦活動推廣、產品上市、邀請客戶回流，現成的節奏模板。',
  fields:[{key:'product',type:'textarea',label:'產品 / 活動描述',ph:'例：線上寫作課程，早鳥優惠到本週五'}],
  prompt:v=>`幫我寫一個三封信的 Email 行銷活動。第一封建立認知、第二封建立慾望、第三封驅動行動。產品是 ${v.product}。` },
{ id:'wp-email-sequence', ico:'🔁', title:'自動化 Email 序列設計', cat:'worklife', type:'ai', price:0, perUse:14,
  desc:'客戶 onboarding、新員工歡迎信、會員續訂提醒，給業界常見的間隔安排。',
  fields:[{key:'goal',type:'text',label:'目標',ph:'例：新用戶註冊後7天內完成第一次購買'}],
  prompt:v=>`設計一個自動化 Email 序列，達成 ${v.goal}。包含時間安排、訊息設計、CTA 策略。` },
{ id:'wp-case-study', ico:'📑', title:'案例研究（Case Study）', cat:'worklife', type:'ai', price:0, perUse:14,
  desc:'寫 sales kit、客戶見證稿，強制給出量化結果，避免流水帳。',
  fields:[{key:'context',type:'textarea',label:'案例資訊（挑戰/解方/過程/成果）',ph:'例：客戶原本人工對帳花8小時，導入後...'}],
  prompt:v=>`寫一篇案例研究，涵蓋四段：挑戰是什麼、我們提供的解方、實施過程、可量化的結果。案例資訊：${v.context}` },
{ id:'wp-landing-copy', ico:'🎯', title:'落地頁文案', cat:'worklife', type:'ai', price:0, perUse:12,
  desc:'活動報名頁、產品試用申請、線上課程銷售頁，直接給轉換型版本。',
  fields:[{key:'product',type:'textarea',label:'產品 / 服務描述',ph:'例：一對一職涯諮詢，首次體驗優惠500元'}],
  prompt:v=>`寫一段以轉換為目標的落地頁文案。產品／服務是 ${v.product}。` },
{ id:'wp-daily-planning', ico:'🗓️', title:'每日規劃系統', cat:'worklife', type:'ai', price:0, perUse:10, fields:[],
  desc:'覺得每天都很忙但說不上做了什麼時，AI 給你可立即套用版。',
  prompt:()=>`幫我設計一套每日規劃系統，包含時間區塊規劃（time blocking）、優先順序排序、結束時的回顧迴圈。` },
{ id:'wp-weekly-review', ico:'📆', title:'每週覆盤模板', cat:'worklife', type:'ai', price:0, perUse:10, fields:[],
  desc:'週五下班前或週日晚上用，固定模板降低養成習慣的門檻。',
  prompt:()=>`建立一套每週覆盤系統，涵蓋本週成就、本週失誤、學到了什麼、下週優先事項。` },
{ id:'wp-decision-framework', ico:'⚖️', title:'決策框架', cat:'worklife', type:'ai', price:0, perUse:12,
  desc:'「接不接這個 offer」這類重大選擇，把憑直覺改成列清單。',
  fields:[{key:'situation',type:'text',label:'適用情境',ph:'例：要不要接受一份薪水較高但通勤變遠的工作'}],
  prompt:v=>`建立一個能一致做出高品質決策的框架，適用於 ${v.situation}。` },
{ id:'wp-deep-work', ico:'🎧', title:'深度工作系統', cat:'worklife', type:'ai', price:0, perUse:10, fields:[],
  desc:'工作被會議與訊息切碎、需要拉回專注力時的濃縮執行步驟。',
  prompt:()=>`設計一套能最大化深度工作、最小化干擾的系統。` },

/* ========== vocus：文書（10組） ========== */
{ id:'wp-email-3lines', ico:'📧', title:'把長信濃縮成三行重點', cat:'worklife', type:'ai', price:0, perUse:8,
  desc:'第一行先講對方要你做什麼，等於給 AI 一個驗收標準。',
  fields:[{key:'chars',type:'text',label:'每行字數上限',ph:'例：20'},{key:'letter',type:'textarea',label:'信件全文',ph:'貼上原始信件'}],
  prompt:v=>`把下面這封信濃縮成三行重點，每行不超過 ${v.chars} 字，第一行寫「對方要我做什麼」。\n\n${v.letter}` },
{ id:'wp-meeting-todo', ico:'✅', title:'把會議記錄變成待辦清單', cat:'worklife', type:'ai', price:0, perUse:10,
  desc:'沒指定負責人的項目另外列一區標成待確認，避免它自己亂分配。',
  fields:[{key:'notes',type:'textarea',label:'會議記錄',ph:'貼上會議記錄'}],
  prompt:v=>`把下面的會議記錄整理成待辦清單，每項寫成「誰、在什麼時間之前、要做什麼」。沒有指定負責人的項目另外列一區，標成「待確認」。\n\n${v.notes}` },
{ id:'wp-complaint-reply', ico:'🙏', title:'回覆客訴信', cat:'worklife', type:'ai', price:0, perUse:10,
  desc:'明講不要哪些罐頭句，比叫它「寫得誠懇一點」有效。',
  fields:[{key:'issue',type:'text',label:'客戶抱怨的問題',ph:'例：收到商品有刮傷'},{key:'plan',type:'textarea',label:'補償方案',ph:'例：全額退款或免費換新'}],
  prompt:v=>`你是客服主管。客戶來信抱怨 ${v.issue}，我方確實有疏失。寫一封回信：先致歉並具體說明我們理解的問題、再說明補償方案 ${v.plan}、最後給一個聯絡窗口。語氣誠懇但不卑微，不要出現「造成您的不便深感抱歉」這類罐頭句。` },
{ id:'wp-notes-to-doc', ico:'📝', title:'把口語筆記整理成正式文件', cat:'worklife', type:'ai', price:0, perUse:10,
  desc:'保留所有事實與數字，刪掉語助詞，不新增筆記裡沒有的內容。',
  fields:[{key:'notes',type:'textarea',label:'口語筆記',ph:'貼上你的口語筆記'}],
  prompt:v=>`把下面這段口語筆記改寫成正式的工作說明文件。保留所有事實與數字，刪掉語助詞和重複的話，補上段落標題。不要新增筆記裡沒有的內容。\n\n${v.notes}` },
{ id:'wp-doc-outline', ico:'📋', title:'幫文件寫大綱', cat:'worklife', type:'ai', price:0, perUse:10,
  desc:'先不寫內文，方向錯了不用整份重來。',
  fields:[{key:'topic',type:'text',label:'文件主題',ph:'例：新人教育訓練手冊'},{key:'audience',type:'text',label:'讀者對象',ph:'例：剛入職的新人'},{key:'goal',type:'text',label:'讀完之後要能做什麼',ph:'例：獨立完成請假流程'}],
  prompt:v=>`我要寫一份 ${v.topic} 的說明文件，讀者是 ${v.audience}，他們看完之後要能 ${v.goal}。這一輪只給大綱，每個章節一行標題加一句說明這節要解決什麼問題。內文等我確認大綱之後再寫。` },
{ id:'wp-english-email', ico:'🌐', title:'寫英文商業信', cat:'worklife', type:'ai', price:0, perUse:10,
  desc:'用中文講需求、AI 用英文寫信，比自己翻譯更準確傳達需求。',
  fields:[{key:'recipient',type:'text',label:'收件人',ph:'例：海外供應商窗口'},{key:'purpose',type:'text',label:'目的',ph:'例：詢問是否能提前出貨'},{key:'background',type:'textarea',label:'背景說明（中文）',ph:'說明你的狀況與需求'}],
  prompt:v=>`用中文告訴你需求，你用英文寫信。收件人是 ${v.recipient}，目的是 ${v.purpose}，語氣正式但不生硬，控制在 150 字內。背景：${v.background}` },
{ id:'wp-doc-summary', ico:'📄', title:'幫長文件做逐段摘要', cat:'worklife', type:'ai', price:0, perUse:12,
  desc:'標出段落起訖的第一句，你才回得去原文查證。',
  fields:[{key:'doc',type:'textarea',label:'文件內容',ph:'貼上長文件'}],
  prompt:v=>`把下面的文件每 500 字做一則摘要，格式為「段落起訖的第一句 → 兩句摘要」。最後再給一則整份文件的三句話總結。\n\n${v.doc}` },
{ id:'wp-doc-gaps', ico:'🕳️', title:'檢查文件有沒有漏掉的資訊', cat:'worklife', type:'ai', price:0, perUse:12,
  desc:'先列標準再對照，比直接問「有沒有漏」準得多。',
  fields:[{key:'docType',type:'text',label:'文件類型',ph:'例：專案結案報告'},{key:'target',type:'text',label:'要交給誰',ph:'例：部門主管'},{key:'doc',type:'textarea',label:'文件內容',ph:'貼上你的文件'}],
  prompt:v=>`我要交一份 ${v.docType} 給 ${v.target}。先列出這類文件通常應該包含哪些資訊，再對照下面這份，指出哪些缺了。不確定的地方標示出來，不要幫我補寫。\n\n${v.doc}` },
{ id:'wp-script-trim', ico:'⏱️', title:'把簡報講稿壓到指定時間', cat:'worklife', type:'ai', price:0, perUse:10,
  desc:'給換算依據，比只說「講稿太長幫我縮短」精準。',
  fields:[{key:'minutes',type:'text',label:'目標分鐘數',ph:'例：8'},{key:'script',type:'textarea',label:'講稿全文',ph:'貼上講稿'}],
  prompt:v=>`下面這份講稿要在 ${v.minutes} 分鐘內講完，用一般語速估算字數上限，請刪到目標字數內，優先刪掉重複的例子和過場句，保留所有數據與結論。刪完告訴我你砍了哪幾類內容。\n\n${v.script}` },
{ id:'wp-notes-to-word', ico:'📃', title:'把整理好的內容輸出成 Word 格式', cat:'worklife', type:'ai', price:0, perUse:10,
  desc:'口語筆記整理成正式段落與標題，方便你貼進 Word。',
  note:'站內「生成」只會回傳文字內容；若要真的產出 .docx 檔案下載，請按「複製指令」貼到 ChatGPT 使用。',
  fields:[{key:'notes',type:'textarea',label:'口語筆記',ph:'貼上你的口語筆記'}],
  prompt:v=>`把下面這段口語筆記整理成正式的工作說明文件，輸出成 Word 檔給我。保留所有事實與數字，刪掉語助詞和重複的話，補上段落標題。不要新增筆記裡沒有的內容。\n\n${v.notes}` },

/* ========== vocus：資料整理與分析（10組） ========== */
{ id:'wp-table-clean', ico:'📐', title:'把雜亂資料整理成表格', cat:'worklife', type:'ai', price:0, perUse:10,
  desc:'原文沒有的欄位填「未提供」，不要推測，省下最多核對時間。',
  fields:[{key:'columns',type:'text',label:'欄位（用逗號分隔）',ph:'例：姓名,電話,金額,日期'},{key:'data',type:'textarea',label:'原始資料',ph:'貼上雜亂的原始文字'}],
  prompt:v=>`把下面這段文字整理成表格，欄位是 ${v.columns}。原文沒有的欄位填「未提供」，不要推測。用 markdown 表格輸出。\n\n${v.data}` },
{ id:'wp-classify-msg', ico:'🗂️', title:'分類客戶訊息', cat:'worklife', type:'ai', price:0, perUse:10,
  desc:'給 3 個已分類的範例，比純文字描述標準更有效。',
  fields:[{key:'examples',type:'textarea',label:'已分類範例（每行：內容 → 分類）',ph:'例：包裹還沒到 → 需要今天回'},{key:'messages',type:'textarea',label:'要分類的訊息',ph:'貼上待分類訊息，每行一則'}],
  prompt:v=>`把下面的客戶訊息分成三類：需要今天回、可以排進本週、只是通知不用回。先看這些已經分好的例子：\n${v.examples}\n再照同樣標準分下面這批。\n\n${v.messages}` },
{ id:'wp-anomaly', ico:'📉', title:'找出資料裡的異常值', cat:'worklife', type:'ai', price:0, perUse:10,
  desc:'原因不確定就寫「需要查證」，擋掉它編出看似合理解釋的問題。',
  fields:[{key:'period',type:'text',label:'期間',ph:'例：2026年第二季'},{key:'metric',type:'text',label:'指標',ph:'例：日活躍用戶數'},{key:'data',type:'textarea',label:'數字資料',ph:'貼上數字資料'}],
  prompt:v=>`下面是 ${v.period} 的 ${v.metric} 數字。找出跟前後落差明顯的資料點，每個都說明落差多少、可能的原因有哪些。原因不確定就寫「需要查證」，不要給看起來合理但沒依據的解釋。\n\n${v.data}` },
{ id:'wp-list-diff', ico:'🔀', title:'比較兩份清單的差異', cat:'worklife', type:'ai', price:0, perUse:10,
  desc:'三區分法比「找出差異」明確，不用自己再拆一次。',
  fields:[{key:'listA',type:'textarea',label:'清單 A',ph:'貼上清單A'},{key:'listB',type:'textarea',label:'清單 B',ph:'貼上清單B'}],
  prompt:v=>`比較清單A和清單B，列出三區：只在A有的、只在B有的、兩邊都有但內容不同的。第三區要標出差在哪個欄位。\n\n清單A：\n${v.listA}\n\n清單B：\n${v.listB}` },
{ id:'wp-number-to-sentence', ico:'💬', title:'把數字變成一句結論', cat:'worklife', type:'ai', price:0, perUse:8,
  desc:'禁掉形容詞，它就只能用數字講話，適合放進主管週報。',
  fields:[{key:'data',type:'textarea',label:'數字資料',ph:'貼上你的數字資料'}],
  prompt:v=>`下面這組數字要放進給主管看的週報。用一句話寫出最值得注意的變化，句子裡要有具體數字和比較基準。不要用「顯著成長」「表現亮眼」這類形容詞。\n\n${v.data}` },
{ id:'wp-column-normalize', ico:'🔤', title:'幫表格欄位命名與正規化', cat:'worklife', type:'ai', price:0, perUse:8,
  desc:'輸出對照表而不是直接改，你可以先看過再套用。',
  fields:[{key:'columns',type:'textarea',label:'原始欄位名稱清單',ph:'例：客戶Name, 電話 number, 訂單ID'}],
  prompt:v=>`下面表格的欄位名稱很亂，有中英夾雜和空格：${v.columns}\n重新命名成一致的格式：全小寫、單字之間用底線、不要中文。輸出「原欄位名 → 新欄位名」的對照表，不要動資料內容。` },
{ id:'wp-sheets-formula', ico:'🧮', title:'寫 Google Sheets 公式', cat:'devprompt', type:'ai', price:0, perUse:10,
  desc:'講清楚是 Google Sheets 不是 Excel，函式和分隔符號才不會用錯。',
  fields:[{key:'requirement',type:'textarea',label:'需求描述（欄位/條件/結果）',ph:'例：如果A欄日期是本月且B欄金額大於1000，顯示B欄金額，否則顯示0'}],
  prompt:v=>`在 Google Sheets 裡，我要根據以下需求計算一個欄位的值，給我可以直接貼進儲存格的公式，並說明每一段在做什麼。\n\n需求：${v.requirement}` },
{ id:'wp-report-summary', ico:'📈', title:'從報表數字寫出摘要', cat:'worklife', type:'ai', price:0, perUse:12,
  desc:'每個判斷都要指出根據哪個數字，產出才能被查證。',
  fields:[{key:'reportName',type:'text',label:'報表名稱',ph:'例：本月網站流量報表'},{key:'data',type:'textarea',label:'報表數字',ph:'貼上報表數字'}],
  prompt:v=>`下面是本月 ${v.reportName}。寫三段：這個月發生什麼、跟上個月比變化在哪、下個月要注意什麼。每段兩到三句，每個判斷都要指出是根據哪個數字。\n\n${v.data}` },
{ id:'wp-list-assumptions', ico:'❓', title:'檢查資料前先讓它列假設', cat:'worklife', type:'ai', price:0, perUse:10,
  desc:'先攔一次錯誤假設，比看完分析再推翻省時間。',
  fields:[{key:'data',type:'textarea',label:'資料內容',ph:'貼上要分析的資料'}],
  prompt:v=>`我要你分析下面這份資料。開始之前，先條列你對這份資料做了哪些假設（欄位代表什麼、單位是什麼、時間範圍、有沒有缺漏）。我確認過再往下分析。\n\n${v.data}` },
{ id:'wp-excel-clean', ico:'📗', title:'把雜亂資料直接整理成 Excel 格式', cat:'worklife', type:'ai', price:0, perUse:10,
  desc:'跟整理成表格類似，但明講要做成可直接使用的檔案格式。',
  note:'站內「生成」只會回傳文字表格；若要真的產出 .xlsx 檔案下載，請按「複製指令」貼到 ChatGPT 使用。',
  fields:[{key:'columns',type:'text',label:'欄位（用逗號分隔）',ph:'例：訂單編號,客戶名稱,金額'},{key:'data',type:'textarea',label:'原始資料',ph:'貼上雜亂的原始資料'}],
  prompt:v=>`把下面這段雜亂資料整理成 Excel 檔，欄位是 ${v.columns}。原文沒有的欄位填「未提供」，不要推測。做好之後給我檔案。\n\n${v.data}` },

/* ========== vocus：寫程式與自動化（14組） ========== */
{ id:'wp-tech-version', ico:'⚙️', title:'指定技術與版本', cat:'devprompt', type:'ai', price:0, perUse:10,
  desc:'講清楚版本，擋掉 AI 愛用過時寫法的問題。',
  fields:[{key:'tech',type:'text',label:'框架 / 語言',ph:'例：React 19'},{key:'feature',type:'text',label:'要做的功能',ph:'例：無限捲動列表'}],
  prompt:v=>`我要在 ${v.tech} 做 ${v.feature}。請用目前還在維護的寫法，不要用兩三年前的舊教學做法。如果有多種常見做法，先列出來讓我選，不要直接挑一個往下寫。` },
{ id:'wp-error-debug', ico:'🐛', title:'貼錯誤訊息求解', cat:'devprompt', type:'ai', price:0, perUse:10,
  desc:'錯誤訊息整段貼、不要轉述，那是它定位問題的全部線索。',
  fields:[{key:'action',type:'text',label:'執行的指令 / 動作',ph:'例：npm run build'},{key:'env',type:'text',label:'作業系統 / 版本',ph:'例：macOS 15, Node 22'},{key:'error',type:'textarea',label:'錯誤訊息（原封不動貼上）',ph:'貼上完整錯誤訊息'}],
  prompt:v=>`執行 ${v.action} 時出現這段錯誤，環境是 ${v.env}。先判斷這是什麼類型的問題，再給解法。錯誤訊息如下：\n${v.error}` },
{ id:'wp-single-change', ico:'🎯', title:'一次只改一個地方', cat:'devprompt', type:'ai', price:0, perUse:10,
  desc:'限制範圍加上要它列改動處，出問題時找得回來。',
  fields:[{key:'target',type:'text',label:'明確的檔案 / 函式',ph:'例：utils/formatDate.ts'},{key:'task',type:'text',label:'要做的一件事',ph:'例：支援西元轉民國年'}],
  prompt:v=>`只改 ${v.target} 這一個地方，做 ${v.task}。其他檔案、其他功能都不要動。改完列出你動了哪幾行。` },
{ id:'wp-plan-first', ico:'🗺️', title:'讓它先列計畫再動手', cat:'devprompt', type:'ai', price:0, perUse:10,
  desc:'拆步驟分次問，跟叫它「一步一步思考」是兩回事，前者才有用。',
  fields:[{key:'feature',type:'text',label:'要做的功能',ph:'例：加上深色模式'}],
  prompt:v=>`我要做 ${v.feature}。先給我實作計畫：要改哪些檔案、每個檔案做什麼、有沒有會影響到現有功能的地方。計畫我確認之後你再開始寫。` },
{ id:'wp-explain-code', ico:'📖', title:'解釋別人寫的程式碼', cat:'devprompt', type:'ai', price:0, perUse:10,
  desc:'先整體再逐段，允許它說不確定，比逼它猜答案安全。',
  fields:[{key:'code',type:'textarea',label:'程式碼',ph:'貼上要解釋的程式碼'}],
  prompt:v=>`解釋下面這段程式碼在做什麼。先用三句話講整體目的，再逐段說明。看不懂或需要更多上下文才能判斷的地方，直接說不確定，不要猜。\n\n${v.code}` },
{ id:'wp-apps-script', ico:'📜', title:'寫 Google Apps Script', cat:'devprompt', type:'ai', price:0, perUse:12,
  desc:'要求「可以直接貼進編輯器的完整程式碼」，不要片段拼湊。',
  fields:[{key:'sheetName',type:'text',label:'試算表名稱',ph:'例：訂單管理'},{key:'source',type:'text',label:'來源分頁',ph:'例：原始資料'},{key:'condition',type:'text',label:'篩選條件',ph:'例：狀態為已出貨'},{key:'target',type:'text',label:'目標分頁',ph:'例：已完成'}],
  prompt:v=>`在 Google Apps Script 裡寫一個函式：讀取試算表 ${v.sheetName} 的 ${v.source}，把 ${v.condition} 的資料列複製到 ${v.target}。請加上錯誤處理，並在每個關鍵步驟寫一行註解。給我可以直接貼進編輯器的完整程式碼。` },
{ id:'wp-n8n-flow', ico:'🔗', title:'設計 n8n 工作流程', cat:'devprompt', type:'ai', price:0, perUse:12,
  desc:'先要節點清單再要 JSON，順序錯了在畫面上比較好改。',
  fields:[{key:'trigger',type:'text',label:'觸發條件',ph:'例：表單送出時'},{key:'source',type:'text',label:'資料來源',ph:'例：Google Sheets'},{key:'format',type:'text',label:'處理成的格式',ph:'例：JSON物件'},{key:'dest',type:'text',label:'目的地',ph:'例：Slack頻道通知'}],
  prompt:v=>`我要用 n8n 做一條流程：當 ${v.trigger} 發生時，去 ${v.source} 拿資料，處理成 ${v.format}，送到 ${v.dest}。這一輪只要節點清單和連接順序，每個節點說明設定什麼。JSON 等順序確認後再給。` },
{ id:'wp-regex', ico:'🔡', title:'寫正規表達式', cat:'devprompt', type:'ai', price:0, perUse:10,
  desc:'正例反例各給幾個，才擋得住抓太多的常見錯誤。',
  fields:[{key:'target',type:'text',label:'要抓的東西',ph:'例：台灣手機號碼'},{key:'positive',type:'textarea',label:'應該比對到的例子',ph:'例：0912345678'},{key:'negative',type:'textarea',label:'不應該比對到的例子',ph:'例：091234567（少一碼）'}],
  prompt:v=>`寫一個正規表達式，比對 ${v.target}。下面是應該比對到的例子和不應該比對到的例子：\n正例：${v.positive}\n反例：${v.negative}\n給我表達式，並逐段說明每個部分在做什麼。` },
{ id:'wp-test-data', ico:'🧪', title:'產生測試資料', cat:'devprompt', type:'ai', price:0, perUse:8,
  desc:'指定邊界情況，測試資料的價值就在那些不漂亮的。',
  fields:[{key:'count',type:'text',label:'筆數',ph:'例：20'},{key:'columns',type:'text',label:'欄位清單',ph:'例：姓名,Email,註冊日期,金額'}],
  prompt:v=>`產生 ${v.count} 筆測試資料，欄位是 ${v.columns}。要包含這些邊界情況：空值、超長字串、特殊符號、日期跨年。輸出成 CSV。` },
{ id:'wp-refactor', ico:'♻️', title:'重構但不改行為', cat:'devprompt', type:'ai', price:0, perUse:10,
  desc:'對外行為不能變是重構的定義，要它自己說明為什麼沒影響。',
  fields:[{key:'goal',type:'text',label:'重構目標',ph:'例：更好讀、減少重複'},{key:'code',type:'textarea',label:'程式碼',ph:'貼上要重構的程式碼'}],
  prompt:v=>`重構下面這段程式碼，目標是 ${v.goal}。對外的輸入輸出行為完全不能變。改完列出你做了哪些調整，以及為什麼這樣改不會影響行為。\n\n${v.code}` },
{ id:'wp-api-integrate', ico:'🔌', title:'寫 API 串接', cat:'devprompt', type:'ai', price:0, perUse:12,
  desc:'先問清楚認證與速率限制，避免寫完才發現整套要重做。',
  fields:[{key:'service',type:'text',label:'服務名稱',ph:'例：LINE Notify'},{key:'feature',type:'text',label:'功能',ph:'例：推播訂單通知'}],
  prompt:v=>`我要串 ${v.service} 的 ${v.feature} API。先告訴我需要哪些認證資訊、有沒有速率限制、失敗時會回什麼。這些確認完再給我串接的程式碼。` },
{ id:'wp-sql-query', ico:'🗃️', title:'產生 SQL 查詢', cat:'devprompt', type:'ai', price:0, perUse:12,
  desc:'把表結構貼給它，不要讓它猜欄位名，順便問效能。',
  fields:[{key:'schema',type:'textarea',label:'資料表結構',ph:'例：orders(id, user_id, amount, created_at)'},{key:'need',type:'text',label:'查詢需求',ph:'例：找出上月消費超過1000元的用戶'}],
  prompt:v=>`資料表結構如下：\n${v.schema}\n我要查 ${v.need}。給我 SQL，並說明這個查詢大概會掃多少資料、有沒有需要加索引的欄位。` },
{ id:'wp-code-security', ico:'🔒', title:'檢查程式碼的安全問題', cat:'devprompt', type:'ai', price:0, perUse:12,
  desc:'指定要檢查的面向，連沒問題的也回報，確保它真的看過。',
  fields:[{key:'code',type:'textarea',label:'程式碼',ph:'貼上要檢查的程式碼'}],
  prompt:v=>`檢查下面這段程式碼有沒有安全問題，重點看：使用者輸入有沒有驗證、有沒有把密鑰寫死在程式裡、錯誤訊息會不會洩漏內部資訊。每個問題說明風險是什麼、怎麼改。沒問題的項目也講一聲。\n\n${v.code}` },
{ id:'wp-commit-msg', ico:'📝', title:'寫 commit message', cat:'devprompt', type:'ai', price:0, perUse:8,
  desc:'指定格式與字數，讓紀錄跟團隊既有風格一致。',
  fields:[{key:'diff',type:'textarea',label:'變更內容 / diff',ph:'貼上變更說明或 diff'}],
  prompt:v=>`根據下面的變更內容寫一則 commit message。格式：第一行是類型加一句摘要，不超過 50 字；空一行；接下來列出改了什麼和為什麼。\n\n${v.diff}` },

/* ========== vocus：行銷貼文與社群經營（8組） ========== */
{ id:'wp-multiplatform', ico:'📲', title:'把一篇貼文改成多平台版本', cat:'copy', type:'ai', price:0, perUse:12,
  desc:'核心訊息要一致，不要為了配合平台語氣就把重點改掉。',
  fields:[{key:'post',type:'textarea',label:'原文貼文',ph:'貼上原始貼文內容'}],
  prompt:v=>`把下面這篇貼文改成三個版本：Threads 版（200字內、口語）、LinkedIn 版（正式、加一個提問結尾）、IG 版（分行短句、開頭要抓住人）。三個版本的核心訊息要一致，不要各講各的。\n\n${v.post}` },
{ id:'wp-title-variants', ico:'🏷️', title:'下標題給多個版本', cat:'copy', type:'ai', price:0, perUse:10,
  desc:'指定各種類型各幾個，一次要多版本、挑的成本比重下一次低。',
  fields:[{key:'count',type:'text',label:'標題數量',ph:'例：6'},{key:'audience',type:'text',label:'讀者對象',ph:'例：新手爸媽'},{key:'focus',type:'text',label:'讀者最在意什麼',ph:'例：省時間、不會出錯'},{key:'summary',type:'textarea',label:'文章重點',ph:'簡述文章內容'}],
  prompt:v=>`幫這篇文章想 ${v.count} 個標題，讀者是 ${v.audience}，他們最在意 ${v.focus}。一半用問句、一半放數字，涵蓋講結果與講痛點的角度。每個標題控制在20字內。\n\n${v.summary}` },
{ id:'wp-edm-subject', ico:'📬', title:'寫 EDM 主旨列', cat:'copy', type:'ai', price:0, perUse:8,
  desc:'18字是手機版實際限制，也擋掉「限時」「最後機會」這類字眼。',
  fields:[{key:'count',type:'text',label:'主旨數量',ph:'例：5'},{key:'list',type:'text',label:'收件人描述',ph:'例：過去半年有購買紀錄的會員'},{key:'summary',type:'textarea',label:'信件內容摘要',ph:'簡述本封信要說的事'}],
  prompt:v=>`幫這封 EDM 想 ${v.count} 個主旨，收件人是 ${v.list}。每個都不要超過18個字（手機版會截斷），不要用「限時」「最後機會」這類促銷字眼。信件內容：${v.summary}` },
{ id:'wp-quote-extract', ico:'✂️', title:'從長文抽社群短句', cat:'copy', type:'ai', price:0, perUse:8,
  desc:'不要總結句，要脫離上下文也看得懂、有具體資訊的句子。',
  fields:[{key:'count',type:'text',label:'句數',ph:'例：5'},{key:'article',type:'textarea',label:'文章全文',ph:'貼上文章內容'}],
  prompt:v=>`從下面這篇文章裡挑 ${v.count} 句可以單獨拿出來當社群貼文的句子。要求：脫離上下文也看得懂、有具體資訊不是空話、不要是總結句。直接引用原文，不要改寫。\n\n${v.article}` },
{ id:'wp-product-copy-full', ico:'🛍️', title:'寫產品文案（完整版）', cat:'copy', type:'ai', price:0, perUse:12,
  desc:'角色、對象、賣點、語氣、字數五個都給齊，換個產品才不能亂套。',
  fields:[{key:'category',type:'text',label:'產品類型',ph:'例：保養品'},{key:'target',type:'text',label:'目標對象',ph:'例：30歲上班族女性'},{key:'benefit',type:'text',label:'主打賣點',ph:'例：一瓶搞定保濕跟抗老'},{key:'tone',type:'text',label:'語氣',ph:'例：專業但親切'},{key:'wordCount',type:'text',label:'字數上限',ph:'例：150字'},{key:'specs',type:'textarea',label:'產品規格與特色',ph:'例：添加玻尿酸與維他命C，敏感肌可用'}],
  prompt:v=>`你是 ${v.category} 電商的文案。寫一段商品描述，對象是 ${v.target}，重點放在 ${v.benefit}，語氣 ${v.tone}，控制在 ${v.wordCount} 內。產品資訊：${v.specs}` },
{ id:'wp-competitor-copy', ico:'🔬', title:'分析競品文案', cat:'copy', type:'ai', price:0, perUse:12,
  desc:'最後指出三家都沒講的角度，那才是你能切進去的位置。',
  fields:[{key:'competitors',type:'textarea',label:'三個同類產品的文案',ph:'貼上三份競品文案'}],
  prompt:v=>`下面是三個同類產品的文案。分析每一個主打什麼賣點、對誰說話、用什麼語氣，做成表格。最後指出三家都沒有講的角度有哪些。\n\n${v.competitors}` },
{ id:'wp-comment-template', ico:'💬', title:'寫回覆留言的模板', cat:'copy', type:'ai', price:0, perUse:10,
  desc:'長短兩版都要，實際回覆時情況不一樣，一次要齊比較快。',
  fields:[{key:'scenario',type:'text',label:'情境',ph:'例：IG貼文下方的留言'},{key:'tone',type:'text',label:'語氣',ph:'例：活潑親切'}],
  prompt:v=>`幫我寫 ${v.scenario} 的留言回覆模板，要三種版本：正面留言、提問、負面留言。每種給兩句話的版本和一句話的版本。語氣 ${v.tone}，不要用「感謝您的支持」這類罐頭句。` },
{ id:'wp-content-calendar', ico:'🗓️', title:'產內容行事曆', cat:'copy', type:'ai', price:0, perUse:14,
  desc:'「要導向哪個行動」逼它想目的，避免十二則貼文湊不成一件事。',
  fields:[{key:'theme',type:'text',label:'核心主題',ph:'例：秋季新品上市'}],
  prompt:v=>`幫我排下個月的社群內容行事曆，一週三則，主題圍繞 ${v.theme}。每則寫：日期、主題一句話、內容形式（圖文／短影音／純文字）、要導向哪個行動。做成表格。` },
{ id:'td20260919-deai-reader-rewrite', ico:'🪄', title:'去AI味改寫', cat:'deai', type:'ai', price:0, perUse:10,
  desc:'Threads上瘋傳的一句話咒語，站在讀者的閱讀感受重寫，去掉教科書式的AI腔調。',
  fields:[{key:'content',type:'textarea',label:'要改寫的文字',ph:'貼上想去除AI感的文字'}],
  prompt:v=>`請只站在讀者的閱讀感受來改寫這段文字，不要最佳化、不要教學感、不要 AI 味，只求好讀、自然，像人寫的文字。內容如下：\n\n${v.content}` },
{ id:'td20260919-thesis-dumb-explain', ico:'🎓', title:'論文白話講解', cat:'thesis', type:'ai', price:0, perUse:12,
  desc:'逼AI用大白話解釋論文在幹嘛，特別是模型跟實證部分，看不懂的論文先丟這個。',
  fields:[{key:'paper',type:'textarea',label:'論文內容或摘要',ph:'貼上論文全文、摘要或關鍵段落'}],
  prompt:v=>`我是一名智力低下的博士生，我想學習一下這篇論文，請用傻子都能懂的語言詳細給我講一下這篇文章怎麼做的，特別是模型和實證方面。論文內容如下：\n\n${v.paper}` },
{ id:'thesis-litreview-purpose', ico:'🌷', title:'找出文獻回顧真正的目的', cat:'thesis', type:'ai', price:0, perUse:12,
  desc:'文獻回顧寫完了，但不確定夠不夠支撐「為什麼這個研究值得做」，讓AI幫你檢查論證有沒有缺口。',
  fields:[{key:'lit',type:'textarea',label:'研究主題與文獻回顧',ph:'貼上你的研究主題，以及文獻回顧的內容'}],
  prompt:v=>`以下是我的研究主題與文獻回顧。\n\n請協助我分析：\n這些文獻是否已經足以說明「為什麼我的研究值得做」？\n\n如果沒有，請指出還缺少哪些論證。\n\n${v.lit}` },
{ id:'thesis-research-gap', ico:'🌷', title:'找出研究缺口', cat:'thesis', type:'ai', price:0, perUse:12,
  desc:'不要AI直接幫你編一個研究缺口，而是用提問引導你自己看出文獻回顧裡還沒被回答的問題在哪。',
  fields:[{key:'lit',type:'textarea',label:'文獻回顧內容',ph:'貼上你的文獻回顧全文'}],
  prompt:v=>`以下是我的文獻回顧。\n\n請不要直接幫我寫研究缺口，而是協助我分析：\n\n1. 哪些研究已經回答了？\n2. 哪些問題仍然沒有被回答？\n3. 哪些地方最有機會形成研究缺口？\n\n請以分析與提問的方式引導我思考。\n\n${v.lit}` },
{ id:'thesis-defense-committee-check', ico:'🌷', title:'檢查第二章的說服力', cat:'thesis', type:'ai', price:0, perUse:12,
  desc:'讓AI扮演口試委員，只看你的第二章文獻回顧，直接判斷這個研究值不值得做，哪裡說服力不夠。',
  fields:[{key:'ch2',type:'textarea',label:'第二章（文獻回顧）內容',ph:'貼上論文第二章／文獻回顧全文'}],
  prompt:v=>`請扮演我的論文口試委員。\n\n閱讀以下文獻回顧後，回答：\n如果只看第二章，你是否會認為這個研究值得做？\n\n如果答案是否定的，請具體指出原因，並告訴我哪些地方需要補強，才能更有說服力。\n\n${v.ch2}` },

/* ========== 簡報（2組，站內直接生成）========== */
{ id:'wp-slide-outline', ico:'📽️', title:'簡報逐頁大綱', cat:'slides', type:'ai', price:0, perUse:12,
  desc:'開會前臨時被叫上台，或提案截止前腦袋一片空白，先讓 AI 生出一份可以直接照著做的逐頁架構。',
  fields:[{key:'topic',type:'text',label:'簡報主題',ph:'例：新產品上市提案'},{key:'audience',type:'text',label:'聽眾/場合',ph:'例：跟主管報告，10分鐘簡短版'}],
  prompt:v=>`我要做一份主題是「${v.topic}」的簡報，聽眾/場合是：${v.audience}。請幫我列出逐頁大綱，每頁包含：頁面標題、這頁要傳達的核心訊息（1句話）、建議放的內容重點（條列3點內）。最後給我開場與結尾該怎麼說的建議。` },
{ id:'wp-slide-page-copy', ico:'🗂️', title:'單頁簡報文案精煉', cat:'slides', type:'ai', price:0, perUse:10,
  desc:'把落落長的會議記錄、報告草稿丟進去，一頁 PPT 塞不下的內容瞬間變成「標題＋3個重點」。',
  fields:[{key:'raw',type:'textarea',label:'原始雜亂內容',ph:'貼上你想放進這一頁投影片、但還很雜亂的文字'}],
  prompt:v=>`把以下內容整理成一張投影片的格式：一個吸睛的標題（15字內），下面3個條列重點（每點20字內，動詞開頭），適合直接貼進簡報軟體。原始內容：\n\n${v.raw}` },

/* ========== 數據分析圖表（2組，站內直接生成）========== */
{ id:'wp-chart-suggest', ico:'📈', title:'數據該用什麼圖表', cat:'dataviz', type:'ai', price:0, perUse:10,
  desc:'手上一堆數字不知道畫成長條圖還是折線圖才對，讓 AI 先判斷再說，省得畫完被打槍重做。',
  fields:[{key:'data',type:'textarea',label:'資料說明或貼上數字',ph:'例：過去12個月的月營收、新客/舊客佔比、各產品線銷售額...'}],
  prompt:v=>`以下是我手上的數據，請告訴我：1) 最適合用哪種圖表呈現（長條/折線/圓餅/散佈/熱力圖...並說明原因），2) 這份數據最值得凸顯的1-2個重點洞察是什麼，3) 圖表的標題該怎麼下。資料如下：\n\n${v.data}` },
{ id:'wp-dashboard-summary', ico:'📊', title:'KPI 數字轉主管摘要', cat:'dataviz', type:'ai', price:0, perUse:12,
  desc:'把後台報表的一堆數字，變成主管一眼看懂的重點摘要，不用自己想怎麼講故事。',
  fields:[{key:'kpi',type:'textarea',label:'KPI 數字',ph:'例：本月訂單1200筆(+15%)，客單價850元(-3%)，退貨率2.1%(+0.4%)...'}],
  prompt:v=>`以下是本期的 KPI 數字，請幫我寫成一段給主管看的重點摘要（150字內），先講整體結論好壞、再點出1-2個需要注意的異常數字、最後給1個可能的行動建議。數字如下：\n\n${v.kpi}` },

/* ========== 公文撰寫檢查（2組，站內直接生成）========== */
{ id:'wp-official-draft', ico:'📜', title:'公文初稿產生', cat:'official', type:'ai', price:0, perUse:12,
  desc:'機關/學校/里辦公室行政人員最常遇到的痛點：把口語事由變成符合公文格式的正式初稿。',
  fields:[{key:'subject',type:'text',label:'事由/主旨',ph:'例：申請下學期教室借用'},{key:'detail',type:'textarea',label:'內容要點（口語描述即可）',ph:'例：想借用活動中心3樓會議室，時間是每週三下午2-4點，用途是社團練習'}],
  prompt:v=>`請幫我把以下內容寫成正式公文格式的初稿，包含「主旨」「說明」兩段，用詞符合公文慣用語（如：檢陳、擬辦、惠予同意等），語氣正式但不冗長。事由：${v.subject}。內容要點：${v.detail}` },
{ id:'wp-official-check', ico:'🔍', title:'公文用詞檢查', cat:'official', type:'ai', price:0, perUse:10,
  desc:'公文寫好了但不確定用詞對不對、會不會被退件，貼上去讓 AI 抓語病跟不夠正式的地方。',
  fields:[{key:'draft',type:'textarea',label:'貼上你的公文草稿',ph:'貼上完整的公文內容'}],
  prompt:v=>`請幫我檢查以下公文草稿，指出：1) 用詞是否符合公文慣用語規範（口語化的地方要改成正式用語）、2) 有沒有語病或邏輯不順的句子、3) 格式上（主旨/說明分段）是否完整。請逐項列出問題並給出修改建議，不用整篇重寫。草稿如下：\n\n${v.draft}` },

/* ========== 精選自 Prompts AI指令庫 prompts.tw（13組，首頁熱門指令，個別複製，依站方條款標註來源）========== */
{ id:'ptw-fanti-rewrite', models:['claude','chatgpt','gemini'], ico:'🀄', title:'繁中潤稿（去簡體化）', cat:'worklife', type:'ai', price:0, perUse:12,
  desc:'把含中國用語/簡體翻譯腔的文字轉成台灣自然繁體中文，附修改對照清單方便核查。',
  fields:[{key:'content',type:'textarea',label:'待潤稿內容',ph:'例：这个产品的质量很好，信息很全，视频也很清晰。'},{key:'style',type:'text',label:'文體類型',ph:'例：新聞稿、商品介紹、社群文案、學術文章'},{key:'keep',type:'text',label:'需保留的特定用詞（無則留空）',ph:'例：品牌名、專有名詞'}],
  prompt:v=>`你是台灣中文編輯與品牌在地化顧問，專精簡中轉繁中台灣用語轉換與文字語感調整。請將以下文字改寫為台灣自然繁體中文，並輸出修改對照清單：\n\n待潤稿內容：${v.content}\n文體類型：${v.style||'一般文章'}\n需保留的特定用詞：${v.keep||'無'}\n\n潤稿規則：\n一、詞彙替換（常見對照，依文意靈活處理）\n   視頻→影片、信息→資訊、質量→品質、軟件→軟體、硬件→硬體\n   打印→列印、用戶→使用者、界面→介面、聯系→聯繫、文件→檔案\n   實現→達成（視情境）、優化→改善（視情境）、關注→訂閱（視情境）\n   整體上→整體而言、非常→相當（視情境）、体验→體驗\n\n二、語序調整（台灣書面語習慣）\n   - 避免過多「的」字疊加，精簡定語結構\n   - 主動語態優先，減少「被」字句\n   - 語氣助詞視文體決定保留或調整\n\n三、台灣在地特有詞彙\n   如涉及地名、機構名、職稱等，一律換為台灣通用說法\n\n輸出格式：\n1. 潤稿後全文（依文體語氣，讀起來自然）\n2. 修改清單（格式：原文詞 → 修改詞，逐行列出）\n3. 如有保留詞請原樣保留，不做替換` },
{ id:'ptw-xuece-essay', models:['claude','chatgpt'], ico:'📝', title:'學測國寫作文批改', cat:'assessment', type:'ai', price:0, perUse:12,
  desc:'依大考中心國寫評分向度幫學生作文打分數並給修改建議。',
  fields:[{key:'essay',type:'textarea',label:'作文全文',ph:'貼上要批改的作文全文'}],
  prompt:v=>`你是高中國文老師。請依大考中心國寫評分向度，為以下作文評分（含各向度分數與總分）並給出修改建議：\n\n${v.essay}` },
{ id:'ptw-resume-rewrite', models:['claude','chatgpt'], ico:'💼', title:'求職履歷自傳改寫', cat:'worklife', type:'ai', price:0, perUse:12,
  desc:'依應徵職缺把普通自傳改成有亮點、量化成果、符合台灣求職習慣的版本。',
  fields:[{key:'job',type:'text',label:'應徵職缺',ph:'例：行銷企劃專員'},{key:'bio',type:'textarea',label:'你的自傳草稿',ph:'例：我個性活潑、喜歡學習，做事認真負責。'}],
  prompt:v=>`你是資深 HR。請依下列職缺，把我的自傳改寫成有亮點、量化成果、符合台灣求職習慣的版本：\n\n職缺:${v.job}\n我的自傳:${v.bio}` },
{ id:'ptw-polish-text', models:['claude','chatgpt'], ico:'✨', title:'文字潤飾', cat:'worklife', type:'ai', price:0, perUse:10,
  desc:'把口語、鬆散的句子改得更通順專業，保留原意。',
  fields:[{key:'text',type:'textarea',label:'原始文字',ph:'例：這個產品真的很好用，我覺得應該很多人會喜歡，大家可以試試看。'}],
  prompt:v=>`請潤飾以下文字，讓它更通順、專業，保留原意與重點：\n\n${v.text}` },
{ id:'ptw-seo-outline', models:['gemini','chatgpt','claude'], ico:'🔍', title:'SEO 文章大綱產生（繁中）', cat:'worklife', type:'ai', price:0, perUse:12,
  desc:'給一個關鍵字，產出含 H2/H3 結構與搜尋意圖分析的繁中文章大綱。',
  fields:[{key:'keyword',type:'text',label:'目標關鍵字',ph:'例：ChatGPT 教學'}],
  prompt:v=>`你是 SEO 內容策略師。請依關鍵字「${v.keyword}」，產出一篇繁體中文文章的完整大綱，包含搜尋意圖分析、H2/H3 結構與每段重點。` },
{ id:'ptw-explain-simple', models:['chatgpt','gemini'], ico:'🧒', title:'用小學生能懂的方式解釋', cat:'teach', type:'ai', price:0, perUse:8,
  desc:'把複雜概念講到秒懂，備課或跟學生解釋艱澀名詞很好用。',
  fields:[{key:'topic',type:'text',label:'要解釋的概念',ph:'例：量子電腦'}],
  prompt:v=>`請用小學生也能聽懂的方式，白話解釋：${v.topic}` },
{ id:'ptw-study-portfolio', models:['chatgpt','claude'], ico:'🎓', title:'學習歷程自述產生', cat:'teach', type:'ai', price:0, perUse:12,
  desc:'依社團、競賽經歷生出有反思深度、符合大學申請的學習歷程自述，避免流水帳。',
  fields:[{key:'exp',type:'textarea',label:'你的經歷',ph:'例：參加機器人社三年，帶隊比賽得到全國第三名。'}],
  prompt:v=>`你是高中升學輔導老師。請依我的經歷，寫一段有反思深度、展現學習動機與成長、符合大學招生重視的學習歷程自述（避免流水帳、避免誇大）：\n\n經歷：${v.exp}` },
{ id:'ptw-xiaohongshu', models:['chatgpt','gemini'], ico:'📕', title:'小紅書台灣版貼文', cat:'copy', type:'ai', price:0, perUse:10,
  desc:'小紅書語感、台灣用詞的種草文，含標題與 hashtag。',
  fields:[{key:'product',type:'text',label:'商品/主題',ph:'例：平價保濕精華'}],
  prompt:v=>`你是小紅書內容創作者，但全程使用台灣用語（如：影片、資訊、品質）。請為商品「${v.product}」寫一篇有種草感的貼文，包含吸睛標題、生活痛點、3 個亮點、使用心得與 5 個 hashtag。` },
{ id:'ptw-shopee-title', models:['chatgpt','claude','gemini'], ico:'🛒', title:'蝦皮商品標題生成', cat:'copy', type:'ai', price:0, perUse:10,
  desc:'填入商品與賣點，生 5 組符合蝦皮搜尋習慣的高點擊標題。',
  fields:[{key:'product',type:'text',label:'商品',ph:'例：無線藍牙耳機'},{key:'features',type:'text',label:'主要賣點',ph:'例：主動降噪,續航30小時,IPX5防水'},{key:'tone',type:'text',label:'語氣風格',ph:'例：促銷強烈'}],
  prompt:v=>`你是專精台灣電商的文案專家。請為我在「蝦皮」上架的商品撰寫 5 組高點擊率商品標題。\n\n商品:${v.product}\n主要賣點:${v.features}\n語氣風格:${v.tone}\n\n規則:\n- 每組標題不超過 30 個字\n- 符合 蝦皮 搜尋與排版習慣，適度使用關鍵字與符號\n- 真實、不浮誇不實\n請以編號列出，並標註主打關鍵字。` },
{ id:'ptw-title-gen', models:['chatgpt','claude'], ico:'💡', title:'下標題', cat:'copy', type:'ai', price:0, perUse:8,
  desc:'一次想 5 個吸睛標題。',
  fields:[{key:'content',type:'textarea',label:'內容說明',ph:'例：介紹如何用 AI 工具在30分鐘內完成一週的社群貼文規劃'}],
  prompt:v=>`請為以下內容想 5 個吸睛、精準的標題：\n\n${v.content}` },
{ id:'ptw-translate-en', models:['chatgpt','gemini'], ico:'🌐', title:'翻譯成英文', cat:'worklife', type:'ai', price:0, perUse:8,
  desc:'把中文翻成自然道地的英文，不是直譯。',
  fields:[{key:'text',type:'textarea',label:'要翻譯的中文',ph:'例：我們期待與您建立長期合作關係。'}],
  prompt:v=>`請把以下文字翻譯成自然、道地的英文（非直譯）：\n\n${v.text}` },
{ id:'ptw-oneline-summary', models:['chatgpt','gemini'], ico:'🎯', title:'一句話總結', cat:'worklife', type:'ai', price:0, perUse:8,
  desc:'把一大段文字濃縮成一句話重點。',
  fields:[{key:'content',type:'textarea',label:'要總結的內容',ph:'貼上你要總結的段落'}],
  prompt:v=>`請用一句話總結以下內容的核心重點：\n\n${v.content}` },
{ id:'ptw-dcard-post', models:['chatgpt','grok'], ico:'💬', title:'Dcard 貼文（不像廣告）', cat:'copy', type:'ai', price:0, perUse:10,
  desc:'有真人感、會被推爆又不像業配的貼文語氣。',
  fields:[{key:'topic',type:'text',label:'貼文主題',ph:'例：用 AI 工具後上班輕鬆很多'}],
  prompt:v=>`請以一般使用者的真實口吻，為主題「${v.topic}」寫一篇 Dcard 貼文：有個人經驗與情緒、會引起共鳴或討論，自然不刻意，絕對不要像業配或廣告。` },
{ id:'ptw-fb-ad-aida', ico:'📣', title:'FB 廣告文案（AIDA 架構）', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude'],
  desc:'依注意-興趣-渴望-行動四段架構生成廣告短文，開頭吸睛、結尾有明確行動呼籲。',
  fields:[{key:'product',type:'text',label:'產品/服務',ph:'例：線上英文家教課'}],
  prompt:v=>`你是 FB 廣告文案專家。請依 AIDA（Attention 注意、Interest 興趣、Desire 渴望、Action 行動）為產品「${v.product}」撰寫一則廣告文案，開頭一句要能立刻吸睛，結尾要有明確行動呼籲。` },
{ id:'ptw-fix-typo', ico:'✔️', title:'錯字與文法檢查', cat:'worklife', type:'ai', price:0, perUse:8, models:['claude','chatgpt'],
  desc:'找出並修正錯字、文法問題，條列列出改了哪些地方。',
  fields:[{key:'text',type:'textarea',label:'待檢查文字',ph:'例：這份報告的結論與原先計劃的一至，請各部門確認。'}],
  prompt:v=>`請檢查並修正以下文字的錯字與文法，並條列你改了哪些：\n\n${v.text}` },
{ id:'ptw-tax-qa', ico:'🧾', title:'報稅問題白話問答', cat:'life', type:'ai', price:0, perUse:10, models:['chatgpt','gemini'],
  desc:'把綜所稅、扣除額、列舉vs標準這類問題用白話問清楚，附常見錯誤提醒。',
  fields:[{key:'q',type:'textarea',label:'你的報稅問題',ph:'例：我是小資上班族，列舉扣除額和標準扣除額怎麼選比較划算？'}],
  prompt:v=>`你是熟悉台灣稅制的顧問。請用白話回答我的報稅問題，並提醒常見錯誤與可合法抵減的項目：\n\n問題：${v.q}` },
{ id:'ptw-explain-term', ico:'📖', title:'名詞解釋', cat:'teach', type:'ai', price:0, perUse:8, models:['chatgpt','gemini'],
  desc:'白話解釋名詞並舉一個生活化的例子，適合備課或自己惡補知識。',
  fields:[{key:'term',type:'text',label:'名詞',ph:'例：通膨'}],
  prompt:v=>`請用白話解釋這個名詞，並舉一個生活化的例子：${v.term}` },
{ id:'ptw-formal-tone', ico:'🎩', title:'改成正式語氣', cat:'worklife', type:'ai', price:0, perUse:8, models:['claude','chatgpt'],
  desc:'把口語改成正式有禮、適合商務或公文的版本。',
  fields:[{key:'text',type:'textarea',label:'原始文字',ph:'例：這個案子我覺得沒問題，我來負責就好'}],
  prompt:v=>`請把以下文字改寫成正式、有禮、適合商務或公文的語氣：\n\n${v.text}` },
{ id:'ptw-excel-formula', ico:'📊', title:'Excel／試算表公式產生', cat:'worklife', type:'ai', price:0, perUse:10, models:['chatgpt','gemini'],
  desc:'說需求，給公式＋淺白中文解釋，不用自己背函數。',
  fields:[{key:'need',type:'textarea',label:'你的需求',ph:'例：我要算 A 欄是「已付款」的 B 欄金額加總。'}],
  prompt:v=>`你是 Excel／Google 試算表專家。請依我的需求給出可直接使用的公式，並用淺白中文解釋每段在做什麼、如何套用：\n\n需求：${v.need}` },
{ id:'ptw-decision-help', ico:'🤔', title:'幫我做決定', cat:'life', type:'ai', price:0, perUse:10, models:['claude','chatgpt'],
  desc:'分析各選項利弊，給一個明確建議與理由，不用自己糾結。',
  fields:[{key:'situation',type:'textarea',label:'你在猶豫的事',ph:'例：要換工作還是繼續待在現在的公司。'}],
  prompt:v=>`我在猶豫：${v.situation}請幫我分析各選項的利弊，並給一個明確建議與理由。` },
{ id:'ptw-threads-hook', ico:'🪝', title:'Threads 貼文鉤子產生', cat:'copy', type:'ai', price:0, perUse:10, models:['gemini','grok','chatgpt'],
  desc:'生 10 組會讓人停下來想看下去的開頭第一句，口語、台灣用法。',
  fields:[{key:'topic',type:'text',label:'貼文主題',ph:'例：上班族用 AI 提升效率'}],
  prompt:v=>`請為主題「${v.topic}」生成 10 組 Threads 貼文的開頭鉤子，要能讓人停下來想看下去，語氣口語、台灣用法。` },

/* ========== 長篇主題自製（9組，參考 prompts.tw 熱門分類的用途構想，文字與範例自己重寫，非原文照搬）========== */
{ id:'orig-diet-myth', ico:'🥗', title:'飲食迷思破解', cat:'life', type:'ai', price:0, perUse:10, models:['chatgpt','claude','grok'],
  desc:'請AI用營養師口吻破解常聽到的飲食說法，附科學依據跟更精準的講法，適合社群分享。三個AI服務的指令措辭有微調過。',
  fields:[{key:'myth',type:'text',label:'常聽到的飲食說法',ph:'例：睡前喝牛奶會變胖'}],
  prompt:{
    default:v=>`請你扮演一位台灣的執業營養師，用民眾聽得懂的方式破解這個飲食說法：「${v.myth}」。請用清楚的5個小標題分別回答：一、這個說法的可能來源。二、目前的科學證據怎麼說。三、如果有部分道理，誠實說明是哪部分。四、比較正確的做法。五、一句更精準好記的替代講法。語氣不要嘲諷相信這個說法的人，適合直接分享到社群。`,
    claude:v=>`你是台灣的執業營養師。請針對飲食說法「${v.myth}」，帶讀者一起思考它為什麼聽起來有道理、科學上站不站得住腳、有沒有部分是對的，最後給出更精準的說法。不用制式條列，用有邏輯脈絡的口吻自然帶出這五個層次即可，語氣溫和、不嘲諷相信這個說法的人，適合直接分享到社群。`,
    grok:v=>`你是台灣的執業營養師，但講話直接不囉嗦。針對「${v.myth}」這個說法，用最簡短的方式告訴我：這是真的、假的、還是半真半假？原因一句話講完，然後給我一句更準確、好記、可以直接發到社群嗆網路謠言的講法。不要長篇大論，但也不要嘲諷相信這說法的人。`
  } },
{ id:'orig-selling-oneliner', ico:'🎤', title:'商品賣點一句話產生器', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','grok'],
  desc:'一次生出8句不同切角的商品一句話賣點，直播喊單、限動封面都能用。三個AI服務的指令措辭有微調過。',
  fields:[{key:'product',type:'text',label:'商品名稱',ph:'例：電動頸部按摩儀'},{key:'benefit',type:'text',label:'核心賣點',ph:'例：15分鐘紓緩整天肩頸緊繃'},{key:'audience',type:'text',label:'主要客群',ph:'例：久坐辦公室的上班族'}],
  prompt:{
    default:v=>`你是台灣直播購物的文案高手。針對商品「${v.product}」，核心賣點是「${v.benefit}」，主要客群是「${v.audience}」，請用編號 1-8 產出 8 句不同切角的一句話賣點文案（每句控制在 30 字內），切角依序為：解決痛點、生活改變前後對比、划算感、跟其他產品比較、情感認同、數字佐證、口碑感、輕鬆幽默。`,
    claude:v=>`你是台灣直播購物的文案高手，很懂怎麼一句話就抓住觀眾的購買衝動。商品是「${v.product}」，核心賣點「${v.benefit}」，主要客群「${v.audience}」。請幫我想 8 句不同切角的一句話賣點（每句 30 字內），涵蓋解決痛點、前後對比、划算感、跟同類產品比較、情感認同、數字佐證、口碑感、幽默感這幾種角度，但不用機械地一種角度寫一句，可以自然發揮、甚至混搭幾種角度在同一句裡，只要整體 8 句夠多元就好。`,
    grok:v=>`商品：「${v.product}」，賣點：「${v.benefit}」，客群：「${v.audience}」。幫我寫 8 句直播喊單用的一句話賣點，每句 30 字內，要夠嗆、夠有記憶點，不要官腔、不要罐頭行銷話術，可以帶點自嘲或反差幽默。`
  } },
{ id:'orig-exam-motivation', ico:'🔥', title:'長期備考心理續航計畫', cat:'teach', type:'ai', price:0, perUse:12, models:['chatgpt','claude','grok'],
  desc:'幫長期備考的自己設計一套維持動力的具體方法，不是喊口號式的加油打氣。三個AI服務的指令措辭有微調過。',
  fields:[{key:'goal',type:'text',label:'考試目標',ph:'例：考取地方特考三等財稅行政'},{key:'duration',type:'text',label:'備考時間',ph:'例：8個月'},{key:'worry',type:'textarea',label:'目前最擔心的狀況',ph:'例：以前也是前兩個月很拼，後面就慢慢鬆懈甚至放棄'}],
  prompt:{
    default:v=>`你是專門陪考生走完長期備考的顧問。我的目標是「${v.goal}」，預計準備「${v.duration}」，目前最擔心的狀況是「${v.worry}」。請用 5 個小標題規劃一套維持動力的方法：一、身分認同宣言。二、月度里程碑設定。三、微型獎勵機制。四、低谷期應急方案。五、社會支持設計。用真誠的朋友語氣，不要講「加油你可以的」這種空話。`,
    claude:v=>`你是專門陪考生走完長期備考的顧問，很清楚動機會隨時間遞減這件事。我的目標是「${v.goal}」，預計要準備「${v.duration}」，目前最擔心的狀況是「${v.worry}」。請幫我規劃一套維持動力的方法，內容至少要涵蓋：怎麼把「準備考試」變成一種身分認同而不只是任務、怎麼把整個備考期拆成幾個可以慶祝的小目標、平常可以用哪些不花大錢的方式犒賞自己、真的完全沒動力的那一天要怎麼用最小的行動重新開始、以及怎麼讓身邊的人幫上忙而不是變成壓力來源。用像朋友一樣真誠的語氣，不要講「加油你可以的」這種沒有實際幫助的話。`,
    grok:v=>`我要準備「${v.goal}」，大概要拼「${v.duration}」，老實說我最怕的是：「${v.worry}」。別跟我講心靈雞湯，直接給我一套實際可行的動力維持方案——怎麼設定看得到的小里程碑、沒動力那天怎麼用最小動作重啟、身邊人怎麼幫我而不是唸我。講重點，不要廢話。`
  } },
{ id:'orig-course-sales-page', ico:'💪', title:'線上課程銷售頁文案', cat:'copy', type:'ai', price:0, perUse:14, models:['chatgpt','claude','grok'],
  desc:'把課程資訊變成一份完整的銷售頁文案，從痛點到價格與行動呼籲都有。三個AI服務的指令措辭有微調過。',
  fields:[{key:'course',type:'text',label:'課程名稱',ph:'例：上班族居家重訓入門課'},{key:'audience',type:'text',label:'適合對象',ph:'例：沒有器材、想在家練習的上班族'},{key:'outline',type:'textarea',label:'課程大致內容',ph:'例：分四個階段，從基礎動作到體態雕塑'},{key:'price',type:'text',label:'價格',ph:'例：NT$2,980'}],
  prompt:{
    default:v=>`你同時是這門課的老師，也懂銷售頁文案。課程「${v.course}」，適合「${v.audience}」，內容「${v.outline}」，定價「${v.price}」。請依序寫出這 8 個區塊：1.一句話核心承諾 2.三個痛點描述 3.不適合對象 4.具體成果（合理不誇大）5.課程預覽 6.老師自介 7.常見問題 8.價格與行動呼籲。提醒效果因人而異，不用醫療或誇大保證字眼。`,
    claude:v=>`你同時是這門課的老師，也很懂怎麼寫出讓人想付費的銷售頁。課程叫「${v.course}」，適合「${v.audience}」，內容大致是「${v.outline}」，定價「${v.price}」。請幫我寫一份銷售頁文案，架構上要有：一句話讓人秒懂這堂課解決什麼問題、幾個讓對的人會點頭認同的困擾描述、誠實說明什麼樣的人不適合上這堂課、上完之後具體會得到什麼（合理不誇大）、課程內容簡單預覽、老師自我介紹（有溫度不生硬）、幾個常見問題、最後是價格與行動呼籲。提醒我效果因人而異，不要用醫療或誇大保證的字眼。`,
    grok:v=>`課程「${v.course}」，賣給「${v.audience}」，內容是「${v.outline}」，賣「${v.price}」。寫一份不油膩、不誇大、讀起來像真人講話的銷售頁：一句話讓人秒懂在解決什麼問題、誠實講誰不適合買、上完真的會得到什麼、老師自介要有個性不要官方、抓幾個大家真的會問的問題、最後價格加一句直接的行動呼籲。不要用醫療或保證字眼。`
  } },
{ id:'orig-small-space-design', ico:'🏠', title:'小坪數空間規劃建議', cat:'life', type:'ai', price:0, perUse:12, models:['chatgpt','claude','grok'],
  desc:'針對你家的坪數和需求，給實用的小空間規劃建議，不是空泛的風格詞彙。三個AI服務的指令措辭有微調過。',
  fields:[{key:'layout',type:'text',label:'坪數與格局',ph:'例：16坪一房一廳，格局方正'},{key:'people',type:'text',label:'居住成員',ph:'例：一個人住，偶爾朋友留宿'},{key:'need',type:'text',label:'最在意的需求',ph:'例：收納要多、想要一個工作角落'}],
  prompt:{
    default:v=>`你是專門處理小坪數住宅的室內設計顧問。空間「${v.layout}」，住的人「${v.people}」，最在意「${v.need}」。請用 5 個小標題給建議：一、視覺放大策略（色彩/燈光）。二、動線優化。三、收納設計。四、一空間兩用途的做法。五、該避開的家具建材地雷。每點都附上原因。`,
    claude:v=>`你是專門處理小坪數住宅的室內設計顧問。我的空間是「${v.layout}」，住的人是「${v.people}」，我最在意的需求是「${v.need}」。請給我一份實用的規劃建議，內容包含：怎麼用顏色跟燈光讓空間看起來更大、動線可以怎麼調整會更順、收納可以怎麼藏、有沒有辦法讓同一個空間身兼兩種用途、選家具跟建材時要避開哪些地雷。每個建議都順便講一下背後的原因，不要只是條列名詞。`,
    grok:v=>`我家「${v.layout}」，住的人是「${v.people}」，最在意「${v.need}」。別給我「極簡風」「北歐風」這種空話，直接告訴我：哪些牆可以打掉、收納要怎麼藏才不會看起來亂、有什麼一物兩用的實際做法、買家具時最容易踩的坑是什麼。要具體到我今天就能去買東西的程度。`
  } },
{ id:'orig-mover-knowledge-post', ico:'📦', title:'搬家知識型貼文', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','grok'],
  desc:'把專業知識寫成讓人想收藏分享的社群貼文，不會太像業配。三個AI服務的指令措辭有微調過。',
  fields:[{key:'topic',type:'text',label:'貼文主題',ph:'例：搬家前一定要做的準備'},{key:'audience',type:'text',label:'目標讀者',ph:'例：第一次搬家的小家庭'}],
  prompt:{
    default:v=>`你是搬家公司的社群小編。主題「${v.topic}」，目標讀者「${v.audience}」。請寫一篇約200字的貼文，結構為：開頭一句有共鳴的話、中間3-5個實用乾貨重點、結尾自然引導留言或收藏。不要寫得太像推銷，語氣像朋友分享經驗。`,
    claude:v=>`你是搬家公司的社群小編，很會把專業知識寫成讓人想收藏分享的貼文。這次的主題是「${v.topic}」，目標讀者是「${v.audience}」。請寫一篇約200字的貼文，開頭用一句讓讀者有共鳴的話，中間給幾個實用的乾貨重點，最後很自然地引導讀者留言或收藏，不要寫得太像在推銷，語氣像朋友在分享經驗。`,
    grok:v=>`幫我寫一篇搬家公司的社群貼文，主題「${v.topic}」，讀者是「${v.audience}」。200字左右，開頭要夠嗆或夠意外讓人停下來看，中間給真材實料的乾貨，結尾不要硬推銷，語氣像老司機在跟你講幹話但講的都是真的。`
  } },
{ id:'orig-bnb-faq-kit', ico:'🛏️', title:'民宿常見問答整理', cat:'worklife', type:'ai', price:0, perUse:12, models:['chatgpt','claude','grok'],
  desc:'把入住退房、停車、早餐這類房客常問的問題整理成一問一答，可以直接貼進LINE官方帳號。三個AI服務的指令措辭有微調過。',
  fields:[{key:'name',type:'text',label:'民宿名稱',ph:'例：花蓮海邊小屋'},{key:'info',type:'textarea',label:'基本資訊',ph:'例：入住15:00、退房11:00、2個停車位、供應早餐、不可攜帶寵物'}],
  prompt:{
    default:v=>`你是幫民宿主人整理客服素材的助手。民宿「${v.name}」，基本資訊「${v.info}」。請把以下7類問題整理成Q&A：入住退房時間、停車、早餐、寵物、交通方式、加人加床、退訂政策。每則A控制在100字內，語氣親切像LINE聊天。`,
    claude:v=>`你是幫民宿主人整理客服素材的助手。民宿是「${v.name}」，基本資訊是「${v.info}」。請幫我把入住退房時間、停車、早餐、寵物、交通方式、加人加床、退訂政策這幾個房客最常問的問題，整理成一問一答的形式，每個答案控制在100字以內，語氣親切、像在LINE上跟房客聊天，讓房客看完不用再追問。`,
    grok:v=>`民宿「${v.name}」，資訊：「${v.info}」。幫我把房客最常問的（入住退房、停車、早餐、寵物、交通、加床、退訂）整理成LINE可以直接貼的Q&A，每則100字內，語氣要親切但不要客套到很假，像真人在回訊息。`
  } },
{ id:'orig-weight-loss-principle', ico:'⚖️', title:'健康減重飲食原則', cat:'life', type:'ai', price:0, perUse:12, models:['chatgpt','claude','grok'],
  desc:'依你目前的飲食習慣跟目標，整理一份不用餓肚子的健康減重原則。三個AI服務的指令措辭有微調過。',
  fields:[{key:'habit',type:'textarea',label:'目前飲食習慣',ph:'例：常常外食，很少運動，喜歡喝手搖飲'},{key:'goal',type:'text',label:'目標',ph:'例：兩個月內瘦2-3公斤，不想餓肚子'}],
  prompt:{
    default:v=>`你是台灣的執業營養師。目前飲食習慣「${v.habit}」，目標「${v.goal}」。請用5個小標題給建議：一、熱量差基本概念。二、飲食調整方向。三、常見迷思破解。四、一週調整建議。五、容易失敗的地雷。語氣溫和，強調長久維持，並提醒這只是一般原則。`,
    claude:v=>`請你扮演台灣的執業營養師，幫我針對目前飲食習慣「${v.habit}」跟目標「${v.goal}」，整理一份不會太痛苦的健康減重原則。內容請包含：熱量差的基本概念用生活化方式解釋、飲食上該增加什麼減少什麼、常見的減重迷思提醒、一週大概可以怎麼調整、容易半途而廢的地雷在哪裡。語氣溫和、強調長久維持而不是速成，並提醒我這只是一般原則，實際計畫建議找營養師諮詢。`,
    grok:v=>`我現在吃的是「${v.habit}」，目標「${v.goal}」。別跟我講什麼仙女餐，直接告訴我現實一點的做法：要少吃什麼多吃什麼、一週怎麼調整、最容易破功的地雷是什麼。誠實一點，不用醫療保證的話術。`
  } },
{ id:'orig-contract-risk-check', ico:'📜', title:'合約風險初步檢查', cat:'worklife', type:'ai', price:0, perUse:14, models:['chatgpt','claude','grok'],
  desc:'站在你的立場初步檢查合約有沒有需要注意的地方，簽約前先過一輪。三個AI服務的指令措辭有微調過。',
  fields:[{key:'role',type:'text',label:'我的身分',ph:'例：接案的乙方'},{key:'type',type:'text',label:'合約類型',ph:'例：外包服務合約'},{key:'content',type:'textarea',label:'合約內容或有疑慮的條款',ph:'貼上你想檢查的合約條文'}],
  prompt:{
    default:v=>`請你以熟悉台灣法律的角度，站在「${v.role}」的立場，檢查這份「${v.type}」合約。合約內容：\n\n${v.content}\n\n請用4個小標題回答：一、高風險條款（條款+原因）。二、需要補充確認的地方。三、整體建議（可簽/需修改/不建議簽）。四、下一步該做什麼。提醒這只是初步參考，正式簽約前要請律師確認，不算正式法律意見。`,
    claude:v=>`請你以熟悉台灣法律的角度，站在「${v.role}」的立場，幫我初步檢查這份「${v.type}」合約有沒有需要注意的地方。合約內容如下：\n\n${v.content}\n\n請列出：明顯對我不利、需要特別注意的條款有哪些，以及各自為什麼要注意；還有哪些地方寫得不清楚、應該要求對方補充說明；最後給我整體的建議（可以簽、需要先談修改、或不建議簽）。提醒我這只是初步參考，正式簽約前還是要請律師看過，不算是正式法律意見。`,
    grok:v=>`我是「${v.role}」，要簽這份「${v.type}」合約：\n\n${v.content}\n\n直接告訴我：哪些條款對我明顯不利、為什麼；有沒有寫得模糊該叫對方講清楚的地方；老實說這份合約簽不簽？不用鋪陳，重點講清楚就好。這只是初步參考，正式簽約前還是要請律師看過。`
  } },

/* ========== 小額訴訟起訴狀（3組，依民事訴訟法第244條規定的三大要件自製，非引用特定網站範本）========== */
{ id:'orig-smallclaims-complaint', ico:'⚖️', title:'小額訴訟起訴狀初稿', cat:'life', type:'ai', price:0, perUse:14, models:['chatgpt','claude','grok'],
  desc:'依民事訴訟法規定的當事人／原因事實／聲明三大要件，把你的糾紛整理成起訴狀初稿，用白話文寫不堆術語。三個AI服務的指令措辭有微調過。',
  fields:[{key:'plaintiff',type:'text',label:'原告（你）的基本資料',ph:'例：王小明，身分證字號、住址'},{key:'defendant',type:'text',label:'被告的基本資料',ph:'例：陳大華，住址（不知道詳細住址可先填對方公司登記地址）'},{key:'amount',type:'text',label:'請求金額',ph:'例：新台幣35,000元'},{key:'facts',type:'textarea',label:'事情發生經過（照時間順序講清楚就好）',ph:'例：我在網路上跟對方買了一台二手筆電，約定面交但對方收錢後未依約交貨...'},{key:'want',type:'text',label:'你希望法院怎麼判',ph:'例：被告應給付原告新台幣35,000元，並自起訴狀送達翌日起至清償日止，按年息5%計算之利息'}],
  prompt:{
    default:v=>`你是協助民眾撰寫小額訴訟起訴狀的法律文書助手（小額訴訟適用請求金額十萬元以下，寫白話文不用術語）。請依民事訴訟法第244條的三要件，把以下資訊整理成起訴狀初稿：一、當事人。二、訴訟標的及原因事實（時間順序）。三、應受判決事項之聲明。\n\n原告：${v.plaintiff}\n被告：${v.defendant}\n金額：${v.amount}\n經過：${v.facts}\n希望判決：${v.want}\n\n最後另外列出：還需要準備哪些證據、有沒有漏掉的資訊。⚠️ 僅供參考，正式遞狀前請洽法院訴訟輔導科或法律扶助基金會確認。`,
    claude:v=>`你是協助民眾撰寫小額訴訟起訴狀的法律文書助手。請注意：小額訴訟適用於請求金額在新臺幣十萬元以下的案件，訴狀撰寫盡量用一般人看得懂的白話文，不用堆砌艱澀法律術語。\n\n請依民事訴訟法第244條規定的三個必要事項，幫我把以下資訊整理成一份起訴狀初稿：一、當事人（原告與被告的基本資料）。二、訴訟標的及其原因事實（用清楚的時間順序描述事情經過，帶出請求權基礎）。三、應受判決事項之聲明（具體寫出希望法院判決的內容）。\n\n原告資料：${v.plaintiff}\n被告資料：${v.defendant}\n請求金額：${v.amount}\n事情經過：${v.facts}\n希望的判決結果：${v.want}\n\n完成後，請另外列出：這個案子我還需要準備哪些證據、遞狀前有沒有漏掉的資訊需要我補充。\n\n⚠️ 這份初稿僅供參考與整理思路使用，正式遞狀前強烈建議帶去法院訴訟輔導科或法律扶助基金會請人確認一次，不能取代律師或法院的正式法律意見。`,
    grok:v=>`幫我把這個糾紛整理成小額訴訟起訴狀初稿（金額十萬元以下適用），不要艱澀術語，白話寫清楚就好。\n\n原告：${v.plaintiff}\n被告：${v.defendant}\n金額：${v.amount}\n事情經過：${v.facts}\n我要的判決：${v.want}\n\n照民事訴訟法第244條的三要件（當事人／原因事實／訴之聲明）寫，最後直接告訴我還缺什麼證據。⚠️ 這只是草稿，正式遞狀前務必找法院訴訟輔導科或法扶基金會確認過，不是正式法律意見。`
  } },
{ id:'orig-smallclaims-evidence', ico:'🗂️', title:'小額訴訟證據與時間軸整理', cat:'life', type:'ai', price:0, perUse:12, models:['chatgpt','claude','grok'],
  desc:'把凌亂的對話紀錄、單據口語講一遍，AI幫你整理成法院看得懂的時間軸跟證據清單，順便提醒還缺什麼證據。三個AI服務的指令措辭有微調過。',
  fields:[{key:'story',type:'textarea',label:'把事情經過口語講一遍就好（不用照順序也沒關係）',ph:'例：我朋友說要跟我借3萬，說一個月後還，結果...'},{key:'evidence',type:'textarea',label:'你手上有哪些東西可以證明',ph:'例：LINE對話截圖、轉帳紀錄、借據照片、證人'}],
  prompt:{
    default:v=>`你是幫忙整理小額訴訟證據的助手。請把我口語描述的內容整理成兩份東西：一、時間軸（日期／發生了什麼事，條列式，讓法官一看就懂前因後果）。二、證據清單（每項證據旁註明可以證明什麼事實，並提醒我還缺少哪些對我有利的證據）。\n\n事情經過：${v.story}\n手上的證據：${v.evidence}`,
    claude:v=>`你是幫忙整理小額訴訟證據的助手。請把我口語描述的事情經過，整理成兩份東西：\n\n一、時間軸整理：依照時間先後，把事件整理成條列式的「日期／發生了什麼事」，讓不知道來龍去脈的人（例如法官）也能一次看懂前因後果。\n二、證據清單：把我提到的證據逐項列出，並在每項旁邊註明「這項證據可以證明什麼事實」。同時提醒我，依照我描述的內容，可能還缺少哪些對我有利的證據，建議我怎麼補（例如去銀行申請交易明細、備份對話紀錄等）。\n\n事情經過：${v.story}\n手上的證據：${v.evidence}`,
    grok:v=>`我把事情經過講一遍，你幫我整理成法官看得懂的東西：\n\n經過：${v.story}\n我手上有：${v.evidence}\n\n給我：1) 按日期排好的時間軸 2) 每項證據能證明什麼 3) 老實說我還缺什麼證據、去哪補。不要廢話，直接列出來。`
  } },
{ id:'orig-smallclaims-hearing-prep', ico:'🏛️', title:'小額訴訟開庭問答演練', cat:'life', type:'ai', price:0, perUse:12, models:['chatgpt','claude','grok'],
  desc:'模擬法官/調解委員開庭可能會問的問題，先想好回答邏輯，開庭不會腦袋一片空白。三個AI服務的指令措辭有微調過。',
  fields:[{key:'summary',type:'textarea',label:'案件簡述（你的立場、對方的立場、爭議點）',ph:'例：我是原告，主張對方積欠貨款未付；對方可能會說貨物有瑕疵拒付'}],
  prompt:{
    default:v=>`你是協助民眾準備出庭的模擬教練。小額訴訟開庭前通常會先調解或試行和解，法官/調解委員會直接發問釐清爭點。請根據案件簡述，列出8個可能會被問的問題（涵蓋案情釐清、證據佐證、金額計算、對方可能的抗辯），每題附簡潔的回答方向，最後給開庭時的語氣態度提醒。\n\n案件簡述：${v.summary}`,
    claude:v=>`你是協助民眾準備出庭的模擬教練。小額訴訟開庭前通常會先進行調解或試行和解，法官或調解委員會直接問雙方問題釐清爭點。\n\n請根據以下案件簡述，模擬列出 8 個法官或調解委員可能會問我的問題（涵蓋案情釐清、證據佐證、金額計算依據、對方可能的抗辯回應），每個問題後面，請先幫我寫一個簡潔清楚的建議回答方向（不是要我背稿，是幫我想清楚邏輯），最後提醒我開庭時應該注意的語氣與態度（例如：只講事實不要情緒化、法官問什麼答什麼不要搶著講）。\n\n案件簡述：${v.summary}`,
    grok:v=>`我這個案子等下開庭/調解可能會被問什麼：${v.summary}\n\n列8個法官或調解委員大概會問的問題，每題給我簡短的回答方向（不是要我背，是要我想清楚邏輯），最後提醒我開庭態度上該注意什麼。直接講重點。`
  } },
/* ===== daily 2026-11-23 ===== */
{ id:'daily-20261123-exitticket', ico:'🎟️', title:'下課前三分鐘出口票題組', cat:'assessment', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'依今天的教學重點，產生 3 題由易到難的出口票（exit ticket），讓你在下課前快速掌握學生理解程度。',
  fields:[{key:'grade',type:'text',label:'年級與科目',ph:'例：國中二年級 數學'},{key:'topic',type:'textarea',label:'今天教的重點',ph:'例：二元一次方程式的代入消去法'},{key:'mins',type:'text',label:'可用時間（分鐘）',ph:'例：3'}],
  prompt:v=>`你是熟悉台灣課綱的資深教師。請為「${v.grade}」設計一份下課前的出口票。\n今天的教學重點：${v.topic}\n學生作答時間：約 ${v.mins} 分鐘。\n\n請產生 3 題，由易到難：第 1 題確認基本概念、第 2 題應用、第 3 題挑戰或說明理由。每題附簡短參考答案，以及「若學生答錯，最常見的迷思是什麼」。最後給我一個 30 秒的統計方式，讓我能快速分出「已懂／半懂／需補救」三群學生。` },
{ id:'daily-20261123-yearend-sale', ico:'🛍️', title:'年終慶檔期文案包（FB／IG／LINE）', cat:'copy', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'一次產出同一檔活動的三種平台文案，語氣各自適合該平台，適合小店家年終慶、雙12 檔期。',
  fields:[{key:'shop',type:'text',label:'店家與商品類型',ph:'例：台中手作皮件小店'},{key:'offer',type:'textarea',label:'活動內容與期限',ph:'例：全館滿 1500 折 150，12/1–12/12'},{key:'tone',type:'text',label:'品牌語氣',ph:'例：溫暖親切、不浮誇'}],
  prompt:v=>`你是台灣小店的行銷文案。店家：${v.shop}。\n活動：${v.offer}。\n品牌語氣：${v.tone}。\n\n請產出三份文案：\n1. FB 貼文（150 字內，開頭一句抓眼球，結尾有明確行動呼籲）\n2. IG 輪播圖文字（5 張，每張一句，最後一張放活動期限）\n3. LINE 官方帳號推播（60 字內，附一個適合的表情符號）\n\n要求：使用台灣用語，不誇大、不使用「最」「第一」等絕對用詞，活動期限與門檻必須清楚呈現。` },
{ id:'daily-20261123-objection-ad', ico:'🎯', title:'廣告文案：先化解顧客疑慮再成交', cat:'copy', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'先列出顧客不買的前 5 個疑慮，再為每個疑慮寫一句化解的廣告文案，比單純列賣點更有說服力。',
  fields:[{key:'product',type:'text',label:'商品或服務',ph:'例：居家清潔到府服務'},{key:'audience',type:'text',label:'目標客群',ph:'例：雙薪家庭、30–45 歲'},{key:'proof',type:'textarea',label:'你有的證明或保障',ph:'例：投保責任險、不滿意免費重做、已服務 800 戶'}],
  prompt:v=>`請擔任台灣廣告文案人員。商品：${v.product}。目標客群：${v.audience}。我們能提供的證明與保障：${v.proof}。\n\n步驟：先列出這群人「想買但遲疑」的 5 個最常見疑慮；再為每個疑慮寫一句 20 字內的化解文案，必須對應上述證明，不可虛構數據；最後把 5 句整理成一則 120 字的廣告貼文，並提供 3 個標題備選。避免誇大療效或保證結果。` },
/* ===== daily 2026-11-24 ===== */
{ id:'daily-20261124-crosscheck', ico:'🔍', title:'請另一個 AI 幫忙挑錯（交叉檢查）', cat:'worklife', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'把 A 模型產出的報告貼給 B 模型，讓它扮演挑剔審稿人，找出漏洞與可疑數字。',
  fields:[{key:'doc',type:'textarea',label:'要被檢查的內容',ph:'例：貼上另一個 AI 寫的市場分析報告'},{key:'goal',type:'text',label:'這份內容的用途與讀者',ph:'例：下週給老闆看的新品上市評估'}],
  prompt:v=>`你是一位挑剔但公正的審稿人，不是原作者。以下內容的用途與讀者：${v.goal}。\n\n待檢查內容：\n${v.doc}\n\n請依序輸出：1) 最可能錯誤或缺乏根據的 5 個地方（引用原句）；2) 哪些數字或事實需要我自行查證，並建議查證方式；3) 邏輯跳躍或遺漏的觀點；4) 若只能修改三處，你建議改哪三處。不要重寫全文，也不要為了客氣而說沒問題。` },
{ id:'daily-20261124-misconception', ico:'🧩', title:'迷思概念診斷小考', cat:'assessment', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'針對單元設計選擇題，每個錯誤選項對應一種常見迷思，方便看出學生錯在哪。',
  fields:[{key:'grade',type:'text',label:'年級與科目',ph:'例：國中二年級 理化'},{key:'topic',type:'text',label:'單元主題',ph:'例：浮力與密度'},{key:'n',type:'text',label:'題數',ph:'例：5'}],
  prompt:v=>`請擔任台灣${v.grade}教師，針對「${v.topic}」設計 ${v.n} 題四選一診斷題。每題的三個錯誤選項，必須各對應一種學生常見的迷思概念。輸出格式：題目、選項、正確答案、每個錯誤選項代表的迷思、以及老師看到學生選此項時的一句補救教學建議。語言使用台灣課堂用語，難度符合課綱。` },
{ id:'daily-20261124-ab-ad', ico:'🧪', title:'廣告文案 A/B 測試三版本', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'同一商品用三種不同訴求（價格、情感、信任）各寫一版，並設計測試方式。',
  fields:[{key:'product',type:'text',label:'商品或服務',ph:'例：台中手沖咖啡濾掛禮盒'},{key:'audience',type:'text',label:'目標客群',ph:'例：25-40 歲上班族送禮需求'},{key:'channel',type:'text',label:'投放管道與字數限制',ph:'例：IG 廣告主文 80 字內'}],
  prompt:v=>`請擔任台灣數位廣告投手。商品：${v.product}；客群：${v.audience}；管道與限制：${v.channel}。請寫三個版本：A 版主打價格或優惠、B 版主打情感或情境、C 版主打信任與口碑（不可虛構評價或數據）。每版附標題與行動呼籲。最後提供 A/B 測試建議：一次只改哪個變數、預算怎麼分配、看哪兩個指標、跑幾天再判斷。避免誇大保證。` },
{ id:'daily-20261124-pain-short', ico:'🎬', title:'痛點開場 15 秒短影音腳本', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'前 3 秒用痛點抓住人，產出口播、畫面與字幕的三欄腳本。',
  fields:[{key:'topic',type:'text',label:'主題或商品',ph:'例：居家收納隔板'},{key:'pain',type:'text',label:'目標觀眾的痛點',ph:'例：衣櫃永遠塞不下、找不到衣服'},{key:'cta',type:'text',label:'結尾想讓觀眾做什麼',ph:'例：點連結看尺寸表'}],
  prompt:v=>`請為台灣短影音（Reels／Shorts）寫 3 支 15 秒腳本。主題：${v.topic}。觀眾痛點：${v.pain}。結尾行動：${v.cta}。每支用表格輸出三欄：秒數、畫面、口播與字幕。前 3 秒必須直接點出痛點，不要自我介紹；口語、有台灣日常感，不要誇大效果。三支的開場切入角度需不同。` },
/* ===== daily 2026-11-25 ===== */
{ id:'daily-20261125-task-sheet', ico:'📝', title:'分層學習任務單（基礎／進階／挑戰）', cat:'lessonprep', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'把一個學習目標拆成三種難度的任務單，方便混齡或程度落差大的班級。',
  fields:[{key:'grade',type:'text',label:'年級與科目',ph:'例：國小五年級 數學'},{key:'goal',type:'textarea',label:'本節學習目標',ph:'例：能用「單位量」解決平均與比較的生活問題'},{key:'time',type:'text',label:'可用時間',ph:'例：20 分鐘'}],
  prompt:v=>`請擔任台灣的資深教師，為「${v.grade}」設計一份分層學習任務單。學習目標：${v.goal}。課堂可用時間：${v.time}。請輸出三個層次：基礎（給需要鷹架的學生，附提示句）、進階（對齊目標）、挑戰（延伸應用，結合台灣生活情境）。每層各 2 題，並附一行「完成後可以自我檢查的問題」與教師巡堂時可觀察的指標。語氣親切，題目不要出現過時或不合時宜的情境。` },
{ id:'daily-20261125-rubric4', ico:'📊', title:'四級評量規準表（可直接給學生看）', cat:'assessment', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'針對一項作業產出四個等級的評分規準，附學生版自評語句。',
  fields:[{key:'task',type:'text',label:'作業或表現任務',ph:'例：小組口頭報告：介紹一個家鄉特色'},{key:'dims',type:'text',label:'想評的向度（2～4 個）',ph:'例：內容正確、表達清楚、團隊合作'},{key:'grade',type:'text',label:'年級',ph:'例：國中二年級'}],
  prompt:v=>`請為「${v.grade}」的作業「${v.task}」設計評量規準表。評分向度：${v.dims}。請用表格呈現，橫軸為四個等級（待加油、尚可、良好、優秀），每格用具體可觀察的行為描述，避免「很好」「不錯」這類空泛字眼。表格後另附：(1) 學生版自評語句（每向度一句，以「我能…」開頭）；(2) 給家長的一段簡短說明。` },
{ id:'daily-20261125-linewelcome', ico:'💬', title:'LINE 官方帳號歡迎訊息與關鍵字自動回覆', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'為小店設計加好友歡迎訊息，以及營業時間、運費等常見問題的自動回覆。',
  fields:[{key:'shop',type:'text',label:'店家與商品類型',ph:'例：台中手作烘焙工作室，賣預購蛋糕與餅乾'},{key:'tone',type:'text',label:'語氣',ph:'例：親切、像鄰居、偶爾用一個表情符號'},{key:'faq',type:'textarea',label:'常被問的問題與答案',ph:'例：預購需 3 天前下單；週一公休；滿 1000 免運'}],
  prompt:v=>`請為台灣 LINE 官方帳號撰寫訊息。店家：${v.shop}。語氣：${v.tone}。常見問題與正確資訊：${v.faq}。請輸出：(1) 加好友歡迎訊息（60 字內，含一個明確的下一步按鈕文字建議）；(2) 針對上述每個問題各一則關鍵字自動回覆，含「觸發關鍵字」與回覆內容，每則 80 字內；(3) 一則「問題不在清單內」的轉真人客服訊息。只使用我提供的資訊，不要自行編造價格或日期。` },
{ id:'daily-20261125-review-reply', ico:'⭐', title:'Google 商家評論回覆（好評＋負評）', cat:'copy', type:'ai', price:0, perUse:8, models:['chatgpt','claude','gemini'],
  desc:'針對一則顧客評論，產出誠懇、不卑不亢的公開回覆兩種長度。',
  fields:[{key:'review',type:'textarea',label:'顧客評論原文',ph:'例：蛋糕好吃但等了 40 分鐘，店員有點冷淡'},{key:'shop',type:'text',label:'店家類型與特色',ph:'例：社區咖啡甜點店，假日客人多'},{key:'fix',type:'text',label:'你願意提供的補救或改善',ph:'例：邀請私訊聯絡，下次招待飲品；已調整假日人力'}],
  prompt:v=>`請以店家身分回覆這則 Google 商家評論。店家：${v.shop}。評論：「${v.review}」。可提供的補救或改善：${v.fix}。請各給「簡短版（50 字內）」與「完整版（120 字內）」，語氣誠懇、不卑不亢，先感謝並具體回應對方提到的細節，不要辯解、不要公開對方個資、不要承諾我沒列出的補償。若是好評，就自然帶出回訪邀請；若是負評，請避免罐頭式道歉。` },
/* ===== daily 2026-11-26 ===== */
{ id:'daily-20261126-style-reverse', ico:'🪞', title:'反推文風：從範例文章萃取可重複使用的寫作指令', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'貼上一篇你喜歡的文案，讓 AI 先分析語氣與結構，再產出一份能重複套用的風格指令。',
  fields:[{key:'sample',type:'textarea',label:'範例文案（自己的舊文或有權參考的文字）',ph:'例：貼上你過去成效最好的一則 FB 貼文'},{key:'use',type:'text',label:'未來要用這個風格寫什麼',ph:'例：每週新品介紹貼文'}],
  prompt:v=>`請先閱讀以下範例文案：\n${v.sample}\n\n第一步：分析它的語氣、句長、開頭與結尾習慣、常用詞彙、表情符號用法與段落結構，用條列說明。\n第二步：根據分析，寫出一份可以重複貼給 AI 使用的「風格指令」，用途是：${v.use}。指令需包含角色設定、語氣規則、結構模板、禁用詞，並以台灣用語為準。\n第三步：用這份風格指令，示範寫一則全新的短文案，主題自訂，但不可沿用範例原句。` },
{ id:'daily-20261126-promo-calendar', ico:'🛍️', title:'年末檔期促銷文案（黑五／聖誕／跨年）', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'針對檔期活動產出倒數式文案組，強調真實原價與活動規則，避免消費者不信任。',
  fields:[{key:'shop',type:'text',label:'店家與商品',ph:'例：台南手工皮件小店，主打卡夾與零錢包'},{key:'deal',type:'textarea',label:'活動內容與實際規則',ph:'例：11/27–11/30，全館 85 折，滿 1500 免運，原價維持不變'},{key:'channel',type:'text',label:'發布管道',ph:'例：IG 限時動態與 LINE 官方帳號'}],
  prompt:v=>`請擔任台灣電商文案。店家：${v.shop}。活動內容與規則：${v.deal}。發布管道：${v.channel}。\n請輸出一組四天倒數文案：預告日、開跑日、最後 24 小時、結束前 3 小時，各附標題與內文，並符合管道的長度與語氣。要求：只使用我提供的活動資訊；清楚標示期限、門檻與例外；不使用「最低價」「史上」等絕對用語；不製造虛假稀缺。最後附一份發文前檢查清單（價格、日期、連結、客服時間）。` },
{ id:'daily-20261126-ask-better', ico:'🙋', title:'教學生怎麼問 AI：提問引導單', cat:'teach', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'設計一份給學生的提問練習單，從模糊問題一步步改成清楚、可驗證的好問題。',
  fields:[{key:'grade',type:'text',label:'年級與科目',ph:'例：國中一年級 社會'},{key:'topic',type:'text',label:'要查資料的主題',ph:'例：臺灣原住民族的傳統祭典'},{key:'rule',type:'text',label:'班級使用 AI 的規範',ph:'例：只能查資料與檢查想法，不能直接貼上作答'}],
  prompt:v=>`請擔任台灣${v.grade}教師，設計一份「如何向 AI 提問」的練習單。主題：${v.topic}。班級規範：${v.rule}。\n內容包含：(1) 一個模糊的壞問題範例，和三次逐步改良的版本（加入背景、指定格式、要求列出來源）；(2) 學生自己練習改寫的 3 個題目；(3) 查證小步驟：如何用課本或可信網站檢查 AI 的回答；(4) 教師觀察重點。語言簡單，符合學生年齡，並重申上述規範。` },
{ id:'daily-20261126-term-comment', ico:'🌟', title:'學期末個別化學習回饋評語', cat:'parentcomm', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'依據老師觀察紀錄，寫出具體、正向且有下一步建議的期末評語，避免罐頭語。',
  fields:[{key:'grade',type:'text',label:'年級',ph:'例：國小三年級'},{key:'obs',type:'textarea',label:'這位學生的觀察紀錄（請勿填全名）',ph:'例：小明分組時願意協助同學，閱讀理解進步，但上課容易分心，作業偶爾漏交'},{key:'len',type:'text',label:'字數限制',ph:'例：150 字內'}],
  prompt:v=>`請以台灣${v.grade}導師的口吻，根據以下觀察紀錄撰寫期末評語：\n${v.obs}\n字數：${v.len}。結構：先具體肯定一項優點與實例，再指出一個需成長之處（用中性、不貼標籤的說法），最後給家長與孩子各一個可在寒假執行的小建議。避免空泛詞，不比較其他學生，不做診斷性或醫療判斷。` },
/* ===== daily 2026-11-27 ===== */
{ id:'daily-20261127-pbl-task', ico:'🧭', title:'單元改寫成生活情境任務（PBL 專題）', cat:'lessonprep', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'把一個既有單元改寫成有真實情境、有成品、有評量點的小專題，附分階段進度與檢核。',
  fields:[{key:'unit',type:'text',label:'單元／主題',ph:'例：國小五年級 分數的加減'},{key:'ctx',type:'text',label:'學生生活情境',ph:'例：班上要辦聖誕園遊會'},{key:'weeks',type:'text',label:'可用節數',ph:'例：4 節課'}],
  prompt:v=>`請擔任台灣的課程設計顧問，把「${v.unit}」改寫成一個專題任務。\n真實情境：${v.ctx}\n可用時間：${v.weeks}\n請輸出：\n1. 任務情境說明（學生視角，3 到 5 句）\n2. 最終成品是什麼（學生要交出什麼）\n3. 分節進度表（每節：學習活動、關鍵概念、當節產出）\n4. 三個評量檢核點（對應該單元核心能力，附簡單判準）\n5. 可能卡關的地方與教師提問示例\n語氣貼近台灣國中小課堂，活動需不依賴昂貴器材。` },
{ id:'daily-20261127-error-fix', ico:'🔧', title:'錯題訂正引導單（不給答案、只給提示）', cat:'assessment', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'針對學生的錯題，產生分層提示與自我檢查問題，引導學生自己訂正。',
  fields:[{key:'subject',type:'text',label:'科目與年級',ph:'例：國二數學'},{key:'q',type:'textarea',label:'題目與學生的錯誤作法',ph:'例：解 2x+3=11，學生寫 x=7'},{key:'concept',type:'text',label:'想釐清的概念',ph:'例：移項要變號'}],
  prompt:v=>`你是${v.subject}的輔導老師。請不要直接給出正確答案。\n題目與學生作法：\n${v.q}\n想釐清的概念：${v.concept}\n請產生一張訂正引導單：\n- 提示 1（最輕微的提醒，只指出該檢查哪一步）\n- 提示 2（提出一個反例或相似的簡單題）\n- 提示 3（拆解關鍵步驟，但仍讓學生自己算）\n- 三個自我檢查問題\n- 訂正完成後，請學生用自己的話寫一句「我之前錯在哪」的句型\n用學生看得懂的台灣口語。` },
{ id:'daily-20261127-winback', ico:'💌', title:'舊客戶喚醒信（LINE／Email 雙版本）', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'針對半年以上沒回購的舊客戶，寫出不尷尬、有理由回來的喚醒訊息。',
  fields:[{key:'biz',type:'text',label:'店家／品牌與商品',ph:'例：台中手沖咖啡豆小店'},{key:'gap',type:'text',label:'客戶多久沒購買',ph:'例：約 6 個月'},{key:'offer',type:'text',label:'回歸誘因',ph:'例：年底回娘家第二包 85 折，到 12/31'}],
  prompt:v=>`請為「${v.biz}」寫兩則給舊客戶的喚醒訊息，客戶已${v.gap}沒有購買。\n回歸誘因：${v.offer}\n版本 A：LINE 訊息，80 字內，口語、不像群發、可含 1 個 emoji。\n版本 B：Email，含 3 個主旨列選項與 150 字內內文。\n要求：不要責備或賣慘，先給一個「想起你」的真誠理由，再給誘因與期限，結尾只放一個明確行動。不得捏造數據或誇大保證。` },
{ id:'daily-20261127-rsa-ad', ico:'🔎', title:'Google 搜尋廣告標題與說明（RSA 組合）', cat:'copy', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'依字數限制產出可混搭的標題與說明，並附關鍵字與否定字建議。',
  fields:[{key:'prod',type:'text',label:'商品／服務',ph:'例：台北到府除蟎清潔'},{key:'usp',type:'textarea',label:'三個賣點',ph:'例：預約隔天可到、實拍前後對照、不滿意再處理'},{key:'kw',type:'text',label:'目標關鍵字',ph:'例：除蟎、床墊清潔、台北'}],
  prompt:v=>`請為 Google 搜尋廣告（回應式搜尋廣告）撰寫素材，使用繁體中文。\n商品：${v.prod}\n賣點：${v.usp}\n目標關鍵字：${v.kw}\n輸出：\n1. 12 個標題，每個 15 字以內（含關鍵字、賣點、行動呼籲各類型）\n2. 4 個說明，每個 45 字以內\n3. 各標題標明類型，確保任意混搭都通順、不重複\n4. 10 個建議否定關鍵字\n不得使用「第一」「最好」等無法證明的絕對用語。` },
/* ===== daily 2026-11-28 ===== */
{ id:'daily-20261128-parent-line', ico:'📮', title:'家長 LINE 群組通知（清楚、溫和、不引戰）', cat:'parentcomm', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'把要通知家長的事項寫成簡短清楚的 LINE 訊息，含時間、準備物品與可回覆的方式。',
  fields:[{key:'event',type:'textarea',label:'要通知的事項',ph:'例：12/12 週五校外教學，需自備水壺與雨具，8:00 前到校'},{key:'grade',type:'text',label:'班級',ph:'例：三年二班'},{key:'ask',type:'text',label:'需要家長回覆的事',ph:'例：12/5 前回覆是否有特殊飲食需求'}],
  prompt:v=>`請以台灣國小${v.grade}導師的口吻，寫一則家長 LINE 群組通知。事項：${v.event}。需家長回覆：${v.ask}。\n要求：120 字內；第一行就是重點；條列時間、準備物品、回覆期限；語氣有禮溫和，不使用命令句；不提及任何學生姓名。另外附一則 40 字內的「提醒版」，於期限前一天發送。` },
{ id:'daily-20261128-quiz-bank', ico:'🧩', title:'同概念多種題型出題（選擇／配合／情境題）', cat:'assessment', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'針對同一個學習目標，產出不同題型與難度的題目，附答案與設計意圖。',
  fields:[{key:'goal',type:'text',label:'學習目標',ph:'例：能辨識光合作用的原料與產物'},{key:'grade',type:'text',label:'年級與科目',ph:'例：國中七年級 自然'},{key:'n',type:'text',label:'每種題型題數',ph:'例：各 3 題'}],
  prompt:v=>`請擔任台灣${v.grade}的命題老師。學習目標：${v.goal}。每種題型題數：${v.n}。\n請產出三種題型：單選題（含易混淆的誘答選項）、配合題、生活情境題。每題標示難度（易／中／難）、正確答案，以及一句「這題在檢測什麼迷思」。最後附一份題目與學習目標的對照表。題目需符合台灣課綱用語，不要出現超出年級的概念。` },
{ id:'daily-20261128-before-after', ico:'🔁', title:'前後對比型貼文（不誇大、可驗證）', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'用「之前／之後」的真實差異寫貼文，重點是具體細節而非形容詞。',
  fields:[{key:'biz',type:'text',label:'商品或服務',ph:'例：舊衣櫃收納整理服務'},{key:'before',type:'text',label:'之前的狀況（真實）',ph:'例：衣服塞滿、找一件要翻十分鐘'},{key:'after',type:'text',label:'之後的狀況（真實）',ph:'例：分類掛好、三十秒內找到'}],
  prompt:v=>`請為「${v.biz}」寫兩則 IG／Threads 貼文。之前：${v.before}。之後：${v.after}。\n版本 A：先描述之前的場景讓人有共鳴，再轉折到之後，最後一句邀請私訊。版本 B：用 3 行對照式排版（之前／之後／差別在哪）。限制：只使用我提供的事實；不用「驚人」「神奇」等詞；不保證效果；每則 120 字內，附 3 個標籤。` },
{ id:'daily-20261128-ad-hooks', ico:'🎯', title:'廣告開頭鉤子十種角度（短影音／貼文通用）', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'針對同一商品，從十種不同角度寫出廣告第一句，方便挑選與 A/B 測試。',
  fields:[{key:'prod',type:'text',label:'商品與目標客群',ph:'例：上班族用的 10 分鐘便當盒，主打好微波、不漏湯'},{key:'pain',type:'text',label:'客群最大的困擾',ph:'例：午休時間很短，外食又貴'},{key:'plat',type:'text',label:'投放平台',ph:'例：Reels 與 FB 廣告'}],
  prompt:v=>`請擔任台灣廣告文案。商品與客群：${v.prod}。困擾：${v.pain}。平台：${v.plat}。\n請寫 10 個開頭鉤子（每個 20 字內），角度各異：提問、數字、反直覺、場景、對話、迷思破解、限定對象、時間感、比較、承諾具體結果（須可驗證）。每個標註角度，並挑出你推薦測試的前 3 個與理由。不得使用無法證明的絕對用語。` },
/* ========== 學術研究（中英文）：研究設計與文獻(research)／學術寫作與投稿(acadwrite)。原創指令，皆要求 AI 不得捏造文獻、數據或引文 ========== */
{ id:'rs-rq-refine-zh', ico:'🎯', title:'研究問題打磨（中文）', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'把模糊的研究想法，磨成 4 個可以真的做完的研究問題，並比較各自的可行性。',
  fields:[{key:'idea',type:'textarea',label:'你的研究想法（模糊也沒關係）',ph:'例：想研究國中生使用 AI 寫作業對學習動機的影響'},{key:'limit',type:'text',label:'你的限制',ph:'例：碩士論文、一年內完成、只能在自己任教的學校收資料'}],
  prompt:v=>`你是熟悉社會科學研究方法的指導老師。我有一個還很模糊的研究想法：「${v.idea}」，我的限制是：「${v.limit}」。\n\n請幫我：\n1. 先指出這個想法裡還沒講清楚的地方（研究對象、變項、情境、時間範圍）。\n2. 提出 4 個不同取向的具體研究問題（描述型、比較型、關聯型、機制或歷程型各一個）。\n3. 用「可行性、重要性、創新性、資料取得難易度」比較這 4 個問題，給一個簡單表格，並說明你推薦哪一個、為什麼。\n4. 列出我接下來要先釐清的 3 個問題。\n\n請不要捏造任何文獻或研究結果；不確定的地方請直接說不確定。` },
{ id:'rs-rq-refine-en', ico:'🧭', title:'Research Question Refiner (FINER)', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'用 FINER 準則檢驗並改寫英文研究問題，適合準備投稿、申請計畫或英文論文的人。',
  fields:[{key:'rq',type:'textarea',label:'研究問題（中英文皆可）',ph:'例：Does peer feedback improve EFL students\' writing accuracy?'},{key:'ctx',type:'text',label:'研究情境與限制',ph:'例：high school EFL, one semester, 60 students'}],
  prompt:v=>`You are a research methods advisor. Evaluate and improve the research question below using the FINER criteria (Feasible, Interesting, Novel, Ethical, Relevant).\n\nResearch question: ${v.rq}\nContext and constraints: ${v.ctx}\n\nPlease:\n1. Score each FINER criterion (1-5) with one sentence of justification.\n2. Point out ambiguities (population, variables, setting, time frame).\n3. Offer three sharper rewrites, each labelled with the study design it implies (e.g., quasi-experimental, survey, case study).\n4. Say which rewrite you would choose and why.\n\nDo not invent citations or claim that a gap exists in the literature; if novelty depends on prior work, tell me what I should search to check.` },
{ id:'rs-search-strategy', ico:'🔎', title:'文獻檢索策略（中英文關鍵字＋布林檢索式）', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'把研究主題拆成概念、列出中英文同義詞，組成可貼到資料庫的檢索式，不用從空白開始試。',
  fields:[{key:'topic',type:'textarea',label:'研究主題或研究問題',ph:'例：國小英語教師的科技使用信念與課堂實踐'},{key:'db',type:'text',label:'要用的資料庫',ph:'例：Google Scholar、Scopus、華藝 Airiti、臺灣博碩士論文知識加值系統'}],
  prompt:v=>`你是大學圖書館的學科館員，擅長設計文獻檢索策略。我的研究主題是：「${v.topic}」，打算在這些資料庫搜尋：${v.db}。\n\n請幫我：\n1. 把主題拆成 3-4 個核心概念。\n2. 每個概念列出英文關鍵字、同義詞與相關詞，以及繁體中文對應詞（含台灣與中國常見的不同用語）。\n3. 用 AND／OR／括號與引號，組出可直接貼上的檢索式，英文與中文各給一組；並針對我列的資料庫，說明欄位限定或語法需要怎麼調整。\n4. 建議納入與排除標準（年代、語言、研究類型）各 3 條，以及一個「結果太多／太少」時的調整方法。\n\n請只提供檢索策略，不要列出任何論文標題、作者或引用，以免出現不存在的文獻。` },
{ id:'rs-lit-matrix', ico:'🗂️', title:'Literature Matrix from Abstracts（文獻矩陣）', cat:'research', type:'ai', price:0, perUse:14, models:['chatgpt','claude','gemini'],
  desc:'貼上幾篇論文摘要，整理成比較表（方法、樣本、發現、限制），並找出彼此的矛盾與共通點。',
  fields:[{key:'abs',type:'textarea',label:'貼上論文摘要（每篇用空行隔開，最好附上作者與年份）',ph:'Smith (2021): ...\n\nLin & Chen (2023): ...'},{key:'focus',type:'text',label:'你關心的面向',ph:'例：方法、樣本、主要發現、研究限制'}],
  prompt:v=>`You are helping me build a literature matrix. Use ONLY the abstracts I paste below; do not add facts, numbers, or citations from outside this text. If an item is not stated in an abstract, write "not stated".\n\nAbstracts:\n${v.abs}\n\nColumns I care about: ${v.focus}\n\nOutput:\n1. A table with one row per study (author-year, research question or aim, design/method, sample, key findings, stated limitations).\n2. A short paragraph on where the studies agree.\n3. A short paragraph on where they conflict or differ, and one possible reason for each difference that is supported by the abstracts.\n4. Three questions the set of studies leaves unanswered.\n\n請用繁體中文撰寫說明文字（表格欄位可保留英文）。` },
{ id:'rs-critical-read', ico:'🧐', title:'單篇論文批判性閱讀', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'貼上論文摘要或方法與結果段落，檢查研究設計、效度威脅，以及結論有沒有超出證據。',
  fields:[{key:'text',type:'textarea',label:'貼上論文的摘要、方法或結果段落',ph:'貼上你要檢視的文字'},{key:'purpose',type:'text',label:'你為什麼讀這篇',ph:'例：想引用它當我研究的理論基礎'}],
  prompt:v=>`你是嚴謹但公平的審稿人。我正在讀一篇論文，閱讀目的是：「${v.purpose}」。以下是我貼上的內容：\n\n${v.text}\n\n請只根據上面這段文字回答，不要補充你記憶中關於這篇論文的資訊：\n1. 用兩三句話說明它的研究問題、方法與主要發現。\n2. 它的研究設計能支持哪一層級的結論（描述、關聯、因果）？理由是什麼？\n3. 列出可能的效度威脅或偏誤（抽樣、測量、混淆變項、分析方式等），並標出哪些是文字裡看得出來的、哪些只是我該去原文確認的。\n4. 作者的結論有沒有寫得比證據更強？請指出具體句子。\n5. 對我的閱讀目的來說，這篇可以安全地用來支持什麼、不能用來支持什麼。` },
{ id:'rs-litreview-outline', ico:'🧱', title:'文獻回顧主題式架構規劃', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'把讀過的文獻筆記重組成「主題式」文獻回顧架構，而不是一篇篇流水帳。',
  fields:[{key:'notes',type:'textarea',label:'你的文獻筆記或清單（作者年份＋一兩句重點）',ph:'王（2020）：…\nLee（2022）：…'},{key:'rq',type:'text',label:'你的研究問題',ph:'例：數位工具如何影響國中生的閱讀動機'}],
  prompt:v=>`你是論文指導教授。我的研究問題是：「${v.rq}」。以下是我讀過的文獻筆記：\n\n${v.notes}\n\n請幫我規劃第二章文獻回顧的架構：\n1. 把這些文獻依「主題或論點」分組（不要按年代或作者逐篇介紹），每組給一個小標題與一句話說明這一節要論證什麼。\n2. 每一節說明該怎麼從上一節銜接到下一節，讓整章形成一條通往我研究問題的論證線。\n3. 指出我的筆記裡還缺哪一類文獻（例如缺理論、缺方法、缺本土研究），但只描述「缺什麼類型」，不要自行列出任何具體文獻。\n4. 建議每一節的大致篇幅比例。` },
{ id:'rs-method-advisor', ico:'⚖️', title:'研究方法選擇顧問（質性／量化／混合）', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'依研究問題與資源，比較可行的研究方法，說明取捨，而不是只丟一個答案。',
  fields:[{key:'rq',type:'textarea',label:'研究問題',ph:'例：新手教師如何在第一年建立班級經營信念'},{key:'res',type:'text',label:'你的資源與限制',ph:'例：8 個月、可訪談約 10 人、沒有統計背景'}],
  prompt:v=>`你是研究方法顧問。我的研究問題是：「${v.rq}」，資源與限制：「${v.res}」。\n\n請比較 3 種可行的研究取向（可含質性、量化或混合），用表格列出每一種的：適合回答這題的原因、需要的資料、樣本需求、分析方法、主要風險、對我現有限制的適配度。接著給出你的建議與理由，以及如果我選了這個方向，第一個月要完成的 3 件事。\n\n請說明你的判斷依據，不要用「一般認為」帶過；不要引用具體文獻。` },
{ id:'rs-validity-check', ico:'🛡️', title:'Methods Section Validity Check（研究設計威脅檢查）', cat:'research', type:'ai', price:0, perUse:14, models:['chatgpt','claude','gemini'],
  desc:'貼上你的方法章節，找出內部效度、外部效度、測量與倫理上的弱點，投稿或口試前先自我審查。',
  fields:[{key:'methods',type:'textarea',label:'你的研究方法章節（中英文皆可）',ph:'貼上你的 Methods 或研究設計段落'},{key:'design',type:'text',label:'研究設計類型',ph:'例：quasi-experimental pre-post design / 問卷調查 / 個案研究'}],
  prompt:v=>`Act as a skeptical but constructive reviewer. Read the methods description below (design: ${v.design}) and identify weaknesses.\n\n${v.methods}\n\nPlease:\n1. List threats to internal validity, external validity, construct validity, and statistical conclusion validity that are relevant to this design, quoting the part of my text that triggers each concern.\n2. For each threat, say whether it is already addressed in my text, partly addressed, or not addressed.\n3. Suggest one concrete fix per threat (design change, additional measure, analysis, or an honest limitation statement).\n4. Mention any missing information that a reader would need to replicate the study.\n\nDo not assume details I did not write. Where information is missing, ask me instead of guessing.\n\n請以繁體中文回覆，專有名詞可保留英文。` },
{ id:'rs-questionnaire-review', ico:'📝', title:'問卷題項審查（雙重問題、誘導、量表）', cat:'research', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'逐題檢查問卷有沒有一題問兩件事、誘導作答、選項不互斥等常見問題，並提供修改版。',
  fields:[{key:'items',type:'textarea',label:'問卷題項與選項（可整份貼上）',ph:'1. 你是否滿意老師的教學與作業量？ □非常滿意 … □非常不滿意'},{key:'who',type:'text',label:'受訪對象',ph:'例：國中二年級學生'}],
  prompt:v=>`你是問卷設計專家。受訪對象是：${v.who}。請逐題檢查下面的問卷題項：\n\n${v.items}\n\n對每一題請判斷是否有：一題問兩件事（雙重問題）、誘導或情緒性字眼、受訪者可能看不懂的詞、選項不互斥或不周延、量表方向或層級不一致、需要但缺少「不適用／不知道」。有問題的題目請說明原因並給一個修改版，沒問題的題目回覆「OK」。最後整體評論：題序是否會造成順序效應、整份問卷的長度對這個族群是否合理。\n\n只修改措辭，不要自行新增或刪除我要測量的概念。` },
{ id:'rs-interview-guide', ico:'🎙️', title:'半結構式訪談大綱設計', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'依研究問題設計訪談大綱：開場、主要問題、追問與收尾，並避開誘導式問法。',
  fields:[{key:'rq',type:'textarea',label:'研究問題',ph:'例：長期照顧者如何協調工作與照顧責任'},{key:'who',type:'text',label:'受訪者與預計時長',ph:'例：家庭照顧者，每人約 60 分鐘'}],
  prompt:v=>`你是質性研究的方法老師。我的研究問題是：「${v.rq}」，受訪者與時長：${v.who}。\n\n請設計半結構式訪談大綱：\n1. 開場與知情同意提醒（簡短口語稿）。\n2. 暖身問題 2 題。\n3. 核心問題 6-8 題，每題標示它對應研究問題的哪個面向，並各給 2 個追問（例如「可以舉一個例子嗎」這類中性追問）。\n4. 收尾問題 2 題（含「還有什麼我沒問到但你覺得重要的」）。\n5. 提醒我常見的誘導式問法，並指出我的大綱中哪些題需要特別小心，以及敏感話題的處理方式。\n\n問題要開放式、用受訪者聽得懂的日常語言。` },
{ id:'rs-stat-choose', ico:'📊', title:'統計方法選擇與報告方式', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'依變項類型與研究設計，建議適合的統計方法、要檢查的前提假設，以及結果該怎麼報告。',
  fields:[{key:'q',type:'textarea',label:'你想回答的問題',ph:'例：兩種教學法的前後測成績是否有差異'},{key:'data',type:'textarea',label:'資料描述（變項類型、組數、樣本數、是否重複測量）',ph:'例：自變項為教學法（2 組，獨立）、依變項為測驗分數（連續）、每組 30 人、前後測各一次'}],
  prompt:v=>`你是統計諮詢顧問，請用淺白的繁體中文說明。我想回答的問題：「${v.q}」。我的資料：「${v.data}」。\n\n請：\n1. 建議最適合的分析方法，並說明為什麼；另外給一個備案（當前提假設不成立時）。\n2. 列出這個方法的前提假設，以及我該怎麼檢查（用什麼圖或檢定）。\n3. 說明除了 p 值之外，應該一併報告的效果量與信賴區間，以及它們各自的意思。\n4. 提供在 R 或 SPSS 的操作思路（只講步驟名稱，不需要貼大量程式碼）。\n5. 提醒我常見的解讀錯誤。\n\n這是方法建議，不是替我分析資料；若我的描述不足以決定方法，請先問我缺哪些資訊。重要研究請與統計專家確認。` },
{ id:'rs-results-apa', ico:'📈', title:'Write Results Sentences in APA Style（結果段落）', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'把你跑出來的統計數字，寫成符合 APA 慣例的英文結果句；只使用你提供的數字。',
  fields:[{key:'stats',type:'textarea',label:'你的統計輸出（數字照貼）',ph:'Group A: M = 78.4, SD = 9.1, n = 30; Group B: M = 72.6, SD = 10.2, n = 30; t(58) = 2.31, p = .024, d = 0.60'},{key:'hyp',type:'text',label:'對應的假設或問題',ph:'H1: Group A scores higher than Group B'}],
  prompt:v=>`You are an academic writing coach familiar with APA 7th edition reporting conventions.\n\nHypothesis or question: ${v.hyp}\nStatistical output (use these numbers exactly; do not round differently, add, or infer any number that is not here):\n${v.stats}\n\nWrite (1) a concise Results paragraph in APA style, (2) the same finding in one plain-language sentence, and (3) a list of any information missing from my output that APA reporting would normally require (e.g., confidence intervals, effect size, assumption checks). Do not interpret causality beyond what the design supports, and do not state whether the hypothesis is "proven"; use "supported" or "not supported".` },
{ id:'rs-qual-coding', ico:'🏷️', title:'質性資料初步編碼協助', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'貼上去識別化的訪談片段，產生初步代碼候選與依據句；最後的詮釋仍由你判斷。',
  fields:[{key:'excerpt',type:'textarea',label:'訪談或田野筆記片段（請先去除可識別個人的資訊）',ph:'貼上已去識別化的逐字稿片段'},{key:'rq',type:'text',label:'研究問題',ph:'例：新手教師如何理解班級經營'}],
  prompt:v=>`你是質性研究的編碼夥伴。研究問題：「${v.rq}」。以下是已去識別化的資料片段：\n\n${v.excerpt}\n\n請做初步開放編碼：\n1. 逐段列出代碼候選（優先使用受訪者自己的用語當代碼，並標示哪些是你的詮釋），每個代碼附上支持它的原句。\n2. 把相近的代碼暫時歸成 2-4 個可能的主題，並說明歸類理由。\n3. 指出片段中模糊、矛盾或可以有多種解讀的地方，以及我之後該向受訪者追問什麼。\n\n請只依據這段文字，不要推論受訪者沒說的事。提醒：這只是輔助，主題的最終判斷與詮釋需要研究者自己完成，並請確認你所在機構是否允許把研究資料輸入第三方 AI 工具。` },
{ id:'rs-ethics-check', ico:'⚖️', title:'研究倫理與 IRB 自我檢核', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'描述研究設計後，列出可能的倫理議題、知情同意重點與資料保護要點，送審前先自我檢查。',
  fields:[{key:'design',type:'textarea',label:'研究設計簡述（對象、做什麼、收什麼資料、怎麼保存）',ph:'例：對 15 位高中生做 40 分鐘訪談並錄音，錄音檔存在個人電腦'}],
  prompt:v=>`你是熟悉人類受試者研究倫理的審查委員。以下是我的研究設計：\n\n${v.design}\n\n請列出：\n1. 可能的倫理風險（弱勢族群、未成年人、權力不對等、隱私、非預期傷害、二度使用資料等），標示嚴重程度。\n2. 知情同意書應該包含的要點，以及針對這群受試者要特別注意的地方（例如未成年人需要的同意方式）。\n3. 資料蒐集、儲存、去識別化與銷毀的建議作法。\n4. 我該向審查單位補充說明的 3 個問題。\n\n這是自我檢核的提醒清單，不是法律意見，也不能取代你所屬機構倫理審查委員會的規定與判斷。` },

{ id:'aw-abstract-en', ico:'📄', title:'Structured Abstract Builder（英文摘要）', cat:'acadwrite', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'把草稿整理成結構清楚的英文摘要（背景、目的、方法、結果、結論），並檢查主張有沒有超過證據。',
  fields:[{key:'draft',type:'textarea',label:'摘要草稿或研究重點（中英文皆可）',ph:'貼上你的草稿或條列研究重點'},{key:'limit',type:'text',label:'字數與期刊／學門要求',ph:'例：250 words, education research'}],
  prompt:v=>`You are an academic editor. Turn the material below into a structured abstract (${v.limit}) with Background, Objective, Methods, Results, and Conclusion.\n\nMaterial:\n${v.draft}\n\nRules:\n- Use only information in my material. Do not invent numbers, sample sizes, or findings. If something essential is missing, insert [MISSING: ...] and list the missing items at the end.\n- Keep claims no stronger than the evidence (avoid "prove", avoid causal language if the design is correlational).\n- Use clear, concise sentences and the past tense for methods and results.\n\nAfter the abstract, give three short revision notes explaining the most important choices you made.` },
{ id:'aw-translate-abstract', ico:'🔁', title:'中英文摘要互譯（術語一致）', cat:'acadwrite', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'翻譯學術摘要時保持術語一致、語氣學術化，並列出術語對照表讓你檢查。',
  fields:[{key:'text',type:'textarea',label:'要翻譯的摘要',ph:'貼上中文或英文摘要'},{key:'dir',type:'text',label:'翻譯方向與領域',ph:'例：中翻英，教育心理學'}],
  prompt:v=>`你是熟悉${v.dir}的學術編輯兼譯者。請翻譯下面的摘要（翻譯方向與領域：${v.dir}）：\n\n${v.text}\n\n要求：\n1. 譯文要像該領域期刊上母語者寫的學術文字，而不是逐字翻譯；保持原意，不增加也不刪減任何主張或數字。\n2. 專有名詞與術語翻譯要前後一致；第一次出現時附上原文。\n3. 譯文之後，列出「術語對照表」（原文／譯文），並標出你不確定、需要我對照該領域慣用譯法確認的詞。\n4. 若原文有語意模糊之處，列出來問我，而不是自行猜測。` },
{ id:'aw-polish-en', ico:'🪄', title:'Academic English Polish（保留原意、標示更動）', cat:'acadwrite', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'潤飾英文學術段落的文法與流暢度，並標出改了什麼，避免被悄悄改掉論點。',
  fields:[{key:'para',type:'textarea',label:'要潤飾的英文段落',ph:'貼上你的英文段落'},{key:'field',type:'text',label:'學門與目標讀者',ph:'例：applied linguistics, journal readers'}],
  prompt:v=>`You are a copy editor for academic papers in ${v.field}. Improve the grammar, clarity, concision, and flow of the paragraph below without changing its meaning, claims, hedging level, or terminology.\n\n${v.para}\n\nOutput:\n1. The revised paragraph.\n2. A list of the substantive changes (what changed and why), so I can check that nothing in my argument was altered.\n3. Any sentences where the meaning is ambiguous and you need my clarification before editing.\n\nDo not add citations, facts, or new claims. Keep my voice; avoid inflated vocabulary.` },
{ id:'aw-polish-zh', ico:'✒️', title:'中文學術語氣潤飾（去口語、保留論點）', cat:'acadwrite', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'把口語或鬆散的論文段落改得精確、客觀，並逐項標示更動。',
  fields:[{key:'para',type:'textarea',label:'論文段落',ph:'貼上你的段落'},{key:'chap',type:'text',label:'章節與學門',ph:'例：第四章討論，教育研究'}],
  prompt:v=>`你是熟悉${v.chap}的論文編修老師。請把下面的段落改成客觀、精確的學術中文：去除口語與贅詞、釐清主詞與因果關係、避免過度肯定的措辭，但不改變我的論點、數字與專有名詞。\n\n${v.para}\n\n請提供：1) 修改後的段落；2) 重要更動的清單與理由；3) 你認為論證上跳太快或證據不足的句子（只標出來，不要替我補上新內容）。\n\n不要新增引用、數據或新的主張。` },
{ id:'aw-title-keywords', ico:'🏷️', title:'論文標題與關鍵字（中英文）', cat:'acadwrite', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'依摘要產生多個標題方案與中英文關鍵字，兼顧精確與被檢索到的機會。',
  fields:[{key:'abs',type:'textarea',label:'摘要或研究重點',ph:'貼上摘要'},{key:'style',type:'text',label:'偏好風格',ph:'例：直述型、冒號副標題型都可以，英文標題 15 字內'}],
  prompt:v=>`你是熟悉學術出版的編輯。根據以下摘要，幫我想標題與關鍵字（偏好：${v.style}）：\n\n${v.abs}\n\n請提供：\n1. 5 個中文標題與 5 個英文標題（涵蓋直述型與冒號副標題型），每個簡短說明適合的情境。\n2. 中英文關鍵字各 6 個，區分「核心概念」與「方法或情境」，並說明為什麼這些字有助於被檢索到。\n3. 指出標題中可能讓人誤以為做了因果推論或過度概括的字眼。\n\n標題只能反映摘要裡實際做到的事。` },
{ id:'aw-limitations', ico:'🧩', title:'研究限制與未來研究段落（誠實版）', cat:'acadwrite', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'把研究限制寫得誠實又不貶低自己，並接到具體可行的未來研究方向。',
  fields:[{key:'study',type:'textarea',label:'研究簡述（設計、樣本、主要發現）',ph:'例：單一學校 62 位學生、準實驗、發現前後測有顯著進步'},{key:'worry',type:'text',label:'你自己知道的弱點',ph:'例：沒有控制組、樣本偏小、只測短期'}],
  prompt:v=>`你是論文指導教授。我的研究：${v.study}。我自己知道的弱點：${v.worry}。\n\n請幫我寫「研究限制」與「未來研究建議」兩段（中文，學術語氣）：\n1. 限制：只寫真的存在的限制（從設計、樣本、測量、分析、推論範圍各面向檢視，包含我沒提到但看得出來的），每項說明它會如何影響我結論的解讀，以及我已經做了什麼來減輕影響（若無，請標 [待補]）。\n2. 未來研究：每一項限制對應一個具體可行的後續研究設計。\n\n語氣誠實、不自我貶低也不誇大；不要編造我沒有做過的補救措施。` },
{ id:'aw-cover-letter', ico:'💌', title:'Journal Cover Letter（投稿信）', cat:'acadwrite', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'寫給期刊編輯的英文投稿信：清楚說明貢獻與適合該期刊的理由，不誇大。',
  fields:[{key:'paper',type:'textarea',label:'論文標題與一段重點（研究問題、方法、主要發現）',ph:'Title: ... Aim: ... Method: ... Finding: ...'},{key:'journal',type:'text',label:'目標期刊與其範圍',ph:'例：System (applied linguistics, technology in language learning)'}],
  prompt:v=>`You are an experienced academic author. Write a one-page cover letter to the editor of ${v.journal}.\n\nPaper details:\n${v.paper}\n\nThe letter should: state what the paper does and its main contribution in plain terms; explain why it fits this journal's scope (based only on the scope description I gave); confirm it is not under review elsewhere [confirm this yourself before sending]; leave placeholders for corresponding author, conflicts of interest, and suggested reviewers. Keep the tone professional, modest, and specific. Do not overstate findings and do not invent anything about the journal beyond what I wrote.` },
{ id:'aw-reviewer-response', ico:'↩️', title:'Response to Reviewers（逐點回覆審查意見）', cat:'acadwrite', type:'ai', price:0, perUse:14, models:['chatgpt','claude','gemini'],
  desc:'貼上審查意見與你的實際修改，整理成有禮貌、逐點回覆的英文回覆信；不會替你宣稱沒做過的修改。',
  fields:[{key:'comments',type:'textarea',label:'審查意見（可全部貼上）',ph:'Reviewer 1, Comment 1: ...'},{key:'changes',type:'textarea',label:'你實際做了哪些修改、或打算不改的理由',ph:'R1C1: added a power analysis in Section 3.2 ... R1C2: disagree because ...'}],
  prompt:v=>`You are helping me write a point-by-point response to reviewers.\n\nReviewer comments:\n${v.comments}\n\nWhat I actually changed, or my reasons for not changing:\n${v.changes}\n\nFor each comment, produce: (a) the comment quoted or summarized, (b) a polite response that thanks the reviewer without flattery, states exactly what was changed and where (use [Section/Page] placeholders if I did not give a location), or explains respectfully and with reasons why a change was not made. Do not claim any change that is not in my list; if a comment has no matching change, flag it for me with [NEEDS YOUR INPUT]. Keep a calm, collegial tone, even for harsh comments. End with a short closing paragraph.` },
{ id:'aw-peer-review', ico:'🧑‍🏫', title:'Write a Constructive Peer Review（撰寫審稿意見）', cat:'acadwrite', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'把你審稿時的零散筆記，整理成結構清楚、有建設性的審稿意見；判斷與建議由你決定。',
  fields:[{key:'notes',type:'textarea',label:'你的審稿筆記（優點、疑慮、問題，條列即可）',ph:'- topic is timely\n- sample small, no justification\n- discussion overreaches'},{key:'rec',type:'text',label:'你的整體建議',ph:'例：major revision'}],
  prompt:v=>`Help me turn my notes into a constructive peer review. My overall recommendation is: ${v.rec}. Do not change this recommendation.\n\nMy notes:\n${v.notes}\n\nStructure the review as: (1) a brief neutral summary of what the manuscript does [only if my notes allow; otherwise leave a placeholder], (2) major strengths, (3) major concerns, each stated specifically with the reason it matters and a suggestion for how the authors could address it, (4) minor points, (5) comments to the editor (optional). Be respectful and specific, criticize the work and not the authors, and do not add criticisms or facts that are not in my notes. I will check everything against the manuscript before submitting.` },
{ id:'aw-grant-significance', ico:'🏛️', title:'研究計畫「研究重要性」段落', cat:'acadwrite', type:'ai', price:0, perUse:14, models:['chatgpt','claude','gemini'],
  desc:'寫研究計畫書中的研究動機與重要性：問題、缺口、貢獻三段式，不虛構文獻。',
  fields:[{key:'proj',type:'textarea',label:'計畫想做什麼（題目、對象、方法）',ph:'例：以縱貫追蹤探討偏鄉國小學生閱讀素養的發展軌跡'},{key:'gap',type:'text',label:'你認為的研究缺口（你自己的判斷）',ph:'例：多數研究為橫斷面，缺少偏鄉樣本'}],
  prompt:v=>`你是常審研究計畫的學者。請根據我的資料，寫「研究動機與重要性」一節（中文，約 500 字），結構為：1) 問題與背景（為什麼這個問題值得關注）；2) 現有理解的不足（以我提供的缺口：「${v.gap}」為依據）；3) 本研究的貢獻（學術與實務各一）。\n\n計畫內容：${v.proj}\n\n規則：文獻引用處一律寫成 [此處補上文獻：關於＿＿的研究]，不要編造任何作者、年份或數據；缺口必須是我提供的，不要自行宣稱「目前沒有人研究過」。寫完後列出評審可能質疑的 3 點。` },
{ id:'aw-apa-check', ico:'📚', title:'APA 7 參考文獻格式檢查', cat:'acadwrite', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'檢查你貼上的參考文獻格式，標出不符合 APA 7 的地方與缺少的資訊；不會自己補編作者或 DOI。',
  fields:[{key:'refs',type:'textarea',label:'參考文獻清單（每筆一行）',ph:'Lin, C. (2021). Title of article. Journal Name, 12(3), 45-60.'}],
  prompt:v=>`Check the reference list below against APA 7th edition formatting (reference entries only, not in-text citations).\n\n${v.refs}\n\nFor each entry: say "OK" or list the formatting problems (author initials, capitalization, italics placement, volume/issue, page range, DOI/URL format, ordering) and give a corrected version using only the information I provided. If required information is missing (e.g., DOI, publisher, volume), do NOT make it up; mark it [MISSING: ...]. Finally, check that the list is in alphabetical order and point out likely duplicates. 請用繁體中文簡要說明問題。` },
{ id:'aw-ai-disclosure', ico:'🪪', title:'AI 工具使用聲明草稿（投稿／學位論文）', cat:'acadwrite', type:'ai', price:0, perUse:8, models:['chatgpt','claude','gemini'],
  desc:'依你實際使用 AI 的方式，寫一段誠實、具體的 AI 使用聲明，供期刊或學校要求時參考。',
  fields:[{key:'use',type:'textarea',label:'你實際如何使用 AI（工具、用在哪、哪些由你自己完成）',ph:'例：使用 ChatGPT 潤飾英文摘要語法；文獻搜尋、分析與論點皆由作者完成，AI 輸出已逐句檢查'},{key:'rule',type:'text',label:'期刊或學校的相關規定（若有）',ph:'例：期刊要求在方法或致謝處說明'}],
  prompt:v=>`請依據我「實際」使用 AI 的情況，寫一段簡短、誠實、具體的「AI 工具使用聲明」，中英文各一版。\n\n我的實際使用方式：${v.use}\n相關規定：${v.rule}\n\n要求：只寫我提供的事實，不誇大也不淡化；說明工具名稱（版本與使用日期以 [ ] 留空給我填）、用途、作者如何查核與負起責任；說明 AI 沒有被列為作者。最後提醒我：要以投稿期刊或所屬學校的最新規定為準，且若我實際用法比上述更多，必須如實補充。` },

/* ===== daily 2026-11-29 ===== */
{ id:'daily-20261129-peer-feedback', ico:'🤝', title:'同儕互評回饋引導單（先肯定、再具體建議）', cat:'teach', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'讓學生互評時不只說「很好」，而是用固定句型給出具體、有禮貌、可執行的回饋。',
  fields:[{key:'grade',type:'text',label:'年級／科目',ph:'例：國二 國語文'},{key:'work',type:'text',label:'互評的作品類型',ph:'例：議論文短文、小組海報'},{key:'crit',type:'textarea',label:'評分重點（2–4 項）',ph:'例：論點清楚、舉例恰當、段落完整'}],
  prompt:v=>`請為${v.grade}設計一份「同儕互評回饋引導單」，互評對象是：${v.work}。\n評分重點：${v.crit}\n\n請輸出：\n1. 每個評分重點各提供「我看到…（具體描述）／我覺得很棒是因為…／我建議可以…」三段式句型，並附一個示範句。\n2. 一份 5 分鐘的互評流程（含計時提醒）。\n3. 3 句「不傷人但誠實」的回饋用語範例，以及 3 句應避免的說法。\n4. 收到回饋後的「我打算修改的一件事」填寫欄。\n用語簡單、適合學生閱讀，使用繁體中文台灣用語。` },
{ id:'daily-20261129-leveled-text', ico:'📖', title:'同一篇文章改寫成三種閱讀難度', cat:'lessonprep', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'把同一份教材文本改成基礎／原文／進階三版，並附共同的理解提問，方便混齡或差異化教學。',
  fields:[{key:'text',type:'textarea',label:'原始文本',ph:'貼上課文或補充閱讀（建議 300 字內）'},{key:'grade',type:'text',label:'班級程度',ph:'例：國小五年級，部分學生識字量偏低'}],
  prompt:v=>`以下是教學用文本，班級情況：${v.grade}。\n\n【原文】\n${v.text}\n\n請改寫成三個版本：\nA. 基礎版：短句、常用詞，難詞以括號簡單解釋。\nB. 原文版：維持原意，只修正不通順處。\nC. 進階版：增加背景脈絡與較精確的詞彙。\n三版的事實與核心概念必須一致，不得加入原文沒有的資訊；若需補充請標示「補充」。最後附 3 題三版共用的理解提問（由淺到深）與參考答案。使用繁體中文台灣用語。` },
{ id:'daily-20261129-preorder', ico:'📦', title:'預購／開團公告文案（含截止、取貨、退換說明）', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'小店與團購主適用，資訊完整、語氣親切，避免買家反覆詢問。',
  fields:[{key:'item',type:'text',label:'商品與價格',ph:'例：手作鳳梨酥禮盒 NT$480／盒'},{key:'rule',type:'textarea',label:'預購規則',ph:'例：12/10 截止、12/20 出貨、可店取或宅配，宅配運費 100'},{key:'tone',type:'text',label:'品牌語氣',ph:'例：溫暖、像鄰居老闆娘'}],
  prompt:v=>`請為以下商品寫預購公告，語氣：${v.tone}。\n商品與價格：${v.item}\n預購規則：${v.rule}\n\n請產出：1) FB／IG 貼文版（附 3 個吸引人的開頭可選）；2) LINE 群組精簡版（條列重點）；3) 常見問題 FAQ 5 則；4) 截止前一天的催單提醒訊息。\n要求：日期、金額、規則逐字依我提供為準，不得自行新增優惠或保證；缺少資訊（如付款方式）請列在最後問我。使用繁體中文台灣用語。` },
{ id:'daily-20261129-complaint-reply', ico:'🙇', title:'客訴道歉回覆信（先同理、再說明、給解法）', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'面對顧客抱怨時，產出誠懇、不推卸、不過度承諾的回覆信或私訊。',
  fields:[{key:'issue',type:'textarea',label:'顧客抱怨內容',ph:'例：商品延遲五天才到，客服也沒回'},{key:'fact',type:'textarea',label:'我方已知事實',ph:'例：物流爆量延誤，客服當天休假'},{key:'offer',type:'text',label:'可提供的補償',ph:'例：下次訂單九折券'}],
  prompt:v=>`請幫我回覆一則客訴。\n顧客說：${v.issue}\n我方事實：${v.fact}\n可提供的補償：${v.offer}\n\n請寫兩個版本（LINE／私訊短版、Email 完整版），結構：1) 感謝並真誠道歉；2) 簡述原因（不推卸、不編造）；3) 具體補救方式與時程；4) 後續改善。不得承諾我沒提供的補償，不要用罐頭式官腔。最後列出 2 點「回覆前我該再確認的事」。使用繁體中文台灣用語。` },
{ id:'daily-20261129-reviewer-triage', ico:'🗂️', title:'審查意見分類與回覆優先順序（Reviewer Comments Triage）', cat:'acadwrite', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'把一堆審稿意見拆解、分類並排出處理順序，協助你規劃修改，不替你編造回覆內容。',
  fields:[{key:'comments',type:'textarea',label:'審查意見原文（可中英文）',ph:'貼上 Reviewer 1、2 的意見'},{key:'ms',type:'textarea',label:'稿件重點摘要',ph:'研究問題、方法、主要發現各一句'}],
  prompt:v=>`You are helping an author plan a revision. Below are reviewer comments and a short manuscript summary.\n\n[Manuscript summary]\n${v.ms}\n\n[Reviewer comments]\n${v.comments}\n\nTasks: (1) Split the comments into atomic points and number them. (2) Classify each as: must-fix (methods/analysis/claims), clarity/writing, additional literature, scope/disagreement. (3) Suggest a processing order and what evidence the author needs to supply for each. (4) Flag comments that may need pushback and what a respectful rebuttal should rely on.\nRules: Do NOT fabricate data, citations, authors, or DOIs. If information is missing, say what is missing or ask me instead of guessing. Do not draft claims about analyses I have not run. Output in English with section headers in Traditional Chinese. 提醒：涉及統計或方法的修改請與指導教授或統計專家確認。` },
{ id:'daily-20261129-defense-qa', ico:'🎤', title:'口試／研討會報告 Q&A 預演（中文）', cat:'thesis', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'依你的摘要模擬委員可能提問，並協助你整理回答要點，用於練習，不代寫答案。',
  fields:[{key:'abs',type:'textarea',label:'研究摘要（含問題、方法、發現）',ph:'貼上 300–500 字摘要'},{key:'weak',type:'text',label:'你擔心的弱點',ph:'例：樣本數偏少、單一學校'},{key:'role',type:'text',label:'場合與提問者',ph:'例：碩士口試，委員偏重方法'}],
  prompt:v=>`請扮演${v.role}的提問者，根據以下研究摘要進行口試預演。\n\n【摘要】\n${v.abs}\n\n我擔心的弱點：${v.weak}\n\n請列出 10 個可能的提問（概念、方法、結果詮釋、貢獻、限制各 2 題），並標示難度。接著針對最難的 3 題，不要直接給完整答案，而是提供「回答架構與我需要準備的證據」。規則：不得編造文獻、數據或引文；若摘要資訊不足以判斷，請明說並反問我。提醒：方法與倫理相關回答請與指導教授確認。使用繁體中文。` },
/* ===== daily 2026-11-30 ===== */
{ id:'daily-20261130-rubric-feedback', ico:'📝', title:'依評分規準產出作文回饋（先優點、再一個改進重點）', cat:'assessment', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'貼上評分規準與學生作品，產出學生看得懂、不打擊信心的回饋，每份只聚焦一個最優先改進點。',
  fields:[{key:'grade',type:'text',label:'年級與文體',ph:'例：國二 記敘文'},{key:'rubric',type:'textarea',label:'評分規準',ph:'例：立意、結構、描寫、字詞、錯別字 各 5 分'},{key:'work',type:'textarea',label:'學生作品（請去除姓名）',ph:'貼上學生文章'}],
  prompt:v=>`請擔任${v.grade}的導師，依下列評分規準給學生回饋。\n\n【評分規準】\n${v.rubric}\n\n【學生作品】\n${v.work}\n\n請輸出：1) 各規準的建議等第與一句依據（必須引用作品中的原句）；2) 兩個具體優點；3) 只挑「一個」最優先改進重點，附修改示範；4) 給學生的一句鼓勵。語氣溫和、學生看得懂。規則：不得編造作品中沒有的內容；評分僅為建議，請老師最後判斷。使用繁體中文。` },
{ id:'daily-20261130-lesson-warmup', ico:'🎯', title:'課堂開場五分鐘暖身活動設計', cat:'lessonprep', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'針對今天的教學主題，設計能喚起舊經驗、不需道具的 5 分鐘暖身。',
  fields:[{key:'topic',type:'text',label:'今天的單元／主題',ph:'例：國中數學 一元一次方程式'},{key:'level',type:'text',label:'學生程度與人數',ph:'例：國一 28 人，程度落差大'},{key:'tool',type:'text',label:'可用資源',ph:'例：黑板、每人一張便條紙'}],
  prompt:v=>`請為「${v.topic}」設計三個 5 分鐘課堂暖身活動。學生：${v.level}；可用資源：${v.tool}。\n\n每個活動請列出：活動名稱、步驟（含時間分配）、老師口令範例、如何從學生反應判斷舊經驗是否足夠、如何自然銜接到主課程。三個活動請分別屬於：提問型、動手型、競賽型。避免需要事先大量準備的設計。使用繁體中文台灣用語。` },
{ id:'daily-20261130-brand-voice', ico:'🗣️', title:'品牌語氣說明書（三句範例反推規則）', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'用你滿意的幾段舊文案，整理成可重複套用的語氣規則與禁用詞。',
  fields:[{key:'brand',type:'text',label:'品牌／店名與產業',ph:'例：小禾烘焙，手作餅乾'},{key:'samples',type:'textarea',label:'滿意的舊文案（3 段左右）',ph:'貼上你覺得最像自己的文案'},{key:'avoid',type:'text',label:'不想要的感覺',ph:'例：太浮誇、太像客服'}],
  prompt:v=>`請分析「${v.brand}」的文案語氣。\n\n【範例文案】\n${v.samples}\n\n不想要的感覺：${v.avoid}\n\n請輸出一份一頁式品牌語氣說明：1) 語氣關鍵詞 3 個；2) 句長、用詞、表情符號、標點的具體規則；3) 建議常用詞與禁用詞各 8 個；4) 同一件事「對的寫法／錯的寫法」對照 3 組；5) 一段可直接貼給 AI 的語氣設定指令。規則：只依範例歸納，不要自行加入範例沒有的特色。使用繁體中文台灣用語。` },
{ id:'daily-20261130-faq-copy', ico:'❓', title:'商品頁 FAQ 一次寫齊（化解購買疑慮）', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'依商品資訊與常被問的問題，寫出簡短誠實的 FAQ，減少詢問、提高信任。',
  fields:[{key:'product',type:'text',label:'商品與特色',ph:'例：無糖手工堅果塔，冷藏可放 5 天'},{key:'questions',type:'textarea',label:'客人常問或擔心的事',ph:'例：保存方式、運送會不會壓壞、能否客製'},{key:'policy',type:'textarea',label:'出貨與退換規則（事實）',ph:'例：下單後 3 天內出貨；食品拆封後不退換'}],
  prompt:v=>`請為商品「${v.product}」寫商品頁 FAQ。\n\n客人常見疑慮：\n${v.questions}\n\n店家實際規則：\n${v.policy}\n\n請寫 8 題 FAQ，每題答案 50 字內，口吻親切不官腔；先回答結論再補充原因。規則：只能依我提供的規則回答，沒有提供的資訊請標示【待店家補充】，不要自行承諾；不得使用「最」「保證」等誇大用語；涉及食品過敏或健康功效時，請提醒僅供參考、請洽專業人士。使用繁體中文台灣用語。` },
{ id:'daily-20261130-lit-gap-table', ico:'🧩', title:'Contradictory Findings Reconciler（文獻結論矛盾整理）', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'貼上幾篇結論互相矛盾的論文摘要，整理可能的原因（樣本、測量、情境），輔助找研究切入點。',
  fields:[{key:'topic',type:'text',label:'研究主題',ph:'例：遠距工作與員工生產力'},{key:'abs',type:'textarea',label:'各篇摘要（請附作者與年份）',ph:'貼上 3–5 篇你已確認存在的論文摘要'}],
  prompt:v=>`You are a careful research assistant. Topic: ${v.topic}\n\nBelow are abstracts I provided:\n${v.abs}\n\nTask: (1) Build a table of each study's sample, measure, context, and main finding. (2) Identify where findings conflict. (3) List plausible explanations for the conflict (population, operationalization, moderators, design), marking each as "supported by the abstracts" or "speculative". (4) Suggest 2 researchable questions that could resolve the conflict.\n\nRules: use ONLY the abstracts provided; do NOT invent studies, authors, DOIs, data or citations; if information is missing, write "not stated" or ask me. 請以繁體中文說明，表格欄位可用英文。提醒：研究設計與統計選擇請與指導教授或統計專家確認。` },
{ id:'daily-20261130-abstract-cut', ico:'✂️', title:'摘要字數壓縮（250 字→150 字，不丟關鍵資訊）', cat:'acadwrite', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'依期刊字數限制壓縮摘要，並列出被刪掉的內容讓你決定。',
  fields:[{key:'abs',type:'textarea',label:'原摘要',ph:'貼上你自己寫的摘要'},{key:'limit',type:'text',label:'目標字數與語言',ph:'例：英文 150 words'}],
  prompt:v=>`請將下列我自己撰寫的摘要壓縮到「${v.limit}」。\n\n【原摘要】\n${v.abs}\n\n請輸出：1) 壓縮版（保留目的、方法、主要結果、結論）；2) 被刪除或合併的內容清單；3) 字數統計。規則：不得新增原文沒有的數據、結論或引文；若原文缺少某個必要要素（如樣本數），請標示【缺漏】而非補寫；數字與統計結果須與原文完全一致。提醒：投稿前請依期刊規定與指導教授意見最終確認，並遵守期刊的 AI 使用政策。` },
/* ===== daily 2026-12-01 ===== */
{ id:'daily-20261201-remedial-path', ico:'🧭', title:'補救教學：個別化三步練習路徑', cat:'teach', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'依學生錯誤類型，設計由淺入深的三步練習與每步的過關標準。',
  fields:[{key:'topic',type:'text',label:'單元／概念',ph:'例：國二 一元一次方程式移項'},{key:'err',type:'textarea',label:'學生常見錯誤',ph:'例：移項忘記變號、等號兩邊沒同時運算'},{key:'time',type:'text',label:'每次可用時間',ph:'例：每天 15 分鐘，共 5 天'}],
  prompt:v=>`你是有經驗的台灣國中小補救教學老師。請針對「${v.topic}」設計個別化練習路徑。\n學生常見錯誤：${v.err}\n可用時間：${v.time}\n\n請輸出：1) 錯誤原因的可能推測（標明是推測，建議老師以晤談確認）；2) 三步練習（從示範對照、半引導到獨立作答），每步附 2 題範例與「過關標準」；3) 依可用時間排成每日安排；4) 給學生的一句鼓勵語（具體、不空泛）；5) 老師觀察重點。語氣溫和，避免貼標籤。`},
{ id:'daily-20261201-thread-series', ico:'🧵', title:'Threads 串文：一個主題拆成五則連載', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'把一個專業知識或經驗拆成可連續發文的五則短串文，每則自成一格。',
  fields:[{key:'topic',type:'text',label:'主題',ph:'例：小店家第一次做 LINE 官方帳號'},{key:'who',type:'text',label:'目標讀者',ph:'例：想經營社群的個人工作室'},{key:'tone',type:'text',label:'語氣',ph:'例：像朋友聊天、帶點幽默'}],
  prompt:v=>`請以繁體中文（台灣用語）為我寫一組 Threads 五則連載串文。\n主題：${v.topic}\n目標讀者：${v.who}\n語氣：${v.tone}\n\n規則：1) 每則 150 字內、可單獨閱讀；2) 第一則要有讓人想繼續看的開頭，但不誇大；3) 中間三則各給一個具體做法或例子；4) 最後一則用一個問題邀請留言，不要硬推銷；5) 不捏造數據或案例，需要數字時用【請補實際數字】標示。最後另附 3 個可替換的第一則開頭。`},
{ id:'daily-20261201-dmp', ico:'🗂️', title:'研究資料管理計畫草稿（Data Management Plan，中文）', cat:'research', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'整理資料類型、命名、備份、儲存、保存期限與去識別化的管理計畫草稿。',
  fields:[{key:'proj',type:'textarea',label:'研究簡述',ph:'例：以問卷與訪談探討大學生 AI 使用習慣，約 200 份問卷、12 場訪談'},{key:'data',type:'text',label:'會產生的資料類型',ph:'例：問卷 CSV、訪談錄音、逐字稿'},{key:'req',type:'text',label:'經費或機構要求（可寫無）',ph:'例：國科會計畫要求、校內 IRB 保存三年'}],
  prompt:v=>`請協助撰寫研究資料管理計畫（DMP）草稿，使用繁體中文。\n研究簡述：${v.proj}\n資料類型：${v.data}\n經費／機構要求：${v.req}\n\n請依下列段落輸出：資料清單與格式、檔名與版本命名規則、儲存與備份（含存取權限）、個人資料與去識別化處理、保存與銷毀期限、資料分享與引用方式、責任分工表。\n規則：不得捏造任何法規條文、機構政策或期限；我沒有提供的資訊請標示【待確認】並列出要問誰。結尾提醒：個資、倫理與保存期限請與指導教授、所屬機構研究倫理審查單位及資料保護窗口確認。`},
{ id:'daily-20261201-figure-caption', ico:'📊', title:'Figure & Table Captions Drafter（圖表標題與圖說）', cat:'acadwrite', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'依你提供的圖表內容，寫出自足、客觀的英文圖表標題與圖說。',
  fields:[{key:'fig',type:'textarea',label:'圖表內容描述',ph:'例：Figure 2 為三組受試者前後測平均分數長條圖，誤差線為標準差'},{key:'res',type:'textarea',label:'你已確認的結果',ph:'例：實驗組後測 78.2 (SD 9.1)，對照組 71.5 (SD 10.3)'},{key:'style',type:'text',label:'格式規範',ph:'例：APA 7'}],
  prompt:v=>`You are an academic editor. Draft figure/table captions in English following ${v.style}.\n\nFigure/table description:\n${v.fig}\n\nResults I have verified:\n${v.res}\n\nRequirements: (1) caption must be self-contained (what, who/n, measure, abbreviations, error bars); (2) describe only; no causal or overclaiming language; (3) use ONLY the numbers I provided. Do not invent data, sample sizes, statistics, or citations; if something needed is missing, list it under "Missing information" and ask me. Output: the caption, a one-sentence in-text reference sentence, and a checklist of items to verify against the original figure. 請用繁體中文簡短說明修改理由。`},
/* ===== daily 2026-12-02 ===== */
{ id:'daily-20261202-review-plan', ico:'📅', title:'期末複習週計畫（依單元重點與可用時數）', cat:'teach', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'把期末範圍拆成每天可執行的複習任務，含自我檢核與彈性補課日。',
  fields:[{key:'subject',type:'text',label:'科目與年級',ph:'例：國二數學'},{key:'units',type:'textarea',label:'考試範圍與單元重點',ph:'例：一元二次方程式、因式分解、函數圖形'},{key:'days',type:'text',label:'可複習天數與每日時間',ph:'例：10 天，平日 40 分鐘、假日 90 分鐘'},{key:'weak',type:'text',label:'學生較弱的單元',ph:'例：因式分解、應用題'}],
  prompt:v=>`你是熟悉台灣課綱的${v.subject}教師。請替學生規劃期末複習計畫。\n\n考試範圍與重點：\n${v.units}\n可用時間：${v.days}\n較弱單元：${v.weak}\n\n請輸出：(1) 逐日表格（日期、複習單元、具體任務、預估分鐘）；(2) 較弱單元安排較多次、間隔重複的小練習；(3) 每天結尾一個 3 分鐘自我檢核問題；(4) 保留一天彈性補課日；(5) 最後一天的總整理清單。任務請具體（例如「做 5 題並訂正」），不要只寫「複習」。語氣鼓勵但務實，使用繁體中文。`},
{ id:'daily-20261202-group-roles', ico:'🤝', title:'小組合作分工與個人貢獻紀錄單', cat:'teach', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'產出小組任務分工、進度檢核點與個人貢獻自評表，降低搭便車爭議。',
  fields:[{key:'task',type:'textarea',label:'小組任務說明',ph:'例：四人一組製作社區垃圾分類調查簡報'},{key:'size',type:'text',label:'每組人數與週期',ph:'例：4 人，兩週'},{key:'grade',type:'text',label:'年級',ph:'例：國一'}],
  prompt:v=>`請替${v.grade}學生設計小組合作輔助表。\n任務：${v.task}\n每組人數與週期：${v.size}\n\n請產出：(1) 建議角色（如召集人、記錄、資料查找、成果整合）及各自的具體職責，並說明如何輪替；(2) 依週期拆分的 3 到 4 個進度檢核點；(3) 個人貢獻自評與同儕評量表（用具體行為描述，不用「很認真」這類籠統詞）；(4) 組內意見不合時的三步驟處理建議；(5) 老師用的一頁觀察重點。語言簡單，學生看得懂，使用繁體中文。`},
{ id:'daily-20261202-newyear-greet', ico:'🧧', title:'新年／春節祝賀訊息分眾版（老客戶／新客戶／合作夥伴）', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'同一個品牌，一次寫出三種對象的新年祝賀，溫暖不像群發廣告。',
  fields:[{key:'brand',type:'text',label:'品牌／店家與業別',ph:'例：巷口手作烘焙坊'},{key:'tone',type:'text',label:'品牌語氣',ph:'例：親切、有點俏皮'},{key:'closed',type:'text',label:'春節營業或休息資訊',ph:'例：2/14–2/20 休息，2/21 開工'},{key:'gift',type:'text',label:'可附的小心意（可留空寫「無」）',ph:'例：開工日來店送小餅乾'}],
  prompt:v=>`請替${v.brand}撰寫新年祝賀訊息，語氣：${v.tone}。\n營業資訊：${v.closed}\n小心意：${v.gift}\n\n請分別寫三版（每版 LINE 版約 80 字、Email 版約 150 字）：(1) 老客戶——感謝陪伴，提到一年來的相處感；(2) 新客戶——歡迎與簡單自我介紹；(3) 合作夥伴／供應商——感謝並預告新年度合作。要求：祝賀為主、行銷為輔；必須清楚帶到營業資訊；不使用「限時」「搶購」等字眼；避免過度制式的成語堆砌。使用繁體中文台灣用語。`},
{ id:'daily-20261202-offer-terms', ico:'🏷️', title:'廣告文案：優惠條件寫清楚又不失吸引力', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'把複雜的優惠規則轉成顧客一眼看懂的廣告文，並附小字條款，降低客訴。',
  fields:[{key:'offer',type:'textarea',label:'優惠內容與規則',ph:'例：滿 1500 折 200，會員再 95 折，限官網，不與其他券併用'},{key:'period',type:'text',label:'活動期間',ph:'例：12/10–12/25'},{key:'product',type:'text',label:'商品或服務',ph:'例：冬季保暖睡衣系列'},{key:'channel',type:'text',label:'刊登管道',ph:'例：FB 貼文、官網橫幅'}],
  prompt:v=>`請為${v.product}撰寫優惠廣告文案，刊登在${v.channel}。\n優惠規則：${v.offer}\n活動期間：${v.period}\n\n請輸出：(1) 主標題三個版本（有吸引力但不誇大）；(2) 一句話說清楚「顧客實際省多少、怎麼用」，並用一個具體算例；(3) 主文約 100 字；(4) 小字條款（期間、限制、不併用規則、例外），條列且易讀；(5) 檢查清單：列出文案中可能讓顧客誤解的地方並提出修正。禁止「最低價」「史上最強」等無法證明的字眼。使用繁體中文台灣用語。`},
{ id:'daily-20261202-screening-log', ico:'🗂️', title:'Screening Decision Log（系統性回顧篩選紀錄）', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'依你自訂的納入／排除條件，整理文獻篩選理由紀錄；AI 只做初篩建議，最後由你人工判定。',
  fields:[{key:'criteria',type:'textarea',label:'納入與排除條件',ph:'例：納入：2018 年後、同儕審查、受試者為大學生；排除：灰色文獻'},{key:'records',type:'textarea',label:'待篩文獻的標題與摘要（你自行貼上）',ph:'貼上 3 到 5 篇的標題與摘要'},{key:'review',type:'text',label:'回顧主題',ph:'例：生成式 AI 對大學生寫作焦慮的影響'}],
  prompt:v=>`You are assisting with title/abstract screening for a systematic review on: ${v.review}.\n\nInclusion/exclusion criteria set by me:\n${v.criteria}\n\nRecords (title + abstract, provided by me):\n${v.records}\n\nFor each record output a table row: Record | Suggested decision (Include / Exclude / Unclear) | Which criterion applies | One-sentence evidence quoted from the abstract. Rules: judge ONLY from the text I provided; do not invent authors, years, DOIs, sample sizes or findings; if the abstract lacks the information needed, mark "Unclear" and list what to check in the full text. Do not add new criteria. Finish with a short note on borderline cases. 請用繁體中文補充說明。提醒：這只是初篩建議，最終納入決定須由研究者（建議兩位獨立評審）人工完成，並請與指導教授或資訊專業人員確認檢索與篩選流程。`},
{ id:'daily-20261202-interview-memo', ico:'📝', title:'訪談後分析備忘錄（中文）：從逐字稿找線索，不下定論', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'協助把已去識別化的訪談片段整理成分析備忘錄，標示證據與不確定處。',
  fields:[{key:'question',type:'text',label:'研究問題',ph:'例：新手教師如何面對班級經營壓力？'},{key:'excerpt',type:'textarea',label:'已去識別化的逐字稿片段',ph:'貼上已移除姓名、學校等可辨識資訊的片段'},{key:'theory',type:'text',label:'分析取向或理論架構（可寫「無」）',ph:'例：主題分析、無'}],
  prompt:v=>`請擔任質性研究的分析夥伴，協助我撰寫訪談後分析備忘錄。\n研究問題：${v.question}\n分析取向：${v.theory}\n\n逐字稿片段（已去識別化）：\n${v.excerpt}\n\n請輸出：(1) 值得注意的 3 到 5 個線索，每個都要附逐字稿中的原句作為證據；(2) 可能的初步概念標籤（標示為暫定）；(3) 與研究問題的關聯與張力；(4) 其他可能的解讀，避免單一詮釋；(5) 下次訪談可追問的問題；(6) 資訊不足、無法判斷之處。規則：不得捏造受訪者說過的話、不得補上片段中沒有的資料；證據不足時請明說。提醒：受訪者資料請確認已取得同意並完成去識別化，分析方法與倫理事項請與指導教授或倫理審查單位確認。`},
/* ===== daily 2026-12-03 ===== */
{ id:'daily-20261203-voice-speaking', ico:'🎙️', title:'語音口說練習教練：一次只糾正一個重點', cat:'teach', type:'ai', price:0, perUse:10, models:['chatgpt','gemini','claude'],
  desc:'搭配 AI 語音對話模式，讓學生用口說練習外語或表達，AI 只給一個最重要的修正。',
  fields:[{key:'lang',type:'text',label:'練習語言',ph:'例：英語'},{key:'level',type:'text',label:'學生程度',ph:'例：國中二年級、CEFR A2'},{key:'topic',type:'text',label:'對話情境',ph:'例：在餐廳點餐並詢問過敏食材'},{key:'minutes',type:'text',label:'練習分鐘數',ph:'例：5'}],
  prompt:v=>`請擔任一位有耐心的${v.lang}口說教練，用語音對話與學生練習。\n學生程度：${v.level}\n對話情境：${v.topic}\n練習時間：約 ${v.minutes} 分鐘\n\n規則：\n1. 每次只說一到兩句，句子長度符合學生程度，語速放慢。\n2. 由你先開場，之後一問一答，不要一次丟很多問題。\n3. 學生說完後，只指出「最影響溝通的一個問題」，示範正確說法，再請學生重說一次。其他小錯先不糾正。\n4. 學生卡住時，先給提示（開頭幾個字），再給選項，最後才給答案。\n5. 時間到時，用繁體中文整理：三個做得好的地方、兩個下次要練的句型、一句鼓勵。\n6. 不要評論學生的口音好壞，也不要要求學生提供個人隱私資料。\n\n現在請開始第一句。` },
{ id:'daily-20261203-weekly-task', ico:'⏰', title:'排程任務：每週自動整理下週備課清單', cat:'lessonprep', type:'ai', price:0, perUse:9, models:['gemini','chatgpt','claude'],
  desc:'給 AI 的「排程任務」（如 Gemini 任務、ChatGPT Tasks）使用，固定時間產出備課提醒。',
  fields:[{key:'subject',type:'text',label:'任教科目與年級',ph:'例：國小五年級自然'},{key:'unit',type:'text',label:'下週預計單元',ph:'例：電磁鐵與生活應用'},{key:'periods',type:'text',label:'下週授課節數',ph:'例：4 節'},{key:'tools',type:'text',label:'手邊可用資源',ph:'例：平板 15 台、實驗器材組'}],
  prompt:v=>`請把下面內容當成「每週五下午自動執行」的任務，產出我下週的備課清單。\n任教：${v.subject}\n下週單元：${v.unit}\n授課節數：${v.periods}\n可用資源：${v.tools}\n\n請輸出：\n1. 每節課一句話目標（學生做得到什麼）。\n2. 需要事先準備的教具、學習單或帳號設定，附上截止提醒（週五前／週一早上）。\n3. 容易出現的學生迷思或課堂風險各兩項。\n4. 一個五分鐘的備案活動，萬一器材或網路出問題可以用。\n5. 如果資訊不足以規劃某節課，請在最後列出要我補充的問題，不要自行猜測課程內容。\n\n格式請用條列，控制在一頁內。` },
{ id:'daily-20261203-voice-to-post', ico:'🗣️', title:'口述轉貼文：把語音雜談整理成可發的社群文', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'先用手機語音輸入講出想法，再讓 AI 保留你的口吻整理成貼文。',
  fields:[{key:'raw',type:'textarea',label:'語音轉出的口述內容',ph:'貼上整段口語逐字稿，錯字沒關係'},{key:'platform',type:'text',label:'發文平台',ph:'例：Threads'},{key:'tone',type:'text',label:'你的說話風格',ph:'例：隨性、帶點自嘲、不用太多表情符號'},{key:'goal',type:'text',label:'這篇的目的',ph:'例：讓人想留言分享自己的經驗'}],
  prompt:v=>`以下是我用語音輸入講出來的內容，請幫我整理成可以直接發布的貼文。\n\n口述內容：\n${v.raw}\n\n平台：${v.platform}\n我的說話風格：${v.tone}\n貼文目的：${v.goal}\n\n要求：\n1. 保留我的口吻與原本的例子，不要改成官腔或廣告語。\n2. 刪掉贅詞、重複與離題的部分，但不要新增我沒說過的事實或數字。\n3. 第一句要能讓人停下來看，且符合平台長度習慣。\n4. 提供兩個版本：精簡版與完整版。\n5. 最後列出「我口述裡不確定、發文前請我確認」的地方。` },
{ id:'daily-20261203-countdown-ad', ico:'⏳', title:'廣告文案：限時活動三天倒數提醒序列', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'為限時活動寫出「前三天、前一天、最後幾小時」三則遞進訊息，緊迫但不施壓。',
  fields:[{key:'offer',type:'text',label:'活動內容',ph:'例：手工皂禮盒買二送一'},{key:'deadline',type:'text',label:'截止時間',ph:'例：12/8（一）晚上 11:59'},{key:'audience',type:'text',label:'目標客群',ph:'例：30 到 45 歲、想買聖誕交換禮物的上班族'},{key:'channel',type:'text',label:'發送管道',ph:'例：LINE 官方帳號'}],
  prompt:v=>`請為以下限時活動寫三則倒數提醒訊息，使用繁體中文台灣用語。\n活動內容：${v.offer}\n截止時間：${v.deadline}\n目標客群：${v.audience}\n發送管道：${v.channel}\n\n三則分別是：\n1. 倒數三天：重點是讓人知道有什麼好處與怎麼參加。\n2. 倒數一天：重點是提醒尚未行動的人，補充一個常見疑問的解答。\n3. 最後幾小時：簡短、清楚，附上直接行動的步驟。\n\n規則：不得捏造庫存、銷量或「最後一次」之類無法證明的說法；緊迫感只能來自真實的截止時間；語氣尊重，不用恐嚇式字眼；每則附一行建議的發送時段。` },
{ id:'daily-20261203-lit-watch', ico:'🔔', title:'每週文獻追蹤任務設定（中文，不替你編文獻）', cat:'research', type:'ai', price:0, perUse:11, models:['gemini','chatgpt','claude'],
  desc:'設定給有排程或搜尋功能的 AI 的每週文獻追蹤指令，要求附可查證的來源。',
  fields:[{key:'topic',type:'text',label:'追蹤主題',ph:'例：大學生使用生成式 AI 的學習成效'},{key:'keywords',type:'text',label:'中英文關鍵字',ph:'例：generative AI, higher education, 學習成效'},{key:'scope',type:'text',label:'範圍限制',ph:'例：近 12 個月、同儕審查期刊、英文或中文'},{key:'need',type:'text',label:'我目前的研究用途',ph:'例：碩論第二章文獻回顧'}],
  prompt:v=>`請當作每週一早上執行的文獻追蹤任務。\n追蹤主題：${v.topic}\n關鍵字：${v.keywords}\n範圍：${v.scope}\n我的用途：${v.need}\n\n請搜尋並列出最多 5 筆新近發表的相關文獻，每筆包含：作者、年份、篇名、期刊、可點擊的連結或 DOI，以及兩句話說明它與我用途的關聯。\n\n嚴格規則：\n- 只列出你實際搜尋到、能提供連結的文獻；不得捏造文獻、作者、DOI、數據或引文。\n- 找不到或無法確認的欄位，請標示「無法確認」，不要猜測。\n- 若本週沒有符合條件的新文獻，請直接說明，不要湊數。\n- 摘要不得取代閱讀全文，最後提醒我：重要引用請回到原文核對。` },
{ id:'daily-20261203-bilingual-talk', ico:'🌐', title:'Bilingual Talk Script & Glossary（中英雙語講稿與術語表）', cat:'acadwrite', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'為國際研討會口頭報告準備英文講稿、中文對照與術語表，方便搭配即時翻譯。',
  fields:[{key:'abstract',type:'textarea',label:'研究摘要或重點（中文或英文）',ph:'貼上你的摘要與三個主要發現'},{key:'minutes',type:'text',label:'報告時間（分鐘）',ph:'例：12'},{key:'audience',type:'text',label:'聽眾背景',ph:'例：跨領域教育研究者，非母語英語者居多'},{key:'terms',type:'text',label:'必須固定譯法的術語',ph:'例：學習歷程檔案 = learning portfolio'}],
  prompt:v=>`Please help me prepare a conference talk. Respond in English for the script, with Traditional Chinese notes where requested.\n\nMy research summary:\n${v.abstract}\n\nTalk length: ${v.minutes} minutes\nAudience: ${v.audience}\nTerms that must be translated consistently: ${v.terms}\n\nPlease provide:\n1. A spoken-style English script with short sentences, suitable for non-native listeners, timed to fit the length (about 120 words per minute).\n2. A Traditional Chinese line-by-line gist (繁體中文對照重點) for my own reference.\n3. A glossary table of key terms (English / 中文) that follows my required translations.\n4. Three likely audience questions with draft answers.\n\nRules: use only information I provided; do not invent data, citations, or results. If something is missing, list it as a question at the end. 提醒：講稿與譯文請請母語人士或指導教授確認後再使用。` },
/* ===== daily 2026-12-04 ===== */
{ id:'daily-20261204-question-ladder', ico:'🪜', title:'課堂提問階梯：同一主題由淺到深六個問題', cat:'teach', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'針對一個教學主題，設計從記憶、理解到評鑑的提問階梯，並附預期回答與追問，方便課堂上現場使用。',
  fields:[{key:'topic',type:'text',label:'教學主題',ph:'例：國二理化「浮力」'},{key:'level',type:'text',label:'年級與學生程度',ph:'例：國二、程度中等、愛搶答但不愛寫'},{key:'mins',type:'text',label:'可用討論時間（分鐘）',ph:'例：10'}],
  prompt:v=>`你是熟悉台灣課綱的教學設計助理。請為以下主題設計「提問階梯」。\n\n主題：${v.topic}\n學生：${v.level}\n可用時間：${v.mins} 分鐘\n\n請輸出六個問題，依序為：記憶、理解、應用、分析、評鑑、創造。每題請附：\n1. 問題原文（用學生聽得懂的口語）\n2. 合理的預期回答（一到兩句）\n3. 學生答不出來時的一個追問或提示\n4. 建議的提問方式（全班搶答／兩人討論／individual 白板作答）\n\n最後依可用時間建議要問哪幾題、先後順序。若主題資訊不足以判斷難度，請先反問我，不要自行假設。`
},
{ id:'daily-20261204-spot-error', ico:'🔎', title:'找錯練習題：故意放入常見錯誤讓學生挑錯', cat:'assessment', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'產生含有指定類型錯誤的解題過程或短文，讓學生當小老師找出問題，並附給老師的錯誤對照表。',
  fields:[{key:'unit',type:'text',label:'單元與概念',ph:'例：國一數學「一元一次方程式移項」'},{key:'errors',type:'textarea',label:'學生常犯的錯誤（可多條）',ph:'例：移項忘記變號；等號兩邊沒有同乘'},{key:'count',type:'text',label:'題數',ph:'例：4'}],
  prompt:v=>`請為台灣學生設計「找錯練習」。\n\n單元：${v.unit}\n要放入的常見錯誤：${v.errors}\n題數：${v.count}\n\n每題請提供：\n【學生版】一段含有錯誤的解題過程或短文，以及「請圈出錯誤並改正」的指示。\n【教師版】錯誤位置、錯誤原因、正確寫法，以及這個錯誤背後可能的迷思。\n\n規則：每題只放一到兩個錯誤，錯誤要像真的學生會犯的，不要太刻意；所有計算與內容必須正確可驗證，若我給的錯誤描述有歧義請先問我。`
},
{ id:'daily-20261204-maker-story', ico:'🧵', title:'手作／小店品牌故事短文（真實素材版）', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'把店主口述的製作過程與初衷整理成可放在官網或 IG 的品牌故事，只用你提供的事實，不編造獲獎或數字。',
  fields:[{key:'shop',type:'text',label:'店名與商品',ph:'例：暖暖手作皂工坊，冷製手工皂'},{key:'facts',type:'textarea',label:'真實素材（開店原因、製作過程、堅持的事）',ph:'例：媽媽皮膚敏感而開始學做皂；每批熟成六週'},{key:'tone',type:'text',label:'語氣',ph:'例：溫暖、像朋友聊天'}],
  prompt:v=>`請用繁體中文（台灣用語）為「${v.shop}」寫品牌故事。\n\n語氣：${v.tone}\n可使用的真實素材：\n${v.facts}\n\n請產出三種長度：\n1. 約 80 字（IG 簡介／名片）\n2. 約 200 字（官網關於我們）\n3. 約 400 字（完整版，有開頭場景與結尾邀請）\n\n規則：只能使用上面提供的素材，不得捏造獲獎、銷量、認證、功效或客戶評價；素材不足處請標示「【待補：…】」讓我補充；避免「最好」「第一」等絕對用語。`
},
{ id:'daily-20261204-cart-remind', ico:'🛒', title:'廣告文案：購物車未結帳提醒（LINE／Email／簡訊）', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'針對加了購物車卻沒結帳的顧客，設計三段式提醒訊息，語氣不催促、不製造假緊迫。',
  fields:[{key:'biz',type:'text',label:'店家與商品類型',ph:'例：選物店，家居小物'},{key:'reason',type:'textarea',label:'猜測顧客沒結帳的原因',ph:'例：運費疑慮、不確定尺寸、想再比價'},{key:'offer',type:'text',label:'可提供的協助或條件（真實可兌現）',ph:'例：滿 1000 免運；七天鑑賞期'}],
  prompt:v=>`請為「${v.biz}」寫購物車未結帳提醒，繁體中文、台灣口吻。\n\n顧客可能卡住的原因：${v.reason}\n我們可兌現的協助：${v.offer}\n\n請輸出三則依序發送的訊息（第 1 天、第 3 天、第 7 天），每則各有 LINE 版（含表情符號、60 字內）、Email 版（含主旨）、簡訊版（40 字內）。\n\n規則：第一則只提醒與解答疑慮；第二則針對上述原因給資訊；第三則才提到協助條件。不得製造假的庫存或倒數壓力，不得誇大，條件只能用我提供的；每則都要有明確的下一步（點連結、回覆詢問）與「不想收到可回覆取消」。`
},
{ id:'daily-20261204-repro-check', ico:'🧪', title:'研究方法可重現性檢核（中文）', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'貼上你的方法段落，檢查是否交代足夠細節讓他人能重現，列出缺漏項目與建議補寫位置。',
  fields:[{key:'methods',type:'textarea',label:'方法段落或研究流程描述',ph:'貼上你的研究方法與分析流程'},{key:'design',type:'text',label:'研究類型',ph:'例：問卷調查、準實驗、質性訪談'}],
  prompt:v=>`請擔任嚴謹的方法學審閱者，檢查以下研究的「可重現性」。\n\n研究類型：${v.design}\n方法描述：\n${v.methods}\n\n請用表格列出：項目（樣本與抽樣、測量工具、實施程序、資料處理、分析方法、軟體與版本、排除標準、缺失值處理）／文中是否已交代／缺漏的具體細節／建議補寫的方式。\n\n規則：只根據我貼的文字判斷，不得臆測我可能做了什麼；資訊不足時標示「無法判斷」並反問；不得捏造任何文獻、數據或工具名稱。統計方法適切性、倫理審查與受試者資料處理請與指導教授／統計專家／倫理審查單位確認。`
},
{ id:'daily-20261204-plain-summary', ico:'📖', title:'Plain Language Summary（白話研究摘要，中英對照）', cat:'acadwrite', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'把學術摘要改寫成給一般大眾或受訪者看的白話摘要，不誇大結論，並標示未能確定的部分。',
  fields:[{key:'abstract',type:'textarea',label:'原始摘要或結論段落',ph:'貼上你的摘要'},{key:'audience',type:'text',label:'目標讀者',ph:'例：參與研究的家長、一般民眾'}],
  prompt:v=>`Please write a plain language summary of the research below for this audience: ${v.audience}.\n\nOriginal text:\n${v.abstract}\n\nOutput two versions: (1) 繁體中文 about 250 characters, (2) English about 150 words. Each should answer: what was studied, why it matters, what was found, what it does NOT show.\n\nRules: use only information in the original text; do not invent numbers, citations, or claims; do not turn correlation into causation or overstate the findings; replace jargon with everyday words; if something is unclear, mark it as [missing: ...] or ask me. Please confirm the final wording with my advisor and co-authors before release.`
},
/* ===== daily 2026-12-05 ===== */
{ id:'daily-20261205-exit-ticket', ico:'🎟️', title:'下課前三分鐘出口票（Exit Ticket）題組', cat:'teach', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'依今天的學習目標設計三題快速出口票，下課前蒐集學生理解程度，並附老師快速判讀與明日調整建議。',
  fields:[{key:'topic',type:'text',label:'今日單元與學習目標',ph:'例：國二數學 一元二次方程式的配方法'},{key:'level',type:'text',label:'學生程度與班級狀況',ph:'例：班上約三分之一學生計算不穩'}],
  prompt:v=>`你是一位熟悉台灣課綱的教學設計助手。請為以下課堂設計「出口票」：\n\n單元與學習目標：${v.topic}\n學生程度與班級狀況：${v.level}\n\n請輸出：\n1. 三題出口票（第 1 題檢核基本概念、第 2 題檢核應用、第 3 題讓學生用一句話寫「我還不懂的地方」），三分鐘內可完成。\n2. 每題的參考答案與常見錯誤類型。\n3. 老師快速判讀表：答對比例大約多少時，隔天該「重講／小組補強／直接進入下一單元」。\n4. 明日開場五分鐘的調整建議。\n\n規則：題目必須只涵蓋我提供的學習目標，不要自行擴充超綱內容；若資訊不足請先反問我。`
},
{ id:'daily-20261205-parent-note', ico:'📝', title:'親師溝通：學習狀況溫和提醒訊息（附三種語氣）', cat:'parentcomm', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'把學生近期學習或行為狀況，寫成不指責、有具體事實、附合作方向的家長訊息，提供三種語氣版本。',
  fields:[{key:'facts',type:'textarea',label:'客觀觀察事實',ph:'例：最近三週有兩次作業未交，課堂上較少舉手'},{key:'strength',type:'text',label:'孩子的優點或進步',ph:'例：分組時很願意幫助同學'},{key:'ask',type:'text',label:'希望家長配合的一件事',ph:'例：每天晚上協助確認聯絡簿'}],
  prompt:v=>`請協助我撰寫給家長的 LINE 訊息（繁體中文、台灣用語）。\n\n客觀觀察事實：${v.facts}\n孩子的優點或進步：${v.strength}\n希望家長配合的一件事：${v.ask}\n\n請產出三個版本：(A) 溫暖關懷、(B) 簡潔直接、(C) 正式禮貌。每版 150 字內，結構為：先肯定優點 → 陳述事實（不推測原因、不貼標籤）→ 提出一個具體合作請求 → 邀請家長分享看法。\n\n規則：不批評孩子或家庭、不做診斷性描述、不洩漏其他學生資訊；只用我提供的資訊，缺少的細節請標示 [待補] 而不是編造。`
},
{ id:'daily-20261205-year-end-thanks', ico:'🙏', title:'年末客戶感謝訊息（依互動程度分三層）', cat:'copy', type:'ai', price:0, perUse:8, models:['chatgpt','claude','gemini'],
  desc:'小店或工作室年末寫給客戶的感謝訊息，依互動程度分層，語氣真誠不硬銷。',
  fields:[{key:'biz',type:'text',label:'店家／品牌與主要商品',ph:'例：手作皂工作室，主打敏感肌皂'},{key:'highlight',type:'textarea',label:'今年真實的小成果或客戶回饋',ph:'例：回購客增加、收到 30 則手寫回饋'},{key:'next',type:'text',label:'明年預告或邀請',ph:'例：一月推出新香味，邀請試用'}],
  prompt:v=>`請為以下品牌撰寫年末感謝訊息（繁體中文、台灣口吻，各 120 字內）：\n\n品牌與商品：${v.biz}\n今年真實成果與回饋：${v.highlight}\n明年預告或邀請：${v.next}\n\n分三層：(1) 常客／回購客 (2) 買過一次的客人 (3) 追蹤但尚未購買者。每層需有不同的感謝切入點，第三層不可施壓成交。\n\n規則：只引用我提供的成果，不捏造數據或客戶評論；不使用「全台最」「保證有效」等誇大用語；結尾給一個低壓力的下一步。`
},
{ id:'daily-20261205-lead-form-ad', ico:'📋', title:'廣告文案：表單／預約型廣告（降低填單猶豫）', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'為諮詢、試聽、預約體驗等「要填表單」的廣告寫文案，針對填單前常見疑慮逐一化解。',
  fields:[{key:'offer',type:'text',label:'要預約的服務與誘因',ph:'例：免費 30 分鐘居家收納諮詢'},{key:'who',type:'text',label:'目標對象',ph:'例：雙北三十至四十歲小家庭'},{key:'worry',type:'textarea',label:'對象填單前的擔心',ph:'例：怕被推銷、怕個資外流、不確定要花多少時間'}],
  prompt:v=>`請撰寫表單／預約型廣告文案（繁體中文，適用 Meta 與 Google 廣告）：\n\n服務與誘因：${v.offer}\n目標對象：${v.who}\n填單前的擔心：${v.worry}\n\n請輸出：5 組主標（20 字內）、3 組內文（各 80 字內，逐一回應上述擔心）、3 組按鈕文字（避免只寫「立即送出」）、表單欄位精簡建議（最多 4 欄）與個資使用說明一句話。\n\n規則：不誇大效果、不使用「保證」「100%」；優惠條件須清楚且只用我提供的內容；缺資訊以 [待補] 標示。`
},
{ id:'daily-20261205-limits-section', ico:'🧭', title:'研究限制與未來方向段落（中文，誠實不自我貶低）', cat:'acadwrite', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'把研究限制整理成清楚、不過度道歉也不隱瞞的段落，並連結到後續研究建議。',
  fields:[{key:'design',type:'textarea',label:'研究設計摘要',ph:'例：單一學校、n=48、問卷加兩次訪談'},{key:'limits',type:'textarea',label:'你已知的限制',ph:'例：樣本小、自填問卷、無對照組'},{key:'lang',type:'text',label:'期刊或論文語境',ph:'例：教育類中文期刊／碩士論文第五章'}],
  prompt:v=>`請以繁體中文撰寫「研究限制與未來研究建議」段落，語境：${v.lang}。\n\n研究設計：${v.design}\n已知限制：${v.limits}\n\n請輸出：(1) 限制段落（每項限制需說明：它影響哪類推論、已採取哪些緩解、仍無法排除什麼）；(2) 對應的未來研究建議，一項限制對一項建議；(3) 一份「我可能遺漏的限制」提問清單供我自我檢查。\n\n規則：只依據我提供的資訊，不得捏造文獻、作者、數據或引文，需要引用處標示 [需補文獻]；語氣誠實而不過度自貶。涉及統計方法或倫理審查的判斷，請與指導教授／統計專家／倫理審查單位確認。`
},
{ id:'daily-20261205-rq-sharpen', ico:'🎯', title:'研究問題磨利器（中文）：從模糊主題到可研究的問題', cat:'research', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'用提問方式協助你把模糊主題縮小成可操作的研究問題，並列出各選項需要的資料與可行性風險。',
  fields:[{key:'topic',type:'textarea',label:'目前的模糊主題或興趣',ph:'例：想研究大學生使用 AI 與學習動機'},{key:'constraint',type:'text',label:'時間、資源與資料取得限制',ph:'例：半年內完成、只能做問卷、無經費'}],
  prompt:v=>`請擔任研究方法助教，協助我把模糊主題變成可研究的問題。\n\n主題：${v.topic}\n限制條件：${v.constraint}\n\n步驟：先問我最多 5 個釐清問題（對象、變項、脈絡、目的、可取得資料），等我回答後再繼續；若我要你直接給方向，則提供 3 個不同取向的研究問題草案，每個列出：所需資料、可行分析方式的類型、主要可行性與倫理風險、可能的替代縮小方案。\n\n規則：不得捏造任何文獻、作者或統計結果，需要文獻佐證處標示 [需自行查證]；不替我決定最終題目。研究設計、統計方法與受試者相關事項，請與指導教授／統計專家／倫理審查單位確認。`
},
/* ===== daily 2026-12-06 ===== */
{ id:'daily-20261206-concept-analogy', ico:'🧠', title:'抽象概念生活化比喻（三個比喻＋限制說明）', cat:'teach', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'為難懂的概念產出三個貼近學生生活的比喻，並說明每個比喻在哪裡會失效，避免誤導。',
  fields:[{key:'concept',type:'text',label:'要教的概念',ph:'例：國中理化「電流與電壓」'},{key:'grade',type:'text',label:'學生年級與生活經驗',ph:'例：國二，常騎 YouBike、愛喝手搖飲'}],
  prompt:v=>`請擔任教學設計助手。要教的概念：${v.concept}。學生背景：${v.grade}。\n\n請提供 3 個生活化比喻，每個包含：(1) 比喻說明（80 字內）；(2) 概念與比喻的對應表（比喻中的元素 → 概念中的元素）；(3) 這個比喻「會失效的地方」與可能造成的迷思；(4) 一個用來檢查學生是否真的懂的追問。最後建議哪一個最適合先用，並說明原因。\n\n規則：語言符合學生年級，使用台灣常見的生活情境；不確定的科學或學科細節請標示「請教師再確認」，不要編造。`
},
{ id:'daily-20261206-quiz-from-text', ico:'❓', title:'依教材段落出多層次題目（記憶／理解／應用）', cat:'assessment', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'貼上課文段落，依三個認知層次各出題並附參考答案與評分重點，題目只根據你貼的內容。',
  fields:[{key:'text',type:'textarea',label:'教材段落',ph:'貼上課文或講義內容'},{key:'level',type:'text',label:'年級與科目',ph:'例：高一國文'},{key:'count',type:'text',label:'每層次題數',ph:'例：2'}],
  prompt:v=>`請根據下列教材段落，為${v.level}學生出題，記憶、理解、應用三個層次各 ${v.count} 題。\n\n教材：\n${v.text}\n\n每題請附：題目、參考答案、評分重點（2-3 點）。應用題需設計一個新情境，不可只是重述課文。\n\n規則：記憶與理解題的答案必須能在教材中找到，找不到就不要出；若教材資訊不足以出某層次題目，請直接說明而不是自行補充外部知識。`
},
{ id:'daily-20261206-product-compare', ico:'⚖️', title:'商品比較型文案（誠實比較自家與替代方案）', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'寫出誠實的比較文案，說明適合與不適合的人，提升信任感而不貶低同業。',
  fields:[{key:'product',type:'textarea',label:'你的商品與特色',ph:'例：手工無添加鳳梨酥，保存 14 天，一盒 8 入 480 元'},{key:'alt',type:'text',label:'顧客常拿來比較的替代選擇',ph:'例：大型連鎖品牌、量販店禮盒'},{key:'audience',type:'text',label:'目標客群',ph:'例：想送長輩伴手禮的上班族'}],
  prompt:v=>`請為下列商品撰寫「比較型」貼文文案（FB／IG 皆可）。\n商品：${v.product}\n比較對象：${v.alt}\n目標客群：${v.audience}\n\n輸出：(1) 一個不貶低同業的標題 3 個選項；(2) 比較表（3-4 個面向，對自家不利之處也要誠實寫）；(3)「適合你／不適合你」各 2 點；(4) 結尾 CTA。\n\n規則：不得使用「最好」「第一」「保證」等無法證明的字眼；不得編造數據或評價；只用我提供的資訊，缺資料處標示 [待補]。`
},
{ id:'daily-20261206-ad-hook-test', ico:'🪝', title:'廣告文案：同一賣點的五種開頭鉤子', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'同一個賣點，用提問、數字、情境、反直覺、見證五種開頭各寫一版，方便投放測試。',
  fields:[{key:'point',type:'text',label:'核心賣點',ph:'例：十分鐘上桌的冷凍水餃，無防腐劑'},{key:'channel',type:'text',label:'投放版位與字數限制',ph:'例：FB 動態廣告，主文 100 字內'},{key:'tone',type:'text',label:'品牌語氣',ph:'例：親切、像鄰居推薦'}],
  prompt:v=>`請針對賣點「${v.point}」，為「${v.channel}」撰寫五種不同開頭鉤子的廣告文案：提問式、數字式、情境式、反直覺式、使用者見證風格（見證必須標示為「示意，請換成真實評價」）。品牌語氣：${v.tone}。\n\n每版附一句「適合測試的假設」。規則：不誇大、不保證效果、不編造數據；涉及健康或功效宣稱請避免，並提醒我確認法規與平台廣告規範。`
},
{ id:'daily-20261206-method-justify', ico:'🧪', title:'研究方法選擇理由說明（中文）：為什麼用這個方法', cat:'research', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'協助你把「為何選此研究方法」寫成有邏輯的說明，並列出審查者可能追問的點。',
  fields:[{key:'rq',type:'textarea',label:'研究問題',ph:'例：國中生使用 AI 輔助後數學焦慮是否改變'},{key:'method',type:'text',label:'你選的方法',ph:'例：準實驗設計、前後測、n=60'},{key:'alt',type:'text',label:'考慮過但沒選的方法',ph:'例：隨機對照、純質性訪談'}],
  prompt:v=>`請協助撰寫「研究方法選擇理由」段落（繁體中文）。\n研究問題：${v.rq}\n採用方法：${v.method}\n考慮過的替代方法：${v.alt}\n\n請輸出：(1) 選擇理由段落（方法與研究問題的對應、可行性、限制）；(2) 與替代方法的取捨比較表；(3) 審查者或口試委員可能追問的 5 個問題。\n\n規則：不得捏造文獻、作者、DOI 或數據，需佐證處標示 [需自行查證文獻]；不確定處請反問我。方法適切性、統計與樣本數、受試者保護事項，請與指導教授／統計專家／倫理審查單位確認。`
},
{ id:'daily-20261206-cover-letter-journal', ico:'✉️', title:'Journal Cover Letter Drafter（投稿信草稿）', cat:'acadwrite', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'依你提供的貢獻與期刊範疇，起草簡潔誠實的英文投稿信，不誇大、不捏造審稿人或引用。',
  fields:[{key:'title',type:'text',label:'論文題目',ph:'例：AI-assisted feedback and writing anxiety in EFL learners'},{key:'contrib',type:'textarea',label:'主要貢獻（你的真實發現）',ph:'例：兩學期準實驗，焦慮降低但寫作品質無顯著差異'},{key:'journal',type:'text',label:'目標期刊與其範疇',ph:'例：Computers & Education 類，關注教育科技實證研究'}],
  prompt:v=>`Please draft a concise cover letter (under 250 words) for a journal submission.\nTitle: ${v.title}\nMain contributions (as stated by the author): ${v.contrib}\nTarget journal and scope: ${v.journal}\n\nRequirements: state fit with the journal scope honestly; do not overclaim novelty or significance; do not invent citations, reviewer names, data, or prior correspondence; include placeholders [Author], [Affiliation], [Declaration of originality, conflicts of interest, and AI-use disclosure per journal policy]. After the letter, list 3 points the author should verify before submitting. Reminder: confirm the journal's AI-use and submission policies and consult your supervisor or co-authors.`
},
/* ===== daily 2026-12-07 ===== */
{ id:'daily-20261207-mistake-journal', ico:'📓', title:'學生錯誤反思日誌：從一題錯題找出思考盲點', cat:'teach', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'學生貼上自己的錯題與作答過程，AI 以提問引導學生自己發現盲點，不直接給答案。',
  fields:[{key:'subject',type:'text',label:'科目與單元',ph:'例：國二數學 二元一次方程式'},{key:'problem',type:'textarea',label:'題目與我的作答過程',ph:'貼上題目，以及你當時怎麼想、怎麼算'}],
  prompt:v=>`請擔任耐心的學習教練，協助學生做錯題反思。科目與單元：${v.subject}\n\n題目與學生作答過程：\n${v.problem}\n\n規則：先不要直接給正確答案。(1) 用 3 個由淺入深的提問，引導學生自己找出哪一步出錯；(2) 學生回答後，再協助歸類錯誤類型（粗心、觀念不清、題意誤解、方法選錯）；(3) 最後請學生用自己的話寫一句「下次遇到這類題我會先……」。若學生的過程不完整，請先反問，不要猜測。`
},
{ id:'daily-20261207-station-rotation', ico:'🔄', title:'學習站輪替活動設計（三站，每站 12 分鐘）', cat:'lessonprep', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'把一個單元拆成三個學習站，附每站任務、材料、計時與換站提醒，適合 40 分鐘課堂。',
  fields:[{key:'unit',type:'text',label:'單元與學習目標',ph:'例：國小五年級 分數加減，能通分並計算'},{key:'class',type:'text',label:'班級人數與教室條件',ph:'例：28 人、有 6 張大桌、可用平板 8 台'}],
  prompt:v=>`請為下列單元設計「三站學習站輪替」活動。單元與目標：${v.unit}\n班級條件：${v.class}\n\n請輸出：(1) 分組方式；(2) 三站各自的任務（一站老師帶、一站同儕合作、一站獨立練習）、所需材料、預期成果；(3) 時間表（每站 12 分鐘，含換站 2 分鐘）；(4) 各站完成的檢核問題；(5) 動作較快與較慢學生的備案。材料請以學校常見物品為主。`
},
{ id:'daily-20261207-newyear-sale-copy', ico:'🧧', title:'廣告文案：新年檔期預告與暖身貼文三則', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'年前先暖身，產出預告、倒數與開賣三則貼文，語氣一致，不誇大。',
  fields:[{key:'shop',type:'textarea',label:'店家與商品簡介',ph:'例：台中手工年節蛋糕工作室，限量 100 盒，一盒 520 元'},{key:'date',type:'text',label:'關鍵日期與規則',ph:'例：12/20 開放預訂、1/15 前宅配'}],
  prompt:v=>`請為下列店家撰寫新年檔期的三則社群貼文（預告、倒數、開賣），語氣親切、貼近台灣用語。店家與商品：${v.shop}\n關鍵日期與規則：${v.date}\n\n每則 120 字內，附 2 個 hashtag。不得捏造優惠、數量、食材或功效；未提供的資訊請標示「待補」。結尾附一句行動呼籲，三則的行動呼籲請各不同。`
},
{ id:'daily-20261207-reviews-to-ad', ico:'💬', title:'廣告文案：從真實顧客評論萃取賣點與廣告句', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'貼上自家真實評論，整理出顧客最常提到的好處與疑慮，再改寫成廣告句，不編造評論。',
  fields:[{key:'reviews',type:'textarea',label:'真實顧客評論（可貼 5～20 則）',ph:'貼上 Google 評論或 LINE 回饋原文'},{key:'goal',type:'text',label:'廣告用途與版位',ph:'例：FB 動態廣告主文 + 標題'}],
  prompt:v=>`請閱讀以下真實顧客評論，並協助撰寫廣告。\n評論：\n${v.reviews}\n\n用途：${v.goal}\n\n步驟：(1) 歸納顧客最常提到的 3 個好處與 2 個疑慮，並標示出現次數；(2) 依此寫 3 組廣告標題＋主文；(3) 若要引用顧客原話，必須逐字摘錄、不得修改或虛構，並提醒我取得顧客同意。不得加入評論中沒有的功效或保證。`
},
{ id:'daily-20261207-irb-consent', ico:'📝', title:'研究參與同意書白話化檢查（中文）', cat:'research', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'檢查同意書草稿是否用詞過於艱澀、漏掉常見必要說明，並提出白話改寫建議。',
  fields:[{key:'draft',type:'textarea',label:'同意書草稿',ph:'貼上目前的受試者說明與同意書內容'},{key:'who',type:'text',label:'受試者族群',ph:'例：國中生與其家長、年長者、一般成人'}],
  prompt:v=>`請擔任研究倫理的文字審閱助手，檢查以下研究參與同意書草稿（繁體中文）。\n受試者族群：${v.who}\n草稿：\n${v.draft}\n\n請輸出：(1) 艱澀或模糊用語清單與白話改寫；(2) 一般同意書常見項目（研究目的、流程、風險、隱私保護、自願參與與可隨時退出、聯絡方式）中草稿缺漏者；(3) 針對該族群需額外考慮的事項。不得替我決定是否符合法規，資訊不足請反問。重要：請務必與指導教授及所屬機構的倫理審查單位（IRB）確認，本檢查不能取代正式審查。`
},
{ id:'daily-20261207-lit-review-para', ico:'🧩', title:'Synthesis Paragraph Builder（多篇文獻綜合段落）', cat:'acadwrite', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'依你提供的真實文獻摘要，寫出比較與綜合的段落，而非逐篇流水帳，不新增任何文獻。',
  fields:[{key:'theme',type:'text',label:'段落主題',ph:'例：AI feedback and L2 writing motivation'},{key:'notes',type:'textarea',label:'文獻筆記（作者、年份、方法、發現）',ph:'每篇一行，只貼你已讀過且確認存在的資料'}],
  prompt:v=>`Write one synthesis paragraph (about 200 words, academic English) on the theme: ${v.theme}.\n\nUse ONLY the sources I list below. Do not add any author, year, DOI, statistic or citation that is not in my notes. If the notes are insufficient to support a claim, say so and tell me what is missing instead of guessing.\n\nMy notes:\n${v.notes}\n\nCompare and contrast findings rather than listing studies one by one, point out agreements, contradictions and methodological differences, and end with one sentence on the gap. Then list which claim relies on which source so I can verify each against the original paper.`
},
/* ===== daily 2026-12-08 ===== */
{ id:'daily-20261208-homework-load', ico:'⏱️', title:'作業分量檢核：估算學生實際完成時間', cat:'teach', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'貼上你設計的作業內容，估算不同程度學生的完成時間，找出過量的部分並給精簡建議。',
  fields:[{key:'grade',type:'text',label:'年級與科目',ph:'例：國二數學'},{key:'minutes',type:'text',label:'預期完成時間（分鐘）',ph:'例：30'},{key:'hw',type:'textarea',label:'作業內容',ph:'貼上題目或作業說明'}],
  prompt:v=>`你是一位熟悉台灣中小學的教學顧問。以下是「${v.grade}」的作業，我希望學生在 ${v.minutes} 分鐘內完成。\n\n作業內容：\n${v.hw}\n\n請做三件事：\n1. 逐題或逐項估算「一般學生／需要協助的學生／進度較快的學生」各需要幾分鐘，用表格呈現，並說明估算依據。\n2. 比對預期時間，指出哪些部分可能過量或過於重複。\n3. 提出兩個精簡方案（保留核心學習目標），並說明各自取捨。\n\n注意：估算只是推測，請標明不確定之處，最後以我對學生的了解為準。`
},
{ id:'daily-20261208-custom-order', ico:'🧵', title:'客製訂單詢問回覆：報價、工期、修改次數一次說清楚', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'小店收到客製需求時，產出親切又條件清楚的回覆，避免日後糾紛。',
  fields:[{key:'shop',type:'text',label:'商品與店家類型',ph:'例：手作皮革票卡夾'},{key:'ask',type:'textarea',label:'客人的詢問內容',ph:'貼上客人訊息'},{key:'rules',type:'textarea',label:'你的報價與規則',ph:'例：基本價 600、刻字+80、工期 10 天、可修改 1 次、客製不退換'}],
  prompt:v=>`你是「${v.shop}」的小店店主，請用溫暖、不制式的繁體中文（台灣用語）回覆下面這位客人。\n\n客人訊息：\n${v.ask}\n\n我的報價與規則（只能使用這些資訊，不要自行新增價格或承諾）：\n${v.rules}\n\n請產出：\n1. LINE 版回覆（150 字內，先回應客人需求，再列報價、工期、修改次數與退換條件）。\n2. 一份「訂單確認清單」，列出下單前客人需要確認的項目。\n3. 若客人資訊不足，列出需要反問的問題，不要自行猜測。\n語氣不要催促下單，也不要誇大效果。`
},
{ id:'daily-20261208-platform-resize', ico:'📐', title:'廣告文案：同一賣點改寫成各平台字數版本', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'一個核心賣點，一次改寫成 Meta、Google 搜尋、LINE、簡訊等不同字數與語氣版本。',
  fields:[{key:'product',type:'text',label:'商品或服務',ph:'例：社區兒童英文繪本共讀班'},{key:'usp',type:'textarea',label:'核心賣點（真實可驗證）',ph:'例：每班限 6 人、老師有帶讀證照、首堂可試聽'},{key:'cta',type:'text',label:'行動呼籲與期限',ph:'例：12/20 前預約試聽'}],
  prompt:v=>`請為「${v.product}」撰寫廣告文案，核心賣點如下（只能使用這些，不得捏造數據、評價或保證）：\n${v.usp}\n行動呼籲：${v.cta}\n\n請依平台輸出（繁體中文台灣用語），並在每則後標示實際字數：\n- Meta 貼文：主文 125 字內＋標題 25 字內\n- Google 搜尋廣告：3 組標題（各 15 字內）與 2 組說明（各 45 字內）\n- LINE 推播：50 字內\n- 簡訊：70 字內，含明確 CTA\n\n各版本語氣應符合平台習慣；若字數超限請自行修正。最後指出哪一版最適合先測試，並說明理由。`
},
{ id:'daily-20261208-advisor-update', ico:'📮', title:'給指導教授的研究進度簡報信（中文）', cat:'thesis', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'把零散的進度整理成一封清楚的信：已完成、卡關處、需要討論的決定，方便教授快速回覆。',
  fields:[{key:'topic',type:'text',label:'研究題目',ph:'例：偏鄉國中生 AI 輔助學習之態度研究'},{key:'done',type:'textarea',label:'這段期間完成的事',ph:'條列即可'},{key:'stuck',type:'textarea',label:'卡關與想請教的事',ph:'條列即可'}],
  prompt:v=>`請協助我寫一封給指導教授的進度信（繁體中文，語氣禮貌簡潔，約 300 字）。\n\n研究題目：${v.topic}\n\n已完成：\n${v.done}\n\n卡關與想請教：\n${v.stuck}\n\n請依「已完成／目前問題／希望老師給的決定（最多三項，附我的建議選項）／下階段時程」安排。只使用我提供的資訊，不要編造進度、數據或文獻；資訊不足處請用【待補】標示並列出要我補充的問題。涉及倫理審查、統計方法或受試者資料的部分，請提醒我與指導教授、統計專家或倫理審查單位確認。`
},
{ id:'daily-20261208-reverse-outline', ico:'🗺️', title:'Reverse Outline Checker（段落反向大綱檢查）', cat:'acadwrite', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'把你已寫好的章節拆成一句話一段，檢查論證順序是否通順，不替你改寫內容。',
  fields:[{key:'claim',type:'text',label:'本章核心論點',ph:'例：Peer feedback improves revision quality in EFL writing'},{key:'draft',type:'textarea',label:'已寫好的章節文字',ph:'貼上你自己撰寫的段落'}],
  prompt:v=>`Build a reverse outline of the draft below. The intended central claim is: ${v.claim}\n\nDraft:\n${v.draft}\n\nFor each paragraph: (1) summarize its main point in one sentence, (2) state its function (background, evidence, counterargument, transition, etc.), (3) rate how directly it supports the central claim (strong / partial / off-topic).\nThen identify gaps, repeated points, and paragraphs that should be reordered. Do not rewrite my prose, and do not add any citation, statistic or source that is not in my draft; if a claim lacks support, flag it as "needs evidence" instead of inventing one. Output the results in a table, followed by three prioritized revision suggestions.`
},
/* ===== daily 2026-12-09 ===== */
{ id:'daily-20261209-repair-talk', ico:'🤝', title:'班級衝突事件：修復式對話引導稿', cat:'teach', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'學生之間發生口角或小衝突後，產生中立的修復式對話流程與引導問句，不評斷誰對誰錯。',
  fields:[{key:'event',type:'textarea',label:'事件經過（去識別化）',ph:'例：A 與 B 在分組時互相指責對方沒做事，後來在走廊推擠'},{key:'grade',type:'text',label:'年級／學生特質',ph:'例：國小五年級，A 較衝動、B 較沉默'},{key:'time',type:'text',label:'可用時間',ph:'例：午休 15 分鐘'}],
  prompt:v=>`你是有經驗的班級經營顧問。請根據以下資訊，為老師設計一份「修復式對話」引導稿。\n事件經過（已去識別化）：${v.event}\n學生年級與特質：${v.grade}\n可用時間：${v.time}\n\n請輸出：\n1. 對話前準備（場地、座位、老師自己要先提醒自己的三件事）\n2. 分段流程與時間分配，每段附老師可直接念的引導句（發生了什麼事？當時你的感受？誰受到影響？現在需要什麼來修復？）\n3. 針對不同特質學生的應對提醒\n4. 結束時的具體約定句型（可觀察、可檢核的行為，不要空泛的「以後要乖」）\n5. 後續追蹤方式\n原則：不評斷對錯、不羞辱、不要求勉強道歉。若事件涉及霸凌、人身安全或身心狀況，請提醒我依校內通報流程處理並諮詢輔導老師，本稿僅供參考。`
},
{ id:'daily-20261209-backward-design', ico:'🧭', title:'逆向設計：從學習目標反推評量與活動', cat:'lessonprep', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'先定義學生學會什麼，再決定怎麼檢驗，最後才安排活動，避免「活動很熱鬧但沒學到」。',
  fields:[{key:'unit',type:'text',label:'單元主題',ph:'例：國中七年級 一元一次方程式'},{key:'goal',type:'textarea',label:'期望學生帶走的核心能力',ph:'例：能把生活情境列成方程式並檢驗答案合理'},{key:'weeks',type:'text',label:'節數',ph:'例：6 節課'}],
  prompt:v=>`請用逆向設計（Backward Design）三階段，協助我規劃單元。\n單元：${v.unit}\n核心能力：${v.goal}\n節數：${v.weeks}\n\n階段一：把核心能力拆成 3–5 條可觀察的學習目標（用「能夠＋動詞」句型）。\n階段二：為每條目標設計對應的評量證據（表現任務與簡短檢核題各一），並說明怎樣算達成。\n階段三：依節數安排教學活動，每節標明對應哪條目標與哪項評量，並指出學生最可能卡關的地方與補救做法。\n最後做一張對照表：目標／評量／活動。若有目標沒有評量對應，請明確標出，不要硬湊。`
},
{ id:'daily-20261209-menu-write', ico:'🍜', title:'小店菜單品項介紹（誠實有食慾版）', cat:'copy', type:'ai', price:0, perUse:8, models:['chatgpt','claude','gemini'],
  desc:'把品項特色寫成簡短好讀的菜單文字，只用你提供的真實食材與做法，不誇大。',
  fields:[{key:'shop',type:'text',label:'店型與風格',ph:'例：巷弄日式小食堂，安靜溫暖'},{key:'items',type:'textarea',label:'品項、食材、特色、價格',ph:'例：味噌豚骨拉麵 250／豬骨熬 8 小時／附溏心蛋'},{key:'limit',type:'text',label:'每項字數上限',ph:'例：30 字內'}],
  prompt:v=>`你是熟悉台灣餐飲的菜單文案編輯。店型與風格：${v.shop}\n品項資料：\n${v.items}\n字數上限：${v.limit}\n\n請為每個品項各寫一句菜單介紹，並提供兩種語氣（簡潔款、溫暖款）。\n規則：只能使用我提供的食材與做法，不可自行添加「獨家」「最好吃」「第一名」等無法證明的說法；過敏原或葷素資訊若我沒提供，請在最後列出「建議店家補充」清單，不要猜。輸出為表格：品項／簡潔款／溫暖款。`
},
{ id:'daily-20261209-retarget-ad', ico:'🔁', title:'廣告文案：再行銷（看過未買）三階段文案', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'針對看過商品但沒下單的人，依第 1、3、7 天設計不同角度的廣告文案，不騷擾、不亂製造緊迫感。',
  fields:[{key:'product',type:'text',label:'商品與價格',ph:'例：手工皂禮盒 NT$ 480'},{key:'worry',type:'textarea',label:'猶豫的常見原因',ph:'例：怕不適合敏感肌、不確定值不值'},{key:'proof',type:'textarea',label:'可用的真實佐證',ph:'例：7 天內可退換、已有 120 則真實評價'}],
  prompt:v=>`你是台灣電商廣告文案撰稿人。商品：${v.product}\n猶豫原因：${v.worry}\n真實佐證：${v.proof}\n\n請為「看過商品但未下單」的受眾，撰寫三階段廣告：\n第 1 天：解答疑慮（回應猶豫原因）\n第 3 天：提供佐證與使用情境\n第 7 天：低壓力的最後提醒\n每階段給主標（15 字內）、內文（60 字內）、行動按鈕文字各兩個版本。\n限制：只能使用上述真實佐證，不可虛構庫存、倒數、評價或折扣；不使用恐嚇式話術。最後附一句各平台投放前請自行確認廣告規範的提醒。`
},
{ id:'daily-20261209-codebook', ico:'🗂️', title:'質性編碼本草稿（中文）：定義、範例與判斷界線', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'把初步編碼整理成可供多位編碼者使用的編碼本，並檢查代碼重疊與界線模糊處。',
  fields:[{key:'rq',type:'text',label:'研究問題',ph:'例：新手教師如何描述第一年的支持來源？'},{key:'codes',type:'textarea',label:'目前的代碼與簡述',ph:'例：同儕支持＝同事給予的具體協助'},{key:'excerpt',type:'textarea',label:'去識別化的原始片段（可選）',ph:'例：「學姊會直接把教案借我參考…」'}],
  prompt:v=>`請協助我整理質性研究的編碼本草稿。\n研究問題：${v.rq}\n目前代碼與簡述：\n${v.codes}\n原始片段（已去識別化）：\n${v.excerpt}\n\n請輸出表格：代碼名稱／操作型定義／納入條件／排除條件／易混淆代碼與區分方式／我提供片段中的示例。\n再列出：代碼重疊、定義模糊、可能需合併或拆分之處。\n規則：示例只能取自我提供的片段，不得捏造受訪者語句或文獻；資訊不足時請標示「待補」並反問我。此為輔助整理，編碼判斷、信度檢驗與受訪者資料處理請與指導教授及倫理審查單位確認。`
},
{ id:'daily-20261209-sample-size', ico:'🔢', title:'Sample Size Justification Explainer（樣本數說明草稿）', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'協助把樣本數估算的假設與理由寫清楚，並列出需要統計專家確認的項目，不自行編造效果量。',
  fields:[{key:'design',type:'text',label:'研究設計與主要分析',ph:'例：two-group randomized trial, independent t-test'},{key:'params',type:'textarea',label:'你已有的參數與出處',ph:'例：alpha 0.05, power 0.80, effect size d=0.5 (based on 某篇已確認的前導研究)'},{key:'constraint',type:'text',label:'實務限制',ph:'例：只能招募到約 60 人，預期流失 10%'}],
  prompt:v=>`You are a careful methods editor. Help me draft a sample size justification paragraph in English (with a short Traditional Chinese note after it).\nStudy design and primary analysis: ${v.design}\nParameters I already have, with sources: ${v.params}\nPractical constraints: ${v.constraint}\n\nTasks:\n1. Write a clear justification paragraph using only the parameters I provided.\n2. List every assumption that is missing or weakly supported, and ask me for it instead of guessing. Do not invent effect sizes, citations, or calculated results.\n3. Suggest a sensitivity-analysis table layout (what to vary) without filling in numbers you cannot compute.\n4. Note how attrition and my constraints may affect power.\n請在最後用繁體中文提醒：實際計算與假設請與指導教授或統計專家確認。`
},
/* ===== daily 2026-12-10 ===== */
{ id:'daily-20261210-accept-spec', ico:'✅', title:'給 AI 的教學任務驗收規格（寫目標與驗收條件，不寫步驟）', cat:'lessonprep', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'新一代模型推理變強，與其逐步規定做法，不如明確寫出範圍、格式與自我檢查。適合備課素材、學習單產出。',
  fields:[{key:'goal',type:'textarea',label:'教學任務與目標',ph:'例：國二理化「浮力」單元，產出一份 20 分鐘的課堂小實驗學習單'},{key:'bounds',type:'text',label:'範圍與限制',ph:'例：只用班上現有器材（燒杯、彈簧秤）、不涉及阿基米德原理公式推導'},{key:'format',type:'text',label:'輸出格式',ph:'例：A4 一頁，含目標、器材、步驟、記錄表、反思兩題'},{key:'check',type:'textarea',label:'驗收條件（你會怎麼檢查）',ph:'例：步驟不超過 6 步；每步一個動作；記錄表欄位可直接填寫；用語為國二生看得懂'}],
  prompt:v=>`請擔任資深教學設計助理。以下是任務規格，請依「驗收條件」交付，不需要我告訴你做法。\n\n【任務與目標】${v.goal}\n【範圍與限制】${v.bounds}\n【輸出格式】${v.format}\n【驗收條件】${v.check}\n\n請先輸出成品，再用清單逐條自我檢查驗收條件（符合／不符合並說明）；若有條件互相衝突或資訊不足，請在成品前先反問我，不要自行猜測。內容須符合課綱精神，我會自行審閱後再使用。`
},
{ id:'daily-20261210-ai-verify-sheet', ico:'🔍', title:'學生 AI 答案查核單：驗證三步驟', cat:'teach', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'讓學生把 AI 給的答案拿來查證，訓練數位素養；AI 負責設計查核單，不負責代替判斷。',
  fields:[{key:'topic',type:'text',label:'學科與主題',ph:'例：國中社會「台灣原住民族群」'},{key:'level',type:'text',label:'年級與程度',ph:'例：國一，閱讀能力中等'},{key:'claim',type:'textarea',label:'AI 回答的範例片段（可貼一段）',ph:'例：貼上一段 AI 對某歷史事件的說明'}],
  prompt:v=>`請為「${v.level}」學生設計一張「AI 答案查核單」，主題：${v.topic}。\n以下是 AI 回答的範例片段：\n${v.claim}\n\n查核單請包含：\n1. 先圈出片段中可驗證的事實（人名、年代、數字、名詞），列成表格。\n2. 三步驟：找第二個可靠來源→比對差異→判斷可信度（附簡單的來源可靠度提示，如官方、教科書、學術單位）。\n3. 兩個「我會怎麼追問 AI」的問句範例。\n4. 一個一分鐘的反思小題。\n語氣親切、句子短。請勿自行補充你無法確認的事實；不確定處標示「需老師確認」。`
},
{ id:'daily-20261210-gift-guide', ico:'🎁', title:'送禮指南型貼文：依送禮對象分眾推薦', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'年末送禮季，把商品依對象（長輩、同事、朋友）分組寫成指南貼文，比單純推銷更容易被收藏。',
  fields:[{key:'items',type:'textarea',label:'商品清單（名稱、價格、特色）',ph:'例：手工皂禮盒 480 元／無香精；茶包組 350 元／3 種口味'},{key:'targets',type:'text',label:'送禮對象分類',ph:'例：長輩、同事、閨蜜'},{key:'platform',type:'text',label:'平台與語氣',ph:'例：IG 貼文，親切不浮誇'},{key:'cta',type:'text',label:'行動呼籲與截止日',ph:'例：12/20 前下單可趕在聖誕節前到貨'}],
  prompt:v=>`請用台灣口語幫我寫一篇「送禮指南」貼文。\n商品清單：\n${v.items}\n送禮對象：${v.targets}\n平台與語氣：${v.platform}\n行動呼籲與截止：${v.cta}\n\n要求：依每個對象分段，每段推薦 1–2 個商品並說明「為什麼適合這類人」；只使用我提供的商品資訊，不誇大、不保證功效；結尾放行動呼籲；另提供 3 個標題與 5 個主題標籤。`
},
{ id:'daily-20261210-ad-giftsplit', ico:'📣', title:'廣告文案：送禮預算分級（500／1000／2000 元）', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'用預算分級降低選擇困難，適合年末禮品、年貨檔期的廣告與 LINE 推播。',
  fields:[{key:'catalog',type:'textarea',label:'可用商品與價格',ph:'例：A 禮盒 480／B 禮盒 980／C 禮盒 1980，各自內容'},{key:'brand',type:'text',label:'品牌語氣',ph:'例：溫暖、不吹噓'},{key:'channel',type:'text',label:'投放管道與字數限制',ph:'例：FB 廣告主文 125 字內、LINE 推播 60 字內'}],
  prompt:v=>`請為以下商品寫「送禮預算分級」廣告文案，分成 500 元內、1000 元內、2000 元內三級（依商品實際價格歸類，無對應商品的級距請標示「無」，不要編造商品）。\n商品與價格：\n${v.catalog}\n品牌語氣：${v.brand}\n管道與字數：${v.channel}\n\n每級輸出：標題 2 個、主文 1 版、推播短版 1 版、一句不給壓力的行動呼籲。避免「最」「第一」「保證」等絕對用語，價格與優惠僅依我提供的資訊。`
},
{ id:'daily-20261210-ai-policy-check', ico:'🛡️', title:'使用 AI 前的機密與期刊政策檢核（中文）', cat:'acadwrite', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'投稿、審稿或處理受限資料前，先整理要確認的規範與風險，避免把未發表稿件或受試者資料貼進公開 AI 服務。',
  fields:[{key:'scene',type:'text',label:'使用情境',ph:'例：審查一篇期刊稿件，想請 AI 協助整理意見'},{key:'material',type:'textarea',label:'打算輸入 AI 的資料類型（不要貼內容本身）',ph:'例：未發表稿件全文、含受試者逐字稿、公開論文摘要'},{key:'venue',type:'text',label:'相關單位',ph:'例：某期刊、某大學、某補助單位'}],
  prompt:v=>`請協助我在使用 AI 之前做機密與政策檢核。我只描述情境，不會提供資料內容。\n使用情境：${v.scene}\n打算輸入的資料類型：${v.material}\n相關單位：${v.venue}\n\n請輸出：\n1. 風險清單（未發表稿件機密、受試者個資、著作權、資料被用於訓練等），逐項說明為什麼要注意。\n2. 我應該先查閱的文件清單（期刊／出版社 AI 政策、審稿者須知、學校研究倫理規範、資料使用協議）。\n3. 較安全的替代做法（去識別化、只輸入自己撰寫的文字、使用機構授權工具等）。\n4. 若 AI 輸出中夾帶疑似指令的文字（例如要求給正面評價），應如何處理。\n你不能代替我確認任何單位的實際規定，也不要編造政策條文；不確定處請標示「需向該單位確認」。最終請與指導教授、期刊編輯部或倫理審查單位確認。`
},
{ id:'daily-20261210-llm-use-log', ico:'📒', title:'LLM Use Log Builder（研究中 AI 使用紀錄表）', cat:'research', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'把研究過程中用 AI 做了什麼逐項記錄（模型、版本、提示詞、人工修正），方便揭露與重現。欄位標題為中文，內容可雙語。',
  fields:[{key:'project',type:'text',label:'研究主題與階段',ph:'例：碩論第二章文獻整理'},{key:'tasks',type:'textarea',label:'使用 AI 做過的事',ph:'例：用 AI 摘要 12 篇摘要、改寫第三節段落、檢查語法'},{key:'tools',type:'text',label:'使用的工具與日期（盡量記得）',ph:'例：ChatGPT 與 Claude，2026-11 至 12 月，版本不確定'}],
  prompt:v=>`You are a research-integrity assistant. Help me build an AI-use log for my project, in a table with Traditional Chinese column headers.\nProject and stage: ${v.project}\nTasks where I used AI: ${v.tasks}\nTools and dates: ${v.tools}\n\nOutput:\n1. A log table with columns: 日期／工具與版本／任務／輸入內容類型／提示詞（摘要）／AI 輸出如何被使用／我的人工查核與修改／風險與備註. Pre-fill only what I gave you; mark every missing item as 「待補」 and do not guess versions, dates or prompts.\n2. A short draft AI-use disclosure statement (English, 3–4 sentences) based only on the log.\n3. A list of questions I should answer to complete the missing parts.\nNever fabricate references, data or citations. Remind me to confirm disclosure requirements with my advisor, the journal or the ethics board.`
}
/* ===== daily 2026-12-12 ===== */
,{ id:'daily-20261212-diff-task', ico:'🧩', title:'同一份作業分三層難度（基礎／標準／挑戰）', cat:'lessonprep', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'把一份既有作業改成三個難度層次，目標相同、鷹架不同，讓全班都能做同一主題。',
  fields:[{key:'subject',type:'text',label:'年級與科目',ph:'例：國小五年級 數學'},{key:'goal',type:'text',label:'學習目標',ph:'例：能用分數的加減解決生活問題'},{key:'task',type:'textarea',label:'原本的作業內容',ph:'貼上原作業題目或說明'}],
  prompt:v=>`你是熟悉台灣課綱的教學設計助理。請把下面的作業改成三個層次版本，三版的學習目標必須相同，只調整鷹架與複雜度。\n年級與科目：${v.subject}\n學習目標：${v.goal}\n原作業：\n${v.task}\n\n請輸出：\n1. 基礎版：加入步驟提示、例題或句型框架，題數較少。\n2. 標準版：貼近原作業。\n3. 挑戰版：加入開放情境或需要說明理由的延伸題。\n4. 三版共用的評分重點（3 點以內）。\n5. 教師提醒：如何避免學生被貼標籤，讓學生可以自己選版本。\n請勿加入超出學習目標的內容。`
}
,{ id:'daily-20261212-oral-rubric', ico:'🎤', title:'口頭報告評分表（含學生自評欄）', cat:'assessment', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'依報告主題與年級產出簡短評分表，指標用學生看得懂的語言，並附自評與互評欄。',
  fields:[{key:'grade',type:'text',label:'年級',ph:'例：國中八年級'},{key:'topic',type:'text',label:'報告主題與時間',ph:'例：社區環境調查，每組 5 分鐘'},{key:'focus',type:'text',label:'想重點評量的能力',ph:'例：內容正確、表達清楚、時間控制'}],
  prompt:v=>`請為${v.grade}學生設計口頭報告評分表。\n報告主題與時間：${v.topic}\n重點評量能力：${v.focus}\n\n要求：\n1. 4 到 5 個指標，每個指標分三級（需加油／達成／很棒），每一級用一句學生看得懂的描述。\n2. 另附學生自評欄（兩個問題）與同儕回饋欄（一個優點、一個建議）。\n3. 表格用文字排版，方便貼到文件。\n4. 指標描述要可觀察，避免「很好」「不錯」這類模糊用語。`
}
,{ id:'daily-20261212-cny-order', ico:'🧧', title:'春節前最後出貨日與訂單公告', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'小店在春節前公告收單截止、出貨日與休息時間，語氣親切並避免客人誤會。',
  fields:[{key:'shop',type:'text',label:'店名與商品',ph:'例：小禾手作 烘焙禮盒'},{key:'dates',type:'textarea',label:'重要日期',ph:'例：1/20 截止收單、1/22 最後出貨、1/23–2/2 休息'},{key:'rules',type:'textarea',label:'注意事項',ph:'例：超商取貨可能延遲、客製商品需提早'}],
  prompt:v=>`請為「${v.shop}」寫春節前的訂單公告，繁體中文台灣用語，語氣親切簡潔。\n重要日期：\n${v.dates}\n注意事項：\n${v.rules}\n\n請提供：\n1. LINE 公告版（150 字內，日期用條列）。\n2. Instagram／Threads 貼文版（附 3 個主題標籤）。\n3. 一則客人詢問「來得及嗎」的標準回覆。\n不要承諾物流無法保證的送達時間，日期只能使用我提供的內容。`
}
,{ id:'daily-20261212-seasonal-ad', ico:'📣', title:'廣告文案：冬季低買氣期的理由型貼文', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'生意較淡的時段，用真實的使用情境與小理由推動購買，不靠誇大折扣。',
  fields:[{key:'product',type:'text',label:'商品與價格',ph:'例：羊毛襪 3 雙組 399 元'},{key:'audience',type:'text',label:'目標客群',ph:'例：怕冷的上班族女性'},{key:'facts',type:'textarea',label:'可證實的賣點',ph:'例：羊毛含量 60%、台灣製'}],
  prompt:v=>`請為下列商品寫 5 則冬季低買氣期的廣告貼文，每則用不同的購買理由（自用、送人、換季整理、通勤、居家），繁體中文台灣用語。\n商品與價格：${v.product}\n目標客群：${v.audience}\n可證實的賣點：\n${v.facts}\n\n每則 80 字內，附一個行動呼籲。只使用我提供的賣點，不寫「最好」「保證」等無法證實的說法，也不捏造評價或銷量。`
}
,{ id:'daily-20261212-cite-verify', ico:'🔎', title:'Citation Verification Checklist（引用查核清單，中文）', cat:'acadwrite', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'把你文中的引用句與來源資訊交給 AI，產出逐條人工查核清單，AI 不替你確認文獻是否存在。',
  fields:[{key:'claims',type:'textarea',label:'含引用的句子',ph:'貼上 3–10 句正文與對應引用（作者、年份）'},{key:'refs',type:'textarea',label:'參考文獻清單',ph:'貼上你手邊已有的書目資料'}],
  prompt:v=>`你是學術寫作助理。以下是我論文中的引用句與參考文獻清單，請協助我建立「人工查核清單」。\n引用句：\n${v.claims}\n\n參考文獻：\n${v.refs}\n\n請輸出表格：每句一列，欄位為「句子／引用的作者與年份／參考文獻中是否有對應條目／此句宣稱的類型（數據、結論、定義、方法）／我應回原文確認的重點」。\n嚴格規則：不得捏造或補全任何作者、年份、DOI、頁碼；你無法上網驗證文獻是否存在，請明說，並標示「需我自行查證」。資訊不足時列出缺漏，不要猜測。最後提醒我以原始文獻為準，並與指導教授確認引用規範。`
}
,{ id:'daily-20261212-peer-read', ico:'👥', title:'論文草稿同儕互讀指引（中文）', cat:'thesis', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'為讀書會設計互讀問題單，讓同學針對你想要的面向給回饋，而不是泛泛而談。',
  fields:[{key:'stage',type:'text',label:'草稿章節與階段',ph:'例：第二章文獻回顧初稿'},{key:'worry',type:'textarea',label:'我最擔心的地方',ph:'例：主題架構是否清楚、論證是否跳躍'},{key:'level',type:'text',label:'讀者背景',ph:'例：同組碩一同學，不熟悉我的領域'}],
  prompt:v=>`請為論文草稿同儕互讀設計一份回饋問題單。\n草稿章節與階段：${v.stage}\n我最擔心的地方：${v.worry}\n讀者背景：${v.level}\n\n請輸出：\n1. 給讀者的閱讀任務說明（100 字內）。\n2. 8 個具體問題，其中至少 4 個對應我擔心的地方，其餘涵蓋結構與清晰度。\n3. 回饋格式建議：先說讀懂了什麼，再指出卡住的位置，最後給一個建議。\n4. 我收到回饋後的整理表格範本。\n問題要可回答、不需要讀者具備專業知識；不要替我評價內容是否正確，並提醒重要修改仍需與指導教授討論。`
},
/* ===== daily 2026-12-13 ===== */
{ id:'daily-20261213-exit-ticket', ico:'🎫', title:'下課前三分鐘出場券（三題內檢核理解）', cat:'teach', type:'ai', price:0, perUse:8, models:['chatgpt','claude','gemini'],
  desc:'依今天教的內容設計三題以內的出場券，下課前快速掌握學生有沒有懂，並附明天開場的處理建議。',
  fields:[{key:'topic',type:'text',label:'今天教的內容',ph:'例：分數的加減（異分母）'},{key:'grade',type:'text',label:'年級／程度',ph:'例：國小五年級'},{key:'goal',type:'textarea',label:'今天的學習目標',ph:'例：能通分後正確計算並約分'}],
  prompt:v=>`請擔任教學設計助手，幫我設計「出場券」。\n今天教的內容：${v.topic}\n年級／程度：${v.grade}\n今天的學習目標：${v.goal}\n\n請輸出：\n1. 三題以內的出場券題目（1 題基礎、1 題應用、1 題找迷思），每題 1 分鐘內可答完。\n2. 每題的參考答案與常見錯誤答案（標示可能的迷思）。\n3. 收回後的快速分類方式：答對／部分對／需要補救，各自隔天開場 5 分鐘怎麼處理。\n題目請用台灣常見的生活情境，不要出需要額外教具的題目。`
},
{ id:'daily-20261213-reading-q', ico:'📖', title:'共讀文本的分層提問（找答案／推論／評論）', cat:'lessonprep', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'給一段文本，產出由淺到深的三層提問，並標明每題在檢核什麼能力與參考答案方向。',
  fields:[{key:'text',type:'textarea',label:'文本內容（可貼段落）',ph:'例：貼上一段 300 字的課文或文章'},{key:'grade',type:'text',label:'年級',ph:'例：國中一年級'},{key:'n',type:'text',label:'每層題數',ph:'例：3'}],
  prompt:v=>`請依下列文本設計分層提問。\n文本：\n${v.text}\n\n年級：${v.grade}\n每層題數：${v.n}\n\n請分三層輸出：\n第一層「找答案」：答案能直接在文本中找到。\n第二層「推論」：需要把線索串起來才能回答。\n第三層「評論與連結」：需要連結自身經驗或表達立場。\n每題請附：檢核的能力、參考答案方向、學生可能卡住的地方與一句提示。題目只能根據上述文本，不要編造文本裡沒有的內容。`
},
{ id:'daily-20261213-exchange-gift', ico:'🎁', title:'年末交換禮物活動公告（公司／社團／班級）', cat:'copy', type:'ai', price:0, perUse:8, models:['chatgpt','claude','gemini'],
  desc:'寫一則清楚又有氣氛的交換禮物公告，規則、預算、日期一次說清楚，並附提醒訊息。',
  fields:[{key:'group',type:'text',label:'團體與對象',ph:'例：行銷部 12 位同事'},{key:'rules',type:'textarea',label:'規則與預算',ph:'例：預算 300 元、12/24 午休抽籤交換、禮物需包裝'},{key:'tone',type:'text',label:'語氣',ph:'例：輕鬆但不失禮'}],
  prompt:v=>`請幫我寫年末交換禮物活動公告。\n團體與對象：${v.group}\n規則與預算：${v.rules}\n語氣：${v.tone}\n\n請輸出：\n1. 主公告（150 字內，含日期、預算、流程，條列清楚）。\n2. 活動前一天的提醒訊息（50 字內）。\n3. 三句「禮物建議」小提醒（避免尷尬或過於私人的禮物，兼顧飲食禁忌）。\n不要加入規則以外的獎懲，不要編造我沒提供的日期或地點。`
},
{ id:'daily-20261213-ad-objection', ico:'🛡️', title:'廣告文案：針對最大顧慮寫「破除疑慮」版', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'先找出顧客不敢下單的最大顧慮，再寫三則直接回應顧慮的廣告文案，不誇大、不亂保證。',
  fields:[{key:'product',type:'text',label:'商品或服務',ph:'例：手作無添加蛋捲禮盒'},{key:'worry',type:'textarea',label:'顧客常見顧慮',ph:'例：怕太甜、怕運送壓碎、不知道保存多久'},{key:'proof',type:'textarea',label:'你能提供的事實或證明',ph:'例：糖量減 30%、防撞包裝、常溫保存 30 天'}],
  prompt:v=>`請擔任廣告文案編輯，針對顧客顧慮寫廣告文案。\n商品或服務：${v.product}\n顧客常見顧慮：${v.worry}\n我能提供的事實或證明：${v.proof}\n\n請輸出：\n1. 把顧慮依「最阻礙下單」排序，並說明理由。\n2. 針對前三個顧慮各寫一則貼文式廣告（80 字內），開頭直接點出顧慮，後面用我提供的事實回應。\n3. 每則附一句行動呼籲。\n只能使用我提供的事實，不要編造數據、評價或效果保證；若事實不足以回應某個顧慮，請告訴我需要補什麼資料。`
},
{ id:'daily-20261213-method-limits', ico:'🧪', title:'研究倫理與資料保護自檢清單（中文）', cat:'research', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'依研究設計列出可能的倫理與個資風險，整理成送審前的自檢問題清單，不代替正式審查。',
  fields:[{key:'design',type:'textarea',label:'研究設計簡述',ph:'例：訪談 15 位國中教師，錄音後轉逐字稿'},{key:'data',type:'text',label:'蒐集的資料類型',ph:'例：錄音檔、姓名、任教學校、教學經驗'},{key:'storage',type:'text',label:'資料保存與分享計畫',ph:'例：存於個人加密硬碟，論文只呈現代號'}],
  prompt:v=>`請擔任研究倫理自檢助手，根據下列資訊整理送審前的自檢清單。\n研究設計：${v.design}\n蒐集的資料類型：${v.data}\n資料保存與分享計畫：${v.storage}\n\n請輸出：\n1. 可能的倫理風險（知情同意、隱私、弱勢參與者、資料外洩、再識別風險）與各自的嚴重程度。\n2. 每項風險對應的自檢問題（我該回答什麼才算準備好）。\n3. 資訊不足、需要我補充的項目。\n請不要判斷我的研究是否一定通過審查，也不要編造法規條文；這份清單僅供準備用，請與指導教授及所屬單位的倫理審查委員會確認。`
},
{ id:'daily-20261213-reviewer-tone', ico:'✉️', title:'Reviewer Comment Triage（審查意見分類與回覆優先序）', cat:'acadwrite', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'貼上審查意見，AI 協助分成必須修改／可解釋／需討論三類並排出處理順序；回覆內容仍由你自己決定。',
  fields:[{key:'comments',type:'textarea',label:'審查意見原文',ph:'例：貼上 Reviewer 1 的 5 點意見'},{key:'venue',type:'text',label:'期刊或領域',ph:'例：教育心理學期刊，大修'},{key:'constraint',type:'text',label:'你的限制',ph:'例：無法重新蒐集資料，只能補分析'}],
  prompt:v=>`Please act as a revision planning assistant. Below are reviewer comments I received.\nVenue / field: ${v.venue}\nMy constraints: ${v.constraint}\n\nReviewer comments:\n${v.comments}\n\nTasks:\n1. Split the comments into numbered points.\n2. Classify each point as (A) must revise, (B) can respectfully explain or partly decline, (C) needs discussion with co-authors or advisor.\n3. Suggest a work order and rough effort for each point given my constraints.\n4. List any ambiguity where I should ask the editor for clarification.\nDo not invent new data, citations, or analysis results. Do not write the reply for me; only plan. Please answer in Traditional Chinese, keep reviewer quotes in English. 提醒：重要決定請與共同作者或指導教授確認。`
},
/* ===== daily 2026-12-14 ===== */
{ id:'daily-20261214-transcript-sheet', ico:'🎬', title:'影片逐字稿轉學習單（看完影片就能做）', cat:'teach', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'貼上教學影片的逐字稿或字幕，產出配合影片進度的學習單：看前預測、看中填答、看後思考。',
  fields:[
    {key:'topic',type:'text',label:'影片主題',ph:'例：光合作用的過程（8 分鐘）'},
    {key:'grade',type:'text',label:'年級與程度',ph:'例：國小五年級、程度中等'},
    {key:'transcript',type:'textarea',label:'逐字稿或字幕（可含時間點）',ph:'貼上影片文字內容'},
    {key:'minutes',type:'text',label:'學習單預計完成時間',ph:'例：影片 8 分鐘＋作答 7 分鐘'}
  ],
  prompt:v=>`你是熟悉台灣課堂的教學設計助理。請依下列影片逐字稿，設計一份配合影片的學習單。\n影片主題：${v.topic}\n學生年級與程度：${v.grade}\n預計完成時間：${v.minutes}\n\n逐字稿：\n${v.transcript}\n\n請輸出：\n1. 看前預測區（2 題，不需要影片內容也能回答）。\n2. 看中填答區（4 到 6 題，標明對應的大約時間點，只能問逐字稿裡真的出現的內容）。\n3. 看後思考區（2 題，一題理解、一題連結生活經驗）。\n4. 教師用參考答案，每題標出依據是逐字稿的哪一段。\n限制：題目與答案只能根據逐字稿，逐字稿沒提到的不要補充；若內容不足以出滿題數就少出並說明。語氣使用台灣學生習慣的繁體中文。`
},
{ id:'daily-20261214-observe-notes', ico:'🔍', title:'觀課紀錄整理：優點、提問、可嘗試的一件事', cat:'teach', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'把公開授課或同儕觀課的零散筆記，整理成適合議課使用的回饋：具體事實、好奇提問、一個可嘗試的建議。',
  fields:[
    {key:'focus',type:'text',label:'這次觀課焦點',ph:'例：學生討論參與度'},
    {key:'notes',type:'textarea',label:'觀課筆記（含時間點更好）',ph:'直接貼零散筆記，不用整理'},
    {key:'teacher',type:'text',label:'授課教師的期待（選填）',ph:'例：想知道小組討論時間分配是否合適'}
  ],
  prompt:v=>`請協助我整理一份觀課議課用的回饋。\n本次觀課焦點：${v.focus}\n授課教師的期待：${v.teacher}\n\n我的原始筆記：\n${v.notes}\n\n請分成四個部分，並用台灣教師社群習慣的溫和、專業語氣：\n1. 我看到的事實（只寫筆記中有的行為與學生反應，不加推測與評價）。\n2. 做得好、值得保留的 2 到 3 件事，各附對應的筆記依據。\n3. 想請教授課教師的 3 個開放式提問（好奇而非質疑）。\n4. 一個下次可以嘗試的小調整，並說明理由；只提一個。\n筆記沒有提到的部分不要編造；如果筆記不足以支撐某一部分，請直接說明缺少什麼資訊。`
},
{ id:'daily-20261214-gbp-post', ico:'📍', title:'Google 商家動態貼文：一個主題寫出三則短文', cat:'copy', type:'ai', price:0, perUse:8, models:['chatgpt','claude','gemini'],
  desc:'給實體小店使用：把一則活動或新品，寫成適合 Google 商家檔案動態的簡短貼文，重點是地點、時間與行動。',
  fields:[
    {key:'shop',type:'text',label:'店名與類型',ph:'例：小森手作烘焙（台中西區）'},
    {key:'event',type:'textarea',label:'要發的活動／新品／公告',ph:'例：12/20 起推出冬季草莓塔，限量每日 20 個'},
    {key:'info',type:'text',label:'營業時間與地址重點',ph:'例：週二至日 10:00–18:00，捷運站 3 號出口步行 5 分鐘'},
    {key:'cta',type:'text',label:'希望顧客做的動作',ph:'例：來電預訂或直接到店'}
  ],
  prompt:v=>`你是熟悉在地小店經營的文案助理。請為 Google 商家檔案「最新動態」寫三則短貼文。\n店家：${v.shop}\n內容：${v.event}\n營業與位置資訊：${v.info}\n希望顧客的動作：${v.cta}\n\n要求：\n1. 三則切入角度不同（資訊型、情境型、提醒型），每則 80 到 120 字，繁體中文台灣用語。\n2. 第一句就說清楚「什麼、哪裡、何時」，最後一句放行動呼籲。\n3. 只使用我提供的資訊，不要編造優惠、價格、評價或庫存數量。\n4. 不使用「最好」「第一」等無法證明的字眼，也不要過度使用驚嘆號與表情符號。\n5. 最後附一行檢查：哪些資訊需要我發佈前再確認。`
},
{ id:'daily-20261214-ad-refresh', ico:'♻️', title:'廣告文案疲乏更新：舊文案換三個新角度', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'同一檔廣告跑久了點擊下滑時，保留賣點與事實，只換切入角度與開頭，產出可重新測試的新版本。',
  fields:[
    {key:'old',type:'textarea',label:'目前的廣告文案',ph:'貼上跑了一陣子的文案'},
    {key:'data',type:'text',label:'近期成效變化（選填）',ph:'例：點擊率從 2.1% 降到 1.2%'},
    {key:'facts',type:'textarea',label:'不能改動的事實與條件',ph:'例：價格 NT$690、12/31 截止、限宅配'},
    {key:'audience',type:'text',label:'目標受眾',ph:'例：30–45 歲上班族媽媽'}
  ],
  prompt:v=>`你是廣告文案編輯。以下這則廣告已經跑了一段時間，想換新角度重新測試。\n\n目前文案：\n${v.old}\n\n近期成效：${v.data}\n目標受眾：${v.audience}\n不可更動的事實與條件：\n${v.facts}\n\n請：\n1. 先用三點判斷舊文案可能讓人看膩的原因（只根據文案本身判斷，不要宣稱知道平台演算法細節）。\n2. 寫三個新版本，各用不同角度（例如：情境、數字、顧客疑慮），每版附標題與內文，事實條件必須原樣保留。\n3. 為每一版寫一句「這版想測試什麼」。\n4. 不使用誇大保證或無法證明的字眼。\n提醒：廣告成效受多種因素影響，請小額測試後再決定是否加碼。`
},
{ id:'daily-20261214-prereg', ico:'📝', title:'Pre-registration Draft Checker（預先註冊草稿檢查）', cat:'research', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'把你的研究計畫貼上，檢查預先註冊所需的假設、變項、分析計畫是否明確，並列出仍含糊之處。',
  fields:[
    {key:'plan',type:'textarea',label:'研究計畫摘要（假設、設計、樣本、測量）',ph:'貼上你的計畫文字'},
    {key:'analysis',type:'textarea',label:'目前想用的分析方式',ph:'例：兩組獨立樣本 t 檢定，alpha = .05'},
    {key:'field',type:'text',label:'領域與慣用平台（選填）',ph:'例：教育心理，打算用 OSF'}
  ],
  prompt:v=>`You are a careful research methods reviewer. Check whether the following study plan is specific enough for a pre-registration.\nField / platform: ${v.field}\n\nStudy plan:\n${v.plan}\n\nPlanned analysis:\n${v.analysis}\n\nPlease:\n1. Go through these items and mark each as Clear / Vague / Missing: hypotheses, primary and secondary outcomes, variable definitions, sample size and stopping rule, inclusion and exclusion criteria, analysis plan, handling of missing data and outliers, and multiple comparisons.\n2. For every Vague or Missing item, ask me one concrete question instead of guessing an answer.\n3. Point out any place where the analysis could be chosen after seeing the data.\nDo not invent hypotheses, numbers, or citations. Do not make final decisions about statistical methods or ethics approval for me. Please answer in Traditional Chinese, keep item names in English. 提醒：統計方法與倫理審查請與指導教授、統計專家與倫理審查單位確認。`
},
{ id:'daily-20261214-conf-fit', ico:'🎤', title:'Conference Abstract Fit Check（研討會摘要與徵稿主題對照）', cat:'acadwrite', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'投稿研討會前，比對你的摘要與徵稿主題、字數及格式要求，找出不一致與可補強之處。',
  fields:[
    {key:'cfp',type:'textarea',label:'徵稿說明（主題、字數、格式）',ph:'貼上研討會 Call for Papers 的相關段落'},
    {key:'abstract',type:'textarea',label:'你的摘要草稿',ph:'貼上摘要全文'},
    {key:'track',type:'text',label:'打算投的場次或主題',ph:'例：Track 2: Teacher Education'}
  ],
  prompt:v=>`You are an experienced conference program committee member. Compare my abstract against the call for papers.\nTarget track: ${v.track}\n\nCall for papers:\n${v.cfp}\n\nMy abstract:\n${v.abstract}\n\nPlease:\n1. Check word count and format requirements, and list any mismatch.\n2. Judge how well the abstract fits the track, with evidence quoted from both texts.\n3. List up to 3 places where a reviewer may ask "so what?" or find the contribution unclear.\n4. Suggest edits as short before/after examples, without changing my findings or adding claims, data, or references that are not in my text.\nIf the call for papers is missing information, tell me what to check on the official site instead of assuming. Please answer in Traditional Chinese, keep quoted English as is. 提醒：最終投稿請依官方最新說明，並與共同作者或指導教授確認。`
},
/* ===== daily 2026-12-15 ===== */
{ id:'daily-20261215-notebook-kb', ico:'📓', title:'教材知識庫提問設計（只依上傳資料回答）', cat:'teach', type:'ai', price:0, perUse:10, models:['gemini','claude','chatgpt'],
  desc:'把教材放進筆記本／專案型 AI 後，先設定「只依資料回答、查不到就說不知道」的規則，並產出學生可以問的提問範例。',
  fields:[{key:'subject',type:'text',label:'科目與單元',ph:'例：國中自然 光合作用'},{key:'materials',type:'textarea',label:'已上傳的資料清單',ph:'例：課本第3章 PDF、實驗講義、老師簡報'},{key:'level',type:'text',label:'學生程度與人數',ph:'例：國二、28 人、閱讀理解中等'}],
  prompt:v=>`你是教學助理設計顧問。我會把教材放進支援「資料來源限定」的 AI 工具（例如筆記本或專案功能）。
科目與單元：${v.subject}
已上傳資料：${v.materials}
學生：${v.level}

請產出：
1. 一段可貼到該工具「自訂指令」的規則：只依已上傳資料回答；資料中找不到時直接說「資料裡沒有提到」，不要用常識補；回答時標明出自哪份資料；用適合該程度學生的詞彙。
2. 學生可以直接問的 8 個提問範例，由簡單到進階（含 2 題「請它出題考我」）。
3. 老師檢核清單：如何抽查 AI 回答是否真的來自資料（3 個步驟）。
最後提醒：AI 仍可能誤讀資料，請老師先自己試問幾題再開放給學生。` },
{ id:'daily-20261215-discuss-topic', ico:'🗣️', title:'課堂辯論／討論議題設計（兩方立場都有證據）', cat:'teach', type:'ai', price:0, perUse:9, models:['claude','chatgpt','gemini'],
  desc:'把單元主題轉成適合學生討論的兩難議題，附雙方論點線索、討論規則與評量重點。',
  fields:[{key:'topic',type:'text',label:'單元主題',ph:'例：校園是否開放使用手機'},{key:'grade',type:'text',label:'年級',ph:'例：國三'},{key:'mins',type:'text',label:'可用時間（分鐘）',ph:'例：30'}],
  prompt:v=>`請為「${v.grade}」學生設計一場約 ${v.mins} 分鐘的課堂討論，單元主題：${v.topic}。
請提供：
1. 三個候選議題（要有真正的兩難，不是一邊明顯正確），並推薦一個，說明理由。
2. 正方與反方各三個可查證的論點方向（只給方向與可搜尋的關鍵字，不要編造統計數字或引用）。
3. 討論流程（分時段）、發言規則、避免人身攻擊的班規三條。
4. 評量重點四項（例：是否引用證據、是否回應對方）。
5. 給立場較弱或較害羞學生的支援句型三個。
語氣中立，不替學生預設結論。` },
{ id:'daily-20261215-brand-faq-video', ico:'🎬', title:'客戶常問問題轉 30 秒口播腳本', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'把客人最常問的問題改成短影音口播，先答案、再補細節，適合小店與接案者。',
  fields:[{key:'biz',type:'text',label:'店家／服務',ph:'例：手沖咖啡豆工作室'},{key:'faqs',type:'textarea',label:'客人常問的 3 個問題',ph:'例：1.豆子怎麼選 2.多久寄到 3.可以研磨嗎'},{key:'tone',type:'text',label:'說話風格',ph:'例：親切、像朋友聊天'}],
  prompt:v=>`你是短影音腳本編輯。店家／服務：${v.biz}。說話風格：${v.tone}。
客人常問的問題：
${v.faqs}

請為每個問題寫一支約 30 秒（約 100～130 字）的口播腳本：
- 第一句直接回答，不鋪陳。
- 中間補一個具體細節或小提醒。
- 結尾一句自然的行動呼籲（不強迫）。
- 附上畫面建議（一行）與字幕重點（一行）。
只寫我提供的資訊能支持的內容，不確定的細節用【請店家補充】標示，不要自行編造數字、時效或保證。` },
{ id:'daily-20261215-limit-claims', ico:'🧭', title:'結論用語力度檢查（中文）：有沒有說過頭', cat:'acadwrite', type:'ai', price:0, perUse:10, models:['claude','chatgpt','gemini'],
  desc:'檢查討論與結論段落是否把相關說成因果、把小樣本說成普遍，並給出較精準的改寫建議。',
  fields:[{key:'design',type:'text',label:'研究設計與樣本',ph:'例：橫斷面問卷、大學生 n=212、便利取樣'},{key:'text',type:'textarea',label:'要檢查的結論段落',ph:'貼上你的討論或結論段落'}],
  prompt:v=>`你是嚴謹的學術寫作審閱者。研究設計與樣本：${v.design}
以下是作者的結論段落：
${v.text}

請逐句檢查用語力度，並以表格輸出：原句｜問題類型（因果過度推論／過度概化／絕對化用語／與設計不符）｜較精準的改寫建議｜改寫理由。
規則：
- 只依我提供的設計與樣本判斷；資訊不足時標示「需作者補充」並反問，不要猜。
- 不捏造文獻、作者、DOI、數據或引文。
- 保留作者原本論點，不替作者增加新發現。
提醒：統計與研究設計的判斷請與指導教授或統計專家確認。` },
{ id:'daily-20261215-coi-checklist', ico:'🔍', title:'Authorship & Disclosure Checklist（作者貢獻與利益揭露檢核）', cat:'research', type:'ai', price:0, perUse:9, models:['claude','chatgpt','gemini'],
  desc:'投稿前整理作者貢獻（CRediT 分類概念）、利益衝突、資金與資料可得性聲明的缺漏。',
  fields:[{key:'authors',type:'textarea',label:'作者與各自做了什麼',ph:'例：A 設計研究與寫作；B 收集資料；C 統計分析'},{key:'funding',type:'text',label:'經費與利益關係',ph:'例：國科會計畫 XXX；無其他利益關係'},{key:'journal',type:'text',label:'目標期刊與其聲明要求（若已知）',ph:'例：需有 COI、資料可得性聲明'}],
  prompt:v=>`You are a research-integrity assistant. Help me prepare statements for submission. Reply in Traditional Chinese; draft statements in English.
Authors and contributions: ${v.authors}
Funding and interests: ${v.funding}
Target journal requirements: ${v.journal}

Tasks:
1. Map each author's work to CRediT-style contribution roles; flag authors with unclear contribution.
2. Draft contribution, funding, conflict-of-interest and data-availability statements using only what I provided.
3. List missing information as questions to ask me. Do not guess or invent grant numbers, affiliations, or policies.
4. Remind me that authorship order and criteria must follow the target journal's policy.
請與全體作者及期刊官方投稿須知確認後再送出。` },
/* ===== daily 2026-12-16 ===== */
{ id:'daily-20261216-ican', ico:'🎯', title:'學習目標改寫成學生看得懂的「我能…」句', cat:'lessonprep', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'把教案裡的專業學習目標，改成學生自己能檢核的白話句子，並附一個可當場確認的小任務。',
  fields:[{key:'goal',type:'textarea',label:'原本的學習目標',ph:'例：能運用比例關係解決生活情境中的問題'},{key:'grade',type:'text',label:'年級',ph:'例：國小五年級'},{key:'minutes',type:'text',label:'這堂課時間',ph:'例：40 分鐘'}],
  prompt:v=>`請擔任熟悉台灣課綱的教學設計助理。
原本的學習目標：${v.goal}
學生年級：${v.grade}
課堂時間：${v.minutes}

請完成：
1. 把目標改寫成 3 句以學生為主詞的「我能…」句，用詞貼近該年級，每句不超過 25 字。
2. 每一句配一個「我做到了嗎？」的小任務，要能在${v.minutes}內當場完成並由學生自我檢核。
3. 標出哪一句最可能被學生誤解，並說明原因與一個預防方式。
4. 不要新增原目標以外的內容；若原目標太籠統，請先列出需要我補充的問題。` },
{ id:'daily-20261216-voice-feedback', ico:'🎙️', title:'30 秒口頭回饋稿：作業回饋改成能直接念的話', cat:'teach', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'把你對一份作業的觀察，整理成學生聽得進去的 30 秒口頭回饋（可錄音傳給學生）。',
  fields:[{key:'work',type:'textarea',label:'作業重點與你的觀察',ph:'例：段落分明但例子太少，結尾很有力'},{key:'name',type:'text',label:'學生稱呼',ph:'例：小宇'},{key:'next',type:'text',label:'希望下次改進的一件事',ph:'例：每段補一個具體例子'}],
  prompt:v=>`請把以下觀察寫成可以直接念出來的 30 秒口頭回饋稿（約 120 到 150 字，繁體中文台灣口語）。
學生稱呼：${v.name}
作業觀察：${v.work}
下次改進重點：${v.next}

結構：先具體肯定一個做得好的地方，再只講一件下次改進的事並給可操作的做法，最後用一句鼓勵收尾。
限制：不使用「很棒、加油」這類空泛詞；不比較其他學生；不添加我沒提供的事實。` },
{ id:'daily-20261216-newyear-recap', ico:'📅', title:'小店年度回顧貼文：只用真實數字與故事', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'整理一年來的真實成果與感謝，產出 IG／FB 年度回顧貼文，避免浮誇。',
  fields:[{key:'shop',type:'text',label:'店名與類型',ph:'例：小森烘焙工作室（手作餅乾）'},{key:'facts',type:'textarea',label:'今年真實事件與數字',ph:'例：出貨 1,200 單、新增 3 款口味、搬到新工作室'},{key:'wish',type:'text',label:'明年想做的一件事',ph:'例：開放預約式小班體驗'}],
  prompt:v=>`請為「${v.shop}」寫一篇年度回顧社群貼文，繁體中文台灣語氣，真誠、不浮誇。
今年的真實素材：${v.facts}
明年想做的事：${v.wish}

請產出：
1. 主版貼文（200 字內）：開場一句、三個重點回顧、感謝、明年預告。
2. 短版（60 字內）給限時動態。
3. 三個可選的標題。
規則：只使用我提供的數字與事件，不要自行補充或誇大；沒有提供的資訊請不要寫。` },
{ id:'daily-20261216-trial-ad', ico:'🧪', title:'廣告文案：用「小份量試用組」降低首購門檻', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'針對猶豫的新客，設計試用組的廣告文案，講清楚內容、價格與後續升級方式。',
  fields:[{key:'product',type:'text',label:'商品與試用組內容',ph:'例：洗髮精 50ml x 2 入試用組'},{key:'price',type:'text',label:'試用組價格與限制',ph:'例：NT$199，每人限購一組'},{key:'doubt',type:'text',label:'新客最大的猶豫',ph:'例：怕不適合自己的髮質'}],
  prompt:v=>`請寫新客試用組廣告文案（繁體中文，台灣用語）。
商品與內容：${v.product}
價格與限制：${v.price}
新客猶豫：${v.doubt}

請產出：
1. 三則 FB／IG 貼文（各 80 字內），每則用不同切入角度，但都要回應「${v.doubt}」。
2. 一則 LINE 訊息版（50 字內）。
3. 試用後的追蹤訊息：三天後詢問使用感受，並自然帶出正式商品，不施壓。
規則：不使用「最、第一、保證有效」等絕對用語；功效類描述只能寫我提供的內容，不自行編造。` },
{ id:'daily-20261216-table-shell', ico:'📊', title:'Results Table Shell Planner（結果表格骨架規劃）', cat:'acadwrite', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'在資料分析前，先規劃論文結果章節的表格與圖的骨架，幫助想清楚要報告什麼。',
  fields:[{key:'rq',type:'textarea',label:'研究問題與假設',ph:'例：H1: 實驗組的後測成績高於對照組'},{key:'vars',type:'textarea',label:'變項與測量方式',ph:'例：自變項＝教學法；依變項＝後測成績（0–100）；共變項＝前測'},{key:'analysis',type:'text',label:'預計分析方法',ph:'例：ANCOVA'}],
  prompt:v=>`You are an academic writing assistant. Plan empty table and figure shells for a Results section, before any data are analyzed.
Research questions and hypotheses: ${v.rq}
Variables and measures: ${v.vars}
Planned analysis: ${v.analysis}

Please:
1. List the tables and figures a reader would expect (descriptives, main test, assumptions, effect sizes), with a title and column headers for each. Use placeholders such as [M], [SD], [p], not made-up numbers.
2. For each table, write one template sentence for the text with blanks to fill after analysis.
3. List any information I have not provided (for example sample size, alpha level) as questions instead of guessing.
4. Do not invent data, citations, or results.
請用繁體中文說明各表格的用途。最後提醒：分析方法與報告格式請與指導教授或統計專家確認。` },
{ id:'daily-20261216-lab-log', ico:'🗒️', title:'研究週誌整理（中文）：把零碎筆記變成進度與下週待辦', cat:'research', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'把一週零碎的研究筆記整理成進度、卡關與下週待辦，方便向自己或指導教授回報。',
  fields:[{key:'notes',type:'textarea',label:'本週零碎筆記',ph:'例：週二訪談 2 位、逐字稿完成 1 份、問卷預試發現第 5 題不清楚'},{key:'goal',type:'text',label:'本月研究目標',ph:'例：12 月底前完成 8 場訪談'}],
  prompt:v=>`請整理我的研究週誌（繁體中文）。
本週筆記：${v.notes}
本月目標：${v.goal}

請輸出：
1. 本週完成事項（只列筆記中明確出現的）。
2. 卡關或不確定之處，並指出需要誰協助（例如指導教授、統計專家）。
3. 與本月目標的差距評估，用文字描述即可。
4. 下週三到五項可執行待辦，按優先順序排列。
規則：不得自行補充我沒寫的進度或數據；資訊不足處請列為問題問我。涉及受試者資料或倫理事項時，請提醒我與指導教授及倫理審查單位確認。` }
,
/* ===== daily 2026-12-17 ===== */
{ id:'daily-20261217-holiday-notice', ico:'📣', title:'寒假作業與開學通知（家長版，清楚不囉嗦）', cat:'parentcomm', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'把寒假作業、注意事項與開學日整理成家長看得懂、能直接貼到群組的通知。',
  fields:[{key:'grade',type:'text',label:'年級／班級',ph:'例：國小五年級乙班'},{key:'hw',type:'textarea',label:'寒假作業內容',ph:'例：數學習作 P.50-60、閱讀心得兩篇、運動紀錄表'},{key:'dates',type:'text',label:'重要日期',ph:'例：1/30 返校領成績單、2/16 開學'}],
  prompt:v=>`請幫我寫一則給家長的寒假通知（繁體中文，台灣用語），對象：${v.grade}。
寒假作業內容：${v.hw}
重要日期：${v.dates}
要求：
1. 開頭一句問候，語氣溫和，不說教。
2. 用條列整理「作業項目、繳交時間、注意事項」，每項一行。
3. 結尾提醒：有困難可私訊老師，不責備。
4. 總長度 200 字內，可直接貼到 LINE 群組。
規則：只使用我提供的資訊，沒有提供的日期或規定請以【待補】標示，不要自行編造。` },
{ id:'daily-20261217-wrapped-post', ico:'🎁', title:'「年度 Wrapped」風格貼文：用數字說品牌故事', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'仿年度回顧懶人包的格式，把店家一年的真實數字寫成輪播貼文逐頁文案。',
  fields:[{key:'brand',type:'text',label:'店家／品牌',ph:'例：小橘手作烘焙'},{key:'stats',type:'textarea',label:'真實數字與事件',ph:'例：出貨 1,280 單、最熱賣是鳳梨酥、5 月搬新工作室'},{key:'tone',type:'text',label:'語氣',ph:'例：溫暖、帶點幽默'}],
  prompt:v=>`請為「${v.brand}」寫一組年度回顧輪播貼文（Instagram／Threads），共 6 頁，繁體中文台灣用語，語氣：${v.tone}。
可用的真實資料：
${v.stats}
格式：第 1 頁封面標語；第 2-5 頁各一個數字或事件，標題一行加說明兩行；第 6 頁感謝與邀請互動。最後附貼文說明文字與 5 個 hashtag。
規則：只能使用我提供的數字，不得編造銷量、排名或「No.1」等無法證實的說法；資料不足就在該頁標【待補】。` },
{ id:'daily-20261217-ad-bundle', ico:'🛍️', title:'廣告文案：組合價「省多少」誠實算給你看', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'為組合優惠寫三版廣告，用清楚的價差與適用對象取代誇大詞。',
  fields:[{key:'items',type:'textarea',label:'組合內容與單品價',ph:'例：手工皂 A 280、B 320、禮盒 80'},{key:'bundle',type:'text',label:'組合價',ph:'例：580 元'},{key:'target',type:'text',label:'目標客群',ph:'例：想送同事小禮的上班族'}],
  prompt:v=>`請為以下組合優惠寫三版廣告文案（繁體中文，台灣用語）。
組合內容與單品價：${v.items}
組合價：${v.bundle}
目標客群：${v.target}
三版角度：①價差清楚版（自行計算並列出算式）②送禮情境版 ③省事一次買齊版。每版含標題（20 字內）、內文（80 字內）、行動呼籲。
規則：計算要正確並列出算式；不得使用「最便宜」「全台第一」等無法證實的字眼；若我提供的價格不足以計算，請先反問我。` },
{ id:'daily-20261217-limits-section', ico:'🧭', title:'研究限制章節草稿（中文）：誠實寫限制、不自曝其短', cat:'acadwrite', type:'ai', price:0, perUse:11, models:['claude','chatgpt','gemini'],
  desc:'依你的研究設計列出合理的研究限制與對應說明，避免含糊或過度道歉。',
  fields:[{key:'design',type:'textarea',label:'研究設計與樣本',ph:'例：便利抽樣 120 位大學生，橫斷面問卷，自陳量表'},{key:'claims',type:'textarea',label:'主要結論',ph:'例：社群使用時間與焦慮分數呈中度正相關'},{key:'extra',type:'text',label:'已知困難（選填）',ph:'例：回收率偏低、單一校區'}],
  prompt:v=>`請依下列資訊協助我撰寫「研究限制」章節草稿（繁體中文，學術語氣）。
研究設計與樣本：${v.design}
主要結論：${v.claims}
已知困難：${v.extra}
請輸出：
1. 3-5 項限制，每項包含「限制是什麼、可能如何影響結論、我可以怎麼說明或後續如何改善」。
2. 一段可直接放進論文的限制段落（約 250 字）。
3. 一份提醒：哪些推論因這些限制而不該說（例如因果）。
規則：不得捏造文獻、數據或引文；若需引用方法學文獻佐證，請只提示「建議查找的主題」，不要編造作者或出處；資訊不足請反問。統計與方法判斷請與指導教授或統計專家確認。` },
{ id:'daily-20261217-reading-matrix', ico:'🗂️', title:'Literature Matrix Builder（文獻比較矩陣整理）', cat:'research', type:'ai', price:0, perUse:11, models:['claude','chatgpt','gemini'],
  desc:'把你已讀過的幾篇文獻筆記整理成比較矩陣，找出共識、矛盾與研究缺口。',
  fields:[{key:'topic',type:'text',label:'研究主題',ph:'例：數位學習與學習動機'},{key:'notes',type:'textarea',label:'各篇文獻筆記（自己整理的）',ph:'例：A 2021：樣本、方法、主要發現…'},{key:'cols',type:'text',label:'想比較的欄位',ph:'例：樣本、方法、測量工具、主要發現、限制'}],
  prompt:v=>`You are a research assistant. Topic: ${v.topic}
Below are my own reading notes (I wrote them; do not add other sources):
${v.notes}
Build a comparison matrix (markdown table) with these columns: ${v.cols}.
Then provide: (1) points of agreement across studies, (2) contradictions or differences in method that may explain them, (3) 2-3 possible research gaps, clearly labeled as my hypotheses to verify.
Strict rules: use ONLY the information in my notes. Do not invent authors, years, DOIs, numbers or citations. If a cell is missing, write "未提供" and list what I should look up. Ask me questions if notes are ambiguous. 請以繁體中文撰寫說明與標題，並提醒我研究缺口需與指導教授討論確認。` },
/* ===== daily 2026-12-18 ===== */
{ id:'daily-20261218-mcq-audit', ico:'🔍', title:'選擇題命題檢查：答案位置、選項長度與暗示', cat:'assessment', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'貼上自己出的選擇題，檢查有沒有「最長的就是答案」「全部皆是」等暗示，並提出修改建議。',
  fields:[{key:'subject',type:'text',label:'科目與年級',ph:'例：國中二年級自然科'},{key:'items',type:'textarea',label:'題目與選項（標出正確答案）',ph:'例：1. …(A)…(B)…(C)…(D)… 答案：C'}],
  prompt:v=>`你是熟悉試題編製的資深教師。以下是「${v.subject}」的選擇題，請逐題檢查：
${v.items}

請用表格列出每題的問題：(1) 正確答案是否明顯較長或較詳細；(2) 選項是否有文法或語意暗示；(3) 誘答選項是否真的對應常見迷思，還是一眼就知道錯；(4) 是否使用「以上皆是／皆非」；(5) 題幹是否含糊或有雙重否定。
最後統計正確答案在 A/B/C/D 的分布是否失衡，並針對有問題的題目各給一個修改版本。不要更改題目考的知識點，也不要自行新增我沒提供的事實；資訊不足就問我。` },
{ id:'daily-20261218-wait-probe', ico:'⏱️', title:'課堂提問「等待時間」與追問腳本', cat:'teach', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'為一個核心問題準備提問後的等待策略與三層追問，讓安靜的學生也有機會開口。',
  fields:[{key:'topic',type:'text',label:'單元主題',ph:'例：三年級分數的大小比較'},{key:'q',type:'text',label:'核心問題',ph:'例：1/3 和 1/4 哪個比較大？為什麼？'},{key:'cls',type:'text',label:'班級狀況',ph:'例：28 人，少數學生習慣搶答'}],
  prompt:v=>`請為「${v.topic}」的核心問題「${v.q}」設計課堂提問腳本。班級狀況：${v.cls}。
內容包含：(1) 提問後建議的等待秒數與老師在等待時可以做的事；(2) 讓全班都先思考的方式（如先寫一句、和鄰座說）；(3) 三層追問（確認理解、說出理由、換個情境）；(4) 學生答錯或沉默時各兩句可直接念的回應；(5) 避免搶答的小規則。語氣自然口語，使用台灣教室慣用說法，簡潔分點。` },
{ id:'daily-20261218-restock-notice', ico:'📦', title:'缺貨與補貨通知：誠實說明、不讓客人失望', cat:'copy', type:'ai', price:0, perUse:8, models:['chatgpt','claude','gemini'],
  desc:'熱銷品缺貨時，寫出誠實的缺貨說明、預計補貨時間與替代選項。',
  fields:[{key:'item',type:'text',label:'缺貨商品',ph:'例：手工柚子皂'},{key:'when',type:'text',label:'預計補貨時間（不確定請寫不確定）',ph:'例：預計 1/10 前後，視原料到貨'},{key:'alt',type:'text',label:'可提供的替代方案',ph:'例：檸檬皂、可預購、到貨通知'},{key:'tone',type:'text',label:'品牌語氣',ph:'例：親切、像朋友聊天'}],
  prompt:v=>`請為小店寫缺貨與補貨通知。缺貨商品：${v.item}；補貨時間：${v.when}；替代方案：${v.alt}；語氣：${v.tone}。
請產出三個版本：(1) 商品頁／官方帳號貼文；(2) 一對一訊息回覆客人；(3) 20 字內的限動／短標語。規則：只寫我提供的資訊，補貨時間不確定就如實說不確定，不可編造數量、期限或「最後一批」等製造焦慮的說法；先道歉一句、再講原因、再給選擇。` },
{ id:'daily-20261218-countdown24', ico:'⏳', title:'廣告文案：活動結束前 24 小時倒數三則', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'限時活動最後一天的三段式提醒（早、午、晚），真實截止、不施壓。',
  fields:[{key:'offer',type:'text',label:'活動內容與優惠',ph:'例：全館滿 800 折 100'},{key:'deadline',type:'text',label:'真實截止時間',ph:'例：12/31 23:59'},{key:'channel',type:'text',label:'發佈平台',ph:'例：IG 貼文＋LINE 官方帳號'}],
  prompt:v=>`請為活動「${v.offer}」寫截止前 24 小時的三則提醒文案（早上、下午、晚上各一則），平台：${v.channel}，截止時間：${v.deadline}。
要求：每則切入點不同（提醒、使用情境、最後行動指引）；只使用我提供的優惠與時間，不可虛構庫存或「搶購一空」；不使用恐嚇式字眼；結尾附清楚的下一步（怎麼下單或領取）。每則 60 字內，並附一個建議的 hashtag。` },
{ id:'daily-20261218-plain-summary', ico:'🗣️', title:'Plain-Language Summary Writer（研究白話摘要，中英對照）', cat:'acadwrite', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'把自己的研究摘要改寫成一般大眾看得懂的白話版，不誇大、不改變結論。',
  fields:[{key:'abs',type:'textarea',label:'你的研究摘要（原文）',ph:'貼上自己撰寫的摘要'},{key:'aud',type:'text',label:'目標讀者',ph:'例：高中生與家長、地方政府承辦人'},{key:'len',type:'text',label:'字數上限',ph:'例：200 字'}],
  prompt:v=>`You are a science communication editor. Rewrite the following abstract as a plain-language summary for: ${v.aud}. Length limit: ${v.len}.
Abstract:
${v.abs}

Rules: use only facts in the abstract; do not add numbers, citations, authors or DOIs; do not overstate findings (keep words like "suggests", "may" where the original is tentative); explain any term a layperson would not know in a short phrase. If information is missing, list what is missing instead of guessing. Output: (1) the plain-language summary in English, (2) a 繁體中文 version, (3) a table marking which original claims each sentence corresponds to, so I can verify nothing was changed. 最後提醒我：對外發布前請與指導教授或共同作者確認。` },
{ id:'daily-20261218-interview-pilot', ico:'🎙️', title:'訪談大綱試訪修正紀錄（中文）', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'試訪後整理哪些題目聽不懂、太誘導或沒有產出資料，並提出修正建議。',
  fields:[{key:'rq',type:'text',label:'研究問題',ph:'例：偏鄉教師如何看待遠距備課'},{key:'guide',type:'textarea',label:'目前的訪談大綱',ph:'貼上題目'},{key:'notes',type:'textarea',label:'試訪觀察筆記',ph:'例：Q3 受訪者反問「你指的是哪種？」'}],
  prompt:v=>`你是質性研究方法的助教。研究問題：${v.rq}
目前訪談大綱：
${v.guide}
試訪觀察筆記：
${v.notes}

請做成表格：題號／觀察到的問題（聽不懂、誘導、雙重問題、資料太淺）／修正建議／修正後題目。再檢查整份大綱是否每題都能對應研究問題，並指出遺漏。規則：只根據我提供的筆記判斷，不要虛構受訪者反應或文獻；資訊不足請反問我。涉及受訪者資料與同意程序的部分，請與指導教授及倫理審查單位確認。` },
/* ===== daily 2026-12-19 ===== */
{ id:'daily-20261219-process-evidence', ico:'🧾', title:'作業防代寫改造：加入「過程證據」任務', cat:'assessment', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'把原本的作業加上草稿、思考紀錄與口頭說明等過程證據，降低直接貼 AI 答案的空間。',
  fields:[{key:'task',type:'textarea',label:'原本的作業說明',ph:'例：寫一篇 500 字的環境議題評論'},{key:'grade',type:'text',label:'年級與科目',ph:'例：國二 國文'},{key:'days',type:'text',label:'可用天數',ph:'例：7 天'}],
  prompt:v=>`你是熟悉學習評量的教學設計顧問。以下是原本的作業（${v.grade}）：
${v.task}
學生可用時間：${v.days}

請在不增加過多批改負擔的前提下，改造成「看得到思考過程」的版本：
1. 拆成 3 個小階段，每階段要繳交什麼過程證據（例如：構想草稿、修改前後對照、一段 1 分鐘口頭說明、自我檢核）。
2. 每個階段的檢核重點與簡短評分方式（老師 2 分鐘內能看完）。
3. 一段給學生的說明，清楚寫出「可以用 AI 做什麼、不可以做什麼」，語氣不要帶懷疑。
4. 若學生確實使用 AI，請設計一個簡單的「AI 使用紀錄」欄位。
注意：不要要求使用 AI 偵測工具判定學生；不要假設學生作弊。請以繁體中文（台灣用語）輸出。` },
{ id:'daily-20261219-udl-multi', ico:'🧩', title:'同一份教材轉成三種呈現方式（文字／圖像／操作）', cat:'lessonprep', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'讓同一個概念能用不同管道學習，方便照顧不同學習需求的學生。',
  fields:[{key:'concept',type:'text',label:'要教的概念',ph:'例：分數的等值'},{key:'grade',type:'text',label:'年級',ph:'例：國小五年級'},{key:'mat',type:'textarea',label:'現有教材重點',ph:'貼上課本段落或你的教學重點'}],
  prompt:v=>`你是擅長通用學習設計（UDL）的教學設計師。請把「${v.concept}」（${v.grade}）的教材重點改成三種呈現方式：
教材重點：
${v.mat}

(A) 文字版：用 150 字內白話說明＋2 個生活例子。
(B) 圖像版：描述一張可以手繪在黑板上的示意圖（列出圖中元素與箭頭關係），並附 3 個看圖回答的問題。
(C) 操作版：只用教室常見材料（紙、筆、積木、瓶蓋等）設計一個 10 分鐘的動手活動，含步驟與觀察問題。
最後給一個「學生可自選方式」的小選單，以及一個三種方式共用的 2 題檢核。請避免專有名詞過多，使用繁體中文。` },
{ id:'daily-20261219-story-5', ico:'📲', title:'限時動態五張連續腳本（小店日常版）', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'把一件小店日常拆成五張限時動態，有起承轉合與互動貼圖建議。',
  fields:[{key:'shop',type:'text',label:'店家與類型',ph:'例：巷口手作餅乾店'},{key:'event',type:'textarea',label:'今天要說的事',ph:'例：今天試做新口味，下午四點出爐'},{key:'goal',type:'text',label:'希望觀眾做什麼',ph:'例：私訊預留'}],
  prompt:v=>`你是社群小編。店家：${v.shop}。今天要說的事：${v.event}。希望觀眾：${v.goal}。
請設計 5 張 IG／Threads 限時動態連續腳本，每張列出：畫面拍什麼（用手機就能拍）、螢幕文字（15 字內）、口語旁白或貼文字幕、可用的互動貼圖（投票、問答、倒數等）。
結構：第 1 張勾起好奇、第 2、3 張說過程、第 4 張亮點或成品、第 5 張明確的行動呼籲。
限制：只能使用我提供的事實，不要編造數量、折扣、獲獎或顧客評價；語氣親切自然，使用繁體中文台灣用語。` },
{ id:'daily-20261219-edm-subject', ico:'✉️', title:'電子報主旨與預覽文字十組（不標題殺人）', cat:'copy', type:'ai', price:0, perUse:8, models:['chatgpt','claude','gemini'],
  desc:'針對一封電子報產出主旨與預覽文字組合，附風格標示與避雷檢查。',
  fields:[{key:'content',type:'textarea',label:'這封信的內容重點',ph:'例：年末感謝、新年營業時間、舊客限定小禮'},{key:'who',type:'text',label:'收件對象',ph:'例：過去一年買過兩次以上的客人'},{key:'brand',type:'text',label:'品牌語氣',ph:'例：溫暖、不催促'}],
  prompt:v=>`你是電子報編輯。內容重點：${v.content}。收件對象：${v.who}。品牌語氣：${v.brand}。
請產出 10 組「主旨（25 字內）＋預覽文字（40 字內）」，分成五種角度各 2 組：好處型、好奇型、時間型、關係型、具體數字型（數字只能用我提供的）。
每組標明角度，並檢查：不得誇大、不得假裝緊急、不得用全形驚嘆號堆疊。最後挑出 2 組建議做 A/B 測試，並說明差異。使用繁體中文。` },
{ id:'daily-20261219-local-ad', ico:'📍', title:'廣告文案：在地商圈限定版（步行距離、時段、地標）', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'針對附近居民與上班族寫廣告，用地標與時段拉近距離。',
  fields:[{key:'shop',type:'text',label:'店家與主打商品',ph:'例：小巷咖啡店的手沖與可麗露'},{key:'area',type:'text',label:'商圈與附近地標',ph:'例：永康街，離捷運東門站 5 分鐘'},{key:'time',type:'text',label:'主打時段或族群',ph:'例：午休上班族、下午茶'}],
  prompt:v=>`你是在地商家的廣告文案寫手。店家與商品：${v.shop}。商圈與地標：${v.area}。主打時段或族群：${v.time}。
請寫 3 種版本：(1) 臉書／IG 貼文（80～120 字）(2) Google 廣告標題 3 個（各 15 字內）與說明 2 句（各 45 字內）(3) 店門口小黑板一句話。
重點：用步行距離與地標讓人有畫面，並點出該時段的需求；只能使用上面提供的資訊，不要編造營業時間、價格或優惠；結尾明確指引（地點與如何到達）。使用繁體中文台灣用語。` },
{ id:'daily-20261219-deid-transcript', ico:'🔒', title:'訪談逐字稿去識別化檢查清單（中文）', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'先在本機遮蔽直接識別資料，再用 AI 檢查是否還有間接識別線索（建議只貼已遮蔽版本）。',
  fields:[{key:'ctx',type:'text',label:'研究情境與受訪者類型',ph:'例：偏鄉小學教師，共 8 位'},{key:'rule',type:'textarea',label:'目前的去識別規則',ph:'例：姓名改代號 T1、學校名改為「A 校」'},{key:'excerpt',type:'textarea',label:'已遮蔽的逐字稿片段',ph:'貼上已把姓名、電話、學校名稱遮蔽後的片段'}],
  prompt:v=>`你是研究倫理與資料保護的協助者。研究情境：${v.ctx}。目前的去識別規則：
${v.rule}
以下為已初步遮蔽的逐字稿片段：
${v.excerpt}

請列表檢查：位置（引用原文）／可能的間接識別線索（職稱、年資、地點特徵、罕見事件、人際關係）／風險高低／建議的改寫方式（例如概括化而非刪除）。
規則：只根據我貼的內容判斷，不要猜測受訪者真實身分，也不要試圖還原被遮蔽的資訊；資訊不足請標示並反問我。最後提醒我：去識別化方式與資料保存請與指導教授及倫理審查單位確認，不要把未遮蔽的原始資料貼到任何線上工具。` },
{ id:'daily-20261219-methods-tense', ico:'🔬', title:'Methods Section Tense & Clarity Check（英文方法段落檢查）', cat:'acadwrite', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'檢查英文 Methods 的時態一致、被動語態、可重現細節是否足夠，不改變研究內容。',
  fields:[{key:'field',type:'text',label:'研究領域',ph:'例：教育心理學'},{key:'methods',type:'textarea',label:'Methods 段落（英文）',ph:'貼上你自己寫的段落'},{key:'journal',type:'text',label:'目標期刊或格式',ph:'例：APA 7th'}],
  prompt:v=>`You are an academic English editor for ${v.field}. Target style: ${v.journal}.
Here is my own Methods paragraph:
${v.methods}

Please: (1) check tense consistency (past tense for what was done) and mark each inconsistency with the original sentence and a suggested fix; (2) flag overly long passive constructions and offer clearer alternatives where it does not change meaning; (3) list details a reader would need to replicate the study but that are missing (e.g., sample size, instruments, procedure order, exclusion criteria) as questions to me. Rules: do not invent methods, numbers, citations, or procedures; if information is missing, ask me instead of guessing; do not rewrite the whole paragraph unless I ask. End with a short note in 繁體中文 reminding me to check the final text against my actual procedure and my advisor's or journal's requirements.` },
/* ===== daily 2026-12-20 ===== */
{ id:'daily-20261220-ai-motive', ico:'🧭', title:'AI 輔助作業後的學習動機小檢核（學生版問卷）', cat:'teach', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'學生用過 AI 工具後，設計一份 5 題短問卷，了解他們是更想學、還是更想偷懶。',
  fields:[{key:'grade',type:'text',label:'年級／科目',ph:'例：國二國文'},{key:'task',type:'textarea',label:'這次允許使用 AI 的作業',ph:'例：用 AI 產生作文大綱後自己改寫'},{key:'goal',type:'text',label:'你想了解什麼',ph:'例：學生有沒有因為 AI 而更有信心'}],
  prompt:v=>`你是熟悉台灣課堂的教學設計顧問。學生年級與科目：${v.grade}。
這次允許使用 AI 的作業：${v.task}
我想了解：${v.goal}

請設計一份匿名、3 分鐘內可填完的學習動機小檢核：
1. 5 題題目（4 題五點量表、1 題開放短答），用學生看得懂、不帶評價的語氣，避免誘導式問法。
2. 每題旁註明它在探測什麼（例如：自信、投入、依賴、理解）。
3. 提供「結果怎麼讀」：哪些答案分布代表需要調整任務設計，並各給一個具體的課堂調整建議。
4. 提醒我如何向學生說明：問卷不計分、不追究個人使用方式。
不要宣稱任何研究結論；以上是教學現場的參考工具，不是正式研究量表。` },
{ id:'daily-20261220-term-reflect', ico:'🪞', title:'學期末學習回顧引導（學生版，三段式）', cat:'teach', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'產出一份讓學生看得懂、寫得出來的學期回顧引導單：做到什麼、卡在哪、下學期想試什麼。',
  fields:[{key:'subject',type:'text',label:'科目與年級',ph:'例：國小五年級自然'},{key:'units',type:'textarea',label:'這學期主要單元',ph:'例：水溶液、電路、天氣'},{key:'len',type:'text',label:'預計書寫時間',ph:'例：15 分鐘'}],
  prompt:v=>`請為 ${v.subject} 設計一份學期末學習回顧引導單，學生預計書寫時間：${v.len}。
本學期單元：${v.units}

要求：
1. 分三段：「我做到了什麼」「我曾經卡住的地方與怎麼解」「下學期我想試的一件事」。
2. 每段提供 2～3 個句子開頭（如：「我最有把握的是…因為…」），讓不太會寫的學生也能下筆。
3. 附一個把單元名稱列出來的勾選表，讓學生標出最有信心與最沒把握的單元。
4. 語氣親切、不說教，不出現成績排名或比較他人的字眼。
5. 最後給老師一段「如何閱讀與回應」的建議（三點以內）。` },
{ id:'daily-20261220-faq-ai', ico:'🛍️', title:'商品頁 FAQ 改寫：讓客人與 AI 助理都讀得懂', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'把散落的客服回覆整理成清楚的商品 FAQ，一問一答、資訊明確，不誇大。',
  fields:[{key:'product',type:'text',label:'商品名稱與特色',ph:'例：無香精手工皂，冷製法'},{key:'qa',type:'textarea',label:'客人常問的問題與你的回答（雜亂也可以）',ph:'例：能不能退？七天內未拆封可退…'},{key:'tone',type:'text',label:'品牌語氣',ph:'例：溫柔、直白'}],
  prompt:v=>`請把以下內容整理成商品頁 FAQ。商品：${v.product}。品牌語氣：${v.tone}。
原始素材：
${v.qa}

規則：
1. 一問一答，問題用客人會實際打的說法，答案第一句直接給結論，再補細節。
2. 每則答案要獨立也看得懂（不使用「如上所述」），商品名稱要寫完整。
3. 只使用我提供的資訊；沒提供的（成分比例、保證效果、認證）請列在最後「待我補充」清單，不要自行編造。
4. 不用「最好」「保證」「100%」等誇大字眼。涉及退換貨或保存期限，請標註「以店家公告為準」。
5. 輸出 8～10 則 FAQ，並另外附一版 40 字內的摘要，可放在頁面頂端。` },
{ id:'daily-20261220-data-retention', ico:'🗄️', title:'研究資料保存與刪除計畫草稿（中文）', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'協助整理研究資料的保存位置、保存期限、存取權限與銷毀方式，並提醒不要把可識別資料貼進 AI。',
  fields:[{key:'study',type:'text',label:'研究類型與對象',ph:'例：國中生問卷與教師訪談'},{key:'data',type:'textarea',label:'會產生哪些資料',ph:'例：紙本同意書、錄音檔、逐字稿、問卷 Excel'},{key:'rule',type:'text',label:'學校或計畫的保存要求（若有）',ph:'例：IRB 核定函要求保存三年'}],
  prompt:v=>`你是研究倫理與資料管理的協助者。研究類型與對象：${v.study}。
預計產生的資料：
${v.data}
已知的保存規定：${v.rule}

請幫我起草「研究資料保存與刪除計畫」的結構與初稿：
1. 以表格列出每種資料：內容、是否可識別個人、存放位置、誰可存取、保存期限、期滿處理方式。
2. 列出需要補充的問題（例如：雲端服務位置、備份方式、受試者撤回時怎麼處理）。
3. 指出哪些資料在送進任何 AI 工具之前必須先去識別化。
規則：不得捏造法規條文或機構規定；不確定的部分標示「待確認」並說明該問誰。結尾提醒：請與指導教授及倫理審查單位確認，並以核定的計畫書與個資規範為準。僅供參考。` },
/* ===== daily 2026-12-21 ===== */
{ id:'daily-20261221-quiz-feedback', ico:'📝', title:'小考錯題歸因：把錯誤分成四類並給下一步', cat:'assessment', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'貼上全班常錯題與錯誤答案樣本，協助歸類成粗心、概念、題意誤解、方法錯誤，並提出下堂課的補救動作。',
  fields:[{key:'subject',type:'text',label:'科目與單元',ph:'例：國二數學 乘法公式'},{key:'wrong',type:'textarea',label:'常錯題與學生錯誤答案（去識別）',ph:'例：(x+3)^2 寫成 x^2+9，約 12 人'},{key:'time',type:'text',label:'可用的補救時間',ph:'例：下週一前 10 分鐘'}],
  prompt:v=>`你是熟悉台灣課綱的教學診斷助理。科目與單元：${v.subject}。
以下是常錯題與錯誤答案樣本（已去識別）：
${v.wrong}
補救時間：${v.time}

請：
1. 把每種錯誤歸為「粗心／概念迷思／題意誤解／方法錯誤」之一，說明判斷依據，不確定時寫「需向學生確認」。
2. 為每類各給一個可在補救時間內完成的小活動。
3. 設計 2 題檢核題，確認補救有效。
規則：不要推測個別學生的能力或貼標籤；資訊不足就列出需要追問學生的問題。` },
{ id:'daily-20261221-station-rotation', ico:'🔄', title:'小組輪替站點活動設計（三站，每站八分鐘）', cat:'lessonprep', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'把一個學習目標拆成三個輪替站點，含任務單、教師巡視重點與計時提醒。',
  fields:[{key:'goal',type:'text',label:'學習目標',ph:'例：能比較兩種文體的特徵'},{key:'class',type:'text',label:'年級與人數',ph:'例：國一 28 人，分 6 組'},{key:'mat',type:'textarea',label:'可用器材與限制',ph:'例：平板 6 台、黑板、無網路'}],
  prompt:v=>`請為「${v.goal}」設計三站輪替活動。對象：${v.class}。可用器材與限制：${v.mat}。
每站 8 分鐘，含：站點任務、學生產出、完成標準、教師巡視時要看的一件事。
另外提供：換站口令、提早完成的延伸任務、全班收尾的 3 分鐘提問。
所有任務必須在上述器材內可行，不要假設沒有列出的設備。` },
{ id:'daily-20261221-yearend-sale-copy', ico:'🎄', title:'歲末小店公告：感謝加優惠，不製造焦慮', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'寫一則先感謝、再說優惠的年末貼文，優惠內容與期限完全由你提供，不誇大。',
  fields:[{key:'shop',type:'text',label:'店家與商品',ph:'例：手作果醬小店'},{key:'deal',type:'text',label:'優惠內容與期限',ph:'例：滿 600 元送小罐，12/31 止'},{key:'story',type:'textarea',label:'今年一件真實的事',ph:'例：今年第一次擺市集，認識很多熟客'}],
  prompt:v=>`你是台灣小店文案編輯。店家與商品：${v.shop}。優惠：${v.deal}。今年真實故事：${v.story}。
請寫 3 版貼文（短 80 字、中 150 字、長 250 字），結構：感謝→故事→優惠→怎麼購買。
規則：只能使用我提供的優惠與事實，不可新增折扣、庫存或數字；不用「最後機會」「錯過可惜」等施壓字眼；語氣溫暖口語、台灣用語。每版附 3 個標籤。` },
{ id:'daily-20261221-advisor-email', ico:'✉️', title:'Advisor Meeting Prep Email（給指導教授的會議前信件）', cat:'acadwrite', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'把本週進度、卡關點與想討論的問題整理成簡短英文信，讓指導教授會前就能掌握。',
  fields:[{key:'progress',type:'textarea',label:'本週進度（條列）',ph:'例：完成 20 份問卷編碼、補了 5 篇文獻'},{key:'block',type:'textarea',label:'卡關點與想討論的問題',ph:'例：不確定是否該增加第二個依變項'},{key:'ask',type:'text',label:'希望老師回覆的事項與時間',ph:'例：希望週四前確認方向'}],
  prompt:v=>`Help me draft a concise, polite email (under 200 words) to my academic advisor before our meeting.
Progress this week:
${v.progress}
Blockers and questions:
${v.block}
What I need from the advisor and by when: ${v.ask}
Structure: one-line purpose, progress bullets, numbered questions, specific request. Use only the facts I gave; do not invent results, citations, or data. If something is unclear, list it under "Questions for me" instead of guessing. Provide a Traditional Chinese gloss of each section after the email.` },
{ id:'daily-20261221-sig-claim', ico:'📊', title:'統計結果文字檢查（中文）：顯著不等於重要', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'檢查你寫的統計結果描述是否把相關說成因果、把顯著說成重要，並提出較謹慎的寫法。',
  fields:[{key:'design',type:'text',label:'研究設計與樣本',ph:'例：橫斷式問卷，n=212 大學生'},{key:'result',type:'textarea',label:'統計結果（你已算好的數字）',ph:'例：r=.23, p=.001'},{key:'text',type:'textarea',label:'你目前寫的結果描述',ph:'例：使用社群時間會導致成績下降'}],
  prompt:v=>`你是統計寫作的檢查助理。研究設計與樣本：${v.design}。
統計結果：${v.result}
我目前的描述：${v.text}

請逐句檢查：是否把相關說成因果、是否忽略效果量與信賴區間、是否過度推論到未抽樣母群。對每個問題給出較謹慎的改寫版本。
規則：不得自行計算或更改我的數字，不得捏造文獻；資料不足時標示「需補充」。結尾提醒：統計方法與解讀請與指導教授或統計專家確認。僅供參考。` }
/* ===== daily 2026-12-22 ===== */
,{ id:'daily-20261222-semester-plan', ico:'🗓️', title:'新學期第一週：課程規則與期待說明稿', cat:'teach', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'把課程規範、評分方式與課堂期待整理成學生聽得懂的開學說明稿，語氣清楚不嚴厲。',
  fields:[{key:'subject',type:'text',label:'科目與年級',ph:'例：國中二年級自然'},{key:'rules',type:'textarea',label:'想說明的規則與評分方式',ph:'例：作業每週五繳交、小考佔 30%、遲交扣分方式'},{key:'tone',type:'text',label:'希望的語氣',ph:'例：溫和但清楚、帶一點幽默'}],
  prompt:v=>`你是資深教師的備課助理。科目與年級：${v.subject}。
我要說明的規則與評分方式：${v.rules}
語氣：${v.tone}

請寫一份 3 分鐘可念完的開學說明稿，包含：一句歡迎、三到五條課堂期待（每條附一個具體例子）、評分方式白話版、遇到困難時學生可以怎麼求助。最後附一份「給家長的一頁摘要」。
規則：只使用我提供的規則，不自行新增處罰或承諾；資訊不足處標示「需補充」並反問我。` }
,{ id:'daily-20261222-oneminute-quiz', ico:'⏱️', title:'一分鐘抽問卡：十張快問快答', cat:'assessment', type:'ai', price:0, perUse:8, models:['chatgpt','claude','gemini'],
  desc:'針對單元重點產生十張可抽問的短問題卡，附參考答案與追問，適合課堂複習。',
  fields:[{key:'unit',type:'text',label:'單元主題',ph:'例：七年級數學 一元一次方程式'},{key:'points',type:'textarea',label:'本單元重點或常見迷思',ph:'例：移項變號、等號兩邊同時運算'},{key:'level',type:'text',label:'學生程度',ph:'例：中等，約三分之一需要補強'}],
  prompt:v=>`請為單元「${v.unit}」設計十張一分鐘抽問卡。
單元重點與迷思：${v.points}
學生程度：${v.level}

每張卡包含：問題（一句話可答完）、參考答案、答錯時的一個追問。難度由易到難，其中至少三張針對迷思概念。
規則：問題必須能由上述重點回答，不得出超出範圍的內容；若有不確定的答案請標示「請教師確認」。` }
,{ id:'daily-20261222-share-card', ico:'📝', title:'顧客見證改寫成社群圖卡文字（需經本人同意）', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'把顧客給的真實回饋整理成圖卡短句，不誇大、不改變原意，並提醒取得同意。',
  fields:[{key:'feedback',type:'textarea',label:'顧客原始回饋',ph:'例：用了兩週覺得早上比較好起床，包裝也很可愛'},{key:'product',type:'text',label:'商品或服務',ph:'例：手作香氛蠟燭'},{key:'brand',type:'text',label:'品牌語氣',ph:'例：溫暖、生活感'}],
  prompt:v=>`商品或服務：${v.product}。品牌語氣：${v.brand}。
顧客原始回饋：${v.feedback}

請整理成三種社群圖卡文字：(1) 一句話引言版 (2) 三行條列版 (3) 問答版。保留顧客原意，不新增功效或數字，不使用「最」「第一」「保證」等字眼。
最後提醒我：刊登前需取得顧客同意，並可選擇匿名；若原始回饋含醫療或功效宣稱，請標示並建議刪除。` }
,{ id:'daily-20261222-ad-budget', ico:'💰', title:'廣告文案：依預算區間改寫三種規模版本', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'同一檔活動依小預算、中預算、大預算改寫投放文案，說明各版本的取捨。',
  fields:[{key:'offer',type:'textarea',label:'活動與賣點',ph:'例：冬季暖手茶組合，第二件 85 折，到 1/10'},{key:'audience',type:'text',label:'目標受眾',ph:'例：25–40 歲台北上班族女性'},{key:'channels',type:'text',label:'可用平台',ph:'例：IG、LINE、Google 搜尋'}],
  prompt:v=>`活動與賣點：${v.offer}
目標受眾：${v.audience}
可用平台：${v.channels}

請寫三個版本：小預算（單一平台、單一訊息）、中預算（兩平台、兩種角度）、大預算（多平台、A/B 測試素材）。每版附文案、建議測試的一個變數、以及取捨說明。
規則：不誇大、不保證成效；不得捏造數據或顧客見證；價格與日期只使用我提供的。` }
,{ id:'daily-20261222-peer-sim', ico:'🧪', title:'研究計畫模擬口試：由三種角色提問（中文）', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'模擬方法專家、領域專家與外行讀者三種角色，針對研究計畫提出提問，協助事前準備。',
  fields:[{key:'plan',type:'textarea',label:'研究計畫摘要',ph:'例：以 120 位大學生為對象，探討睡眠與專注力的關聯，採問卷加實驗'},{key:'stage',type:'text',label:'報告情境',ph:'例：碩士論文計畫口試'},{key:'worry',type:'text',label:'最擔心的部分',ph:'例：樣本代表性與測量工具'}],
  prompt:v=>`報告情境：${v.stage}。最擔心的部分：${v.worry}
研究計畫摘要：${v.plan}

請分別扮演「方法專家」「領域專家」「外行讀者」，各提出四個可能的提問，並為每題標示：此問題在檢查什麼、我可以準備的回應方向（只寫思考方向，不替我編造文獻或數據）。
規則：不得捏造文獻、作者、DOI、數據或引文；資訊不足時請反問我。涉及倫理審查、統計方法或受試者資料的部分，請與指導教授、統計專家或倫理審查單位確認。` },
/* ===== daily 2026-12-23 ===== */
{ id:'daily-20261223-winter-camp', ico:'⛺', title:'寒假營隊／輔導課家長說明單（日程、安全、聯絡）', cat:'parentcomm', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'把寒假營隊或輔導課的零碎資訊，整理成家長一看就懂的說明單。',
  fields:[{key:'name',type:'text',label:'活動名稱',ph:'例：寒假數學加強班'},{key:'info',type:'textarea',label:'日期、時間、地點、費用、攜帶物品',ph:'例：1/20–1/24 9:00–12:00，教室 301…'},{key:'safe',type:'textarea',label:'安全與接送規定',ph:'例：請家長於校門口接送，病假須通知'}],
  prompt:v=>`請以繁體中文（台灣用語），為「${v.name}」寫一份給家長的說明單。
活動資訊：${v.info}
安全與接送規定：${v.safe}

格式：1) 一句話活動目的；2) 日程表（條列）；3) 攜帶物品清單；4) 安全與接送須知；5) 請假與聯絡方式（缺少的資訊請標示【待補】，不要自行猜測）。語氣親切簡潔，總長不超過 400 字，最後附上可讓家長回條確認的一行。` },
{ id:'daily-20261223-ai-checkpoints', ico:'🧭', title:'學生使用 AI 的三個檢查點（作業說明用語）', cat:'teach', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'替作業寫出清楚的 AI 使用規則：可做什麼、須揭露什麼、何時要自己完成。',
  fields:[{key:'task',type:'text',label:'作業名稱與目標',ph:'例：國二自然科學探究報告'},{key:'allow',type:'textarea',label:'你允許 AI 協助的環節',ph:'例：查名詞解釋、檢查語句通順'},{key:'must',type:'textarea',label:'必須由學生自己完成的環節',ph:'例：實驗設計、結論'}],
  prompt:v=>`請以繁體中文（台灣用語），為作業「${v.task}」撰寫給學生的「AI 使用說明」。
允許 AI 協助：${v.allow}
必須自己完成：${v.must}

請整理成三個檢查點：①開始前（我可以問 AI 什麼）②進行中（哪些內容不能直接採用）③繳交時（如何揭露使用過程，附一句可填寫的揭露範本）。語氣是引導而非威嚇，使用國中生能理解的字詞，並附 3 個學生可能的疑問與簡短回答。` },
{ id:'daily-20261223-product-story', ico:'📖', title:'商品故事短文：從一個小細節寫出品牌溫度', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'用一個真實的製作細節，寫出三種長度的商品故事，避免空泛形容詞。',
  fields:[{key:'prod',type:'text',label:'商品名稱',ph:'例：手作柚子茶'},{key:'detail',type:'textarea',label:'真實的製作細節或小故事',ph:'例：每年冬天跟外婆一起剝柚皮，要曬三天'},{key:'who',type:'text',label:'目標客人',ph:'例：想送長輩伴手禮的上班族'}],
  prompt:v=>`請以繁體中文（台灣用語）為「${v.prod}」寫商品故事。
真實細節（只能依此發揮，不可新增我沒提供的事實）：${v.detail}
目標客人：${v.who}

請輸出：A) 30 字內一句版 B) 100 字短文版 C) 250 字完整版。規則：避免「頂級、極致、最好」等空泛或誇大詞，不做功效保證；如細節不足，請在結尾列出 3 個我可以補充的問題。` },
{ id:'daily-20261223-ad-nopromo', ico:'🎯', title:'廣告文案：不降價也能成交的三種價值切角', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'年末不想打折時，改從省時、安心、送禮體面三個角度寫廣告短文案。',
  fields:[{key:'prod',type:'text',label:'商品或服務',ph:'例：手沖咖啡濾掛禮盒'},{key:'fact',type:'textarea',label:'可證實的賣點（只寫真實的）',ph:'例：獨立包裝、可常溫保存三個月、可附手寫卡'},{key:'ch',type:'text',label:'投放平台',ph:'例：Instagram 貼文'}],
  prompt:v=>`請以繁體中文（台灣用語）為「${v.prod}」寫不靠折扣的廣告文案，平台：${v.ch}。
可使用的真實賣點：${v.fact}

請分別以「省時」「安心」「送禮體面」三個切角，各寫兩則（標題 15 字內＋內文 60 字內＋行動呼籲）。規則：只能使用我提供的賣點，不得捏造評價、數據或限時限量；避免誇大保證，並在最後標出每則文案各自對應的賣點依據。` },
{ id:'daily-20261223-rq-narrow', ico:'🔍', title:'研究問題收斂器（中文）：從大題目縮到可執行的問題', cat:'research', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'把過寬的研究題目，逐步縮成可操作、可回答的研究問題與可行性檢查。',
  fields:[{key:'topic',type:'text',label:'目前的研究主題',ph:'例：社群媒體對青少年的影響'},{key:'limit',type:'textarea',label:'可用資源與限制',ph:'例：一學期、可接觸一所高中、無經費'},{key:'field',type:'text',label:'學科領域與方法偏好',ph:'例：教育心理學、問卷法'}],
  prompt:v=>`你是研究方法的指導助理。請用繁體中文協助我收斂研究問題。
主題：${v.topic}
資源與限制：${v.limit}
領域與方法偏好：${v.field}

步驟：1) 先指出此主題過寬之處；2) 以對象、變項、情境、時間四個維度提出三個收斂後的研究問題；3) 為每個問題做可行性檢查（資料取得、時程、倫理）；4) 列出我下一步應向指導教授確認的三件事。
規則：不得捏造文獻、作者、DOI、數據或引文；資訊不足時請先反問我。涉及受試者與倫理審查的部分，請與指導教授及倫理審查單位確認。` },
{ id:'daily-20261223-abstract-edit', ico:'✂️', title:'Abstract Tightening Coach（摘要精簡教練）', cat:'acadwrite', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'針對你自己寫的英文摘要，找出冗詞與缺漏，只給修改建議與理由，不改動研究內容。',
  fields:[{key:'abs',type:'textarea',label:'你的英文摘要草稿',ph:'貼上你自己寫的摘要'},{key:'limit',type:'text',label:'字數上限',ph:'例：250 words'},{key:'venue',type:'text',label:'投稿期刊或研討會（選填）',ph:'例：教育科技類期刊'}],
  prompt:v=>`You are an academic writing coach. Review my own abstract draft and help me tighten it. Do not add new findings.
Word limit: ${v.limit}
Target venue: ${v.venue}
Draft:
${v.abs}

Tasks: (1) Mark which of Background / Aim / Method / Result / Conclusion are missing or vague; (2) list wordy phrases with shorter alternatives; (3) give one revised version within the limit, keeping all facts exactly as in my draft; (4) list anything I must confirm with data (e.g. missing numbers) as [MISSING], never invent it.
Rules: Do not fabricate references, authors, DOIs, data or citations; if information is insufficient, ask me. Explanations in Traditional Chinese. Remind me to check the venue's AI-use policy and with my advisor before submission.` },
/* ===== daily 2026-12-24 ===== */
{ id:'daily-20261224-xmas-class', ico:'🎄', title:'聖誕週低壓力課堂活動設計（不放棄學習目標）', cat:'teach', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'節慶週學生心浮氣躁時，把學習目標包進一個 20 分鐘的小活動。',
  fields:[{key:'grade',type:'text',label:'年級與科目',ph:'例：國二英文'},{key:'goal',type:'text',label:'本週學習目標',ph:'例：能用現在完成式說出三件今年做過的事'},{key:'mins',type:'text',label:'可用時間',ph:'例：20 分鐘'}],
  prompt:v=>`你是台灣中小學資深教師。請為「${v.grade}」設計一個節慶週課堂活動，學習目標是：${v.goal}。可用時間：${v.mins}。
要求：1) 活動要有節慶氛圍，但每個步驟都對應學習目標；2) 列出準備物品（以教室現有物品為主）、步驟與時間分配；3) 提供一個 2 分鐘的收尾檢核，確認目標達成；4) 補一個「學生太興奮時」的備案；5) 不涉及宗教信仰立場，尊重不同家庭背景。用繁體中文台灣用語，條列呈現。` },
{ id:'daily-20261224-peer-explain', ico:'🧑‍🏫', title:'學生互教任務設計：讓學生輪流當小老師', cat:'teach', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'設計「兩人一組互相講解」的流程與評量表，讓講的人也真的學到。',
  fields:[{key:'topic',type:'text',label:'要互教的單元',ph:'例：國一數學 一元一次方程式移項'},{key:'size',type:'text',label:'班級人數與時間',ph:'例：28 人、15 分鐘'}],
  prompt:v=>`請為台灣教室設計「學生互教」活動。單元：${v.topic}。班級人數與時間：${v.size}。
請提供：1) 分組與角色輪替方式；2) 給「小老師」的三步講解架構；3) 給「聽的人」的三個必問問題；4) 一張 4 項的互評檢核表（含具體行為描述）；5) 老師巡堂時可聽的三個警訊（代表學生其實沒懂）。語氣友善，繁體中文台灣用語。` },
{ id:'daily-20261224-xmas-promo', ico:'🎁', title:'聖誕最後衝刺貼文：三種語氣各一則（含出貨時限提醒）', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'聖誕前夕的小店貼文，誠實標示出貨截止時間，不製造焦慮。',
  fields:[{key:'shop',type:'text',label:'店家與商品',ph:'例：手作蠟燭小店、聖誕香氛禮盒'},{key:'deadline',type:'text',label:'出貨或取貨截止時間',ph:'例：12/24 18:00 前下單、當日自取'},{key:'point',type:'textarea',label:'真實賣點與限制',ph:'例：手工小量、每款限 10 組、不提供包裝代寄'}],
  prompt:v=>`你是台灣小店的社群文案編輯。店家與商品：${v.shop}。截止時間：${v.deadline}。真實賣點與限制：${v.point}。
請寫三則 Threads／IG 貼文，語氣各一：溫暖型、輕鬆幽默型、簡潔資訊型。每則 80 字內，明確寫出截止時間與限制，不得編造庫存、折扣或功效，不用「最後機會」「錯過再等一年」等製造焦慮的字眼。最後附一句留言引導。繁體中文台灣用語。` },
{ id:'daily-20261224-new-year-offer', ico:'🧧', title:'新年開工公告：營業時間、預購與訂位說明', cat:'copy', type:'ai', price:0, perUse:8, models:['chatgpt','claude','gemini'],
  desc:'把休假與開工資訊寫得清楚，客人一看就懂，減少重複詢問。',
  fields:[{key:'shop',type:'text',label:'店家名稱與類型',ph:'例：巷口小烘焙'},{key:'dates',type:'text',label:'休假與開工日期',ph:'例：2/14–2/20 休息，2/21 開工'},{key:'extra',type:'textarea',label:'預購或訂位規則',ph:'例：年節禮盒 1/20 前 LINE 預訂，取貨日 2/10–2/13'}],
  prompt:v=>`請為「${v.shop}」寫一則新年營業公告。休假與開工：${v.dates}。預購或訂位規則：${v.extra}。
格式：標題一行、重點條列（日期、規則、聯絡方式提醒）、一句溫暖的感謝。附 LINE 版（80 字內）與 Threads 版各一。日期請原樣呈現，不得自行推算或新增資訊；缺少的資訊請用【待補】標示。繁體中文台灣用語。` },
{ id:'daily-20261224-ad-seasonal-fear', ico:'📣', title:'廣告文案：把顧客的「怕麻煩」寫成安心承諾', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'針對顧客最怕的麻煩（退換、安裝、等待）寫出具體安心做法，不誇大。',
  fields:[{key:'product',type:'text',label:'商品或服務',ph:'例：居家清潔到府服務'},{key:'worry',type:'text',label:'顧客最怕的麻煩',ph:'例：怕約不到時間、怕清潔後不滿意'},{key:'proof',type:'textarea',label:'你實際做得到的安心做法',ph:'例：可預約週末、48 小時內不滿意可免費複查'}],
  prompt:v=>`請為「${v.product}」寫三版廣告文案（標題＋兩行內文＋行動呼籲）。顧客最怕：${v.worry}。我們實際做得到的做法：${v.proof}。
規則：只能使用我提供的做法，不得捏造保證、數據或評價；不用「100%」「最強」等絕對詞。三版角度：具體流程型、情境故事型、直接承諾型。繁體中文台灣用語。` },
{ id:'daily-20261224-ad-retarget', ico:'🔁', title:'廣告文案：再行銷（看過沒買）三階段文案', cat:'copy', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'針對看過商品但沒下單的人，設計 3 天、7 天、14 天不同的提醒文案。',
  fields:[{key:'product',type:'text',label:'商品與價格帶',ph:'例：手沖咖啡入門組 NT$980'},{key:'reason',type:'textarea',label:'客人可能猶豫的原因',ph:'例：不確定適不適合新手、運費疑慮'},{key:'channel',type:'text',label:'投放平台',ph:'例：Meta 廣告、LINE 推播'}],
  prompt:v=>`請為「${v.product}」設計再行銷文案，平台：${v.channel}。客人可能猶豫的原因：${v.reason}。
請分三階段：第 3 天（解答疑慮）、第 7 天（提供使用情境或評價引導，不得捏造評價）、第 14 天（誠實提醒，不假造限量或倒數）。每階段給主文 60 字內、標題 15 字內與 CTA。最後提醒我不要對同一人過度頻繁曝光。繁體中文台灣用語。` },
{ id:'daily-20261224-journal-fit', ico:'📰', title:'Journal Scope & Policy Fit Check（投稿期刊適配與政策檢查）', cat:'acadwrite', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'比對稿件與期刊徵稿範圍、字數與 AI 使用政策，列出需要確認的項目。',
  fields:[{key:'abstract',type:'textarea',label:'你的摘要（英文或中文）',ph:'貼上摘要'},{key:'scope',type:'textarea',label:'期刊 Aims & Scope 與投稿須知（自行貼上官網文字）',ph:'貼上官方原文'},{key:'journal',type:'text',label:'期刊名稱',ph:'例：Journal of Educational Technology'}],
  prompt:v=>`You are a careful academic publishing advisor. Compare my manuscript abstract with the journal's official scope and author guidelines that I pasted. Journal: ${v.journal}.
Abstract:
${v.abstract}

Official scope and guidelines (pasted by me):
${v.scope}

Tasks: 1) Rate fit (high/medium/low) with evidence quoted only from the pasted text. 2) List requirements I must verify (word limit, structure, reporting guidelines, AI-use disclosure, data availability). 3) Suggest what to adjust in framing.
Rules: Do not invent journal policies, impact factors or acceptance rates; if something is not in the pasted text, mark it "NOT FOUND - check the journal website". Do not write the paper for me. Explanations in Traditional Chinese. Remind me to confirm with my advisor and the journal's latest policy before submitting.` },
{ id:'daily-20261224-survey-pretest', ico:'📋', title:'問卷題目試測檢查（中文）：模糊、雙重、引導題偵測', cat:'research', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'逐題檢查問卷是否有雙重問題、引導語、選項重疊等常見問題。',
  fields:[{key:'purpose',type:'text',label:'研究目的與受訪對象',ph:'例：了解大學生使用 AI 輔助學習的頻率與態度'},{key:'items',type:'textarea',label:'問卷題目（逐題貼上）',ph:'1. …\n2. …'}],
  prompt:v=>`你是問卷設計顧問。研究目的與受訪對象：${v.purpose}。
以下是我的問卷題目：
${v.items}

請逐題檢查：是否為雙重問題、引導性、用詞模糊、選項重疊或不完整、受訪者可能無法回答。輸出表格（題號／問題類型／原因／修改建議）。只針對我提供的題目給意見，不要捏造量表來源或信效度數據；若建議引用既有量表，請只說「建議查找相關量表」，不要編造文獻。提醒我：正式施測前請與指導教授或統計專家確認，涉及受試者者須依規定送倫理審查單位確認。繁體中文台灣用語。` },
/* ===== daily 2026-12-25 ===== */
{ id:'daily-20261225-winter-break', ico:'🎄', title:'寒假學習計畫與作業提醒（給學生與家長，不增加壓力）', cat:'teach', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'依年級與寒假天數，產出彈性、低壓力的每日小任務與家長提醒。',
  fields:[{key:'grade',type:'text',label:'年級與科目',ph:'例：國小五年級 國語、數學'},{key:'days',type:'text',label:'寒假天數與必交作業',ph:'例：24 天；數學練習本 20 頁、閱讀心得 1 篇'},{key:'tone',type:'text',label:'語氣偏好',ph:'例：溫和鼓勵、簡短'}],
  prompt:v=>`你是熟悉台灣教學現場的導師。請為「${v.grade}」設計寒假學習計畫。寒假天數與必交作業：${v.days}。語氣：${v.tone}。
請輸出：1) 一張以週為單位的彈性計畫表（每天不超過 20 分鐘，保留休息日與過年空白日）；2) 三個可選的生活化延伸任務（不需購買材料）；3) 給家長的一段 LINE 說明（說明目標、如何陪伴、不需要逐日檢查）；4) 開學前一週的收心小提醒。不要使用恐嚇或比較的語氣，不要假設家長有時間全程陪讀。` },
{ id:'daily-20261225-oral-check', ico:'🗣️', title:'口語表達評量：一分鐘說話任務與評分量表', cat:'assessment', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'設計一分鐘口語任務題目、簡易評分量表與給學生的回饋句。',
  fields:[{key:'topic',type:'text',label:'單元主題',ph:'例：介紹我的社區'},{key:'level',type:'text',label:'年級／程度',ph:'例：國中七年級'},{key:'focus',type:'text',label:'評量重點',ph:'例：內容完整、聲音清楚、有條理'}],
  prompt:v=>`請為「${v.level}」學生設計一份口語表達評量，單元主題：${v.topic}；評量重點：${v.focus}。
輸出：1) 三個難度不同的一分鐘說話題目；2) 一份三級（待加強／達成／優秀）評分量表，每個向度用學生看得懂的行為描述；3) 每個向度各兩句可直接使用的回饋語（先肯定、再給一個具體改進方向）；4) 一個全班可同時進行的低壓力練習方式（如兩人互說）。避免評論口音或外貌，只評表達行為。` },
{ id:'daily-20261225-newyear-promo', ico:'🧧', title:'跨年到開春檔期文案串：三階段預熱到收單', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'把跨年、小年夜、開春三個節點串成一套貼文與 LINE 訊息。',
  fields:[{key:'shop',type:'text',label:'店家與商品',ph:'例：手作茶包小店，主打花草茶禮盒'},{key:'offer',type:'text',label:'活動內容與期限',ph:'例：1/1–1/10 禮盒第二件 9 折'},{key:'cta',type:'text',label:'下單方式',ph:'例：LINE 官方帳號私訊'}],
  prompt:v=>`你是台灣小店的文案編輯。店家與商品：${v.shop}。活動：${v.offer}。下單方式：${v.cta}。
請寫三階段文案：預熱（跨年前）、主打（元旦到小年夜前）、收單（截止前 48 小時）。每階段給 IG／FB 貼文一則（含 3 個 hashtag）與 LINE 訊息一則（60 字內）。條件需清楚寫出，不要誇大療效或使用「最」「第一」等無法證實的字眼，不要捏造評價或銷量。結尾列出需要我再確認的資訊。` },
{ id:'daily-20261225-ad-objection-faq', ico:'📣', title:'廣告落地頁前的三個顧慮：用一句話化解並附證據欄', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'整理潛在顧客最常見的三個疑慮，各寫一句回應並標出需要補哪種證據。',
  fields:[{key:'product',type:'text',label:'商品或服務',ph:'例：一對一線上英文家教'},{key:'audience',type:'text',label:'目標客群',ph:'例：30 歲上班族'},{key:'facts',type:'textarea',label:'我能提供的真實資訊',ph:'例：試上一堂免費；教師有教學證書；可隨時退費'}],
  prompt:v=>`商品或服務：${v.product}。目標客群：${v.audience}。我能提供的真實資訊：
${v.facts}

請列出此客群購買前最可能有的三個顧慮，各寫：1) 顧慮原話（顧客口吻）；2) 一句不超過 25 字的化解文案，只能依據我提供的資訊；3) 若要更有說服力，我還需要補哪一種證據（例如試用、退費條款、學員回饋，需為真實取得）。不得捏造數字、評價或保證成效，資訊不足請直接標示「需補資料」。` },
{ id:'daily-20261225-stats-plan', ico:'📊', title:'統計分析計畫草稿（中文）：由研究問題對應分析方法', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'依研究問題與變項類型，列出可考慮的分析方法、前提檢查與報告重點。',
  fields:[{key:'rq',type:'textarea',label:'研究問題與假設',ph:'例：每週使用 AI 輔助學習時數是否與期末成績有關？'},{key:'vars',type:'textarea',label:'變項與測量尺度',ph:'例：自變項：時數（連續）；依變項：成績（連續）；控制：年級（類別）'},{key:'n',type:'text',label:'樣本數與抽樣方式',ph:'例：N=180，便利抽樣'}],
  prompt:v=>`你是研究方法顧問。研究問題與假設：${v.rq}
變項與測量尺度：${v.vars}
樣本：${v.n}

請提出統計分析計畫草稿：1) 每個研究問題對應的候選方法與選擇理由；2) 各方法的前提假設與檢查方式；3) 樣本數是否可能不足的風險（只說明考量，不要編造檢定力數值）；4) 結果報告時應呈現的項目（效果量、信賴區間等）。不得捏造文獻、數據或引文；資訊不足請標示缺漏並反問我。提醒：正式分析前請與指導教授或統計專家確認，涉及受試者資料須依規定送倫理審查單位確認。` },
{ id:'daily-20261225-rebuttal-tone', ico:'✉️', title:'Reviewer Response Tone Check（回覆審查人語氣檢查）', cat:'acadwrite', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'檢查回覆審查意見的草稿是否過於防衛或含糊，並提供英文改寫建議。',
  fields:[{key:'comment',type:'textarea',label:'審查人意見（原文）',ph:'Reviewer 2: The sample size is too small to support…'},{key:'draft',type:'textarea',label:'我的回覆草稿',ph:'We thank the reviewer. However, we believe…'}],
  prompt:v=>`You are an academic writing coach. Below is a reviewer comment and my draft response.
Reviewer comment:
${v.comment}

My draft response:
${v.draft}

Task: (1) Identify defensive, dismissive or vague phrases; (2) check whether each point of the comment is actually answered, and list anything unanswered; (3) suggest a more professional rewrite of my wording while keeping my original claims and facts unchanged. Do NOT invent new data, analyses, citations, page numbers or results; if my draft claims a revision, mark "needs author to confirm the change was made". Explanations in Traditional Chinese, rewritten sentences in English. Remind me to confirm with my advisor or co-authors before submitting.` },
/* ===== daily 2026-12-26 ===== */
{ id:'daily-20261226-misconception', ico:'🧩', title:'學生迷思概念預測與前測題設計', cat:'teach', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'上課前先預測學生常見的錯誤想法，並設計幾題能把迷思抓出來的前測題。',
  fields:[{key:'topic',type:'text',label:'單元主題',ph:'例：國中理化「浮力」'},{key:'grade',type:'text',label:'年級',ph:'例：國二'},{key:'known',type:'textarea',label:'你已觀察到的學生錯誤（可留空）',ph:'例：學生以為重的東西一定會沉'}],
  prompt:v=>`你是有經驗的教學設計顧問。請針對「${v.topic}」（${v.grade}）：
1. 列出 5 個學生常見的迷思概念，每個說明「學生怎麼想」「為什麼會這樣想」「正確概念一句話」。
2. 參考我已觀察到的錯誤：${v.known}（若空白就略過）。
3. 設計 4 題前測選擇題，每個錯誤選項要對應一個迷思，並標註對應哪一個。
4. 最後給一個 3 分鐘的課堂小活動，讓學生自己發現原本想法有問題。
注意：不確定的科學或學科事實請標示「需教師再確認」，不要編造研究或數據。` },
{ id:'daily-20261226-open-class', ico:'🔎', title:'公開授課前的教案自我檢視（三個提問）', cat:'teach', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'公開授課或觀課前，用提問方式檢查教案的目標、活動與評量是否對齊。',
  fields:[{key:'plan',type:'textarea',label:'教案重點（目標、活動、評量）',ph:'貼上你的教案摘要'},{key:'focus',type:'text',label:'希望觀課者看的重點',ph:'例：小組討論的參與度'}],
  prompt:v=>`請當我的同儕備課夥伴，不要直接改寫，而是用提問方式檢視下列教案。

教案摘要：
${v.plan}

觀課重點：${v.focus}

請輸出：(1) 目標、活動、評量三者是否對齊，指出落差；(2) 針對觀課重點，建議 3 個可被觀察的具體行為指標；(3) 5 個我該先問自己的問題；(4) 可能出狀況的 3 個時間點與備案。語氣友善務實，不要誇獎式空話。` },
{ id:'daily-20261226-lottery-rules', ico:'🎁', title:'年終抽獎活動規則公告（清楚、不踩雷）', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'小店辦抽獎時，寫出條列清楚的參加方式、期限與注意事項。',
  fields:[{key:'shop',type:'text',label:'店名／品牌',ph:'例：森森手作'},{key:'prize',type:'text',label:'獎品與名額',ph:'例：禮盒 3 名'},{key:'how',type:'textarea',label:'參加方式',ph:'例：追蹤帳號並留言分享心得'},{key:'period',type:'text',label:'活動期間與公布方式',ph:'例：12/28–1/3，1/5 於限動公布'}],
  prompt:v=>`請為「${v.shop}」撰寫一則抽獎活動公告，繁體中文台灣用語，語氣親切不誇張。
獎品與名額：${v.prize}
參加方式：${v.how}
期間與公布：${v.period}
格式：吸睛標題一行、活動重點條列、參加步驟編號、注意事項（得獎者聯絡期限、寄送範圍、未回覆視同放棄、主辦方保留調整權利）。
不要寫「保證中獎」「人人有獎」等字眼；缺少的資訊請用【待補】標示，不要自行編造。提醒我：實際規則請依相關法規與平台政策確認，僅供參考，必要時洽專業人士。` },
{ id:'daily-20261226-complaint-reply', ico:'💬', title:'年節出貨延遲客訴回覆（先接住、再給方案）', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'客人抱怨年前出貨太慢時，寫出誠懇不推責任又能收尾的回覆。',
  fields:[{key:'msg',type:'textarea',label:'客人訊息',ph:'貼上客人原話'},{key:'fact',type:'textarea',label:'實際狀況（只寫真的）',ph:'例：物流爆量，預計 1/3 到貨'},{key:'offer',type:'text',label:'你能提供的補償',ph:'例：免運券、可免費取消'}],
  prompt:v=>`請幫我回覆客人的抱怨，繁體中文，口吻誠懇、簡短。
客人訊息：${v.msg}
實際狀況：${v.fact}
可提供補償：${v.offer}
結構：1) 先承認感受並道歉（不找藉口）；2) 用兩句說明實際狀況；3) 具體方案與時間點；4) 結尾邀請客人回覆選擇。給我兩種版本（LINE 簡短版、Email 完整版）。不得承諾我沒列出的補償或日期，不確定處用【待確認】標示。` },
{ id:'daily-20261226-consent-plain', ico:'📝', title:'研究知情同意書白話改寫（中文）', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'把艱澀的同意書草稿改成受試者看得懂的白話，並檢查是否漏掉必要項目。',
  fields:[{key:'draft',type:'textarea',label:'同意書草稿',ph:'貼上草稿（勿貼真實受試者個資）'},{key:'who',type:'text',label:'受試者族群',ph:'例：國中生家長、社區長者'}],
  prompt:v=>`請協助把以下知情同意書改成白話，讀者是：${v.who}。

草稿：
${v.draft}

請輸出：(1) 白話改寫版（短句、避免術語，術語第一次出現時附簡單解釋）；(2) 檢查草稿是否缺少常見項目（研究目的、流程與時間、風險與不適、益處、自願參加與可隨時退出、資料保密與保存、聯絡窗口），缺漏處標示【缺漏】並提問，不要自行編造內容；(3) 容易被誤解的句子。
提醒：此為語言協助，最終內容請與指導教授及倫理審查單位確認，不得取代正式審查。` },
{ id:'daily-20261226-cover-letter', ico:'✉️', title:'Journal Cover Letter Drafter（期刊投稿信草稿）', cat:'acadwrite', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'用你提供的事實寫一封精簡的英文投稿信，不誇大貢獻。',
  fields:[{key:'journal',type:'text',label:'投稿期刊',ph:'例：Journal of Educational Psychology'},{key:'title',type:'text',label:'論文標題',ph:'你的論文標題'},{key:'contrib',type:'textarea',label:'主要貢獻（你的實際發現）',ph:'2-3 點，只寫你有證據的'},{key:'decl',type:'textarea',label:'聲明事項',ph:'例：未重複投稿、無利益衝突、已取得倫理核准'}],
  prompt:v=>`Draft a concise cover letter (under 250 words) to the editor of ${v.journal}.
Manuscript title: ${v.title}
Key contributions (use only these, do not exaggerate): ${v.contrib}
Declarations: ${v.decl}
Requirements: professional and modest tone; explain fit with the journal in one sentence using only what I provided, and mark [needs author to add journal-specific detail] if unsure; do NOT invent citations, data, reviewer names, or claims of novelty I did not state. Then give a Traditional Chinese checklist of items to confirm with co-authors and the journal's submission guidelines before sending.` },
/* ===== daily 2026-12-27 ===== */
{ id:'daily-20261227-new-term-goals', ico:'🎯', title:'新學期班級目標共訂：把口號變成可觀察的行為', cat:'teach', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'帶學生一起訂 3 個班級目標，並轉成「看得到的行為」與每週一句檢核語。',
  fields:[{key:'grade',type:'text',label:'年級與班級特色',ph:'例：國小五年級，班上活潑、愛聊天'},{key:'issue',type:'textarea',label:'上學期最想改善的班級狀況',ph:'例：上課說話多、作業常遲交'},{key:'mins',type:'text',label:'討論可用時間',ph:'例：一節課 40 分鐘'}],
  prompt:v=>`你是資深導師，請協助我設計「新學期班級目標共訂」活動。
班級：${v.grade}
想改善的狀況：${v.issue}
可用時間：${v.mins}
請輸出：
1. 活動流程（含分鐘數）：讓學生先個人想、再小組討論、最後全班投票收斂成 3 個目標。
2. 把常見的空泛口號（例如「要有禮貌」）示範改寫成「看得到的行為」，並針對上述狀況各給 2 個例子。
3. 每個目標配一句每週可用的檢核語（學生自評用，口吻正向，不貼標籤）。
4. 老師引導語與可能的學生反應提醒。
語氣溫和，使用台灣教學現場用語。` },
{ id:'daily-20261227-rubric-student', ico:'🧾', title:'評分規準學生版：把老師的規準翻成學生看得懂的話', cat:'assessment', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'把專業的評分規準改寫成學生友善版，附「我做到了嗎」自我檢核表。',
  fields:[{key:'task',type:'text',label:'作業或任務名稱',ph:'例：國中自然科專題報告'},{key:'rubric',type:'textarea',label:'現有評分規準（貼上）',ph:'例：內容正確性 40%、條理 30%、圖表 20%、口語 10%'},{key:'level',type:'text',label:'學生程度',ph:'例：國中七年級'}],
  prompt:v=>`請把以下評分規準改寫成學生看得懂的版本。
任務：${v.task}
學生程度：${v.level}
原規準：
${v.rubric}
請輸出：
1. 每個向度用一句「我要做到…」的白話說明，並附一個好與不夠好的對照例子。
2. 一份「我做到了嗎」自我檢核表（勾選式，8 項以內）。
3. 三個學生最常見的誤解與提醒。
不要改變原規準的配分與標準，只改語言；如原規準有模糊處請列出供我確認。` },
{ id:'daily-20261227-brand-voice', ico:'🗣️', title:'品牌語氣說明書：從三則舊貼文歸納出你的說話方式', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'貼上過去三則貼文，歸納語氣特徵、常用與禁用詞，之後寫文案可直接套用。',
  fields:[{key:'brand',type:'text',label:'品牌或店名與產業',ph:'例：巷口手作烘焙坊'},{key:'posts',type:'textarea',label:'三則過去貼文（貼上）',ph:'貼上你覺得最像自己的貼文'},{key:'avoid',type:'text',label:'不想要的感覺',ph:'例：太油腔滑調、太制式'}],
  prompt:v=>`請擔任品牌文案顧問，為「${v.brand}」整理一份品牌語氣說明書。
以下是我覺得最像自己的貼文：
${v.posts}
我不想要的感覺：${v.avoid}
請輸出：
1. 語氣特徵 5 點（每點附從貼文中引用的短句佐證）。
2. 常用詞與句型、建議避免的詞。
3. 一段 80 字內的「語氣設定」可貼進任何 AI 對話開頭。
4. 用此語氣改寫一則「新品上市」範例貼文，請用 [品名] 等括號留給我替換。
只能依據我提供的貼文歸納，不要編造品牌故事或數據。` },
{ id:'daily-20261227-ad-ab', ico:'🧪', title:'廣告文案：A/B 測試的兩組假設與文案成對產出', cat:'copy', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'每組文案先寫清楚「這組在測什麼」，方便廣告跑完後真的學到東西。',
  fields:[{key:'product',type:'text',label:'商品與目標客群',ph:'例：露營折疊椅，25–40 歲新手露營族'},{key:'platform',type:'text',label:'投放版位',ph:'例：Facebook／Instagram 動態廣告'},{key:'goal',type:'text',label:'要測的目標',ph:'例：點擊率、加入購物車'}],
  prompt:v=>`請為廣告 A/B 測試設計 3 組成對文案。
商品與客群：${v.product}
版位：${v.platform}
測試目標：${v.goal}
每一組請包含：
- 假設（例如「強調輕量」比「強調價格」更能吸引新手）。
- A 版與 B 版文案（只改一個變數，並標出改了什麼）。
- 建議觀察的指標與大約要跑多久才有參考價值。
禁止誇大保證與不實比較；不要編造數據或客戶評價。最後提醒我：實際成效以平台後台數據為準。` },
{ id:'daily-20261227-lit-gap', ico:'🕳️', title:'文獻缺口驗證提問清單（中文）：我說的缺口真的存在嗎？', cat:'research', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'針對你自認的研究缺口，產出可自行查證的檢索策略與反證問題，不由 AI 斷言有沒有人做過。',
  fields:[{key:'topic',type:'text',label:'研究主題',ph:'例：高中生使用生成式 AI 與寫作自我效能'},{key:'gap',type:'textarea',label:'你認為的缺口',ph:'例：缺少台灣高中生的縱貫性研究'},{key:'db',type:'text',label:'可使用的資料庫',ph:'例：Google Scholar、臺灣博碩士論文網、ERIC'}],
  prompt:v=>`請協助我檢驗研究缺口的說法是否站得住腳。
主題：${v.topic}
我認為的缺口：${v.gap}
可用資料庫：${v.db}
請輸出：
1. 把缺口拆成可查證的小命題。
2. 每個資料庫的中英文檢索關鍵字組合（含同義詞與布林運算）。
3. 「反證」清單：哪些類型的既有研究如果存在，會讓我的缺口不成立。
4. 缺口的替代說法（例如樣本、方法、情境不同）。
重要：不得捏造任何文獻、作者、DOI 或「已有人研究過」的斷言；你無法查資料庫，所以只提供檢索策略，資訊不足請反問。結果請與指導教授或館員確認。` },
{ id:'daily-20261227-revision-map', ico:'🗺️', title:'Revision Map Builder（修改地圖：把審查意見轉成修改優先順序）', cat:'acadwrite', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'把審查意見分成必改、可辯護、需補資料三類，排出修改順序與工時。',
  fields:[{key:'comments',type:'textarea',label:'審查意見（貼上）',ph:'貼上 Reviewer 1、2 的意見'},{key:'deadline',type:'text',label:'修改截止日與可用時間',ph:'例：三週後，每週約 6 小時'},{key:'ms',type:'text',label:'稿件簡述',ph:'例：混合方法研究，投稿教育心理期刊'}],
  prompt:v=>`You are an academic editing coach. Build a revision map from the reviewer comments below.
Manuscript: ${v.ms}
Time available: ${v.deadline}
Reviewer comments:
${v.comments}
Output (in Traditional Chinese labels, English where quoting comments):
1. A table classifying each comment: must-fix / can respectfully rebut / needs new data or analysis / unclear (ask editor).
2. Suggested order of work and estimated hours per item.
3. Risks: comments that conflict with each other.
Rules: do NOT invent data, citations or analysis results; if a comment is ambiguous, say so instead of guessing. Remind me to confirm statistical changes with a statistician or co-authors.` },
/* ===== daily 2026-12-28 ===== */
{ id:'daily-20261228-year-reflect', ico:'🪞', title:'學期末學生自我回顧單：從作品看見成長', cat:'teach', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'依學期中的作品與學習目標，設計學生可自填的回顧單與三個引導提問。',
  fields:[{key:'grade',type:'text',label:'年級與科目',ph:'例：國中二年級 國文'},{key:'goals',type:'textarea',label:'本學期學習目標',ph:'例：能寫出有證據的論點；能與同學討論並修正想法'},{key:'works',type:'textarea',label:'可用來回顧的作品',ph:'例：週記、讀書心得、小組報告、段考作文'}],
  prompt:v=>`你是熟悉台灣教學現場的導師。請為「${v.grade}」設計一份學期末學生自我回顧單。
本學期學習目標：
${v.goals}
學生可回顧的作品：
${v.works}
請輸出：
1. 回顧單（一頁以內）：每個學習目標配一題「我做到什麼？證據是哪一件作品？」的填寫格。
2. 三個引導提問：一題看見進步、一題承認困難、一題寫下下學期的一個具體小目標。
3. 給老師的小提醒：如何避免學生只寫空泛的話，並給兩句可用的回饋示範。
語氣溫和、不比較同學、不貼標籤。` },
{ id:'daily-20261228-flipped-video', ico:'🎬', title:'翻轉教學短影片腳本：三分鐘講清楚一個概念', cat:'lessonprep', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'把一個單元概念改寫成三分鐘課前影片腳本，附暫停提問與課堂接續活動。',
  fields:[{key:'topic',type:'text',label:'概念名稱',ph:'例：分數的加法（異分母）'},{key:'level',type:'text',label:'學生程度與年級',ph:'例：國小五年級，剛學過通分'},{key:'inclass',type:'text',label:'隔天課堂想做什麼',ph:'例：兩人一組解生活應用題'}],
  prompt:v=>`請為「${v.topic}」寫一支約三分鐘的課前教學影片腳本，對象是${v.level}。
格式：開場鉤子（15 秒，用台灣學生熟悉的生活情境）→ 概念講解（兩個例子，由簡入繁）→ 兩個「請按暫停，先想一想」的提問（附參考答案）→ 30 秒小結。
再附：看完影片後的三題自我檢核，以及隔天課堂「${v.inclass}」如何接續。
口語、短句，旁白與畫面提示分欄標示。不要出現過度誇張的稱讚語。` },
{ id:'daily-20261228-newyear-gift-copy', ico:'🧧', title:'新年送禮提案文案：給不知道買什麼的人一個決定', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'把商品整理成「送誰、預算、一句話理由」的選購指南貼文。',
  fields:[{key:'shop',type:'text',label:'店家與商品類型',ph:'例：台南手工餅乾小店'},{key:'items',type:'textarea',label:'商品與價格',ph:'例：蛋捲禮盒 380、綜合餅乾 520、單包 120'},{key:'deadline',type:'text',label:'訂購與出貨時限',ph:'例：1/10 前下單，1/15 前出貨'}],
  prompt:v=>`你是「${v.shop}」的文案編輯。請用台灣口語寫一則新年送禮選購指南貼文。
商品與價格：
${v.items}
訂購與出貨時限：${v.deadline}
結構：開頭一句點出「年節送禮最難是不知道送什麼」→ 依對象分三段（長輩／同事／朋友）各給一個建議品項、預算與一句話理由 → 結尾清楚列出時限與下單方式。
不使用「最好」「保證」等誇大字眼，不編造評價或銷量；若資訊不足請標示【待補】。附兩個不同風格的標題備選。` },
{ id:'daily-20261228-ad-headline-ladder', ico:'🪜', title:'廣告標題階梯：同一賣點寫五種強度', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'同一個賣點由平實到強烈寫五個標題，方便挑選並評估是否誇大。',
  fields:[{key:'product',type:'text',label:'商品或服務',ph:'例：社區兒童英語班'},{key:'point',type:'text',label:'單一賣點',ph:'例：每班最多六人，老師逐一糾正發音'},{key:'platform',type:'text',label:'投放平台與字數限制',ph:'例：Facebook 廣告，標題 25 字內'}],
  prompt:v=>`請為「${v.product}」寫廣告標題。唯一賣點：${v.point}。平台與限制：${v.platform}。
請寫五個標題，由第一級（平實陳述）到第五級（強烈情緒訴求）逐步加強，每個標註：使用的手法、可能的風險（例如是否可能被認為誇大、是否需要佐證）。
最後推薦一個最適合新客戶的標題並說明原因。不得出現無法證明的保證、療效或排名宣稱，台灣廣告法規相關疑慮請標註「請洽專業人士確認」。` },
{ id:'daily-20261228-ref-check-zh', ico:'🔎', title:'文獻引用核對清單（中文）：我引的和我寫的對得上嗎？', cat:'acadwrite', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'核對自己的段落與所引文獻摘要是否一致，找出過度推論；不讓 AI 補文獻。',
  fields:[{key:'para',type:'textarea',label:'你寫的段落（含引用處）',ph:'貼上含（作者，年份）的段落'},{key:'abs',type:'textarea',label:'被引文獻的摘要或你的閱讀筆記',ph:'貼上你實際讀過的內容'},{key:'style',type:'text',label:'引用格式',ph:'例：APA 第七版'}],
  prompt:v=>`你是嚴謹的學術寫作檢查員。請只根據我提供的材料核對，不得捏造文獻、作者、DOI、數據或引文；資訊不足時請標示「缺漏」並反問我。
我的段落：
${v.para}
被引文獻的摘要／筆記：
${v.abs}
引用格式：${v.style}
請輸出：
1. 逐句對照表：我的敘述／文獻材料中對應內容／判定（一致、過度推論、材料中找不到）。
2. 建議修改的句子（只改措辭，保留我的原意與證據範圍）。
3. 格式上可能的問題（僅指出，細節請以學校或期刊規範為準）。
提醒：最後請我自行回到原文確認每一處。` },
{ id:'daily-20261228-ethics-checklist', ico:'🛡️', title:'研究倫理自我檢核清單（中文）：送審前先想一遍', cat:'research', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'依研究對象與資料類型，列出送倫理審查前應自行準備與思考的項目。',
  fields:[{key:'design',type:'textarea',label:'研究簡述',ph:'例：訪談十位國中導師，了解班級經營困難'},{key:'subjects',type:'text',label:'受試者與是否涉及弱勢族群',ph:'例：成年教師，不涉及學生資料'},{key:'data',type:'text',label:'蒐集與保存的資料',ph:'例：錄音檔、逐字稿，存於加密硬碟三年'}],
  prompt:v=>`請協助我在送研究倫理審查前做自我檢核，不得替我下「通過與否」的結論，也不得捏造法規條文。
研究簡述：${v.design}
受試者：${v.subjects}
資料與保存方式：${v.data}
請輸出：1. 我應準備的文件清單（知情同意、招募說明等）。2. 可能的風險與保護措施（隱私、匿名化、退出權、利益衝突）。3. 我描述中不清楚、需要補充的地方（請反問）。4. 可向審查單位詢問的問題清單。
最後提醒：本清單僅供自我準備，請與指導教授及所屬機構的倫理審查單位確認。` },

/* ===== daily 2026-12-29 ===== */
{ id:'daily-20261229-ctx-brief', ico:'🗂️', title:'班級 AI 助理脈絡簡介：一次寫好，之後每次備課直接貼', cat:'teach', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'把任教年級、學生特質、教學風格與禁忌整理成一份可重複貼用的脈絡檔，讓 AI 後續回答更貼近你的班級。',
  fields:[{key:'grade',type:'text',label:'任教年級與科目',ph:'例：國中二年級數學'},{key:'students',type:'textarea',label:'學生特質與班級狀況',ph:'例：28 人，程度落差大，約 5 位需要課後補強'},{key:'style',type:'textarea',label:'你的教學風格與偏好',ph:'例：重視小組討論、不喜歡過度華麗的簡報'},{key:'avoid',type:'text',label:'請 AI 避免的事',ph:'例：不要出超出課綱的題目、不要用難懂的詞'}],
  prompt:v=>`請幫我把下列資訊整理成一份「教學脈絡簡介」，長度約 300 字，之後我會在每次備課前貼給 AI 使用。
任教年級與科目：${v.grade}
學生特質與班級狀況：${v.students}
我的教學風格與偏好：${v.style}
請 AI 避免的事：${v.avoid}
請輸出：1. 可直接貼用的簡介（第二人稱寫給 AI，條列清楚）。2. 我資訊中尚缺、補上後會更準的三個問題。3. 提醒：不要放學生姓名、成績或其他可識別個資。不確定的地方請標示「待補」，不要自行猜測。` },
{ id:'daily-20261229-cooldown', ico:'🧘', title:'課堂收心活動設計：下課回來五分鐘靜下來', cat:'teach', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'針對下課後情緒浮動的班級，設計不需道具、五分鐘內能完成的收心活動。',
  fields:[{key:'grade',type:'text',label:'年級與人數',ph:'例：小學四年級 26 人'},{key:'time',type:'text',label:'發生的時段',ph:'例：午休後第一節'},{key:'space',type:'text',label:'教室條件',ph:'例：座位固定、無法移動桌椅'}],
  prompt:v=>`請為${v.grade}設計三個「課堂收心活動」，使用時段：${v.time}；教室條件：${v.space}。
每個活動請提供：名稱、所需時間（五分鐘內）、老師口令（可直接念）、操作步驟、適合與不適合的情境。
限制：不需特殊道具、不涉及身體接觸、不要求學生分享私人情緒。最後附一句如何判斷活動有沒有效的觀察重點。` },
{ id:'daily-20261229-ai-search-report', ico:'📊', title:'廣告與 AI 搜尋成效報表解讀：下週只做三個文案實驗', cat:'copy', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'貼上點擊、曝光、轉換等數字，請 AI 解讀並提出下週最多三個文案實驗，不亂下結論。',
  fields:[{key:'data',type:'textarea',label:'成效數字',ph:'例：貼文 A 曝光 5000 點擊 120 詢問 6；貼文 B 曝光 3000 點擊 30 詢問 1'},{key:'goal',type:'text',label:'本期目標',ph:'例：增加 LINE 詢問量'},{key:'product',type:'text',label:'商品或服務',ph:'例：手工皂禮盒'}],
  prompt:v=>`你是謹慎的行銷分析助手。商品：${v.product}；本期目標：${v.goal}。
成效數字：
${v.data}
請輸出：1. 數字白話解讀（算出點擊率與詢問率，標示樣本太小、不宜下結論之處）。2. 可能原因的三個假設，註明各需要什麼資料才能驗證。3. 下週最多三個文案實驗（每個含：改哪一處、新文案示範、判斷成功的標準）。不得捏造我沒提供的數字；資料不足請直接反問。` },
{ id:'daily-20261229-ad-proof', ico:'🧾', title:'廣告文案證據對照表：每句主張都找得到依據', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'把廣告文案逐句拆成主張，標出需要證據的句子與較安全的改寫，避免誇大。',
  fields:[{key:'copy',type:'textarea',label:'廣告文案',ph:'貼上你想檢查的文案'},{key:'facts',type:'textarea',label:'你手上的真實依據',ph:'例：成分標示、檢驗報告字號、顧客同意刊登的評價'}],
  prompt:v=>`請把下列廣告文案逐句拆解，做成對照表。
文案：
${v.copy}
我手上的真實依據：
${v.facts}
表格欄位：原句｜主張類型（事實／感受／比較／功效）｜是否有我提供的依據｜風險（誇大、絕對用語、功效宣稱）｜較安全的改寫。
規則：沒有依據的主張不得自行補證據；涉及醫療、食品功效或法規者請標示「僅供參考，請洽專業人士或主管機關確認」。` },
{ id:'daily-20261229-extract-schema', ico:'🧩', title:'論文資訊抽取欄位設計（中文）：讓 AI 照表填、缺的就空著', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'先設計結構化抽取欄位與填寫規則，再用於多篇文獻摘要，缺漏的欄位標示「未報告」。',
  fields:[{key:'topic',type:'text',label:'研究主題',ph:'例：國中生數位學習動機'},{key:'cols',type:'textarea',label:'你想比較的面向',ph:'例：樣本、方法、測量工具、主要發現、限制'},{key:'abs',type:'textarea',label:'一篇文獻的摘要（試填用）',ph:'貼上你實際取得的摘要'}],
  prompt:v=>`請協助我設計「文獻資訊抽取表」。研究主題：${v.topic}
我想比較的面向：${v.cols}
步驟一：為每個面向定義欄位名稱、填寫規則與可接受值（例如：未報告／不明確）。
步驟二：用我貼的摘要試填一次：
${v.abs}
規則：只能依摘要內文填寫，不得捏造文獻、作者、DOI、數據或引文；摘要未提及的欄位填「未報告」，並列出需要回到全文確認的欄位。結尾提醒：抽取結果須由我人工核對原文。` },
{ id:'daily-20261229-null-results', ico:'📉', title:'Writing Up Null or Negative Results（不顯著結果的誠實寫法）', cat:'acadwrite', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'協助把未達顯著的結果寫成清楚、不誇大也不過度道歉的英文段落，並標出可討論的原因。',
  fields:[{key:'q',type:'text',label:'研究問題或假設',ph:'例：Peer tutoring improves quiz scores'},{key:'res',type:'textarea',label:'結果數字（請填你的真實數據）',ph:'例：t(58)=1.12, p=.27, d=0.29, 95% CI [-0.22, 0.80]'},{key:'design',type:'textarea',label:'設計與樣本簡述',ph:'例：N=60, 8 weeks, two classes'}],
  prompt:v=>`You are an academic writing coach. Draft a concise Results and Interpretation paragraph for a null result.
Hypothesis: ${v.q}
Reported statistics (use only these): ${v.res}
Design and sample: ${v.design}
Requirements: report effect size and confidence interval neutrally; do not claim "no effect" when the data only show insufficient evidence; list 3 possible reasons (power, measurement, design) as hypotheses, not facts. Do not fabricate citations, numbers or data; if information is missing, ask me. 請另用繁體中文列出提醒：統計解讀請與指導教授或統計專家確認。` },
/* ===== daily 2026-12-30 ===== */
{ id:'daily-20261230-new-year-lesson', ico:'🎍', title:'新年第一堂課：用「去年的一件小事」破冰並連結學習', cat:'teach', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'設計開學第一堂十五分鐘的暖身活動，讓學生回顧、設定小目標，並自然銜接本學期主題。',
  fields:[{key:'grade',type:'text',label:'年級與科目',ph:'例：國小五年級社會'},{key:'topic',type:'text',label:'本學期第一單元',ph:'例：台灣的地形與產業'},{key:'size',type:'text',label:'班級人數與空間限制',ph:'例：26 人，座位固定，不方便走動'}],
  prompt:v=>`你是一位熟悉台灣教學現場的老師夥伴。請為「${v.grade}」設計一個十五分鐘的新年第一堂課暖身活動。
本學期第一單元：${v.topic}
班級條件：${v.size}
請輸出：1. 活動流程（每個步驟含分鐘數與老師說的話）。2. 一個讓學生回顧「去年學到的一件小事」並連到第一單元的引導問題。3. 學生寫下的小目標範例（要具體、可觀察，不超過兩句）。4. 給害羞學生的低壓力參與方式。不要使用需要額外購買的教具。` },
{ id:'daily-20261230-exit-ticket-ai', ico:'🎟️', title:'出口票設計：下課前三分鐘看出誰還沒懂', cat:'assessment', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'針對今天的學習目標，設計三題出口票與快速判讀方式，隔天馬上調整教學。',
  fields:[{key:'goal',type:'text',label:'今日學習目標',ph:'例：能用公式計算長方形面積'},{key:'level',type:'text',label:'年級',ph:'例：國小四年級'},{key:'time',type:'text',label:'可用時間',ph:'例：3 分鐘，紙本作答'}],
  prompt:v=>`請為「${v.level}」設計出口票（exit ticket）。
今日學習目標：${v.goal}
可用時間與形式：${v.time}
請輸出：1. 三題由易到難的題目（含標準答案）。2. 判讀表：答對幾題代表「已掌握／需提醒／需補救」。3. 針對最常見的兩種錯誤，各給一句隔天開場可用的澄清話語。4. 若只剩一分鐘，該保留哪一題並說明原因。` },
{ id:'daily-20261230-year-start-post', ico:'🧧', title:'開春第一週貼文：三天預告、一則收單（小店版）', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'替小店規劃新年開工第一週的社群貼文節奏，語氣溫暖，不製造焦慮。',
  fields:[{key:'shop',type:'text',label:'店型與主力商品',ph:'例：手作烘焙工作室，主打年節禮盒'},{key:'open',type:'text',label:'開工日與營業資訊',ph:'例：1/3 開工，週一公休，LINE 預訂'},{key:'tone',type:'text',label:'品牌語氣',ph:'例：親切、像鄰居聊天'}],
  prompt:v=>`請替「${v.shop}」寫開春第一週的社群貼文，共 4 則（預告 3 天＋收單 1 天）。
開工與營業資訊：${v.open}
品牌語氣：${v.tone}
每則請含：標題一句、內文 80～120 字、行動呼籲一句、建議貼文時段。規則：不誇大、不使用「最後機會」等製造焦慮的詞；日期與營業資訊必須與我提供的一致，缺資料請標示「待補」，不要自行編造。` },
{ id:'daily-20261230-ad-persona-3', ico:'🎯', title:'廣告文案：同一商品寫給三種不同顧客', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'同一個商品，依三種顧客處境各寫一組標題＋內文，方便拿去做廣告受眾測試。',
  fields:[{key:'product',type:'text',label:'商品與價格',ph:'例：護手霜 350 元，無香料'},{key:'p1',type:'text',label:'顧客一（處境）',ph:'例：常洗手的護理師'},{key:'p2',type:'text',label:'顧客二（處境）',ph:'例：想送禮的上班族'},{key:'p3',type:'text',label:'顧客三（處境）',ph:'例：敏感肌的學生'}],
  prompt:v=>`請為商品「${v.product}」針對三種顧客各寫一組廣告文案：
顧客一：${v.p1}
顧客二：${v.p2}
顧客三：${v.p3}
每組包含：主標題（20 字內）、內文（60 字內）、按鈕文字。每組必須切入該顧客的真實處境，而不是只換稱呼。不得捏造功效、認證或數據；涉及功效請用保守說法，缺資料請標示待補。最後請建議該用哪個指標比較三組成效。` },
{ id:'daily-20261230-ad-video-script', ico:'🎬', title:'15 秒短影音廣告腳本：黃金三秒＋分鏡＋字幕', cat:'copy', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'產出 15 秒直式短影音廣告腳本，含開頭鉤子、分鏡、旁白字幕與結尾行動呼籲。',
  fields:[{key:'product',type:'text',label:'商品與賣點',ph:'例：可機洗帆布托特包，容量大'},{key:'scene',type:'text',label:'拍攝場景與人力',ph:'例：自家工作室，一人拍攝，手機'},{key:'cta',type:'text',label:'希望觀眾做什麼',ph:'例：點連結看新年款'}],
  prompt:v=>`請寫一支 15 秒直式短影音廣告腳本。
商品與賣點：${v.product}
拍攝條件：${v.scene}
結尾行動：${v.cta}
請用表格輸出：秒數、畫面、字幕、旁白。前 3 秒必須有吸引停留的鉤子，且鉤子要與商品真實相關，不可標題騙點擊。只使用我提供的賣點，不新增未經證實的功效。最後附一個可替換的備用開頭。` },
{ id:'daily-20261230-lit-matrix', ico:'🧮', title:'文獻比較矩陣建置（中文）：讓 AI 只整理我貼的內容', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'把你已閱讀的文獻摘要貼入，產出方法、樣本、結果、限制的比較矩陣，不補充任何你沒提供的資訊。',
  fields:[{key:'rq',type:'text',label:'我的研究問題',ph:'例：數位閱讀對國小生理解力的影響'},{key:'notes',type:'textarea',label:'文獻筆記（每篇含作者、年份與重點）',ph:'例：王（2022）：n=120，準實驗，閱讀理解提升…'},{key:'cols',type:'text',label:'希望比較的欄位',ph:'例：樣本、方法、主要結果、限制'}],
  prompt:v=>`你是研究助理。請只根據我貼的文獻筆記，建立比較矩陣。
研究問題：${v.rq}
欄位：${v.cols}
文獻筆記：
${v.notes}
規則：1. 不得捏造文獻、作者、DOI、數據或引文；筆記沒有的欄位請填「未提供」，不要猜測。2. 矩陣後請列出各篇之間的一致與矛盾之處，並標明依據是哪一篇。3. 最後列出三個我還需要回原文確認的地方。提醒：矩陣僅為整理工具，引用前請回到原文核對。` },
{ id:'daily-20261230-limitations', ico:'🧱', title:'Limitations Paragraph Builder（研究限制段落撰寫）', cat:'acadwrite', type:'ai', price:0, perUse:11, models:['chatgpt','claude','gemini'],
  desc:'把研究設計上的真實限制，寫成誠實、具體、不自我貶低的英文限制段落。',
  fields:[{key:'design',type:'textarea',label:'研究設計與樣本',ph:'例：cross-sectional survey, n=210, convenience sampling, two universities in Taiwan'},{key:'weak',type:'textarea',label:'我已知的限制',ph:'例：self-report bias, no causal inference, single time point'},{key:'future',type:'text',label:'可能的後續研究方向',ph:'例：longitudinal design, multi-site sampling'}],
  prompt:v=>`You are an academic writing coach. Draft a Limitations paragraph (150-200 words) for a journal article.
Study design and sample: ${v.design}
Limitations I have identified: ${v.weak}
Possible future directions: ${v.future}
Requirements: state each limitation specifically and explain how it may affect interpretation; avoid both over-apologizing and downplaying; link each limitation to a future direction where reasonable. Use only the information above. Do not fabricate citations, numbers or methods; if information is missing, ask me. 請另用繁體中文列出三個我可能漏掉的限制類型，並提醒：最終限制內容請與指導教授或共同作者確認。` },
{ id:'daily-20261230-method-justify', ico:'⚖️', title:'研究方法選擇理由自我質疑（中文）：口試前先被問一輪', cat:'thesis', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'針對你選的研究方法，模擬口委提出的追問，幫你補強選擇理由與替代方案說明。',
  fields:[{key:'method',type:'text',label:'我選擇的研究方法',ph:'例：半結構式訪談，8 位國中導師'},{key:'why',type:'textarea',label:'我目前的選擇理由',ph:'例：想了解教師經驗與脈絡'},{key:'rq',type:'text',label:'研究問題',ph:'例：導師如何因應親師溝通壓力？'}],
  prompt:v=>`請扮演嚴謹但友善的論文口試委員，針對我的方法選擇提問。
研究問題：${v.rq}
選擇的方法：${v.method}
目前的理由：${v.why}
請輸出：1. 五個最可能被追問的問題（由淺入深）。2. 每題附「回答時應包含的要點」，但不要替我寫完整答案。3. 兩種可能被提及的替代方法，及我該如何說明為何不採用。規則：不要捏造文獻或統計數據；資訊不足時請反問我。提醒：方法與樣本設計請與指導教授確認，涉及受試者請依所屬單位倫理審查規定辦理。` },
/* ===== daily 2026-12-31 ===== */
{ id:'daily-20261231-poll-q', ico:'🗳️', title:'課堂即時投票題設計：用一題看出全班想法分布', cat:'teach', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'為即時投票工具（如 Slido、Mentimeter 或各式課堂答題工具）設計單題投票，附選項、預期分布與追問。',
  fields:[{key:'topic',type:'text',label:'本節主題',ph:'例：國二 光合作用的原料'},{key:'goal',type:'text',label:'想了解什麼',ph:'例：看學生有沒有「植物吸收土壤當食物」的迷思'},{key:'mins',type:'text',label:'可用時間（分鐘）',ph:'例：5'}],
  prompt:v=>`請扮演熟悉課堂即時回饋的教學設計師，為台灣學校課堂設計「單題投票」。
本節主題：${v.topic}
想了解的事：${v.goal}
可用時間：${v.mins} 分鐘
請輸出：1. 一題投票題（題幹簡短，四個選項，其中兩個是常見迷思，選項不要出現明顯暗示）。2. 每個選項背後代表的想法。3. 投票結果出來後，老師可以用的三種分布判讀（多數答對／各半／多數選迷思）及對應下一步。4. 兩個追問，請學生說明理由。規則：不要出太難或有爭議的題目；不要假裝知道我班學生實際答案；資訊不足請先反問我。` },
{ id:'daily-20261231-survey-invite', ico:'📮', title:'顧客問卷邀請訊息：LINE／Email 兩版（簡短、不打擾）', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'邀請顧客填寫回饋問卷，說明用途與所需時間，語氣自然、不強迫。',
  fields:[{key:'biz',type:'text',label:'店家／品牌與業別',ph:'例：台中手沖咖啡小店'},{key:'purpose',type:'text',label:'問卷用途',ph:'例：想了解 2027 年想新增哪些口味'},{key:'gift',type:'text',label:'答謝方式（沒有就寫無）',ph:'例：抽三位送濾掛咖啡一包'},{key:'mins',type:'text',label:'填寫時間',ph:'例：約 2 分鐘'}],
  prompt:v=>`請用繁體中文台灣用語，為「${v.biz}」寫顧客問卷邀請訊息。
問卷用途：${v.purpose}
答謝方式：${v.gift}
預計填寫時間：${v.mins}
請輸出：1. LINE 版（80 字內，口語親切）。2. Email 版（含主旨三個備選，內文 150 字內）。3. 問卷連結前的一句說明（誠實告知資料用途與不會外流）。規則：不要強迫或製造愧疚感；不要誇大抽獎機率；答謝若寫無就不要編造；最後附一則兩天後的溫和提醒（一句話）。` },
{ id:'daily-20261231-closure-notice', ico:'🪧', title:'營業時間異動／臨時公休公告（清楚、不讓客人白跑）', cat:'copy', type:'ai', price:0, perUse:8, models:['chatgpt','claude','gemini'],
  desc:'產出可貼在門口、Google 商家、LINE 與 IG 的異動公告，重點資訊一眼看懂。',
  fields:[{key:'biz',type:'text',label:'店名',ph:'例：小巷口早午餐'},{key:'change',type:'textarea',label:'異動內容與日期',ph:'例：1/1 元旦公休；1/2 起恢復 07:00–14:00'},{key:'alt',type:'text',label:'替代方案',ph:'例：可 LINE 預訂 1/2 取餐；外送照常'}],
  prompt:v=>`請用繁體中文台灣用語，為「${v.biz}」寫營業異動公告。
異動內容：${v.change}
替代方案：${v.alt}
請輸出四個版本：1. 門口告示（30 字內，日期放最前面）。2. Google 商家動態貼文。3. LINE 官方帳號訊息。4. IG 限時動態文字（兩行內）。規則：日期與時間必須與我提供的完全一致，不要自行推算星期；不要編造原因；語氣有禮貌但直接；資訊不足請先反問。` },
{ id:'daily-20261231-gantt-zh', ico:'📆', title:'研究時程表草稿（中文）：把計畫拆成可檢核的里程碑', cat:'research', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'依研究步驟與截止日，產出時程表、里程碑與風險緩衝，方便與指導教授討論。',
  fields:[{key:'topic',type:'text',label:'研究主題',ph:'例：國中生使用 AI 輔助寫作的自我調整學習'},{key:'steps',type:'textarea',label:'已知步驟與工具',ph:'例：文獻回顧、問卷預試、正式施測、SPSS 分析、撰寫'},{key:'deadline',type:'text',label:'起訖時間與關鍵截止日',ph:'例：2027/2 開始，2027/12 口試'},{key:'limit',type:'text',label:'限制條件',ph:'例：寒暑假才能入班、倫理審查約需 6 週'}],
  prompt:v=>`請協助我草擬研究時程表（中文）。
研究主題：${v.topic}
已知步驟與工具：${v.steps}
起訖與關鍵截止日：${v.deadline}
限制條件：${v.limit}
請輸出：1. 以月為單位的時程表（表格：階段、工作內容、產出、完成檢核標準）。2. 三到五個里程碑。3. 最容易延誤的三個環節與緩衝建議。4. 需要提早向他人確認的事項清單。規則：不要捏造審查時程或機構規定，不確定的標示「待確認」；時間不夠時請直說並提出取捨方案。提醒：時程與倫理審查安排請與指導教授及所屬單位確認。` },
{ id:'daily-20261231-extension-email', ico:'✉️', title:'Deadline Extension Request Email（延長修改期限請求信）', cat:'acadwrite', type:'ai', price:0, perUse:10, models:['chatgpt','claude','gemini'],
  desc:'向期刊編輯或研討會主辦方禮貌請求延長修改或繳交期限，英文信件，說明具體進度與新日期。',
  fields:[{key:'ctx',type:'text',label:'稿件與編輯脈絡',ph:'例：Manuscript ID 1234，revision due Jan 15，Editor Dr. Lee'},{key:'reason',type:'textarea',label:'真實原因',ph:'例：additional survey wave needs two more weeks; co-author on medical leave'},{key:'done',type:'textarea',label:'目前已完成的部分',ph:'例：Reviewer 1 and 2 comments addressed; Reviewer 3 analysis in progress'},{key:'newdate',type:'text',label:'希望的新期限',ph:'例：Jan 29'}],
  prompt:v=>`Please write a concise, polite email in English asking a journal editor for a deadline extension.
Context: ${v.ctx}
Real reason (use only what I state): ${v.reason}
Work already completed: ${v.done}
Requested new deadline: ${v.newdate}
Output: 1. Three subject line options. 2. The email body (under 150 words): thanks, specific progress, the request, a firm new date, appreciation. 3. A one-sentence shorter version for a submission system comment box. Rules: do not invent reasons, medical details or results; keep private details minimal; do not promise anything I did not state; if information is missing, ask me first. Add a note in Traditional Chinese at the end reminding me to confirm the journal's policy and my co-authors' agreement before sending.` },
/* ===== daily 2027-01-01 ===== */
{ id:'daily-20270101-resolution-class', ico:'🎯', title:'新年學習目標微調：把大目標拆成兩週可檢核的小步驟', cat:'teach', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'學生寫下「今年要進步」太空泛時，請 AI 協助老師設計引導單，把目標拆成兩週內看得到的行動。',
  fields:[{key:'grade',type:'text',label:'年級／科目',ph:'例：國二數學'},{key:'goal',type:'textarea',label:'學生常見的大目標',ph:'例：我要把數學變好、我要更專心'},{key:'mins',type:'text',label:'可用課堂分鐘數',ph:'例：10'}],
  prompt:v=>`你是熟悉台灣課堂的導師助理。請為「${v.grade}」設計一份約 ${v.mins} 分鐘可完成的「新年學習目標微調單」。
學生常見的大目標：${v.goal}
請輸出：1. 三個引導問題，幫學生把大目標縮成「兩週內能看見的一個行為」；2. 一個範例（把大目標改寫成具體、可檢核的小步驟）；3. 兩週後的自我檢核欄位（做到／部分做到／還沒，各配一句下一步）；4. 給老師的一段提醒，避免把目標變成比較或排名。
規則：語氣溫和、不貼標籤；不要替學生決定目標；資訊不足時先反問我。` },
{ id:'daily-20270101-group-reflect', ico:'🤝', title:'分組作業後的貢獻回顧：讓每位學生說出自己與組員的具體貢獻', cat:'assessment', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'分組報告結束後，設計一份不流於互相指責的回顧單，聚焦可觀察的行為。',
  fields:[{key:'task',type:'text',label:'小組任務',ph:'例：社會科專題海報'},{key:'roles',type:'text',label:'組內角色',ph:'例：組長、資料蒐集、版面、報告'},{key:'focus',type:'text',label:'希望學生反思的重點',ph:'例：溝通、準時、願意幫忙'}],
  prompt:v=>`請為以下小組任務設計一份學生用的「貢獻回顧單」。
任務：${v.task}
組內角色：${v.roles}
反思重點：${v.focus}
輸出：1. 五題以「我做了什麼、我看到組員做了什麼」為主的問題（要求舉出具體事例，不評論人格）；2. 一個「謝謝你」欄位；3. 一個「下次我會調整」欄位；4. 老師如何閱讀這份單、避免造成同儕壓力的三點建議。
規則：不要使用排名或分數比較；不得要求學生揭露隱私；若資訊不足請先問我。` },
{ id:'daily-20270101-newyear-greeting', ico:'🧧', title:'新年問候訊息：給舊客人的三種溫度（不硬銷）', cat:'copy', type:'ai', price:0, perUse:8, models:['chatgpt','claude','gemini'],
  desc:'為店家或工作室寫給舊客人的新年問候，附一句自然的開工資訊，不強迫下單。',
  fields:[{key:'biz',type:'text',label:'店家／品牌與服務',ph:'例：手作烘焙工作室'},{key:'open',type:'text',label:'開工日與預約資訊',ph:'例：1/6 開工，預約可私訊'},{key:'tone',type:'text',label:'品牌語氣',ph:'例：親切、不油'}],
  prompt:v=>`你是台灣小店的文案編輯。請為「${v.biz}」寫三則新年問候訊息，適合 LINE 或 IG 私訊給舊客人。
開工資訊：${v.open}
語氣：${v.tone}
三則分別為：A. 純感謝型（不提任何優惠）；B. 輕提開工資訊型；C. 一句回憶舊客人體驗的個人化型（留 [客人暱稱] 與 [上次購買] 供我替換）。每則 60 字內。
規則：不誇大、不使用「限時搶購」類字眼、不編造優惠或數字；資訊不足請先問我。` },
{ id:'daily-20270101-ad-first-time', ico:'🔰', title:'廣告文案：寫給第一次買的人，降低「不知道怎麼選」的猶豫', cat:'copy', type:'ai', price:0, perUse:9, models:['chatgpt','claude','gemini'],
  desc:'針對新客常見的選擇困難，產出入門款推薦與三句安心說明的廣告文案。',
  fields:[{key:'product',type:'text',label:'商品或服務',ph:'例：居家香氛蠟燭'},{key:'worry',type:'textarea',label:'新客常問的疑慮',ph:'例：不知道哪種味道適合我、怕太濃'},{key:'facts',type:'textarea',label:'可確認的事實',ph:'例：有 30ml 試用組、可換味道'}],
  prompt:v=>`請為「${v.product}」寫給「第一次購買的人」的廣告文案，共三組，每組含標題（16 字內）與內文（60 字內）。
新客疑慮：${v.worry}
只能使用以下事實：${v.facts}
每組切角不同：1. 入門推薦；2. 怎麼選的一個簡單判斷法；3. 買了不滿意怎麼辦的安心說明。
規則：不得編造功效、評價、庫存或優惠；事實不足的地方以 [待補] 標示並列出需我確認的項目。` },
{ id:'daily-20270101-lit-synth-zh', ico:'🧩', title:'文獻綜整段落草稿（中文）：只用我貼的摘要，標出每句出處', cat:'research', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'把你已閱讀的文獻摘要貼進來，請 AI 依主題整理成綜整段落，每句標註來源，找不到依據就不寫。',
  fields:[{key:'topic',type:'text',label:'綜整主題',ph:'例：大學生使用生成式 AI 的學習成效'},{key:'notes',type:'textarea',label:'你的文獻筆記（作者、年份、摘要重點）',ph:'例：王（2024）：問卷 n=312，發現…'}],
  prompt:v=>`請協助我撰寫「${v.topic}」的文獻綜整段落草稿（繁體中文、學術語氣）。
我提供的文獻筆記如下，這是你唯一可使用的資料：
${v.notes}
規則：1. 不得捏造文獻、作者、年份、DOI、數據或引文，只能使用上述筆記；2. 每一句後面標註對應的作者與年份；3. 筆記之間彼此矛盾或資訊不足時，明確標示「資料不足」並反問我，不要猜測；4. 最後列出「目前綜整仍缺少哪些證據」。
這是寫作輔助草稿，最終內容請自行核對原文，並與指導教授確認。` },
{ id:'daily-20270101-resp-letter-en', ico:'📬', title:'Point-by-Point Response Table（審查意見逐點回覆表格）', cat:'acadwrite', type:'ai', price:0, perUse:12, models:['chatgpt','claude','gemini'],
  desc:'把審查意見與你已做的修改填進表格，請 AI 整理成英文逐點回覆，不替你編造修改內容。',
  fields:[{key:'comments',type:'textarea',label:'審查意見（原文貼上）',ph:'例：Reviewer 1, Comment 2: The sample size is not justified.'},{key:'changes',type:'textarea',label:'你實際做了哪些修改（含頁碼或段落）',ph:'例：新增樣本數說明於 Methods 第 2 段'}],
  prompt:v=>`You are an academic editor. Build a point-by-point response table in English.
Reviewer comments:
${v.comments}
Changes I actually made:
${v.changes}
Output a table with columns: Comment / Our response / Location of change. Keep a courteous, concise tone. Rules: describe only changes I listed; do not invent analyses, data, citations or page numbers; if a comment has no matching change, write "[Author to address]" and ask me what I did or plan to do; do not argue defensively. After the table, add a short note in Traditional Chinese reminding me to check every response against the revised manuscript and confirm with my co-authors before submitting.` },
];
