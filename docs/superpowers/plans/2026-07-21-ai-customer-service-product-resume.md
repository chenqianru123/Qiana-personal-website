# 客服 AI 产品负责人简历 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 基于旧简历、七陌工作梳理和大模型机器人方案，制作一份两页中文简历母版，并交付经过逐页检查的 DOCX 与 PDF。

**Architecture:** 先建立事实清单和纯文本母版，再由独立构建脚本生成单栏 A4 DOCX；随后转换为 PDF、逐页渲染为图片并进行视觉和文本双重校验。个人联系方式只进入本机输出文件，不进入 Git 历史。

**Tech Stack:** Markdown、Python 3、python-docx、LibreOffice/文档渲染工具、Poppler、DOCX XML 检查

---

## File Map

- Read: `/Users/chenqianru/Downloads/陈倩茹 - 产品经理.docx` — 联系方式、教育背景和早期工作经历的事实来源。
- Read: `/Users/chenqianru/Downloads/七陌工作梳理 - 飞书云文档.pdf` — 七陌职责、项目、时间线和量化成果的事实来源。
- Read: `/Users/chenqianru/Downloads/大模型机器人相关材料/大模型机器人产品解决方案V1.4.pptx` — 客服 AI 产品矩阵、功能闭环和场景设计的补充来源。
- Read: `docs/superpowers/specs/2026-07-21-ai-customer-service-product-resume-design.md` — 已确认的定位、内容结构和版式规范。
- Create: `/private/tmp/codex-resume-production/source-facts.txt` — 不进入版本库的事实核对清单。
- Create: `outputs/resume/陈倩茹-客服AI产品负责人-简历母版.md` — 可按 JD 调整的纯文本母版，包含个人信息，不提交 Git。
- Create: `/private/tmp/codex-resume-production/build_resume.py` — DOCX 构建脚本，不进入版本库。
- Create: `outputs/resume/陈倩茹-客服AI产品负责人-简历.docx` — 可编辑投递版，不提交 Git。
- Create: `outputs/resume/陈倩茹-客服AI产品负责人-简历.pdf` — PDF 投递版，不提交 Git。
- Create: `/private/tmp/codex-resume-production/rendered/` — 最终逐页检查图片，不进入版本库。

### Task 1: 建立可追溯的事实清单

**Files:**
- Read: `/Users/chenqianru/Downloads/陈倩茹 - 产品经理.docx`
- Read: `/Users/chenqianru/Downloads/七陌工作梳理 - 飞书云文档.pdf`
- Read: `/Users/chenqianru/Downloads/大模型机器人相关材料/大模型机器人产品解决方案V1.4.pptx`
- Read: `docs/superpowers/specs/2026-07-21-ai-customer-service-product-resume-design.md`
- Create: `/private/tmp/codex-resume-production/source-facts.txt`

- [ ] **Step 1: 加载文档、PDF 和演示文稿处理规范**

完整读取 `documents:documents` 与 `pdf:pdf` 的 `SKILL.md`，沿用已经读取的演示文稿规范；加载工作区自带的文档依赖。

Expected: 获得 DOCX 读取/生成、PDF 渲染和中文字体检查的标准流程。

- [ ] **Step 2: 验证三个源文件均可读取**

Run:

```bash
test -r '/Users/chenqianru/Downloads/陈倩茹 - 产品经理.docx'
test -r '/Users/chenqianru/Downloads/七陌工作梳理 - 飞书云文档.pdf'
test -r '/Users/chenqianru/Downloads/大模型机器人相关材料/大模型机器人产品解决方案V1.4.pptx'
```

Expected: 三条命令均返回退出码 0。

- [ ] **Step 3: 从旧简历提取基础信息**

按文档规范读取旧简历，记录姓名、电话、邮箱、所在城市、教育背景、早期公司名称、职位和时间。只保留源文件中明确存在的字段，不推断年龄、婚育、薪资或政治面貌。

