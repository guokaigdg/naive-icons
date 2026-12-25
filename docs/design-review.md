# Naive Icons 设计评审

[打开评审页](design-review.html) · [设计者画像](../skills/naive-icons/reference/designer-profile.md) · [分类参考](../skills/naive-icons/reference/category-styles.md) · [绘制规范](../skills/naive-icons/reference/design-spec.md)

## 设计者怎么选

点击原版或候选图即可。想让下一稿更贴近你的想法，可以在「详情与反馈」勾选理由、写一句意见，或标明是否再犯以前的问题。都不合适就选「全部重绘」。点 ID 可以复制图标名。已写入的选择和分类数据在「偏好与统计」查看。

同批次有重绘后的新稿待选时，打开页面会先显示「待选」。选完一枚后，该卡片会从待选列表移出。可在「已改动」中复核草稿，或切到「全部」查看整批。点「详情与反馈」可回看之前的候选和反馈。

多个批次同时有待选稿时，默认显示「本轮待选」，每枚图标只出现一次。可以一起选版、复制清单、导出或保存。切换到来源批次可以查看同一份草稿和历史。

- **对话中评审**。只需回复采用、保留和重绘的名单，或粘贴「复制清单」的内容。助手负责对照批次和轮次录入，没提到的图标保留现状。
- **本机写入**。在仓库根目录运行 `npm run design -- serve`，访问 [127.0.0.1:8765](http://127.0.0.1:8765/)。点「保存结果」再点「确认写入记忆」。用 Ctrl+C 停止服务。
- **直接打开 HTML**。浏览器仅在本机保存草稿。点击「导出反馈 JSON」交给助手，或执行 `npm run design -- import <反馈文件>`。导出只包含当前批次有改动的条目。同批次已更新时先核对新记录，避免覆盖别人的选择。

保存只更新评审历史、设计画像、分类参考、风格锚点摘要和评审页。定稿的 SVG 由助手按项目流程同步。反馈会写入仓库，可能随文档公开，请只填写与设计相关的内容。

## 助手怎样准备和收尾

以下命令在仓库根目录执行，使用 Python 3 标准库。示例用 `fruit-study` 作为批次名。

1. 运行 `npm run design -- brief pear` 或 `npm run design -- brief 食物饮品`。先看设计者明确意见，再看历史定稿、退回原因和同类建议。挑 2–3 枚同类作品，包含一枚可能混淆的图标。
2. 在独立目录绘制候选。每枚至少有 A，可按需连续添加 B 至 J，每枚最多 10 版。超过 3 版时整行对比，窄屏自动换行。只想验证一个问题时，让其他因素保持一致。在现有图标写入 `svg/` 前登记批次，工具会自动保存当时的原版。

```text
候选目录/
  A/pear.svg
  B/pear.svg
  A/fruit-bowl.svg
  info.json
```

已有 ID 的中文名和分类自动读取。新 ID 通过 `info.json` 提供 `zh` 和现有的中文分类 `category`。`focus` 是评审提示。`contrast` 是可选的单项对照，要覆盖所有候选以及存在的原版。只有确实控制了其他变量时才填写。不要事后猜测某版胜出的原因。

```json
{
  "pear": {
    "focus": "比较果柄角度",
    "contrast": {
      "axis": "果柄方向",
      "values": {"old": "右倾", "A": "直立", "B": "左倾"}
    }
  },
  "fruit-bowl": {"zh": "水果碗", "category": "食物饮品"}
}
```

3. 运行 `npm run design -- prepare fruit-study <候选目录> --title 水果造型`。向设计者提供评审页，保留未选稿。每次收到反馈后，用本机服务或 `import` 写入。批次名用小写英文和短横线，后续独立改版建新批次。
4. 选择重绘后，把下一轮候选放进新目录，沿用原批次名执行 `prepare`。只放本轮退回的 ID。已定稿项目需要重新设计时另开批次。同轮改选保留原选择的历史，只算最新一票。
5. 运行 `npm run design -- export fruit-study <新的空目录路径>`，目标目录须尚未建立。将本批仍生效的定稿与 `svg/` 比较，只应用设计者确认的变化。新增 ID 同步登记和导出。按 [AGENTS.md](../AGENTS.md) 的固定顺序重建产物并完成测试，最后运行以下检查。

```bash
npm run design -- build
npm run design -- check
python3 -m unittest discover -s tests -p 'test_design_feedback.py'
```

CI 还用 `check --base <基准提交哈希>` 核对新增及变更的图标，每枚都应有对应的定稿。画像、分类和 `docs/design-review.html` 由工具生成。修改界面请编辑 `scripts/design-review.html`。手写的标杆点评与源码随定稿同步调整，锚点的 `feedback:start` 和 `feedback:end` 之间由工具维护。

## 录入对话反馈

`skills/naive-icons/reference/design-history.json` 保存批次和逐轮 SVG 快照。只记录设计者的明确选择，先核对批次、候选字母和轮次。按下例生成临时 JSON 后使用 `import`。`revision` 取该批次的修订号，早期批次省略时值为 1。只提交有变化的 ID。

```json
{
  "schema": 1,
  "batch": "fruit-study",
  "revision": 2,
  "decisions": {
    "pear": {
      "round": 1,
      "feedback": {"choice": "old", "note": "", "tags": [], "repeat": null}
    },
    "fruit-bowl": {
      "round": 1,
      "feedback": {"choice": "redo", "note": "碗口再宽一点", "tags": [], "repeat": false}
    }
  }
}
```

- `choice` 可为 `old`、`A` 至 `J` 中提供的方案或 `redo`。单候选的「新版」对应 `A`。新增没有原版。
- `note` 只存设计者意见。`tags` 只存明确勾选的理由，`redo` 不带采纳理由。未说明填空字符串和空数组。
- `repeat` 取 `true`、`false` 或 `null`。未核对时使用 `null`，不推断未重复。
- 设计者明确说明了可复用的偏好时，运行 `npm run design -- rule <全库或分类或ID> <主题> "<原意>"`。同范围同主题保留修改历史，只使用最新要求。不要把单次选版自动升级为规则。

跨批次导出的反馈使用 `schema: 2`，`batches` 数组里每项都是上面的单批次结构。使用相同的 `import` 命令即可。工具先检查全部批次，遇到过期或无效的选择时整份反馈都不会写入。

## 如何检验是否越来越接近设计意图

新增与重绘分别计算。首轮采纳率看第一次就选择候选的比例。平均追加轮次只看已定稿的任务。重复问题率只看明确核对过的轮次。分类最终采纳率看该类定稿中选择候选的比例。保留原版是有效偏好，能帮助识别哪些细节值得保留。

同一个 ID 的最新定稿只贡献一份偏好证据。单项对照仅在同一分类、相同维度和相同选项集合中汇总。跨批次不同 ID 的过半选择才给出下次优先尝试的建议。没有理由时只记录观察到的差异。涉及多个因素时，不把任何一个差异当作设计者的意图。
