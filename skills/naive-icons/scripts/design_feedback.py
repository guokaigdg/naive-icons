#!/usr/bin/env python3
"""Naive Icons 评审。保存候选、选择与反馈，图形源仍由 svg/ 工作流维护。"""
import argparse
import copy
import hmac
import json
import os
from pathlib import Path
import re
import secrets
import subprocess
import sys
import tempfile
import xml.etree.ElementTree as ET
from http.server import BaseHTTPRequestHandler, HTTPServer

import design_report as report
from search import PALETTE

ROOT = Path(__file__).resolve().parents[3]
REF = Path(__file__).resolve().parents[1] / 'reference'
HISTORY = REF / 'design-history.json'
PAGE = ROOT / 'docs/design-review.html'
TEMPLATE = ROOT / 'scripts/design-review.html'
HEADER = '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#2A2A2A" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">'
ID = re.compile('[a-z][a-z0-9]*(?:-[a-z0-9]+)*')
TAGS = ['轮廓完整', '更简洁', '结构真实', '容易辨认', '比例协调', '配色舒服', '更有质感', '手绘感自然']
ATTRS = set('d cx cy x y x1 x2 y1 y2 rx ry r width height fill stroke stroke-width stroke-linecap stroke-linejoin transform'.split())


def require(ok, message):
    if not ok:
        raise ValueError(message)


def read_json(path):
    return json.loads(path.read_text(encoding='utf-8'))


def catalog():
    sections = (REF / 'catalog.md').read_text(encoding='utf-8').split('## ')[1:]
    return {key: (name, section.split('（')[0]) for section in sections
            for key, name in re.findall(r'^\| `([a-z0-9-]+)` \| ([^|]+) \|', section, re.M)}


def check_text(value, limit, allow_empty=False):
    require(isinstance(value, str) and len(value) <= limit and (allow_empty or value.strip()),
            f'需要有效文字，最多 {limit} 字')


def check_svg(svg, key):
    require(isinstance(svg, str) and svg.startswith(HEADER + '\n') and svg.endswith('\n</svg>')
            and len(svg) < 50000 and '<!' not in svg and '<?' not in svg, 'SVG 根节点或格式错误')
    root = ET.fromstring(svg)
    require(len(root), '空白 SVG')
    for el in list(root.iter())[1:]:
        require(el.tag in {'{http://www.w3.org/2000/svg}' + t for t in
                           ('g', 'path', 'rect', 'line', 'circle', 'ellipse')}, '不支持的 SVG 元素')
        require(set(el.attrib) <= ATTRS, '不支持的 SVG 属性')
        for attr in ('stroke', 'fill'):
            color = el.get(attr, 'none')
            if color != 'none':
                require(color.upper() in PALETTE.values() or
                        (key == 'google-chrome' and color.upper() == '#4A8FD4'),
                        f'{key} 的 {attr}="{color}" 不在原有 10 色内')


def check_feedback(value, item, turn):
    require(isinstance(value, dict) and set(value) == {'choice', 'note', 'tags', 'repeat'}, '反馈字段错误')
    choices = list(turn['options']) + ['redo']
    if item['kind'] == 'redraw':
        choices.append('old')
    require(value['choice'] in choices, f"{item['id']} 不存在该版本")
    check_text(value['note'], 500, True)
    tags = value['tags']
    require(isinstance(tags, list) and all(t in TAGS for t in tags)
            and len(tags) == len(set(tags)), '未知或重复的偏好标签')
    require(not (value['choice'] == 'redo' and tags), '重绘请求不能带采纳理由')
    require(value['repeat'] is None or isinstance(value['repeat'], bool), '重复问题标记错误')


