// 예능 오프닝: 옛날 TV 예능 첫머리처럼 약 40초. 음악·효과음은 웹 오디오로 직접 만들어요(외부 파일 없음).
// window.playShow(onDone) 로 시작하고, 끝나거나 건너뛰면 onDone 을 불러요.
{
const D = Math.max(0, Math.round((new Date(2026, 11, 29) - new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate())) / 864e5));
const H = "img/haein.webp?v=1", W = "img/hyunwoo.webp?v=1";
const letters = s => [...s].map((c, i) => `<span style="--i:${i}">${c}</span>`).join("");
const hearts = Array.from({ length: 16 }, (_, i) => `<i style="left:${(i * 6.3 + Math.random() * 4) % 100}%;--s:${4 + Math.random() * 6}vmin;--d:${(Math.random() * 2.6).toFixed(2)}s">♥</i>`).join("");
const stops = [["인천", "출발"], ["방콕", "3박"], ["아오낭", "4박"], ["돈므앙", "1박"], ["샤먼", "환승"], ["인천", "귀국"]];

document.body.insertAdjacentHTML("afterbegin", `<div class="show" id="show" role="dialog" aria-label="여행 오프닝 영상">
  <div class="bug" aria-hidden="true">해현<b>TV</b> 연말특집</div>
  <button class="skip" id="showskip">건너뛰기 ▶▶</button>
  <section class="sc sc-wait" data-s="wait">
    <div class="tv"><div class="tv-screen"><button class="playbtn" id="showplay">▶ 본방 시작</button></div></div>
    <p class="wait-tip">소리를 켜고 보세요 · 약 40초</p>
  </section>
  <section class="sc sc-static" data-t="0" data-e="2.2">
    <div class="static"></div>
    <div class="bars">${["#c0c0c0", "#c0c000", "#00c0c0", "#00c000", "#c000c0", "#c00000", "#0000c0"].map(c => `<i style="background:${c}"></i>`).join("")}</div>
    <div class="bars-tag">잠시 후 방송됩니다</div>
    <div class="crt"></div>
  </section>
  <section class="sc sc-title" data-t="2.2" data-e="6.6">
    <div class="sun"></div><div class="t-ribbon"></div>
    <div class="t-wrap">
      <div class="t-small">연말 커플 버라이어티</div>
      <div class="cap t-big" aria-label="방콕 크라비">${letters("방콕")}<br>${letters("크라비")}</div>
      <div class="cap w t-sub">9박 10일 대탈출!</div>
    </div>
  </section>
  <section class="sc sc-m1" data-t="6.6" data-e="13">
    <div class="sun"></div>
    <div class="mem"><img class="who" src="${H}" alt=""></div>
    <p class="say">면치기는 나한테 맡겨!</p>
    <div class="lines"></div>
    <div class="zoom" style="--zx:-39%;--zy:-49%"><img src="${H}" alt=""></div>
    <div class="freeze"></div>
    <div class="name"><span class="tag">웃음 폭탄 · 먹방 담당</span><span class="cap pink">해인</span></div>
  </section>
  <section class="sc sc-m2" data-t="13" data-e="19.4">
    <div class="sun"></div>
    <div class="mem"><img class="who" src="${W}" alt=""></div>
    <p class="say">동선은 내가 짠다 (아마도)</p>
    <div class="lines"></div>
    <div class="zoom" style="--zx:-30%;--zy:-56%"><img src="${W}" alt=""></div>
    <div class="freeze"></div>
    <div class="name"><span class="tag">곱슬머리 · 지도 담당</span><span class="cap sky">현우</span></div>
  </section>
  <section class="sc sc-duo" data-t="19.4" data-e="25.8">
    <div class="sun"></div>
    <div class="hearts">${hearts}</div>
    <div class="duo-t"><span class="cap w">D+500 넘은</span><span class="cap">찐커플의 첫 연말 여행</span></div>
    <div class="duo"><img src="${H}" alt=""><img src="${W}" alt=""></div>
  </section>
  <section class="sc sc-route" data-t="25.8" data-e="33.4">
    <div class="mission"><span class="card">오늘의 미션</span><span class="cap">무사히 돌아와라!</span></div>
    <div class="stops">${stops.map(([a, b], i) => `<div class="stop" style="--i:${i}">${a}<br>${b}</div>`).join("")}</div>
    <div class="plane">✈️</div>
    <div class="hop"><img src="${H}" alt=""><img src="${W}" alt=""></div>
  </section>
  <section class="sc sc-count" data-t="33.4" data-e="37">
    <div class="sun"></div>
    <div class="cap w cnt-t">출발까지</div>
    <div class="cap num" style="--d:.2s">3</div><div class="cap num" style="--d:1.2s">2</div><div class="cap num" style="--d:2.2s">1</div>
  </section>
  <section class="sc sc-end" data-t="37" data-e="41.5">
    <div class="sun"></div>
    <div class="end-t"><span class="cap w">해인 × 현우</span><span class="cap">대탈출</span><span class="cap pink">${D > 0 ? "D-" + D : "지금 여행 중!"}</span></div>
    <div class="heads"><img src="${H}" alt=""><img src="${W}" alt=""></div>
  </section>
  <div class="wipe" id="showwipe"></div>
</div>`);

const show = document.getElementById("show");
const scenes = [...show.querySelectorAll(".sc[data-t]")];
const wait = show.querySelector(".sc-wait");
const wipe = document.getElementById("showwipe");
const END = 41.5;
let ac = null, raf = 0, t0 = 0, done = null, cur = null;

