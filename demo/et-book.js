// Demo page only: shows one sentence in ET Book, so readers can weigh the font against its download.
// The font is fetched once everything else has loaded, and the reader is told what it cost them.
// ET Book: https://github.com/edwardtufte/et-book (MIT)
(function () {
    var url = new URL('et-book-roman.woff', document.currentScript.src).href;
    var sample = document.querySelector('.et-book-sample');
    var status = document.querySelector('.et-book-status');
    if (!sample || !status || !window.FontFace) return;

    function report() {
        var entry = performance.getEntriesByName(url)[0];
        var size = entry && entry.encodedBodySize;
        if (!size) return 'ET Book has loaded.';
        var kb = Math.round(size / 1000) + ' KB';
        if (!entry.transferSize) return 'ET Book (' + kb + ') came from your browser’s cache this time.';
        var ms = Math.max(1, Math.round(entry.duration));
        var time = ms < 1000 ? ms + ' milliseconds' : (ms / 1000).toFixed(1) + ' seconds';
        return 'For you, this one style of ET Book was a ' + kb + ' download and took ' + time + '.';
    }

    function load() {
        if (navigator.connection && navigator.connection.saveData) {
            status.textContent = 'Your browser is set to save data, so ET Book was not downloaded.';
            return;
        }
        status.textContent = 'Downloading ET Book…';
        new FontFace('ET Book sample', 'url("' + url + '")').load().then(function (font) {
            document.fonts.add(font);
            sample.style.fontFamily = '"ET Book sample", serif';
            status.textContent = report();
        }, function () {
            status.textContent = 'ET Book could not be downloaded, so both sentences are in your browser’s serif.';
        });
    }

    if (document.readyState === 'complete') load();
    else window.addEventListener('load', function () { setTimeout(load, 0); });
})();
