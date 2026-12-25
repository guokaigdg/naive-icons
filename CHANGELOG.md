# 更新日志

本文件记录 Naive Icons 的每个版本变更。版本号遵循语义化版本规范（SemVer）。

## 1.19.0

图标更新

- 重绘 **680 枚图标**，包括 `airplane`、`bread`、`butterfly` 和 `sandwich`。三明治采用圆角三角形吐司，保留两道烤痕和分层夹馅。
- React 与 Vue 3 仍各提供 **945 枚图标**，图标名和导入路径不变。

修复与兼容性

- React 和 Vue 组件使用 `color` 时，显式指定的墨色描边也会更新，彩色描边保留原色。传入 `aria-labelledby` 的图标不再默认对屏幕阅读器隐藏。
- SVG、HTML 和 JSX 导出会应用尺寸、颜色和描边宽度，内层描边随主描边等比缩放。
- React 包声明的最低兼容版本从 16.8 调整为 **16.14**。Vue 组件的 `size` 类型允许传入 `null`，此时使用默认尺寸。
- 修复官网清空搜索或重置筛选后，旧搜索结果再次出现的问题。

设计与验证

- 新增离线图标评审页，按图标记录历次候选、选版和设计反馈。
- 增加 React、Vue 全库渲染对照测试，逐枚核对组件与 SVG 源文件。

## 1.18.0

新增

- **9 枚图标**（936 → **945**），全部按既有规范手绘：48 画布、根节点逐字节一致、
  10 色白名单、描边外缘距边 ≥ 3 单位、小色块显式 `stroke="none"`。
  - `ai`（AI 智能）2 枚：`ai-chip`（AI 芯片）`image-generation`（图片生成）
  - `dev`（开发部署）2 枚：`deploy`（部署）`http-request`（网络请求）
  - `communication`（通信）2 枚：`group-chat`（群聊）`text-message`（短信）
  - `office`（办公）2 枚：`memo`（备忘录）`slides`（幻灯片）
  - `finance`（金融）1 枚：`percentage`（百分比）
- **新增 `skills/naive-icons/reference/style-anchors.md`** —— 9 枚已采纳标杆的源码逐枚解读
  （学什么）+ 硬数值表 + 自问清单；`SKILL.md` 与 `design-spec.md` 第 10 节的生成前必读流程
  同步指向它。

重绘

- **45 枚按采纳风格重绘**，覆盖运动、工具、器械与医疗无障碍类：`axe` `badminton` `bird`
  `bone` `bowling` `chisel` `clamp` `clover` `cotton-swab` `dna` `ear` `eye-chart`
  `helicopter` `helmet` `hiking` `image-off` `iv-drip` `lungs` `medical-glove` `megaphone`
  `music` `pickaxe` `piggy-bank` `pliers` `running` `scalpel` `soccer` `stethoscope`
  `swimming` `treadmill` `umbrella` `utility-knife` `walker` `watering-can` `wheelchair`
  `whistle` `wrench` `x-ray` `yoga` `zoo`。不沿用原构图、不照搬 emoji，统一为完整圆润轮廓
  - 大实色主体 + 克制配色；运动与无障碍类只画器械本身，不画人物。

修复

- **38 枚 svg 文件末尾多了换行** —— 本批重绘时引入，违反「文件末尾无换行、`</svg>` 独占
  末行」的仓库规范。已全部去掉并重跑同步链，React / Vue / 官网 / skill 资产四端同步。
- **README 中英文版的图元统计是陈旧数字** —— `1987 of 3170 primitives` 自
  `feat(icons): add 418 icons` 之后两批都没更新，现按全库实测改为 `2779 of 4255`。

## 1.17.0

新增

- **205 枚图标**（731 → **936**），全部按既有规范手绘：48 画布、根节点逐字节一致、
  10 色白名单、描边外缘距边 ≥ 3 单位、小色块显式 `stroke="none"`。
  - **两个新分类**：
    - `ai`（AI 智能）6 枚 —— `ai-agent`（AI 智能体）`context`（上下文）`generate`（生成）
      `llm`（大语言模型）`prompt`（提示词）`voice-prompt`（语音提示）
    - `dev`（开发部署）9 枚 —— `breakpoint`（断点）`cache`（缓存）`cli`（命令行）
      `code-review`（代码审查）`component`（组件）`config`（配置）`container`（容器）
      `localhost`（本地服务）`queue`（队列）
  - 其余 190 枚分散进已有分类：界面基础 +30、日常物品 +30、文件与媒体 +18、建筑场所 +13、
    自然天气 +11、食物饮品 +11、设备硬件 +10、导航方位 +9、表情 +9、办公 +8、运动 +8、
    通信 +7、工具 +7、健康医疗 +7、交通工具 +7、金融 +4、动物 +1。

重绘

- **`skateboard`** —— 由几根线条改成带轮子的滑板：深蓝板身 + 奶白轮灯 + 棕色板面 +
  黄色轮子，整体旋转 -14°。
- **`ski`** —— 由交叉线条改成滑雪板 + 人：青色板身 + 深蓝雪杖 + 橙色人体 + 奶白/黄色点缀。
- **`snowboard`** —— 同批重绘。

修复

- **`catalog.md` 漏掉新分类的图标** —— `scripts/build_skill_assets.py` 的 `CATEGORY_ORDER`
  是硬编码的，新增分类没登记进去，图标就不进目录表；而 `--check` 只比对「生成结果 == 磁盘内容」，
  照样报「已是最新」，缺口查不出来。现已补齐，目录表 936 枚齐全。
