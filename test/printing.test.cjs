const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const read = (name) => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
const script = read('script.js');
const page = read('index.html');

test('copy buttons print immediately', () => {
  for (const quantity of [1, 5, 10, 20]) {
    assert.ok(page.includes(`onclick="printCopies(${quantity})"`), `button ${quantity}`);
  }
  assert.doesNotMatch(page + script, /addToCopies|accumulatedCopies/);
});

test('every page handler and element the script uses exists', () => {
  for (const [, name] of page.matchAll(/onclick="(\w+)\(/g)) {
    assert.match(script, new RegExp(`function ${name}\\(`), name);
  }
  for (const [, id] of script.matchAll(/getElementById\('([^']+)'\)/g)) {
    assert.ok(page.includes(`id="${id}"`), id);
  }
});

test('labels keep the size and symbols already used in the warehouse', () => {
  assert.match(script, /size: 50mm 30mm;/);
  assert.match(script, /width: 24mm;\s+height: 24mm;/);
  assert.match(script, /font-size: 16pt;/);
  const symbols = script.match(/uniqueSymbols = \[(.*)\]/)[1].split(',').length;
  assert.equal(symbols, 20);
});

test('both languages have the same texts', () => {
  const [en, de] = script.split('\n  de: {').map((part) => [...part.matchAll(/^    '?([\w-]+)'?: '/gm)].map((m) => m[1]));
  assert.deepEqual(en.sort(), de.sort());
});

test('page and offline cache use the same file versions', () => {
  const worker = read('service-worker.js');
  const version = worker.match(/const VERSION = '(\d+)'/)[1];
  const files = [...page.matchAll(/(?:href|src)="([\w.-]+\.(?:js|css))(\?[^"]*)?"/g)];
  assert.deepEqual(files.map((m) => m[1]).sort(), ['qrcode.min.js', 'script.js', 'styles.css']);
  assert.ok(page.includes(`register('./service-worker.js?v=${version}')`), 'worker address');
  for (const [, name, query] of files) {
    assert.equal(query, `?v=${version}`, name);
    assert.ok(worker.includes(`./${name}?v=\${VERSION}`), name);
  }
});
