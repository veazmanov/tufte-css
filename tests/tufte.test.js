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

test('tufte.css downloads no fonts', async ({ page }) => {
    const css = require('fs').readFileSync(path.resolve(__dirname, '..', 'tufte.css'), 'utf8');
    expect(css).not.toContain('@font-face');
    await page.goto(fixture('../index'));
    await expect(page.locator('body')).toHaveCSS('font-family', 'serif');
});

test('the demo loads ET Book only after the page, and only for its sample', async ({ page }) => {
    const fonts = [];
    let loaded = false;
    page.on('load', () => { loaded = true; });
    page.on('request', request => {
        if (/\.woff2?$/.test(request.url())) fonts.push(loaded);
    });
    await page.goto(fixture('../index'));
    await expect(page.locator('.et-book-status')).toContainText(/ET Book has loaded|download and took|cache/);
    await expect(page.locator('.et-book-sample')).toHaveCSS('font-family', /ET Book sample/);
    expect(fonts).toEqual([true]);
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
