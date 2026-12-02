/* ==========================================================================
   کاربرگ تعاملی درس یازدهم مطالعات اجتماعی ششم — «اصفهان، نصف جهان»
   طراحی و اجرا: علی یعقوبی — www.ali.id.ir
   ========================================================================== */
"use strict";

/* =====================================================================
   پرسش‌ها — صورت همهٔ پرسش‌ها فارسی و ساده است.
   گزینهٔ اولِ options پاسخ درست است (ترتیب نمایش به‌هم می‌ریزد).
   audio: شناسهٔ کلیپ صوتی در پوشهٔ audio/
   skill: شمارهٔ مهارت (۰، ۱ یا ۲)
   ===================================================================== */
const SKILLS = [
  { name: "شناخت شهر اصفهان", tip: "بخش «گردش در اصفهان» درس را یک بار دیگر بخوان." },
  { name: "آثار تاریخی و معماری", tip: "دربارهٔ میدان نقش جهان، مسجدها و کاخ‌های اصفهان دوباره مرور کن." },
  { name: "هنر و کاشی‌کاری", tip: "به کتیبه‌ها و کاشی‌کاری‌های تصویرهای درس دقّت کن." }
];

const QUESTIONS = [
  {
    skill: 0, audio: "01-q1", q: "شهر اصفهان مرکز کدام استان است؟",
    options: ["استان اصفهان", "استان یزد", "استان فارس", "استان مرکزی"],
    why: "اصفهان مرکز استان اصفهان است و در کوهپایه‌های زاگرس قرار دارد."
  },
  {
    skill: 0, audio: "02-q2", q: "کدام رود از وسط شهر اصفهان می‌گذرد؟",
    options: ["زاینده‌رود", "کارون", "سفیدرود", "اروندرود"],
    why: "رود زاینده‌رود از وسط شهر اصفهان عبور می‌کند."
  },
  {
    skill: 0, audio: "03-q3", q: "شهر اصفهان از نظر جمعیت در ایران چه جایگاهی دارد؟",
    options: ["بعد از تهران و مشهد، پرجمعیت‌ترین شهر ایران است", "پرجمعیت‌ترین شهر ایران است", "بعد از شیراز، پرجمعیت‌ترین شهر ایران است", "کم‌جمعیت‌ترین شهر بزرگ ایران است"],
    why: "جمعیت اصفهان حدود دو میلیون نفر است؛ بعد از تهران و مشهد قرار می‌گیرد."
  },
  {
    skill: 1, audio: "04-q4", q: "اوج شکوفایی شهر اصفهان به کدام دوره مربوط است؟",
    options: ["دورهٔ صفویه", "دورهٔ سلجوقی", "دورهٔ قاجار", "دورهٔ هخامنشی"],
    why: "در دورهٔ صفویه با حمایت شاهان، هنرمندان و معماران بسیاری به اصفهان آمدند."
  },
  {
    skill: 1, audio: "05-q5", q: "میدان امام (نقش جهان) به فرمان چه کسی ساخته شد؟",
    options: ["شاه عباس صفوی", "شاه اسماعیل", "نادرشاه", "کریم‌خان زند"],
    why: "این میدان به فرمان شاه عباس در مرکز اصفهان ساخته شد و آن زمان از بزرگ‌ترین میدان‌های جهان بود."
  },
  {
    skill: 1, audio: "06-q6", q: "ساختن مسجد شیخ لطف‌الله حدود چند سال طول کشید؟",
    options: ["حدود ۱۸ سال", "حدود ۸ سال", "حدود ۳۰ سال", "حدود ۵۰ سال"],
    why: "ساختن این مسجد حدود ۱۸ سال طول کشید و گنبد زیبای آن کاشی‌کاری بی‌نظیری دارد."
  },
  {
    skill: 1, audio: "07-q7", q: "هر یک از مناره‌های مسجد امام بیش از چند متر ارتفاع دارد؟",
    options: ["بیش از ۴۰ متر", "بیش از ۲۰ متر", "بیش از ۳۰ متر", "بیش از ۶۰ متر"],
    why: "مناره‌های مسجد امام بیش از ۴۰ متر بلندی دارند و داخلشان پلکان مارپیچ است."
  },
  {
    skill: 1, audio: "08-q8", q: "کاخ عالی‌قاپو چند طبقه ساخته شده است؟",
    options: ["شش طبقه", "سه طبقه", "چهار طبقه", "هشت طبقه"],
    why: "کاخ عالی‌قاپو شش طبقه و حدود پنجاه اتاق دارد و شاه از ایوان آن چوگان‌بازی را تماشا می‌کرد."
  },
  {
    skill: 2, audio: "09-q9", q: "«کتیبه» به چه معناست؟",
    options: ["نوشته‌هایی که روی سنگ، کاشی و مانند آن نوشته می‌شود", "نوعی کاشی آبی که در گنبد به کار می‌رود", "ستون‌های بلند و مارپیچ مسجد", "نقاشی‌های کوچک روی دیوار کاخ"],
    why: "در کتیبه‌های دورهٔ اسلامی، آیات قرآن، دعا و نام امامان را با خطّ خوش می‌نوشتند."
  },
  {
    skill: 2, audio: "10-q10", q: "چرا کاخ چهل‌ستون را «چهل‌ستون» نامیده‌اند؟",
    options: ["بیست ستون دارد و با انعکاس آن‌ها در آب، چهل ستون دیده می‌شود", "دقیقاً چهل ستون سنگی دارد", "چهل اتاق بزرگ دارد", "ساختن آن چهل سال طول کشیده است"],
    why: "ستون‌های کاخ در استخر روبه‌روی آن منعکس می‌شوند و در نگاه نخست چهل ستون به چشم می‌آید."
  }
];

