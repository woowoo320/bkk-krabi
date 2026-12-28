// 방콕 + 크라비 여행 사이트. 데이터는 data.js, 둘이 같이 고른 내용은 공유 저장소(db)에 저장해요.
{
const T = window.TRIP;
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const won = n => Math.round(n).toLocaleString("ko-KR") + "원";
const man = n => (Math.round(n / 1000) / 10).toLocaleString("ko-KR") + "만 원";
const CITY = { 방콕: "Bangkok", 크라비: "Krabi", 돈므앙: "Don Mueang Bangkok" };
const gmap = (name, area) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(name + " " + (CITY[area] || area || ""));
const safeUrl = u => /^https:\/\//.test(u || "") ? u : "";

// ---------- 저장 ----------
const COLS = ["picks", "decisions", "transfers", "todos", "notes", "custom", "mytodos", "settings"];
const S = {}; COLS.forEach(c => S[c] = {});
let db = null, mode = "wait", ready = false;
const LKEY = "trip-bkk-kbv-v1";
const queue = {};

function loadLocal() {
  try { const d = JSON.parse(localStorage.getItem(LKEY) || "{}"); COLS.forEach(c => S[c] = d[c] || {}); } catch (e) {}
}
function saveLocal() { try { localStorage.setItem(LKEY, JSON.stringify(S)); } catch (e) {} }

function write(col, id, data) {
  if (!ready) { toast("아직 불러오는 중이에요. 잠시 후 다시 눌러 주세요."); return; }
  if (data === null) delete S[col][id]; else S[col][id] = data;
  render();
  if (mode === "local") { saveLocal(); return; }
  if (mode === "sheet") {
    saveLocal();
    window.TripSync.put(col, id, data).catch(() => toast("공유 저장소에 저장하지 못했어요. 인터넷을 확인해 주세요."));
    return;
  }
  const path = col + "/" + id;
  queue[path] = (queue[path] || Promise.resolve()).then(() =>
    data === null ? db.doc(path).delete() : db.doc(path).set(data)
  ).catch(e => {
    if (e && e.code === "invalid_argument") { setSync("이 계정은 보기만 할 수 있어요. 수정하려면 공유에서 편집 권한이 필요해요."); }
    else toast("저장하지 못했어요. 다시 시도해 주세요.");
  });
}
const get = (col, id) => S[col][id] || {};

function setSync(t) { $("#sync").textContent = t; }

async function connect() {
  let loaded = 0;
  const timer = setTimeout(() => { if (!ready) { goLocal("공유 저장소에 연결하지 못해서 이 브라우저에만 저장돼요."); } }, 12000);
  try { db = window.claude && window.claude.use ? await window.claude.use("db") : null; } catch (e) { db = null; }
  if (!db) { clearTimeout(timer); connectSheet(); return; }
  const seen = new Set();
  COLS.forEach(c => {
    db.collection(c).onSnapshot(snap => {
      const o = {}; snap.docs.forEach(d => { o[d.id] = d.data(); });
      S[c] = o;
      if (!snap.metadata.fromCache && !seen.has(c)) { seen.add(c); loaded++; }
      if (loaded === COLS.length && !ready) { ready = true; mode = "db"; clearTimeout(timer); setSync("둘이 같이 보는 공유 저장소에 저장돼요. 바꾼 내용은 바로 서로에게 보여요."); }
      render();
    }, err => { if (!ready) { clearTimeout(timer); goLocal("공유 저장소를 쓸 수 없어서 이 브라우저에만 저장돼요."); } });
  });
}
// GitHub Pages 사이트에서는 구글 시트를 공유 저장소로 써요.
async function connectSheet() {
  const SY = window.TripSync;
  if (!SY || !SY.url()) { goLocal("아직 공유 저장소가 연결되지 않아 이 폰(브라우저)에만 저장돼요."); return; }
  setSync("공유 저장소 연결 중…");
  const take = d => { COLS.forEach(c => S[c] = d[c] || {}); saveLocal(); render(); };
  try {
    const d = await SY.start(take);
    loadLocal();
    const empty = !COLS.some(c => d[c] && Object.keys(d[c]).length);
    if (empty) { // 처음 연결할 때만: 이 폰에 있던 내용을 시트로 올려요.
      const ups = []; COLS.forEach(c => Object.entries(S[c]).forEach(([id, v]) => ups.push(SY.put(c, id, v))));
      await Promise.allSettled(ups);
    } else take(d);
    mode = "sheet"; ready = true;
    setSync("둘이 같이 보는 공유 저장소에 저장돼요. 추가한 장소와 찜이 서로의 폰에 보여요.");
    render();
  } catch (e) { goLocal("공유 저장소에 연결하지 못해서 이 폰(브라우저)에만 저장돼요."); }
}
window.__trip = { write: (c, id, d) => write(c, id, d), get: (c, id) => get(c, id), names: () => names(), isReady: () => ready, toast: t => toast(t) };

function goLocal(msg) { if (ready) return; mode = "local"; ready = true; loadLocal(); setSync(msg); render(); }

let tt;
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => el.classList.remove("on"), 2200); }

