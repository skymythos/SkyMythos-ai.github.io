# SkyMythos.ai 官网

企业 AI-Native Harness 的产品官网，包含产品介绍、价格与合作、Fumadocs 产品文档和询价表单。使用 Next.js 16、React 19、Tailwind CSS 4 与自有亮暗主题。

## 本地开发

需要 Node.js 24。

```bash
npm ci
npm run dev
```

浏览器访问 `http://localhost:3000`。`npm run check` 执行 ESLint、TypeScript 和生产构建。

## 内容维护

- 首页、产品与价格：`src/components/sites/fusion/`
- 文档正文与导航：`content/docs/en/`、`content/docs/zh/`
- 品牌与字体：`public/sites/fusion/`
- 页面主题：`src/app/fusion-theme.css`
- Node 模式询价服务：`src/app/api/poc/`、`src/lib/poc-server.ts`

Harness 有 Skyloom 社区版和企业版。社区版按 SkyMythos Source-Available License 说明自部署范围。企业版提供私有化部署与定制，POC 和企业项目分别评估报价，不预设金额、免费试用、交期或服务承诺。更新版本差异时同步检查产品页、定价页与两种语言的 `/docs/licensing-and-support/#editions`。

Lyra 面向用户的教程统一维护在 `content/docs/{en,zh}/lyra/`。产品仓库的 README 和原指南入口链接到这里。发布前对照对应版本的 Release、配置和接口契约检查命令及示例。保留现有页面路径和显式章节 ID，变更入口时同步核对仓库引用。随版本固定的发布条件、数据库迁移、OpenAPI 和开发流程由 Lyra 仓库维护。

### OpenAPI 参考

`src/lib/openapi-source.ts` 使用 Fumadocs OpenAPI 从本地 YAML 生成中英文分组、单个操作和数据结构页面。分组路径来自英文标签，接口路径来自 `operationId`，语言切换保持同一路径。更新规范时同步校对 `src/lib/openapi-copy.ts` 的译文、Lyra 分组和 `src/lib/openapi-examples.ts` 的示例。示例和翻译只用于展示，不写回下载文件。静态页面不接收密钥，也不发送调试请求。

- `/docs/openapi/` 提供 Harness 工作区密钥的[原生接口参考文件](public/openapi/harness.yaml)。更新时将 Skyloom 的 `api/openapi/bundle/openapi.yaml` 中声明 `openApiKey` 的操作与控制面 `internal/transport/httpapi/openapikey/middleware.go` 的开放路由逐项核对，保留对外请求字段和主要响应字段。控制台专用操作不收录，兼容协议按适配器实现单独写在正文中。
- `/docs/lyra/openapi/` 使用[集成规范快照](public/openapi/lyra.yaml)，更新时从 Lyra 仓库的 `context-kg/technical/contracts/integration.openapi.yaml` 同步，核对发布版时留意文件路径变化。平台集成、OIDC 与网关模型接口使用不同凭据，只有前两者收录在该规范中。

## 中英文

官网及完整产品文档支持英文、简体中文。无前缀路径默认英文，中文版使用 `/zh/`，例如 `/pricing/` 与 `/zh/pricing/`。语言由 URL 决定，首次访问不会按浏览器偏好自动跳转到中文。

页头和文档导航提供语言切换，保留页面路径、询价参数与章节锚点。英中文档的对应章节使用相同显式 ID；新增章节时同步维护两份正文。两种语言各自生成搜索索引，英文 `/search-index.json`，中文 `/zh/search-index.json`。

路由位于 `src/app/(en)/` 与 `src/app/zh/`，共用组件及语言内容。两个根布局在构建时分别输出正确的 `html lang`；`src/lib/i18n.ts` 负责路径与语言替代链接。表单显示与错误跟随语言，原有询价数据合同保持兼容。

## GitHub Pages

```bash
npm run build:pages
```

静态输出位于 `out/`，独立缓存为 `.next-pages/`。推送 `main` 后，`.github/workflows/deploy.yml` 自动构建并发布到已有 GitHub Pages，域名由 `public/CNAME` 保留。

Pages 没有 Node.js 服务端：文档搜索在浏览器读取构建生成的静态索引；询价页面不发送服务器 POST，也不把未发送的资料显示为已接收。企业询价入口保留查询参数及对应文案。开发用 Linear 参考页不进入静态发布。

如需真实接收申请，应使用支持服务端的部署模式，并在服务器配置 `.env.example` 所列接收渠道。密钥不应出现在静态网页、仓库或浏览器请求中。

### Solir 下载同步

[Solir macOS 发布流程](https://github.com/skymythos/Solir/blob/main/.github/workflows/release-macos.yml) 上传成功后，向本仓库 `main` 的 `deploy.yml` 发送 `workflow_dispatch`，只传入 `solir_release_id`。官网会核实该 Release 的 Apple Silicon、Intel 安装包与 `SHA256SUMS.txt` 已就绪，再按发布时间选择最新的完整公开版本，包括预发布版。迟到的通知不会指定旧版下载链接。线上官网提交和下载清单都没变时跳过部署。

跨仓库触发需要在 [Solir 的 Actions Secrets](https://github.com/skymythos/Solir/settings/secrets/actions) 设置 `WEBSITE_DISPATCH_TOKEN`。使用仅授权 `skymythos/SkyMythos-ai.github.io` 的细粒度令牌，授予 [Actions 读写权限](https://docs.github.com/en/rest/actions/workflows#create-a-workflow-dispatch-event)。官网接收端需先合入 `main`，再使用含通知步骤的 Solir 版本发版。

官网收到通知后最多尝试 4 次，失败时保留原站点。通知失败时可单独重跑该任务。也可通过 Solir 的 [通知工作流](https://github.com/skymythos/Solir/actions/workflows/notify-website.yml) 选择 `main`，填入已有 Release 的数字 ID 补发。补发复用发布流程的通知步骤，不会重新打包或覆盖附件。

如需手动更换附件或调整预发布状态，可在官网 Actions 中运行「发布官网到 GitHub Pages」，留空 Release ID 强制刷新。

`public/solir-release.json` 为本地开发提供离线样本。Pages 工作流在构建前覆盖这份清单，无需逐版提交。运行 `node --test scripts/fusion/solir-release.test.mjs` 可离线验证版本选择和部署判断。

## Node.js 部署

```bash
npm run build
npm run start
```

Node 构建保留询价接口。完整 standalone 交付还需按照 Next.js 要求提供 `public/` 与静态资源；GitHub Pages 发布不依赖 Node 服务。

## 验证与来源

`scripts/fusion/` 提供浏览器与表单验证脚本；浏览器验证额外需要本机 Playwright 与 Chromium，可通过 `PLAYWRIGHT_MODULE`、`CHROME_PATH` 指定安装位置。证据输出在 `docs/research/fusion/` 和 `docs/design-references/fusion/`，不属于网站静态内容。

`node scripts/fusion/verify-pages.mjs` 在纯静态服务上验证两种语言、文档搜索、询价状态和布局；其他既有专项脚本保留中文路由回归。

项目最初基于 [AI Website Cloner Template](https://github.com/JCodesMore/ai-website-cloner-template) 搭建，保留其 MIT 许可证。Linear 页面与素材仅为独立开发参考；SkyMythos 主站使用自有品牌与产品内容。
