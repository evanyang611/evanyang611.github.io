# Evan Yang 的职业作品集

首页仅展示姓名、一句职业介绍、Shanghai 和邮箱。往下依次是作品展示、关于我和联系区。线上目标为 [GitHub Pages](https://evanyang611.github.io/)。

四种语言分别使用 `/zh-Hans/`、`/zh-Hant/`、`/en/` 和 `/ja/`。中文按简繁体区分，旧版 `/zh-CN/` 和 `/zh-TW/` 链接仍可使用。根目录 `/` 优先读取旧链接的语言参数，再按上次手动选择、浏览器语言的顺序跳转，无法匹配时使用简体中文。切换语言会保留页内锚点。禁用 JavaScript 时，入口提供四种语言的直达链接。

| 主题 | 项目 |
| --- | --- |
| AI for investors | LogicDuo、逻辑龙虾 API、ForeArena、Councia |
| AI for builders | 视频制作、小红书封面、Vibe Coding、和弦识别、PPT 制作 |
| AI for ACGers | Genchi.news |

页面沿用求职版的分栏布局，以原版的大段留白分隔首屏、作品主题、个人介绍和联系区。桌面从左侧索引跳到项目，手机上索引位于项目上方。十张作品卡用标题和封面打开详情浮窗，关闭后回到原处。

## 维护

- 四语言文案位于 `src/i18n/messages/`。每个案例包含用途、复现界面文案、工程流程和一段介绍。
- 分组、项目次序和复现版本在 `src/content/projects.ts`。界面由 HTML、CSS 与 SVG 排版，品牌标识和视频样片封面分别在 `public/project-marks` 和 `public/work-samples`。所有示例按钮只操作本地展示状态。
- 页面和样式位于 `src/components/portfolio/`，系统架构图数据与交互组件位于 `src/components/portfolio/diagrams/`。除语言偏好外，个人简介和所有项目均可直接从静态 HTML 阅读。
- GitHub Pages 旧分享地址由 `scripts/legacy-entries.mjs` 在构建时生成跳转文件。旧 Agent 链接指向相应语言的项目区，原画廊入口指向首页。画廊原图保留在本地忽略目录 `aigc-inbox/`，不会随站点发布。
- 独立个人站 [evanyang.site](https://evanyang.site/) 继续承载博客和兴趣内容。

## 本地运行

使用 Node.js 24。在仓库根目录运行 `npm ci` 安装依赖，运行 `npm run dev` 后访问 `http://localhost:8071/`。本地验证命令如下。

```sh
npm run lint
npm run i18n:check
npm run test:locale
npm run build:pages
npm run check:export
npm run preview
```

启动本地预览后，可用 `npm run check:dialogs` 在后台 Chrome 验证四种语言下的独立标题与封面、详情内容、关闭和焦点恢复。测试需要 Playwright；可通过 `PORTFOLIO_PLAYWRIGHT` 指向本机已有的安装目录，`PORTFOLIO_QA_OUTPUT` 可选，用于保存验证截图。

GitHub 用户站仓库的 main 分支通过 `.github/workflows/deploy-pages.yml` 构建并发布 `out/`。
