import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const exists = (p) => existsSync(new URL(p, root));
const slug = 'apolaris-guidelines';

test('renamed package retains its old release only in history', () => {
  assert.ok(exists('skills/' + slug + '/SKILL.md'), 'new skill folder is missing');
  assert.ok(!exists('skills/polaris-guidelines/SKILL.md'));
  const skill = read('skills/' + slug + '/SKILL.md');
  assert.match(skill, /^---\r?\nname: apolaris-guidelines\r?\n/);
  for (const marker of ['existing', 'Shopify Polaris', 'Audit report', 'Implementation report', 'Ledger example']) assert.ok(skill.includes(marker), marker);
});

test('portable prompt is available without the skill folder', () => {
  assert.ok(exists('PORTABLE-PROMPT.md'), 'portable prompt missing');
  assert.match(read('PORTABLE-PROMPT.md'), /audit.only/i);
});

test('each workflow fixture is local and individually gradable', () => {
  const scenarios = read('evals/scenarios.md').replace(/\r\n/g, '\n');
  for (const id of ['incident-dashboard','mobile-checkout','culture-landing','async-upload','trade-controls','layout-shift-localization','honest-product-story','already-good']) {
    const block = scenarios.split('## ' + id + '\n')[1]?.split('\n## ')[0];
    assert.ok(block, id);
    assert.ok(exists('evals/fixtures/' + id + '.html'), id);
    assert.ok((block.match(/^- \[ \]/gm) ?? []).length >= 3, id);
    assert.doesNotMatch(read('evals/fixtures/' + id + '.html'), /(?:src|href)="https?:/i);
  }
  assert.ok(exists('evals/discovery.md'));
});

test('compatibility docs distinguish native loading from manual context', () => {
  const docs = read('COMPATIBILITY.md');
  for (const client of ['Codex','Claude Code','Gemini CLI','Copilot','Cursor','Windsurf','JetBrains','Zed','OpenCode','Cline']) assert.ok(docs.includes(client), client);
  assert.match(docs, /PORTABLE-PROMPT\.md/);
  assert.match(docs, /not.*tested/i);
});
