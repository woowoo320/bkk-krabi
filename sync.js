// 둘이 같이 쓰는 저장소: 구글 시트(Apps Script 웹 앱)에 저장해요.
// 주소는 저장소 코드에 넣지 않고, 각 폰 브라우저에만 저장해요. "다른 폰 연결 링크"를 한 번 열면 들어가요.
{
const SKEY = "trip-sync-url", KEYN = "trip-gmaps-key";
const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) {} } };

// 연결 링크(#k=…&s=…)로 열면 키와 저장소 주소를 저장하고 주소창에서 지워요.
(() => {
  const h = location.hash.slice(1); if (!/(^|&)(k|s)=/.test(h)) return;
  const p = new URLSearchParams(h), k = p.get("k"), s = p.get("s");
  if (k && /^AIza[\w-]{20,}$/.test(k)) ls.set(KEYN, k);
  if (s && /^https:\/\/script\.google(usercontent)?\.com\//.test(s)) ls.set(SKEY, s);
  history.replaceState(null, "", location.pathname + location.search + "#places");
  window.__tripLinked = true;
})();
// 사이트가 이미 열린 탭에서 연결 링크를 열면 주소 뒤쪽만 바뀌어서, 새로고침해야 키가 저장돼요.
addEventListener("hashchange", () => { if (/^#(.*&)?(k|s)=/.test(location.hash)) location.reload(); });

const url = () => ls.get(SKEY);
let pendingN = 0, listener = null, timer = 0, lastJson = "";

async function pull() {
  const u = url(); if (!u) throw new Error("no-url");
  const r = await fetch(u + (u.includes("?") ? "&" : "?") + "t=" + Date.now(), { cache: "no-store" });
  const j = await r.json(); if (!j.ok) throw new Error(j.error || "sheet");
  return j.data || {};
}
async function tick() {
  if (pendingN || document.hidden || !listener) return;
  try { const d = await pull(); const s = JSON.stringify(d); if (s !== lastJson && !pendingN) { lastJson = s; listener(d); } } catch (e) {}
}
function put(col, id, data) {
  const u = url(); pendingN++;
  return fetch(u, { method: "POST", body: JSON.stringify({ col, id, data }) })
    .then(r => r.json()).then(j => { if (!j.ok) throw new Error(j.error || "sheet"); })
    .finally(() => { pendingN--; if (!pendingN) { lastJson = ""; tick(); } });
}
async function start(onData) {
  const d = await pull(); lastJson = JSON.stringify(d); listener = onData;
  clearInterval(timer); timer = setInterval(tick, 8000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) tick(); });
  addEventListener("focus", tick);
  return d;
}
function link() {
  const p = new URLSearchParams(), k = ls.get(KEYN), s = url();
  if (k) p.set("k", k); if (s) p.set("s", s);
  return location.origin + location.pathname + "#" + p.toString();
}
window.TripSync = { url, setUrl: v => ls.set(SKEY, v), start, put, link, hasKey: () => !!ls.get(KEYN) };
}
