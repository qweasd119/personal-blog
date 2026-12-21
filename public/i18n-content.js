/* 全站内容多语言译文（v4.0.0，机器翻译） */
var I18N_CONTENT = {
 "zh-CN": {
  "posts": {
   "p1": {
    "title": "用原生 CSS 做一个好看的主题切换",
    "summary": "不引入任何库，只用 CSS 变量和一点点 JavaScript，就能实现平滑的明暗主题切换。",
    "body": [
     "很多人以为主题切换要用框架，其实原生 CSS 变量就能搞定。",
     "第一步：把所有颜色定义成 :root 里的变量，比如背景色、文字色、边框色。",
     "第二步：在 html 上挂一个 data-theme 属性，再写一份 html[data-theme=dark] 的变量覆盖。",
     "第三步：切换时只改这一个属性，并把它存进 localStorage，刷新后就不会丢。",
     "最后再加一句 prefers-color-scheme，首次访问就能跟随系统。整个过程不到五十行代码。"
    ]
   },
   "p5": {
    "title": "我用 Node 写了一个零依赖的博客后端",
    "summary": "不用 Express，不装任何包，只用 Node 自带的 http 模块搭出一个能用的博客后端。",
    "body": [
     "一开始我想装 Express，后来发现自己的需求很简单：读文章、发留言、返回静态页面。",
     "Node 自带的 http、fs、path 三个模块完全够用，省掉了 node_modules 和依赖更新。",
     "静态文件要注意路径穿越问题：把请求路径 normalize 之后，必须检查它还在 public 目录里。",
     "数据直接用 JSON 文件存，写入时先写临时文件再 rename，避免写到一半断电把数据弄坏。",
     "接口按 REST 风格来：GET 列表、GET 单个、POST 新增、DELETE 删除，状态码该 201 就 201，该 404 就 404。",
     "整个后端不到 300 行，读起来清清楚楚，部署的时候复制一个文件夹就行。"
    ]
   },
   "p6": {
    "title": "Git 常用命令速查：我每天都用到的 10 个",
    "summary": "从 status 到 rebase，整理一份自己每天都会敲的 Git 命令清单。",
    "body": [
     "git status：每天敲得最多的命令，没有之一，敲一下就知道现在在哪、改了啥。",
     "git add -p：按块选择要提交的改动，避免把调试代码一起提交上去。",
     "git commit -m：提交信息写清楚「做了什么、为什么」，三个月后的自己会感谢你。",
     "git pull --rebase：拉代码时用 rebase，提交历史会是一条干净的直线。",
     "git log --oneline --graph：看提交图，排查问题的时候非常直观。",
     "git stash：临时切分支又不想提交半成品时的救星。",
     "git diff / git diff --staged：提交前必看，防止改错文件。",
     "git reset --soft HEAD~1：撤销上一次提交但保留改动，改提交信息很好用。",
     "git revert：已经推到远端的提交别用 reset，用 revert 更安全。",
     "git switch -c：新建并切换分支，比 checkout 语义更清楚。"
    ]
   },
   "p2": {
    "title": "我的 2026 年度书单",
    "summary": "今年读了 18 本书，挑出最推荐的 5 本，聊聊它们带给我的改变。",
    "body": [
     "今年给自己定的小目标是读完 15 本书，最后超额完成到了 18 本。",
     "最推荐的五本：《置身事内》《人类简史》《写作这回事》《被讨厌的勇气》《原则》。",
     "读书最大的收获不是记住多少知识，而是遇到问题时能多几个看问题的角度。",
     "明年想试试每月写一篇读书笔记，逼自己输出。"
    ]
   },
   "p7": {
    "title": "为什么我开始每天写 300 字",
    "summary": "写作不是天赋，是习惯。记录一下坚持每天写 300 字三个月之后的感受。",
    "body": [
     "三个月前我给自己定了个小规矩：每天写 300 字，写什么都行，但不能不写。",
     "一开始很痛苦，坐在桌前半天憋不出一句话，后来发现是把标准定太高了。",
     "把目标改成「写下来」而不是「写好」，压力一下就没了。",
     "写的内容五花八门：今天吃了什么、工作上的一个小问题、看到的一句话。",
     "坚持下来最大的变化是表达变顺了，写周报和发消息都更有条理。",
     "如果你也想开始，建议从 100 字起步，写完就关掉，不要回头改。"
    ]
   },
   "p3": {
    "title": "从零搭一个个人博客：踩坑记录",
    "summary": "域名、托管、构建、部署，一步步记录我搭建这个博客时遇到的问题和解决办法。",
    "body": [
     "搭博客这件事我想了三年，今年终于动手了。",
     "域名在注册商那里买，解析到托管平台，全程不到半小时。",
     "踩得最久的坑是 HTTPS 证书没生效，等了十几分钟才自动签发。",
     "另一个坑是手机端字体太小，后来加了 viewport 和响应式断点才解决。",
     "建议：先跑起来，再慢慢优化，不要一开始就纠结框架。"
    ]
   },
   "p8": {
    "title": "用手机拍照，构图比设备重要",
    "summary": "没有相机也能拍出好照片，分享几个我常用的手机摄影小技巧。",
    "body": [
     "很多人觉得照片不好看是因为手机不够好，其实九成问题出在构图上。",
     "第一个技巧：打开网格线，把主体放在三分线上，画面立刻舒服很多。",
     "第二个技巧：找前景。哪怕是一根树枝、一扇窗框，也能让照片有层次。",
     "第三个技巧：蹲下来拍，换个视角，平平无奇的地方也能拍出新鲜感。",
     "第四个技巧：等光。早晨和傍晚的光最柔和，正午的大太阳尽量避开。",
     "最后一条：多拍几张，拍完删掉九成，留下那一张就够了。"
    ]
   },
   "p9": {
    "title": "读《置身事内》的一些笔记",
    "summary": "一本讲中国地方政府与经济运转的书，读完对很多新闻有了新的理解。",
    "body": [
     "这本书最打动我的地方是，它不急着下判断，而是先把事情是怎么运转的讲清楚。",
     "书里讲土地财政、招商引资、政府投资，很多以前看不懂的新闻一下就对上了。",
     "印象最深的一句话：理解现状，才能谈改变。",
     "作者在每一章末尾都给了延伸阅读，我顺着书单又找了两本，收获很大。",
     "推荐给对经济、城市发展感兴趣的朋友，读起来不枯燥。"
    ]
   },
   "p4": {
    "title": "周末去了一趟西湖边",
    "summary": "阴天的西湖也有它的好看，记录一些随手拍和心情。",
    "body": [
     "周六早上六点就出门了，西湖边只有晨练的老人和几只鸽子。",
     "阴天没有阳光，但湖面像一块磨砂玻璃，远处山影淡淡的。",
     "拍了几十张照片，最后满意的只有三张。",
     "有时候慢下来走一走，比刷一天手机更解压。"
    ]
   },
   "p10": {
    "title": "CSS Grid 布局入门：从三栏布局说起",
    "summary": "用 Grid 重写经典三栏布局，顺便理清 grid-template-areas 的用法。",
    "body": [
     "以前写三栏布局要用 float 或者 flex 嵌套，用 Grid 只需要几行。",
     "先给容器写 display:grid，再用 grid-template-columns 定好三栏的宽度。",
     "grid-template-areas 是我最喜欢的功能：用文字画布局，一眼就能看懂。",
     "配合 gap 控制间距，不用再给子元素写 margin。",
     "响应式也简单：媒体查询里把 grid-template-areas 换成上下排列就行。",
     "浏览器支持已经很好了，新项目可以放心用。"
    ]
   },
   "p11": {
    "title": "一个人做项目，怎么安排时间",
    "summary": "没有老板催、没有同事催，一个人怎么把项目坚持做完？",
    "body": [
     "一个人做项目最大的敌人不是技术难度，是没人催。",
     "我的办法是把大目标拆成每天 30 分钟能完成的小任务，写在便签上。",
     "每天先做最难的那一件，做完就允许自己摸鱼。",
     "周末不碰代码，反而周一回来更有想法。",
     "还有一个心得：公开进度。把进度发出来，有人看着就不容易烂尾。"
    ]
   },
   "p12": {
    "title": "给博客加留言板：从设计到上线",
    "summary": "一个看起来简单的小功能，实际做起来要考虑哪些问题？",
    "body": [
     "留言板需求很简单：输入名字和内容，点发布，显示在下面。",
     "后端用 POST /api/guestbook 接收，校验非空和长度，存进 JSON 文件。",
     "前端先乐观显示还是等后端返回？我选了等返回，简单可靠。",
     "还要防 XSS：所有留言内容在渲染前都要转义，不能直接拼 innerHTML。",
     "留言板暂时没做分页，等留言多了再加。",
     "小功能也要考虑失败的情况：网络断了要给用户提示，不能静默失败。"
    ]
   }
  },
  "about": [
   "你好，我是大肥鱼，一名在杭州工作的前端工程师。喜欢把复杂的东西做简单，也喜欢在周末带着相机到处走走。",
   "这个博客用来记录我的学习笔记、项目复盘和一些生活碎片。如果内容对你有帮助，欢迎留言交流。"
  ],
  "projects": [
   [
    "个人博客系统",
    "零依赖 Node.js 后端 + 原生 HTML 前端，支持文章、归档和留言板。"
   ],
   [
    "图片压缩小工具",
    "浏览器本地压缩图片，不上传服务器，支持批量导出。"
   ],
   [
    "每日待办清单",
    "极简的待办工具，数据存在本地，打开就能用。"
   ]
  ],
  "skills": [
   "HTML / CSS",
   "JavaScript",
   "Node.js",
   "UI 设计"
  ],
  "changelog": [
   "多语言切换（20 种语言，支持 RTL）、界面重构（新导航、卡片网格、渐变首页）、首页统计标签。",
   "首页渐变横幅改版、文章彩色封面、阅读排行 TOP5、标签云、文章收藏与收藏筛选、最近阅读、正文三档字号调节、文章阅读量统计、按 / 快速搜索。",
   "全新首页（问候语、今日一句、版本徽章）、顶部滚动公告条、三套主题配色（靛蓝 / 青绿 / 暖橙）、阅读进度条、阅读时长估算、文章点赞、随机读一篇、上一篇 / 下一篇、复制文章链接、站点统计。",
   "博客上线，支持文章、搜索、标签筛选、归档、留言板、明暗主题。"
  ],
  "quotes": [
   "慢慢来，比较快。",
   "把今天过好，就是最好的计划。",
   "写下来，比想清楚更容易开始。",
   "少即是多，简单最难。",
   "读一本好书，胜过刷一天手机。",
   "先跑起来，再慢慢优化。",
   "生活不是等待暴风雨过去，而是学会在雨中跳舞。",
   "所有的坚持，最后都会变成光。"
  ],
  "greet": [
   "早上好",
   "中午好",
   "下午好",
   "晚上好",
   "夜深了"
  ],
  "tags": [
   "前端",
   "教程",
   "生活",
   "读书",
   "随笔"
  ],
  "misc": {
   "announce": "🎉 博客 v4.0.0 全新改版：多语言切换（20 种语言）· 全新界面 · 文章网格 · 阅读进度条 · 文章收藏 · 阅读排行 · 标签云",
   "hint_online": "已连接后端 · 文章和留言实时同步",
   "hint_offline": "离线模式 · 数据只保存在本机浏览器",
   "stat_tpl": "共 {n} 篇文章 · {c} 字 · 最后更新 {d}",
   "readtime_tpl": "约 {n} 分钟",
   "views_tpl": "👁 {n} 次阅读",
   "year_tpl": "{y} 年（{n} 篇）",
   "reader_meta_tpl": "{date} · {tag} · 约 {n} 分钟 · {c} 字",
   "empty_search": "没有找到相关文章，换个关键词试试～",
   "empty_recent": "还没有阅读记录～",
   "empty_rank": "暂无数据",
   "empty_tags": "还没有标签",
   "toast_guest_empty": "先写点内容再发布吧",
   "toast_guest_ok": "留言发布成功",
   "toast_guest_fail": "发布失败，请稍后再试",
   "toast_guest_local": "留言发布成功（仅本机）",
   "toast_like": "感谢点赞",
   "toast_unlike": "已取消点赞",
   "toast_fav": "已收藏",
   "toast_unfav": "已取消收藏",
   "toast_font": "字号：{n}px",
   "toast_link": "文章链接已复制",
   "toast_email": "邮箱已复制：{e}",
   "toast_email_fail": "复制失败，邮箱是：{e}",
   "toast_share": "当前浏览器不支持分享，复制地址栏链接即可",
   "contact_email": "✉️ 邮箱",
   "contact_copy_email": "📋 复制邮箱",
   "contact_share": "🔗 分享本页"
  }
 },
 "zh-TW": {
  "posts": {
   "p1": {
    "title": "用原生 CSS 做一個好看的主題切換",
    "summary": "不引入任何函式庫，只用 CSS 變數和一點點 JavaScript，就能實現平滑的明暗主題切換。",
    "body": [
     "很多人以為主題切換要用框架，其實原生 CSS 變數就能搞定。",
     "第一步：把所有顏色定義成 :root 裡的變量，例如背景色、文字色、邊框色。",
     "第二步：在 html 上掛一個 data-theme 屬性，再寫一份 html[data-theme=dark] 的變數覆蓋。",
     "第三步：切換時只改這個屬性，並把它存進 localStorage，刷新後就不會丟。",
     "最後再加一句 prefers-color-scheme，首次造訪就能跟著系統走。整個過程不到五十行程式碼。"
    ]
   },
   "p5": {
    "title": "我用 Node 寫了一個零依賴的部落格後端",
    "summary": "不用 Express，不裝任何包，只用 Node 自帶的 http 模組搭出一個能用的博客後端。",
    "body": [
     "一開始我想裝 Express，後來我發現自己的需求很簡單：讀文章、留言、回到靜態頁面。",
     "Node 自帶的 http、fs、path 三個模組完全夠用，省掉了 node_modules 和依賴更新。",
     "靜態檔案要注意路徑穿越問題：把請求路徑 normalize 之後，必須檢查它還在 public 目錄裡。",
     "資料直接用 JSON 檔案存，寫入時先寫暫存檔案再 rename，避免寫到一半斷電把資料弄壞。",
     "介面依 REST 風格來：GET 清單、GET 單一、POST 新增、DELETE 刪除，狀態碼該 201 就 201，該 404 就 404。",
     "整個後端不到 300 行，讀起來清清楚楚，部署的時候複製一個資料夾就行。"
    ]
   },
   "p6": {
    "title": "Git 常用指令速查：我每天都會用到的 10 個",
    "summary": "從 status 到 rebase，整理一份自己每天都會敲的 Git 指令清單。",
    "body": [
     "git status：每天敲得最多的指令，沒有之一，敲一下就知道現在在哪裡、改了啥。",
     "git add -p：按區塊選擇要提交的改動，避免把偵錯程式碼一起提交上去。",
     "git commit -m：提交資訊寫清楚「做了什麼、為什麼」，三個月後的自己會感謝你。",
     "git pull --rebase：拉程式碼時用 rebase，提交歷史會是一條乾淨的直線。",
     "git log --oneline --graph：看提交圖，檢查問題的時候非常直覺。",
     "git stash：臨時切分支又不想提交半成品時的救星。",
     "git diff / git diff --staged：提交前必看，防止改錯檔案。",
     "git reset --soft HEAD~1：撤銷上一次提交但保留改動，改投遞資料很好用。",
     "git revert：已經推到遠端的提交別用 reset，用 revert 比較安全。",
     "git switch -c：新建並切換分支，比 checkout 語意更清楚。"
    ]
   },
   "p2": {
    "title": "我的 2026 年度書單",
    "summary": "今年讀了 18 本書，挑出最推薦的 5 本，聊聊它們帶給我的改變。",
    "body": [
     "今年給自己訂的小目標是讀完 15 本書，最後超額完成到了 18 本。",
     "最推薦的五本：《置身事內》《人類簡史》《寫作這回事》《被討厭的勇氣》《原則》。",
     "閱讀最大的收穫不是記住多少知識，而是遇到問題時能多幾個看問題的角度。",
     "明年想試試每月寫一篇讀書筆記，逼自己輸出。"
    ]
   },
   "p7": {
    "title": "為什麼我開始每天寫 300 字",
    "summary": "寫作不是天賦，是習慣。記錄一下堅持每天寫 300 字三個月之後的感受。",
    "body": [
     "三個月前我給自己訂了個小規矩：每天寫 300 字，寫什麼都行，但不能不寫。",
     "一開始很痛苦，坐在桌前半天憋不出一句話，後來發現是把標準定得太高了。",
     "把目標改成「寫下來」而不是「寫好」，壓力一下就沒了。",
     "寫的內容五花八門：今天吃了什麼、工作上的一個小問題、看到的一句話。",
     "堅持下來最大的改變是表達變順了，寫週報和發訊息都更有條理。",
     "如果你也想開始，建議從 100 字起步，寫完就關掉，不要回頭改。"
    ]
   },
   "p3": {
    "title": "從零搭個人部落格：踩坑紀錄",
    "summary": "網域、主機、建置、部署，一步步記錄我搭建這個部落格時遇到的問題和解決方案。",
    "body": [
     "搭部落格這件事我想了三年，今年終於動手了。",
     "網域在註冊商買，解析到託管平台，全程不到半小時。",
     "踩得最久的坑是 HTTPS 憑證沒生效，等了十幾分鐘才自動簽發。",
     "另一個坑是手機端字體太小，後來加了 viewport 和響應式斷點才解決。",
     "建議：先跑起來，再慢慢優化，不要一開始就糾結框架。"
    ]
   },
   "p8": {
    "title": "用手機拍照，構圖比設備重要",
    "summary": "沒有相機也能拍出好照片，分享幾個我常用的手機攝影小技巧。",
    "body": [
     "很多人覺得照片不好看是因為手機不夠好，其實九成問題出在構圖。",
     "第一個技巧：打開網格線，把主體放在三分線上，畫面立刻舒服很多。",
     "第二個技巧：找前景。就算是一根樹枝、一扇窗框，也能讓照片有層次。",
     "第三個技巧：蹲下來拍，換個視角，平平無奇的地方也能拍出新鮮感。",
     "第四個技巧：等光。早晨和傍晚的光最柔和，正午的大太陽盡量避開。",
     "最後一條：多拍幾張，拍完刪掉九成，留下那張就夠了。"
    ]
   },
   "p9": {
    "title": "讀《置身事內》的一些筆記",
    "summary": "一本講中國地方政府與經濟運作的書，讀完對許多新聞有了新的理解。",
    "body": [
     "這本書最打動我的地方是，它不急著下判斷，而是先把事情是怎麼運作的講清楚。",
     "書裡講土地財政、招商引資、政府投資，很多以前看不懂的新聞就對上了。",
     "印象最深的一句話：理解現狀，才能談改變。",
     "作者在每一章末都給了延伸閱讀，我順著書單又找了兩本，收穫很大。",
     "推薦給對經濟、城市發展有興趣的朋友，讀起來不枯燥。"
    ]
   },
   "p4": {
    "title": "週末去了一趟西湖邊",
    "summary": "陰天的西湖也有它的好看，記錄一些隨手拍和心情。",
    "body": [
     "週六早上六點就出門了，西湖邊只有晨間運動的老人和幾隻鴿子。",
     "陰天沒有陽光，但湖面像一塊磨砂玻璃，遠處山影淡淡的。",
     "拍了幾十張照片，最後滿意的只有三張。",
     "有時候慢下來走一走，比刷一天手機更解壓。"
    ]
   },
   "p10": {
    "title": "CSS Grid 佈局入門：從三欄佈局說起",
    "summary": "用 Grid 重寫經典三欄佈局，順便來理清 grid-template-areas 的用法。",
    "body": [
     "以前寫三欄佈局要用 float 或 flex 嵌套，用 Grid 只需要幾行。",
     "先給容器寫 display:grid，再用 grid-template-columns 定好三欄的寬度。",
     "grid-template-areas 是我最喜歡的功能：用文字畫佈局，一眼就能看懂。",
     "配合 gap 控制間距，不用再寫 margin給子元素。",
     "響應式也簡單：媒體查詢裡把 grid-template-areas 換成上下排列就行。",
     "瀏覽器支援已經很好了，新項目可以放心使用。"
    ]
   },
   "p11": {
    "title": "一個人做項目，怎麼安排時間",
    "summary": "沒有老闆催、沒有同事催，一個人怎麼把專案撐做完？",
    "body": [
     "一個人做專案最大的敵人不是技術難度，是沒人催促。",
     "我的方法是把大目標拆成每天 30 分鐘能完成的小任務，寫在便條上。",
     "每天先做最難的那一件，做完就允許自己摸魚。",
     "週末不碰代碼，反而週一回來更有想法。",
     "還有一個心得：公開進度。把進度發出來，有人看著就不容易爛尾。"
    ]
   },
   "p12": {
    "title": "給部落格加留言板：從設計到上線",
    "summary": "看起來簡單的小功能，實際做起來要考慮哪些問題？",
    "body": [
     "留言板需求很簡單：輸入名字和內容，點發布，顯示在下面。",
     "後端用 POST /api/guestbook 接收，校驗非空和長度，存進 JSON 檔案。",
     "前端先樂觀顯示還是等後端回傳？我選了等待返回，簡單可靠。",
     "也要防 XSS：所有留言內容在渲染前都要轉義，不能直接拼 innerHTML。",
     "留言板暫時沒做分頁，等留言多了再加。",
     "小功能也要考慮失敗的狀況：網路斷了要給使用者提示，不能靜默失敗。"
    ]
   }
  },
  "about": [
   "你好，我是大肥魚，在杭州工作的前端工程師。喜歡把複雜的東西做簡單，也喜歡在週末帶著相機到處走走。",
   "這個部落格用來記錄我的學習筆記、專案複盤和一些生活碎片。如果內容對你有幫助，歡迎留言交流。"
  ],
  "projects": [
   [
    "個人部落格系統",
    "零依賴 Node.js 後端 + 原生 HTML 前端，支援文章、檔案和留言板。"
   ],
   [
    "圖片壓縮小工具",
    "瀏覽器本地壓縮圖片，不上傳伺服器，支援批次匯出。"
   ],
   [
    "每日待辦清單",
    "極簡的待辦工具，資料存在本地，開啟就能用。"
   ]
  ],
  "skills": [
   "HTML / CSS",
   "JavaScript",
   "Node.js",
   "UI 設計"
  ],
  "changelog": [
   "多語言切換（20 種語言，支援 RTL）、介面重構（新導航、卡片網格、漸層首頁）、首頁統計標籤。",
   "首頁漸層橫幅改版、文章彩色封面、閱讀排行 TOP5、標籤雲、文章收藏與收藏篩選、最近閱讀、正文三檔字號調整、文章閱讀量統計、按 / 快速搜尋。",
   "全新首頁（問候語、今日一句、版本徽章）、頂部滾動公告條、三套主題配色（靛藍 / 青綠 / 暖橙）、閱讀進度條、閱讀時長估算、文章點讚、隨機讀一篇、上一篇 / 下一篇、複製文章鏈接、站點統計。",
   "部落格上線，支援文章、搜尋、標籤篩選、歸檔、留言板、明暗主題。"
  ],
  "quotes": [
   "慢慢來，比較快。",
   "把今天過好，就是最好的計畫。",
   "寫下來，比想清楚更容易開始。",
   "少即是多，簡單最難。",
   "讀一本好書，勝過刷一天手機。",
   "先跑起來，再慢慢優化。",
   "生活不是等待暴風雨過去，而是學會在雨中跳舞。",
   "所有的堅持，最後都會變成光。"
  ],
  "greet": [
   "早安",
   "中午好",
   "午安",
   "晚安",
   "夜深了"
  ],
  "tags": [
   "前端",
   "教學",
   "生活",
   "讀書",
   "隨筆"
  ],
  "misc": {
   "announce": "🎉 部落格 v4.0.0 全新改版：多語言切換（20 種語言）· 全新介面 · 文章網格 · 閱讀進度條 · 文章收藏 · 閱讀排行 · 標籤雲",
   "hint_online": "已連接後端 · 文章和留言即時同步",
   "hint_offline": "離線模式 · 資料只儲存於本機瀏覽器",
   "stat_tpl": "共 {n} 篇文章 · {c} 字 · 最後更新 {d}",
   "readtime_tpl": "約 {n} 分鐘",
   "views_tpl": "👁 {n} 次閱讀",
   "year_tpl": "{y} 年（{n} 篇）",
   "reader_meta_tpl": "{date} · {tag} · 約 {n} 分鐘 · {c} 字",
   "empty_search": "沒有找到相關文章，換個關鍵字試試～",
   "empty_recent": "還沒有閱讀記錄～",
   "empty_rank": "暫無數據",
   "empty_tags": "還沒有標籤",
   "toast_guest_empty": "先寫點內容再發佈吧",
   "toast_guest_ok": "留言發布成功",
   "toast_guest_fail": "發布失敗，請稍後再試",
   "toast_guest_local": "留言發布成功（僅本機）",
   "toast_like": "感謝點讚",
   "toast_unlike": "已取消按讚",
   "toast_fav": "已收藏",
   "toast_unfav": "已取消收藏",
   "toast_font": "字號：{n}px",
   "toast_link": "文章連結已複製",
   "toast_email": "郵箱已複製：{e}",
   "toast_email_fail": "複製失敗，郵箱是：{e}",
   "toast_share": "目前瀏覽器不支援分享，複製網址列連結即可",
   "contact_email": "✉️ 信箱",
   "contact_copy_email": "📋 複製信箱",
   "contact_share": "🔗 分享本頁"
  }
 },
 "en": {
  "posts": {
   "p1": {
    "title": "Use native CSS to make a beautiful theme switch",
    "summary": "Without introducing any libraries, using only CSS variables and a little JavaScript, you can achieve smooth light and dark theme switching.",
    "body": [
     "Many people think that theme switching requires a framework, but in fact, native CSS variables can do it.",
     "Step 1: Define all colors as variables in :root, such as background color, text color, and border color.",
     "Step 2: Hang a data-theme attribute on html, and write a variable override of html[data-theme=dark].",
     "Step 3: Only change this attribute when switching and store it in localStorage so that it will not be lost after refreshing.",
     "Finally, add a prefers-color-scheme, and you can follow the system on your first visit. The whole process takes less than fifty lines of code."
    ]
   },
   "p5": {
    "title": "I wrote a zero-dependency blog backend using Node",
    "summary": "No need to use Express or install any packages, just use the http module that comes with Node to build a usable blog backend.",
    "body": [
     "At first I wanted to install Express, but later I found that my needs were very simple: read articles, send messages, and return to static pages.",
     "The three modules of http, fs, and path that come with Node are completely sufficient, eliminating the need for node_modules and dependency updates.",
     "Pay attention to the path traversal issue for static files: after normalizing the request path, you must check that it is still in the public directory.",
     "The data is stored directly in JSON files. When writing, write the temporary file first and then rename it to avoid data corruption due to a power outage in the middle of writing.",
     "The interface follows the REST style: GET list, GET single, POST to add, DELETE to delete. The status code should be 201 if it should be 201, and 404 if it should be 404.",
     "The entire backend is less than 300 lines long and can be read clearly. Just copy a folder when deploying."
    ]
   },
   "p6": {
    "title": "Quick check of commonly used Git commands: 10 I use every day",
    "summary": "From status to rebase, compile a list of Git commands that you type every day.",
    "body": [
     "git status: There is no one command that is typed the most every day. Just type it and you will know where it is now and what has been changed.",
     "git add -p: Select changes to be submitted by block to avoid submitting debugging code together.",
     "git commit -m: Write clearly \"what you did and why\" in the submission information. You will thank you three months later.",
     "git pull --rebase: Use rebase when pulling code, and the submission history will be a clean straight line.",
     "git log --oneline --graph: Look at the commit graph, which is very intuitive when troubleshooting problems.",
     "git stash: a savior when you temporarily cut a branch and don’t want to submit a half-finished product.",
     "git diff / git diff --staged: Must read before submitting to prevent wrong files from being corrected.",
     "git reset --soft HEAD~1: Undo the last commit but keep the changes. It is very useful to change the commit information.",
     "git revert: Do not use reset for commits that have been pushed to the remote end. It is safer to use revert.",
     "git switch -c: Create a new branch and switch branches, with clearer semantics than checkout."
    ]
   },
   "p2": {
    "title": "My 2026 book list",
    "summary": "I read 18 books this year. I would like to pick the 5 most recommended books and talk about the changes they brought to me.",
    "body": [
     "The small goal I set for myself this year was to read 15 books, and I exceeded the target to 18 books.",
     "The five most recommended books: \"Being Inside the Thing\", \"A Brief History of Humanity\", \"Writing\", \"The Courage to Be Disliked\", and \"Principles\".",
     "The biggest gain from reading is not how much knowledge you can remember, but how you can look at problems from more angles when you encounter them.",
     "Next year I want to try writing a reading note every month to force myself to output."
    ]
   },
   "p7": {
    "title": "Why I started writing 300 words a day",
    "summary": "Writing is not a talent, it is a habit. Record how you feel after writing 300 words a day for three months.",
    "body": [
     "Three months ago, I set a small rule for myself: write 300 words every day. You can write anything, but you can’t not write.",
     "It was very painful at first. I sat at the table for a long time and couldn't hold back a word. Later I realized that I had set the standard too high.",
     "Change the goal to \"write it down\" instead of \"write it well\", and the pressure will disappear instantly.",
     "The contents written are varied: what I ate today, a small problem at work, and a sentence I saw.",
     "The biggest change after persevering is that my expressions have become smoother, and writing weekly reports and sending messages are more organized.",
     "If you want to start, it is recommended to start with 100 words, close it when you finish writing, and do not go back and change it."
    ]
   },
   "p3": {
    "title": "Build a personal blog from scratch: records of pitfalls",
    "summary": "Domain name, hosting, construction, deployment, step by step record of the problems and solutions I encountered when building this blog.",
    "body": [
     "I have been thinking about starting a blog for three years, and I finally started it this year.",
     "The domain name is purchased from the registrar and resolved to the hosting platform, which takes less than half an hour.",
     "The longest pitfall was that the HTTPS certificate did not take effect, and it took more than ten minutes for it to be automatically issued.",
     "Another pitfall was that the font size on the mobile version was too small, which was solved later by adding viewport and responsive breakpoints.",
     "Suggestion: run it first, and then slowly optimize it. Don’t get hung up on the framework at the beginning."
    ]
   },
   "p8": {
    "title": "When taking photos with a mobile phone, composition is more important than equipment",
    "summary": "You can take good photos without a camera. Let me share some of my common mobile phone photography tips.",
    "body": [
     "Many people think that the reason why the photos are not good-looking is because their mobile phone is not good enough. In fact, 90% of the problem lies in the composition.",
     "The first tip: turn on the grid lines and place the subject on the third line. The picture will immediately become more comfortable.",
     "The second tip: find prospects. Even a branch or a window frame can give a photo a layered look.",
     "The third tip: Squat down and take photos, change the angle of view, and you can take pictures of ordinary places with a sense of freshness.",
     "The fourth tip: waiting for light. The light in the morning and evening is the softest, and avoid the midday sun as much as possible.",
     "The last one: Take a few more pictures and delete 90% of them after taking them. Just keep that one picture."
    ]
   },
   "p9": {
    "title": "Read some notes from \"Inside the Matter\"",
    "summary": "This is a book about China's local government and economic operation. After reading it, I gained a new understanding of many news items.",
    "body": [
     "What impressed me most about this book is that it does not rush to judge, but first explains clearly how things work.",
     "The book talks about land finance, investment promotion, and government investment. A lot of news that was previously incomprehensible was immediately understood.",
     "The sentence that impressed me the most: Only by understanding the current situation can we discuss changes.",
     "The author gave extended reading at the end of each chapter. I followed the book list and found two more books and gained a lot.",
     "Recommended to friends who are interested in economy and urban development, it is not a boring read."
    ]
   },
   "p4": {
    "title": "I went to the West Lake on the weekend",
    "summary": "The West Lake on a cloudy day also has its beauty, so I will record some random photos and moods.",
    "body": [
     "I went out at six o'clock on Saturday morning. There were only old people doing morning exercises and a few pigeons by the West Lake.",
     "There is no sunshine on a cloudy day, but the lake surface is like a piece of frosted glass, and the shadows of the mountains in the distance are faint.",
     "I took dozens of photos, but in the end I was satisfied with only three.",
     "Sometimes slowing down and taking a walk can relieve stress more than scrolling through your phone all day."
    ]
   },
   "p10": {
    "title": "Getting started with CSS Grid layout: starting with three-column layout",
    "summary": "Use Grid to rewrite the classic three-column layout and clarify the usage of grid-template-areas.",
    "body": [
     "In the past, when writing a three-column layout, you had to use float or flex nesting, but using Grid only requires a few lines.",
     "First write display:grid to the container, and then use grid-template-columns to set the width of the three columns.",
     "grid-template-areas is my favorite feature: draw layouts with text and understand them at a glance.",
     "Use gap to control spacing, eliminating the need to write margins for child elements.",
     "Responsiveness is also simple: just replace grid-template-areas in the media query with top and bottom arrangement.",
     "Browser support is already very good, and new projects can be used with confidence."
    ]
   },
   "p11": {
    "title": "How to arrange time when working on a project alone?",
    "summary": "Without urging from the boss or colleagues, how can one complete the project?",
    "body": [
     "The biggest enemy of a person working on a project is not the technical difficulty, but the lack of supervision.",
     "My method is to break down big goals into small tasks that can be completed in 30 minutes a day and write them on sticky notes.",
     "Do the hardest thing first every day, and then allow yourself to fish after you finish it.",
     "If you don’t touch code on the weekend, you will come back on Monday with more ideas.",
     "Another tip: make the progress public. Post the progress so that someone can watch and it will be less likely to be unfinished."
    ]
   },
   "p12": {
    "title": "Add a message board to your blog: from design to launch",
    "summary": "A seemingly simple small function, what issues should be considered in actual implementation?",
    "body": [
     "The message board requirements are very simple: enter the name and content, click publish, and it will be displayed below.",
     "The backend uses POST /api/guestbook to receive, verify non-empty and length, and store it into a JSON file.",
     "Should the front end display optimistically first or wait for the back end to return? I chose to wait for the return, it was simple and reliable.",
     "Also guard against XSS: all message content must be escaped before rendering and cannot be spelled directly as innerHTML.",
     "The message board is not paginated for the time being. We will add it when there are more messages.",
     "Small functions must also consider failure situations: when the network is disconnected, users must be prompted and cannot fail silently."
    ]
   }
  },
  "about": [
   "Hello, I am Da Feiyu, a front-end engineer working in Hangzhou. I like to make complex things simple, and I also like to walk around with my camera on weekends.",
   "This blog is used to record my study notes, project reviews and some life fragments. If the content is helpful to you, please leave a message to communicate."
  ],
  "projects": [
   [
    "Personal blog system",
    "Zero dependency Node.js backend + native HTML frontend, supports articles, archives and message boards."
   ],
   [
    "Image compression gadget",
    "The browser compresses images locally without uploading them to the server, and supports batch export."
   ],
   [
    "daily to-do list",
    "A minimalist to-do tool, the data is stored locally and can be used immediately after opening it."
   ]
  ],
  "skills": [
   "HTML/CSS",
   "JavaScript",
   "Node.js",
   "UI design"
  ],
  "changelog": [
   "Multi-language switching (20 languages, supports RTL), interface reconstruction (new navigation, card grid, gradient homepage), homepage statistics label.",
   "Home page gradient banner revision, article color cover, reading ranking TOP5, tag cloud, article collection and collection filtering, recent reading, three-level text size adjustment, article reading statistics, press / to quickly search.",
   "Brand new home page (greeting, today's sentence, version badge), scrolling announcement bar at the top, three sets of theme colors (indigo/turquoise/warm orange), reading progress bar, reading time estimate, article likes, random reading of an article, previous article/next article, copy article link, and site statistics.",
   "The blog is online and supports articles, search, tag filtering, archiving, message boards, and light and dark themes."
  ],
  "quotes": [
   "Take your time, it's faster.",
   "Living today well is the best plan.",
   "It’s easier to get started by writing it down than thinking it through.",
   "Less is more, simple is the hardest.",
   "Reading a good book is better than scrolling through your phone all day long.",
   "Run it first, then optimize it slowly.",
   "Life is not about waiting for the storm to pass, it is about learning to dance in the rain.",
   "All persistence will eventually turn into light."
  ],
  "greet": [
   "Good morning",
   "good afternoon",
   "good afternoon",
   "Good evening",
   "It's late at night"
  ],
  "tags": [
   "front end",
   "Tutorial",
   "Life",
   "read",
   "Essay"
  ],
  "misc": {
   "announce": "🎉 Blog v4.0.0 New revision: multi-language switching (20 languages) · New interface · Article grid · Reading progress bar · Article collection · Reading ranking · Tag cloud",
   "hint_online": "Backend connected · Articles and comments are synchronized in real time",
   "hint_offline": "Offline mode · Data is only saved in the local browser",
   "stat_tpl": "Total {n} articles · {c} words · Last updated {d}",
   "readtime_tpl": "About {n} minutes",
   "views_tpl": "👁 {n} times read",
   "year_tpl": "{y} years ({n} articles)",
   "reader_meta_tpl": "{date} · {tag} · About {n} minutes · {c} words",
   "empty_search": "No relevant articles found, try changing the keywords~",
   "empty_recent": "No reading record yet ~",
   "empty_rank": "No data yet",
   "empty_tags": "No tags yet",
   "toast_guest_empty": "Write some content first and then publish it",
   "toast_guest_ok": "Message posted successfully",
   "toast_guest_fail": "Publishing failed, please try again later",
   "toast_guest_local": "Message posted successfully (this machine only)",
   "toast_like": "Thanks for the like",
   "toast_unlike": "Like canceled",
   "toast_fav": "Collected",
   "toast_unfav": "Canceled favorites",
   "toast_font": "Font size: {n}px",
   "toast_link": "Article link copied",
   "toast_email": "Email has been copied: {e}",
   "toast_email_fail": "Copy failed, the email address is: {e}",
   "toast_share": "The current browser does not support sharing, just copy the link in the address bar",
   "contact_email": "✉️ Email",
   "contact_copy_email": "📋 Copy email",
   "contact_share": "🔗 Share this page"
  }
 },
 "ja": {
  "posts": {
   "p1": {
    "title": "ネイティブ CSS を使用して美しいテーマの切り替えを行う",
    "summary": "ライブラリを導入せずに、CSS 変数と少しの JavaScript だけを使用して、スムーズな明テーマと暗テーマの切り替えを実現できます。",
    "body": [
     "テーマの切り替えにはフレームワークが必要だと多くの人が考えていますが、実際にはネイティブ CSS 変数で行うことができます。",
     "ステップ 1: 背景色、テキスト色、境界線の色など、すべての色を :root の変数として定義します。",
     "ステップ 2: html に data-theme 属性を付加し、html[data-theme=dark] の変数オーバーライドを記述します。",
     "ステップ 3: この属性は切り替え時にのみ変更し、更新後に失われないように localStorage に保存します。",
     "最後に、prefers-color-scheme を追加すると、最初の訪問時にシステムに従うことができます。プロセス全体に必要なコードは 50 行未満です。"
    ]
   },
   "p5": {
    "title": "Node を使用して依存関係のないブログ バックエンドを作成しました",
    "summary": "Express を使用したり、パッケージをインストールしたりする必要はありません。Node に付属の http モジュールを使用するだけで、使用可能なブログ バックエンドを構築できます。",
    "body": [
     "最初は Express をインストールしたいと思っていましたが、後で、必要なのは記事を読み、メッセージを送信し、静的ページに戻るという非常に単純なものであることがわかりました。",
     "Node に付属する http、fs、path の 3 つのモジュールで完全に十分であるため、node_modules や依存関係の更新は必要ありません。",
     "静的ファイルのパス トラバーサルの問題に注意してください。リクエスト パスを正規化した後、それがパブリック ディレクトリにまだ存在することを確認する必要があります。",
     "データは JSON ファイルに直接保存されます。書き込み途中の停電によるデータ破損を避けるため、書き込みの際は一時ファイルに書き込んでから名前を変更してください。",
     "インターフェイスは REST スタイルに従っています: GET リスト、GET 単一、追加する場合は POST、削除する場合は DELETE。ステータス コードは 201 であるべき場合は 201、404 であるべき場合は 404 である必要があります。",
     "バックエンド全体の長さは 300 行未満で、はっきりと読むことができます。デプロイ時にフォルダーをコピーするだけです。"
    ]
   },
   "p6": {
    "title": "よく使用される Git コマンドのクイック チェック: 毎日使用する 10 個",
    "summary": "ステータスからリベースまで、毎日入力する Git コマンドのリストを作成します。",
    "body": [
     "git status: 毎日最も多く入力されるコマンドはありません。入力するだけで、現在どこにあるのか、何が変更されたのかがわかります。",
     "git add -p: デバッグ コードを一緒に送信しないように、ブロックごとに送信する変更を選択します。",
     "git commit -m: 投稿情報に「何をしたのか、なぜやったのか」を明確に書きます。 3か月後、よろしくお願いします。",
     "git pull --rebase: コードをプルするときに rebase を使用すると、送信履歴がきれいな直線になります。",
     "git log --oneline --graph: 問題のトラブルシューティングを行うときに非常に直感的なコミット グラフを確認します。",
     "git stash: ブランチを一時的に切断し、中途半端な製品を提出したくない場合の救世主。",
     "git diff / git diff --staged: 間違ったファイルが修正されるのを防ぐために、送信する前に必ずお読みください。",
     "git replace --soft HEAD~1: 最後のコミットを元に戻しますが、変更は保持します。コミット情報を変更するのに非常に便利です。",
     "git revert: リモート エンドにプッシュされたコミットにはリセットを使用しないでください。 「revert」を使用する方が安全です。",
     "git switch -c: チェックアウトよりも明確なセマンティクスで、新しいブランチを作成し、ブランチを切り替えます。"
    ]
   },
   "p2": {
    "title": "2026 年の私の書籍リスト",
    "summary": "今年は18冊の本を読みました。特におすすめの本を5冊ピックアップし、その本が私にもたらした変化についてお話したいと思います。",
    "body": [
     "今年自分に課した小さな目標は本を15冊読むことでしたが、目標を超えて18冊になりました。",
     "最も推奨される 5 冊の本: 『Being Inside the Thing』、『A Brief History of Humanity』、『Writing』、『嫌われる勇気』、『Principles』。",
     "読書から得られる最大の成果は、どれだけ多くの知識を覚えられるかということではなく、問題に直面したときに、より多くの角度から問題を見ることができるようになるということです。",
     "来年は読書ノートを毎月書いて強制的にアウトプットしてみたいと思います。"
    ]
   },
   "p7": {
    "title": "私が1日300ワードを書き始めた理由",
    "summary": "書くことは才能ではなく、習慣です。 1日300ワードを3か月間書き続けた後の気分を記録します。",
    "body": [
     "3 か月前、私は自分自身に小さなルールを設定しました。それは、毎日 300 単語を書くことです。何を書いてもいいですが、書かないことはできません。",
     "最初はとても痛かったです。私は長い間テーブルに座っていましたが、言葉を抑えることができませんでした。後で、基準を高く設定しすぎていたことに気づきました。",
     "目標を「うまく書く」ではなく「書き出す」に変更すると、プレッシャーはすぐに消えます。",
     "今日食べたもの、仕事のちょっとした悩み、見かけた文章など、書かれた内容は様々です。",
     "やり続けた一番の変化は、表現がスムーズになり、週次レポートの作成やメッセージの送信が整理整頓されるようになったということです。",
     "始める場合は、100 単語から始めて、書き終わったら閉じて、戻って変更しないことをお勧めします。"
    ]
   },
   "p3": {
    "title": "個人ブログをゼロから構築する: 落とし穴の記録",
    "summary": "ドメイン名、ホスティング、構築、展開、このブログを構築するときに遭遇した問題と解決策の段階的な記録。",
    "body": [
     "3年くらい前からブログを始めようと思っていて、今年やっと始めることができました。",
     "ドメイン名はレジストラから購入され、ホスティング プラットフォームに解決されます。これには 30 分もかかりません。",
     "最も長い落とし穴は、HTTPS 証明書が有効にならず、自動的に発行されるまでに 10 分以上かかったことでした。",
     "もう 1 つの落とし穴は、モバイル バージョンのフォント サイズが小さすぎることでしたが、これは後にビューポートとレスポンシブ ブレークポイントを追加することで解決されました。",
     "提案: 最初に実行してから、ゆっくりと最適化してください。最初からフレームワークに囚われないでください。"
    ]
   },
   "p8": {
    "title": "携帯電話で写真を撮るときは、機材よりも構図が重要",
    "summary": "カメラがなくても良い写真は撮れます。私の一般的な携帯電話写真撮影のヒントをいくつか紹介しましょう。",
    "body": [
     "写真の見栄えが良くないのは、携帯電話の性能が十分でないためだと多くの人が考えています。実際、問題の 90% は構成にあります。",
     "最初のヒント: グリッド線をオンにして、主題を 3 行目に配置します。すぐに絵が快適になります。",
     "2 番目のヒント: 見込み客を見つける。枝や窓枠でも、写真にレイヤードな外観を与えることができます。",
     "3つ目のコツ：しゃがんで写真を撮ったり、画角を変えてみたりすると、いつもの場所でも新鮮な気持ちで写真が撮れます。",
     "4つ目のヒント：光を待つこと。朝と夕方の光が最も柔らかく、昼間の太陽はできるだけ避けてください。",
     "最後の写真: さらに数枚写真を撮り、撮影後に 90% を削除します。その写真を 1 枚だけ保管してください。"
    ]
   },
   "p9": {
    "title": "「Inside the Matter」のメモをいくつか読んでください",
    "summary": "これは中国の地方政府と経済運営について書かれた本です。読んだ後、多くのニュースについて新たな理解が得られました。",
    "body": [
     "この本で私が最も感銘を受けたのは、性急に判断せず、まず物事がどのように機能するかを明確に説明していることです。",
     "この本では土地金融、投資促進、政府投資について語られています。以前は理解できなかった多くのニュースがすぐに理解できるようになりました。",
     "私が最も印象に残った一文は、「現状を理解することでのみ、変化を議論できる」というものです。",
     "著者は各章の終わりに多読を行った。本リストを追ってさらに2冊の本を見つけて、たくさんのことを得ることができました。",
     "経済や都市開発に興味のある友人に勧めますが、退屈な読書ではありません。"
    ]
   },
   "p4": {
    "title": "週末に西湖へ行ってきました",
    "summary": "曇りの日の西湖もまた美しいので、適当に写真と気分を記録してみます。",
    "body": [
     "土曜の朝6時に出かけました。西湖のほとりには朝の体操をする老人と数羽のハトしかいなかった。",
     "曇りの日は日差しはありませんが、湖面はすりガラスのようで、遠くの山の影がうっすらと見えます。",
     "何十枚も写真を撮りましたが、結局満足できたのは3枚だけでした。",
     "一日中携帯電話をスクロールするよりも、速度を落として散歩するほうがストレスを軽減できる場合があります。"
    ]
   },
   "p10": {
    "title": "CSS グリッド レイアウトの入門: 3 列レイアウトから始める",
    "summary": "グリッドを使用して、古典的な 3 列レイアウトを書き直し、グリッド テンプレート領域の使用法を明確にします。",
    "body": [
     "以前は、3 列のレイアウトを記述する場合は、float または flex ネストを使用する必要がありましたが、Grid を使用すると数行だけで済みます。",
     "まず、display:grid をコンテナーに書き込み、次に Grid-template-columns を使用して 3 つの列の幅を設定します。",
     "Grid-template-areas は私のお気に入りの機能です。テキストを含むレイアウトを描画し、一目で理解できるようになります。",
     "ギャップを使用して間隔を制御すると、子要素にマージンを書き込む必要がなくなります。",
     "応答性も簡単です。メディア クエリのグリッド テンプレート領域を上下の配置に置き換えるだけです。",
     "ブラウザのサポートはすでに非常に充実しており、新しいプロジェクトも安心して使用できます。"
    ]
   },
   "p11": {
    "title": "一人でプロジェクトに取り組む場合、時間をどのように調整すればよいでしょうか?",
    "summary": "上司や同僚から促されずに、どうやってプロジェクトを完了できるでしょうか?",
    "body": [
     "プロジェクトに取り組む人にとっての最大の敵は、技術的な難しさではなく、監督の欠如です。",
     "私の方法は、大きな目標を1日30分で完了できる小さなタスクに分割し、付箋に書き出すことです。",
     "毎日一番難しいことを最初に行い、それが終わったら釣りをしましょう。",
     "週末にコードに触れなかったとしても、月曜日に戻ってくると、さらに多くのアイデアが得られます。",
     "もう 1 つのヒント: 進捗状況を公開します。誰かが見てくれるように進捗状況を投稿すると、未完成になる可能性が低くなります。"
    ]
   },
   "p12": {
    "title": "ブログにメッセージボードを追加する: 設計から立ち上げまで",
    "summary": "一見単純な小さな関数ですが、実際の実装ではどのような点に注意すべきでしょうか?",
    "body": [
     "掲示板の要件は非常に簡単です。名前と内容を入力し、[公開] をクリックすると、下に表示されます。",
     "バックエンドは POST /api/guestbook を使用して受信し、空でないことと長さを確認し、JSON ファイルに保存します。",
     "フロントエンドが最初に楽観的に表示するべきでしょうか、それともバックエンドが戻るのを待つべきでしょうか?シンプルで確実だったので、返品を待つことにしました。",
     "XSS からも保護します。すべてのメッセージ コンテンツはレンダリング前にエスケープする必要があり、innerHTML として直接綴ることはできません。",
     "掲示板は当面ページネーションをしておりません。メッセージが増えたら追加していきます。",
     "小規模な機能では、障害状況も考慮する必要があります。ネットワークが切断された場合、ユーザーにプロンプ​​トを表示する必要があり、サイレントに障害を起こすことはできません。"
    ]
   }
  },
  "about": [
   "こんにちは、杭州で働くフロントエンドエンジニアの Da Feiyu です。私は複雑なことをシンプルにするのが好きで、週末にはカメラを持って歩き回るのも好きです。",
   "このブログは、私の学習メモ、プロジェクトのレビュー、人生の断片を記録するために使用されます。内容が役に立った場合は、メッセージを残してご連絡ください。"
  ],
  "projects": [
   [
    "個人ブログシステム",
    "依存性ゼロの Node.js バックエンド + ネイティブ HTML フロントエンドで、記事、アーカイブ、掲示板をサポートします。"
   ],
   [
    "画像圧縮ガジェット",
    "ブラウザーは画像をサーバーにアップロードせずにローカルで圧縮し、バッチ エクスポートをサポートします。"
   ],
   [
    "毎日のやることリスト",
    "ミニマルな ToDo ツールで、データはローカルに保存され、開いたらすぐに使用できます。"
   ]
  ],
  "skills": [
   "HTML/CSS",
   "JavaScript",
   "Node.js",
   "UIデザイン"
  ],
  "changelog": [
   "多言語切り替え (20 言語、RTL をサポート)、インターフェース再構築 (新しいナビゲーション、カード グリッド、グラデーション ホームページ)、ホームページ統計ラベル。",
   "トップページのグラデーションバナー修正、記事カラー表紙、閲覧ランキングTOP5、タグクラウド、記事収集・収集フィルタリング、最近読んだ記事、3段階の文字サイズ調整、記事閲覧統計、 / を押すと素早く検索できます。",
   "新しいホームページ (挨拶、今日の文、バージョン バッジ)、上部のスクロール通知バー、3 セットのテーマ カラー (インディゴ/ターコイズ/ウォーム オレンジ)、読書進行状況バー、読書時間の見積もり、記事の「いいね！」、記事のランダム読み上げ、前の記事/次の記事、記事リンクのコピー、サイト統計。",
   "このブログはオンラインであり、記事、検索、タグ フィルタリング、アーカイブ、掲示板、明るいテーマと暗いテーマをサポートしています。"
  ],
  "quotes": [
   "ゆっくり時間をかけてください。そのほうが早いです。",
   "今日を元気に生きることが最善の計画です。",
   "じっくり考えるよりも、書き留めて始めるほうが簡単です。",
   "少ないほど良い、シンプルこそが最も難しい。",
   "一日中携帯電話をスクロールするよりも、良い本を読む方が良いでしょう。",
   "最初に実行してから、ゆっくり最適化します。",
   "人生は嵐が過ぎるのを待つことではなく、雨の中で踊ることを学ぶことです。",
   "すべての粘り強さはやがて光に変わります。"
  ],
  "greet": [
   "おはよう",
   "こんにちは",
   "こんにちは",
   "こんばんは",
   "夜遅くです"
  ],
  "tags": [
   "フロントエンド",
   "チュートリアル",
   "人生",
   "読む",
   "エッセイ"
  ],
  "misc": {
   "announce": "🎉 ブログ v4.0.0 新しいリビジョン: 多言語切り替え (20 言語) · 新しいインターフェイス · 記事グリッド · 読書進行状況バー · 記事コレクション · 読書ランキング · タグクラウド",
   "hint_online": "バックエンド接続 · 記事とコメントはリアルタイムで同期されます",
   "hint_offline": "オフラインモード・データはローカルブラウザにのみ保存されます",
   "stat_tpl": "合計 {n} 記事 · {c} 単語 · 最終更新日 {d}",
   "readtime_tpl": "約{n}分",
   "views_tpl": "👁 {n} 回読みました",
   "year_tpl": "{y} 年 ({n} 個の記事)",
   "reader_meta_tpl": "{date} · {tag} · 約 {n} 分 · {c} 語",
   "empty_search": "関連する記事が見つかりませんでした。キーワードを変更してみてください~",
   "empty_recent": "読書記録はまだありません〜",
   "empty_rank": "まだデータがありません",
   "empty_tags": "まだタグがありません",
   "toast_guest_empty": "最初にコンテンツを書いてから公開する",
   "toast_guest_ok": "メッセージが正常に投稿されました",
   "toast_guest_fail": "公開に失敗しました。後でもう一度お試しください",
   "toast_guest_local": "メッセージが正常に投稿されました（本機のみ）",
   "toast_like": "いいねありがとう",
   "toast_unlike": "キャンセルされたような",
   "toast_fav": "集めた",
   "toast_unfav": "キャンセルされたお気に入り",
   "toast_font": "フォントサイズ: {n}px",
   "toast_link": "記事リンクをコピーしました",
   "toast_email": "電子メールがコピーされました: {e}",
   "toast_email_fail": "コピーに失敗しました。電子メール アドレスは {e} です",
   "toast_share": "現在のブラウザは共有をサポートしていません。アドレス バーのリンクをコピーしてください。",
   "contact_email": "✉️メール",
   "contact_copy_email": "📋 メールをコピー",
   "contact_share": "🔗 このページをシェアする"
  }
 },
 "ko": {
  "posts": {
   "p1": {
    "title": "네이티브 CSS를 사용하여 아름다운 테마 전환 만들기",
    "summary": "라이브러리를 도입하지 않고도 CSS 변수와 약간의 JavaScript만 사용하면 밝은 테마와 어두운 테마를 부드럽게 전환할 수 있습니다.",
    "body": [
     "많은 사람들은 테마 전환에 프레임워크가 필요하다고 생각하지만 실제로는 기본 CSS 변수가 이를 수행할 수 있습니다.",
     "1단계: 배경색, 텍스트 색상, 테두리 색상 등 모든 색상을 :root의 변수로 정의합니다.",
     "2단계: html에 데이터 테마 속성을 걸고 html[data-theme=dark]의 변수 재정의를 작성합니다.",
     "3단계: 이 속성은 전환할 때만 변경하고 새로 고친 후 손실되지 않도록 localStorage에 저장하세요.",
     "마지막으로 선호 색상 구성표를 추가하면 첫 방문 시 시스템을 따라갈 수 있습니다. 전체 프로세스에는 50줄 미만의 코드가 소요됩니다."
    ]
   },
   "p5": {
    "title": "Node를 사용하여 종속성이 없는 블로그 백엔드를 작성했습니다.",
    "summary": "Express를 사용하거나 패키지를 설치할 필요가 없습니다. Node와 함께 제공되는 http 모듈을 사용하여 사용 가능한 블로그 백엔드를 구축하세요.",
    "body": [
     "처음에는 Express를 설치하고 싶었지만 나중에는 기사 읽기, 메시지 보내기, 정적 페이지로 돌아가기 등의 요구 사항이 매우 간단하다는 것을 알게 되었습니다.",
     "Node와 함께 제공되는 http, fs 및 path의 세 가지 모듈이면 충분하므로 node_modules 및 종속성 업데이트가 필요하지 않습니다.",
     "정적 파일의 경로 탐색 문제에 주의하세요. 요청 경로를 정규화한 후 해당 경로가 여전히 공용 디렉터리에 있는지 확인해야 합니다.",
     "데이터는 JSON 파일에 직접 저장됩니다. 쓰기 시에는 임시 파일을 먼저 쓴 후 이름을 변경하여 쓰기 도중 정전으로 인한 데이터 손상을 방지하세요.",
     "인터페이스는 REST 스타일(GET 목록, GET 단일, 추가하려면 POST, 삭제하려면 DELETE)을 따릅니다. 상태 코드가 201이면 201, 404이면 404여야 합니다.",
     "전체 백엔드 길이는 300줄 미만이며 명확하게 읽을 수 있습니다. 배포할 때 폴더를 복사하면 됩니다."
    ]
   },
   "p6": {
    "title": "자주 사용하는 Git 명령어 빠르게 확인하기: 10 매일 사용합니다",
    "summary": "상태부터 리베이스까지 매일 입력하는 Git 명령 목록을 컴파일하세요.",
    "body": [
     "git status: 매일 가장 많이 입력되는 명령은 없습니다. 그냥 입력하면 현재 어디에 있는지, 무엇이 변경되었는지 알 수 있습니다.",
     "git add -p: 디버깅 코드를 함께 제출하지 않으려면 블록별로 제출할 변경 사항을 선택합니다.",
     "git commit -m: 제출 정보에 \"당신이 한 일과 이유\"를 명확하게 적습니다. 3개월 후에는 감사할 것입니다.",
     "git pull --rebase: 코드를 가져올 때 rebase를 사용하면 제출 기록이 깔끔하게 정리됩니다.",
     "git log --oneline --graph: 문제 해결 시 매우 직관적인 커밋 그래프를 살펴보세요.",
     "git stash: 일시적으로 분기를 자르고 반제품을 제출하고 싶지 않을 때 구세주입니다.",
     "git diff / git diff --staged: 잘못된 파일이 수정되는 것을 방지하려면 제출하기 전에 읽어야 합니다.",
     "git Reset --soft HEAD~1: 마지막 커밋을 실행 취소하고 변경 사항을 유지합니다. 커밋 정보를 변경하는 것은 매우 유용합니다.",
     "git revert: 원격 끝에 푸시된 커밋에 대해 재설정을 사용하지 마세요. 되돌리기를 사용하는 것이 더 안전합니다.",
     "git switch -c: 체크아웃보다 더 명확한 의미를 사용하여 새 분기를 만들고 분기를 전환합니다."
    ]
   },
   "p2": {
    "title": "내 2026년 도서 목록",
    "summary": "올해 18권의 책을 읽었습니다. 가장 추천받은 책 5권을 골라 그것이 나에게 가져온 변화에 대해 이야기하고 싶습니다.",
    "body": [
     "올해 내 스스로 세웠던 작은 목표는 15권 읽기였는데, 목표를 초과해 18권을 읽었다.",
     "가장 추천하는 다섯 권의 책은 『사물 안에 있기』, 『인류의 간략한 역사』, 『글쓰기』, 『미움받을 용기』, 『원칙』이다.",
     "독서를 통해 얻을 수 있는 가장 큰 이득은 얼마나 많은 지식을 기억할 수 있느냐가 아니라, 문제에 직면했을 때 어떻게 더 다양한 각도에서 문제를 바라볼 수 있는가입니다.",
     "내년에는 매달 독서노트를 써서 강제로 출력해 보고 싶습니다."
    ]
   },
   "p7": {
    "title": "내가 하루에 300단어를 쓰기 시작한 이유",
    "summary": "글쓰기는 재능이 아니라 습관이다. 3개월 동안 하루에 300단어를 쓰고 느낀 점을 기록해보세요.",
    "body": [
     "3개월 전, 저는 스스로 작은 규칙을 세웠습니다. 매일 300단어를 쓰세요. 무엇이든 쓸 수 있지만 쓰지 않을 수는 없습니다.",
     "처음에는 매우 고통스러웠습니다. 나는 오랫동안 테이블에 앉아 말을 참을 수가 없었다. 나중에 나는 내가 기준을 너무 높게 설정했다는 것을 깨달았다.",
     "'잘 쓴다'가 아닌 '적어보자'로 목표를 바꾸면 부담감이 즉시 사라진다.",
     "쓰여진 내용은 오늘 먹은 것, 직장에서의 작은 문제, 본 문장 등 다양하다.",
     "인내하고 나서 가장 큰 변화는 표정이 부드러워졌고, 주간 보고서 작성과 메시지 보내기도 좀 더 체계화됐다는 점이다.",
     "시작하고 싶다면 100단어로 시작하고, 다 쓰고 나면 닫고, 돌아가서 바꾸지 않는 것이 좋습니다."
    ]
   },
   "p3": {
    "title": "처음부터 개인 블로그 구축: 함정 기록",
    "summary": "도메인 이름, 호스팅, 구축, 배포 등 이 블로그를 구축하면서 겪은 문제와 해결 방법을 단계별로 기록합니다.",
    "body": [
     "3년 전부터 블로그를 시작할까 고민하다가 올해 드디어 시작하게 되었습니다.",
     "도메인 이름은 등록 기관에서 구입하고 호스팅 플랫폼으로 확인되는데, 이 과정은 30분도 채 걸리지 않습니다.",
     "가장 큰 함정은 HTTPS 인증서가 적용되지 않고, 자동으로 발급되기까지 10분 이상 걸린다는 점이었습니다.",
     "또 다른 함정은 모바일 버전의 글꼴 크기가 너무 작다는 것인데, 이는 나중에 뷰포트와 반응형 중단점을 추가하여 해결되었습니다.",
     "제안: 먼저 실행한 다음 천천히 최적화하세요. 처음부터 프레임워크에 매달리지 마세요."
    ]
   },
   "p8": {
    "title": "휴대폰으로 사진을 찍을 때는 장비보다 구도가 중요하다",
    "summary": "카메라 없이도 좋은 사진을 찍을 수 있습니다. 저의 일반적인 휴대폰 사진 촬영 팁을 공유하겠습니다.",
    "body": [
     "많은 사람들은 사진이 잘 나오지 않는 이유가 휴대폰 상태가 좋지 않기 때문이라고 생각합니다. 사실 문제의 90%는 구성에 있습니다.",
     "첫 번째 팁: 그리드 선을 켜고 피사체를 세 번째 선에 배치하세요. 사진이 즉시 더욱 편안해집니다.",
     "두 번째 팁: 잠재 고객을 찾으세요. 나뭇가지나 창틀도 사진에 레이어드 느낌을 줄 수 있습니다.",
     "세 번째 팁: 쪼그려 앉아 사진을 찍고, 화각을 바꿔보면 평범한 장소도 싱그럽게 찍을 수 있다.",
     "네 번째 팁: 빛을 기다리세요. 아침, 저녁의 빛은 가장 은은하고, 한낮의 태양은 최대한 피하세요.",
     "마지막: 사진을 몇 장 더 찍고 찍은 후 90%를 삭제하세요. 그 사진 한 장만 보관하세요."
    ]
   },
   "p9": {
    "title": "\"문제 내부\"의 일부 참고 사항을 읽어보세요.",
    "summary": "중국의 지방정부와 경제운영에 관한 책이다. 그것을 읽은 후 나는 많은 뉴스 항목에 대해 새로운 이해를 얻었습니다.",
    "body": [
     "이 책에서 가장 인상 깊었던 점은 성급하게 판단하지 않고 먼저 사물이 어떻게 작동하는지 명확하게 설명한다는 점이다.",
     "이 책에서는 토지금융, 투자유치, 정부투자에 대해 이야기하고 있다. 이전에는 이해할 수 없었던 많은 뉴스가 즉시 이해되었습니다.",
     "가장 인상 깊었던 문장은: 현재 상황을 이해해야만 변화를 논의할 수 있다는 것입니다.",
     "저자는 각 장의 마지막 부분에서 긴 독서를 제공했습니다. 도서 목록을 따라가다가 두 권의 책을 더 발견하고 많은 것을 얻었습니다.",
     "경제와 도시개발에 관심이 있는 친구들에게 추천하는 책으로 지루하지 않습니다."
    ]
   },
   "p4": {
    "title": "주말에 서호에 갔어요",
    "summary": "흐린 날의 서호도 그 아름다움을 갖고 있기 때문에 무작위로 사진과 분위기를 기록하겠습니다.",
    "body": [
     "나는 토요일 아침 6시에 나갔다. 서호가에는 아침 체조를 하는 노인들과 비둘기 몇 마리뿐이었다.",
     "흐린 날에는 햇빛이 없지만 호수 표면은 젖빛 유리 조각 같고 멀리있는 산의 그림자는 희미합니다.",
     "수십장의 사진을 찍었으나 결국 3장만으로 만족했습니다.",
     "때로는 속도를 늦추고 산책을 하는 것이 하루 종일 휴대폰을 스크롤하는 것보다 스트레스를 더 많이 해소할 수 있습니다."
    ]
   },
   "p10": {
    "title": "CSS 그리드 레이아웃 시작하기: 3열 레이아웃으로 시작하기",
    "summary": "그리드를 사용하여 기존의 3열 레이아웃을 다시 작성하고 그리드 템플릿 영역의 사용법을 명확히 합니다.",
    "body": [
     "이전에는 3열 레이아웃을 작성할 때 float 또는 flex 중첩을 사용해야 했지만 Grid를 사용하면 몇 줄만 있으면 됩니다.",
     "먼저 컨테이너에 display:grid를 쓴 다음, Grid-template-columns를 사용하여 세 열의 너비를 설정합니다.",
     "그리드 템플릿 영역은 제가 가장 좋아하는 기능입니다. 텍스트로 레이아웃을 그리고 한눈에 이해할 수 있습니다.",
     "간격을 사용하여 간격을 제어하면 하위 요소에 여백을 작성할 필요가 없습니다.",
     "응답성도 간단합니다. 미디어 쿼리의 그리드 템플릿 영역을 상단 및 하단 정렬로 바꾸면 됩니다.",
     "브라우저 지원은 이미 매우 훌륭하며 새 프로젝트를 안심하고 사용할 수 있습니다."
    ]
   },
   "p11": {
    "title": "혼자 프로젝트를 진행할 때 시간을 어떻게 조정하나요?",
    "summary": "상사나 동료의 재촉 없이 어떻게 프로젝트를 완수할 수 있겠습니까?",
    "body": [
     "프로젝트를 진행하는 사람의 가장 큰 적은 기술적인 어려움이 아니라 감독의 부족입니다.",
     "내 방법은 큰 목표를 하루 30분 안에 완료할 수 있는 작은 작업으로 나누어 포스트잇에 적는 것이다.",
     "매일 가장 어려운 일을 먼저 하고, 그 일을 마친 후에는 낚시를 해보세요.",
     "주말에 코드를 만지지 않으면 월요일에 더 많은 아이디어를 가지고 돌아올 것입니다.",
     "또 다른 팁: 진행 상황을 공개하세요. 누군가가 볼 수 있도록 진행 상황을 게시하면 완료되지 않을 가능성이 줄어듭니다."
    ]
   },
   "p12": {
    "title": "블로그에 메시지 보드 추가: 디자인부터 출시까지",
    "summary": "겉으로는 단순해 보이는 작은 기능, 실제 구현에서는 어떤 문제를 고려해야 할까요?",
    "body": [
     "게시판 요구 사항은 매우 간단합니다. 이름과 내용을 입력하고 게시를 클릭하면 아래에 표시됩니다.",
     "백엔드는 POST /api/guestbook을 사용하여 비어 있지 않은 항목과 길이를 수신하고 확인하고 이를 JSON 파일에 저장합니다.",
     "프런트 엔드가 먼저 낙관적으로 표시되어야 합니까, 아니면 백 엔드가 돌아올 때까지 기다려야 합니까? 나는 반품을 기다리기로 결정했는데 간단하고 안정적이었습니다.",
     "또한 XSS에 대한 보호: 모든 메시지 내용은 렌더링 전에 이스케이프되어야 하며 innerHTML로 직접 철자를 입력할 수 없습니다.",
     "게시판은 당분간 페이지를 열지 않습니다. 더 많은 메시지가 나오면 추가하겠습니다.",
     "작은 기능은 실패 상황도 고려해야 합니다. 즉, 네트워크 연결이 끊어지면 사용자에게 메시지를 표시해야 하며 자동으로 실패할 수 없습니다."
    ]
   }
  },
  "about": [
   "안녕하세요. 저는 항저우에서 근무하고 있는 프론트엔드 엔지니어 Da Feiyu입니다. 복잡한 것을 단순하게 만드는 것을 좋아하고, 주말에는 카메라를 들고 돌아다니는 것도 좋아합니다.",
   "이 블로그는 나의 학습 노트, 프로젝트 리뷰 및 일부 삶의 단편을 기록하는 데 사용됩니다. 내용이 도움이 되셨다면 메시지를 남겨서 소통해주세요."
  ],
  "projects": [
   [
    "개인 블로그 시스템",
    "종속성 없음 Node.js 백엔드 + 기본 HTML 프런트엔드, 기사, 아카이브 및 게시판을 지원합니다."
   ],
   [
    "이미지 압축 가젯",
    "브라우저는 이미지를 서버에 업로드하지 않고 로컬로 압축하고 일괄 내보내기를 지원합니다."
   ],
   [
    "매일 할 일 목록",
    "최소한의 할 일 도구인 데이터는 로컬에 저장되며 연 후 즉시 사용할 수 있습니다."
   ]
  ],
  "skills": [
   "HTML/CSS",
   "자바스크립트",
   "Node.js",
   "UI 디자인"
  ],
  "changelog": [
   "다국어 전환(20개 언어, RTL 지원), 인터페이스 재구성(새 탐색, 카드 그리드, 그라데이션 홈페이지), 홈페이지 통계 라벨.",
   "홈페이지 그라데이션 배너 수정, 기사 색상 표지, 독서 순위 TOP5, 태그 클라우드, 기사 모음 및 모음 필터링, 최근 읽기, 3단계 텍스트 크기 조정, 기사 읽기 통계, /를 눌러 빠르게 검색하세요.",
   "새로운 홈페이지(인사말, 오늘의 문장, 버전 뱃지), 상단 스크롤 알림바, 테마 색상 3종(남색/청록색/따뜻한 오렌지), 읽기 진행률 표시줄, 예상 읽기 시간, 기사 좋아요, 기사 무작위 읽기, 이전 기사/다음 기사, 기사 링크 복사, 사이트 통계.",
   "블로그는 온라인 상태이며 기사, 검색, 태그 필터링, 보관, 게시판, 밝은 테마와 어두운 테마를 지원합니다."
  ],
  "quotes": [
   "시간을 가지세요. 그게 더 빠릅니다.",
   "오늘을 잘 사는 것이 최선의 계획이다.",
   "끝까지 생각하는 것보다 적어서 시작하는 것이 더 쉽습니다.",
   "적은 것이 더 많고, 단순한 것이 가장 어렵습니다.",
   "좋은 책을 읽는 것이 하루 종일 휴대폰을 스크롤하는 것보다 낫습니다.",
   "먼저 실행한 다음 천천히 최적화하세요.",
   "인생은 폭풍이 지나가기를 기다리는 것이 아니라 빗속에서 춤추는 법을 배우는 것입니다.",
   "모든 끈기는 결국 빛으로 변할 것입니다."
  ],
  "greet": [
   "좋은 아침이에요",
   "좋은 오후에요",
   "좋은 오후에요",
   "좋은 저녁이에요",
   "늦은 밤이에요"
  ],
  "tags": [
   "프런트 엔드",
   "지도 시간",
   "삶",
   "읽다",
   "수필"
  ],
  "misc": {
   "announce": "🎉 블로그 v4.0.0 새 개정: 다국어 전환(20개 언어) · 새로운 인터페이스 · 기사 그리드 · 읽기 진행 표시줄 · 기사 모음 · 읽기 순위 · 태그 클라우드",
   "hint_online": "백엔드 연결 · 기사와 댓글이 실시간으로 동기화됩니다.",
   "hint_offline": "오프라인 모드 · 데이터는 로컬 브라우저에만 저장됩니다.",
   "stat_tpl": "총 {n}개 기사 · {c}개 단어 · 마지막 업데이트 {d}",
   "readtime_tpl": "약 {n}분",
   "views_tpl": "👁 {n}회 읽음",
   "year_tpl": "{y}년({n}개 기사)",
   "reader_meta_tpl": "{date} · {tag} · 약 {n}분 · {c} 단어",
   "empty_search": "관련 기사가 없습니다. 키워드를 바꿔보세요~",
   "empty_recent": "아직 읽은기록이 없습니다~",
   "empty_rank": "아직 데이터가 없습니다",
   "empty_tags": "아직 태그가 없습니다.",
   "toast_guest_empty": "먼저 내용을 작성한 후 게시하세요.",
   "toast_guest_ok": "메시지가 성공적으로 게시되었습니다.",
   "toast_guest_fail": "게시하지 못했습니다. 나중에 다시 시도해 주세요.",
   "toast_guest_local": "메시지가 성공적으로 게시되었습니다(이 시스템에만 해당).",
   "toast_like": "좋아요 주셔서 감사합니다",
   "toast_unlike": "취소된 좋아요",
   "toast_fav": "모은",
   "toast_unfav": "취소된 즐겨찾기",
   "toast_font": "글꼴 크기: {n}px",
   "toast_link": "기사 링크 복사됨",
   "toast_email": "이메일이 복사되었습니다: {e}",
   "toast_email_fail": "복사에 실패했습니다. 이메일 주소는 다음과 같습니다: {e}",
   "toast_share": "현재 브라우저는 공유를 지원하지 않습니다. 주소 표시줄의 링크를 복사하세요.",
   "contact_email": "✉️ 이메일",
   "contact_copy_email": "📋 이메일 복사",
   "contact_share": "🔗 이 페이지 공유"
  }
 },
 "es": {
  "posts": {
   "p1": {
    "title": "Utilice CSS nativo para crear un hermoso cambio de tema",
    "summary": "Sin introducir ninguna biblioteca, utilizando solo variables CSS y un poco de JavaScript, puede lograr un cambio fluido de temas claros y oscuros.",
    "body": [
     "Mucha gente piensa que el cambio de tema requiere un marco, pero de hecho, las variables CSS nativas pueden hacerlo.",
     "Paso 1: Defina todos los colores como variables en :root, como el color de fondo, el color del texto y el color del borde.",
     "Paso 2: cuelgue un atributo de tema de datos en html y escriba una anulación de variable de html [tema de datos = oscuro].",
     "Paso 3: cambie este atributo únicamente al cambiar y guárdelo en localStorage para que no se pierda después de la actualización.",
     "Finalmente, agregue un esquema de color preferido y podrá seguir el sistema en su primera visita. Todo el proceso requiere menos de cincuenta líneas de código."
    ]
   },
   "p5": {
    "title": "Escribí un backend de blog sin dependencia usando Node",
    "summary": "No es necesario usar Express ni instalar ningún paquete, simplemente use el módulo http que viene con Node para crear un backend de blog utilizable.",
    "body": [
     "Al principio quería instalar Express, pero luego descubrí que mis necesidades eran muy simples: leer artículos, enviar mensajes y volver a páginas estáticas.",
     "Los tres módulos http, fs y path que vienen con Node son completamente suficientes, eliminando la necesidad de node_modules y actualizaciones de dependencia.",
     "Preste atención al problema del recorrido de ruta para archivos estáticos: después de normalizar la ruta de solicitud, debe verificar que todavía esté en el directorio público.",
     "Los datos se almacenan directamente en archivos JSON. Al escribir, escriba primero el archivo temporal y luego cámbiele el nombre para evitar la corrupción de datos debido a un corte de energía en medio de la escritura.",
     "La interfaz sigue el estilo REST: OBTENER lista, OBTENER single, POST para agregar, DELETE para eliminar. El código de estado debe ser 201 si debe ser 201 y 404 si debe ser 404.",
     "Todo el backend tiene menos de 300 líneas y se puede leer con claridad. Simplemente copie una carpeta al implementar."
    ]
   },
   "p6": {
    "title": "Comprobación rápida de los comandos de Git más utilizados: 10 que uso todos los días",
    "summary": "Desde el estado hasta la rebase, compila una lista de comandos de Git que escribes todos los días.",
    "body": [
     "git status: No hay ningún comando que se escriba con más frecuencia todos los días. Simplemente escríbalo y sabrá dónde está ahora y qué se ha cambiado.",
     "git add -p: seleccione los cambios que se enviarán por bloque para evitar enviar el código de depuración juntos.",
     "git commit -m: escriba claramente \"qué hizo y por qué\" en la información de envío. Te lo agradecerás tres meses después.",
     "git pull --rebase: use rebase al extraer el código y el historial de envío será una línea recta y limpia.",
     "git log --oneline --graph: mire el gráfico de confirmación, que es muy intuitivo a la hora de solucionar problemas.",
     "git stash: un salvador cuando cortas temporalmente una rama y no quieres enviar un producto a medio terminar.",
     "git diff / git diff --staged: debe leerse antes de enviar para evitar que se corrijan archivos incorrectos.",
     "git reset --soft HEAD~1: deshace la última confirmación pero conserva los cambios. Es muy útil cambiar la información de confirmación.",
     "git revert: no utilice reset para confirmaciones que se hayan enviado al extremo remoto. Es más seguro utilizar revertir.",
     "git switch -c: crea una nueva rama y cambia de rama, con una semántica más clara que la de pago."
    ]
   },
   "p2": {
    "title": "Mi lista de libros de 2026",
    "summary": "Leí 18 libros este año. Me gustaría elegir los 5 libros más recomendados y hablar sobre los cambios que me trajeron.",
    "body": [
     "La pequeña meta que me propuse este año fue leer 15 libros y superé la meta a 18 libros.",
     "Los cinco libros más recomendados: \"Estar dentro de la cosa\", \"Breve historia de la humanidad\", \"Escribir\", \"El valor de no gustar\" y \"Principios\".",
     "El mayor beneficio de la lectura no es cuánto conocimiento puedes recordar, sino cómo puedes mirar los problemas desde más ángulos cuando los encuentras.",
     "El año que viene quiero intentar escribir una nota de lectura todos los meses para obligarme a publicar."
    ]
   },
   "p7": {
    "title": "Por qué comencé a escribir 300 palabras al día",
    "summary": "Escribir no es un talento, es un hábito. Registre cómo se siente después de escribir 300 palabras al día durante tres meses.",
    "body": [
     "Hace tres meses, me puse una pequeña regla: escribir 300 palabras todos los días. Puedes escribir cualquier cosa, pero no puedes dejar de escribir.",
     "Al principio fue muy doloroso. Me quedé sentado a la mesa durante mucho tiempo y no pude reprimir una palabra. Más tarde me di cuenta de que había puesto el listón demasiado alto.",
     "Cambie el objetivo a \"escríbalo\" en lugar de \"escríbalo bien\", y la presión desaparecerá instantáneamente.",
     "Los contenidos escritos son variados: lo que comí hoy, un pequeño problema en el trabajo y una frase que vi.",
     "El mayor cambio después de perseverar es que mis expresiones se han vuelto más fluidas y la redacción de informes semanales y el envío de mensajes están más organizados.",
     "Si desea comenzar, se recomienda comenzar con 100 palabras, cerrarlo cuando termine de escribir y no volver atrás y cambiarlo."
    ]
   },
   "p3": {
    "title": "Crea un blog personal desde cero: registros de trampas",
    "summary": "Nombre de dominio, alojamiento, construcción, implementación, registro paso a paso de los problemas y soluciones que encontré al crear este blog.",
    "body": [
     "He estado pensando en empezar un blog durante tres años y finalmente lo comencé este año.",
     "El nombre de dominio se compra al registrador y se resuelve en la plataforma de alojamiento, lo que lleva menos de media hora.",
     "El problema más largo fue que el certificado HTTPS no surtió efecto y tardó más de diez minutos en emitirse automáticamente.",
     "Otro problema fue que el tamaño de fuente en la versión móvil era demasiado pequeño, lo que se solucionó más tarde añadiendo ventanas gráficas y puntos de interrupción responsivos.",
     "Sugerencia: ejecútelo primero y luego optimícelo lentamente. No te obsesiones con el marco al principio."
    ]
   },
   "p8": {
    "title": "Al tomar fotografías con el teléfono móvil, la composición es más importante que el equipo",
    "summary": "Puedes tomar buenas fotos sin cámara. Permítanme compartir algunos de mis consejos habituales sobre fotografía con teléfonos móviles.",
    "body": [
     "Mucha gente piensa que la razón por la que las fotos no son bonitas es porque su teléfono móvil no es lo suficientemente bueno. De hecho, el 90% del problema reside en la composición.",
     "El primer consejo: active las líneas de la cuadrícula y coloque el sujeto en la tercera línea. La imagen inmediatamente se volverá más cómoda.",
     "El segundo consejo: encuentre prospectos. Incluso una rama o el marco de una ventana pueden darle a una foto una apariencia de capas.",
     "El tercer consejo: agáchese y tome fotografías, cambie el ángulo de visión y podrá tomar fotografías de lugares comunes con una sensación de frescura.",
     "El cuarto consejo: esperar la luz. La luz de la mañana y de la tarde es la más suave y evita en la medida de lo posible el sol del mediodía.",
     "El último: toma algunas fotografías más y elimina el 90% de ellas después de tomarlas. Sólo quédate con esa foto."
    ]
   },
   "p9": {
    "title": "Lea algunas notas de \"Dentro del asunto\"",
    "summary": "Este es un libro sobre el gobierno local y el funcionamiento económico de China. Después de leerlo, obtuve una nueva comprensión de muchas noticias.",
    "body": [
     "Lo que más me impresionó de este libro es que no se apresura a juzgar, sino que primero explica claramente cómo funcionan las cosas.",
     "El libro habla sobre financiación de tierras, promoción de inversiones e inversión gubernamental. Muchas noticias que antes eran incomprensibles se entendieron de inmediato.",
     "La frase que más me impresionó: Sólo entendiendo la situación actual podemos discutir los cambios.",
     "El autor ofreció una lectura ampliada al final de cada capítulo. Seguí la lista de libros, encontré dos libros más y gané mucho.",
     "Recomendado a amigos interesados ​​en la economía y el desarrollo urbano, no es una lectura aburrida."
    ]
   },
   "p4": {
    "title": "Fui al West Lake el fin de semana.",
    "summary": "El Lago del Oeste en un día nublado también tiene su belleza, así que registraré algunas fotos y estados de ánimo al azar.",
    "body": [
     "Salí a las seis de la mañana del sábado. Sólo había ancianos haciendo ejercicios matutinos y algunas palomas junto al Lago del Oeste.",
     "No hay sol en un día nublado, pero la superficie del lago es como un trozo de vidrio esmerilado y las sombras de las montañas a lo lejos son tenues.",
     "Tomé decenas de fotos, pero al final quedé satisfecho con sólo tres.",
     "A veces, reducir el ritmo y salir a caminar puede aliviar el estrés más que estar hojeando el teléfono todo el día."
    ]
   },
   "p10": {
    "title": "Comenzando con el diseño CSS Grid: comenzando con el diseño de tres columnas",
    "summary": "Utilice Grid para reescribir el diseño clásico de tres columnas y aclarar el uso de áreas de plantilla de cuadrícula.",
    "body": [
     "En el pasado, al escribir un diseño de tres columnas, tenía que usar anidamiento flotante o flexible, pero usar Grid solo requiere unas pocas líneas.",
     "Primero escriba display:grid en el contenedor y luego use grid-template-columns para establecer el ancho de las tres columnas.",
     "grid-template-areas es mi característica favorita: dibuja diseños con texto y entiéndelos de un vistazo.",
     "Utilice espacios para controlar el espaciado, eliminando la necesidad de escribir márgenes para elementos secundarios.",
     "La capacidad de respuesta también es simple: simplemente reemplace las áreas de plantilla de cuadrícula en la consulta de medios con la disposición superior e inferior.",
     "La compatibilidad con el navegador ya es muy buena y se pueden utilizar nuevos proyectos con confianza."
    ]
   },
   "p11": {
    "title": "¿Cómo organizar el tiempo cuando se trabaja solo en un proyecto?",
    "summary": "Sin que el jefe o los colegas lo presionen, ¿cómo se puede completar el proyecto?",
    "body": [
     "El mayor enemigo de una persona que trabaja en un proyecto no es la dificultad técnica, sino la falta de supervisión.",
     "Mi método consiste en dividir los grandes objetivos en pequeñas tareas que se puedan completar en 30 minutos al día y escribirlas en notas adhesivas.",
     "Haga lo más difícil primero todos los días y luego permítase pescar cuando lo termine.",
     "Si no tocas el código el fin de semana, volverás el lunes con más ideas.",
     "Otro consejo: haz público el progreso. Publique el progreso para que alguien pueda verlo y será menos probable que quede sin terminar."
    ]
   },
   "p12": {
    "title": "Añade un tablero de mensajes a tu blog: desde el diseño hasta el lanzamiento",
    "summary": "Una pequeña función aparentemente simple, ¿qué problemas se deben considerar en la implementación real?",
    "body": [
     "Los requisitos del tablero de mensajes son muy simples: ingrese el nombre y el contenido, haga clic en publicar y se mostrará a continuación.",
     "El backend utiliza POST /api/guestbook para recibirlo, verificar que no esté vacío y su longitud, y almacenarlo en un archivo JSON.",
     "¿El front-end debería mostrarse optimista primero o esperar a que regrese el back-end? Elegí esperar la devolución, fue simple y confiable.",
     "También protéjase contra XSS: todo el contenido del mensaje debe tener un formato de escape antes de renderizarse y no puede escribirse directamente como internalHTML.",
     "El foro de mensajes no está paginado por el momento. Lo agregaremos cuando haya más mensajes.",
     "Las funciones pequeñas también deben considerar situaciones de falla: cuando la red se desconecta, se debe avisar a los usuarios y no pueden fallar silenciosamente."
    ]
   }
  },
  "about": [
   "Hola, soy Da Feiyu, un ingeniero de front-end que trabaja en Hangzhou. Me gusta simplificar las cosas complejas y también me gusta pasear con mi cámara los fines de semana.",
   "Este blog se utiliza para registrar mis notas de estudio, revisiones de proyectos y algunos fragmentos de vida. Si el contenido le resulta útil, deje un mensaje para comunicarse."
  ],
  "projects": [
   [
    "sistema de blogs personales",
    "Backend de Node.js con dependencia cero + frontend HTML nativo, admite artículos, archivos y foros de mensajes."
   ],
   [
    "Dispositivo de compresión de imágenes",
    "El navegador comprime imágenes localmente sin cargarlas en el servidor y admite la exportación por lotes."
   ],
   [
    "lista de tareas diarias",
    "Una herramienta de tareas minimalista, los datos se almacenan localmente y se pueden utilizar inmediatamente después de abrirlos."
   ]
  ],
  "skills": [
   "HTML/CSS",
   "javascript",
   "Nodo.js",
   "diseño de interfaz de usuario"
  ],
  "changelog": [
   "Cambio de varios idiomas (20 idiomas, admite RTL), reconstrucción de interfaz (nueva navegación, cuadrícula de tarjetas, página de inicio degradado), etiqueta de estadísticas de la página de inicio.",
   "Revisión del banner degradado de la página de inicio, portada del color del artículo, clasificación de lectura TOP5, nube de etiquetas, colección de artículos y filtrado de colecciones, lectura reciente, ajuste del tamaño del texto de tres niveles, estadísticas de lectura de artículos, presione / para buscar rápidamente.",
   "Nueva página de inicio (saludo, frase de hoy, insignia de versión), barra de anuncios desplazable en la parte superior, tres conjuntos de colores de tema (índigo/turquesa/naranja cálido), barra de progreso de lectura, estimación del tiempo de lectura, me gusta de artículos, lectura aleatoria de un artículo, artículo anterior/siguiente, copiar enlace de artículo y estadísticas del sitio.",
   "El blog está en línea y admite artículos, búsqueda, filtrado de etiquetas, archivo, foros de mensajes y temas claros y oscuros."
  ],
  "quotes": [
   "Tómate tu tiempo, es más rápido.",
   "Vivir bien hoy es el mejor plan.",
   "Es más fácil empezar escribiéndolo que pensándolo bien.",
   "Menos es más, lo simple es lo más difícil.",
   "Leer un buen libro es mejor que hojear el teléfono todo el día.",
   "Ejecútelo primero y luego optimícelo lentamente.",
   "La vida no se trata de esperar a que pase la tormenta, se trata de aprender a bailar bajo la lluvia.",
   "Toda perseverancia eventualmente se convertirá en luz."
  ],
  "greet": [
   "Buen día",
   "buenas tardes",
   "buenas tardes",
   "Buenas noches",
   "es tarde en la noche"
  ],
  "tags": [
   "Interfaz",
   "Tutorial",
   "Vida",
   "leer",
   "Ensayo"
  ],
  "misc": {
   "announce": "🎉 Blog v4.0.0 Nueva revisión: cambio de varios idiomas (20 idiomas) · Nueva interfaz · Cuadrícula de artículos · Barra de progreso de lectura · Colección de artículos · Clasificación de lectura · Nube de etiquetas",
   "hint_online": "Backend conectado · Los artículos y comentarios se sincronizan en tiempo real",
   "hint_offline": "Modo sin conexión · Los datos solo se guardan en el navegador local",
   "stat_tpl": "Total {n} artículos · {c} palabras · Última actualización {d}",
   "readtime_tpl": "Aproximadamente {n} minutos",
   "views_tpl": "👁 {n} veces leídas",
   "year_tpl": "{y} años ({n} artículos)",
   "reader_meta_tpl": "{date} · {tag} · Aproximadamente {n} minutos · {c} palabras",
   "empty_search": "No se encontraron artículos relevantes, intente cambiar las palabras clave ~",
   "empty_recent": "Aún no hay registro de lectura ~",
   "empty_rank": "Aún no hay datos",
   "empty_tags": "Aún no hay etiquetas",
   "toast_guest_empty": "Escribe algún contenido primero y luego publícalo.",
   "toast_guest_ok": "Mensaje publicado exitosamente",
   "toast_guest_fail": "Error al publicar, inténtelo de nuevo más tarde",
   "toast_guest_local": "Mensaje publicado correctamente (solo en esta máquina)",
   "toast_like": "gracias por el me gusta",
   "toast_unlike": "Como cancelado",
   "toast_fav": "Coleccionado",
   "toast_unfav": "Favoritos cancelados",
   "toast_font": "Tamaño de fuente: {n}px",
   "toast_link": "Enlace del artículo copiado",
   "toast_email": "El correo electrónico ha sido copiado: {e}",
   "toast_email_fail": "Copia fallida, la dirección de correo electrónico es: {e}",
   "toast_share": "El navegador actual no admite compartir, simplemente copie el enlace en la barra de direcciones",
   "contact_email": "✉️ Correo electrónico",
   "contact_copy_email": "📋 Copiar correo electrónico",
   "contact_share": "🔗 Comparte esta página"
  }
 },
 "fr": {
  "posts": {
   "p1": {
    "title": "Utilisez du CSS natif pour créer un magnifique changement de thème",
    "summary": "Sans introduire de bibliothèques, en utilisant uniquement des variables CSS et un peu de JavaScript, vous pouvez obtenir un changement fluide de thème clair et sombre.",
    "body": [
     "Beaucoup de gens pensent que le changement de thème nécessite un framework, mais en fait, les variables CSS natives peuvent le faire.",
     "Étape 1 : définissez toutes les couleurs en tant que variables dans :root, telles que la couleur d'arrière-plan, la couleur du texte et la couleur de la bordure.",
     "Étape 2 : Accrochez un attribut data-theme sur HTML et écrivez un remplacement de variable de html[data-theme=dark].",
     "Étape 3 : modifiez cet attribut uniquement lors du changement et stockez-le dans localStorage afin qu'il ne soit pas perdu après l'actualisation.",
     "Enfin, ajoutez une palette de couleurs préférées et vous pourrez suivre le système lors de votre première visite. L'ensemble du processus prend moins de cinquante lignes de code."
    ]
   },
   "p5": {
    "title": "J'ai écrit un backend de blog sans dépendance en utilisant Node",
    "summary": "Pas besoin d'utiliser Express ou d'installer des packages, utilisez simplement le module http fourni avec Node pour créer un backend de blog utilisable.",
    "body": [
     "Au début, je voulais installer Express, mais plus tard j'ai découvert que mes besoins étaient très simples : lire des articles, envoyer des messages et revenir aux pages statiques.",
     "Les trois modules http, fs et path fournis avec Node sont tout à fait suffisants, éliminant le besoin de node_modules et de mises à jour de dépendances.",
     "Faites attention au problème de parcours de chemin pour les fichiers statiques : après avoir normalisé le chemin de la requête, vous devez vérifier qu'il est toujours dans le répertoire public.",
     "Les données sont stockées directement dans des fichiers JSON. Lors de l'écriture, écrivez d'abord le fichier temporaire, puis renommez-le pour éviter toute corruption des données due à une panne de courant en cours d'écriture.",
     "L'interface suit le style REST : GET list, GET single, POST pour ajouter, DELETE pour supprimer. Le code d'état doit être 201 s'il doit être 201, et 404 s'il doit être 404.",
     "L’ensemble du backend fait moins de 300 lignes et peut être lu clairement. Copiez simplement un dossier lors du déploiement."
    ]
   },
   "p6": {
    "title": "Vérification rapide des commandes Git couramment utilisées : 10 que j'utilise tous les jours",
    "summary": "Du statut au rebase, compilez une liste des commandes Git que vous tapez chaque jour.",
    "body": [
     "git status : aucune commande n'est la plus tapée chaque jour. Tapez-le simplement et vous saurez où il se trouve maintenant et ce qui a été modifié.",
     "git add -p : sélectionnez les modifications à soumettre par bloc pour éviter de soumettre le code de débogage ensemble.",
     "git commit -m : écrivez clairement « ce que vous avez fait et pourquoi » dans les informations de soumission. Vous vous remercierez trois mois plus tard.",
     "git pull --rebase : utilisez rebase lors de l'extraction du code, et l'historique de soumission sera une ligne droite et claire.",
     "git log --oneline --graph : regardez le graphique de validation, qui est très intuitif lors du dépannage des problèmes.",
     "git stash : un sauveur lorsque vous coupez temporairement une branche et que vous ne souhaitez pas soumettre un produit à moitié fini.",
     "git diff / git diff --staged : doit être lu avant de soumettre pour éviter que les mauvais fichiers ne soient corrigés.",
     "git reset --soft HEAD~1 : annulez le dernier commit mais conservez les modifications. Il est très utile de modifier les informations de validation.",
     "git revert : n'utilisez pas de réinitialisation pour les validations qui ont été poussées vers l'extrémité distante. Il est plus sûr d'utiliser Revert.",
     "git switch -c : créez une nouvelle branche et changez de branche, avec une sémantique plus claire que le paiement."
    ]
   },
   "p2": {
    "title": "Ma liste de livres 2026",
    "summary": "J'ai lu 18 livres cette année. J'aimerais sélectionner les 5 livres les plus recommandés et parler des changements qu'ils m'ont apportés.",
    "body": [
     "Le petit objectif que je m’étais fixé cette année était de lire 15 livres, et j’ai dépassé l’objectif de 18 livres.",
     "Les cinq livres les plus recommandés : \"Être à l'intérieur de la chose\", \"Une brève histoire de l'humanité\", \"L'écriture\", \"Le courage d'être détesté\" et \"Principes\".",
     "Le plus grand gain de la lecture n’est pas la quantité de connaissances dont vous pouvez vous souvenir, mais la façon dont vous pouvez aborder les problèmes sous plus d’angles lorsque vous les rencontrez.",
     "L’année prochaine, je veux essayer d’écrire une note de lecture chaque mois pour me forcer à produire."
    ]
   },
   "p7": {
    "title": "Pourquoi j'ai commencé à écrire 300 mots par jour",
    "summary": "Écrire n'est pas un talent, c'est une habitude. Enregistrez ce que vous ressentez après avoir écrit 300 mots par jour pendant trois mois.",
    "body": [
     "Il y a trois mois, je me suis fixé une petite règle : écrire 300 mots chaque jour. Vous pouvez tout écrire, mais vous ne pouvez pas ne pas écrire.",
     "C'était très douloureux au début. Je suis resté longtemps assis à table et je n'ai pas pu retenir un mot. Plus tard, j’ai réalisé que j’avais placé la barre trop haut.",
     "Changez l'objectif en « écrivez-le » au lieu de « bien écrivez-le », et la pression disparaîtra instantanément.",
     "Les contenus écrits sont variés : ce que j'ai mangé aujourd'hui, un petit problème au travail, et une phrase que j'ai vue.",
     "Le plus grand changement après avoir persévéré est que mes expressions sont devenues plus fluides et que la rédaction de rapports hebdomadaires et l'envoi de messages sont plus organisés.",
     "Si vous souhaitez commencer, il est recommandé de commencer par 100 mots, de le fermer lorsque vous avez fini d'écrire et de ne pas revenir en arrière et le modifier."
    ]
   },
   "p3": {
    "title": "Créer un blog personnel à partir de zéro : enregistrements des pièges",
    "summary": "Nom de domaine, hébergement, construction, déploiement, enregistrement étape par étape des problèmes et solutions que j'ai rencontrés lors de la construction de ce blog.",
    "body": [
     "Cela fait trois ans que je réfléchis à créer un blog et je l'ai finalement lancé cette année.",
     "Le nom de domaine est acheté auprès du registraire et résolu sur la plateforme d'hébergement, ce qui prend moins d'une demi-heure.",
     "L’écueil le plus long était que le certificat HTTPS ne prenait pas effet et qu’il fallait plus de dix minutes pour qu’il soit automatiquement émis.",
     "Un autre écueil était que la taille de la police sur la version mobile était trop petite, ce qui a été résolu plus tard en ajoutant une fenêtre d'affichage et des points d'arrêt réactifs.",
     "Suggestion : exécutez-le d’abord, puis optimisez-le lentement. Ne vous attardez pas sur le framework au début."
    ]
   },
   "p8": {
    "title": "Lorsque l’on prend des photos avec un téléphone portable, la composition est plus importante que l’équipement",
    "summary": "Vous pouvez prendre de bonnes photos sans appareil photo. Permettez-moi de partager certains de mes conseils courants en matière de photographie sur téléphone portable.",
    "body": [
     "Beaucoup de gens pensent que la raison pour laquelle les photos ne sont pas belles est que leur téléphone portable n'est pas assez performant. En fait, 90 % du problème réside dans la composition.",
     "Le premier conseil : activez les lignes de la grille et placez le sujet sur la troisième ligne. L'image deviendra immédiatement plus confortable.",
     "Le deuxième conseil : trouvez des prospects. Même une branche ou un cadre de fenêtre peut donner à une photo un aspect superposé.",
     "Le troisième conseil : accroupissez-vous et prenez des photos, changez l'angle de vue et vous pourrez prendre des photos de lieux ordinaires avec une sensation de fraîcheur.",
     "Le quatrième conseil : attendre la lumière. La lumière du matin et du soir est la plus douce et évitez autant que possible le soleil de midi.",
     "La dernière : prenez quelques photos supplémentaires et supprimez-en 90 % après les avoir prises. Gardez juste cette photo."
    ]
   },
   "p9": {
    "title": "Lisez quelques notes de \"Inside the Matter\"",
    "summary": "Il s'agit d'un livre sur le gouvernement local et le fonctionnement économique de la Chine. Après l'avoir lu, j'ai acquis une nouvelle compréhension de nombreuses actualités.",
    "body": [
     "Ce qui m'a le plus impressionné dans ce livre, c'est qu'il ne se précipite pas pour juger, mais qu'il explique d'abord clairement comment les choses fonctionnent.",
     "Le livre parle du financement foncier, de la promotion des investissements et des investissements gouvernementaux. De nombreuses nouvelles auparavant incompréhensibles ont été immédiatement comprises.",
     "La phrase qui m'a le plus impressionné : Ce n'est qu'en comprenant la situation actuelle que nous pourrons discuter des changements.",
     "L'auteur a donné une lecture approfondie à la fin de chaque chapitre. J'ai suivi la liste de livres et j'ai trouvé deux autres livres et j'ai beaucoup gagné.",
     "Recommandé aux amis qui s’intéressent à l’économie et au développement urbain, ce n’est pas une lecture ennuyeuse."
    ]
   },
   "p4": {
    "title": "Je suis allé au West Lake le week-end",
    "summary": "Le lac de l'Ouest par temps nuageux a aussi sa beauté, je vais donc enregistrer quelques photos et ambiances aléatoires.",
    "body": [
     "Je suis sorti à six heures samedi matin. Il n'y avait que des personnes âgées qui faisaient leurs exercices matinaux et quelques pigeons au bord du lac de l'Ouest.",
     "Il n'y a pas de soleil par temps nuageux, mais la surface du lac est comme un morceau de verre dépoli et les ombres des montagnes au loin sont pâles.",
     "J'ai pris des dizaines de photos, mais au final je me suis contenté de seulement trois.",
     "Parfois, ralentir et faire une promenade peut soulager davantage le stress que de faire défiler votre téléphone toute la journée."
    ]
   },
   "p10": {
    "title": "Premiers pas avec la mise en page CSS Grid : commencer par la mise en page à trois colonnes",
    "summary": "Utilisez Grid pour réécrire la disposition classique à trois colonnes et clarifier l'utilisation des zones de modèle de grille.",
    "body": [
     "Dans le passé, lors de l'écriture d'une mise en page à trois colonnes, vous deviez utiliser l'imbrication flottante ou flexible, mais l'utilisation de Grid ne nécessite que quelques lignes.",
     "Écrivez d’abord display:grid dans le conteneur, puis utilisez grid-template-columns pour définir la largeur des trois colonnes.",
     "grid-template-areas est ma fonctionnalité préférée : dessinez des mises en page avec du texte et comprenez-les en un coup d'œil.",
     "Utilisez l'espace pour contrôler l'espacement, éliminant ainsi le besoin d'écrire des marges pour les éléments enfants.",
     "La réactivité est également simple : remplacez simplement les zones de modèle de grille dans la requête multimédia par une disposition en haut et en bas.",
     "La prise en charge du navigateur est déjà très bonne et les nouveaux projets peuvent être utilisés en toute confiance."
    ]
   },
   "p11": {
    "title": "Comment organiser son temps lorsqu’on travaille seul sur un projet ?",
    "summary": "Sans la pression du patron ou des collègues, comment mener à bien le projet ?",
    "body": [
     "Le plus grand ennemi d’une personne travaillant sur un projet n’est pas la difficulté technique, mais le manque d’encadrement.",
     "Ma méthode consiste à décomposer les grands objectifs en petites tâches qui peuvent être accomplies en 30 minutes par jour et à les écrire sur des notes autocollantes.",
     "Faites d’abord la chose la plus difficile chaque jour, puis autorisez-vous à pêcher une fois que vous l’avez terminé.",
     "Si vous ne touchez pas au code le week-end, vous reviendrez lundi avec plus d'idées.",
     "Autre conseil : rendez publics les progrès. Publiez la progression afin que quelqu'un puisse la regarder et elle sera moins susceptible d'être inachevée."
    ]
   },
   "p12": {
    "title": "Ajoutez un forum de discussion à votre blog : de la conception au lancement",
    "summary": "Une petite fonction apparemment simple, quels problèmes doivent être pris en compte lors de la mise en œuvre réelle ?",
    "body": [
     "Les exigences du forum sont très simples : entrez le nom et le contenu, cliquez sur publier, et il sera affiché ci-dessous.",
     "Le backend utilise POST /api/guestbook pour recevoir, vérifier qu'il n'est pas vide et sa longueur, et le stocker dans un fichier JSON.",
     "Le front-end doit-il d'abord s'afficher de manière optimiste ou attendre le retour du back-end ? J'ai choisi d'attendre le retour, c'était simple et fiable.",
     "Protégez-vous également du XSS : tout le contenu du message doit être échappé avant le rendu et ne peut pas être orthographié directement en innerHTML.",
     "Le forum n'est pas paginé pour le moment. Nous l'ajouterons lorsqu'il y aura plus de messages.",
     "Les petites fonctions doivent également prendre en compte les situations de panne : lorsque le réseau est déconnecté, les utilisateurs doivent être avertis et ne peuvent pas échouer en silence."
    ]
   }
  },
  "about": [
   "Bonjour, je suis Da Feiyu, un ingénieur front-end travaillant à Hangzhou. J'aime simplifier les choses complexes et j'aime aussi me promener avec mon appareil photo le week-end.",
   "Ce blog est utilisé pour enregistrer mes notes d'étude, mes revues de projets et quelques fragments de vie. Si le contenu vous est utile, veuillez laisser un message pour communiquer."
  ],
  "projects": [
   [
    "Système de blog personnel",
    "Backend Node.js sans dépendance + frontend HTML natif, prend en charge les articles, les archives et les forums de discussion."
   ],
   [
    "Gadget de compression d'images",
    "Le navigateur compresse les images localement sans les télécharger sur le serveur et prend en charge l'exportation par lots."
   ],
   [
    "liste de choses à faire quotidiennement",
    "Outil de tâche minimaliste, les données sont stockées localement et peuvent être utilisées immédiatement après leur ouverture."
   ]
  ],
  "skills": [
   "HTML/CSS",
   "Javascript",
   "Noeud.js",
   "Conception de l'interface utilisateur"
  ],
  "changelog": [
   "Commutation multilingue (20 langues, prend en charge RTL), reconstruction de l'interface (nouvelle navigation, grille de cartes, page d'accueil dégradée), étiquette de statistiques de la page d'accueil.",
   "Révision de la bannière dégradée de la page d'accueil, couverture des couleurs de l'article, classement des lectures TOP5, nuage de tags, collection d'articles et filtrage des collections, lectures récentes, ajustement de la taille du texte à trois niveaux, statistiques de lecture des articles, appuyez sur / pour effectuer une recherche rapide.",
   "Toute nouvelle page d'accueil (salutation, phrase du jour, badge de version), barre d'annonce défilante en haut, trois jeux de couleurs de thème (indigo/turquoise/orange chaud), barre de progression de lecture, estimation du temps de lecture, j'aime l'article, lecture aléatoire d'un article, article précédent/article suivant, lien de copie de l'article et statistiques du site.",
   "Le blog est en ligne et prend en charge les articles, la recherche, le filtrage des balises, l'archivage, les forums de discussion et les thèmes clairs et sombres."
  ],
  "quotes": [
   "Prenez votre temps, c'est plus rapide.",
   "Bien vivre aujourd’hui est le meilleur plan.",
   "Il est plus facile de commencer par l’écrire que d’y réfléchir.",
   "Moins c'est plus, simple est le plus difficile.",
   "Il est préférable de lire un bon livre plutôt que de parcourir votre téléphone toute la journée.",
   "Exécutez-le d’abord, puis optimisez-le lentement.",
   "La vie, ce n’est pas attendre que la tempête passe, c’est apprendre à danser sous la pluie.",
   "Toute persévérance finira par se transformer en lumière."
  ],
  "greet": [
   "Bonjour",
   "bon après-midi",
   "bon après-midi",
   "Bonne soirée",
   "Il est tard dans la nuit"
  ],
  "tags": [
   "l'extrémité avant",
   "Tutoriel",
   "Vie",
   "lire",
   "Essai"
  ],
  "misc": {
   "announce": "🎉 Blog v4.0.0 Nouvelle révision : commutation multilingue (20 langues) · Nouvelle interface · Grille d'articles · Barre de progression de lecture · Collection d'articles · Classement de lecture · Nuage de tags",
   "hint_online": "Backend connecté · Les articles et commentaires sont synchronisés en temps réel",
   "hint_offline": "Mode hors ligne · Les données sont enregistrées uniquement dans le navigateur local",
   "stat_tpl": "Total de {n} articles · {c} mots · Dernière mise à jour {d}",
   "readtime_tpl": "Environ {n} minutes",
   "views_tpl": "👁 {n} fois lu",
   "year_tpl": "{y} ans ({n} articles)",
   "reader_meta_tpl": "{date} · {tag} · Environ {n} minutes · {c} mots",
   "empty_search": "Aucun article pertinent trouvé, essayez de changer les mots-clés~",
   "empty_recent": "Pas encore de relevé de lecture ~",
   "empty_rank": "Aucune donnée pour l'instant",
   "empty_tags": "Pas encore de balises",
   "toast_guest_empty": "Écrivez d'abord du contenu, puis publiez-le",
   "toast_guest_ok": "Message posté avec succès",
   "toast_guest_fail": "Échec de la publication, veuillez réessayer plus tard",
   "toast_guest_local": "Message publié avec succès (cette machine uniquement)",
   "toast_like": "Merci pour le like",
   "toast_unlike": "Comme annulé",
   "toast_fav": "Collecté",
   "toast_unfav": "Favoris annulés",
   "toast_font": "Taille de la police : {n}px",
   "toast_link": "Lien de l'article copié",
   "toast_email": "L'e-mail a été copié : {e}",
   "toast_email_fail": "Échec de la copie, l'adresse e-mail est : {e}",
   "toast_share": "Le navigateur actuel ne prend pas en charge le partage, copiez simplement le lien dans la barre d'adresse",
   "contact_email": "✉️ E-mail",
   "contact_copy_email": "📋 Copier l'e-mail",
   "contact_share": "🔗 Partagez cette page"
  }
 },
 "de": {
  "posts": {
   "p1": {
    "title": "Verwenden Sie natives CSS, um einen schönen Theme-Wechsel vorzunehmen",
    "summary": "Ohne die Einführung irgendwelcher Bibliotheken, mit nur CSS-Variablen und ein wenig JavaScript können Sie einen reibungslosen Wechsel zwischen hellen und dunklen Themes erreichen.",
    "body": [
     "Viele Leute denken, dass der Themenwechsel ein Framework erfordert, aber tatsächlich können native CSS-Variablen dies tun.",
     "Schritt 1: Definieren Sie alle Farben als Variablen in :root, z. B. Hintergrundfarbe, Textfarbe und Rahmenfarbe.",
     "Schritt 2: Hängen Sie ein Datentheme-Attribut an HTML an und schreiben Sie eine Variablenüberschreibung von html[data-theme=dark].",
     "Schritt 3: Ändern Sie dieses Attribut nur beim Wechsel und speichern Sie es in localStorage, damit es nach der Aktualisierung nicht verloren geht.",
     "Fügen Sie abschließend ein bevorzugtes Farbschema hinzu, und Sie können dem System bei Ihrem ersten Besuch folgen. Der gesamte Vorgang erfordert weniger als fünfzig Zeilen Code."
    ]
   },
   "p5": {
    "title": "Ich habe mit Node ein Blog-Backend ohne Abhängigkeiten geschrieben",
    "summary": "Sie müssen weder Express verwenden noch Pakete installieren. Verwenden Sie einfach das mit Node gelieferte http-Modul, um ein verwendbares Blog-Backend zu erstellen.",
    "body": [
     "Zuerst wollte ich Express installieren, aber später stellte ich fest, dass meine Anforderungen sehr einfach waren: Artikel lesen, Nachrichten senden und zu statischen Seiten zurückkehren.",
     "Die drei Module http, fs und path, die mit Node geliefert werden, sind völlig ausreichend, sodass keine node_modules und Abhängigkeitsaktualisierungen erforderlich sind.",
     "Achten Sie auf das Pfaddurchquerungsproblem bei statischen Dateien: Nachdem Sie den Anforderungspfad normalisiert haben, müssen Sie überprüfen, ob er sich noch im öffentlichen Verzeichnis befindet.",
     "Die Daten werden direkt in JSON-Dateien gespeichert. Schreiben Sie beim Schreiben zuerst die temporäre Datei und benennen Sie sie dann um, um eine Datenbeschädigung aufgrund eines Stromausfalls während des Schreibens zu vermeiden.",
     "Die Schnittstelle folgt dem REST-Stil: GET list, GET single, POST zum Hinzufügen, DELETE zum Löschen. Der Statuscode sollte 201 sein, wenn er 201 sein sollte, und 404, wenn er 404 sein sollte.",
     "Das gesamte Backend ist weniger als 300 Zeilen lang und gut lesbar. Kopieren Sie bei der Bereitstellung einfach einen Ordner."
    ]
   },
   "p6": {
    "title": "Schneller Überblick über häufig verwendete Git-Befehle: 10, die ich jeden Tag verwende",
    "summary": "Stellen Sie vom Status bis zum Rebase eine Liste mit Git-Befehlen zusammen, die Sie täglich eingeben.",
    "body": [
     "Git-Status: Es gibt keinen Befehl, der jeden Tag am häufigsten eingegeben wird. Geben Sie es einfach ein und Sie wissen, wo es sich jetzt befindet und was geändert wurde.",
     "git add -p: Wählen Sie die zu übermittelnden Änderungen blockweise aus, um zu vermeiden, dass Debugging-Code zusammen übermittelt wird.",
     "git commit -m: Schreiben Sie in den Einreichungsinformationen deutlich, „was Sie getan haben und warum“. Sie werden es Ihnen drei Monate später danken.",
     "git pull --rebase: Verwenden Sie Rebase, wenn Sie Code abrufen, und der Übermittlungsverlauf wird eine klare gerade Linie sein.",
     "git log --oneline --graph: Schauen Sie sich das Commit-Diagramm an, das bei der Fehlerbehebung sehr intuitiv ist.",
     "Git Stash: ein Retter, wenn Sie vorübergehend einen Zweig abschneiden und kein halbfertiges Produkt einreichen möchten.",
     "git diff / git diff --staged: Muss vor dem Absenden gelesen werden, um zu verhindern, dass falsche Dateien korrigiert werden.",
     "git reset --soft HEAD~1: Macht das letzte Commit rückgängig, behält aber die Änderungen bei. Es ist sehr nützlich, die Commit-Informationen zu ändern.",
     "git revert: Verwenden Sie „Reset“ nicht für Commits, die an das Remote-Ende übertragen wurden. Es ist sicherer, Revert zu verwenden.",
     "git switch -c: Erstellen Sie einen neuen Zweig und wechseln Sie den Zweig mit einer klareren Semantik als beim Auschecken."
    ]
   },
   "p2": {
    "title": "Meine Bücherliste 2026",
    "summary": "Ich habe dieses Jahr 18 Bücher gelesen. Ich möchte die 5 am meisten empfohlenen Bücher auswählen und über die Veränderungen sprechen, die sie für mich gebracht haben.",
    "body": [
     "Das kleine Ziel, das ich mir dieses Jahr gesetzt habe, war, 15 Bücher zu lesen, und ich habe das Ziel mit 18 Büchern übertroffen.",
     "Die fünf am meisten empfohlenen Bücher: „Being Inside the Thing“, „A Brief History of Humanity“, „Writing“, „The Courage to Be Disliked“ und „Principles“.",
     "Der größte Gewinn beim Lesen besteht nicht darin, wie viel Wissen Sie sich merken können, sondern darin, wie Sie Probleme aus anderen Blickwinkeln betrachten können, wenn Sie auf sie stoßen.",
     "Nächstes Jahr möchte ich versuchen, jeden Monat eine Lesenotiz zu schreiben, um mich zur Ausgabe zu zwingen."
    ]
   },
   "p7": {
    "title": "Warum ich angefangen habe, 300 Wörter pro Tag zu schreiben",
    "summary": "Schreiben ist kein Talent, es ist eine Gewohnheit. Notieren Sie, wie Sie sich fühlen, nachdem Sie drei Monate lang täglich 300 Wörter geschrieben haben.",
    "body": [
     "Vor drei Monaten habe ich mir eine kleine Regel gesetzt: Schreiben Sie jeden Tag 300 Wörter. Sie können alles schreiben, aber Sie können nicht nicht schreiben.",
     "Am Anfang war es sehr schmerzhaft. Ich saß lange am Tisch und konnte kein Wort zurückhalten. Später wurde mir klar, dass ich die Messlatte zu hoch angesetzt hatte.",
     "Ändern Sie das Ziel in „Schreiben Sie es auf“ statt „Schreiben Sie es gut“, und der Druck wird sofort verschwinden.",
     "Die geschriebenen Inhalte sind vielfältig: was ich heute gegessen habe, ein kleines Problem bei der Arbeit und ein Satz, den ich gesehen habe.",
     "Die größte Veränderung nach dem Durchhalten besteht darin, dass mein Gesichtsausdruck flüssiger geworden ist und das Schreiben wöchentlicher Berichte und das Versenden von Nachrichten besser organisiert ist.",
     "Wenn Sie beginnen möchten, wird empfohlen, mit 100 Wörtern zu beginnen, diese zu schließen, wenn Sie mit dem Schreiben fertig sind, und nicht zurückzugehen und sie zu ändern."
    ]
   },
   "p3": {
    "title": "Erstellen Sie einen persönlichen Blog von Grund auf: Aufzeichnungen über Fallstricke",
    "summary": "Domainname, Hosting, Aufbau, Bereitstellung, Schritt-für-Schritt-Aufzeichnung der Probleme und Lösungen, auf die ich beim Aufbau dieses Blogs gestoßen bin.",
    "body": [
     "Ich habe drei Jahre lang darüber nachgedacht, einen Blog zu starten, und dieses Jahr habe ich endlich damit begonnen.",
     "Der Domainname wird vom Registrar erworben und auf der Hosting-Plattform aufgelöst, was weniger als eine halbe Stunde dauert.",
     "Die größte Gefahr bestand darin, dass das HTTPS-Zertifikat nicht wirksam wurde und es mehr als zehn Minuten dauerte, bis es automatisch ausgestellt wurde.",
     "Eine weitere Gefahr bestand darin, dass die Schriftgröße in der mobilen Version zu klein war, was später durch Hinzufügen von Ansichtsfenstern und responsiven Haltepunkten behoben wurde.",
     "Vorschlag: Führen Sie es zuerst aus und optimieren Sie es dann langsam. Lassen Sie sich am Anfang nicht auf das Framework ein."
    ]
   },
   "p8": {
    "title": "Beim Fotografieren mit dem Mobiltelefon ist die Komposition wichtiger als die Ausrüstung",
    "summary": "Auch ohne Kamera kann man gute Fotos machen. Lassen Sie mich einige meiner häufigsten Tipps zum Fotografieren mit Mobiltelefonen verraten.",
    "body": [
     "Viele Leute denken, dass die Fotos nicht gut aussehen, weil ihr Mobiltelefon nicht gut genug ist. Tatsächlich liegt das Problem zu 90 % in der Zusammensetzung.",
     "Der erste Tipp: Schalten Sie die Rasterlinien ein und platzieren Sie das Motiv auf der dritten Linie. Das Bild wird sofort angenehmer.",
     "Der zweite Tipp: Interessenten finden. Sogar ein Ast oder ein Fensterrahmen können einem Foto einen mehrschichtigen Look verleihen.",
     "Der dritte Tipp: Hocken Sie sich hin und machen Sie Fotos, ändern Sie den Blickwinkel und Sie können alltägliche Orte mit einem Gefühl der Frische fotografieren.",
     "Der vierte Tipp: Auf Licht warten. Das Licht ist morgens und abends am sanftesten und die Mittagssonne sollte möglichst vermieden werden.",
     "Das Letzte: Machen Sie noch ein paar Bilder und löschen Sie 90 % davon nach der Aufnahme. Behalten Sie einfach dieses eine Bild."
    ]
   },
   "p9": {
    "title": "Lesen Sie einige Notizen aus „Inside the Matter“",
    "summary": "Dies ist ein Buch über Chinas lokale Regierung und wirtschaftliche Funktionsweise. Nachdem ich es gelesen hatte, gewann ich ein neues Verständnis für viele Nachrichten.",
    "body": [
     "Was mich an diesem Buch am meisten beeindruckt hat, ist, dass es nicht voreilig urteilt, sondern zunächst klar erklärt, wie die Dinge funktionieren.",
     "Das Buch befasst sich mit Landfinanzierung, Investitionsförderung und staatlichen Investitionen. Viele Nachrichten, die zuvor unverständlich waren, wurden sofort verstanden.",
     "Der Satz, der mich am meisten beeindruckt hat: Nur wenn wir die aktuelle Situation verstehen, können wir über Veränderungen diskutieren.",
     "Der Autor gab am Ende jedes Kapitels eine ausführliche Lektüre. Ich bin der Buchliste gefolgt, habe zwei weitere Bücher gefunden und viel gewonnen.",
     "Empfohlen für Freunde, die sich für Wirtschaft und Stadtentwicklung interessieren, es ist keine langweilige Lektüre."
    ]
   },
   "p4": {
    "title": "Am Wochenende war ich am Westsee",
    "summary": "Auch der Westsee an einem bewölkten Tag hat seine Schönheit, daher werde ich einige zufällige Fotos und Stimmungen aufnehmen.",
    "body": [
     "Ich bin am Samstagmorgen um sechs Uhr ausgegangen. Es gab nur alte Leute, die Morgengymnastik machten, und ein paar Tauben am Westsee.",
     "An einem bewölkten Tag gibt es keinen Sonnenschein, aber die Seeoberfläche ist wie ein Stück Milchglas und die Schatten der Berge in der Ferne sind schwach.",
     "Ich habe Dutzende Fotos gemacht, aber am Ende war ich mit nur drei zufrieden.",
     "Manchmal kann eine Entschleunigung und ein Spaziergang den Stress besser abbauen, als den ganzen Tag durch das Telefon zu scrollen."
    ]
   },
   "p10": {
    "title": "Erste Schritte mit dem CSS-Grid-Layout: Beginnen Sie mit dem dreispaltigen Layout",
    "summary": "Verwenden Sie Grid, um das klassische dreispaltige Layout neu zu schreiben und die Verwendung von Grid-Template-Bereichen zu verdeutlichen.",
    "body": [
     "Früher musste man beim Schreiben eines dreispaltigen Layouts Float- oder Flex-Verschachtelung verwenden, für die Verwendung von Grid sind jedoch nur wenige Zeilen erforderlich.",
     "Schreiben Sie zuerst display:grid in den Container und legen Sie dann mit Grid-Template-Columns die Breite der drei Spalten fest.",
     "Grid-Template-Areas ist meine Lieblingsfunktion: Layouts mit Text zeichnen und sie auf einen Blick verstehen.",
     "Verwenden Sie die Lücke, um den Abstand zu steuern, sodass keine Ränder für untergeordnete Elemente geschrieben werden müssen.",
     "Auch die Reaktionsfähigkeit ist einfach: Ersetzen Sie einfach die Rastervorlagenbereiche in der Medienabfrage durch die Anordnung oben und unten.",
     "Die Browserunterstützung ist bereits sehr gut und neue Projekte können bedenkenlos genutzt werden."
    ]
   },
   "p11": {
    "title": "Wie kann man die Zeit einteilen, wenn man alleine an einem Projekt arbeitet?",
    "summary": "Wie kann man das Projekt ohne Drängen des Chefs oder der Kollegen abschließen?",
    "body": [
     "Der größte Feind einer Person, die an einem Projekt arbeitet, ist nicht die technische Schwierigkeit, sondern die mangelnde Aufsicht.",
     "Meine Methode besteht darin, große Ziele in kleine Aufgaben zu zerlegen, die in 30 Minuten am Tag erledigt werden können, und sie auf Haftnotizen zu schreiben.",
     "Machen Sie jeden Tag zuerst das Schwierigste und gönnen Sie sich dann das Angeln, wenn Sie damit fertig sind.",
     "Wenn Sie sich am Wochenende nicht mit Code beschäftigen, werden Sie am Montag mit weiteren Ideen zurückkommen.",
     "Noch ein Tipp: Machen Sie den Fortschritt öffentlich. Veröffentlichen Sie den Fortschritt, damit jemand ihn sehen kann und es weniger wahrscheinlich ist, dass er noch nicht abgeschlossen ist."
    ]
   },
   "p12": {
    "title": "Fügen Sie Ihrem Blog ein Message Board hinzu: vom Entwurf bis zum Start",
    "summary": "Eine scheinbar einfache kleine Funktion. Welche Aspekte sollten bei der tatsächlichen Implementierung berücksichtigt werden?",
    "body": [
     "Die Anforderungen an das Message Board sind sehr einfach: Geben Sie den Namen und den Inhalt ein, klicken Sie auf „Veröffentlichen“, und es wird unten angezeigt.",
     "Das Backend verwendet POST /api/guestbook zum Empfangen, Überprüfen der Nicht-Leerheit und Länge und zum Speichern in einer JSON-Datei.",
     "Sollte das Front-End zuerst optimistisch angezeigt werden oder auf die Rückkehr des Back-Ends warten? Ich habe mich entschieden, auf die Rückkehr zu warten, es war einfach und zuverlässig.",
     "Schützen Sie sich auch vor XSS: Der gesamte Nachrichteninhalt muss vor dem Rendern maskiert werden und kann nicht direkt als innerHTML geschrieben werden.",
     "Das Message Board ist vorerst nicht paginiert. Wir werden es hinzufügen, wenn es weitere Nachrichten gibt.",
     "Kleine Funktionen müssen auch Fehlersituationen berücksichtigen: Wenn die Netzwerkverbindung getrennt wird, müssen Benutzer dazu aufgefordert werden und dürfen nicht stillschweigend ausfallen."
    ]
   }
  },
  "about": [
   "Hallo, ich bin Da Feiyu, ein Front-End-Ingenieur, der in Hangzhou arbeitet. Ich mag es, komplexe Dinge einfach zu machen, und am Wochenende laufe ich auch gerne mit meiner Kamera herum.",
   "In diesem Blog werden meine Studiennotizen, Projektrezensionen und einige Lebensfragmente aufgezeichnet. Wenn der Inhalt für Sie hilfreich ist, hinterlassen Sie bitte eine Nachricht zur Kommunikation."
  ],
  "projects": [
   [
    "Persönliches Blogsystem",
    "Keine Abhängigkeit vom Node.js-Backend + nativem HTML-Frontend, unterstützt Artikel, Archive und Message Boards."
   ],
   [
    "Bildkomprimierungs-Gadget",
    "Der Browser komprimiert Bilder lokal, ohne sie auf den Server hochzuladen, und unterstützt den Batch-Export."
   ],
   [
    "tägliche To-Do-Liste",
    "Als minimalistisches To-Do-Tool werden die Daten lokal gespeichert und können sofort nach dem Öffnen verwendet werden."
   ]
  ],
  "skills": [
   "HTML/CSS",
   "JavaScript",
   "Node.js",
   "UI-Design"
  ],
  "changelog": [
   "Mehrsprachige Umschaltung (20 Sprachen, unterstützt RTL), Schnittstellenrekonstruktion (neue Navigation, Kartenraster, Startseite mit Farbverlauf), Beschriftung der Homepage-Statistik.",
   "Überarbeitung des Verlaufsbanners der Startseite, Artikelfarbcover, Leseranking TOP5, Tag-Cloud, Artikelsammlung und Sammlungsfilterung, aktuelle Lektüre, dreistufige Textgrößenanpassung, Artikellesestatistik, drücken Sie /, um schnell zu suchen.",
   "Brandneue Homepage (Begrüßung, heutiger Satz, Versionsabzeichen), scrollende Ankündigungsleiste oben, drei Sätze von Themenfarben (Indigo/Türkis/warmes Orange), Lesefortschrittsbalken, geschätzte Lesezeit, Artikel-Likes, zufälliges Lesen eines Artikels, vorheriger/nächster Artikel, Link zum Kopieren des Artikels und Website-Statistiken.",
   "Der Blog ist online und unterstützt Artikel, Suche, Tag-Filterung, Archivierung, Message Boards sowie helle und dunkle Themen."
  ],
  "quotes": [
   "Nehmen Sie sich Zeit, es geht schneller.",
   "Heute gut zu leben ist der beste Plan.",
   "Es ist einfacher, mit dem Aufschreiben zu beginnen, als darüber nachzudenken.",
   "Weniger ist mehr, einfach ist das Schwierigste.",
   "Ein gutes Buch zu lesen ist besser, als den ganzen Tag durch das Telefon zu scrollen.",
   "Führen Sie es zuerst aus und optimieren Sie es dann langsam.",
   "Im Leben geht es nicht darum, darauf zu warten, dass der Sturm vorüberzieht, sondern darum, zu lernen, im Regen zu tanzen.",
   "Alle Beharrlichkeit wird sich irgendwann in Licht verwandeln."
  ],
  "greet": [
   "Guten Morgen",
   "Guten Tag",
   "Guten Tag",
   "Guten Abend",
   "Es ist spät in der Nacht"
  ],
  "tags": [
   "Frontend",
   "Anleitung",
   "Leben",
   "lesen",
   "Aufsatz"
  ],
  "misc": {
   "announce": "🎉 Blog v4.0.0 Neue Revision: Mehrsprachenumschaltung (20 Sprachen) · Neue Benutzeroberfläche · Artikelraster · Lesefortschrittsbalken · Artikelsammlung · Leseranking · Tag-Cloud",
   "hint_online": "Backend verbunden · Artikel und Kommentare werden in Echtzeit synchronisiert",
   "hint_offline": "Offline-Modus · Daten werden nur im lokalen Browser gespeichert",
   "stat_tpl": "Insgesamt {n} Artikel · {c} Wörter · Zuletzt aktualisiert {d}",
   "readtime_tpl": "Ungefähr {n} Minuten",
   "views_tpl": "👁 {n} mal gelesen",
   "year_tpl": "{y} Jahre ({n} Artikel)",
   "reader_meta_tpl": "{date} · {tag} · Ungefähr {n} Minuten · {c} Wörter",
   "empty_search": "Keine relevanten Artikel gefunden, versuchen Sie, die Schlüsselwörter zu ändern~",
   "empty_recent": "Noch keine Leseaufzeichnung ~",
   "empty_rank": "Noch keine Daten",
   "empty_tags": "Noch keine Tags",
   "toast_guest_empty": "Schreiben Sie zuerst einige Inhalte und veröffentlichen Sie sie dann",
   "toast_guest_ok": "Nachricht erfolgreich gepostet",
   "toast_guest_fail": "Die Veröffentlichung ist fehlgeschlagen. Bitte versuchen Sie es später noch einmal",
   "toast_guest_local": "Nachricht erfolgreich gepostet (nur dieses Gerät)",
   "toast_like": "Danke fürs Like",
   "toast_unlike": "Wie abgesagt",
   "toast_fav": "Gesammelt",
   "toast_unfav": "Abgebrochene Favoriten",
   "toast_font": "Schriftgröße: {n}px",
   "toast_link": "Artikellink kopiert",
   "toast_email": "E-Mail wurde kopiert: {e}",
   "toast_email_fail": "Der Kopiervorgang ist fehlgeschlagen. Die E-Mail-Adresse lautet: {e}",
   "toast_share": "Der aktuelle Browser unterstützt das Teilen nicht. Kopieren Sie einfach den Link in die Adressleiste",
   "contact_email": "✉️ E-Mail",
   "contact_copy_email": "📋 E-Mail kopieren",
   "contact_share": "🔗Teilen Sie diese Seite"
  }
 },
 "ru": {
  "posts": {
   "p1": {
    "title": "Используйте собственный CSS для красивого переключения тем.",
    "summary": "Без введения каких-либо библиотек, используя только переменные CSS и немного JavaScript, вы можете добиться плавного переключения светлой и темной темы.",
    "body": [
     "Многие люди думают, что для переключения тем требуется фреймворк, но на самом деле это могут сделать собственные переменные CSS.",
     "Шаг 1. Определите все цвета как переменные в :root, например цвет фона, цвет текста и цвет границы.",
     "Шаг 2. Поместите атрибут темы данных в HTML и напишите переопределение переменной html[data-theme=dark].",
     "Шаг 3. Меняйте этот атрибут только при переключении и сохраняйте его в localStorage, чтобы он не был потерян после обновления.",
     "Наконец, добавьте цветовую схему предпочтений, и вы сможете следить за системой при первом посещении. Весь процесс занимает менее пятидесяти строк кода."
    ]
   },
   "p5": {
    "title": "Я написал серверную часть блога с нулевой зависимостью, используя Node.",
    "summary": "Нет необходимости использовать Express или устанавливать какие-либо пакеты, просто используйте модуль http, входящий в состав Node, для создания удобной серверной части блога.",
    "body": [
     "Сначала я хотел установить Express, но позже обнаружил, что мои потребности очень просты: читать статьи, отправлять сообщения и возвращаться на статические страницы.",
     "Трех модулей http, fs и path, поставляемых с Node, вполне достаточно, что устраняет необходимость в node_modules и обновлениях зависимостей.",
     "Обратите внимание на проблему обхода пути для статических файлов: после нормализации пути запроса необходимо убедиться, что он все еще находится в общедоступном каталоге.",
     "Данные хранятся непосредственно в файлах JSON. При записи сначала запишите временный файл, а затем переименуйте его, чтобы избежать повреждения данных из-за отключения электроэнергии во время записи.",
     "Интерфейс соответствует стилю REST: список GET, одиночный GET, POST для добавления, DELETE для удаления. Код состояния должен быть 201, если он должен быть 201, и 404, если он должен быть 404.",
     "Весь бэкэнд имеет длину менее 300 строк и легко читается. Просто скопируйте папку при развертывании."
    ]
   },
   "p6": {
    "title": "Быстрая проверка часто используемых команд Git: 10, которые я использую каждый день.",
    "summary": "От статуса до перебазирования, составьте список команд Git, которые вы вводите каждый день.",
    "body": [
     "git status: не существует ни одной команды, которая вводилась бы чаще всего каждый день. Просто введите его и вы узнаете, где он сейчас находится и что изменилось.",
     "git add -p: выберите изменения, которые будут отправляться блоками, чтобы избежать совместной отправки кода отладки.",
     "git commit -m: четко напишите «что вы сделали и почему» в информации об отправке. Вы скажете вам спасибо через три месяца.",
     "git pull --rebase: используйте rebase при извлечении кода, и история отправки будет чистой прямой линией.",
     "git log --oneline --graph: посмотрите на график фиксации, который очень интуитивно понятен при устранении проблем.",
     "git stash: спаситель, когда временно рубишь ветку и не хочешь сдавать полуфабрикат.",
     "git diff / git diff --staged: необходимо прочитать перед отправкой, чтобы предотвратить исправление неправильных файлов.",
     "git reset --soft HEAD~1: отменить последний коммит, но сохранить изменения. Очень полезно изменить информацию о коммите.",
     "git revert: не используйте сброс для коммитов, которые были отправлены на удаленный конец. Безопаснее использовать revert.",
     "git switch -c: создать новую ветку и переключить ветки с более четкой семантикой, чем при оформлении заказа."
    ]
   },
   "p2": {
    "title": "Мой список книг на 2026 год.",
    "summary": "В этом году я прочитал 18 книг. Я хотел бы выбрать 5 наиболее рекомендуемых книг и рассказать о тех изменениях, которые они принесли мне.",
    "body": [
     "Маленькая цель, которую я поставил перед собой в этом году, — прочитать 15 книг, и я перевыполнил цель — 18 книг.",
     "Пять наиболее рекомендуемых книг: «Быть ​​внутри вещи», «Краткая история человечества», «Письмо», «Мужество быть нелюбимым» и «Принципы».",
     "Самая большая польза от чтения заключается не в том, сколько знаний вы можете запомнить, а в том, как вы можете взглянуть на проблемы под разными углами, когда сталкиваетесь с ними.",
     "В следующем году я хочу попробовать каждый месяц писать заметки для чтения, чтобы заставить себя выводить результат."
    ]
   },
   "p7": {
    "title": "Почему я начал писать по 300 слов в день",
    "summary": "Писательство – это не талант, это привычка. Запишите, что вы чувствуете после написания 300 слов в день в течение трех месяцев.",
    "body": [
     "Три месяца назад я установил для себя небольшое правило: писать по 300 слов каждый день. Писать можно что угодно, но не писать нельзя.",
     "Сначала было очень больно. Я долго сидел за столом и не мог сдержать ни слова. Позже я понял, что установил слишком высокие стандарты.",
     "Измените цель на «запишите это» вместо «напишите хорошо», и напряжение мгновенно исчезнет.",
     "Содержание написанного разнообразно: то, что я ел сегодня, небольшая проблема на работе и предложение, которое я видел.",
     "Самое большое изменение после настойчивости заключается в том, что мои выражения лица стали более плавными, а написание еженедельных отчетов и отправка сообщений стали более организованными.",
     "Если вы хотите начать, рекомендуется начать со 100 слов, закрыть его, когда закончите писать, и не возвращаться и не менять его."
    ]
   },
   "p3": {
    "title": "Создайте личный блог с нуля: записи подводных камней",
    "summary": "Доменное имя, хостинг, создание, развертывание, пошаговое описание проблем и решений, с которыми я столкнулся при создании этого блога.",
    "body": [
     "Я думал о том, чтобы завести блог уже три года, и наконец завел его в этом году.",
     "Доменное имя приобретается у регистратора и разрешается на хостинговой платформе, что занимает менее получаса.",
     "Самая длительная ошибка заключалась в том, что сертификат HTTPS не вступил в силу, и его автоматическая выдача заняла более десяти минут.",
     "Еще одна ошибка заключалась в том, что размер шрифта в мобильной версии был слишком маленьким, что позже было решено путем добавления области просмотра и адаптивных точек останова.",
     "Предложение: сначала запустите его, а затем медленно оптимизируйте. Не зацикливайтесь на фреймворке в самом начале."
    ]
   },
   "p8": {
    "title": "При съемке фотографий на мобильный телефон композиция важнее оборудования.",
    "summary": "Хорошие фотографии можно делать и без фотоаппарата. Позвольте мне поделиться некоторыми из моих общих советов по фотографии на мобильный телефон.",
    "body": [
     "Многие люди думают, что причина того, что фотографии некрасивые, заключается в том, что их мобильный телефон недостаточно хорош. На самом деле 90% проблемы кроется в составе.",
     "Первый совет: включите линии сетки и разместите объект на третьей линии. Картинка сразу станет комфортнее.",
     "Второй совет: найдите перспективы. Даже ветка или оконная рама могут придать фотографии многослойный вид.",
     "Совет третий: присядьте и фотографируйте, меняйте угол обзора, и вы сможете фотографировать обычные места с ощущением свежести.",
     "Совет четвертый: дождитесь света. Свет утром и вечером самый мягкий, старайтесь избегать полуденного солнца.",
     "Последний: сделайте еще несколько снимков и удалите 90% из них после съемки. Просто сохраните эту фотографию."
    ]
   },
   "p9": {
    "title": "Прочитайте некоторые заметки из «Внутри дела».",
    "summary": "Это книга о местном самоуправлении и экономической деятельности Китая. Прочитав ее, я получил новое понимание многих новостей.",
    "body": [
     "Что меня больше всего впечатлило в этой книге, так это то, что она не торопится судить, а сначала ясно объясняет, как все работает.",
     "В книге говорится о земельном финансировании, поощрении инвестиций и государственных инвестициях. Многие новости, ранее непонятные, стали понятны сразу.",
     "Предложение, которое меня больше всего впечатлило: Только понимая текущую ситуацию, мы можем обсуждать изменения.",
     "В конце каждой главы автор дал расширенное чтение. Я проследил за списком книг, нашел еще две книги и многому научился.",
     "Рекомендую друзьям, интересующимся экономикой и городским развитием. Читать не скучно."
    ]
   },
   "p4": {
    "title": "Я поехал на Западное озеро на выходных",
    "summary": "Западное озеро в пасмурный день тоже имеет свою красоту, поэтому я запишу несколько случайных фотографий и настроений.",
    "body": [
     "Я вышел в шесть часов утра в субботу. У Западного озера были только старики, делавшие утреннюю зарядку, и несколько голубей.",
     "В пасмурный день нет солнечного света, но гладь озера подобна куску матового стекла, а тени гор вдали слабы.",
     "Я сделал десятки фотографий, но в итоге остался доволен только тремя.",
     "Иногда замедление темпа и прогулка могут снять стресс лучше, чем весь день пролистывать телефон."
    ]
   },
   "p10": {
    "title": "Начало работы с макетом CSS Grid: начиная с трехколоночного макета",
    "summary": "Используйте Grid, чтобы переписать классический трехколоночный макет и уточнить использование областей шаблона сетки.",
    "body": [
     "Раньше при написании трехколоночного макета приходилось использовать плавающую или гибкую вложенность, но для использования Grid требуется всего несколько строк.",
     "Сначала напишите display:grid в контейнер, а затем используйте Grid-template-columns, чтобы установить ширину трех столбцов.",
     "Grid-template-areas — моя любимая функция: рисуйте макеты с текстом и понимайте их с первого взгляда.",
     "Используйте пробел для управления интервалом, устраняя необходимость прописывать поля для дочерних элементов.",
     "Отзывчивость также проста: просто замените области шаблонов сетки в медиазапросе на расположение сверху и снизу.",
     "Поддержка браузеров уже очень хороша, и новые проекты можно использовать с уверенностью."
    ]
   },
   "p11": {
    "title": "Как организовать время, работая над проектом в одиночку?",
    "summary": "Как можно завершить проект без побуждений начальника или коллег?",
    "body": [
     "Самый большой враг человека, работающего над проектом, — это не техническая сложность, а отсутствие контроля.",
     "Мой метод — разбить большие цели на маленькие задачи, которые можно выполнить за 30 минут в день, и записать их на стикерах.",
     "Делайте сначала самое сложное каждый день, а после того, как закончите, позвольте себе порыбачить.",
     "Если вы не займетесь программированием на выходных, вы вернетесь в понедельник с новыми идеями.",
     "Еще один совет: делайте прогресс публичным. Опубликуйте прогресс, чтобы кто-то мог посмотреть, и вероятность того, что он останется незавершенным, меньше."
    ]
   },
   "p12": {
    "title": "Добавьте доску объявлений в свой блог: от дизайна до запуска",
    "summary": "Казалось бы, простая небольшая функция. Какие вопросы следует учитывать при реальной реализации?",
    "body": [
     "Требования к доске объявлений очень просты: введите имя и содержание, нажмите «Опубликовать», и оно отобразится ниже.",
     "Бэкэнд использует POST /api/guestbook для получения, проверки непустости и длины и сохранения в файле JSON.",
     "Должен ли сначала оптимистично отображаться внешний интерфейс или подождать, пока вернется серверная часть? Я решил дождаться возврата, это было просто и надежно.",
     "Также остерегайтесь XSS: все содержимое сообщения должно быть экранировано перед рендерингом и не может быть записано непосредственно как InnerHTML.",
     "Доска объявлений пока не разбита на страницы. Мы добавим его, когда будет больше сообщений.",
     "Небольшие функции также должны учитывать ситуации сбоя: когда сеть отключена, пользователи должны получать подсказки и не могут выйти из строя молча."
    ]
   }
  },
  "about": [
   "Здравствуйте, я Да Фейю, фронтенд-инженер, работающий в Ханчжоу. Мне нравится делать сложные вещи простыми, а еще я люблю гулять с фотоаппаратом по выходным.",
   "В этом блоге я записываю свои учебные конспекты, обзоры проектов и некоторые фрагменты жизни. Если контент вам полезен, оставьте сообщение для связи."
  ],
  "projects": [
   [
    "Система личного блога",
    "Бэкэнд Node.js с нулевой зависимостью + собственный HTML-интерфейс, поддерживает статьи, архивы и доски объявлений."
   ],
   [
    "Гаджет сжатия изображений",
    "Браузер сжимает изображения локально, не загружая их на сервер, и поддерживает пакетный экспорт."
   ],
   [
    "список дел на день",
    "Минималистичный инструмент для создания дел. Данные хранятся локально и могут быть использованы сразу после открытия."
   ]
  ],
  "skills": [
   "HTML/CSS",
   "JavaScript",
   "Node.js",
   "Дизайн пользовательского интерфейса"
  ],
  "changelog": [
   "Многоязычное переключение (20 языков, поддержка RTL), реконструкция интерфейса (новая навигация, карточная сетка, градиентная домашняя страница), метка статистики на домашней странице.",
   "Редактирование градиентного баннера на домашней странице, цветовая обложка статьи, рейтинг чтения ТОП5, облако тегов, коллекция статей и фильтрация коллекций, недавнее чтение, трехуровневая регулировка размера текста, статистика чтения статей, нажмите / для быстрого поиска.",
   "Совершенно новая домашняя страница (приветствие, предложение на сегодня, значок версии), полоса прокрутки объявлений вверху, три набора цветов темы (индиго/бирюзовый/теплый оранжевый), индикатор выполнения чтения, оценка времени чтения, лайки статьи, случайное чтение статьи, предыдущая статья/следующая статья, копирование ссылки на статью и статистика сайта.",
   "Блог доступен в Интернете и поддерживает статьи, поиск, фильтрацию тегов, архивирование, доски объявлений, а также светлые и темные темы."
  ],
  "quotes": [
   "Не торопитесь, это быстрее.",
   "Жить сегодня хорошо – лучший план.",
   "Легче начать с записи, чем обдумывать.",
   "Меньше значит больше, простое – самое сложное.",
   "Читать хорошую книгу лучше, чем целый день листать телефон.",
   "Сначала запустите его, а затем медленно оптимизируйте.",
   "Жизнь заключается не в том, чтобы ждать, пока пройдет буря, а в том, чтобы научиться танцевать под дождем.",
   "Всякое упорство в конце концов превратится в свет."
  ],
  "greet": [
   "Доброе утро",
   "добрый день",
   "добрый день",
   "Добрый вечер",
   "Уже поздно вечером"
  ],
  "tags": [
   "внешний интерфейс",
   "Учебное пособие",
   "Жизнь",
   "читать",
   "Эссе"
  ],
  "misc": {
   "announce": "🎉 Блог v4.0.0 Новая редакция: переключение нескольких языков (20 языков) · Новый интерфейс · Сетка статей · Индикатор выполнения чтения · Коллекция статей · Рейтинг чтения · Облако тегов",
   "hint_online": "Серверная часть подключена · Статьи и комментарии синхронизируются в режиме реального времени",
   "hint_offline": "Автономный режим · Данные сохраняются только в локальном браузере",
   "stat_tpl": "Всего {n} статей · {c} слов · Последнее обновление {d}",
   "readtime_tpl": "Около {n} минут",
   "views_tpl": "👁 {n} раз прочитано",
   "year_tpl": "{y} лет ({n} статей)",
   "reader_meta_tpl": "{date} · {tag} · Около {n} минут · {c} слов",
   "empty_search": "Подходящих статей не найдено, попробуйте изменить ключевые слова~",
   "empty_recent": "Пока нет записей о прочтении ~",
   "empty_rank": "Данных пока нет",
   "empty_tags": "Тегов пока нет",
   "toast_guest_empty": "Сначала напишите какой-нибудь контент, а затем опубликуйте его.",
   "toast_guest_ok": "Сообщение успешно отправлено",
   "toast_guest_fail": "Не удалось опубликовать, повторите попытку позже.",
   "toast_guest_local": "Сообщение успешно отправлено (только для этой машины)",
   "toast_like": "Спасибо за лайк",
   "toast_unlike": "Нравится отменено",
   "toast_fav": "Собрано",
   "toast_unfav": "Отмененные избранные",
   "toast_font": "Размер шрифта: {n} пикселей.",
   "toast_link": "Ссылка на статью скопирована",
   "toast_email": "Электронная почта была скопирована: {e}",
   "toast_email_fail": "Не удалось скопировать, адрес электронной почты: {e}",
   "toast_share": "Текущий браузер не поддерживает общий доступ, просто скопируйте ссылку в адресную строку.",
   "contact_email": "✉️ Электронная почта",
   "contact_copy_email": "📋 Копировать письмо",
   "contact_share": "🔗 Поделиться этой страницей"
  }
 },
 "pt": {
  "posts": {
   "p1": {
    "title": "Use CSS nativo para fazer uma bela troca de tema",
    "summary": "Sem introduzir nenhuma biblioteca, usando apenas variáveis ​​CSS e um pouco de JavaScript, você pode obter uma alternância suave de temas claros e escuros.",
    "body": [
     "Muitas pessoas pensam que a mudança de tema requer uma estrutura, mas na verdade, variáveis ​​CSS nativas podem fazer isso.",
     "Passo 1: Defina todas as cores como variáveis ​​em :root, como cor de fundo, cor do texto e cor da borda.",
     "Etapa 2: coloque um atributo data-theme em html e escreva uma substituição de variável de html[data-theme=dark].",
     "Etapa 3: altere este atributo apenas ao alternar e armazene-o em localStorage para que não seja perdido após a atualização.",
     "Por fim, adicione um esquema de cores preferenciais e você poderá seguir o sistema em sua primeira visita. Todo o processo leva menos de cinquenta linhas de código."
    ]
   },
   "p5": {
    "title": "Eu escrevi um backend de blog com dependência zero usando Node",
    "summary": "Não há necessidade de usar Express ou instalar nenhum pacote, basta usar o módulo http que vem com o Node para construir um backend de blog utilizável.",
    "body": [
     "No começo eu queria instalar o Express, mas depois descobri que minhas necessidades eram muito simples: ler artigos, enviar mensagens e retornar a páginas estáticas.",
     "Os três módulos http, fs e path que acompanham o Node são completamente suficientes, eliminando a necessidade de node_modules e atualizações de dependências.",
     "Preste atenção ao problema de passagem de caminho para arquivos estáticos: após normalizar o caminho da solicitação, você deve verificar se ele ainda está no diretório público.",
     "Os dados são armazenados diretamente em arquivos JSON. Ao gravar, primeiro grave o arquivo temporário e depois renomeie-o para evitar corrupção de dados devido a uma queda de energia no meio da gravação.",
     "A interface segue o estilo REST: GET list, GET single, POST para adicionar, DELETE para excluir. O código de status deverá ser 201 se for 201 e 404 se for 404.",
     "Todo o back-end tem menos de 300 linhas e pode ser lido com clareza. Basta copiar uma pasta durante a implantação."
    ]
   },
   "p6": {
    "title": "Verificação rápida dos comandos Git comumente usados: 10 que uso todos os dias",
    "summary": "Do status ao rebase, compile uma lista de comandos Git que você digita todos os dias.",
    "body": [
     "git status: Não existe um comando que seja digitado mais todos os dias. Basta digitá-lo e você saberá onde está agora e o que foi alterado.",
     "git add -p: Selecione as alterações a serem enviadas por bloco para evitar o envio de código de depuração juntos.",
     "git commit -m: Escreva claramente “o que você fez e por quê” nas informações de envio. Você vai agradecer três meses depois.",
     "git pull --rebase: Use rebase ao extrair código, e o histórico de envio será uma linha reta e limpa.",
     "git log --oneline --graph: Observe o gráfico de commit, que é muito intuitivo para solucionar problemas.",
     "git stash: um salvador quando você corta temporariamente um galho e não deseja enviar um produto incompleto.",
     "git diff / git diff --staged: Deve ser lido antes de enviar para evitar que arquivos errados sejam corrigidos.",
     "git reset --soft HEAD~1: Desfaça o último commit, mas mantenha as alterações. É muito útil alterar as informações do commit.",
     "git revert: Não use reset para commits que foram enviados para o terminal remoto. É mais seguro usar reverter.",
     "git switch -c: Crie uma nova ramificação e alterne as ramificações, com uma semântica mais clara que o checkout."
    ]
   },
   "p2": {
    "title": "Minha lista de livros de 2026",
    "summary": "Li 18 livros este ano. Gostaria de escolher os 5 livros mais recomendados e falar sobre as mudanças que eles trouxeram para mim.",
    "body": [
     "A pequena meta que estabeleci para mim este ano foi ler 15 livros, e ultrapassei a meta para 18 livros.",
     "Os cinco livros mais recomendados: “Estar por Dentro da Coisa”, “Uma Breve História da Humanidade”, “Escrita”, “A Coragem de Não Gostar” e “Princípios”.",
     "O maior ganho da leitura não é quanto conhecimento você consegue lembrar, mas como você pode encarar os problemas de mais ângulos quando os encontrar.",
     "No próximo ano, quero tentar escrever uma nota de leitura todos os meses para me forçar a produzir."
    ]
   },
   "p7": {
    "title": "Por que comecei a escrever 300 palavras por dia",
    "summary": "Escrever não é um talento, é um hábito. Registre como você se sente depois de escrever 300 palavras por dia durante três meses.",
    "body": [
     "Há três meses, estabeleci uma pequena regra para mim: escrever 300 palavras todos os dias. Você pode escrever qualquer coisa, mas não pode deixar de escrever.",
     "Foi muito doloroso no começo. Fiquei muito tempo sentado à mesa e não consegui conter uma palavra. Mais tarde, percebi que havia estabelecido um padrão muito alto.",
     "Mude o objetivo de “escrever” em vez de “escrever bem”, e a pressão desaparecerá instantaneamente.",
     "Os conteúdos escritos são variados: o que comi hoje, um pequeno problema no trabalho e uma frase que vi.",
     "A maior mudança depois de perseverar é que minhas expressões ficaram mais suaves e a redação de relatórios semanais e o envio de mensagens ficaram mais organizados.",
     "Se quiser começar, é recomendável começar com 100 palavras, fechá-lo quando terminar de escrever e não voltar atrás e alterá-lo."
    ]
   },
   "p3": {
    "title": "Construa um blog pessoal do zero: registros de armadilhas",
    "summary": "Nome de domínio, hospedagem, construção, implantação, registro passo a passo dos problemas e soluções que encontrei na construção deste blog.",
    "body": [
     "Há três anos que penso em começar um blog e finalmente comecei este ano.",
     "O nome de domínio é adquirido do registrador e transferido para a plataforma de hospedagem, o que leva menos de meia hora.",
     "A armadilha mais longa foi que o certificado HTTPS não entrou em vigor e demorou mais de dez minutos para ser emitido automaticamente.",
     "Outra armadilha era que o tamanho da fonte na versão móvel era muito pequeno, o que foi resolvido posteriormente com a adição de uma janela de visualização e pontos de interrupção responsivos.",
     "Sugestão: execute-o primeiro e depois otimize-o lentamente. Não fique preso à estrutura no início."
    ]
   },
   "p8": {
    "title": "Ao tirar fotos com o celular, a composição é mais importante que o equipamento",
    "summary": "Você pode tirar boas fotos sem câmera. Deixe-me compartilhar algumas das minhas dicas comuns de fotografia em celulares.",
    "body": [
     "Muitas pessoas pensam que a razão pela qual as fotos não são bonitas é porque o seu telemóvel não é bom o suficiente. Na verdade, 90% do problema está na composição.",
     "A primeira dica: ative as linhas da grade e coloque o assunto na terceira linha. A imagem ficará imediatamente mais confortável.",
     "A segunda dica: encontre clientes potenciais. Até mesmo um galho ou moldura de janela pode dar à foto uma aparência em camadas.",
     "A terceira dica: agache-se e tire fotos, mude o ângulo de visão e você poderá tirar fotos de lugares comuns com uma sensação de frescor.",
     "A quarta dica: esperar pela luz. A luz da manhã e da noite é a mais suave e evite ao máximo o sol do meio-dia.",
     "A última: tire mais algumas fotos e apague 90% delas depois de tirá-las. Apenas mantenha aquela foto."
    ]
   },
   "p9": {
    "title": "Leia algumas notas de \"Por Dentro da Matéria\"",
    "summary": "Este é um livro sobre o governo local e a operação econômica da China. Depois de lê-lo, ganhei uma nova compreensão de muitas notícias.",
    "body": [
     "O que mais me impressionou neste livro é que ele não se apressa em julgar, mas primeiro explica claramente como as coisas funcionam.",
     "O livro fala sobre financiamento de terras, promoção de investimentos e investimento governamental. Muitas notícias que antes eram incompreensíveis foram imediatamente compreendidas.",
     "A frase que mais me impressionou: Só entendendo a situação atual podemos discutir mudanças.",
     "O autor fez uma leitura extensa no final de cada capítulo. Segui a lista de livros e encontrei mais dois livros e ganhei muito.",
     "Recomendado a amigos interessados ​​em economia e desenvolvimento urbano, não é uma leitura enfadonha."
    ]
   },
   "p4": {
    "title": "Fui para West Lake no fim de semana",
    "summary": "O Lago Oeste em um dia nublado também tem sua beleza, então vou registrar algumas fotos e humores aleatórios.",
    "body": [
     "Saí às seis horas da manhã de sábado. Havia apenas idosos fazendo exercícios matinais e alguns pombos à beira do Lago Oeste.",
     "Não há sol em um dia nublado, mas a superfície do lago é como um pedaço de vidro fosco e as sombras das montanhas ao longe são tênues.",
     "Tirei dezenas de fotos, mas no final fiquei satisfeito com apenas três.",
     "Às vezes, desacelerar e dar um passeio pode aliviar mais o estresse do que ficar folheando o telefone o dia todo."
    ]
   },
   "p10": {
    "title": "Introdução ao layout CSS Grid: começando com o layout de três colunas",
    "summary": "Use Grid para reescrever o layout clássico de três colunas e esclarecer o uso de grid-template-areas.",
    "body": [
     "No passado, ao escrever um layout de três colunas, você tinha que usar o aninhamento float ou flex, mas usar Grid requer apenas algumas linhas.",
     "Primeiro escreva display:grid no contêiner e, em seguida, use grid-template-columns para definir a largura das três colunas.",
     "grid-template-areas é meu recurso favorito: desenhe layouts com texto e entenda-os rapidamente.",
     "Use espaço para controlar o espaçamento, eliminando a necessidade de escrever margens para elementos filhos.",
     "A capacidade de resposta também é simples: basta substituir grid-template-areas na consulta de mídia pela disposição superior e inferior.",
     "O suporte do navegador já é muito bom e novos projetos podem ser usados ​​com confiança."
    ]
   },
   "p11": {
    "title": "Como organizar o tempo ao trabalhar sozinho em um projeto?",
    "summary": "Sem a pressão do chefe ou dos colegas, como concluir o projeto?",
    "body": [
     "O maior inimigo de quem trabalha em um projeto não é a dificuldade técnica, mas sim a falta de fiscalização.",
     "Meu método é dividir grandes objetivos em pequenas tarefas que podem ser concluídas em 30 minutos por dia e escrevê-las em post-its.",
     "Faça primeiro a coisa mais difícil todos os dias e depois permita-se pescar depois de terminar.",
     "Se você não mexer no código no fim de semana, voltará na segunda-feira com mais ideias.",
     "Outra dica: torne o progresso público. Publique o progresso para que alguém possa assistir e será menos provável que fique inacabado."
    ]
   },
   "p12": {
    "title": "Adicione um quadro de mensagens ao seu blog: do design ao lançamento",
    "summary": "Uma pequena função aparentemente simples, que questões devem ser consideradas na implementação real?",
    "body": [
     "Os requisitos do quadro de mensagens são muito simples: insira o nome e o conteúdo, clique em publicar e ele será exibido abaixo.",
     "O back-end usa POST /api/guestbook para receber, verificar se não está vazio e o comprimento e armazená-lo em um arquivo JSON.",
     "O front-end deve ser exibido de forma otimista primeiro ou esperar o retorno do back-end? Optei por aguardar o retorno, foi simples e confiável.",
     "Proteja-se também contra XSS: todo o conteúdo da mensagem deve ter escape antes da renderização e não pode ser escrito diretamente como innerHTML.",
     "O quadro de mensagens não está paginado por enquanto. Iremos adicioná-lo quando houver mais mensagens.",
     "Funções pequenas também devem considerar situações de falha: quando a rede é desconectada, os usuários devem ser avisados ​​e não podem falhar silenciosamente."
    ]
   }
  },
  "about": [
   "Olá, sou Da Feiyu, engenheiro front-end que trabalha em Hangzhou. Gosto de simplificar as coisas complexas e também gosto de andar com minha câmera nos finais de semana.",
   "Este blog é usado para registrar minhas notas de estudo, revisões de projetos e alguns fragmentos de vida. Se o conteúdo for útil para você, deixe uma mensagem para comunicação."
  ],
  "projects": [
   [
    "Sistema de blog pessoal",
    "Backend Node.js de dependência zero + frontend HTML nativo, suporta artigos, arquivos e painéis de mensagens."
   ],
   [
    "Gadget de compactação de imagem",
    "O navegador compacta imagens localmente sem carregá-las no servidor e oferece suporte à exportação em lote."
   ],
   [
    "lista de tarefas diárias",
    "Uma ferramenta de tarefas minimalista, os dados são armazenados localmente e podem ser usados ​​imediatamente após serem abertos."
   ]
  ],
  "skills": [
   "HTML/CSS",
   "JavaScript",
   "Node.js",
   "Design de interface do usuário"
  ],
  "changelog": [
   "Comutação multilíngue (20 idiomas, suporta RTL), reconstrução de interface (nova navegação, grade de cartão, página inicial gradiente), rótulo de estatísticas da página inicial.",
   "Revisão do banner gradiente da página inicial, capa colorida do artigo, classificação de leitura TOP5, nuvem de tags, coleção de artigos e filtragem de coleção, leitura recente, ajuste de tamanho de texto em três níveis, estatísticas de leitura de artigos, pressione / para pesquisar rapidamente.",
   "Nova página inicial (saudação, frase de hoje, emblema da versão), barra de anúncio de rolagem na parte superior, três conjuntos de cores de tema (índigo/turquesa/laranja quente), barra de progresso de leitura, estimativa de tempo de leitura, curtidas de artigos, leitura aleatória de um artigo, artigo anterior/próximo artigo, copiar link do artigo e estatísticas do site.",
   "O blog está online e oferece suporte a artigos, pesquisa, filtragem de tags, arquivamento, painéis de mensagens e temas claros e escuros."
  ],
  "quotes": [
   "Não tenha pressa, é mais rápido.",
   "Viver bem hoje é o melhor plano.",
   "É mais fácil começar escrevendo do que pensando.",
   "Menos é mais, simples é o mais difícil.",
   "Ler um bom livro é melhor do que ficar folheando o telefone o dia todo.",
   "Execute-o primeiro e depois otimize-o lentamente.",
   "A vida não é esperar a tempestade passar, é aprender a dançar na chuva.",
   "Toda persistência acabará por se transformar em luz."
  ],
  "greet": [
   "Bom dia",
   "boa tarde",
   "boa tarde",
   "Boa noite",
   "Já é tarde da noite"
  ],
  "tags": [
   "front-end",
   "Tutorial",
   "Vida",
   "ler",
   "Ensaio"
  ],
  "misc": {
   "announce": "🎉 Blog v4.0.0 Nova revisão: alternância multilíngue (20 idiomas) · Nova interface · Grade de artigos · Barra de progresso de leitura · Coleção de artigos · Classificação de leitura · Nuvem de tags",
   "hint_online": "Backend conectado · Artigos e comentários são sincronizados em tempo real",
   "hint_offline": "Modo offline · Os dados são salvos apenas no navegador local",
   "stat_tpl": "Total de {n} artigos · {c} palavras · Última atualização {d}",
   "readtime_tpl": "Cerca de {n} minutos",
   "views_tpl": "👁 {n} vezes lidas",
   "year_tpl": "{y} anos ({n} artigos)",
   "reader_meta_tpl": "{date} · {tag} · Cerca de {n} minutos · {c} palavras",
   "empty_search": "Nenhum artigo relevante encontrado, tente alterar as palavras-chave ~",
   "empty_recent": "Nenhum registro de leitura ainda ~",
   "empty_rank": "Ainda não há dados",
   "empty_tags": "Ainda não há tags",
   "toast_guest_empty": "Escreva algum conteúdo primeiro e depois publique-o",
   "toast_guest_ok": "Mensagem postada com sucesso",
   "toast_guest_fail": "Falha na publicação, tente novamente mais tarde",
   "toast_guest_local": "Mensagem postada com sucesso (somente nesta máquina)",
   "toast_like": "Obrigado pelo like",
   "toast_unlike": "Como cancelado",
   "toast_fav": "Coletado",
   "toast_unfav": "Favoritos cancelados",
   "toast_font": "Tamanho da fonte: {n}px",
   "toast_link": "Link do artigo copiado",
   "toast_email": "O e-mail foi copiado: {e}",
   "toast_email_fail": "Falha na cópia, o endereço de e-mail é: {e}",
   "toast_share": "O navegador atual não suporta compartilhamento, basta copiar o link na barra de endereço",
   "contact_email": "✉️ E-mail",
   "contact_copy_email": "📋 Copiar e-mail",
   "contact_share": "🔗 Compartilhe esta página"
  }
 },
 "it": {
  "posts": {
   "p1": {
    "title": "Usa i CSS nativi per effettuare un bellissimo cambio di tema",
    "summary": "Senza introdurre alcuna libreria, utilizzando solo variabili CSS e un po' di JavaScript, puoi ottenere un passaggio fluido tra temi chiari e scuri.",
    "body": [
     "Molte persone pensano che il cambio di tema richieda un framework, ma in realtà le variabili CSS native possono farlo.",
     "Passaggio 1: Definisci tutti i colori come variabili in :root, come colore di sfondo, colore del testo e colore del bordo.",
     "Passaggio 2: appendi un attributo data-theme su html e scrivi una variabile che sovrascrive html[data-theme=dark].",
     "Passaggio 3: modifica questo attributo solo quando cambi e memorizzalo in localStorage in modo che non vada perso dopo l'aggiornamento.",
     "Infine, aggiungi una combinazione di colori preferita e potrai seguire il sistema durante la tua prima visita. L'intero processo richiede meno di cinquanta righe di codice."
    ]
   },
   "p5": {
    "title": "Ho scritto un backend per blog a dipendenza zero utilizzando Node",
    "summary": "Non è necessario utilizzare Express o installare alcun pacchetto, basta utilizzare il modulo http fornito con Node per creare un backend del blog utilizzabile.",
    "body": [
     "All'inizio volevo installare Express, ma in seguito ho scoperto che le mie esigenze erano molto semplici: leggere articoli, inviare messaggi e tornare alle pagine statiche.",
     "I tre moduli http, fs e path forniti con Node sono completamente sufficienti, eliminando la necessità di node_modules e aggiornamenti delle dipendenze.",
     "Prestare attenzione al problema del path traversal per i file statici: dopo aver normalizzato il percorso della richiesta, è necessario verificare che sia ancora nella directory pubblica.",
     "I dati vengono archiviati direttamente nei file JSON. Durante la scrittura, scrivere prima il file temporaneo e poi rinominarlo per evitare il danneggiamento dei dati a causa di un'interruzione di corrente durante la scrittura.",
     "L'interfaccia segue lo stile REST: GET lista, GET singolo, POST per aggiungere, DELETE per eliminare. Il codice di stato dovrebbe essere 201 se deve essere 201 e 404 se deve essere 404.",
     "L'intero backend è lungo meno di 300 righe e può essere letto chiaramente. Basta copiare una cartella durante la distribuzione."
    ]
   },
   "p6": {
    "title": "Controllo rapido dei comandi Git comunemente usati: 10 che uso ogni giorno",
    "summary": "Dallo stato al rebase, compila un elenco di comandi Git che digiti ogni giorno.",
    "body": [
     "git status: non esiste un comando che venga digitato di più ogni giorno. Basta digitarlo e saprai dove si trova adesso e cosa è stato cambiato.",
     "git add -p: seleziona le modifiche da inviare per blocco per evitare di inviare insieme il codice di debug.",
     "git commit -m: scrivi chiaramente \"cosa hai fatto e perché\" nelle informazioni di invio. Ti ringrazierai tre mesi dopo.",
     "git pull --rebase: usa rebase quando estrai il codice e la cronologia degli invii sarà una linea retta e pulita.",
     "git log --oneline --graph: guarda il grafico dei commit, che è molto intuitivo durante la risoluzione dei problemi.",
     "git stash: un salvatore quando tagli temporaneamente un ramo e non vuoi inviare un prodotto finito a metà.",
     "git diff / git diff --staged: da leggere prima di inviare per evitare che i file errati vengano corretti.",
     "git reset --soft HEAD~1: annulla l'ultimo commit ma mantiene le modifiche. È molto utile modificare le informazioni sul commit.",
     "git revert: non utilizzare reset per commit che sono stati inviati all'estremità remota. È più sicuro usare il ripristino.",
     "git switch -c: crea un nuovo ramo e cambia ramo, con una semantica più chiara rispetto al checkout."
    ]
   },
   "p2": {
    "title": "La mia lista dei libri del 2026",
    "summary": "Ho letto 18 libri quest'anno. Vorrei scegliere i 5 libri più consigliati e parlare dei cambiamenti che mi hanno portato.",
    "body": [
     "Il piccolo obiettivo che mi ero prefissato quest'anno era leggere 15 libri, e ho superato l'obiettivo arrivando a 18 libri.",
     "I cinque libri più consigliati: \"Essere dentro la cosa\", \"Breve storia dell'umanità\", \"La scrittura\", \"Il coraggio di essere antipatici\" e \"Principi\".",
     "Il vantaggio più grande derivante dalla lettura non è la quantità di conoscenze che riesci a ricordare, ma il modo in cui puoi guardare i problemi da più angolazioni quando li incontri.",
     "L'anno prossimo voglio provare a scrivere una nota di lettura ogni mese per costringermi a produrre."
    ]
   },
   "p7": {
    "title": "Perché ho iniziato a scrivere 300 parole al giorno",
    "summary": "Scrivere non è un talento, è un’abitudine. Registra come ti senti dopo aver scritto 300 parole al giorno per tre mesi.",
    "body": [
     "Tre mesi fa mi sono posta una piccola regola: scrivere 300 parole ogni giorno. Puoi scrivere qualsiasi cosa, ma non puoi non scrivere.",
     "All'inizio è stato molto doloroso. Rimasi seduto a lungo al tavolo e non potei trattenere una parola. Più tardi mi sono reso conto che avevo fissato uno standard troppo alto.",
     "Cambia l'obiettivo in \"scrivilo\" invece di \"scrivilo bene\" e la pressione scomparirà all'istante.",
     "I contenuti scritti sono vari: cosa ho mangiato oggi, un piccolo problema sul lavoro e una frase che ho visto.",
     "Il cambiamento più grande dopo aver perseverato è che le mie espressioni sono diventate più fluide e scrivere rapporti settimanali e inviare messaggi è più organizzato.",
     "Se vuoi iniziare, ti consigliamo di iniziare con 100 parole, chiuderle quando finisci di scrivere e non tornare indietro e cambiarle."
    ]
   },
   "p3": {
    "title": "Costruisci un blog personale da zero: record di insidie",
    "summary": "Nome di dominio, hosting, costruzione, distribuzione, registrazione passo passo dei problemi e delle soluzioni che ho riscontrato durante la creazione di questo blog.",
    "body": [
     "Erano tre anni che pensavo di aprire un blog e finalmente quest'anno l'ho aperto.",
     "Il nome di dominio viene acquistato dal registrar e trasferito alla piattaforma di hosting, operazione che richiede meno di mezz'ora.",
     "Il problema più lungo è stato che il certificato HTTPS non ha avuto effetto e ci sono voluti più di dieci minuti per l'emissione automatica.",
     "Un'altra trappola era che la dimensione del carattere nella versione mobile era troppo piccola, cosa che è stata risolta in seguito aggiungendo viewport e punti di interruzione reattivi.",
     "Suggerimento: eseguilo prima e poi ottimizzalo lentamente. Non rimanere bloccato sulla struttura all'inizio."
    ]
   },
   "p8": {
    "title": "Quando si scattano foto con il cellulare, la composizione è più importante dell'attrezzatura",
    "summary": "Puoi scattare belle foto senza una macchina fotografica. Vorrei condividere alcuni dei miei consigli più comuni sulla fotografia con il cellulare.",
    "body": [
     "Molte persone pensano che il motivo per cui le foto non sono belle sia perché il loro cellulare non è abbastanza buono. In effetti, il 90% del problema risiede nella composizione.",
     "Il primo consiglio: attiva le linee della griglia e posiziona il soggetto sulla terza riga. L'immagine diventerà immediatamente più confortevole.",
     "Il secondo consiglio: trova potenziali clienti. Anche un ramo o la cornice di una finestra possono conferire a una foto un aspetto stratificato.",
     "Il terzo consiglio: accovacciati e scatta foto, cambia l'angolo di visuale e potrai scattare foto di luoghi comuni con un senso di freschezza.",
     "Il quarto consiglio: aspettare la luce. La luce al mattino e alla sera è la più morbida, ed evitare il più possibile il sole di mezzogiorno.",
     "L'ultima: scatta qualche altra foto ed eliminane il 90% dopo averle scattate. Conserva solo quella foto."
    ]
   },
   "p9": {
    "title": "Leggi alcuni appunti da \"Dentro la materia\"",
    "summary": "Questo è un libro sul governo locale e sul funzionamento economico della Cina. Dopo averlo letto, ho acquisito una nuova comprensione di molte notizie.",
    "body": [
     "Ciò che più mi ha colpito di questo libro è che non si affretta a giudicare, ma prima spiega chiaramente come funzionano le cose.",
     "Il libro parla di finanza fondiaria, promozione degli investimenti e investimenti pubblici. Molte notizie prima incomprensibili sono state immediatamente comprese.",
     "La frase che mi ha colpito di più: Solo comprendendo la situazione attuale si può discutere di cambiamenti.",
     "L'autore ha dato una lettura estesa alla fine di ogni capitolo. Ho seguito l'elenco dei libri e ho trovato altri due libri e ho guadagnato molto.",
     "Consigliato agli amici interessati all'economia e allo sviluppo urbano, non è una lettura noiosa."
    ]
   },
   "p4": {
    "title": "Sono andato al Lago dell'Ovest nel fine settimana",
    "summary": "Anche il Lago dell'Ovest in una giornata nuvolosa ha la sua bellezza, quindi registrerò alcune foto e stati d'animo casuali.",
    "body": [
     "Sabato mattina sono uscito alle sei. C'erano solo anziani che facevano esercizi mattutini e qualche piccione vicino al Lago dell'Ovest.",
     "Non c'è il sole in una giornata nuvolosa, ma la superficie del lago è come un pezzo di vetro smerigliato e le ombre delle montagne in lontananza sono deboli.",
     "Ho scattato decine di foto, ma alla fine mi sono accontentato solo di tre.",
     "A volte rallentare e fare una passeggiata può alleviare lo stress più che scorrere il telefono tutto il giorno."
    ]
   },
   "p10": {
    "title": "Iniziare con il layout della griglia CSS: iniziare con il layout a tre colonne",
    "summary": "Utilizza Grid per riscrivere il classico layout a tre colonne e chiarire l'utilizzo delle aree del modello di griglia.",
    "body": [
     "In passato, quando si scriveva un layout a tre colonne, era necessario utilizzare l'annidamento float o flex, ma l'utilizzo di Grid richiede solo poche righe.",
     "Per prima cosa scrivi display:grid nel contenitore, quindi usa grid-template-columns per impostare la larghezza delle tre colonne.",
     "grid-template-areas è la mia funzionalità preferita: disegna layout con testo e capiscili a colpo d'occhio.",
     "Utilizza lo spazio per controllare la spaziatura, eliminando la necessità di scrivere margini per gli elementi figlio.",
     "Anche la reattività è semplice: basta sostituire le aree del modello di griglia nella query multimediale con la disposizione in alto e in basso.",
     "Il supporto del browser è già molto buono e i nuovi progetti possono essere utilizzati con sicurezza."
    ]
   },
   "p11": {
    "title": "Come organizzare il tempo quando si lavora da soli su un progetto?",
    "summary": "Senza sollecitazioni da parte del capo o dei colleghi, come si può completare il progetto?",
    "body": [
     "Il più grande nemico di chi lavora ad un progetto non è la difficoltà tecnica, ma la mancanza di supervisione.",
     "Il mio metodo è scomporre i grandi obiettivi in ​​piccoli compiti che possono essere completati in 30 minuti al giorno e scriverli su foglietti adesivi.",
     "Ogni giorno fai prima la cosa più difficile e poi permettiti di pescare dopo averla finita.",
     "Se non tocchi il codice durante il fine settimana, tornerai lunedì con altre idee.",
     "Altro consiglio: rendere pubblici i progressi. Pubblica i progressi in modo che qualcuno possa guardarli e sarà meno probabile che rimanga incompiuto."
    ]
   },
   "p12": {
    "title": "Aggiungi una bacheca al tuo blog: dalla progettazione al lancio",
    "summary": "Una piccola funzione apparentemente semplice, quali problemi dovrebbero essere considerati nell'effettiva implementazione?",
    "body": [
     "I requisiti della bacheca sono molto semplici: inserisci il nome e il contenuto, fai clic su Pubblica e verrà visualizzato di seguito.",
     "Il backend utilizza POST /api/guestbook per ricevere, verificare che non sia vuoto e di lunghezza e archiviarlo in un file JSON.",
     "Il front-end dovrebbe essere visualizzato prima in modo ottimistico o attendere il ritorno del back-end? Ho scelto di aspettare il reso, è stato semplice e affidabile.",
     "Attenzione anche a XSS: tutto il contenuto del messaggio deve essere sottoposto a escape prima del rendering e non può essere scritto direttamente come innerHTML.",
     "La bacheca non è impaginata per il momento. Lo aggiungeremo quando ci saranno più messaggi.",
     "Le piccole funzioni devono considerare anche le situazioni di guasto: quando la rete è disconnessa, gli utenti devono essere avvisati e non possono fallire silenziosamente."
    ]
   }
  },
  "about": [
   "Ciao, sono Da Feiyu, un ingegnere front-end che lavora a Hangzhou. Mi piace rendere semplici le cose complesse e mi piace anche passeggiare con la mia macchina fotografica nei fine settimana.",
   "Questo blog viene utilizzato per registrare i miei appunti di studio, le revisioni dei progetti e alcuni frammenti di vita. Se il contenuto ti è stato utile lascia un messaggio per comunicarlo."
  ],
  "projects": [
   [
    "Sistema di blog personale",
    "Backend Node.js a dipendenza zero + frontend HTML nativo, supporta articoli, archivi e bacheche."
   ],
   [
    "Gadget per la compressione delle immagini",
    "Il browser comprime le immagini localmente senza caricarle sul server e supporta l'esportazione in batch."
   ],
   [
    "lista quotidiana delle cose da fare",
    "Uno strumento minimalista, i dati vengono archiviati localmente e possono essere utilizzati immediatamente dopo averlo aperto."
   ]
  ],
  "skills": [
   "HTML/CSS",
   "JavaScript",
   "Node.js",
   "Progettazione dell'interfaccia utente"
  ],
  "changelog": [
   "Commutazione multilingue (20 lingue, supporta RTL), ricostruzione dell'interfaccia (nuova navigazione, griglia delle carte, home page gradiente), etichetta statistica della home page.",
   "Revisione del banner con gradiente della home page, copertina a colori dell'articolo, classifica di lettura TOP5, tag cloud, raccolta di articoli e filtro delle raccolte, lettura recente, regolazione della dimensione del testo a tre livelli, statistiche di lettura degli articoli, premi / per cercare rapidamente.",
   "Nuova home page (saluti, frase di oggi, badge della versione), barra degli annunci a scorrimento in alto, tre set di colori del tema (indaco/turchese/arancione caldo), barra di avanzamento della lettura, stima del tempo di lettura, articoli preferiti, lettura casuale di un articolo, articolo precedente/articolo successivo, copia collegamento articolo e statistiche del sito.",
   "Il blog è online e supporta articoli, ricerca, filtro dei tag, archiviazione, bacheche e temi chiari e scuri."
  ],
  "quotes": [
   "Prenditi il ​​tuo tempo, è più veloce.",
   "Vivere bene oggi è il piano migliore.",
   "È più facile iniziare scrivendolo che riflettendoci a fondo.",
   "Meno è di più, semplice è il più difficile.",
   "Leggere un buon libro è meglio che scorrere il telefono tutto il giorno.",
   "Eseguilo prima, quindi ottimizzalo lentamente.",
   "La vita non è aspettare che passi la tempesta, ma imparare a ballare sotto la pioggia.",
   "Tutta la persistenza alla fine si trasformerà in luce."
  ],
  "greet": [
   "Buongiorno",
   "Buon pomeriggio",
   "Buon pomeriggio",
   "Buonasera",
   "È notte fonda"
  ],
  "tags": [
   "fine frontale",
   "Esercitazione",
   "Vita",
   "Leggere",
   "Saggio"
  ],
  "misc": {
   "announce": "🎉 Blog v4.0.0 Nuova revisione: cambio multilingue (20 lingue) · Nuova interfaccia · Griglia articoli · Barra di avanzamento lettura · Raccolta articoli · Classifica lettura · Tag cloud",
   "hint_online": "Backend connesso · Articoli e commenti sono sincronizzati in tempo reale",
   "hint_offline": "Modalità offline · I dati vengono salvati solo nel browser locale",
   "stat_tpl": "Totale {n} articoli · {c} parole · Ultimo aggiornamento {d}",
   "readtime_tpl": "Circa {n} minuti",
   "views_tpl": "👁 {n} volte letto",
   "year_tpl": "{y} anni ({n} articoli)",
   "reader_meta_tpl": "{date} · {tag} · Circa {n} minuti · {c} parole",
   "empty_search": "Nessun articolo pertinente trovato, prova a cambiare le parole chiave~",
   "empty_recent": "Nessun record di lettura ancora ~",
   "empty_rank": "Nessun dato ancora",
   "empty_tags": "Nessun tag ancora",
   "toast_guest_empty": "Scrivi prima del contenuto e poi pubblicalo",
   "toast_guest_ok": "Messaggio pubblicato con successo",
   "toast_guest_fail": "Pubblicazione non riuscita, riprova più tardi",
   "toast_guest_local": "Messaggio pubblicato correttamente (solo questa macchina)",
   "toast_like": "Grazie per il mi piace",
   "toast_unlike": "Come cancellato",
   "toast_fav": "Raccolto",
   "toast_unfav": "Preferiti cancellati",
   "toast_font": "Dimensione carattere: {n}px",
   "toast_link": "Collegamento all'articolo copiato",
   "toast_email": "L'e-mail è stata copiata: {e}",
   "toast_email_fail": "Copia non riuscita, l'indirizzo email è: {e}",
   "toast_share": "Il browser corrente non supporta la condivisione, basta copiare il collegamento nella barra degli indirizzi",
   "contact_email": "✉️ E-mail",
   "contact_copy_email": "📋 Copia l'e-mail",
   "contact_share": "🔗 Condividi questa pagina"
  }
 },
 "ar": {
  "posts": {
   "p1": {
    "title": "استخدم CSS الأصلي لإجراء تبديل جميل للموضوع",
    "summary": "بدون تقديم أي مكتبات، باستخدام متغيرات CSS والقليل من JavaScript فقط، يمكنك تحقيق التبديل السلس بين السمات الفاتحة والداكنة.",
    "body": [
     "يعتقد الكثير من الناس أن تبديل القوالب يتطلب إطار عمل، ولكن في الواقع، يمكن لمتغيرات CSS الأصلية القيام بذلك.",
     "الخطوة 1: تحديد كافة الألوان كمتغيرات في :root، مثل لون الخلفية ولون النص ولون الحدود.",
     "الخطوة 2: قم بتعليق سمة data-theme على html، واكتب تجاوز متغير لـ html[data-theme=dark].",
     "الخطوة 3: قم بتغيير هذه السمة فقط عند التبديل وقم بتخزينها في localStorage حتى لا يتم فقدها بعد التحديث.",
     "وأخيرًا، أضف نظام الألوان المفضل، ويمكنك متابعة النظام في زيارتك الأولى. تستغرق العملية برمتها أقل من خمسين سطرًا من التعليمات البرمجية."
    ]
   },
   "p5": {
    "title": "لقد كتبت واجهة خلفية للمدونة خالية من التبعية باستخدام Node",
    "summary": "لا حاجة لاستخدام Express أو تثبيت أي حزم، ما عليك سوى استخدام وحدة http التي تأتي مع Node لإنشاء واجهة خلفية للمدونة قابلة للاستخدام.",
    "body": [
     "في البداية كنت أرغب في تثبيت Express، لكنني وجدت لاحقًا أن احتياجاتي كانت بسيطة جدًا: قراءة المقالات وإرسال الرسائل والعودة إلى الصفحات الثابتة.",
     "الوحدات الثلاث http وfs والمسار التي تأتي مع Node كافية تمامًا، مما يلغي الحاجة إلى وحدات العقدة وتحديثات التبعية.",
     "انتبه إلى مشكلة اجتياز المسار للملفات الثابتة: بعد تطبيع مسار الطلب، يجب عليك التحقق من أنه لا يزال في الدليل العام.",
     "يتم تخزين البيانات مباشرة في ملفات JSON. عند الكتابة، قم بكتابة الملف المؤقت أولاً ثم قم بإعادة تسميته لتجنب تلف البيانات بسبب انقطاع التيار الكهربائي أثناء الكتابة.",
     "تتبع الواجهة نمط REST: GET list، GET Single، POST للإضافة، DELETE للحذف. يجب أن يكون رمز الحالة 201 إذا كان ينبغي أن يكون 201، و404 إذا كان ينبغي أن يكون 404.",
     "يبلغ طول الواجهة الخلفية بأكملها أقل من 300 سطر ويمكن قراءتها بوضوح. ما عليك سوى نسخ مجلد عند النشر."
    ]
   },
   "p6": {
    "title": "فحص سريع لأوامر Git شائعة الاستخدام: 10 أستخدمها كل يوم",
    "summary": "من الحالة إلى إعادة الأساس، قم بتجميع قائمة بأوامر Git التي تكتبها كل يوم.",
    "body": [
     "حالة git: لا يوجد أمر واحد تتم كتابته كثيرًا كل يوم. فقط اكتبه وستعرف مكانه الآن وما الذي تغير.",
     "git add -p: حدد التغييرات التي سيتم إرسالها عن طريق الكتلة لتجنب إرسال تعليمات برمجية لتصحيح الأخطاء معًا.",
     "git Commit -m: اكتب بوضوح \"ماذا فعلت ولماذا\" في معلومات الإرسال. سوف تشكرك بعد ثلاثة أشهر.",
     "git pull --rebase: استخدم rebase عند سحب التعليمات البرمجية، وسيكون سجل الإرسال خطًا مستقيمًا نظيفًا.",
     "git log --oneline --graph: انظر إلى الرسم البياني للالتزام، وهو أمر بديهي للغاية عند استكشاف المشكلات وإصلاحها.",
     "git stash: المنقذ عندما تقطع فرعًا مؤقتًا ولا ترغب في إرسال منتج غير مكتمل.",
     "git diff / git diff --staged: يجب القراءة قبل الإرسال لمنع تصحيح الملفات الخاطئة.",
     "إعادة تعيين git --soft HEAD~1: التراجع عن الالتزام الأخير مع الاحتفاظ بالتغييرات. من المفيد جدًا تغيير معلومات الالتزام.",
     "git revert: لا تستخدم إعادة التعيين للالتزامات التي تم دفعها إلى النهاية البعيدة. إنه أكثر أمانا لاستخدام العودة.",
     "git Switch -c: إنشاء فرع جديد وتبديل الفروع، مع دلالات أكثر وضوحًا من الخروج."
    ]
   },
   "p2": {
    "title": "قائمة كتبي 2026",
    "summary": "قرأت 18 كتابا هذا العام. أرغب في اختيار الكتب الخمسة الموصى بها والتحدث عن التغييرات التي أحدثتها لي.",
    "body": [
     "الهدف الصغير الذي حددته لنفسي هذا العام كان قراءة 15 كتابًا، وقد تجاوزت الهدف إلى 18 كتابًا.",
     "الكتب الخمسة الأكثر توصية: \"الوجود داخل الشيء\"، \"موجز لتاريخ الإنسانية\"، \"الكتابة\"، \"الشجاعة التي لا تحبها\"، و\"المبادئ\".",
     "إن المكسب الأكبر من القراءة ليس مقدار المعرفة التي يمكنك تذكرها، ولكن كيف يمكنك النظر إلى المشكلات من زوايا أكثر عندما تواجهها.",
     "في العام المقبل، أريد أن أحاول كتابة مذكرة قراءة كل شهر لإجبار نفسي على الإخراج."
    ]
   },
   "p7": {
    "title": "لماذا بدأت بكتابة 300 كلمة يوميا",
    "summary": "الكتابة ليست موهبة، بل عادة. سجل ما تشعر به بعد كتابة 300 كلمة يوميًا لمدة ثلاثة أشهر.",
    "body": [
     "منذ ثلاثة أشهر، وضعت لنفسي قاعدة صغيرة: أكتب 300 كلمة كل يوم. يمكنك أن تكتب أي شيء، لكن لا يمكنك ألا تكتب.",
     "كان الأمر مؤلمًا جدًا في البداية. جلست على الطاولة لفترة طويلة ولم أستطع كبح كلمة واحدة. أدركت لاحقًا أنني قد حددت مستوى مرتفعًا جدًا.",
     "غيّر الهدف إلى \"اكتبه\" بدلاً من \"اكتبه جيداً\"، وسيختفي الضغط على الفور.",
     "وتتنوع المحتويات المكتوبة: ما أكلته اليوم، ومشكلة صغيرة في العمل، وجملة رأيتها.",
     "التغيير الأكبر بعد المثابرة هو أن تعبيراتي أصبحت أكثر سلاسة، وكتابة التقارير الأسبوعية وإرسال الرسائل أكثر تنظيما.",
     "إذا كنت تريد أن تبدأ، فمن المستحسن أن تبدأ بـ 100 كلمة، وتغلقها عند الانتهاء من الكتابة، ولا ترجع وتغيرها."
    ]
   },
   "p3": {
    "title": "أنشئ مدونة شخصية من الصفر: سجلات المزالق",
    "summary": "اسم النطاق، الاستضافة، الإنشاء، النشر، سجل خطوة بخطوة للمشكلات والحلول التي واجهتها عند إنشاء هذه المدونة.",
    "body": [
     "لقد كنت أفكر في إنشاء مدونة لمدة ثلاث سنوات، وأخيراً بدأت ذلك هذا العام.",
     "يتم شراء اسم النطاق من المسجل ونقله إلى منصة الاستضافة، وهو ما يستغرق أقل من نصف ساعة.",
     "وكان المأزق الأطول هو أن شهادة HTTPS لم تدخل حيز التنفيذ، واستغرق إصدارها تلقائيًا أكثر من عشر دقائق.",
     "وكان المأزق الآخر هو أن حجم الخط في نسخة الهاتف المحمول كان صغيرًا جدًا، وهو ما تم حله لاحقًا عن طريق إضافة إطار عرض ونقاط توقف سريعة الاستجابة.",
     "الاقتراح: قم بتشغيله أولاً، ثم قم بتحسينه ببطء. لا تتوقف عن الإطار في البداية."
    ]
   },
   "p8": {
    "title": "عند التقاط الصور بالهاتف المحمول، يكون التكوين أكثر أهمية من المعدات",
    "summary": "يمكنك التقاط صور جيدة بدون كاميرا. اسمحوا لي أن أشارك بعض النصائح الشائعة الخاصة بالتصوير الفوتوغرافي بالهاتف المحمول.",
    "body": [
     "يعتقد الكثير من الناس أن السبب وراء عدم ظهور الصور بشكل جيد هو أن هواتفهم المحمولة ليست جيدة بما يكفي. في الواقع، 90% من المشكلة تكمن في التركيبة.",
     "النصيحة الأولى: قم بتشغيل خطوط الشبكة ووضع الموضوع على السطر الثالث. سوف تصبح الصورة أكثر راحة على الفور.",
     "النصيحة الثانية: ابحث عن الآفاق. حتى الفرع أو إطار النافذة يمكن أن يمنح الصورة مظهرًا متعدد الطبقات.",
     "النصيحة الثالثة: اجلس في وضع القرفصاء والتقط الصور، وقم بتغيير زاوية الرؤية، ويمكنك التقاط صور لأماكن عادية مع الشعور بالانتعاش.",
     "النصيحة الرابعة : انتظار النور . يكون الضوء في الصباح والمساء هو الأضعف، وتجنب شمس الظهيرة قدر الإمكان.",
     "الخطوة الأخيرة: التقط المزيد من الصور واحذف 90% منها بعد التقاطها. فقط احتفظ بتلك الصورة الواحدة."
    ]
   },
   "p9": {
    "title": "اقرأ بعض الملاحظات من \"داخل المادة\"",
    "summary": "هذا كتاب عن الحكومة المحلية في الصين والعمليات الاقتصادية. وبعد قراءته، اكتسبت فهمًا جديدًا للعديد من الأخبار.",
    "body": [
     "أكثر ما أعجبني في هذا الكتاب هو أنه لا يتسرع في الحكم، بل يشرح أولاً بوضوح كيف تسير الأمور.",
     "ويتحدث الكتاب عن تمويل الأراضي وترويج الاستثمار والاستثمار الحكومي. تم فهم الكثير من الأخبار التي كانت غير مفهومة في السابق على الفور.",
     "الجملة التي أثارت إعجابي أكثر: فقط من خلال فهم الوضع الحالي يمكننا مناقشة التغييرات.",
     "وقدم المؤلف قراءة موسعة في نهاية كل فصل. لقد تابعت قائمة الكتب ووجدت كتابين آخرين وكسبت الكثير.",
     "موصى به للأصدقاء المهتمين بالاقتصاد والتنمية الحضرية، فهو ليس قراءة مملة."
    ]
   },
   "p4": {
    "title": "ذهبت إلى البحيرة الغربية في عطلة نهاية الأسبوع",
    "summary": "البحيرة الغربية في يوم غائم لها أيضًا جمالها، لذا سأسجل بعض الصور والحالات المزاجية العشوائية.",
    "body": [
     "خرجت في الساعة السادسة صباح يوم السبت. لم يكن هناك سوى كبار السن يقومون بتمارين الصباح وعدد قليل من الحمام بجوار البحيرة الغربية.",
     "لا تشرق الشمس في يوم غائم، لكن سطح البحيرة يشبه قطعة من الزجاج المصنفر، وظلال الجبال البعيدة باهتة.",
     "لقد التقطت عشرات الصور، لكن في النهاية اقتنعت بثلاث فقط.",
     "في بعض الأحيان، يمكن أن يؤدي التباطؤ والمشي إلى تخفيف التوتر أكثر من التمرير عبر هاتفك طوال اليوم."
    ]
   },
   "p10": {
    "title": "البدء باستخدام تخطيط CSS Grid: البدء بالتخطيط المكون من ثلاثة أعمدة",
    "summary": "استخدم Grid لإعادة كتابة التخطيط الكلاسيكي المكون من ثلاثة أعمدة وتوضيح استخدام مناطق قالب الشبكة.",
    "body": [
     "في الماضي، عند كتابة تخطيط مكون من ثلاثة أعمدة، كان عليك استخدام التداخل العائم أو المرن، ولكن استخدام الشبكة لا يتطلب سوى بضعة أسطر.",
     "قم أولاً بكتابة العرض: الشبكة إلى الحاوية، ثم استخدم أعمدة قالب الشبكة لتعيين عرض الأعمدة الثلاثة.",
     "مناطق قالب الشبكة هي الميزة المفضلة لدي: رسم التخطيطات باستخدام النص وفهمها في لمحة.",
     "استخدم الفجوة للتحكم في المسافات، مما يلغي الحاجة إلى كتابة هوامش للعناصر الفرعية.",
     "الاستجابة بسيطة أيضًا: ما عليك سوى استبدال مناطق قالب الشبكة في استعلام الوسائط بالترتيب العلوي والسفلي.",
     "يعد دعم المتصفح جيدًا جدًا بالفعل، ويمكن استخدام المشاريع الجديدة بثقة."
    ]
   },
   "p11": {
    "title": "كيف تنظم الوقت عند العمل في مشروع بمفردك؟",
    "summary": "دون إلحاح من رئيسك أو زملائك، كيف يمكن للمرء إكمال المشروع؟",
    "body": [
     "العدو الأكبر للشخص الذي يعمل في مشروع ما ليس الصعوبة التقنية، بل قلة الإشراف.",
     "طريقتي هي تقسيم الأهداف الكبيرة إلى مهام صغيرة يمكن إكمالها خلال 30 دقيقة يوميًا وكتابتها على ملاحظات لاصقة.",
     "افعل أصعب شيء أولًا كل يوم، ثم اسمح لنفسك بالصيد بعد الانتهاء منه.",
     "إذا لم تلمس الرمز في عطلة نهاية الأسبوع، فسوف تعود يوم الاثنين بمزيد من الأفكار.",
     "نصيحة أخرى: اجعل التقدم عامًا. انشر التقدم حتى يتمكن شخص ما من مشاهدته، ومن غير المرجح أن يكون غير مكتمل."
    ]
   },
   "p12": {
    "title": "أضف لوحة رسائل إلى مدونتك: من التصميم إلى الإطلاق",
    "summary": "وظيفة صغيرة تبدو بسيطة، ما هي القضايا التي ينبغي مراعاتها عند التنفيذ الفعلي؟",
    "body": [
     "متطلبات لوحة الرسائل بسيطة للغاية: أدخل الاسم والمحتوى، ثم انقر فوق نشر، وسيتم عرضه أدناه.",
     "تستخدم الواجهة الخلفية POST /api/guestbook لاستقبالها والتحقق منها غير فارغة وطولها وتخزينها في ملف JSON.",
     "هل يجب أن تظهر الواجهة الأمامية بشكل متفائل أولاً أم تنتظر عودة الواجهة الخلفية؟ اخترت انتظار العودة، لقد كانت بسيطة وموثوقة.",
     "احذر أيضًا من XSS: يجب تهريب كل محتوى الرسالة قبل العرض ولا يمكن تهجئتها مباشرة كـ InternalHTML.",
     "لم يتم ترقيم لوحة الرسائل في الوقت الحاضر. وسوف نقوم بإضافته عندما يكون هناك المزيد من الرسائل.",
     "يجب أن تأخذ الوظائف الصغيرة أيضًا في الاعتبار حالات الفشل: عند قطع اتصال الشبكة، يجب مطالبة المستخدمين ولا يمكن أن يفشلوا بصمت."
    ]
   }
  },
  "about": [
   "مرحبًا، أنا Da Feiyu، مهندس الواجهة الأمامية الذي أعمل في Hangzhou. أحب تبسيط الأمور المعقدة، كما أحب التجول بالكاميرا في عطلات نهاية الأسبوع.",
   "تُستخدم هذه المدونة لتسجيل ملاحظاتي الدراسية ومراجعات المشاريع وبعض أجزاء الحياة. إذا كان المحتوى مفيدا لك، يرجى ترك رسالة للتواصل."
  ],
  "projects": [
   [
    "نظام المدونات الشخصية",
    "واجهة Node.js الخلفية خالية من التبعية + واجهة HTML الأصلية، تدعم المقالات والمحفوظات ولوحات الرسائل."
   ],
   [
    "أداة ضغط الصور",
    "يقوم المتصفح بضغط الصور محليًا دون تحميلها على الخادم، ويدعم التصدير المجمع."
   ],
   [
    "قائمة المهام اليومية",
    "إنها أداة مهام بسيطة، حيث يتم تخزين البيانات محليًا ويمكن استخدامها مباشرة بعد فتحها."
   ]
  ],
  "skills": [
   "HTML/CSS",
   "جافا سكريبت",
   "Node.js",
   "تصميم واجهة المستخدم"
  ],
  "changelog": [
   "التبديل متعدد اللغات (20 لغة، يدعم RTL)، إعادة بناء الواجهة (تنقل جديد، شبكة البطاقة، الصفحة الرئيسية المتدرجة)، تسمية إحصاءات الصفحة الرئيسية.",
   "مراجعة بانر الصفحة الرئيسية، غلاف لون المقالة، تصنيف القراءة TOP5، سحابة العلامات، جمع المقالات وتصفية المجموعة، القراءة الأخيرة، تعديل حجم النص على ثلاثة مستويات، إحصائيات قراءة المقالة، اضغط / للبحث بسرعة.",
   "صفحة رئيسية جديدة تمامًا (تحية، جملة اليوم، شارة الإصدار)، شريط إعلان متحرك في الأعلى، ثلاث مجموعات من ألوان السمات (نيلي/فيروزي/برتقالي دافئ)، شريط تقدم القراءة، تقدير وقت القراءة، إعجابات المقالة، قراءة عشوائية لمقالة، المقالة السابقة/المقالة التالية، نسخ رابط المقالة، وإحصائيات الموقع.",
   "المدونة متاحة على الإنترنت وتدعم المقالات والبحث وتصفية العلامات والأرشفة ولوحات الرسائل والموضوعات الفاتحة والداكنة."
  ],
  "quotes": [
   "خذ وقتك، فهو أسرع.",
   "العيش اليوم بشكل جيد هو أفضل خطة.",
   "من الأسهل أن تبدأ بكتابتها بدلاً من التفكير فيها.",
   "الأقل هو الأكثر، والبساطة هي الأصعب.",
   "قراءة كتاب جيد أفضل من تصفح هاتفك طوال اليوم.",
   "قم بتشغيله أولاً، ثم قم بتحسينه ببطء.",
   "الحياة ليست عبارة عن انتظار مرور العاصفة، بل هي تعلم الرقص تحت المطر.",
   "كل المثابرة ستتحول في النهاية إلى نور."
  ],
  "greet": [
   "صباح الخير",
   "مساء الخير",
   "مساء الخير",
   "مساء الخير",
   "إنه في وقت متأخر من الليل"
  ],
  "tags": [
   "الواجهة الأمامية",
   "درس تعليمي",
   "حياة",
   "يقرأ",
   "مقال"
  ],
  "misc": {
   "announce": "🎉 المدونة v4.0.0 مراجعة جديدة: التبديل متعدد اللغات (20 لغة) · واجهة جديدة · شبكة المقالات · شريط تقدم القراءة · مجموعة المقالات · ترتيب القراءة · سحابة العلامات",
   "hint_online": "الخلفية متصلة · تتم مزامنة المقالات والتعليقات في الوقت الحقيقي",
   "hint_offline": "وضع غير متصل بالشبكة · يتم حفظ البيانات فقط في المتصفح المحلي",
   "stat_tpl": "إجمالي {n} المقالات · {c} الكلمات · آخر تحديث {d}",
   "readtime_tpl": "حوالي {n} دقيقة",
   "views_tpl": "👁{n} مرات القراءة",
   "year_tpl": "{y} سنة ({n} مقالات)",
   "reader_meta_tpl": "{date} · {tag} · حوالي {n} دقيقة · {c} كلمات",
   "empty_search": "لم يتم العثور على مقالات ذات صلة، حاول تغيير الكلمات الرئيسية ~",
   "empty_recent": "لا يوجد سجل قراءة بعد ~",
   "empty_rank": "لا توجد بيانات حتى الآن",
   "empty_tags": "لا توجد علامات حتى الآن",
   "toast_guest_empty": "اكتب بعض المحتوى أولاً ثم انشره",
   "toast_guest_ok": "تم نشر الرسالة بنجاح",
   "toast_guest_fail": "فشل النشر، يرجى المحاولة مرة أخرى في وقت لاحق",
   "toast_guest_local": "تم نشر الرسالة بنجاح (هذا الجهاز فقط)",
   "toast_like": "شكرا لمثل",
   "toast_unlike": "مثل ألغيت",
   "toast_fav": "تم جمعها",
   "toast_unfav": "المفضلة الملغاة",
   "toast_font": "حجم الخط: {n} بكسل",
   "toast_link": "تم نسخ رابط المقال",
   "toast_email": "تم نسخ البريد الإلكتروني: {e}",
   "toast_email_fail": "فشل النسخ، عنوان البريد الإلكتروني هو: {e}",
   "toast_share": "المتصفح الحالي لا يدعم المشاركة، فقط انسخ الرابط في شريط العناوين",
   "contact_email": "✉️ البريد الإلكتروني",
   "contact_copy_email": "📋 نسخ البريد الإلكتروني",
   "contact_share": "🔗 شارك هذه الصفحة"
  }
 },
 "hi": {
  "posts": {
   "p1": {
    "title": "एक सुंदर थीम स्विच बनाने के लिए देशी सीएसएस का उपयोग करें",
    "summary": "किसी भी लाइब्रेरी को शुरू किए बिना, केवल सीएसएस वेरिएबल्स और थोड़ी सी जावास्क्रिप्ट का उपयोग करके, आप सुचारू प्रकाश और अंधेरे थीम स्विचिंग प्राप्त कर सकते हैं।",
    "body": [
     "बहुत से लोग सोचते हैं कि थीम स्विचिंग के लिए एक रूपरेखा की आवश्यकता होती है, लेकिन वास्तव में, मूल सीएसएस चर ऐसा कर सकते हैं।",
     "चरण 1: सभी रंगों को :root में वेरिएबल के रूप में परिभाषित करें, जैसे पृष्ठभूमि रंग, टेक्स्ट रंग और बॉर्डर रंग।",
     "चरण 2: html पर एक डेटा-थीम विशेषता लटकाएँ, और html[डेटा-थीम=डार्क] का एक वेरिएबल ओवरराइड लिखें।",
     "चरण 3: स्विच करते समय केवल इस विशेषता को बदलें और इसे लोकलस्टोरेज में संग्रहीत करें ताकि रीफ्रेश करने के बाद यह खो न जाए।",
     "अंत में, एक पसंदीदा-रंग-योजना जोड़ें, और आप अपनी पहली यात्रा पर सिस्टम का अनुसरण कर सकते हैं। पूरी प्रक्रिया में कोड की पचास से भी कम लाइनें लगती हैं।"
    ]
   },
   "p5": {
    "title": "मैंने नोड का उपयोग करके एक शून्य-निर्भरता ब्लॉग बैकएंड लिखा",
    "summary": "एक्सप्रेस का उपयोग करने या किसी भी पैकेज को स्थापित करने की आवश्यकता नहीं है, बस उपयोग योग्य ब्लॉग बैकएंड बनाने के लिए नोड के साथ आने वाले http मॉड्यूल का उपयोग करें।",
    "body": [
     "पहले तो मैं एक्सप्रेस स्थापित करना चाहता था, लेकिन बाद में मुझे पता चला कि मेरी ज़रूरतें बहुत सरल थीं: लेख पढ़ना, संदेश भेजना और स्थिर पृष्ठों पर लौटना।",
     "नोड के साथ आने वाले http, fs और पथ के तीन मॉड्यूल पूरी तरह से पर्याप्त हैं, जो नोड_मॉड्यूल और निर्भरता अपडेट की आवश्यकता को समाप्त करते हैं।",
     "स्थिर फ़ाइलों के लिए पथ ट्रैवर्सल मुद्दे पर ध्यान दें: अनुरोध पथ को सामान्य करने के बाद, आपको यह जांचना होगा कि यह अभी भी सार्वजनिक निर्देशिका में है।",
     "डेटा सीधे JSON फ़ाइलों में संग्रहीत किया जाता है। लिखते समय, पहले अस्थायी फ़ाइल लिखें और फिर लिखने के बीच में बिजली गुल होने के कारण डेटा भ्रष्टाचार से बचने के लिए उसका नाम बदलें।",
     "इंटरफ़ेस REST शैली का अनुसरण करता है: सूची प्राप्त करें, एकल प्राप्त करें, जोड़ने के लिए पोस्ट करें, हटाने के लिए हटाएं। यदि स्थिति कोड 201 होना चाहिए तो स्थिति कोड 201 होना चाहिए, और यदि 404 होना चाहिए तो 404 होना चाहिए।",
     "पूरा बैकएंड 300 लाइनों से कम लंबा है और इसे स्पष्ट रूप से पढ़ा जा सकता है। तैनात करते समय बस एक फ़ोल्डर कॉपी करें।"
    ]
   },
   "p6": {
    "title": "आमतौर पर उपयोग किए जाने वाले Git कमांड की त्वरित जांच: 10 मैं हर दिन उपयोग करता हूं",
    "summary": "स्टेटस से लेकर रीबेस तक, उन Git कमांड्स की एक सूची संकलित करें जिन्हें आप हर दिन टाइप करते हैं।",
    "body": [
     "गिट स्थिति: ऐसा कोई भी कमांड नहीं है जो हर दिन सबसे अधिक टाइप किया जाता है। बस इसे टाइप करें और आपको पता चल जाएगा कि यह अब कहां है और क्या बदला गया है।",
     "गिट ऐड -पी: डिबगिंग कोड को एक साथ सबमिट करने से बचने के लिए ब्लॉक द्वारा सबमिट किए जाने वाले परिवर्तनों का चयन करें।",
     "गिट कमिट -एम: सबमिशन जानकारी में \"आपने क्या किया और क्यों\" स्पष्ट रूप से लिखें। आप तीन महीने बाद आपको धन्यवाद देंगे।",
     "गिट पुल --रीबेस: कोड खींचते समय रीबेस का उपयोग करें, और सबमिशन इतिहास एक साफ सीधी रेखा होगी।",
     "गिट लॉग --ऑनलाइन --ग्राफ: कमिट ग्राफ़ को देखें, जो समस्याओं का निवारण करते समय बहुत सहज है।",
     "गिट स्टैश: एक उद्धारकर्ता जब आप अस्थायी रूप से एक शाखा काटते हैं और आधा-तैयार उत्पाद जमा नहीं करना चाहते हैं।",
     "git diff / git diff --stged: गलत फ़ाइलों को ठीक होने से रोकने के लिए सबमिट करने से पहले अवश्य पढ़ें।",
     "गिट रीसेट --सॉफ्ट हेड~1: अंतिम प्रतिबद्धता को पूर्ववत करें लेकिन परिवर्तन रखें। कमिट जानकारी को बदलने के लिए यह बहुत उपयोगी है।",
     "गिट रिवर्ट: उन कमिट्स के लिए रीसेट का उपयोग न करें जिन्हें रिमोट एंड पर धकेल दिया गया है। रिवर्ट का उपयोग करना अधिक सुरक्षित है।",
     "गिट स्विच -सी: चेकआउट की तुलना में स्पष्ट शब्दार्थ के साथ एक नई शाखा बनाएं और शाखाएं स्विच करें।"
    ]
   },
   "p2": {
    "title": "मेरी 2026 पुस्तकों की सूची",
    "summary": "मैंने इस वर्ष 18 पुस्तकें पढ़ीं। मैं 5 सर्वाधिक अनुशंसित पुस्तकों को चुनना चाहूंगा और उनसे मुझमें आए बदलावों के बारे में बात करना चाहूंगा।",
    "body": [
     "इस वर्ष मैंने अपने लिए जो छोटा लक्ष्य निर्धारित किया था वह 15 किताबें पढ़ने का था, और मैंने 18 किताबें पढ़ने का लक्ष्य पार कर लिया।",
     "पांच सर्वाधिक अनुशंसित पुस्तकें: \"बीइंग इनसाइड द थिंग\", \"ए ब्रीफ हिस्ट्री ऑफ ह्यूमेनिटी\", \"राइटिंग\", \"द करेज टू बी डिसलाइक्ड\", और \"प्रिंसिपल्स\"।",
     "पढ़ने से सबसे बड़ा लाभ यह नहीं है कि आप कितना ज्ञान याद रख पाते हैं, बल्कि यह है कि समस्याओं के सामने आने पर आप उन्हें अधिक कोणों से कैसे देख सकते हैं।",
     "अगले साल मैं खुद को आउटपुट के लिए मजबूर करने के लिए हर महीने एक रीडिंग नोट लिखने का प्रयास करना चाहता हूं।"
    ]
   },
   "p7": {
    "title": "मैंने प्रतिदिन 300 शब्द क्यों लिखना शुरू किया?",
    "summary": "लिखना कोई प्रतिभा नहीं, आदत है. रिकॉर्ड करें कि तीन महीने तक प्रतिदिन 300 शब्द लिखने के बाद आप कैसा महसूस करते हैं।",
    "body": [
     "तीन महीने पहले, मैंने अपने लिए एक छोटा सा नियम निर्धारित किया: हर दिन 300 शब्द लिखें। आप कुछ भी लिख सकते हैं, लेकिन लिख नहीं सकते।",
     "पहले तो बहुत दर्द हुआ. मैं बहुत देर तक मेज पर बैठा रहा और एक शब्द भी नहीं बोल सका। बाद में मुझे एहसास हुआ कि मैंने मानक बहुत ऊंचे स्थापित कर दिये हैं।",
     "लक्ष्य को \"इसे अच्छे से लिखें\" के बजाय \"इसे लिखें\" में बदलें, और दबाव तुरंत गायब हो जाएगा।",
     "लिखी गई सामग्री विविध हैं: मैंने आज क्या खाया, काम पर एक छोटी सी समस्या, और एक वाक्य जो मैंने देखा।",
     "दृढ़ रहने के बाद सबसे बड़ा परिवर्तन यह है कि मेरी अभिव्यक्तियाँ सहज हो गई हैं, और साप्ताहिक रिपोर्ट लिखना और संदेश भेजना अधिक व्यवस्थित हो गया है।",
     "यदि आप शुरू करना चाहते हैं, तो 100 शब्दों से शुरू करने की सिफारिश की जाती है, जब आप लिखना समाप्त कर लें तो इसे बंद कर दें, और पीछे जाकर इसे न बदलें।"
    ]
   },
   "p3": {
    "title": "शुरुआत से एक व्यक्तिगत ब्लॉग बनाएं: नुकसान के रिकॉर्ड",
    "summary": "डोमेन नाम, होस्टिंग, निर्माण, परिनियोजन, इस ब्लॉग को बनाते समय मेरे सामने आने वाली समस्याओं और समाधानों का चरण दर चरण रिकॉर्ड।",
    "body": [
     "मैं तीन साल से एक ब्लॉग शुरू करने के बारे में सोच रहा था और आखिरकार मैंने इसे इस साल शुरू कर दिया।",
     "डोमेन नाम रजिस्ट्रार से खरीदा जाता है और होस्टिंग प्लेटफ़ॉर्म पर हल किया जाता है, जिसमें आधे घंटे से भी कम समय लगता है।",
     "सबसे लंबा ख़तरा यह था कि HTTPS प्रमाणपत्र प्रभावी नहीं हुआ, और इसे स्वचालित रूप से जारी होने में दस मिनट से अधिक समय लगा।",
     "एक और समस्या यह थी कि मोबाइल संस्करण पर फ़ॉन्ट का आकार बहुत छोटा था, जिसे बाद में व्यूपोर्ट और रिस्पॉन्सिव ब्रेकप्वाइंट जोड़कर हल किया गया था।",
     "सुझाव: पहले इसे चलाएं, और फिर धीरे-धीरे इसे अनुकूलित करें। शुरुआत में ढाँचे पर मत अटके रहो।"
    ]
   },
   "p8": {
    "title": "मोबाइल फ़ोन से फ़ोटो लेते समय, उपकरण की तुलना में संरचना अधिक महत्वपूर्ण होती है",
    "summary": "आप बिना कैमरे के भी अच्छी तस्वीरें ले सकते हैं। आइए मैं अपने कुछ सामान्य मोबाइल फोन फोटोग्राफी टिप्स साझा करता हूं।",
    "body": [
     "बहुत से लोग सोचते हैं कि तस्वीरें अच्छी न दिखने का कारण यह है कि उनका मोबाइल फोन पर्याप्त अच्छा नहीं है। वास्तव में, 90% समस्या रचना में निहित है।",
     "पहली युक्ति: ग्रिड लाइनों को चालू करें और विषय को तीसरी पंक्ति पर रखें। चित्र तुरंत अधिक आरामदायक हो जाएगा.",
     "दूसरी युक्ति: संभावनाएँ खोजें। यहां तक ​​कि एक शाखा या खिड़की का फ्रेम भी फोटो को एक स्तरित रूप दे सकता है।",
     "तीसरा टिप: नीचे बैठें और तस्वीरें लें, देखने का कोण बदलें, और आप ताजगी के एहसास के साथ सामान्य स्थानों की तस्वीरें ले सकते हैं।",
     "चौथी युक्ति: प्रकाश की प्रतीक्षा करना। सुबह और शाम की रोशनी सबसे नरम होती है, और जितना हो सके दोपहर की धूप से बचें।",
     "अंतिम: कुछ और तस्वीरें लें और उन्हें लेने के बाद उनमें से 90% हटा दें। बस वो एक तस्वीर रख लो."
    ]
   },
   "p9": {
    "title": "\"इनसाइड द मैटर\" से कुछ नोट्स पढ़ें",
    "summary": "यह चीन की स्थानीय सरकार और आर्थिक संचालन के बारे में एक किताब है। इसे पढ़ने के बाद मुझे कई समाचारों की नई समझ प्राप्त हुई।",
    "body": [
     "इस पुस्तक के बारे में मुझे सबसे अधिक प्रभावित करने वाली बात यह है कि यह निर्णय लेने में जल्दबाजी नहीं करती है, बल्कि पहले यह स्पष्ट रूप से बताती है कि चीजें कैसे काम करती हैं।",
     "पुस्तक भूमि वित्त, निवेश प्रोत्साहन और सरकारी निवेश के बारे में बात करती है। बहुत-सी ख़बरें जो पहले समझ में नहीं आती थीं, तुरंत समझ में आ गईं।",
     "वह वाक्य जिसने मुझे सबसे अधिक प्रभावित किया: वर्तमान स्थिति को समझकर ही हम परिवर्तनों पर चर्चा कर सकते हैं।",
     "लेखक ने प्रत्येक अध्याय के अंत में विस्तृत पाठ दिया है। मैंने पुस्तक सूची का अनुसरण किया और दो और पुस्तकें पाईं और बहुत कुछ हासिल किया।",
     "उन दोस्तों के लिए अनुशंसित जो अर्थव्यवस्था और शहरी विकास में रुचि रखते हैं, यह कोई उबाऊ पाठ नहीं है।"
    ]
   },
   "p4": {
    "title": "मैं सप्ताहांत में वेस्ट लेक गया था",
    "summary": "बादल वाले दिन में वेस्ट लेक की भी सुंदरता होती है, इसलिए मैं कुछ यादृच्छिक तस्वीरें और मूड रिकॉर्ड करूंगा।",
    "body": [
     "शनिवार की सुबह छह बजे मैं बाहर गया. वहाँ केवल बूढ़े लोग थे जो सुबह व्यायाम कर रहे थे और पश्चिमी झील के किनारे कुछ कबूतर थे।",
     "बादल वाले दिन में धूप नहीं होती है, लेकिन झील की सतह ठंढे कांच के टुकड़े की तरह होती है, और दूरी में पहाड़ों की छाया धुंधली होती है।",
     "मैंने दर्जनों तस्वीरें लीं, लेकिन अंत में मैं केवल तीन से ही संतुष्ट हुआ।",
     "कभी-कभी पूरे दिन अपने फोन पर स्क्रॉल करने की तुलना में धीरे-धीरे चलना और टहलना तनाव से अधिक राहत दे सकता है।"
    ]
   },
   "p10": {
    "title": "सीएसएस ग्रिड लेआउट के साथ शुरुआत करना: तीन-कॉलम लेआउट से शुरू करना",
    "summary": "क्लासिक तीन-स्तंभ लेआउट को फिर से लिखने और ग्रिड-टेम्पलेट-क्षेत्रों के उपयोग को स्पष्ट करने के लिए ग्रिड का उपयोग करें।",
    "body": [
     "पहले, तीन-कॉलम लेआउट लिखते समय, आपको फ्लोट या फ्लेक्स नेस्टिंग का उपयोग करना पड़ता था, लेकिन ग्रिड का उपयोग करने के लिए केवल कुछ पंक्तियों की आवश्यकता होती है।",
     "पहले कंटेनर में डिस्प्ले: ग्रिड लिखें, और फिर तीन कॉलम की चौड़ाई निर्धारित करने के लिए ग्रिड-टेम्पलेट-कॉलम का उपयोग करें।",
     "ग्रिड-टेम्पलेट-क्षेत्र मेरी पसंदीदा विशेषता है: टेक्स्ट के साथ लेआउट बनाएं और उन्हें एक नज़र में समझें।",
     "रिक्ति को नियंत्रित करने के लिए गैप का उपयोग करें, जिससे चाइल्ड तत्वों के लिए मार्जिन लिखने की आवश्यकता समाप्त हो जाएगी।",
     "जवाबदेही भी सरल है: बस मीडिया क्वेरी में ग्रिड-टेम्पलेट-क्षेत्रों को ऊपर और नीचे की व्यवस्था से बदलें।",
     "ब्राउज़र समर्थन पहले से ही बहुत अच्छा है, और नई परियोजनाओं का उपयोग विश्वास के साथ किया जा सकता है।"
    ]
   },
   "p11": {
    "title": "किसी प्रोजेक्ट पर अकेले काम करते समय समय की व्यवस्था कैसे करें?",
    "summary": "बॉस या सहकर्मियों के आग्रह के बिना कोई प्रोजेक्ट कैसे पूरा कर सकता है?",
    "body": [
     "किसी प्रोजेक्ट पर काम करने वाले व्यक्ति का सबसे बड़ा दुश्मन तकनीकी कठिनाई नहीं, बल्कि पर्यवेक्षण की कमी है।",
     "मेरा तरीका बड़े लक्ष्यों को छोटे-छोटे कार्यों में विभाजित करना है जिन्हें प्रतिदिन 30 मिनट में पूरा किया जा सकता है और उन्हें स्टिकी नोट्स पर लिखना है।",
     "हर दिन सबसे पहले सबसे कठिन काम करें और फिर उसे पूरा करने के बाद खुद को मछली पकड़ने की अनुमति दें।",
     "यदि आप सप्ताहांत में कोड को नहीं छूते हैं, तो आप अधिक विचारों के साथ सोमवार को वापस आएंगे।",
     "एक और युक्ति: प्रगति को सार्वजनिक करें। प्रगति पोस्ट करें ताकि कोई देख सके और इसके अधूरे रहने की संभावना कम होगी।"
    ]
   },
   "p12": {
    "title": "अपने ब्लॉग में एक संदेश बोर्ड जोड़ें: डिज़ाइन से लॉन्च तक",
    "summary": "एक साधारण सा दिखने वाला छोटा कार्य, वास्तविक कार्यान्वयन में किन मुद्दों पर विचार किया जाना चाहिए?",
    "body": [
     "संदेश बोर्ड की आवश्यकताएँ बहुत सरल हैं: नाम और सामग्री दर्ज करें, प्रकाशित करें पर क्लिक करें और यह नीचे प्रदर्शित होगी।",
     "बैकएंड गैर-रिक्त और लंबाई को प्राप्त करने, सत्यापित करने और इसे JSON फ़ाइल में संग्रहीत करने के लिए POST /api/guestbook का उपयोग करता है।",
     "क्या फ्रंट एंड को पहले आशावादी रूप से प्रदर्शित करना चाहिए या बैक एंड के वापस आने का इंतजार करना चाहिए? मैंने वापसी के लिए इंतजार करना चुना, यह सरल और विश्वसनीय था।",
     "XSS से भी सावधान रहें: सभी संदेश सामग्री को रेंडर करने से पहले हटा दिया जाना चाहिए और इसे सीधे आंतरिक HTML के रूप में नहीं लिखा जा सकता है।",
     "फिलहाल संदेश बोर्ड को पृष्ठांकित नहीं किया गया है। अधिक संदेश आने पर हम इसे जोड़ देंगे।",
     "छोटे कार्यों को विफलता स्थितियों पर भी विचार करना चाहिए: जब नेटवर्क डिस्कनेक्ट हो जाता है, तो उपयोगकर्ताओं को संकेत दिया जाना चाहिए और चुपचाप विफल नहीं हो सकते।"
    ]
   }
  },
  "about": [
   "नमस्ते, मैं दा फेइयू हूं, हांग्जो में काम करने वाला एक फ्रंट-एंड इंजीनियर। मुझे जटिल चीज़ों को सरल बनाना पसंद है, और मुझे सप्ताहांत पर अपने कैमरे के साथ घूमना भी पसंद है।",
   "इस ब्लॉग का उपयोग मेरे अध्ययन नोट्स, परियोजना समीक्षा और कुछ जीवन अंशों को रिकॉर्ड करने के लिए किया जाता है। यदि सामग्री आपके लिए उपयोगी है, तो कृपया संवाद करने के लिए एक संदेश छोड़ें।"
  ],
  "projects": [
   [
    "व्यक्तिगत ब्लॉग प्रणाली",
    "शून्य निर्भरता Node.js बैकएंड + मूल HTML फ्रंटएंड, लेख, अभिलेखागार और संदेश बोर्ड का समर्थन करता है।"
   ],
   [
    "छवि संपीड़न गैजेट",
    "ब्राउज़र छवियों को सर्वर पर अपलोड किए बिना स्थानीय रूप से संपीड़ित करता है, और बैच निर्यात का समर्थन करता है।"
   ],
   [
    "दैनिक कार्य सूची",
    "एक न्यूनतम कार्य उपकरण, डेटा स्थानीय रूप से संग्रहीत किया जाता है और इसे खोलने के तुरंत बाद उपयोग किया जा सकता है।"
   ]
  ],
  "skills": [
   "एचटीएमएल/सीएसएस",
   "जावास्क्रिप्ट",
   "नोड.जे.एस",
   "यूआई डिज़ाइन"
  ],
  "changelog": [
   "बहु-भाषा स्विचिंग (20 भाषाएँ, आरटीएल का समर्थन करता है), इंटरफ़ेस पुनर्निर्माण (नया नेविगेशन, कार्ड ग्रिड, ग्रेडिएंट होमपेज), होमपेज सांख्यिकी लेबल।",
   "होम पेज ग्रेडिएंट बैनर संशोधन, लेख का रंग कवर, रीडिंग रैंकिंग TOP5, टैग क्लाउड, लेख संग्रह और संग्रह फ़िल्टरिंग, हालिया रीडिंग, तीन-स्तरीय पाठ आकार समायोजन, लेख पढ़ने के आँकड़े, जल्दी से खोजने के लिए / दबाएँ।",
   "बिल्कुल नया होम पेज (अभिवादन, आज का वाक्य, संस्करण बैज), शीर्ष पर स्क्रॉलिंग घोषणा बार, थीम रंगों के तीन सेट (इंडिगो/फ़िरोज़ा/गर्म नारंगी), प्रगति बार पढ़ना, पढ़ने के समय का अनुमान, लेख पसंद, एक लेख का यादृच्छिक पढ़ना, पिछला लेख/अगला लेख, कॉपी लेख लिंक और साइट आँकड़े।",
   "ब्लॉग ऑनलाइन है और लेख, खोज, टैग फ़िल्टरिंग, संग्रह, संदेश बोर्ड और हल्के और गहरे विषयों का समर्थन करता है।"
  ],
  "quotes": [
   "अपना समय लें, यह तेज़ है।",
   "आज अच्छे से जीना सबसे अच्छी योजना है।",
   "इसे सोचकर शुरू करने की तुलना में इसे लिखकर शुरुआत करना आसान है।",
   "कम अधिक है, सरल सबसे कठिन है।",
   "दिन भर अपने फोन पर स्क्रॉल करने से बेहतर है एक अच्छी किताब पढ़ना।",
   "पहले इसे चलाएँ, फिर धीरे-धीरे अनुकूलित करें।",
   "जीवन तूफान के गुजरने का इंतजार करने के बारे में नहीं है, यह बारिश में नृत्य करना सीखने के बारे में है।",
   "सारी दृढ़ता अंततः प्रकाश में बदल जाएगी।"
  ],
  "greet": [
   "शुभ प्रभात",
   "शुभ दोपहर",
   "शुभ दोपहर",
   "शुभ संध्या",
   "देर रात हो गई है"
  ],
  "tags": [
   "फ़्रंट एंड",
   "ट्यूटोरियल",
   "ज़िंदगी",
   "पढ़ना",
   "निबंध"
  ],
  "misc": {
   "announce": "🎉 ब्लॉग v4.0.0 नया संशोधन: बहु-भाषा स्विचिंग (20 भाषाएँ) · नया इंटरफ़ेस · आर्टिकल ग्रिड · रीडिंग प्रोग्रेस बार · आर्टिकल संग्रह · रीडिंग रैंकिंग · टैग क्लाउड",
   "hint_online": "बैकएंड कनेक्टेड · लेख और टिप्पणियाँ वास्तविक समय में सिंक्रनाइज़ की जाती हैं",
   "hint_offline": "ऑफ़लाइन मोड · डेटा केवल स्थानीय ब्राउज़र में सहेजा जाता है",
   "stat_tpl": "कुल {n} लेख · {c} शब्द · अंतिम अद्यतन {d}",
   "readtime_tpl": "लगभग {n} मिनट",
   "views_tpl": "👁{n} बार पढ़ें",
   "year_tpl": "{y} वर्ष ({n} लेख)",
   "reader_meta_tpl": "{date} · {tag} · लगभग {n} मिनट · {c} शब्द",
   "empty_search": "कोई प्रासंगिक लेख नहीं मिला, कीवर्ड बदलने का प्रयास करें~",
   "empty_recent": "अभी तक कोई पढ़ने का रिकॉर्ड नहीं ~",
   "empty_rank": "अभी तक कोई डेटा नहीं",
   "empty_tags": "अभी तक कोई टैग नहीं",
   "toast_guest_empty": "पहले कुछ सामग्री लिखें और फिर उसे प्रकाशित करें",
   "toast_guest_ok": "संदेश सफलतापूर्वक पोस्ट किया गया",
   "toast_guest_fail": "प्रकाशन विफल रहा, कृपया बाद में पुनः प्रयास करें",
   "toast_guest_local": "संदेश सफलतापूर्वक पोस्ट किया गया (केवल इस मशीन पर)",
   "toast_like": "जैसे के लिए धन्यवाद",
   "toast_unlike": "जैसे रद्द कर दिया गया",
   "toast_fav": "एकत्र किया हुआ",
   "toast_unfav": "पसंदीदा रद्द कर दिया गया",
   "toast_font": "फ़ॉन्ट आकार: {n}पीएक्स",
   "toast_link": "आलेख लिंक कॉपी किया गया",
   "toast_email": "ईमेल कॉपी कर लिया गया है: {e}",
   "toast_email_fail": "प्रतिलिपि विफल, ईमेल पता है: {e}",
   "toast_share": "वर्तमान ब्राउज़र साझाकरण का समर्थन नहीं करता है, बस एड्रेस बार में लिंक कॉपी करें",
   "contact_email": "✉️ ईमेल",
   "contact_copy_email": "📋 ईमेल कॉपी करें",
   "contact_share": "🔗इस पेज को शेयर करें"
  }
 },
 "th": {
  "posts": {
   "p1": {
    "title": "ใช้ CSS ดั้งเดิมเพื่อสร้างการสลับธีมที่สวยงาม",
    "summary": "โดยไม่ต้องแนะนำไลบรารีใดๆ โดยใช้เพียงตัวแปร CSS และ JavaScript เพียงเล็กน้อย คุณสามารถเปลี่ยนธีมสว่างและมืดได้อย่างราบรื่น",
    "body": [
     "หลายๆ คนคิดว่าการสลับธีมต้องใช้เฟรมเวิร์ก แต่จริงๆ แล้ว ตัวแปร CSS ดั้งเดิมก็สามารถทำได้",
     "ขั้นตอนที่ 1: กำหนดสีทั้งหมดเป็นตัวแปรใน :root เช่น สีพื้นหลัง สีข้อความ และสีเส้นขอบ",
     "ขั้นตอนที่ 2: วางแอตทริบิวต์ data-theme บน html และเขียนการแทนที่ตัวแปรของ html[data-theme=dark]",
     "ขั้นตอนที่ 3: เปลี่ยนแอตทริบิวต์นี้เฉพาะเมื่อสลับและจัดเก็บไว้ใน localStorage เพื่อไม่ให้สูญหายหลังจากรีเฟรช",
     "สุดท้าย เพิ่มรูปแบบสีที่ต้องการ และคุณสามารถติดตามระบบได้ในการเยี่ยมชมครั้งแรก กระบวนการทั้งหมดใช้โค้ดน้อยกว่าห้าสิบบรรทัด"
    ]
   },
   "p5": {
    "title": "ฉันเขียนแบ็กเอนด์บล็อกแบบไม่ต้องพึ่งพาอาศัย Node",
    "summary": "ไม่จำเป็นต้องใช้ Express หรือติดตั้งแพ็คเกจใดๆ เพียงใช้โมดูล http ที่มาพร้อมกับ Node เพื่อสร้างแบ็กเอนด์บล็อกที่ใช้งานได้",
    "body": [
     "ในตอนแรกฉันต้องการติดตั้ง Express แต่ต่อมาฉันพบว่าความต้องการของฉันนั้นง่ายมาก: อ่านบทความ ส่งข้อความ และกลับสู่เพจแบบคงที่",
     "http, fs และพาธทั้งสามโมดูลที่มาพร้อมกับ Node นั้นเพียงพอแล้ว โดยไม่จำเป็นต้องอัปเดต node_modules และการอ้างอิง",
     "โปรดใส่ใจกับปัญหาการข้ามผ่านเส้นทางสำหรับไฟล์คงที่: หลังจากทำให้เส้นทางคำขอเป็นมาตรฐานแล้ว คุณต้องตรวจสอบว่าเส้นทางดังกล่าวยังอยู่ในไดเร็กทอรีสาธารณะ",
     "ข้อมูลจะถูกจัดเก็บโดยตรงในไฟล์ JSON เมื่อเขียน ให้เขียนไฟล์ชั่วคราวก่อน จากนั้นจึงเปลี่ยนชื่อเพื่อหลีกเลี่ยงความเสียหายของข้อมูลเนื่องจากไฟฟ้าดับระหว่างการเขียน",
     "อินเทอร์เฟซเป็นไปตามสไตล์ REST: รายการ GET, GET เดี่ยว, POST เพื่อเพิ่ม, DELETE เพื่อลบ รหัสสถานะควรเป็น 201 หากควรเป็น 201 และ 404 หากควรเป็น 404",
     "แบ็กเอนด์ทั้งหมดมีความยาวน้อยกว่า 300 บรรทัดและสามารถอ่านได้อย่างชัดเจน เพียงคัดลอกโฟลเดอร์เมื่อปรับใช้"
    ]
   },
   "p6": {
    "title": "ตรวจสอบคำสั่ง Git ที่ใช้กันทั่วไปอย่างรวดเร็ว: 10 ฉันใช้ทุกวัน",
    "summary": "จากสถานะไปจนถึงการรีบูต ให้รวบรวมรายการคำสั่ง Git ที่คุณพิมพ์ทุกวัน",
    "body": [
     "สถานะ git: ไม่มีคำสั่งใดที่ถูกพิมพ์มากที่สุดทุกวัน เพียงพิมพ์ลงไปแล้วคุณจะรู้ว่าตอนนี้อยู่ที่ไหนและมีอะไรเปลี่ยนแปลงไปบ้าง",
     "git add -p: เลือกการเปลี่ยนแปลงที่จะส่งโดยบล็อกเพื่อหลีกเลี่ยงการส่งรหัสการดีบักร่วมกัน",
     "git commit -m: เขียนอย่างชัดเจนว่า \"คุณทำอะไรและทำไม\" ในข้อมูลการส่ง คุณจะขอบคุณสามเดือนต่อมา",
     "git pull --rebase: ใช้ rebase เมื่อดึงโค้ด และประวัติการส่งจะเป็นเส้นตรงที่ชัดเจน",
     "git log --oneline --graph: ดูที่กราฟคอมมิต ซึ่งใช้งานง่ายมากเมื่อแก้ไขปัญหา",
     "git stash: ผู้ช่วยให้รอดเมื่อคุณตัดกิ่งไม้ชั่วคราวและไม่ต้องการส่งผลิตภัณฑ์กึ่งสำเร็จรูป",
     "git diff / git diff --staged: ต้องอ่านก่อนส่งเพื่อป้องกันไฟล์ที่ไม่ถูกต้องได้รับการแก้ไข",
     "git reset --soft HEAD~1: เลิกทำการคอมมิตครั้งล่าสุดแต่เก็บการเปลี่ยนแปลงไว้ การเปลี่ยนแปลงข้อมูลการคอมมิตมีประโยชน์มาก",
     "git revert: อย่าใช้การรีเซ็ตสำหรับคอมมิตที่ถูกผลักไปยังรีโมตเอนด์ การใช้การย้อนกลับจะปลอดภัยกว่า",
     "git switch -c: สร้างสาขาใหม่และสลับสาขาโดยมีความหมายที่ชัดเจนกว่าการชำระเงิน"
    ]
   },
   "p2": {
    "title": "รายชื่อหนังสือของฉันปี 2026",
    "summary": "ปีนี้ฉันอ่านหนังสือไป 18 เล่ม ฉันอยากจะเลือกหนังสือที่แนะนำมากที่สุด 5 เล่มและพูดคุยเกี่ยวกับการเปลี่ยนแปลงที่พวกเขานำมาให้ฉัน",
    "body": [
     "เป้าหมายเล็กๆ ที่ฉันตั้งไว้สำหรับตัวเองในปีนี้คือการอ่านหนังสือให้ได้ 15 เล่ม และฉันก็เกินเป้าหมายไว้ที่ 18 เล่มแล้ว",
     "หนังสือที่ได้รับการแนะนำมากที่สุด 5 เล่ม ได้แก่ \"Being Inside the Thing\", \"A Brief History of Humanity\", \"Writing\", \"The Courage to Be Disliked\" และ \"Principles\"",
     "ประโยชน์สูงสุดจากการอ่านไม่ใช่ว่าคุณสามารถจดจำความรู้ได้มากเพียงใด แต่อยู่ที่ว่าคุณจะมองปัญหาจากมุมต่างๆ ได้มากขึ้นเมื่อเผชิญปัญหาเหล่านั้นอย่างไร",
     "ปีหน้าฉันอยากลองเขียนบันทึกการอ่านทุกเดือนเพื่อบังคับตัวเองให้อ่านออก"
    ]
   },
   "p7": {
    "title": "ทำไมฉันถึงเริ่มเขียน 300 คำต่อวัน",
    "summary": "การเขียนไม่ใช่พรสวรรค์ แต่เป็นนิสัย บันทึกความรู้สึกของคุณหลังจากเขียน 300 คำต่อวันเป็นเวลาสามเดือน",
    "body": [
     "สามเดือนที่แล้ว ฉันตั้งกฎเล็กๆ น้อยๆ สำหรับตัวเอง: เขียนให้ได้ 300 คำทุกวัน คุณสามารถเขียนอะไรก็ได้ แต่คุณไม่สามารถเขียนได้",
     "ในตอนแรกมันเจ็บปวดมาก ฉันนั่งอยู่ที่โต๊ะเป็นเวลานานและไม่สามารถกลั้นคำพูดได้ ต่อมาฉันตระหนักว่าฉันตั้งมาตรฐานไว้สูงเกินไป",
     "เปลี่ยนเป้าหมายเป็น \"เขียนลงไป\" แทน \"เขียนให้ดี\" แล้วความกดดันจะหายไปทันที",
     "เนื้อหาที่เขียนมีความหลากหลาย: สิ่งที่ฉันกินวันนี้, ปัญหาเล็กๆ น้อยๆ ในที่ทำงาน และประโยคที่ฉันเห็น",
     "การเปลี่ยนแปลงครั้งใหญ่ที่สุดหลังจากความอุตสาหะคือการแสดงออกของฉันราบรื่นขึ้น และการเขียนรายงานรายสัปดาห์และการส่งข้อความก็เป็นระเบียบมากขึ้น",
     "หากต้องการเริ่มแนะนำให้เริ่มด้วย 100 คำ ปิดเมื่อเขียนเสร็จและอย่าย้อนกลับมาแก้ไข"
    ]
   },
   "p3": {
    "title": "สร้างบล็อกส่วนตัวตั้งแต่เริ่มต้น: บันทึกข้อผิดพลาด",
    "summary": "ชื่อโดเมน โฮสติ้ง การสร้าง การใช้งาน บันทึกทีละขั้นตอนของปัญหาและวิธีแก้ปัญหาที่ฉันพบเมื่อสร้างบล็อกนี้",
    "body": [
     "ฉันคิดที่จะเริ่มบล็อกมาสามปีแล้ว และในที่สุดฉันก็เริ่มได้ในปีนี้",
     "ชื่อโดเมนถูกซื้อจากผู้รับจดทะเบียนและแก้ไขไปยังแพลตฟอร์มโฮสติ้งซึ่งใช้เวลาน้อยกว่าครึ่งชั่วโมง",
     "ข้อผิดพลาดที่ยาวที่สุดคือใบรับรอง HTTPS ไม่มีผล และต้องใช้เวลานานกว่าสิบนาทีจึงจะออกโดยอัตโนมัติ",
     "ข้อผิดพลาดอีกประการหนึ่งคือขนาดตัวอักษรในเวอร์ชันมือถือเล็กเกินไป ซึ่งแก้ไขได้ในภายหลังโดยการเพิ่มวิวพอร์ตและเบรกพอยต์ที่ตอบสนอง",
     "คำแนะนำ: เรียกใช้งานก่อน จากนั้นค่อย ๆ ปรับให้เหมาะสม อย่ายึดติดกับกรอบตั้งแต่เริ่มต้น"
    ]
   },
   "p8": {
    "title": "เมื่อถ่ายภาพด้วยโทรศัพท์มือถือ การจัดองค์ประกอบภาพมีความสำคัญมากกว่าอุปกรณ์",
    "summary": "คุณสามารถถ่ายภาพที่ดีได้โดยไม่ต้องใช้กล้อง ผมขอแบ่งปันเคล็ดลับทั่วไปในการถ่ายภาพด้วยโทรศัพท์มือถือของผม",
    "body": [
     "หลายคนคิดว่าสาเหตุที่รูปถ่ายไม่สวยเป็นเพราะมือถือไม่ดีพอ ที่จริงแล้ว 90% ของปัญหาอยู่ที่การจัดองค์ประกอบภาพ",
     "เคล็ดลับข้อแรก: เปิดเส้นตารางและวางตัวแบบบนบรรทัดที่สาม ภาพจะสบายขึ้นทันที",
     "เคล็ดลับที่สอง: ค้นหาผู้มีโอกาสเป็นลูกค้า แม้แต่กิ่งก้านหรือกรอบหน้าต่างก็สามารถทำให้ภาพถ่ายดูเป็นชั้นๆ ได้",
     "เคล็ดลับที่สาม: นั่งยองๆ แล้วถ่ายรูป เปลี่ยนมุมรับภาพ แล้วคุณจะสามารถถ่ายภาพสถานที่ธรรมดาๆ ได้อย่างสดชื่น",
     "เคล็ดลับที่สี่: การรอคอยแสงสว่าง แสงสว่างในตอนเช้าและตอนเย็นจะนุ่มนวลที่สุด และหลีกเลี่ยงแสงแดดตอนกลางวันให้มากที่สุด",
     "สุดท้าย: ถ่ายรูปเพิ่มอีกสองสามภาพแล้วลบ 90% หลังจากถ่ายไปแล้ว เก็บภาพนั้นไว้เพียงภาพเดียว"
    ]
   },
   "p9": {
    "title": "อ่านบันทึกบางส่วนจาก \"Inside the Matter\"",
    "summary": "นี่คือหนังสือเกี่ยวกับรัฐบาลท้องถิ่นของจีนและการดำเนินการทางเศรษฐกิจ หลังจากอ่านแล้วก็เกิดความเข้าใจใหม่กับข่าวหลายรายการ",
    "body": [
     "สิ่งที่ทำให้ฉันประทับใจมากที่สุดเกี่ยวกับหนังสือเล่มนี้ก็คือ หนังสือเล่มนี้ไม่รีบด่วนตัดสิน แต่ต้องอธิบายอย่างชัดเจนก่อนว่าสิ่งต่างๆ ทำงานอย่างไร",
     "หนังสือเล่มนี้พูดถึงการเงินที่ดิน การส่งเสริมการลงทุน และการลงทุนภาครัฐ ข่าวมากมายที่ไม่สามารถเข้าใจได้ก่อนหน้านี้ก็เข้าใจได้ทันที",
     "ประโยคที่ทำให้ฉันประทับใจมากที่สุด: มีเพียงการเข้าใจสถานการณ์ปัจจุบันเท่านั้นที่เราจะสามารถหารือเกี่ยวกับการเปลี่ยนแปลงได้",
     "ผู้เขียนได้อ่านเพิ่มเติมในตอนท้ายของแต่ละบท ผมติดตามรายชื่อหนังสือแล้วเจออีก 2 เล่มก็ได้รับอะไรมากมาย",
     "แนะนำให้เพื่อน ๆ ที่สนใจเรื่องเศรษฐกิจและการพัฒนาเมืองอ่านได้ไม่น่าเบื่อ"
    ]
   },
   "p4": {
    "title": "ฉันไปทะเลสาบตะวันตกในช่วงสุดสัปดาห์",
    "summary": "ทะเลสาบตะวันตกในวันที่มีเมฆมากก็มีความสวยงามเช่นกัน ดังนั้นฉันจะบันทึกภาพและอารมณ์แบบสุ่ม",
    "body": [
     "ฉันออกไปตอนหกโมงเช้าวันเสาร์ มีเพียงคนแก่ที่ออกกำลังกายตอนเช้าและมีนกพิราบสองสามตัวอยู่ข้างทะเลสาบตะวันตก",
     "ในวันที่มีเมฆมากไม่มีแสงแดด แต่พื้นผิวทะเลสาบก็เหมือนกระจกฝ้า และเงาของภูเขาที่อยู่ไกลๆ ก็จางหายไป",
     "ฉันถ่ายรูปไปหลายสิบรูป แต่สุดท้ายฉันก็พอใจแค่สามรูปเท่านั้น",
     "บางครั้งการชะลอตัวและออกไปเดินเล่นสามารถคลายความเครียดได้มากกว่าการเลื่อนดูโทรศัพท์ทั้งวัน"
    ]
   },
   "p10": {
    "title": "เริ่มต้นใช้งานเค้าโครง CSS Grid: เริ่มต้นด้วยเค้าโครงสามคอลัมน์",
    "summary": "ใช้ Grid เพื่อเขียนเค้าโครงสามคอลัมน์แบบคลาสสิกใหม่และชี้แจงการใช้พื้นที่เทมเพลตกริด",
    "body": [
     "ในอดีต เมื่อเขียนเลย์เอาต์แบบสามคอลัมน์ คุณจะต้องใช้ float หรือ flex Nesting แต่การใช้ Grid ต้องใช้เพียงไม่กี่บรรทัดเท่านั้น",
     "ขั้นแรกให้เขียน display:grid ไปยังคอนเทนเนอร์ จากนั้นใช้ grid-template-columns เพื่อกำหนดความกว้างของทั้งสามคอลัมน์",
     "grid-template-areas เป็นคุณสมบัติที่ฉันชอบ: วาดเลย์เอาต์พร้อมข้อความและทำความเข้าใจได้ทันที",
     "ใช้ช่องว่างเพื่อควบคุมระยะห่าง โดยไม่จำเป็นต้องเขียนระยะขอบสำหรับองค์ประกอบลูก",
     "การตอบสนองก็ง่ายเช่นกัน เพียงแทนที่ grid-template-area ในคิวรีสื่อด้วยการจัดเรียงด้านบนและด้านล่าง",
     "การรองรับเบราว์เซอร์นั้นดีมากและสามารถใช้งานโปรเจ็กต์ใหม่ได้อย่างมั่นใจ"
    ]
   },
   "p11": {
    "title": "จะจัดเวลาอย่างไรเมื่อทำงานในโครงการคนเดียว?",
    "summary": "โดยไม่ต้องได้รับแรงกระตุ้นจากหัวหน้าหรือเพื่อนร่วมงาน จะทำโปรเจ็กต์ให้สำเร็จได้อย่างไร?",
    "body": [
     "ศัตรูที่ใหญ่ที่สุดของคนที่ทำงานในโครงการไม่ใช่ปัญหาทางเทคนิค แต่เป็นการขาดการควบคุมดูแล",
     "วิธีการของฉันคือแบ่งเป้าหมายใหญ่ๆ ออกเป็นงานเล็กๆ ซึ่งสามารถทำให้เสร็จได้ภายใน 30 นาทีต่อวัน แล้วเขียนลงในกระดาษโน้ต",
     "ทำสิ่งที่ยากที่สุดก่อนทุกวัน แล้วปล่อยให้ตัวเองตกปลาหลังจากทำเสร็จแล้ว",
     "หากคุณไม่แตะโค้ดในช่วงสุดสัปดาห์ คุณจะกลับมาในวันจันทร์พร้อมไอเดียเพิ่มเติม",
     "เคล็ดลับอีกประการหนึ่ง: เปิดเผยความคืบหน้าต่อสาธารณะ โพสความคืบหน้าเพื่อให้มีคนดูได้และโอกาสจะดูไม่เสร็จน้อยลง"
    ]
   },
   "p12": {
    "title": "เพิ่มกระดานข้อความในบล็อกของคุณ: ตั้งแต่การออกแบบไปจนถึงการเปิดตัว",
    "summary": "ฟังก์ชันเล็กๆ ที่ดูเรียบง่าย ประเด็นใดบ้างที่ควรพิจารณาในการใช้งานจริง",
    "body": [
     "ข้อกำหนดของกระดานข้อความนั้นง่ายมาก: ป้อนชื่อและเนื้อหา คลิกเผยแพร่ จากนั้นจะปรากฏด้านล่าง",
     "แบ็กเอนด์ใช้ POST /api/guestbook เพื่อรับ ตรวจสอบข้อมูลที่ไม่ว่างเปล่าและความยาว และจัดเก็บไว้ในไฟล์ JSON",
     "ส่วนหน้าควรแสดงในแง่ดีก่อนหรือรอให้ส่วนหลังกลับมา? ฉันเลือกที่จะรอการส่งคืน มันง่ายและเชื่อถือได้",
     "ป้องกัน XSS ด้วย: เนื้อหาข้อความทั้งหมดจะต้องถูกหลีกก่อนที่จะเรนเดอร์ และไม่สามารถสะกดเป็น innerHTML ได้โดยตรง",
     "กระดานข้อความไม่ได้แบ่งหน้าในขณะนี้ เราจะเพิ่มเมื่อมีข้อความเพิ่มเติม",
     "ฟังก์ชันขนาดเล็กยังต้องคำนึงถึงสถานการณ์ความล้มเหลวด้วย เมื่อเครือข่ายถูกตัดการเชื่อมต่อ ผู้ใช้จะต้องได้รับแจ้งและไม่สามารถล้มเหลวโดยไม่โต้ตอบได้"
    ]
   }
  },
  "about": [
   "สวัสดี ฉันชื่อ Da Feiyu วิศวกรส่วนหน้าที่ทำงานในหางโจว ฉันชอบทำให้สิ่งที่ซับซ้อนเป็นเรื่องง่าย และฉันก็ชอบเดินไปรอบๆ พร้อมกับกล้องในช่วงสุดสัปดาห์ด้วย",
   "บล็อกนี้ใช้เพื่อบันทึกบันทึกการเรียน การทบทวนโครงการ และเศษเสี้ยวของชีวิตบางส่วน หากเนื้อหาเป็นประโยชน์ต่อคุณ โปรดฝากข้อความไว้เพื่อสื่อสาร"
  ],
  "projects": [
   [
    "ระบบบล็อกส่วนตัว",
    "แบ็กเอนด์ Node.js ที่พึ่งพาเป็นศูนย์ + ส่วนหน้า HTML ดั้งเดิม รองรับบทความ เอกสารสำคัญ และกระดานข้อความ"
   ],
   [
    "อุปกรณ์บีบอัดรูปภาพ",
    "เบราว์เซอร์บีบอัดรูปภาพในเครื่องโดยไม่ต้องอัปโหลดไปยังเซิร์ฟเวอร์ และรองรับการส่งออกเป็นชุด"
   ],
   [
    "รายการสิ่งที่ต้องทำประจำวัน",
    "เครื่องมือสิ่งที่ต้องทำที่เรียบง่าย ข้อมูลจะถูกจัดเก็บไว้ในเครื่องและสามารถใช้งานได้ทันทีหลังจากเปิดขึ้นมา"
   ]
  ],
  "skills": [
   "HTML/ซีเอสเอส",
   "จาวาสคริปต์",
   "โหนด js",
   "การออกแบบ UI"
  ],
  "changelog": [
   "การสลับหลายภาษา (20 ภาษา รองรับ RTL) การสร้างอินเทอร์เฟซใหม่ (การนำทางใหม่ ตารางการ์ด หน้าแรกของการไล่ระดับสี) ป้ายสถิติหน้าแรก",
   "การแก้ไขแบนเนอร์ไล่ระดับสีในหน้าแรก, ปกสีบทความ, อันดับการอ่าน TOP5, แท็กคลาวด์, คอลเลกชันบทความและการกรองคอลเลกชัน, การอ่านล่าสุด, การปรับขนาดข้อความสามระดับ, สถิติการอ่านบทความ, กด / เพื่อค้นหาอย่างรวดเร็ว",
   "หน้าแรกใหม่ล่าสุด (คำทักทาย ประโยคของวันนี้ ป้ายเวอร์ชัน) แถบประกาศแบบเลื่อนที่ด้านบน ชุดสีของธีมสามชุด (สีคราม/เทอร์ควอยซ์/สีส้มโทนอุ่น) แถบความคืบหน้าในการอ่าน การประมาณเวลาในการอ่าน การถูกใจบทความ การอ่านบทความแบบสุ่ม บทความก่อนหน้า/บทความถัดไป คัดลอกลิงก์บทความ และสถิติของเว็บไซต์",
   "บล็อกออนไลน์และสนับสนุนบทความ การค้นหา การกรองแท็ก การเก็บถาวร กระดานข้อความ และธีมสีอ่อนและสีเข้ม"
  ],
  "quotes": [
   "ใช้เวลาของคุณมันเร็วขึ้น",
   "การใช้ชีวิตในวันนี้ให้ดีคือแผนการที่ดีที่สุด",
   "การเริ่มต้นด้วยการเขียนลงไปนั้นง่ายกว่าการคิดให้ถี่ถ้วน",
   "น้อยแต่มาก เรียบง่ายคือยากที่สุด",
   "การอ่านหนังสือดีๆ ดีกว่าการเลื่อนดูโทรศัพท์ตลอดทั้งวัน",
   "เรียกใช้งานก่อน จากนั้นจึงเพิ่มประสิทธิภาพให้ช้าๆ",
   "ชีวิตไม่ใช่การรอให้พายุผ่านไป แต่คือการเรียนรู้ที่จะเต้นรำท่ามกลางสายฝน",
   "ความพากเพียรทั้งหมดจะกลายเป็นแสงสว่างในที่สุด"
  ],
  "greet": [
   "สวัสดีตอนเช้า",
   "สวัสดีตอนบ่าย",
   "สวัสดีตอนบ่าย",
   "สวัสดีตอนเย็น",
   "เป็นเวลาดึกแล้ว"
  ],
  "tags": [
   "ส่วนหน้า",
   "บทช่วยสอน",
   "ชีวิต",
   "อ่าน",
   "เรียงความ"
  ],
  "misc": {
   "announce": "🎉 บล็อก v4.0.0 การแก้ไขใหม่: การสลับหลายภาษา (20 ภาษา) · อินเทอร์เฟซใหม่ · ตารางบทความ · แถบความคืบหน้าในการอ่าน · การรวบรวมบทความ · อันดับการอ่าน · แท็กคลาวด์",
   "hint_online": "เชื่อมต่อแบ็กเอนด์ · บทความและความคิดเห็นซิงโครไนซ์แบบเรียลไทม์",
   "hint_offline": "โหมดออฟไลน์ · ข้อมูลจะถูกบันทึกไว้ในเบราว์เซอร์ท้องถิ่นเท่านั้น",
   "stat_tpl": "บทความ {n} ทั้งหมด · {c} คำ · อัปเดตล่าสุด {d}",
   "readtime_tpl": "ประมาณ {n} นาที",
   "views_tpl": "👁 {n} อ่านแล้ว",
   "year_tpl": "{y} ปี ({n} บทความ)",
   "reader_meta_tpl": "{date} · {tag} · ประมาณ {n} นาที · {c} คำ",
   "empty_search": "ไม่พบบทความที่เกี่ยวข้อง โปรดลองเปลี่ยนคำหลัก~",
   "empty_recent": "ยังไม่มีบันทึกการอ่าน ~",
   "empty_rank": "ยังไม่มีข้อมูล",
   "empty_tags": "ยังไม่มีแท็ก",
   "toast_guest_empty": "เขียนเนื้อหาบางส่วนก่อนแล้วจึงเผยแพร่",
   "toast_guest_ok": "โพสต์ข้อความเรียบร้อยแล้ว",
   "toast_guest_fail": "การเผยแพร่ล้มเหลว โปรดลองอีกครั้งในภายหลัง",
   "toast_guest_local": "โพสต์ข้อความเรียบร้อยแล้ว (เฉพาะเครื่องนี้เท่านั้น)",
   "toast_like": "ขอบคุณสำหรับสิ่งที่ชอบ",
   "toast_unlike": "เหมือนยกเลิก",
   "toast_fav": "รวบรวม",
   "toast_unfav": "ยกเลิกรายการโปรดแล้ว",
   "toast_font": "ขนาดตัวอักษร: {n}พิกเซล",
   "toast_link": "คัดลอกลิงก์บทความแล้ว",
   "toast_email": "คัดลอกอีเมลแล้ว: {e}",
   "toast_email_fail": "การคัดลอกล้มเหลว ที่อยู่อีเมลคือ: {e}",
   "toast_share": "เบราว์เซอร์ปัจจุบันไม่รองรับการแชร์ เพียงคัดลอกลิงก์ในแถบที่อยู่",
   "contact_email": "✉️ อีเมล์",
   "contact_copy_email": "📋 คัดลอกอีเมล",
   "contact_share": "🔗 แชร์เพจนี้"
  }
 },
 "vi": {
  "posts": {
   "p1": {
    "title": "Sử dụng CSS gốc để thực hiện chuyển đổi chủ đề đẹp mắt",
    "summary": "Không cần giới thiệu bất kỳ thư viện nào, chỉ sử dụng các biến CSS và một chút JavaScript, bạn có thể chuyển đổi chủ đề sáng và tối mượt mà.",
    "body": [
     "Nhiều người nghĩ rằng việc chuyển đổi chủ đề cần có framework, nhưng thực tế, các biến CSS gốc có thể làm được điều đó.",
     "Bước 1: Xác định tất cả các màu dưới dạng các biến trong :root, chẳng hạn như màu nền, màu văn bản và màu đường viền.",
     "Bước 2: Treo thuộc tính chủ đề dữ liệu trên html và viết phần ghi đè biến của html[data-theme=dark].",
     "Bước 3: Chỉ thay đổi thuộc tính này khi chuyển đổi và lưu trữ trong localStorage để không bị mất sau khi làm mới.",
     "Cuối cùng, thêm bảng màu ưa thích và bạn có thể theo dõi hệ thống trong lần truy cập đầu tiên. Toàn bộ quá trình mất ít hơn năm mươi dòng mã."
    ]
   },
   "p5": {
    "title": "Tôi đã viết một chương trình phụ trợ blog không phụ thuộc bằng cách sử dụng Node",
    "summary": "Không cần sử dụng Express hoặc cài đặt bất kỳ gói nào, chỉ cần sử dụng mô-đun http đi kèm với Node để xây dựng một chương trình phụ trợ blog có thể sử dụng được.",
    "body": [
     "Lúc đầu tôi muốn cài đặt Express, nhưng sau này tôi thấy nhu cầu của mình rất đơn giản: đọc bài viết, gửi tin nhắn và quay lại trang tĩnh.",
     "Ba mô-đun http, fs và đường dẫn đi kèm với Node là hoàn toàn đủ, loại bỏ nhu cầu cập nhật node_modules và phụ thuộc.",
     "Hãy chú ý đến vấn đề truyền tải đường dẫn đối với các tệp tĩnh: sau khi bình thường hóa đường dẫn yêu cầu, bạn phải kiểm tra xem nó có còn trong thư mục chung hay không.",
     "Dữ liệu được lưu trữ trực tiếp trong các tệp JSON. Khi ghi, hãy ghi tệp tạm thời trước rồi đổi tên để tránh hỏng dữ liệu do mất điện giữa chừng.",
     "Giao diện theo kiểu REST: GET list, GET single, POST để thêm, DELETE để xóa. Mã trạng thái phải là 201 nếu là 201 và 404 nếu là 404.",
     "Toàn bộ phần phụ trợ dài dưới 300 dòng và có thể đọc rõ ràng. Chỉ cần sao chép một thư mục khi triển khai."
    ]
   },
   "p6": {
    "title": "Kiểm tra nhanh các lệnh Git thường dùng: 10 lệnh tôi sử dụng hàng ngày",
    "summary": "Từ trạng thái đến rebase, hãy biên soạn danh sách các lệnh Git mà bạn nhập hàng ngày.",
    "body": [
     "trạng thái git: Không có lệnh nào được gõ nhiều nhất mỗi ngày. Chỉ cần gõ nó và bạn sẽ biết nó hiện ở đâu và những gì đã được thay đổi.",
     "git add -p: Chọn các thay đổi sẽ được gửi theo khối để tránh gửi mã gỡ lỗi cùng nhau.",
     "git commit -m: Ghi rõ \"bạn đã làm gì và tại sao\" trong thông tin gửi. Bạn sẽ cảm ơn bạn ba tháng sau.",
     "git pull --rebase: Sử dụng rebase khi kéo mã và lịch sử gửi sẽ là một đường thẳng rõ ràng.",
     "git log --oneline --graph: Nhìn vào biểu đồ cam kết, rất trực quan khi khắc phục sự cố.",
     "git stash: cứu tinh khi bạn tạm cắt cành và không muốn nộp sản phẩm dở dang.",
     "git diff / git diff --staged: Phải đọc trước khi gửi để tránh bị sửa file sai.",
     "git reset --soft HEAD~1: Hoàn tác lần xác nhận cuối cùng nhưng giữ nguyên các thay đổi. Nó rất hữu ích để thay đổi thông tin cam kết.",
     "git hoàn nguyên: Không sử dụng thiết lập lại cho các xác nhận đã được đẩy đến đầu xa. Sẽ an toàn hơn khi sử dụng hoàn nguyên.",
     "git switch -c: Tạo nhánh mới và chuyển nhánh, với ngữ nghĩa rõ ràng hơn thanh toán."
    ]
   },
   "p2": {
    "title": "Danh sách sách năm 2026 của tôi",
    "summary": "Tôi đã đọc 18 cuốn sách trong năm nay. Tôi xin chọn ra 5 cuốn sách được khuyên dùng nhiều nhất và nói về những thay đổi mà chúng mang lại cho tôi.",
    "body": [
     "Mục tiêu nhỏ tôi đặt ra cho mình trong năm nay là đọc được 15 cuốn sách và tôi đã vượt mục tiêu là 18 cuốn.",
     "Năm cuốn sách được khuyên dùng nhiều nhất: \"Bên trong sự việc\", \"Lược sử nhân loại\", \"Viết lách\", \"Dũng cảm để bị ghét\" và \"Những nguyên tắc\".",
     "Lợi ích lớn nhất từ ​​việc đọc không phải là bạn có thể nhớ được bao nhiêu kiến ​​thức mà là cách bạn có thể nhìn nhận vấn đề từ nhiều góc độ hơn khi gặp phải chúng.",
     "Năm tới tôi muốn thử viết bài đọc hàng tháng để ép mình đầu ra."
    ]
   },
   "p7": {
    "title": "Tại sao tôi bắt đầu viết 300 từ mỗi ngày",
    "summary": "Viết không phải là tài năng mà là một thói quen. Ghi lại cảm giác của bạn sau khi viết 300 từ mỗi ngày trong ba tháng.",
    "body": [
     "Ba tháng trước, tôi đặt ra cho mình một quy tắc nhỏ: viết 300 từ mỗi ngày. Bạn có thể viết bất cứ điều gì, nhưng bạn không thể không viết.",
     "Lúc đầu nó rất đau. Tôi ngồi vào bàn một lúc lâu và không kìm được một lời. Sau này tôi nhận ra rằng mình đã đặt tiêu chuẩn quá cao.",
     "Hãy thay đổi mục tiêu thành “viết ra” thay vì “viết thật hay”, áp lực sẽ biến mất ngay lập tức.",
     "Nội dung viết rất đa dạng: hôm nay tôi ăn gì, một vấn đề nhỏ trong công việc và một câu tôi đã nhìn thấy.",
     "Thay đổi lớn nhất sau khi kiên trì là biểu cảm của tôi đã trở nên mượt mà hơn, việc viết báo cáo hàng tuần và gửi tin nhắn cũng ngăn nắp hơn.",
     "Nếu muốn bắt đầu thì nên bắt đầu bằng 100 từ, viết xong thì đóng lại, không quay lại thay đổi."
    ]
   },
   "p3": {
    "title": "Xây dựng blog cá nhân từ đầu: hồ sơ về những cạm bẫy",
    "summary": "Tên miền, hosting, thi công, triển khai, ghi lại từng bước các vấn đề và giải pháp mình gặp phải khi xây dựng blog này.",
    "body": [
     "Tôi đã suy nghĩ về việc bắt đầu viết blog trong ba năm và cuối cùng tôi đã bắt đầu nó trong năm nay.",
     "Tên miền được mua từ nhà đăng ký và phân giải sang nền tảng lưu trữ, quá trình này chỉ mất chưa đầy nửa giờ.",
     "Cạm bẫy lâu nhất là chứng chỉ HTTPS không có hiệu lực và phải mất hơn mười phút để nó được cấp tự động.",
     "Một nhược điểm khác là kích thước phông chữ trên phiên bản di động quá nhỏ, vấn đề này đã được giải quyết sau đó bằng cách thêm các điểm dừng khung nhìn và phản hồi.",
     "Gợi ý: hãy chạy nó trước, sau đó từ từ tối ưu hóa nó. Đừng bám vào khuôn khổ ngay từ đầu."
    ]
   },
   "p8": {
    "title": "Khi chụp ảnh bằng điện thoại di động, bố cục quan trọng hơn thiết bị",
    "summary": "Bạn có thể chụp những bức ảnh đẹp mà không cần máy ảnh. Hãy để tôi chia sẻ một số thủ thuật chụp ảnh phổ biến trên điện thoại di động của tôi.",
    "body": [
     "Nhiều người cho rằng nguyên nhân ảnh không đẹp là do điện thoại di động không đủ tốt. Trên thực tế, 90% vấn đề nằm ở bố cục.",
     "Mẹo đầu tiên: bật các đường lưới và đặt chủ thể ở dòng thứ ba. Hình ảnh sẽ ngay lập tức trở nên thoải mái hơn.",
     "Mẹo thứ hai: tìm kiếm khách hàng tiềm năng. Ngay cả một cành cây hoặc khung cửa sổ cũng có thể tạo cho bức ảnh vẻ ngoài nhiều lớp.",
     "Mẹo thứ ba: Ngồi xổm xuống và chụp ảnh, thay đổi góc nhìn và bạn có thể chụp ảnh những địa điểm bình thường với cảm giác tươi mới.",
     "Mẹo thứ tư: chờ đợi ánh sáng. Ánh sáng vào buổi sáng và buổi tối là dịu nhất, đồng thời tránh ánh nắng giữa trưa càng nhiều càng tốt.",
     "Việc cuối cùng: Chụp thêm vài tấm nữa và xóa 90% sau khi chụp. Chỉ giữ lại hình ảnh đó thôi."
    ]
   },
   "p9": {
    "title": "Đọc một số ghi chú từ \"Inside the Matter\"",
    "summary": "Đây là cuốn sách về chính quyền địa phương và hoạt động kinh tế của Trung Quốc. Sau khi đọc nó, tôi đã có được sự hiểu biết mới về nhiều tin tức.",
    "body": [
     "Điều làm tôi ấn tượng nhất ở cuốn sách này là nó không vội phán xét mà trước hết giải thích rõ ràng mọi việc diễn ra như thế nào.",
     "Cuốn sách nói về tài chính đất đai, xúc tiến đầu tư và đầu tư của chính phủ. Rất nhiều tin tức trước đây không thể hiểu được ngay lập tức được hiểu ra.",
     "Câu làm tôi ấn tượng nhất: Chỉ khi hiểu được tình hình hiện tại thì chúng ta mới có thể thảo luận về những thay đổi.",
     "Tác giả có phần đọc mở rộng ở cuối mỗi chương. Tôi theo danh sách sách và tìm thấy thêm hai cuốn sách và học được rất nhiều.",
     "Được giới thiệu cho những người bạn quan tâm đến kinh tế và phát triển đô thị, đây là một cuốn sách không nhàm chán."
    ]
   },
   "p4": {
    "title": "Tôi đi Hồ Tây vào cuối tuần",
    "summary": "Hồ Tây ngày nhiều mây cũng có vẻ đẹp riêng nên mình sẽ ghi lại một số bức ảnh và tâm trạng ngẫu nhiên.",
    "body": [
     "Tôi ra ngoài lúc sáu giờ sáng thứ Bảy. Chỉ có những ông già đang tập thể dục buổi sáng và vài chú chim bồ câu bên Hồ Tây.",
     "Ngày nhiều mây không có ánh nắng, mặt hồ như một tấm kính mờ, bóng núi xa xa mờ nhạt.",
     "Tôi đã chụp hàng tá bức ảnh nhưng cuối cùng tôi chỉ hài lòng với ba bức.",
     "Đôi khi việc sống chậm lại và đi dạo có thể làm giảm căng thẳng hơn là lướt điện thoại cả ngày."
    ]
   },
   "p10": {
    "title": "Bắt đầu với bố cục Lưới CSS: bắt đầu với bố cục ba cột",
    "summary": "Sử dụng Lưới để viết lại bố cục ba cột cổ điển và làm rõ cách sử dụng các vùng mẫu lưới.",
    "body": [
     "Trước đây, khi viết bố cục ba cột, bạn phải sử dụng lồng float hoặc flex, nhưng sử dụng Grid chỉ yêu cầu một vài dòng.",
     "Đầu tiên ghi display:grid vào vùng chứa, sau đó sử dụng Grid-template-columns để đặt độ rộng của ba cột.",
     "Grid-template-areas là tính năng yêu thích của tôi: vẽ bố cục bằng văn bản và hiểu chúng trong nháy mắt.",
     "Sử dụng khoảng trống để kiểm soát khoảng cách, loại bỏ nhu cầu viết lề cho các phần tử con.",
     "Khả năng phản hồi cũng đơn giản: chỉ cần thay thế các vùng mẫu lưới trong truy vấn phương tiện bằng cách sắp xếp trên và dưới.",
     "Hỗ trợ trình duyệt đã rất tốt và các dự án mới có thể được sử dụng một cách tự tin."
    ]
   },
   "p11": {
    "title": "Làm thế nào để sắp xếp thời gian khi làm dự án một mình?",
    "summary": "Nếu không có sự thúc giục của sếp hoặc đồng nghiệp, làm sao một người có thể hoàn thành dự án?",
    "body": [
     "Kẻ thù lớn nhất của người làm dự án không phải là khó khăn về mặt kỹ thuật mà là thiếu sự giám sát.",
     "Phương pháp của tôi là chia các mục tiêu lớn thành những nhiệm vụ nhỏ có thể hoàn thành trong 30 phút mỗi ngày và viết chúng vào những tờ giấy ghi chú.",
     "Hãy làm việc khó nhất trước tiên mỗi ngày, sau đó cho phép bản thân đi câu cá sau khi hoàn thành việc đó.",
     "Nếu bạn không chạm vào mã vào cuối tuần, bạn sẽ quay lại vào thứ Hai với nhiều ý tưởng hơn.",
     "Một mẹo khác: công khai tiến độ. Đăng tiến độ để ai đó có thể xem và sẽ ít có khả năng bị dở dang."
    ]
   },
   "p12": {
    "title": "Thêm bảng tin vào blog của bạn: từ thiết kế đến ra mắt",
    "summary": "Một chức năng nhỏ tưởng chừng đơn giản, khi triển khai thực tế cần lưu ý những vấn đề gì?",
    "body": [
     "Yêu cầu về bảng tin rất đơn giản: nhập tên và nội dung, bấm xuất bản sẽ hiển thị bên dưới.",
     "Phần phụ trợ sử dụng POST /api/guestbook để nhận, xác minh độ dài và không trống rồi lưu trữ vào tệp JSON.",
     "Giao diện người dùng nên hiển thị lạc quan trước hay đợi mặt sau quay lại? Tôi chọn chờ đợi sự trở lại, nó đơn giản và đáng tin cậy.",
     "Ngoài ra, hãy đề phòng XSS: tất cả nội dung thư phải được thoát trước khi hiển thị và không thể được đánh vần trực tiếp dưới dạng HTML bên trong.",
     "Bảng tin tạm thời không được đánh số trang. Chúng tôi sẽ thêm nó khi có nhiều tin nhắn hơn.",
     "Các chức năng nhỏ cũng phải xem xét các tình huống lỗi: khi mạng bị ngắt kết nối, người dùng phải được nhắc nhở và không thể âm thầm lỗi."
    ]
   }
  },
  "about": [
   "Xin chào, tôi là Da Feiyu, kỹ sư front-end làm việc tại Hàng Châu. Tôi thích biến những điều phức tạp trở nên đơn giản và tôi cũng thích đi dạo xung quanh với chiếc máy ảnh của mình vào cuối tuần.",
   "Blog này được dùng để ghi lại những ghi chép nghiên cứu, đánh giá dự án và một số mảnh ghép cuộc sống của tôi. Nếu nội dung hữu ích với bạn, vui lòng để lại tin nhắn để trao đổi."
  ],
  "projects": [
   [
    "Hệ thống blog cá nhân",
    "Phần phụ trợ Node.js không phụ thuộc + giao diện người dùng HTML gốc, hỗ trợ các bài viết, kho lưu trữ và bảng tin."
   ],
   [
    "Tiện ích nén hình ảnh",
    "Trình duyệt nén hình ảnh cục bộ mà không tải chúng lên máy chủ và hỗ trợ xuất hàng loạt."
   ],
   [
    "danh sách việc cần làm hàng ngày",
    "Là một công cụ việc cần làm tối giản, dữ liệu được lưu trữ cục bộ và có thể được sử dụng ngay sau khi mở."
   ]
  ],
  "skills": [
   "HTML/CSS",
   "JavaScript",
   "Node.js",
   "thiết kế giao diện người dùng"
  ],
  "changelog": [
   "Chuyển đổi đa ngôn ngữ (20 ngôn ngữ, hỗ trợ RTL), xây dựng lại giao diện (điều hướng mới, lưới thẻ, trang chủ gradient), nhãn thống kê trang chủ.",
   "Sửa đổi biểu ngữ gradient trang chủ, bìa màu bài viết, xếp hạng đọc TOP5, đám mây thẻ, bộ sưu tập và lọc bộ sưu tập bài viết, đọc gần đây, điều chỉnh kích thước văn bản ba cấp độ, thống kê đọc bài viết, nhấn / để tìm kiếm nhanh.",
   "Trang chủ hoàn toàn mới (lời chào, câu hôm nay, huy hiệu phiên bản), thanh thông báo cuộn ở trên cùng, ba bộ màu chủ đề (màu chàm/ngọc lam/cam ấm), thanh tiến trình đọc, ước tính thời gian đọc, lượt thích bài viết, đọc ngẫu nhiên một bài viết, bài viết trước/bài tiếp theo, sao chép liên kết bài viết và thống kê trang web.",
   "Blog này trực tuyến và hỗ trợ các bài viết, tìm kiếm, lọc thẻ, lưu trữ, bảng tin và các chủ đề sáng và tối."
  ],
  "quotes": [
   "Hãy dành thời gian của bạn, nó nhanh hơn.",
   "Sống tốt hôm nay là kế hoạch tốt nhất.",
   "Bắt đầu bằng cách viết nó ra sẽ dễ dàng hơn là suy nghĩ kỹ lưỡng.",
   "Ít hơn là nhiều hơn, đơn giản là khó nhất.",
   "Đọc một cuốn sách hay sẽ tốt hơn là lướt điện thoại cả ngày.",
   "Chạy nó trước, sau đó tối ưu hóa nó từ từ.",
   "Cuộc sống không phải là chờ đợi cơn bão đi qua mà là học cách khiêu vũ dưới mưa.",
   "Mọi sự kiên trì cuối cùng sẽ biến thành ánh sáng."
  ],
  "greet": [
   "Chào buổi sáng",
   "Chào buổi chiều",
   "Chào buổi chiều",
   "Buổi tối vui vẻ",
   "Đêm khuya rồi"
  ],
  "tags": [
   "giao diện người dùng",
   "Hướng dẫn",
   "Mạng sống",
   "đọc",
   "Tiểu luận"
  ],
  "misc": {
   "announce": "🎉 Blog v4.0.0 Bản sửa đổi mới: chuyển đổi đa ngôn ngữ (20 ngôn ngữ) · Giao diện mới · Lưới bài viết · Thanh tiến trình đọc · Bộ sưu tập bài viết · Xếp hạng đọc · Đám mây thẻ",
   "hint_online": "Kết nối back-end · Bài viết và bình luận được đồng bộ theo thời gian thực",
   "hint_offline": "Chế độ ngoại tuyến · Dữ liệu chỉ được lưu trong trình duyệt cục bộ",
   "stat_tpl": "Tổng số {n} bài viết · {c} từ · Cập nhật lần cuối {d}",
   "readtime_tpl": "Khoảng {n} phút",
   "views_tpl": "👁 {n} lần đọc",
   "year_tpl": "{y} năm ({n} bài viết)",
   "reader_meta_tpl": "{date} · {tag} · Khoảng {n} phút · {c} từ",
   "empty_search": "Không tìm thấy bài viết liên quan nào, hãy thử thay đổi từ khóa~",
   "empty_recent": "Chưa có bản ghi đọc nào ~",
   "empty_rank": "Chưa có dữ liệu",
   "empty_tags": "Chưa có thẻ nào",
   "toast_guest_empty": "Viết một số nội dung trước rồi xuất bản nó",
   "toast_guest_ok": "Tin nhắn được đăng thành công",
   "toast_guest_fail": "Xuất bản không thành công, vui lòng thử lại sau",
   "toast_guest_local": "Tin nhắn đã được đăng thành công (chỉ máy này)",
   "toast_like": "Cảm ơn vì đã thích",
   "toast_unlike": "Đã hủy lượt thích",
   "toast_fav": "Đã sưu tầm",
   "toast_unfav": "Đã hủy yêu thích",
   "toast_font": "Cỡ chữ: {n}px",
   "toast_link": "Đã sao chép liên kết bài viết",
   "toast_email": "Email đã được sao chép: {e}",
   "toast_email_fail": "Sao chép không thành công, địa chỉ email là: {e}",
   "toast_share": "Trình duyệt hiện tại không hỗ trợ chia sẻ, chỉ cần sao chép liên kết trên thanh địa chỉ",
   "contact_email": "✉️ Email",
   "contact_copy_email": "📋 Sao chép email",
   "contact_share": "🔗 Chia sẻ trang này"
  }
 },
 "id": {
  "posts": {
   "p1": {
    "title": "Gunakan CSS asli untuk membuat peralihan tema yang indah",
    "summary": "Tanpa memperkenalkan perpustakaan apa pun, hanya menggunakan variabel CSS dan sedikit JavaScript, Anda dapat mencapai peralihan tema terang dan gelap dengan lancar.",
    "body": [
     "Banyak orang berpikir bahwa peralihan tema memerlukan kerangka kerja, namun kenyataannya, variabel CSS asli dapat melakukannya.",
     "Langkah 1: Tentukan semua warna sebagai variabel di :root, seperti warna latar belakang, warna teks, dan warna batas.",
     "Langkah 2: Gantungkan atribut data-theme di html, dan tulis penggantian variabel html[data-theme=dark].",
     "Langkah 3: Ubah atribut ini hanya saat berpindah dan simpan di Penyimpanan lokal agar tidak hilang setelah menyegarkan.",
     "Terakhir, tambahkan skema warna pilihan, dan Anda dapat mengikuti sistem pada kunjungan pertama Anda. Seluruh proses memakan waktu kurang dari lima puluh baris kode."
    ]
   },
   "p5": {
    "title": "Saya menulis backend blog tanpa ketergantungan menggunakan Node.js",
    "summary": "Tidak perlu menggunakan Express atau menginstal paket apa pun, cukup gunakan modul http yang disertakan dengan Node untuk membangun backend blog yang dapat digunakan.",
    "body": [
     "Awalnya saya ingin menginstal Express, tetapi kemudian saya menemukan bahwa kebutuhan saya sangat sederhana: membaca artikel, mengirim pesan, dan kembali ke halaman statis.",
     "Tiga modul http, fs, dan path yang disertakan dengan Node sudah cukup memadai, menghilangkan kebutuhan akan node_modules dan pembaruan ketergantungan.",
     "Perhatikan masalah traversal jalur untuk file statis: setelah menormalkan jalur permintaan, Anda harus memeriksa apakah jalur tersebut masih berada di direktori publik.",
     "Data disimpan langsung dalam file JSON. Saat menulis, tulis file sementara terlebih dahulu lalu ganti namanya untuk menghindari kerusakan data akibat pemadaman listrik di tengah penulisan.",
     "Antarmuka mengikuti gaya REST: GET list, GET single, POST untuk menambah, DELETE untuk menghapus. Kode statusnya harus 201 jika seharusnya 201, dan 404 jika seharusnya 404.",
     "Seluruh backend panjangnya kurang dari 300 baris dan dapat dibaca dengan jelas. Cukup salin folder saat menyebarkan."
    ]
   },
   "p6": {
    "title": "Pemeriksaan cepat perintah Git yang umum digunakan: 10 Saya gunakan setiap hari",
    "summary": "Dari status hingga rebase, kompilasi daftar perintah Git yang Anda ketik setiap hari.",
    "body": [
     "git status: Tidak ada satu perintah pun yang paling banyak diketik setiap hari. Ketik saja dan Anda akan tahu di mana sekarang dan apa yang telah diubah.",
     "git add -p: Pilih perubahan yang akan dikirimkan berdasarkan blok untuk menghindari pengiriman kode debug secara bersamaan.",
     "git commit -m: Tulis dengan jelas \"apa yang Anda lakukan dan mengapa\" di informasi pengiriman. Anda akan berterima kasih tiga bulan kemudian.",
     "git pull --rebase: Gunakan rebase saat menarik kode, dan riwayat pengiriman akan menjadi garis lurus yang bersih.",
     "git log --oneline --graph: Lihatlah grafik komit, yang sangat intuitif saat memecahkan masalah.",
     "git stash: penyelamat ketika Anda memotong cabang untuk sementara dan tidak ingin mengirimkan produk setengah jadi.",
     "git diff / git diff --staged: Harus dibaca sebelum mengirimkan untuk mencegah koreksi file yang salah.",
     "git reset --soft HEAD~1: Membatalkan komit terakhir tetapi tetap menyimpan perubahannya. Sangat berguna untuk mengubah informasi komit.",
     "git revert: Jangan gunakan reset untuk komit yang telah didorong ke ujung jarak jauh. Lebih aman menggunakan revert.",
     "git switch -c: Buat cabang baru dan ganti cabang, dengan semantik yang lebih jelas daripada checkout."
    ]
   },
   "p2": {
    "title": "Daftar buku saya tahun 2026",
    "summary": "Saya membaca 18 buku tahun ini. Saya ingin memilih 5 buku yang paling direkomendasikan dan berbicara tentang perubahan yang dibawanya kepada saya.",
    "body": [
     "Target kecil yang saya tetapkan untuk diri saya sendiri tahun ini adalah membaca 15 buku, dan saya melampaui target tersebut menjadi 18 buku.",
     "Lima buku yang paling direkomendasikan: \"Being Inside the Thing\", \"A Brief History of Humanity\", \"Writing\", \"The Courage to Be Disliked\", dan \"Principles\".",
     "Keuntungan terbesar dari membaca bukanlah seberapa banyak pengetahuan yang dapat Anda ingat, tetapi bagaimana Anda dapat melihat masalah dari lebih banyak sudut pandang ketika Anda menghadapinya.",
     "Tahun depan saya ingin mencoba menulis catatan bacaan setiap bulan untuk memaksakan diri menghasilkan output."
    ]
   },
   "p7": {
    "title": "Mengapa saya mulai menulis 300 kata sehari",
    "summary": "Menulis bukanlah sebuah bakat, namun sebuah kebiasaan. Catat perasaan Anda setelah menulis 300 kata sehari selama tiga bulan.",
    "body": [
     "Tiga bulan lalu, saya menetapkan aturan kecil untuk diri saya sendiri: tulis 300 kata setiap hari. Anda bisa menulis apa saja, tapi Anda tidak bisa tidak menulis.",
     "Awalnya sangat menyakitkan. Saya duduk di meja untuk waktu yang lama dan tidak dapat menahan sepatah kata pun. Belakangan saya menyadari bahwa saya telah menetapkan standar yang terlalu tinggi.",
     "Ubah tujuan menjadi \"menulisnya\" daripada \"menulisnya dengan baik\", dan tekanan akan hilang seketika.",
     "Isi yang tertulis bermacam-macam: apa yang saya makan hari ini, masalah kecil di tempat kerja, dan sebuah kalimat yang saya lihat.",
     "Perubahan terbesar setelah bertahan adalah ekspresi saya menjadi lebih lancar, dan menulis laporan mingguan serta mengirim pesan menjadi lebih terorganisir.",
     "Jika ingin memulai, disarankan untuk memulai dengan 100 kata, tutup setelah selesai menulis, dan jangan kembali dan mengubahnya."
    ]
   },
   "p3": {
    "title": "Bangun blog pribadi dari awal: catatan jebakan",
    "summary": "Nama domain, hosting, konstruksi, penerapan, catatan langkah demi langkah masalah dan solusi yang saya temui saat membangun blog ini.",
    "body": [
     "Saya telah berpikir untuk memulai sebuah blog selama tiga tahun, dan akhirnya saya memulainya tahun ini.",
     "Nama domain dibeli dari registrar dan diselesaikan ke platform hosting, yang memakan waktu kurang dari setengah jam.",
     "Kendala terlama adalah sertifikat HTTPS tidak berlaku, dan memerlukan waktu lebih dari sepuluh menit agar sertifikat tersebut diterbitkan secara otomatis.",
     "Kendala lainnya adalah ukuran font pada versi seluler terlalu kecil, yang kemudian diselesaikan dengan menambahkan viewport dan breakpoint responsif.",
     "Saran: jalankan terlebih dahulu, lalu optimalkan secara perlahan. Jangan terpaku pada kerangka di awal."
    ]
   },
   "p8": {
    "title": "Saat mengambil foto dengan ponsel, komposisi lebih penting daripada perlengkapan",
    "summary": "Anda dapat mengambil foto yang bagus tanpa kamera. Izinkan saya berbagi beberapa tip umum fotografi ponsel.",
    "body": [
     "Banyak orang yang mengira penyebab fotonya kurang bagus adalah karena ponselnya kurang bagus. Faktanya, 90% masalahnya terletak pada komposisi.",
     "Tips pertama: nyalakan garis grid dan tempatkan subjek pada baris ketiga. Gambar akan segera menjadi lebih nyaman.",
     "Tip kedua: temukan prospek. Bahkan ranting atau bingkai jendela pun dapat memberikan tampilan berlapis pada foto.",
     "Tips ketiga: Jongkok dan ambil foto, ubah sudut pandang, dan Anda bisa memotret tempat biasa dengan rasa segar.",
     "Tip keempat: menunggu cahaya. Cahaya di pagi dan sore hari adalah yang paling lembut, dan sebisa mungkin hindari sinar matahari tengah hari.",
     "Yang terakhir: Ambil beberapa gambar lagi dan hapus 90% gambarnya setelah diambil. Simpan saja satu gambar itu."
    ]
   },
   "p9": {
    "title": "Baca beberapa catatan dari \"Inside the Matter\"",
    "summary": "Ini adalah buku tentang pemerintahan lokal dan operasi ekonomi Tiongkok. Setelah membacanya, saya memperoleh pemahaman baru tentang banyak berita.",
    "body": [
     "Apa yang paling membuat saya terkesan tentang buku ini adalah buku ini tidak terburu-buru menghakimi, namun terlebih dahulu menjelaskan dengan jelas bagaimana segala sesuatunya bekerja.",
     "Buku ini berbicara tentang pembiayaan tanah, promosi investasi, dan investasi pemerintah. Banyak berita yang tadinya tidak bisa dipahami kini langsung bisa dipahami.",
     "Kalimat yang paling mengesankan bagi saya: Hanya dengan memahami situasi saat ini kita dapat mendiskusikan perubahan.",
     "Penulis memberikan bacaan panjang di akhir setiap bab. Saya mengikuti daftar buku dan menemukan dua buku lagi dan memperoleh banyak hal.",
     "Direkomendasikan untuk teman-teman yang tertarik dengan perekonomian dan pembangunan perkotaan, bacaannya tidak membosankan."
    ]
   },
   "p4": {
    "title": "Saya pergi ke Danau Barat pada akhir pekan",
    "summary": "Danau Barat saat mendung juga memiliki keindahannya, jadi saya akan merekam beberapa foto dan suasana hati secara acak.",
    "body": [
     "Saya keluar pada jam enam pada hari Sabtu pagi. Hanya ada orang-orang tua yang melakukan senam pagi dan beberapa ekor merpati di tepi Danau Barat.",
     "Tidak ada sinar matahari pada hari berawan, namun permukaan danau seperti pecahan kaca buram, dan bayangan pegunungan di kejauhan terlihat samar-samar.",
     "Saya ambil puluhan foto, tapi akhirnya puas hanya dengan tiga.",
     "Terkadang melambat dan berjalan-jalan bisa menghilangkan stres lebih dari sekadar menelusuri ponsel sepanjang hari."
    ]
   },
   "p10": {
    "title": "Memulai tata letak CSS Grid: dimulai dengan tata letak tiga kolom",
    "summary": "Gunakan Grid untuk menulis ulang tata letak tiga kolom klasik dan memperjelas penggunaan area template grid.",
    "body": [
     "Dulu, saat menulis layout tiga kolom, Anda harus menggunakan float atau flex nesting, namun menggunakan Grid hanya membutuhkan beberapa baris.",
     "Pertama tulis display:grid ke wadah, lalu gunakan grid-template-columns untuk mengatur lebar tiga kolom.",
     "grid-template-areas adalah fitur favorit saya: menggambar tata letak dengan teks dan memahaminya secara sekilas.",
     "Gunakan gap untuk mengontrol spasi, menghilangkan kebutuhan untuk menulis margin untuk elemen turunan.",
     "Responsifnya juga sederhana: cukup ganti area template grid di media query dengan pengaturan atas dan bawah.",
     "Dukungan browser sudah sangat baik, dan proyek baru dapat digunakan dengan percaya diri."
    ]
   },
   "p11": {
    "title": "Bagaimana cara mengatur waktu saat mengerjakan suatu proyek sendirian?",
    "summary": "Tanpa desakan dari atasan atau rekan kerja, bagaimana seseorang bisa menyelesaikan proyek tersebut?",
    "body": [
     "Musuh terbesar seseorang yang mengerjakan suatu proyek bukanlah kesulitan teknisnya, melainkan kurangnya pengawasan.",
     "Metode saya adalah dengan memecah tujuan besar menjadi tugas-tugas kecil yang dapat diselesaikan dalam 30 menit sehari dan menuliskannya pada catatan tempel.",
     "Lakukan hal tersulit terlebih dahulu setiap hari, lalu biarkan diri Anda memancing setelah Anda menyelesaikannya.",
     "Jika Anda tidak menyentuh kode pada akhir pekan, Anda akan kembali pada hari Senin dengan lebih banyak ide.",
     "Tip lainnya: publikasikan kemajuannya. Posting kemajuannya sehingga seseorang dapat menontonnya dan kecil kemungkinannya untuk tidak selesai."
    ]
   },
   "p12": {
    "title": "Tambahkan papan pesan ke blog Anda: dari desain hingga peluncuran",
    "summary": "Sebuah fungsi kecil yang tampaknya sederhana, masalah apa yang harus dipertimbangkan dalam implementasi sebenarnya?",
    "body": [
     "Persyaratan papan pesan sangat sederhana: masukkan nama dan konten, klik terbitkan, dan itu akan ditampilkan di bawah.",
     "Backend menggunakan POST /api/guestbook untuk menerima, memverifikasi yang tidak kosong dan panjangnya, dan menyimpannya ke dalam file JSON.",
     "Haruskah bagian depan ditampilkan secara optimis terlebih dahulu atau menunggu bagian belakang kembali? Saya memilih menunggu pengembaliannya, sederhana dan dapat diandalkan.",
     "Juga waspada terhadap XSS: semua konten pesan harus di-escape sebelum dirender dan tidak dapat dieja secara langsung sebagai innerHTML.",
     "Papan pesan tidak diberi nomor halaman untuk saat ini. Kami akan menambahkannya ketika ada lebih banyak pesan.",
     "Fungsi kecil juga harus mempertimbangkan situasi kegagalan: ketika jaringan terputus, pengguna harus diminta dan tidak boleh gagal secara diam-diam."
    ]
   }
  },
  "about": [
   "Halo, saya Da Feiyu, seorang insinyur front-end yang bekerja di Hangzhou. Saya suka membuat hal-hal rumit menjadi sederhana, dan saya juga suka berjalan-jalan dengan kamera di akhir pekan.",
   "Blog ini digunakan untuk mencatat catatan studi saya, review proyek dan beberapa penggalan kehidupan. Jika kontennya bermanfaat bagi Anda, silakan tinggalkan pesan untuk berkomunikasi."
  ],
  "projects": [
   [
    "Sistem blog pribadi",
    "Backend Node.js tanpa ketergantungan + frontend HTML asli, mendukung artikel, arsip, dan papan pesan."
   ],
   [
    "Gadget kompresi gambar",
    "Browser mengompresi gambar secara lokal tanpa mengunggahnya ke server, dan mendukung ekspor batch."
   ],
   [
    "daftar tugas harian",
    "Alat tugas yang minimalis, data disimpan secara lokal dan dapat digunakan segera setelah dibuka."
   ]
  ],
  "skills": [
   "HTML/CSS",
   "JavaScript",
   "Node.js",
   "Desain UI"
  ],
  "changelog": [
   "Peralihan multi-bahasa (20 bahasa, mendukung RTL), rekonstruksi antarmuka (navigasi baru, kisi kartu, beranda gradien), label statistik beranda.",
   "Revisi spanduk gradien halaman beranda, sampul warna artikel, peringkat bacaan TOP5, tag cloud, pengumpulan artikel dan pemfilteran koleksi, bacaan terkini, penyesuaian ukuran teks tiga tingkat, statistik pembacaan artikel, tekan / untuk mencari dengan cepat.",
   "Halaman beranda baru (salam, kalimat hari ini, lencana versi), bilah pengumuman bergulir di bagian atas, tiga set warna tema (nila/pirus/oranye hangat), bilah kemajuan membaca, perkiraan waktu membaca, suka artikel, membaca artikel secara acak, artikel sebelumnya/artikel berikutnya, menyalin tautan artikel, dan statistik situs.",
   "Blog ini online dan mendukung artikel, pencarian, pemfilteran tag, pengarsipan, papan pesan, dan tema terang dan gelap."
  ],
  "quotes": [
   "Luangkan waktu Anda, ini lebih cepat.",
   "Hidup hari ini dengan baik adalah rencana terbaik.",
   "Lebih mudah memulai dengan menuliskannya daripada memikirkannya secara menyeluruh.",
   "Lebih sedikit lebih baik, yang sederhana adalah yang tersulit.",
   "Membaca buku bagus lebih baik daripada menelusuri ponsel Anda sepanjang hari.",
   "Jalankan terlebih dahulu, lalu optimalkan secara perlahan.",
   "Hidup bukan tentang menunggu badai berlalu, tapi tentang belajar menari di tengah hujan.",
   "Semua kegigihan pada akhirnya akan berubah menjadi cahaya."
  ],
  "greet": [
   "Selamat pagi",
   "Selamat siang",
   "Selamat siang",
   "Selamat malam",
   "Ini sudah larut malam"
  ],
  "tags": [
   "ujung depan",
   "tutorial",
   "Kehidupan",
   "membaca",
   "Karangan"
  ],
  "misc": {
   "announce": "🎉 Blog v4.0.0 Revisi baru: peralihan multi-bahasa (20 bahasa) · Antarmuka baru · Kisi artikel · Bilah kemajuan membaca · Koleksi artikel · Peringkat membaca · Tag cloud",
   "hint_online": "Backend terhubung · Artikel dan komentar disinkronkan secara real time",
   "hint_offline": "Mode offline · Data hanya disimpan di browser lokal",
   "stat_tpl": "Total {n} artikel · {c} kata · Terakhir diperbarui {d}",
   "readtime_tpl": "Sekitar {n} menit",
   "views_tpl": "👁 {n} kali dibaca",
   "year_tpl": "{y} tahun ({n} artikel)",
   "reader_meta_tpl": "{date} · {tag} · Tentang {n} menit · {c} kata",
   "empty_search": "Tidak ditemukan artikel relevan, coba ubah kata kunci~",
   "empty_recent": "Belum ada catatan bacaan ~",
   "empty_rank": "Belum ada datanya",
   "empty_tags": "Belum ada tag",
   "toast_guest_empty": "Tulis beberapa konten terlebih dahulu lalu publikasikan",
   "toast_guest_ok": "Pesan berhasil diposting",
   "toast_guest_fail": "Penerbitan gagal, coba lagi nanti",
   "toast_guest_local": "Pesan berhasil dikirim (hanya mesin ini)",
   "toast_like": "Terima kasih atas sukanya",
   "toast_unlike": "Seperti dibatalkan",
   "toast_fav": "Dikumpulkan",
   "toast_unfav": "Favorit yang dibatalkan",
   "toast_font": "Ukuran font: {n} piksel",
   "toast_link": "Tautan artikel disalin",
   "toast_email": "Email telah disalin: {e}",
   "toast_email_fail": "Penyalinan gagal, alamat emailnya adalah: {e}",
   "toast_share": "Browser saat ini tidak mendukung berbagi, cukup salin tautan di bilah alamat",
   "contact_email": "✉️ Surel",
   "contact_copy_email": "📋 Salin email",
   "contact_share": "🔗 Bagikan halaman ini"
  }
 },
 "tr": {
  "posts": {
   "p1": {
    "title": "Güzel bir tema değişikliği yapmak için yerel CSS'yi kullanın",
    "summary": "Herhangi bir kitaplık eklemeden, yalnızca CSS değişkenleri ve biraz JavaScript kullanarak, açık ve koyu tema geçişini sorunsuz bir şekilde gerçekleştirebilirsiniz.",
    "body": [
     "Birçok kişi tema değiştirmenin bir çerçeve gerektirdiğini düşünüyor ancak aslında yerel CSS değişkenleri bunu yapabilir.",
     "Adım 1: Tüm renkleri :root'ta arka plan rengi, metin rengi ve kenarlık rengi gibi değişkenler olarak tanımlayın.",
     "Adım 2: HTML'ye bir data-theme niteliği asın ve html[data-theme=dark] değişkeninin geçersiz kılınmasını yazın.",
     "Adım 3: Bu özelliği yalnızca geçiş yaparken değiştirin ve yenileme sonrasında kaybolmaması için localStorage'da saklayın.",
     "Son olarak, bir tercih-renk şeması ekleyin ve sistemi ilk ziyaretinizde takip edebilirsiniz. Tüm süreç elli satırdan az kod gerektirir."
    ]
   },
   "p5": {
    "title": "Node'u kullanarak sıfır bağımlılıklı bir blog arka ucu yazdım",
    "summary": "Express kullanmanıza veya herhangi bir paket yüklemenize gerek yok; kullanılabilir bir blog arka ucu oluşturmak için yalnızca Node ile birlikte gelen http modülünü kullanın.",
    "body": [
     "İlk başta Express'i yüklemek istedim ancak daha sonra ihtiyaçlarımın çok basit olduğunu fark ettim: makaleleri okumak, mesaj göndermek ve statik sayfalara dönmek.",
     "Node ile birlikte gelen üç http, fs ve path modülü tamamen yeterlidir ve node_modules ve bağımlılık güncellemelerine olan ihtiyacı ortadan kaldırır.",
     "Statik dosyalar için yol geçişi sorununa dikkat edin: istek yolunu normalleştirdikten sonra, onun hâlâ ortak dizinde olup olmadığını kontrol etmelisiniz.",
     "Veriler doğrudan JSON dosyalarında saklanır. Yazarken, yazmanın ortasında elektrik kesintisi nedeniyle veri bozulmasını önlemek için önce geçici dosyayı yazın ve ardından yeniden adlandırın.",
     "Arayüz REST stilini takip eder: GET listesi, GET single, eklemek için POST, silmek için DELETE. Durum kodu 201 ise 201, 404 ise 404 olmalıdır.",
     "Arka ucun tamamı 300 satırdan kısadır ve net bir şekilde okunabilir. Dağıtım sırasında bir klasörü kopyalamanız yeterlidir."
    ]
   },
   "p6": {
    "title": "Yaygın olarak kullanılan Git komutlarının hızlı kontrolü: 10 Her gün kullanıyorum",
    "summary": "Durumdan yeniden temele kadar her gün yazdığınız Git komutlarının bir listesini derleyin.",
    "body": [
     "git status: Her gün en çok yazılan tek bir komut yoktur. Sadece yazın ve şimdi nerede olduğunu ve nelerin değiştiğini bileceksiniz.",
     "git add -p: Hata ayıklama kodunun birlikte gönderilmesini önlemek için blok halinde gönderilecek değişiklikleri seçin.",
     "git commit -m: Gönderim bilgilerine \"ne yaptığınızı ve neden yaptığınızı\" açıkça yazın. Üç ay sonra teşekkür edeceksiniz.",
     "git pull --rebase: Kodu çekerken rebase'i kullanın; gönderim geçmişi temiz, düz bir çizgi olacaktır.",
     "git log --oneline --graph: Sorunları giderirken oldukça sezgisel olan taahhüt grafiğine bakın.",
     "git stash: Bir dalı geçici olarak kestiğinizde ve yarım kalmış bir ürünü teslim etmek istemediğinizde kurtarıcınızdır.",
     "git diff / git diff --staged: Yanlış dosyaların düzeltilmesini önlemek için göndermeden önce okunmalıdır.",
     "git reset --soft HEAD~1: Son işlemi geri alın ancak değişiklikleri koruyun. Commit bilgilerini değiştirmek oldukça faydalıdır.",
     "git revert: Uzak uca aktarılan taahhütler için sıfırlamayı kullanmayın. Geri alma işlevini kullanmak daha güvenlidir.",
     "git switch -c: Yeni bir şube oluşturun ve ödeme işleminden daha net bir anlambilimle şubeleri değiştirin."
    ]
   },
   "p2": {
    "title": "2026 kitap listem",
    "summary": "Bu yıl 18 kitap okudum. En çok tavsiye edilen 5 kitabı seçip bana kattıkları değişikliklerden bahsetmek istiyorum.",
    "body": [
     "Bu yıl kendime koyduğum küçük hedef 15 kitap okumaktı ve hedefi 18 kitaba kadar aştım.",
     "En çok tavsiye edilen beş kitap: \"Şeyin İçinde Olmak\", \"İnsanlığın Kısa Tarihi\", \"Yazmak\", \"Beğenilmeme Cesareti\" ve \"İlkeler\".",
     "Okumanın en büyük kazancı ne kadar bilgiyi hatırlayabildiğiniz değil, sorunlarla karşılaştığınızda nasıl daha farklı açılardan bakabildiğinizdir.",
     "Gelecek yıl kendimi çıktı almaya zorlamak için her ay bir okuma notu yazmayı denemek istiyorum."
    ]
   },
   "p7": {
    "title": "Neden günde 300 kelime yazmaya başladım?",
    "summary": "Yazmak bir yetenek değil, alışkanlıktır. Üç ay boyunca günde 300 kelime yazdıktan sonra nasıl hissettiğinizi kaydedin.",
    "body": [
     "Üç ay önce kendime küçük bir kural koydum: Her gün 300 kelime yaz. Her şeyi yazabilirsin ama yazamazsın.",
     "İlk başta çok acı vericiydi. Uzun süre masada oturdum ve tek kelime etmeden duramadım. Daha sonra standardı çok yükseğe koyduğumu fark ettim.",
     "Hedefinizi \"iyi yazmak\" yerine \"yazmak\" olarak değiştirin; baskı anında ortadan kalkacaktır.",
     "Yazılan içerikler çok çeşitli: Bugün yediklerim, iş yerindeki küçük bir sorun ve gördüğüm bir cümle.",
     "Azimle çalıştıktan sonraki en büyük değişiklik ifadelerimin daha düzgün hale gelmesi, haftalık rapor yazmanın ve mesaj göndermenin daha düzenli hale gelmesi.",
     "Başlamak istiyorsanız 100 kelime ile başlamanız, yazmayı bitirdiğinizde kapatmanız, geri dönüp değiştirmemeniz tavsiye edilir."
    ]
   },
   "p3": {
    "title": "Sıfırdan kişisel bir blog oluşturun: tuzakların kayıtları",
    "summary": "Alan adı, hosting, inşaat, dağıtım, bu blogu oluştururken karşılaştığım sorunların ve çözümlerinin adım adım kaydı.",
    "body": [
     "Üç yıldır bir blog açmayı düşünüyordum ve nihayet bu yıl başlattım.",
     "Alan adı, kayıt şirketinden satın alınır ve barındırma platformuna çözümlenir; bu işlem yarım saatten az sürer.",
     "En uzun tuzak, HTTPS sertifikasının yürürlüğe girmemesi ve otomatik olarak yayınlanmasının on dakikadan fazla sürmesiydi.",
     "Diğer bir sorun da mobil sürümdeki yazı tipi boyutunun çok küçük olmasıydı; bu durum daha sonra görünüm ve duyarlı kesme noktalarının eklenmesiyle çözüldü.",
     "Öneri: önce çalıştırın ve ardından yavaş yavaş optimize edin. Başlangıçta çerçeveye takılıp kalmayın."
    ]
   },
   "p8": {
    "title": "Cep telefonuyla fotoğraf çekerken ekipmandan çok kompozisyon önemlidir",
    "summary": "Kamera olmadan da güzel fotoğraflar çekebilirsiniz. Cep telefonu fotoğrafçılığıyla ilgili yaygın ipuçlarımdan bazılarını paylaşmama izin verin.",
    "body": [
     "Birçok kişi, fotoğrafların güzel görünmemesinin nedeninin cep telefonunun yeterince iyi olmaması olduğunu düşünüyor. Aslında sorunun %90'ı kompozisyonda yatıyor.",
     "İlk ipucu: kılavuz çizgilerini açın ve konuyu üçüncü satıra yerleştirin. Resim hemen daha rahat hale gelecektir.",
     "İkinci ipucu: potansiyel müşterileri bulun. Bir dal veya pencere çerçevesi bile fotoğrafa katmanlı bir görünüm kazandırabilir.",
     "Üçüncü ipucu: Çömelin ve fotoğraf çekin, görüş açısını değiştirin ve sıradan yerlerin fotoğraflarını tazelik duygusuyla çekebilirsiniz.",
     "Dördüncü ipucu: ışığı beklemek. Sabah ve akşam saatlerinde ışık en yumuşaktır ve öğle güneşinden mümkün olduğunca kaçının.",
     "Sonuncusu: Birkaç fotoğraf daha çekin ve çektikten sonra %90'ını silin. Sadece o resmi sakla."
    ]
   },
   "p9": {
    "title": "\"Maddenin İçinden\"den bazı notları okuyun",
    "summary": "Bu, Çin'in yerel yönetimi ve ekonomik işleyişi hakkında bir kitaptır. Bunu okuduktan sonra birçok haber hakkında yeni bir anlayış kazandım.",
    "body": [
     "Bu kitapta beni en çok etkileyen şey yargılamak için acele etmemesi, öncelikle işlerin nasıl yürüdüğünü net bir şekilde anlatmasıydı.",
     "Kitap arazi finansmanı, yatırım teşviki ve hükümet yatırımlarından bahsediyor. Daha önce anlaşılması güç olan birçok haber hemen anlaşıldı.",
     "Beni en çok etkileyen cümle: Ancak mevcut durumu anlayarak değişiklikleri tartışabiliriz.",
     "Yazar her bölümün sonunda ayrıntılı okumalar yaptı. Kitap listesini takip ettim ve iki kitap daha buldum ve çok şey kazandım.",
     "Ekonomi ve kentsel gelişimle ilgilenen arkadaşlara tavsiye edilir, sıkıcı bir okuma değildir."
    ]
   },
   "p4": {
    "title": "Hafta sonu West Lake'e gittim",
    "summary": "Bulutlu bir günde Batı Gölü'nün de kendine has bir güzelliği var, bu yüzden rastgele fotoğraflar ve ruh halleri kaydedeceğim.",
    "body": [
     "Cumartesi sabahı saat altıda dışarı çıktım. Batı Gölü kıyısında sadece sabah egzersizi yapan yaşlılar ve birkaç güvercin vardı.",
     "Bulutlu bir günde güneş ışığı yoktur ancak gölün yüzeyi buzlu cam gibidir ve uzaktaki dağların gölgeleri soluktur.",
     "Onlarca fotoğraf çektim ama sonunda sadece üç tanesiyle yetindim.",
     "Bazen yavaşlamak ve yürüyüşe çıkmak, tüm gün telefonunuzda gezinmekten daha fazla stresi azaltabilir."
    ]
   },
   "p10": {
    "title": "CSS Izgara düzenine başlarken: üç sütunlu düzenden başlayarak",
    "summary": "Klasik üç sütunlu düzeni yeniden yazmak ve ızgara şablon alanlarının kullanımını netleştirmek için Izgara'yı kullanın.",
    "body": [
     "Geçmişte, üç sütunlu bir düzen yazarken kayan veya esnek yerleştirmeyi kullanmak zorundaydınız, ancak Grid'i kullanmak yalnızca birkaç satır gerektiriyordu.",
     "İlk önce kaba display:grid yazın ve ardından üç sütunun genişliğini ayarlamak için grid-template-columns'u kullanın.",
     "grid-template-areas benim en sevdiğim özellik: metin içeren düzenler çizin ve bunları bir bakışta anlayın.",
     "Aralığı kontrol etmek için boşluk kullanın, böylece alt öğeler için kenar boşlukları yazma ihtiyacını ortadan kaldırın.",
     "Yanıt verme özelliği de basittir: medya sorgusundaki ızgara şablon alanlarını üst ve alt düzenlemeyle değiştirmeniz yeterlidir.",
     "Tarayıcı desteği zaten çok iyi ve yeni projeler güvenle kullanılabilir."
    ]
   },
   "p11": {
    "title": "Tek başına bir proje üzerinde çalışırken zaman nasıl ayarlanır?",
    "summary": "Patronun ya da iş arkadaşlarının ısrarı olmadan proje nasıl tamamlanabilir?",
    "body": [
     "Bir proje üzerinde çalışan kişinin en büyük düşmanı teknik zorluk değil, denetim eksikliğidir.",
     "Benim yöntemim büyük hedefleri günde 30 dakikada tamamlanabilecek küçük görevlere bölüp bunları yapışkan notlara yazmak.",
     "Her gün ilk önce en zor şeyi yapın ve bitirdikten sonra kendinize balık tutma izni verin.",
     "Hafta sonu koda dokunmazsanız Pazartesi günü daha fazla fikirle geri döneceksiniz.",
     "Başka bir ipucu: ilerlemeyi halka açıklayın. İlerlemeyi yayınlayın ki birileri izleyebilsin, böylece tamamlanmamış olma ihtimali azalsın."
    ]
   },
   "p12": {
    "title": "Blogunuza bir mesaj panosu ekleyin: tasarımdan lansmana",
    "summary": "Görünüşte basit, küçük bir işlev, fiili uygulamada hangi hususlar dikkate alınmalıdır?",
    "body": [
     "Mesaj panosu gereksinimleri çok basit: adı ve içeriği girin, yayınla'ya tıklayın, aşağıda görüntülenecektir.",
     "Arka uç, almak, boş olmadığını ve uzunluğunu doğrulamak ve bunu bir JSON dosyasında depolamak için POST /api/guestbook'u kullanır.",
     "Önce ön uç iyimser bir şekilde mi görüntülenmeli yoksa arka ucun geri dönmesini mi beklemeli? Ben geri dönüşü beklemeyi seçtim, basit ve güvenilirdi.",
     "Ayrıca XSS'ye karşı da korunun: oluşturmadan önce tüm mesaj içeriğinden kaçınılmalıdır ve doğrudan innerHTML olarak yazılamamalıdır.",
     "Mesaj panosu şimdilik sayfalandırılmamıştır. Daha fazla mesaj olduğunda ekleyeceğiz.",
     "Küçük işlevler aynı zamanda arıza durumlarını da dikkate almalıdır: Ağ bağlantısı kesildiğinde kullanıcılara uyarıda bulunulmalı ve sessizce arıza yapılamaz."
    ]
   }
  },
  "about": [
   "Merhaba, ben Hangzhou'da çalışan bir ön uç mühendisi olan Da Feiyu. Karmaşık şeyleri basitleştirmeyi seviyorum ve ayrıca hafta sonları kameramla dolaşmayı da seviyorum.",
   "Bu blog çalışma notlarımı, proje incelemelerimi ve hayattan bazı kesitleri kaydetmek için kullanılıyor. İçerik size yardımcı olduysa lütfen iletişim kurmak için mesaj bırakın."
  ],
  "projects": [
   [
    "Kişisel blog sistemi",
    "Sıfır bağımlılık Node.js arka ucu + yerel HTML ön ucu, makaleleri, arşivleri ve mesaj panolarını destekler."
   ],
   [
    "Görüntü sıkıştırma aygıtı",
    "Tarayıcı, görüntüleri sunucuya yüklemeden yerel olarak sıkıştırır ve toplu dışa aktarmayı destekler."
   ],
   [
    "günlük yapılacaklar listesi",
    "Minimalist bir yapılacaklar aracı olan veriler yerel olarak depolanır ve açıldıktan hemen sonra kullanılabilir."
   ]
  ],
  "skills": [
   "HTML/CSS",
   "JavaScript",
   "Node.js",
   "Kullanıcı arayüzü tasarımı"
  ],
  "changelog": [
   "Çoklu dil değiştirme (20 dil, RTL'yi destekler), arayüzün yeniden yapılandırılması (yeni gezinme, kart ızgarası, degrade ana sayfa), ana sayfa istatistik etiketi.",
   "Ana sayfa degrade banner revizyonu, makale renk kapağı, TOP5 okuma sıralaması, etiket bulutu, makale koleksiyonu ve koleksiyon filtreleme, son okumalar, üç seviyeli metin boyutu ayarı, makale okuma istatistikleri, hızlı arama için / tuşuna basın.",
   "Yepyeni ana sayfa (tebrik, bugünün cümlesi, sürüm rozeti), üstte kayan duyuru çubuğu, üç grup tema rengi (indigo/turkuaz/sıcak turuncu), okuma ilerleme çubuğu, okuma süresi tahmini, makale beğenileri, bir makalenin rastgele okunması, önceki makale/sonraki makale, kopya makale bağlantısı ve site istatistikleri.",
   "Blog çevrimiçidir ve makaleleri, aramayı, etiket filtrelemeyi, arşivlemeyi, mesaj panolarını ve açık ve koyu temaları destekler."
  ],
  "quotes": [
   "Acele etmeyin, daha hızlıdır.",
   "Bugünü iyi yaşamak en iyi plandır.",
   "Bunu yazarak başlamak, düşünmekten daha kolaydır.",
   "Daha azı daha fazladır, basit olan en zordur.",
   "İyi bir kitap okumak, gün boyu telefonunuzda gezinmekten daha iyidir.",
   "Önce çalıştırın, ardından yavaş yavaş optimize edin.",
   "Hayat fırtınanın geçmesini beklemek değil, yağmurda dans etmeyi öğrenmektir.",
   "Tüm ısrarlar eninde sonunda ışığa dönüşecektir."
  ],
  "greet": [
   "Günaydın",
   "tünaydın",
   "tünaydın",
   "İyi akşamlar",
   "Gece geç vakit"
  ],
  "tags": [
   "başlangıç ​​aşaması",
   "öğretici",
   "Hayat",
   "Okumak",
   "Makale"
  ],
  "misc": {
   "announce": "🎉 Blog v4.0.0 Yeni revizyon: çoklu dil değiştirme (20 dil) · Yeni arayüz · Makale kılavuzu · Okuma ilerleme çubuğu · Makale koleksiyonu · Okuma sıralaması · Etiket bulutu",
   "hint_online": "Arka uç bağlı · Makaleler ve yorumlar gerçek zamanlı olarak senkronize edilir",
   "hint_offline": "Çevrimdışı mod · Veriler yalnızca yerel tarayıcıya kaydedilir",
   "stat_tpl": "Toplam {n} makale · {c} kelime · Son güncelleme {d}",
   "readtime_tpl": "Yaklaşık {n} dakika",
   "views_tpl": "👁 {n} kez okundu",
   "year_tpl": "{y} yıl ({n} makale)",
   "reader_meta_tpl": "{date} · {tag} · Yaklaşık {n} dakika · {c} kelime",
   "empty_search": "İlgili makale bulunamadı, anahtar kelimeleri değiştirmeyi deneyin~",
   "empty_recent": "Henüz okuma kaydı yok ~",
   "empty_rank": "Henüz veri yok",
   "empty_tags": "Henüz etiket yok",
   "toast_guest_empty": "Önce biraz içerik yazın ve sonra yayınlayın",
   "toast_guest_ok": "Mesaj başarıyla gönderildi",
   "toast_guest_fail": "Yayınlanamadı, lütfen daha sonra tekrar deneyin",
   "toast_guest_local": "Mesaj başarıyla gönderildi (yalnızca bu makine)",
   "toast_like": "Beğenin için teşekkürler",
   "toast_unlike": "Beğenme iptal edildi",
   "toast_fav": "Toplanan",
   "toast_unfav": "İptal edilen favoriler",
   "toast_font": "Yazı tipi boyutu: {n} piksel",
   "toast_link": "Makale bağlantısı kopyalandı",
   "toast_email": "E-posta kopyalandı: {e}",
   "toast_email_fail": "Kopyalama başarısız oldu, e-posta adresi: {e}",
   "toast_share": "Mevcut tarayıcı paylaşımı desteklemiyor, bağlantıyı adres çubuğuna kopyalamanız yeterli",
   "contact_email": "✉️ E-posta",
   "contact_copy_email": "📋 E-postayı kopyala",
   "contact_share": "🔗 Bu sayfayı paylaş"
  }
 },
 "nl": {
  "posts": {
   "p1": {
    "title": "Gebruik native CSS om een ​​mooie themawisseling te maken",
    "summary": "Zonder bibliotheken te introduceren, met alleen CSS-variabelen en een beetje JavaScript, kunt u soepel schakelen tussen lichte en donkere thema's.",
    "body": [
     "Veel mensen denken dat voor het wisselen van thema een raamwerk nodig is, maar in feite kunnen native CSS-variabelen dit doen.",
     "Stap 1: Definieer alle kleuren als variabelen in :root, zoals achtergrondkleur, tekstkleur en randkleur.",
     "Stap 2: Hang een data-theme attribuut aan html en schrijf een variabele overschrijving van html[data-theme=dark].",
     "Stap 3: Wijzig dit attribuut alleen bij het overstappen en sla het op in localStorage, zodat het na het vernieuwen niet verloren gaat.",
     "Voeg ten slotte een voorkeurskleurenschema toe en u kunt het systeem bij uw eerste bezoek volgen. Het hele proces duurt minder dan vijftig regels code."
    ]
   },
   "p5": {
    "title": "Ik heb een blog-backend zonder afhankelijkheid geschreven met behulp van Node",
    "summary": "U hoeft Express niet te gebruiken of pakketten te installeren, gebruik gewoon de http-module die bij Node wordt geleverd om een ​​bruikbare blog-backend te bouwen.",
    "body": [
     "In eerste instantie wilde ik Express installeren, maar later ontdekte ik dat mijn behoeften heel eenvoudig waren: artikelen lezen, berichten verzenden en terugkeren naar statische pagina's.",
     "De drie modules http, fs en path die bij Node worden geleverd, zijn volledig voldoende, waardoor de noodzaak voor node_modules en afhankelijkheidsupdates wordt geëlimineerd.",
     "Besteed aandacht aan het probleem met het doorlopen van paden voor statische bestanden: na het normaliseren van het verzoekpad moet u controleren of het zich nog steeds in de openbare map bevindt.",
     "De gegevens worden rechtstreeks in JSON-bestanden opgeslagen. Schrijf tijdens het schrijven eerst het tijdelijke bestand en hernoem het vervolgens om gegevensbeschadiging als gevolg van een stroomstoring tijdens het schrijven te voorkomen.",
     "De interface volgt de REST-stijl: GET-lijst, GET single, POST om toe te voegen, DELETE om te verwijderen. De statuscode moet 201 zijn als deze 201 moet zijn, en 404 als deze 404 moet zijn.",
     "De gehele backend is minder dan 300 regels lang en duidelijk leesbaar. Kopieer gewoon een map tijdens de implementatie."
    ]
   },
   "p6": {
    "title": "Snelle controle van veelgebruikte Git-commando's: 10 Ik gebruik elke dag",
    "summary": "Van status tot rebase: stel een lijst samen met Git-commando's die je elke dag typt.",
    "body": [
     "git status: Er is geen commando dat elke dag het vaakst wordt getypt. Typ het gewoon en je weet waar het nu is en wat er is veranderd.",
     "git add -p: Selecteer de wijzigingen die per blok moeten worden ingediend om te voorkomen dat de foutopsporingscode samen wordt ingediend.",
     "git commit -m: Schrijf duidelijk \"wat je hebt gedaan en waarom\" in de indieningsinformatie. Drie maanden later zul je je dankbaar zijn.",
     "git pull --rebase: Gebruik rebase bij het ophalen van code, en de indieningsgeschiedenis zal een duidelijke rechte lijn zijn.",
     "git log --oneline --graph: Kijk naar de commit-grafiek, die erg intuïtief is bij het oplossen van problemen.",
     "git stash: een redder als je tijdelijk een tak afsnijdt en geen half afgemaakt product wilt inleveren.",
     "git diff / git diff --staged: moet lezen voordat het wordt verzonden om te voorkomen dat verkeerde bestanden worden gecorrigeerd.",
     "git reset --soft HEAD~1: Maak de laatste commit ongedaan, maar behoud de wijzigingen. Het is erg handig om de commit-informatie te wijzigen.",
     "git revert: Gebruik geen reset voor commits die naar het externe einde zijn gepusht. Het is veiliger om revert te gebruiken.",
     "git switch -c: Creëer een nieuwe branch en wissel van branch, met duidelijkere semantiek dan afrekenen."
    ]
   },
   "p2": {
    "title": "Mijn boekenlijst voor 2026",
    "summary": "Ik heb dit jaar 18 boeken gelezen. Ik wil graag de vijf meest aanbevolen boeken kiezen en praten over de veranderingen die ze mij hebben gebracht.",
    "body": [
     "Het kleine doel dat ik mezelf dit jaar had gesteld, was om 15 boeken te lezen, en ik overtrof het doel tot 18 boeken.",
     "De vijf meest aanbevolen boeken: 'Being Inside the Thing', 'A Brief History of Humanity', 'Writing', 'The Courage to Be Disliked' en 'Principles'.",
     "De grootste winst bij het lezen is niet hoeveel kennis je kunt onthouden, maar hoe je problemen vanuit meerdere invalshoeken kunt bekijken als je ze tegenkomt.",
     "Volgend jaar wil ik proberen elke maand een leesnotitie te schrijven om mezelf tot uitvoer te dwingen."
    ]
   },
   "p7": {
    "title": "Waarom ik 300 woorden per dag begon te schrijven",
    "summary": "Schrijven is geen talent, het is een gewoonte. Registreer hoe u zich voelt nadat u drie maanden lang 300 woorden per dag heeft geschreven.",
    "body": [
     "Drie maanden geleden heb ik mezelf een kleine regel gesteld: schrijf elke dag 300 woorden. Je kunt alles schrijven, maar je kunt niet niet schrijven.",
     "In het begin was het erg pijnlijk. Ik heb een hele tijd aan tafel gezeten en kon geen woord tegenhouden. Later besefte ik dat ik de lat te hoog had gelegd.",
     "Verander het doel naar ‘schrijf het op’ in plaats van ‘schrijf het goed’, en de druk zal onmiddellijk verdwijnen.",
     "De geschreven inhoud is gevarieerd: wat ik vandaag heb gegeten, een klein probleem op het werk en een zin die ik heb gezien.",
     "De grootste verandering na volhouden is dat mijn uitdrukkingen soepeler zijn geworden en dat het schrijven van wekelijkse rapporten en het verzenden van berichten overzichtelijker is.",
     "Als u wilt beginnen, is het raadzaam om met 100 woorden te beginnen, deze te sluiten wanneer u klaar bent met schrijven en niet terug te gaan om deze te wijzigen."
    ]
   },
   "p3": {
    "title": "Bouw een persoonlijke blog vanaf het begin: overzicht van valkuilen",
    "summary": "Domeinnaam, hosting, constructie, implementatie, stap voor stap verslag van de problemen en oplossingen die ik tegenkwam bij het bouwen van deze blog.",
    "body": [
     "Ik denk er al drie jaar over om een ​​blog te starten, en dit jaar ben ik er eindelijk mee begonnen.",
     "De domeinnaam wordt gekocht bij de registrar en omgezet naar het hostingplatform, wat minder dan een half uur duurt.",
     "De langste valkuil was dat het HTTPS-certificaat niet in werking trad en dat het meer dan tien minuten duurde voordat het automatisch werd uitgegeven.",
     "Een andere valkuil was dat de lettergrootte op de mobiele versie te klein was, wat later werd opgelost door viewport en responsieve breekpunten toe te voegen.",
     "Suggestie: voer het eerst uit en optimaliseer het vervolgens langzaam. Blijf in het begin niet hangen in het raamwerk."
    ]
   },
   "p8": {
    "title": "Bij het maken van foto's met een mobiele telefoon is de compositie belangrijker dan de apparatuur",
    "summary": "Ook zonder camera kun je goede foto's maken. Laat me enkele van mijn algemene fotografietips voor mobiele telefoons delen.",
    "body": [
     "Veel mensen denken dat de reden waarom de foto's er niet mooi uitzien, is dat hun mobiele telefoon niet goed genoeg is. In feite ligt 90% van het probleem in de compositie.",
     "De eerste tip: zet de rasterlijnen aan en plaats het onderwerp op de derde lijn. De foto wordt onmiddellijk comfortabeler.",
     "De tweede tip: vind prospects. Zelfs een tak of een raamkozijn kan een foto een gelaagde uitstraling geven.",
     "De derde tip: ga op je hurken zitten en maak foto's, verander de kijkhoek en je kunt met een gevoel van frisheid foto's maken van gewone plaatsen.",
     "De vierde tip: wachten op licht. Het licht is 's ochtends en 's avonds het zachtst en vermijd de middagzon zoveel mogelijk.",
     "De laatste: maak nog een paar foto's en verwijder 90% ervan nadat je ze hebt gemaakt. Houd gewoon dat ene plaatje."
    ]
   },
   "p9": {
    "title": "Lees enkele opmerkingen uit \"Inside the Matter\"",
    "summary": "Dit is een boek over het lokale bestuur en de economische werking van China. Na het lezen ervan kreeg ik een nieuw inzicht in veel nieuwsberichten.",
    "body": [
     "Wat mij het meeste indruk heeft gemaakt in dit boek is dat het niet overhaast oordeelt, maar eerst duidelijk uitlegt hoe dingen werken.",
     "Het boek gaat over grondfinanciering, investeringsbevordering en overheidsinvesteringen. Veel nieuws dat voorheen onbegrijpelijk was, werd onmiddellijk begrepen.",
     "De zin die de meeste indruk op mij heeft gemaakt: Alleen door inzicht in de huidige situatie kunnen we veranderingen bespreken.",
     "De auteur heeft aan het einde van elk hoofdstuk uitgebreide lectuur gegeven. Ik volgde de boekenlijst en vond nog twee boeken en heb veel gewonnen.",
     "Aanbevolen voor vrienden die geïnteresseerd zijn in economie en stedelijke ontwikkeling; het is geen saai boek."
    ]
   },
   "p4": {
    "title": "Ik ging dit weekend naar het West Lake",
    "summary": "Het West Lake heeft op een bewolkte dag ook zijn schoonheid, dus ik zal wat willekeurige foto's en stemmingen vastleggen.",
    "body": [
     "Zaterdagochtend om zes uur ging ik naar buiten. Er waren alleen oude mensen die ochtendoefeningen deden en een paar duiven bij het West Lake.",
     "Er is geen zonneschijn op een bewolkte dag, maar het oppervlak van het meer is als een stuk matglas en de schaduwen van de bergen in de verte zijn zwak.",
     "Ik heb tientallen foto's gemaakt, maar uiteindelijk was ik met slechts drie tevreden.",
     "Soms kan vertragen en een wandeling maken de stress meer verlichten dan de hele dag door je telefoon scrollen."
    ]
   },
   "p10": {
    "title": "Aan de slag met CSS-rasterindeling: te beginnen met een indeling met drie kolommen",
    "summary": "Gebruik Grid om de klassieke lay-out met drie kolommen te herschrijven en het gebruik van rastersjabloongebieden te verduidelijken.",
    "body": [
     "In het verleden moest je bij het schrijven van een lay-out met drie kolommen zwevende of flexibele nesting gebruiken, maar voor het gebruik van Grid zijn slechts een paar regels nodig.",
     "Schrijf eerst display:grid naar de container en gebruik vervolgens grid-template-columns om de breedte van de drie kolommen in te stellen.",
     "grid-template-gebieden is mijn favoriete functie: teken lay-outs met tekst en begrijp ze in één oogopslag.",
     "Gebruik tussenruimte om de afstand te regelen, waardoor het niet meer nodig is om marges voor onderliggende elementen te schrijven.",
     "De responsiviteit is ook eenvoudig: vervang gewoon de rastersjabloongebieden in de mediaquery door de bovenste en onderste rangschikking.",
     "Browserondersteuning is al erg goed en nieuwe projecten kunnen met vertrouwen worden gebruikt."
    ]
   },
   "p11": {
    "title": "Hoe kan ik tijd indelen als ik alleen aan een project werk?",
    "summary": "Hoe kan men het project voltooien zonder aandringen van de baas of collega's?",
    "body": [
     "De grootste vijand van iemand die aan een project werkt, is niet de technische moeilijkheid, maar het gebrek aan toezicht.",
     "Mijn methode is om grote doelen op te splitsen in kleine taken die in 30 minuten per dag kunnen worden voltooid en deze op plakbriefjes te schrijven.",
     "Doe elke dag eerst het moeilijkste, en sta jezelf dan toe om te gaan vissen als je klaar bent.",
     "Als je in het weekend de code niet aanraakt, kom je maandag terug met meer ideeën.",
     "Nog een tip: maak de voortgang openbaar. Plaats de voortgang zodat iemand mee kan kijken en de kans kleiner is dat het niet af is."
    ]
   },
   "p12": {
    "title": "Voeg een message board toe aan je blog: van ontwerp tot lancering",
    "summary": "Een ogenschijnlijk eenvoudige kleine functie, met welke zaken moet rekening worden gehouden bij de daadwerkelijke implementatie?",
    "body": [
     "De vereisten voor het prikbord zijn heel eenvoudig: voer de naam en inhoud in, klik op publiceren en deze wordt hieronder weergegeven.",
     "De backend gebruikt POST /api/guestbook om de niet-leegheid en de lengte ervan te ontvangen, te verifiëren en op te slaan in een JSON-bestand.",
     "Moet de front-end eerst optimistisch worden weergegeven of wachten tot de back-end terugkeert? Ik heb ervoor gekozen om op de retourzending te wachten, het was eenvoudig en betrouwbaar.",
     "Pas ook op voor XSS: alle berichtinhoud moet worden geëscaped voordat deze wordt weergegeven en kan niet rechtstreeks als innerHTML worden gespeld.",
     "Het prikbord is voorlopig niet gepagineerd. We zullen het toevoegen als er meer berichten zijn.",
     "Kleine functies moeten ook rekening houden met storingssituaties: wanneer de verbinding met het netwerk wordt verbroken, moeten gebruikers worden gewaarschuwd en kunnen ze niet stilzwijgend falen."
    ]
   }
  },
  "about": [
   "Hallo, ik ben Da Feiyu, een front-end engineer die in Hangzhou werkt. Ik houd ervan om complexe zaken eenvoudig te maken en in het weekend loop ik ook graag rond met mijn camera.",
   "Deze blog wordt gebruikt om mijn studieaantekeningen, projectrecensies en enkele levensfragmenten vast te leggen. Als de inhoud nuttig voor u is, laat dan een bericht achter om te communiceren."
  ],
  "projects": [
   [
    "Persoonlijk blogsysteem",
    "Geen afhankelijkheid Node.js-backend + native HTML-frontend, ondersteunt artikelen, archieven en message boards."
   ],
   [
    "Gadget voor beeldcompressie",
    "De browser comprimeert afbeeldingen lokaal zonder ze naar de server te uploaden en ondersteunt batchexport."
   ],
   [
    "dagelijkse to-do lijst",
    "Een minimalistische to-do-tool, de gegevens worden lokaal opgeslagen en kunnen na opening direct worden gebruikt."
   ]
  ],
  "skills": [
   "HTML/CSS",
   "JavaScript",
   "Knooppunt.js",
   "UI-ontwerp"
  ],
  "changelog": [
   "Meertalig schakelen (20 talen, ondersteunt RTL), interface-reconstructie (nieuwe navigatie, kaartraster, verloop-startpagina), startpaginastatistiekenlabel.",
   "Revisie van de banner van de startpagina, omslag van de kleur van het artikel, leesranglijst TOP5, tagwolk, verzameling van artikelen en filtering van verzamelingen, recente lezing, aanpassing van de tekstgrootte op drie niveaus, leesstatistieken van artikelen, druk op / om snel te zoeken.",
   "Gloednieuwe startpagina (begroeting, zin van vandaag, versiebadge), scrollende aankondigingsbalk bovenaan, drie sets themakleuren (indigo/turkoois/warm oranje), leesvoortgangsbalk, schatting van de leestijd, vind-ik-leuks van een artikel, willekeurig lezen van een artikel, vorig artikel/volgend artikel, link naar artikel kopiëren en sitestatistieken.",
   "De blog is online en ondersteunt artikelen, zoeken, tagfilteren, archiveren, message boards en lichte en donkere thema's."
  ],
  "quotes": [
   "Neem de tijd, het is sneller.",
   "Vandaag goed leven is het beste plan.",
   "Het is gemakkelijker om te beginnen door het op te schrijven dan erover na te denken.",
   "Minder is meer, simpel is het moeilijkst.",
   "Een goed boek lezen is beter dan de hele dag door je telefoon scrollen.",
   "Voer het eerst uit en optimaliseer het vervolgens langzaam.",
   "Het leven gaat niet over wachten tot de storm voorbij is, het gaat over leren dansen in de regen.",
   "Alle volharding zal uiteindelijk in licht veranderen."
  ],
  "greet": [
   "Goedemorgen",
   "Goedemiddag",
   "Goedemiddag",
   "Goedeavond",
   "Het is laat op de avond"
  ],
  "tags": [
   "voorkant",
   "Handleiding",
   "Leven",
   "lezen",
   "Essay"
  ],
  "misc": {
   "announce": "🎉 Blog v4.0.0 Nieuwe revisie: meertalig schakelen (20 talen) · Nieuwe interface · Artikelraster · Voortgangsbalk lezen · Artikelverzameling · Leesrangschikking · Tagwolk",
   "hint_online": "Backend verbonden · Artikelen en opmerkingen worden in realtime gesynchroniseerd",
   "hint_offline": "Offlinemodus · Gegevens worden alleen in de lokale browser opgeslagen",
   "stat_tpl": "Totaal {n} artikelen · {c} woorden · Laatst bijgewerkt {d}",
   "readtime_tpl": "Ongeveer {n} minuten",
   "views_tpl": "👁 {n} keer gelezen",
   "year_tpl": "{y} jaar ({n} artikelen)",
   "reader_meta_tpl": "{date} · {tag} · Ongeveer {n} minuten · {c} woorden",
   "empty_search": "Geen relevante artikelen gevonden, probeer de trefwoorden te wijzigen~",
   "empty_recent": "Nog geen leesrecord ~",
   "empty_rank": "Nog geen gegevens",
   "empty_tags": "Nog geen tags",
   "toast_guest_empty": "Schrijf eerst wat inhoud en publiceer deze vervolgens",
   "toast_guest_ok": "Bericht succesvol geplaatst",
   "toast_guest_fail": "Publiceren is mislukt. Probeer het later opnieuw",
   "toast_guest_local": "Bericht succesvol geplaatst (alleen deze machine)",
   "toast_like": "Bedankt voor zoiets",
   "toast_unlike": "Zoals geannuleerd",
   "toast_fav": "Verzameld",
   "toast_unfav": "Geannuleerde favorieten",
   "toast_font": "Lettergrootte: {n}px",
   "toast_link": "Artikellink gekopieerd",
   "toast_email": "E-mail is gekopieerd: {e}",
   "toast_email_fail": "Kopiëren mislukt, het e-mailadres is: {e}",
   "toast_share": "De huidige browser ondersteunt delen niet, kopieer gewoon de link in de adresbalk",
   "contact_email": "✉️ E-mail",
   "contact_copy_email": "📋 Kopieer e-mail",
   "contact_share": "🔗Deel deze pagina"
  }
 },
 "pl": {
  "posts": {
   "p1": {
    "title": "Użyj natywnego CSS, aby dokonać pięknej zmiany motywu",
    "summary": "Bez wprowadzania żadnych bibliotek, używając jedynie zmiennych CSS i odrobiny JavaScriptu, można osiągnąć płynne przełączanie jasnych i ciemnych motywów.",
    "body": [
     "Wiele osób uważa, że ​​przełączanie motywów wymaga frameworka, ale w rzeczywistości mogą to zrobić natywne zmienne CSS.",
     "Krok 1: Zdefiniuj wszystkie kolory jako zmienne w :root, takie jak kolor tła, kolor tekstu i kolor obramowania.",
     "Krok 2: Zawieś atrybut motywu danych w formacie HTML i napisz zastąpienie zmiennej html[data-theme=dark].",
     "Krok 3: Zmień ten atrybut tylko podczas przełączania i zapisz go w localStorage, aby nie został utracony po odświeżeniu.",
     "Na koniec dodaj preferowany schemat kolorów i możesz śledzić system już podczas pierwszej wizyty. Cały proces zajmuje mniej niż pięćdziesiąt linii kodu."
    ]
   },
   "p5": {
    "title": "Napisałem backend bloga o zerowej zależności przy użyciu Node",
    "summary": "Nie musisz używać Express ani instalować żadnych pakietów, po prostu użyj modułu http dołączonego do Node, aby zbudować użyteczny backend bloga.",
    "body": [
     "Na początku chciałem zainstalować Express, ale później odkryłem, że moje potrzeby są bardzo proste: czytanie artykułów, wysyłanie wiadomości i powrót do stron statycznych.",
     "Trzy moduły http, fs i path dostarczane z Node są całkowicie wystarczające, eliminując potrzebę stosowania modułów node_modules i aktualizacji zależności.",
     "Zwróć uwagę na problem z przechodzeniem ścieżki w przypadku plików statycznych: po normalizacji ścieżki żądania musisz sprawdzić, czy nadal znajduje się ona w katalogu publicznym.",
     "Dane przechowywane są bezpośrednio w plikach JSON. Podczas zapisywania najpierw zapisz plik tymczasowy, a następnie zmień jego nazwę, aby uniknąć uszkodzenia danych w wyniku przerwy w zasilaniu w trakcie zapisywania.",
     "Interfejs jest zgodny ze stylem REST: GET lista, GET pojedynczy, POST, aby dodać, DELETE, aby usunąć. Kod stanu powinien wynosić 201, jeśli powinien wynosić 201, i 404, jeśli powinien wynosić 404.",
     "Cały backend ma mniej niż 300 linii i można go wyraźnie odczytać. Po prostu skopiuj folder podczas wdrażania."
    ]
   },
   "p6": {
    "title": "Szybkie sprawdzenie często używanych poleceń Git: 10, których używam na co dzień",
    "summary": "Od statusu do zmiany bazy, skompiluj listę poleceń Git, które wpisujesz każdego dnia.",
    "body": [
     "git status: Nie ma jednego polecenia, które jest wpisywane najczęściej każdego dnia. Po prostu wpisz go, a będziesz wiedział, gdzie jest teraz i co zostało zmienione.",
     "git add -p: Wybierz zmiany, które mają być przesłane blokami, aby uniknąć wspólnego przesyłania kodu debugowania.",
     "git commit -m: Napisz wyraźnie „co zrobiłeś i dlaczego” w informacjach o przesłaniu. Podziękujesz trzy miesiące później.",
     "git pull --rebase: Użyj rebase podczas pobierania kodu, a historia przesyłania będzie czystą linią prostą.",
     "git log --oneline --graph: Spójrz na wykres zatwierdzeń, który jest bardzo intuicyjny podczas rozwiązywania problemów.",
     "git stash: wybawienie, gdy tymczasowo odcinasz gałąź i nie chcesz wysyłać półproduktu.",
     "git diff / git diff --staged: Należy przeczytać przed przesłaniem, aby zapobiec poprawianiu błędnych plików.",
     "git reset --soft HEAD~1: Cofnij ostatnie zatwierdzenie, ale zachowaj zmiany. Bardzo przydatna jest zmiana informacji o zatwierdzeniu.",
     "git revert: Nie używaj resetowania dla zatwierdzeń, które zostały wypchnięte na zdalny koniec. Bezpieczniej jest użyć funkcji przywracania.",
     "git switch -c: Utwórz nową gałąź i przełączaj gałęzie, z jaśniejszą semantyką niż kasa."
    ]
   },
   "p2": {
    "title": "Moja lista książek na rok 2026",
    "summary": "W tym roku przeczytałam 18 książek. Chciałbym wybrać 5 najczęściej polecanych książek i opowiedzieć o zmianach, jakie we mnie przyniosły.",
    "body": [
     "Małym celem, jaki sobie postawiłam na ten rok, było przeczytanie 15 książek i przekroczyłam ten cel do 18 książek.",
     "Pięć najczęściej polecanych książek: „Być w środku rzeczy”, „Krótka historia ludzkości”, „Pisanie”, „Odwaga bycia nielubianym” i „Zasady”.",
     "Największą korzyścią z czytania nie jest ilość zapamiętanej wiedzy, ale to, jak możesz spojrzeć na problemy z większej perspektywy, gdy je napotkasz.",
     "W przyszłym roku chcę spróbować co miesiąc pisać notatkę do przeczytania, aby zmusić się do pisania."
    ]
   },
   "p7": {
    "title": "Dlaczego zacząłem pisać 300 słów dziennie",
    "summary": "Pisanie to nie talent, to nawyk. Zapisz, jak się czujesz po napisaniu 300 słów dziennie przez trzy miesiące.",
    "body": [
     "Trzy miesiące temu wyznaczyłam sobie małą zasadę: pisz 300 słów dziennie. Można pisać wszystko, ale nie można nie pisać.",
     "Na początku było to bardzo bolesne. Długo siedziałam przy stole i nie mogłam powstrzymać się od słowa. Później zdałem sobie sprawę, że postawiłem poprzeczkę zbyt wysoko.",
     "Zmień cel na „zapisz to” zamiast „zapisz to dobrze”, a presja natychmiast zniknie.",
     "Treści pisane są różne: co dzisiaj zjadłem, mały problem w pracy i zdanie, które widziałem.",
     "Największą zmianą po wytrwałości jest to, że moje wypowiedzi stały się płynniejsze, a pisanie cotygodniowych raportów i wysyłanie wiadomości jest lepiej zorganizowane.",
     "Jeśli chcesz zacząć, zaleca się zacząć od 100 słów, zamknąć je po zakończeniu pisania i nie wracać i ich zmieniać."
    ]
   },
   "p3": {
    "title": "Zbuduj od podstaw osobisty blog: zapisy pułapek",
    "summary": "Nazwa domeny, hosting, budowa, wdrożenie, opis krok po kroku problemów i rozwiązań, które napotkałem podczas tworzenia tego bloga.",
    "body": [
     "O założeniu bloga myślałam już od trzech lat i w tym roku wreszcie się za to zabrałam.",
     "Nazwę domeny kupuje się u rejestratora i przenosi na platformę hostingową, co zajmuje niecałe pół godziny.",
     "Najdłuższą pułapką było to, że certyfikat HTTPS nie zadziałał, a jego automatyczne wystawienie trwało ponad dziesięć minut.",
     "Kolejną pułapką był zbyt mały rozmiar czcionki w wersji mobilnej, co rozwiązano później, dodając rzutnię i responsywne punkty przerwania.",
     "Sugestia: najpierw uruchom go, a następnie powoli zoptymalizuj. Nie skupiaj się na frameworku na początku."
    ]
   },
   "p8": {
    "title": "Podczas robienia zdjęć telefonem komórkowym ważniejsza jest kompozycja niż sprzęt",
    "summary": "Dobre zdjęcia można zrobić bez aparatu. Podzielę się kilkoma typowymi wskazówkami dotyczącymi fotografowania telefonem komórkowym.",
    "body": [
     "Wiele osób uważa, że ​​zdjęcia nie wyglądają dobrze, ponieważ ich telefon komórkowy nie jest wystarczająco dobry. Tak naprawdę 90% problemu leży w składzie.",
     "Pierwsza wskazówka: włącz linie siatki i umieść obiekt na trzeciej linii. Obraz natychmiast stanie się wygodniejszy.",
     "Druga wskazówka: znajdź potencjalnych klientów. Nawet gałąź lub rama okna mogą nadać zdjęciu warstwowy wygląd.",
     "Wskazówka trzecia: Przykucnij i rób zdjęcia, zmieniaj kąt widzenia, a będziesz mógł robić zdjęcia zwyczajnych miejsc z poczuciem świeżości.",
     "Czwarta wskazówka: czekanie na światło. Światło rano i wieczorem jest jak najłagodniejsze i w miarę możliwości unikaj południowego słońca.",
     "Ostatni: Zrób jeszcze kilka zdjęć i usuń 90% z nich po ich zrobieniu. Zachowaj tylko to jedno zdjęcie."
    ]
   },
   "p9": {
    "title": "Przeczytaj kilka notatek z „Inside the Matter”",
    "summary": "To książka o samorządzie lokalnym i działalności gospodarczej Chin. Po przeczytaniu zyskałem nowe zrozumienie wielu wiadomości.",
    "body": [
     "Najbardziej w tej książce zrobiło na mnie wrażenie to, że nie spieszy się z oceną, ale najpierw jasno wyjaśnia, jak wszystko działa.",
     "Książka mówi o finansowaniu gruntów, promocji inwestycji i inwestycjach rządowych. Wiele wiadomości, które wcześniej były niezrozumiałe, zostało natychmiast zrozumianych.",
     "Zdanie, które zrobiło na mnie największe wrażenie: Tylko rozumiejąc obecną sytuację, możemy rozmawiać o zmianach.",
     "Na końcu każdego rozdziału autor zamieścił dłuższą lekturę. Śledząc listę książek, znalazłem jeszcze dwie książki i wiele zyskałem.",
     "Polecana znajomym zainteresowanym gospodarką i rozwojem miast, nie jest to nudna lektura."
    ]
   },
   "p4": {
    "title": "W weekend pojechałem nad Jezioro Zachodnie",
    "summary": "Jezioro Zachodnie w pochmurny dzień też ma swoje piękno, dlatego nagram kilka przypadkowych zdjęć i nastrojów.",
    "body": [
     "Wyszedłem o szóstej rano w sobotę. Tylko starzy ludzie robili poranne ćwiczenia i kilka gołębi nad Jeziorem Zachodnim.",
     "W pochmurny dzień nie ma słońca, ale tafla jeziora jest jak kawałek matowego szkła, a cienie gór w oddali są słabe.",
     "Zrobiłem dziesiątki zdjęć, ale ostatecznie zadowoliły mnie tylko trzy.",
     "Czasami zwolnienie tempa i spacer mogą złagodzić stres bardziej niż przewijanie telefonu przez cały dzień."
    ]
   },
   "p10": {
    "title": "Pierwsze kroki z układem siatki CSS: rozpoczęcie od układu trzech kolumn",
    "summary": "Użyj Grid, aby przepisać klasyczny układ trzech kolumn i wyjaśnić użycie obszarów szablonów siatki.",
    "body": [
     "W przeszłości podczas pisania układu z trzema kolumnami trzeba było używać zagnieżdżania typu float lub flex, ale użycie siatki wymagało tylko kilku linii.",
     "Najpierw napisz display:grid do kontenera, a następnie użyj grid-template-columns, aby ustawić szerokość trzech kolumn.",
     "grid-template-areas to moja ulubiona funkcja: rysuj układy za pomocą tekstu i zrozum je na pierwszy rzut oka.",
     "Użyj odstępu, aby kontrolować odstępy, eliminując potrzebę pisania marginesów dla elementów podrzędnych.",
     "Responsywność jest również prosta: wystarczy zastąpić obszary szablonów siatki w zapytaniu o media układem od góry i od dołu.",
     "Obsługa przeglądarek jest już bardzo dobra i można bez obaw korzystać z nowych projektów."
    ]
   },
   "p11": {
    "title": "Jak zorganizować czas pracując samodzielnie nad projektem?",
    "summary": "Jak bez nalegań ze strony szefa i współpracowników można ukończyć projekt?",
    "body": [
     "Największym wrogiem osoby pracującej nad projektem nie jest trudność techniczna, ale brak nadzoru.",
     "Moja metoda polega na rozbiciu dużych celów na małe zadania, które można wykonać w 30 minut dziennie i zapisaniu ich na karteczkach samoprzylepnych.",
     "Codziennie rób najpierw to, co najtrudniejsze, a gdy już to skończysz, pozwól sobie na łowienie ryb.",
     "Jeśli nie dotkniesz kodu w weekend, wrócisz w poniedziałek z kolejnymi pomysłami.",
     "Kolejna wskazówka: upubliczniaj postępy. Opublikuj postęp, aby ktoś mógł go obejrzeć, a ryzyko, że nie zostanie ukończone, będzie mniejsze."
    ]
   },
   "p12": {
    "title": "Dodaj tablicę ogłoszeń do swojego bloga: od projektu do uruchomienia",
    "summary": "Pozornie prosta, niewielka funkcja, jakie kwestie należy wziąć pod uwagę przy faktycznej implementacji?",
    "body": [
     "Wymagania dotyczące forum dyskusyjnego są bardzo proste: wpisz nazwę i treść, kliknij publikuj, a zostanie ona wyświetlona poniżej.",
     "Backend używa POST /api/guestbook do odbierania, sprawdzania, czy nie jest pusty i jego długości, a następnie zapisywania go w pliku JSON.",
     "Czy front-end powinien najpierw wyświetlać się optymistycznie, czy poczekać na powrót backendu? Zdecydowałem się poczekać na powrót, było to proste i niezawodne.",
     "Uważaj także na XSS: cała treść wiadomości musi zostać zmieniona przed renderowaniem i nie może być zapisana bezpośrednio jako internalHTML.",
     "Na razie tablica ogłoszeń nie jest podzielona na strony. Dodamy go, gdy będzie więcej wiadomości.",
     "Małe funkcje muszą również uwzględniać sytuacje awaryjne: gdy sieć jest odłączona, użytkownicy muszą zostać o to poproszeni i nie mogą zawieść po cichu."
    ]
   }
  },
  "about": [
   "Witam, jestem Da Feiyu i jestem inżynierem front-end pracującym w Hangzhou. Lubię upraszczać skomplikowane rzeczy, a w weekendy lubię też spacerować z aparatem.",
   "Na tym blogu zapisywane są moje notatki z badań, recenzje projektów i niektóre fragmenty życia. Jeśli treść jest dla Ciebie pomocna, zostaw wiadomość, aby się z nią skontaktować."
  ],
  "projects": [
   [
    "System blogów osobistych",
    "Zero zależności Backend Node.js + natywny frontend HTML, obsługuje artykuły, archiwa i fora dyskusyjne."
   ],
   [
    "Gadżet kompresji obrazu",
    "Przeglądarka kompresuje obrazy lokalnie bez przesyłania ich na serwer i obsługuje eksport wsadowy."
   ],
   [
    "codzienna lista rzeczy do zrobienia",
    "Minimalistyczne narzędzie typu „do zrobienia”, dane są przechowywane lokalnie i można z nich korzystać natychmiast po ich otwarciu."
   ]
  ],
  "skills": [
   "HTML/CSS",
   "JavaScript",
   "Node.js",
   "Projekt interfejsu użytkownika"
  ],
  "changelog": [
   "Przełączanie wielu języków (20 języków, obsługuje RTL), rekonstrukcja interfejsu (nowa nawigacja, siatka kart, strona główna z gradientem), etykieta statystyk strony głównej.",
   "Zmiana banera gradientowego strony głównej, kolorowa okładka artykułu, ranking lektur TOP5, chmura tagów, zbiór artykułów i filtrowanie kolekcji, ostatnie czytanie, trzystopniowa regulacja rozmiaru tekstu, statystyki przeczytania artykułu, naciśnij /, aby szybko wyszukać.",
   "Zupełnie nowa strona główna (powitanie, dzisiejsze zdanie, plakietka wersji), przewijany pasek ogłoszeń u góry, trzy zestawy kolorów motywu (indygo/turkusowy/ciepły pomarańcz), pasek postępu czytania, szacowany czas czytania, polubienia artykułu, losowe czytanie artykułu, poprzedni artykuł/następny artykuł, kopiuj link do artykułu i statystyki witryny.",
   "Blog jest dostępny online i obsługuje artykuły, wyszukiwanie, filtrowanie tagów, archiwizację, fora dyskusyjne oraz jasne i ciemne motywy."
  ],
  "quotes": [
   "Nie spiesz się, jest szybciej.",
   "Najlepszym planem jest dobre życie dzisiaj.",
   "Łatwiej zacząć od spisania niż przemyślenia.",
   "Mniej znaczy więcej, proste jest najtrudniejsze.",
   "Czytanie dobrej książki jest lepsze niż przeglądanie telefonu przez cały dzień.",
   "Najpierw go uruchom, a potem powoli optymalizuj.",
   "W życiu nie chodzi o czekanie, aż burza minie, ale o to, by nauczyć się tańczyć w deszczu.",
   "Wszelka wytrwałość w końcu zamieni się w światło."
  ],
  "greet": [
   "Dzień dobry",
   "Dzień dobry",
   "Dzień dobry",
   "Dobry wieczór",
   "Jest późno w nocy"
  ],
  "tags": [
   "przód",
   "Seminarium",
   "Życie",
   "Czytać",
   "Esej"
  ],
  "misc": {
   "announce": "🎉 Blog v4.0.0 Nowa wersja: przełączanie wielu języków (20 języków) · Nowy interfejs · Siatka artykułów · Pasek postępu czytania · Zbiór artykułów · Ranking czytania · Chmura tagów",
   "hint_online": "Połączenie z backendem · Artykuły i komentarze są synchronizowane w czasie rzeczywistym",
   "hint_offline": "Tryb offline · Dane są zapisywane tylko w lokalnej przeglądarce",
   "stat_tpl": "Razem {n} artykułów · {c} słów · Ostatnia aktualizacja {d}",
   "readtime_tpl": "Około {n} minut",
   "views_tpl": "👁 {n} razy czytane",
   "year_tpl": "{y} lat ({n} artykułów)",
   "reader_meta_tpl": "{date} · {tag} · Około {n} minut · {c} słów",
   "empty_search": "Nie znaleziono odpowiednich artykułów, spróbuj zmienić słowa kluczowe~",
   "empty_recent": "Nie ma jeszcze zapisu czytania ~",
   "empty_rank": "Brak danych",
   "empty_tags": "Nie ma jeszcze tagów",
   "toast_guest_empty": "Najpierw napisz treść, a potem ją opublikuj",
   "toast_guest_ok": "Wiadomość została wysłana pomyślnie",
   "toast_guest_fail": "Publikowanie nie powiodło się. Spróbuj ponownie później",
   "toast_guest_local": "Wiadomość wysłana pomyślnie (tylko to urządzenie)",
   "toast_like": "Dziękuję za polubienie",
   "toast_unlike": "Jakby odwołane",
   "toast_fav": "Zebrane",
   "toast_unfav": "Anulowane ulubione",
   "toast_font": "Rozmiar czcionki: {n}px",
   "toast_link": "Link do artykułu skopiowany",
   "toast_email": "E-mail został skopiowany: {e}",
   "toast_email_fail": "Kopiowanie nie powiodło się, adres e-mail to: {e}",
   "toast_share": "Obecna przeglądarka nie obsługuje udostępniania, wystarczy skopiować link w pasku adresu",
   "contact_email": "✉️ E-mail",
   "contact_copy_email": "📋 Skopiuj e-mail",
   "contact_share": "🔗 Udostępnij tę stronę"
  }
 },
 "uk": {
  "posts": {
   "p1": {
    "title": "Використовуйте власний CSS, щоб створити гарний перемикач тем",
    "summary": "Не вводячи жодних бібліотек, використовуючи лише змінні CSS і трохи JavaScript, ви можете досягти плавного перемикання темної та світлої тем.",
    "body": [
     "Багато людей думають, що для перемикання тем потрібна структура, але насправді власні змінні CSS можуть це зробити.",
     "Крок 1: Визначте всі кольори як змінні в :root, наприклад колір фону, колір тексту та колір рамки.",
     "Крок 2. Повісьте атрибут теми даних у html і запишіть перевизначення змінної html[data-theme=dark].",
     "Крок 3. Змінюйте цей атрибут лише під час перемикання та зберігайте його в localStorage, щоб він не був втрачений після оновлення.",
     "Нарешті, додайте колірну схему переваг, і ви зможете слідкувати за системою під час свого першого відвідування. Весь процес займає менше п'ятдесяти рядків коду."
    ]
   },
   "p5": {
    "title": "Я написав бекенд блогу без залежності за допомогою Node",
    "summary": "Немає необхідності використовувати Express або встановлювати будь-які пакети, просто використовуйте http-модуль, який постачається з Node, щоб створити зручну серверну частину блогу.",
    "body": [
     "Спочатку я хотів встановити Express, але пізніше виявив, що мої потреби дуже прості: читати статті, надсилати повідомлення та повертатися до статичних сторінок.",
     "Трьох модулів http, fs і path, які постачаються з Node, цілком достатньо, усуваючи потребу в node_modules і оновленнях залежностей.",
     "Зверніть увагу на проблему проходження шляху для статичних файлів: після нормалізації шляху запиту ви повинні перевірити, чи він все ще знаходиться в публічному каталозі.",
     "Дані зберігаються безпосередньо у файлах JSON. Під час запису спочатку запишіть тимчасовий файл, а потім перейменуйте його, щоб уникнути пошкодження даних через відключення електроенергії під час запису.",
     "Інтерфейс відповідає стилю REST: GET список, GET single, POST для додавання, DELETE для видалення. Код статусу має бути 201, якщо має бути 201, і 404, якщо має бути 404.",
     "Весь бекенд містить менше 300 рядків і його можна чітко прочитати. Просто скопіюйте папку під час розгортання."
    ]
   },
   "p6": {
    "title": "Швидка перевірка часто використовуваних команд Git: 10 я використовую щодня",
    "summary": "Від статусу до перебазування складіть список команд Git, які ви вводите щодня.",
    "body": [
     "git status: немає жодної команди, яка вводиться найчастіше щодня. Просто введіть його, і ви дізнаєтеся, де він зараз і що змінилося.",
     "git add -p: Виберіть зміни для надсилання блоками, щоб уникнути спільного надсилання коду налагодження.",
     "git commit -m: чітко напишіть «що ви зробили і чому» в інформації про подання. Ви подякуєте через три місяці.",
     "git pull --rebase: Використовуйте rebase під час отримання коду, і історія подання буде чистою прямою лінією.",
     "git log --oneline --graph: подивіться на графік фіксації, який дуже інтуїтивно зрозумілий під час усунення проблем.",
     "git stash: рятівник, коли ви тимчасово зрізаєте гілку і не хочете надсилати напівготовий продукт.",
     "git diff / git diff --staged: необхідно прочитати перед надсиланням, щоб запобігти виправленню неправильних файлів.",
     "git reset --soft HEAD~1: скасувати останній комміт, але зберегти зміни. Дуже корисно змінювати інформацію про фіксацію.",
     "git revert: не використовуйте скидання для комітів, які були передані на віддалений кінець. Безпечніше використовувати Revert.",
     "git switch -c: створіть нову гілку та перемикайте гілки з чіткішою семантикою, ніж перевірка."
    ]
   },
   "p2": {
    "title": "Мій список книг на 2026 рік",
    "summary": "Цього року я прочитав 18 книг. Я хотів би вибрати 5 найбільш рекомендованих книг і розповісти про зміни, які вони принесли мені.",
    "body": [
     "Маленька мета, яку я поставив собі цього року, полягала в тому, щоб прочитати 15 книг, і я перевищив ціль у 18 книг.",
     "П’ять найбільш рекомендованих книг: «Бути всередині речі», «Коротка історія людства», «Письменництво», «Сміливість бути нелюбимим» і «Принципи».",
     "Найбільший прибуток від читання полягає не в тому, скільки знань ви можете запам’ятати, а в тому, як ви можете дивитися на проблеми під різними кутами, коли ви з ними стикаєтеся.",
     "Наступного року я хочу спробувати щомісяця писати нотатки для читання, щоб змусити себе виводити."
    ]
   },
   "p7": {
    "title": "Чому я почав писати по 300 слів на день",
    "summary": "Писати - це не талант, це звичка. Запишіть, як ви себе почуваєте після написання 300 слів на день протягом трьох місяців.",
    "body": [
     "Три місяці тому я поставив собі маленьке правило: писати 300 слів щодня. Можна писати що завгодно, але не можна не писати.",
     "Спочатку було дуже боляче. Я довго сидів за столом і не міг стримати слова. Пізніше я зрозумів, що поставив занадто високу планку.",
     "Змініть мету на «запишіть це» замість «напишіть це добре», і тиск миттєво зникне.",
     "Зміст написаного різний: що я сьогодні їв, невелика проблема на роботі та речення, яке я побачив.",
     "Найбільша зміна після наполегливості полягає в тому, що мої вирази обличчя стали більш гладкими, а написання щотижневих звітів і надсилання повідомлень стали більш організованими.",
     "Якщо ви хочете почати, рекомендується почати зі 100 слів, закрити їх, коли ви закінчите писати, і не повертатися назад і змінювати це."
    ]
   },
   "p3": {
    "title": "Створіть особистий блог з нуля: записи підводних каменів",
    "summary": "Доменне ім’я, хостинг, створення, розгортання, покроковий опис проблем і рішень, з якими я зіткнувся під час створення цього блогу.",
    "body": [
     "Три роки я думав про створення блогу, і цього року нарешті завів його.",
     "Доменне ім’я купується у реєстратора та прив’язується до хостингової платформи, що займає менше півгодини.",
     "Найдовшою підводним каменем було те, що сертифікат HTTPS не набув чинності, і для його автоматичної видачі знадобилося більше десяти хвилин.",
     "Ще одна помилка полягала в тому, що розмір шрифту в мобільній версії був замалим, що було вирішено пізніше шляхом додавання вікна перегляду та реагуючих точок зупину.",
     "Пропозиція: спочатку запустіть його, а потім повільно оптимізуйте. Не зациклюйтесь на структурі на початку."
    ]
   },
   "p8": {
    "title": "Під час фотографування за допомогою мобільного телефону композиція важливіша за обладнання",
    "summary": "Ви можете робити хороші фотографії без камери. Дозвольте мені поділитися своїми поширеними порадами щодо фотографування на мобільний телефон.",
    "body": [
     "Багато людей вважають причиною того, що фотографії погано виглядають, тому що їхній мобільний телефон недостатньо хороший. Насправді 90% проблеми полягає в складі.",
     "Перша порада: увімкніть лінії сітки та розмістіть об’єкт на третьому рядку. Малюнок відразу стане більш комфортним.",
     "Порада друга: знайдіть перспективи. Навіть гілка чи віконна рама можуть надати фотографії багатошаровості.",
     "Третя порада: присідайте і фотографуйте, змінюйте кут зору, і ви зможете фотографувати звичайні місця з відчуттям свіжості.",
     "Порада четверта: дочекайтеся світла. Світло вранці та ввечері найм'якше, уникайте полуденного сонця, наскільки це можливо.",
     "Останнє: зробіть ще кілька фотографій і видаліть 90% із них після зйомки. Просто збережіть це одне фото."
    ]
   },
   "p9": {
    "title": "Прочитайте деякі нотатки з \"Inside the Matter\"",
    "summary": "Це книга про місцеве самоврядування та економічну діяльність Китаю. Після прочитання я отримав нове розуміння багатьох новин.",
    "body": [
     "Що мене найбільше вразило в цій книзі, так це те, що вона не поспішає судити, а спочатку чітко пояснює, як все працює.",
     "Книга розповідає про земельні фінанси, заохочення інвестицій та державні інвестиції. Багато новин, які раніше були незрозумілими, одразу зрозуміли.",
     "Речення, яке мене вразило найбільше: Лише розуміючи поточну ситуацію, ми можемо говорити про зміни.",
     "Наприкінці кожного розділу автор докладно читав. Я слідкував за списком книг і знайшов ще дві книги, і отримав багато.",
     "Рекомендовано друзям, які цікавляться економікою та розвитком міст, це не нудне читання."
    ]
   },
   "p4": {
    "title": "Я поїхав на Західне озеро на вихідних",
    "summary": "Західне озеро в похмурий день також має свою красу, тому я запишу випадкові фотографії та настрої.",
    "body": [
     "Я вийшов о шостій ранку в суботу. Біля Західного озера були тільки старі люди, які робили ранкову зарядку, і кілька голубів.",
     "У похмурий день не світить сонце, але гладь озера, як шматок матового скла, а тіні гір вдалині ледь помітні.",
     "Я зробив десятки фотографій, але в підсумку задовольнився лише трьома.",
     "Іноді сповільнення та прогулянка можуть зняти стрес більше, ніж прокручування телефону цілий день."
    ]
   },
   "p10": {
    "title": "Початок роботи з макетом CSS Grid: починаючи з макета з трьома стовпцями",
    "summary": "Використовуйте сітку, щоб переписати класичний макет із трьома стовпцями та уточнити використання областей сітки-шаблону.",
    "body": [
     "Раніше під час написання макета з трьома стовпцями доводилося використовувати float або flex вкладення, але для використання Grid потрібно лише кілька рядків.",
     "Спочатку запишіть display:grid у контейнер, а потім за допомогою grid-template-columns установіть ширину трьох стовпців.",
     "grid-template-areas — моя улюблена функція: малювати макети з текстом і розуміти їх з першого погляду.",
     "Використовуйте проміжки для керування інтервалами, усуваючи необхідність писати поля для дочірніх елементів.",
     "Чуйність також проста: просто замініть зони сітки-шаблону в медіа-запиті розташуванням зверху та знизу.",
     "Підтримка браузера вже дуже хороша, і нові проекти можна використовувати з упевненістю."
    ]
   },
   "p11": {
    "title": "Як організувати час, коли працюєш над проектом наодинці?",
    "summary": "Як завершити проект без спонукання начальника чи колег?",
    "body": [
     "Найбільшим ворогом людини, яка працює над проектом, є не технічні труднощі, а відсутність нагляду.",
     "Мій метод полягає в тому, щоб розбивати великі цілі на маленькі завдання, які можна виконати за 30 хвилин на день, і записувати їх на наліпках.",
     "Робіть найскладнішу справу щодня, а потім дозвольте собі рибалити, коли закінчите.",
     "Якщо ви не торкнетеся коду на вихідних, ви повернетеся в понеділок з іншими ідеями.",
     "Ще одна порада: опублікуйте прогрес. Публікуйте прогрес, щоб хтось міг спостерігати, і менше шансів залишитися незавершеним."
    ]
   },
   "p12": {
    "title": "Додайте дошку оголошень до свого блогу: від дизайну до запуску",
    "summary": "Здавалося б, проста маленька функція, які питання слід враховувати при фактичному виконанні?",
    "body": [
     "Вимоги до дошки оголошень дуже прості: введіть назву та вміст, натисніть «Опублікувати», і він відобразиться нижче.",
     "Сервер використовує POST /api/guestbook для отримання, перевірки непорожності та довжини та збереження у файлі JSON.",
     "Чи повинен передній кінець спочатку відображатися оптимістично, чи чекати, поки бек-енд повернеться? Я вирішив дочекатися повернення, це було просто і надійно.",
     "Також уникайте XSS: весь вміст повідомлення має бути екранованим перед відтворенням і не може бути написаний безпосередньо як innerHTML.",
     "Дошка оголошень наразі не розбита на сторінки. Ми додамо його, коли буде більше повідомлень.",
     "Невеликі функції також повинні враховувати ситуації збою: коли мережу відключено, користувачі повинні отримувати підказки та не можуть миттєво вийти з ладу."
    ]
   }
  },
  "about": [
   "Вітаю, я Да Фейю, інженер інженера, що працює в Ханчжоу. Мені подобається робити складні речі простими, а також я люблю гуляти з камерою на вихідних.",
   "Цей блог використовується для запису моїх навчальних нотаток, оглядів проектів і деяких життєвих фрагментів. Якщо вміст буде для вас корисним, будь ласка, залиште повідомлення для спілкування."
  ],
  "projects": [
   [
    "Система персональних блогів",
    "Нульова залежність Node.js бекенд + рідний HTML інтерфейс, підтримує статті, архіви та дошки оголошень."
   ],
   [
    "Гаджет для стиснення зображень",
    "Браузер стискає зображення локально, не завантажуючи їх на сервер, і підтримує пакетний експорт."
   ],
   [
    "щоденний список справ",
    "Мінімалістичний інструмент справ, дані зберігаються локально та можуть бути використані одразу після відкриття."
   ]
  ],
  "skills": [
   "HTML/CSS",
   "JavaScript",
   "Node.js",
   "Дизайн інтерфейсу користувача"
  ],
  "changelog": [
   "Багатомовне перемикання (20 мов, підтримує RTL), реконструкція інтерфейсу (нова навігація, сітка карток, градієнт головної сторінки), мітка статистики домашньої сторінки.",
   "Перегляд банера з градієнтом домашньої сторінки, кольорова обкладинка статті, рейтинг прочитаності TOP5, хмара тегів, колекція статей і фільтрація колекції, останні прочитані, трирівневе налаштування розміру тексту, статистика читання статей, натисніть / для швидкого пошуку.",
   "Абсолютно нова домашня сторінка (привітання, сьогоднішнє речення, значок версії), прокручувана панель оголошень угорі, три набори кольорів теми (індиго/бірюзовий/теплий помаранчевий), індикатор прогресу читання, оцінка часу читання, оцінка статей, довільне читання статті, попередня/наступна стаття, копіювання посилання на статтю та статистика сайту.",
   "Блог є онлайн і підтримує статті, пошук, фільтрацію тегів, архівування, дошки оголошень, а також світлі та темні теми."
  ],
  "quotes": [
   "Не поспішайте, це швидше.",
   "Добре жити сьогодні — найкращий план.",
   "Легше почати, записавши це, ніж обдумати.",
   "Менше – це більше, просте – найважче.",
   "Почитати хорошу книгу краще, ніж цілий день гортати телефон.",
   "Спочатку запустіть його, а потім повільно оптимізуйте.",
   "Життя полягає не в тому, щоб чекати, поки закінчиться шторм, а в тому, щоб навчитися танцювати під дощем.",
   "Вся наполегливість зрештою перетвориться на світло."
  ],
  "greet": [
   "доброго ранку",
   "доброго дня",
   "доброго дня",
   "добрий вечір",
   "Вже пізня ніч"
  ],
  "tags": [
   "передній кінець",
   "Підручник",
   "життя",
   "читати",
   "есе"
  ],
  "misc": {
   "announce": "🎉 Блог v4.0.0 Нова версія: багатомовне перемикання (20 мов) · Новий інтерфейс · Сітка статей · Індикатор прогресу читання · Колекція статей · Рейтинг читання · Хмара тегів",
   "hint_online": "Сервер підключено · Статті та коментарі синхронізуються в реальному часі",
   "hint_offline": "Автономний режим · Дані зберігаються лише в локальному браузері",
   "stat_tpl": "Всього {n} статей · {c} слів · Останнє оновлення {d}",
   "readtime_tpl": "Приблизно {n} хвилин",
   "views_tpl": "👁 {n} раз прочитано",
   "year_tpl": "{y} років ({n} статей)",
   "reader_meta_tpl": "{date} · {tag} · Приблизно {n} хвилин · {c} слів",
   "empty_search": "Відповідних статей не знайдено, спробуйте змінити ключові слова~",
   "empty_recent": "Ще немає запису читання ~",
   "empty_rank": "Даних ще немає",
   "empty_tags": "Тегів ще немає",
   "toast_guest_empty": "Спочатку напишіть певний вміст, а потім опублікуйте його",
   "toast_guest_ok": "Повідомлення успішно опубліковано",
   "toast_guest_fail": "Не вдалося опублікувати, спробуйте пізніше",
   "toast_guest_local": "Повідомлення успішно опубліковано (лише на цій машині)",
   "toast_like": "Дякую за лайк",
   "toast_unlike": "Ніби скасовано",
   "toast_fav": "Зібрано",
   "toast_unfav": "Вибране скасовано",
   "toast_font": "Розмір шрифту: {n}px",
   "toast_link": "Посилання на статтю скопійовано",
   "toast_email": "Електронну адресу скопійовано: {e}",
   "toast_email_fail": "Помилка копіювання, електронна адреса: {e}",
   "toast_share": "Поточний браузер не підтримує спільний доступ, просто скопіюйте посилання в адресному рядку",
   "contact_email": "✉️ Електронна пошта",
   "contact_copy_email": "📋 Скопіюйте електронну пошту",
   "contact_share": "🔗 Поділіться цією сторінкою"
  }
 }
};
