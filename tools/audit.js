const pages = ['index.html', 'parking.html', 'stylesync.html', 'clearpath.html', 'about.html'];
const frame = document.querySelector('#target');
const summary = document.querySelector('#summary');
const rows = document.querySelector('#results');
const report = document.querySelector('#report-json');
const run = document.querySelector('#run');

run.addEventListener('click', async () => {
  run.disabled = true;
  rows.replaceChildren();
  const results = [];
  let engine;
  try {
    for (const page of pages) {
      await new Promise((resolve, reject) => {
        frame.onload = resolve; frame.onerror = reject; frame.src = '../' + page;
      });
      const doc = frame.contentDocument;
      await new Promise((resolve, reject) => {
        const script = doc.createElement('script');
        script.src = '/tools/axe.min.js'; script.onload = resolve; script.onerror = reject;
        doc.head.append(script);
      });
      for (const theme of ['light', 'dark']) {
        summary.textContent = `Checking ${page} in ${theme} mode…`;
        const choice = doc.querySelector('#appearance');
        choice.value = theme;
        choice.dispatchEvent(new frame.contentWindow.Event('change'));
        await new Promise(resolve => frame.contentWindow.requestAnimationFrame(() => frame.contentWindow.requestAnimationFrame(resolve)));
        const scan = await frame.contentWindow.axe.run(doc, {
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'] }
        });
        engine = scan.testEngine;
        const item = {
          page, theme, url: new URL(page, location.origin).href,
          violations: scan.violations, passes: scan.passes.length,
          incomplete: scan.incomplete, timestamp: scan.timestamp,
          viewport: {width:frame.contentWindow.innerWidth, height:frame.contentWindow.innerHeight},
          horizontalOverflow: doc.documentElement.scrollWidth > frame.contentWindow.innerWidth,
          brokenImages: [...doc.images].filter(i=>!i.complete || i.naturalWidth===0).map(i=>i.getAttribute('src')),
          brokenFragments: [...doc.querySelectorAll('a[href^="#"]')].filter(a=>!doc.getElementById(a.hash.slice(1))).map(a=>a.hash)
        };
        results.push(item);
        const tr = document.createElement('tr');
        for (const value of [page, theme, scan.violations.length, scan.passes.length, scan.incomplete.length]) {
          const cell = document.createElement('td'); cell.textContent = value; tr.append(cell);
        }
        rows.append(tr);
      }
    }
    const count = results.reduce((total, r) => total + r.violations.length, 0);
    summary.textContent = `${count} automated violations across ${results.length} page/theme checks.`;
    document.querySelector('#engine').textContent = `${engine.name} ${engine.version} · WCAG 2 A/AA, 2.1 AA, 2.2 AA and best-practice tags`;
    document.querySelector('#checks').textContent = `Broken images: ${results.reduce((n,r)=>n+r.brokenImages.length,0)} · Broken same-page navigation targets: ${results.reduce((n,r)=>n+r.brokenFragments.length,0)} · Horizontal overflow: ${results.filter(r=>r.horizontalOverflow).length} checks`;
    report.textContent = JSON.stringify({engine, generated:new Date().toISOString(), results}, null, 2);
  } catch (error) { summary.textContent = `Audit failed: ${error.message}`; }
  finally { run.disabled = false; }
});
