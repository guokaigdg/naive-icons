# naive-icons 设计规范

本库的设计语言是**手绘 naive folk art（稚拙民间画）**：笨拙、温暖、有手作感，刻意保留不完美。
它不是「把线性图标加个圆角」——判断一张图是否属于本库，看的是气质，不是形状规整度。

本文档的每条规则都对照仓库内 945 枚现有图标核过。

---

## 1. 画布与根节点

所有图标共用同一根节点，945 枚**逐字节一致**：

```xml
<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" fill="none"
     stroke="#2A2A2A" stroke-width="3.5"
     stroke-linecap="round" stroke-linejoin="round">
```

| 项 | 值 |
|---|---|
| viewBox | `0 0 48 48` |
| 默认描边 | `#2A2A2A`，宽 `3.5` |
| 线帽 / 线角 | `round` / `round` |
| 根 `fill` | `none` |

`3.5` 是相对 48 画布的。缩到 24px 视觉描边约 1.75px，缩到 16px 约 1.17px——这是本库在 16px
仍可辨的原因，**不要为了「看起来更细」而调小 stroke-width**。

## 2. 边距

主体（含描边外缘）距画布边缘 **≥ 3 单位**，即 48 宽画布里内容不超出 `3 ~ 45`。

> ⚠️ 按**描边外缘**算，不是按路径中心线。`stroke-width: 3.5` 会让描边向外扩 1.75，
> 中心线在 4.75 处就安全了，不是 3。忽略这点会做出贴边甚至出血的图标。

## 3. 调色板

10 色白名单：

| 名称 | 值 | 角色 |
|---|---|---|
| ink | `#2A2A2A` | 墨色，结构线与细节 |
| navy | `#264653` | 深蓝，冷色主体 |
| orange | `#E76F51` | 橙，强调与警示 |
| yellow | `#E9C46A` | 黄，暖色主体 |
| pink | `#F4A6A4` | 粉，柔和填充 |
| green | `#588157` | 绿，成功与自然 |
| teal | `#2A9D8F` | 青，主结构与循环 |
| brown | `#8B5E3C` | 棕，木质与土感 |
| cream | `#FAEDCD` | 奶油，深色底上的浅主体 |
| white | `#FFFFFF` | 白，仅用于在实色块上挖形（如勾、十字） |

**唯一例外**：`#4A8FD4` 品牌蓝，只出现在 `google-chrome`，因为它要还原 Chrome 标志的品牌识别。
新图标不要引入白名单外的颜色——确有必要时先想能不能用这 10 色凑出来。

## 4. 构图公式

945 枚里绝大多数遵循同一套三段式，这也是本库最容易被 AI 画错的地方：

```
主形体  = 一块大实心色（占视觉 60%+）
点缀    = 一处对比色小面积呼应
细节    = 墨色线条：表情、手部、轮廓转折
```

`check` 是范式：绿圆 `r=17` 实心 + 白勾 `4.5` 描边 + 墨色细节。
`users` 是范式：navy + orange + teal 三个实心块叠出两个人。
**人像类一律无五官**（`user` / `user-plus` / `user-minus` / `user-check` / `users` / `user-circle`）——
头像只是一枚实心圆，不画眼睛也不画微笑，16px 下才不会糊成两个黑点。
要画表情的场合留给动物与 emoji（`bear` / `cat` / `frog` / `smile` 那一类），那里五官就是主体细节。

**不要**画成纯线条图标。945 枚里只有 **60 枚**没有实心填充，且都是「线条即语义」的类型——
方向与结构符号（`chevron-*`、`menu`、`link` / `unlink`、`paperclip`），
以及本来就是圈套符号的（`check-circle`、`x-circle`、`spinner`、`zoom-in` / `zoom-out`、`code`、
`check-square`、`external-link`、`plus-circle` / `minus-circle` / `play-circle` / `pause-circle` /
`stop-circle`），再加上「形本身就是线」的一批（`bluetooth`、`hanger`、`arrow-left-right` 那一类）。

反直觉的一点：**`arrow-*` 四枚是有实心填充的**，因为箭头本质是「可被点击的色块」，
纯线条在 16px 下会太细。所以判断标准不是「方向符号就该线条化」，而是
**这个图形靠体积感还是靠走向被识别**。

## 5. 属性继承（最容易踩的坑）

