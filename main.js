import { BANK, CATS, LEVELS, TRIGGERS, CANON_COURSES, BUZZER_CLUES } from './questions.js';

const BANK_RANGES = [[0, 257], [258, 521], [522, 785], [786, 1049], [1050, 1313], [1314, 1576]];

const app = document.getElementById('app');
const todayKey = () => { const now = new Date(); return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`; };
const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
let store = {};
try { store = JSON.parse(localStorage.getItem('tt-save') || '{}'); } catch { store = {}; }
store.stats = CATS.map((_, i) => store.stats?.[i] || { r: 0, n: 0 });
store.misses = Array.isArray(store.misses) ? store.misses : [];
store.customMisses = Array.isArray(store.customMisses) ? store.customMisses : [];
store.reviewMeta = store.reviewMeta || {};
store.courseCompleted = store.courseCompleted || [];
store.canonMastery = store.canonMastery || {};
store.canonStudied = store.canonStudied || {};
store.canonCurrent = store.canonCurrent || {};
store.level = Number.isInteger(store.level) ? store.level : 2;
store.banks = Array.isArray(store.banks) ? [...new Set(store.banks.filter((i) => Number.isInteger(i) && i >= 0 && i < BANK_RANGES.length))] : [0];
store.name = store.name || 'You';
const clampAudio = (value, fallback) => {
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(0, Math.min(1, number)) : fallback;
};
store.musicEnabled = store.musicEnabled !== false;
store.musicVolume = clampAudio(store.musicVolume, 0.18);
store.fxEnabled = store.fxEnabled !== false;
store.fxVolume = clampAudio(store.fxVolume, 0.32);
store.best = store.best || 0;
store.buzzerStats = store.buzzerStats || { lastMs: null, bestMs: null, correct: 0, total: 0 };
store.buzzerStats.buzzTotalMs = Number(store.buzzerStats.buzzTotalMs) || (store.buzzerStats.lastMs ?? 0);
store.buzzerStats.buzzCount = Number(store.buzzerStats.buzzCount) || (store.buzzerStats.lastMs == null ? 0 : 1);
store.pavlovStats = store.pavlovStats || { bestStreak: 0, bestAverage: null };
store.streak = store.streak || { count: 0, lastDate: '' };

let timerId = 0;
const pendingTimeouts = new Set();
const sfx = { ok: new Audio('assets/audio/correct.mp3'), bad: new Audio('assets/audio/wrong.mp3') };
const MUSIC_TRACKS = {
  hub: 'assets/audio/bg-music.mp3',
  study: 'assets/audio/study-focus-loop.mp3',
  speed: 'assets/audio/quick-recall-loop.mp3',
  social: 'assets/audio/crew-play-loop.mp3',
};
const music = new Audio(MUSIC_TRACKS.hub);
let activeMusicMode = 'hub';
let audioUnlocked = false;
music.loop = true;

function applyAudioSettings() {
  music.volume = Math.max(0, Math.min(1, store.musicEnabled ? store.musicVolume : 0));
  sfx.ok.volume = Math.max(0, Math.min(1, store.fxEnabled ? store.fxVolume : 0));
  sfx.bad.volume = Math.max(0, Math.min(1, store.fxEnabled ? store.fxVolume * 0.25 : 0));
}

function setMusicMode(mode) {
  const track = MUSIC_TRACKS[mode] ? mode : 'hub';
  if (track === activeMusicMode) return;
  activeMusicMode = track;
  music.pause();
  music.src = MUSIC_TRACKS[track];
  music.load();
  if (store.musicEnabled && audioUnlocked && store.musicVolume > 0) music.play().catch(() => {});
}

function setMusicEnabled(enabled) {
  store.musicEnabled = Boolean(enabled);
  save();
  applyAudioSettings();
  if (!store.musicEnabled) {
    music.pause();
    music.currentTime = 0;
  } else if (audioUnlocked && store.musicVolume > 0) {
    music.play().catch(() => {});
  }
}

applyAudioSettings();
document.addEventListener('pointerdown', () => {
  audioUnlocked = true;
  if (store.musicEnabled && store.musicVolume > 0) music.play().catch(() => {});
}, { once: true });

let audioPausedForBackground = false;
let musicWasPlayingBeforeBackground = false;

function pauseAudioForBackground() {
  if (!audioPausedForBackground) {
    musicWasPlayingBeforeBackground = !music.paused;
    audioPausedForBackground = true;
  }
  music.pause();
  sfx.ok.pause();
  sfx.bad.pause();
}

function resumeAudioAfterForeground() {
  if (!audioPausedForBackground) return;
  audioPausedForBackground = false;
  const shouldResume = musicWasPlayingBeforeBackground;
  musicWasPlayingBeforeBackground = false;
  if (shouldResume && store.musicEnabled && audioUnlocked && store.musicVolume > 0) music.play().catch(() => {});
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) pauseAudioForBackground();
  else resumeAudioAfterForeground();
});
window.addEventListener('pagehide', pauseAudioForBackground);
window.addEventListener('pageshow', resumeAudioAfterForeground);
window.__ttPauseAudio = pauseAudioForBackground;
window.__ttResumeAudio = resumeAudioAfterForeground;

function save() {
  localStorage.setItem('tt-save', JSON.stringify(store));
}

function bankRows() {
  if (!store.banks.length) return BANK;
  return BANK.filter((q) => store.banks.some((bank) => q.id >= BANK_RANGES[bank][0] && q.id <= BANK_RANGES[bank][1]));
}

function bankPool(matches) {
  const rows = bankRows().filter(matches);
  return rows.length ? rows : BANK.filter(matches);
}

function play(name) {
  if (!store.fxEnabled || store.fxVolume <= 0 || !sfx[name]) return;
  sfx[name].currentTime = 0;
  sfx[name].play().catch(() => {});
}

function later(fn, ms) {
  const id = setTimeout(() => {
    pendingTimeouts.delete(id);
    fn();
  }, ms);
  pendingTimeouts.add(id);
  return id;
}

function clearLater(id) {
  clearTimeout(id);
  pendingTimeouts.delete(id);
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function icon(name, size = 22) {
  const paths = {
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    drills: '<path d="M13 2 5 13h6l-1 9 9-12h-6z"/>',
    match: '<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z"/>',
    group: '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M4 5.5v14A2.5 2.5 0 0 1 6.5 17H20"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6M12 2v3"/>',
    chart: '<path d="M4 20V11m6 9V4m6 16v-7m6 7H2"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
    history: '<path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-7h6v7"/>',
    flask: '<path d="M9 3h6M10 3v6l-5.5 9.2A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.8L14 9V3M8 15h8"/>',
    literature: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 22zM20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5A2.5 2.5 0 0 1 20 22z"/>',
    arts: '<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
    sports: '<path d="M7 4h10v5a5 5 0 0 1-10 0zM12 14v6m-4 1h8M7 6H4v2a4 4 0 0 0 4 4m9-6h3v2a4 4 0 0 1-4 4"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    alert: '<path d="M10.3 3.9 2.8 17a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4m0 4h.01"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.book}</svg>`;
}

function navHTML(active) {
  const items = [
    ['home', 'Home', 'home'], ['canon', 'Canon', 'book'], ['drills', 'Drills', 'drills'], ['play', 'Play', 'group'], ['profile', 'Profile', 'profile'],
  ];
  return `<nav class="bottom-nav" aria-label="Main navigation">${items.map(([key, label, glyph]) => `<button class="nav-item ${active === key ? 'active' : ''}" data-go="${key}" aria-label="${label}">${icon(glyph, 22)}<span>${label}</span>${active === key ? '<i></i>' : ''}</button>`).join('')}</nav>`;
}

function show(content, active = 'home', musicMode = null) {
  if (musicMode) setMusicMode(musicMode);
  if (timerId) clearInterval(timerId);
  timerId = 0;
  pendingTimeouts.forEach((id) => clearTimeout(id));
  pendingTimeouts.clear();
  app.innerHTML = `<main class="view">${content}</main>${navHTML(active)}`;
  app.scrollTop = 0;
}

function screenHeader(title, subtitle = '', back = 'home', arg = '') {
  return `<header class="screen-header"><button class="back-button" data-go="${back}" data-arg="${escapeHTML(arg)}" aria-label="Back">‹</button><div class="screen-title-wrap"><h1>${title}</h1>${subtitle ? `<p>${subtitle}</p>` : ''}</div></header>`;
}

function bind(map = {}) {
  app.querySelectorAll('[data-go]').forEach((el) => {
    el.onclick = () => {
      const handler = map[el.dataset.go] || routes[el.dataset.go];
      if (handler) handler(el.dataset.arg);
    };
  });
}

function dayEnd() {
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  return end.getTime();
}

function markDaily(step) {
  if (store.daily?.date !== todayKey()) store.daily = { date: todayKey(), steps: { canon: false, misses: false, pavlov: false } };
  if (!store.daily.steps[step]) {
    store.daily.steps[step] = true;
    const today = todayKey();
    if (store.streak.lastDate !== today) {
      const yesterdayDate = new Date(); yesterdayDate.setDate(yesterdayDate.getDate() - 1);
      const yesterday = `${yesterdayDate.getFullYear()}-${String(yesterdayDate.getMonth() + 1).padStart(2, '0')}-${String(yesterdayDate.getDate()).padStart(2, '0')}`;
      store.streak.count = store.streak.lastDate === yesterday ? store.streak.count + 1 : 1;
      store.streak.lastDate = today;
    }
  }
  save();
}

function dailyState() {
  if (store.daily?.date !== todayKey()) store.daily = { date: todayKey(), steps: { canon: false, misses: false, pavlov: false } };
  if (store.reviewSession?.date !== todayKey()) store.reviewSession = { date: todayKey(), reviewed: [] };
  return store.daily;
}

function customMissKey(q) {
  return q.missId || `${q.source || 'practice'}:${q.q}`;
}

