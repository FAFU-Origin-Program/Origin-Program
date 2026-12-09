# 原点计划 ORIGIN

> 从零出发，向未知探索。 From Zero to Beyond.

**网络安全协会**发起的、面向全校开放的、以 **30 周为一轮**的计算机安全自学共同体。

不面试、不筛选、不设基础门槛。留下有门槛：每周交五行周志，每个阶段交出一个能点开的链接。

---

## 🌐 在线站点

### **https://fafu-origin-program.github.io/Origin-Program/**

| 页面 | 内容 |
|---|---|
| `/` | 首页：定位、两条路径、30 周时间线、三条一票否决 |
| `/research/` | **科研路径**：7 个专题（4 个 AI4Sec + 3 个 sec4AI） |
| `/research/<slug>/` | 专题详情：背景、核心张力、5 条挑战、分层文献、10 周路径、改进切口、坑 |
| `/career/` | **就业路径**：6 个方向 + 四城市产业地图 + 路线建议 |
| `/career/<slug>/` | 方向详情：真实 JD、技术栈、书目课程、三阶段、最小可投递作品 |
| `/foundation/` | **入门期**：14 周做什么、环境工具清单、两门必读课、四个检查点、八个动作 |
| `/rules/` | **规则**：周志与达标、清退与重新加入、阶段答辩、转方向、AI 边界 |
| `/courses/` | **课程导航**：28 门名校公开课，按基础/系统/安全/AI/工程分组，含 B 站中字与 GitHub 作业入口 |
| `/program/` | 培养体系：五阶段、五力+底线、管理规则、组会制度、5 个指标 |
| `/join/` | 加入：不需要准备什么、预科期 5 步、三条底线、FAQ |

---

## 相关站点

| 站点 | 地址 | 说明 |
|---|---|---|
| 原点计划官网 | https://fafu-origin-program.github.io/Origin-Program/ | 本仓库 |
| **原点知识库** | **https://fafu-origin-program.github.io/Origin-wiki/** | 独立仓库 [`Origin-wiki`](https://github.com/FAFU-Origin-Program/Origin-wiki)，109 条资源 + 方向指南 |

知识库不部署在本仓库，导航与首页均为外链。

## 仓库结构

**网站代码全部在 `site/` 一个文件夹里**，可单独拷出去独立成库。

```
.
├── site/                          ← 网站全部内容（自包含）
│   ├── src/                       源码
│   │   ├── data.ts                导航 / 阶段 / 专题与方向的摘要
│   │   ├── data/research.json     7 个科研专题的完整内容
│   │   ├── data/career.json       6 个就业方向的完整内容
│   │   ├── data/foundation.json   入门期完整内容
│   │   ├── layouts/Layout.astro   全站布局（head / header / footer）
│   │   ├── styles/global.css      设计令牌
│   │   └── pages/                 9 个模板 → 19 个静态页
│   ├── public/                    静态资源
│   │   ├── assets/                品牌派生图（favicon / OG / 图标）
│   │   └── site.webmanifest       PWA manifest
│   ├── brand-source/              ★ 品牌标识源文件（PI 原图 + 提示词）
│   ├── docs/                      组织文档
│   │   ├── 总体方案_v0.5.md
│   │   └── 专题导论集_v1.0.md
│   ├── README.md                  站点开发与部署说明
│   ├── astro.config.mjs
│   └── package.json
│
├── .github/workflows/deploy.yml   自动部署到 gh-pages
├── README.md                      本文件
└── .gitignore
```

---

## 品牌标识

**主标识源文件**：`site/brand-source/origin-mark-primary-transparent.png`（1312 × 1199，透明）

图形构成：白色立体开环 + 右上青绿方块 + 墨蓝环绕轨道。配色：墨蓝 `#122B3B` · 青绿 `#32B8A4` · 暖白 `#F5F4EF`。

站点用的派生文件在 `site/public/assets/`，生成规则见 `site/brand-source/README.md`：

| 文件 | 底色 | 用途 |
|---|---|---|
| `favicon.ico` / `-16/-32/-48.png` | 墨蓝 `#122B3B` | 浏览器标签页（深底 + 去细轨道，保证 16px 可辨） |
| `apple-touch-icon.png` / `icon-192/512.png` | 暖白 `#F5F4EF` | iOS 主屏 / PWA |
| `brand-mark.png` | 透明 | 站点 header |
| `og-image.png` | 暖白 | 社交分享（1200×630，带品牌名与标语） |

**两条不能改的决策**：
1. 小尺寸（≤48px）用**深墨蓝底 + 核心区（去掉细轨道）**——透明或浅底缩到 16px 会糊成一团。
2. 大尺寸（≥180px）用**暖白底 + 完整图形**——保留设计细节。