/* ------------------------------ کلیپ‌های صوتی ------------------------------ */
const CLIPS = ["00-welcome", "01-q1", "02-q2", "03-q3", "04-q4", "05-q5", "06-q6",
  "07-q7", "08-q8", "09-q9", "10-q10", "11-finish", "12-correct", "13-wrong"];
const MUSIC_VOL = 0.5;      // ولوم موسیقی پس‌زمینه: ۵۰ درصد
const MUSIC_DUCK = 0.16;    // کاهش موقت هنگام خواندن صورت پرسش
const POINTS = 2;
const STORE = "ms6-esfahan-v1";
const LETTERS = ["۱", "۲", "۳", "۴"];
const $ = id => document.getElementById(id);
const fa = n => Number(n).toLocaleString("fa-IR", { useGrouping: false });
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------ ابزارها ------------------------------ */
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } },
  del(k) { try { localStorage.removeItem(k); } catch { } }
};

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/* state.orders[i] = ترتیب گزینه‌ها ؛ state.answers[i] = شمارهٔ اصلی گزینهٔ انتخابی (۰ = درست) */
let state = null;
const newState = name => ({ name, index: 0, answers: [], orders: QUESTIONS.map(q => shuffle(q.options.map((_, i) => i))), date: null });
const save = () => store.set(STORE, state);
const correctCount = () => state.answers.filter(a => a === 0).length;

function isValid(s) {
  return !!s && typeof s.name === "string" && Array.isArray(s.answers) && Array.isArray(s.orders)
    && s.orders.length === QUESTIONS.length && Number.isInteger(s.index)
    && s.index >= 0 && s.index < QUESTIONS.length
    && (s.answers.length === s.index || s.answers.length === s.index + 1)
    && s.orders.every((o, i) => Array.isArray(o) && o.length === QUESTIONS[i].options.length && [...o].sort().every((v, j) => v === j))
    && s.answers.every((a, i) => Number.isInteger(a) && a >= 0 && a < QUESTIONS[i].options.length);
}

function show(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.toggle("is-active", s.id === id));
  window.scrollTo(0, 0);
}

