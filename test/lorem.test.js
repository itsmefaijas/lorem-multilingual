const test = require('node:test');
const assert = require('node:assert/strict');
const L = require('../lorem.js');
test('deterministic with seed', () => {
  assert.deepEqual(L.generate({ lang: 'ar', seed: 5 }), L.generate({ lang: 'ar', seed: 5 }));
  assert.notDeepEqual(L.generate({ lang: 'ar', seed: 5 }), L.generate({ lang: 'ar', seed: 6 }));
});
test('units and languages', () => {
  assert.equal(L.generate({ count: 4 }).length, 4);
  assert.equal(L.generate({ unit: 'words', count: 12, lang: 'ml' })[0].split(' ').length, 12);
  assert.equal(L.generate({ unit: 'sentences', count: 3, lang: 'en' })[0].match(/\./g).length, 3);
  assert.ok(L.generate({ classic: true })[0].startsWith('Lorem ipsum dolor sit amet, consectetur'));
  assert.equal(L.generate({ unit: 'words', count: 5, classic: true })[0], 'Lorem ipsum dolor sit amet.');
  const ar = L.generate({ lang: 'ar', count: 1, seed: 2 })[0]; assert.ok(/[\u0600-\u06FF]/.test(ar) && !/[A-Za-z]/.test(ar));
  const ml = L.generate({ lang: 'ml', count: 1 })[0]; assert.ok(/[\u0D00-\u0D7F]/.test(ml));
});
test('formats', () => {
  assert.equal(L.format(['a <b>'], 'html', 'ar'), '<p dir="rtl" lang="ar">a &lt;b&gt;</p>');
  assert.equal(L.format(['One. Two.'], 'list', 'en'), '<ul>\n  <li>One</li>\n  <li>Two</li>\n</ul>');
  assert.equal(L.format(['x', 'y'], 'text'), 'x\n\ny');
  assert.deepEqual(JSON.parse(L.format(['x'], 'json')), ['x']);
  assert.ok(L.format(['Hello big new world here.'], 'markdown').startsWith('## Hello big new world\n\n'));
});
