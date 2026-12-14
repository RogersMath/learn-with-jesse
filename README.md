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
| `public/techniques/` | Teaching techniques for college faculty |
| `public/guides/`, `public/method/` | Justification guide and method pages for the techniques |
| `public/assets/` | Stylesheets, fonts, images |

The site is plain HTML and CSS. The home page and the crater notes need no JavaScript.

## How it goes live

Cloudflare builds from the `main` branch: every merge to `main` is deployed to learnwithjesse.com as static files from `public/`, using the settings in `wrangler.jsonc`. `public/_headers` sets security and caching headers.

## Licence

Text is licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): share and adapt it with credit to Learn With Jesse. Quoted source texts keep their own status. Inter is used under the SIL Open Font License (`public/assets/fonts/OFL-Inter.txt`). The Shackleton key art is from the game and is not covered by CC BY.
