#!/usr/bin/env node
'use strict';
/**
 * 个人博客后端 —— 零依赖 Node.js 服务
 * 启动：node server.js    （默认端口 3000，可用 PORT=8080 node server.js 改）
 * 数据：./data/posts.json  ./data/guestbook.json
 * 接口：见 README.md
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const PUBLIC_DIR = path.join(ROOT, 'public');
const POSTS_FILE = path.join(DATA_DIR, 'posts.json');
const GUEST_FILE = path.join(DATA_DIR, 'guestbook.json');
const VIEWS_FILE = path.join(DATA_DIR, 'views.json');
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || ''; // 留空则不校验写接口

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

const SEED_POSTS = [
  {
    id: 'p1',
    title: '用原生 CSS 做一个好看的主题切换',
    date: '2026-12-18',
    tag: '前端',
    summary: '不引入任何库，只用 CSS 变量和一点点 JavaScript，就能实现平滑的明暗主题切换。',
    body: [
      '很多人以为主题切换要用框架，其实原生 CSS 变量就能搞定。',
      '第一步：把所有颜色定义成 :root 里的变量，比如背景色、文字色、边框色。',
      '第二步：在 html 上挂一个 data-theme 属性，再写一份 html[data-theme=dark] 的变量覆盖。',
      '第三步：切换时只改这一个属性，并把它存进 localStorage，刷新后就不会丢。',
      '最后再加一句 prefers-color-scheme，首次访问就能跟随系统。整个过程不到五十行代码。'
    ]
  },
  {
    id: 'p2',
    title: '我的 2026 年度书单',
    date: '2026-12-05',
    tag: '生活',
    summary: '今年读了 18 本书，挑出最推荐的 5 本，聊聊它们带给我的改变。',
    body: [
      '今年给自己定的小目标是读完 15 本书，最后超额完成到了 18 本。',
      '最推荐的五本：《置身事内》《人类简史》《写作这回事》《被讨厌的勇气》《原则》。',
      '读书最大的收获不是记住多少知识，而是遇到问题时能多几个看问题的角度。',
      '明年想试试每月写一篇读书笔记，逼自己输出。'
    ]
  },
  {
    id: 'p3',
    title: '从零搭一个个人博客：踩坑记录',
    date: '2026-11-20',
    tag: '教程',
    summary: '域名、托管、构建、部署，一步步记录我搭建这个博客时遇到的问题和解决办法。',
    body: [
      '搭博客这件事我想了三年，今年终于动手了。',
      '域名在注册商那里买，解析到托管平台，全程不到半小时。',
      '踩得最久的坑是 HTTPS 证书没生效，等了十几分钟才自动签发。',
      '另一个坑是手机端字体太小，后来加了 viewport 和响应式断点才解决。',
      '建议：先跑起来，再慢慢优化，不要一开始就纠结框架。'
    ]
  },
  {
    id: 'p4',
    title: '周末去了一趟西湖边',
    date: '2026-10-12',
    tag: '随笔',
    summary: '阴天的西湖也有它的好看，记录一些随手拍和心情。',
    body: [
      '周六早上六点就出门了，西湖边只有晨练的老人和几只鸽子。',
      '阴天没有阳光，但湖面像一块磨砂玻璃，远处山影淡淡的。',
      '拍了几十张照片，最后满意的只有三张。',
      '有时候慢下来走一走，比刷一天手机更解压。'
    ]
  }
];

/* ---------- 数据读写 ---------- */
fs.mkdirSync(DATA_DIR, { recursive: true });

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (e) {
    return fallback;
  }
}
function writeJson(file, data) {
  const tmp = file + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmp, file);
}
if (!fs.existsSync(POSTS_FILE)) writeJson(POSTS_FILE, SEED_POSTS);
if (!fs.existsSync(GUEST_FILE)) writeJson(GUEST_FILE, []);
if (!fs.existsSync(VIEWS_FILE)) writeJson(VIEWS_FILE, {});

