/* ===== 数据：文章列表（按时间倒序） ===== */
const POSTS = [
  {
    id: "hello",
    title: "从一行 HTML 开始",
    summary: "没有服务器，也没有买域名，一个文件就把这个站放到了网上。写下来，是给自己留个记性。",
    date: "2026-12-13",
    tags: ["建站", "随笔"],
    content: `这个博客非常朴素：**一个 index.html 文件**，里面装着样式、脚本和几篇文章。没有数据库，没有后台，也没有账号系统。

## 为什么选这种方式

我试过很多"看起来很专业"的路子，最后发现真正能坚持下去的，是**打开就能写、写完就能发**的那种。

- 不用装环境，不用配服务器
- 改一个文件，重新传一次，就是新版本
- 坏了也不心疼，文件还在本地

## 它做不到什么

说清楚比较好：

- 不能在线写文章，要在代码里改
- 没有评论、没有搜索、没有访问统计
- 文章多了以后，文件会变大

这些我都能接受。真需要的时候，再换。

> 先让东西存在，再让它变好。

写作这件事，卡住人的从来不是工具。`
  },
  {
    id: "cloudflare",
    title: "在 Cloudflare 上放一个不用花钱的站",
    summary: "静态托管免费额度够用，坑主要在域名和国内访问速度上。把踩过的都记下来。",
    date: "2026-12-12",
    tags: ["建站", "笔记"],
    content: `Cloudflare 的静态托管对个人站来说基本够用：请求和带宽不计量，构建次数每月有上限。

## 三个关键点

1. **纯静态、无构建**的仓库最好接。框架预设选 None，构建命令留空，输出目录填 \`/\`。
2. **一定要绑自己的域名**。默认给的那个 \`pages.dev\` 地址，在国内访问时好时坏。
3. **单文件上限 25MB**。图片、音频没问题，视频基本放不进去，得另找地方。

## 国内速度这件事

要接受一个现实：它的节点不在大陆，访问要绕一圈。能做的优化就那几样：

- 缓存规则拉满，让静态资源尽量从边缘返回
- 图片压到 300KB 以下
- 别指望它跑视频

如果受众主要在国内、又要快，那就得备案走国内 CDN。这是另一条路。

## 小结

免费方案的价值是**让你马上开始**，不是让你一步到位。先把东西发出去，剩下的慢慢补。`
  },
  {
    id: "ai",
    title: "研究 AI 的这阵子，我踩过的几个坑",
    summary: "免费额度是真的有，坑也是真的多。把试过能用和试过白费的都记下来。",
    date: "2026-12-05",
    tags: ["AI", "笔记"],
    content: `这几个月断断续续在折腾 AI：试接口、试生图、试本地跑模型。有用的记下来，白折腾的也记下来。

## 一、免费额度，几乎都是"要实名"

搜到"免费 API"先别高兴，往下翻两行：

- 有的要手机号，有的要实名认证
- 有的送的是**代金券**，不是长期免费
- 有的免费只覆盖**调用 token**，不覆盖别的东西

真正能长期用、门槛最低的那几个，基本都要求手机号注册。免信用卡是常见承诺，**免实名基本没有**。

## 二、别把主账号接进第三方工具

这条是经验教训。**主账号一旦被封，牵连的是所有挂在它下面的东西。** 想试新工具，用小号或者干脆不接。

## 三、本地跑模型，先看显存

我一开始想得很美：下载个模型，本地跑，不花钱。

现实是：模型大小、量化等级、显存三者得一一对上。4bit 量化的 30B 级模型，光权重就十几 GB，还没算上下文占用的那部分。

**先确认自己的硬件能跑到哪个级别，再决定下不下。**

## 四、生成的内容要验

AI 写的东西，尤其涉及**数字、日期、人名**，一定要自己核一遍。它最大的问题不是答错，是**错得很像对的**。

> 不确定就说不确定。这句话对 AI 和对人一样管用。

## 我现在怎么用

写东西前让它打个草稿，查资料时用它做第一轮筛选，剩下自己动手。**把它当实习生，不是当老师。**`
  },
  {
    id: "service",
    title: "今年刚开始做客服，正在练的几个习惯",
    summary: "不是话术模板。是个新手正在学着做的小动作，写下来提醒自己。",
    date: "2026-11-28",
    tags: ["工作", "随笔"],
    content: `今年才开始做客服，谈不上经验，只是把正在练的几件事记下来。

## 一、先把事实问清楚，再解释

顾客说"你们价格怎么不一样"，别急着讲活动规则。先问清：看的是哪个链接、什么时候下的单。

**链接不同、活动不同**，这是最常见的答案。剩下的，以下单页实付为准。

## 二、不承诺自己做不到的事

"我帮你改价""保证全网最低"——这两句话最好别说出口。说了做不到，后面更难谈。

做不了就说做不了，能给什么就给什么。

## 三、情绪先接住，再谈方案

遇到火气大的顾客，先别急着解释规则。一句"这事儿换我也着急"，往往比十条说明管用。

## 四、下班就下班

这条最难。手机静音、群消息不看，第二天照样能处理。**你不是二十四小时在线的。**

## 新手最需要提醒自己的

- 不确定的规则，先问同事，别自己编
- 每天记一条今天没答好的问题，晚上补
- 被骂了别往心里去，那是冲岗位，不是冲你`
  }
];

