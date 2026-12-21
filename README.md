# 个人博客后端

一个零依赖的个人博客项目：原生 HTML 前端 + Node.js 后端，支持文章阅读、搜索、标签筛选、归档、留言板和明暗主题切换。

## 在线预览

🌐 https://qweasd119.github.io/personal-blog/

## 下载

📦 **[⬇️ 直接下载 personal-blog.zip](https://github.com/qweasd119/personal-blog/releases/latest/download/personal-blog.zip)**（约 24 KB，解压后运行 `node server.js`）

或者克隆仓库：

```bash
git clone https://github.com/qweasd119/personal-blog.git
```

零依赖 Node.js 服务（Node 18+），负责提供博客页面、文章数据和留言板。

## 特性

- 文章列表、阅读全文、关键词搜索、标签筛选、按年份归档
- 留言板（数据持久化到 JSON 文件）
- 明暗主题切换，跟随系统
- 三套主题配色（靛蓝 / 青绿 / 暖橙）、顶部滚动公告条、首页问候语与「今日一句」
- 顶部阅读进度条、阅读时长估算、文章点赞、随机读一篇
- 上一篇 / 下一篇、复制文章链接、站点统计
- 文章收藏与「⭐ 收藏」筛选、最近阅读、正文三档字号调节、文章阅读量统计、按 `/` 快速搜索
- 首页渐变横幅、文章彩色封面、阅读排行 TOP5、标签云
- 多语言切换（20 种语言，支持 RTL 从右到左），全站内容（含文章正文）都有译文
- 界面重构：新导航、卡片网格、渐变首页与统计标签
- 纯原生 HTML/CSS/JS，无构建步骤、无第三方依赖
- REST API，支持增删文章和留言

## 更新日志

- **v4.0.0**：多语言切换（20 种语言，支持 RTL），全站内容（含 12 篇文章正文）翻译、界面重构（新导航、卡片网格、渐变首页）、首页统计标签
- **v3.0.0**：首页渐变横幅改版、文章彩色封面、阅读排行 TOP5、标签云、文章收藏与收藏筛选、最近阅读、正文三档字号调节、文章阅读量统计、按 `/` 快速搜索
- **v2.0.0**：全新首页（问候语、今日一句、版本徽章）、滚动公告条、三套主题配色、阅读进度条、阅读时长估算、文章点赞、随机读一篇、上一篇 / 下一篇、复制文章链接、站点统计
- **v1.0.0**：博客上线，支持文章、搜索、标签筛选、归档、留言板、明暗主题

## 开源协议

[MIT](./LICENSE)

## 启动

```bash
cd /sdcard/Download/DSH-Go/blog-server
node server.js
# 浏览器打开 http://localhost:3000
```

改端口：`PORT=8080 node server.js`

## 目录

```
blog-server/
├─ server.js           后端入口（HTTP + API + 静态文件）
├─ public/index.html   博客前端页面
├─ public/i18n.js      多语言文案（20 种语言）
└─ data/
   ├─ posts.json       文章数据（首次启动自动生成示例）
   ├─ guestbook.json   留言数据
   └─ views.json       文章阅读量（自动生成）
```

## 接口

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/health` | 健康检查 |
| GET | `/api/posts?tag=前端&q=关键词` | 文章列表（可按标签、关键词筛选） |
| GET | `/api/posts/:id` | 单篇文章 |
| POST | `/api/posts` | 新增文章 `{title, tag, summary, body:[...]}` |
| DELETE | `/api/posts/:id` | 删除文章 |
| GET | `/api/views` | 全部文章阅读量 `{文章id: 次数}` |
| POST | `/api/posts/:id/view` | 给某篇文章阅读量 +1 |
| GET | `/api/guestbook` | 留言列表 |
| POST | `/api/guestbook` | 发留言 `{name, text}` |
| DELETE | `/api/guestbook/:id` | 删除留言 |

## 写操作保护（可选）

默认不校验。设置环境变量后，写接口需带请求头 `X-Admin-Token`：

```bash
ADMIN_TOKEN=my-secret node server.js
```

```bash
curl -X POST http://localhost:3000/api/guestbook \
  -H 'Content-Type: application/json' \
  -H 'X-Admin-Token: my-secret' \
  -d '{"name":"小明","text":"写得不错！"}'
```

## 部署建议

- 长期运行可用 `pm2`、`systemd` 或 `nohup node server.js &`
- 公网部署建议套 Nginx 并配 HTTPS，同时设置 `ADMIN_TOKEN`
- 数据就是 `data/` 下的两个 JSON 文件，备份复制它们即可