Expected: `source-facts.txt` 中形成“基础信息”“早期经历”“教育背景”三组字段，每个字段可追溯到旧简历。

- [ ] **Step 4: 汇总七陌事实与 AI 产品事实**

写入以下已确认事实：

```text
公司：北京容联七陌科技有限公司
时间：2023.09-至今
职位：产品经理 -> 产品组长 / AI 产品负责人
团队：最多同时管理 7 人，含 2 名客服 AI 产品经理、2 名云客服产品经理、3 名实习生
带教：累计管理和培养 8 名实习生
结果：年节省服务器成本 50 万元以上
结果：大模型文本机器人准确率 94%，原方案 76%
结果：一个月内完成作业帮在线客服升级
结果：WhatsApp MVP 推动 VIPKID 签约并交付一期
结果：将原预计不少于 100 人日的集成方案改为 iframe + SSO 一期验证
AI 闭环：知识接入 -> 意图/多轮理解 -> Ask Human/转人工 -> 标签/工单/小结 -> 反馈学习
```

Expected: 未将 PPT 中未确认归属于个人的 21%、32.91%、40%、46%、92.02%、95% 或 97% 写入个人业绩。

- [ ] **Step 5: 检查事实清单中的禁用值**

Run:

```bash
rg -n '21%|32\.91%|40%|46%|92\.02%|95%|97%' /private/tmp/codex-resume-production/source-facts.txt
```

Expected: 无匹配结果。

### Task 2: 完成两页简历文案母版

**Files:**
- Create: `outputs/resume/陈倩茹-客服AI产品负责人-简历母版.md`
- Read: `/private/tmp/codex-resume-production/source-facts.txt`

- [ ] **Step 1: 创建输出目录和文案母版**

Run:

```bash
mkdir -p /Users/chenqianru/Documents/codex/outputs/resume
```

母版固定使用以下顺序：

```text
陈倩茹
客服 AI 产品负责人｜资深 AI 产品经理
联系方式
职业摘要
核心能力
工作经历
  北京容联七陌科技有限公司
重点项目
  云客服产品线升级与系统治理
  大模型客服机器人与 Agent
  AIcall 与 WhatsApp 全渠道客服
早期工作经历
教育背景
```

Expected: 所有章节均存在，标题顺序与设计说明一致。

- [ ] **Step 2: 撰写职业摘要和核心能力**

职业摘要控制为 3 至 4 行，必须同时出现“云客服”“客服 AI”“产品负责人/产品组长”和“最多同时管理 7 人”。核心能力分为四组：云客服产品、客服 AI、产品线管理、商业交付与系统治理。

Expected: 招聘者无需阅读项目详情即可识别“懂客服底座、懂 AI 落地、能带团队”三个标签。

- [ ] **Step 3: 撰写七陌工作经历**

使用 6 条高密度经历，按以下次序组织：

```text
1. 产品线范围与晋升：云客服、AI、计费；产品经理到产品组长/AI 产品负责人
2. 云客服产品：在线、工单、呼叫中心、渠道、坐席账户、计费、BI
3. 客服 AI：文本机器人、Agent、AIcall 及人机协同闭环
4. 团队管理：最多同时 7 人，4 名产品经理和 3 名实习生，累计带教 8 名实习生
5. 客户交付：作业帮、VIPKID、跨部门协作与分阶段验证
6. 系统治理：v7 迁移下线、年节省 50 万元以上、UI 重构与灰度发布
```

每条均以“负责、主导、统筹、推动、设计、交付”之一开头，至少包含一个责任范围、关键动作或结果。

Expected: 工作经历体现负责人视角，不写成需求功能清单。

- [ ] **Step 4: 撰写三个重点项目**

每个项目使用“背景/问题—本人负责—关键决策—结果”的结构：