根节点带 `stroke="#2A2A2A" stroke-width="3.5"`，所以**子元素不写 `stroke` 就会继承墨色描边**。
这通常是想要的（naive 味就来自这个描边），但有两个例外必须显式处理：

**① 不想有描边的填充形状 → 显式 `stroke="none"`**

```xml
<!-- ✗ 会继承 3.5 墨色描边，形状显得比预期大 -->
<path d="M… Z" fill="#E9C46A"/>

<!-- ✓ -->
<path d="M… Z" fill="#E9C46A" stroke="none"/>
```

**② 小面积彩色填充 → 显式收窄 `stroke-width`**

小三角会被继承的 3.5 描边整个包住，橙色几乎看不见：

```xml
<!-- ✓ 橙三角显式压到 3，图形才露得出来 -->
<path d="M40.7 23 L33 18.8 L41 14.2 Z" fill="#E76F51" stroke-width="3"/>
```

`refresh` 的两个箭头就是这么处理的。改动小图标时优先考虑放大图形，其次才是收窄描边。

## 6. 禁用项

945 枚全量扫描确认，以下一律不使用：

| 禁用 | 扫描结果 |
|---|---|
| 渐变 `linearGradient` / `radialGradient` | 0 枚 |
| 滤镜 `filter` | 0 枚 |
| 半透明 `opacity` | 0 枚 |
| 虚线 `stroke-dasharray` | 0 枚 |
| `mask` / `clipPath` / `pattern` | 0 枚 |
| 描边渐变叠加 | 0 枚 |

理由：naive 感来自**纯平涂色块 + 粗描边**。渐变和阴影会立刻把风格拉向现代扁平或拟物，两个方向都不对。

## 7. 允许 `transform`

16 枚在用：`badminton`、`bee`、`butterfly`、`cherry`、`donut`、`lemon`、`link`、`map-pin`、
`marker`、`music`、`pill`、`scooter`、`snowboard`、`snowflake`、`unlink`、`utility-knife`。

用途只有两种：**旋转/镜像复用已有图形**、**沿圆周排布重复元素**。

```xml
<!-- 镜像复用（link / unlink） -->
<g transform="translate(48,0) scale(-1,1)">

<!-- 沿圆周等分（snowflake） -->
<g transform="rotate(120 24 24)">
```

`scooter` 是**唯一**用了 `<g transform>` 的复合图形，库内其余图标的 body 全部顶格不缩进——
这是为了逐行比对 diff 方便，新图标请照此保持。

## 8. 尺寸可辨性

任何图标必须同时在 **16 / 24 / 48** 三档下成立：

- **16px** 是生死线。16px 下彩色点缀几乎看不见，靠**剪影**辨识。形体必须够简、够胖。
  `zoom-in` 最初做成实心镜片 + 小 `+`，在 16px 下 `+` 消失且和 `search` 撞脸，
  改成线框镜片 + 大符号才解决——**大符号 > 小符号**。
- **24px** 是默认尺寸，库里所有图标在这一档都是设计基准。
- **48px** 要能看到手作细节（眼睛、微笑、笔触），不糊成一坨。

同理：小尺寸下**不要**堆细节。`undo` / `redo` 的箭头必须够大，因为它们是主要识别特征。

## 9. 命名与组件名

- 图标 id：小写 + 连字符，`user-plus`、`volume-x`、`more-vertical`。
- 组件名：分段首字母大写 + `Icon`，`user-plus` → `UserPlusIcon`。由 id 机械推导，不要手写特例。
- 语义相近的成对图标要保持可预测的对称：`lock` / `lock-open`、`volume` / `volume-x`、
  `eye` / `eye-off`、`bell` / `bell-off`、`link` / `unlink`、`play` / `pause`。
  两枚应当**互为镜像或镜像对称**，这样用户在列表里能靠形状而非记忆区分。

---

## 10. 全库风格基线 · AI 生成手册

本节是**新增或重绘图标时的唯一执行标准**。规则来源按权重排序：

1. **用户明确采纳**：`satellite-dish`、`lemon`、`airport`、`zoo`、`medal`、`umbrella`、
   `badminton`、`cotton-swab`、`utility-knife`（2026-11-29 点名保持，不随重绘改动）。
2. **重绘反馈**：多轮筛选确认「简洁精致、完整圆润轮廓、不要三角碎片拼凑、
   不照搬 emoji 或旧图、物品写实、不画人物」。
3. **已入库 936 枚的统计基线**：`git HEAD` 全量扫描（v1.17.0），见 10.2。