- **Vue 包里清掉 10 个孤儿组件** —— 上一批删除 svg 源与 React 组件时，Vue 侧文件漏删，
  留下 10 个既无 svg 源、又未被导出的组件文件。

## 1.16.1

修复

- **`naive-icons-vue` 的 CJS 入口此前完全无法加载** —— 包里写了 `"type": "module"`，
  但 CJS 产物叫 `dist/index.js`，Node 按 ESM 解析，`require('naive-icons-vue')` 直接抛
  `require is not defined in ES module scope`。现移除该字段，产物结构与 React 版 `naive-icons`
  完全一致（`.mjs` + `.d.mts` / `.js` + `.d.ts`），`require` 与 `import` 都正常。
- **ESM 消费方此前拿不到任何类型** —— `exports` 的 `import.types` 指向 `./dist/index.d.mts`，
  而打包实际只产出 `.d.ts` / `.d.cts`，`.d.mts` 一个都没发。在 `moduleResolution: bundler /
node16` 下 TypeScript 报「找不到模块的类型声明」，图标导入全部退化成 `any`。
  现随上面的字段修正一并恢复，`naive-icons-vue` 的 731 枚图标全部带真实类型。

文档

- **修掉 52 处重复词** —— `731 icons icons` / `731 枚 枚` / `731 个 个`。根因是
  `scripts/generate_vue.py` 里硬编码了 `731 枚 枚`，改为按实际图标数动态生成。
- **官网 FAQ 的两处陈旧数字** —— `663 枚图标` 与 `663 个标准 SVG 文件` 均更正为 731。
- **React 版 README 补上 `IconId`** —— 该类型一直有导出，只是 Features 清单里漏了。
- **Vue 版 README 说明「两个包都没有通用 `<Icon name>` 组件」** —— React 没有，Vue 也就没有；
  每枚图标独立组件、具名导入，需要运行时按名查用 `iconNames` + 动态 import。

## 1.16.0

新增

- **9 枚图标**（723 → **731**）：
  - 食物饮品 4：`banana`（香蕉）`corn`（玉米）`peach`（桃子）`pumpkin`（南瓜）
  - 动物 3：`bug`（虫子）`turtle`（海龟）`whale`（鲸鱼）
  - 日常物品 1：`feather`（羽毛）· 建筑场所 1：`bridge`（桥）
  - 全部按既有规范手绘：48 画布、根节点逐字节一致、10 色白名单、
    描边外缘距边 ≥ 3 单位、小色块显式 `stroke="none"`

移除

- **`boxing-glove`** —— 与 `boxing` 同名同义（中文名都是「拳击手套」、分类都是 `sports`），
  画面也几乎一样。保留重绘过的 `boxing`，移除 `boxing-glove`。
  升级时若引用了 `BoxingGloveIcon`，改用 `BoxingIcon`。

修复

- **文档计数全量同步到 731** —— 上一次扩充时只同步了一部分文件，全库混着 722 / 723 / 731
  三个数（README ×2、vue/README ×2、SKILL.md、design-spec.md、patterns.md、tsup.config ×2、
  createIcon ×2、iconNames ×2、types、website/index.html、多个测试基线）。现已全部统一。
- **`design-spec.md` 的纯线条数量更正为 50 枚** —— 此前写的 51 枚不准，
  实测 v1.15.0 与本版的纯线条图标集合完全一致（50 枚，无增减）。

## 1.15.0

新增

- **14 枚图标**（709 → **723**）—— 逐枚筛选后保留的一批：
  - 日常物品 4（`aquarium` `binoculars` `boot` `sunglasses`）
  - 运动 2（`boxing` `jump-rope`）、工具 2（`corkscrew` `plunger`）
  - 动物 1（`crocodile`）、食物饮品 1（`steak`）、自然天气 1（`sunrise`）
  - 文件与媒体 1（`earbuds`）、办公 1（`signature`）、建筑场所 1（`market`）
  - 全部按既有规范手绘：48 画布、根节点逐字节一致、10 色白名单、
    描边外缘距边 ≥ 3 单位、小色块显式 `stroke="none"`
- **React 侧图形保真测试** —— `tests/svg-parity.test.ts`（724 例）：
  723 枚 React 组件渲染出的图形，必须与 `svg/` 里的源文件逐属性一致。
  Vue 侧早有同名测试，React 侧此前没有，这正是下面那个 bug 能发布出去的原因。

修复

- **`eye` / `eye-off` 的 React 组件与 `svg/` 源文件失同步** —— 这两枚在 v1.13.0
  重绘时只更新了 `svg/` 与 Vue 组件，React 组件是手工改的、没重新生成，
  于是 **React 用户与 Vue 用户拿到的画面不一样**（React 版还是旧造型，
  且圆点缺 `stroke="none"`、描边会吃光）。现已从 `svg/` 重新生成。

变更

- **`archery` 重绘为拉弓待射** —— 弓弦拉成「<」形、箭搭在弦上朝左、箭尖不再探出弓背
- **`aquarium` 缸顶切平** —— 深蓝横线即缸口，去掉原先高出水线的圆顶肩部

## 1.14.0

新增

- **49 枚图标**（663 → **709**）—— 从大批量草稿里逐枚筛出来的精修批次：
  - 食物饮品 9、动物 8、设备硬件 6、界面基础 4、交通工具 4、运动 4、表情 3、
    日常物品 2、健康医疗 2、通信 2
  - 自然天气 1、金融 1、办公 1、导航方位 1、工具 1
  - 全部按既有规范手绘：48 画布、根节点逐字节一致、10 色白名单、
    描边外缘距边 ≥ 3 单位、小色块显式 `stroke="none"`