```text
云客服产品线升级与系统治理：作业帮升级、UI 重构、灰度发布、旧系统迁移、计费和 BI
大模型客服机器人与 Agent：知识接入、意图与多轮理解、Ask Human、服务后处理、反馈学习、94% 准确率
AIcall 与 WhatsApp 全渠道客服：语音链路判断、海外渠道接入、MVP、VIPKID 一期交付
```

Expected: AI 项目体现产品闭环和关键取舍；云客服项目体现完整业务链路；全渠道项目体现商业交付。

- [ ] **Step 5: 压缩早期经历并保留教育信息**

从旧简历原文中提取早期经历，每家公司保留 1 至 2 条最能证明产品基本功、复杂项目推进或 B 端经验的内容；职位、公司、时间和教育信息保持原文事实。

Expected: 早期经历与教育背景合计不超过第 2 页的三分之一。

- [ ] **Step 6: 运行文案事实检查**

Run:

```bash
rg -n '94%|76%|50 万|7 人|8 名实习生|作业帮|VIPKID|100 人日' outputs/resume/陈倩茹-客服AI产品负责人-简历母版.md
rg -n 'TBD|TODO|待补充|学习能力强|抗压能力强|21%|32\.91%|40%|46%|92\.02%|95%|97%' outputs/resume/陈倩茹-客服AI产品负责人-简历母版.md
```

Expected: 第一条命令覆盖全部已确认强事实；第二条命令无匹配结果。

### Task 3: 生成两页 DOCX

**Files:**
- Read: `outputs/resume/陈倩茹-客服AI产品负责人-简历母版.md`
- Create: `/private/tmp/codex-resume-production/build_resume.py`
- Create: `outputs/resume/陈倩茹-客服AI产品负责人-简历.docx`

- [ ] **Step 1: 确认中文字体和文档运行时**

Run:

```bash
fc-match 'Noto Sans CJK SC'
fc-match 'Source Han Sans CN'
```

Expected: 至少一个命令返回可用中文字体文件；构建与渲染统一使用该字体。

- [ ] **Step 2: 实现 DOCX 构建脚本**

脚本必须设置以下版式：

```text
纸张：A4，21.0 x 29.7 cm
页边距：上 1.35 cm，下 1.25 cm，左 1.45 cm，右 1.45 cm
主字体：已验证的中文无衬线字体
姓名：22 pt，加粗
求职方向：11 pt，深青色 #0F766E
一级标题：11 pt，加粗，深青色 #0F766E，标题前后留白固定
公司/项目标题：10 pt，加粗
正文：9.3 至 9.8 pt，黑灰色 #25313C，1.05 至 1.12 倍行距
强调数字：加粗，不使用彩色底纹
结构：单栏；联系方式为普通段落；不使用图标、进度条或复杂文本框
分页：在“重点项目”前插入明确分页符，确保第一页结束于七陌工作经历
```

脚本从 Markdown 母版读取内容，按标题层级和项目符号生成段落，不把个人信息硬编码到脚本中。

Expected: 生成的 DOCX 可在 Word 中编辑，文本顺序与 Markdown 母版一致。

- [ ] **Step 3: 运行构建脚本**

Run:

```bash
/Users/chenqianru/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3 /private/tmp/codex-resume-production/build_resume.py
```

Expected: 生成 `outputs/resume/陈倩茹-客服AI产品负责人-简历.docx`，命令退出码为 0。

- [ ] **Step 4: 检查 DOCX 包结构和关键文字**

Run:

```bash
unzip -t outputs/resume/陈倩茹-客服AI产品负责人-简历.docx
unzip -p outputs/resume/陈倩茹-客服AI产品负责人-简历.docx word/document.xml | rg '北京容联七陌科技有限公司|客服 AI 产品负责人|94%|50 万'
```

Expected: DOCX 压缩包无错误，四组关键文字均能匹配。

### Task 4: 导出 PDF 并逐页视觉检查