/* ============================== صدا ============================== */
let ctxAudio = null, sfxOn = store.get(STORE + "-sfx") !== false;
let musicWanted = true, music = null, clipAudio = {}, currentClip = null, currentClipId = null;
let narrating = false;   // آیا هم‌اکنون روایتی در حال پخش است؟

function ctx() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!ctxAudio) ctxAudio = new AC();
  if (ctxAudio.state === "suspended") ctxAudio.resume();
  return ctxAudio;
}
function tone(freq, delay = 0, dur = .25, vol = .12, type = "sine") {
  const a = ctx(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + delay;
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + .02);
  g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t); o.stop(t + dur + .05);
}
function sfx(kind) {
  if (!sfxOn) return;
  if (kind === "ok") [523, 659, 784].forEach((f, i) => tone(f, i * .09, .3));
  else if (kind === "no") [330, 262].forEach((f, i) => tone(f, i * .14, .3, .09, "triangle"));
  else if (kind === "win") [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * .13, .4));
  else if (kind === "tap") tone(660, 0, .1, .06);
}

/* ---------- موسیقی پس‌زمینه (فایل MP3 با ولوم ۵۰٪) ---------- */
function initMusic() {
  if (music) return music;
  music = new Audio();
  music.preload = "none";
  music.loop = true;
  music.volume = 0;
  return music;
}

let musicFadeRaf = 0;

function fadeMusic(target, dur) {
  if (!music) return;
  // هر fade تازه، fade در حال اجرا را لغو می‌کند تا دو انتقال با هم رقابت نکنند
  if (musicFadeRaf) { cancelAnimationFrame(musicFadeRaf); musicFadeRaf = 0; }
  const from = music.volume, t0 = performance.now();
  const goal = Math.max(0, Math.min(1, target));
  (function step(now) {
    const k = Math.min(1, Math.max(0, (now - t0) / dur));
    music.volume = Math.max(0, Math.min(1, from + (goal - from) * k));
    if (k < 1) musicFadeRaf = requestAnimationFrame(step);
    else musicFadeRaf = 0;
  })(t0);
}

// پخش خودکار موسیقی — بلافاصله پس از زدن «بزن بریم!»
function startMusic() {
  if (!music || !musicWanted) return;
  const p = music.play();
  if (p && p.catch) p.catch(() => { /* مرورگر مسدود کرد؛ با اولین لمس دوباره تلاش می‌شود */ });
  // اگر هم‌اکنون روایتی در حال پخش است، ولوم روی مقدار کم‌شده می‌ماند
  if (narrating) return;
  if (music.volume < 0.001) music.volume = 0;
  fadeMusic(MUSIC_VOL, 1600);
  paintTool($("btnMusic"), true, "موسیقی");
}

function stopMusic() {
  if (!music) return;
  fadeMusic(0, 380);
  setTimeout(() => { if (music && !musicWanted) music.pause(); }, 400);
  paintTool($("btnMusic"), false, "موسیقی");
}

function duck(on) {
  if (!music || !musicWanted) return;
  fadeMusic(on ? MUSIC_DUCK : MUSIC_VOL, on ? 320 : 520);
}

/* ---------- روایت صورت پرسش ---------- */
function initClips() {
  CLIPS.forEach(id => {
    if (clipAudio[id]) return;
    const a = new Audio();
    a.preload = "none";
    clipAudio[id] = a;
  });
}

// فقط پس از زدن «بزن بریم!» فایل‌ها دانلود می‌شوند
function attachClipSources() {
  CLIPS.forEach(id => {
    const a = clipAudio[id];
    if (!a || a.getAttribute("src")) return;
    a.preload = "auto";
    a.src = "audio/" + id + ".mp3";
  });
  initMusic();
  if (music && !music.getAttribute("src")) {
    music.src = "audio/background-music.mp3";
    music.preload = "auto";
  }
}

