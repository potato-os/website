// Keeps the page for days without internet, and gives it the two headers that threads need, which a plain file host
// cannot. The model is not here: the engine keeps it by itself.
//
// Most files are in folders named after what is in them (tool/pack_web.dart, tool/web_engine.sh), or are of a version
// that never changes: what is kept of those is right for good. The others are asked for each time, and the kept ones
// serve when nobody answers.

const PAGE = 'page';
const LASTING = [
  { cache: 'app', part: /^app\/[0-9a-f]+\// },
  { cache: 'engine', part: /^engine\/[0-9a-f]+\// },
  { cache: 'fonts', part: /^fonts\// },
];

// A newer one of this file waits until no page of the one before is open, as browsers do unless told otherwise: put in its
// place at once, it ends the one that a page is just being loaded through, with the files that are on their way.
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

function isolated(response) {
  if (response.status === 0 || response.type === 'opaque') {
    return response;
  }
  const headers = new Headers(response.headers);
  headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
  headers.set('Cross-Origin-Resource-Policy', 'same-origin');
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

/** A file whose address says what is in it. A new folder takes the place of the one before. */
async function lastingFile(request, { cache: name, part }, path) {
  const cache = await caches.open(name);
  const kept = await cache.match(request.url);
  if (kept !== undefined) {
    return kept;
  }
  const response = await fetch(request);
  if (response.ok) {
    const folder = new URL(path.match(part)[0], self.registration.scope).href;
    for (const other of await cache.keys()) {
      if (!other.url.startsWith(folder)) {
        await cache.delete(other);
      }
    }
    await cache.put(request.url, response.clone());
  }
  return response;
}

async function newestFile(request) {
  const cache = await caches.open(PAGE);
  // one page, whatever stands after its address
  const key = request.mode === 'navigate' ? self.registration.scope : request.url;
  try {
    const signal = request.mode === 'navigate' ? AbortSignal.timeout(4000) : undefined;
    const response = await fetch(request.url, { cache: 'no-cache', signal });
    if (response.ok) {
      await cache.put(key, response.clone());
    }
    return response;
  } catch {
    return (await cache.match(key)) ?? Response.error();
  }
}

/**
 * Whether anybody answers at an address, whoever may read what: for a home server that a page cannot reach. The page
 * itself is told the same of one that is off and of one that does not let pages in.
 */
self.addEventListener('message', (event) => {
  const { isThere } = event.data ?? {};
  if (typeof isThere === 'string') {
    const asked = fetch(isThere, { method: 'HEAD', mode: 'no-cors', credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' });
    event.waitUntil(asked.then(() => event.ports[0].postMessage(true), () => event.ports[0].postMessage(false)));
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const { scope } = self.registration;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) {
    return;
  }
  const path = request.url.slice(scope.length);
  const lasting = LASTING.find(({ part }) => part.test(path));
  event.respondWith((lasting === undefined ? newestFile(request) : lastingFile(request, lasting, path)).then(isolated));
});
