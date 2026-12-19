// 이동 동선 지도: 진짜 구글 지도 (Maps JavaScript API). 키는 이 브라우저에만 저장돼요.
{
const P = {
  home: { n: "집 (의정부)", lat: 37.738, lon: 127.034 },
  ICN: { q: "Incheon International Airport", n: "인천공항", lat: 37.4602, lon: 126.4407 },
  PKX: { q: "Beijing Daxing International Airport", n: "베이징 다싱", lat: 39.509, lon: 116.411 },
  BKK: { q: "Suvarnabhumi Airport", n: "수완나품(BKK)", lat: 13.69, lon: 100.75 },
  UTOR: { q: "U TOR Yaowarat Bangkok", n: "U TOR 야오와랏", lat: 13.7326, lon: 100.5135 },
  DMK: { q: "Don Mueang International Airport", n: "돈므앙(DMK)", lat: 13.9126, lon: 100.6068 },
  RESET: { q: "RESET at DMK Don Mueang", n: "RESET at DMK", lat: 13.935, lon: 100.64, approx: true },
  KBV: { q: "Krabi International Airport", n: "크라비 공항", lat: 8.0992, lon: 98.9862 },
  AONANG: { q: "Frank Hotel Ao Nang Krabi", n: "Frank 아오낭", lat: 8.0326, lon: 98.8238 },
  RAILAY: { q: "Railay Beach Krabi", n: "라일레이", lat: 8.0115, lon: 98.837 },
  PHIPHI: { q: "Phi Phi Islands", n: "피피섬", lat: 7.7407, lon: 98.7784 },
  XMN: { q: "Xiamen Gaoqi International Airport", n: "샤먼 가오치", lat: 24.544, lon: 118.128 }
};
const LEGS = [
  ["12/29", "home", "ICN", "bus", "7200 공항버스, 10:00쯤 출발"],
  ["12/29", "ICN", "PKX", "fly", "15:40 인천 출발"],
  ["12/30", "PKX", "BKK", "fly", "00:05 방콕 도착"],
  ["12/30", "BKK", "UTOR", "car", "새벽 차량 (수단 미정)"],
  ["1/1", "UTOR", "BKK", "car", "14:00쯤 공항으로"],
  ["1/1", "BKK", "KBV", "fly", "FD4400 17:50 → 19:15"],
  ["1/1", "KBV", "AONANG", "car", "공항 → 숙소 (수단 미정)"],
  ["1/2", "AONANG", "RAILAY", "boat", "롱테일 보트 왕복, 1인 편도 100바트"],
  ["1/3", "AONANG", "PHIPHI", "boat", "피피섬 투어 왕복"],
  ["1/5", "AONANG", "KBV", "car", "17:00쯤 공항으로"],
  ["1/5", "KBV", "DMK", "fly", "SL813 19:25 → 21:00"],
  ["1/5", "DMK", "RESET", "car", "약 7km, 늦은 체크인"],
  ["1/6", "RESET", "BKK", "car", "공항이 바뀌어요, 14:00쯤 출발"],
  ["1/6", "BKK", "XMN", "fly", "MF870 19:50 → 00:05"],
  ["1/7", "XMN", "ICN", "fly", "MF871 08:35 → 12:20"],
  ["1/7", "ICN", "home", "bus", "13:30쯤 7200 버스, 16:00쯤 집"]
].map(([d, a, b, m, t], i) => ({ i, d, a, b, m, t }));
const MODE = { fly: ["비행", "#ff5a3c"], car: ["차량", "#3cc4c0"], bus: ["버스", "#3cc4c0"], boat: ["보트", "#ffc03a"] };
const VIEWS = {
  all: ["전체 여정", ["home", "PKX", "BKK", "PHIPHI", "XMN"]],
  thai: ["태국", ["BKK", "DMK", "KBV", "PHIPHI"]],
  bkk: ["방콕", ["BKK", "UTOR", "DMK", "RESET"]],
  krabi: ["크라비", ["KBV", "AONANG", "RAILAY", "PHIPHI"]]
};
const KEYN = "trip-gmaps-key", PLN = "trip-gm-places";
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const km = (a, b) => { const R = Math.PI / 180, p = P[a], q = P[b]; const d = Math.sin((q.lat - p.lat) * R / 2) ** 2 + Math.cos(p.lat * R) * Math.cos(q.lat * R) * Math.sin((q.lon - p.lon) * R / 2) ** 2; return 6371 * 2 * Math.asin(Math.sqrt(d)); };
const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const CITY = { 방콕: "Bangkok", 크라비: "Krabi Thailand", 돈므앙: "Don Mueang Bangkok" };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const settle = m => new Promise(res => { const t = setTimeout(res, 3500); google.maps.event.addListenerOnce(m, "idle", () => { clearTimeout(t); res(); }); });
// 크게 확대·축소한 뒤에는 선명한 지도 조각이 다 올 때까지 기다려요 (흐릿한 덩어리 방지)
const tiles = (m, ms) => new Promise(res => { const t = setTimeout(res, ms); google.maps.event.addListenerOnce(m, "tilesloaded", () => { clearTimeout(t); res(); }); });
let loading = null;
function loadG(key) {
  if (window.google && google.maps && google.maps.importLibrary) return Promise.resolve();
  return loading || (loading = new Promise((res, rej) => {
    window.__gmInit = res;
    const s = document.createElement("script");
    s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&v=weekly&language=ko&region=KR&loading=async&callback=__gmInit`;
    s.onerror = () => rej(new Error("구글 지도를 불러오지 못했어요. 인터넷 연결을 확인해 주세요."));
    document.head.appendChild(s);
    setTimeout(() => rej(new Error("구글 지도 불러오기가 너무 오래 걸려요.")), 20000);
  }));
}

const FIELDS = ["displayName", "formattedAddress", "rating", "userRatingCount", "regularOpeningHours", "photos", "nationalPhoneNumber", "priceLevel"];
async function fillInfo(box, Place, id, extra, fallback) {
  try {
    const p = new Place({ id });
    await p.fetchFields({ fields: FIELDS });
    const ph = p.photos && p.photos[0] ? `<img src="${esc(p.photos[0].getURI({ maxWidth: 400 }))}" alt="">` : "";
    const hrs = p.regularOpeningHours ? `<details><summary>영업시간</summary>${p.regularOpeningHours.weekdayDescriptions.map(esc).join("<br>")}</details>` : "";
    box.innerHTML = `${ph}<b>${esc(p.displayName || "")}</b>${extra || ""}${p.rating ? `<div>★ ${p.rating} (${(p.userRatingCount || 0).toLocaleString("ko-KR")})</div>` : ""}<div class="muted">${esc(p.formattedAddress || "")}</div>${p.nationalPhoneNumber ? `<div>${esc(p.nationalPhoneNumber)}</div>` : ""}${hrs}${fallback || ""}`;
  } catch (e) { const l = box.querySelector(".gload"); if (l) l.textContent = "구글 정보를 가져오지 못했어요."; }
}
window.TripGM = { KEYN, loadG, esc, CITY, fillInfo, key: () => { try { return localStorage.getItem(KEYN); } catch (e) { return null; } }, setKey: v => { try { v ? localStorage.setItem(KEYN, v) : localStorage.removeItem(KEYN); } catch (e) {} } };

window.TripMap = { mount(root) {
  const total = LEGS.reduce((a, l) => a + km(l.a, l.b), 0), flights = LEGS.filter(l => l.m === "fly").length;
  root.innerHTML = `
  <h2>이동 동선</h2>
  <p class="lead">총 ${LEGS.length}구간 · 비행 ${flights}번 · 직선거리로 약 ${Math.round(total).toLocaleString("ko-KR")}km. 구글 지도 위에서 재생을 누르면 날짜 순서대로 따라가요.</p>
  <div class="mapbox"><div id="gmap"></div>
    <div class="gkey" id="gkey" hidden><div><b>구글 지도 키를 넣어 주세요</b><p class="muted">이 브라우저에만 저장돼요. 해인 님도 같은 키를 한 번 넣으면 돼요.</p>
      <input id="gkeyin" type="password" autocomplete="off" placeholder="AIza..." aria-label="구글 지도 API 키"><button class="btn main" id="gkeyok">저장하고 지도 보기</button><p class="gerr" id="gerr" role="alert"></p></div></div>
    <div class="mapcap" id="mapcap" aria-live="polite"><b>전체 여정</b><span>12/29 → 1/7</span></div>
    <div class="mapctl"><button class="btn main" id="mplay">▶ 동선 재생</button>
      <button class="btn ghost" id="mprev" aria-label="이전 구간">‹</button><button class="btn ghost" id="mnext" aria-label="다음 구간">›</button></div>
    <div class="mapviews">${Object.entries(VIEWS).map(([k, v]) => `<button class="chip" data-mv="${k}" aria-pressed="${k === "all"}">${v[0]}</button>`).join("")}<button class="chip" id="mpins" aria-pressed="false">후보 핀</button></div>
  </div>
  <div class="legend" style="margin-block:12px 22px">${["fly", "car", "boat"].map(m => `<span style="--c:${MODE[m][1]}">${MODE[m][0]}${m === "car" ? "·버스" : ""}</span>`).join("")}<span class="muted">핀을 누르면 구글에 등록된 영업시간·평점·사진이 떠요 · RESET 위치는 대략</span></div>
  <ol class="legs" id="mlegs">${LEGS.map(l => `<li><button data-leg="${l.i}"><span class="ld">${l.d}</span><span class="lm" style="--c:${MODE[l.m][1]}">${MODE[l.m][0]}</span><span class="lt"><b>${esc(P[l.a].n)} → ${esc(P[l.b].n)}</b><br><span class="muted">${esc(l.t)} · 약 ${Math.round(km(l.a, l.b)).toLocaleString("ko-KR")}km</span></span></button></li>`).join("")}</ol>`;

  const $ = s => root.querySelector(s);
  const cap = $("#mapcap"), playBtn = $("#mplay"), keyBox = $("#gkey"), errEl = $("#gerr");
  let map, AM, PinEl, Place, info, ready = false, active = -1, playing = false, token = 0;
  let ghost = [], prog = [], paths = LEGS.map(() => null), veh = null, stopMk = {}, candMk = [], pinsOn = false;

  const setCap = l => { cap.innerHTML = l ? `<b>${esc(l.d)} · ${esc(P[l.a].n)} → ${esc(P[l.b].n)}</b><span>${MODE[l.m][0]} · ${esc(l.t)}</span>` : `<b>전체 여정</b><span>12/29 → 1/7 · ${LEGS.length}구간</span>`; };
  const markList = i => root.querySelectorAll("#mlegs button").forEach(b => b.classList.toggle("on", +b.dataset.leg === i));
  const setView = k => root.querySelectorAll("[data-mv]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mv === k));
  const LL = k => ({ lat: P[k].lat, lng: P[k].lon });
  const fitKeys = keys => { const b = new google.maps.LatLngBounds(); keys.forEach(k => b.extend(LL(k))); map.fitBounds(b, { top: 90, bottom: 90, left: 50, right: 50 }); };
  const mid = (a, b, t) => google.maps.geometry ? google.maps.geometry.spherical.interpolate(a, b, t) : new google.maps.LatLng(a.lat() + (b.lat() - a.lat()) * t, a.lng() + (b.lng() - a.lng()) * t);

  async function legPath(i) {
    if (paths[i]) return paths[i];
    const l = LEGS[i], a = new google.maps.LatLng(LL(l.a)), b = new google.maps.LatLng(LL(l.b));
    let pts = null;
    if (l.m === "car" || l.m === "bus") {
      try {
        const { Route } = await google.maps.importLibrary("routes");
        const r = await Route.computeRoutes({ origin: LL(l.a), destination: LL(l.b), travelMode: "DRIVING", fields: ["path"] });
        pts = r.routes[0].path.map(p => new google.maps.LatLng(typeof p.lat === "function" ? p.lat() : p.lat, typeof p.lng === "function" ? p.lng() : p.lng));
      } catch (e) { pts = null; }
    }
    if (!pts) { const n = l.m === "fly" ? 80 : 30; pts = []; for (let k = 0; k <= n; k++) pts.push(l.m === "fly" ? mid(a, b, k / n) : new google.maps.LatLng(a.lat() + (b.lat() - a.lat()) * k / n, a.lng() + (b.lng() - a.lng()) * k / n)); }
    return paths[i] = pts;
  }
  const cut = (pts, p) => { const n = (pts.length - 1) * p, k = Math.floor(n), out = pts.slice(0, k + 1); if (k < pts.length - 1) { const f = n - k; out.push(new google.maps.LatLng(pts[k].lat() + (pts[k + 1].lat() - pts[k].lat()) * f, pts[k].lng() + (pts[k + 1].lng() - pts[k].lng()) * f)); } return out; };
  const polyOpts = (l, on) => ({ strokeColor: MODE[l.m][1], strokeOpacity: .95, strokeWeight: on ? 6 : 4, zIndex: on ? 5 : 3, map });

  async function drawAll() {
    for (let i = 0; i < LEGS.length; i++) { const pts = await legPath(i); prog[i] = prog[i] || new google.maps.Polyline({ ...polyOpts(LEGS[i], false), path: pts }); }
  }
  function setProg(i, p) { prog[i].setPath(p <= 0 ? [] : cut(paths[i], p)); }
  function vehicle(i, p) {
    const l = LEGS[i], pts = paths[i], c = cut(pts, p), pos = c[c.length - 1];
    if (!veh) { const d = document.createElement("div"); d.className = "gveh"; veh = new AM({ map, position: pos, content: d, zIndex: 20 }); }
    veh.content.textContent = { fly: "✈️", car: "🚗", bus: "🚌", boat: "🛥️" }[l.m]; veh.position = pos; veh.map = map;
  }
  const hideVeh = () => { if (veh) veh.map = null; };

  async function animate(i, ms) {
    const my = token; await legPath(i);
    if (RM) { setProg(i, 1); return; }
    const t0 = performance.now();
    await new Promise(res => { const step = t => { if (my !== token) { hideVeh(); return res(); } const k = Math.min(1, (t - t0) / ms), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; setProg(i, e); vehicle(i, e); k < 1 ? requestAnimationFrame(step) : (hideVeh(), res()); }; requestAnimationFrame(step); });
  }
  async function showLeg(i, fresh) {
    const l = LEGS[i]; active = i; setCap(l); markList(i); setView("");
    await legPath(i); const z0 = map.getZoom(), tl = tiles(map, 2500); const b = new google.maps.LatLngBounds(); paths[i].forEach(p => b.extend(p)); map.fitBounds(b, { top: 90, bottom: 90, left: 50, right: 50 });
    prog.forEach((pl, j) => pl && pl.setOptions({ strokeWeight: j === i ? 7 : 4, strokeOpacity: j === i ? 1 : .55 }));
    if (fresh) { setProg(i, 0); await settle(map); if (Math.abs(map.getZoom() - z0) >= 3) await tl; await sleep(RM ? 0 : 250); await animate(i, l.m === "fly" ? 2200 : 1500); }
  }
  async function play(from) {
    token++; const me = token; playing = true; playBtn.textContent = "❚❚ 멈춤";
    prog.forEach((_, j) => setProg(j, j < from ? 1 : 0));
    for (let i = from; i < LEGS.length; i++) { if (me !== token) return; await showLeg(i, true); if (me !== token) return; await sleep(350); }
    if (me !== token) return;
    stop(); active = -1; setCap(null); markList(-1); setView("all"); prog.forEach((_, j) => setProg(j, 1)); prog.forEach(pl => pl.setOptions({ strokeWeight: 4, strokeOpacity: .95 })); fitKeys(VIEWS.all[1]);
  }
  function stop() { token++; playing = false; hideVeh(); playBtn.textContent = "▶ 동선 재생"; }
  const showAll = () => { prog.forEach((pl, j) => { setProg(j, 1); pl.setOptions({ strokeWeight: 4, strokeOpacity: .95 }); }); };

  playBtn.onclick = () => { if (!ready) return; if (playing) { stop(); showAll(); } else play(active >= 0 && active < LEGS.length - 1 ? active : 0); };
  $("#mnext").onclick = () => { if (!ready) return; stop(); const i = Math.min(LEGS.length - 1, active + 1); prog.forEach((_, j) => setProg(j, j < i ? 1 : 0)); showLeg(i, true); };
  $("#mprev").onclick = () => { if (!ready) return; stop(); const i = Math.max(0, active - 1); prog.forEach((_, j) => setProg(j, j < i ? 1 : 0)); showLeg(i, true); };
  $("#mlegs").addEventListener("click", e => { const b = e.target.closest("[data-leg]"); if (!b || !ready) return; stop(); showAll(); showLeg(+b.dataset.leg, true); $("#gmap").scrollIntoView({ block: "nearest", behavior: RM ? "auto" : "smooth" }); });
  root.querySelectorAll("[data-mv]").forEach(b => b.onclick = () => { if (!ready) return; stop(); active = -1; showAll(); setCap(null); markList(-1); setView(b.dataset.mv); cap.querySelector("b").textContent = VIEWS[b.dataset.mv][0]; fitKeys(VIEWS[b.dataset.mv][1]); });

  // 후보 장소 핀: 구글 장소 검색으로 위치를 찾고, 누르면 영업시간·평점·사진을 보여줘요
  const cache = (() => { try { return JSON.parse(localStorage.getItem(PLN) || "{}"); } catch (e) { return {}; } })();
  const saveC = () => { try { localStorage.setItem(PLN, JSON.stringify(cache)); } catch (e) {} };
  const COL = { 방콕: "#ff5a3c", 크라비: "#0a6b74", 돈므앙: "#8a6bd1" };
  async function addPins() {
    const cands = (window.TRIP && TRIP.cands) || [];
    for (const c of cands) {
      if (!pinsOn) return;
      let h = cache[c.id];
      if (h === undefined || (h === null && c.q)) {
        try { const { places } = await Place.searchByText({ textQuery: c.q || (c.name + " " + (CITY[c.area] || c.area)), fields: ["id", "location"], maxResultCount: 1 }); h = places[0] ? { id: places[0].id, lat: places[0].location.lat(), lng: places[0].location.lng() } : null; }
        catch (e) { h = undefined; if (!candMk.length) { errEl.textContent = ""; $("#mpins").title = "Places API (New)를 켰는지 확인해 주세요"; } continue; }
        cache[c.id] = h; saveC();
      }
      if (!h) continue;
      const d = document.createElement("div"); d.className = "gpin"; d.style.setProperty("--c", COL[c.area] || "#555"); d.textContent = c.name.slice(0, 1);
      const mk = new AM({ map, position: { lat: h.lat, lng: h.lng }, content: d, title: c.name });
      mk.addListener("gmp-click", () => openInfo(c, h, mk));
      candMk.push(mk);
    }
  }
  async function openInfo(c, h, mk) {
    const box = document.createElement("div"); box.className = "ginfo";
    const extra = `<div class="muted">${esc(c.cat)} · ${esc(c.price)}</div>`;
    box.innerHTML = `<b>${esc(c.name)}</b>${extra}<div class="gload">구글 정보를 불러오는 중…</div>`;
    info.setContent(box); info.open({ map, anchor: mk });
    fillInfo(box, Place, h.id, extra, `<p>${esc(c.desc || "")}</p>`);
  }
  $("#mpins").onclick = async () => {
    if (!ready) return; pinsOn = !pinsOn; $("#mpins").setAttribute("aria-pressed", pinsOn);
    if (pinsOn) { if (candMk.length) candMk.forEach(m => m.map = map); else addPins(); } else { candMk.forEach(m => m.map = null); info.close(); }
  };

  async function start(key) {
    errEl.textContent = "";
    try {
      await loadG(key);
      const [{ Map: GMap, InfoWindow }, marker, places] = await Promise.all([google.maps.importLibrary("maps"), google.maps.importLibrary("marker"), google.maps.importLibrary("places")]);
      await google.maps.importLibrary("geometry");
      AM = marker.AdvancedMarkerElement; Place = places.Place;
      map = new GMap($("#gmap"), { center: { lat: 20, lng: 112 }, zoom: 4, mapId: "DEMO_MAP_ID", mapTypeControl: false, streetViewControl: false, gestureHandling: "greedy", clickableIcons: true });
      info = new InfoWindow({ maxWidth: 270 });
      map.addListener("click", e => {
        if (!e.placeId) return; e.stop();
        const box = document.createElement("div"); box.className = "ginfo"; box.innerHTML = '<div class="gload">구글 정보를 불러오는 중…</div>';
        info.setContent(box); info.setPosition(e.latLng); info.open({ map }); fillInfo(box, Place, e.placeId);
      });
      Object.keys(P).forEach(k => { if (!LEGS.some(l => l.a === k || l.b === k)) return; const d = document.createElement("div"); d.className = "gstop"; d.textContent = P[k].n; stopMk[k] = new AM({ map, position: LL(k), content: d, zIndex: 10 }); stopMk[k].addListener("gmp-click", async () => {
        const box = document.createElement("div"); box.className = "ginfo"; box.innerHTML = `<b>${esc(P[k].n)}</b><div class="gload">구글 정보를 불러오는 중…</div>`;
        info.setContent(box); info.open({ map, anchor: stopMk[k] });
        try { const { places } = await Place.searchByText({ textQuery: P[k].q || P[k].n, locationBias: LL(k), fields: ["id"], maxResultCount: 1 }); if (places[0]) fillInfo(box, Place, places[0].id); else box.querySelector(".gload").textContent = "구글 정보를 찾지 못했어요."; } catch (e) { box.querySelector(".gload").textContent = "구글 정보를 가져오지 못했어요."; }
      }); });
      keyBox.hidden = true;
      await settle(map); fitKeys(VIEWS.all[1]);
      await drawAll(); showAll(); setCap(null); fitKeys(VIEWS.all[1]); ready = true;
    } catch (e) { ready = false; keyBox.hidden = false; errEl.textContent = e.message || "지도를 열지 못했어요."; loading = null; }
  }
  window.gm_authFailure = () => { keyBox.hidden = false; errEl.textContent = "키가 거절됐어요. 키를 다시 확인하거나, 허용된 사이트 주소에서 열었는지 확인해 주세요."; try { localStorage.removeItem(KEYN); } catch (e) {} };
  $("#gkeyok").onclick = () => { const v = $("#gkeyin").value.trim(); if (!v) return; try { localStorage.setItem(KEYN, v); } catch (e) {} start(v); };
  const saved = (() => { try { return localStorage.getItem(KEYN); } catch (e) { return null; } })();
  if (saved) start(saved); else keyBox.hidden = false;
} };
}
