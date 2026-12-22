// Tests for site/gene-search.js against the built data page.
// Run: python3 tools/build-exports.py && node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const ctx = {};
vm.runInNewContext(readFileSync(new URL('../site/gene-search.js', import.meta.url), 'utf8') + ';this.S = CMTGeneSearch;', ctx);
const S = ctx.S;

// Rows from the built page: [table, gene, prepared search text].
const page = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
const aliases = JSON.parse(readFileSync(new URL('../site/gene-aliases.json', import.meta.url), 'utf8'));
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const rows = [];
for (const [table, re] of [['main', /<table id="genes">([\s\S]*?)<\/table>/], ['additional', /<table id="candidates-table">([\s\S]*?)<\/table>/]]) {
  for (const m of page.match(re)[1].matchAll(/<tr data-search="([^"]*)"[^>]*>\s*<th scope="row">([^<]+)<\/th>/g)) {
    const gene = decode(m[2]);
    rows.push([table, gene, S.prepare(decode(m[1]) + ' ' + (aliases[gene] || []).join(' '))]);
  }
}
const corpus = rows.map((r) => r[2]);
const find = (query, table = 'main') => {
  const t = S.matcher(query, corpus);
  return rows.filter((r) => r[0] === table && t(r[2])).map((r) => r[1]);
};

test('page has both tables', () => {
  assert.equal(rows.filter((r) => r[0] === 'main').length, 72);
  assert.ok(rows.filter((r) => r[0] === 'additional').length > 50);
});
test('ratings and trials are searchable (#40)', () => {
  assert.equal(find('Definitive').length, 52);
  assert.ok(find('trial').length >= 10);
});
test('subtypes in the additional table are found (#41)', () => {
  assert.deepEqual(find('CMT4D'), []);
  assert.deepEqual(find('CMT4D', 'additional'), ['NDRG1']);
});
test('spacing, hyphens, and older names (#42)', () => {
  const cmt1a = find('cmt1a');
  for (const q of ['CMT 1A', 'CMT-1A', 'Charcot-Marie-Tooth disease type 1A']) assert.deepEqual(find(q), cmt1a, q);
  assert.deepEqual(find('HMSN I'), find('CMT1'));
  assert.deepEqual(find('HMSN1'), find('CMT1'));
  assert.deepEqual(find('Dejerine-Sottas'), find('DSS'));
  assert.deepEqual(find('HSAN III'), find('HSAN3'));
  assert.ok(find('DI-CMT').length > 0);
  assert.ok(find('PMP22 duplication').includes('PMP22'));
});
test('matches start at a word', () => {
  assert.deepEqual(find('SORD'), ['SORD']);
  assert.deepEqual(find('SEPT9'), ['SEPTIN9']);
  assert.ok(find('AR').length < 72);
});
test('several words narrow the search', () => {
  assert.ok(find('recessive definitive').length < find('recessive').length);
  assert.deepEqual(find('xyzzy'), []);
  assert.equal(S.matcher('  ', corpus), null);
});