// ---------- 데이터 도우미 ----------
const names = () => ({ a: (S.settings.names || {}).a || "현우", b: (S.settings.names || {}).b || "해인" });
const allCands = () => T.cands.concat(Object.entries(S.custom).map(([id, c]) => ({ ...c, id, custom: true })));
window.__allCands = () => allCands();
const candById = id => allCands().find(c => c.id === id);
const dayById = id => T.days.find(d => d.id === id);
const dayAreas = { d1229: [], d1230: ["방콕"], d1231: ["방콕"], d0101: ["방콕", "크라비"], d0102: ["크라비"], d0103: ["크라비"], d0104: ["크라비"], d0105: ["크라비", "돈므앙"], d0106: ["돈므앙", "방콕"], d0107: [] };
const slotOrder = t => {
  if (/^\d\d:\d\d$/.test(t)) { const h = +t.slice(0, 2); return h < 4 ? 0.5 : h < 11 ? 1 : h < 14 ? 2 : h < 17 ? 3 : h < 21 ? 4 : 5; }
  return { "새벽": 0.6, "오전": 1, "낮": 2, "오후": 3, "나머지": 3.5, "저녁": 4, "밤": 5, "자정": 5.9, "자정쯤": 5.9 }[t] ?? 3;
};
function placed() { return allCands().filter(c => get("picks", c.id).day).map(c => ({ c, p: get("picks", c.id) })); }
function decChoice(d) { const ch = get("decisions", d.id).choice; return d.options.find(o => o.id === ch); }
function budget() {
  const paid = T.paid.reduce((a, x) => a + x[1], 0);
  const must = T.must.reduce((a, x) => a + x[1], 0);
  const fixed = T.fixedPlans.reduce((a, x) => a + x[1], 0);
  let dec = 0, decOpen = 0;
  T.decisions.forEach(d => { const o = decChoice(d); if (o) dec += o.cost; else { decOpen++; dec += Math.min(...d.options.map(x => x.cost)); } });
  const picks = placed().reduce((a, x) => a + (+x.c.cost || 0), 0);
  return { paid, must, fixed, dec, decOpen, picks, total: paid + must + fixed + dec + picks };
}
function transferSum() {
  let s = 0, n = 0;
  T.transfers.forEach(t => { const ch = get("transfers", t.id).choice; const o = t.opts.find(x => x[0] === ch); if (o) { s += o[2]; n++; } });
  return { s, n };
}

// ---------- 화면: 한눈에 ----------
function vHome() {
  const b = budget(), left = T.cap - b.total;
  const todoLeft = T.todos.filter(t => !todoDone(t)).length + Object.values(S.mytodos).filter(t => !t.done).length;
  const decLeft = T.decisions.filter(d => !decChoice(d)).length + T.transfers.filter(t => !get("transfers", t.id).choice).length;
  const pc = placed().length;
  const nm = names();
  const both = allCands().filter(c => { const w = get("picks", c.id).who || {}; return w.a && w.b; }).length;
  return `
  <div class="stats">
    <div class="stat card"><b data-n="${b.total}">${won(b.total).replace("원", "")}</b><span>예상 총액 (원) · 상한까지 ${left >= 0 ? man(left) + " 남음" : man(-left) + " 초과"}</span></div>
    <div class="stat card ${decLeft ? "alert" : ""}"><b data-n="${decLeft}">${decLeft}</b><span>아직 안 고른 결정 (투어·이동)</span></div>
    <div class="stat card"><b data-n="${pc}">${pc}</b><span>일정에 넣은 후보 · 둘 다 찜 ${both}개</span></div>
    <div class="stat card ${todoLeft ? "alert" : ""}"><b data-n="${todoLeft}">${todoLeft}</b><span>남은 할 일</span></div>
  </div>
  ${T.decisions.length ? `<div class="sec">
    <h2>지금 고를 것</h2>
    <p class="lead">하나를 누르면 바로 저장되고 예산에도 반영돼요. 예약까지 끝나면 '예약함'을 켜 주세요.</p>
    <div class="grid">${T.decisions.map(decCard).join("")}</div>
  </div>` : ""}
  <div class="sec">
    <h2>남은 할 일 (급한 것)</h2>
    <div class="card">${T.todos.filter(t => t[0] === "now").map(todoRow).join("")}
      <p class="muted"><a href="#todo">할 일 전체 보기</a></p></div>
  </div>
  <div class="sec">
    <h2>12/19에 같이 할 일</h2>
    <ol class="card" style="padding-left:36px;margin:0">
      <li><a href="#pick">후보 고르기</a>에서 마음에 드는 곳에 각자 ♥ 누르기 (${esc(nm.a)} · ${esc(nm.b)})</li>
      <li>'둘 다 찜'으로 거른 다음, 날짜와 시간대를 골라 일정에 넣기</li>
      <li><a href="#pick">공항 이동 6구간</a> 고르기</li>
      <li><a href="#money">예산</a>에서 상한 안인지 확인하고 예약하기</li>
    </ol>
  </div>`;
}
function decCard(d) {
  const st = get("decisions", d.id), ch = st.choice;
  return `<div class="card dec">
    <div class="row"><h3>${esc(d.title)}</h3>${st.booked ? '<span class="pill done">예약함</span>' : ch ? '<span class="pill plan">고름</span>' : '<span class="pill open">미선택</span>'}</div>
    <p class="muted">${esc(d.note)}</p>
    ${d.options.map(o => `<label class="opt ${ch === o.id ? "sel" : ""}">
      <input type="radio" name="dec-${d.id}" data-act="dec" data-id="${d.id}" data-v="${o.id}" ${ch === o.id ? "checked" : ""}>
      <span><b>${esc(o.name)}</b><br><span class="muted">${esc(o.desc)}</span>${o.url ? ` · <a href="${esc(o.url)}" target="_blank" rel="noopener">예약 페이지</a>` : ""}</span>
      <span class="c">${man(o.cost)}</span></label>`).join("")}
    <div class="row" style="margin-top:10px">
      <label class="chk"><input type="checkbox" data-act="decbook" data-id="${d.id}" ${st.booked ? "checked" : ""} ${ch ? "" : "disabled"}><span>예약함</span></label>
      ${ch ? `<button class="btn sm ghost" data-act="decclear" data-id="${d.id}">선택 취소</button>` : ""}
    </div>
  </div>`;
}