def validate(history, cats):
    require(history['schema'] == 1 and type(history['revision']) is int, '历史格式错误')
    for rule in history['rules']:
        for key in ('scope', 'key', 'text', 'source'):
            check_text(rule[key], 500)
    names, latest = set(), {}
    for batch in history['batches']:
        require(ID.fullmatch(batch['id']) and batch['id'] not in names and batch['items'], '批次为空或重名')
        names.add(batch['id'])
        check_text(batch['title'], 80)
        seen = set()
        for item in batch['items']:
            key = item['id']
            require(ID.fullmatch(key) and key not in seen, 'ID 不合法或重复')
            seen.add(key)
            check_text(item['zh'], 60)
            require(item['category'] in cats and item['kind'] in ('add', 'redraw'), f'{key} 分类或类型错误')
            require(item['rounds'] and (item['kind'] == 'redraw') == ('original' in item), f'{key} 原版错误')
            if 'original' in item:
                check_svg(item['original'], key)
            if key in latest:
                require(latest[key] and latest[key] == item.get('original'), f'{key} 应在原批次继续重绘，或先同步上次定稿')
            for n, turn in enumerate(item['rounds']):
                if n:
                    require(item['rounds'][n-1].get('feedback', {}).get('choice') == 'redo',
                            f'{key} 上一轮未要求重绘')
                options = turn['options']
                check_text(turn['focus'], 120, True)
                require(options and tuple(sorted(options)) == report.CANDIDATES[:len(options)],
                        f'{key} 需要从 A 开始连续编号的方案，最多到 J')
                if 'contrast' in turn:
                    contrast = turn['contrast']
                    require(isinstance(contrast, dict) and set(contrast) == {'axis', 'values'}, '对照项格式错误')
                    check_text(contrast['axis'], 30)
                    labels = set(options) | ({'old'} if 'original' in item else set())
                    values = contrast['values']
                    require(isinstance(values, dict) and set(values) == labels, f'{key} 请标明所有版本的差异')
                    for label in values.values():
                        check_text(label, 30)
                    require(len(set(values.values())) > 1, f'{key} 对照项需要至少两种取值')
                for svg in options.values():
                    check_svg(svg, key)
                require(len(set(options.values())) == len(options) and item.get('original') not in options.values(),
                        f'{key} 方案与原版或其他候选完全相同')
                for feedback in turn.get('superseded', []):
                    check_feedback(feedback, item, turn)
                if 'feedback' in turn:
                    check_feedback(turn['feedback'], item, turn)
            latest[key] = report.winner(item)
    return latest


def get_batch(history, key):
    for batch in history['batches']:
        if batch['id'] == key:
            return batch
    raise ValueError(f'找不到批次 {key}')


def prepare(history, meta, name, folder, title):
    """A/*.svg 必填。B 至 J 和 info.json 的逐项元数据可选。"""
    require(ID.fullmatch(name), '批次名使用英文小写和短横线')
    info = read_json(folder / 'info.json') if (folder / 'info.json').exists() else {}
    options = {}
    for file in folder.glob('[A-Z]/*.svg'):
        require(file.parent.name in report.CANDIDATES, f'{file.name} 的方案编号超出 A 至 J')
    for label in report.CANDIDATES:
        for file in sorted((folder / label).glob('*.svg')):
            require(ID.fullmatch(file.stem), f'非法文件名 {file.name}')
            options.setdefault(file.stem, {})[label] = file.read_text(encoding='utf-8')
    require(options and isinstance(info, dict) and set(info) <= set(options), '请检查 A/*.svg 与 info.json 的 ID')
    batch = next((b for b in history['batches'] if b['id'] == name), None)
    if batch is None:
        batch = {'id': name, 'title': title or name, 'items': []}
        history['batches'].append(batch)
    batch['revision'] = history['revision'] + 1
    existing = {i['id']: i for i in batch['items']}
    for key, variants in options.items():
        extra = info.get(key, {})
        require(isinstance(extra, dict) and set(extra) <= {'zh', 'category', 'focus', 'contrast'}, f'{key} 元数据错误')
        if key in existing:
            item = existing[key]
            require(report.choice(item) == 'redo', f'{key} 未要求继续重绘')
        else:
            item = {'id': key, 'rounds': []}
            if key in meta:
                zh, cat = meta[key]
                item.update(kind='redraw', zh=zh, category=cat,
                            original=(ROOT / 'svg' / (key + '.svg')).read_text(encoding='utf-8'))
            else:
                require(not (ROOT / 'svg' / (key + '.svg')).exists(), f'{key} 的目录未同步')
                item.update(kind='add', zh=extra.get('zh'), category=extra.get('category'))
            batch['items'].append(item)
        item['rounds'].append({'options': variants, 'focus': extra.get('focus', '')})
        if 'contrast' in extra:
            item['rounds'][-1]['contrast'] = extra['contrast']


