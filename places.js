// 먹거리·놀거리 지도: 이동 동선 없이 후보 장소만 구글 지도에 모아 보여줘요.
{
const CAT = { "숙소": ["🏨", "#0a6b74"], "음식·시장": ["🍜", "#e8590c"], "카페·갤러리": ["☕", "#8d6e63"], "체험": ["🎡", "#7048e8"], "액티비티": ["🧗", "#d6336c"], "휴식": ["🌿", "#2f9e44"], "섬 투어": ["🏝️", "#1c7ed6"], "코끼리": ["🐘", "#868e96"], "마사지": ["💆", "#c2255c"] };
const AREAS = { 방콕: { lat: 13.74, lng: 100.53, z: 12 }, 크라비: { lat: 8.04, lng: 98.85, z: 11 }, 돈므앙: { lat: 13.92, lng: 100.61, z: 13 } };
const PLN = "trip-gm-places";
window.TripPlaces = { mount(root) {
  const G = window.TripGM, esc = G.esc, CITY = G.CITY;
  const HOTELS = [
    { id: "h-utor", name: "U TOR 야오와랏", area: "방콕", cat: "숙소", price: "12/29 → 1/1 (3박)", desc: "디럭스 욕조, 더블, 조식 포함", q: "U TOR Yaowarat Bangkok" },
    { id: "h-frank", name: "Frank 아오낭", area: "크라비", cat: "숙소", price: "1/1 → 1/5 (4박)", desc: "디럭스, 조식 표시 없음", q: "Frank Hotel Ao Nang Krabi" },
    { id: "h-reset", name: "RESET at DMK", area: "돈므앙", cat: "숙소", price: "1/5 → 1/6 (1박)", desc: "조식 없음, 환불 불가. 공항에서 7.4km", q: "RESET at DMK Don Mueang Bangkok" }
  ];
  const all = HOTELS.concat(window.__allCands ? window.__allCands() : window.TRIP.cands);
  let area = "전체", cat = "전체";
  const cats = ["전체", ...Object.keys(CAT).filter(c => all.some(x => x.cat === c))];
  root.innerHTML = `
  <h2>먹거리·놀거리 지도</h2>
  <p class="lead">숙소 3곳과 후보 ${all.length - 3}곳만 모아 본 지도예요. 핀을 누르면 구글에 등록된 사진, 평점, 영업시간이 떠요.</p>
  <div class="chips" id="pa">${["전체", ...Object.keys(AREAS)].map(a => `<button class="chip" data-a="${a}" aria-pressed="${a === "전체"}">${a}</button>`).join("")}</div>
  <div class="chips" id="pc">${cats.map(c => `<button class="chip" data-c="${c}" aria-pressed="${c === "전체"}">${CAT[c] ? CAT[c][0] + " " : ""}${c}</button>`).join("")}</div>
  <div class="mapbox"><div id="pmap"></div>
    <div class="gkey" id="pkey" hidden><div><b>구글 지도 키를 넣어 주세요</b><p class="muted">이 브라우저에만 저장돼요. 지도 탭에서 이미 넣었다면 새로고침해 주세요.</p>
      <input id="pkeyin" type="password" autocomplete="off" placeholder="AIza..." aria-label="구글 지도 API 키"><button class="btn main" id="pkeyok">저장하고 지도 보기</button><p class="gerr" id="perr" role="alert"></p></div></div>
    <div class="mapcap"><b id="pcount">후보 ${all.length}곳</b><span id="pnote"></span></div>
  </div>
  <ol class="plist" id="plist"></ol>`;
  const $ = s => root.querySelector(s);
  let map, AM, Place, info, ready = false, items = [], done = false;
  const missing = new Set();
  const cache = (() => { try { return JSON.parse(localStorage.getItem(PLN) || "{}"); } catch (e) { return {}; } })();
  const saveC = () => { try { localStorage.setItem(PLN, JSON.stringify(cache)); } catch (e) {} };
  const vis = c => (area === "전체" || c.area === area) && (cat === "전체" || c.cat === cat);

  function renderList() {
    const rows = all.filter(vis);
    $("#plist").innerHTML = rows.map(c => `<li><button data-id="${esc(c.id)}"><span class="pe" style="--c:${(CAT[c.cat] || ["", "#555"])[1]}">${(CAT[c.cat] || ["📍"])[0]}</span><span class="lt"><b>${esc(c.name)}</b><br><span class="muted">${esc(c.area)} · ${esc(c.cat)} · ${esc(c.price)}</span></span></button></li>`).join("");
    $("#pcount").textContent = `${area === "전체" ? "" : area + " "}${cat === "전체" ? "" : cat + " "}${rows.length}곳`;
  }
  function apply() {
    renderList();
    const b = new google.maps.LatLngBounds(); let n = 0;
    items.forEach(it => { const on = vis(it.c); it.mk.map = on ? map : null; if (on) { b.extend(it.mk.position); n++; } });
    if (n > 1) map.fitBounds(b, 60); else if (n === 1) { map.setCenter(b.getCenter()); map.setZoom(15); }
    const want = all.filter(vis), lost = want.filter(c => missing.has(c.id)).length;
    $("#pnote").textContent = !done && n + lost < want.length ? "나머지 핀은 위치를 찾는 중이에요…" : lost ? `${lost}곳은 구글 지도에서 위치를 못 찾아 목록에만 있어요` : "";
  }
  async function open(it) {
    const c = it.c, box = document.createElement("div"); box.className = "ginfo";
    const extra = `<div class="muted">${esc(c.cat)} · ${esc(c.price)}${c.when ? " · " + esc(c.when) : ""}</div>`;
    box.innerHTML = `<b>${esc(c.name)}</b>${extra}<div class="gload">구글 정보를 불러오는 중…</div>`;
    info.setContent(box); info.open({ map, anchor: it.mk });
    G.fillInfo(box, Place, it.h.id, extra, `<p>${esc(c.desc || "")}</p>`);
  }
  async function locate() {
    for (const c of all) {
      let h = cache[c.id];
      if (h === undefined || (h === null && c.q)) {
        try { const { places } = await Place.searchByText({ textQuery: c.q || (c.name + " " + (CITY[c.area] || c.area)), fields: ["id", "location"], maxResultCount: 1 }); h = places[0] ? { id: places[0].id, lat: places[0].location.lat(), lng: places[0].location.lng() } : null; }
        catch (e) { missing.add(c.id); continue; }
        cache[c.id] = h; saveC();
      }
      if (!h) { missing.add(c.id); continue; }
      const d = document.createElement("div"); d.className = "gpin2" + (c.cat === "숙소" ? " stay" : ""); if (c.cat === "숙소") d.dataset.name = c.name; d.style.setProperty("--c", (CAT[c.cat] || ["", "#555"])[1]); d.textContent = (CAT[c.cat] || ["📍"])[0];
      const mk = new AM({ map: vis(c) ? map : null, position: { lat: h.lat, lng: h.lng }, content: d, title: c.name });
      const it = { c, h, mk }; mk.addListener("gmp-click", () => open(it)); items.push(it);
      if (items.length % 8 === 0) apply();
    }
    done = true; apply();
  }
  async function start(key) {
    $("#perr").textContent = "";
    try {
      await G.loadG(key);
      const [{ Map: GMap, InfoWindow }, marker, places] = await Promise.all([google.maps.importLibrary("maps"), google.maps.importLibrary("marker"), google.maps.importLibrary("places")]);
      AM = marker.AdvancedMarkerElement; Place = places.Place;
      map = new GMap($("#pmap"), { center: { lat: 13.74, lng: 100.53 }, zoom: 12, mapId: "DEMO_MAP_ID", mapTypeControl: false, streetViewControl: false, gestureHandling: "greedy" });
      info = new InfoWindow({ maxWidth: 270 });
      map.addListener("click", e => { if (!e.placeId) return; e.stop(); const box = document.createElement("div"); box.className = "ginfo"; box.innerHTML = '<div class="gload">구글 정보를 불러오는 중…</div>'; info.setContent(box); info.setPosition(e.latLng); info.open({ map }); G.fillInfo(box, Place, e.placeId); });
      $("#pkey").hidden = true; ready = true; locate();
    } catch (e) { $("#pkey").hidden = false; $("#perr").textContent = e.message || "지도를 열지 못했어요."; }
  }
  $("#pa").onclick = e => { const a = e.target.dataset.a; if (!a) return; area = a; root.querySelectorAll("[data-a]").forEach(b => b.setAttribute("aria-pressed", b.dataset.a === a)); ready ? apply() : renderList(); if (ready && AREAS[a] && !items.some(it => vis(it.c))) { map.setCenter(AREAS[a]); map.setZoom(AREAS[a].z); } };
  $("#pc").onclick = e => { const c = e.target.dataset.c; if (!c) return; cat = c; root.querySelectorAll("[data-c]").forEach(b => b.setAttribute("aria-pressed", b.dataset.c === c)); ready ? apply() : renderList(); };
  $("#plist").onclick = e => { const b = e.target.closest("[data-id]"); if (!b || !ready) return; const it = items.find(x => x.c.id === b.dataset.id); if (it) { it.mk.map = map; open(it); $("#pmap").scrollIntoView({ block: "nearest", behavior: "smooth" }); } };
  $("#pkeyok").onclick = () => { const v = $("#pkeyin").value.trim(); if (!v) return; G.setKey(v); start(v); };
  renderList();
  const k = G.key(); if (k) start(k); else $("#pkey").hidden = false;
} };
}