新增文档

- **`docs/icon-quality-bar.md`** —— 新增与重绘图标的逐枚验收清单：
  六条硬标准（不用基础图元硬拼形体、比例经设计判断、线宽与圆角语言统一、
  负形有功能、16px 可辨优先、硬规范不变）+ 常见不合格反例

移除

- **`banana` / `history` / `panda`** —— 这 3 枚在 v1.13.0 已发布，本版经复核后移除。
  升级时若引用了这 3 枚，需要换成别的图标。

更新

- **预览页重做** —— `website/preview-new-icons.html` 改以「上一个发布 tag」为基准，
  已发布的图标不再重复展示，后来删除的也不会残留；补齐 18 个分类筛选
  （原先只有 11 个，工具 / 运动 / 建筑场所 / 设备硬件 / 健康医疗 / 办公 / 金融
  这 7 类共几十枚根本筛不出来）
- **历史批次预览页下线** —— `preview-100-icons*.html` 与 `preview-200-icons-batch3.html`
  已删除，官网 footer 改为只留「新图标预览」一个入口
- **文档计数校正** —— `SKILL.md` 的分类明细、`design-spec.md` 的纯线条数量
  （实为 50 枚，此前写的 53 枚不准）、`patterns.md` 的版本号，按实际值刷新

## 1.13.0

新增

- **418 枚图标**（245 → **663**）—— 一次性把「日常界面真会用、库里却没有」的那批补齐，
  分类从 11 个扩到 **18 个**（新增建筑场所、设备硬件、健康医疗、工具、金融、办公、运动）：
  - 建筑场所 39、日常物品 35、设备硬件 34、健康医疗 31、文件与媒体 30
  - 食物饮品 27、交通工具 26、运动 26、表情 25、工具 22、金融 21、办公 20
  - 界面基础 17、通信 17、操作 14、动物 13、导航方位 12、自然天气 9
  - 全部按既有规范手绘：48 画布、根节点逐字节一致、10 色白名单、
    描边外缘距边 ≥ 3 单位、小色块显式 `stroke="none"`
  - **v1.12.0 已发布的既有图标一个都没动**，纯新增，无破坏性变更
- **批次预览页** —— `website/preview-*.html`，按分类分组、可切尺寸、可搜 id 与中文名、
  点一枚复制 React 引入代码

新增文档

- **`AGENTS.md`** —— 给 AI 编码会话用的仓库说明：图标工作流与生成链、设计红线、
  测试入口、提交前必须经维护者确认的约定

更新

- **`user` / `user-plus` / `user-minus` / `users` 去掉黑色眼睛** —— 与新增的 `user-check`
  统一为无五官画风，16px 下不再糊成两个黑点
- **检索索引扩容** —— `search.py` 的 `ICONS` 表补齐 663 枚，并为新图标补了同义词

## 1.12.0

新增

- **43 枚图标**（202 → **245**）—— 补齐日常最常用、库里却没有的那一批：
  - 界面与操作：`clipboard-check`、`user-check`、`login` / `logout`、`paste`、`scan`、
    `qr-code`、`archive`、`crop`、`sidebar`、`bell-ring`
  - 通信：`at-sign`、`phone-off`、`megaphone`、`signal`、`bluetooth`
  - 文件与数据：`database`、`server`、`table`、`folder-open`、`cloud-upload` /
    `cloud-download`、`presentation`、`bar-chart`、`pie-chart`、`trending-up`、`terminal`
  - 自然天气：`wind`、`rain`、`seedling`、`acorn`
  - 动物：`cow`、`crab`、`jellyfish`
  - 食物：`bread`、`egg`、`cookie`、`carrot`
  - 日常物品：`briefcase`、`wallet`、`watch`、`hourglass`、`ticket`

  全部按既有规范手绘：48 画布、根节点逐字节一致、10 色白名单、
  主体描边外缘距边 ≥ 3 单位、小色块显式 `stroke="none"`。
  `login` / `logout` 互为镜像对称，与 `lock` / `lock-open` 同一套对称约定。

更新

- **人像类图标去掉黑色眼睛** —— `user` / `user-plus` / `user-minus` / `users` 原本圆脸上
  有一对黑眼睛加微笑，与本批新增的 `user-check`（无五官）不是一套画风。
  现在这四枚都改成无五官，头像只剩一枚实心圆，16px 下也不再糊成两个黑点；
  `user-circle` 本来就无五官，现在整族统一。
  （`bear` / `cat` / `frog` / `smile` 这类动物与 emoji 不动——那里五官就是主体细节）

## 1.11.1

修复

- **`donut` 的针糖不再相邻同色** —— 环上原本是「黄 → 青 → 深蓝 → 青 → 深蓝 → 黄」，
  首尾那两根黄色正好挨着，渲染出来像同一根针糖断成两截。改成
  「橙 → 青 → 深蓝 → 青 → 深蓝 → 绿」，绕一圈没有任何相邻同色
- **`donut` 的针糖加粗** —— `5.2×2.6` → `5.6×3.6`（圆角 `rx=1.8`），
  之前细得像一道划痕，现在是一颗颗糖。同时把 4 根针糖微移了 0.1~1.5 个单位，
  让 6 根全部落在粉色环带内，不再压到内外两道墨圈

