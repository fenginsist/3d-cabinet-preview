# GitHub Pages 详解：是什么、有什么用、怎么开启

> 本文以本仓库 `fenginsist/3d-cabinet-preview` 为例说明。
>
> 📁 目录约定：站点的构建与发布目录是 `docs/`（Vite `build.outDir: 'docs'`，`emptyOutDir: true`，`npm run build` 只清空并重建 `docs/`）。`Deploy from a branch` 只支持分支根目录或 `/docs`，所以 `docs/` 就是 GitHub Pages 的官方发布目录；项目说明文档与配套截图放在 `document/`，不会被构建清空，也不随站点发布。
>
> ✅ 当前发布方式：**Deploy from a branch → `main` + `/docs`**。仓库里已不再包含 `.github/workflows/deploy-pages.yml`，下文「方式 B：GitHub Actions」仅作为知识讲解与备选方案参考；如要启用，需要先把该工作流文件加回仓库。

---

## 1. 一句话理解

**GitHub Pages 是 GitHub 免费提供的静态网站托管服务**：把 HTML / CSS / JavaScript / 图片等静态文件放在 GitHub 仓库里，GitHub 会替你构建（可选）并通过全球 CDN 发布成一个公网可访问的 HTTPS 网址，例如：

```
https://fenginsist.github.io/3d-cabinet-preview/
```

它解决的是「**把一个静态页面/前端项目分享给别人看**」这件事——不需要买服务器、不需要备案、不需要配置 Nginx、不需要管证书，推送代码即发布。

---

## 2. 它是什么：工作原理

### 2.1 核心模型

```
你的仓库（main 分支）
   │
   ├─ 方式一：从分支发布            ├─ 方式二：用 Actions 工作流发布
   │   GitHub 读取 / 或 /docs       │   Actions 构建产物 → 上传为 artifact
   │   （默认用 Jekyll 处理）        │   → deploy-pages 部署
   │                                │
   ▼                                ▼
GitHub 的 Pages CDN（Fastly）→  https://<用户名>.github.io/<仓库名>/
```

三个关键事实：

1. **纯静态托管**：只分发文件，不执行 PHP / Python / Node 等服务端代码，没有数据库，也不能在页面里安全地放密钥（源码对访问者公开）。
2. **每个仓库可以开一个站点**，每个账号还可以有一个「用户站点」。站点一旦发布，**任何拿到网址的人都能访问**（私有仓库需要付费套餐才能开 Pages，且发布的站点仍然是公开的）。
3. **发布源二选一**：`Deploy from a branch`（GitHub 从分支目录取文件）或 `GitHub Actions`（由自定义工作流产出并部署 artifact）。同一个仓库同一时间只能用一种，后者更灵活：可在发布前执行 `npm run build`。

### 2.2 站点地址规则

| 站点类型 | 仓库名要求 | 访问地址 | 说明 |
|----------|-----------|----------|------|
| 项目站点（本仓库） | 任意，如 `3d-cabinet-preview` | `https://fenginsist.github.io/3d-cabinet-preview/` | 路径带仓库名前缀，页面内资源要用相对路径（本项目 `base: './'` 已满足） |
| 用户 / 组织站点 | 必须叫 `<用户名>.github.io` | `https://fenginsist.github.io/` | 每个账号只能有一个，走根路径 |

此外还可以绑定**自定义域名**（如 `https://cabinet.example.com/`），见第 8 节。

### 2.3 两种发布方式对比

| 维度 | Deploy from a branch | GitHub Actions |
|------|----------------------|----------------|
| 配置难度 | 低，网页点三下 | 中，需要一个 workflow 文件 |
| 构建步骤 | 默认跑 Jekyll，可加 `.nojekyll` 跳过 | 完全自定义，可 `npm install && npm run build` |
| 发布内容 | 分支里 `/`（root）或 `/docs` 目录的原文 | 工作流生成的 artifact（不要求提交产物） |
| 构建频率限制 | 软限制 10 次/小时 | **不受该限制** |
| 回滚 | 回退分支内容 | 重新运行旧的工作流 |
| 适合场景 | 纯静态文件、已有 `docs/` 产物 | 需编译的前端项目、需要权限控制和审批 |

本仓库的 `docs/index.html` 是已经构建好的**单文件自包含页面**，所以两种方式都能直接托管：分支方式直接吃 `docs/`；Actions 方式把 `docs/` 打包上传部署。

