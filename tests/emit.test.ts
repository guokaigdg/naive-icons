import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, expect, it } from 'vitest';

// 独立样本始终同时覆盖根描边、显式墨色描边和不同宽度的彩色描边。
const dir = mkdtempSync(join(tmpdir(), 'naive-emit-'));
const script = join(dir, 'emit.py');
beforeAll(() => {
  copyFileSync('skills/naive-icons/scripts/emit.py', script);
  const sample = [
    '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#2A2A2A" stroke-width="3.5">',
    '<circle cx="24" cy="24" r="16" stroke="#2A2A2A" stroke-width="3.5"/>',
    '<path d="M16 24H32" stroke="#E76F51" stroke-width="4"/>',
    '</svg>',
  ].join('\n');
  writeFileSync(join(dir, 'icons.json'), JSON.stringify({ sample }));
});
afterAll(() => rmSync(dir, { recursive: true, force: true }));

function emit(format: string, ...args: string[]) {
  return execFileSync('python3', [
    script, 'sample', '-f', format, ...args,
  ], { encoding: 'utf8' });
}

it.each(['svg', 'html', 'json'])('%s 同时更新根节点与内层，保留彩色描边', (format) => {
  const output = emit(format, '--size', '32', '--color', 'red', '--stroke-width', '7');
  const svg = format === 'json' ? JSON.parse(output).svg : output;
  expect(svg).toContain('width="32" height="32"');
  expect(svg.match(/stroke="red" stroke-width="7"/g)).toHaveLength(2);
  expect(svg).toContain('stroke="#E76F51" stroke-width="8"');
});

it('JSX 保留默认墨色描边，允许零尺寸和零描边', () => {
  expect(emit('jsx').split('\n')[0]).toContain('stroke="#2A2A2A" strokeWidth={3.5}');
  const jsx = emit('jsx', '--size', '0', '--stroke-width', '0');
  expect(jsx).toContain('width={0} height={0}');
  expect(jsx.match(/strokeWidth=(?:\{0\}|"0")/g)).toHaveLength(3);
});