function record(q, correct, source = 'Practice') {
  if (q.c !== undefined && store.stats[q.c]) {
    store.stats[q.c].n++;
    if (correct) store.stats[q.c].r++;
  }
  if (Number.isInteger(q.id) && !store.courseCompleted.includes(q.id)) store.courseCompleted.push(q.id);
  if (!correct) {
    const now = Date.now();
    if (Number.isInteger(q.id)) {
      if (!store.misses.includes(q.id)) store.misses.push(q.id);
      const key = `bank:${q.id}`;
      const previous = store.reviewMeta[key] || { createdAt: now, interval: 0, repeats: 0 };
      store.reviewMeta[key] = { ...previous, source, nextAt: now, kind: q.f === 'P' ? 'Pavlov trigger' : 'Knowledge check' };
    } else {
      const missId = customMissKey(q);
      if (!store.customMisses.some((item) => item.missId === missId)) {
        store.customMisses.push({ missId, q: q.q, a: q.a, c: q.c, l: q.l, f: q.f, source });
      }
      const key = `custom:${missId}`;
      const previous = store.reviewMeta[key] || { createdAt: now, interval: 0, repeats: 0 };
      store.reviewMeta[key] = { ...previous, source, nextAt: now, kind: q.f === 'P' ? 'Pavlov trigger' : 'Knowledge check' };
    }
  }
  save();
}

function allMisses() {
  const now = Date.now();
  const bankMisses = store.misses.map((id) => {
    const q = BANK[id];
    if (!q) return null;
    const meta = store.reviewMeta[`bank:${id}`] || {};
    return { ...q, key: `bank:${id}`, source: meta.source || 'Practice', kind: meta.kind || (q.f === 'P' ? 'Pavlov trigger' : 'Knowledge check'), createdAt: meta.createdAt || now, nextAt: meta.nextAt ?? 0, custom: false };
  }).filter(Boolean);
  const customMisses = store.customMisses.map((q) => {
    const key = `custom:${q.missId}`;
    const meta = store.reviewMeta[key] || {};
    return { ...q, key, source: meta.source || q.source || 'Practice', kind: meta.kind || (q.f === 'P' ? 'Pavlov trigger' : 'Knowledge check'), createdAt: meta.createdAt || now, nextAt: meta.nextAt ?? 0, custom: true };
  });
  return [...bankMisses, ...customMisses].sort((a, b) => a.nextAt - b.nextAt);
}

function saveReviewRating(item, rating) {
  const intervals = { again: 10 * 60 * 1000, good: 24 * 60 * 60 * 1000, easy: 3 * 24 * 60 * 60 * 1000 };
  const meta = store.reviewMeta[item.key] || { createdAt: Date.now(), repeats: 0 };
  store.reviewMeta[item.key] = { ...meta, interval: intervals[rating], nextAt: Date.now() + intervals[rating], repeats: (meta.repeats || 0) + 1, lastRating: rating };
  const session = dailyState();
  if (!session.steps.misses) markDaily('misses');
  if (!store.reviewSession.reviewed.includes(item.key)) store.reviewSession.reviewed.push(item.key);
  save();
}

function resultScreen(title, body, again, active = 'drills') {
  const musicMode = active === 'canon' ? 'study' : active === 'play' ? 'social' : 'speed';
  show(`${screenHeader(title, 'Session complete')}<section class="result-card"><div class="result-mark">${icon('check', 28)}</div>${body}</section>
    <button class="button button-navy full-button" data-go="again">Run it again</button><button class="button button-quiet full-button" data-go="home">Back to training</button>`, active, musicMode);
  bind({ again });
}

function questionMarkup(q, options, time, untimed = false) {
  const tag = q.c !== undefined ? CATS[q.c] : 'Recall practice';
  return `<div class="question-context">${escapeHTML(tag)}${q.l !== undefined ? ` <span>· ${LEVELS[q.l]}</span>` : ''}</div>
    <section class="question-card"><div class="question-text">${escapeHTML(q.q)}</div>${untimed ? '<div class="timer-track untimed"><span>No clock — take as long as you need</span></div>' : `<div class="timer-track"><i id="questionTimer"></i><span id="questionTime">${time.toFixed(1)}s</span></div>`}</section>
    <div class="answer-grid">${options.map((option) => `<button class="answer-option" data-answer="${escapeHTML(option)}">${escapeHTML(option)}</button>`).join('')}</div>`;
}

function ask(q, { title, time = 15, extra = '', description = '', done, source = title || 'Practice', active = 'drills', musicMode = 'speed', untimed = false }) {
  const options = shuffle([q.a, ...(q.w || [])]).slice(0, 4);
  show(`${screenHeader(title || 'Practice', description || extra, 'home')}${description && extra ? `<div class="question-context session-context">${escapeHTML(extra)}</div>` : ''}${questionMarkup(q, options, time, untimed)}`, active, musicMode);
  bind({});
  const start = performance.now();
  let finished = false;
  const finish = (choice) => {
    if (finished) return;
    finished = true;
    if (timerId) clearInterval(timerId);
    timerId = 0;
    const correct = choice === q.a;
    record(q, correct, source);
    play(correct ? 'ok' : 'bad');
    app.querySelectorAll('[data-answer]').forEach((button) => {
      button.disabled = true;
      if (button.dataset.answer === q.a) button.classList.add('correct-answer');
      else if (button.dataset.answer === choice) button.classList.add('wrong-answer');
    });
    later(() => done(correct, (performance.now() - start) / 1000), correct ? 550 : 950);
  };
  app.querySelectorAll('[data-answer]').forEach((button) => (button.onclick = () => finish(button.dataset.answer)));
  if (untimed) return;
  timerId = setInterval(() => {
    const left = Math.max(0, 1 - (performance.now() - start) / 1000 / time);
    const fill = document.getElementById('questionTimer');
    const label = document.getElementById('questionTime');
    if (fill) fill.style.width = `${left * 100}%`;
    if (label) label.textContent = `${(left * time).toFixed(1)}s`;
    if (left <= 0) finish(null);
  }, 50);
}

function home() {
  const daily = dailyState();
  const steps = [
    { key: 'canon', title: 'The Canon', detail: 'Study one list, one card at a time', icon: 'book', go: 'todayCanon' },
    { key: 'misses', title: 'Miss Deck', detail: 'Review your missed questions · ~4 min', icon: 'drills', go: 'todayMisses' },
    { key: 'pavlov', title: 'Pavlov Sprint', detail: 'One hint, four seconds. No thinking.', icon: 'timer', go: 'todayPavlov' },
  ];
  const doneCount = steps.filter((step) => daily.steps[step.key]).length;
  const firstTodo = steps.find((step) => !daily.steps[step.key]);
  const totalAttempts = store.stats.reduce((sum, row) => sum + row.n, 0);
  const completionIds = new Set(store.courseCompleted);
  const categories = CATS.map((name, ci) => {
    const qs = BANK.filter((q) => q.c === ci);
    const completed = qs.filter((q) => completionIds.has(q.id)).length;
    const icons = ['globe', 'history', 'flask', 'literature', 'arts', 'sports', 'match'];
    return `<button class="course-row" data-go="category" data-arg="${ci}"><span class="course-row-icon">${icon(icons[ci], 22)}</span><span class="course-row-main"><b>${name}</b><span class="course-progress"><i style="width:${qs.length ? completed / qs.length * 100 : 0}%"></i></span></span><span class="course-fraction">${completed}/${qs.length} Qs</span></button>`;
  }).join('');
  const bankChips = BANK_RANGES.map(([start, end], i) => {
    const total = end - start + 1;
    let done = 0;
    for (let id = start; id <= end; id++) if (completionIds.has(id)) done++;
    return `<button class="level-chip-option bank-chip ${store.banks.includes(i) ? 'selected' : ''}" data-bank="${i}">Bank ${i + 1} <small>${Math.round(done / total * 100)}%</small></button>`;
  }).join('');
  show(`<header class="home-top"><div class="brand-title">Trivia <span>Trainer</span></div>
      <div class="home-tools"><div class="streak-chip"><span class="flame">♨</span>${store.streak.count ? `${store.streak.count}-day streak` : 'Start a streak'}</div>
      <label class="level-chip"><span>Level:</span><select id="levelSelect" aria-label="Difficulty">${LEVELS.map((level, i) => `<option value="${i}" ${store.level === i ? 'selected' : ''}>${level}</option>`).join('')}</select><span>▾</span></label></div>
      <p class="home-tagline">Train like the <b>best players</b> train.</p>
      <div class="bank-picker"><div class="level-chips bank-chips"><button class="level-chip-option ${store.banks.length === BANK_RANGES.length ? 'selected' : ''}" id="bankAll">All</button>${bankChips}</div><p class="bank-note">Pick a bank and master it — or add banks together.</p></div>
    </header>
    <section class="today-card"><div class="today-head"><span>TODAY’S TRAINING</span><b>${doneCount} of 3 done</b></div>
      ${steps.map((step, i) => {
        const done = daily.steps[step.key];
        const isNext = !done && firstTodo?.key === step.key;
        return `<button class="today-row ${done ? 'is-done' : ''} ${isNext ? 'is-next' : ''}" data-go="${step.go}"><span class="step-number">${i + 1}</span><span class="step-check">${done ? icon('check', 17) : ''}</span><span class="today-label"><b>${step.title}</b><small>${step.detail}</small></span>${step.key === 'misses' ? '<span class="start-link">Start ›</span>' : isNext ? '<span class="next-pill">NEXT</span>' : ''}<span class="today-chevron">›</span></button>`;
      }).join('')}
      ${doneCount === 3 ? '<div class="loop-complete">Today’s loop is complete. Nice work.</div>' : ''}
    </section>
    <section class="home-tools-section"><div class="section-label-row"><h2>YOUR TOOLS</h2></div><div class="tool-list">
      <button class="tool-row" data-go="misses"><span class="tool-icon">${icon('drills', 20)}</span><span><b>Miss Deck</b><small>Every question you miss becomes a flashcard until you own it.</small></span>${icon('arrow', 17)}</button>
      <button class="tool-row" data-go="buzzer"><span class="tool-icon">${icon('timer', 20)}</span><span><b>Buzzer Trainer</b><small>Buzz as soon as you know it — a wrong buzz loses the clue.</small></span>${icon('arrow', 17)}</button>
      <button class="tool-row" data-go="accuracy"><span class="tool-icon">${icon('chart', 20)}</span><span><b>Accuracy</b><small>See which subjects cost you the most points.</small></span>${icon('arrow', 17)}</button>
    </div></section>
    <section class="courses-section"><div class="section-label-row"><h2>SOLO QUIZ — BY CATEGORY</h2><button data-go="allCourses">All ›</button></div><div class="course-list">${categories}</div></section>
    <div class="home-summary">${totalAttempts ? `${totalAttempts} answers practiced` : 'Start small. Keep showing up.'}</div>
    <div class="ads-note">A note on ads: Trivia Trainer is free right now, with no ads. Down the road I'll add light ads to help keep the lights on — and there will always be a one-time $2.99 remove-ads option. No subscriptions, ever.</div>
    <div class="ads-note">Get the app: Trivia Trainer is free on <a href="https://play.google.com/store/apps/details?id=com.nelsonapp.triviatrainer" target="_blank" rel="noopener">Google Play for Android</a>. On an iPhone? There's no App Store version — this web version is the iPhone version. Tap Share, then “Add to Home Screen,” and it works like an app.</div>`, 'home', 'hub');
  bind({
    todayCanon: () => studySession('presidents', 20, 10, true),
    todayMisses: () => misses(),
    todayPavlov: () => pavlov(),
    category,
  });
  const picker = document.getElementById('levelSelect');
  if (picker) picker.onchange = () => { store.level = Number(picker.value); save(); };
  app.querySelectorAll('[data-bank]').forEach((chip) => (chip.onclick = () => {
    const bank = Number(chip.dataset.bank);
    store.banks = store.banks.includes(bank) ? store.banks.filter((i) => i !== bank) : [...store.banks, bank].sort((a, b) => a - b);
    save();
    home();
  }));
  const allChip = document.getElementById('bankAll');
  if (allChip) allChip.onclick = () => { store.banks = BANK_RANGES.map((_, i) => i); save(); home(); };
}