function playClip(id) {
  const a = clipAudio[id];
  if (!a || !a.getAttribute("src")) return;
  try {
    if (currentClip && currentClip !== a) { currentClip.pause(); }
    if (currentClipId === id && !a.paused) return; // دوباره پخش نشود
    a.currentTime = 0;
    a.muted = !sfxOn;
    narrating = true;
    duck(true);
    $("btnSpeak").classList.add("is-playing");
    a.onended = () => { narrating = false; duck(false); $("btnSpeak").classList.remove("is-playing"); };
    a.onerror = () => { narrating = false; duck(false); $("btnSpeak").classList.remove("is-playing"); };
    const p = a.play();
    if (p && p.catch) p.catch(() => { narrating = false; duck(false); $("btnSpeak").classList.remove("is-playing"); });
    currentClip = a; currentClipId = id;
  } catch (e) { narrating = false; duck(false); }
}

function stopClip() {
  if (currentClip) { try { currentClip.pause(); } catch (e) { } }
  narrating = false;
  duck(false);
  $("btnSpeak").classList.remove("is-playing");
}

/* ---------- دکمه‌های صدا ---------- */
function paintTool(btn, on, label) {
  btn.setAttribute("aria-pressed", on);
  btn.querySelector("span").textContent = label + ": " + (on ? "روشن" : "خاموش");
}
$("btnSfx").addEventListener("click", () => {
  sfxOn = !sfxOn; store.set(STORE + "-sfx", sfxOn);
  paintTool($("btnSfx"), sfxOn, "صدا");
  if (sfxOn) sfx("ok"); else stopClip();
  if (currentClip) currentClip.muted = !sfxOn;
});
$("btnMusic").addEventListener("click", () => {
  musicWanted = !musicWanted;
  if (musicWanted) { startMusic(); } else { stopMusic(); }
});
document.addEventListener("visibilitychange", () => {
  if (!music) return;
  if (document.hidden) { try { music.pause(); } catch (e) { } }
  else if (musicWanted) {
    const p = music.play(); if (p && p.catch) p.catch(() => { });
    // اگر روایتی در حال پخش است، ولوم کم‌شده باقی می‌ماند
    if (narrating) return;
    fadeMusic(MUSIC_VOL, 600);
  }
});

/* ====================== بارگذاری دارایی‌ها ====================== */
function loadFont() {
  return new Promise(resolve => {
    if (!document.fonts || !document.fonts.load) return resolve(false);
    const t = setTimeout(() => resolve(false), 9000);
    document.fonts.load("20px MyKidFont").then(() => { clearTimeout(t); resolve(true); },
      () => { clearTimeout(t); resolve(false); });
  });
}

function loadAudioEl(a) {
  return new Promise(resolve => {
    let settled = false;
    const done = ok => { if (settled) return; settled = true; clearTimeout(guard); resolve(ok); };
    if (a.readyState >= 3) return done(true);
    a.addEventListener("canplaythrough", () => done(true), { once: true });
    a.addEventListener("loadeddata", () => setTimeout(() => done(true), 400), { once: true });
    a.addEventListener("error", () => done(false), { once: true });
    const guard = setTimeout(() => done(true), 15000);
    try { a.load(); } catch (e) { done(false); }
  });
}

function setProgress(ratio, label) {
  const pct = Math.max(0, Math.min(1, ratio));
  const val = Math.round(pct * 100);
  $("loadFill").style.width = val + "%";
  $("loadPct").textContent = fa(val) + "٪";
  $("loadBar").setAttribute("aria-valuenow", val);
  if (label) $("loadStatus").textContent = label;
}

function preloadAll() {
  const total = CLIPS.length + 2; // صداها + فونت + موسیقی
  let finished = 0;
  return new Promise(resolve => {
    const tick = label => {
      finished++;
      setProgress(finished / total, label);
      if (finished >= total) setTimeout(resolve, 480);
    };
    loadFont().then(() => tick("فونت کاربرگ آماده شد"));
    CLIPS.forEach((id, i) => {
      loadAudioEl(clipAudio[id]).then(ok => {
        tick(ok ? "صداهای پرسش‌ها (" + fa(i + 1) + " از " + fa(CLIPS.length) + ")" : "صدا " + fa(i + 1) + " آماده نشد");
      });
    });
    loadAudioEl(music).then(() => tick("موسیقی پس‌زمینه"));
  });
}