前 1–9 节是硬约束，本节教 AI **怎么把这些约束变成一枚像本库的图**。
**每次生成前必须同时读 `style-anchors.md`**（采纳标杆逐枚源码解读 + 自问清单）。

### 10.1 一句话判定

> 合格的 naive-icons = **48 画布 + 3.5 墨色粗描边 + 1 块大实色主体
> + 最多 1 处对比色 + 最多 2 条墨色细节线**；看着像剪纸贴上去，
> 不像矢量线稿，也不像 emoji。

### 10.2 量化基线（936 枚统计，新图标照这个区间生成）

| 指标 | 已入库分布 | 新图标目标 |
|---|---|---|
| 形状元素数 | 中位数 4，均值 4.5，P90 7；3 枚占 197、4 枚占 197、5 枚占 168 | **带描边主形 1–3 块；含细节点共 3–5 枚，最多 9**（`zoo`） |
| 填充色种类 | 1 色 224 枚 / 2 色 331 / 3 色 223 / 4 色 76 | **1–3 种，推荐 2** |
| 单枚颜色总数（含 ink） | 2 色 142 / 3 色 335 / 4 色 299 / 5 色 101 | **2–4 种，推荐 3** |
| 形状标签 | `path` 2219 / `circle` 1102 / `rect` 773 / `ellipse` 114 / `line` 11 | 主形用 `path`，圆点用 `circle`，方形用 `rect` |
| 路径曲线 | 4219 个形状中 684 个含 `C`/`Q`；`C` 出现 1426 次 | 主轮廓优先 `C`/`Q` 闭合，细节可直线 |
| 局部描边 | `3`(327)、`2.5`(291)、`2`(223)、`4`(156) | 细节线 **2–2.5**，主描边继承 3.5 |
| `stroke="none"` | 全库 1003 次 | 所有不想被 3.5 描边吞色的小色块**必须**加 |
| 禁用项 | 渐变 / 滤镜 / 透明度 / 虚线 / 遮罩各 0 枚 | 一律不用（第 6 节） |

配色频次（从高到低，即全库默认权重）：
`ink #2A2A2A` → `cream #FAEDCD` → `orange #E76F51` → `navy #264653`
→ `yellow #E9C46A` → `teal #2A9D8F` → `white #FFFFFF` → `brown #8B5E3C`
→ `pink #F4A6A4` → `green #588157`。

### 10.3 生成决策树（按此顺序决策，不要跳步）

```
0. 先学习（不可跳过）
   ├─ 读 style-anchors.md：9 枚采纳标杆的源码与解读
   └─ 在 catalog.md 找 2–3 枚同类已入库图标，读 svg 源码
1. 判语义类型
   ├─ 具象物（工具/食物/动物/器材）→ 画物件本身，见 10.5
   ├─ 抽象符号（方向/状态/界面）  → 1 个核心形状 + 1 个修饰，见 10.4
   └─ 人像                        → 无五官实心圆（第 4 节）
2. 定主形：1 块闭合大色块，占视觉 60%+
   ├─ 有机形 → path + C/Q 连续曲线，闭合 `Z`
   └─ 规则形 → rect / circle + 圆角
3. 配色：ink 描边 + 1–2 个白名单填充色
   ├─ 主体用 teal / navy / yellow / orange / pink / cream
   └─ 点缀用与主体对比的 1 个小色块（面积 ≤ 主体 1/5）
4. 细节：最多 2 条 ink 线，`stroke-width=2~2.5`
5. 删减：高光、刻度、纹理、装饰线、第 2 处强调色 → 全部删掉
6. 自检：边距 ≥3、16px 剪影可辨、主形 ≤3 块、总形状 ≤9、小色块已加 `stroke="none"`
7. 对照：与 6 枚标杆并排看，过一遍 style-anchors.md 第四节自问清单
```

### 10.4 三种构图公式

| 类型 | 公式 | 库内范例 |
|---|---|---|
| 具象物 | 大主体 + 1 处对比色结构件 + 1–2 条 ink 线 | `axe`、`watering-can`、`stethoscope` |
| 符号 | 1 个实心几何 + 1 个白色/对比色内形 | `check`、`play`、`arrow-up-circle` |
| 成组 | 2–3 个同类实心块 + 1 处连接 | `users`、`component`、`llm` |

