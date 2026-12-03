// Build dist/: a single index.html with the engine and a Jua font subset inlined,
// plus the web manifest, an offline service worker and the home-screen icons.
import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import subsetFont from 'subset-font';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src'), DIST = path.join(ROOT, 'dist');
await mkdir(DIST, { recursive: true });

const html = await readFile(path.join(SRC, 'index.html'), 'utf8');
const engine = await readFile(path.join(SRC, 'engine.js'), 'utf8');

// All UI text is literal in the source, so subsetting to its characters covers every string.
const chars = new Set([...html, ...engine, ...'0123456789?□,./()+-=×÷…']);
const text = [...chars].filter(c => c.codePointAt(0) >= 32).sort().join('');
const ttf = await readFile(path.join(ROOT, 'vendor', 'Jua-Regular.ttf'));
const woff2 = await subsetFont(ttf, text, { targetFormat: 'woff2' });

const out = html.replace('/*FONT*/', () => woff2.toString('base64')).replace('/*ENGINE*/', () => engine);
await writeFile(path.join(DIST, 'index.html'), out);
const ver = createHash('sha1').update(out).digest('hex').slice(0, 10);

await writeFile(path.join(DIST, 'manifest.webmanifest'), JSON.stringify({
  name: '생각하는 배수', short_name: '생각하는 배수', lang: 'ko',
  start_url: './', scope: './', display: 'standalone', orientation: 'any',
  background_color: '#1E4A3B', theme_color: '#1E4A3B',
  icons: [
    { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: 'icon-180.png', sizes: '180x180', type: 'image/png' },
  ],
}, null, 2));

await writeFile(path.join(DIST, 'sw.js'), `// offline cache, version ${ver}
const C = 'baesu-${ver}', FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => { e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
`);

for (const f of ['icon-180.png', 'icon-512.png']) await copyFile(path.join(ROOT, 'assets', f), path.join(DIST, f));

console.log(`dist/index.html ${Math.floor(out.length / 1024)} KB (font ${Math.floor(woff2.length / 1024)} KB, ${text.length} glyphs), sw version ${ver}`);
