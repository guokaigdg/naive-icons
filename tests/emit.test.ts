import { execFileSync } from 'node:child_process';
import { expect, it } from 'vitest';

function emit(format: string, ...args: string[]) {
  return execFileSync('python3', [
    'skills/naive-icons/scripts/emit.py', 'alert-circle', '-f', format, ...args,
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