---

## 3. 它有什么作用

### 3.1 典型用途

- **前端项目 / 可视化 Demo 展示**：如本项目的全屋柜体 3D 预览，客户或设计师点开链接即可查看，无需本地装环境。
- **个人作品集、简历页、技术博客**：配合 Jekyll / Hexo / Hugo / VitePress 等静态站点生成器。
- **开源项目的文档站**：项目主页、使用手册、API 文档。
- **活动页、落地页、原型评审**：设计稿的在线可交互版本。
- **教学示例、实验报告、在线演示**。

### 3.2 它不擅长 / 不能做的事

- ❌ **不能跑后端**：没有服务端渲染、登录注册、订单、数据库、WebSocket 服务；需要这些请用云函数 / 云托管（Vercel、Cloudflare Pages、云服务等）。
- ❌ **不适合存敏感信息**：页面源码与仓库内容都是公开的，不要放合同、手机号、密钥、内部数据。
- ❌ **不适合做生产级商业站点**：官方明确禁止把 Pages 当作免费虚拟主机来运营在线业务、电商或 SaaS；也不应处理密码、信用卡等敏感交易。像本项目这样的个人设计展示、作品预览则完全合规。
- ❌ **不适合大流量 / 大文件分发**：单站点体积、流量都有软上限（见下）。

### 3.3 使用限制（官方配额，2026 年仍适用）

| 项目 | 限制 |
|------|------|
| 账号类型 | 公开仓库：GitHub Free 可用；私有仓库：需 GitHub Pro / Team / Enterprise |
| 用户/组织站点数量 | 每个账号 1 个 |
| 源仓库大小 | 建议 ≤ 1 GB |
| 发布站点大小 | ≤ 1 GB |
| 带宽 | 100 GB / 月（软限制） |
| 构建频率 | 10 次 / 小时（软限制；**Actions 自定义工作流不受此限**） |
| 部署超时 | 单次超过 10 分钟会超时失败 |
| 速率限制 | 异常访问可能返回 HTTP 429 |

> 「软限制」意味着超出后 GitHub 不一定会立刻断服，但可能联系你限流或暂停站点。本项目的 `docs/index.html` 约 6.5 MB（gzip 后约 1.67 MB），纯静态无外链，离配额很远。

---

## 4. 如何开启（三种方式）

开启 = 在仓库的 **Settings → Pages** 里告诉 GitHub「用哪个源、发布哪个目录」，然后完成一次成功部署。以下按推荐顺序给出。

### 4.0 对照截图：当前页面怎么点（推荐流程）

下图是当前仓库的 **Settings → Pages** 页面：顶部提示 *"GitHub Pages is currently disabled. Select a source below to enable GitHub Pages for this repository."*，`Source` 当前为 `Deploy from a branch`，`Branch` 为 `None`——说明 Pages 尚未开启。

![GitHub Pages 设置页面截图](./images/github-pages-settings.jpg)

**推荐流程：切到 GitHub Actions（与仓库已有工作流配套，约 2 分钟）**

1. 点击 **Source** 下拉框（当前显示 `Deploy from a branch`），选择 **`GitHub Actions`**。
   - 选中即生效，页面会变成「GitHub Actions」配置说明，不再有 `Branch` 与 `Save` 按钮。
   - 如果提示 *"Use a suggested workflow"*，**不用选**——仓库里已有 `.github/workflows/deploy-pages.yml`（也无需再点 "Configure"）。
2. 打开仓库顶部 **Actions** 标签页 → 左侧选择 **Deploy GitHub Pages**，查看最近一次运行（即推送 `main` 时自动触发的那次）：
   - 显示 `Queued` / `In progress`：等它跑完（通常 1 分钟左右）；
   - 若 `Configure Pages` 步骤已变红（原因见 4.B：`GITHUB_TOKEN` 不能代替你开启 Pages），点击右上角 **Re-run jobs → Re-run all jobs**，或点 **Run workflow**（Branch 选 `main`）重新触发一次。
3. 运行变绿后，点开 `deploy` 任务可以看到部署地址；回到 **Settings → Pages**，顶部会出现 **Your site is live at https://fenginsist.github.io/3d-cabinet-preview/**。
4. 等 1–2 分钟让 CDN 生效，在浏览器打开 <https://fenginsist.github.io/3d-cabinet-preview/>（末尾带 `/`），或执行 `curl -I` 看到 `HTTP/2 200` 即成功。

