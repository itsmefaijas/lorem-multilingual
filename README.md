# Multilingual Lorem Ipsum

Placeholder text for designs, apps and websites that are not only in English. Test your layouts with classic Latin lorem ipsum, English-like words, Arabic (right to left) and Malayalam, which has taller letters and longer words than English.

**Live demo:** https://itsmefaijas.github.io/lorem-multilingual/

## Features

- Four languages: Latin lorem ipsum, English-like, Arabic and Malayalam
- Paragraphs, sentences or an exact number of words (1–500)
- Output as plain text, HTML paragraphs (with `dir="rtl"` and `lang` set), HTML list, Markdown or JSON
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

MIT © Faijas Thacharakkal
