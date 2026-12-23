// 난리 모드: 과하게 웃긴 모션. body.party 일 때만 움직여요. 끄면 조용해져요.
{
const $ = s => document.querySelector(s);
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const KEY = "trip-party";
let on = !RM;
try { const v = localStorage.getItem(KEY); if (v !== null) on = v === "1"; } catch (e) {}

// ---- 화면 요소 붙이기 ----
const words = ["사왓디캅!", "아로이 막막!", "마이펜라이~", "컵쿤캅!", "싸바이 싸바이", "팟타이 먹자", "망고 찰밥!!", "툭툭 타자", "코끼리 안녕", "피피섬 간다", "바다다!!!", "D-day 두근"];
const D = Math.max(0, Math.round((new Date(2026, 11, 29) - new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate())) / 864e5));
document.body.insertAdjacentHTML("afterbegin", `<div class="intro" id="intro" role="dialog" aria-label="여행 인트로">
  <div class="burst" aria-hidden="true"></div>
  <div class="intro-in">
    <p class="i-kicker">두 사람의 연말 대탈출</p>
    <h2 class="i-title" aria-label="방콕 크라비">${[..."방콕 크라비"].map((c, i) => c === " " ? "<br>" : `<span style="--i:${i};--x:${(Math.random() * 2 - 1) * 120}vw;--y:${(Math.random() * 2 - 1) * 90}vh;--r:${(Math.random() * 2 - 1) * 720}deg">${c}</span>`).join("")}</h2>
    <p class="i-dday">${D > 0 ? "D-" + D : "지금 여행 중!"}</p>
    <button class="btn main i-go" id="introgo">여행 시작!</button>
  </div>
  <div class="i-tuk" aria-hidden="true"></div>
</div>`);
document.body.insertAdjacentHTML("beforeend", `
  <div class="prog" id="prog" aria-hidden="true"></div>`);
$(".hero").insertAdjacentHTML("beforeend", `
  <div class="ticker" aria-hidden="true"><div class="tk">${Array(2).fill(["방콕 3박", "아오낭 4박", "라일레이 롱테일", "피피 선셋 카타마란", "코끼리 생추어리", "마사지 매일", "망고 찰밥 무제한", "새해 카운트다운", "샤먼 환승", "예산은 1인 190만 원까지"].map(t => `<span>${t}</span>`).join("")).join("")}</div></div>
  <button class="partybtn" id="partybtn" aria-pressed="${on}"><span class="pb-dot"></span><span id="pbtext">난리 모드 ${on ? "켜짐" : "꺼짐"}</span></button>
  <div class="tuk" id="tuk" aria-hidden="true">
    <svg viewBox="0 0 160 100" width="160" height="100">
      <ellipse cx="80" cy="94" rx="70" ry="5" fill="#000" opacity=".18"/>
      <path d="M18 70 V40 Q18 22 40 22 H112 Q132 22 136 44 L142 70Z" fill="#ff5a3c"/>
      <path d="M14 20 H122 Q130 20 130 28 V30 H14Z" fill="#ffd04a"/>
      <path d="M44 32 H88 V58 H44Z" fill="#bff3ee"/><path d="M96 32 H122 Q130 34 132 58 H96Z" fill="#bff3ee"/>
      <rect x="18" y="62" width="124" height="10" rx="4" fill="#0a6b74"/>
      <g class="wh"><circle cx="38" cy="78" r="13" fill="#222"/><circle cx="38" cy="78" r="5" fill="#ddd"/><path d="M38 66 V90 M26 78 H50" stroke="#666" stroke-width="2"/></g>
      <g class="wh"><circle cx="124" cy="78" r="13" fill="#222"/><circle cx="124" cy="78" r="5" fill="#ddd"/><path d="M124 66 V90 M112 78 H136" stroke="#666" stroke-width="2"/></g>
      <circle cx="140" cy="56" r="4" fill="#fff6b0"/>
      <g class="smoke" fill="#cfd8d8"><circle cx="10" cy="72" r="5"/><circle cx="2" cy="66" r="4"/><circle cx="-6" cy="60" r="3"/></g>
    </svg>
    <span class="honk">빵빵!</span>
  </div>
  <div class="ele" id="ele" aria-hidden="true">
    <svg viewBox="0 0 140 110" width="140" height="110">
      <ellipse cx="70" cy="104" rx="54" ry="5" fill="#000" opacity=".15"/>
      <g class="eleg l1"><rect x="34" y="70" width="14" height="32" rx="6" fill="#8b9aa6"/></g>
      <g class="eleg l2"><rect x="80" y="70" width="14" height="32" rx="6" fill="#8b9aa6"/></g>
      <ellipse cx="66" cy="62" rx="44" ry="30" fill="#a7b5c0"/>
      <g class="eleg l3"><rect x="48" y="72" width="14" height="30" rx="6" fill="#a7b5c0"/></g>
      <g class="eleg l4"><rect x="94" y="72" width="14" height="30" rx="6" fill="#a7b5c0"/></g>
      <circle cx="112" cy="46" r="22" fill="#a7b5c0"/>
      <path class="trunk" d="M126 54 Q140 70 132 90 Q128 96 124 90 Q130 74 118 62Z" fill="#a7b5c0"/>
      <ellipse class="ear" cx="100" cy="46" rx="14" ry="18" fill="#c9d3da"/>
      <circle cx="118" cy="40" r="3" fill="#222"/><circle cx="119" cy="39" r="1" fill="#fff"/>
      <path d="M22 56 Q12 60 14 70" stroke="#a7b5c0" stroke-width="4" fill="none" stroke-linecap="round" class="tail"/>
      <circle cx="122" cy="50" r="3" fill="#ff9ab0" opacity=".7"/>
    </svg>
    <span class="honk ele-say">뿌우~</span>
  </div>`);
