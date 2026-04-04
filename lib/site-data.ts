import type {
  ArticlePreview,
  Capability,
  NavItem,
  Principle,
  ProjectCard,
  SeoConfig,
  SiteProfile,
} from "@/lib/types";

export const seo: SeoConfig = {
  siteName: "你的名字作品站",
  homeTitle: "你的名字｜中文求职个人网站",
  homeDescription:
    "一个面向产品经理求职展示的中文个人网站，重点呈现问题定义、策略判断、项目推进与协作能力。",
  blogTitle: "博客｜你的名字作品站",
  blogDescription: "关于产品分析、项目复盘与策略思考的中文博客占位页。",
};

export const navItems: NavItem[] = [
  { label: "首页", href: "/#top" },
  { label: "作品", href: "/#projects" },
  { label: "能力", href: "/#capabilities" },
  { label: "博客", href: "/blog" },
  { label: "联系我", href: "/#contact" },
];

export const profile: SiteProfile = {
  name: "你的名字",
  role: "产品经理求职中",
  tagline: "把模糊需求转成清晰路径，把跨团队目标推进到可落地结果。",
  introduction:
    "这是一个面向产品经理求职场景的中文个人网站占位版本。你可以逐步替换成自己的项目案例、业务判断、协作方式和结果复盘，让招聘方在短时间内看清你的问题意识、推进能力和业务视角。",
  availability: "当前状态：开放新的全职机会与项目合作",
  location: "坐标：可远程 / 可到岗",
  heroBadge: "产品项目与复盘持续更新中",
  avatarSrc: "/avatar-placeholder.svg",
  avatarAlt: "个人动漫头像占位图",
  resumeLink: "/#resume",
  contacts: [
    {
      label: "邮箱",
      href: "mailto:hello@example.com",
      note: "hello@example.com",
    },
    {
      label: "GitHub",
      href: "https://github.com/yourname",
      note: "查看代码与实验项目",
    },
    {
      label: "作品集文件",
      href: "/#resume",
      note: "后续替换为你的在线简历或作品集文件",
    },
  ],
};

export const projects: ProjectCard[] = [
  {
    title: "求职服务产品转化漏斗优化",
    summary: "围绕注册、首个关键动作和留存节点，重构新用户从进入到完成目标的核心路径。",
    challenge:
      "用户进入产品后缺少明确引导，关键步骤完成率低，团队对问题归因也没有统一结论。",
    approach:
      "拆解漏斗数据与用户反馈，重新定义首屏信息、任务顺序和反馈机制，并与设计和研发一起缩短关键路径。",
    result:
      "第一版重点体现你如何从目标、数据和协作三个维度推进优化，而不是只展示页面改版结果。",
    tags: ["增长转化", "流程优化", "跨团队推进"],
    link: "#contact",
  },
  {
    title: "企业后台任务协同流程重构",
    summary: "把原本分散的审批、提醒和处理动作整合成更清晰的任务闭环，降低团队沟通成本。",
    challenge:
      "多个角色在同一系统内处理同一业务，但信息入口不统一，导致重复沟通、处理延迟和责任不清。",
    approach:
      "先梳理角色分工与高频场景，再用任务优先级和状态流转重构页面结构，明确每一步的输入与输出。",
    result:
      "这个案例更适合展示你如何协调业务、设计与研发，把复杂流程压缩成更可执行的产品方案。",
    tags: ["后台产品", "流程梳理", "协作机制"],
    link: "#contact",
  },
  {
    title: "从 0 到 1 搭建个人品牌站",
    summary: "把个人介绍、项目案例、博客预留和联系入口整理成一个可持续维护的求职表达系统。",
    challenge:
      "许多求职作品页只有结果截图，没有目标、约束、判断过程与推进方式，信息价值不完整。",
    approach:
      "按招聘方浏览习惯重组信息顺序，用更直接的结构突出定位、项目判断、协作能力和后续输出能力。",
    result:
      "它本身也可以当成一个产品案例，说明你如何定义目标、组织内容并把方案推进成可上线结果。",
    tags: ["内容策略", "信息结构", "个人品牌"],
    link: "/blog",
  },
  {
    title: "会员增长策略实验设计",
    summary: "围绕不同用户阶段设计分层触达和权益引导，验证哪些动作更能带动转化与活跃。",
    challenge:
      "团队希望提升会员转化，但现有方案更多是在加入口和加权益，缺少对不同用户阶段的具体判断。",
    approach:
      "先按用户行为与场景拆分策略，再设计轻量实验和对照方案，让每一轮验证都能回答更具体的问题。",
    result:
      "这个案例适合展示你如何在信息不完整时先搭验证框架，再逐步缩小决策范围。",
    tags: ["会员增长", "实验设计", "验证框架"],
    link: "#contact",
  },
  {
    title: "内容发布工作台效率优化",
    summary: "针对内容团队高频操作场景，重组发布前检查、协作修改和状态流转的关键路径。",
    challenge:
      "内容运营在一个流程里要切多个页面确认状态，反馈链路长，容易出现重复沟通和发布时间延误。",
    approach:
      "从任务链出发重组页面结构，把校验信息、协作入口和状态变化集中到同一工作面板里。",
    result:
      "适合用来体现你如何理解具体岗位的工作流，并把复杂流程拆成更高效的产品方案。",
    tags: ["效率提升", "工作台", "内容产品"],
    link: "#contact",
  },
];

