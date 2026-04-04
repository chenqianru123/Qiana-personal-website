# 中文求职个人网站模板

这是一个基于 `Next.js + Tailwind CSS` 的中文个人网站模板，风格偏 Neo-brutalism，适合用来做求职作品站或个人品牌主页。

## 已经包含的内容

- 首页单页结构
- 博客列表占位页
- 中文默认文案
- 可集中修改的内容配置
- 粗黑边框、硬阴影、贴纸式排版与机械交互

## 你最需要改的地方

主要内容都集中在这个文件里：

- `/Users/chenqianru/Documents/codex/lib/site-data.ts`

你后续只需要替换：

- 姓名
- 求职方向
- 自我介绍
- 项目内容
- 联系方式
- 博客占位文章

## 本地运行

先安装 Node.js，再在项目目录执行：

```bash
npm install
npm run dev
```

默认会使用更稳定的 `Turbopack` 开发模式启动本地预览。

浏览器打开：

```text
http://localhost:3000
```

## 打包检查

```bash
npm run build
```

## 建议的部署方式

最适合新手的是 Vercel：

1. 把项目上传到 GitHub
2. 注册并登录 Vercel
3. 选择“Import Project”
4. 选择这个仓库
5. 直接点击部署

默认情况下，Next.js 项目通常不需要额外改部署配置。

## 目录说明

- `app/page.tsx`：首页
- `app/blog/page.tsx`：博客列表页
- `app/globals.css`：全局样式与设计 token
- `components/`：可复用组件
- `lib/site-data.ts`：站点内容配置
- `lib/types.ts`：内容数据类型

## 当前说明

这份模板已经完成中文化与页面结构实现，但当前运行环境没有安装 Node.js / npm，所以还没有在本机完成实际构建验证。安装 Node.js 后，建议先执行一次：

```bash
npm install
npm run build
```