更新

- **README 补充赞助入口** —— 顶部 `Sponsor` 区块与中文版「赞助」区块改为
  「Star / 提 Issue」+「请猫吃罐罐」。1.11.0 的 npm 包还不含这段文案，
  从 1.11.1 起同步

## 1.11.0

修复

- **31 枚图标的颜色细节被自身描边吃掉** —— 根节点写死了 `stroke-width="3.5"`，
  这条描边会继承给内部所有没写 `stroke` 的形状，而描边是**向内**吃 1.75 单位的。
  于是比这更小的色块整个消失，渲染出来只剩一团墨色：白眼球、黄嘴巴、橘脚掌、
  绿叶子…… 全库真实渲染逐枚统计颜色像素才发现，共 31 枚中招（猫头鹰的黄嘴、
  企鹅的橘脚、兔子的耳朵、苹果的绿叶、狐狸的内耳、火车轮子、仙人掌的花……）
  - 小点缀块统一显式写 `stroke="none"`（与 `cat`、`search` 的既有写法一致）
  - 本体部件（樱桃叶、猫头鹰脚、蛋糕蜡烛、收件箱标签……）保留墨色描边，
    把形状放大到描边吃不掉为止
  - `rabbit` / `trophy` / `fish` / `tent` 重画，描边加粗到与库内标准一致

新增

- **回归测试** —— `tests/stroke-eaten.test.ts`：任何形状的填充被自己的描边完全覆盖
  就让构建失败。判据用内切圆半径（`circle` / `ellipse` / `rect` 精确，
  `path` 取对内切圆半径成立的上界），只会漏报不会误报

## 1.10.0

新增

- **1 枚图标**（201 → **202**）：
  - `no-data` 暂无数据 —— 一只敞口的空纸箱。深蓝内壁表示「里面什么都没有」，
    橙色封条点出这是纸箱而不是垃圾桶或花盆。归入「界面基础」分类，
    Vue 版同步产出 `NoDataIcon`

修复

- **`eye` / `eye-off` 重绘** —— 之前这两枚在浏览器里其实渲染成了一团黑饼：
  眼白、虹膜、高光都继承了根节点的 `stroke-width="3.5"`，描边向内吃掉 1.75 单位，
  白色高光（r=1.2）被完全吃光，虹膜也被瞳孔的描边啃掉大半。
  现在内层三个圆统一 `stroke="none"`（与 `search` 一致），眼形改成更饱满的杏仁，
  虹膜改为墨蓝，高光恢复可见；`eye-off` 的斜杠加粗到 4

## 1.9.0

新增

- **Vue 3 版本 `naive-icons-vue`** —— 同样 201 枚图标、同样逐字节相同的图形与
  无障碍行为，组件 API 换成 Vue 那套。仓库里在 `vue/` 下独立成包，与 `naive-icons` 并存
  - 组件由 `scripts/generate_vue.py` 从 `svg/` 生成，与 React 版同源，图形不会走偏；
    `vue/tests/svg-parity.test.ts` 逐属性比对 201 枚组件与 `svg/` 源文件
  - `emit.py` 新增 `--format vue`，AI 助手能直接吐出 Vue 代码
  - 框架无关的描边归一逻辑（`resolveStrokeWidth` / `scaledStroke` / `safeDimension`）
    抽到 `core/`，React 版与 Vue 版共用同一份实现，描边缩放规则不会漂移
  - 单枚图标 minify 后约 **1.4 KB**（React 版 1.25 KB），tree-shaking 同样生效
  - API 与 React 版对齐：`size` / `color` / `strokeWidth` / `fill` / `title`，
    另有 `iconNames`、`createIcon`、`NAIVE_PALETTE`；
    拿 DOM 节点用 `ref.value.$el`（React 版是 `forwardRef` 直接给节点）
  - **两个包同版本发布**：自本版起 `naive-icons` 与 `naive-icons-vue` 版本号始终一致。
    `tests/version-sync.test.ts` 会断言两者版本相同，发版漏改一个 CI 就红

其他

- React 侧无功能变化。`core/` 重构后 `dist/` 产物与 1.8.0 **逐字节一致**，
  本版仅为与 Vue 版对齐版本号
- 官网补上 Vue 3 安装与用法、双框架安装命令、`npx skills add` 命令，
  FAQ 增补两条 Vue 条目，并修正两处过期数字（图标数、`color` 默认值）
- README 安装章节改为按 React / Vue 分流，两种包管理器命令各列全

## 1.8.0

新增

- **23 枚图标**（178 → **201**）：
  - 导航方位 8 枚 —— `arrow-up-left` 左上箭头、`arrow-down-left` 左下箭头、
    `arrow-down-right` 右下箭头、`arrow-up-circle` 向上圆圈、`arrow-down-circle` 向下圆圈、
    `arrow-left-circle` 向左圆圈、`arrow-right-circle` 向右圆圈、`map-pin` 地图标记
  - 操作 5 枚 —— `plus-circle` 加号圆圈、`minus-circle` 减号圆圈、`play-circle` 播放圆圈、
    `pause-circle` 暂停圆圈、`stop-circle` 停止圆圈
  - 日常物品 4 枚 —— `calculator` 计算器、`palette` 调色板、`radio` 收音机、
    `shopping-cart` 购物推车
  - 界面基础 2 枚 —— `user-circle` 圆形用户、`sparkles` 星光
  - 文件与媒体 2 枚 —— `newspaper` 报纸、`tv` 电视
  - 通信 2 枚 —— `bolt` 闪电、`wifi-off` 无线关闭
