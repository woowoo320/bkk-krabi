// 이동 동선 지도: 진짜 구글 지도 (Maps JavaScript API). 키는 이 브라우저에만 저장돼요.
{
// h: 1 은 여러 날짜에 걸치는 큰 지점(공항·숙소·섬). 전체 화면에서는 이것만 이름표가 보여요.
const P = {
  home: { n: "집 (의정부)", lat: 37.738, lon: 127.034, h: 1 },
  ICN: { q: "Incheon International Airport", n: "인천공항", lat: 37.4602, lon: 126.4407, h: 1 },
  PKX: { q: "Beijing Daxing International Airport", n: "베이징 다싱", lat: 39.509, lon: 116.411, h: 1 },
  BKK: { q: "Suvarnabhumi Airport", n: "수완나품(BKK)", lat: 13.69, lon: 100.75, h: 1 },
  UTOR: { q: "U TOR Yaowarat Bangkok", n: "U TOR 야오와랏", lat: 13.73921, lon: 100.51369, h: 1 },
  DMK: { q: "Don Mueang International Airport", n: "돈므앙(DMK)", lat: 13.9126, lon: 100.6068, h: 1 },
  RESET: { q: "RESET at DMK Don Mueang", n: "RESET at DMK", lat: 13.92579, lon: 100.59859, h: 1 },
  KBV: { q: "Krabi International Airport", n: "크라비 공항", lat: 8.09928, lon: 98.98319, h: 1 },
  AONANG: { q: "Frank Ao Nang Krabi Resort", n: "Frank 아오낭", lat: 8.03204, lon: 98.83041, h: 1 },
  RAILAY: { q: "Railay Beach West", n: "웨스트 라일레이", lat: 8.01321, lon: 98.83709, h: 1 },
  PHIPHI: { q: "Phi Phi Islands", n: "피피섬", lat: 7.7407, lon: 98.7784, h: 1 },
  XMN: { q: "Xiamen Gaoqi International Airport", n: "샤먼 가오치", lat: 24.544, lon: 118.128, h: 1 },
  // 방콕
  HSK: { q: "Hong Sieng Kong Bangkok", n: "홍시앙콩 카페", lat: 13.7348, lon: 100.51159 },
  URAI: { q: "Urai Braised Goose Song Wat Bangkok", n: "우라이 거위찜", lat: 13.73822, lon: 100.50758 },
  SAKET: { q: "Wat Saket Golden Mount Bangkok", n: "왓 사켓", lat: 13.75277, lon: 100.50667 },
  THIP: { q: "Thipsamai Pad Thai Pratu Phi Maha Chai", n: "팁싸마이 팟타이", lat: 13.7528, lon: 100.50482 },
  RAJA: { q: "Rajadamnern Boxing Stadium", n: "라자담넌 무에타이", lat: 13.76099, lon: 100.50879 },
  KHAO: { q: "Khaosan Road Bangkok", n: "카오산 로드", lat: 13.7589, lon: 100.49724 },
  SAANTI: { q: "SAANTI Thai massage Songwat", n: "SAANTI 마사지", lat: 13.73807, lon: 100.50802 },
  NAIMONG: { q: "Nai Mong Hoi Thod Bangkok", n: "나이몽 호이텃", lat: 13.7422, lon: 100.51074 },
  SIAM: { q: "Siam Paragon Bangkok", n: "시암 쇼핑", lat: 13.7462, lon: 100.5348 },
  NAIEK: { q: "Nai Ek Roll Noodle Yaowarat", n: "야오와랏 저녁", lat: 13.74011, lon: 100.50994 },
  RIVER: { q: "Si Phraya Pier Bangkok", n: "새해맞이 강변", lat: 13.7284, lon: 100.51334 },
  LUMP: { q: "Lumphini Park Bangkok", n: "룸피니 공원", lat: 13.73143, lon: 100.5417 },
  MRTKP: { q: "MRT Kamphaeng Phet Station", n: "깜팽펫역 짐 보관", lat: 13.79806, lon: 100.54759 },
  OTK: { q: "Or Tor Kor Market", n: "오또꼬 시장", lat: 13.79713, lon: 100.54753 },
  PLANT: { q: "Chatuchak Plant Market", n: "짜뚜짝 식물 시장", lat: 13.80091, lon: 100.5504 },
  SUPA: { q: "Supakorn and Body Thai Massage Chatuchak", n: "Supakorn 마사지·JJ몰", lat: 13.80166, lon: 100.54864 },
  // 크라비
  GODENG: { q: "Go Deng Thai Noodles Ao Nang", n: "고뎅 국수", lat: 8.0365, lon: 98.83342 },
  PIER: { q: "Ao Nang Longtail Boat Service", n: "롱테일 매표소", lat: 8.03113, lon: 98.82224 },
  PHRANANG: { q: "Phra Nang Cave Beach", n: "프라낭 해변", lat: 8.00593, lon: 98.83748 },
  VIEW: { q: "East Railay Viewpoint", n: "전망대·라군", lat: 8.00686, lon: 98.84154 },
  TOWN: { q: "Krabi Town Night Market", n: "크라비 타운 야시장", lat: 8.06414, lon: 98.91627 },
  MONKEY: { q: "Monkey Trail Ao Nang", n: "몽키 트레일", lat: 8.02488, lon: 98.82786 },
  PLONG: { q: "Pai Plong Beach Ao Nang", n: "파이쁠롱 해변", lat: 8.02368, lon: 98.82869 },
  ELE: { q: "Krabi Elephant Shelter", n: "코끼리 보호소", lat: 8.05865, lon: 98.79295 },
  NOPPA: { q: "Nopparat Thara Beach", n: "노파랏타라 노을", lat: 8.0405, lon: 98.8095 },
  LANDMARK: { q: "Ao Nang Landmark Night Market", n: "랜드마크 야시장", lat: 8.04257, lon: 98.8115 },
  BEACH: { q: "Ao Nang Beach", n: "아오낭 해변·브런치", lat: 8.02921, lon: 98.82404 },
  NATURE: { q: "Nature Garden Massage Ao Nang", n: "Nature Garden 마사지", lat: 8.05692, lon: 98.84203 },
  XHOTEL: { q: "New East Asia Hotel Xiamen Gaoqi Airport", n: "샤먼 호텔", lat: 24.52763, lon: 118.12868 }
};
// 지하철·공항철도 선로 모양 (역 위치), 라일레이 배가 곶을 돌아가는 지점
const ARL = [[13.751, 100.5612], [13.7428, 100.6003], [13.7379, 100.6453], [13.7328, 100.6915], [13.7276, 100.7486], [13.6981, 100.7522]];
const MRT_S = [[13.7375, 100.5171], [13.7325, 100.5293], [13.7293, 100.5366]];
const MRT_BKK = [...MRT_S, [13.7257, 100.5457], [13.7231, 100.5601], [13.7385, 100.5614], [13.7487, 100.5633], ...ARL];
const MRT_KP = [[13.7978, 100.55], [13.7982, 100.5512], [13.8029, 100.5538], [13.8137, 100.56], [13.8063, 100.5733], [13.7787, 100.5737], [13.7578, 100.565], [13.7487, 100.5633], ...ARL];
const SEA = [[8.027, 98.8175], [8.016, 98.8255]];
const LEGS = [
  ["12/29", "home", "ICN", "car", "10:30쯤 부모님 차, 12:40까지 도착"],
  ["12/29", "ICN", "PKX", "fly", "15:40 인천 출발"],
  ["12/30", "PKX", "BKK", "fly", "MU2071 19:55 → 00:05"],
  ["12/30", "BKK", "UTOR", "car", "새벽 공항 택시, 체크인하고 자기"],
  ["12/30", "UTOR", "HSK", "walk", "09:30 딸랏노이 골목 산책, 10시부터 카페"],
  ["12/30", "HSK", "URAI", "walk", "11:45 송왓 로드 점심"],
  ["12/30", "URAI", "SAKET", "car", "14:40 그랩, 15:00 황금탑 전망"],
  ["12/30", "SAKET", "THIP", "walk", "16:30 이른 저녁"],
  ["12/30", "THIP", "RAJA", "walk", "17:30 티켓 교환, 18:00 경기"],
  ["12/30", "RAJA", "KHAO", "walk", "22:20 카오산·람부뜨리 (그랩도 가능)"],
  ["12/30", "KHAO", "UTOR", "car", "자정쯤 그랩으로 숙소"],
  ["12/31", "UTOR", "SAANTI", "walk", "조식 뒤 10:30 발 마사지"],
  ["12/31", "SAANTI", "NAIMONG", "walk", "12:00 굴 오믈렛 점심"],
  ["12/31", "NAIMONG", "UTOR", "walk", "13:00 숙소에서 낮잠"],
  ["12/31", "UTOR", "SIAM", "car", "14:30 그랩, 15:00 시암 쇼핑"],
  ["12/31", "SIAM", "NAIEK", "car", "16:30 그랩, 17:00 야오와랏 길거리 음식"],
  ["12/31", "NAIEK", "RIVER", "walk", "20:30 강변 자리 잡고 새해 카운트다운"],
  ["12/31", "RIVER", "UTOR", "walk", "자정 지나 걸어서 숙소"],
  ["1/1", "UTOR", "LUMP", "rail", "09:30 룸피니 공원 산책", MRT_S],
  ["1/1", "LUMP", "UTOR", "rail", "12:00 체크아웃, 점심", [...MRT_S].reverse()],
  ["1/1", "UTOR", "BKK", "rail", "14:00 지하철 + 공항철도", MRT_BKK],
  ["1/1", "BKK", "KBV", "fly", "FD4400 17:50 → 19:15"],
  ["1/1", "KBV", "AONANG", "bus", "19:45 공항버스, 없으면 택시"],
  ["1/1", "AONANG", "GODENG", "walk", "21:15 늦은 저녁"],
  ["1/1", "GODENG", "AONANG", "walk", "숙소로"],
  ["1/2", "AONANG", "PIER", "walk", "07:40 배 타러 가기"],
  ["1/2", "PIER", "RAILAY", "boat", "08:00 롱테일, 1인 편도 100바트", SEA],
  ["1/2", "RAILAY", "PHRANANG", "walk", "08:40 한산한 오전에 먼저"],
  ["1/2", "PHRANANG", "RAILAY", "walk", "10:45 수영, 점심, 쉬기"],
  ["1/2", "RAILAY", "VIEW", "walk", "14:00 전망대 + 프린세스 라군"],
  ["1/2", "VIEW", "RAILAY", "walk", "배 타러 돌아가기"],
  ["1/2", "RAILAY", "PIER", "boat", "16:15 아오낭으로", [...SEA].reverse()],
  ["1/2", "PIER", "AONANG", "walk", "씻고 쉬기"],
  ["1/2", "AONANG", "TOWN", "car", "17:45 썽태우로 주말 야시장"],
  ["1/2", "TOWN", "AONANG", "car", "21:00 썽태우로 숙소"],
  ["1/3", "AONANG", "PHIPHI", "boat", "09:00 로비 픽업, 피피 & 4개 섬 카타마란", [[8.0311, 98.8222]]],
  ["1/3", "PHIPHI", "AONANG", "boat", "19:00 아오낭 도착", [[8.0311, 98.8222]]],
  ["1/4", "AONANG", "MONKEY", "walk", "08:00 몽키 트레일 입구로"],
  ["1/4", "MONKEY", "PLONG", "walk", "산길 넘어 해변 수영"],
  ["1/4", "PLONG", "AONANG", "walk", "11:00 씻고 이른 점심"],
  ["1/4", "AONANG", "ELE", "car", "13:00 코끼리 목욕, 업체 픽업"],
  ["1/4", "ELE", "AONANG", "car", "업체 차로 숙소"],
  ["1/4", "AONANG", "NOPPA", "walk", "17:30 해변 따라 걸으며 노을"],
  ["1/4", "NOPPA", "LANDMARK", "walk", "야시장 저녁"],
  ["1/4", "LANDMARK", "AONANG", "car", "썽태우로 숙소"],
  ["1/5", "AONANG", "BEACH", "walk", "08:30 해변 산책, 10:00 브런치"],
  ["1/5", "BEACH", "AONANG", "walk", "11:30 체크아웃, 짐 맡기기"],
  ["1/5", "AONANG", "NATURE", "car", "14:15 오일 마사지"],
  ["1/5", "NATURE", "AONANG", "car", "짐 찾기"],
  ["1/5", "AONANG", "KBV", "bus", "16:00 공항버스, 최대 90분"],
  ["1/5", "KBV", "DMK", "fly", "SL813 19:25 → 21:00"],
  ["1/5", "DMK", "RESET", "car", "그랩, 늦은 체크인"],
  ["1/6", "RESET", "MRTKP", "car", "08:30 그랩, 역에 짐 보관"],
  ["1/6", "MRTKP", "OTK", "walk", "09:15 시장 아침, 망고"],
  ["1/6", "OTK", "PLANT", "walk", "11:00 식물 시장 (수·목만)"],
  ["1/6", "PLANT", "SUPA", "walk", "13:00 타이 마사지, 기념품 쇼핑"],
  ["1/6", "SUPA", "MRTKP", "walk", "15:15 짐 찾기"],
  ["1/6", "MRTKP", "BKK", "rail", "지하철 + 공항철도, 공항이 바뀌어요", MRT_KP],
  ["1/6", "BKK", "XMN", "fly", "MF870 19:50 → 00:05"],
  ["1/7", "XMN", "XHOTEL", "car", "00:05 도착, 호텔 무료 픽업"],
  ["1/7", "XHOTEL", "XMN", "car", "06:00 호텔 무료 샌딩"],
  ["1/7", "XMN", "ICN", "fly", "MF871 08:35 → 12:20"],
  ["1/7", "ICN", "home", "bus", "13:30쯤 7200 버스, 16:00쯤 집"]
].map(([d, a, b, m, t, via], i) => ({ i, d, a, b, m, t, via }));
const MODE = { fly: ["비행", "#ff5a3c"], car: ["차량", "#3cc4c0"], bus: ["버스", "#3cc4c0"], rail: ["지하철", "#2f6fed"], walk: ["도보", "#8a5cf0"], boat: ["보트", "#ffc03a"] };
const DAYS = [...new Set(LEGS.map(l => l.d))];
const VIEWS = {
  all: ["전체 여정", ["home", "PKX", "BKK", "PHIPHI", "XMN"]],
  thai: ["태국", ["BKK", "DMK", "KBV", "PHIPHI"]],
  bkk: ["방콕", ["UTOR", "KHAO", "LUMP", "RIVER", "RESET"]],
  krabi: ["크라비", ["KBV", "AONANG", "RAILAY", "PHIPHI"]]
};
// 비행이 낀 날은 처음에 동네 쪽을 크게 보여 줘요 ("하루 전체"를 누르면 공항까지)
const FOCUS = { "12/30": ["UTOR", "HSK", "URAI", "SAKET", "THIP", "RAJA", "KHAO"], "1/5": ["AONANG", "BEACH", "NATURE"], "1/6": ["MRTKP", "OTK", "PLANT", "SUPA"] };
const NEAR = 10; // 이만큼 확대하면 전체 화면에서도 가게·관광지 이름표와 짧은 길까지 보여요
const KEYN = "trip-gmaps-key", PLN = "trip-gm-places";
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const km = (a, b) => { const R = Math.PI / 180, p = P[a], q = P[b]; const d = Math.sin((q.lat - p.lat) * R / 2) ** 2 + Math.cos(p.lat * R) * Math.cos(q.lat * R) * Math.sin((q.lon - p.lon) * R / 2) ** 2; return 6371 * 2 * Math.asin(Math.sqrt(d)); };
const dist = l => { const k = km(l.a, l.b); return k < 1 ? Math.max(50, Math.round(k * 20) * 50) + "m" : k < 10 ? k.toFixed(1) + "km" : Math.round(k).toLocaleString("ko-KR") + "km"; };
const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const CITY = { 방콕: "Bangkok", 크라비: "Krabi Thailand", 돈므앙: "Don Mueang Bangkok" };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const settle = m => new Promise(res => { const t = setTimeout(res, 3500); google.maps.event.addListenerOnce(m, "idle", () => { clearTimeout(t); res(); }); });
// 크게 확대·축소한 뒤에는 선명한 지도 조각이 다 올 때까지 기다려요 (흐릿한 덩어리 방지)
const tiles = (m, ms) => new Promise(res => { const t = setTimeout(res, ms); google.maps.event.addListenerOnce(m, "tilesloaded", () => { clearTimeout(t); res(); }); });
// 동선은 구글 Polyline 대신 직접 그려요. Polyline은 크게 확대할 때 예전 배율로 그린 선을 늘려서 보여 줘 지도를 통째로 가렸어요.
function lineClass(map) {
  const NS = "http://www.w3.org/2000/svg", lines = new Set();
  const ov = new google.maps.OverlayView();
  let svg = null;
  ov.onAdd = () => {
    svg = document.createElementNS(NS, "svg"); svg.setAttribute("class", "glines"); svg.setAttribute("aria-hidden", "true");
    lines.forEach(l => svg.append(l.el)); ov.getPanes().overlayLayer.append(svg);
  };
  ov.draw = () => lines.forEach(l => l.render());
  ov.onRemove = () => svg && svg.remove();
  ov.setMap(map);
  return class {
    constructor(o) {
      this.path = []; this.el = document.createElementNS(NS, "path"); this.el.setAttribute("stroke", o.strokeColor);
      lines.add(this); if (svg) svg.append(this.el); this.setOptions(o);
    }
    setOptions(o) { this.el.setAttribute("stroke-width", o.strokeWeight); this.el.setAttribute("stroke-opacity", o.strokeOpacity); }
    setPath(p) { this.path = p; this.render(); }
    render() {
      const pr = svg && ov.getProjection(); if (!pr) return;
      this.el.setAttribute("d", this.path.length < 2 ? "" : "M" + this.path.map(q => { const c = pr.fromLatLngToDivPixel(q); return c.x.toFixed(1) + " " + c.y.toFixed(1); }).join("L"));
    }
  };
}
let loading = null;
function loadG(key) {
  if (window.google && google.maps && google.maps.importLibrary) return Promise.resolve();
  usedKey = key;
  return loading || (loading = new Promise((res, rej) => {
    window.__gmInit = res;
    const s = document.createElement("script");
    s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&v=weekly&language=ko&region=KR&loading=async&callback=__gmInit`;
    s.onerror = () => rej(new Error("구글 지도를 불러오지 못했어요. 인터넷 연결을 확인해 주세요."));
    document.head.appendChild(s);
    setTimeout(() => rej(new Error("구글 지도 불러오기가 너무 오래 걸려요.")), 20000);
  }));
}

// 키가 한 번 거절되면 구글이 그 페이지의 지도 기능을 꺼 버려서, 같은 페이지에서는 맞는 키를 넣어도 지도가 안 열려요.
// 그래서 거절된 뒤에 키를 다시 넣으면 새로고침하고, 저장된 키로 처음부터 열어요.
let denied = false, reason = "", usedKey = "";
const onDeny = [];
const IN_APP = /KAKAOTALK|Instagram|FBAN|FBAV|Line\/|NAVER|DaumApps/i.test(navigator.userAgent);
function denyMsg() {
  if (IN_APP) return "앱 안 브라우저에서는 지도가 막혀요. 메뉴에서 '다른 브라우저로 열기'를 눌러 사파리나 크롬에서 열어 주세요.";
  if (/^(InvalidKey|MissingKey)/.test(reason)) return `구글에 없는 키라고 나와요. 빠지거나 더 들어간 글자가 없는지 확인해 주세요. (넣은 키: ${usedKey.length}자, ${usedKey.slice(0, 4)}…${usedKey.slice(-4)})`;
  if (/^RefererNotAllowed/.test(reason)) return `이 키는 이 사이트 주소에서 쓸 수 없게 되어 있어요. 구글 클라우드의 키 설정에서 웹사이트 제한에 ${location.origin}/* 를 넣어 주세요.`;
  if (/^(ApiNotActivated|ApiTargetBlocked)/.test(reason)) return "이 키로는 Maps JavaScript API를 쓸 수 없어요. 구글 클라우드에서 API가 켜져 있고 키의 API 제한에 들어 있는지 확인해 주세요.";
  return "키가 거절됐어요. 사파리나 크롬에서 woowoo320.github.io/bkk-krabi/ 주소로 열었는지 확인하고, 그래도 안 되면 키를 다시 넣어 주세요." + (reason ? ` (${reason})` : "");
}
const tellDenied = () => onDeny.forEach(f => f(denyMsg()));
// 구글은 거절된 이유를 콘솔에만 적어 줘서, 거기서 읽어 화면에 보여 줘요.
const conErr = console.error;
console.error = (...a) => {
  conErr.apply(console, a);
  const m = /Google Maps JavaScript API error: (\w+)/.exec(String(a[0]));
  if (m) { reason = m[1]; if (denied) tellDenied(); }
};
window.gm_authFailure = () => { denied = true; tellDenied(); };
// 입력칸에서 키 저장. 붙여 넣을 때 섞인 공백이나 보이지 않는 글자는 빼요.
function submitKey(v, start) {
  v = v.replace(/[^\w.-]/g, ""); if (!v) return;
  TripGM.setKey(v);
  if (denied) location.reload(); else start(v);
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
window.TripGM = { KEYN, loadG, submitKey, onDeny: f => { onDeny.push(f); if (denied) f(denyMsg()); }, denyMsg: () => denied ? denyMsg() : "", esc, CITY, fillInfo, key: () => { try { return localStorage.getItem(KEYN); } catch (e) { return null; } }, setKey: v => { try { v ? localStorage.setItem(KEYN, v) : localStorage.removeItem(KEYN); } catch (e) {} } };

window.TripMap = { mount(root) {
  const total = LEGS.reduce((a, l) => a + km(l.a, l.b), 0), flights = LEGS.filter(l => l.m === "fly").length;
  root.innerHTML = `
  <h2>이동 동선</h2>
  <p class="lead">정한 일정 전체 ${LEGS.length}구간 · 비행 ${flights}번 · 직선거리로 약 ${Math.round(total).toLocaleString("ko-KR")}km. 날짜를 고르면 그날 들르는 곳이 순서대로 이어져 보여요.</p>
  <div class="chips mapdays" id="mdays" role="group" aria-label="날짜 고르기"><button class="chip" data-day="" aria-pressed="true">전체</button>${DAYS.map(d => `<button class="chip" data-day="${d}" aria-pressed="false">${d}</button>`).join("")}</div>
  <div class="mapbox"><div id="gmap"></div>
    <div class="gkey" id="gkey" hidden><div><b>구글 지도 키를 넣어 주세요</b><p class="muted">이 브라우저에만 저장돼요. 지도가 열리는 다른 기기의 먹거리·놀거리 탭 아래쪽에서 QR 코드를 띄우고 카메라로 찍으면 키를 치지 않아도 돼요.</p>
      <input id="gkeyin" type="password" autocomplete="off" placeholder="AIza..." aria-label="구글 지도 API 키"><button class="btn main" id="gkeyok">저장하고 지도 보기</button><p class="gerr" id="gerr" role="alert"></p></div></div>
    <div class="mapcap" id="mapcap" aria-live="polite"><b>전체 여정</b><span>12/29 → 1/7</span></div>
    <div class="mapctl"><button class="btn main" id="mplay">▶ 동선 재생</button>
      <button class="btn ghost" id="mprev" aria-label="이전 구간">‹</button><button class="btn ghost" id="mnext" aria-label="다음 구간">›</button></div>
    <div class="mapviews">${Object.entries(VIEWS).map(([k, v]) => `<button class="chip" data-mv="${k}" aria-pressed="${k === "all"}">${v[0]}</button>`).join("")}<button class="chip" id="mpins" aria-pressed="false">후보 핀</button><button class="chip" id="mwide" aria-pressed="false" hidden>하루 전체</button></div>
  </div>
  <div class="legend" style="margin-block:12px 22px">${["fly", "car", "rail", "walk", "boat"].map(m => `<span style="--c:${MODE[m][1]}">${MODE[m][0]}${m === "car" ? "·버스" : ""}</span>`).join("")}<span class="muted">핀을 누르면 구글에 등록된 영업시간·평점·사진이 떠요 · 지하철과 배는 대략의 경로예요</span></div>
  <ol class="legs" id="mlegs">${LEGS.map(l => `<li data-d="${l.d}"><button data-leg="${l.i}"><span class="ld">${l.d}</span><span class="lm" style="--c:${MODE[l.m][1]}">${MODE[l.m][0]}</span><span class="lt"><b>${esc(P[l.a].n)} → ${esc(P[l.b].n)}</b><br><span class="muted">${esc(l.t)} · 약 ${dist(l)}</span></span></button></li>`).join("")}</ol>`;

  const $ = s => root.querySelector(s);
  const cap = $("#mapcap"), playBtn = $("#mplay"), keyBox = $("#gkey"), errEl = $("#gerr");
  let map, Line, AM, PinEl, Place, info, ready = false, active = -1, playing = false, token = 0;
  let day = "", wide = false, prog = [], paths = LEGS.map(() => null), veh = null, stopMk = {}, candMk = [], pinsOn = false;

  const setCap = l => { cap.innerHTML = l ? `<b>${esc(l.d)} · ${esc(P[l.a].n)} → ${esc(P[l.b].n)}</b><span>${MODE[l.m][0]} · ${esc(l.t)}</span>` : `<b>전체 여정</b><span>12/29 → 1/7 · ${LEGS.length}구간</span>`; };
  // 지금 보고 있는 구간들: 날짜를 골랐으면 그날만, 아니면 전부
  const scope = () => day ? LEGS.filter(l => l.d === day).map(l => l.i) : LEGS.map(l => l.i);
  const major = i => P[LEGS[i].a].h && P[LEGS[i].b].h;
  const setDayCap = () => { const n = scope(); cap.innerHTML = `<b>${esc(day)} 동선</b><span>${n.length}구간 · ${esc(P[LEGS[n[0]].a].n)} → ${esc(P[LEGS[n[n.length - 1]].b].n)}</span>`; };
  const markList = i => root.querySelectorAll("#mlegs button").forEach(b => b.classList.toggle("on", +b.dataset.leg === i));
  const setView = k => root.querySelectorAll("[data-mv]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mv === k));
  const LL = k => ({ lat: P[k].lat, lng: P[k].lon });
  // 아주 가까운 두 곳도 골목이 보일 정도까지만 확대해요
  const fit = b => { const c = b.getCenter(), m = .0015; b.extend({ lat: c.lat() + m, lng: c.lng() + m }); b.extend({ lat: c.lat() - m, lng: c.lng() - m }); map.fitBounds(b, { top: 90, bottom: innerWidth <= 600 ? 130 : 90, left: 50, right: 50 }); };
  const fitKeys = keys => { const b = new google.maps.LatLngBounds(); keys.forEach(k => b.extend(LL(k))); fit(b); };
  const mid = (a, b, t) => google.maps.geometry ? google.maps.geometry.spherical.interpolate(a, b, t) : new google.maps.LatLng(a.lat() + (b.lat() - a.lat()) * t, a.lng() + (b.lng() - a.lng()) * t);

  async function legPath(i) {
    if (paths[i]) return paths[i];
    const l = LEGS[i], a = new google.maps.LatLng(LL(l.a)), b = new google.maps.LatLng(LL(l.b));
    let pts = null;
    if (l.via) pts = [a, ...l.via.map(v => new google.maps.LatLng(v[0], v[1])), b];
    else if (l.m === "car" || l.m === "bus" || l.m === "walk") {
      try {
        const { Route } = await google.maps.importLibrary("routes");
        const r = await Route.computeRoutes({ origin: LL(l.a), destination: LL(l.b), travelMode: l.m === "walk" ? "WALKING" : "DRIVING", fields: ["path"] });
        pts = r.routes[0].path.map(p => new google.maps.LatLng(typeof p.lat === "function" ? p.lat() : p.lat, typeof p.lng === "function" ? p.lng() : p.lng));
      } catch (e) { pts = null; }
    }
    if (!pts) { const n = l.m === "fly" ? 80 : 30; pts = []; for (let k = 0; k <= n; k++) pts.push(l.m === "fly" ? mid(a, b, k / n) : new google.maps.LatLng(a.lat() + (b.lat() - a.lat()) * k / n, a.lng() + (b.lng() - a.lng()) * k / n)); }
    return paths[i] = pts;
  }
  const cut = (pts, p) => { const n = (pts.length - 1) * p, k = Math.floor(n), out = pts.slice(0, k + 1); if (k < pts.length - 1) { const f = n - k; out.push(new google.maps.LatLng(pts[k].lat() + (pts[k + 1].lat() - pts[k].lat()) * f, pts[k].lng() + (pts[k + 1].lng() - pts[k].lng()) * f)); } return out; };
  const polyOpts = (l, on) => ({ strokeColor: MODE[l.m][1], strokeOpacity: .95, strokeWeight: on ? 6 : 4 });

  // 필요한 구간만 길을 불러와요 (전체 화면에서는 큰 이동만, 확대하거나 날짜를 고르면 나머지도)
  const ensure = ids => Promise.all(ids.map(async i => { const pts = await legPath(i); prog[i] = prog[i] || new Line(polyOpts(LEGS[i], false)); return pts; }));
  function labels() {
    if (!map) return;
    const near = map.getZoom() >= NEAR, order = [];
    if (day) scope().forEach(i => [LEGS[i].a, LEGS[i].b].forEach(k => { if (!order.includes(k)) order.push(k); }));
    Object.keys(stopMk).forEach(k => {
      const on = day ? order.includes(k) : P[k].h || near, mk = stopMk[k], want = on ? map : null;
      const txt = (day ? order.indexOf(k) + 1 + ". " : "") + P[k].n;
      const lb = mk.content.firstChild;
      if (lb.textContent !== txt) { lb.textContent = txt; lb.style.width = ""; }
      if (mk.map !== want) mk.map = want;
    });
    place(day ? order : Object.keys(stopMk).filter(k => P[k].h || near));
  }
  // 이름표가 서로 가리지 않게 점의 위·오른쪽·왼쪽·아래 중 빈 자리에 놓아요. 전체 화면에서 자리가 없으면 점만 남겨요.
  function place(keys) {
    const pr = map.getProjection(); if (!pr) return;
    const sc = 2 ** map.getZoom(), put = [], H = 26;
    const pt = keys.map(k => { const q = pr.fromLatLngToPoint(new google.maps.LatLng(LL(k))); return { k, x: q.x * sc, y: q.y * sc }; });
    pt.forEach(({ k, x, y }) => {
      const lb = stopMk[k].content.firstChild, w = lb.textContent.length * 11 + 22;
      const tries = [];
      for (const up of day ? [0, 1, 2] : [0]) { const d = up * (H + 2); tries.push([-w / 2, -H - 9 - d], [10, -H / 2 - d], [-w - 10, -H / 2 - d], [-w / 2, 9 + d], [10, -H / 2 + d], [-w - 10, -H / 2 + d]); }
      let best = null, low = Infinity;
      for (const [dx, dy] of tries) {
        const b = [x + dx, y + dy, x + dx + w, y + dy + H];
        let over = 0;
        put.forEach(o => { const ox = Math.min(b[2], o[2]) - Math.max(b[0], o[0]), oy = Math.min(b[3], o[3]) - Math.max(b[1], o[1]); if (ox > 0 && oy > 0) over += ox * oy; });
        if (day) pt.forEach(o => { if (o.k !== k && o.x > b[0] - 4 && o.x < b[2] + 4 && o.y > b[1] - 4 && o.y < b[3] + 4) over += 60; });
        if (over < low) { low = over; best = { dx, dy, b }; if (!over) break; }
      }
      const show = day || low < 1;
      lb.style.visibility = show ? "" : "hidden"; lb.style.width = w + "px"; lb.style.left = best.dx + "px"; lb.style.top = best.dy + "px";
      if (show) put.push(best.b);
    });
  }
  async function nearLegs() { if (day || playing || !ready || map.getZoom() < NEAR) return; const my = token; await ensure(scope()); if (my === token && !day && !playing) showAll(); }
  function setProg(i, p) { if (prog[i]) prog[i].setPath(p <= 0 ? [] : cut(paths[i], p)); }
  function vehicle(i, p) {
    const l = LEGS[i], pts = paths[i], c = cut(pts, p), pos = c[c.length - 1];
    if (!veh) { const d = document.createElement("div"); d.className = "gveh"; veh = new AM({ map, position: pos, content: d, zIndex: 20 }); }
    veh.content.textContent = { fly: "✈️", car: "🚗", bus: "🚌", rail: "🚇", walk: "🚶", boat: "🛥️" }[l.m]; veh.position = pos; veh.map = map;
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
    await ensure([i]); if (active !== i) return; const z0 = map.getZoom(), tl = tiles(map, 2500); const b = new google.maps.LatLngBounds(); paths[i].forEach(p => b.extend(p)); fit(b);
    prog.forEach((pl, j) => pl && pl.setOptions({ strokeWeight: j === i ? 7 : 4, strokeOpacity: j === i ? 1 : .55 }));
    if (fresh) { setProg(i, 0); await settle(map); if (Math.abs(map.getZoom() - z0) >= 3) await tl; await sleep(RM ? 0 : 250); await animate(i, l.m === "fly" ? 2200 : l.m === "walk" ? 1000 : 1500); }
  }
  const upTo = i => { const ids = scope(); prog.forEach((_, j) => setProg(j, ids.includes(j) && j < i ? 1 : 0)); };
  const showAll = () => { const ids = scope(); prog.forEach((pl, j) => { if (!pl) return; setProg(j, ids.includes(j) ? 1 : 0); pl.setOptions({ strokeWeight: day ? 5 : 4, strokeOpacity: .95 }); }); };
  async function rest() {
    const my = ++token; active = -1; markList(-1); showAll(); labels();
    if (day) { setDayCap(); setView(""); fitKeys(FOCUS[day] && !wide ? FOCUS[day] : scope().flatMap(i => [LEGS[i].a, LEGS[i].b])); }
    else { setCap(null); setView("all"); fitKeys(VIEWS.all[1]); }
    await ensure(day ? scope() : scope().filter(major));
    if (my === token) showAll();
  }
  const setWide = v => { wide = v; $("#mwide").setAttribute("aria-pressed", v); };
  async function setDay(d) {
    stop(); day = d; active = -1; setWide(false); $("#mwide").hidden = !FOCUS[d];
    root.querySelectorAll("[data-day]").forEach(b => b.setAttribute("aria-pressed", b.dataset.day === d));
    root.querySelectorAll("#mlegs li").forEach(li => li.hidden = !!d && li.dataset.d !== d);
    if (!ready) return;
    await rest();
  }
  async function play(from) {
    token++; const me = token, ids = scope(); playing = true; playBtn.textContent = "❚❚ 멈춤"; labels(); upTo(from);
    for (const i of ids.filter(i => i >= from)) { if (me !== token) return; await showLeg(i, true); if (me !== token) return; await sleep(350); }
    if (me !== token) return;
    stop(); rest();
  }
  function stop() { token++; playing = false; hideVeh(); playBtn.textContent = "▶ 동선 재생"; }
  const move = step => { if (!ready) return; stop(); const ids = scope(), k = ids.indexOf(active), i = ids[Math.max(0, Math.min(ids.length - 1, k + step))]; upTo(i); showLeg(i, true); };

  playBtn.onclick = () => { if (!ready) return; const ids = scope(); if (playing) { stop(); showAll(); } else play(ids.includes(active) && active !== ids[ids.length - 1] ? active : ids[0]); };
  $("#mnext").onclick = () => move(1);
  $("#mprev").onclick = () => move(-1);
  $("#mwide").onclick = () => { if (!ready) return; stop(); setWide(!wide); rest(); };
  $("#mdays").onclick = e => { const b = e.target.closest("[data-day]"); if (b) setDay(b.dataset.day); };
  $("#mlegs").addEventListener("click", e => { const b = e.target.closest("[data-leg]"); if (!b || !ready) return; stop(); showAll(); showLeg(+b.dataset.leg, true); $("#gmap").scrollIntoView({ block: "nearest", behavior: RM ? "auto" : "smooth" }); });
  root.querySelectorAll("[data-mv]").forEach(b => b.onclick = () => { if (!ready) return; if (day) setDay(""); stop(); active = -1; showAll(); setCap(null); markList(-1); setView(b.dataset.mv); cap.querySelector("b").textContent = VIEWS[b.dataset.mv][0]; fitKeys(VIEWS[b.dataset.mv][1]); });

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
      Line = lineClass(map); prog = [];
      info = new InfoWindow({ maxWidth: 270 });
      map.addListener("click", e => {
        if (!e.placeId) return; e.stop();
        const box = document.createElement("div"); box.className = "ginfo"; box.innerHTML = '<div class="gload">구글 정보를 불러오는 중…</div>';
        info.setContent(box); info.setPosition(e.latLng); info.open({ map }); fillInfo(box, Place, e.placeId);
      });
      Object.keys(P).forEach(k => { if (!LEGS.some(l => l.a === k || l.b === k)) return; const d = document.createElement("div"); d.className = "gdot"; d.innerHTML = `<span class="gstop">${esc(P[k].n)}</span>`; stopMk[k] = new AM({ map: P[k].h ? map : null, position: LL(k), content: d, zIndex: P[k].h ? 11 : 10 }); stopMk[k].addListener("gmp-click", async () => {
        const box = document.createElement("div"); box.className = "ginfo"; box.innerHTML = `<b>${esc(P[k].n)}</b><div class="gload">구글 정보를 불러오는 중…</div>`;
        info.setContent(box); info.open({ map, anchor: stopMk[k] });
        try { const { places } = await Place.searchByText({ textQuery: P[k].q || P[k].n, locationBias: LL(k), fields: ["id"], maxResultCount: 1 }); if (places[0]) fillInfo(box, Place, places[0].id); else box.querySelector(".gload").textContent = "구글 정보를 찾지 못했어요."; } catch (e) { box.querySelector(".gload").textContent = "구글 정보를 가져오지 못했어요."; }
      }); });
      if (denied) return;
      keyBox.hidden = true;
      await settle(map); if (denied) return;
      fitKeys(VIEWS.all[1]);
      await ensure(LEGS.map(l => l.i).filter(major)); if (denied) return; ready = true; map.addListener("idle", () => { labels(); nearLegs(); });
      if (day) setDay(day); else rest();
    } catch (e) { ready = false; keyBox.hidden = false; errEl.textContent = TripGM.denyMsg() || e.message || "지도를 열지 못했어요."; loading = null; }
  }
  // 키는 지우지 않아요. 카톡 같은 앱 안 브라우저는 주소를 구글에 안 넘겨서 맞는 키도 거절될 수 있어요.
  TripGM.onDeny(m => { ready = false; keyBox.hidden = false; errEl.textContent = m; });
  $("#gkeyok").onclick = () => submitKey($("#gkeyin").value, start);
  const saved = (() => { try { return localStorage.getItem(KEYN); } catch (e) { return null; } })();
  if (denied) return; if (saved) start(saved); else keyBox.hidden = false;
} };
}
