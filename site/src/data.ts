// 站点级数据：导航、阶段、专题与方向的摘要
// href 只写逻辑路径，渲染时由 url() 自动加 base 前缀。

export const site = {
  name: '原点计划',
  nameEn: 'ORIGIN PROGRAM',
  tagline: '从零出发，向未知探索。',
  taglineEn: 'From Zero to Beyond.',
  org: '网络安全协会',
  desc: '面向全校开放、不面试、以 30 周为一轮的计算机安全自学共同体。',
  github: 'https://github.com/FAFU-Origin-Program',
  wiki: 'https://fafu-origin-program.github.io/Origin-wiki/',
  wikiRepo: 'https://github.com/FAFU-Origin-Program/Origin-wiki',
};

/** 把逻辑路径转成带 base 前缀的实际路径 */
export const url = (path = '/') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const p = path.startsWith('/') ? path : `/${path}`;
  if (p === '/') return base || '/';
  return `${base}${p}`;
};

// 主导航：5 个一级项，把「入门期 / 培养体系 / 规则」收进一个下拉
export const nav = [
  { label: '首页', href: '/', key: '/' },
  {
    label: '培养',
    key: 'group:培养',
    children: [
      { label: '入门期', href: '/foundation/', key: '/foundation', desc: '10 周，做什么、读什么' },
      { label: '培养体系', href: '/program/', key: '/program', desc: '四阶段、能力模型、组会' },
      { label: '规则', href: '/rules/', key: '/rules', desc: '周志、清退、答辩、转方向' },
    ],
  },
  { label: '课程', href: '/courses/', key: '/courses' },
  { label: '科研', href: '/research/', key: '/research' },
  { label: '就业', href: '/career/', key: '/career' },
  { label: '知识库', href: 'https://fafu-origin-program.github.io/Origin-wiki/', key: 'external', external: true },
];

// 页脚保留完整平铺
export const navFlat = [
  { label: '首页', href: '/' },
  { label: '入门期', href: '/foundation/' },
  { label: '培养体系', href: '/program/' },
  { label: '规则', href: '/rules/' },
  { label: '课程', href: '/courses/' },
  { label: '科研', href: '/research/' },
  { label: '就业', href: '/career/' },
  { label: '知识库', href: 'https://fafu-origin-program.github.io/Origin-wiki/', external: true },
  { label: '加入', href: '/join/' },
];

// 30 周五个阶段（入门期与固本期已合并）
export const phases = [
  { id: 'P0', name: '入门期', weeks: '10 周（最长 14 周）', len: 10, task: '环境工具 + CS50 + 提示词工程 + 小工具 + 安全边界', out: '环境记录 + 小工具 + 边界清单 + 答辩' },
  { id: 'P1', name: '分流期', weeks: '2 周', len: 2, task: '看清科研与就业两条路，选方向', out: '方向选择表（不答辩）' },
  { id: 'P2', name: '专项期', weeks: '10 周', len: 10, task: '科研：读→复现→改进；就业：技能→工具→作品', out: '复现报告 / 可运行工具' },
  { id: 'P3', name: '实践期', weeks: '4 周', len: 4, task: '收尾、成文、汇报、对外', out: '结项报告 + 作品集页 + R3 汇报' },
];

