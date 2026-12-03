const { chromium } = require(process.env.PW || 'playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  const html = fs.readFileSync(path.resolve(__dirname, '../dist/index.html'), 'utf8');
  const font = html.match(/url\((data:font\/woff2;base64,[^)]+)\)/)[1];
  for (const size of [512, 180]) {
    await p.setViewportSize({ width: size, height: size });
    await p.setContent(`<style>@font-face{font-family:J;src:url(${font})}body{margin:0}
      .i{width:${size}px;height:${size}px;background:#1E4A3B;display:grid;place-items:center;position:relative}
      .m{width:62%;height:62%;border-radius:50%;background:#FFD84D;display:grid;place-items:center;box-shadow:inset 0 -${size*.03}px 0 rgba(0,0,0,.18);font-family:J;font-size:${size*.36}px;color:#2B2614;line-height:1;padding-top:${size*.03}px}
      .u{position:absolute;left:22%;right:22%;bottom:13%;height:${size*.035}px;border-radius:99px;background:#F4F1E8;opacity:.9}</style>
      <div class="i"><div class="m">배</div><div class="u"></div></div>`);
    await p.waitForTimeout(200);
    await p.screenshot({ path: path.resolve(__dirname, `../assets/icon-${size}.png`) });
  }
  await b.close();
})();
