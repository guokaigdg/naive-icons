"""从已确认的选择生成设计画像。库内统计、候选差异和设计者意见分别计算。"""
from collections import Counter, defaultdict
from statistics import median
import re
import xml.etree.ElementTree as ET

CANDIDATES = tuple("ABCDEFGHIJ")

# 对照 style-anchors.md。每类给出一个值得先试的判断和一组参照。
GUIDES = {
    '界面基础': ('check check-circle check-square', '保留符号倾角，换底色时调整内符明暗。灰度下检查状态。'),
    '操作': ('search zoom-in zoom-out', '让动作占用主要留白，缩小后仍能辨出加号和减号。'),
    '文件与媒体': ('file file-plus file-check', '保留折角，让正文位置留给状态符号。'),
    '导航方位': ('arrow-up arrow-up-circle chevron-up', '突出尖端朝向，圆框内给箭头留出间隙。'),
    '通信': ('mail mail-plus mail-check', '封口线保持完整，角标避开结构交点。'),
    '自然天气': ('cloud-sun cloud-moon cloud-rain', '按日月或降水的位置移动云，整体重心居中。'),
    '动物': ('dog bear rabbit', '先画识别度高的耳、吻或尾部，再安排五官。'),
    '食物饮品': ('apple peach pear', '靠果颈、凹口和外形区分品种，保留自然起伏。'),
    '金融': ('receipt coupon invoice', '用票边和缺口区分单据，金额与状态避免堆小字。'),
    '日常物品': ('bucket lock lock-open', '把手、锁环等开口要清晰，让人看懂使用方式。'),
    '办公': ('memo notebook sticky-note', '夹子、装订孔或翘角交代用途，纸面少画字。'),
    '设备硬件': ('laptop tablet smartphone', '用屏幕比例、铰链和底座区分设备。'),
    '建筑场所': ('cottage barn bakery', '优先区分屋顶轮廓和入口，再补最能代表用途的标记。'),
    '工具': ('axe clamp chisel', '保留刃口、开口和受力连接，检查握持位置。'),
    '健康医疗': ('medicine-bottle iv-drip test-tube', '看瓶肩、挂架和管口能否区分用途，再安排内符和液面。'),
    '运动': ('soccer basketball badminton', '用拼片、弧线或羽裙区分器材，缩小时看最有辨识度的结构是否清晰。'),
    '交通工具': ('van ambulance pickup-truck', '先画车顶、顶灯或货斗，再检查车轮与车身的连接。'),
    '表情': ('wink laugh neutral', '共用脸形，用眉眼开合和嘴角表达情绪，遮住腮红再看。'),
    'AI 智能': ('generate image-generation voice-prompt', '对照独立的四角星、山景和麦克风，检查主体和星芒的间距。'),
    '开发部署': ('cli code-review deploy', '通过光标、勾或方向让人看懂操作，省略小字。'),
}
KINDS = {'redraw': '重绘', 'add': '新增'}


def choice(item):
    return item['rounds'][-1].get('feedback', {}).get('choice')


def winner(item):
    key = choice(item)
    if key == 'old':
        return item['original']
    return item['rounds'][-1]['options'].get(key)


def features(svg):
    nodes = [e for e in ET.fromstring(svg).iter() if e.tag.split('}')[-1] not in ('svg', 'g')]
    fills = {e.get('fill') for e in nodes} - {None, 'none'}
    return len(nodes), len(fills)


def ratio(n, total):
    return f'{100*n/total:.1f}%（{n}/{total}）' if total else '—'


def metrics(items):
    first = [i['rounds'][0]['feedback']['choice'] for i in items if 'feedback' in i['rounds'][0]]
    resolved = [i for i in items if winner(i)]
    repeats = [r['feedback']['repeat'] for i in items for r in i['rounds']
               if r.get('feedback', {}).get('repeat') is not None]
    revisions = sum(len(i['rounds']) - 1 for i in resolved)
    return dict(total=len(items), pending=sum(not choice(i) for i in items),
                redo=sum(choice(i) == 'redo' for i in items),
                adopted=sum(choice(i) in CANDIDATES for i in items),
                kept=sum(choice(i) == 'old' for i in items),
                first=ratio(sum(c in CANDIDATES for c in first), len(first)),
                extra=f'{revisions/len(resolved):.2f}' if resolved else '—',
                repeat=ratio(sum(repeats), len(repeats)),
                rate=ratio(sum(choice(i) != 'old' for i in resolved), len(resolved)))


def active_rules(history):
    return list({(r['scope'], r['key']): r for r in history['rules']}.values())


def safe(text):
    # 设计者备注是数据，不能写成新的 Markdown 标题、HTML 或链接。
    return re.sub(r'([\\`*_[\]<>|#])', r'\\\1', ' '.join(text.splitlines()))