/* ============================== شروع ============================== */
$("nameForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("nameInput").value.replace(/\s+/g, " ").trim();
  if (name.length < 2) {
    $("nameInput").setAttribute("aria-invalid", "true");
    $("nameHint").textContent = "اول نامت را بنویس.";
    $("nameHint").classList.add("err");
    $("nameInput").focus();
    return;
  }

  // ۱) بلافاصله موسیقی را روشن می‌کنیم (در بستر همان لمس کاربر)
  initClips();
  attachClipSources();
  ctx();
  startMusic();

  // ۲) صفحهٔ بارگذاری نمایش داده می‌شود
  $("app").style.visibility = "hidden";
  show("screen-loading");
  setProgress(0.02, "آماده‌سازی فونت…");

  state = newState(name);
  store.del(STORE + "-done");
  save();

  const t0 = Date.now();
  preloadAll().then(() => {
    const wait = Math.max(0, 1400 - (Date.now() - t0));
    setTimeout(() => {
      $("app").style.visibility = "";
      render();
      show("screen-quiz");
      $("qText").focus({ preventScroll: true });
      startMusic(); // اگر مرورگر پخش اول را مسدود کرد، دوباره تلاش می‌شود
    }, wait);
  });
});

$("nameInput").addEventListener("input", () => {
  $("nameInput").removeAttribute("aria-invalid");
  $("nameHint").classList.remove("err");
  $("nameHint").textContent = "کارنامه به نام خودت ساخته می‌شود.";
});

/* ============================== پرسش‌ها ============================== */
const STAR_PATH = "M20 2l5.3 5.2h7.5v7.5L38 20l-5.2 5.3v7.5h-7.5L20 38l-5.3-5.2H7.2v-7.5L2 20l5.2-5.3V7.2h7.5Z";
const starSvg = (cls = "") => `<svg class="${cls}" viewBox="0 0 40 40" aria-hidden="true"><path d="${STAR_PATH}"/></svg>`;

function paintTrail() {
  $("trail").innerHTML = QUESTIONS.map((_, i) => {
    const a = state.answers[i];
    const cls = a === undefined ? (i === state.index ? "now" : "") : (a === 0 ? "ok" : "no");
    return `<li class="${cls}">${starSvg()}</li>`;
  }).join("");
  $("liveScore").textContent = fa(correctCount() * POINTS);
}

function render() {
  stopClip();
  const i = state.index, q = QUESTIONS[i];
  $("qCounter").textContent = `پرسش ${fa(i + 1)} از ${fa(QUESTIONS.length)}`;
  $("qTag").textContent = SKILLS[q.skill].name;
  $("qText").textContent = q.q;
  if (q.ayah) {
    const s = document.createElement("span"); s.className = "ayah"; s.textContent = q.ayah;
    $("qText").append(s);
  }
  $("options").replaceChildren(...state.orders[i].map((orig, pos) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "opt"; b.dataset.orig = orig;
    const k = document.createElement("span"); k.className = "opt-key"; k.textContent = LETTERS[pos];
    const t = document.createElement("span"); t.textContent = q.options[orig];
    b.append(k, t);
    b.addEventListener("click", () => answer(orig));
    return b;
  }));
  $("feedback").hidden = true;
  $("btnNext").hidden = true;
  paintTrail();
  if (state.answers[i] !== undefined) reveal(state.answers[i]);
  const card = $("qCard");
  card.style.animation = "none"; void card.offsetWidth; card.style.animation = "enter .45s both";

  // خواندن صورت پرسش
  setTimeout(() => playClip(q.audio), 340);
}

