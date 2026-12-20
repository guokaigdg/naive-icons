"""检查所有 React 图标是否与 SVG 源和 emit.py 模板一致，不修改工作区。"""
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'skills' / 'naive-icons' / 'scripts'))
import emit  # noqa: E402


def main():
    src = ROOT / 'src'
    expected = set()
    stale = []
    for svg in sorted((ROOT / 'svg').glob('*.svg')):
        root, body = emit.split_svg(svg.read_text(encoding='utf-8'))
        if root is None:
            raise SystemExit(f'{svg.name} 格式异常')
        path = src / (emit.component_name(svg.stem) + '.tsx')
        expected.add(path)
        if not path.exists() or path.read_bytes() != emit.render_tsx(svg.stem, body).encode():
            stale.append(svg.stem)

    extra = set(src.glob('*Icon.tsx')) - expected - {src / 'createIcon.tsx'}
    if stale:
        print('请重新生成：python3 skills/naive-icons/scripts/emit.py', *stale, '-f tsx -o src/')
    if extra:
        print('缺少对应 SVG 源的组件：', *sorted(extra))
    if stale or extra:
        return 1
    print(f'✓ React 组件已是最新（{len(expected)} 枚）')
    return 0


if __name__ == '__main__':
    sys.exit(main())