def apply_feedback(history, payload):
    """仅允许当前修订的已知候选。先在副本上完整验证，再由调用方统一写盘。"""
    parts = [payload]
    if isinstance(payload, dict) and payload.get('schema') == 2:
        parts = payload.get('batches')
        require(set(payload) == {'schema', 'batches'} and isinstance(parts, list) and parts,
                '跨批次反馈格式错误')
    result = copy.deepcopy(history)
    latest = {i['id']: i for b in result['batches'] for i in b['items']}
    seen = set()
    for part in parts:
        require(isinstance(part, dict) and isinstance(part.get('batch'), str)
                and part['batch'] not in seen, '评审批次缺失或重复')
        seen.add(part['batch'])
        apply_batch(result, part, latest)
    require(history != result, '所有选择已记录')
    result['revision'] += 1
    return result


def apply_batch(result, payload, latest):
    require(isinstance(payload, dict) and set(payload) == {'schema', 'revision', 'batch', 'decisions'}
            and payload['schema'] == 1, '不是有效的评审结果')
    batch = get_batch(result, payload['batch'])
    require(payload['revision'] == batch.get('revision', 1), '本批已更新，请刷新页面并核对选择')
    items = {i['id']: i for i in batch['items']}
    changes = payload['decisions']
    require(isinstance(changes, dict) and changes, '没有待保存的选择')
    changed = False
    for key, row in changes.items():
        require(key in items and items[key] is latest[key], f'{key} 不在本批次或已有更新批次')
        item = items[key]
        require(isinstance(row, dict) and set(row) == {'round', 'feedback'}
                and row['round'] == len(item['rounds']), f'{key} 轮次不匹配')
        turn = item['rounds'][-1]
        value = row['feedback']
        check_feedback(value, item, turn)
        if turn.get('feedback') == value:
            continue
        if 'feedback' in turn:
            turn.setdefault('superseded', []).append(turn['feedback'])
        turn['feedback'] = value
        changed = True
    if changed:
        batch['revision'] = result['revision'] + 1


def dumps(value):
    return json.dumps(value, ensure_ascii=False, indent=2) + '\n'


def build(history):
    meta = catalog()
    validate(history, {c for _, c in meta.values()})
    svgs = read_json(REF.parent / 'scripts/icons.json')
    require(set(svgs) == set(meta), '请先同步 Skill 图标数据')
    profile, categories, dashboard = report.generate(history, meta, svgs)
    anchors_path = REF / 'style-anchors.md'
    anchors = anchors_path.read_text(encoding='utf-8')
    start, end = '<!-- feedback:start -->', '<!-- feedback:end -->'
    require(anchors.count(start) == anchors.count(end) == 1 and anchors.index(start) < anchors.index(end),
            '缺少风格锚点的记录区')
    anchors = anchors.split(start)[0] + start + '\n' + report.summary(history) + '\n' + end + anchors.split(end)[1]
    data = dict(history=history, stats=dashboard, tags=TAGS, candidates=report.CANDIDATES)
    encoded = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
    template = TEMPLATE.read_text(encoding='utf-8').replace(
        '<!--LOGO-->', (ROOT / 'assets/logo.svg').read_text(encoding='utf-8'))
    require(template.count('<!--DATA-->') == 1, '评审模板缺少数据占位符')
    return {REF / 'designer-profile.md': profile, REF / 'category-styles.md': categories, anchors_path: anchors,
            PAGE: template.replace('<!--DATA-->', encoded)}