function allCourses() {
  const completionIds = new Set(store.courseCompleted);
  const rows = CATS.map((name, ci) => {
    const questions = BANK.filter((q) => q.c === ci);
    const completed = questions.filter((q) => completionIds.has(q.id)).length;
    const glyph = ['globe', 'history', 'flask', 'literature', 'arts', 'sports', 'match'][ci];
    return `<button class="course-row" data-go="category" data-arg="${ci}"><span class="course-row-icon">${icon(glyph, 22)}</span><span class="course-row-main"><b>${name}</b><span class="course-progress"><i style="width:${questions.length ? completed / questions.length * 100 : 0}%"></i></span></span><span class="course-fraction">${completed}/${questions.length} Qs</span></button>`;
  }).join('');
  show(`${screenHeader('Category courses', 'Completion tracks answered questions.')}
    <div class="course-list all-course-list">${rows}</div>`, 'drills', 'hub');
  bind({ category });
}

function category(arg) {
  const ci = Number(arg);
  if (!Number.isInteger(ci) || ci < 0 || ci >= CATS.length) return drills();
  const qs = BANK.filter((q) => q.c === ci);
  const levels = LEVELS.map((level, li) => `<button class="level-row" data-go="solo" data-arg="${ci},${li}"><span class="level-index">0${li + 1}</span><span><b>${level}</b><small>${(li + 1) * 200} practice points per correct answer</small></span>${icon('arrow', 19)}</button>`).join('');
  const completed = qs.filter((q) => store.courseCompleted.includes(q.id)).length;
  show(`${screenHeader(CATS[ci], 'Category course')}
    <section class="category-intro"><div class="category-symbol">${icon(['globe', 'history', 'flask', 'literature', 'arts', 'sports', 'match'][ci], 29)}</div><div><b>${completed}/${qs.length} completed</b><span>Course progress · completion only</span></div><div class="mini-progress"><i style="width:${qs.length ? completed / qs.length * 100 : 0}%"></i></div></section>
    <div class="content-eyebrow">CHOOSE A LEVEL</div><div class="level-list">${levels}</div>
    <button class="button button-navy full-button" data-go="solo" data-arg="${ci},">Mixed-level practice</button>`, 'drills', 'hub');
  bind({});
}

function paceScreen(title, subtitle, start) {
  show(`${screenHeader(title, subtitle)}
    <p class="mode-description">Play it timed, or take it at your own pace — same questions either way.</p>
    <div class="drill-list pace-choice-list">
      <button class="drill-row" data-pace="timed"><span class="drill-icon">${icon('timer', 22)}</span><span class="drill-copy"><span class="drill-row-top"><b>Timed</b><small>15 seconds a question</small></span><span class="drill-description">The clock counts down. Run out of time and the question counts as a miss.</span></span>${icon('arrow', 18)}</button>
      <button class="drill-row" data-pace="own"><span class="drill-icon">${icon('book', 22)}</span><span class="drill-copy"><span class="drill-row-top"><b>At your own pace</b><small>No clock</small></span><span class="drill-description">No timer at all. Think it through and answer when you're ready.</span></span>${icon('arrow', 18)}</button>
    </div>`, 'drills');
  bind({});
  app.querySelectorAll('[data-pace]').forEach((button) => (button.onclick = () => start(button.dataset.pace === 'own')));
}

function solo(arg = '') {
  paceScreen('Solo Quiz', 'Questions by category, at your speed.', (untimed) => runSolo(arg, untimed));
}

function runSolo(arg = '', untimed = false) {
  const parts = String(arg).split(',');
  const c = parts[0] === '' ? NaN : Number(parts[0]);
  const l = parts[1] === undefined ? Number(store.level) : parts[1] === '' ? NaN : Number(parts[1]);
  const pool = bankPool((q) => (Number.isNaN(c) || q.c === c) && (Number.isNaN(l) || q.l === l));
  const questions = shuffle(pool).slice(0, 5);
  let index = 0, score = 0, streak = 0, bestStreak = 0;
  const next = () => {
    if (index >= questions.length) {
      store.best = Math.max(store.best, score);
      save();
      return resultScreen('Solo Quiz', `<div class="result-number">${score}</div><p>points earned · best streak ${bestStreak}</p><small>Personal best ${store.best}</small>`, () => runSolo(arg, untimed), 'drills');
    }
    const q = questions[index++];
    ask(q, { title: 'Solo Quiz', time: 15, untimed, extra: `${index} of ${questions.length} · ${score} points · streak ${streak}`, description: 'Questions by category, at your speed.', source: 'Solo Quiz', active: 'drills', done: (correct) => {
      if (correct) { streak++; bestStreak = Math.max(bestStreak, streak); score += (q.l + 1) * 200 * (streak >= 3 ? 2 : 1); }
      else streak = 0;
      next();
    } });
  };
  next();
}

function mixedRun() {
  paceScreen('Mixed Run', 'Questions from every category, shuffled.', (untimed) => runMixed(untimed));
}

function runMixed(untimed = false) {
  const questions = shuffle(CATS.flatMap((_, ci) => shuffle(bankPool((q) => q.c === ci)).slice(0, 2)));
  const runStats = CATS.map(() => ({ r: 0, n: 0 }));
  let index = 0, score = 0, streak = 0, bestStreak = 0;
  const next = () => {
    if (index >= questions.length) {
      const rowFor = (ci) => `<div><span>${escapeHTML(CATS[ci])}</span><b>${runStats[ci].r} of ${runStats[ci].n} right</b></div>`;
      const weak = CATS.map((_, ci) => ci).filter((ci) => runStats[ci].n && runStats[ci].r / runStats[ci].n < 0.7);
      const strong = CATS.map((_, ci) => ci).filter((ci) => runStats[ci].n && runStats[ci].r / runStats[ci].n >= 0.7);
      const listBlock = (title, list, emptyText) => `<div class="scoreboard mixed-list ${title === 'Study up on' ? 'study-up' : 'you-know'}"><h3>${title}</h3>${list.length ? list.map(rowFor).join('') : `<div><span>${emptyText}</span><b></b></div>`}</div>`;
      return resultScreen('Mixed Run', `<div class="result-number">${score}</div><p>points earned · best streak ${bestStreak}</p>${listBlock('Study up on', weak, 'Nothing here — strong run.')}${listBlock('You know these', strong, 'Not yet — keep at it.')}<small>Misses from this run are saved in your Miss Deck.</small>`, () => runMixed(untimed), 'drills');
    }
    const q = questions[index++];
    ask(q, { title: 'Mixed Run', time: 15, untimed, extra: `${index} of ${questions.length} · ${score} points · streak ${streak}`, description: 'Questions from every category, shuffled.', source: 'Mixed Run', active: 'drills', done: (correct) => {
      runStats[q.c].n++;
      if (correct) { runStats[q.c].r++; streak++; bestStreak = Math.max(bestStreak, streak); score += (q.l + 1) * 200 * (streak >= 3 ? 2 : 1); }
      else streak = 0;
      next();
    } });
  };
  next();
}

function canonCourses() {
  const descriptions = {
    presidents: 'Names, order, and the moments that define each term.',
    capitals: 'Country to capital, one city at a time.',
    shakespeare: 'Characters, plays, and the details that stick.',
    elements: 'A chemistry list for building fast recall.',
    flags: 'Colors, crosses, and stars — name the country from its flag.',
    oscars: 'Every Best Picture winner, year by year.',
    novels: 'The classic books and who wrote them.',
    operas: 'The great operas and who composed them.',
    mythology: 'Gods and heroes from Greek and Norse stories.',
    religions: 'Founders, holy books, and holidays of the major religions.',
  };
  const courseIcons = { presidents: 'book', capitals: 'globe', shakespeare: 'literature', elements: 'flask', flags: 'globe', oscars: 'arts', novels: 'literature', operas: 'arts', mythology: 'history', religions: 'book' };
  const cards = CANON_COURSES.map((course) => {
    const mastered = new Set(store.canonMastery[course.id] || []);
    const progress = Math.round(mastered.size / course.entries.length * 100);
    const title = course.id === 'shakespeare' ? 'Shakespeare' : course.name;
    return `<button class="canon-course-card" data-go="canonDetail" data-arg="${course.id}"><span class="course-icon">${icon(courseIcons[course.id] || 'book', 23)}</span><span class="canon-course-copy"><b>${title}</b><small>${descriptions[course.id] || ''}</small><span class="small-progress"><i style="width:${progress}%"></i></span></span><span class="canon-course-count">${mastered.size}/${course.entries.length} mastered</span></button>`;
  }).join('');
  show(`${screenHeader('The Canon', 'The facts champions memorize cold: presidents, capitals, Shakespeare, element symbols, flags, and more.')}
    <div class="content-eyebrow canon-courses-label">COURSES</div>
    <div class="canon-course-list">${cards}</div>`, 'canon', 'study');
  bind({});
}