def evidence(history):
    """按 ID 取最新定稿。一次多人选版或反复改选都不会增加独立批次数。"""
    accepted, notes = {}, defaultdict(list)
    for b in history['batches']:
        for item in b['items']:
            key = item['id']
            for n, turn in enumerate(item['rounds'], 1):
                result = turn.get('feedback')
                if result and result['note']:
                    notes[item['category']].append(dict(id=key, batch=b['id'], turn=n, **result))
            if winner(item):
                accepted[key] = (b['id'], item)
    return accepted, notes


def preferences(accepted):
    ids, batches = defaultdict(list), defaultdict(set)
    for batch, item in accepted.values():
        for tag in item['rounds'][-1]['feedback']['tags']:
            ids[tag].append(item['id'])
            batches[tag].add(batch)
    return [dict(tag=t, ids=ids[t], batches=len(batches[t]),
                 level='多批次重复' if len(batches[t]) > 1 else '单批选择')
            for t in sorted(ids, key=lambda k: (-len(batches[k]), -len(ids[k]), k))]


def comparison(accepted):
    # 多候选时每枚只有一票，与其他方案的中位数比较，保留原版也同等计入。
    counts = [[0, 0, 0], [0, 0, 0]]
    for _, item in accepted.values():
        other = list(item['rounds'][-1]['options'].values())
        if 'original' in item:
            other.append(item['original'])
        other.remove(winner(item))
        if not other:
            continue
        for row, value, peers in zip(counts, features(winner(item)), zip(*map(features, other))):
            mid = median(peers)
            row[0 if value < mid else 2 if value > mid else 1] += 1
    return counts


def delta_text(counts):
    return '、'.join(f'{name} {a}/{b}/{c}' for name, (a, b, c) in
                    zip(('图形元素', '填充色种类'), counts)) + '（比同轮其他版本少 / 相同 / 多）'


def contrasts(accepted):
    """同一题材、同一比较项、同一组取值才合并。每个图标只投一票。"""
    votes = defaultdict(list)
    for batch, item in accepted.values():
        pair = item['rounds'][-1].get('contrast')
        if pair:
            labels = tuple(sorted(set(pair['values'].values())))
            votes[pair['axis'], labels].append((batch, pair['values'][choice(item)]))
    result = []
    for (axis, labels), rows in votes.items():
        counts = Counter(value for _, value in rows)
        distribution = '、'.join(f'{label} {counts[label]}' for label in labels)
        top, n = counts.most_common(1)[0]
        repeated = len({batch for batch, value in rows if value == top}) > 1
        advice = f'下次可先试{top}' if repeated and n * 2 > len(rows) else '继续对照'
        result.append(f'{axis} · {distribution} · {advice}')
    return result


def summary(history):
    recent = max(history['batches'], key=lambda b: b.get('revision', 1))
    items = recent['items']
    m = metrics(items)
    return (f"设计记忆 v{history['revision']} · 最近更新批次 `{recent['id']}` · 采用候选 {m['adopted']} · "
            f"保留原版 {m['kept']} · 待选 {m['pending']} · 退回 {m['redo']}。\n"
            "先看[设计者画像](designer-profile.md)与[分类选版和反馈](category-styles.md)。"
            "同一图标有多次记录时，优先使用最新明确选择。")