export const capabilities: Capability[] = [
  {
    title: "问题定义与优先级判断",
    description: "先澄清目标、角色和约束，再判断什么值得先做，避免团队被表面需求牵着走。",
  },
  {
    title: "方案拆解与路径设计",
    description: "把复杂流程拆成清晰步骤，明确关键节点、指标变化和执行条件，让方案更容易落地。",
  },
  {
    title: "跨职能协作推进",
    description: "能把业务、设计、研发和运营拉到同一个目标上，推动项目持续往前，而不是停在讨论里。",
  },
  {
    title: "数据与复盘意识",
    description: "关注结果如何被验证，也关注每轮迭代留下了什么经验，方便后续继续优化。",
  },
];

export const principles: Principle[] = [
  {
    title: "先把目标对齐",
    text: "我会先确认业务目标、用户问题和团队边界，再决定方案长什么样。",
    tone: "accent",
  },
  {
    title: "把推进变成共识",
    text: "比起单点输出，我更重视如何让不同角色理解方案、接受取舍并一起推进。",
    tone: "secondary",
  },
  {
    title: "结果要能被复盘",
    text: "我希望每个项目都能留下判断依据、执行过程和结果反馈，而不只是上线本身。",
    tone: "muted",
  },
];

export const blogPreviews: ArticlePreview[] = [
  {
    title: "功能很多不等于路径清晰：一次转化流程优化的复盘",
    excerpt:
      "从目标定义、漏斗观察和关键节点重排出发，梳理我如何判断该改什么、先改什么。",
    category: "产品复盘",
    date: "2026-04-04",
    slug: "usable-page-breakdown",
  },
  {
    title: "为什么产品方案总推进不动：我总结的三个常见断点",
    excerpt:
      "有时候不是方案不好，而是目标没对齐、责任没拆清、节奏没推进到位。",
    category: "协作思考",
    date: "2026-04-01",
    slug: "portfolio-evidence-design",
  },
  {
    title: "做产品不是堆需求，而是不断做取舍",
    excerpt:
      "记录我在资源有限、信息不全的情况下，如何用优先级和验证方式让项目继续往前走。",
    category: "产品观点",
    date: "2026-03-28",
    slug: "loud-interface-opinion",
  },
];

export const capabilityStats = [
  { label: "目标拆解", value: "业务目标先清楚" },
  { label: "项目推进", value: "让团队一起往前走" },
  { label: "结果复盘", value: "用反馈继续迭代" },
];
