(function () {
  'use strict';
  var L = window.Lorem, $ = function (id) { return document.getElementById(id); }, seed = Date.now() % 100000 + 1, KEY = 'lorem-ml-prefs', paras = [];
  Object.keys(L.META).forEach(function (k) { var o = document.createElement('option'); o.value = k; o.textContent = L.META[k].name; $('lang').appendChild(o); });
  try { var p = JSON.parse(localStorage.getItem(KEY)); if (p) ['lang', 'count', 'unit', 'fmt'].forEach(function (k) { if (p[k]) $(k).value = p[k]; }), $('classic').checked = p.classic !== false; } catch (e) {}
  function render() {
    var lang = $('lang').value; $('classic').parentNode.parentNode.hidden = lang !== 'latin'; $('count').max = $('unit').value === 'chars' ? 5000 : 500;
    paras = L.generate({ lang: lang, unit: $('unit').value, count: +$('count').value || 1, seed: seed, classic: $('classic').checked });
    var pv = $('preview'); pv.textContent = ''; pv.dir = L.META[lang].dir; pv.lang = lang === 'latin' ? 'la' : lang;
    paras.forEach(function (t) { var p = document.createElement('p'); p.textContent = t; pv.appendChild(p); });
    $('code').value = $('fmt').value === 'article' ? L.article(lang, seed) : L.format(paras, $('fmt').value, lang);
    if ($('fmt').value === 'article') { pv.textContent = ''; var doc = new DOMParser().parseFromString($('code').value, 'text/html').body.firstChild; if (doc) pv.appendChild(document.importNode(doc, true)); }
    pv.style.fontSize = $('fs').value + 'px'; pv.style.lineHeight = ($('lh').value / 10); pv.style.maxWidth = $('pw').value; pv.style.fontFamily = $('ff').value; $('code').dir = $('fmt').value === 'text' ? L.META[lang].dir : 'ltr';
    var text = paras.join(' '); if ($('unit').value === 'chars') { $('info').textContent = Array.from(text).length + ' characters exactly'; } else $('info').textContent = text.split(/\s+/).length + ' words · ' + Array.from(text).length + ' characters';
    try { localStorage.setItem(KEY, JSON.stringify({ lang: lang, count: $('count').value, unit: $('unit').value, fmt: $('fmt').value, classic: $('classic').checked })); } catch (e) {}
  }
  ['fs', 'lh', 'pw', 'ff'].forEach(function (k) { $(k).addEventListener('input', render); });
  function dl(name, text, type) { var b = new Blob([text], { type: type }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
  $('dl').onclick = function () { var f = $('fmt').value, ext = { text: 'txt', html: 'html', list: 'html', markdown: 'md', json: 'json', article: 'html' }[f]; dl('placeholder-' + $('lang').value + '.' + ext, $('code').value, 'text/plain'); };
  $('both').onclick = function () {
    var box = $('pair'), on = box.hidden; box.hidden = !on; $('both').textContent = on ? 'Hide bilingual pair' : 'Bilingual pair'; if (!on) return; box.textContent = '';
    [['en', 'ltr'], ['ar', 'rtl']].forEach(function (x) { var col = document.createElement('div'); col.dir = x[1]; col.lang = x[0]; L.generate({ lang: x[0], count: 2, seed: seed }).forEach(function (t) { var p = document.createElement('p'); p.textContent = t; col.appendChild(p); }); box.appendChild(col); });
  };
  // fake data
  var dSeed = seed, dRows = [];
  L.FIELDS.concat(['id']).forEach(function (f) { var l = document.createElement('label'), c = document.createElement('input'); c.type = 'checkbox'; c.value = f; c.checked = f !== 'id'; l.appendChild(c); l.appendChild(document.createTextNode(' ' + f)); l.className = 'chk'; c.onchange = data; $('fields').appendChild(l); });
  function data() {
    var f = Array.prototype.filter.call($('fields').querySelectorAll('input'), function (c) { return c.checked; }).map(function (c) { return c.value; });
    if (f.indexOf('id') > 0) { f.splice(f.indexOf('id'), 1); f.unshift('id'); }
    dRows = f.length ? L.fakeRows(+$('rows').value || 10, dSeed, f) : [];
    var t = $('dTable'); t.textContent = ''; if (!dRows.length) { $('dCode').value = ''; return; }
    var hr = document.createElement('tr'); Object.keys(dRows[0]).forEach(function (k) { var th = document.createElement('th'); th.textContent = k; hr.appendChild(th); }); t.appendChild(hr);
    dRows.slice(0, 8).forEach(function (r) { var tr = document.createElement('tr'); Object.keys(r).forEach(function (k) { var td = document.createElement('td'); td.textContent = r[k]; tr.appendChild(td); }); t.appendChild(tr); });
    var fm = $('dfmt').value; $('dCode').value = fm === 'json' ? JSON.stringify(dRows, null, 2) : fm === 'sql' ? L.toSql(dRows) : L.toCsv(dRows);
  }
  $('rows').addEventListener('input', data); $('dfmt').onchange = data; $('dNew').onclick = function () { dSeed = (dSeed * 48271) % 2147483647; data(); };
  $('dCopy').onclick = function () { navigator.clipboard.writeText($('dCode').value).then(function () { $('dCopy').textContent = 'Copied'; setTimeout(function () { $('dCopy').textContent = 'Copy'; }, 1200); }); };
  $('dDl').onclick = function () { var fm = $('dfmt').value; dl('sample-data.' + fm, $('dCode').value, 'text/plain'); };
  data();
  ['lang', 'count', 'unit', 'fmt', 'classic'].forEach(function (k) { $(k).addEventListener('input', render); $(k).addEventListener('change', render); });
  $('gen').onclick = function () { seed = (seed * 48271) % 2147483647; render(); };
  $('copy').onclick = function () { navigator.clipboard.writeText($('code').value).then(function () { $('copy').textContent = 'Copied'; setTimeout(function () { $('copy').textContent = 'Copy'; }, 1200); }); };
  render();
})();
