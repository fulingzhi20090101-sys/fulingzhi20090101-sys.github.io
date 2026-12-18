// laofujia.com service worker — makes the site installable as an app.
// Network-first: users always get the latest page; the cache is only an
// offline fallback. API calls and other sites are never touched.
const CACHE = 'laofujia-v3';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (e) => {
    const req = e.request;
    if (req.method !== 'GET') return;
    const url = new URL(req.url);
    if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;
    // /jiangshan-map/ is a separate project (a fork, served by GitHub Pages) with large
    // map files and its own caching: leave it to the browser.
    if (url.pathname.startsWith('/jiangshan-map/')) return;

    // cache:'no-cache' makes the browser re-check with the server every time (cheap 304s),
    // so a phone never keeps an old page or script from its HTTP cache.
    const fresh = req.mode === 'navigate'
        ? fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' })
        : fetch(new Request(req, { cache: 'no-cache' }));
    e.respondWith(
        fresh
            .then((res) => {
                if (res.status === 200 && res.type === 'basic') {
                    const copy = res.clone();
                    caches.open(CACHE).then((c) => c.put(req, copy));
                }
                return res;
            })
            .catch(() =>
                caches.match(req).then((hit) => hit || (req.mode === 'navigate' ? caches.match('/') : Response.error()))
            )
    );
});
