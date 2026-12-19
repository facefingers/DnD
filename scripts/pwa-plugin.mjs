// Makes each build installable and usable offline: a web app manifest, the icons, and a service worker that
// keeps the whole build in the browser. Each version (dossier, terminal) is its own app under its own folder.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const LOOKS = {
    dossier: { name: 'Лист персонажа D&D: Dossier', short: 'D&D Dossier', bg: '#d5d7d1', theme: '#b02510' },
    terminal: { name: 'Лист персонажа D&D: Terminal', short: 'D&D Terminal', bg: '#0b0905', theme: '#0b0905' }
};

// The worker. FILES and VERSION are filled in per build. Rules:
// - the build's own files are cached when the worker installs, so the app opens with no network;
// - pages: network first, the cached page when offline; other own files: cache first (their names carry a hash);
// - fonts from Google Fonts: answered from the cache and refreshed in the background;
// - a new worker waits until every tab of the app is closed, so a running page never loses its files mid-session.
const WORKER = (version, files, look) => `const CACHE = 'dnd-${look}-${version}';
const FONTS = 'dnd-fonts';
const FILES = ${JSON.stringify(files)};

self.addEventListener('install', event => {
    event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
});

self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        for (const key of await caches.keys()) if (key.startsWith('dnd-${look}-') && key !== CACHE) await caches.delete(key);
        await self.clients.claim();
    })());
});

self.addEventListener('fetch', event => {
    const request = event.request;
    if (request.method !== 'GET') return;
    const url = new URL(request.url);
    if (url.origin === location.origin) {
        event.respondWith(request.mode === 'navigate' ? pageFirst(request) : cacheFirst(request));
    } else if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
        event.respondWith(staleWhileRevalidate(request));
    }
});

async function pageFirst(request) {
    try { return await fetch(request); } catch { return (await caches.match('./index.html')) || (await caches.match('./')) || Response.error(); }
}

async function cacheFirst(request) {
    const cached = await caches.match(request, { ignoreSearch: true });
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok) (await caches.open(CACHE)).put(request, response.clone());
    return response;
}

async function staleWhileRevalidate(request) {
    const cache = await caches.open(FONTS);
    const cached = await cache.match(request);
    const refresh = fetch(request).then(response => { if (response.ok || response.type === 'opaque') cache.put(request, response.clone()); return response; });
    return cached || refresh;
}
`;

export function pwa(look) {
    const info = LOOKS[look];
    if (!info) return null;
    const icons = [
        ['icons/192.png', `pwa/icons/${look}-192.png`, 192, 'any'],
        ['icons/512.png', `pwa/icons/${look}-512.png`, 512, 'any'],
        ['icons/maskable-512.png', `pwa/icons/${look}-maskable-512.png`, 512, 'maskable'],
        ['icons/180.png', `pwa/icons/${look}-180.png`, 180, 'any']
    ];
    return {
        name: 'pwa',
        apply: 'build',
        transformIndexHtml: {
            order: 'pre',
            handler: () => [
                { tag: 'link', attrs: { rel: 'manifest', href: './manifest.webmanifest' }, injectTo: 'head' },
                { tag: 'meta', attrs: { name: 'theme-color', content: info.theme }, injectTo: 'head' },
                { tag: 'link', attrs: { rel: 'apple-touch-icon', href: './icons/180.png' }, injectTo: 'head' }
            ]
        },
        generateBundle(_, bundle) {
            for (const [fileName, source] of icons) this.emitFile({ type: 'asset', fileName, source: readFileSync(source) });
            const manifest = {
                name: info.name, short_name: info.short, lang: 'ru', start_url: './', scope: './', display: 'standalone',
                background_color: info.bg, theme_color: info.theme,
                icons: icons.filter(([file]) => !file.endsWith('180.png'))
                    .map(([file, , size, purpose]) => ({ src: file, sizes: `${size}x${size}`, type: 'image/png', purpose }))
            };
            this.emitFile({ type: 'asset', fileName: 'manifest.webmanifest', source: JSON.stringify(manifest, null, 2) });
            const files = ['./', ...Object.keys(bundle), 'manifest.webmanifest', ...icons.map(([file]) => file)].map(file => file === './' ? file : `./${file}`);
            const hash = createHash('sha256');
            for (const [name, item] of Object.entries(bundle)) hash.update(name).update(item.type === 'chunk' ? item.code : item.source);
            this.emitFile({ type: 'asset', fileName: 'sw.js', source: WORKER(hash.digest('hex').slice(0, 10), files, look) });
        }
    };
}
