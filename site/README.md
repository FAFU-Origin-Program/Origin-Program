# 原点计划 ORIGIN · 官网

> 从零出发，向未知探索。 From Zero to Beyond.

网络安全协会发起的、面向全校开放的、以 30 周为一轮的计算机安全自学共同体。

站点基于 **Astro 5** 构建，纯静态输出，零运行时依赖，可直接部署到 GitHub Pages。

---

## 页面结构

| 路径 | 内容 |
|---|---|
| `/` | 首页：定位、两条路径、30 周时间线、三条一票否决 |
| `/research/` | 科研路径总览：7 个专题（4 个 AI4Sec + 3 个 sec4AI），按算力与难度分组 |
| `/research/<slug>/` | 专题详情：研究背景、核心张力、5 条挑战、分层文献（每篇附「为什么读」）、10 周路径、改进切口、坑 |
| `/career/` | 就业路径总览：6 个方向 + 四城市产业地图 + 路线建议 + 求职工程 6 周 |
| `/career/<slug>/` | 方向详情：真实 JD、技术栈（P0/P1/P2）、书目与课程、三阶段、最小可投递作品、城市匹配度、坑 |
| `/courses/` | **课程导航**：28 门名校公开课，含 B 站中字与 GitHub 作业讲解入口 |
| `/program/` | 培养体系：六阶段、五力+底线、六条管理规则、组会制度、5 个管理指标 |
| `/join/` | 加入：不需要准备什么、预科期 5 步、三条底线、FAQ |

共 21 个静态页面（7 个科研专题 + 6 个就业方向 + 7 个主页面）。

---

## 本地开发

```bash
cd site
npm install
npm run dev        # http://localhost:4321
npm run build      # 输出到 site/dist/
npm run preview    # 预览构建结果
```

Node 版本要求：**≥ 18**（开发时用 v24 验证）。

---

## 部署到 GitHub Pages

### 自动部署（已配好）

仓库根目录的 `.github/workflows/deploy.yml` 会在推送 `main` 时自动构建，并把产物推到 **`gh-pages`** 分支。

**首次需一次性操作**（需 admin 权限）：
进入 **Settings → Pages** → **Source** 选 **`Deploy from a branch`** → Branch 选 **`gh-pages`** / **`/ (root)`** → Save。

访问地址：`https://fafu-origin-program.github.io/Origin-Program/`

> **必须改 `astro.config.mjs`**：如果部署在 `/<repo>/` 子路径下（上面的地址就是），
> 需要取消 `base` 的注释并填仓库名：
> ```js
> base: '/Origin-Program',
> ```

### 手动部署（备选）

```bash
cd site
npm run build
npx gh-pages -d dist      # 或手动把 dist/ 推到 gh-pages 分支
```

---

## 相关站点

| 站点 | 地址 | 说明 |
|---|---|---|
| 原点计划官网 | https://fafu-origin-program.github.io/Origin-Program/ | 本仓库 |
| **原点知识库** | **https://fafu-origin-program.github.io/Origin-wiki/** | 独立仓库 [`Origin-wiki`](https://github.com/FAFU-Origin-Program/Origin-wiki)，109 条资源 + 方向指南 |

知识库不部署在本仓库，导航与首页均为外链。

## 仓库结构