// ---- 소리 ----
function tone(t, f, d, type = "square", v = .12, slide = 0) {
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f * slide), t + d);
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + d);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .02);
}
let noiseBuf;
function noise(t, d, v = .2, hp = 1000, lp = 12000) {
  if (!noiseBuf) { noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const a = noiseBuf.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; }
  const s = ac.createBufferSource(), g = ac.createGain(), h = ac.createBiquadFilter(), l = ac.createBiquadFilter();
  s.buffer = noiseBuf; h.type = "highpass"; h.frequency.value = hp; l.type = "lowpass"; l.frequency.value = lp;
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + d);
  s.connect(h).connect(l).connect(g).connect(ac.destination); s.start(t); s.stop(t + d + .02);
}
const N = n => 440 * Math.pow(2, (n - 69) / 12);
const sfx = {
  whoosh: t => noise(t, .35, .25, 400, 3000),
  boing: t => tone(t, 520, .45, "sine", .25, .35),
  stamp: t => { tone(t, 140, .25, "sine", .5, .4); noise(t, .08, .3, 200, 2000); },
  ding: t => { tone(t, N(88), .6, "triangle", .2); tone(t + .08, N(93), .7, "triangle", .18); },
  tada: t => [60, 64, 67, 72].forEach((n, i) => tone(t + i * .05, N(n), 1.1, "sawtooth", .07)),
  beep: t => tone(t, 1000, 1.0, "sine", .12),
};
function music(start, end) {
  const bpm = 152, b = 60 / bpm;
  const prog = [[48, 52, 55], [45, 48, 52], [41, 45, 48], [43, 47, 50]]; // C Am F G
  const mel = [72, 74, 76, 79, 76, 74, 72, 74, 69, 72, 76, 72, 69, 72, 74, 76, 77, 76, 74, 72, 69, 72, 77, 81, 79, 77, 76, 74, 71, 74, 79, 0];
  for (let i = 0, t = start; t < end - .1; i++, t += b) {
    const bar = Math.floor(i / 4) % 4, ch = prog[bar];
    tone(t, N(ch[0] - 12), b * .9, "square", .09);
    tone(t + b / 2, N(ch[0]), b * .4, "square", .06);
    if (i % 2 === 1) ch.forEach(n => tone(t, N(n + 12), b * .35, "sawtooth", .03));
    tone(t, 150, .12, "sine", i % 2 ? .25 : .45, .3);
    if (i % 2 === 1) noise(t, .12, .18, 1500, 8000);
    noise(t + b / 2, .04, .06, 7000);
    if (i >= 8) { for (let k = 0; k < 2; k++) { const n = mel[(i * 2 + k) % mel.length]; if (n) tone(t + k * b / 2, N(n), b * .45, "square", .055); } }
  }
}
function audio(base) {
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    const s = ac.currentTime + .05;
    noise(s, 2.0, .12, 200, 9000); sfx.beep(s + .9);
    music(s + 2.2, s + END - .2);
    [[2.2, "whoosh"], [2.7, "stamp"], [3.1, "stamp"], [4.1, "tada"], [6.6, "whoosh"], [7.6, "boing"], [9.2, "ding"], [9.4, "stamp"], [13, "whoosh"], [14, "boing"], [15.6, "ding"], [15.8, "stamp"], [19.4, "whoosh"], [20.1, "stamp"], [20.9, "tada"], [25.8, "whoosh"], [26.4, "stamp"], [33.4, "whoosh"], [33.6, "beep"], [34.6, "beep"], [35.6, "beep"], [37, "tada"], [37.2, "stamp"]]
      .forEach(([t, k]) => sfx[k](s + t));
    for (let i = 0; i < 6; i++) sfx.stamp(s + 25.8 + 1.3 + i * .75);
    return s;
  } catch (e) { ac = null; return 0; }
}

// ---- 재생 ----
function frame() {
  const t = ac ? ac.currentTime - t0 : (performance.now() - t0) / 1000;
  const sc = scenes.find(s => t >= +s.dataset.t && t < +s.dataset.e) || null;
  if (sc !== cur) {
    if (cur) cur.classList.remove("on");
    if (sc) { sc.classList.add("on"); if (cur) { wipe.classList.remove("go"); void wipe.offsetWidth; wipe.classList.add("go"); } }
    cur = sc;
  }
  if (t >= END) return finish();
  raf = requestAnimationFrame(frame);
}
function start() {
  wait.classList.remove("on"); show.classList.add("rolling");
  const s = audio();
  t0 = ac ? s : performance.now();
  raf = requestAnimationFrame(frame);
}
function finish() {
  cancelAnimationFrame(raf);
  if (ac) { const a = ac; ac = null; a.close().catch(() => {}); }
  show.classList.add("out");
  setTimeout(() => { show.classList.remove("on", "out", "rolling"); scenes.forEach(s => s.classList.remove("on")); cur = null; }, 600);
  const cb = done; done = null; if (cb) cb();
}
document.getElementById("showplay").addEventListener("click", e => { e.stopPropagation(); start(); });
document.getElementById("showskip").addEventListener("click", e => { e.stopPropagation(); finish(); });
addEventListener("keydown", e => { if (e.key === "Escape" && show.classList.contains("on") && !show.classList.contains("out")) { e.stopImmediatePropagation(); finish(); } }, true);

window.playShow = cb => {
  done = cb; cur = null;
  scenes.forEach(s => s.classList.remove("on"));
  show.classList.remove("out", "rolling"); show.classList.add("on"); wait.classList.add("on");
  document.getElementById("showplay").focus({ preventScroll: true });
};
}