**备选流程：分支直出（不想依赖工作流时）**

1. `Source` 保持 `Deploy from a branch`；
2. `Branch`：`None` → 选 **`main`**，右侧目录：`None` → 选 **`/docs`**；
3. 点击 **Save**，等 1–2 分钟即可通过同一网址访问。
4. 目录下拉里只有 `/(root)` 和 `/docs` 两项，选 **`/docs`**；两种方式都只会公开 `docs/` 下的文件（即单文件页面 `index.html`；本指南位于 `document/`，不会随站点发布）。

### 方式 A：网页手动开启（原理说明）

1. 打开仓库页面：<https://github.com/fenginsist/3d-cabinet-preview>
2. 点击顶部 **Settings** → 左侧栏 **Pages**（在 "Code and automation" 分组下）。
3. **Build and deployment → Source**：
   - 若想用工作流部署：选 **GitHub Actions**（需在仓库中另配 workflow）；或
   - 若想直接从分支发布：选 **Deploy from a branch**，**Branch** 选 `main`，目录选 `/docs`，点击 **Save**。
4. 首次需要等待约 **1–2 分钟**（构建 + CDN 分发 + HTTPS 证书）。
5. 页面顶部会出现 `Your site is live at https://fenginsist.github.io/3d-cabinet-preview/`，点击 **Visit site** 即可。
6. 验证：`curl -I https://fenginsist.github.io/3d-cabinet-preview/` 返回 `200`。

> 两种 Source 的差别：
> - 选 `Deploy from a branch → main → /docs`：每次 `main` 分支变动，Pages 自动把 `/docs` 发布出去；**不需要 workflow**，Actions 里的部署任务会因源不是 Actions 而失败或跳过（视配置而定）。适合「本地构建好、提交 docs 就完事」。
> - 选 `GitHub Actions`：由工作流负责部署（见方式 B），`/docs` 不再被自动发布，但工作流每次都会把最新的 `docs/` 传上去，效果一样且可控。

### 方式 B：GitHub Actions 自动部署（备选方案，本仓库当前未启用）

仓库里的 `.github/workflows/deploy-pages.yml` 已经写好了标准三步：`configure-pages` → `upload-pages-artifact` → `deploy-pages`。逐段解读：

```yaml
on:
  push:
    branches: [main]      # 推送到 main 自动触发
  workflow_dispatch:      # 也支持在 Actions 页面手动点 "Run workflow"

permissions:
  contents: read          # 读仓库代码
  pages: write            # 写 Pages 站点
  id-token: write         # OIDC，deploy-pages 用它证明身份

concurrency:
  group: pages
  cancel-in-progress: true  # 同一时间只允许一个 Pages 部署，新推送会取消旧任务

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v5
        with:
          enablement: true   # 若 Pages 未开启，尝试自动开启
      - uses: actions/upload-pages-artifact@v3
        with:
          path: docs         # 把 docs/ 目录打成 Pages artifact
      - uses: actions/deploy-pages@v4
        id: deployment
```

#### ⚠️ 关键事实：`GITHUB_TOKEN` 不能代替你「开启」Pages

`actions/configure-pages` 的 `enablement: true` 选项在官方 `action.yml` 中写得很明确：

> "Try to enable Pages for the repository if it is not already enabled. **This option requires a token other than `GITHUB_TOKEN` to be provided.** In the context of a Personal Access Token, the `repo` scope or Pages write permission is required. In the context of a GitHub App, the `administration:write` and `pages:write` permissions are required."

也就是说：

- 仓库自带的 `GITHUB_TOKEN`（自动令牌）权限被限制在**当前仓库内容与 Pages 部署**范围内，**不能修改仓库设置**（而「开启 Pages」属于修改仓库设置）。只配 `enablement: true` 而不传其它令牌，工作流会在 `Configure Pages` 步骤报错，常见报错为 `Get Pages site failed` / `Resource not accessible by integration`，Pages 仍然是关闭状态。
- Pages **一旦开启**，后续推送触发的 `configure-pages`（即使不带 `enablement`）和 `deploy-pages` 用 `GITHUB_TOKEN` 就完全够用。

因此「纯自动化开启」有两条真正可行的路径：

**路径 B1（推荐）：手动点一次 Source，之后全自动**