document.body.insertAdjacentHTML("beforeend", `<canvas id="fun" aria-hidden="true"></canvas>`);
$(".i-tuk").innerHTML = $("#tuk svg").outerHTML;

const cv = $("#fun"), cx = cv.getContext("2d");
let parts = [], raf = 0;
const size = () => { const r = devicePixelRatio || 1; cv.width = innerWidth * r; cv.height = innerHeight * r; cx.setTransform(r, 0, 0, r, 0, 0); };
size(); addEventListener("resize", size);
const COL = ["#ff5a3c", "#ffd04a", "#3cc4c0", "#ff9ab0", "#7c5cff", "#3ddc84", "#ffffff"];
function star(x, y, r, rot) { cx.beginPath(); for (let i = 0; i < 10; i++) { const a = rot + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; cx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } cx.closePath(); cx.fill(); }
function tick() {
  cx.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter(p => p.life > 0);
  for (const p of parts) {
    p.vy += p.g; p.vx *= p.f; p.vy *= p.f; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life--;
    cx.globalAlpha = Math.min(1, p.life / 25); cx.fillStyle = p.c;
    if (p.k === "star") star(p.x, p.y, p.s, p.rot);
    else if (p.k === "ring") { cx.strokeStyle = p.c; cx.lineWidth = 3; cx.beginPath(); cx.arc(p.x, p.y, p.s * (1 + (60 - p.life) * .12), 0, 7); cx.stroke(); }
    else { cx.beginPath(); cx.arc(p.x, p.y, p.s, 0, 7); cx.fill(); }
  }
  cx.globalAlpha = 1;
  raf = parts.length ? requestAnimationFrame(tick) : 0;
}
const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
function firework(x, y) {
  const c = COL[Math.random() * COL.length | 0];
  for (let i = 0; i < 46; i++) { const a = i / 46 * Math.PI * 2, v = 3 + Math.random() * 4; parts.push({ k: i % 3 ? "dot" : "star", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: .06, f: .97, s: i % 3 ? 2.6 : 5, rot: 0, vr: .2, c: i % 4 ? c : COL[i % COL.length], life: 55 + Math.random() * 25 }); }
  parts.push({ k: "ring", x, y, vx: 0, vy: 0, g: 0, f: 1, s: 6, rot: 0, vr: 0, c, life: 40 });
  go();
}
function trail(x, y) { parts.push({ k: Math.random() < .5 ? "star" : "dot", x, y, vx: (Math.random() - .5) * 2, vy: (Math.random() - .5) * 2 - .5, g: .03, f: .96, s: 2 + Math.random() * 4, rot: Math.random() * 6, vr: .15, c: COL[Math.random() * COL.length | 0], life: 30 + Math.random() * 20 }); go(); }
function bubble(x, y, text) {
  const b = document.createElement("span"); b.className = "pop"; b.textContent = text || words[Math.random() * words.length | 0];
  b.style.left = x + "px"; b.style.top = y + "px"; b.style.setProperty("--r", (Math.random() * 30 - 15) + "deg");
  document.body.appendChild(b); setTimeout(() => b.remove(), 1500);
}

// ---- 이벤트 ----
let lastT = 0;
const zone = t => t && t.closest && t.closest(".hero,.intro");
addEventListener("pointermove", e => { if (!on || e.pointerType !== "mouse" || !zone(e.target)) return; const t = performance.now(); if (t - lastT < 28) return; lastT = t; trail(e.clientX, e.clientY); });
addEventListener("click", e => {
  if (!on) return;
  if (!zone(e.target) || e.target.closest("button,a")) return;
  firework(e.clientX, e.clientY);
  if (Math.random() < .7) bubble(e.clientX, e.clientY - 20);
});
// 스크롤 진행 막대
addEventListener("scroll", () => { const h = document.documentElement.scrollHeight - innerHeight; $("#prog").style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; }, { passive: true });

