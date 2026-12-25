(function () {
  'use strict';
  var L = window.Lorem, $ = function (id) { return document.getElementById(id); }, seed = Date.now() % 100000 + 1, KEY = 'lorem-ml-prefs', paras = [];
  Object.keys(L.META).forEach(function (k) { var o = document.createElement('option'); o.value = k; o.textContent = L.META[k].name; $('lang').appendChild(o); });
  try { var p = JSON.parse(localStorage.getItem(KEY)); if (p) ['lang', 'count', 'unit', 'fmt'].forEach(function (k) { if (p[k]) $(k).value = p[k]; }), $('classic').checked = p.classic !== false; } catch (e) {}
  function render() {
    var lang = $('lang').value; $('classic').parentNode.parentNode.hidden = lang !== 'latin';
    paras = L.generate({ lang: lang, unit: $('unit').value, count: +$('count').value || 1, seed: seed, classic: $('classic').checked });
    var pv = $('preview'); pv.textContent = ''; pv.dir = L.META[lang].dir; pv.lang = lang === 'latin' ? 'la' : lang;
    paras.forEach(function (t) { var p = document.createElement('p'); p.textContent = t; pv.appendChild(p); });
    $('code').value = L.format(paras, $('fmt').value, lang); $('code').dir = $('fmt').value === 'text' ? L.META[lang].dir : 'ltr';
    var text = paras.join(' '); $('info').textContent = text.split(/\s+/).length + ' words · ' + Array.from(text).length + ' characters';
    try { localStorage.setItem(KEY, JSON.stringify({ lang: lang, count: $('count').value, unit: $('unit').value, fmt: $('fmt').value, classic: $('classic').checked })); } catch (e) {}
  }
  ['lang', 'count', 'unit', 'fmt', 'classic'].forEach(function (k) { $(k).addEventListener('input', render); $(k).addEventListener('change', render); });
  $('gen').onclick = function () { seed = (seed * 48271) % 2147483647; render(); };
  $('copy').onclick = function () { navigator.clipboard.writeText($('code').value).then(function () { $('copy').textContent = 'Copied'; setTimeout(function () { $('copy').textContent = 'Copy'; }, 1200); }); };
  render();
})();