// ---------- 화면: 날짜별 일정 ----------
function vDays() {
  return `<h2>날짜별 일정</h2>
  <p class="lead"><span class="pill done">예약 완료</span> <span class="pill plan">정함</span> <span class="pill open">미정</span> · 색칠된 줄은 후보에서 넣은 일정이에요. 시간은 모두 현지시간.</p>
  ${T.days.map(dayBlock).join("")}`;
}
function dayBlock(d) {
  const rows = [];
  d.items.forEach(it => rows.push({ o: slotOrder(it[0]), html: `<div class="it"><span class="t">${esc(it[0])}</span><span>${esc(it[1])}</span><span class="acts"><span class="pill ${it[2]}">${{ done: "예약", plan: "정함", open: "미정" }[it[2]]}</span></span></div>` }));
  T.decisions.filter(x => x.day === d.id).forEach(x => {
    const o = decChoice(x), st = get("decisions", x.id);
    rows.push({ o: slotOrder(x.slot), html: `<div class="it"><span class="t">${esc(x.slot)}</span><span>${esc(x.title.replace(/^\S+\s/, ""))}: ${o ? "<b>" + esc(o.name) + "</b> · " + esc(o.desc) : '<a href="#home">아직 미선택</a>'}</span><span class="acts"><span class="pill ${st.booked ? "done" : o ? "plan" : "open"}">${st.booked ? "예약" : o ? "정함" : "미정"}</span></span></div>` });
  });
  placed().filter(x => x.p.day === d.id).forEach(({ c, p }) => {
    rows.push({ o: slotOrder(p.slot || "오후") + 0.01, html: `<div class="it pk"><span class="t">${esc(p.slot || "")}</span><span><b>${esc(c.name)}</b> · ${esc(c.price)}${c.when ? `<br><span class="muted">${esc(c.when)}</span>` : ""}</span><span class="acts">
      <button class="btn sm ${p.booked ? "main" : "ghost"}" data-act="pbook" data-id="${esc(c.id)}">${p.booked ? "예약함 ✓" : "예약 표시"}</button>
      <button class="btn sm ghost" data-act="unplace" data-id="${esc(c.id)}" aria-label="${esc(c.name)} 일정에서 빼기">빼기</button></span></div>` });
  });
  rows.sort((a, b) => a.o - b.o);
  const areas = dayAreas[d.id];
  const cands = allCands().filter(c => !get("picks", c.id).day && (areas.includes(c.area)));
  const liked = cands.filter(c => { const w = get("picks", c.id).who || {}; return w.a || w.b; });
  const rest = cands.filter(c => !liked.includes(c));
  const opt = c => `<option value="${esc(c.id)}">${esc(c.name)} (${esc(c.area)} · ${esc(c.cat)})</option>`;
  const note = get("notes", d.id).text || "";
  return `<div class="day" id="day-${d.id}">
    <div class="dh"><b>${esc(d.date)}</b><span>${esc(d.dow)}요일</span><span class="where">${esc(d.place)}</span></div>
    <div>
      ${rows.map(r => r.html).join("") || '<p class="muted">아직 아무것도 없어요.</p>'}
      <p class="sleep">잠자리: ${esc(d.sleep)}</p>
      ${areas.length ? `<div class="adder">
        <select id="add-${d.id}" aria-label="${esc(d.date)}에 넣을 후보"><option value="">후보에서 골라 넣기…</option>
          ${liked.length ? `<optgroup label="♥ 찜한 후보">${liked.map(opt).join("")}</optgroup>` : ""}
          <optgroup label="전체 후보">${rest.map(opt).join("")}</optgroup></select>
        <select id="slot-${d.id}" aria-label="시간대">${T.slots.map(s => `<option>${s}</option>`).join("")}</select>
        <button class="btn main" data-act="addday" data-id="${d.id}">넣기</button></div>` : ""}
      <textarea id="note-${d.id}" data-act="note" data-id="${d.id}" placeholder="메모 (식당, 시간, 주의할 점…)">${esc(note)}</textarea>
    </div></div>`;
}

