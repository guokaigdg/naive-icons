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

`naive-icons`（React）与 `naive-icons-vue`（Vue）**永远同版本发布**——两个包卖的是同一套
图标，版本号错开会让用户 `npm update` 其中一个却拿到跟另一个不一致的图标集。

1. 同时改两个 `package.json` 的 `version`：

   ```bash
   npm version 1.9.0 --no-git-tag-version            # 根（React）
   (cd vue && npm version 1.9.0 --no-git-tag-version) # Vue
   ```

   `tests/version-sync.test.ts` 会断言两个版本一致，漏改一个 CI 就红。

2. 更新 `CHANGELOG.md`——两个包共用一份变更记录。

3. 跑全量校验：

   ```bash
   npm ci && npm run typecheck && npm run build && npm test
   (cd vue && npm ci && npm run typecheck && npm run build && npm test)
   ```

4. 先发 React，再发 Vue，版本号相同：

   ```bash
   npm publish                    # 根目录 → naive-icons@1.9.0
   (cd vue && npm publish)        # → naive-icons-vue@1.9.0
   ```

   Vue 包发版前会自动跑 `prepack`（构建 + 从仓库根拷入 `svg/` 与 `LICENSE`）。

5. 打 tag 并推送，tag 只打一个：

   ```bash
   git tag -a v1.9.0 -m "v1.9.0"
   git push origin main && git push origin v1.9.0
   ```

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