/* ===== 工具函数 ===== */
function esc(s){
  return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}
function fmtDate(d){
  const p = String(d).split("-");
  if(p.length !== 3) return d;
  return p[0] + " 年 " + Number(p[1]) + " 月 " + Number(p[2]) + " 日";
}
function readMin(text){
  const n = String(text).replace(/\s/g,"").length;
  return Math.max(1, Math.round(n / 400));
}
function allTags(){
  const set = new Set();
  POSTS.forEach(function(p){ (p.tags || []).forEach(function(t){ set.add(t); }); });
  return Array.from(set);
}

/* 极简 Markdown 渲染：标题 / 列表 / 引用 / 代码块 / 行内代码 / 加粗 / 分隔线 */
function md(src){
  const lines = String(src).replace(/\r\n/g,"\n").split("\n");
  let html = "";
  let i = 0;
  let inCode = false, codeBuf = [];
  let listType = null, listBuf = [];

  function flushList(){
    if(!listType) return;
    html += "<" + listType + ">" + listBuf.join("") + "</" + listType + ">";
    listType = null; listBuf = [];
  }
  function inline(t){
    let s = esc(t);
    s = s.replace(/`([^`]+)`/g, function(_, c){ return "<code>" + c + "</code>"; });
    s = s.replace(/\*\*([^*]+)\*\*/g, function(_, c){ return "<strong>" + c + "</strong>"; });
    return s;
  }

  while(i < lines.length){
    let line = lines[i];

    if(line.trim().startsWith("```")){
      if(inCode){
        html += "<pre><code>" + esc(codeBuf.join("\n")) + "</code></pre>";
        codeBuf = []; inCode = false;
      } else {
        flushList(); inCode = true;
      }
      i++; continue;
    }
    if(inCode){ codeBuf.push(line); i++; continue; }

    const t = line.trim();

    if(t === ""){
      flushList(); i++; continue;
    }
    if(/^---+$/.test(t)){
      flushList(); html += "<hr>"; i++; continue;
    }
    let m = t.match(/^(#{2,3})\s+(.*)$/);
    if(m){
      flushList();
      const tag = m[1].length === 2 ? "h2" : "h3";
      html += "<" + tag + ">" + inline(m[2]) + "</" + tag + ">";
      i++; continue;
    }
    if(t.startsWith("> ")){
      flushList();
      html += "<blockquote>" + inline(t.slice(2)) + "</blockquote>";
      i++; continue;
    }
    m = t.match(/^(\d+)\.\s+(.*)$/);
    if(m){
      if(listType !== "ol"){ flushList(); listType = "ol"; }
      listBuf.push("<li>" + inline(m[2]) + "</li>");
      i++; continue;
    }
    m = t.match(/^[-*]\s+(.*)$/);
    if(m){
      if(listType !== "ul"){ flushList(); listType = "ul"; }
      listBuf.push("<li>" + inline(m[1]) + "</li>");
      i++; continue;
    }
    flushList();
    html += "<p>" + inline(t) + "</p>";
    i++;
  }
  flushList();
  if(inCode && codeBuf.length){
    html += "<pre><code>" + esc(codeBuf.join("\n")) + "</code></pre>";
  }
  return html;
}

function tagChips(tags){
  return (tags || []).map(function(t){
    return '<span class="tag">' + esc(t) + '</span>';
  }).join("");
}

/* ===== 视图 ===== */
function postCard(p){
  return '<a class="post" href="#/p/' + encodeURIComponent(p.id) + '">' +
    '<h2>' + esc(p.title) + '</h2>' +
    '<p class="sum">' + esc(p.summary) + '</p>' +
    '<div class="foot">' +
      '<span>' + fmtDate(p.date) + '</span>' +
      '<span class="sep">·</span>' +
      '<span>' + readMin(p.content) + ' 分钟读完</span>' +
      '<span class="sep">·</span>' +
      '<span>' + tagChips(p.tags) + '</span>' +
    '</div>' +
  '</a>';
}

function viewHome(){
  const cards = POSTS.map(postCard).join("");
  return '' +
  '<div class="wrap">' +
    '<section class="hero">' +
      '<h1>安静地写一点东西</h1>' +
      '<p>记录建站、工作和生活里那些容易被忘掉的小事。不追热点，也不着急。</p>' +
      '<div class="meta">' +
        '<span class="pill">共 ' + POSTS.length + ' 篇</span>' +
        '<span class="pill">更新于 ' + fmtDate(POSTS[0].date) + '</span>' +
      '</div>' +
    '</section>' +
    '<div class="section-title"><span>全部文章</span></div>' +
    '<div class="post-list">' + (cards || '<p class="empty">还没有文章。</p>') + '</div>' +
  '</div>';
}