- 圆形容器家族沿用库内 `check-circle` / `x-circle` 的既有惯例：墨色描边圆 r=17 + 彩色符号，
  所以 7 枚圆圈图标与库内已有反馈类图标是同一套视觉语言
- `map-pin` 与 `shopping-cart` 刻意跟库内 `location` / `cart` 区分开——前者是「折页地图上插着
  气泡针」，后者是「装满商品的购物车」，避免库里出现两个几乎一样的图标

重绘

- **`arrow-up-right` 右上箭头** —— 原版是「橙色斜杆 + 转角头 + 青点」的**回信箭头**造型，
  与库里 `arrow-up` / `arrow-down` / `arrow-left` / `arrow-right` 的「墨杆 + 橙三角」
  是完全不同的两套语言；同一个「右上方向」在别的库里都是直箭头。
  改为墨杆 + 橙三角的直箭头，凑成 **8 枚对称方向箭头族**（4 正交 + 4 对角）。
  ⚠️ 造型有变，用过这枚图标的地方需要确认一下视觉效果

其他

- 开发依赖 `vitest` 升到 5.0.5，CI 的 Node 从 20 提到 22（vitest 5 要求 Node ≥ 22.12）
- 文档、注释与 skill 资产里的图标总数同步到 201

## 1.7.0

新增

- **15 枚图标**（163 → **178**）：
  - 导航方位 2 枚 —— `arrow-up-down` 上下双箭头（竖直 ⇅，两支箭头共轴、尖端朝外，
    对应「切换日期 / 切换月份与年份」）、`arrow-jump` 单箭头（上箭头 + 时间轴基线 +
    奶油色当前段，语义是「跳到时间轴某点」）
  - 界面基础 4 枚 —— `bold` 加粗、`italic` 斜体、`underline` 下划线、`user-minus` 移除成员
  - 日常物品 3 枚 —— `printer` 打印机、`clipboard` 剪贴板、`battery` 电池
  - 文件与媒体 3 枚 —— `rss` 订阅、`folder-plus` 新建文件夹、`folder-minus` 删除文件夹
  - 操作 2 枚 —— `scissors` 剪刀、`power` 电源
  - 交通工具 1 枚 —— `truck` 卡车
- **两个新 API**：
  - `iconNames` —— 178 个 kebab id 的**运行时数组**，外加类型 `IconId`。
    此前 `IconName` 只是纯类型、编译后即消失，运行时按名字取图标只能 `import * as naive`，
    那会把全部图标打进包、tree-shaking 直接归零；现在可以拿 `iconNames` 配动态 import，
    只拉真正用到的几枚
  - `createIcon(name, body)` —— 自建图标的工厂。根节点、无障碍属性、描边缩放与内置 178 枚一致；
    body 可以是普通节点，也可以是接收 `sw(designed)` 的函数——把设计时的描边宽度交给 `sw()`，
    整体加粗时层次才不会散
- `tests/createIcon.test.tsx` 12 条用例，钉住工厂产出与内置图标逐项一致

修复

- **30 枚既有图标的描边外缘边距不足 3 单位**，违反设计规范第 2 节。最严重的 `rainbow`
  与 `flag` 只有 **0.75**，`scooter` 只有 **0.25**——内容几乎贴边。
  统一按「绕画布中心 (24,24) 均匀缩放几何、保持描边宽度不变」修正，缩放幅度 0.4% ~ 12.7%，
  改完全库 178 枚都落在 3.05 ~ 15.65
- 新增 `tests/margin.test.ts` 回归测试：按描边外缘计算四边边距并要求 ≥ 3。
  这条规则以前只靠肉眼把关，攒到 30 枚违规都没被发现；而补图时最容易照着现有图标描，
  也就最容易继续复制违规——现在由代码钉住

其他

- `build_website.py` 清掉一处重复的 `'printer'` 键（同键同值，删除不影响行为）
- 文档、注释与 skill 资产里的图标总数同步到 178

## 1.6.0

新增

- **4 枚外设图标**，全部归入「日常物品」（18 → 22 枚），总数 159 → **163**：
  `keyboard` 键盘、`mouse` 鼠标、`monitor` 显示器、`charger` 充电头。
  配色刻意错开：键盘黄、鼠标与显示器青、充电头橙，无两枚撞色
- `search.py` 为 4 枚新图标补了同义词，「键鼠」「副屏」「快充」「电源适配器」等口语说法都能命中

重绘

- **`anchor` 锚** — 原版是纯线条图标，与库里「大实心主形体占 60%+」的三段式不合
  （设计规范里列的 16 枚纯线条图标不含它，它靠体积感识别）。改为 navy 单路径实心锚身，
  一条 path 画完竖杆 + 横杆 + U 形锚臂，轮廓是整体的一条墨线、无内部断线；橙色锚环作点缀
- **`watermelon` 西瓜** — 原版三层色块是嵌套填充、每层各带 3.5 宽墨边，色带被描边吃掉：
  按描边内缘算绿皮只剩 0.5 单位、白瓤是负的（两条边完全叠住，视觉上并不存在）。
  改为填充与轮廓线拆开——三层纯填充 + 外轮廓 + 两条 2.2 宽内部分界线，
  绿皮 0.5 → **2.15**、白瓤 0 → **1.30**，外层半径 17 → 19
- **`rocket` 火箭** — 保留原配色（奶油箭体 + 青舷窗 + 橙尾翼与火焰），只修几何

