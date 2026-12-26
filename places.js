// 먹거리·놀거리 지도: 이동 동선 없이 후보 장소만 구글 지도에 모아 보여줘요.
// "＋ 장소 추가"로 둘이 찾은 곳을 핀으로 올리면 후보 고르기에도 같이 들어가요.
{
const CAT = { "숙소": ["🏨", "#0a6b74"], "맛집": ["🍲", "#e03131"], "음식·시장": ["🍜", "#e8590c"], "카페·갤러리": ["☕", "#8d6e63"], "체험": ["🎡", "#7048e8"], "액티비티": ["🧗", "#d6336c"], "휴식": ["🌿", "#2f9e44"], "섬 투어": ["🏝️", "#1c7ed6"], "코끼리": ["🐘", "#868e96"], "마사지": ["💆", "#c2255c"], "쇼핑": ["🛍️", "#f08c00"], "기타": ["📍", "#495057"] };
const ADD_CATS = ["맛집", "음식·시장", "카페·갤러리", "체험", "액티비티", "휴식", "마사지", "쇼핑", "기타"];
const AREAS = { 방콕: { lat: 13.74, lng: 100.53, z: 12 }, 크라비: { lat: 8.04, lng: 98.85, z: 11 }, 돈므앙: { lat: 13.92, lng: 100.61, z: 13 } };
const PLN = "trip-gm-places", MEK = "trip-me";
const ce = c => CAT[c] || CAT["기타"];
const guessArea = (lat, lng) => {
  if (lat < 10) return "크라비";
  const d = Math.hypot(lat - 13.912, (lng - 100.607) * Math.cos(lat * Math.PI / 180)) * 111;
  return d < 6 ? "돈므앙" : "방콕";
};
const guessCat = (types = []) => {
  const t = new Set(types), has = (...a) => a.some(x => t.has(x));
  if (has("spa", "massage", "massage_spa", "wellness_center")) return "마사지";
  if (has("cafe", "coffee_shop", "bakery", "art_gallery", "museum", "dessert_shop", "tea_house")) return "카페·갤러리";
  if (has("market", "food_court")) return "음식·시장";
  if (has("restaurant", "food", "meal_takeaway", "bar", "thai_restaurant")) return "맛집";
  if (has("shopping_mall", "store", "clothing_store", "department_store")) return "쇼핑";
  if (has("beach", "park", "natural_feature", "national_park", "garden")) return "휴식";
  if (has("gym", "sports_activity_location", "climbing_gym", "hiking_area", "diving_center")) return "액티비티";
  if (has("tourist_attraction", "amusement_park", "zoo", "aquarium", "night_club", "event_venue")) return "체험";
  return "기타";
};

window.TripPlaces = { mount(root) {
  const G = window.TripGM, esc = G.esc, CITY = G.CITY, TR = window.__trip;
  const HOTELS = [
    { id: "h-utor", name: "U TOR 야오와랏", area: "방콕", cat: "숙소", price: "12/29 → 1/1 (3박)", desc: "디럭스 욕조, 더블, 조식 포함", q: "U TOR Yaowarat Bangkok" },
    { id: "h-frank", name: "Frank 아오낭", area: "크라비", cat: "숙소", price: "1/1 → 1/5 (4박)", desc: "디럭스, 조식 표시 없음", q: "Frank Hotel Ao Nang Krabi" },
    { id: "h-reset", name: "RESET at DMK", area: "돈므앙", cat: "숙소", price: "1/5 → 1/6 (1박)", desc: "조식 없음, 환불 불가. 공항에서 7.4km", q: "RESET at DMK Don Mueang Bangkok" }
  ];
  const getAll = () => HOTELS.concat(window.__allCands ? window.__allCands() : window.TRIP.cands);
  let all = getAll();
  let area = "전체", cat = "전체";
  const cats = ["전체", ...Object.keys(CAT).filter(c => c !== "기타")];
  root.innerHTML = `
  <h2>먹거리·놀거리 지도</h2>
  <p class="lead">숙소와 후보를 모아 본 지도예요. 핀을 누르면 구글 사진·평점·영업시간이 떠요. 새로 찾은 곳은 지도 위 <b>＋ 장소 추가</b>로 올려 주세요.</p>
  <div class="chips" id="pa">${["전체", ...Object.keys(AREAS)].map(a => `<button class="chip" data-a="${a}" aria-pressed="${a === "전체"}">${a}</button>`).join("")}</div>
  <div class="chips scrollx" id="pc">${cats.map(c => `<button class="chip" data-c="${c}" aria-pressed="${c === "전체"}">${CAT[c] ? CAT[c][0] + " " : ""}${c}</button>`).join("")}<button class="chip" data-c="mine" aria-pressed="false">⭐ 우리가 추가</button></div>
  <div class="mapbox"><div id="pmap"></div>
    <div class="gkey" id="pkey" hidden><div><b>구글 지도 키를 넣어 주세요</b><p class="muted">이 브라우저에만 저장돼요. 지도가 열리는 다른 기기에서 이 탭 아래쪽 QR 코드를 띄우고 카메라로 찍으면 키를 치지 않아도 돼요.</p>
      <input id="pkeyin" type="password" autocomplete="off" placeholder="AIza..." aria-label="구글 지도 API 키"><button class="btn main" id="pkeyok">저장하고 지도 보기</button><p class="gerr" id="perr" role="alert"></p></div></div>
    <div class="mapcap"><b id="pcount"></b><span id="pnote"></span></div>
    <button class="fab" id="padd" type="button" hidden>＋ 장소 추가</button>
  </div>
  <ol class="plist" id="plist"></ol>
  <div class="linkbox card"><b>📲 다른 폰에서도 똑같이 쓰기</b><p class="muted" id="lkmsg"></p><div class="row"><button class="btn main" id="pqr" type="button" aria-expanded="false" aria-controls="qrbox">QR 코드 보기</button><button class="btn" id="plink" type="button">연결 링크 보내기</button></div>
    <div class="qrbox" id="qrbox" hidden><div id="qrimg" role="img" aria-label="다른 폰 연결 QR 코드"></div><p class="muted">폰 카메라로 비추고 뜨는 주소를 누르면 지도 키가 저장돼요. QR에 키가 들어 있으니 이 화면을 찍어서 다른 곳에 올리지 마세요.</p></div>
    <details class="syncset" id="syncset"><summary>공유 저장소 주소 넣기 (처음 한 번)</summary>
      <form id="syncform" class="row2"><input type="url" id="syncin" inputmode="url" autocomplete="off" placeholder="https://script.google.com/macros/s/…/exec" aria-label="공유 저장소 주소"><button class="btn main" type="submit">연결</button></form>
      <p class="gerr2" id="syncerr" role="alert"></p></details></div>
  <div class="sheet-bg" id="sbg" hidden></div>
  <div class="sheet" id="sheet" role="dialog" aria-modal="true" aria-labelledby="sh-t" hidden>
    <div class="sh-head"><b id="sh-t">장소 추가</b><button class="x" id="shx" type="button" aria-label="닫기">✕</button></div>
    <div class="sh-body" id="shb"></div>
  </div>`;
  const $ = s => root.querySelector(s);
  let map, AM, Place, ACS, Token, info, ready = false, items = [], done = false, busy = false;
  const missing = new Set();
  const cache = (() => { try { return JSON.parse(localStorage.getItem(PLN) || "{}"); } catch (e) { return {}; } })();
  const saveC = () => { try { localStorage.setItem(PLN, JSON.stringify(cache)); } catch (e) {} };
  const vis = c => (area === "전체" || c.area === area) && (cat === "전체" || (cat === "mine" ? !!c.custom : c.cat === cat));
  const nm = () => TR ? TR.names() : { a: "현우", b: "해인" };
  const me = () => { try { return localStorage.getItem(MEK) || "a"; } catch (e) { return "a"; } };

  function renderList() {
    const rows = all.filter(vis);
    $("#plist").innerHTML = rows.map(c => `<li><button data-id="${esc(c.id)}"><span class="pe${c.custom ? " mine" : ""}" style="--c:${ce(c.cat)[1]}">${ce(c.cat)[0]}</span><span class="lt"><b>${esc(c.name)}</b><br><span class="muted">${esc(c.area)} · ${esc(c.cat)}${c.custom ? " · " + esc(byName(c)) + " 추가" : " · " + esc(c.price)}</span></span></button></li>`).join("") || '<li class="empty">조건에 맞는 곳이 없어요.</li>';
    const lbl = cat === "mine" ? "우리가 추가한 곳 " : cat === "전체" ? "" : cat + " ";
    $("#pcount").textContent = `${area === "전체" ? "" : area + " "}${lbl}${rows.length}곳`;
  }
  const byName = c => c.by ? (nm()[c.by] || c.by) : "직접";
  function apply(fit = true) {
    renderList(); if (!ready) return;
    const b = new google.maps.LatLngBounds(); let n = 0;
    items.forEach(it => { const on = vis(it.c); it.mk.map = on ? map : null; if (on) { b.extend(it.mk.position); n++; } });
    if (fit) { if (n > 1) map.fitBounds(b, 60); else if (n === 1) { map.setCenter(b.getCenter()); map.setZoom(15); } }
    const want = all.filter(vis), lost = want.filter(c => missing.has(c.id)).length;
    $("#pnote").textContent = !done && n + lost < want.length ? "나머지 핀은 위치를 찾는 중이에요…" : lost ? `${lost}곳은 구글 지도에서 위치를 못 찾아 목록에만 있어요` : "";
  }
  function pinEl(c) {
    const d = document.createElement("div"); d.className = "gpin2" + (c.cat === "숙소" ? " stay" : "") + (c.custom ? " mine" : "");
    if (c.cat === "숙소") d.dataset.name = c.name;
    d.style.setProperty("--c", ce(c.cat)[1]); d.textContent = ce(c.cat)[0]; return d;
  }
  function addMarker(c, h) {
    const mk = new AM({ map: vis(c) ? map : null, position: { lat: h.lat, lng: h.lng }, content: pinEl(c), title: c.name });
    const it = { c, h, mk }; mk.addListener("gmp-click", () => open(it)); items.push(it); return it;
  }
  async function open(it) {
    const c = it.c, box = document.createElement("div"); box.className = "ginfo";
    const extra = c.custom
      ? `<div class="muted">${esc(c.cat)} · ⭐ ${esc(byName(c))} 추가</div>${c.desc ? `<p class="memo">“${esc(c.desc)}”</p>` : ""}`
      : `<div class="muted">${esc(c.cat)} · ${esc(c.price)}${c.when ? " · " + esc(c.when) : ""}</div>`;
    box.innerHTML = `<b>${esc(c.name)}</b>${extra}<div class="gload">구글 정보를 불러오는 중…</div>`;
    info.setContent(box); info.open({ map, anchor: it.mk });
    await G.fillInfo(box, Place, it.h.id, extra, c.custom ? "" : `<p>${esc(c.desc || "")}</p>`);
    const acts = document.createElement("div"); acts.className = "gacts";
    acts.innerHTML = `<a class="btn sm" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.name)}&query_place_id=${encodeURIComponent(it.h.id)}" target="_blank" rel="noopener">구글 지도 앱</a>${c.custom ? '<button class="btn sm ghost" type="button" data-del>핀 삭제</button>' : ""}`;
    box.appendChild(acts);
    const del = acts.querySelector("[data-del]");
    if (del) del.onclick = () => {
      if (del.dataset.sure) { TR.write("custom", c.id, null); TR.write("picks", c.id, null); info.close(); TR.toast("핀을 지웠어요"); return; }
      del.dataset.sure = 1; del.textContent = "한 번 더 누르면 삭제"; del.classList.add("warn");
    };
  }
  async function locate() {
    for (const c of all.slice()) {
      if (items.some(it => it.c.id === c.id)) continue;
      let h = c.pid && c.lat ? { id: c.pid, lat: c.lat, lng: c.lng } : cache[c.id];
      if (h === undefined || (h === null && c.q)) {
        try { const { places } = await Place.searchByText({ textQuery: c.q || (c.name + " " + (CITY[c.area] || c.area)), fields: ["id", "location"], maxResultCount: 1 }); h = places[0] ? { id: places[0].id, lat: places[0].location.lat(), lng: places[0].location.lng() } : null; }
        catch (e) { missing.add(c.id); continue; }
        cache[c.id] = h; saveC();
      }
      if (!h) { missing.add(c.id); continue; }
      addMarker(c, h);
      if (items.length % 8 === 0) apply();
    }
    done = true; apply();
  }
  // 다른 폰에서 추가·삭제한 장소를 지도에 반영해요.
  function sync() {
    all = getAll(); if (!ready || !done) { renderList(); return; }
    const ids = new Set(all.map(c => c.id));
    items = items.filter(it => { if (ids.has(it.c.id)) { const nc = all.find(c => c.id === it.c.id); if (nc !== it.c && nc.custom) it.c = nc; return true; } it.mk.map = null; return false; });
    const fresh = all.filter(c => c.custom && c.lat && c.pid && !items.some(it => it.c.id === c.id));
    fresh.forEach(c => addMarker(c, { id: c.pid, lat: c.lat, lng: c.lng }));
    apply(false);
  }
  let st; document.addEventListener("trip:data", () => { clearTimeout(st); st = setTimeout(sync, 50); });

  // ---------- 장소 추가 시트 ----------
  let token = null, sel = null, qTimer = 0, qSeq = 0;
  const sheet = $("#sheet"), sbg = $("#sbg"), shb = $("#shb");
  const fitVV = () => { if (window.visualViewport) sheet.style.setProperty("--vvh", visualViewport.height + "px"); };
  if (window.visualViewport) visualViewport.addEventListener("resize", fitVV);
  function openSheet(pre) {
    if (!TR || !TR.isReady()) { (TR ? TR.toast : alert)("아직 불러오는 중이에요. 잠시 후 다시 눌러 주세요."); return; }
    info && info.close();
    sel = null; token = new Token(); fitVV();
    sheet.hidden = sbg.hidden = false; document.documentElement.classList.add("lock");
    requestAnimationFrame(() => { sheet.classList.add("on"); sbg.classList.add("on"); });
    if (pre) choose(pre); else searchStep();
  }
  function closeSheet() {
    sheet.classList.remove("on"); sbg.classList.remove("on"); document.documentElement.classList.remove("lock");
    setTimeout(() => { sheet.hidden = sbg.hidden = true; shb.innerHTML = ""; }, 220);
    $("#padd").focus({ preventScroll: true });
  }
  function searchStep(q = "") {
    $("#sh-t").textContent = "장소 추가";
    shb.innerHTML = `<input type="search" id="sq" enterkeyhint="search" autocomplete="off" placeholder="가게·장소 이름 (예: 쩟페어 야시장)" aria-label="장소 검색" value="${esc(q)}">
      <p class="muted" id="shint">한글이나 영어로 이름을 쳐 보세요. 지도에서 가게 아이콘을 눌러서 추가할 수도 있어요.</p>
      <ul class="sugg" id="sugg" role="listbox" aria-label="검색 결과"></ul>`;
    const inp = shb.querySelector("#sq");
    inp.addEventListener("input", () => { clearTimeout(qTimer); qTimer = setTimeout(() => suggest(inp.value), 280); });
    inp.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); clearTimeout(qTimer); suggest(inp.value, true); inp.blur(); } });
    setTimeout(() => inp.focus(), 60);
    if (q) suggest(q);
  }
  function bias() {
    const a = AREAS[area]; if (a) return { center: a, radius: 30000 };
    const c = map.getCenter(); return { center: { lat: c.lat(), lng: c.lng() }, radius: 50000 };
  }
  async function suggest(raw, full) {
    let q = raw.trim(); const ul = shb.querySelector("#sugg"), hint = shb.querySelector("#shint"); if (!ul) return;
    if (/^https?:\/\//.test(q)) { // 구글 지도 링크를 붙여 넣은 경우
      const m = q.match(/\/place\/([^/@?]+)/) || q.match(/[?&]q(?:uery)?=([^&]+)/);
      if (m) q = decodeURIComponent(m[1].replace(/\+/g, " "));
      else { ul.innerHTML = ""; hint.textContent = "짧은 공유 링크(maps.app.goo.gl)는 읽을 수 없어요. 가게 이름으로 검색해 주세요."; return; }
    }
    if (q.length < 2) { ul.innerHTML = ""; return; }
    const my = ++qSeq; hint.textContent = "찾는 중…";
    let rows = [];
    try {
      if (full) throw 0;
      const { suggestions } = await ACS.fetchAutocompleteSuggestions({ input: q, sessionToken: token, locationBias: bias(), language: "ko", region: "th" });
      rows = suggestions.filter(s => s.placePrediction).map(s => ({ main: s.placePrediction.mainText.text, sub: s.placePrediction.secondaryText ? s.placePrediction.secondaryText.text : "", place: () => s.placePrediction.toPlace() }));
    } catch (e) {
      try {
        const { places } = await Place.searchByText({ textQuery: q, fields: ["id", "displayName", "formattedAddress"], locationBias: bias(), maxResultCount: 8, language: "ko" });
        rows = places.map(p => ({ main: p.displayName, sub: p.formattedAddress, place: () => p }));
      } catch (e2) { if (my === qSeq) { hint.textContent = "검색하지 못했어요. 잠시 후 다시 해 주세요."; ul.innerHTML = ""; } return; }
    }
    if (my !== qSeq) return;
    hint.textContent = rows.length ? "" : "검색 결과가 없어요. 영어 이름으로도 쳐 보세요.";
    ul.innerHTML = rows.map((r, i) => `<li><button type="button" role="option" data-i="${i}"><b>${esc(r.main)}</b><span>${esc(r.sub)}</span></button></li>`).join("");
    ul.onclick = e => { const b = e.target.closest("[data-i]"); if (b) choose(rows[+b.dataset.i].place()); };
  }
  async function choose(place) {
    shb.innerHTML = '<p class="muted">장소 정보를 불러오는 중…</p>';
    try { await place.fetchFields({ fields: ["id", "displayName", "location", "formattedAddress", "types", "photos", "rating", "userRatingCount"] }); }
    catch (e) { shb.innerHTML = '<p class="muted">이 장소 정보를 가져오지 못했어요.</p><button class="btn" type="button" id="back">다시 검색</button>'; shb.querySelector("#back").onclick = () => searchStep(); return; }
    token = new Token();
    const dup = all.find(c => c.pid === place.id || (items.find(it => it.c.id === c.id && it.h.id === place.id)));
    const lat = place.location.lat(), lng = place.location.lng();
    sel = { pid: place.id, name: place.displayName || "", addr: place.formattedAddress || "", lat, lng, area: guessArea(lat, lng), cat: guessCat(place.types), by: me() };
    const ph = place.photos && place.photos[0] ? `<img src="${esc(place.photos[0].getURI({ maxWidth: 600 }))}" alt="">` : "";
    const n = nm();
    $("#sh-t").textContent = "이 장소를 핀으로 올릴까요?";
    shb.innerHTML = `<div class="pv">${ph}<div><b>${esc(sel.name)}</b>${place.rating ? `<div>★ ${place.rating} (${(place.userRatingCount || 0).toLocaleString("ko-KR")})</div>` : ""}<div class="muted">${esc(sel.addr)}</div></div></div>
      ${dup ? `<p class="warnline">이미 지도에 있는 곳이에요: ${esc(dup.name)}</p>` : ""}
      <form id="pform" class="pform">
        <fieldset><legend>분류</legend><div class="chips">${ADD_CATS.map(c => `<button type="button" class="chip" data-pc="${c}" aria-pressed="${c === sel.cat}">${CAT[c][0]} ${c}</button>`).join("")}</div></fieldset>
        <fieldset><legend>지역</legend><div class="chips">${Object.keys(AREAS).map(a => `<button type="button" class="chip" data-pa="${a}" aria-pressed="${a === sel.area}">${a}</button>`).join("")}</div></fieldset>
        <fieldset><legend>누가 추가해요?</legend><div class="chips">${["a", "b"].map(k => `<button type="button" class="chip" data-pb="${k}" aria-pressed="${k === sel.by}">${esc(n[k])}</button>`).join("")}</div></fieldset>
        <label>한 줄 메모 (선택)<input type="text" id="pmemo" maxlength="80" enterkeyhint="done" placeholder="예: 팟타이 맛집이래, 저녁에 가자"></label>
        <div class="sh-acts"><button type="button" class="btn ghost" id="back">다시 검색</button><button type="submit" class="btn main">📍 핀 올리기</button></div>
      </form>`;
    const f = shb.querySelector("#pform");
    f.addEventListener("click", e => {
      const b = e.target.closest("button[data-pc],button[data-pa],button[data-pb]"); if (!b) return;
      const [k, attr] = b.dataset.pc ? ["cat", "pc"] : b.dataset.pa ? ["area", "pa"] : ["by", "pb"];
      sel[k] = b.dataset[attr]; f.querySelectorAll(`[data-${attr}]`).forEach(x => x.setAttribute("aria-pressed", x === b));
    });
    shb.querySelector("#back").onclick = () => searchStep();
    f.addEventListener("submit", e => { e.preventDefault(); save(); });
  }
  function save() {
    if (!sel || busy) return; busy = true;
    const memo = (shb.querySelector("#pmemo").value || "").trim();
    const id = "g" + Date.now().toString(36);
    try { localStorage.setItem(MEK, sel.by); } catch (e) {}
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(sel.name)}&query_place_id=${encodeURIComponent(sel.pid)}`;
    TR.write("custom", id, { name: sel.name, area: sel.area, cat: sel.cat, price: "가격 미정", cost: 0, when: "", desc: memo, url, pid: sel.pid, lat: sel.lat, lng: sel.lng, addr: sel.addr, by: sel.by, at: Date.now() });
    const s = sel; closeSheet(); busy = false;
    TR.toast(`📍 ${s.name} 추가했어요`);
    setTimeout(() => {
      const it = items.find(x => x.c.id === id); if (!it) return;
      if (!vis(it.c)) { area = "전체"; cat = "전체"; root.querySelectorAll("[data-a]").forEach(b => b.setAttribute("aria-pressed", b.dataset.a === "전체")); root.querySelectorAll("[data-c]").forEach(b => b.setAttribute("aria-pressed", b.dataset.c === "전체")); apply(false); }
      map.panTo(it.mk.position); if (map.getZoom() < 14) map.setZoom(15);
      it.mk.content.classList.add("drop"); open(it);
    }, 150);
  }
  sbg.onclick = closeSheet; $("#shx").onclick = closeSheet;
  sheet.addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(); });
  $("#padd").onclick = () => openSheet();

  // ---------- 다른 폰 연결 링크 ----------
  function linkMsg() {
    const SY = window.TripSync, has = SY && SY.url();
    $("#lkmsg").textContent = has
      ? "이 링크를 카톡으로 보내서 다른 폰에서 한 번 열면, 지도 키와 공유 저장소가 같이 연결돼요. 링크에 키가 들어 있으니 둘끼리만 주고받아 주세요."
      : "공유 저장소가 아직 연결되지 않았어요. 지금은 지도 키만 담긴 링크가 만들어지고, 추가한 장소는 각자 폰에만 저장돼요.";
  }
  // QR은 이 브라우저 안에서만 그려요. 키가 들어 있어서 외부 QR 서비스에 보내면 안 돼요.
  const loadQR = () => window.qrcode ? Promise.resolve() : new Promise((res, rej) => { const s = document.createElement("script"); s.src = "qrcode.js?v=1"; s.onload = res; s.onerror = rej; document.head.append(s); });
  $("#pqr").onclick = async () => {
    const SY = window.TripSync, box = $("#qrbox"), b = $("#pqr");
    const close = () => { box.hidden = true; $("#qrimg").textContent = ""; b.textContent = "QR 코드 보기"; b.setAttribute("aria-expanded", "false"); };
    if (!box.hidden) return close();
    if (!SY || !SY.hasKey()) { TR && TR.toast("먼저 이 기기에 지도 키를 넣어 주세요."); return; }
    try { await loadQR(); } catch (e) { TR && TR.toast("QR 코드를 만들지 못했어요. 인터넷 연결을 확인해 주세요."); return; }
    const q = window.qrcode(0, "M"); q.addData(SY.link()); q.make();
    $("#qrimg").innerHTML = q.createSvgTag({ cellSize: 4, margin: 16, scalable: true });
    box.hidden = false; b.textContent = "QR 코드 숨기기"; b.setAttribute("aria-expanded", "true");
  };
  $("#plink").onclick = async () => {
    const SY = window.TripSync; if (!SY || !SY.hasKey()) { TR && TR.toast("먼저 이 폰에 지도 키를 넣어 주세요."); return; }
    const u = SY.link();
    try { if (navigator.share) { await navigator.share({ title: "방콕 크라비 여행 지도", url: u }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(u); TR && TR.toast("링크를 복사했어요. 카톡에 붙여 넣어 보내 주세요."); } catch (e) { prompt("이 링크를 복사해 보내 주세요", u); }
  };
  linkMsg();
  if (window.TripSync && window.TripSync.url()) $("#syncset").hidden = true;
  $("#syncform").onsubmit = async e => {
    e.preventDefault();
    const v = $("#syncin").value.trim(), er = $("#syncerr");
    if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(v)) { er.textContent = "주소가 https://script.google.com/macros/s/…/exec 모양인지 확인해 주세요."; return; }
    er.textContent = "확인하는 중…";
    try { const r = await fetch(v + "?t=" + Date.now()); const j = await r.json(); if (!j.ok) throw 0; }
    catch (x) { er.textContent = "연결하지 못했어요. 배포할 때 '액세스: 모든 사용자'로 했는지 확인해 주세요."; return; }
    window.TripSync.setUrl(v); er.textContent = "연결됐어요! 새로고침할게요."; setTimeout(() => location.reload(), 700);
  };
  if (window.__tripLinked) setTimeout(() => TR && TR.toast("연결 링크로 지도 키를 저장했어요"), 800);

  async function start(key) {
    $("#perr").textContent = "";
    try {
      await G.loadG(key);
      const [{ Map: GMap, InfoWindow }, marker, places] = await Promise.all([google.maps.importLibrary("maps"), google.maps.importLibrary("marker"), google.maps.importLibrary("places")]);
      AM = marker.AdvancedMarkerElement; Place = places.Place; ACS = places.AutocompleteSuggestion; Token = places.AutocompleteSessionToken;
      map = new GMap($("#pmap"), { center: { lat: 13.74, lng: 100.53 }, zoom: 12, mapId: "DEMO_MAP_ID", mapTypeControl: false, streetViewControl: false, fullscreenControl: false, gestureHandling: "greedy" });
      info = new InfoWindow({ maxWidth: 270 });
      map.addListener("click", async e => {
        if (!e.placeId) return; e.stop();
        const pid = e.placeId, box = document.createElement("div"); box.className = "ginfo"; box.innerHTML = '<div class="gload">구글 정보를 불러오는 중…</div>';
        info.setContent(box); info.setPosition(e.latLng); info.open({ map });
        await G.fillInfo(box, Place, pid);
        const known = items.find(it => it.h.id === pid);
        const b = document.createElement("div"); b.className = "gacts";
        b.innerHTML = known ? `<span class="muted">이미 핀이 있어요 (${esc(known.c.name)})</span>` : '<button class="btn sm main" type="button">＋ 우리 핀으로 추가</button>';
        box.appendChild(b);
        const btn = b.querySelector("button"); if (btn) btn.onclick = () => openSheet(new Place({ id: pid }));
      });
      if (G.denyMsg()) return;
      $("#pkey").hidden = true; $("#padd").hidden = false; ready = true; apply(); locate();
    } catch (e) { $("#pkey").hidden = false; $("#perr").textContent = G.denyMsg() || e.message || "지도를 열지 못했어요."; }
  }
  $("#pa").onclick = e => { const a = e.target.dataset.a; if (!a) return; area = a; root.querySelectorAll("[data-a]").forEach(b => b.setAttribute("aria-pressed", b.dataset.a === a)); apply(); if (ready && AREAS[a] && !items.some(it => vis(it.c))) { map.setCenter(AREAS[a]); map.setZoom(AREAS[a].z); } };
  $("#pc").onclick = e => { const b = e.target.closest("[data-c]"); if (!b) return; cat = b.dataset.c; root.querySelectorAll("[data-c]").forEach(x => x.setAttribute("aria-pressed", x === b)); apply(); };
  $("#plist").onclick = e => { const b = e.target.closest("[data-id]"); if (!b || !ready) return; const it = items.find(x => x.c.id === b.dataset.id); if (it) { it.mk.map = map; map.panTo(it.mk.position); open(it); $("#pmap").scrollIntoView({ block: "nearest", behavior: "smooth" }); } };
  G.onDeny(m => { ready = false; $("#pkey").hidden = false; $("#perr").textContent = m; });
  $("#pkeyok").onclick = () => G.submitKey($("#pkeyin").value, start);
  renderList();
  const k = G.key(); if (G.denyMsg()) return; if (k) start(k); else $("#pkey").hidden = false;
} };
}