function answer(choice) {
  if (state.answers[state.index] !== undefined) return;
  state.answers[state.index] = choice;
  save();
  stopClip();
  sfx(choice === 0 ? "ok" : "no");
  reveal(choice);
  paintTrail();
  if (choice === 0) burst(45);
  setTimeout(() => playClip(choice === 0 ? "12-correct" : "13-wrong"), 380);
  $("btnNext").focus({ preventScroll: true });
  $("btnNext").scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
}

function reveal(choice) {
  stopClip();
  $("options").querySelectorAll(".opt").forEach(b => {
    const o = Number(b.dataset.orig);
    b.disabled = true;
    b.classList.add(o === 0 ? "correct" : o === choice ? "wrong" : "dim");
    if (o === 0 || o === choice) b.querySelector(".opt-key").textContent = o === 0 ? "✓" : "✕";
  });
  const good = choice === 0;
  $("feedback").hidden = false;
  $("feedback").className = "feedback " + (good ? "good" : "bad");
  const cheers = ["آفرین! درست گفتی.", "عالی بود!", "احسنت!", "چه خوب یاد گرفته‌ای!"];
  $("fbTitle").textContent = good ? cheers[state.index % cheers.length] : "اشکالی ندارد؛ با هم یاد می‌گیریم.";
  $("fbText").textContent = QUESTIONS[state.index].why;
  $("btnNext").textContent = state.index === QUESTIONS.length - 1 ? "دیدن کارنامه" : "پرسش بعدی";
  $("btnNext").hidden = false;
}

$("btnNext").addEventListener("click", () => {
  if (state.answers[state.index] === undefined) return;
  if (state.index < QUESTIONS.length - 1) {
    state.index++; save(); render(); window.scrollTo(0, 0);
    $("qText").focus({ preventScroll: true });
  } else finish();
});

$("btnSpeak").addEventListener("click", () => {
  const q = QUESTIONS[state.index];
  stopClip();
  setTimeout(() => playClip(q.audio), 60);
});

document.addEventListener("keydown", e => {
  if (!$("screen-quiz").classList.contains("is-active") || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
  const d = "1234".indexOf(e.key) >= 0 ? "1234".indexOf(e.key) : "۱۲۳۴".indexOf(e.key);
  if (d >= 0) $("options").children[d]?.click();
});

/* ============================== کارنامه ============================== */
function finish() {
  stopClip();
  if (!state.date) state.date = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric", month: "long", day: "numeric" }).format(new Date());
  const correct = correctCount(), score = correct * POINTS, pct = Math.round(correct / QUESTIONS.length * 100);
  const level = pct >= 90 ? [3, "خیلی خوب", "درخشیدی! درس اصفهان را خیلی خوب یاد گرفته‌ای. این دانسته‌ها را برای خانواده تعریف کن."]
    : pct >= 70 ? [2, "خوب", "آفرین! بیشتر درس را خوب یاد گرفته‌ای. با یک مرور کوتاه عالی می‌شوی."]
      : pct >= 50 ? [1, "قابل قبول", "تلاش خوبی کردی. بخش‌های آثار تاریخی را مرور کن و یک بار دیگر امتحان کن."]
        : [0, "نیاز به تلاش بیشتر", "ناامید نشو! درس را دوباره بخوان و باز هم امتحان کن؛ حتماً بهتر می‌شوی."];

  $("resName").textContent = state.name;
  $("resLevel").textContent = level[1];
  $("resDesc").textContent = level[2];
  $("printDate").textContent = state.date;
  $("statScore").textContent = fa(score);
  $("statCorrect").textContent = `${fa(correct)} از ${fa(QUESTIONS.length)}`;
  $("statPct").textContent = fa(pct) + "٪";
  $("stars").innerHTML = [0, 1, 2].map(i => starSvg(i < level[0] ? "on" : "")).join("");
  $("stars").setAttribute("aria-label", `${fa(level[0])} ستاره از ۳`);

  $("skills").innerHTML = SKILLS.map((s, k) => {
    const ids = QUESTIONS.map((q, i) => q.skill === k ? i : -1).filter(i => i >= 0);
    const ok = ids.filter(i => state.answers[i] === 0).length, r = ok / ids.length;
    const word = r === 1 ? "خیلی خوب" : r >= .65 ? "خوب" : r >= .5 ? "قابل قبول" : "نیاز به تلاش بیشتر";
    return `<div class="skill"><div class="skill-top"><span>${s.name}</span><em>${word} (${fa(ok)} از ${fa(ids.length)})</em></div>
      <div class="bar"><i style="width:${r * 100}%"></i></div><p>${r === 1 ? "این مهارت را کامل یاد گرفته‌ای." : s.tip}</p></div>`;
  }).join("");

  $("reviewList").replaceChildren(...QUESTIONS.map((q, i) => {
    const li = document.createElement("li");
    const add = (tag, text, cls) => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; li.append(e); };
    add("b", `${fa(i + 1)}. ${q.q}`);
    const good = state.answers[i] === 0;
    add("div", (good ? "✓ " : "✕ ") + "پاسخ من: " + q.options[state.answers[i]], good ? "ok-t" : "no-t");
    if (!good) add("div", "پاسخ درست: " + q.options[0]);
    return li;
  }));
  $("reviewBox").open = false;

  save();
  store.set(STORE + "-done", true);
  show("screen-result");
  $("resName").focus({ preventScroll: true });
  if (level[0] >= 2) { sfx("win"); burst(160); }
  setTimeout(() => playClip("11-finish"), 700);
}