修复

- **`rocket` 火焰尖的底边距只有 0.25**，加描边外缘到 47.75，远低于 ≥3 的下限，
  是全库唯一一处越界。修正后为 3.75。同时箭体底从 `y38` 提到 `y34`、火焰上端延伸到 `y32`
  并压在箭体之下，原版箭体与火焰之间 4 单位的悬空缝隙消除

其他

- `width` / `height` 也走尺寸校验，不再绕过 `size`
- `strokeWidth=""` 回落 3.5（`Number('') === 0` 而非 NaN，空串原本会静默变成「不描边」）
- 文档、注释与 skill 资产里的图标总数同步到 163

## 1.5.3

修复

- `size` 不再泄漏进 svg 的 props。它是本库的语义属性而非 SVG 属性，之前留在 `...rest` 里被
  一并展开，污染下游（SSR 产物实测因此虚增 1.9%）
- `strokeWidth` 支持字符串。`"7"` 与 `7` 现在同样触发缩放；`'abc'` / `NaN` / 负数会回落到
  基准 3.5，不再直接透传成非法属性（Props 类型本来就允许 `number | string`）
- `strokeWidth={0}` 不再出现「外框 0、内层 3.5 与 4」的半残图标，根节点与内层一起归零
- 缩放结果取两位小数，不再输出 `11.428571428571429` 这类 17 位浮点
- `size={NaN}` / `size={Infinity}` 回落 24，不再报 `Received NaN`（`NaN < 0` 为 false，
  原来的负数校验挡不住它）
- `strokeWidth=""` 回落 3.5。`Number('') === 0` 而非 NaN，空串原本会静默变成「不描边」
- 文档同步：`strokeWidth` 的语义已是相对 3.5 的缩放系数，`patterns.md` 里按旧的绝对宽度
  语义写的整节已重写，Quick Start 示例与属性表同步更新

## 1.5.2

修复

- **109 / 159 枚图标（68%）的 JSX 里带 kebab-case 属性**。SVG 里 `stroke-width` /
  `stroke-linecap` / `stroke-linejoin` 是合法的 kebab-case，JSX 里必须写 camelCase。
  TSX 的 body 是从 SVG 原样搬过来的，历史上忘了转换，React 会报
  `Invalid DOM property \`stroke-width\``。该缺陷自 1.1/1.2 起就在线上（v1.3.0 时已有 89 枚命中）
- **`strokeWidth` 真正作用到整枚图标**。SVG 的 `stroke-width` 是可继承属性，但子元素一旦自带值
  就不再继承根节点。库里有 220 处内层自带描边（182 处是刻意的粗细层次：细节 1.5–2、
  主体 3.5、强调 4–5），所以以前只改根节点的话，`<Icon strokeWidth={7} />` 会得到
  「外框 7、内层还是 3.5 与 4」的断裂效果。现在内层写成 `strokeWidth={sw(设计值)}`，
  `sw` 由 `scaledStroke(props.strokeWidth)` 提供，把 `strokeWidth` 当作**相对 3.5 的缩放系数**：
  默认 3.5 时 scale 为 1，设计值一根线都不变；传 7 则所有描边一起加倍，层次关系保持
- `size` 传 `null` 时不再让尺寸属性消失。以前用解构默认值 `const { size = 24 }`，
  它只对 `undefined` 生效，于是 `size={isLarge ? 32 : null}` 这种很自然的写法会传进 `null`，
  结果 svg 上 `width` / `height` 属性整个缺失，图标按浏览器默认尺寸渲染。
  现在改用 `??`，负数同样回落 24；`size={0}` 保留（用 0 隐藏图标是合理用法）

其他

- 订正 1.5.1 CHANGELOG 里的体积数据。当时用 `sourcemap: false` 的探针构建去量，
  却发布了 `sourcemap: true` 的版本，数字对不上。实测 145.8 KB → 217.5 KB（单位 KB = 1024 字节）
- 发布时排除 `dist/**/*.map`（640 个文件，占 dist 总量 52%）。仓库里仍然保留，
  只是不进 tarball。tarball 因此从 217.5 KB 回到 **153.2 KB**，相对 1.5.0 只 +5.1%，
  文件数 1775 → 1135
- 两个生成器（`generate_icons.py` / `generate_icons_add.py`）都加上 kebab → camel 转换
  与描边缩放，`emit.py` 的 tsx 输出也一并修正，以后新增图标不会再犯
- `scaledStroke` 与 `normalizeIconProps` 从包入口导出
- 测试从 13 个增加到 27 个：
  - `tests/jsx-attrs.test.ts` 断言 159 个 tsx 的 JSX 体内没有 kebab 属性、内层描边是
    `sw(...)` 形式、svg/ 源文件仍保持 kebab（那是合法的，不能被「修」成 camel）
  - `tests/iconProps.test.ts` 补 size 的 5 个边界用例与 `scaledStroke` 的 4 组缩放用例

## 1.5.1

修复