---

## 本地开发

```bash
cd site
npm install
npm run dev       # http://localhost:4321/Origin-Program
npm run build     # → site/dist/
npm run preview
```

要求 Node ≥ 18。

---

## 部署

推送到 `main` 会自动触发 GitHub Actions，构建产物推到 **`gh-pages`** 分支。

> **首次部署需要一次性操作**（需仓库 admin 权限）：
> 打开 **Settings → Pages**，**Source** 选 **`Deploy from a branch`**，Branch 选 **`gh-pages`** / **`/ (root)`**，Save。
>
> 站点地址：`https://fafu-origin-program.github.io/Origin-Program/`

`site/astro.config.mjs` 里 `site` 与 `base` 已按此地址配好；换仓库名需同步修改。

---

## 内容怎么改

**所有文案都在两个 JSON 里**，改内容不用碰 `.astro`：

| 文件 | 内容 |
|---|---|
| `site/src/data/research.json` | 7 个科研专题：背景 / 张力 / 5 条挑战 / 分层文献 / 工具数据集 / 10 周路径 / 复现目标 / 改进切口 / 坑 / 结语 |
| `site/src/data/career.json` | 6 个就业方向：日常 / 真实 JD / 技术栈 / 建议读的资料 / 三阶段 / 最小可投递作品 / 自行探索 |
| `site/src/data/foundation.json` | 入门期：必做三项 / 环境工具 / 建议阅读 / 节奏与检查点 / 八个动作 |
| `site/src/data/rules.json` | 规则：周志与达标 / 清退与重新加入 / 阶段答辩 / 转方向 / AI 边界 |
| `site/src/data/courses.json` | 课程导航：28 门课 + 4 种观看方式 + 6 条使用规则 |
| `site/src/data.ts` | 导航、五阶段、卡片摘要、周志截止、`url()` 辅助函数 |

字段说明见 `site/README.md`。

---

## 科研专题（7 个）

| | 专题 | 类 | 算力 |
|---|---|---|---|
| O1 | LLM 辅助漏洞发现与自动修复 | AI4Sec | API |
| O2 | 智能模糊测试与测试用例生成 | AI4Sec | 本地 CPU |
| O3 | 二进制代码相似性与机器学习 | AI4Sec | Colab / Kaggle |
| O4 | 恶意代码检测的机器学习化与对抗 | AI4Sec | 零 |
| O5 | LLM / Agent 应用安全 | sec4AI | 零 |
| O6 | 模型与数据安全 | sec4AI | Colab / Kaggle |
| O7 | AI 供应链与模型制品安全 | sec4AI | 零 |

## 就业方向（6 个）· 四城市

| | 方向 | 本科可入门 | 最小可投递作品 |
|---|---|---|---|
| A | 攻防 / 渗透测试 | ★★★★★ | 1 份完整测试报告 + 1 个自写工具 |
| B | 安全研究 / 二进制 | ★★★ | 1 份独立 CVE 分析 + pwn.college 进度 |
| C | 安全运营 / 应急响应 | ★★★★★ | 1 套检测规则 + 1 份事件报告 |
| D | 应用安全 / 安全开发 | ★★★★ | 1 条 CI 流水线 + 1 个已合并的安全修复 PR |
| E | 数据安全 / 合规 | ★★★ | 1 份自查报告 + 1 套制度文本 |
| F | 电子数据取证 / DFIR | ★★★★ | 1 份完整取证报告（含证据链） |

---

## 文档

| 文件 | 内容 |
|---|---|
| `site/docs/总体方案_v0.5.md` | 30 周培养体系、纳新与清退、管理规则、组会门票制、赛事日历、二线就业地图 |
| `site/docs/专题导论集_v1.0.md` | 7 个科研专题的完整导论（约 9.5 万字符） |

---

## 我们怎么教

**以引导为主。** 我们给清单、给方向、给检查点；具体走法由你探索。

- 入门期是唯一一段「有人告诉你该做什么」的时期，之后你自己选方向、自己找路。
- 每个方向都给了资料清单——不必全读。
- 每个方向都留了「自己探索」的开放题，没有标准答案。
- **周志每周六 20:00 前交**，五行就够。

## 三条一票否决

任何技术能力都不能越过：

1. **未授权测试** —— 只对明确书面授权的目标做测试，口头不算
2. **留存或外传真实数据** —— 验证到"能证明存在"为止
3. **公开未披露漏洞** —— 私下报告，不公开、不售卖、不在群里说

---

## 许可

文档与站点内容：CC BY 4.0 · 站点代码：MIT · 品牌图形：保留所有权利（© 原点计划）

---

**每一个探索者，都有自己的原点。**
