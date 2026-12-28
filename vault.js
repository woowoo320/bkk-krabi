// 서류함: docs.bin은 AES-256-GCM으로 잠근 파일이에요. 이 저장소에는 잠긴 파일만 있고, 열쇠는 어디에도 적지 않아요.
// 열쇠가 든 링크(#d=…)를 한 번 열면 그 폰 브라우저에만 저장돼요. 풀린 내용은 저장하지 않고 화면에만 띄워요.
{
const DKEY = "trip-docs-key", STORE = "trip-docs", FILE = "docs.bin?v=97e254bb7e", AAD = "trip-docs-1";
const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); return true; } catch (e) { return false; } } };
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const IN_APP = /KAKAOTALK|Instagram|FBAN|FBAV|Line\/|NAVER|DaumApps/i.test(navigator.userAgent);
const pick = t => (/(?:[#&]d=|^)([\w-]{43})(?:&|$)/.exec(String(t).trim()) || [])[1];
let memKey = null, opened = null, root = null, urls = [];

(() => {
  if (!/^#(.*&)?d=/.test(location.hash)) return;
  const k = pick(location.hash);
  if (k) { memKey = k; ls.set(DKEY, k); }
  history.replaceState(null, "", location.pathname + location.search + "#docs");
})();
addEventListener("hashchange", () => { if (/^#(.*&)?d=/.test(location.hash)) location.reload(); });
// 입국심사 앞에서 급하게 열 때 오프닝이 가리지 않게 해요.
if (location.hash === "#docs") try { sessionStorage.setItem("trip-intro", "1"); } catch (e) {}

const key = () => memKey || ls.get(DKEY);
async function cipher() {
  const c = await (window.caches ? caches.open(STORE).catch(() => null) : null);
  const hit = c && await c.match(FILE);
  if (hit) return hit.arrayBuffer();
  let r;
  try { r = await fetch(FILE); if (!r.ok) throw 0; }
  catch (e) { throw new Error("서류를 받지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요."); }
  if (c) try { await c.put(FILE, r.clone()); for (const q of await c.keys()) if (!q.url.endsWith(FILE)) await c.delete(q); } catch (e) {}
  return r.arrayBuffer();
}
async function unlock() {
  const raw = Uint8Array.from(atob(key().replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
  const buf = await cipher();
  let plain;
  try {
    const k = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["decrypt"]);
    plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: buf.slice(0, 12), additionalData: new TextEncoder().encode(AAD) }, k, buf.slice(12));
  } catch (e) { const x = new Error("열쇠가 맞지 않아요. 받은 링크를 다시 열어 주세요."); x.badKey = true; throw x; }
  const n = new DataView(plain).getUint32(0), base = 4 + n;
  const { docs } = JSON.parse(new TextDecoder().decode(new Uint8Array(plain, 4, n)));
  const blob = b => new Blob([plain.slice(base + b.o, base + b.o + b.n)], { type: b.t });
  const url = b => { const u = URL.createObjectURL(blob(b)); urls.push(u); return u; };
  return docs.map(d => ({ ...d, qr: url(d.qr), pages: d.pages.map(url), file: new File([blob(d.pdf)], d.pdf.name, { type: "application/pdf" }) }));
}

const inApp = () => IN_APP ? `<p class="dc-warn">카톡 같은 앱 안에서 열렸어요. 메뉴에서 <b>다른 브라우저로 열기</b>를 눌러 사파리나 크롬에서 열어야 다음에도 바로 열려요.</p>` : "";
function locked(msg) {
  root.innerHTML = `<h2>서류함</h2>${inApp()}
  <div class="card"><h3>이 폰에서는 아직 잠겨 있어요</h3><p>받은 서류함 링크를 이 브라우저에서 한 번 열거나, 아래에 붙여 넣으세요. 한 번 열면 다음부터는 바로 열려요.</p>
  <form class="row" id="dc-form"><input type="text" id="dc-link" placeholder="서류함 링크 붙여 넣기" aria-label="서류함 링크" autocomplete="off" autocapitalize="off" spellcheck="false" style="flex:1"><button class="btn main" type="submit">열기</button></form>
  <p class="dc-err" role="alert">${esc(msg || "")}</p></div>`;
  root.querySelector("#dc-form").addEventListener("submit", e => {
    e.preventDefault(); const k = pick(root.querySelector("#dc-link").value);
    if (!k) { root.querySelector(".dc-err").textContent = "링크 끝까지 복사됐는지 확인해 주세요."; return; }
    memKey = k; ls.set(DKEY, k); show();
  });
}
const esim = d => `<p><a class="btn main dc-go" href="${esc(d.ios)}" target="_blank" rel="noopener">아이폰에 바로 설치</a></p>
  <p class="muted">방콕 공항 와이파이에 연결한 다음 누르세요. 설치하면 10일이 바로 시작돼요. 버튼이 안 되면 QR을 길게 누르거나, 설정 → 셀룰러 → eSIM 추가 → 세부사항 직접 입력에 아래 내용을 넣으세요.</p>
  <dl class="dc-kv">${[["SM-DP+ 주소", d.smdp], ["활성화 코드", d.code], ["APN", d.apn]].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd><button class="btn sm" data-copy="${esc(v)}">복사</button></div>`).join("")}</dl>`;
function list() {
  root.innerHTML = `<h2>서류함</h2>${inApp()}<p class="lead">누르면 QR이 크게 떠요. 한 번 연 폰에서는 인터넷 없이도 열려요.</p>
  <div class="dc-list">${opened.map((d, i) => `<button class="card dc-item" data-doc="${i}"><img src="${d.qr}" alt="" width="64" height="64"><span><b>${esc(d.title)}</b><span class="muted">${esc(d.note)}</span></span></button>`).join("")}</div>
  <p class="muted">이 링크를 가진 사람은 누구나 서류를 볼 수 있으니 둘만 가지고 계세요. <button class="btn sm ghost" id="dc-lock">이 폰에서 잠그기</button></p>`;
}
function detail(i) {
  const d = opened[i];
  root.innerHTML = `<div class="dc-top"><button class="btn" id="dc-back">← 목록</button></div>
  <h2>${esc(d.title)}</h2><p class="lead">${esc(d.note)}</p>
  <div class="dc-qr"><img src="${d.qr}" alt="${esc(d.title)} QR 코드" width="720" height="720"></div>
  ${d.kind === "esim" ? esim(d) : ""}
  <p><button class="btn" id="dc-save" data-i="${i}">PDF 저장·공유</button></p>
  <h3>원본</h3>${d.pages.map((p, n) => `<img class="dc-page" src="${p}" alt="${esc(d.title)} 원본 ${n + 1}쪽">`).join("")}`;
  root.scrollIntoView();
}
async function show() {
  if (!key()) { locked(); return; }
  root.innerHTML = `<h2>서류함</h2><p class="lead">서류를 여는 중이에요…</p>`;
  try { opened = opened || await unlock(); list(); if (location.hash === "#docs") root.scrollIntoView(); }
  catch (e) {
    if (e.badKey) { memKey = null; ls.set(DKEY, null); locked(e.message); return; }
    root.innerHTML = `<h2>서류함</h2><div class="card"><p role="alert">${esc(e.message)}</p><button class="btn main" id="dc-retry">다시 열기</button></div>`;
  }
}
async function save(d) {
  try { if (navigator.canShare && navigator.canShare({ files: [d.file] })) { await navigator.share({ files: [d.file] }); return; } }
  catch (e) { if (e.name === "AbortError") return; }
  const u = URL.createObjectURL(d.file), a = document.createElement("a"); a.href = u; a.download = d.file.name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 60000);
}
function mount(el) {
  root = el;
  el.addEventListener("click", async e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.doc) detail(+b.dataset.doc);
    else if (b.id === "dc-back") { list(); root.scrollIntoView(); }
    else if (b.id === "dc-retry") show();
    else if (b.id === "dc-save") save(opened[+b.dataset.i]);
    else if (b.dataset.copy) { try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "복사됨"; } catch (x) { b.textContent = "길게 눌러 복사"; } }
    else if (b.id === "dc-lock") {
      memKey = null; opened = null; ls.set(DKEY, null); urls.forEach(u => URL.revokeObjectURL(u)); urls = [];
      if (window.caches) caches.delete(STORE); locked();
    }
  });
  show();
}
window.TripVault = { mount };
// 인터넷이 없어도 사이트가 열리게 해요.
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register("sw.js").catch(() => {});
}