- **tree-shaking 恢复生效**。以前只把 `src/index.ts` 作为单一入口，产物是一个大文件，
  里面有 159 条顶层 `XxxIcon.displayName = "..."` 赋值。打包器无法证明这些语句无副作用，
  于是整个模块必须保留，连带保留全部 159 个组件——`sideEffects: false` 只允许跳过
  「整个模块」，管不到模块内部的顶层语句，所以那时它等于没写。
  实测只导入 `HomeIcon` 一个图标会打进 **105,054 B（gzip 11.8 KB）**。
  改为每个图标各自成为入口 + `splitting: true` 后，同样的导入降到 **1,200 B**（约 1/88），
  产物里只剩用到的那一个图标。
  代价是 dist 文件数从 6 涨到约 960，tarball 从 145.8 KB 涨到 217.5 KB（+49%）、
  unpacked 从 1.37 MB 涨到 1.73 MB。1.5.2 起发布时排除 `.map`（占 dist 总量 52%），
  tarball 回到 153.2 KB，相对 1.5.0 只 +5.1%
- 新增 `naive-icons/icons/*` 子路径，可绕过顶层入口直接引单个图标
- `width` / `height` 不再被静默忽略。以前 `normalizeIconProps` 无条件写
  `svgProps.width = size`，导致 `width={40}` 渲染出来还是 24×24，README 承诺的
  「单独指定宽或高」根本做不到。现在 `width` / `height` 优先于 `size`，
  没传的那一边回落到 `size`：`size={32} width={64}` → 64 × 32
- 补上 1.0.0 CHANGELOG 提到过的 `IconCategory`：它实际在 1.2.0 重构 `types.ts` 时被移除，
  且从未从包入口导出过。1.5.1 起以本条为准，分类信息请查官网或 `catalog.md`

其他

- 新增测试：`npm test`（vitest），13 个用例
  - `tests/bundle-size.test.ts` 盯住单图标打包体积与残留图标数，
    把 tsup 配置改回单入口或关掉 splitting 会直接失败
  - `tests/iconProps.test.ts` 钉住 width/height 优先级规则
  - `tests/exports.test.ts` 钉住包入口的导出数量与 svg/ 目录的对应关系
- 新增 CI（`.github/workflows/ci.yml`）：typecheck → build → test，
  并校验官网数据与 skill 派生产物是否与 `svg/` 同源
- 补 `files` 里的 `skills`，`npm i naive-icons` 后可从 `node_modules` 直接取用 skill
- 把 `@types/react` 声明为可选 peer dependency。包的 `.d.ts` 引用了 React 类型，
  消费者若没装 `@types/react`，`SVGProps` 解析失败会让 `IconProps` 只剩自己声明的
  5 个属性——而这个错误会被 `skipLibCheck` 静默吞掉，直到用到 `className` 之类才暴露
- 移除有破坏性的 `npm run icons:build`：`scripts/generate_icons.py` 是 1.0.0 的一次性引导
  脚本，会把 `package.json` 写回 `0.1.0`、覆盖 `README.md`、重建 `src/index.ts`。
  现已从 npm scripts 摘除，并给脚本加了守卫：检测到仓库已有 100+ 图标就拒跑
- 归一 svg 文件格式：7 个文件去掉多余的尾换行，`scooter` 去掉 body 缩进。
  159 个 tsx 与 svg 现在全部同源，`emit.py` 可逐行复现

## 1.5.0

新增

- 官方 Agent Skill：让 AI 编码助手能按语义检索图标、输出可直接粘贴的代码，并知道这套图标的设计规范
- 一条命令装好，不用先装本库、不用挑 agent：

  ```bash
  npx skills add guokaigdg/naive-icons
  ```

  会先展示要装的内容再确认，并自动识别本机已装的 agent。
  可选 Project（跟着仓库走，团队共享）或 Global（装到用户目录），加 `-g` 可跳过该选择。

- Skill 自带全部 SVG 源码（收在 `scripts/icons.json` 一个文件里），装到哪都能出码，
  不依赖项目里是否装了本库
- 脚本只用 Python 标准库，skill 被装到任何位置都能跑
- 新增 `scripts/build_skill_assets.py`，从 `svg/` 生成 skill 的 `catalog.md` 与
  `icons.json`，并校验 `svg/`、`ICON_CATEGORY`、`ZH_NAMES` 三者一致

修复

- 补上 `index.ts` 对类型与色板的转发，`NAIVE_PALETTE`、`IconProps`、`IconName`、
  `IconComponent`、`PaletteColor` 从包入口真正可用了。此前 `src/types.ts` 里都有定义，
  但入口只导出 159 个图标组件，导致 README 里的
  `import { NAIVE_PALETTE } from 'naive-icons'` 报运行时 `SyntaxError`、
  `import type { IconProps } from 'naive-icons'` 报 `TS2305` / `TS2459`。
  该问题自 1.0.0 起就存在
- 两个生成器（`generate_icons.py` / `generate_icons_add.py`）的 `index.ts` 模板同步补上
  转发，否则下次新增图标时会被全量重建冲掉

## 1.4.0

新增

- 新增 25 个图标，图标总数增至 159
  - 界面基础 +11：users、user-plus、more-vertical、check-square、shield、bell-off、sliders、grid、list、ban、badge-check
  - 操作 +7：filter、sort、undo、redo、maximize、zoom-in、zoom-out
  - 文件与媒体 +3：volume、volume-x、paperclip
  - 通信 +2：send、inbox
  - 导航方位 +1：arrow-up-right
  - 交通工具 +1：scooter
- 撤销 / 重做改为墨色长弧搭配橙色实心箭头的形态，两枚互为镜像，箭头水平朝外
- 放大 / 缩小改用青色线框镜片加橙色大符号，与 search 的实心镜片彻底区分开

改进