1. Settings → Pages → **Build and deployment → Source** 选择 **GitHub Actions**（只需选一次，不用手动加 workflow）；
2. 到 **Actions** 页面打开 `Deploy GitHub Pages`，点 **Run workflow**（或再 `git push` 一次）；
3. 等待任务变绿，`github-pages` 环境里会出现部署记录，访问 <https://fenginsist.github.io/3d-cabinet-preview/>；
4. 之后每次推送 `main` 都会自动重新部署。

**路径 B2（100% 自动化，需自备令牌）：使用 PAT**

1. 在 GitHub **Settings → Developer settings → Personal access tokens** 创建一个令牌：
   - **Fine-grained token**：仅授权本仓库，仓库权限给 `Pages: Read and write`（需要时加 `Administration: Read`）；
   - 或 **Classic token**：勾选 `repo` 范围。
   - 设置尽量短的有效期（如 7 天 / 30 天）。
2. 在仓库 **Settings → Secrets and variables → Actions → New repository secret** 新建 `PAGES_TOKEN`，值为刚生成的令牌。
3. 把工作流里的 `configure-pages` 步骤改为显式传入该令牌：

   ```yaml
   - name: Configure Pages (enable automatically if needed)
     uses: actions/configure-pages@v5
     with:
       token: ${{ secrets.PAGES_TOKEN }}
       enablement: true
   ```

4. 推送后工作流会用 PAT 调 API 打开 Pages（设置 `build_type=workflow`）并继续部署；成功后建议**撤销该 PAT**，把 `token` 行删掉（或让 secret 过期），后续部署用 `GITHUB_TOKEN` 即可。
5. 若仓库开启了环境审批或组织策略限制，可能还需要在 **Settings → Environments → github-pages** 放行，或由管理员在组织层允许 Pages。

**路径 B3：本机用 `gh` CLI 或 REST API 开启**

```bash
# 用 gh CLI（需已 gh auth login，且账号对仓库有 admin 权限）
gh api --method POST -H "Accept: application/vnd.github+json" \
  /repos/fenginsist/3d-cabinet-preview/pages \
  -f build_type=workflow

# 或者用 curl + PAT
curl -X POST -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  https://api.github.com/repos/fenginsist/3d-cabinet-preview/pages \
  -d '{"build_type":"workflow"}'
```

> `build_type` 取值：`workflow`（由 Actions 部署）或 `legacy`（从分支发布，此时需同时传 `source.branch` 与 `source.path`，如 `main` + `/docs`）。成功返回 `201`。这需要账号有仓库管理权限，同理 `GITHUB_TOKEN` 不能做这件事。

### 方式 C：分支直出（不用 Actions）

如果不想维护工作流，直接选 `Deploy from a branch` → `main` + `/docs` 即可。特点是：

- 推送 `docs/` 后 GitHub 自动发布，约 1 分钟内生效；
- GitHub 默认会尝试用 Jekyll 处理站点，纯静态项目建议在 `docs/` 放一个空的 `.nojekyll` 文件跳过 Jekyll（否则以下划线开头的文件/目录会被忽略，且构建可能报错）；
- `docs/` 里的**所有文件**都会被原样公开访问；不想公开就别放进发布目录（本仓库 `docs/` 里只有 `index.html` 一个文件，指南放在 `document/`）。

---

## 5. 开启后如何确认状态

| 检查项 | 方法 |
|--------|------|
| 站点是否已开启（API） | `GET https://api.github.com/repos/fenginsist/3d-cabinet-preview/pages`，未开启返回 `404`，开启后返回 `build_type`、`html_url`、`source` 等 |
| 页面是否可访问 | `curl -I https://fenginsist.github.io/3d-cabinet-preview/`，正常为 `200 OK` |
| 部署是否成功 | 仓库 **Actions** → `Deploy GitHub Pages` → 最近一次运行；**Settings → Pages** 顶部也会显示最近部署状态 |
| 部署历史 | Settings → Pages → **GitHub Pages** 区块的 "Last deployed" 或环境 `github-pages` 的部署记录 |
| 查看工作流运行（API） | `GET /repos/{owner}/{repo}/actions/runs?per_page=5`，关注 `status` / `conclusion` |

状态对照：