/* ---------- 工具 ---------- */
function sendJson(res, status, data, extra) {
  const body = JSON.stringify(data);
  res.writeHead(status, Object.assign({
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, X-Admin-Token',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS'
  }, extra || {}));
  res.end(body);
}
function fail(res, status, message) {
  sendJson(res, status, { error: message });
}
function readBody(req) {
  return new Promise(function (resolve, reject) {
    let size = 0;
    const chunks = [];
    req.on('data', function (c) {
      size += c.length;
      if (size > 64 * 1024) {
        reject(Object.assign(new Error('请求体过大'), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', function () {
      if (!chunks.length) return resolve({});
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch (e) {
        reject(Object.assign(new Error('JSON 格式错误'), { status: 400 }));
      }
    });
    req.on('error', reject);
  });
}
function nowText() {
  const d = new Date();
  const p = function (n) { return n < 10 ? '0' + n : '' + n; };
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
}
function checkAdmin(req) {
  if (!ADMIN_TOKEN) return true;
  return req.headers['x-admin-token'] === ADMIN_TOKEN;
}

/* ---------- 静态文件 ---------- */
function serveStatic(req, res, pathname) {
  let rel = decodeURIComponent(pathname);
  if (rel === '/') rel = '/index.html';
  const filePath = path.normalize(path.join(PUBLIC_DIR, rel));
  if (filePath !== PUBLIC_DIR && !filePath.startsWith(PUBLIC_DIR + path.sep)) {
    return fail(res, 403, '禁止访问');
  }
  fs.stat(filePath, function (err, stat) {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('404 Not Found');
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600'
    });
    fs.createReadStream(filePath).pipe(res);
  });
}

/* ---------- API ---------- */
async function handleApi(req, res, url) {
  const parts = url.pathname.split('/').filter(Boolean); // ['api', ...]
  const method = req.method;

  if (method === 'OPTIONS') return sendJson(res, 204, {});

  // GET /api/health
  if (parts[1] === 'health' && method === 'GET') {
    return sendJson(res, 200, { ok: true, time: nowText(), version: '3.0.0' });
  }

  // /api/posts
  if (parts[1] === 'posts') {
    const posts = readJson(POSTS_FILE, []);

    if (parts.length === 2 && method === 'GET') {
      const tag = url.searchParams.get('tag') || '';
      const q = (url.searchParams.get('q') || '').toLowerCase();
      let list = posts.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
      if (tag && tag !== '全部') list = list.filter(function (p) { return p.tag === tag; });
      if (q) {
        list = list.filter(function (p) {
          return (p.title + p.summary + (p.body || []).join('')).toLowerCase().indexOf(q) > -1;
        });
      }
      return sendJson(res, 200, list);
    }

    if (parts.length === 2 && method === 'POST') {
      if (!checkAdmin(req)) return fail(res, 401, '需要管理员 token');
      const b = await readBody(req);
      if (!b.title || !String(b.title).trim()) return fail(res, 400, '缺少 title');
      const post = {
        id: 'p' + Date.now(),
        title: String(b.title).trim(),
        date: b.date || nowText().slice(0, 10),
        tag: String(b.tag || '随笔').trim(),
        summary: String(b.summary || '').trim(),
        body: Array.isArray(b.body) ? b.body.map(String) : String(b.body || '').split(/\n+/).filter(Boolean)
      };
      posts.push(post);
      writeJson(POSTS_FILE, posts);
      return sendJson(res, 201, post);
    }

    if (parts.length === 4 && parts[3] === 'view' && method === 'POST') {
      const id = parts[2];
      const exists = posts.some(function (p) { return p.id === id; });
      if (!exists) return fail(res, 404, '文章不存在');
      const views = readJson(VIEWS_FILE, {});
      views[id] = (views[id] || 0) + 1;
      writeJson(VIEWS_FILE, views);
      return sendJson(res, 200, { id: id, views: views[id] });
    }

    if (parts.length === 3) {
      const id = parts[2];
      const idx = posts.findIndex(function (p) { return p.id === id; });
      if (idx < 0) return fail(res, 404, '文章不存在');
      if (method === 'GET') return sendJson(res, 200, posts[idx]);
      if (method === 'DELETE') {
        if (!checkAdmin(req)) return fail(res, 401, '需要管理员 token');
        const removed = posts.splice(idx, 1)[0];
        writeJson(POSTS_FILE, posts);
        return sendJson(res, 200, { ok: true, removed: removed.id });
      }
    }
  }

  // GET /api/views —— 全部文章浏览数
  if (parts[1] === 'views' && parts.length === 2 && method === 'GET') {
    return sendJson(res, 200, readJson(VIEWS_FILE, {}));
  }

  // /api/guestbook
  if (parts[1] === 'guestbook') {
    const guests = readJson(GUEST_FILE, []);

    if (parts.length === 2 && method === 'GET') {
      return sendJson(res, 200, guests);
    }

    if (parts.length === 2 && method === 'POST') {
      const b = await readBody(req);
      const text = String(b.text || '').trim();
      if (!text) return fail(res, 400, '留言内容不能为空');
      if (text.length > 200) return fail(res, 400, '留言最多 200 字');
      let name = String(b.name || '').trim() || '匿名访客';
      if (name.length > 20) name = name.slice(0, 20);
      const item = { id: crypto.randomBytes(6).toString('hex'), name: name, text: text, time: nowText() };
      guests.unshift(item);
      writeJson(GUEST_FILE, guests);
      return sendJson(res, 201, item);
    }

    if (parts.length === 3 && method === 'DELETE') {
      if (!checkAdmin(req)) return fail(res, 401, '需要管理员 token');
      const id = parts[2];
      const idx = guests.findIndex(function (g) { return g.id === id; });
      if (idx < 0) return fail(res, 404, '留言不存在');
      guests.splice(idx, 1);
      writeJson(GUEST_FILE, guests);
      return sendJson(res, 200, { ok: true });
    }
  }

  return fail(res, 404, '接口不存在');
}

/* ---------- 启动 ---------- */
const server = http.createServer(function (req, res) {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname.startsWith('/api/')) {
    handleApi(req, res, url).catch(function (err) {
      fail(res, err.status || 500, err.message || '服务器内部错误');
    });
    return;
  }
  serveStatic(req, res, url.pathname);
});

server.listen(PORT, HOST, function () {
  console.log('博客后端已启动: http://localhost:' + PORT);
  console.log('静态页面目录: ' + PUBLIC_DIR);
  console.log('数据目录: ' + DATA_DIR);
});
