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
test('hindi, urdu, headlines and exact characters', () => {
  const hi = L.generate({ lang: 'hi', count: 1, seed: 3 })[0]; assert.ok(/[\u0900-\u097F]/.test(hi) && hi.includes('।'));
  const ur = L.generate({ lang: 'ur', count: 1, seed: 3 })[0]; assert.ok(/[\u0600-\u06FF]/.test(ur) && ur.includes('۔'));
  assert.equal(L.META.ur.dir, 'rtl');
  const h = L.generate({ unit: 'headlines', count: 4, lang: 'en', seed: 2 }); assert.equal(h.length, 4); h.forEach(x => { const n = x.split(' ').length; assert.ok(n >= 3 && n <= 6); assert.ok(/^[A-Z]/.test(x)); });
  for (const n of [1, 50, 160, 333]) for (const lang of ['latin', 'ar', 'ml']) assert.equal(Array.from(L.generate({ unit: 'chars', count: n, lang, seed: n })[0]).length, n, lang + n);
});
test('article and fake data', () => {
  const a = L.article('ar', 4); assert.ok(a.startsWith('<article dir="rtl" lang="ar">')); assert.equal((a.match(/<h2>/g) || []).length, 2); assert.ok(a.includes('<ul>') && a.includes('<blockquote>'));
  const rows = L.fakeRows(5, 9); assert.equal(rows.length, 5); rows.forEach(r => { assert.ok(r.email.endsWith('@example.com')); assert.match(r.phone, /^\+968 9\d{3} \d{4}$/); assert.match(r.date, /^2026-\d\d-\d\d$/); });
  assert.deepEqual(L.fakeRows(3, 1), L.fakeRows(3, 1));
  const two = L.fakeRows(2, 1, ['id', 'name']); assert.deepEqual(Object.keys(two[0]), ['id', 'name']); assert.equal(two[1].id, 2);
  assert.equal(L.toCsv([{ a: 'x,y', b: 1 }]), 'a,b\n"x,y",1');
  assert.equal(L.toSql([{ id: 1, name: "O'Neil" }]), "INSERT INTO people (id, name) VALUES (1, 'O''Neil');");
});