function canonDetail(id) {
  const course = CANON_COURSES.find((item) => item.id === id);
  if (!course) return canonCourses();
  const mastered = new Set(store.canonMastery[id] || []);
  const current = Math.min(course.entries.length - 1, Math.max(0, Number(store.canonCurrent[id] ?? course.entries.findIndex((entry) => !mastered.has(entry.id)) ?? 0)));
  const entry = course.entries[current];
  const progress = Math.round(mastered.size / course.entries.length * 100);
  const remaining = course.entries.length - mastered.size;
  const courseTitle = id === 'presidents' ? 'Two-thirds of the line is yours.' : course.name;
  const courseSubtitle = id === 'presidents' ? "most players stall around the forgettable middle. You won't." : course.subtitle;
  const line = course.entries.map((item, i) => {
    const status = mastered.has(item.id) ? `<span class="line-badge mastered">${icon('check', 14)}</span>` : i === current ? '<span class="line-badge studying">STUDYING</span>' : i === current + 1 ? '<span class="line-badge upcoming">UP NEXT</span>' : '';
    return `<div class="canon-line ${i === current ? 'current' : ''} ${i > current + 2 ? 'further' : ''}"><span class="line-number">${String(i + 1).padStart(2, '0')}</span><span class="line-name">${escapeHTML(item.answer)}</span><span class="line-date">${escapeHTML(item.date)}</span>${status}</div>`;
  }).join('');
  show(`${screenHeader(courseTitle, courseSubtitle, 'canon')}
    <section class="canon-overview"><div class="progress-ring" style="--progress:${progress}%"><div><b>${mastered.size}/${course.entries.length}</b><span>mastered</span></div></div><div class="canon-message"><h2>${remaining ? `${remaining} to learn.` : 'List mastered.'}</h2><p>${remaining ? 'Keep moving through the line. Short reviews add up.' : 'Every card in this course is locked in.'}</p></div></section>
    <section class="study-preview"><div class="study-kicker">NOW STUDYING · NO. ${String(current + 1).padStart(2, '0')}</div><h2>${escapeHTML(entry.answer)}</h2><div class="study-meta">${escapeHTML(entry.date)}${entry.meta ? ` · ${escapeHTML(entry.meta)}` : ''}</div><p>${escapeHTML(entry.detail)}</p></section>
    <div class="canon-actions"><button class="button button-primary" data-go="study" data-arg="${id},0,${course.entries.length}"><b>Study cards</b><small>${id === 'presidents' ? 'Flip all 47 in order' : `Flip all ${course.entries.length} in order`}</small></button><button class="button button-navy" data-go="mastery" data-arg="${id}"><b>Mastery drill</b><small>Quiz to mark mastered</small></button></div>
    <p class="quiet-note">Misses from the drill go to your Miss Deck.</p>
    <section class="line-section"><div class="line-heading"><h3>${id === 'presidents' ? `THE LINE, SO FAR — ${mastered.size} OF 47 MASTERED` : `${escapeHTML(course.name.toUpperCase())} — ${mastered.size} OF ${course.entries.length} MASTERED`} </h3><button data-go="allLine">All ${course.entries.length} ›</button></div><div class="canon-line-list">${line}</div></section>`, 'canon', 'study');
  bind({
    study: (arg) => { const [courseId, start, limit] = String(arg).split(','); studySession(courseId, Number(start), Number(limit)); },
    mastery: (arg) => masteryDrill(arg),
    allLine: () => document.querySelector('.canon-line-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
  });
}

function studySession(id, start = 0, limit = 10, isDaily = false) {
  const course = CANON_COURSES.find((item) => item.id === id);
  if (!course) return canonCourses();
  const entries = course.entries;
  const max = Math.max(1, Math.min(Number(limit) || 10, entries.length - Number(start)));
  let step = 0, revealed = false;
  const render = () => {
    if (step >= max) {
      if (isDaily) markDaily('canon');
      return resultScreen('Cards complete', `<div class="result-number">${max}</div><p>cards reviewed in ${course.name}</p><small>Your misses are saved in the Miss Deck.</small>`, () => canonDetail(id), 'canon');
    }
    const index = (Number(start) + step) % entries.length;
    const entry = entries[index];
    show(`${screenHeader('Study cards', `${course.name} · ${step + 1} of ${max}`, 'canonDetail', id)}
      <div class="study-session-progress"><span>Card ${step + 1} of ${max}</span><span>${Math.round(step / max * 100)}% through</span></div><div class="wide-progress"><i style="width:${step / max * 100}%"></i></div>
      <button class="flashcard ${revealed ? 'flipped' : ''}" id="flashcard"><span class="study-kicker">${revealed ? 'ANSWER' : 'PROMPT'}</span><b>${escapeHTML(revealed ? entry.answer : entry.front)}</b>${revealed ? `<small>${escapeHTML(entry.date)} · ${escapeHTML(entry.meta || course.name)}</small><p>${escapeHTML(entry.detail)}</p>` : `<small>Tap reveal when you have a recall.</small>`}</button>
      ${revealed ? `<div class="recall-actions"><button class="button button-again" data-go="studyAgain">Again<small>Add it to the Miss Deck</small></button><button class="button button-navy" data-go="studyGood">Got it<small>Next card</small></button></div>` : '<button class="button button-navy full-button" data-go="reveal">Reveal answer</button>'}
      <button class="text-button" data-go="canonDetail" data-arg="${id}">Return to course</button>`, 'canon', 'study');
    bind({
      reveal: () => { revealed = true; render(); },
      studyAgain: () => { const q = { q: entry.front, a: entry.answer, c: course.category, missId: `canon-study:${course.id}:${entry.id}`, source: `The Canon · ${course.name}` }; record(q, false, `The Canon · ${course.name}`); step++; revealed = false; render(); },
      studyGood: () => { const q = { q: entry.front, a: entry.answer, c: course.category, missId: `canon-study:${course.id}:${entry.id}`, source: `The Canon · ${course.name}` }; record(q, true, `The Canon · ${course.name}`); if (!store.canonStudied[id]) store.canonStudied[id] = []; if (!store.canonStudied[id].includes(entry.id)) store.canonStudied[id].push(entry.id); store.canonCurrent[id] = (index + 1) % entries.length; save(); step++; revealed = false; render(); },
    });
    const card = document.getElementById('flashcard');
    if (card && !revealed) card.onclick = () => { revealed = true; render(); };
  };
  render();
}

function masteryDrill(id) {
  const course = CANON_COURSES.find((item) => item.id === id);
  if (!course) return canonCourses();
  let mastered = new Set(store.canonMastery[id] || []);
  let pool = shuffle(course.entries.filter((entry) => !mastered.has(entry.id))).slice(0, 6);
  if (!pool.length) return resultScreen('Mastery drill', '<div class="result-number">✓</div><p>This course is mastered.</p>', () => canonDetail(id), 'canon');
  let index = 0, correctCount = 0;
  const next = () => {
    if (index >= pool.length) {
      store.canonMastery[id] = [...mastered]; save();
      return resultScreen('Mastery drill', `<div class="result-number">${correctCount}/${pool.length}</div><p>answers correct · ${mastered.size}/${course.entries.length} mastered</p>`, () => canonDetail(id), 'canon');
    }
    const entry = pool[index++];
    const answerChoices = [...new Set(course.entries.map((item) => item.answer).filter((answer) => answer !== entry.answer))];
    const q = { q: entry.front, a: entry.answer, w: shuffle(answerChoices).slice(0, 3), c: course.category, missId: `canon-drill:${course.id}:${entry.id}`, source: `The Canon · ${course.name}` };
    ask(q, { title: 'Mastery drill', time: 12, extra: `${course.name} · ${index} of ${pool.length}`, source: `The Canon · ${course.name}`, active: 'canon', musicMode: 'study', done: (ok) => {
      if (ok) { mastered.add(entry.id); store.canonMastery[id] = [...mastered]; store.canonCurrent[id] = course.entries.findIndex((item) => !mastered.has(item.id)); correctCount++; save(); }
      next();
    } });
  };
  next();
}

function misses(categoryIndex = null) {
  const allItems = allMisses();
  const items = categoryIndex === null ? allItems : allItems.filter((entry) => entry.c === categoryIndex);
  const now = Date.now();
  const todayDue = items.filter((item) => item.nextAt <= dayEnd()).length;
  const session = store.reviewSession;
  const dueNow = items.filter((item) => item.nextAt <= now && !session.reviewed.includes(item.key));
  const item = dueNow[0];
  if (!items.length) {
    show(`${screenHeader('Miss Deck', "Cards come back right before you'd forget them · ~4 min")}
      <p class="mode-description">Every question you miss becomes a flashcard until you own it.</p>
      <section class="miss-count-panel"><div class="due-count"><b>0</b><span>due today</span><i>·</i><b>0</b><span>in deck</span></div></section>
      <section class="empty-review"><div class="empty-icon">${icon('check', 28)}</div><h2>Clear for now.</h2><p>Keep practicing. Your review cards will collect here.</p><button class="button button-navy" data-go="drills">Choose a drill</button></section>`, 'drills', 'study');
    bind({});
    return;
  }
  if (!item) {
    const nextItem = items[0];
    const nextDate = nextItem.nextAt ? new Date(nextItem.nextAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : 'soon';
    const allDueReviewed = items.some((entry) => entry.nextAt <= now) && items.filter((entry) => entry.nextAt <= now).every((entry) => session.reviewed.includes(entry.key));
    show(`${screenHeader('Miss Deck', "Cards come back right before you'd forget them · ~4 min")}
      <p class="mode-description">Every question you miss becomes a flashcard until you own it.</p>
      <section class="miss-count-panel"><div class="due-count"><b>${todayDue}</b><span>due today</span><i>·</i><b>${items.length}</b><span>in deck</span></div><p>${allDueReviewed ? 'Today’s queue is clear.' : `Next review ${nextDate}.`}</p></section>
      <section class="empty-review"><div class="empty-icon">${icon('check', 28)}</div><h2>${allDueReviewed ? 'You’re done for now.' : 'Nothing due just yet.'}</h2><p>${allDueReviewed ? 'Good work. Your next review will be ready when it is due.' : `Your next card is scheduled for ${nextDate}.`}</p><button class="button button-quiet" data-go="resetReview">Review today’s cards again</button></section>`, 'drills', 'study');
    bind({ resetReview: () => { store.reviewSession.reviewed = []; save(); misses(); } });
    return;
  }
  const sourceDate = item.createdAt ? new Date(item.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : 'Today';
  const reviewedCount = session.reviewed.filter((key) => items.some((entry) => entry.key === key)).length;
  const cardNumber = reviewedCount + 1;
  show(`${screenHeader('Miss Deck', "Cards come back right before you'd forget them · ~4 min")}
    <p class="mode-description">Every question you miss becomes a flashcard until you own it.</p>
    <section class="miss-count-panel"><div class="due-count"><b>${todayDue}</b><span>due today</span><i>·</i><b>${items.length}</b><span>in deck</span></div></section>
    <div class="miss-progress-row"><b>Card ${cardNumber} of ${todayDue}</b><div class="review-dots">${Array.from({ length: todayDue }, (_, i) => `<i class="${i < cardNumber ? 'filled' : ''}"></i>`).join('')}</div><span>${reviewedCount} reviewed</span></div>
    <section class="miss-card"><div class="miss-card-meta">Missed in ${escapeHTML(item.source)} · ${sourceDate}</div><div class="miss-question">${escapeHTML(item.q)}</div><div class="miss-answer"><span>ANSWER</span><b>${escapeHTML(item.a)}</b></div></section>
    <div class="rating-title">How well did you know it?</div>
    <div class="rating-actions"><button class="rating-button again" data-rate="again"><b>Again</b><small>10 min</small></button><button class="rating-button good" data-rate="good"><b>Good</b><small>1 day</small></button><button class="rating-button easy" data-rate="easy"><b>Easy</b><small>3 days</small></button></div>`, 'drills', 'study');
  bind({});
  app.querySelectorAll('[data-rate]').forEach((button) => {
    button.onclick = () => { saveReviewRating(item, button.dataset.rate); if (button.dataset.rate !== 'again') play('ok'); else play('bad'); misses(categoryIndex); };
  });
}

function pavlovItems() {
  const bankTriggers = bankPool((q) => q.f === 'P').map((q) => ({ ...q, prompt: q.q, source: 'Pavlov Sprint' }));
  const categoryMap = [3, 1, 2, 0, 1, 1, 1, 0, 1, 2, 1, 4];
  const extra = TRIGGERS.map(([prompt, answer], i) => {
    const c = categoryMap[i];
    const wrong = shuffle(BANK.filter((q) => q.c === c).flatMap((q) => [q.a, ...q.w]).filter((choice) => choice !== answer));
    return { q: `“${prompt}”`, prompt: `“${prompt}”`, a: answer, w: [...new Set(wrong)].slice(0, 3), c, missId: `pavlov:${prompt}`, source: 'Pavlov Sprint', f: 'P' };
  });
  return [...bankTriggers, ...extra].map((q) => ({ ...q, prompt: q.prompt || q.q }));
}

function pavlov(categoryIndex = null, startNow = false) {
  if (!startNow && !store.pavlovGateSeen) {
    show(`${screenHeader('Pavlov Sprint', 'One hint, four seconds. No thinking.')}
      <section class="sprint-gate"><div class="gate-mark">4s</div><h2>One hint. Four seconds to answer.</h2><p>Misses go to your Miss Deck.</p><button class="button button-navy full-button" data-go="startSprint">Start sprint</button><small>The clock starts when you tap Start.</small></section>`, 'drills', 'speed');
    bind({ startSprint: () => { store.pavlovGateSeen = true; save(); pavlov(categoryIndex, true); } });
    return;
  }
  const questionPool = pavlovItems().filter((q) => categoryIndex === null || q.c === categoryIndex);
  const questions = shuffle(questionPool).slice(0, 10);
  let index = 0, streak = 0, averageTimes = [], finished = false;
  const next = () => {
    if (index >= questions.length) {
      const average = averageTimes.length ? averageTimes.reduce((sum, item) => sum + item.seconds, 0) / averageTimes.length : 0;
      store.pavlovStats.bestAverage = store.pavlovStats.bestAverage === null ? average : Math.min(store.pavlovStats.bestAverage || average, average);
      save();
      markDaily('pavlov');
      return resultScreen('Pavlov Sprint', `<div class="result-number">${averageTimes.filter((x) => x.correct).length}/${questions.length}</div><p>correct · average recall ${average.toFixed(1)} seconds</p><small>Best run ${store.pavlovStats.bestStreak} in a row</small>`, () => pavlov(categoryIndex), 'drills');
    }
    finished = false;
    const q = questions[index];
    const options = shuffle([q.a, ...q.w]).slice(0, 4);
    show(`${screenHeader('Pavlov Sprint', 'One hint, four seconds. No thinking.')}
      <div class="telemetry-row"><span class="telemetry-badge">Round <b>${index + 1}/${questions.length}</b></span><span class="telemetry-badge"><span class="flame">♨</span> Streak <b>${streak}</b></span><span class="telemetry-badge">Avg time <b>${averageTimes.length ? (averageTimes.reduce((a, b) => a + b.seconds, 0) / averageTimes.length).toFixed(1) : '—'} s</b></span></div>
      <div class="sprint-timer"><div class="sprint-track"><i id="sprintFill"></i><b id="sprintTime">4.0 s left</b></div><span>4-second clock</span></div>
      <section class="sprint-prompt"><span class="category-tag">${CATS[q.c]}</span><p>${escapeHTML(q.prompt)}</p></section>
      <div class="answer-grid sprint-options">${options.map((option) => `<button class="answer-option" data-sprint-answer="${escapeHTML(option)}">${escapeHTML(option)}</button>`).join('')}</div>
      <p class="miss-reminder">Misses or timeouts go straight to your Miss Deck.</p>`, 'drills', 'speed');
    bind({});
    const start = performance.now();
    const finish = (choice) => {
      if (finished) return;
      finished = true;
      if (timerId) clearInterval(timerId);
      timerId = 0;
      const correct = choice === q.a;
      const seconds = Math.min(4, (performance.now() - start) / 1000);
      averageTimes.push({ seconds, correct });
      if (correct) { streak++; store.pavlovStats.bestStreak = Math.max(store.pavlovStats.bestStreak, streak); }
      else streak = 0;
      record(q, correct, 'Pavlov Sprint');
      play(correct ? 'ok' : 'bad');
      app.querySelectorAll('[data-sprint-answer]').forEach((button) => {
        button.disabled = true;
        if (button.dataset.sprintAnswer === q.a) button.classList.add('correct-answer');
        else if (button.dataset.sprintAnswer === choice) button.classList.add('wrong-answer');
      });
      later(() => { index++; next(); }, correct ? 430 : 700);
    };
    app.querySelectorAll('[data-sprint-answer]').forEach((button) => (button.onclick = () => finish(button.dataset.sprintAnswer)));
    timerId = setInterval(() => {
      const left = Math.max(0, 1 - (performance.now() - start) / 4000);
      const fill = document.getElementById('sprintFill');
      const label = document.getElementById('sprintTime');
      if (fill) fill.style.width = `${left * 100}%`;
      if (label) label.textContent = `${(left * 4).toFixed(1)} s left`;
      if (left <= 0) finish(null);
    }, 35);
  };
  next();
}

function buzzerStatsHTML() {
  const stats = store.buzzerStats;
  return `<div class="buzzer-stats"><div><span>LAST BUZZ</span><b>${stats.lastMs === null ? '—' : stats.lastMs}<small>${stats.lastMs === null ? '' : 'ms'}</small></b></div><div><span>BEST</span><b>${stats.bestMs === null ? '—' : stats.bestMs}<small>${stats.bestMs === null ? '' : 'ms'}</small></b></div><div><span>SO FAR</span><b>${stats.correct}/${stats.total}</b></div></div>`;
}

function buzzer() {
  const rounds = shuffle(BUZZER_CLUES);
  let index = 0;
  const renderRound = () => {
    if (index >= rounds.length) return resultScreen('Buzzer Trainer', `<div class="result-number">${store.buzzerStats.bestMs ?? '—'}<small>${store.buzzerStats.bestMs === null ? '' : ' ms'}</small></div><p>best reaction · ${store.buzzerStats.correct}/${store.buzzerStats.total} correct overall</p>`, buzzer, 'drills');
    const clue = rounds[index];
    const q = { q: clue.clues.join(' '), a: clue.answer, w: clue.w, c: clue.c, missId: `buzzer:${clue.id}`, source: 'Buzzer Trainer' };
    let revealed = 1, buzzed = false, done = false, start = performance.now();
    const clueWords = () => `${clue.clues.slice(0, revealed).map((text) => `<span class="read-text">${escapeHTML(text)}</span>`).join(' ')}<i class="reading-caret"></i>${clue.clues.slice(revealed).map((text) => `<span class="incoming-text">${escapeHTML(text)}</span>`).join(' ')}`;
    const renderWords = () => { const node = document.getElementById('clueReading'); if (node) node.innerHTML = clueWords(); };
    const averageBuzz = store.buzzerStats.buzzCount ? Math.round(store.buzzerStats.buzzTotalMs / store.buzzerStats.buzzCount) : null;
    show(`${screenHeader('Buzzer Trainer', `Speed round · ${CATS[clue.c]}`)}
      <p class="mode-description buzzer-description">Buzz as soon as you know it — a wrong buzz loses the clue.</p>
      <div class="buzzer-round-meta"><b>Clue ${index + 1} of ${rounds.length}</b><span>Avg buzz <strong>${averageBuzz === null ? '—' : averageBuzz + ' ms'}</strong></span></div>
      <section class="buzzer-clue-card"><span class="clue-label">CLUE · READ FAST</span><div id="clueReading" class="clue-reading">${clueWords()}</div></section>
      <p class="buzzer-instruction">Tap Buzz when you know it, then pick your answer.</p>
      <button class="buzzer-dome" id="buzzButton" aria-label="Buzz">BUZZ</button>
      ${buzzerStatsHTML()}
      <div class="buzzer-answer-area" id="buzzerAnswerArea" hidden><div class="timer-track"><i id="buzzerFill"></i><b id="buzzerTime">5.0 s</b></div><p id="buzzMessage" class="buzz-message"></p><div class="answer-grid" id="buzzerOptions"></div></div>
      <p class="miss-reminder">Slow or missed clues go to your Miss Deck.</p>`, 'drills', 'speed');
    bind({});
    const buzzButton = document.getElementById('buzzButton');
    const area = document.getElementById('buzzerAnswerArea');
    const finish = (choice, noBuzz = false) => {
      if (done) return;
      done = true;
      if (timerId) clearInterval(timerId);
      timerId = 0;
      const correct = choice === q.a;
      record(q, correct, 'Buzzer Trainer');
      store.buzzerStats.total++;
      if (correct) store.buzzerStats.correct++;
      save();
      play(correct ? 'ok' : 'bad');
      if (area) area.hidden = false;
      const message = document.getElementById('buzzMessage');
      if (message) message.textContent = noBuzz ? `No buzz · answer: ${q.a}` : `${correct ? 'Correct' : `Answer: ${q.a}`} · ${store.buzzerStats.lastMs} ms`;
      const optionWrap = document.getElementById('buzzerOptions');
      if (optionWrap && !noBuzz) {
        optionWrap.innerHTML = shuffle([q.a, ...q.w]).map((option) => `<button class="answer-option ${option === q.a ? 'correct-answer' : option === choice ? 'wrong-answer' : ''}" disabled>${escapeHTML(option)}</button>`).join('');
      }
      if (buzzButton) buzzButton.disabled = true;
      const strip = document.querySelector('.buzzer-stats');
      if (strip) strip.outerHTML = buzzerStatsHTML();
      later(() => { index++; renderRound(); }, noBuzz ? 1100 : 750);
    };
    buzzButton.onclick = () => {
      if (buzzed || done) return;
      buzzed = true;
      if (timerId) clearInterval(timerId);
      timerId = 0;
      const reaction = Math.round(performance.now() - start);
      store.buzzerStats.lastMs = reaction;
      store.buzzerStats.buzzTotalMs += reaction;
      store.buzzerStats.buzzCount++;
      store.buzzerStats.bestMs = store.buzzerStats.bestMs === null ? reaction : Math.min(store.buzzerStats.bestMs, reaction);
      save();
      const liveStats = document.querySelector('.buzzer-stats');
      if (liveStats) liveStats.outerHTML = buzzerStatsHTML();
      navigator.vibrate?.(45);
      buzzButton.classList.add('pressed');
      buzzButton.disabled = true;
      area.hidden = false;
      document.getElementById('buzzMessage').textContent = `Buzzed in ${reaction} ms · 5 seconds to answer`;
      document.getElementById('buzzerOptions').innerHTML = shuffle([q.a, ...q.w]).map((option) => `<button class="answer-option" data-buzz-answer="${escapeHTML(option)}">${escapeHTML(option)}</button>`).join('');
      const startAnswer = performance.now();
      app.querySelectorAll('[data-buzz-answer]').forEach((button) => (button.onclick = () => finish(button.dataset.buzzAnswer)));
      timerId = setInterval(() => {
        const left = Math.max(0, 1 - (performance.now() - startAnswer) / 5000);
        const fill = document.getElementById('buzzerFill');
        const label = document.getElementById('buzzerTime');
        if (fill) fill.style.width = `${left * 100}%`;
        if (label) label.textContent = `${(left * 5).toFixed(1)} s`;
        if (left <= 0) finish(null);
      }, 40);
    };
    start = performance.now();
    timerId = setInterval(() => {
      const elapsed = performance.now() - start;
      const count = Math.min(clue.clues.length, 1 + Math.floor(elapsed / 1250));
      if (count !== revealed) { revealed = count; renderWords(); }
      if (!buzzed && elapsed >= 8500) finish(null, true);
    }, 40);
  };
  renderRound();
}

function lobby() {
  if (!store.roomCode) store.roomCode = Array.from({ length: 4 }, () => pick('ABCDEFGHJKLMNPQRSTUVWXYZ')).join('');
  if (store.matchCategory === undefined) store.matchCategory = -1;
  if (!Number.isInteger(store.matchLevel)) store.matchLevel = store.level;
  if (!Number.isInteger(store.botCount)) store.botCount = 2;
  const selected = store.matchCategory;
  const selectedLevel = store.matchLevel;
  const chips = [{ name: 'All categories', value: -1 }, ...CATS.map((name, i) => ({ name, value: i }))].map(({ name, value }) =>
    `<button class="category-chip ${selected === value ? 'selected' : ''}" data-category="${value}">${escapeHTML(name)}</button>`).join('');
  const humans = [{ name: store.name, initials: store.name.slice(0, 2).toUpperCase(), host: true }, { name: 'Kayla', initials: 'KA' }, { name: 'August', initials: 'AU' }];
  const bots = ['Ada', 'Niels'].slice(0, store.botCount);
  const categoryLabel = selected < 0 ? 'All categories' : CATS[selected];
  show(`${screenHeader('Play Together', 'Lobby · buzzer match')}
    <p class="mode-description">One phone, your whole crew — take turns and buzz in.</p>
    <section class="room-code-hero"><div class="room-code-label">ROOM CODE</div><div class="room-code-line"><div class="room-code-value">${escapeHTML(store.roomCode.slice(0, 2))}<span>${escapeHTML(store.roomCode.slice(2))}</span></div><button class="copy-button" id="copyRoom">${icon('copy', 19)} <b>Copy</b></button></div><small id="copyStatus">No accounts. Share the code.</small></section>
    <section class="lobby-players"><h2>ROOM · 3 PLAYERS + ${bots.length} BOTS</h2>${humans.map((player, i) => `<div class="human-player"><span class="player-avatar ${i === 0 ? 'host-avatar' : ''}">${escapeHTML(player.initials)}</span><span class="human-player-copy"><b>${escapeHTML(player.name)}</b><small>${i === 0 ? 'Host — tap Start match when everyone is ready' : 'Ready to play'}</small></span><span class="ready-badge ${player.host ? 'host-badge' : ''}">${player.host ? 'HOST' : 'READY'}</span></div>`).join('')}
      <div class="bot-divider"><i></i><span>BOTS FILLING EMPTY SEATS</span><i></i><button class="bot-edit" id="editBots">Edit</button></div>${bots.map((bot) => `<div class="bot-player"><span class="bot-avatar">${bot.slice(0, 2).toUpperCase()}</span><span class="bot-player-copy"><b>${bot}</b><small>Bot · ${escapeHTML(LEVELS[selectedLevel])} level</small></span><span class="bot-badge">BOT</span></div>`).join('')}</section>
    <section class="category-select"><div class="section-label-row"><h2>CATEGORY</h2><button class="more-pill" id="moreCategories">More ›</button></div><div class="category-chips" id="categoryChips">${chips}</div></section>
    <section class="lobby-level-select"><h2>LEVEL</h2><div class="level-chips">${LEVELS.map((level, i) => `<button class="level-chip-option ${selectedLevel === i ? 'selected' : ''}" data-level="${i}">${escapeHTML(level)}</button>`).join('')}</div></section>
    <div class="lobby-status"><b>${humans.length} players + ${bots.length} bots · ${escapeHTML(categoryLabel)} · ${escapeHTML(LEVELS[selectedLevel])}</b><span>Misses log to your Miss Deck.</span></div>
    <button class="button button-primary full-button start-match" data-go="startMatch">Start match</button>
    <section class="join-room"><b>Have a room code?</b><div class="join-row"><input id="joinCode" maxlength="4" placeholder="4-letter code" aria-label="Room code"><button class="button button-quiet" id="joinRoomButton">Join</button></div></section>
    <button class="text-button" id="newRoom">Create a new room</button>`, 'play', 'social');
  bind({ startMatch: () => startMatch() });
  document.getElementById('moreCategories').onclick = () => document.getElementById('categoryChips').scrollBy({ left: 230, behavior: 'smooth' });
  document.getElementById('editBots').onclick = () => { store.botCount = store.botCount >= 2 ? 0 : store.botCount + 1; save(); lobby(); };
  app.querySelectorAll('[data-category]').forEach((button) => (button.onclick = () => { store.matchCategory = Number(button.dataset.category); save(); lobby(); }));
  app.querySelectorAll('[data-level]').forEach((button) => (button.onclick = () => { store.matchLevel = Number(button.dataset.level); save(); lobby(); }));
  document.getElementById('copyRoom').onclick = async () => {
    try {
      await navigator.clipboard.writeText(store.roomCode);
      document.getElementById('copyStatus').textContent = 'Room code copied.';
    } catch {
      try {
        const temp = document.createElement('textarea'); temp.value = store.roomCode; document.body.appendChild(temp); temp.select(); document.execCommand('copy'); temp.remove();
        document.getElementById('copyStatus').textContent = 'Room code copied.';
      } catch {
        document.getElementById('copyStatus').textContent = 'Select the code above to copy it.';
      }
    }
  };
  document.getElementById('joinRoomButton').onclick = () => {
    const code = document.getElementById('joinCode').value.trim().toUpperCase();
    if (code.length === 4) { store.roomCode = code; save(); lobby(); }
    else document.getElementById('joinCode').focus();
  };
  document.getElementById('newRoom').onclick = () => { store.roomCode = Array.from({ length: 4 }, () => pick('ABCDEFGHJKLMNPQRSTUVWXYZ')).join(''); save(); lobby(); };
}

const BOTS = [['Ada', 0.8], ['Niels', 0.65]];
function startMatch() {
  const chosen = store.matchCategory;
  const level = Number.isInteger(store.matchLevel) ? store.matchLevel : store.level;
  const inBank = bankRows().filter((q) => (chosen < 0 || q.c === chosen) && q.l === level);
  const pool = inBank.length ? inBank : BANK.filter((q) => (chosen < 0 || q.c === chosen) && q.l === level);
  const questions = shuffle(pool.length ? pool : BANK.filter((q) => chosen < 0 || q.c === chosen)).slice(0, 6);
  const matchBots = BOTS.slice(0, store.botCount ?? 2);
  const scores = { [store.name]: 0, ...Object.fromEntries(matchBots.map(([name]) => [name, 0])) };
  let index = 0;
  const next = (message = '') => {
    if (index >= questions.length) {
      const winner = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
      return resultScreen('Match complete', `<div class="result-number">${escapeHTML(winner)}</div><p>takes the round</p><div class="scoreboard">${Object.entries(scores).map(([name, score]) => `<div><span>${escapeHTML(name)}</span><b>${score}</b></div>`).join('')}</div>`, () => lobby(), 'play');
    }
    const q = questions[index++];
    const points = (q.l + 1) * 200;
    let buzzed = false;
    show(`${screenHeader('Play Together', 'One phone, your whole crew — take turns and buzz in.')}
      <div class="match-round-count">Question ${index} of ${questions.length}</div>
      <div class="match-scores">${Object.entries(scores).map(([name, score]) => `<div><b>${escapeHTML(name)}</b><span>${score}</span></div>`).join('')}</div>
      ${message ? `<div class="match-message">${escapeHTML(message)}</div>` : ''}<div class="question-context">${CATS[q.c]} · ${LEVELS[q.l]} · ${points} points</div><section class="question-card"><div class="question-text">${escapeHTML(q.q)}</div><div class="timer-track"><i id="matchTimer"></i><b id="matchTime">5.0 s</b></div></section>
      <button class="buzzer-dome match-dome" id="matchBuzz">BUZZ</button><p class="miss-reminder">Buzz in, then answer within five seconds.</p>`, 'play', 'social');
    bind({});
    const start = performance.now();
    const bot = matchBots.length ? pick(matchBots) : null;
    let answerTimeout;
    const botId = bot ? later(() => {
      if (buzzed) return;
      clearLater(answerTimeout);
      if (timerId) clearInterval(timerId);
      timerId = 0;
      const correct = Math.random() < bot[1];
      scores[bot[0]] += correct ? points : -points;
      next(`${bot[0]} answered ${correct ? 'correctly' : 'incorrectly'} · ${q.a}`);
    }, 1200 + Math.random() * 3100) : 0;
    answerTimeout = setTimeout(() => {
      if (buzzed) return;
      clearInterval(timerId); timerId = 0;
      record(q, false, 'Play Together');
      next(`Time · ${q.a}`);
    }, 5000);
    pendingTimeouts.add(answerTimeout);
    timerId = setInterval(() => {
      const left = Math.max(0, 1 - (performance.now() - start) / 5000);
      const fill = document.getElementById('matchTimer'); const label = document.getElementById('matchTime');
      if (fill) fill.style.width = `${left * 100}%`;
      if (label) label.textContent = `${(left * 5).toFixed(1)} s`;
    }, 50);
    document.getElementById('matchBuzz').onclick = () => {
      if (buzzed) return;
      buzzed = true;
      if (botId) clearLater(botId); clearLater(answerTimeout); clearInterval(timerId); timerId = 0;
      navigator.vibrate?.(40);
      ask(q, { title: 'Your answer', time: 5, source: 'Play Together', active: 'play', musicMode: 'social', description: 'One phone, your whole crew — take turns and buzz in.', extra: `Buzzed · ${points} points`, done: (correct) => { scores[store.name] += correct ? points : -points; next(); } });
    };
  };
  next();
}

function group() {
  const teams = [0, 0, 0];
  const questions = shuffle(bankRows());
  let index = 0, revealed = false;
  let recordedTeams = new Set();
  const render = () => {
    const q = questions[index % questions.length];
    const points = (q.l + 1) * 200;
    show(`${screenHeader('Group Trivia', 'Host the round. Reveal when ready.')}
      <div class="group-round-label">ROUND ${String(index + 1).padStart(2, '0')} <span>${CATS[q.c]} · ${LEVELS[q.l]}</span></div>
      <section class="group-question-card"><div class="group-points">${points} points</div><div class="question-text">${escapeHTML(q.q)}</div>${revealed ? `<div class="group-answer"><span>ANSWER</span><b>${escapeHTML(q.a)}</b></div>` : '<div class="host-cover">Answer stays hidden until you reveal it.</div>'}</section>
      <button class="button button-navy full-button" data-go="revealGroup">${revealed ? 'Next question' : 'Reveal answer'}</button>
      <section class="team-score-list">${teams.map((score, team) => `<div class="team-score"><span class="team-dot">${team + 1}</span><b>Team ${team + 1}</b><strong>${score}</strong><button class="score-minus" data-team="${team}" data-score="-" ${revealed ? '' : 'disabled'} aria-label="Remove points">−</button><button class="score-plus" data-team="${team}" data-score="+" ${revealed ? '' : 'disabled'} aria-label="Add points">+</button></div>`).join('')}</section>`, 'play', 'social');
    bind({ revealGroup: () => { if (revealed) { index++; recordedTeams = new Set(); } revealed = !revealed; render(); } });
    app.querySelectorAll('[data-score]').forEach((button) => (button.onclick = () => {
      const team = Number(button.dataset.team); const correct = button.dataset.score === '+';
      teams[team] += correct ? points : -points;
      if (!recordedTeams.has(team)) { recordedTeams.add(team); record(q, correct, 'Group Trivia'); }
      if (correct) play('ok'); else play('bad');
      render();
    }));
  };
  render();
}

function boardRun() {
  let position = 0, turns = 0, wedges = new Set();
  const render = (message = 'Roll to move. Answer to earn a category badge.') => {
    const spaces = Array.from({ length: 12 }, (_, i) => `<span class="board-space ${position === i ? 'current' : ''}">${position === i ? '●' : CATS[i % CATS.length].slice(0, 3)}</span>`).join('');
    show(`${screenHeader('Board Run', 'Collect all seven category badges.', 'drills')}
      <section class="run-board">${spaces}</section><section class="run-status"><b>${wedges.size}/${CATS.length} badges</b><span>Turn ${turns}</span><div class="badge-row">${CATS.map((name, i) => `<i class="${wedges.has(i) ? 'earned' : ''}" title="${name}">${wedges.has(i) ? icon('check', 14) : '·'}</i>`).join('')}</div><p>${escapeHTML(message)}</p></section>
      <button class="button button-navy full-button" data-go="roll">Roll to move</button>`, 'drills', 'speed');
    bind({ roll: () => {
      const roll = 1 + Math.floor(Math.random() * 6);
      position = (position + roll) % 12; turns++;
      const c = position % CATS.length;
      render(`You rolled ${roll}. Landed on ${CATS[c]}.`);
      later(() => ask(pick(bankPool((q) => q.c === c)), { title: 'Board Run', time: 15, source: 'Board Run', active: 'drills', done: (correct) => {
        if (correct) wedges.add(c);
        if (wedges.size === CATS.length) return resultScreen('Board Run complete', `<div class="result-number">${CATS.length}/${CATS.length}</div><p>category badges · ${turns} turns</p>`, boardRun, 'drills');
        render(correct ? `${CATS[c]} badge earned.` : 'Not this time. Roll again.');
      } }), 450);
    } });
  };
  render();
}

function diagnoseLeak(categoryIndex, misses) {
  const categoryMisses = misses.filter((item) => item.c === categoryIndex);
  if (!categoryMisses.length) return 'There are no saved misses here yet. Keep practicing to uncover the pattern.';
  const rulesByCategory = {
    0: [
      { label: 'rivers and landforms', detail: 'waterways, borders, and the shape of places', pattern: /river|ocean|lake|strait|basin|dari[eé]n|mountain|landform/i },
      { label: 'countries and territories', detail: 'countries, borders, and political geography', pattern: /country|countries|territor|time zone|surrounded|separat|capital/i },
    ],
    1: [
      { label: 'U.S. presidents', detail: 'names, order, and the moments that define each term', pattern: /president|presidential|white house|lincoln|washington|truman|cleveland|the canon.*presidents/i },
      { label: 'wars and treaties', detail: 'conflicts, turning points, and the agreements that ended them', pattern: /war|treaty|conflict|battle|peace of|compromise/i },
      { label: 'empires and rulers', detail: 'ancient states, dynasties, and who held power', pattern: /empire|emperor|byzantine|inca|aztec|maya|roman|justinian/i },
    ],
    2: [
      { label: 'biology', detail: 'cells, organisms, and how living systems work', pattern: /cell|mitochondria|tardigrade|water bear|organism|species|biology/i },
      { label: 'chemistry', detail: 'elements, symbols, and material properties', pattern: /chemical|potassium|element|metal|melting point|gas/i },
      { label: 'physics and astronomy', detail: 'particles, forces, planets, and stars', pattern: /particle|electromagnetic|force|planet|solar|white dwarf|chandrasekhar|mass/i },
    ],
    3: [
      { label: 'Shakespeare', detail: 'plays, characters, and which quote comes from where', pattern: /shakespeare|prospero|shylock|iago|puck|malvolio|cordelia|lady macbeth|ophelia|mercutio|falstaff|rosalind|viola|twelfth night|the tempest|merchant of venice|othello|midsummer|king lear|macbeth|hamlet|romeo and juliet|henry iv|as you like it/i },
      { label: 'authors and novels', detail: 'writers, titles, and the details that identify a book', pattern: /novel|wrote|writer|author|fiction|moby-dick|charlotte.s web|bulgakov|genji|pessoa|ishmael|macondo/i },
      { label: 'characters and settings', detail: 'who belongs in each story and where it unfolds', pattern: /character|sister|setting|march|bennett|narnia|heian|heroine/i },
    ],
    4: [
      { label: 'music and performance', detail: 'composers, instruments, and the works tied to them', pattern: /composer|ballet|piano|soprano|alto|tenor|bass|stravinsky|rite of spring|instrument|opera/i },
      { label: 'visual art', detail: 'artists, paintings, and the styles they made recognizable', pattern: /paint|painting|painter|artist|starry night|vermeer|michelangelo|canvas/i },
      { label: 'architecture and design', detail: 'architects, buildings, and design movements', pattern: /architect|architecture|bauhaus|fallingwater|gropius|building|design school/i },
    ],
    5: [
      { label: 'sports rules and scoring', detail: 'the terms, numbers, and records behind each sport', pattern: /sport|players|soccer|basketball|tennis|golf|cricket|wicket|world cup|ryder cup|score|scoring|hat-trick|albatross|deuce|slam dunk/i },
      { label: 'pop culture and screen stories', detail: 'people, titles, and references from popular culture', pattern: /film|movie|rosebud|television|pop culture|song|actor/i },
    ],
  };
  const ranked = (rulesByCategory[categoryIndex] || []).map((rule) => ({
    ...rule,
    count: categoryMisses.filter((item) => rule.pattern.test(`${item.q || ''} ${item.a || ''} ${item.source || ''}`)).length,
  })).sort((a, b) => b.count - a.count);
  if (!ranked.length || ranked[0].count === 0) return `Your misses span several ${CATS[categoryIndex]} topics. Review the cards to find the recurring detail.`;
  return `Your misses cluster on ${ranked[0].label} — ${ranked[0].detail}.`;
}

function accuracy() {
  const rows = store.stats.map((stats, categoryIndex) => ({ categoryIndex, attempts: stats.n, accuracy: stats.n ? Math.round(stats.r / stats.n * 100) : 0, known: stats.n > 0 }));
  const leak = rows.filter((row) => row.known).sort((a, b) => a.accuracy - b.accuracy)[0];
  const attempts = rows.reduce((sum, row) => sum + row.attempts, 0);
  const correct = store.stats.reduce((sum, row) => sum + row.r, 0);
  const overall = attempts ? Math.round(correct / attempts * 100) : 0;
  const savedMisses = allMisses();
  const missCount = savedMisses.length;
  const reviewedToday = store.reviewSession?.date === todayKey() ? store.reviewSession.reviewed : [];
  const dueNow = savedMisses.filter((item) => item.nextAt <= Date.now() && !reviewedToday.includes(item.key)).length;
  const leakMisses = leak ? savedMisses.filter((item) => item.c === leak.categoryIndex).length : 0;
  const leakName = leak ? CATS[leak.categoryIndex] : 'your weak spots';
  const leakDiagnosis = leak ? diagnoseLeak(leak.categoryIndex, savedMisses) : 'Finish a few questions to see where your recall needs work.';
  const categoryBars = rows.map((row) => `<button class="accuracy-row" data-go="category" data-arg="${row.categoryIndex}"><span class="accuracy-row-main"><span class="accuracy-heading"><b class="${leak?.categoryIndex === row.categoryIndex ? 'leak-label' : ''}">${escapeHTML(CATS[row.categoryIndex])}</b><span>${row.known ? `${row.accuracy}%` : '—'}</span></span><span class="accuracy-track"><i class="${leak?.categoryIndex === row.categoryIndex ? 'leak-fill' : ''}" style="width:${row.accuracy}%"></i></span></span><span class="accuracy-chevron">›</span></button>`).join('');
  const reviewText = leak?.categoryIndex === 3 ? `Review ${leakMisses} Literature misses (flashcards) ›` : leakMisses ? `Review ${leakMisses} ${leakName} misses (flashcards) ›` : 'Open Miss Deck ›';
  const sprintText = leak?.categoryIndex === 3 ? 'Pavlov Sprint: Literature — 4-second clues' : `Pavlov Sprint: ${leakName} — 4-second clues`;
  show(`${screenHeader('Accuracy', `Your weakest subjects · last ${attempts} answers`, 'profile')}
    <p class="mode-description">See which subjects cost you the most points.</p>
    <section class="accuracy-section"><div class="accuracy-list">${categoryBars}</div></section>
    <section class="leak-card"><div class="leak-title">${icon('alert', 23)}<b>${leak ? `Biggest leak: ${escapeHTML(leakName)}` : 'Build your accuracy baseline'}</b></div><p>${escapeHTML(leakDiagnosis)}</p><button class="leak-pill" data-go="reviewLeak">${escapeHTML(reviewText)}</button></section>
    <section class="accuracy-kpis"><div class="kpi-card"><b>${attempts ? `${overall}%` : '—'}</b><span>OVERALL</span></div><div class="kpi-card"><b>${attempts}</b><span>ANSWERED</span></div><button class="kpi-card kpi-link" data-go="misses"><b>${missCount}<i>›</i></b><small>${missCount} saved · ${dueNow} due now</small><span>MISS DECK</span></button></section>
    <button class="button button-navy full-button accuracy-sprint" data-go="focusSprint">${escapeHTML(sprintText)}</button><p class="accuracy-footnote">Ten minutes on ${escapeHTML(leakName)} beats an hour on what you already know.</p>`, 'profile', 'study');
  bind({ category, reviewLeak: () => leak && leakMisses ? misses(leak.categoryIndex) : misses(), focusSprint: () => pavlov(leak?.categoryIndex ?? null) });
}

function drills() {
  const items = [
    ['Solo Quiz', `Timed or your own pace · ${BANK.length} Qs`, 'Questions by category, at your speed.', 'match', () => solo('')],
    ['Mixed Run', 'All categories · shuffled', 'Questions from every category, shuffled — no picking just one subject.', 'globe', () => mixedRun()],
    ['Pavlov Sprint', '5 min round', 'One fast clue, 4 seconds to answer — train instant recall.', 'drills', pavlov],
    ['Buzzer Trainer', '10 clues · Best 188 ms', 'Buzz as soon as you know it — wrong buzzes lose the clue.', 'timer', buzzer],
    ['Miss Deck', '14 due today', 'Every question you miss becomes a flashcard until you own it.', 'book', misses],
  ];
  const completionIds = new Set(store.courseCompleted);
  const categories = CATS.map((name, ci) => {
    const questions = BANK.filter((q) => q.c === ci);
    const completed = questions.filter((q) => completionIds.has(q.id)).length;
    const glyph = ['globe', 'history', 'flask', 'literature', 'arts', 'sports', 'match'][ci];
    return `<button class="course-row" data-go="category" data-arg="${ci}"><span class="course-row-icon">${icon(glyph, 22)}</span><span class="course-row-main"><b>${name}</b><span class="course-progress"><i style="width:${questions.length ? completed / questions.length * 100 : 0}%"></i></span></span><span class="course-fraction">${completed}/${questions.length} Qs</span></button>`;
  }).join('');
  show(`${screenHeader('Drills', 'Pick a practice round')}
    <p class="mode-description">Short rounds that make the facts stick. Every one says what it does — tap one and go.</p>
    <div class="drill-list">${items.map(([name, metadata, description, glyph], i) => `<button class="drill-row" data-drill="${i}"><span class="drill-icon">${icon(glyph, 22)}</span><span class="drill-copy"><span class="drill-row-top"><b>${name}</b><small>${metadata}</small></span><span class="drill-description">${description}</span></span>${icon('arrow', 18)}</button>`).join('')}</div>
    <section class="courses-section drill-courses"><div class="section-label-row"><h2>SOLO QUIZ — BY CATEGORY</h2></div><p class="category-subtext">Practice one subject at a time, at your own pace.</p><div class="course-list">${categories}</div></section>
    <details class="more-modes"><summary>More ways to play</summary><div><button class="more-mode-link" data-more-mode="board">Board Run <span>Collect all seven category badges ›</span></button><button class="more-mode-link" data-more-mode="group">Group Trivia <span>Host a team round ›</span></button></div></details>`, 'drills', 'hub');
  bind({ category });
  app.querySelectorAll('[data-drill]').forEach((button) => (button.onclick = () => items[Number(button.dataset.drill)][4]()));
  app.querySelectorAll('[data-more-mode]').forEach((button) => (button.onclick = () => button.dataset.moreMode === 'board' ? boardRun() : group()));
}

function profile() {
  const attempts = store.stats.reduce((sum, row) => sum + row.n, 0);
  show(`${screenHeader('Profile', 'Your progress stays on this device.')}
    <section class="profile-card"><div class="profile-avatar">${icon('profile', 34)}</div><label for="profileName">DISPLAY NAME</label><input id="profileName" maxlength="16" value="${escapeHTML(store.name)}"><button class="button button-navy full-button" id="saveName">Save name</button></section>
    <section class="profile-stats"><div><span>STREAK</span><b>${store.streak.count} days</b></div><div><span>ANSWERED</span><b>${attempts}</b></div><div><span>BEST BUZZ</span><b>${store.buzzerStats.bestMs === null ? '—' : `${store.buzzerStats.bestMs} ms`}</b></div></section>
    <section class="audio-settings" aria-labelledby="soundSettingsTitle"><h2 id="soundSettingsTitle">SOUND</h2>
      <div class="audio-control-row"><span class="audio-control-label"><i aria-hidden="true">♫</i><span><b>Music</b><small id="musicState">${store.musicEnabled ? 'On' : 'Off'}</small></span></span><button class="audio-toggle ${store.musicEnabled ? 'enabled' : ''}" id="toggleMusic" type="button" aria-label="Turn music ${store.musicEnabled ? 'off' : 'on'}" aria-pressed="${store.musicEnabled}"><i></i></button></div>
      <label class="volume-control" for="musicVolume"><span><b>Music volume</b><output id="musicVolumeValue">${Math.round(store.musicVolume * 100)}%</output></span><input id="musicVolume" type="range" min="0" max="100" step="1" value="${Math.round(store.musicVolume * 100)}"></label>
      <div class="audio-control-row"><span class="audio-control-label"><i aria-hidden="true">♪</i><span><b>Sound effects</b><small id="fxState">${store.fxEnabled ? 'On' : 'Off'}</small></span></span><button class="audio-toggle ${store.fxEnabled ? 'enabled' : ''}" id="toggleFx" type="button" aria-label="Turn sound effects ${store.fxEnabled ? 'off' : 'on'}" aria-pressed="${store.fxEnabled}"><i></i></button></div>
      <label class="volume-control" for="fxVolume"><span><b>Effects volume</b><output id="fxVolumeValue">${Math.round(store.fxVolume * 100)}%</output></span><input id="fxVolume" type="range" min="0" max="100" step="1" value="${Math.round(store.fxVolume * 100)}"></label>
    </section>
    <button class="profile-link" data-go="accuracy"><span>${icon('chart', 22)}<b>Accuracy dashboard</b></span>${icon('arrow', 18)}</button>
    <p class="profile-note">No account needed. Your courses, cards, and stats are stored locally.</p>`, 'profile', 'hub');
  bind({});
  document.getElementById('saveName').onclick = () => {
    store.name = document.getElementById('profileName').value.trim() || 'You'; save(); profile();
  };
  document.getElementById('toggleMusic').onclick = () => { setMusicEnabled(!store.musicEnabled); profile(); };
  document.getElementById('toggleFx').onclick = () => { store.fxEnabled = !store.fxEnabled; save(); applyAudioSettings(); profile(); };
  const musicVolume = document.getElementById('musicVolume');
  musicVolume.oninput = () => {
    store.musicVolume = clampAudio(Number(musicVolume.value) / 100, 0.18);
    document.getElementById('musicVolumeValue').textContent = `${Math.round(store.musicVolume * 100)}%`;
    applyAudioSettings();
    if (store.musicVolume === 0) music.pause();
    else if (store.musicEnabled && audioUnlocked && music.paused) music.play().catch(() => {});
    save();
  };
  const fxVolume = document.getElementById('fxVolume');
  fxVolume.oninput = () => {
    store.fxVolume = clampAudio(Number(fxVolume.value) / 100, 0.32);
    document.getElementById('fxVolumeValue').textContent = `${Math.round(store.fxVolume * 100)}%`;
    applyAudioSettings(); save();
  };
}

function routesPage() { home(); }
const routes = {
  home: routesPage,
  drills,
  play: lobby,
  match: lobby,
  group,
  profile,
  accuracy,
  allCourses,
  canon: canonCourses,
  canonDetail,
  misses,
  buzzer,
  pavlov,
  boardRun,
  category,
  solo,
  mixedRun,
};

home();