def persist(history, previous=None):
    outputs = build(history)
    if previous is not None:
        outputs[HISTORY] = dumps(history)
    with tempfile.TemporaryDirectory(dir=ROOT) as tmp:
        pending = []
        for path, content in outputs.items():
            if path.exists() and path.read_text(encoding='utf-8') == content:
                continue
            scratch = Path(tmp) / path.name
            scratch.write_text(content, encoding='utf-8')
            pending.append((scratch, path))
        if previous is not None:
            require(read_json(HISTORY)['revision'] == previous, '另一窗口已更新，请刷新')
        for scratch, path in pending:
            os.replace(scratch, path)


def check(history, base=None):
    for path, text in build(history).items():
        require(path.exists() and path.read_text(encoding='utf-8') == text, f'{path.name} 过期，请运行 npm run design -- build')
    accepted, _ = report.evidence(history)
    sources = read_json(REF.parent / 'scripts/icons.json')
    changed = set()
    for key, (_, item) in accepted.items():
        path = ROOT / 'svg' / (key + '.svg')
        selected = report.winner(item)
        if sources.get(key) != selected or not path.is_file() or path.read_bytes() != selected.encode('utf-8'):
            changed.add(key)
    if base and base.strip('0'):
        require(re.fullmatch('[a-f0-9]{7,40}', base), '请使用基准提交的哈希')
        paths = subprocess.check_output(['git', 'diff', '--no-renames', '--name-only', '--diff-filter=AM', base, '--', 'svg/'],
                                        cwd=ROOT, text=True)
        changed.update(Path(path).stem for path in paths.splitlines()
                       if path.endswith('.svg') and Path(path).stem not in accepted)
    require(not changed, '以下图标缺少定稿或与定稿不符，请核对评审记录与图形源：' + ', '.join(sorted(changed)))
    print(f'设计记忆已同步 · {len(sources)} 枚图标 · {len(accepted)} 枚有选版记录')


def brief(history, key, meta):
    recorded = {i['id']: i['category'] for b in history['batches'] for i in b['items']}
    cat = meta.get(key, ('', recorded.get(key, key)))[1]
    require(cat in {c for _, c in meta.values()}, '请输入现有 ID 或中文分类')
    data = report.generate(history, meta, read_json(REF.parent / 'scripts/icons.json'))[2]
    entry = next(x for x in data['categories'] if x['category'] == cat)
    print(f'{cat} · {entry["count"]} 枚 · 图形元素中位数 {entry["shapes"]:g}')
    for rule in data['rules']:
        if rule['scope'] in ('全库', key, cat):
            print(rule['scope'], rule['key'], rule['text'])
    print('同类观察', entry['tip'], '参考', *entry['refs'])
    accepted, _ = report.evidence(history)
    print('已选版本', *(f'{k}={report.choice(i)}' for k, (_, i) in accepted.items() if i['category'] == cat))
    print('版本差异', report.delta_text(entry['comparison']))
    for text in entry['contrasts']:
        print('选版倾向（待验证）', text)
    for pref in entry['preferences']:
        print(pref['level'], pref['tag'], *pref['ids'])
    for b in history['batches']:
        for i in b['items']:
            if i['category'] != cat:
                continue
            for n, turn in enumerate(i['rounds'], 1):
                f = turn.get('feedback', {})
                if f.get('note') or f.get('choice') == 'redo' or key == i['id']:
                    print(b['id'], i['id'], f'第 {n} 轮', f.get('choice', '待选'),
                          '设计者备注', f.get('note') or '未说明', *f.get('tags', []))