// ---------- 화면: 후보 고르기 ----------
const F = (() => { try { return JSON.parse(localStorage.getItem("trip-filter") || "null") || {}; } catch (e) { return {}; } })();
F.area = F.area || "전체"; F.cat = F.cat || "전체"; F.only = F.only || "all"; F.q = F.q || ""; F.sort = F.sort || "base";
const saveF = () => { try { localStorage.setItem("trip-filter", JSON.stringify(F)); } catch (e) {} };
function filtered() {
  let list = allCands();
  if (F.area !== "전체") list = list.filter(c => c.area === F.area);
  if (F.cat !== "전체") list = list.filter(c => c.cat === F.cat);
  const w = c => get("picks", c.id).who || {};
  if (F.only === "like") list = list.filter(c => w(c).a || w(c).b);
  if (F.only === "both") list = list.filter(c => w(c).a && w(c).b);
  if (F.only === "in") list = list.filter(c => get("picks", c.id).day);
  if (F.q) { const q = F.q.toLowerCase(); list = list.filter(c => [c.name, c.desc, c.when, c.cat].join(" ").toLowerCase().includes(q)); }
  if (F.sort === "cheap") list = list.slice().sort((a, b) => (+a.cost || 0) - (+b.cost || 0));
  if (F.sort === "pricey") list = list.slice().sort((a, b) => (+b.cost || 0) - (+a.cost || 0));
  return list;
}
function vPick() {
  const cats = ["전체", ...new Set(allCands().map(c => c.cat))];
  const nm = names();
  const list = filtered();
  const chip = (k, v, label) => `<button class="chip" data-act="f" data-k="${k}" data-v="${esc(v)}" aria-pressed="${F[k] === v}">${esc(label || v)}</button>`;
  const ts = transferSum();
  return `<h2>후보 고르기</h2>
  <p class="lead">각자 마음에 드는 곳에 ♥를 누르고, 날짜와 시간대를 골라 일정에 넣어요. 넣은 후보는 날짜별 일정과 예산에 바로 들어가요.</p>
  <div class="filters">${["전체", "방콕", "크라비", "돈므앙"].map(a => chip("area", a)).join("")}</div>
  <div class="filters">${cats.map(c => chip("cat", c)).join("")}</div>
  <div class="filters">${chip("only", "all", "모두")}${chip("only", "like", "♥ 찜한 것")}${chip("only", "both", "둘 다 찜")}${chip("only", "in", "일정에 넣은 것")}
    <input type="search" id="q" placeholder="검색 (예: 카페, 선셋)" value="${esc(F.q)}" aria-label="후보 검색">
    <select id="sort" aria-label="정렬"><option value="base" ${F.sort === "base" ? "selected" : ""}>기본 순서</option><option value="cheap" ${F.sort === "cheap" ? "selected" : ""}>싼 순</option><option value="pricey" ${F.sort === "pricey" ? "selected" : ""}>비싼 순</option></select></div>
  <p class="muted">${list.length}개 보는 중</p>
  <div class="grid" id="cands">${list.length ? list.map(c => candCard(c, nm)).join("") : '<div class="empty">조건에 맞는 후보가 없어요.</div>'}</div>

  <details class="add card"><summary>＋ 후보 직접 추가하기</summary>
    <form id="addform" class="form">
      <label>이름<input type="text" id="cf-name" required></label>
      <label>지역<select id="cf-area"><option>방콕</option><option>크라비</option><option>돈므앙</option></select></label>
      <label>분류<input type="text" id="cf-cat" placeholder="예: 식당" list="catlist"></label>
      <label>가격 설명<input type="text" id="cf-price" placeholder="예: 2인 약 3만 원"></label>
      <label>예산에 넣을 금액 (2인, 원)<input type="number" id="cf-cost" min="0" step="1000" inputmode="numeric"></label>
      <label>언제·어디<input type="text" id="cf-when"></label>
      <label>설명<input type="text" id="cf-desc"></label>
      <label>링크 (https://)<input type="url" id="cf-url"></label>
      <button class="btn main" type="submit">추가</button>
    </form>
    <datalist id="catlist">${cats.slice(1).map(c => `<option value="${esc(c)}">`).join("")}<option value="식당"></datalist>
  </details>

  <div class="sec">
    <h2>공항 이동 6구간</h2>
    <p class="lead">구간마다 하나씩 골라요. 고른 6구간 합계는 ${ts.n ? `<b>${won(ts.s)}</b> (${ts.n}/6구간)` : "아직 없음"}이고, 예산의 태국 내 교통 167,200원 안에서 써요.</p>
    <div class="grid">${T.transfers.map(trCard).join("")}</div>
  </div>`;
}
function candCard(c, nm) {
  const p = get("picks", c.id), w = p.who || {};
  const url = safeUrl(c.url);
  const day = p.day ? dayById(p.day) : null;
  return `<article class="card cand ${day ? "in" : ""}">
    <div class="row"><span class="pill">${esc(c.area)} · ${esc(c.cat)}</span>${c.custom ? '<span class="pill">직접 추가</span>' : ""}${day ? `<span class="where">${esc(day.date)} ${esc(p.slot || "")}에 넣음</span>` : ""}</div>
    <h3>${esc(c.name)}</h3>
    <p>${esc(c.desc)}</p>
    <p><span class="price">${esc(c.price)}</span>${c.when ? ` · <span class="muted">${esc(c.when)}</span>` : ""}</p>
    <p class="links">${url ? `<a href="${esc(url)}" target="_blank" rel="noopener">자세히 / 예약</a>` : ""}<a href="${gmap(c.name, c.area)}" target="_blank" rel="noopener">구글 지도에서 열기</a></p>
    <div class="row">
      <button class="heart" data-act="heart" data-id="${esc(c.id)}" data-w="a" aria-pressed="${!!w.a}">♥ ${esc(nm.a)}</button>
      <button class="heart" data-act="heart" data-id="${esc(c.id)}" data-w="b" aria-pressed="${!!w.b}">♥ ${esc(nm.b)}</button>
      ${c.custom ? `<button class="btn sm ghost" data-act="delcustom" data-id="${esc(c.id)}">삭제</button>` : ""}
    </div>
    <div class="place">
      ${day ? `<button class="btn sm ghost" data-act="unplace" data-id="${esc(c.id)}">일정에서 빼기</button>`
      : `<select id="pd-${esc(c.id)}" aria-label="날짜">${T.days.filter(d => dayAreas[d.id].includes(c.area)).map(d => `<option value="${d.id}">${esc(d.date)} ${esc(d.dow)}</option>`).join("")}</select>
        <select id="ps-${esc(c.id)}" aria-label="시간대">${T.slots.map(s => `<option>${s}</option>`).join("")}</select>
        <button class="btn sm main" data-act="place" data-id="${esc(c.id)}">일정에 넣기</button>`}
    </div>
  </article>`;
}
function trCard(t) {
  const st = get("transfers", t.id), ch = st.choice;
  return `<div class="card">
    <div class="row"><h3>${esc(t.title)}</h3>${st.booked ? '<span class="pill done">예약함</span>' : ch ? '<span class="pill plan">고름</span>' : '<span class="pill open">미선택</span>'}</div>
    ${t.note ? `<p class="muted">${esc(t.note)}</p>` : ""}
    ${t.opts.map(o => `<label class="opt ${ch === o[0] ? "sel" : ""}"><input type="radio" name="tr-${t.id}" data-act="tr" data-id="${t.id}" data-v="${o[0]}" ${ch === o[0] ? "checked" : ""}>
      <span><b>${esc(o[1])}</b><br><span class="muted">${esc(o[3])}</span></span><span class="c">${o[2] ? man(o[2]) : "미정"}</span></label>`).join("")}
    <div class="row" style="margin-top:8px"><label class="chk"><input type="checkbox" data-act="trbook" data-id="${t.id}" ${st.booked ? "checked" : ""} ${ch ? "" : "disabled"}><span>예약함</span></label></div>
  </div>`;
}

