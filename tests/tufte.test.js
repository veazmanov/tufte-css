const { test, expect } = require('@playwright/test');
const path = require('path');

const fixture = name => 'file://' + path.resolve(__dirname, name + '.html');

test('sup does not expand the line box', async ({ page }) => {
    await page.goto(fixture('sup-line-height'));
    const lineHeight = await page.$eval('sup', el => getComputedStyle(el).lineHeight);
    expect(lineHeight).toBe('0px');
});

// A printed A4 page is narrower than 760px; the mobile layout must not kick in when printing.
test.describe('print', () => {
    test.use({ viewport: { width: 680, height: 1000 } });

    test.beforeEach(async ({ page }) => {
        await page.emulateMedia({ media: 'print' });
        await page.goto(fixture('print'));
    });

    test('sidenotes stay visible in the margin', async ({ page }) => {
        expect(await page.$eval('#sn', el => getComputedStyle(el).display)).toBe('block');
        expect(await page.$eval('#sn', el => getComputedStyle(el).float)).toBe('right');
    });

    test('external links print their address in the margin', async ({ page }) => {
        const after = el => {
            const s = getComputedStyle(el, '::after');
            return { content: s.content, float: s.float };
        };
        const ext = await page.$eval('#ext', after);
        expect(ext.content).toContain('https://example.org/page');
        expect(ext.float).toBe('right');
        expect((await page.$eval('#internal', after)).content).toBe('none');
        expect((await page.$eval('#nourl', after)).content).toBe('none');
    });

    test('a list of links prints each address on its own line', async ({ page }) => {
        const after = await page.$eval('#listed', el => {
            const s = getComputedStyle(el, '::after');
            return { content: s.content, display: s.display };
        });
        expect(after.content).toContain('https://example.org/listed');
        expect(after.display).toBe('inline-block');
    });

    test('theme.js adds a print source line', async ({ page }) => {
        const text = await page.$eval('.print-source', el => el.textContent);
        expect(text).toMatch(/^Printed from file:.*print\.html on /);
    });
});

test('tufte.min.css is built from tufte.css', async () => {
    const fs = require('fs');
    const CleanCSS = require('clean-css');
    const root = path.resolve(__dirname, '..');
    const built = new CleanCSS().minify(fs.readFileSync(path.join(root, 'tufte.css'), 'utf8')).styles;
    expect(fs.readFileSync(path.join(root, 'tufte.min.css'), 'utf8').trim()).toBe(built.trim());
});

test('the demo page keeps links out of its sentences', async ({ page }) => {
    const warnings = [];
    page.on('console', msg => { if (msg.type() === 'warning') warnings.push(msg.text()); });
    await page.goto('file://' + path.resolve(__dirname, '..', 'index.html'));
    expect(warnings.filter(w => w.startsWith('tufte:'))).toEqual([]);
    const inline = await page.$$eval(
        'section > p a[href]:not([href^="#"]):not(.sidenote a):not(.marginnote a)', els => els.length);
    expect(inline).toBe(0);
});

const fontRequests = page => {
    const fonts = [];
    page.on('request', request => {
        if (/\.woff2?$/.test(request.url())) fonts.push(path.basename(request.url()));
    });
    return fonts;
};

test('the text is in ET Book, and only the styles in use are fetched', async ({ page }) => {
    const fonts = fontRequests(page);
    await page.goto(fixture('et-book'));
    await expect(page.locator('#text')).toHaveCSS('font-family', /^"?et-book"?, serif$/);
    await expect(page.locator('#sans')).toHaveCSS('font-family', /^"Gill Sans"/);
    await expect(page.locator('#code')).toHaveCSS('font-family', /^Consolas/);
    expect(fonts).toEqual(['et-book-roman.woff2']);
    // every file tufte.css names exists and is a usable font
    const loaded = await page.evaluate(async () => {
        const faces = await Promise.all([...document.fonts].map(font => font.load()));
        return faces.map(font => font.status);
    });
    expect(loaded).toEqual(['loaded', 'loaded', 'loaded']);
});

test('ET Book uses font-display: swap', async () => {
    // "optional" never shows the font in Chrome when the server sends no-cache, as tufte.vjbe.net does
    const css = require('fs').readFileSync(path.resolve(__dirname, '..', 'tufte.css'), 'utf8');
    expect(css.match(/font-display: \w+;/g)).toEqual(Array(3).fill('font-display: swap;'));
});

test('the demo page appears only once its fonts have loaded', async ({ page }) => {
    await page.route('**/*.woff2', async route => {
        await new Promise(resolve => setTimeout(resolve, 300));
        await route.continue();
    });
    await page.addInitScript(() => {
        new MutationObserver(() => {
            if (document.readyState === 'loading' || document.documentElement.classList.contains('tufte-wait')) return;
            window.fontsWhenShown ??= [...document.fonts].map(font => font.status);
        }).observe(document, { attributes: true, subtree: true, attributeFilter: ['class'] });
    });
    await page.goto(fixture('../index'));
    await expect(page.locator('body')).toHaveCSS('opacity', '1');
    const fonts = await page.evaluate(() => window.fontsWhenShown);
    expect(fonts).toContain('loaded');
    expect(fonts).not.toContain('loading');
});

test('--tufte-serif: serif turns ET Book off and downloads nothing', async ({ page }) => {
    const fonts = fontRequests(page);
    await page.route('**/tests/et-book.html', async route => {
        const html = require('fs').readFileSync(path.resolve(__dirname, 'et-book.html'), 'utf8');
        await route.fulfill({ contentType: 'text/html', body: html.replace('</head>', '<style>:root { --tufte-serif: serif; }</style></head>') });
    });
    await page.goto(fixture('et-book'), { waitUntil: 'networkidle' });
    await expect(page.locator('#text')).toHaveCSS('font-family', 'serif');
    expect(fonts).toEqual([]);
});

test('a table is as wide as its content, with numbers on the right', async ({ page }) => {
    await page.goto(fixture('tables'));
    const width = sel => page.$eval(sel, el => el.getBoundingClientRect().width);
    expect(await width('#small')).toBeLessThan(await width('#text'));
    await expect(page.locator('#small th').first()).toHaveCSS('text-align', 'left');
    await expect(page.locator('#small td.num')).toHaveCSS('text-align', 'right');
});

test('a wide table scrolls inside its wrapper on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto(fixture('tables'));
    expect(await page.$eval('#wide', el => el.scrollWidth > el.clientWidth)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('a wide table is not cut off on paper', async ({ page }) => {
    await page.setViewportSize({ width: 680, height: 1000 }); // A4 less its margins
    await page.emulateMedia({ media: 'print' });
    await page.goto(fixture('tables'));
    await expect(page.locator('#wide')).toHaveCSS('overflow-x', 'visible');
    expect(await page.$eval('#wide table', el => el.getBoundingClientRect().right <= window.innerWidth)).toBe(true);
});

test('theme.js adds the light/dark button and no other', async ({ page }) => {
    await page.goto(fixture('../index'));
    await expect(page.locator('button')).toHaveCount(1);
    const background = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    const before = await background();
    await page.locator('.theme-toggle').click();
    expect(await background()).not.toBe(before);
});
