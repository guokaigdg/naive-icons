# 风格锚点（生成新图标前必读）

> **规则**：每次生成或重绘图标，都必须先读本文件和 `design-spec.md` 第 10 节，
> 对照下面的标杆源码与解读，再动手画。不要凭记忆、不要照搬 emoji 或旧图。

## 怎么用

1. **读**：先看「采纳标杆」9 枚的源码与解读，记住它们共同的气质。
2. **找同类**：在 `catalog.md` 里找 2–3 枚语义相近的已入库图标，读它们的 `svg/*.svg`。
3. **构图**：按 `design-spec.md` 10.3 的 6 步决策树出方案，形状数、配色、描边对齐下面的数值。
4. **对照**：画完和标杆并排看，问自己「放进这一排里违和吗」；违和就重画。

---

## 一、采纳标杆（用户点名，保持不变）

共同点：**主体是一块完整闭合的大色块**，轮廓用连续曲线；强调色只有 1 处；
细节线 1–2 条且宽度 2.5–3；小色块一律 `stroke="none"`。

### `satellite-dish` · 5 形 · teal + orange

```xml
<path d="M8 14 C11 8 19 9 27 15 C35 21 39 30 35 35 C30 40 20 35 14 29 C9 24 6 18 8 14 Z" fill="#2A9D8F"/>
<path d="M13 14 C19 15 29 24 33 32" stroke="#FAEDCD" stroke-width="2.6" fill="none"/>
<path d="M22 27 L33 12" stroke="#264653" stroke-width="3" fill="none"/>
<rect x="30" y="7" width="7" height="8" rx="3.5" fill="#E76F51"/>
<path d="M20 36 L18 41 M12 42 H32" stroke="#264653" stroke-width="3" fill="none"/>
```

学什么：锅面是一整块 teal 闭合曲线（占 60%+）；一条奶白细线表示锅面弧度，
一条 navy 线做支架，橙色小块是接收头——**每个形状都有结构作用，没有装饰**。

### `lemon` · 3 形 · yellow + green

```xml
<path d="M7 29 C9 27 9 24 11 21 C17 12 30 12 36 20 C39 20 42 21 42 24 C42 27 40 28 38 29 C33 38 20 40 12 34 C10 32 9 30 7 29 Z" fill="#E9C46A"/>
<ellipse cx="34" cy="12" rx="6" ry="3.8" transform="rotate(-28 34 12)" fill="#588157"/>
<path d="M15 24 C18 19 23 18 27 19" stroke="#FAEDCD" stroke-width="2.6" fill="none"/>
```

学什么：**3 个形状讲完一个物体**。果身一整块黄色，一片绿叶是唯一强调色，
一条奶白弧线暗示体积。这是「简洁精致」的最小范本。

### `airport` · 2 形 · navy + teal 线

```xml
<path d="M24 6 C26 6 27 8 27 11 V19 L40 27 C42 28 41 31 39 30 L27 25 V34 L32 38 C33 39 32 41 30 40 L24 38 L18 40 C16 41 15 39 16 38 L21 34 V25 L9 30 C7 31 6 28 8 27 L21 19 V11 C21 8 22 6 24 6 Z" fill="#264653"/>
<path d="M24 12 V22" stroke="#2A9D8F" stroke-width="2.6" fill="none"/>
```

学什么：**单色剪影也能精致**。飞机是一整块 navy，轮廓全是圆角曲线（没有尖角），
中间一条 teal 细线做机身分隔。16px 下靠剪影一眼可辨。

### `zoo` · 9 形（主形 3 + 细节点 6）· orange + yellow + cream + navy

```xml
<circle cx="13" cy="15" r="4.5" fill="#E76F51"/>
<circle cx="35" cy="15" r="4.5" fill="#E76F51"/>
<circle cx="24" cy="24" r="16" fill="#E76F51"/>
<circle cx="24" cy="25" r="10.5" fill="#E9C46A" stroke="none"/>
<circle cx="20" cy="22" r="1.5" fill="#264653" stroke="none"/>
<circle cx="28" cy="22" r="1.5" fill="#264653" stroke="none"/>
<ellipse cx="24" cy="30" rx="6" ry="4.5" fill="#FAEDCD" stroke="none"/>
<rect x="21.5" y="26" width="5" height="4" rx="2" fill="#264653" stroke="none"/>
<path d="M24 30 V32 M24 32 C22 34 20 33 20 31 M24 32 C26 34 28 33 28 31" stroke="#264653" stroke-width="1.8" fill="none"/>
```

学什么：**主形只有 3 个**（两只耳 + 脸），其余全是 `stroke="none"` 的细节点
（眼睛、嘴、鼻）。这是「细节多但不碎」的唯一合法方式：细节必须是**无描边的小色点**，
不能是带描边的小形状。

### `medal` · 5 形 · orange + teal + yellow + cream 线

```xml
<rect x="13" y="7" width="8" height="17" rx="3" fill="#E76F51" transform="rotate(-25 17 15.5)"/>
<rect x="27" y="7" width="8" height="17" rx="3" fill="#2A9D8F" transform="rotate(25 31 15.5)"/>
<circle cx="24" cy="30" r="11" fill="#E9C46A"/>
<circle cx="24" cy="30" r="6" fill="none" stroke="#FAEDCD" stroke-width="2.5"/>
<circle cx="24" cy="30" r="2.5" fill="#E76F51" stroke="none"/>
```

学什么：**成对元素用 `transform` 复用**（两条绶带镜像），圆形主体 + 同心细线做层次；
三色但每色只出现一次，不重复铺色。