- `has_pages=false` + 页面 `404` → **站点还没开启**（或开启了但从未成功部署）。
- API 返回 200、工作流失败 → 已开启但部署失败，去看 Actions 日志。
- 工作流成功但页面 404 → 等 1–2 分钟；确认访问的是正确地址（末尾带 `/`，仓库名大小写一致）；确认部署的是 `github-pages` 环境。

---

## 6. 常见问题与 404 排查清单

按出现频率排序：

1. **Pages 根本没开启**：`Settings → Pages` 里没有任何 "Your site is live at ..." 提示，API 返回 `has_pages=false` / 404。→ 按第 4 节开启。
2. **开启了但 Source/分支/目录不对**：例如选了 `main` 的 `/docs`，但 `docs/index.html` 不在该目录，或默认分支不叫 `main`。→ 核对分支名与目录。
3. **首次部署未完成**：刚开启 1–2 分钟内 404 属正常，等 CDN 生效再刷新（可加查询串绕过缓存：`?v=1`）。
4. **工作流失败**：
   - `Get Pages site failed` / `Resource not accessible by integration`：Pages 未开启，且 `enablement` 用的是 `GITHUB_TOKEN`（见 4.B）；
   - `Not Found` / 404 from `deploy-pages`：源不是 `GitHub Actions`，或 Pages 未启用；
   - 环境被保护：`github-pages` 环境需要审批，去 Actions 里手动 Approve；
   - 超时：部署步骤超过 10 分钟（本项目单文件 6.5 MB，正常几秒）；
   - 权限缺失：`permissions:` 里必须有 `pages: write` 与 `id-token: write`。
5. **仓库条件不满足**：私有仓库用的是免费套餐；或组织管理员禁用了 Pages；或仓库已归档（归档仓库不能再部署）。
6. **页面返回 200 但白屏**：多为资源路径问题（部署在 `/<repo>/` 子路径下，资源却写成 `/assets/x.js` 绝对路径）。本项目用 `base: './'` + `vite-plugin-singlefile` 把 JS/CSS/GLB 全部内联，不存在该问题；若以后拆分了资源，需确认路径是相对路径。
7. **推送后不触发**：确认推的是 `main` 分支；workflow 文件在默认分支上；仓库 Actions 未被禁用；首次 fork 或新仓库的某些工作流可能需要手动启用 / 批准一次（Settings → Actions → General）。
8. **分支模式下的 Jekyll 报错**：`docs/` 下放了 Liquid 语法（`{{ }}`、`{% %}`）的文件会被 Jekyll 误解析而构建失败。→ 加 `.nojekyll`，或改用 Actions 方式（artifact 不经过 Jekyll）。
9. **403 / 429**：触发速率限制或组织策略拦截，稍后重试或检查账号状态。
10. **访问旧内容**：CDN 缓存 + 浏览器缓存，通常几分钟内自动刷新，必要时强制刷新（Cmd/Ctrl + Shift + R）。

---

## 7. 本仓库专属注意事项

1. **`docs/` 是纯构建产物**：Vite `build.outDir: 'docs'` 且 `emptyOutDir: true`，`npm run build` 会清空并重建 `docs/`，里面只有 `index.html` 一个文件。文档与配图放在 `document/`（本文件与 `document/images/`），与构建输出完全分离，构建不会动它们；新增文档也请放 `document/`，不要放进 `docs/`。
2. **公开范围仅限 `docs/`**：发布目录里只有单文件页面 `index.html`，本指南在 `document/` 中不会出现在站点上。但仓库本身是公开的，请继续确保 `00-文誉城-户型图相关资料/` 不被提交（`.gitignore` 已排除，且不要对它执行 `git add -f`）。
3. **单文件产物的体积**：`docs/index.html` 约 6.5 MB，GLB 模型以 data URL 内联。GitHub Pages 默认会做 gzip 压缩（实际传输约 1.67 MB），但首次打开仍需下载完整文件，移动端弱网下会慢几秒。若今后想更快，可把模型单独放文件并懒加载，但要改用非单文件构建并确认相对路径。
4. **两种发布源不要混用**：本仓库当前使用 `Deploy from a branch → main + /docs`，不依赖 Actions；若改用 Actions 方式，需先把 `.github/workflows/deploy-pages.yml` 加回仓库、再把 `Settings → Pages → Source` 切到 **GitHub Actions** 并重新触发一次部署（反之亦然）。
5. **更新流程**（分支方式，本仓库当前采用）：

   ```bash
   npm run build                 # 重新生成 docs/index.html
   git add docs src scripts      # 只提交构建产物与源码；文档在 document/ 单独管理
   git commit -m "update: 调整柜体或界面"
   git push                      # 约 1 分钟后自动重新部署
   ```