// ---------- 화면: 예산 ----------
function vMoney() {
  const b = budget();
  const parts = [["결제 완료", b.paid, "#0a6b74"], ["꼭 쓸 돈", b.must, "#3cc4c0"], ["정한 일정 (라일레이·입장료·왓 사켓·카오산)", b.fixed + b.dec, "#ffb08a"], ["일정에 넣은 후보", b.picks, "#ff5a3c"]];
  const max = Math.max(T.cap * 1.08, b.total * 1.03);
  const pct = v => (v / max * 100).toFixed(2) + "%";
  const left = T.cap - b.total;
  const pl = placed();
  return `<h2>예산 (2인)</h2>
  <p class="lead">결제 완료 + 꼭 쓸 돈 + 고른 투어 + 일정에 넣은 후보를 더한 값이에요. 일정에 넣거나 빼면 바로 바뀌어요.</p>
  <div class="row" style="gap:28px;align-items:flex-end">
    <div><span class="muted">예상 총액</span><div class="big">${won(b.total)}</div></div>
    <div><span class="muted">상한 ${man(T.cap)}까지</span><div class="big" style="color:${left >= 0 ? "var(--sea2)" : "var(--coral2)"}">${left >= 0 ? man(left) + " 남음" : man(-left) + " 초과"}</div></div>
  </div>
  <div class="bar" role="img" aria-label="예산 막대">
    ${parts.map(p => `<i style="width:${pct(p[1])};background:${p[2]}" title="${esc(p[0])} ${won(p[1])}"></i>`).join("")}
    <span class="mk" style="left:${pct(T.target)}">처음 목표 ${man(T.target).replace(" 원", "")}</span>
    <span class="mk" style="left:${pct(T.cap)}">상한 ${man(T.cap).replace(" 원", "")}</span>
  </div>
  <div class="legend">${parts.map(p => `<span style="--c:${p[2]}">${esc(p[0])} ${won(p[1])}</span>`).join("")}</div>
  ${b.decOpen ? `<p class="muted">아직 고르지 않은 결정 ${b.decOpen}개는 가장 싼 선택지로 계산했어요.</p>` : ""}
  <div class="grid sec">
    <div class="card"><h3>결제 완료</h3><table><tbody>${T.paid.map(x => `<tr><td>${esc(x[0])}</td><td class="n">${won(x[1])}</td></tr>`).join("")}</tbody><tfoot><tr><td>합계</td><td class="n">${won(b.paid)}</td></tr></tfoot></table></div>
    <div class="card"><h3>꼭 쓸 돈</h3><table><tbody>${T.must.map(x => `<tr><td>${esc(x[0])}<br><span class="muted">${esc(x[2])}</span></td><td class="n">${won(x[1])}</td></tr>`).join("")}</tbody><tfoot><tr><td>합계</td><td class="n">${won(b.must)}</td></tr></tfoot></table></div>
    <div class="card"><h3>정한 일정 (미예약 포함)</h3><table><tbody>
      ${T.fixedPlans.map(x => `<tr><td>${esc(x[0])}</td><td class="n">${won(x[1])}</td></tr>`).join("")}
      ${T.decisions.map(d => { const o = decChoice(d); return `<tr><td>${esc(d.title)}<br><span class="muted">${o ? esc(o.name) : "미선택 (최저가로 계산)"}</span></td><td class="n">${won(o ? o.cost : Math.min(...d.options.map(x => x.cost)))}</td></tr>`; }).join("")}
      </tbody><tfoot><tr><td>합계</td><td class="n">${won(b.fixed + b.dec)}</td></tr></tfoot></table></div>
    <div class="card"><h3>일정에 넣은 후보</h3>${pl.length ? `<table><tbody>${pl.map(({ c, p }) => `<tr><td>${esc(c.name)}<br><span class="muted">${esc(dayById(p.day)?.date || "")} ${esc(p.slot || "")} · ${esc(c.price)}</span></td><td class="n">${won(+c.cost || 0)}</td></tr>`).join("")}</tbody><tfoot><tr><td>합계</td><td class="n">${won(b.picks)}</td></tr></tfoot></table>` : '<div class="empty">아직 없어요. <a href="#pick">후보 고르기</a>에서 일정에 넣으면 여기 쌓여요.</div>'}</div>
  </div>
  <p class="muted sec">후보 금액은 노션 후보 페이지의 2인 가격(공원비 포함)을 원화로 바꾼 추정이에요. "먹는 값만"인 곳은 0원으로, 마사지는 2인 60분 기본 가격으로 넣었어요. 보증금(1,300바트)은 돌려받는 돈이라 뺐어요.</p>`;
}

