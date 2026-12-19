# Sierra 产品架构图 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 生成交互式 Sierra 产品架构总览 HTML，覆盖战略层、产品模块层、数据流向和使用者视角。

**Architecture:** 单文件静态 HTML，内嵌 CSS、JavaScript 和模块数据，不依赖外部库。页面通过模块卡片、详情侧栏、视图切换和悬停高亮，实现总览、分层、数据流和角色四种视角。

**Tech Stack:** HTML5、CSS3、原生 JavaScript、BeautifulSoup 静态校验。

---

### Task 1: 创建页面骨架与模块数据模型

**Files:**
- Create: `sierra-research/08_产品架构图/sierra-product-architecture.html`

- [ ] **Step 1: 创建 HTML 骨架**

创建 `sierra-research/08_产品架构图/sierra-product-architecture.html`，写入以下基础结构：

```html
<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Sierra 产品架构图</title>
  <style></style>
</head>
<body>
  <header class="page-header">
    <h1>Sierra 产品架构图</h1>
    <p class="subtitle">企业级 CX Agent 平台的全景视图</p>
  </header>

  <nav class="view-nav" aria-label="视图切换">
    <button class="view-button active" data-view="overview">总览</button>
    <button class="view-button" data-view="layers">分层</button>
    <button class="view-button" data-view="flow">数据流</button>
    <button class="view-button" data-view="roles">角色</button>
  </nav>

  <main class="architecture-shell">
    <section id="overview" class="view active">
      <!-- 模块卡片由 JavaScript 渲染 -->
    </section>
    <section id="layers" class="view">分层内容</section>
    <section id="flow" class="view">数据流内容</section>
    <section id="roles" class="view">角色内容</section>
  </main>

  <aside class="detail-panel" aria-live="polite">
    <p class="detail-empty">点击任意模块查看详情</p>
  </aside>

  <script>
    const MODULES = [];
  </script>
</body>
</html>
```

- [ ] **Step 2: 写入 14 个核心模块数据**

在 `<script>` 中定义 `MODULES` 数组，每个对象包含以下字段：

```js
const MODULES = [
  {
    id: 'agent-os',
    name: 'Agent OS',
    category: 'platform',
    purpose: 'Agent 平台运行底座，负责编排、部署、治理和运行。',
    users: ['平台工程师', '研发工程师', '企业架构师'],
    inputs: ['Journeys', 'Tools', 'Knowledge', 'Simulations'],
    outputs: ['生产级 Agent 运行时'],
    upstream: ['Agent SDK', 'Agent Studio', 'Unity'],
    downstream: ['Channels', 'Tandem Voice', 'Integrations'],
    source: 'https://sierra.ai/product'
  }
];
```

必须覆盖以下 14 个模块：

1. Agent OS
2. Agent SDK
3. Agent Studio
4. Unity
5. Ghostwriter
6. Tandem Voice
7. Context Engine
8. Insights
9. Explorer
10. Persona Studio
11. Channels
12. Browser Tasks
13. Agent Data Platform
14. Release Governance

- [ ] **Step 3: 静态校验模块数据**

运行：

```bash
python3 - <<'PY'
from pathlib import Path

html = Path('sierra-research/08_产品架构图/sierra-product-architecture.html').read_text()
required = [
    'Agent OS', 'Agent SDK', 'Agent Studio', 'Unity', 'Ghostwriter',
    'Tandem Voice', 'Context Engine', 'Insights', 'Explorer',
    'Persona Studio', 'Channels', 'Browser Tasks',
    'Agent Data Platform', 'Release Governance'
]
missing = [name for name in required if name not in html]
assert not missing, f'缺失模块: {missing}'
assert html.count('source:') >= 14, '每个模块必须有 source 字段'
print('模块数据校验通过')
PY
```

预期输出：

```text
模块数据校验通过
```

---

### Task 2: 实现模块渲染与交互

**Files:**
- Modify: `sierra-research/08_产品架构图/sierra-product-architecture.html`

- [ ] **Step 1: 渲染模块卡片**

在 `<script>` 中加入：

```js
function renderModules() {
  const container = document.querySelector('#overview');
  container.innerHTML = MODULES.map(module => `
    <article
      class="module-card"
      data-module="${module.id}"
      data-category="${module.category}"
      tabindex="0"
      aria-label="${module.name}"
    >
      <h3>${module.name}</h3>
      <p>${module.purpose}</p>
      <span class="module-category">${module.category}</span>
    </article>
  `).join('');
}
```

