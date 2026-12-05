// 站点级数据：导航、专题索引、城市、阶段
// 注意：href 只写逻辑路径（以 / 开头），渲染时由 url() 自动加 base 前缀。

export const site = {
  name: '原点计划',
  nameEn: 'ORIGIN PROGRAM',
  tagline: '从零出发，向未知探索。',
  taglineEn: 'From Zero to Beyond.',
  org: '网络安全协会',
  desc: '面向全校开放、不面试、以 30 周为一轮的计算机安全自学共同体。',
  github: 'https://github.com/FAFU-Origin-Program',
};

/** 把逻辑路径转成带 base 前缀的实际路径 */
export const url = (path = '/') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const p = path.startsWith('/') ? path : `/${path}`;
  if (p === '/') return base || '/';
  return `${base}${p}`;
};

export const nav = [
  { label: '首页', href: '/', key: '/' },
  { label: '科研', href: '/research/', key: '/research' },
  { label: '就业', href: '/career/', key: '/career' },
  { label: '培养体系', href: '/program/', key: '/program' },
  { label: '加入', href: '/join/', key: '/join' },
];

// 30 周六个阶段
export const phases = [
  { id: 'P0', name: '入门期', weeks: 'W1–W4', len: 4, task: '环境、Git、跑通第一个程序、安全边界', out: '环境记录 + 第一个仓库 + 边界清单' },
  { id: 'P1', name: '固本期', weeks: 'W5–W14', len: 10, task: '系统（OS/网络）+ 编程 + 工具链', out: '一个小工具 + R1 汇报' },
  { id: 'P2', name: '分流期', weeks: 'W15–W16', len: 2, task: '选路径（科研 / 就业）+ 选方向 + 立项', out: '方向选择表 + 立项书' },
  { id: 'P3', name: '专项期', weeks: 'W17–W26', len: 10, task: '科研：读→复现→改进；就业：技能→工具→作品', out: '复现报告 / 可运行工具' },
  { id: 'P4', name: '实践期', weeks: 'W27–W30', len: 4, task: '收尾、成文、汇报、对外', out: '结项报告 + 作品集页 + R3 汇报' },
];

// ===== 科研专题（7 个）=====
export const research = [
  {
    slug: 'o1-llm-vuln',
    id: 'O1',
    title: 'LLM 辅助漏洞发现与自动修复',
    kind: 'AI4Sec',
    difficulty: 4,
    compute: 'API（需算成本）',
    computeLevel: 'mid',
    start: true,
    oneLine: '让模型去找漏洞、写补丁，并量化它到底靠不靠谱。',
  },
  {
    slug: 'o2-fuzzing',
    id: 'O2',
    title: '智能模糊测试与测试用例生成',
    kind: 'AI4Sec',
    difficulty: 4,
    compute: '本地 CPU',
    computeLevel: 'low',
    start: true,
    oneLine: '让模型生成能打进程序深处的输入，而不是从空种子开始乱变异。',
  },
  {
    slug: 'o3-bcsd',
    id: 'O3',
    title: '二进制代码相似性与机器学习',
    kind: 'AI4Sec',
    difficulty: 3,
    compute: 'Colab / Kaggle',
    computeLevel: 'mid',
    start: false,
    oneLine: '判断两段机器码是不是同一个东西，并量化换编译器后还剩多少能力。',
  },
  {
    slug: 'o4-malware',
    id: 'O4',
    title: '恶意代码检测的机器学习化与对抗',
    kind: 'AI4Sec',
    difficulty: 5,
    compute: '零（CPU）',
    computeLevel: 'zero',
    start: true,
    oneLine: '从「准确率 99%」走到「对手知道你在检测时还剩多少」。',
  },
  {
    slug: 'o5-agent-security',
    id: 'O5',
    title: 'LLM / Agent 应用安全',
    kind: 'sec4AI',
    difficulty: 5,
    compute: '零（API 或本地小模型）',
    computeLevel: 'zero',
    start: true,
    oneLine: '提示注入、工具滥用、记忆污染——当模型变成系统之后，攻击面也变了。',
  },
  {
    slug: 'o6-model-security',
    id: 'O6',
    title: '模型与数据安全',
    kind: 'sec4AI',
    difficulty: 3,
    compute: 'Colab / Kaggle',
    computeLevel: 'mid',
    start: false,
    oneLine: '对抗样本、梯度泄露、后门——为什么 90% 的「鲁棒防御」其实是无效的。',
  },
  {
    slug: 'o7-ai-supply-chain',
    id: 'O7',
    title: 'AI 供应链与模型制品安全',
    kind: 'sec4AI',
    difficulty: 4,
    compute: '零',
    computeLevel: 'zero',
    start: true,
    oneLine: '你下载的模型，怎么证明它没被动过？',
  },
];