// ---------- 화면: 할 일 ----------
// t[3]이 true면 이미 끝난 일로 시작해요 (체크를 풀면 그 값이 우선)
function todoDone(t) { return !!(get("todos", t[1]).done ?? t[3]); }
function todoRow(t) {
  const done = todoDone(t);
  return `<label class="chk ${done ? "done" : ""}"><input type="checkbox" data-act="todo" data-id="${t[1]}" ${done ? "checked" : ""}><span>${esc(t[2])}</span></label>`;
}
function vTodo() {
  const secs = [["now", "지금 바로"], ["before", "출발 전까지"], ["pack", "챙길 것"]];
  const mine = Object.entries(S.mytodos).sort((a, b) => (a[1].at || 0) - (b[1].at || 0));
  return `<h2>할 일</h2><p class="lead">체크하면 둘 다에게 바로 보여요. 필요한 건 각 칸 아래에 직접 추가하세요.</p>
  <div class="grid">${secs.map(([k, label]) => `<div class="card"><h3>${label}</h3>
    ${T.todos.filter(t => t[0] === k).map(todoRow).join("")}
    ${mine.filter(([, t]) => t.sec === k).map(([id, t]) => `<div class="row" style="flex-wrap:nowrap"><label class="chk ${t.done ? "done" : ""}" style="flex:1"><input type="checkbox" data-act="mytodo" data-id="${esc(id)}" ${t.done ? "checked" : ""}><span>${esc(t.text)}</span></label><button class="btn sm ghost" data-act="deltodo" data-id="${esc(id)}" aria-label="삭제">✕</button></div>`).join("")}
    <form class="row" data-sec="${k}" style="margin-top:8px"><input type="text" id="nt-${k}" placeholder="할 일 추가" style="flex:1" aria-label="${label}에 할 일 추가"><button class="btn" type="submit">추가</button></form>
  </div>`).join("")}</div>
  <div class="sec"><h2>고를 때 참고할 것</h2><div class="card"><ul style="margin:0;padding-left:20px">${T.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div></div>`;
}

// ---------- 화면: 항공·숙소 ----------
function vInfo() {
  const nm = names();
  return `<h2>항공 · 모두 발권 완료</h2>
  <div class="card scroll"><table class="stack"><thead><tr><th>날짜</th><th>구간</th><th>편명 · 시간</th><th>수하물(1인)</th><th class="n">2인 금액</th></tr></thead>
  <tbody>${T.flights.map(f => `<tr><td>${esc(f[0])}</td><td>${esc(f[1])}</td><td>${esc(f[2])}</td><td>${esc(f[3])}</td><td class="n">${won(f[4])}</td></tr>`).join("")}</tbody></table></div>
  <p class="muted">1/6은 공항이 바뀌어요: 돈므앙(DMK)에서 자고 수완나품(BKK)에서 출발. 12/30 도착과 1/1 출발은 모두 수완나품이에요. <a href="#airport">공항마다 어디로 가는지 사진으로 보기</a></p>
  <div class="sec"><h2>숙소 · 모두 예약 완료</h2>
  <div class="grid">${T.hotels.map(h => `<div class="card"><span class="pill done">예약 완료</span><h3 style="margin-top:8px">${esc(h.name)}</h3><p><b>${esc(h.when)}</b> · ${esc(h.room)} · ${won(h.cost)}</p><p class="muted">${esc(h.info)}</p><p class="links"><a href="${gmap(h.name.replace(/ \(.*\)/, ""), "")}" target="_blank" rel="noopener">구글 지도에서 열기</a></p></div>`).join("")}</div></div>
  <div class="sec"><h2>노션 원본</h2><div class="card"><ul style="margin:0;padding-left:20px">
    <li><a href="https://www.notion.so/43613a9591618164aab1f2e6b26ac238" target="_blank" rel="noopener">방콕 + 크라비 여행 한눈에 보기</a></li>
    <li><a href="https://www.notion.so/43713a95916181babb75e2a158b65855" target="_blank" rel="noopener">날짜별 스케줄 표</a></li>
    <li><a href="https://www.notion.so/43613a9591618129aaf8e469faf9ab91" target="_blank" rel="noopener">크라비 할 거리 후보</a> · <a href="https://www.notion.so/43613a959161818990e7ca0e7dc7ec7a" target="_blank" rel="noopener">방콕 할 거리 후보</a> · <a href="https://www.notion.so/43713a9591618139a252e8c8cfb5d7b7" target="_blank" rel="noopener">마사지 후보</a> · <a href="https://www.notion.so/43713a95916181a59077c86504793400" target="_blank" rel="noopener">공항 이동 후보</a></li>
  </ul></div></div>
  <div class="sec"><h2>우리 이름</h2><p class="lead">♥ 버튼에 보이는 이름이에요.</p>
  <form id="nameform" class="row card"><input type="text" id="nm-a" value="${esc(nm.a)}" aria-label="첫 번째 사람 이름"><input type="text" id="nm-b" value="${esc(nm.b)}" aria-label="두 번째 사람 이름"><button class="btn main" type="submit">저장</button></form></div>`;
}