```
.
├── site/                          # 站点源码
│   ├── src/
│   │   ├── data.ts                # 导航、阶段、专题与方向的基础数据
│   │   ├── data/
│   │   │   ├── research.json      # 7 个科研专题的完整内容
│   │   │   ├── career.json        # 6 个就业方向的完整内容
│   │   │   ├── foundation.json    # 入门期完整内容
│   │   │   ├── rules.json         # 规则（清退/答辩/转方向/AI）
│   │   │   └── courses.json       # 课程导航（28 门课）
│   │   ├── layouts/Layout.astro   # 全站布局（header / footer）
│   │   ├── styles/global.css      # 设计令牌与基础样式
│   │   └── pages/
│   │       ├── index.astro
│   │       ├── foundation.astro
│   │       ├── rules.astro
│   │       ├── program.astro
│   │       ├── join.astro
│   │       ├── research/index.astro
│   │       ├── research/[slug].astro
│   │       ├── career/index.astro
│   │       └── career/[slug].astro
│   ├── public/assets/             # 品牌图片（Logo / 封面）
│   ├── astro.config.mjs
│   └── package.json
├── .github/workflows/deploy.yml   # 自动部署
├── assets/origin/                 # 品牌资产源文件与提示词
├── 原点计划_总体方案_v0.5.md        # 组织管理文档
└── 原点计划_专题导论集_v1.0.md      # 7 个科研专题的完整导论
```

---

## 改内容的方式

**所有文案都在 `src/data/` 下的四个 JSON 里**，不需要改 `.astro` 文件。

### 改一个科研专题

编辑 `site/src/data/research.json` 中对应的 `topics[]` 对象：

```jsonc
{
  "slug": "o1-llm-vuln",        // URL，改了要同步 data.ts 里的 research[].slug
  "id": "O1",
  "title": "LLM 辅助漏洞发现与自动修复",
  "kind": "AI4Sec",              // AI4Sec | sec4AI
  "difficulty": 4,               // 1-5
  "compute": "API（需算成本）",
  "computeLevel": "mid",         // zero | low | mid
  "tagline": "一句话",
  "background": ["段落1", "段落2"],
  "tension": "核心张力一句话",
  "significance": [["科研角度", "..."], ["教学角度", "..."], ["就业角度", "..."]],
  "challenges": [["挑战标题", "说明"]],
  "materials": {
    "basics": ["..."],
    "intro": [["论文名", "出处", "为什么读"]],
    "advanced": [["论文名", "出处", "为什么读"]],
    "tools": [["资源", "类型", "用途", "门槛"]],
    "tip": "给新人的建议"
  },
  "plan": [["读", "W17–W19", "任务", "交付物"]],
  "repro": { "min": ["..."], "plus": ["..."] },
  "gaps": [["切口", "难度", "为什么"]],
  "pitfalls": ["..."],
  "closing": "结语"
}
```

文本里可以用 `**加粗**` 和 `` `代码` ``，会在渲染时转换。

### 改一个就业方向

编辑 `site/src/data/career.json` 的 `directions[]`，字段含义见文件内注释。

### 改导航 / 阶段 / 首页卡片

编辑 `site/src/data.ts`。

---

## 设计说明

色值与排版参考 **opencode console** 的浅色主题：

| Token | 值 | 用途 |
|---|---|---|
| `--bg` | `#ffffff` | 页面底色 |
| `--bg-layer-01` | `#fafafa` | 卡片内层、表头 |
| `--border-muted` | `rgba(0,0,0,.08)` | 分隔线、卡片边框 |
| `--text` | `#161616` | 主文字 |
| `--text-secondary` | `#5c5c5c` | 正文 |
| `--text-faint` | `#aeaeae` | 元信息、编号 |
| `--accent` | `#3b5cf6` | 链接、强调 |

品牌色（来自 `brand-source/`）：墨蓝 `#122B3B`、青绿 `#32B8A4`、暖白 `#F5F4EF`。

字体：系统字体栈优先（Inter → PingFang SC / Microsoft YaHei），等宽用 OpenMono → ui-monospace。

---

## 待办

- [ ] 部署后把 `astro.config.mjs` 的 `base` 改成 `/Origin-Program`
- [ ] 加真实报名表单链接（`/join/` 里的「还没有对外报名表」一段）
- [ ] 加 QQ 群号 / 邮箱等联系方式
- [ ] 补一页 `/seminar/`（组会档案），从 wiki 的 `seminars/` 自动生成
- [ ] 加 sitemap 与 `robots.txt`