**不要**画成纯线条图标：936 枚里只有 60 枚无实心填充，且都是「线即语义」
（`chevron-*`、`menu`、`link`、`spinner`、`code` 等）。判断标准是
**这个图形靠体积感还是靠走向被识别**——箭头靠体积，所以 `arrow-*` 是实心的。

### 10.5 物品写实结构表

工具类、器械类、运动器材按**真实结构与物理规律**绘制，不能为了「简洁」牺牲可辨识性：

| 图标 | 必须画出的真实结构 |
|---|---|
| `piggy-bank` | 侧面猪身 + 耳朵 + 背上的投币口 + 硬币 + 猪鼻，不是正面猫脸 |
| `axe` | 单刃弧刃 + 木柄，不是双头斧、也不是锤子 |
| `watering-can` | 壶身 + 从低位升起的壶嘴 + 莲蓬头 + 顶部提手 |
| `wrench` | 开口端 + 环形端 + 手柄，不是一根棍子 |
| `clamp` | C 形框架 + 螺杆 + 横柄 |
| `chisel` | 木柄 + 箍圈 + 平刃 |
| `iv-drip` | 吊挂孔 + 袋体 + 液面 + 滴管 |
| `badminton` | 上宽下窄的羽罩 + 软木托 |
| `bowling` | 三指孔球 + 球瓶 |
| `swimming` | 双镜片 + 鼻桥 + 系带，再配水波 |
| `running` | 鞋底 + 鞋面 + 鞋带 + 速度线 |
| `yoga` | 卷垫 + 绑带 + 瑜伽砖 |

统一原则：**先问「真实物体长什么样」，再问「怎么用 3–5 个形状画出来」**。
宁可少画一个装饰，也不要画错结构（斧头不能画成锤子、鸟不能画成一团色块）。

### 10.6 不画人物

运动、医疗、无障碍类图标一律**只画器械或物件符号**，不出现小人：

- `running` → 跑鞋；`swimming` → 泳镜；`yoga` → 瑜伽垫 + 砖块；`hiking` → 登山靴 / 背包
- `wheelchair` → 空轮椅；`walker` → 助行架；`x-ray` → 胶片 + 骨骼
- `stethoscope` → 听诊器；`lungs` / `ear` / `eye-chart` → 器官或图表本体
- 人像类（`user` / `users` 等）仍按第 4 节「无五官实心圆」处理，属既有规则。

### 10.7 反例（库内少数偏离项，不要拿来当参考）

- `abacus`：形状数远超 10，细节碎，16px 下糊成一片——违反「总形状 ≤9、主形 1–3 块」。
- `scarf`：流苏由多个小三角拼成——违反「完整圆润轮廓、不用三角碎片」。
- `sliders-vertical`：线太细、缺大色块主体——违反「靠体积感被识别」。
- 任何 emoji 直译或旧图照抄：先读懂语义再重新构图，不被参考图束缚。

### 10.8 落点与自检

- 严格沿用第 1–9 节：48×48、根节点逐字节一致、`stroke-width=3.5`、
  边距 ≥3、小色块 `stroke="none"`、body 顶格不缩进。
- 每次重绘后先跑静态校验，再做 16 / 24 / 48 三档视觉复核：

  ```bash
  npx vitest run tests/margin.test.ts tests/stroke-eaten.test.ts
  ```

- 视觉复核重点看：主形是否一眼可辨、小尺寸是否糊成一团、
  物品结构是否真实、有没有人物误入、有没有超出白名单的颜色。
- 同步链顺序不可颠倒（SVG 改后必须先刷新 assets，否则 React parity 失败）：

  ```bash
  python3 scripts/build_skill_assets.py
  python3 skills/naive-icons/scripts/emit.py <ids> -f tsx -o src/
  python3 scripts/generate_vue.py
  python3 scripts/build_website.py
  python3 scripts/build_skill_assets.py
  ```

- 完整校验：`npm test`、`npm run typecheck`、`npm --prefix vue test`、
  `npm --prefix vue run typecheck`、`python3 scripts/build_skill_assets.py --check`、
  `python3 scripts/generate_vue.py --check`、`git diff --check`。
- 本机生成器模板：`.workbuddy/preview/redraw_32_v3.py`（`HEAD` 根节点 + `ICONS` id→body 字典）；
  预览构建：`.workbuddy/preview/build_preview.py`；已入库抽样工具：
  `.workbuddy/preview/head_sample/head_sample.html`。三者都在 `.workbuddy/` 内不进 git，
  换机器时按这个结构重建即可。
