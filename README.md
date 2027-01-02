# Multilingual Lorem Ipsum

Placeholder text for designs, apps and websites that are not only in English. Test your layouts with classic Latin lorem ipsum, English-like words, Arabic (right to left) and Malayalam, which has taller letters and longer words than English.

**Live demo:** https://itsmefaijas.github.io/lorem-multilingual/

## Features

- Six languages: Latin lorem ipsum, English-like, Arabic, Malayalam, Hindi and Urdu (right to left)
- Paragraphs, sentences, an exact number of words (1–500), an exact number of characters (1–5000) or short headlines
- Output as plain text, HTML paragraphs (with `dir="rtl"` and `lang` set), HTML list, Markdown, JSON or a full HTML article with headings, a list and a quote
- Preview at phone, narrow or column width with your own text size, line height and font; English and Arabic side by side for bilingual layouts
- Made-up data for forms and tables: names, example.com emails, phone numbers, cities, companies, amounts and dates, as CSV, JSON or SQL inserts
- Copy or download everything
- Live preview with the right text direction; "New text" reshuffles, settings are remembered

The Arabic and Malayalam words are everyday words in random order, so they look real in a layout but do not mean anything.

## Use the library

```js
const Lorem = require('./lorem.js');
Lorem.format(Lorem.generate({ lang: 'ar', count: 2, seed: 7 }), 'html', 'ar');
```

## Run locally

Open `index.html`. Tests: `node --test`.

## License

MIT © Faijas · AutoTechServe