**Files:**
- Read: `outputs/resume/陈倩茹-客服AI产品负责人-简历.docx`
- Create: `outputs/resume/陈倩茹-客服AI产品负责人-简历.pdf`
- Create: `/private/tmp/codex-resume-production/rendered/page-1.png`
- Create: `/private/tmp/codex-resume-production/rendered/page-2.png`

- [ ] **Step 1: 按 documents 技能流程渲染 DOCX**

使用技能提供的渲染工具将 DOCX 转换为 PDF 和逐页 PNG；PDF 最终复制到 `outputs/resume/陈倩茹-客服AI产品负责人-简历.pdf`。

Expected: 生成且仅生成 2 页 PDF，逐页 PNG 数量为 2。

- [ ] **Step 2: 验证页数和可提取文本**

Run:

```bash
pdfinfo outputs/resume/陈倩茹-客服AI产品负责人-简历.pdf | rg '^Pages:\s+2$'
pdftotext outputs/resume/陈倩茹-客服AI产品负责人-简历.pdf - | rg '云客服产品线升级与系统治理|大模型客服机器人与 Agent|AIcall 与 WhatsApp'
```

Expected: PDF 恰好 2 页，三个重点项目均可从 PDF 中提取。

- [ ] **Step 3: 逐页检查视觉质量**

分别以原始分辨率打开两页 PNG，检查：

```text
中文字体完整，无乱码或字符散落
姓名、标题、公司和时间层级清晰
正文没有被截断或溢出页边距
项目符号和行距一致
不存在孤立标题、单行跨页或大块空白
关键数字加粗但不过度抢眼
第一页包含完整七陌经历，第二页包含三个项目、早期经历和教育背景
```

Expected: 两页均通过全部检查项。

- [ ] **Step 4: 修正排版并重新渲染**

若第一页或第二页出现溢出，按以下顺序修正：先精简重复文案，再减小段前段后距，再将正文降至最低 9.3 pt；不得通过小于 9.3 pt 的字号强行塞入两页。每次修改后重新执行 Task 3 Step 3 和 Task 4 Steps 1-3。

Expected: 最终版本稳定为两页，无文字溢出、重叠或异常换行。

### Task 5: 最终事实、隐私和交付检查

**Files:**
- Read: `outputs/resume/陈倩茹-客服AI产品负责人-简历母版.md`
- Read: `outputs/resume/陈倩茹-客服AI产品负责人-简历.docx`
- Read: `outputs/resume/陈倩茹-客服AI产品负责人-简历.pdf`

- [ ] **Step 1: 对比三个交付物的关键事实**

Run:

```bash
pdftotext outputs/resume/陈倩茹-客服AI产品负责人-简历.pdf - | rg '2023\.09|94%|76%|50 万|7 人|8 名实习生|作业帮|VIPKID'
```

Expected: PDF 中全部匹配，且与 Markdown 母版和 DOCX 一致。

- [ ] **Step 2: 扫描占位符和未经确认数据**

Run:

```bash
pdftotext outputs/resume/陈倩茹-客服AI产品负责人-简历.pdf - | rg 'TBD|TODO|待补充|21%|32\.91%|40%|46%|92\.02%|95%|97%'
```

Expected: 无匹配结果。

- [ ] **Step 3: 确认个人简历未进入 Git 暂存区**

Run:

```bash
git status --short -- outputs/resume
git diff --cached --name-only | rg '^outputs/resume/'
```

Expected: 输出目录可显示为未跟踪文件；第二条命令无匹配，DOCX、PDF、Markdown 母版均未暂存。

- [ ] **Step 4: 交付文件**

最终回复提供三个本地可点击文件：Markdown 母版、DOCX 可编辑版、PDF 投递版；简要说明已完成两页渲染和逐页检查，并列出仍需用户人工确认的内容，仅限源文件本身存在歧义的字段。

Expected: 用户可直接打开三个文件，原始简历、PDF 和 PPT 均未被修改。