- [ ] **Step 2: 实现详情面板**

```js
function selectModule(id) {
  const module = MODULES.find(item => item.id === id);
  if (!module) return;

  const panel = document.querySelector('.detail-panel');
  panel.innerHTML = `
    <h2>${module.name}</h2>
    <p><strong>定位：</strong>${module.purpose}</p>
    <p><strong>使用者：</strong>${module.users.join('、')}</p>
    <p><strong>输入：</strong>${module.inputs.join('、')}</p>
    <p><strong>输出：</strong>${module.outputs.join('、')}</p>
    <p><strong>上游：</strong>${module.upstream.join('、')}</p>
    <p><strong>下游：</strong>${module.downstream.join('、')}</p>
    <a href="${module.source}" target="_blank" rel="noopener">官方来源</a>
  `;
  panel.dataset.activeModule = id;
}
```

- [ ] **Step 3: 绑定点击和键盘事件**

```js
document.addEventListener('click', event => {
  const card = event.target.closest('.module-card');
  if (!card) return;
  selectModule(card.dataset.module);
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Enter') return;
  const card = event.target.closest('.module-card');
  if (!card) return;
  selectModule(card.dataset.module);
});
```

- [ ] **Step 4: 实现视图切换**

```js
function switchView(viewName) {
  document.querySelectorAll('.view-button').forEach(button => {
    button.classList.toggle('active', button.dataset.view === viewName);
  });
  document.querySelectorAll('.view').forEach(section => {
    section.classList.toggle('active', section.id === viewName);
  });
}

document.querySelectorAll('.view-button').forEach(button => {
  button.addEventListener('click', () => switchView(button.dataset.view));
});
```

- [ ] **Step 5: 校验交互代码存在**

运行：

```bash
python3 - <<'PY'
from pathlib import Path

html = Path('sierra-research/08_产品架构图/sierra-product-architecture.html').read_text()
for token in ['function renderModules()', 'function selectModule(', 'function switchView(', 'addEventListener', 'data-module']:
    assert token in html, f'缺少: {token}'
print('交互代码校验通过')
PY
```

预期输出：

```text
交互代码校验通过
```

---

### Task 3: 增加分层布局、数据流和角色视图

**Files:**
- Modify: `sierra-research/08_产品架构图/sierra-product-architecture.html`

- [ ] **Step 1: 添加分层结构**

在 `#layers` 中加入：

```html
<div class="layer-grid">
  <section class="layer" data-layer="strategy">
    <h2>战略层</h2>
    <p>企业级 CX Agent 平台、一次构建多渠道部署、持续优化、按结果付费</p>
  </section>
  <section class="layer" data-layer="development">
    <h2>开发协作层</h2>
    <p>Agent SDK、Agent Studio、Unity、Ghostwriter</p>
  </section>
  <section class="layer" data-layer="runtime">
    <h2>平台运行层</h2>
    <p>Agent OS、Context Engine、Agent Data Platform</p>
  </section>
  <section class="layer" data-layer="interaction">
    <h2>客户交互层</h2>
    <p>Channels、Tandem Voice、Persona Studio</p>
  </section>
  <section class="layer" data-layer="execution">
    <h2>企业执行层</h2>
    <p>Integrations、Browser Tasks</p>
  </section>
  <section class="layer" data-layer="governance">
    <h2>治理安全层</h2>
    <p>Simulations、Release Governance、Insights、Explorer</p>
  </section>
</div>
```

- [ ] **Step 2: 添加数据流主链路**

在 `#flow` 中加入：

```html
<div class="flow-grid">
  <article class="flow-node">客户请求</article>
  <article class="flow-node">Channels</article>
  <article class="flow-node">Agent OS</article>
  <article class="flow-node">Context Engine / Tools / Knowledge</article>
  <article class="flow-node">Integrations / Browser Tasks</article>
  <article class="flow-node">业务系统执行</article>
  <article class="flow-node">客户结果</article>
</div>

<div class="flow-return">
  <span>对话数据</span>
  <span>Insights / Explorer</span>
  <span>优化建议</span>
  <span>Simulations</span>
  <span>Release Governance</span>
  <span>新版本 Agent</span>
</div>
```

- [ ] **Step 3: 添加角色视图**

在 `#roles` 中加入：