// 툭툭이와 코끼리가 가끔 지나가요
function parade() {
  if (!on || document.hidden) return;
  const el = Math.random() < .6 ? $("#tuk") : $("#ele");
  el.classList.remove("run", "back"); void el.offsetWidth;
  if (Math.random() < .4) el.classList.add("back");
  el.classList.add("run");
}
let pt = setInterval(parade, 9000);
setTimeout(parade, 1800);
$("#tuk").addEventListener("click", e => { e.stopPropagation(); const r = e.currentTarget.getBoundingClientRect(); for (let i = 0; i < 3; i++) setTimeout(() => firework(r.left + Math.random() * r.width, r.top - 40 + Math.random() * 30), i * 180); bubble(r.left + r.width / 2, r.top - 10, "빵빵빵!!!"); });
$("#ele").addEventListener("click", e => { e.stopPropagation(); const r = e.currentTarget.getBoundingClientRect(); for (let i = 0; i < 14; i++) parts.push({ k: "dot", x: r.right - 12, y: r.top + 60, vx: 2 + Math.random() * 4, vy: -5 - Math.random() * 4, g: .25, f: .99, s: 3 + Math.random() * 3, rot: 0, vr: 0, c: "#7fd8ff", life: 70 }); go(); bubble(r.left + r.width / 2, r.top - 10, "뿌우우우~!"); });

// 제목 무지개 흔들기: 글자마다 젤리
document.addEventListener("pointerover", e => { if (!on) return; const ch = e.target.closest(".title .ch"); if (ch) { ch.classList.remove("jump"); void ch.offsetWidth; ch.classList.add("jump"); } });
// 제목 연타 → 디스코
let taps = 0, tapT;
document.querySelector(".title").addEventListener("click", () => { if (!on) return; taps++; clearTimeout(tapT); tapT = setTimeout(() => taps = 0, 700); if (taps >= 3) { taps = 0; document.body.classList.add("disco"); for (let i = 0; i < 10; i++) setTimeout(() => firework(Math.random() * innerWidth, Math.random() * innerHeight * .6), i * 150); setTimeout(() => document.body.classList.remove("disco"), 4200); } });

// ---- 인트로 ----
const intro = $("#intro");
let introTimers = [];
function playIntro() {
  intro.classList.remove("out", "gone"); intro.classList.add("show");
  document.documentElement.style.overflow = "hidden";
  introTimers.forEach(clearTimeout); introTimers = [];
  if (window.playShow && !showing) { showing = true; window.playShow(() => { showing = false; intro.classList.remove("show"); void intro.offsetWidth; intro.classList.add("show"); introFx(); }); return; }
  introFx();
}
let showing = false;
function introFx() {
  introTimers.forEach(clearTimeout); introTimers = [];
  for (let i = 0; i < 9; i++) introTimers.push(setTimeout(() => firework(innerWidth * (.15 + Math.random() * .7), innerHeight * (.15 + Math.random() * .5)), 900 + i * 260));
  introTimers.push(setTimeout(() => bubble(innerWidth / 2 - 40, innerHeight * .72, "빵빵!!!"), 700));
  $("#introgo").focus({ preventScroll: true });
}
function closeIntro() {
  introTimers.forEach(clearTimeout);
  intro.classList.add("out"); document.documentElement.style.overflow = "";
  for (let i = 0; i < 4; i++) setTimeout(() => firework(Math.random() * innerWidth, innerHeight * (.2 + Math.random() * .3)), i * 120);
  setTimeout(() => intro.classList.add("gone"), 700);
  try { sessionStorage.setItem("trip-intro", "1"); } catch (e) {}
}
$("#introgo").addEventListener("click", e => { e.stopPropagation(); closeIntro(); });
addEventListener("keydown", e => { if (e.key === "Escape" && intro.classList.contains("show") && !intro.classList.contains("out")) closeIntro(); });
let seen = false; try { seen = sessionStorage.getItem("trip-intro") === "1"; } catch (e) {}
if (on && !seen) playIntro(); else intro.classList.add("gone");
$(".hero").insertAdjacentHTML("beforeend", `<button class="replay" id="replay">인트로 다시 보기</button>`);
$("#replay").addEventListener("click", e => { e.stopPropagation(); playIntro(); });

function apply() {
  document.body.classList.toggle("party", on);
  $("#partybtn").setAttribute("aria-pressed", on);
  $("#pbtext").textContent = "난리 모드 " + (on ? "켜짐" : "꺼짐");
  try { localStorage.setItem(KEY, on ? "1" : "0"); } catch (e) {}
}
$("#partybtn").addEventListener("click", e => { e.stopPropagation(); on = !on; apply(); if (on) { firework(innerWidth - 80, innerHeight - 80); parade(); } });
apply();
}
