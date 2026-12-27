# 贡献指南

感谢你愿意为 Naive Icons 贡献力量。这套图标库的价值在于风格统一，因此新增图标时最重要的一点是：它看起来必须像"本来就属于这个家族"。

## 新增图标的流程

1. Fork 本仓库并新建分支，分支名建议用 `icon/your-icon-name`。
2. 阅读[设计者画像](skills/naive-icons/reference/designer-profile.md)、[设计规范](skills/naive-icons/reference/design-spec.md)第 10 节和[风格锚点](skills/naive-icons/reference/style-anchors.md)。用 `npm run design -- brief <ID或中文分类>` 查找同类参考和既往反馈。
3. 按[评审指南](docs/design-review.md)准备候选并记录选择。把定稿写入 `svg/<id>.svg`。新增 ID 时在 `scripts/build_website.py` 登记分类和中文名，在 `skills/naive-icons/scripts/search.py` 登记图标和同义词。
4. 按 [AGENTS.md](AGENTS.md) 的图标工作流依次生成 Skill 数据、React 组件、Vue 组件、官网和目录。运行 `python3 scripts/build_skill_assets.py --check` 可检查 Skill 数据是否同步。
5. 在 `website/index.html` 中和同类图标并排预览。16px 看辨识度，24px 看体量和重心，48px 看细节和遮挡。
6. **每次新增、重绘或收到反馈后更新设计记忆**。按设计规范第 10.9 节核对选版和适用范围。同步图形后执行 `npm run design -- build` 和 `npm run design -- check`，确保画像和选版一致。
7. 跑测试：

   ```bash
   npm ci && npm test
   (cd vue && npm ci && npm test)
   ```

   `tests/bundle-size.test.ts` 会打一个只导入单个图标的包并断言体积，
   `tests/jsx-attrs.test.ts` 会断言 JSX 里没有 kebab 属性、内层描边是 `sw(设计值)` 形式。
   生成器漏了属性名转换或 tsup 配置被改回单入口，这两条会直接失败。

   Vue 侧 `vue/tests/` 另有一组：渲染语义、props 归一化、逐属性比对 `svg/` 源文件的
   图形保真测试，以及同样的体积预算。
8. 提交 Pull Request，说明图标用途与命名理由。

## 设计规范

提交前请逐条自查：

- 画布为 48x48，主体与画布边缘至少留出 3 个单位（按描边外缘算，不是中心线）
- 描边宽度 3.5，`stroke-linecap` 与 `stroke-linejoin` 均为 round
- 内层元素若自带 `stroke-width`，应体现粗细层次（细节可从 2.5–3 试起，主体 3.5、强调 4–5）。
  组件里它会写成 `strokeWidth={sw(设计值)}` 跟着 `strokeWidth` 属性等比缩放，
  不要图省事改成固定值——那样 `strokeWidth` 就管不到内层了
- SVG 里 `stroke-width` 是合法 kebab-case，**转 TSX 时必须转成 `strokeWidth` / `strokeLinecap`**，
  否则 React 会报 `Invalid DOM property`。生成器已自动处理，手写组件时注意。
  转 Vue 组件时**保持 kebab-case 不变**——Vue 的 `h()` 直接 `setAttribute`，不需要转换
- 不使用虚线、渐变、阴影与半透明叠加
- 新图标只用设计规范第 3 节的 10 色，采用实色平涂
- 不使用外部字体、图片与滤镜，SVG 必须自包含
- 允许线条轻微不对称，这是手绘风格的一部分；但整体重心要稳
- 表情和动物按需保留五官。用户头像不画五官，运动、医疗和无障碍图标用器材或物件表达

## 命名规范

- SVG 文件名使用 kebab-case，如 `shopping-bag.svg`、`thumbs-up.svg`
- React 组件名使用 PascalCase 并带 Icon 后缀，如 `ShoppingBagIcon`、`ThumbsUpIcon`
- 名称用通用英文单词，避免使用品牌名与缩写
- 新增图标时同步补充中文名与所属分类，写入 `scripts/build_website.py` 中的映射表

## SVG 输出格式

```html
<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#2A2A2A" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
<!-- 内容 -->
</svg>
```

根节点沿用库内原文，尺寸由使用方通过 size 属性控制。内部图形顶格书写，`</svg>` 独占末行，文件末尾不留换行。

## 发版流程