// پیش از چاپ، بخش مرور پاسخ‌ها باید باز باشد (محتوای details بسته رندر نمی‌شود)
function openReview() { $("reviewBox").open = true; }
let wasOpen = false;
addEventListener("beforeprint", () => { wasOpen = $("reviewBox").open; openReview(); });
addEventListener("afterprint", () => { $("reviewBox").open = wasOpen; });
$("btnPrint").addEventListener("click", () => {
  openReview();
  window.print();
});

$("btnAgain").addEventListener("click", () => {
  const name = state.name;
  store.del(STORE); store.del(STORE + "-done");
  state = null;
  $("nameInput").value = name;
  $("btnResume").hidden = true;
  show("screen-welcome");
});

/* ============================== هنر و انیمیشن ============================== */
(() => {
  const c = $("shapes"), g = c.getContext("2d");
  let W = 0, H = 0, items = [], raf = 0, last = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const colors = ["255,255,255", "52,211,196", "240,192,74", "160,190,255"];
  function poly(n, r, rot) {
    g.beginPath();
    for (let i = 0; i < n; i++) { const a = rot + i * 2 * Math.PI / n; g[i ? "lineTo" : "moveTo"](r * Math.cos(a), r * Math.sin(a)); }
    g.closePath(); g.stroke();
  }
  function make() {
    const n = Math.round(Math.min(34, Math.max(14, W * H / 32000)));
    items = Array.from({ length: n }, (_, i) => ({
      x: rnd(0, W), y: rnd(0, H), r: rnd(10, 38), t: i % 4, col: colors[Math.floor(i / 2) % colors.length],
      a: rnd(0, 6.28), va: rnd(-.25, .25), vx: rnd(-7, 7), vy: rnd(-18, -6), o: rnd(.2, .5)
    }));
  }
  // شمسهٔ هشت‌پر — نقش کاشی‌کاری اصفهان
  function shamseh(x, y, r, rot) {
    g.save(); g.translate(x, y); g.strokeStyle = "rgba(255,255,255,.14)"; g.lineWidth = 1.5;
    for (let k = 0; k < 4; k++) { const s = r * (1 - k * .2), d = rot * (k % 2 ? -1 : 1); poly(8, s, d); poly(8, s, d + Math.PI / 8); }
    g.restore();
  }
  function draw(dt, time) {
    g.clearRect(0, 0, W, H);
    const big = Math.min(260, Math.max(130, W * .22));
    shamseh(0, H * .22, big, time * .05);
    shamseh(W, H * .82, big * 1.2, -time * .04);
    for (const p of items) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt;
      if (p.y < -50) { p.y = H + 50; p.x = rnd(0, W); }
      if (p.x < -50) p.x = W + 50; else if (p.x > W + 50) p.x = -50;
      g.save(); g.translate(p.x, p.y); g.strokeStyle = `rgba(${p.col},${p.o})`; g.lineWidth = 2; g.lineJoin = "round";
      if (p.t === 0) { poly(4, p.r, p.a); poly(4, p.r, p.a + Math.PI / 4); }
      else if (p.t === 1) { poly(6, p.r, p.a); poly(6, p.r * .5, -p.a); }
      else if (p.t === 2) poly(3, p.r, p.a);
      else poly(8, p.r * .75, p.a);
      g.restore();
    }
  }
  function loop(ts) {
    const dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    draw(dt, ts / 1000);
    raf = requestAnimationFrame(loop);
  }
  function size() {
    const d = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight;
    const rebuild = Math.abs(w - W) > 40 || !items.length;
    W = w; H = h; c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
    if (rebuild) make();
    if (reduceMotion) draw(0, 0);
  }
  addEventListener("resize", size); size();
  if (!reduceMotion) {
    raf = requestAnimationFrame(loop);
    document.addEventListener("visibilitychange", () => {
      cancelAnimationFrame(raf); last = 0;
      if (!document.hidden) raf = requestAnimationFrame(loop);
    });
  }
})();

