import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const cli = join(import.meta.dirname, '..', 'src', 'cli.mjs');

test('uilo-ci runs existing scripts and skips missing steps', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'uilo-ci-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeFile(join(root, 'marker.txt'), '');
  await writeFile(
    join(root, 'package.json'),
    JSON.stringify({
      name: 'uilo-ci-demo',
      scripts: {
        'format:check': "node -e \"require('fs').appendFileSync('marker.txt', 'format:check\\n')\"",
      },
    }),
  );
  const output = execFileSync('node', [cli, '--root', root, '--lang', 'zh-CN'], {
    encoding: 'utf8',
  });
  assert.match(output, /执行：format:check/);
  assert.match(output, /跳过：lint/);
  assert.match(output, /CI 结果：通过/);
  assert.equal(await readFile(join(root, 'marker.txt'), 'utf8'), 'format:check\n');
});
