const { chromium } = require(process.env.PW || 'playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '../dist/index.html');
const OUT = path.resolve(__dirname, '../.impeccable/review');
(async () => {
  const browser = await chromium.launch();
  const errors = [];
  async function run(name, vp) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2, hasTouch: true, isMobile: false });
    const p = await ctx.newPage();
    p.on('pageerror', e => errors.push(name + ': ' + e.message));
    p.on('console', m => { if (m.type() === 'error') errors.push(name + ': ' + m.text()); });
    await p.goto(URL); await p.waitForTimeout(400);
    const shot = async s => { await p.waitForTimeout(500); await p.screenshot({ path: `${OUT}/${name}-${s}.png` }); };
    await shot('01-home');
    await p.click('[data-act="unit"][data-u="B"]'); await shot('02-unit');
    await p.click('[data-act="start"][data-id="B4"]'); await shot('03-ask');
    // wrong ask option first
    const askCorrect = await p.evaluate(() => S.prob.ask.correct);
    const wrongIdx = askCorrect === 0 ? 1 : 0;
    await p.click(`[data-act="ask"][data-i="${wrongIdx}"]`); await shot('04-ask-wrong');
    await p.click(`[data-act="ask"][data-i="${askCorrect}"]`);
    await p.click('.seg.tap[data-i="0"]'); // condition
    await p.click('.seg.tap[data-i="1"]'); // not a condition
    await shot('05-cond');
    for (const i of await p.evaluate(() => S.prob.segs.map((s, i) => s.c ? i : -1).filter(i => i >= 0))) { const el = await p.$(`.seg.tap[data-i="${i}"]:not(.found)`); if (el) await el.click(); }
    await p.waitForTimeout(1300);
    // draw on the board
    const box = await (await p.$('#pad canvas')).boundingBox();
    await p.mouse.move(box.x + 60, box.y + 80); await p.mouse.down();
    for (let i = 0; i < 30; i++) await p.mouse.move(box.x + 60 + i * 6, box.y + 80 + Math.sin(i / 3) * 14);
    await p.mouse.up();
    await p.click('[data-act="hint"]'); await shot('06-solve-hint');
    for (const k of '999') await p.click(`[data-act="key"][data-k="${k}"]`);
    await p.click('[data-act="submit"]'); await shot('07-feedback');
    await p.click('[data-act="retry"]');
    for (const k of '996') await p.click(`[data-act="key"][data-k="${k}"]`);
    await p.click('[data-act="submit"]'); await p.waitForTimeout(900); await shot('08-correct');
    await p.click('[data-act="solution"]'); await p.click('[data-act="sol-next"]'); await p.click('[data-act="sol-next"]'); await shot('09-solution');
    await p.click('[data-act="close"]');
    await p.click('[data-act="twin"]'); await shot('10-twin');
    await p.click('#q ~ * [data-act="rules"], header [data-act="rules"]'); await p.fill('#tnum', '7512'); await p.dispatchEvent('#tnum', 'input'); await shot('11-rules');
    await p.click('[data-act="close"]');
    // other problem types
    for (const id of ['A10', 'C7', 'D4', 'E5', 'E9']) {
      await p.evaluate(id => { store.settings.readStep = false; startProblem(id); }, id);
      await shot('12-' + id);
    }
    await p.evaluate(() => { store.settings.readStep = true; renderHome(); });
    await p.evaluate(() => openParent()); await shot('13-parent');
    await ctx.close();
  }
  await run('land', { width: 1180, height: 820 });
  await run('port', { width: 820, height: 1180 });
  await run('mini', { width: 1133, height: 744 });
  console.log(errors.length ? 'ERRORS\n' + errors.join('\n') : 'no console errors');
  await browser.close();
})();