def serve(port):
    # 仅提供评审页和显式确认的反馈写入，不暴露仓库目录。
    token = secrets.token_urlsafe(32)
    host = f'127.0.0.1:{port}'

    class Handler(BaseHTTPRequestHandler):
        def respond(self, status, body, content_type='text/plain'):
            data = body.encode('utf-8')
            self.send_response(status)
            self.send_header('Content-Type', content_type + '; charset=utf-8')
            self.send_header('Cache-Control', 'no-store')
            self.send_header('X-Frame-Options', 'DENY')
            self.send_header('Content-Length', str(len(data)))
            self.end_headers()
            self.wfile.write(data)

        def do_GET(self):
            if self.headers.get('Host') != host or self.path != '/':
                return self.send_error(404)
            html = PAGE.read_text(encoding='utf-8')
            self.respond(200, html.replace('name="session" content=""', f'name="session" content="{token}"', 1),
                         'text/html')

        def do_POST(self):
            if (self.path != '/feedback' or self.headers.get('Host') != host
                    or self.headers.get('Origin') != 'http://' + host
                    or self.headers.get_content_type() != 'application/json'
                    or not hmac.compare_digest(self.headers.get('X-Review-Key', '').encode(), token.encode())):
                return self.send_error(403)
            try:
                size = int(self.headers.get('Content-Length', '0'))
                require(0 < size <= 4000000, '反馈长度错误')
                history = read_json(HISTORY)
                updated = apply_feedback(history, json.loads(self.rfile.read(size)))
                persist(updated, history['revision'])
            except (KeyError, TypeError, ValueError, ET.ParseError) as exc:
                return self.respond(400, str(exc))
            self.respond(200, '已保存')

    with HTTPServer(('127.0.0.1', port), Handler) as server:
        print(f'本机评审 http://{host}/  ·  Ctrl+C 退出', flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest='command', required=True)
    sub.add_parser('build', help='刷新画像、分类与离线评审页')
    sub.add_parser('check', help='检查记忆和选版同步').add_argument('--base', help='校验相对该提交修改的图标')
    sub.add_parser('brief', help='绘制前查找同类偏好').add_argument('key', help='图标 ID 或中文分类')
    sub.add_parser('serve', help='本机评审并写回设计记忆').add_argument('--port', type=int, default=8765)
    sub.add_parser('import', help='导入离线反馈 JSON').add_argument('file', type=Path)
    propose = sub.add_parser('prepare', help='创建评审批次或追加退回的下一轮')
    propose.add_argument('batch')
    propose.add_argument('folder', type=Path)
    propose.add_argument('--title')
    rule = sub.add_parser('rule', help='记录设计者明确要求，同范围同主题以最新为准')
    rule.add_argument('scope', help='全库、分类或图标 ID')
    rule.add_argument('key', help='偏好主题')
    rule.add_argument('text')
    export = sub.add_parser('export', help='将定稿 SVG 导出到新目录')
    export.add_argument('batch')
    export.add_argument('folder', type=Path)
    args = parser.parse_args()
    history = read_json(HISTORY)
    meta = catalog()
    revision = history['revision']
    if args.command == 'check':
        return check(history, args.base)
    if args.command == 'brief':
        return brief(history, args.key, meta)
    if args.command == 'serve':
        require(1 <= args.port <= 65535, '端口范围错误')
        persist(history)
        return serve(args.port)
    if args.command == 'build':
        return persist(history)
    if args.command == 'export':
        validate(history, {c for _, c in meta.values()})
        items = get_batch(history, args.batch)['items']
        accepted, _ = report.evidence(history)
        ready = [i for i in items if report.winner(i) and accepted[i['id']][1] is i]
        require(ready, '没有可导出的定稿')
        args.folder.mkdir(parents=True, exist_ok=False)
        for i in ready:
            (args.folder / (i['id'] + '.svg')).write_text(report.winner(i), encoding='utf-8')
        print(f'已导出 {len(ready)} 枚，未修改 svg/。')
        return
    if args.command == 'import':
        history = apply_feedback(history, read_json(args.file))
    elif args.command == 'prepare':
        prepare(history, meta, args.batch, args.folder, args.title)
    elif args.command == 'rule':
        scopes = {'全库', *meta, *(cat for _, cat in meta.values())}
        scopes.update(i['id'] for b in history['batches'] for i in b['items'])
        require(args.scope in scopes, '未知的偏好范围')
        history['rules'].append(dict(scope=args.scope, key=args.key, text=args.text, source='设计者明确要求'))
    history['revision'] = revision + 1
    persist(history, revision)
    print(f'已更新设计记忆 v{revision + 1} 和 docs/design-review.html，未修改 svg/。')


if __name__ == '__main__':
    try:
        main()
    except (KeyError, TypeError, ValueError, ET.ParseError, OSError) as error:
        sys.exit(f'评审失败 · {error}')
