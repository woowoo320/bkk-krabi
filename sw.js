// 인터넷이 없을 때도 사이트를 열 수 있게, 마지막으로 받은 화면을 폰에 남겨 둬요.
// 화면(index.html)은 항상 새 것을 먼저 받고, 4초 안에 안 오면 남겨 둔 것을 보여 줘요.
const CACHE = "trip-site-1";
const HOME = new URL("./", self.location).href;
async function precache() {
  const c = await caches.open(CACHE), r = await fetch(HOME, { cache: "no-cache" });
  if (!r.ok) throw new Error("home");
  const html = await r.clone().text(); await c.put(HOME, r);
  const files = [...html.matchAll(/(?:src|href)="([\w./-]+\.(?:js|css)\?v=\w+)"/g)].map(m => m[1]);
  await c.addAll([...files, "img/haein.webp", "img/hyunwoo.webp"]);
}
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(precache()); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
async function page(req) {
  const c = await caches.open(CACHE);
  const net = fetch(req).then(r => { if (r.ok) c.put(HOME, r.clone()); return r; });
  net.catch(() => {});
  const old = await c.match(HOME);
  if (!old) return net;
  return Promise.race([net.catch(() => old), new Promise(res => setTimeout(res, 4000, old))]);
}
async function asset(req) {
  const c = await caches.open(CACHE), hit = await c.match(req);
  if (hit) return hit;
  const r = await fetch(req);
  if (r.status === 200) c.put(req, r.clone());
  return r;
}
self.addEventListener("fetch", e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== "GET" || u.origin !== location.origin || !u.href.startsWith(HOME)) return;
  if (q.mode === "navigate") { if (u.pathname === new URL(HOME).pathname || u.pathname.endsWith("/index.html")) e.respondWith(page(q)); return; }
  // 주소에 버전이 붙은 파일과 그림만 남겨 둬요. 서류(docs.bin)는 vault.js가 따로 보관해요.
  if (!u.pathname.endsWith("/docs.bin") && (/^\?v=/.test(u.search) || /\/img\//.test(u.pathname))) e.respondWith(asset(q));
});