// ---------- 렌더 ----------
const VIEWS = { home: vHome, docs: () => "", days: vDays, map: () => "", airport: () => "", places: () => "", pick: vPick, money: vMoney, todo: vTodo, info: vInfo };
let cur = "home", pending = false;
function render() {
  document.dispatchEvent(new Event("trip:data"));
  const el = $("#v-" + cur);
  if (cur === "places") { if (!el.dataset.built && window.TripPlaces) { el.dataset.built = 1; window.TripPlaces.mount(el); } return; }
  if (cur === "docs") { if (!el.dataset.built && window.TripVault) { el.dataset.built = 1; window.TripVault.mount(el); } return; }
  if (cur === "airport") { if (!el.dataset.built && window.TripAirport) { el.dataset.built = 1; window.TripAirport.mount(el); } return; }
  if (cur === "map") { if (!el.dataset.built && window.TripMap) { el.dataset.built = 1; window.TripMap.mount(el); } return; }
  const a = document.activeElement;
  if (a && el.contains(a) && (a.tagName === "TEXTAREA" || (a.tagName === "INPUT" && /text|search|number|url/.test(a.type)))) { pending = true; return; }
  const y = scrollY;
  el.innerHTML = VIEWS[cur]();
  scrollTo(0, y);
  pending = false;
}
function route() {
  const h = location.hash.slice(1);
  cur = VIEWS[h] ? h : "home";
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("on", v.id === "v-" + cur));
  document.querySelectorAll(".tabs a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + cur));
  const v = $("#v-" + cur);
  v.classList.remove("anim"); void v.offsetWidth; v.classList.add("anim");
  render();
  FX.enter(v);
  clearTimeout(route.t); route.t = setTimeout(() => v.classList.remove("anim"), 1400);
  FX.ink();
}
addEventListener("hashchange", () => { route(); const t = $(".tabs"); if (t.getBoundingClientRect().top < 0) t.scrollIntoView(); });
document.addEventListener("focusout", () => setTimeout(() => { if (pending) render(); }, 50));

function dday() {
  const now = new Date(), s = new Date(2026, 11, 29), e = new Date(2027, 0, 7);
  const t = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const d = Math.round((s - t) / 864e5);
  $("#dday").textContent = d > 0 ? `출발까지 D-${d}` : t <= e ? `여행 ${Math.round((t - s) / 864e5) + 1}일째` : "다녀왔어요";
}

// ---------- 이벤트 ----------
document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if (!b) return;
  const id = b.dataset.id, act = b.dataset.act;
  if (act === "f") { F[b.dataset.k] = b.dataset.v; saveF(); render(); return; }
  if (act === "heart") { const p = { ...get("picks", id) }; const on = !(p.who || {})[b.dataset.w]; p.who = { ...(p.who || {}), [b.dataset.w]: on }; if (on) { FX.at(b, "heart", 18); if (p.who.a && p.who.b) { FX.party(); toast("둘 다 찜했어요!"); } } write("picks", id, p); }
  if (act === "place") { const p = { ...get("picks", id), day: $("#pd-" + CSS.escape(id)).value, slot: $("#ps-" + CSS.escape(id)).value }; FX.at(b, "confetti", 30); write("picks", id, p); toast("일정에 넣었어요"); }
  if (act === "unplace") { const p = { ...get("picks", id) }; delete p.day; delete p.slot; delete p.booked; write("picks", id, p); }
  if (act === "pbook") { const p = { ...get("picks", id) }; p.booked = !p.booked; write("picks", id, p); }
  if (act === "addday") { const c = $("#add-" + id).value; if (!c) { toast("후보를 먼저 골라 주세요"); return; } FX.at(b, "confetti", 30); write("picks", c, { ...get("picks", c), day: id, slot: $("#slot-" + id).value }); }
  if (act === "decclear") write("decisions", id, null);
  if (act === "delcustom") { write("custom", id, null); write("picks", id, null); }
  if (act === "deltodo") write("mytodos", id, null);
});
document.addEventListener("change", e => {
  const b = e.target; const id = b.dataset.id, act = b.dataset.act;
  if (b.id === "sort") { F.sort = b.value; saveF(); render(); return; }
  if (act === "dec") { FX.at(b, "confetti", 24); write("decisions", id, { ...get("decisions", id), choice: b.dataset.v }); }
  if (act === "decbook") { if (b.checked) FX.party(); write("decisions", id, { ...get("decisions", id), booked: b.checked }); }
  if (act === "tr") { FX.at(b, "confetti", 18); write("transfers", id, { ...get("transfers", id), choice: b.dataset.v }); }
  if (act === "trbook") write("transfers", id, { ...get("transfers", id), booked: b.checked });
  if (act === "todo") { if (b.checked) FX.at(b, "confetti", 14); write("todos", id, { done: b.checked }); }
  if (act === "mytodo") write("mytodos", id, { ...get("mytodos", id), done: b.checked });
  if (act === "note") { if ((get("notes", id).text || "") !== b.value) write("notes", id, { text: b.value }); }
});
let qt;
document.addEventListener("input", e => {
  if (e.target.id === "q") { clearTimeout(qt); qt = setTimeout(() => { F.q = e.target.value; saveF(); const el = $("#cands"); const list = filtered(); el.innerHTML = list.length ? list.map(c => candCard(c, names())).join("") : '<div class="empty">조건에 맞는 후보가 없어요.</div>'; }, 200); }
});
document.addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  if (f.id === "addform") {
    const name = $("#cf-name").value.trim(); if (!name) return;
    const id = "c" + Date.now().toString(36);
    write("custom", id, { name, area: $("#cf-area").value, cat: $("#cf-cat").value.trim() || "기타", price: $("#cf-price").value.trim() || "가격 미정", cost: +$("#cf-cost").value || 0, when: $("#cf-when").value.trim(), desc: $("#cf-desc").value.trim(), url: safeUrl($("#cf-url").value.trim()) });
    toast("후보를 추가했어요");
  }
  if (f.dataset.sec) {
    const inp = $("#nt-" + f.dataset.sec), text = inp.value.trim(); if (!text) return;
    inp.blur();
    write("mytodos", "m" + Date.now().toString(36), { text, sec: f.dataset.sec, done: false, at: Date.now() });
  }
  if (f.id === "nameform") { document.activeElement.blur(); write("settings", "names", { a: $("#nm-a").value.trim() || "현우", b: $("#nm-b").value.trim() || "해인" }); toast("저장했어요"); }
});