// ===== 科研专题（7 个）=====
export const research = [
  { slug: 'o1-llm-vuln', id: 'O1', title: 'LLM 辅助漏洞发现与自动修复', kind: 'AI4Sec', difficulty: 4, compute: 'API（需算成本）', computeLevel: 'mid', start: true, oneLine: '让模型去找漏洞、写补丁，并量化它到底靠不靠谱。' },
  { slug: 'o2-fuzzing', id: 'O2', title: '智能模糊测试与测试用例生成', kind: 'AI4Sec', difficulty: 4, compute: '本地 CPU', computeLevel: 'low', start: true, oneLine: '让模型生成能打进程序深处的输入，而不是从空种子开始乱变异。' },
  { slug: 'o3-bcsd', id: 'O3', title: '二进制代码相似性与机器学习', kind: 'AI4Sec', difficulty: 3, compute: 'Colab / Kaggle', computeLevel: 'mid', start: false, oneLine: '判断两段机器码是不是同一个东西，并量化换编译器后还剩多少能力。' },
  { slug: 'o4-malware', id: 'O4', title: '恶意代码检测的机器学习化与对抗', kind: 'AI4Sec', difficulty: 5, compute: '零（CPU）', computeLevel: 'zero', start: true, oneLine: '从「准确率 99%」走到「对手知道你在检测时还剩多少」。' },
  { slug: 'o5-agent-security', id: 'O5', title: 'LLM / Agent 应用安全', kind: 'sec4AI', difficulty: 5, compute: '零（API 或本地小模型）', computeLevel: 'zero', start: true, oneLine: '提示注入、工具滥用、记忆污染——当模型变成系统之后，攻击面也变了。' },
  { slug: 'o6-model-security', id: 'O6', title: '模型与数据安全', kind: 'sec4AI', difficulty: 3, compute: 'Colab / Kaggle', computeLevel: 'mid', start: false, oneLine: '对抗样本、梯度泄露、后门——为什么 90% 的「鲁棒防御」其实是无效的。' },
  { slug: 'o7-ai-supply-chain', id: 'O7', title: 'AI 供应链与模型制品安全', kind: 'sec4AI', difficulty: 4, compute: '零', computeLevel: 'zero', start: true, oneLine: '你下载的模型，怎么证明它没被动过？' },
];

// ===== 就业方向（6 个）=====
export const career = [
  { slug: 'a-pentest', id: 'A', title: '攻防 / 渗透测试', level: 5,
    oneLine: '授权范围内发现并验证问题，并写出一份别人能照着修的报告。',
    portfolio: '1 份完整测试报告 + 1 个自写工具',
    note: '安全服务公司是最现实的第一站，报告占工作量 40%。' },
  { slug: 'b-research', id: 'B', title: '安全研究 / 二进制', level: 3,
    oneLine: '漏洞挖掘与分析、EXP 编写、样本分析。门槛最高，但差异化最强。',
    portfolio: '1 份独立 CVE 分析 + pwn.college 进度',
    note: '不要当就业主路径。把 B 当「差异化能力」，先靠 A/C/D 立住。' },
  { slug: 'c-soc', id: 'C', title: '安全运营 / 应急响应', level: 5,
    oneLine: '从「看告警」升级到「写检测规则」，这是天花板的分界线。',
    portfolio: '1 套检测规则 + 1 份事件报告',
    note: 'HC 最多、最容易拿到第一份实习。政企与国企需求最大。' },
  { slug: 'd-appsec', id: 'D', title: '应用安全 / 安全开发', level: 4,
    oneLine: '能发现漏洞，也能写出修复代码，还能把它接进 CI。',
    portfolio: '1 条 CI 安全流水线 + 1 个已合并的安全修复 PR',
    note: '需求增长最快、最不卷、不要求会打 CTF。' },
  { slug: 'e-grc', id: 'E', title: '数据安全 / 合规', level: 3,
    oneLine: '把条款翻译成可执行的工程动作，而不是背下来。',
    portfolio: '1 份自查报告 + 1 套制度文本',
    note: '被严重低估。稳定、加班少、天花板明确。' },
  { slug: 'f-forensics', id: 'F', title: '电子数据取证 / DFIR', level: 4,
    oneLine: '从设备里取出证据，并让它在法庭上站得住。',
    portfolio: '1 份完整取证报告（含证据链记录）',
    note: '几乎没有学校在教，门槛是严谨，不是天赋。' },
];

// 周志截止
export const weeklyDeadline = '每周六 20:00';
