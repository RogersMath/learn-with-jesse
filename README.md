# Learn With Jesse

The source of [learnwithjesse.com](https://learnwithjesse.com/): games that teach through play, plain-English notes on the real science and history behind them, and a library of research-backed college teaching techniques. By Jesse Rogers. Independent project, not an official resource of Palm Beach State College.

## Corrections are welcome

Some details are still being cross-checked. If you know a subject and spot an error, please open a pull request that fixes it, or an issue if you'd rather not edit the page yourself. It helps to include:

- the page and the sentence that is wrong
- what it should say
- a source: a mission page, a published paper or a primary text, with a link if there is one

The Shackleton crater notes are in [`public/summaries/shackleton-crater-science/index.html`](public/summaries/shackleton-crater-science/index.html).

## What's here

| Path | Page |
|---|---|
| `public/index.html` | Home page, featuring the game [Shackleton](https://wavedash.com/games/shackleton) |
| `public/summaries/shackleton-crater-science/` | Shackleton crater on the Moon: what the science says |
| `public/games/machiavelli/` | Sources for the game series *Your Humble Servant, Machiavelli*; one folder for each finished story, with a line-by-line page and `.bib`/`.ris` files |
| `public/quotes/` | Which lines in the history games are real, reported or disputed quotations, with sources; also as `quotes.json`. Generated, so do not edit by hand |
| `public/techniques/` | Teaching techniques for college faculty |
| `public/guides/`, `public/method/` | Justification guide and method pages for the techniques |
| `public/terms/`, `public/privacy/` | Terms of use and privacy policy |
| `public/assets/` | The one stylesheet (`css/lwj.css`), the finder and copy-button script (`js/site.js`), fonts, images |

The site is plain HTML and CSS, with one stylesheet for every page. Its look follows the LWJ promo shorts: near-black `#0B0B0C`, off-white `#F3F4F1`, grey `#C4C4C4`, green `#3DD680` as the only accent, and Inter ExtraBold headlines. Only the faculty pages (techniques, guide and method) load JavaScript, for the finder and the copy buttons; everything else works without it.

## How it goes live

Cloudflare builds from the `main` branch: every merge to `main` is deployed to learnwithjesse.com as static files from `public/`, using the settings in `wrangler.jsonc`. `public/_headers` sets security and caching headers.

## License

Text is licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): share and adapt it with credit to Learn With Jesse. Quoted source texts keep their own status. Inter is used under the SIL Open Font License (`public/assets/fonts/OFL-Inter.txt`). The Shackleton key art is from the game and is not covered by CC BY, nor are the Learn With Jesse name and logo. The CC BY button (`public/assets/cc-by.svg`) is from Creative Commons' [cc-assets](https://github.com/creativecommons/cc-assets) and is used under the [Creative Commons trademark policy](https://creativecommons.org/policies#trademark).