function viewPost(id){
  const p = POSTS.find(function(x){ return x.id === id; });
  if(!p){
    return '<div class="wrap"><article class="post-view">' +
      '<a class="back" href="#/">← 回到首页</a>' +
      '<h1>没有找到这篇文章</h1>' +
      '<p class="prose">链接可能写错了，或者文章已经被删掉。</p>' +
      '</article></div>';
  }
  return '<div class="wrap"><article class="post-view">' +
    '<a class="back" href="#/">← 回到首页</a>' +
    '<h1>' + esc(p.title) + '</h1>' +
    '<div class="head-meta">' +
      '<span>' + fmtDate(p.date) + '</span><span class="sep">·</span>' +
      '<span>' + readMin(p.content) + ' 分钟读完</span><span class="sep">·</span>' +
      '<span>' + tagChips(p.tags) + '</span>' +
    '</div>' +
    '<div class="prose">' + md(p.content) + '</div>' +
    '</article></div>';
}

function viewTags(){
  const tags = allTags();
  const picked = decodeURIComponent((location.hash.split("?")[1] || "").replace("t=", ""));
  const list = picked ? POSTS.filter(function(p){ return (p.tags || []).indexOf(picked) > -1; }) : POSTS;
  const btns = ['<button data-tag="" class="' + (picked ? "" : "on") + '">全部</button>']
    .concat(tags.map(function(t){
      return '<button data-tag="' + esc(t) + '" class="' + (picked === t ? "on" : "") + '">' + esc(t) + '</button>';
    })).join("");
  const cards = list.map(postCard).join("");
  return '<div class="wrap"><section class="tags-page">' +
    '<h1>标签</h1>' +
    '<p class="lead">按主题翻一翻，现在有 ' + tags.length + ' 个标签、' + POSTS.length + ' 篇文章。</p>' +
    '<div class="tag-cloud" id="tagCloud">' + btns + '</div>' +
    '<div class="post-list">' + (cards || '<p class="empty">这个标签下还没有文章。</p>') + '</div>' +
    '</section></div>';
}

function viewAbout(){
  return '<div class="wrap"><section class="about">' +
    '<h1>关于</h1>' +
    '<div class="card">' +
      '<p style="margin:0 0 18px;color:var(--ink-2)">这里是我的私人笔记本。写建站、写工作，也写最近折腾 AI 踩过的坑。内容都是自己经历过的事，不确定的地方会写明不确定。</p>' +
      '<dl>' +
        '<dt>站名</dt><dd>画风</dd>' +
        '<dt>作者</dt><dd>商建辂</dd>' +
        '<dt>位置</dt><dd>山东 · 济南</dd>' +
        '<dt>写了</dt><dd>' + POSTS.length + ' 篇</dd>' +
        '<dt>技术</dt><dd>单个 HTML 文件，无框架、无后端</dd>' +
      '</dl>' +
    '</div>' +
    '<p style="color:var(--ink-3);font-size:14px;margin-top:20px">想改这段介绍？在文件里搜「关于」，直接改文字就行。</p>' +
    '</section></div>';
}

/* ===== 路由 ===== */
function route(){
  const raw = location.hash.replace(/^#/, "") || "/";
  const path = raw.split("?")[0];
  const app = document.getElementById("app");
  let html = "";
  let active = "/";

  if(path.indexOf("/p/") === 0){
    html = viewPost(decodeURIComponent(path.slice(3)));
    active = "";
  } else if(path === "/tags"){
    html = viewTags();
    active = "/tags";
  } else if(path === "/about"){
    html = viewAbout();
    active = "/about";
  } else {
    html = viewHome();
    active = "/";
  }
  app.innerHTML = html;
  window.scrollTo(0, 0);

  document.querySelectorAll("#nav a").forEach(function(a){
    a.classList.toggle("on", a.getAttribute("data-nav") === active);
  });

  const cloud = document.getElementById("tagCloud");
  if(cloud){
    cloud.addEventListener("click", function(e){
      const b = e.target.closest("button");
      if(!b) return;
      const t = b.getAttribute("data-tag");
      location.hash = t ? "#/tags?t=" + encodeURIComponent(t) : "#/tags";
    });
  }

  document.title = (active === "/" ? "画风" :
    (path === "/tags" ? "标签 · 画风" :
    (path === "/about" ? "关于 · 画风" : "画风")));
}

/* ===== 主题 ===== */
(function initTheme(){
  let saved = null;
  try{ saved = localStorage.getItem("jh-theme"); }catch(e){}
  if(saved){ document.documentElement.setAttribute("data-theme", saved); return; }
  const dark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
})();

document.getElementById("themeBtn").addEventListener("click", function(){
  const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  const next = cur === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try{ localStorage.setItem("jh-theme", next); }catch(e){}
});

window.addEventListener("hashchange", route);
route();