```html
<div class="role-grid">
  <article class="role-card"><h3>客户</h3><p>发起请求，获得服务与结果</p></article>
  <article class="role-card"><h3>CX / 产品</h3><p>配置旅程、知识、体验和仿真</p></article>
  <article class="role-card"><h3>工程师</h3><p>使用 SDK、Unity 和自建 harness 深度开发</p></article>
  <article class="role-card"><h3>销售 / 市场</h3><p>使用 Agent 做获客、挽留和升级</p></article>
  <article class="role-card"><h3>合规 / 安全</h3><p>审批、审计、控制风险</p></article>
  <article class="role-card"><h3>管理层</h3><p>关注价值、效率和结果</p></article>
</div>
```

- [ ] **Step 4: 添加核心样式**

在 `<style>` 中加入：

```css
:root {
  --platform: #1f4e79;
  --development: #5b5bd6;
  --interaction: #00838f;
  --data: #d97706;
  --governance: #7c3aed;
  --result: #15803d;
  --bg: #f8fafc;
  --text: #172033;
}

body {
  margin: 0;
  font-family: "Microsoft YaHei", "PingFang SC", sans-serif;
  background: var(--bg);
  color: var(--text);
}

.view { display: none; }
.view.active { display: block; }

.module-card,
.layer,
.flow-node,
.role-card {
  border: 1px solid #d9e2ec;
  border-radius: 10px;
  background: #fff;
  padding: 14px;
}

.module-card { cursor: pointer; }
.module-card:hover,
.module-card:focus {
  border-color: var(--development);
  box-shadow: 0 0 0 3px rgba(91, 91, 214, 0.18);
}

.detail-panel {
  position: fixed;
  right: 16px;
  top: 96px;
  width: 320px;
  max-height: 70vh;
  overflow-y: auto;
  background: #fff;
  border: 1px solid #d9e2ec;
  border-radius: 12px;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.12);
  padding: 18px;
}
```

- [ ] **Step 5: 校验四种视图和核心内容**

运行：

```bash
python3 - <<'PY'
from pathlib import Path

html = Path('sierra-research/08_产品架构图/sierra-product-architecture.html').read_text()
for section in ['id="overview"', 'id="layers"', 'id="flow"', 'id="roles"']:
    assert section in html, f'缺少视图: {section}'
for text in ['战略层', '开发协作层', '客户请求', '业务系统执行', '工程师', '管理层']:
    assert text in html, f'缺少内容: {text}'
print('视图与内容校验通过')
PY
```

预期输出：

```text
视图与内容校验通过
```

---

### Task 4: 最终校验、打开与提交

**Files:**
- Modify: `sierra-research/08_产品架构图/sierra-product-architecture.html`

- [ ] **Step 1: 全量静态校验**

运行：

```bash
python3 - <<'PY'
from pathlib import Path
from bs4 import BeautifulSoup

path = Path('sierra-research/08_产品架构图/sierra-product-architecture.html')
html = path.read_text()
soup = BeautifulSoup(html, 'html.parser')

assert soup.title and soup.title.text == 'Sierra 产品架构图'
assert len(soup.select('.view-button')) == 4
assert len(soup.select('.view')) == 4
assert len(soup.select('.detail-panel')) == 1

required = [
    'Agent OS', 'Agent SDK', 'Agent Studio', 'Unity', 'Ghostwriter',
    'Tandem Voice', 'Context Engine', 'Insights', 'Explorer',
    'Persona Studio', 'Channels', 'Browser Tasks',
    'Agent Data Platform', 'Release Governance'
]
missing = [name for name in required if name not in html]
assert not missing, f'缺失模块: {missing}'

for token in ['TBD', 'TODO', '占位', '待补充']:
    assert token not in html, f'发现占位符: {token}'

print('全量静态校验通过')
PY
```

预期输出：

```text
全量静态校验通过
```

- [ ] **Step 2: 本地打开页面**

运行：

```bash
open 'sierra-research/08_产品架构图/sierra-product-architecture.html'
```

预期结果：

- 浏览器打开页面
- 总览模式可见
- 四个视图按钮可切换
- 点击模块卡片可显示详情
- 页面无横向滚动

- [ ] **Step 3: 提交变更**

```bash
git add 'sierra-research/08_产品架构图/sierra-product-architecture.html'
git commit -m 'feat: add Sierra product architecture diagram'
```

预期结果：

```text
1 file changed
```
