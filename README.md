# 中文个人网站模板

可配置的静态个人站，示例内容是胡国东的。骨架接近 [satnaing.dev](https://satnaing.dev/)：第一屏、正在做、三件作品、写作、关于和邮箱。它是个人站，不是产品宣传页——项目只陈列，不推销。

技术栈：[Astro](https://astro.build) 静态输出，方便放到 Vercel 或 Cloudflare Pages。

## 本地运行

需要 Node.js 22.12 或更高。

```bash
npm i
npm run dev
```

浏览器打开终端里提示的地址（一般是 `http://localhost:4321`）。

```bash
npm run build     # 产出在 dist/
npm run preview   # 预览构建结果
```

## 改成你自己的站

1. Fork 本仓库（GitHub 上名为 `My-WebSite`）。
2. 打开 **`src/config/site.ts`**，这是唯一配置入口。改：
   - `name` / `author`：你的名字
   - `signature`：首页第一屏那句（示例是「写，是为了想明白。做，是为了经得起看。」）
   - `description`、`about`、`now`：简介和正在做
   - `email`：把 `hello@example.com` 换成你的（文件里标了 TODO）
   - `url`：上线后的域名（sitemap / RSS / OG 会用到，也标了 TODO）
   - `base`：自定义域名保持 `'/'`；若部署到 `https://用户名.github.io/仓库名/`，改成 `'/仓库名'`
   - `socials`、`nav`、`works.items`：社交、导航、作品列表
3. 删掉或改写 `src/content/blog/` 里的示例 Markdown。
4. 全局搜索时不要把人名写进组件。页面都从 `site` 读。

改完配置，保存即可在 `npm run dev` 里看到。

## 新增一篇文章

在 `src/content/blog/` 新建 `.md` 文件，文件名会变成网址，例如 `hello.md` → `/writing/hello`。

```md
---
title: 标题
date: 2026-08-19
summary: 列表页和 RSS 用的一句话。
draft: false
---

正文。支持普通 Markdown。
```

`draft: true` 的文章不会出现在列表、RSS 和文章页。写完把 `draft` 去掉或设为 `false`。

## 部署

构建命令：`npm run build`  
输出目录：`dist`  
静态站点，无服务端。

**Vercel**：Import 这个 GitHub 仓库，框架选 Astro（或保持默认），构建命令和输出目录一般会自动填好。

**Cloudflare Pages**：同样接 Git 仓库，构建命令 `npm run build`，输出目录 `dist`。Node 版本选 22。

上线后记得把 `src/config/site.ts` 里的 `url` 换成真实域名，必要时可用环境变量 `PUBLIC_SITE_URL` 覆盖。

## 主题与彩蛋

- 默认浅色。右上角台灯按钮切换暗色，选择记在 `localStorage` 的 `theme` 里，刷新还在。
- **终端小彩蛋**：连点左上角名字五下，或连点首页签名三下，或输入 Konami 码（↑↑↓↓←→←→BA）。Esc 或点遮罩关闭。
- 系统开启「减少动态效果」时，主题过渡和按钮动画会关掉。

## 目录

```
src/config/site.ts      名字、签名、作品、导航……
src/content/blog/       文章 Markdown
src/pages/              首页、写作列表、文章页、RSS
src/components/         顶栏、页脚、彩蛋
src/layouts/Base.astro  文档壳、字体、主题防闪
```