---

## 8. 进阶：自定义域名与 HTTPS

- **HTTPS**：使用默认的 `*.github.io` 域名会自动签发并强制 HTTPS，无需配置证书。
- **自定义域名**：
  1. 在域名服务商处添加 DNS 记录：`A` 记录指向 `185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`，或 `CNAME` 指向 `fenginsist.github.io`；
  2. 仓库 Settings → Pages → **Custom domain** 填入域名并 Save（GitHub 会在发布分支写入 `CNAME` 文件；用 Actions 部署时需把 `CNAME` 放进上传的 artifact 目录，即 `docs/CNAME`）；
  3. 勾选 **Enforce HTTPS**，等待证书签发（首次可能需数十分钟）。
- 绑定域名后，原 `github.io` 地址会自动跳转到自定义域名；若以后换域名，旧的 `docs/CNAME` 记得删除。

---

## 9. 最佳实践与安全建议

- **把 Pages 当作「公开橱窗」**：任何进仓库的东西都可能被访问，敏感资料从不入库；本仓库已用 `.gitignore` 排除户型图原始 PDF，务必保持。
- **令牌最小权限 + 短有效期 + 不落盘**：B2 路径的 PAT 只用于首次开启 Pages，用完即撤销；永远不要把 PAT 写进 workflow 文件或命令行历史，只放 `secrets`。
- **工作流权限最小化**：`permissions` 只给 `contents: read`、`pages: write`、`id-token: write`。
- **开启并发控制**：`concurrency: {group: pages, cancel-in-progress: true}` 防止多次推送并发部署互相覆盖，本仓库已配置。
- **关键分支保护**：`main` 建议开启分支保护，避免误改发布内容；发布目录变更走 PR 评审。
- **可用性检查**：每次发布后用 `curl -I` 或 Actions 的 `page_url` 输出确认 200；页面白屏优先排查路径、CSP 与第三方外链（本项目无外链依赖）。
- **成本与配额**：保持单站点 < 1 GB、月流量远低于 100 GB；优先用 Actions 构建以避开 10 次/小时的构建软限制。

---

## 10. 上线检查清单（本仓库）

- [ ] `Settings → Pages → Source` 已选择 `Deploy from a branch`，Branch 为 `main`、目录为 `/docs`（下拉里只有 `/(root)` 与 `/docs` 两项，选 `/docs`；不要选 `/(root)`）
- [ ] `pages build and deployment` 运行变绿（也可以用 Actions 方式，但需先加回工作流文件）
- [ ] `curl -I https://fenginsist.github.io/3d-cabinet-preview/` 返回 `200`
- [ ] 浏览器打开页面，3D 模型加载正常、控制台无报错
- [ ] 手机端打开正常（清单抽屉、底部浮层、双指缩放）
- [ ] `00-文誉城-户型图相关资料/` 未被提交到仓库历史
- [x] 文档已放在 `document/`，与构建输出 `docs/` 分离，`npm run build` 不会清空文档

---

## 11. 速查命令与官方文档

```bash
# 查看 Pages 状态（未开启返回 404）
curl -s https://api.github.com/repos/fenginsist/3d-cabinet-preview/pages

# 开启 Pages（需有仓库管理权限的 PAT；build_type 可为 workflow 或 legacy）
curl -X POST -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  https://api.github.com/repos/fenginsist/3d-cabinet-preview/pages \
  -d '{"build_type":"workflow"}'

# 查看最近的工作流运行
curl -s "https://api.github.com/repos/fenginsist/3d-cabinet-preview/actions/runs?per_page=5"

# 验证在线页面
curl -I https://fenginsist.github.io/3d-cabinet-preview/
```

官方文档：

- GitHub Pages 介绍：<https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages>
- 使用限制：<https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits>
- 配置发布源：<https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site>
- 自定义 Pages 工作流：<https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages>
- Pages REST API：<https://docs.github.com/en/rest/pages/pages>
- `actions/configure-pages`：<https://github.com/actions/configure-pages>
- `actions/deploy-pages`：<https://github.com/actions/deploy-pages>