def generate(history, meta, svgs):
    accepted, notes = evidence(history)
    rules = active_rules(history)
    items = [i for b in history['batches'] for i in b['items']]
    groups = defaultdict(list)
    for key, (_, cat) in meta.items():
        groups[cat].append(key)
    stats = {k: features(v) for k, v in svgs.items()}
    def med(keys):
        return tuple(median(col) for col in zip(*(stats[k] for k in keys)))
    by_kind = {k: metrics([i for i in items if i['kind'] == k]) for k in KINDS}
    signals = preferences(accepted)
    delta = comparison(accepted)
    header = '<!-- design_feedback.py build 生成。请通过评审记录更新。 -->\n'
    profile = ['# 设计者审美画像', header, '## 设计者明确要求', '']
    profile += [f"- **{safe(r['scope'])} · {safe(r['key'])}**　{safe(r['text'])}" for r in rules]
    profile += ['', '## 选版证据', '',
                f'累计 {len(history["batches"])} 批，{len(accepted)} 枚有明确选版。按 ID 使用最新定稿，待选稿与退回稿不参与偏好推断。',
                '先遵循最新明确要求，再看相同题材的重复选择、单次选择和全库统计。局部要求只作用于对应范围。',
                '下表来自主动勾选的理由。跨批次、不同图标都出现的偏好优先验证，不能自动变成硬性规则。', '']
    profile += [f"- {t['tag']} · {t['level']} · {len(t['ids'])} 枚 / {t['batches']} 批 · " +
                '、'.join(t['ids'][:5]) for t in signals] or ['尚无标注理由，保留选版事实。']
    profile += ['', '## 画法观察', '',
                '起稿时试用饱满的粗墨轮廓、少量平涂和一处有用途的对比色。按物体结构决定视角，按同类图标决定细节密度。用 16px 辨认、24px 对比体量、48px 检查遮挡。',
                f'全库 {len(svgs)} 枚，图形元素中位数 {med(stats)[0]:g}，实色填充种类中位数 {med(stats)[1]:g}。见[分类参考](category-styles.md)。', '',
                '比较同轮定稿与其他版本的中位数。仅有一个版本时跳过。图形元素不含容器，填色不含描边。差异描述画法，选择原因以设计者反馈为准。', '',
                '| 定稿相对其他版本 | 更少 | 相同 | 更多 |', '|---|---:|---:|---:|']
    profile += [f'| {name} | {a} | {b} | {c} |' for name, (a, b, c) in zip(('图形元素', '填充色种类'), delta)]
    profile += ['', '## 评审统计', '', '| 类型 | 首轮采纳 | 平均追加轮次 | 重复问题 | 最终采用候选 | 保留原版 | 待选 | 待重绘 |',
                '|---|---|---|---|---|---|---|---|']
    for k, m in by_kind.items():
        profile.append(f"| {KINDS[k]} | {m['first']} | {m['extra']} | {m['repeat']} | {m['rate']} | {m['kept']} | {m['pending']} | {m['redo']} |")
    profile += ['', '首轮采纳率按首次评审选择候选方案的比例计算，保留原版和退回均计入分母。追加轮次只对已定稿项目计算。重复问题率仅统计明确标注是否重犯的评审轮次。最终采纳率为采用候选占全部定稿的比例。空白数据以「—」表示。',
                '每批每枚算一次任务。首批 95 枚按这次可核实的对比记录起算，不追算早期修改。', '',
                '下次绘制请读[分类参考](category-styles.md)、[风格锚点](style-anchors.md)和[设计规范](design-spec.md)第 10 节。']
    categories = ['# 分类风格与选版', header, '各分类的数量与中位数来自当前图标库。先试的画法来自同类观察。设计者备注仅供对应案例参考。', '']
    rows = []
    for cat, keys in groups.items():
        local = {k: v for k, v in accepted.items() if v[1]['category'] == cat}
        refs, tip = GUIDES.get(cat, (' '.join(keys[:3]), '从同类作品中选取接近且容易混淆的对象并排检查。'))
        shapes, colors = med(keys)
        rec = dict(category=cat, count=len(keys), shapes=shapes, colors=colors, refs=refs.split(),
                   comparison=comparison(local), contrasts=contrasts(local),
                   tip=tip, preferences=preferences(local), notes=notes[cat][-6:],
                   metrics={k: metrics([i for i in items if i['category'] == cat and i['kind'] == k]) for k in KINDS})
        rows.append(rec)
        categories.extend([f'## {cat}', '', f'{len(keys)} 枚，图形元素中位数 {shapes:g}，填充色种类中位数 {colors:g}。',
                           f'可以先试 · {tip}  对照 ' + '、'.join(f'`{x}`' for x in rec['refs']) + '。'])
        for rule in rules:
            if rule['scope'] == cat or rule['scope'] in keys:
                categories.append(f"- 明确要求 · {safe(rule['scope'])} · {safe(rule['text'])}")
        for kind, label in KINDS.items():
            m = rec['metrics'][kind]
            categories.append(f"- {label} · 首轮采纳 {m['first']} · 最终采纳 {m['rate']} · 待选 {m['pending']} · 待重绘 {m['redo']}")
        for label, old in [('采用候选', False), ('保留原版', True)]:
            names = [f'`{key}`' for key, (_, i) in local.items() if (choice(i) == 'old') == old]
            if names:
                categories.append(f'- {label} · ' + '、'.join(names))
        for t in rec['preferences']:
            categories.append(f"- {t['level']} · {t['tag']} · " + '、'.join(t['ids']))
        if sum(rec['comparison'][0]):
            categories.append('- 版本差异 · ' + delta_text(rec['comparison']))
        for text in rec['contrasts']:
            categories.append('- 单项对照（待验证） · ' + safe(text))
        for n in rec['notes']:
            categories.append(f"- 备注 · `{n['id']}` · {n['batch']} 第 {n['turn']} 轮 {n['choice']} · {safe(n['note'])}")
        categories.append('')
    batches = [dict(title=b['title'], id=b['id'], metrics={
        k: metrics([i for i in b['items'] if i['kind'] == k]) for k in KINDS
    }) for b in history['batches']]
    return '\n'.join(profile) + '\n', '\n'.join(categories), dict(kinds=by_kind, categories=rows, batches=batches,
        rules=rules, preferences=signals, comparison=delta, accepted=len(accepted), total=len(meta))
