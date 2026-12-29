const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '..', 'script.js'), 'utf8');
const match = source.match(/function escapeHtml\(value\) \{[\s\S]*?\n\}/);
assert.ok(match, 'escapeHtml must remain defined');
const escapeHtml = vm.runInNewContext(`(${match[0]})`);

test('escapeHtml encodes markup and quote characters for print HTML', () => {
  assert.equal(escapeHtml(`<img src=x onerror='alert(1)'>&`), '&lt;img src=x onerror=&#39;alert(1)&#39;&gt;&amp;');
});

test('escapeHtml preserves ordinary SSCC text', () => {
  assert.equal(escapeHtml('003456789012345675'), '003456789012345675');
});