**将正式版本标签 `vX.Y.Z` 推送到 GitHub 即可触发发布。** React 和 Vue 共用一个标签，版本号始终一致。
日常发版直接从[发布正式版本](#发布正式版本)开始。也可以告诉助手「发布 1.19.1」，助手会按
[提交约定](#提交信息)在相应步骤请求确认。

| 操作 | 结果 |
| --- | --- |
| 推送 `main` | 运行 CI，不发包 |
| 在本地执行 `git tag` | 仅创建本地标签 |
| 推送 `vX.Y.Z` 标签 | 校验版本、构建和测试两个包，依次发布 React、Vue，核验成功后部署官网 |
| 创建 GitHub Release | 单独发布版本说明，不触发 npm 发布 |

### 首次启用

1. 将[发布工作流](.github/workflows/publish.yml)、[CI](.github/workflows/ci.yml)、
   [官网部署工作流](.github/workflows/deploy-website.yml)、[发布脚本](scripts/publish_npm.py)
   和[测试](tests/test_publish_npm.py)一起提交并推送到 `main`。
   在 [Actions](https://github.com/guokaigdg/naive-icons/actions) 确认能看到 **Publish to npm**。
2. 核对下方的 npm 和 GitHub Pages 设置。已有正确绑定时可跳过配置。
3. 首次发布时，从**包含上述工作流的新版本提交**创建标签。已有版本无需重新打标签。

### 维护者配置

工作流通过 [npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/) 使用 GitHub Actions 的
OIDC 身份获取短期发布凭据，并附带构建来源证明。配置完成后，日常发版无需在本机登录 npm、
设置 `NPM_TOKEN` 或手动执行 `npm publish`。

- 在 [React 包设置](https://www.npmjs.com/package/naive-icons/access) 和
  [Vue 包设置](https://www.npmjs.com/package/naive-icons-vue/access) 中分别添加 GitHub Actions 可信发布者。
  仓库填写 `guokaigdg/naive-icons`，工作流文件填写 `publish.yml`，Environment 留空，允许直接发布。
  也可由维护者使用支持 `npm trust` 的 npm CLI 依次配置。每个包都需要单独完成网页验证。

  ```bash
  npm trust github naive-icons --repo guokaigdg/naive-icons --file publish.yml --allow-publish
  npm trust github naive-icons-vue --repo guokaigdg/naive-icons --file publish.yml --allow-publish
  ```

  用 `npm trust list naive-icons`、`npm trust list naive-icons-vue` 分别核对已建立的绑定。
- GitHub Pages 的来源选 GitHub Actions，`github-pages` 环境允许 `v*` 标签和 `main` 分支。
  仅更新官网时，可在 Actions 手动运行 [Deploy Website](.github/workflows/deploy-website.yml)。

### 发布正式版本

以下以 `1.19.1` 为例。请在仓库根目录的 `main` 分支操作，将示例版本统一替换为待发布的新版本。
只接受 `X.Y.Z` 格式的正式版本，标签比包版本多一个小写 `v`。

1. **更新并预检版本。** 同步两个包、锁文件和官网版本。最后一条命令只校验版本，不创建标签或发布。

   ```bash
   npm version 1.19.1 --no-git-tag-version
   (cd vue && npm version 1.19.1 --no-git-tag-version)
   python3 scripts/build_website.py
   GITHUB_REF=refs/tags/v1.19.1 python3 scripts/publish_npm.py --check
   ```

2. **提交版本变更。** 更新共用的 [CHANGELOG.md](CHANGELOG.md)，用 `git status --short` 核对清单。
   以下示例假设功能改动已提交，只剩 6 个版本文件。分别确认提交和推送后执行。

   ```bash
   git commit -m "chore(release): 1.19.1" -- CHANGELOG.md package.json package-lock.json \
     vue/package.json vue/package-lock.json website/index.html
   git push origin main
   ```

3. **推送标签，触发正式发布。** 等待 `main` 的 CI 通过，用 `git log -1 --oneline` 确认当前提交
   正是通过检查的版本提交。分别取得打标签、推送标签和发布两个 npm 包的许可后执行。

   ```bash
   git tag -a v1.19.1 -m "v1.19.1"
   git push origin refs/tags/v1.19.1
   ```

4. **核对发布结果。** 在 [Publish to npm](https://github.com/guokaigdg/naive-icons/actions/workflows/publish.yml)
   查看本次标签的运行记录。工作流会重新检查两个包和 SVG，先发布 React，再发布 Vue。
   两包的 `latest` 和安装包校验值均匹配后才部署官网。

   ```bash
   npm view naive-icons dist-tags.latest
   npm view naive-icons-vue dist-tags.latest
   ```

   两条命令都应返回 `1.19.1`。确认[官网](https://guokaigdg.github.io/naive-icons/)显示 `v1.19.1` 后，
   根据更新日志另行确认并创建 [GitHub Release](https://github.com/guokaigdg/naive-icons/releases)。

### 发布中断时

- **没有触发工作流**。用 `git ls-remote --tags origin refs/tags/v1.19.1` 核对远端标签，
  并检查标签指向的提交是否包含 `.github/workflows/publish.yml`。
- **只有一个包可见**。npm 接受上传后可能需要数分钟才公开版本。工作流会等待最多 20 分钟。
  若超时，先核对两包的 `latest` 和运行日志，再对原标签选择 **Re-run failed jobs**，
  或用 `gh workflow run publish.yml --ref v1.19.1` 重试。直接从分支运行会被拒绝。
- **同版本已存在**。校验值一致时自动跳过该包。内容冲突或线上已有更新版本时，工作流停止。
  核对原提交和发布记录，需要修改内容时使用新版本号。
- **只有官网部署失败**。单独重试部署任务，或选择原标签手动运行 **Deploy Website**。

## 提交信息

使用 Conventional Commits，**正文一律英文**（scope 可用中文）：

```
feat(icons): add watering-can icon
fix(icons): correct bicycle chain path
docs(icons): clarify strokeWidth semantics
chore(release): 1.5.3
```

> 由 AI 协助产出的改动，**提交前需要维护者明确确认**（见 `AGENTS.md`）：先把完整的
> commit message 与文件清单贴出来，得到确认后再执行；`push` / 打 tag / `npm publish`
> / 建 GitHub Release 各自单独确认。

## 版权

提交贡献即表示你同意将作品以 MIT 协议授权给本项目使用。