### `umbrella` · 2 形 · pink + navy 线

```xml
<path d="M6 25 C8 14 15 8 24 8 C33 8 40 14 42 25 C38 22 34 22 30 25 C27 22 21 22 18 25 C14 22 10 22 6 25 Z" fill="#F4A6A4"/>
<path d="M24 25 V36 C24 41 31 41 31 37" stroke="#264653" stroke-width="3.5" fill="none"/>
```

学什么：**极简的两笔**。伞面是一整条连续曲线（波浪下沿一笔画完，不用碎片拼），
伞杆是一根粗线。没有任何多余元素。

### `badminton` · 3 形 · cream + orange（2026-11-29 采纳）

```xml
<path d="M14 8 H34 L31 28 H17 Z" fill="#FAEDCD"/>
<path d="M17 28 H31 C31 33 28 36 24 36 C20 36 17 33 17 28 Z" fill="#E76F51"/>
<path d="M24 13 V25" stroke="#FAEDCD" stroke-width="2" fill="none"/>
```

学什么：羽毛球 = 上宽下窄的**一整块梯形羽罩** + 圆润软木托 + 一条奶白中轴。
软木托用 C 曲线闭合，不是三角碎片；整体 3 形讲清。

### `cotton-swab` · 2 形 · white + brown（2026-11-29 采纳）

```xml
<path d="M24 43 V24" stroke="#8B5E3C" stroke-width="3.5" fill="none"/>
<ellipse cx="24" cy="15" rx="6" ry="8" fill="#FFFFFF"/>
```

学什么：单头棉签 = 一根棕色木棍 + 一整块白色椭圆棉头。
**直线即语义**的少数合法范例（线宽 3.5 与根节点一致），不画双头、不画放大镜圆环。

### `utility-knife` · 3 形 · cream + navy + orange（2026-11-29 采纳）

```xml
<path d="M18 26 H30 V13 L24 6 L18 13 Z" fill="#FAEDCD"/>
<rect x="16" y="26" width="16" height="16" rx="3" fill="#264653"/>
<rect x="21" y="30" width="6" height="6" rx="1.5" fill="#E76F51" stroke="none"/>
```

学什么：竖直美工刀 = 奶白刀身（尖端用两条直线收成尖）+ navy 圆角刀柄 + 橙色小滑块
（`stroke="none"`）。三色各司其职，滑块是唯一强调色且面积远小于主体。

---

## 二、历史典型（已入库 936 枚里最稳的范例）

| 图标 | 形数 | 配色 | 学什么 |
|---|---|---|---|
| `check` | 2 | green 圆 + white 勾 | 实心几何 + 挖形内符，符号类范本 |
| `play` | 2 | teal 圆 + yellow 三角 | 圆内一个对比色块，三角在这里是「内符」不是碎片 |
| `home` | 5 | pink 屋顶 + yellow 墙 + navy 门 | 分层堆叠：后层大、前层小，最后放深色结构件 |
| `rocket` | 5 | cream 主体 + orange 两翼 + teal 舷窗 | 对称结构，强调色左右成对 |
| `apple` | 5 | orange 果身 + green 叶 + ink 两点 | 有机形体用一整条 C 曲线闭合 |
| `acorn` | 3 | yellow 果身 + brown 帽 + ink 柄 | 上下两块 + 一根线，三个形状讲清楚 |
| `anchor` | 3 | navy 主体 + orange 环 + cream 心 | 单色主体 + 一处强调色 + 一个挖空点 |
| `gamepad` | 4 | orange 主体 + cream 细节线/点 | 实心主体上的细节线宽 2.5、点无描边 |

---

## 三、从锚点提炼的硬数值

| 项 | 数值 | 来源 |
|---|---|---|
| 主形（带描边的闭合形状）数 | **1–3 块** | 全部标杆 |
| 含细节点后总形状数 | 2–5，**最多 9**（`zoo`） | 标杆 + 936 枚 P90 |
| 填充色种类 | **1–3 种**，推荐 2 | 标杆 2–4，全库 2–3 色占 59% |
| 强调色面积 | ≤ 主体的 **1/5** | `lemon` 叶、`airport` 线 |
| 细节线宽度 | **2.5–3**（极小处 1.8） | 标杆全部落在区间内 |
| 小色点 | r 1.5–2.5，**必须 `stroke="none"`** | `zoo`、`gamepad`、`apple` |
| 轮廓 | 连续 `C` 曲线闭合，**无尖角、无三角碎片** | `airport`、`umbrella`、`lemon` |
| 主体占比 | 画布 **60%+**，边距 ≥3 | 标杆全部 |

配色只用 `design-spec.md` 第 3 节 10 色白名单；推荐搭配：
**teal + orange**、**yellow + green**、**navy + teal 线**、**orange + cream**、**pink + navy 线**。

---

## 四、自问清单（画完逐条打勾）

- [ ] 主体是一块完整闭合的大色块吗？还是被拆成了碎片？
- [ ] 带描边的主形 ≤3 块、总形状 ≤9 吗？
- [ ] 强调色只有 1 处吗？第 2 处删了吗？
- [ ] 细节线 ≤2 条、宽度在 2.5–3 吗？
- [ ] 所有小色点都写了 `stroke="none"` 吗？
- [ ] 轮廓有尖角或三角碎片吗？改成圆角曲线了吗？
- [ ] 缩到 16px 还能靠剪影认出来吗？
- [ ] 和上面 6 枚标杆并排放，违和吗？