// ===== 就业方向（6 个）=====
export const career = [
  {
    slug: 'a-pentest',
    id: 'A',
    title: '攻防 / 渗透测试',
    level: 5,
    oneLine: '授权范围内发现并验证问题，并写出一份别人能照着修的报告。',
    portfolio: '1 份完整测试报告 + 1 个自写工具 + 等保整改样例',
    note: '二线城市的安全服务公司是最现实的第一站，报告占工作量 40%。',
    cities: { 南京: 4, 杭州: 5, 福州: 3, 厦门: 3 },
  },
  {
    slug: 'b-research',
    id: 'B',
    title: '安全研究 / 二进制',
    level: 3,
    oneLine: '漏洞挖掘与分析、EXP 编写、样本分析。门槛最高，但差异化最强。',
    portfolio: '1 份独立 CVE 分析 + pwn.college 进度 + 赛事成绩',
    note: '不要当就业主路径。二线厂几乎不设纯研究岗，把 B 当「差异化能力」。',
    cities: { 南京: 4, 杭州: 4, 福州: 2, 厦门: 3 },
  },
  {
    slug: 'c-soc',
    id: 'C',
    title: '安全运营 / 应急响应',
    level: 5,
    oneLine: '从「看告警」升级到「写检测规则」，这是天花板的分界线。',
    portfolio: '1 套检测规则 + 1 份事件报告（时间线+根因+处置）',
    note: 'HC 最多、最容易拿到第一份实习。南京、福州、厦门的政企与国企需求最大。',
    cities: { 南京: 5, 杭州: 4, 福州: 4, 厦门: 4 },
  },
  {
    slug: 'd-appsec',
    id: 'D',
    title: '应用安全 / 安全开发',
    level: 4,
    oneLine: '能发现漏洞，也能写出修复代码，还能把它接进 CI。',
    portfolio: '1 条 CI 安全流水线 + 1 个已合并的安全修复 PR',
    note: '需求增长最快、最不卷、不要求会打 CTF。杭州的最优选择。',
    cities: { 南京: 4, 杭州: 5, 福州: 3, 厦门: 2 },
  },
  {
    slug: 'e-grc',
    id: 'E',
    title: '数据安全 / 合规',
    level: 3,
    oneLine: '把条款翻译成可执行的工程动作，而不是背下来。',
    portfolio: '1 份自查报告 + 1 套制度文本',
    note: '被严重低估。稳定、加班少、天花板明确。南京的国企与院所需要量最大。',
    cities: { 南京: 5, 杭州: 4, 福州: 4, 厦门: 4 },
  },
  {
    slug: 'f-forensics',
    id: 'F',
    title: '电子数据取证 / DFIR',
    level: 4,
    oneLine: '从设备里取出证据，并让它在法庭上站得住。',
    portfolio: '1 份完整取证报告（含证据链记录）',
    note: '厦门是全国取证最集中的地方（美亚柏科总部），而几乎没有学校在教——竞争极小。',
    cities: { 南京: 3, 杭州: 2, 福州: 2, 厦门: 5 },
  },
];

export const cityNames = ['南京', '杭州', '福州', '厦门'];