// 마크다운 내보내기용 행
addEventListener("claude:export", e => e.detail.setRows("#cands", allCands().map(c => { const p = get("picks", c.id); return { 이름: c.name, 지역: c.area, 분류: c.cat, 가격: c.price, 언제: c.when || "", 설명: c.desc || "", 링크: c.url || "", 찜: Object.keys(p.who || {}).filter(k => p.who[k]).map(k => names()[k]).join(", "), 일정: p.day ? (dayById(p.day)?.date || "") + " " + (p.slot || "") : "" }; })));

// ---------- 모션 ----------
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const FX = (() => {
  const cv = $("#fx"), cx = cv.getContext("2d");
  let parts = [], raf = 0;
  const cols = ["#ff5a3c", "#ffd04a", "#3cc4c0", "#0a6b74", "#ffb08a", "#ffffff"];
  function size() { const r = devicePixelRatio || 1; cv.width = innerWidth * r; cv.height = innerHeight * r; cx.setTransform(r, 0, 0, r, 0, 0); }
  size(); addEventListener("resize", size);
  function heart(x, y, s) { cx.beginPath(); cx.moveTo(x, y + s * .3); cx.bezierCurveTo(x, y, x - s * .5, y, x - s * .5, y + s * .3); cx.bezierCurveTo(x - s * .5, y + s * .6, x, y + s * .8, x, y + s); cx.bezierCurveTo(x, y + s * .8, x + s * .5, y + s * .6, x + s * .5, y + s * .3); cx.bezierCurveTo(x + s * .5, y, x, y, x, y + s * .3); cx.fill(); }
  function tick() {
    cx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter(p => p.life > 0);
    for (const p of parts) {
      p.vy += p.g; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life--;
      cx.globalAlpha = Math.min(1, p.life / 30); cx.fillStyle = p.c;
      if (p.k === "heart") heart(p.x, p.y, p.s);
      else { cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); cx.restore(); }
    }
    cx.globalAlpha = 1;
    raf = parts.length ? requestAnimationFrame(tick) : 0;
  }
  function burst(x, y, k, n, spread) {
    if (RM) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, v = 2 + Math.random() * (spread || 6);
      parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (k === "heart" ? 3 : 4), g: k === "heart" ? .08 : .22, r: Math.random() * 6, vr: (Math.random() - .5) * .4, s: k === "heart" ? 8 + Math.random() * 10 : 6 + Math.random() * 6, c: k === "heart" ? (Math.random() < .7 ? "#ff5a3c" : "#ff9ab0") : cols[i % cols.length], k, life: 60 + Math.random() * 40 });
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function at(el, k, n) { const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, k, n); el.classList.remove("boom"); void el.offsetWidth; el.classList.add("boom"); }
  function party() { burst(innerWidth * .2, innerHeight * .9, "confetti", 70, 12); burst(innerWidth * .8, innerHeight * .9, "confetti", 70, 12); burst(innerWidth / 2, innerHeight * .4, "heart", 30, 7); }
  function count(el) {
    const n = +el.dataset.n; if (RM || !n) return;
    const fmt = el.textContent.includes(",") || n > 999; const t0 = performance.now(), dur = 1100;
    const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - (1 - k) ** 3; el.textContent = fmt ? Math.round(n * e).toLocaleString("ko-KR") : Math.round(n * e); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  function enter(v) {
    v.querySelectorAll(".card,.day,.filters,h2,.lead").forEach((el, i) => el.style.setProperty("--d", Math.min(i, 18)));
    v.querySelectorAll("[data-n]").forEach(count);
  }
  function ink() {
    const a = $(".tabs a.on"), k = $("#ink"); if (!a || !k) return;
    k.style.width = a.offsetWidth - 16 + "px"; k.style.transform = `translateX(${a.offsetLeft + 8}px)`;
  }
  addEventListener("resize", ink);
  // 제목 글자 나누기
  let i = 0;
  document.querySelectorAll(".title .ln").forEach(ln => { ln.innerHTML = [...ln.textContent].map(c => c === " " ? " " : `<span class="ch" style="--i:${i++}" aria-hidden="true">${esc(c)}</span>`).join(""); });
  // 패럴랙스
  const art = $("#art"), layers = [...document.querySelectorAll(".art .layer")];
  if (!RM && art) {
    let mx = 0, my = 0, sy = 0, pend = false;
    const apply = () => { pend = false; layers.forEach(l => { const d = +l.dataset.depth; l.style.transform = `translate(${mx * d}px, ${my * d * .5 + sy * d * .02}px)`; }); };
    const q = () => { if (!pend) { pend = true; requestAnimationFrame(apply); } };
    $(".hero").addEventListener("pointermove", e => { const r = art.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; q(); });
    $(".hero").addEventListener("pointerleave", () => { mx = my = 0; q(); });
    addEventListener("scroll", () => { sy = Math.min(scrollY, 600); q(); }, { passive: true });
  }
  return { at, party, enter, ink, burst };
})();

dday();
route();
connect();
}
