const CACHE = "flash-field-v10.9-offline";
const VERSION = "field10-9-offline";
const APP = [
  "./", "./index.html", "./manifest.webmanifest?v=" + VERSION,
  "./icon-192.png", "./icon-512.png", "./icon-maskable.png",
  "./apple-touch-icon.png", "./icon.svg", "./toy-photos.jpg",
  ...["styles.css", "camera-data.js", "flash-data.js", "sensitivity-data.js",
      "toy-data.js", "range-meter.js", "range-support.js", "app.js"].map(name => "./" + name + "?v=" + VERSION)
];
const assets = APP.map(path => new URL(path, self.registration.scope).href);
const assetSet = new Set(assets);

// Reject HTTP errors, redirects and HTML error pages disguised as app assets.
async function usable(url, response) {
  if (!response || response.status !== 200 || response.redirected ||
      response.headers.get("content-length") === "0") return false;
  const type = response.headers.get("content-type") || "";
  const path = new URL(url).pathname;
  if (path.endsWith("/") || path.endsWith("index.html")) {
    return type.includes("text/html") && (await response.text()).includes("app.js?v=" + VERSION);
  }
  if (path.endsWith(".js")) return /javascript|ecmascript/i.test(type);
  if (path.endsWith(".css")) return type.includes("text/css");
  if (path.endsWith(".webmanifest")) return /json|manifest/i.test(type);
  return type.startsWith("image/");
}

async function missingFiles() {
  if (!await caches.has(CACHE)) return assets;
  const cache = await caches.open(CACHE);
  const valid = await Promise.all(assets.map(async url => usable(url, await cache.match(url))));
  if (!await caches.has(CACHE)) return assets;
  return assets.filter((url, i) => !valid[i]);
}

// A cache handle can outlive the entry in Cache Storage. Always verify by
// reopening the named cache after a write, including when another tab is open.
let pendingRepair;
function repair() {
  if (pendingRepair) return pendingRepair;
  pendingRepair = (async () => {
    let missing = await missingFiles();
    if (!missing.length) return;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      // If the named cache disappears mid-write, reopen it and make one more pass.
      for (let pass = 0; pass < 2; pass++) {
        const cache = await caches.open(CACHE);
        const writes = await Promise.allSettled(missing.map(async url => {
          const response = await fetch(url, {cache: "reload", signal: controller.signal});
          if (!await usable(url, response.clone())) throw new Error("Invalid offline asset");
          await cache.put(url, response);
        }));
        const failed = writes.find(result => result.status === "rejected");
        if (failed && await caches.has(CACHE)) throw failed.reason;
        missing = await missingFiles();
        if (!missing.length) return;
      }
      throw new Error("Incomplete offline cache");
    } finally {
      clearTimeout(timeout);
    }
  })().finally(() => { pendingRepair = null; });
  return pendingRepair;
}

self.addEventListener("install", event => {
  event.waitUntil(repair().then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith("flash-field-v") && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
    // A page from the previous version cannot request a check. Queue one for
    // after all activate listeners (including third-party cleanup) finish.
    const worker = self.registration.active;
    worker?.addEventListener("statechange", () => {
      if (worker.state === "activated") worker.postMessage({type:"flash-field-activated"});
    }, {once:true});
  })());
});

self.addEventListener("message", event => {
  if (event.data?.type === "flash-field-activated" && event.source?.scriptURL === self.location.href) {
    event.waitUntil(repair().catch(() => console.warn("Offline files need another check on app launch.")));
    return;
  }
  const port = event.ports[0];
  if (event.data?.type !== "flash-field-offline" || !port) return;
  const reply = state => port.postMessage({version: VERSION, state});
  event.waitUntil((async () => {
    try {
      if ((await missingFiles()).length) {
        if (!event.data.online) return reply("missing");
        reply("saving");
        await repair();
      }
      reply("ready");
    } catch {
      reply("failed");
    } finally {
      port.close();
    }
  })());
});

// Even with no cached HTML, an active worker can offer a way back online.
function reconnectPage() {
  return new Response(`<!doctype html><html lang="ko"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Flash / Field</title>
<style>body{margin:12vh auto;padding:24px;max-width:26em;font:16px/1.6 system-ui;background:#f5f2eb;color:#23251f}a{display:inline-block;padding:10px 22px;background:#3f654c;color:white;border-radius:4px}</style>
<strong>FLASH / FIELD</strong><p id="notice">오프라인 파일이 부족합니다. 인터넷에 연결한 뒤 다시 시도하세요.</p>
<a id="retry" href="./">다시 시도</a>
<script>
let english = !navigator.language.startsWith("ko");
try { const lang = JSON.parse(localStorage.getItem("flashfield-language-v1")); if (lang) english = lang === "en"; } catch {}
if (english) {
  document.documentElement.lang = "en";
  document.getElementById("notice").textContent = "Offline files are missing. Connect to the internet and try again.";
  document.getElementById("retry").textContent = "Retry";
}
window.addEventListener("online", () => location.reload(), {once:true});
</script></html>`, {headers: {"Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store"}});
}

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) return response;
      } catch {}
      try {
        const missing = await missingFiles();
        const required = missing.some(url => /\.(js|css)(\?|$)/.test(url));
        if (!required) {
          for (const url of assets.slice(0, 2)) {
            if (!missing.includes(url)) {
              const page = await caches.match(url, {cacheName:CACHE});
              if (page) return page;
            }
          }
        }
      } catch {}
      return reconnectPage();
    })());
  } else if (assetSet.has(request.url)) {
    event.respondWith((async () => {
      try {
        const cached = await caches.match(request, {cacheName:CACHE});
        if (cached && await usable(request.url, cached.clone())) return cached;
      } catch {}
      return fetch(request);
    })());
  }
});