let bits = [], confettiRaf = 0;
function burst(n) {
  if (reduceMotion) return;
  const c = $("confetti"), W = innerWidth, H = innerHeight;
  c.width = W; c.height = H;
  const cols = ["#f0c04a", "#34d3c4", "#2f7ad6", "#ff8f6b", "#ffffff"];
  for (let i = 0; i < n; i++) bits.push({
    x: W / 2 + (Math.random() - .5) * W * .5, y: H * .42, vx: (Math.random() - .5) * 11, vy: -Math.random() * 13 - 4,
    s: 6 + Math.random() * 7, a: Math.random() * 6, col: cols[i % cols.length], life: 90 + Math.random() * 40
  });
  if (confettiRaf) return;
  const g = c.getContext("2d");
  (function tick() {
    g.clearRect(0, 0, c.width, c.height);
    bits = bits.filter(b => --b.life > 0 && b.y < c.height + 20);
    for (const b of bits) {
      b.vy += .38; b.vx *= .98; b.x += b.vx; b.y += b.vy; b.a += .18;
      g.save(); g.translate(b.x, b.y); g.rotate(b.a); g.globalAlpha = Math.min(1, b.life / 25);
      g.fillStyle = b.col; g.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2); g.restore();
    }
    confettiRaf = bits.length ? requestAnimationFrame(tick) : 0;
    if (!bits.length) g.clearRect(0, 0, c.width, c.height);
  })();
}

/* ============================== آماده‌سازی ============================== */
initClips();
paintTool($("btnSfx"), sfxOn, "صدا");
paintTool($("btnMusic"), true, "موسیقی");

// قفل صدای موبایل با اولین لمس
(() => {
  const unlock = () => {
    ctx();
    if (musicWanted && music) { const p = music.play(); if (p && p.catch) p.catch(() => { }); }
    document.removeEventListener("touchstart", unlock);
    document.removeEventListener("mousedown", unlock);
  };
  document.addEventListener("touchstart", unlock, { passive: true });
  document.addEventListener("mousedown", unlock);
})();

const saved = store.get(STORE);
if (isValid(saved)) {
  const done = store.get(STORE + "-done") === true && saved.answers.length === QUESTIONS.length;
  $("nameInput").value = saved.name;
  $("btnResume").hidden = false;
  $("btnResume").textContent = done ? "دیدن کارنامهٔ قبلی" : `ادامه از پرسش ${fa(saved.index + 1)}`;
  $("btnResume").addEventListener("click", () => {
    state = saved;
    attachClipSources();
    startMusic();
    if (done) finish(); else { render(); show("screen-quiz"); }
  });
}