- 重绘 refresh 为上下双弧的循环箭头，两段弧各占 120°，上下各留 100° 缺口，弧段与留白接近 1:2
- external-link 的橙色箭头描边由 3.5 加粗到 4.0，小尺寸下更清晰
- cart 从「交通工具」重新归入「日常物品」
- 官网取色器与主题换色改为只替换墨色描边。图标自带的彩色描边（橙色箭头、黄色勾等）本来就是 naive 风格的一部分，此前会被一并刷成单色

修复

- 官网深色模式下首次加载时，hero 贴纸改用奶油色描边，不会因墨色与深色底糊在一起而看不见
- hero 贴纸切换主题时只替换上一个主题色并在颜色未变时跳过，不再逐个重写 DOM
- 移除图标详情弹窗的左右切换按钮与键盘 ← → 导航，连带删除 step / indexOfCurrent 等死代码
- 扩充脚本重新生成 package.json 时会剥掉文件末尾的换行，导致凭空多出一行 diff，现已修复

## 1.3.0

新增

- 新增 9 个状态 / 反馈图标（alert-circle、alert-triangle、check-circle、eye-off、help-circle、info、lock-open、spinner、x-circle），图标总数增至 134

改进

- 微调 check 图标勾形几何，提升小尺寸下的清晰度

## 1.2.0

新增

- 新增 9 个图标（basketball、dumbbell、google-chrome、mountain、tent、pause、stop、coffee-cup、water-cup），图标总数增至 125
- 官网图标总数改为从图标数据动态读取，不再硬编码，避免与 svg/ 实际数量脱节

改进

- 重绘 airplane 机尾与 snowflake 雪花几何，雪花改为三等分旋转结构
- 官网图标浏览器工具栏吸顶时改为直角，与头部贴合；圆角改用独立变量，修复左上/右上边框显示不全的问题

## 1.1.0

新增导航 / 操作骨架一组图标（menu、chevron 四向、ellipsis、external-link、link / unlink、copy、minus），图标总数增至 116。

修复

- 修正 `IconName` 类型中图标名后缀重复的问题，现在与组件导出名一一对应
- 全部 105 个组件改用 `forwardRef`，支持 ref 透传，并补全 `displayName` 便于 DevTools 识别
- 补齐无障碍属性：装饰性图标默认 `aria-hidden`，传入 `title` 时自动渲染 `<title>` 子节点并标记 `role="img"`
- `normalizeIconProps` 不再把 `title` 误写为原生 `title` 属性，避免与无障碍 `<title>` 节点冲突

改进

- 官网三层（HTML / CSS / JS）完全重写：语义化标签、统一的设计令牌体系（间距 4px 基数、圆角与阴影尺度）、清除模板导出的冗余属性
- 信息架构收敛：原先并列的 4 个代码面板合并为「安装 / React / SVG / TypeScript」标签页，调色板与设计原则合并为「设计规范」一节
- 视觉基调改为温暖手绘：纸张颗粒纹理、暖调深色模式、手绘分隔线，浅色与深色主题均可手动切换并记忆
- 新增 4 个方向键图标：上（arrow-up）、下（arrow-down）、左（arrow-left）、右（arrow-right），与已有的关闭（close）图标组成基础方向/操作图标组；同步更新 `index.ts`、`types.ts`、`svg/` 与官网数据
- 引入 LXGW 悠哉字体（OFL，自托管子集化，仅 715 个字符 ≈ 170KB ×2 个字重）作为网站字体；图标库本体仍无任何字体/资源依赖
- 图标浏览器工具栏在宽屏下吸顶，新增分类结果计数、搜索清空、描边快捷色板与自定义取色器
- 预览切换深色底时，若描边仍为默认墨黑会自动换成奶油色，避免图标不可见；用户显式选择的颜色不会被改写
- 详情弹窗支持键盘方向键连续切换图标，打开时背景内容设为 inert
- 无障碍补强：skip link、aria-live 结果计数、标签页方向键切换、焦点归还

## 1.0.2

修复

- 修复组件不传 `size` 时没有明确尺寸的问题：`normalizeIconProps` 现在始终向 svg 写入 `width` / `height`，默认 24，保证 `<HomeIcon />` 也有稳定的 24px 尺寸
- 顺手补上默认 `fill="none"`，避免与 SVG 内部已有的 `fill` 属性在覆盖时产生歧义

## 1.0.1

修复

- 修复 1.0.0 中组件未真正处理 `size` 与 `color` 属性的问题：现在 `size` 会同时映射为 `width` 与 `height`、`color` 会映射为描边 `stroke`，行为与 README 文档示例一致；`strokeWidth` 同样正确透传

## 1.0.0

首个正式版本发布。

新增

- 105 个手绘 naive folk art 风格 SVG 图标，覆盖界面基础、操作、文件与媒体、导航方位、通信、自然天气、动物、食物饮品、日常物品、交通工具、表情共 11 个分类
- 每个图标同时提供 SVG 源文件与 React TSX 组件
- 完整 TypeScript 类型定义：IconProps、IconName、IconCategory、PaletteColor、NAIVE_PALETTE
- 统一规格：48x48 viewBox、3.5 描边宽度、round 线帽与线角
- 9 色复古调色板，可作为设计令牌直接引用
- 官方文档站点，支持搜索、分类筛选、尺寸与描边颜色实时调整、一键复制与下载
- MIT 协议，全部图标为原创作品

改进

- 组件默认使用 currentColor，可自动继承父级文字颜色
- 支持 size、color、strokeWidth、fill、title 五个语义属性，同时继承全部原生 SVG 属性
- 单个图标体积控制在 400 至 700 字节，无运行时依赖
