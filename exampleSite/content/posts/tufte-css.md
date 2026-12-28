---
title: "Tufte CSS"
subtitle: "Victor Azmanov, after Dave Liepmann"
date: 2026-11-21
---

{{< newthought >}}Tufte CSS is a stylesheet{{< /newthought >}} that makes a web page read like one of Edward Tufte’s books: a calm column of text, notes in the margin beside the sentence they belong to, and pictures close to the words about them. This is Victor Azmanov’s fork of Dave Liepmann’s original, here as a Hugo theme. It downloads no fonts, prints well, and lets the reader choose between light and dark.

Try the two buttons at the bottom left. One switches between light and dark; until you use it, the page follows your system. The other prints the page, always dark on white, with the address of every external link.
{.no-print}

This page is the fork's demo page written in Markdown, so it shows how each feature is written for Hugo as well as how it looks.
{.no-print}

- [This fork: veazmanov/tufte-css](https://github.com/veazmanov/tufte-css)
- [Upstream: edwardtufte/tufte-css](https://github.com/edwardtufte/tufte-css)
{.links}

## Getting Started

Without Hugo, add these two tags to your HTML document’s `head` block. The second is optional: it adds the light/dark and print buttons.

```html
<link rel="stylesheet"
      href="https://tufte.vjbe.net/3/tufte.css">
<script defer
        src="https://tufte.vjbe.net/3/theme.js"></script>
```

Now you just have to use the provided CSS rules, and the Tufte CSS conventions described in this document. For best results, View Source and Inspect Element frequently.

With Hugo, add this repository as a theme instead, and write in Markdown. The theme puts in the stylesheet and `theme.js`, opens a `section` at every `##` heading, and turns footnotes into sidenotes.

```bash
git submodule add https://github.com/veazmanov/tufte-css.git themes/tufte-css
echo 'theme = "tufte-css"' >> hugo.toml
```

## How This Fork Differs {#differences}

The layout, the sidenotes and the class names come from the original, so most of what you know about one applies to the other. These are the main changes:

- **Fonts.** The original downloads ET Book. This fork uses the browser’s own serif, so there is nothing to download.
- **Dark mode.** Both follow the reader’s system. This fork adds a button to override it.
- **Colours.** The original’s are fixed. This fork has a warm palette, set with `--tufte-` variables you can change.
- **Links.** The original puts them inside sentences. This fork puts them in sidenotes, or in a list at the end of a section.
- **Tables.** The original leaves them mostly plain. This fork sets them like the tables in Tufte’s books.
- **Printing.** The original has no print styles. This fork keeps the sidenotes on paper and prints the address of every external link.
- **JavaScript.** The original has none. This fork has one small optional script, for the buttons and printing.
- **Hugo.** This fork also works as a Hugo theme.

### Why not ET Book? {#differences--et-book}

ET Book is a beautiful typeface, and we think it is a good choice for a PDF, where the font travels inside the file and the page looks the same everywhere. The web is different: every reader has to download the font before seeing it. Each style of ET Book is about 44 KB, and the original uses up to four of them. When the font arrives late, the text changes shape while you are reading it.

We think a web page should send as little as possible, so this fork uses the serif font the reader already has. The text appears at once and stays put. The cost is that the page looks slightly different from one device to another. If you would rather have ET Book, load it yourself and set `font-family` on `body` in your own stylesheet.

Judge for yourself. Here is the same sentence twice. Once the rest of this page had loaded, it downloaded one style of ET Book in the background, just for the second.

{{< et-book-sample >}}

Is the difference worth the download? A page in the original style can need up to four of these.

- [ET Book](https://github.com/edwardtufte/et-book)
{.links}

## Fundamentals

### Sections and Headings

Organize your document with an `article` element inside your `body` tag. Inside that, use `section` tags around each logical grouping of text and headings.

Tufte CSS uses `h1` for the document title, `p` with class `subtitle` for the document subtitle, `h2` for section headings, and `h3` for low-level headings. More specific headings are not supported. If you feel the urge to reach for a heading of level 4 or greater, consider redesigning your document:

{{< quote cite="http://www.edwardtufte.com/bboard/q-and-a-fetch-msg?msg_id=0000hB" footer="[Edward Tufte, forum post, ‘Book design: advice and examples’ thread](http://www.edwardtufte.com/bboard/q-and-a-fetch-msg?msg_id=0000hB)" >}}
[It is] notable that the Feynman lectures (3 volumes) write about all of physics in 1800 pages, using only 2 levels of hierarchical headings: chapters and A-level heads in the text. It also uses the methodology of *sentences* which then cumulate sequentially into *paragraphs*, rather than the grunts of bullet points. Undergraduate Caltech physics is very complicated material, but it didn’t require an elaborate hierarchy to organize.
{{< /quote >}}

As a bonus, this excerpt regarding the use of headings provides an example of block quotes. In Tufte CSS they are just lightly styled, semantically correct HTML using `blockquote` and `footer` elements. See page 20 of *The Visual Display of Quantitative Information*[^vdqi] for an example in print.

{{< newthought >}}In his later books{{< /newthought >}}[^later-books], Tufte starts each section with a bit of vertical space, a non-indented paragraph, and the first few words of the sentence set in small caps. For this we use a span with the class `newthought`, as demonstrated at the beginning of this paragraph. Vertical spacing is accomplished separately through `<section>` tags. Be consistent: though we do so in this paragraph for the purpose of demonstration, do not alternate use of header elements and the `newthought` technique. Pick one approach and stick to it.

### Text

Although paper handouts obviously have a pure white background, the web is better served by the use of slightly off-white and off-black colors. This fork uses a warm paper palette: `#fffff8` for the page and a brown-black `#1a1712` for the ink, with a warm brown dark mode. Every colour is a `--tufte-` variable, listed in the README, so a project never needs colours of its own. We stick to the greyscale for text, reserving color for specific, careful use in figures and images, and a dark red accent for ornaments and the current page.

In print, Tufte has used the proprietary Monotype Bembo[^bembo] font. This fork uses the browser’s default serif font, for the reasons given under [Why not ET Book?](#differences--et-book)

If you prefer sans-serifs, use the `sans` class. It relies on Gill Sans, Tufte’s sans-serif font of choice.
{.sans}

This fork does not put links inside sentences.{{< marginnote >}}As upstream does, links are underlined and coloured like the text, since blue links are “crass and distracting”. Taking them out of sentences goes one step further.{{< /marginnote >}} Inspired by Gemini, where a link can only stand on a line of its own, a link goes either in a sidenote, next to the sentence it belongs to, or in a list of links at the end of its section. Sentences then read the same on screen and on paper, and every link stands on its own, where the reader can see what it is before following it.

A list of links is a `ul` with the class `links`, one link per item. On screen each is marked with ⇒; on paper its address is printed underneath, so a printout still says where everything is. There is one at the end of this section. In Markdown, put `{.links}` on the line under a list, or wrap the list in the `links` shortcode:

```html
<ul class="links">
  <li><a href="https://geminiprotocol.net/">Project Gemini</a></li>
</ul>
```

Links take the colour of the text around them; the underline is enough to show what can be clicked. A project that wants coloured links can set `--tufte-link` and `--tufte-link-visited`. Internal `#` links, such as a cross-reference to another section, may stay in the text. `theme.js` warns in the browser console about any other link it finds inside a paragraph.

As always, these design choices are merely one approach that Tufte CSS provides by default. Other approaches can also be made to work. The goal is to make sentences readable without interference from links, as well as to make links immediately identifiable even by casual web users.

- [Project Gemini](https://geminiprotocol.net/)
{.links}

## Epigraphs

{{< epigraph >}}
{{< quote footer="George Orwell, “Politics and the English Language”" >}}
The English language . . . becomes ugly and inaccurate because our thoughts are foolish, but the slovenliness of our language makes it easier for us to have foolish thoughts.
{{< /quote >}}
{{< quote author="Richard P. Feynman" source="“What Do You Care What Other People Think?”" >}}
For a successful technology, reality must take precedence over public relations, for Nature cannot be fooled.
{{< /quote >}}
{{< quote footer="Henri Matisse, *Henri Matisse Dessins: thèmes et variations* (Paris, 1943), 37" >}}
I do not paint things, I paint only the differences between things.
{{< /quote >}}
{{< /epigraph >}}

If you’d like to introduce your page or a section of your page with some quotes, use epigraphs. Modeled after chapter epigraphs in Tufte’s books (particularly *Beautiful Evidence*), these are `blockquote` elements with a bit of specialized styling. Quoted text is italicized. The source goes in a `footer` element inside the `blockquote`. We have provided three examples in the epigraph of this section, demonstrating shorter and longer quotes, and showing how multiple quotes within an epigraph fit together with the use of a wrapper class. In Hugo, that is the `epigraph` shortcode, with a `quote` shortcode inside it for each quote.

## Sidenotes: Footnotes and Marginal Notes

One of the most distinctive features of Tufte’s style is his extensive use of sidenotes.{{< sidenote >}}This is a sidenote.{{< /sidenote >}} Sidenotes are like footnotes, except they don’t force the reader to jump their eye to the bottom of the page, but instead display off to the side in the margin. Perhaps you have noticed their use in this document already. You are very astute.

Sidenotes are a great example of the web not being like print. On sufficiently large viewports, Tufte CSS uses the margin for sidenotes, margin notes, and small figures. On smaller viewports, elements that would go in the margin are hidden until the user toggles them into view. The goal is to present related but not necessary information such as asides or citations *as close as possible* to the text that references them. At the same time, this secondary information should stay out of the way of the eye, not interfering with the progression of ideas in the main text.

Sidenotes consist of two elements: a superscript reference number that goes inline with the text, and a sidenote with content. To add the former, just put a label and dummy checkbox into the text where you want the reference to go, like so:

```html
<label for="sn-demo"
       class="margin-toggle sidenote-number">
</label>
<input type="checkbox"
       id="sn-demo"
       class="margin-toggle"/>
```

You must manually assign a reference `id` to each side or margin note, replacing “sn-demo” in the `for` and the `id` attribute values with an appropriate descriptor. It is useful to use prefixes like `sn-` for sidenotes and `mn-` for margin notes.

Immediately adjacent to that sidenote reference in the main text goes the sidenote content itself, in a `span` with class `sidenote`. This tag is also inserted directly in the middle of the body text, but is either pushed into the margin or hidden by default. Make sure to position your sidenotes correctly by keeping the sidenote-number label close to the sidenote itself.

For optimal readibility of sidenotes, enclose the main text in the `section` tag.

In Hugo, none of that markup is needed. A Markdown footnote becomes a sidenote, with its number and `id` filled in, and so does the `sidenote` shortcode, which keeps the note’s text next to the sentence it belongs to:

```md
Footnotes become sidenotes.[^1]
Or keep the note where it belongs.{{</* sidenote */>}}A sidenote.{{</* /sidenote */>}}

[^1]: A footnote, shown in the margin.
```

If you want a sidenote without footnote-style numberings, then you want a margin note.{{< marginnote >}}This is a margin note. Notice there isn’t a number preceding the note.{{< /marginnote >}} On large screens, a margin note is just a sidenote that omits the reference number. This lessens the distracting effect taking away from the flow of the main text, but can increase the cognitive load of matching a margin note to its referent text. However, on small screens, a margin note is like a sidenote except its viewability-toggle is a symbol rather than a reference number. This document currently uses the symbol ⊕ (`&#8853;`), but it’s up to you.

Margin notes are created just like sidenotes, but with the `marginnote` class for the content and the `margin-toggle` class for the label and dummy checkbox. For instance, here is the code for the margin note used in the previous paragraph, in HTML and with the Hugo shortcode:

```html
<label for="mn-demo" class="margin-toggle">&#8853;</label>
<input type="checkbox" id="mn-demo" class="margin-toggle"/>
<span class="marginnote">
  This is a margin note. Notice there isn’t a number preceding the note.
</span>
```

```md
{{</* marginnote */>}}This is a margin note. Notice there isn’t a number preceding the note.{{</* /marginnote */>}}
```

Figures in the margin are created as margin notes, as demonstrated in the next section.

## Figures

Tufte emphasizes tight integration of graphics with text. Data, graphs, and figures are kept with the text that discusses them. In print, this means they are not relegated to a separate page. On the web, that means readability of graphics and their accompanying text without extra clicks, tab-switching, or scrolling.

Figures should try to use the `figure` element, which by default are constrained to the main column. Don’t wrap figures in a paragraph tag. Any label or margin note goes in a regular margin note inside the figure. For example, most of the time one should introduce a figure directly into the main flow of discussion, like so:

{{< figure src="/img/exports-imports.webp" alt="Exports and Imports to and from Denmark & Norway from 1700 to 1780" caption="From Edward Tufte, *Visual Display of Quantitative Information*, page 92." >}}

{{< marginnote >}}![Image of a Rhinoceros](/img/rhino.webp)F.J. Cole, “The History of Albrecht Dürer’s Rhinoceros in Zooological Literature,” *Science, Medicine, and History: Essays on the Evolution of Scientific Thought and Medical Practice* (London, 1953), ed. E. Ashworth Underwood, 337-356. From page 71 of Edward Tufte’s *Visual Explanations*.{{< /marginnote >}} But tight integration of graphics with text is central to Tufte’s work even when those graphics are ancillary to the main body of a text. In many of those cases, a margin figure may be most appropriate. To place figures in the margin, just wrap an image (or whatever) in a margin note inside a `p` tag, as seen to the right of this paragraph.

If you need a full-width figure, give it the `fullwidth` class. Make sure that’s inside an `article`, and it will take up (almost) the full width of the screen. This approach is demonstrated below using Edward Tufte’s English translation of the Napoleon’s March data visualization. From *Beautiful Evidence*, page 122-124.

{{< figure src="/img/napoleons-march.webp" alt="Figurative map of the successive losses of the French Army in the Russian campaign, 1812-1813" class="fullwidth" >}}

One obstacle to creating elegant figures on the web is the difficulty of handling different screen sizes, especially on the fly. Embedded `iframe` elements are particularly troublesome. For these instances we provide a helper class, `iframe-wrapper`, the most common use for which is probably YouTube videos, e.g.

```html
<figure class="iframe-wrapper">
  <iframe width="853" height="480" src="https://www.youtube.com/embed/YslQ2625TR4" frameborder="0" allowfullscreen></iframe>
</figure>
```

You can use this class on a `div` instead of a `figure`, with slightly different results but the same general effect. Experiment and choose depending on your application. In Hugo, the `iframe` shortcode writes the wrapper for you.

## Tables

Tufte’s tables have no grid and no shading. They are set in the same type as the text and are only as wide as they need to be. A plain `table` gets this treatment, with a hairline under its headings:{{< marginnote >}}From Edward Tufte, *Beautiful Evidence*, page 159.{{< /marginnote >}}

| Publication | Entries |
|---|---:|
| *Science* | > 1,000 |
| *Nature* | > 700 |
| *New York Times* | 120 |
| *Wall Street Journal* | 112 |
| *Frankfurter Allgemeine Zeitung* | 98 |
| *New England Journal of Medicine* | 53 |
| *Asahi* | 40 |
| *Financial Times* | 40 |
| *The Economist* | 32 |
| *Le Monde* | 28 |
| 28 books on PowerPoint presentations (1997–2003) | 12 |
| *Pravda* (1982) | 5 |
{caption="Median number of entries in data matrices for statistical graphics in various publications, 2003"}

In Markdown, `|---:|` puts a column on the right, and a line like `{caption="…"}` under the table gives it a title. The theme wraps every Markdown table, so a wide one scrolls sideways on a phone instead of stretching the page. Add `.fullwidth` to that line to let it run into the margin.

## Code

Technical jargon, programming language terms, and code samples are denoted with the `code` class, as I’ve been using in this document to denote HTML. Code needs to be monospace for formatting purposes and to aid in code analysis, but it must maintain its readability. To those ends, Tufte CSS follows GitHub’s font selection, which shifts gracefully along the monospace spectrum from the elegant but rare Consolas all the way to good old reliable Courier.

Extended code examples should live in a `code` element within a `pre` element. This adds control over indentation and overflow as well:

```clojure
;; Some code examples in Clojure. This is a comment.

;; applying a function to every item in the collection
(map tufte-css blog-posts)
;;;; if unfamiliar, see http://www.lispcast.com/annotated-map

;; side-effecty loop (unformatted, causing text overflow) - from https://clojuredocs.org/clojure.core/doseq
(doseq [[[a b] [c d]] (map list (sorted-map :1 1 :2 2) (sorted-map :3 3 :4 4))] (prn (* b d)))

;; that same side-effecty loop, formatted
(doseq [[[a b] [c d]] (map list
                           (sorted-map :1 1 :2 2)
                           (sorted-map :3 3 :4 4))]
  (prn (* b d)))

;; If this proselytizing has worked, check out:
;; http://howistart.org/posts/clojure/1
```

## ImageQuilts

Tufte CSS provides support for Edward Tufte and Adam Schwartz’s ImageQuilts. See the ET forum announcement thread, linked below, for more on quilts. Some have ragged edges, others straight. Include these images just as you would any other `figure`.

This is an ImageQuilt surveying Chinese calligraphy, placed in a full-width figure to accomodate its girth:

{{< figure src="/img/imagequilt-chinese-calligraphy.webp" alt="Image of Chinese Calligraphy" class="fullwidth" >}}

Here is an ImageQuilt of 47 animal sounds over and over, in a figure constrained to the main text region. This quilt has ragged edges, but the image itself is of course still rectangular.

{{< figure src="/img/imagequilt-animal-sounds.webp" alt="Image of animal sounds" >}}

- [ImageQuilts](http://imagequilts.com/)
- [ET forum announcement thread on ImageQuilts](http://www.edwardtufte.com/bboard/q-and-a-fetch-msg?msg_id=0003wk)
{.links}

## Background

Tufte CSS provides tools to style web articles using the ideas demonstrated by Edward Tufte’s books and handouts. Tufte’s style is known for its simplicity, extensive use of sidenotes, tight integration of graphics with text, and carefully chosen typography.

Tufte CSS was created by Dave Liepmann and is now an Edward Tufte project. The original idea was cribbed from Tufte-LaTeX and R Markdown’s Tufte Handout format. We give hearty thanks to all the people who have contributed to those projects.

If you see anything that Tufte CSS could improve, we welcome your contribution in the form of an issue or pull request on the GitHub project, after reading its contribution guidelines.

Finally, a reminder about the goal of this project. The web is not print. Webpages are not books. Therefore, the goal of Tufte CSS is not to say “websites should look like this interpretation of Tufte’s books” but rather “here are some techniques Tufte developed that we’ve found useful in print; maybe you can find a way to make them useful on the web”. Tufte CSS is merely a sketch of one way to implement this particular set of ideas. It should be a starting point, not a design goal, because any project should present their information as best suits their particular circumstances.

- [Dave Liepmann](http://www.daveliepmann.com)
- [Tufte-LaTeX](https://tufte-latex.github.io/tufte-latex/)
- [R Markdown’s Tufte Handout format](http://rmarkdown.rstudio.com/tufte_handout_format.html)
- [Tufte CSS contribution guidelines](https://github.com/edwardtufte/tufte-css#contributing)
{.links}

## Epilogue

Many thanks go to Edward Tufte for leading the way with his work. It is only through his kind and careful editing that this project accomplishes what it does. All errors of implementation are of course mine.

[^vdqi]: [*The Visual Display of Quantitative Information*](https://www.edwardtufte.com/tufte/books_vdqi)
[^later-books]: [*Beautiful Evidence*](https://www.edwardtufte.com/book/beautiful-evidence/)
[^bembo]: See Tufte’s comment in the [Tufte book fonts](http://www.edwardtufte.com/bboard/q-and-a-fetch-msg?msg_id=0000Vt) thread.
