Tufte CSS (vjbe fork)
=====================
A fork of [edwardtufte/tufte-css](https://github.com/edwardtufte/tufte-css), shared by
the vjbe.net projects so none of them keeps its own copy. Changes are marked `[vjbe]` in
`tufte.css`.

Demo: https://tufte.vjbe.net/

This is a personal project and still changes: the look can shift between minor releases. If a page must
never change, link a fixed version such as `/5.0.0/`. The version number is higher than the project is mature.

- **`box-sizing: border-box`** on everything (mobile gutters narrowed to match).
- **A warm paper palette, with dark mode, as variables.** It follows the system setting, and
  `<html data-theme="light|dark">` overrides it. Projects should use these rather than colours of their own:

  | Variable | Light | Dark | For |
  |---|---|---|---|
  | `--tufte-bg` | `#fffff8` | `#1a1814` | the page |
  | `--tufte-paper`, `--tufte-paper-edge` | `#fdfaef`, `#e7dfc9` | `#23201a`, `#3a3428` | a sheet on the page: cards, plaques |
  | `--tufte-panel`, `--tufte-panel-edge`, `--tufte-panel-hover` | `#f3eedf`, `#ddd3b9`, `#e9e2cd` | `#2a261f`, `#463f32`, `#353026` | panels and buttons |
  | `--tufte-ink`, `--tufte-ink-soft` | `#1a1712`, `#4a4438` | `#e8e1d1`, `#c9c0ad` | text |
  | `--tufte-muted`, `--tufte-faint` | `#6b6455`, `#a39a87` | `#a39a87`, `#7a7262` | captions, notes, quiet controls |
  | `--tufte-rule` | `#d8d2c4` | `#3d382f` | hairlines |
  | `--tufte-accent` | `#8a2b1d` | `#d9826f` | sparingly: ornaments, the current page |
  | `--tufte-shadow-rgb` | `60, 45, 10` | `0, 0, 0` | `rgba(var(--tufte-shadow-rgb), 0.1)` |
  | `--tufte-img-dim` | `brightness(1)` | `brightness(0.85)` | a `filter` for photographs (never inverted) |

  Printing always uses the light values, on white.
- **Gemini-style links.** Links don't go inside sentences: each stands on a line of its own, in a
  sidenote or in a `<ul class="links">` at the end of its section (marked ⇒, address printed
  underneath on paper). Internal `#` links may stay in the text; `theme.js` warns in the console
  about any other link inside a paragraph. Links are the colour of the text, underlined; set `--tufte-link` / `--tufte-link-visited` to colour them.
- **A light/dark toggle**, pinned bottom-left. `theme.js` adds it, or uses a `.theme-toggle` already in
  the page.
- **ET Book, as WOFF2 only**: about 36 KB a style, and browsers fetch only the styles a page uses. Keep `et-book/`
  beside `tufte.css`. The browser's serif shows until the font arrives; the `<head>` snippet below
  keeps that from shifting the page. Serve `*.woff2` with a long `Cache-Control: max-age` if you can. `:root { --tufte-serif: serif; }` in your own
  stylesheet turns the font off, and nothing is downloaded.
- **A page footer**: a `<footer>` straight inside `<body>` is set small and muted under a hairline.
- **Tables as in Tufte's books**: the text's serif, as wide as the content, a hairline under the headings. `class="num"`
  puts numbers on the right; a `<div class="table-wrapper">` lets a wide table scroll on a phone; `fullwidth` on either
  lets it run into the margin.
- **Small fixes**: sidenote markers ignore an indented paragraph's first-line indent; an image in
  a margin note sits above its caption and is dimmed in dark mode.
- **Print as a first-class citizen**: always light; the sidenote layout is kept on paper (the
  mobile layout is screen-only); the address of every external link is printed (`.no-url` opts a
  link out); a "Printed from <url> on <date>" line
  (`.print-source`, filled in by `theme.js`, added automatically if missing); page numbers
  (Chrome 131+); wrapped code; iframes replaced by their link; no breaks after headings or
  inside figures/tables; `.no-print` / `.print-only` helper classes.

### Using it in a project

Link the current major version from tufte.vjbe.net:

```html
<link rel="stylesheet" href="https://tufte.vjbe.net/5/tufte.css">
<!-- optional: show the page once its fonts are ready (two seconds at most), so nothing shifts -->
<script>(function(r,s){if(!document.fonts)return;s=function(){r.classList.remove('tufte-wait')};r.classList.add('tufte-wait');setTimeout(s,2000);document.addEventListener('DOMContentLoaded',function(){document.body.offsetHeight;document.fonts.ready.then(s,s)})})(document.documentElement)</script>
<!-- the toggle and "Printed from" line; data-key, data-cookie-domain and data-print-source are optional -->
<script src="https://tufte.vjbe.net/5/theme.js" data-cookie-domain="vjbe.net"></script>
```

`/5/` gets every 5.x release; `/5.0.0/` never changes. Older majors stay as they were: `/4/` has a print button, `/3/` has that and no ET Book. Or vendor it as a submodule:

```bash
git submodule add https://github.com/veazmanov/tufte-css.git <web-root>/tufte
```

See the top of `theme.js` for a `<head>` snippet that stops the wrong theme flashing on load.
Put your own styles in a separate stylesheet loaded after `tufte.css`, using the `--tufte-` variables
rather than colours of your own; anything generic belongs in this repo instead.

### As a Hugo theme

The repository is also a Hugo theme (Hugo 0.158+). The theme serves this checkout's `tufte.css`
and `theme.js` from `/tufte/`, so a site gets exactly the version its submodule is at.

```bash
git submodule add https://github.com/veazmanov/tufte-css.git themes/tufte-css
```

```toml
# hugo.toml
theme = "tufte-css"

[params]
  description = "Shown under the site title"
  author = "Victor Azmanov"

[params.tufte]
  cookieDomain = "vjbe.net"        # share the light/dark choice across subdomains
  # source = "https://tufte.vjbe.net/5/"   # load the released CSS instead of the theme's copy
  # etBook = false                 # the browser's serif, and no font download
  # footnotesAsSidenotes = false
  # dateFormat = ":date_long"

[markup.goldmark.parser.attribute]
  block = true          # write {.links} under a list
[markup.highlight]
  noClasses = false     # no syntax colours
```

Every `h2` starts a new `<section>`, and Markdown footnotes (`[^1]`) become sidenotes, as do label notes:
a label like `[W1H]` in the text, with a later paragraph starting `[W1H]` (colon optional) holding the note. Shortcodes:
`sidenote`, `marginnote`, `newthought`, `epigraph` (`author`, `source`; or `quote`s inside it), `quote`
(`author`, `source` or `footer`, `cite`), `figure` (`src`, `alt`, `caption`, `class="fullwidth"`, `link`),
`iframe` (`src`) and `links` (a Markdown list, as a list of links). The example site's post is this
repository's demo page in Markdown.
`subtitle` in a page's front matter goes under its title, with the date. Add your own `<head>`
content in `layouts/_partials/head-extra.html`. The demo site:

```bash
hugo server -s exampleSite --themesDir ../.. -t tufte-css
```

### Releasing

1. Bump `version` in `package.json`. Changes to how things look are a minor release. A major one is only for what
   would break a page, such as renaming a class or needing different HTML; the plan is to stay on 5.x.
2. `npm test` (rebuilds `tufte.min.css`), then commit.
3. `npm run release`: runs the tests again and stops if any fail, builds `dist/`, deploys it with `deploy dist tufte`, tags and pushes `v<version>`.

### Pulling in upstream changes

```bash
git remote add upstream https://github.com/edwardtufte/tufte-css.git   # once per checkout
git fetch upstream && git merge upstream/gh-pages
```

### Testing

Tests use [Playwright](https://playwright.dev/) to check computed styles, printing and the demo page.
Set up once with `npm install && npx playwright install chromium`, then run `npm test`. The fixtures in
`tests/` are plain HTML files: open one in a browser to look at a feature on its own.

### Contributing

Open an issue or a pull request on [this fork](https://github.com/veazmanov/tufte-css) for anything listed
above. For the original stylesheet, see
[its contribution guidelines](https://github.com/edwardtufte/tufte-css#contributing).

---

The original Tufte CSS
----------------------
Edward Tufte uses a distinctive style in his handouts: simple, with well-set typography, extensive
sidenotes, and tight integration of graphics and charts. Dave Liepmann's
[Tufte CSS](https://edwardtufte.github.io/tufte-css/) brings that style to HTML documents. It is inspired by
and based on [Tufte-LaTeX](https://tufte-latex.github.io/tufte-latex/) and the
[R Markdown Tufte Handout](http://rmarkdown.rstudio.com/examples/tufte-handout.pdf).

The original is CSS only, and leaves JavaScript, printing and static site generators to other projects. This
fork adds all three; the demo page has [a section on how the two differ](https://tufte.vjbe.net/#differences).

Contributors
-
 - Dave Liepmann (creator, project maintainer, design)
 - Edward Tufte (editing, direction, design)
 - [Adam Schwartz](https://github.com/adamschwartz) (ET Book font)
 - [Clay Harmon](https://github.com/edwardtufte/tufte-css/commits/master?author=clayh53) (media queries, rem units)
 - [Linjie Ding](https://github.com/edwardtufte/tufte-css/commits/master?author=pyrocat101) (italic typeface)
 - [Stephen A Thomas](https://github.com/edwardtufte/tufte-css/commits/master?author=sathomas) (automagically numbered sidenotes)
 - [Ben Newman](https://github.com/edwardtufte/tufte-css/pull/9) (sidenote numbering style)
 - [Kevin Godby](https://github.com/edwardtufte/tufte-css/commits/master?author=godbyk) (booktabs tables)
 - [James Kolce](https://github.com/edwardtufte/tufte-css/commits/master?author=jameskolce) (sidenote fixes)
 - [Chris MacKay](https://github.com/crmackay) (sidenote toggling on small screens)
 - [Paul Rodriguez](https://github.com/edwardtufte/tufte-css/commits/master?author=ruricolist)
   (sidenote style tweaks)
 - [Claudiu-Vlad Ursache](https://github.com/edwardtufte/tufte-css/commits/master?author=ursachec) (HTML5 conformity)


License
-
Released under the MIT license. See [LICENSE](https://github.com/edwardtufte/tufte-css/blob/gh-pages/LICENSE).
