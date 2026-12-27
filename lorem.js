/* Placeholder text in Latin, English, Arabic and Malayalam. Browser: window.Lorem. Node: require('./lorem.js'). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Lorem = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var POOLS = {
    latin: 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum'.split(' '),
    en: 'the a and to of in for with on our your this that we you new great simple fresh fast clear bright small local team service product customer order design page idea plan work day week time city road shop store garage car home family friend people place window light morning evening market price offer quality care support message story photo video project goal step result smile welcome easy ready open trusted modern friendly careful helpful'.split(' '),
    ar: 'في من على إلى عن مع هذا هذه كل بين بعد قبل يوم وقت عمل خدمة فريق عميل منتج مشروع فكرة خطة سيارة ورشة متجر سوق مدينة طريق بيت عائلة صديق ناس مكان نافذة نور صباح مساء سعر عرض جودة دعم رسالة قصة صورة هدف خطوة نتيجة جديد جميل سريع سهل واضح صغير كبير محلي حديث ودود جاهز مفتوح'.split(' '),
    ml: 'ഒരു ഈ ആ നമ്മുടെ നിങ്ങളുടെ പുതിയ നല്ല ചെറിയ വലിയ ദിവസം സമയം ജോലി സേവനം ടീം ഉപഭോക്താവ് ഉൽപ്പന്നം പദ്ധതി ആശയം വണ്ടി കട നഗരം വഴി വീട് കുടുംബം സുഹൃത്ത് ആളുകൾ സ്ഥലം ജനൽ വെളിച്ചം രാവിലെ വൈകുന്നേരം വില ഓഫർ ഗുണം സഹായം സന്ദേശം കഥ ചിത്രം ലക്ഷ്യം ഫലം എളുപ്പം വേഗം വ്യക്തം സന്തോഷം സ്വാഗതം കൂടെ വേണ്ടി ഉണ്ട് ആണ് ചെയ്യുന്നു'.split(' ')
  };
  var META = { latin: { dir: 'ltr', comma: ',', end: '.', name: 'Lorem ipsum (Latin)' }, en: { dir: 'ltr', comma: ',', end: '.', name: 'English-like' }, ar: { dir: 'rtl', comma: '،', end: '.', name: 'Arabic' }, ml: { dir: 'ltr', comma: ',', end: '.', name: 'Malayalam' } };
  function rng(seed) { var s = (seed >>> 0) || 1; return function () { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  function int(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
  function cap(w) { return w.charAt(0).toUpperCase() + w.slice(1); }
  function words(lang, n, r) { var p = POOLS[lang] || POOLS.latin, out = [], prev = ''; while (out.length < n) { var w = p[Math.floor(r() * p.length)]; if (w !== prev) { out.push(w); prev = w; } } return out; }
  function sentence(lang, r, min, max) {
    var m = META[lang] || META.latin, w = words(lang, int(r, min || 6, max || 14), r);
    if (w.length > 7) w[int(r, 2, w.length - 4)] += m.comma;
    var s = w.join(' '); if (m.dir === 'ltr' && lang !== 'ml') s = cap(s);
    return s + m.end;
  }
  /** o: {lang, unit: 'paragraphs'|'sentences'|'words', count, seed, classic (start with Lorem ipsum…)} → array of paragraphs */
  function generate(o) {
    o = o || {}; var lang = o.lang || 'latin', r = rng(o.seed || 1), n = Math.max(1, Math.min(500, o.count || 3)), out;
    if (o.unit === 'chars') return [chars(lang, o.count || 100, r)];
    if (o.unit === 'headlines') { var hh = []; for (var h = 0; h < n; h++) hh.push(headline(lang, r)); return hh; }
    if (o.unit === 'words') { var w = words(lang, n, r); if (lang === 'latin' && o.classic) w.splice(0, Math.min(5, n), 'lorem', 'ipsum', 'dolor', 'sit', 'amet'); w = w.slice(0, n); out = [(lang === 'latin' || lang === 'en' ? cap(w.join(' ')) : w.join(' ')) + (META[lang] || META.latin).end]; }
    else if (o.unit === 'sentences') { var s = []; for (var i = 0; i < n; i++) s.push(sentence(lang, r)); out = [s.join(' ')]; }
    else { out = []; for (var p = 0; p < n; p++) { var ss = []; for (var k = int(r, 3, 6); k > 0; k--) ss.push(sentence(lang, r)); out.push(ss.join(' ')); } }
    if (lang === 'latin' && o.classic && o.unit !== 'words') out[0] = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. ' + out[0];
    return out;
  }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /** format: text | html | list | markdown | json */
  function format(paras, fmt, lang) {
    var dir = (META[lang] || META.latin).dir, d = dir === 'rtl' ? ' dir="rtl"' : '', l = lang && lang !== 'latin' && lang !== 'en' ? ' lang="' + lang + '"' : '';
    if (fmt === 'html') return paras.map(function (p) { return '<p' + d + l + '>' + esc(p) + '</p>'; }).join('\n');
    if (fmt === 'list') return '<ul' + d + l + '>\n' + paras.join(' ').split(/(?<=[.])\s+/).map(function (s) { return '  <li>' + esc(s.replace(/[.]$/, '')) + '</li>'; }).join('\n') + '\n</ul>';
    if (fmt === 'markdown') return paras.map(function (p, i) { return (i === 0 ? '## ' + p.split(' ').slice(0, 4).join(' ').replace(/[,،.]$/, '') + '\n\n' : '') + p; }).join('\n\n');
    if (fmt === 'json') return JSON.stringify(paras, null, 2);
    return paras.join('\n\n');
  }
  POOLS.hi = 'एक यह वह हमारा आपका नया अच्छा छोटा बड़ा दिन समय काम सेवा टीम ग्राहक उत्पाद योजना विचार गाड़ी दुकान शहर रास्ता घर परिवार दोस्त लोग जगह खिड़की रोशनी सुबह शाम बाज़ार कीमत ऑफ़र गुणवत्ता मदद संदेश कहानी फ़ोटो लक्ष्य कदम नतीजा आसान तैयार खुला भरोसेमंद आधुनिक'.split(' ');
  META.hi = { dir: 'ltr', comma: ',', end: '।', name: 'Hindi' };
  POOLS.ur = 'ایک یہ وہ ہمارا آپ کا نیا اچھا چھوٹا بڑا دن وقت کام خدمت ٹیم گاہک منصوبہ خیال گاڑی دکان شہر راستہ گھر خاندان دوست لوگ جگہ کھڑکی روشنی صبح شام بازار قیمت پیشکش معیار مدد پیغام کہانی تصویر مقصد قدم نتیجہ آسان تیار کھلا جدید'.split(' ');
  META.ur = { dir: 'rtl', comma: '،', end: '۔', name: 'Urdu' };
  /** a short headline of 3–6 words */
  function headline(lang, r) { var w = words(lang, int(r, 3, 6), r).join(' '); return (lang === 'latin' || lang === 'en') ? w.split(' ').map(cap).join(' ') : w; }
  /** text cut to an exact number of characters (ends on a full word when it can) */
  function chars(lang, n, r) {
    var out = '', p = POOLS[lang] || POOLS.latin; n = Math.max(1, Math.min(5000, n | 0));
    while (Array.from(out).length < n) out += (out ? ' ' : '') + sentence(lang, r);
    var a = Array.from(out).slice(0, n), s = a.join('');
    if (a.length === n && a[n - 1] === ' ') s = s.slice(0, -1) + (META[lang] || META.latin).end;
    return s;
  }
  /** a whole article: headings, paragraphs, a list and a quote, as HTML */
  function article(lang, seed) {
    var r = rng(seed || 1), m = META[lang] || META.latin, a = m.dir === 'rtl' ? ' dir="rtl"' : '', l = lang && lang !== 'latin' && lang !== 'en' ? ' lang="' + lang + '"' : '', o = [];
    o.push('<article' + a + l + '>', '  <h1>' + esc(headline(lang, r)) + '</h1>');
    for (var s = 0; s < 2; s++) {
      o.push('  <h2>' + esc(headline(lang, r)) + '</h2>');
      for (var p = 0; p < 2; p++) { var ss = []; for (var k = int(r, 2, 4); k > 0; k--) ss.push(sentence(lang, r)); o.push('  <p>' + esc(ss.join(' ')) + '</p>'); }
      if (s === 0) { o.push('  <ul>'); for (var i = 0; i < 4; i++) o.push('    <li>' + esc(headline(lang, r)) + '</li>'); o.push('  </ul>'); }
      else o.push('  <blockquote>' + esc(sentence(lang, r)) + '</blockquote>');
    }
    o.push('</article>'); return o.join('\n');
  }
  /* Made-up names and data for testing forms and tables. Emails use example.com, which can never be a real inbox. */
  var NAMES = {
    first: ['Aisha', 'Omar', 'Fatima', 'Salim', 'Maryam', 'Khalid', 'Noor', 'Yousef', 'Layla', 'Hamad', 'Arjun', 'Priya', 'Rahul', 'Anjali', 'Vishnu', 'Meera', 'Sneha', 'Rohan', 'Sarah', 'David', 'Maria', 'James'],
    last: ['Al Balushi', 'Al Harthy', 'Al Said', 'Al Rawahi', 'Al Hinai', 'Al Maskari', 'Nair', 'Menon', 'Pillai', 'Kumar', 'Sharma', 'Thomas', 'Joseph', 'Varghese', 'Smith', 'Fernandes'],
    city: ['Muscat', 'Sohar', 'Salalah', 'Nizwa', 'Sur', 'Dubai', 'Abu Dhabi', 'Sharjah', 'Doha', 'Riyadh', 'Kochi', 'Kozhikode', 'Thrissur', 'Bengaluru'],
    company: ['Blue Dhow Trading', 'Palm Grove Services', 'Desert Light Studio', 'Harbour Tech', 'Green Valley Foods', 'Coastline Motors', 'Spice Route Cafe', 'Falcon Logistics']
  };
  var FIELDS = ['name', 'email', 'phone', 'city', 'company', 'amount', 'date'];
  function fakeRows(n, seed, fields) {
    var r = rng(seed || 1), f = (fields && fields.length ? fields : FIELDS), out = [];
    function pick(a) { return a[Math.floor(r() * a.length)]; }
    for (var i = 0; i < Math.max(1, Math.min(500, n || 10)); i++) {
      var fn = pick(NAMES.first), ln = pick(NAMES.last), row = {};
      f.forEach(function (k) {
        if (k === 'name') row.name = fn + ' ' + ln;
        else if (k === 'email') row.email = (fn + '.' + ln.replace(/^Al /, '').replace(/\s+/g, '')).toLowerCase() + int(r, 1, 99) + '@example.com';
        else if (k === 'phone') row.phone = '+968 9' + int(r, 100, 999) + ' ' + int(r, 1000, 9999);
        else if (k === 'city') row.city = pick(NAMES.city);
        else if (k === 'company') row.company = pick(NAMES.company);
        else if (k === 'amount') row.amount = (int(r, 100, 99999) / 100).toFixed(2);
        else if (k === 'date') { var d = new Date(Date.UTC(2026, int(r, 0, 11), int(r, 1, 28))); row.date = d.toISOString().slice(0, 10); }
        else if (k === 'id') row.id = i + 1;
      });
      out.push(row);
    }
    return out;
  }
  function toCsv(rows) { if (!rows.length) return ''; var k = Object.keys(rows[0]); function q(v) { v = String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; } return [k.join(',')].concat(rows.map(function (x) { return k.map(function (c) { return q(x[c]); }).join(','); })).join('\n'); }
  function toSql(rows, table) { if (!rows.length) return ''; var k = Object.keys(rows[0]); return rows.map(function (x) { return 'INSERT INTO ' + (table || 'people') + ' (' + k.join(', ') + ') VALUES (' + k.map(function (c) { return typeof x[c] === 'number' ? x[c] : "'" + String(x[c]).replace(/'/g, "''") + "'"; }).join(', ') + ');'; }).join('\n'); }
  return { headline: headline, chars: chars, article: article, NAMES: NAMES, FIELDS: FIELDS, fakeRows: fakeRows, toCsv: toCsv, toSql: toSql, POOLS: POOLS, META: META, rng: rng, words: words, sentence: sentence, generate: generate, format: format, esc: esc };
});
