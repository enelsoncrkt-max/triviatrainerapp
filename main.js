import { BANK as CORE_BANK, CATS, LEVELS, TRIGGERS, CANON_COURSES, BUZZER_CLUES } from './questions.js';
import { FUN_FACT_QUESTIONS } from './fun-facts.js';
import { loadMapData } from './world-data.js';
import './world-outlines.js';
import './us-outlines.js';
import { mountWorldGlobe } from './world-globe.js';

const BANK_RANGES = [[0, 257], [258, 521], [522, 785], [786, 1049], [1050, 1313], [1314, 1576]];
const APP_CATS = [...CATS, 'Fun Facts'];
const BANK = [...CORE_BANK, ...FUN_FACT_QUESTIONS.map((question, index) => ({ ...question, id: CORE_BANK.length + index, c: CATS.length, f: 'Q' }))];

// Champion quote cards — verbatim public quotes with attribution only (no images, no endorsement framing).
// Wording copied exactly from ~/workspace/goals/trivia-trainer/files/champion-quotes-2026-12-19.md.
const CHAMPION_QUOTES = {
  home: { text: "Jeopardy! victory most often goes not to the biggest brain; it goes to the smoothest thumb.", name: "Ken Jennings" },
  geography: { text: "Know world capitals.", name: "Ken Jennings" },
  history: { text: "When I'm learning them, they don't feel like trivia. I think it's important to know how the world works, so I study history. Because I really want to know.", name: "Matt Amodio" },
  science: { text: "One of the things I had to remember on the science categories was that responses to clues are typically simple and neither overly complex nor involved.", name: "Paul Glaser" },
  literature: { text: "When I first got serious about wanting to win on Jeopardy!, I thought I would finally read all those classic works of literature they always ask about. That plan lasted through one scene of Hamlet, before I fell asleep from boredom.", name: "James Holzhauer" },
  arts: { text: "I'm not necessarily the biggest opera fan in the world, but my grandpa lives and breathes opera, so just through talking with him I found I absorbed a lot.", name: "Matt Amodio" },
  sports: { text: "If you know very little about boxing, like I did, then that's what you need to read about.", name: "Matt Amodio" },
  popculture: { text: "That's one thing I do have to really make an effort with. Keep up with what's going on, on like the billboard, top 40 and what the latest internet memes are and stuff like that.", name: "Brad Rutter" },
  funfacts: { text: "My big secret for studying subjects I find uninteresting is to check out the children's section of the library. The books there are filled with pictures and fun facts, and they're a great way to learn the nuts and bolts of any subject.", name: "James Holzhauer" },
  missdeck: { text: "Whenever I get something wrong on Jeopardy!, or in a trivia match, and I miss a question, I make another card on that topic.", name: "Aaron Levine" },
  canon: { text: "So what happened was about 3.5 million reviews on a popular spaced-repetition flashcard system, along with a whole lot of just playing trivia and exposing myself to things.", name: "Victoria Groce" },
};
const CATEGORY_QUOTE_KEYS = ['geography', 'history', 'science', 'literature', 'arts', 'sports', 'popculture', 'funfacts'];
function championQuote(key) {
  const quote = CHAMPION_QUOTES[key];
  return quote ? `<aside class="quote-card"><p class="quote-text">&ldquo;${escapeHTML(quote.text)}&rdquo;</p><p class="quote-name">&mdash; ${escapeHTML(quote.name)}</p></aside>` : '';
}

const app = document.getElementById('app');
const todayKey = () => { const now = new Date(); return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`; };
const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const normalizeFlagName = (value = '') => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
let countryFlagCodes = null;
let countryFlagCodesPromise = null;
function ensureCountryFlagCodes() {
  if (countryFlagCodes) return Promise.resolve(countryFlagCodes);
  if (!countryFlagCodesPromise) {
    countryFlagCodesPromise = loadMapData('world').then((places) => {
      const codes = new Map(places.map((place) => [normalizeFlagName(place.name), String(place.cca2).toLowerCase()]));
      for (const [code, outline] of Object.entries(window.WORLD_OUTLINES || {})) {
        if (outline?.name && !codes.has(normalizeFlagName(outline.name))) codes.set(normalizeFlagName(outline.name), code.toLowerCase());
      }
      codes.set(normalizeFlagName('Turkey'), 'tr');
      countryFlagCodes = codes;
      return codes;
    }).catch(() => {
      countryFlagCodes = new Map(Object.entries(window.WORLD_OUTLINES || {}).filter(([, outline]) => outline?.name).map(([code, outline]) => [normalizeFlagName(outline.name), code.toLowerCase()]));
      countryFlagCodes.set(normalizeFlagName('Turkey'), 'tr');
      return countryFlagCodes;
    });
  }
  return countryFlagCodesPromise;
}
function countryFlagURL(name, width = 320) {
  const code = countryFlagCodes?.get(normalizeFlagName(name));
  return code ? `assets/flags/w${width}/${code}.png` : '';
}
function canonFlagMarkup(name, extraClass = '') {
  const src = countryFlagURL(name);
  return `<span class="canon-flag-art ${extraClass}"><img class="canon-flag-image" ${src ? `src="${escapeHTML(src)}"` : 'hidden'} alt="National flag to identify"><span class="canon-flag-fallback" ${src ? 'hidden' : ''}>Flag image unavailable</span></span>`;
}
function bindCanonFlagImages(root = app) {
  root.querySelectorAll('.canon-flag-image').forEach((image) => {
    image.onerror = () => {
      image.hidden = true;
      const fallback = image.parentElement?.querySelector('.canon-flag-fallback');
      if (fallback) fallback.hidden = false;
    };
  });
}

let store = {};
try { store = JSON.parse(localStorage.getItem('tt-save') || '{}'); } catch { store = {}; }
store.stats = APP_CATS.map((_, i) => store.stats?.[i] || { r: 0, n: 0 });
store.misses = Array.isArray(store.misses) ? store.misses : [];
store.customMisses = Array.isArray(store.customMisses) ? store.customMisses : [];
store.reviewMeta = store.reviewMeta || {};
store.courseCompleted = store.courseCompleted || [];
store.canonMastery = store.canonMastery || {};
store.canonStudied = store.canonStudied || {};
store.canonCurrent = store.canonCurrent || {};
store.level = Number.isInteger(store.level) ? store.level : 2;
store.banks = Array.isArray(store.banks) ? [...new Set(store.banks.filter((i) => Number.isInteger(i) && i >= 0 && i < BANK_RANGES.length))] : [0];
if (!store.banks.length) store.banks = BANK_RANGES.map((_, i) => i);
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
let worldGlobeInstance = null;
let mapRound = null;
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
    spark: '<path d="M12 2l1.6 6.4L20 10l-6.4 1.6L12 18l-1.6-6.4L4 10l6.4-1.6L12 2z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/>',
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
  if (worldGlobeInstance) { worldGlobeInstance.dispose(); worldGlobeInstance = null; }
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
        store.customMisses.push({ missId, q: q.q, a: q.a, c: q.c, l: q.l, f: q.f, flagCountry: q.flagCountry, source });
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

function resultScreen(title, body, again, active = 'drills', win = false) {
  const musicMode = active === 'canon' ? 'study' : active === 'play' ? 'social' : 'speed';
  const confettiColors = ['#ff9f0a', '#f5bb55', '#239c67', '#df3c36', '#46689b', '#b83a6e'];
  const confetti = win ? `<div class="confetti" aria-hidden="true">${Array.from({ length: 16 }, (_, i) => `<i style="left:${4 + (i * 61) % 92}%;background:${confettiColors[i % confettiColors.length]};--drift:${((i * 37) % 61) - 30}px;--spin:${220 + (i * 53) % 340}deg;animation-delay:${(i % 6) * 0.07}s"></i>`).join('')}</div>` : '';
  const mark = win ? `<img class="result-wink" src="assets/sampson-badge-wink.png" alt="Trivia Trainer mascot">` : `<div class="result-mark">${icon('check', 28)}</div>`;
  show(`${screenHeader(title, 'Session complete')}<section class="result-card${win ? ' result-win' : ''}">${confetti}${mark}${body}</section>
    <button class="button button-navy full-button" data-go="again">Run it again</button><button class="button button-quiet full-button" data-go="home">Back to training</button>`, active, musicMode);
  bind({ again });
}

const GROSS_SPLAT_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="5.2"/><circle cx="12" cy="4.6" r="2.1"/><circle cx="19" cy="7.5" r="1.8"/><circle cx="20" cy="14.5" r="2.2"/><circle cx="16.5" cy="19.5" r="1.7"/><circle cx="9" cy="20" r="2"/><circle cx="4.8" cy="16" r="1.8"/><circle cx="4.2" cy="9" r="2.1"/><circle cx="7" cy="5.5" r="1.5"/><circle cx="21.5" cy="10.5" r="1.1"/><circle cx="2.8" cy="12.5" r="1.1"/></svg>';

// Gross Corner scenes: small, silent, pure SVG/CSS cartoon strips keyed by each
// gross question's `gross` field. Unknown keys degrade to no scene at all.
const GROSS_SCENES = {
  'puffs': '<svg viewBox="0 0 320 72" aria-hidden="true"><g fill="#d9efb8" stroke="#79c144" stroke-width="2"><g class="gs-puff"><circle cx="52" cy="44" r="9"/><circle cx="65" cy="37" r="12"/><circle cx="78" cy="44" r="8"/></g><g class="gs-puff gs-d1"><circle cx="142" cy="46" r="8"/><circle cx="154" cy="40" r="11"/><circle cx="166" cy="46" r="7"/></g><g class="gs-puff gs-d2"><circle cx="228" cy="44" r="10"/><circle cx="242" cy="37" r="13"/><circle cx="256" cy="44" r="9"/></g></g><text x="288" y="45" class="gs-count">×14</text></svg>',
  'stink-party': '<svg viewBox="0 0 320 72" aria-hidden="true"><g class="gs-wobble"><g fill="#cfe39a" stroke="#79c144" stroke-width="2"><ellipse cx="160" cy="44" rx="64" ry="19"/><ellipse cx="126" cy="34" rx="26" ry="14"/><ellipse cx="168" cy="29" rx="30" ry="16"/><ellipse cx="200" cy="36" rx="22" ry="12"/></g><g fill="#8e6cc8"><circle class="gs-bug" cx="136" cy="40" r="5.5"/><circle class="gs-bug gs-d1" cx="163" cy="31" r="4.5"/><circle class="gs-bug gs-d2" cx="188" cy="42" r="5.5"/></g><g fill="#3d2b5c"><circle cx="134" cy="38" r="1.2"/><circle cx="138" cy="38" r="1.2"/><circle cx="186" cy="40" r="1.2"/><circle cx="190" cy="40" r="1.2"/></g></g></svg>',
  'goo-fill': '<svg viewBox="0 0 320 72" aria-hidden="true"><rect class="gs-goo" x="143" y="27" width="34" height="36" rx="6" fill="#8fd14f"/><g fill="#cdeea4"><circle class="gs-bubble" cx="153" cy="52" r="3"/><circle class="gs-bubble gs-d1" cx="165" cy="56" r="2.4"/></g><path d="M153 12h14v10l5 7v30a7 7 0 0 1-7 7h-10a7 7 0 0 1-7-7V29l5-7z" fill="rgba(255,255,255,.35)" stroke="#7a9bb0" stroke-width="2.5"/><rect x="150" y="6" width="20" height="7" rx="3" fill="#7a9bb0"/><text x="196" y="45" class="gs-count">1.5 L</text></svg>',
  'pink-sweat': '<svg viewBox="0 0 320 72" aria-hidden="true"><g class="gs-sun"><circle cx="278" cy="17" r="8" fill="#f5b53f"/><g stroke="#d98a16" stroke-width="2.5" stroke-linecap="round"><path d="M278 3v4M278 27v4M264 17h-4M292 17h4M268 7l-2.8-2.8M288 7l2.8-2.8M268 27l-2.8 2.8M288 27l2.8 2.8"/></g></g><path d="M40 67Q60 24 160 24Q260 24 280 67Z" fill="#93a1ad" stroke="#6e7c88" stroke-width="2.5"/><g fill="#f191b8" stroke="#d95f92" stroke-width="1.8"><circle class="gs-bead" cx="126" cy="28" r="4"/><circle class="gs-bead gs-d1" cx="166" cy="25" r="4.6"/><circle class="gs-bead gs-d2" cx="205" cy="29" r="3.6"/></g></svg>',
  'splat-cycle': '<svg viewBox="0 0 320 72" aria-hidden="true"><circle cx="66" cy="36" r="14" fill="#d94f4f"/><circle cx="66" cy="36" r="6.5" fill="#f0a3a3"/><path d="M88 36h20m0 0-6-6m6 6-6 6" fill="none" stroke="#6c7789" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><g class="gs-splat"><circle cx="176" cy="36" r="15"/><circle cx="176" cy="17" r="6"/><circle cx="195" cy="25" r="5"/><circle cx="196" cy="45" r="6"/><circle cx="178" cy="54" r="5"/><circle cx="158" cy="48" r="6"/><circle cx="156" cy="26" r="5"/><circle cx="205" cy="36" r="3.4"/><circle cx="150" cy="38" r="3.2"/></g><path d="M222 36h20m0 0-6-6m6 6-6 6" fill="none" stroke="#6c7789" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="272" cy="36" r="11" fill="#8a5a2b"/><circle cx="268" cy="32" r="3.4" fill="#a9743f"/></svg>',
  'wax-shield': '<svg viewBox="0 0 320 72" aria-hidden="true"><g fill="#9aa5b1"><circle class="gs-dust" cx="66" cy="22" r="4"/><circle class="gs-dust gs-d1" cx="52" cy="38" r="5.5"/><circle class="gs-dust gs-d2" cx="68" cy="53" r="3.6"/></g><path d="M172 8l32 12v17c0 16-14 24-32 29-18-5-32-13-32-29V20z" fill="#f2b544" stroke="#c07f1d" stroke-width="2.5"/><path d="M172 20l20 7.5V37c0 10-8.5 15.5-20 19-11.5-3.5-20-9-20-19v-9.5z" fill="#f7cd72"/><path d="M172 30v14m-7-7h14" stroke="#c07f1d" stroke-width="3" stroke-linecap="round"/></svg>',
  'droplet': '<svg viewBox="0 0 320 72" aria-hidden="true"><path class="gs-drop" d="M160 0c4.5 6.5 7 10.5 7 15a7 7 0 1 1-14 0c0-4.5 2.5-8.5 7-15z" fill="#7fb2d9"/><path class="gs-tint" d="M149.5 42h21l-2.2 21.5a4.5 4.5 0 0 1-4.5 4h-7.6a4.5 4.5 0 0 1-4.5-4z"/><path d="M145 24h30l-3.6 40a6 6 0 0 1-6 5.4h-10.8a6 6 0 0 1-6-5.4z" fill="rgba(255,255,255,.35)" stroke="#7a9bb0" stroke-width="2.5"/></svg>',
  'tile-flip': '<svg viewBox="0 0 320 72" aria-hidden="true"><rect x="84" y="12" width="152" height="36" rx="11" fill="#f3c1cd"/><g><rect class="gs-tile" x="92" y="18" width="30" height="24" rx="5"/><rect class="gs-tile gs-d1" x="128" y="18" width="30" height="24" rx="5"/><rect class="gs-tile gs-d2" x="164" y="18" width="30" height="24" rx="5"/><rect class="gs-tile gs-d3" x="200" y="18" width="30" height="24" rx="5"/></g><g fill="#e58aa0"><circle class="gs-bubble" cx="120" cy="62" r="3.4"/><circle class="gs-bubble gs-d1" cx="168" cy="65" r="2.6"/><circle class="gs-bubble gs-d2" cx="208" cy="61" r="3"/></g></svg>',
};

function grossScene(key) {
  if (!key || !Object.prototype.hasOwnProperty.call(GROSS_SCENES, key)) return '';
  return `<div class="gross-scene gross-scene--${escapeHTML(key)}" aria-hidden="true">${GROSS_SCENES[key]}</div>`;
}

function questionMarkup(q, options, time, untimed = false) {
  const tag = q.c !== undefined ? APP_CATS[q.c] : 'Recall practice';
  return `<div class="question-context">${escapeHTML(tag)}${q.l !== undefined ? ` <span>· ${LEVELS[q.l]}</span>` : ''}</div>
    <section class="question-card">${grossScene(q.gross)}<div class="question-text">${escapeHTML(q.q)}${q.flagCountry ? canonFlagMarkup(q.flagCountry, 'canon-flag-question') : ''}</div>${untimed ? '<div class="timer-track untimed"><span>No clock — take as long as you need</span></div>' : `<div class="timer-track"><i id="questionTimer"></i><span id="questionTime">${time.toFixed(1)}s</span></div>`}</section>
    <div class="answer-grid">${options.map((option) => `<button class="answer-option" data-answer="${escapeHTML(option)}">${escapeHTML(option)}</button>`).join('')}</div>`;
}

function ask(q, { title, time = 15, extra = '', description = '', done, source = title || 'Practice', active = 'drills', musicMode = 'speed', untimed = false }) {
  const options = shuffle([q.a, ...(q.w || [])]).slice(0, 4);
  show(`${screenHeader(title || 'Practice', description || extra, 'home')}${description && extra ? `<div class="question-context session-context">${escapeHTML(extra)}</div>` : ''}${questionMarkup(q, options, time, untimed)}`, active, musicMode);
  bind({});
  if (q.flagCountry) bindCanonFlagImages();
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

function dailyCanonTarget() {
  // The daily Canon step rotates through every course in 10-card segments,
  // advancing one segment per day (day-of-year), so it never serves the same
  // cards two days running and cycles all 17 courses over time. Derived only
  // from the local calendar date, so the target is stable all day.
  const segments = [];
  for (const course of CANON_COURSES) {
    for (let start = 0; start < course.entries.length; start += 10) segments.push({ id: course.id, start });
  }
  const now = new Date();
  const dayOfYear = Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(now.getFullYear(), 0, 0)) / 86400000);
  return segments[(dayOfYear - 1) % segments.length];
}

function home() {
  const daily = dailyState();
  const steps = [
    { key: 'canon', title: 'The Canon', detail: 'Study one list, one card at a time', icon: 'book', go: 'todayCanon' },
    { key: 'misses', title: 'Miss Deck', detail: 'Review your missed questions · ~4 min', icon: 'drills', go: 'todayMisses' },
    { key: 'pavlov', title: 'Pavlov Sprint', detail: `One hint, four seconds. No thinking. · ${LEVELS[store.level]}`, icon: 'timer', go: 'todayPavlov' },
  ];
  const doneCount = steps.filter((step) => daily.steps[step.key]).length;
  const firstTodo = steps.find((step) => !daily.steps[step.key]);
  const totalAttempts = store.stats.reduce((sum, row) => sum + row.n, 0);
  const completionIds = new Set(store.courseCompleted);
  const categories = APP_CATS.map((name, ci) => {
    const qs = BANK.filter((q) => q.c === ci);
    const completed = qs.filter((q) => completionIds.has(q.id)).length;
    const icons = ['globe', 'history', 'flask', 'literature', 'arts', 'sports', 'match', 'spark'];
    return `<button class="course-row cat-${ci}" data-go="category" data-arg="${ci}"><span class="course-row-icon cat-${ci}">${icon(icons[ci], 22)}</span><span class="course-row-main"><b>${name}</b><span class="course-progress"><i style="width:${qs.length ? completed / qs.length * 100 : 0}%"></i></span></span><span class="course-fraction">${completed}/${qs.length} Qs</span></button>`;
  }).join('');
  const bankChips = BANK_RANGES.map(([start, end], i) => {
    const total = end - start + 1;
    let done = 0;
    for (let id = start; id <= end; id++) if (completionIds.has(id)) done++;
    return `<button class="level-chip-option bank-chip ${store.banks.includes(i) ? 'selected' : ''}" data-bank="${i}">Bank ${i + 1} <small>${Math.round(done / total * 100)}%</small></button>`;
  }).join('');
  show(`<header class="home-top"><div class="brand-title"><span class="brand-title-text">Trivia <span>Trainer</span></span></div>
      <div class="home-tools"><div class="streak-chip"><span class="flame">♨</span>${store.streak.count ? `${store.streak.count}-day streak` : 'Start a streak'}</div>
      <label class="level-chip"><span>Level:</span><select id="levelSelect" aria-label="Difficulty">${LEVELS.map((level, i) => `<option value="${i}" ${store.level === i ? 'selected' : ''}>${level}</option>`).join('')}</select><span>▾</span></label></div>
      <div class="home-hero"><span class="hero-badge"><img src="assets/sampson-badge.png" alt="Trivia Trainer mascot"></span><p class="home-headline">Train like the <b>champions</b> train.</p></div>
    </header>
    ${championQuote('home')}
    <section class="today-card"><div class="today-head"><span>TODAY’S TRAINING</span><b>${doneCount} of 3 done</b></div>
      ${steps.map((step, i) => {
        const done = daily.steps[step.key];
        const isNext = !done && firstTodo?.key === step.key;
        return `<button class="today-row ${done ? 'is-done' : ''} ${isNext ? 'is-next' : ''}" data-go="${step.go}"><span class="step-number">${i + 1}</span><span class="step-check">${done ? icon('check', 17) : ''}</span><span class="today-label"><b>${step.title}</b><small>${step.detail}</small></span>${step.key === 'misses' ? '<span class="start-link">Start ›</span>' : isNext ? '<span class="next-pill">NEXT</span>' : ''}<span class="today-chevron">›</span></button>`;
      }).join('')}
      ${doneCount === 3 ? '<div class="loop-complete">Today’s loop is complete. Nice work.</div>' : ''}
    </section>
    <section class="bank-section"><div class="section-label-row"><h2>QUESTION BANKS</h2></div>
      <div class="bank-picker"><div class="level-chips bank-chips"><button class="level-chip-option ${store.banks.length === BANK_RANGES.length ? 'selected' : ''}" id="bankAll">All</button>${bankChips}</div><p class="bank-note">Pick a bank and master it — or add banks together.</p></div>
    </section>
    <section class="home-tools-section"><div class="section-label-row"><h2>YOUR TOOLS</h2></div><div class="tool-list">
      <button class="tool-row" data-go="misses"><span class="tool-icon">${icon('drills', 20)}</span><span><b>Miss Deck</b><small>Every question you miss becomes a flashcard until you own it.</small></span>${icon('arrow', 17)}</button>
      <button class="tool-row" data-go="buzzer"><span class="tool-icon">${icon('timer', 20)}</span><span><b>Buzzer Trainer</b><small>Buzz as soon as you know it — a wrong buzz loses the clue.</small></span>${icon('arrow', 17)}</button>
      <button class="tool-row" data-go="accuracy"><span class="tool-icon">${icon('chart', 20)}</span><span><b>Accuracy</b><small>See which subjects cost you the most points.</small></span>${icon('arrow', 17)}</button>
    </div></section>
    <section class="courses-section"><div class="section-label-row"><h2>SOLO QUIZ — BY CATEGORY</h2><button data-go="allCourses">All ›</button></div><div class="course-list">${categories}</div></section>
    <div class="home-summary">${totalAttempts ? `${totalAttempts} answers practiced` : 'Start small. Keep showing up.'}</div>
    <div class="ads-note">A note on ads: Trivia Trainer is free with light ads to help keep the lights on. Prefer none? There's a one-time $2.99 remove-ads option in the Android app. No subscriptions, ever.</div>
    <div class="ads-note">Get the app: Trivia Trainer is free on <a href="https://play.google.com/store/apps/details?id=com.nelsonapp.triviatrainer" target="_blank" rel="noopener">Google Play for Android</a>. On an iPhone? There's no App Store version — this web version is the iPhone version. Tap Share, then “Add to Home Screen,” and it works like an app.</div>`, 'home', 'hub');
  bind({
    todayCanon: () => { const target = dailyCanonTarget(); studySession(target.id, target.start, 10, true); },
    todayMisses: () => misses(),
    todayPavlov: () => pavlov(),
    category,
  });
  const picker = document.getElementById('levelSelect');
  if (picker) picker.onchange = () => { store.level = Number(picker.value); save(); home(); };
  app.querySelectorAll('[data-bank]').forEach((chip) => (chip.onclick = () => {
    const bank = Number(chip.dataset.bank);
    if (store.banks.includes(bank) && store.banks.length === 1) {
      const note = document.querySelector('.bank-note');
      if (note) note.textContent = 'Pick at least one bank — your games draw from the banks you select.';
      return;
    }
    store.banks = store.banks.includes(bank) ? store.banks.filter((i) => i !== bank) : [...store.banks, bank].sort((a, b) => a - b);
    save();
    home();
  }));
  const allChip = document.getElementById('bankAll');
  if (allChip) allChip.onclick = () => { store.banks = BANK_RANGES.map((_, i) => i); save(); home(); };
}

function allCourses() {
  const completionIds = new Set(store.courseCompleted);
  const rows = APP_CATS.map((name, ci) => {
    const questions = BANK.filter((q) => q.c === ci);
    const completed = questions.filter((q) => completionIds.has(q.id)).length;
    const glyph = ['globe', 'history', 'flask', 'literature', 'arts', 'sports', 'match', 'spark'][ci];
    return `<button class="course-row cat-${ci}" data-go="category" data-arg="${ci}"><span class="course-row-icon cat-${ci}">${icon(glyph, 22)}</span><span class="course-row-main"><b>${name}</b><span class="course-progress"><i style="width:${questions.length ? completed / questions.length * 100 : 0}%"></i></span></span><span class="course-fraction">${completed}/${questions.length} Qs</span></button>`;
  }).join('');
  show(`${screenHeader('Category courses', 'Completion tracks answered questions.')}
    <div class="course-list all-course-list">${rows}</div>`, 'drills', 'hub');
  bind({ category });
}

function category(arg) {
  const ci = Number(arg);
  if (!Number.isInteger(ci) || ci < 0 || ci >= APP_CATS.length) return drills();
  const qs = BANK.filter((q) => q.c === ci);
  const levels = LEVELS.map((level, li) => `<button class="level-row" data-go="solo" data-arg="${ci},${li}"><span class="level-index">0${li + 1}</span><span><b>${level}</b><small>${(li + 1) * 200} practice points per correct answer</small></span>${icon('arrow', 19)}</button>`).join('');
  const completed = qs.filter((q) => store.courseCompleted.includes(q.id)).length;
  const mapGames = APP_CATS[ci].toLowerCase() === 'geography' ? `<section class="map-game-entries"><div class="content-eyebrow">MAP GAMES</div>
      <button class="world-entry-card" data-go="worldMap"><span class="world-entry-orb" aria-hidden="true">◎</span><span class="world-entry-copy"><b>World Map</b><small>Find the blank country on the globe</small></span><span class="world-entry-link">Start ›</span></button>
      <button class="world-entry-card state-entry-card" data-go="stateMap"><span class="world-entry-orb" aria-hidden="true">US</span><span class="world-entry-copy"><b>US States</b><small>Find the blank state on the globe</small></span><span class="world-entry-link">Start ›</span></button>
    </section>` : '';
  const grossCard = ci === CATS.length ? `<button class="gross-card" data-go="grossRun"><span class="gross-splat" aria-hidden="true">${GROSS_SPLAT_ICON}</span><span class="gross-card-copy"><b>The Gross Corner</b><small>${BANK.filter((q) => q.gross).length} disgusting-but-true questions</small></span><span class="gross-card-link">Start ›</span></button>` : '';
  show(`${screenHeader(APP_CATS[ci], 'Category course')}
    ${championQuote(CATEGORY_QUOTE_KEYS[ci])}
    <section class="category-intro cat-${ci}"><div class="category-symbol cat-${ci}">${icon(['globe', 'history', 'flask', 'literature', 'arts', 'sports', 'match', 'spark'][ci], 29)}</div><div><b>${completed}/${qs.length} completed</b><span>Course progress · completion only</span></div><div class="mini-progress"><i style="width:${qs.length ? completed / qs.length * 100 : 0}%"></i></div></section>
    ${mapGames}
    ${grossCard}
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
  let index = 0, score = 0, streak = 0, bestStreak = 0, correctCount = 0;
  const next = () => {
    if (index >= questions.length) {
      store.best = Math.max(store.best, score);
      save();
      return resultScreen('Solo Quiz', `<div class="result-number">${score}</div><p>points earned · best streak ${bestStreak}</p><small>Personal best ${store.best}</small>`, () => runSolo(arg, untimed), 'drills', correctCount >= Math.ceil(questions.length * 0.7));
    }
    const q = questions[index++];
    ask(q, { title: 'Solo Quiz', time: 15, untimed, extra: `${index} of ${questions.length} · ${score} points · streak ${streak}`, description: 'Questions by category, at your speed.', source: 'Solo Quiz', active: 'drills', done: (correct) => {
      if (correct) { correctCount++; streak++; bestStreak = Math.max(bestStreak, streak); score += (q.l + 1) * 200 * (streak >= 3 ? 2 : 1); }
      else streak = 0;
      next();
    } });
  };
  next();
}

function runGross() {
  const questions = shuffle(BANK.filter((q) => q.gross));
  if (!questions.length) return category(CATS.length);
  let index = 0, score = 0, streak = 0, bestStreak = 0, correctCount = 0;
  const next = () => {
    if (index >= questions.length) {
      store.best = Math.max(store.best, score);
      save();
      return resultScreen('The Gross Corner', `<div class="result-number">${score}</div><p>points earned · best streak ${bestStreak}</p><small>Personal best ${store.best}</small>`, runGross, 'drills', correctCount >= Math.ceil(questions.length * 0.7));
    }
    const q = questions[index++];
    ask(q, { title: 'The Gross Corner', time: 15, extra: `${index} of ${questions.length} · ${score} points · streak ${streak}`, description: 'Disgusting-but-true Fun Facts.', source: 'Gross Corner', active: 'drills', done: (correct) => {
      if (correct) { correctCount++; streak++; bestStreak = Math.max(bestStreak, streak); score += (q.l + 1) * 200 * (streak >= 3 ? 2 : 1); }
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
  const questions = shuffle(APP_CATS.flatMap((_, ci) => shuffle(bankPool((q) => q.c === ci)).slice(0, 2)));
  const runStats = APP_CATS.map(() => ({ r: 0, n: 0 }));
  let index = 0, score = 0, streak = 0, bestStreak = 0;
  const next = () => {
    if (index >= questions.length) {
      const rowFor = (ci) => `<div><span>${escapeHTML(APP_CATS[ci])}</span><b>${runStats[ci].r} of ${runStats[ci].n} right</b></div>`;
      const weak = APP_CATS.map((_, ci) => ci).filter((ci) => runStats[ci].n && runStats[ci].r / runStats[ci].n < 0.7);
      const strong = APP_CATS.map((_, ci) => ci).filter((ci) => runStats[ci].n && runStats[ci].r / runStats[ci].n >= 0.7);
      const listBlock = (title, list, emptyText) => `<div class="scoreboard mixed-list ${title === 'Study up on' ? 'study-up' : 'you-know'}"><h3>${title}</h3>${list.length ? list.map(rowFor).join('') : `<div><span>${emptyText}</span><b></b></div>`}</div>`;
      return resultScreen('Mixed Run', `<div class="result-number">${score}</div><p>points earned · best streak ${bestStreak}</p>${listBlock('Study up on', weak, 'Nothing here — strong run.')}${listBlock('You know these', strong, 'Not yet — keep at it.')}<small>Misses from this run are saved in your Miss Deck.</small>`, () => runMixed(untimed), 'drills', runStats.reduce((sum, row) => sum + row.r, 0) >= Math.ceil(questions.length * 0.7));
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
    flags: 'Country flag images — identify each one from memory.',
    oscars: 'Every Best Picture winner, year by year.',
    novels: 'The classic books and who wrote them.',
    operas: 'The great operas and who composed them.',
    mythology: 'Gods and heroes from Greek and Norse stories.',
    religions: 'Founders, holy books, and holidays of the major religions.',
    'state-capitals': 'Every state and its capital, coast to coast.',
    'word-origins': 'Where everyday words really come from.',
    'hits-60s': 'Every Billboard #1 of the sixties, song to singer.',
    'hits-70s': 'Every Billboard #1 of the seventies, song to singer.',
    'hits-80s': 'Every Billboard #1 of the eighties, song to singer.',
    composers: 'The great composers and the works you know them by.',
    grammy: 'Every Album of the Year winner, year by year.',
  };
  const courseIcons = { presidents: 'book', capitals: 'globe', shakespeare: 'literature', elements: 'flask', flags: 'globe', oscars: 'arts', novels: 'literature', operas: 'arts', mythology: 'history', religions: 'book', 'state-capitals': 'globe', 'word-origins': 'literature', 'hits-60s': 'spark', 'hits-70s': 'spark', 'hits-80s': 'spark', composers: 'arts', grammy: 'spark' };
  const cards = CANON_COURSES.map((course) => {
    const mastered = new Set(store.canonMastery[course.id] || []);
    const progress = Math.round(mastered.size / course.entries.length * 100);
    const title = course.id === 'shakespeare' ? 'Shakespeare' : course.name;
    return `<button class="canon-course-card cat-${course.category}" data-go="canonDetail" data-arg="${course.id}"><span class="course-icon cat-${course.category}">${icon(courseIcons[course.id] || 'book', 23)}</span><span class="canon-course-copy"><b>${title}</b><small>${descriptions[course.id] || ''}</small><span class="small-progress"><i style="width:${progress}%"></i></span></span><span class="canon-course-count">${mastered.size}/${course.entries.length} mastered</span></button>`;
  }).join('');
  show(`${screenHeader('The Canon', 'The facts champions memorize cold: presidents, capitals, Shakespeare, element symbols, flags, and more.')}
    ${championQuote('canon')}
    <div class="content-eyebrow canon-courses-label">COURSES</div>
    <div class="canon-course-list">${cards}</div>`, 'canon', 'study');
  bind({});
}

function canonDetail(id) {
  const course = CANON_COURSES.find((item) => item.id === id);
  if (!course) return canonCourses();
  if (id === 'flags' && !countryFlagCodes) {
    show(`${screenHeader('Country Flags', 'Getting the flag images ready…', 'canon')}`, 'canon', 'study');
    bind({});
    ensureCountryFlagCodes().then(() => canonDetail(id));
    return;
  }
  const mastered = new Set(store.canonMastery[id] || []);
  const current = Math.min(course.entries.length - 1, Math.max(0, Number(store.canonCurrent[id] ?? course.entries.findIndex((entry) => !mastered.has(entry.id)) ?? 0)));
  const entry = course.entries[current];
  const progress = Math.round(mastered.size / course.entries.length * 100);
  const remaining = course.entries.length - mastered.size;
  const courseTitle = course.name;
  const courseSubtitle = id === 'presidents' ? `All ${course.entries.length} presidents, in order — ${mastered.size} of ${course.entries.length} mastered so far.` : id === 'flags' ? 'Look at the flag and name its country.' : course.subtitle;
  const line = course.entries.map((item, i) => {
    const status = mastered.has(item.id) ? `<span class="line-badge mastered">${icon('check', 14)}</span>` : i === current ? '<span class="line-badge studying">STUDYING</span>' : i === current + 1 ? '<span class="line-badge upcoming">UP NEXT</span>' : '';
    const lineName = id === 'flags' ? `Flag card ${String(i + 1).padStart(2, '0')}` : item.front;
    return `<div class="canon-line ${i === current ? 'current' : ''} ${i > current + 2 ? 'further' : ''}"><span class="line-number">${String(i + 1).padStart(2, '0')}</span><span class="line-name">${escapeHTML(lineName)}</span><span class="line-date">${escapeHTML(item.date)}</span>${status}</div>`;
  }).join('');
  const studyPreview = id === 'flags'
    ? `${canonFlagMarkup(entry.answer, 'canon-flag-preview')}<div class="study-meta">National flag · Country hidden until the card opens</div><p>Study the image, then reveal the country on the card.</p>`
    : `<h2>${escapeHTML(entry.front)}</h2><div class="study-meta">${escapeHTML(entry.date)}${entry.meta ? ` · ${escapeHTML(entry.meta)}` : ''} · Answer hidden until the card opens</div><p>Study the prompt, then open the card to reveal the answer.</p>`;
  show(`${screenHeader(courseTitle, courseSubtitle, 'canon')}
    <section class="canon-overview"><div class="progress-ring" style="--progress:${progress}%"><div><b>${mastered.size}/${course.entries.length}</b><span>mastered</span></div></div><div class="canon-message"><h2>${remaining ? `${remaining} to learn.` : 'List mastered.'}</h2><p>${remaining ? 'Keep moving through the line. Short reviews add up.' : 'Every card in this course is locked in.'}</p></div></section>
    <section class="study-preview"><div class="study-kicker">NOW STUDYING · NO. ${String(current + 1).padStart(2, '0')}</div>${studyPreview}</section>
    <div class="canon-actions"><button class="button button-primary" data-go="study" data-arg="${id},0,${course.entries.length}"><b>Study cards</b><small>${id === 'presidents' ? 'Flip all 47 in order' : `Flip all ${course.entries.length} in order`}</small></button><button class="button button-navy" data-go="mastery" data-arg="${id}"><b>Mastery drill</b><small>Quiz to mark mastered</small></button></div>
    <p class="quiet-note">Misses from the drill go to your Miss Deck.</p>
    <section class="line-section"><div class="line-heading"><h3>${id === 'presidents' ? `THE LINE, SO FAR — ${mastered.size} OF 47 MASTERED` : `${escapeHTML(course.name.toUpperCase())} — ${mastered.size} OF ${course.entries.length} MASTERED`} </h3><button data-go="allLine">All ${course.entries.length} ›</button></div><div class="canon-line-list">${line}</div></section>`, 'canon', 'study');
  bind({
    study: (arg) => { const [courseId, start, limit] = String(arg).split(','); studySession(courseId, Number(start), Number(limit)); },
    mastery: (arg) => masteryDrill(arg),
    allLine: () => document.querySelector('.canon-line-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
  });
  if (id === 'flags') bindCanonFlagImages();
}

function studySession(id, start = 0, limit = 10, isDaily = false) {
  const course = CANON_COURSES.find((item) => item.id === id);
  if (!course) return canonCourses();
  if (id === 'flags' && !countryFlagCodes) {
    show(`${screenHeader('Study cards', 'Getting the flag images ready…', 'canonDetail', id)}`, 'canon', 'study');
    bind({});
    ensureCountryFlagCodes().then(() => studySession(id, start, limit, isDaily));
    return;
  }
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
    const studyQuestion = { q: id === 'flags' ? 'Name the country shown on this flag.' : entry.front, a: entry.answer, c: course.category, missId: `canon-study:${course.id}:${entry.id}`, source: `The Canon · ${course.name}`, ...(id === 'flags' ? { flagCountry: entry.answer } : {}) };
    const cardFront = id === 'flags' ? canonFlagMarkup(entry.answer, 'canon-flag-card-front') : `<b>${escapeHTML(entry.front)}</b>`;
    show(`${screenHeader('Study cards', `${course.name} · ${step + 1} of ${max}`, 'canonDetail', id)}
      <div class="study-session-progress"><span>Card ${step + 1} of ${max}</span><span>${Math.round(step / max * 100)}% through</span></div><div class="wide-progress"><i style="width:${step / max * 100}%"></i></div>
      <button class="flashcard ${revealed ? 'flipped' : ''}" id="flashcard"><span class="study-kicker">${revealed ? 'ANSWER' : 'PROMPT'}</span>${revealed ? `<b>${escapeHTML(entry.answer)}</b><small>${escapeHTML(entry.date)} · ${escapeHTML(entry.meta || course.name)}</small><p>${escapeHTML(entry.detail)}</p>` : `${cardFront}<small>Tap reveal when you have a recall.</small>`}</button>
      ${revealed ? `<div class="recall-actions"><button class="button button-again" data-go="studyAgain">Again<small>Add it to the Miss Deck</small></button><button class="button button-navy" data-go="studyGood">Got it<small>Next card</small></button></div>` : '<button class="button button-navy full-button" data-go="reveal">Reveal answer</button>'}
      <button class="text-button" data-go="canonDetail" data-arg="${id}">Return to course</button>`, 'canon', 'study');
    bind({
      reveal: () => { revealed = true; render(); },
      studyAgain: () => { record(studyQuestion, false, `The Canon · ${course.name}`); step++; revealed = false; render(); },
      studyGood: () => { record(studyQuestion, true, `The Canon · ${course.name}`); if (!store.canonStudied[id]) store.canonStudied[id] = []; if (!store.canonStudied[id].includes(entry.id)) store.canonStudied[id].push(entry.id); store.canonCurrent[id] = (index + 1) % entries.length; save(); step++; revealed = false; render(); },
    });
    if (id === 'flags') bindCanonFlagImages();
    const card = document.getElementById('flashcard');
    if (card && !revealed) card.onclick = () => { revealed = true; render(); };
  };
  render();
}

function masteryDrill(id) {
  const course = CANON_COURSES.find((item) => item.id === id);
  if (!course) return canonCourses();
  if (id === 'flags' && !countryFlagCodes) {
    show(`${screenHeader('Mastery drill', 'Getting the flag images ready…', 'canonDetail', id)}`, 'canon', 'study');
    bind({});
    ensureCountryFlagCodes().then(() => masteryDrill(id));
    return;
  }
  let mastered = new Set(store.canonMastery[id] || []);
  let pool = shuffle(course.entries.filter((entry) => !mastered.has(entry.id))).slice(0, 6);
  if (!pool.length) return resultScreen('Mastery drill', '<div class="result-number">✓</div><p>This course is mastered.</p>', () => canonDetail(id), 'canon', true);
  let index = 0, correctCount = 0;
  const next = () => {
    if (index >= pool.length) {
      store.canonMastery[id] = [...mastered]; save();
      return resultScreen('Mastery drill', `<div class="result-number">${correctCount}/${pool.length}</div><p>answers correct · ${mastered.size}/${course.entries.length} mastered</p>`, () => canonDetail(id), 'canon', correctCount >= Math.ceil(pool.length * 0.7));
    }
    const entry = pool[index++];
    const answerChoices = [...new Set(course.entries.map((item) => item.answer).filter((answer) => answer !== entry.answer))];
    const q = { q: id === 'flags' ? 'Which country does this flag belong to?' : entry.front, a: entry.answer, w: shuffle(answerChoices).slice(0, 3), c: course.category, missId: `canon-drill:${course.id}:${entry.id}`, source: `The Canon · ${course.name}`, ...(id === 'flags' ? { flagCountry: entry.answer } : {}) };
    ask(q, { title: 'Mastery drill', time: 12, extra: `${course.name} · ${index} of ${pool.length}`, source: `The Canon · ${course.name}`, active: 'canon', musicMode: 'study', done: (ok) => {
      if (ok) { mastered.add(entry.id); store.canonMastery[id] = [...mastered]; store.canonCurrent[id] = course.entries.findIndex((item) => !mastered.has(item.id)); correctCount++; save(); }
      next();
    } });
  };
  next();
}

function misses(categoryIndex = null) {
  const allItems = allMisses();
  const items = (categoryIndex === null ? allItems : allItems.filter((entry) => entry.c === categoryIndex)).map((entry) => {
    const isFlagCourse = entry.source?.includes('Country Flags');
    return entry.flagCountry || !isFlagCourse ? entry : { ...entry, q: 'Which country does this flag belong to?', flagCountry: entry.a };
  });
  if (items.some((entry) => entry.flagCountry) && !countryFlagCodes) {
    show(`${screenHeader('Miss Deck', 'Getting the flag images ready…')}`, 'drills', 'study');
    bind({});
    ensureCountryFlagCodes().then(() => misses(categoryIndex));
    return;
  }
  const now = Date.now();
  const todayDue = items.filter((item) => item.nextAt <= dayEnd()).length;
  const session = store.reviewSession;
  const dueNow = items.filter((item) => item.nextAt <= now && !session.reviewed.includes(item.key));
  const item = dueNow[0];
  if (!items.length) {
    show(`${screenHeader('Miss Deck', "Cards come back right before you'd forget them · ~4 min")}
      ${championQuote('missdeck')}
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
      ${championQuote('missdeck')}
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
    ${championQuote('missdeck')}
    <p class="mode-description">Every question you miss becomes a flashcard until you own it.</p>
    <section class="miss-count-panel"><div class="due-count"><b>${todayDue}</b><span>due today</span><i>·</i><b>${items.length}</b><span>in deck</span></div></section>
    <div class="miss-progress-row"><b>Card ${cardNumber} of ${todayDue}</b><div class="review-dots">${Array.from({ length: todayDue }, (_, i) => `<i class="${i < cardNumber ? 'filled' : ''}"></i>`).join('')}</div><span>${reviewedCount} reviewed</span></div>
    <section class="miss-card"><div class="miss-card-meta">Missed in ${escapeHTML(item.source)} · ${sourceDate}</div><div class="miss-question">${item.flagCountry ? canonFlagMarkup(item.flagCountry, 'canon-flag-miss') : escapeHTML(item.q)}</div><div class="miss-answer"><span>ANSWER</span><b>${escapeHTML(item.a)}</b></div></section>
    <div class="rating-title">How well did you know it?</div>
    <div class="rating-actions"><button class="rating-button again" data-rate="again"><b>Again</b><small>10 min</small></button><button class="rating-button good" data-rate="good"><b>Good</b><small>1 day</small></button><button class="rating-button easy" data-rate="easy"><b>Easy</b><small>3 days</small></button></div>`, 'drills', 'study');
  bind({});
  if (item.flagCountry) bindCanonFlagImages();
  app.querySelectorAll('[data-rate]').forEach((button) => {
    button.onclick = () => { saveReviewRating(item, button.dataset.rate); if (button.dataset.rate !== 'again') play('ok'); else play('bad'); misses(categoryIndex); };
  });
}

function pavlovItems(categoryIndex = null) {
  // Level drives Pavlov Sprint: triggers (f:'P') at the selected level,
  // from the selected banks. Fallback if that pool can't fill a
  // 10-question round: widen to all banks at the same level — levels
  // never mix to fill a round (smallest level pool, Trivia PhD, is 25,
  // so this always fills). Category focus rounds then top up with
  // same-level questions from other categories, after the category's
  // own (College has only 3-9 triggers per category). The 12 extra
  // TRIGGERS phrases carry no level tag, so they sit out level-filtered
  // rounds rather than being guessed into a level.
  const atLevel = (q) => q.f === 'P' && q.l === store.level && (categoryIndex === null || q.c === categoryIndex);
  let primary = bankRows().filter(atLevel);
  if (primary.length < 10) primary = BANK.filter(atLevel);
  let fill = [];
  if (primary.length < 10) {
    const used = new Set(primary.map((q) => q.id));
    fill = BANK.filter((q) => q.f === 'P' && q.l === store.level && !used.has(q.id));
  }
  const dress = (q) => ({ ...q, prompt: q.q, source: 'Pavlov Sprint' });
  return { primary: primary.map(dress), fill: fill.map(dress) };
}

function pavlov(categoryIndex = null, startNow = false) {
  if (!startNow && !store.pavlovGateSeen) {
    show(`${screenHeader('Pavlov Sprint', 'One hint, four seconds. No thinking.')}
      <section class="sprint-gate"><div class="gate-mark">4s</div><h2>One hint. Four seconds to answer.</h2><p>Misses go to your Miss Deck.</p><button class="button button-navy full-button" data-go="startSprint">Start sprint</button><small>The clock starts when you tap Start.</small></section>`, 'drills', 'speed');
    bind({ startSprint: () => { store.pavlovGateSeen = true; save(); pavlov(categoryIndex, true); } });
    return;
  }
  const { primary, fill } = pavlovItems(categoryIndex);
  const questions = [...shuffle(primary), ...shuffle(fill)].slice(0, 10);
  let index = 0, streak = 0, averageTimes = [], finished = false;
  const next = () => {
    if (index >= questions.length) {
      const average = averageTimes.length ? averageTimes.reduce((sum, item) => sum + item.seconds, 0) / averageTimes.length : 0;
      store.pavlovStats.bestAverage = store.pavlovStats.bestAverage === null ? average : Math.min(store.pavlovStats.bestAverage || average, average);
      save();
      markDaily('pavlov');
      return resultScreen('Pavlov Sprint', `<div class="result-number">${averageTimes.filter((x) => x.correct).length}/${questions.length}</div><p>correct · average recall ${average.toFixed(1)} seconds</p><small>Best run ${store.pavlovStats.bestStreak} in a row</small>`, () => pavlov(categoryIndex), 'drills', averageTimes.filter((x) => x.correct).length >= Math.ceil(questions.length * 0.7));
    }
    finished = false;
    const q = questions[index];
    const options = shuffle([q.a, ...q.w]).slice(0, 4);
    show(`${screenHeader('Pavlov Sprint', 'One hint, four seconds. No thinking.')}
      <div class="telemetry-row"><span class="telemetry-badge">Round <b>${index + 1}/${questions.length}</b></span><span class="telemetry-badge"><span class="flame">♨</span> Streak <b>${streak}</b></span><span class="telemetry-badge">Avg time <b>${averageTimes.length ? (averageTimes.reduce((a, b) => a + b.seconds, 0) / averageTimes.length).toFixed(1) : '—'} s</b></span></div>
      <div class="sprint-timer"><div class="sprint-track"><i id="sprintFill"></i><b id="sprintTime">4.0 s left</b></div><span>4-second clock</span></div>
      <section class="sprint-prompt"><span class="category-tag cat-${q.c}">${APP_CATS[q.c]}</span><p>${escapeHTML(q.prompt)}</p></section>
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
    let revealed = 1, buzzed = false, done = false, start = performance.now(), optionOrder = null;
    const clueWords = () => `${clue.clues.slice(0, revealed).map((text) => `<span class="read-text">${escapeHTML(text)}</span>`).join(' ')}<i class="reading-caret"></i>${clue.clues.slice(revealed).map((text) => `<span class="incoming-text">${escapeHTML(text)}</span>`).join(' ')}`;
    const renderWords = () => { const node = document.getElementById('clueReading'); if (node) node.innerHTML = clueWords(); };
    const averageBuzz = store.buzzerStats.buzzCount ? Math.round(store.buzzerStats.buzzTotalMs / store.buzzerStats.buzzCount) : null;
    show(`${screenHeader('Buzzer Trainer', `Speed round · ${APP_CATS[clue.c]}`)}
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
        optionWrap.innerHTML = (optionOrder || [q.a, ...q.w]).map((option) => `<button class="answer-option ${option === q.a ? 'correct-answer' : option === choice ? 'wrong-answer' : ''}" disabled>${escapeHTML(option)}</button>`).join('');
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
      optionOrder = shuffle([q.a, ...q.w]);
      document.getElementById('buzzerOptions').innerHTML = optionOrder.map((option) => `<button class="answer-option" data-buzz-answer="${escapeHTML(option)}">${escapeHTML(option)}</button>`).join('');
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

const MAP_GAMES = {
  world: {
    title: 'World Map', singular: 'country', plural: 'countries', dataType: 'world', idKey: 'cca2',
    runKey: 'worldRun', sizeKey: 'worldSetSize', difficultyKey: 'worldDifficulty', clockKey: 'worldClockMode',
    defaultSize: 15, sizes: [[5, 'Small'], [15, 'Medium'], [27, 'Extra Medium'], [60, 'Large'], [110, 'Extra Large'], [195, 'ULTIMATE']],
  },
  states: {
    title: 'US States', singular: 'state', plural: 'states', dataType: 'states', idKey: 'code',
    runKey: 'stateRun', sizeKey: 'stateSetSize', difficultyKey: 'stateDifficulty', clockKey: 'stateClockMode',
    defaultSize: 15, sizes: [[5, 'Small'], [15, 'Medium'], [30, 'Large'], [50, 'ULTIMATE']],
  },
};

function mapGame(type) {
  return MAP_GAMES[type] || MAP_GAMES.world;
}

function mapId(game, place) {
  const value = place?.[game.idKey];
  return game.dataType === 'world' ? String(value || '').toLowerCase() : String(value || '').toUpperCase();
}

function mapSizeLabel(game, size) {
  return game.sizes.find(([value]) => value === size)?.[1] || `${size}`;
}

function setupMap(type) {
  const game = mapGame(type);
  const run = store[game.runKey];
  const selectedSize = game.sizes.some(([size]) => size === Number(store[game.sizeKey])) ? Number(store[game.sizeKey]) : game.defaultSize;
  const selectedDifficulty = store[game.difficultyKey] === 'highest' ? 'highest' : 'standard';
  const selectedClock = store[game.clockKey] === 'think' ? 'think' : 'timed';
  const canResume = Boolean(run?.active && Array.isArray(run.placeIds) && run.placeIds.length);
  const resumeLabel = canResume ? `Resume · ${Math.min(Number(run.index || 0) + 1, run.placeIds.length)} of ${run.placeIds.length}` : '';
  const sizeChoices = game.sizes.map(([size, label]) => `<button class="world-set-choice ${selectedSize === size ? 'selected' : ''}" data-map-size="${size}" aria-pressed="${selectedSize === size}"><b>${label}</b><small>${size === 195 ? 'all countries' : size === 50 && type === 'states' ? 'all states' : `${size} ${game.plural}`}</small></button>`).join('');
  show(`${screenHeader(game.title, type === 'world' ? 'Find a blank country on the globe.' : 'Find a blank state on the globe.', 'play')}
    <section class="world-setup-card map-setup-card">
      <h2>Read the map. Name the ${game.singular}.</h2>
      <div class="content-eyebrow">CHOOSE A SET</div><div class="world-set-grid">${sizeChoices}</div>
      <div class="content-eyebrow">DIFFICULTY</div>
      <div class="map-difficulty-options" role="group" aria-label="Choose difficulty">
        <button class="map-difficulty-choice ${selectedDifficulty === 'standard' ? 'selected' : ''}" data-map-difficulty="standard" aria-pressed="${selectedDifficulty === 'standard'}"><b>Standard</b><small>Neighbor names show. One place is blank.</small></button>
        <button class="map-difficulty-choice ${selectedDifficulty === 'highest' ? 'selected' : ''}" data-map-difficulty="highest" aria-pressed="${selectedDifficulty === 'highest'}"><b>Highest</b><small>No map labels. Questions also use capitals, largest cities, and flags.</small></button>
      </div>
      <div class="content-eyebrow">CLOCK</div>
      <div class="world-clock-options" role="group" aria-label="Choose a clock">
        <button class="world-clock-choice ${selectedClock === 'timed' ? 'selected' : ''}" data-map-clock="timed" aria-pressed="${selectedClock === 'timed'}"><span class="world-choice-icon">15</span><span><b>Timed</b><small>15 seconds per question</small></span></button>
        <button class="world-clock-choice ${selectedClock === 'think' ? 'selected' : ''}" data-map-clock="think" aria-pressed="${selectedClock === 'think'}"><span class="world-choice-icon">∞</span><span><b>Time to Think</b><small>No clock</small></span></button>
      </div>
      <button class="button button-primary full-button" data-go="startMap">Start ${mapSizeLabel(game, selectedSize)} round · ${selectedSize}</button>
      ${canResume ? `<button class="button button-quiet full-button world-resume-button" data-go="resumeMap">${resumeLabel} ${game.plural}</button>` : ''}
    </section>
    <p class="world-setup-note">After each answer, learn the capital, largest city, and flag.</p>`, 'play', 'speed');
  bind({ startMap: () => startMapRound(type), resumeMap: () => startMapRound(type, true) });
  app.querySelectorAll('[data-map-size]').forEach((button) => (button.onclick = () => {
    store[game.sizeKey] = Number(button.dataset.mapSize);
    save();
    setupMap(type);
  }));
  app.querySelectorAll('[data-map-difficulty]').forEach((button) => (button.onclick = () => {
    store[game.difficultyKey] = button.dataset.mapDifficulty;
    save();
    setupMap(type);
  }));
  app.querySelectorAll('[data-map-clock]').forEach((button) => (button.onclick = () => {
    store[game.clockKey] = button.dataset.mapClock;
    save();
    setupMap(type);
  }));
}

function worldSetup() { setupMap('world'); }
function stateSetup() { setupMap('states'); }

function saveMapRun() {
  if (!mapRound) return;
  const game = mapGame(mapRound.type);
  store[game.runKey] = {
    active: true,
    placeIds: mapRound.questions.map((place) => mapId(game, place)),
    questionType: mapRound.currentQuestion?.type || null,
    answerOptions: mapRound.currentQuestion?.options.map((option) => ({ value: option.value, placeId: mapId(game, option.place) })) || null,
    setSize: mapRound.questions.length,
    difficulty: mapRound.difficulty,
    clockMode: mapRound.clockMode,
    index: mapRound.index,
    results: mapRound.results,
    answered: mapRound.answered,
    currentChoice: mapRound.currentChoice,
  };
  save();
}

async function startMapRound(type, resume = false) {
  const game = mapGame(type);
  const saved = store[game.runKey];
  const selectedDifficulty = store[game.difficultyKey] === 'highest' ? 'highest' : 'standard';
  const selectedClock = store[game.clockKey] === 'think' ? 'think' : 'timed';
  show(`${screenHeader(game.title, 'Getting the map ready…', 'play')}<section class="map-loading"><span class="map-loading-orb">◎</span><b>Preparing the ${game.plural}</b></section>`, 'play', 'speed');

  let places;
  try {
    places = await loadMapData(game.dataType);
  } catch (error) {
    show(`${screenHeader(game.title, 'Map data could not be loaded.', 'play')}<section class="map-loading"><b>${escapeHTML(error.message || 'Please try again.')}</b><button class="button button-navy full-button" data-go="mapSetup">Back to setup</button></section>`, 'play', 'speed');
    bind({ mapSetup: () => setupMap(type) });
    return;
  }

  const byId = new Map(places.map((place) => [mapId(game, place), place]));
  const savedPlaces = resume && saved?.active && Array.isArray(saved.placeIds) ? saved.placeIds.map((id) => byId.get(id)).filter(Boolean) : [];
  const restoring = savedPlaces.length === saved?.placeIds?.length && savedPlaces.length > 0;
  const setSize = restoring ? savedPlaces.length : (game.sizes.some(([size]) => size === Number(store[game.sizeKey])) ? Number(store[game.sizeKey]) : game.defaultSize);
  const questions = restoring ? savedPlaces : shuffle(places).slice(0, Math.min(setSize, places.length));
  mapRound = {
    type,
    questions,
    allPlaces: places,
    savedAnswerOptions: restoring && Array.isArray(saved.answerOptions) ? saved.answerOptions : null,
    savedQuestionType: restoring ? saved.questionType : null,
    difficulty: restoring ? (saved.difficulty === 'highest' ? 'highest' : 'standard') : selectedDifficulty,
    clockMode: restoring ? (saved.clockMode === 'think' ? 'think' : 'timed') : selectedClock,
    index: restoring ? Math.min(Math.max(0, Number(saved.index) || 0), questions.length - 1) : 0,
    results: restoring && Array.isArray(saved.results) ? saved.results : [],
    answered: restoring && Boolean(saved.answered),
    currentChoice: restoring ? saved.currentChoice ?? null : null,
    options: [],
    currentQuestion: null,
  };
  store[game.clockKey] = mapRound.clockMode;
  saveMapRun();

  const roundSubtitle = `${mapSizeLabel(game, questions.length)} · ${mapRound.difficulty === 'highest' ? 'Highest' : 'Standard'} · ${questions.length} ${game.plural}`;
  show(`${screenHeader(game.title, roundSubtitle, type === 'world' ? 'worldSetup' : 'stateSetup')}
    <section class="world-game-shell">
      <div class="world-round-top"><div class="world-round-copy"><b id="worldRoundCount"></b><span>${questions.length} ${game.plural}</span></div><span class="world-pace-pill" id="worldPacePill"></span></div>
      <div class="world-run-track"><i id="worldRunProgress"></i></div>
      <section class="world-stage" aria-label="Globe showing outlined places">
        <div class="world-globe-canvas" id="worldGlobe"></div>
        <div class="world-stage-heading" id="worldStageHeading"><span id="worldRegion"></span><small>${type === 'world' ? 'WORLD MAP' : 'US STATES'}</small></div>
        <section class="world-teach-card" id="worldTeachCard" aria-live="polite" hidden></section>
      </section>
      <section class="world-question-block">
        <div class="world-question-prompt" id="worldQuestionPrompt">______?</div>
        <div class="world-question-instruction" id="worldQuestionInstruction"></div>
        <div class="world-timer" id="worldTimer"><i id="worldTimerFill"></i><b id="worldTimerText">15.0</b></div>
        <div class="world-answer-grid" id="worldAnswerGrid"></div>
      </section>
    </section>`, 'play', 'speed');
  bind({ worldSetup, stateSetup });
  worldGlobeInstance = mountWorldGlobe(document.getElementById('worldGlobe'), game.dataType);
  renderMapQuestion();
}

function mapQuestionType() {
  if (mapRound.difficulty !== 'highest') return 'map';
  return ['map', 'capital', 'largestCity', 'flag'][mapRound.index % 4];
}

function makeMapQuestion(place, type, game, places) {
  let correctValue;
  let prompt;
  if (type === 'capital') {
    correctValue = place.capital;
    prompt = `What is the capital of ${place.name}?`;
  } else if (type === 'largestCity') {
    correctValue = place.largestCity;
    prompt = `What is the largest city in ${place.name}?`;
  } else if (type === 'flag') {
    correctValue = place.name;
    prompt = `Which flag belongs to ${place.name}?`;
  } else {
    correctValue = place.name;
    prompt = mapRound.difficulty === 'highest' ? `Which ${game.singular} is shown?` : '______?';
  }

  const field = type === 'capital' ? 'capital' : type === 'largestCity' ? 'largestCity' : null;
  let options;
  if (type === 'flag') {
    options = [place, ...shuffle(places.filter((item) => item.id !== place.id)).slice(0, 3)];
    options = shuffle(options).map((item) => ({ value: item.name, label: item.name, place: item }));
  } else if (field) {
    const candidates = shuffle(places.filter((item) => item[field] && item[field] !== correctValue));
    const values = new Set([correctValue]);
    options = [{ value: correctValue, label: correctValue, place }];
    for (const item of candidates) {
      const value = String(item[field]);
      if (!value || values.has(value)) continue;
      values.add(value);
      options.push({ value, label: value, place: item });
      if (options.length === 4) break;
    }
    options = shuffle(options);
  } else {
    options = [place, ...shuffle(places.filter((item) => item.id !== place.id)).slice(0, 3)]
      .map((item) => ({ value: item.name, label: item.name, place: item }));
    options = shuffle(options);
  }

  return {
    type,
    prompt,
    correctValue: String(correctValue ?? place.name),
    options,
    missId: `map-${mapRound.type}-${mapId(game, place)}-${type}`,
  };
}

function flagImageUrl(game, place, width = 160) {
  if (game.dataType === 'world') return `assets/flags/w${width}/${mapId(game, place)}.png`;
  return `assets/flags/states/us-${mapId(game, place).toLowerCase()}.svg`;
}

function setFlagFallbacks(root) {
  root.querySelectorAll('.world-flag-image').forEach((image) => {
    image.onerror = () => {
      image.hidden = true;
      const fallback = image.parentElement?.querySelector('.world-flag-fallback');
      if (fallback) fallback.hidden = false;
    };
  });
}

function renderMapQuestion() {
  if (!mapRound) return;
  if (timerId) clearInterval(timerId);
  timerId = 0;
  const game = mapGame(mapRound.type);
  const place = mapRound.questions[mapRound.index];
  const roundCount = document.getElementById('worldRoundCount');
  const progress = document.getElementById('worldRunProgress');
  const region = document.getElementById('worldRegion');
  const stageHeading = document.getElementById('worldStageHeading');
  const pacePill = document.getElementById('worldPacePill');
  const prompt = document.getElementById('worldQuestionPrompt');
  const instruction = document.getElementById('worldQuestionInstruction');
  const timer = document.getElementById('worldTimer');
  const answerGrid = document.getElementById('worldAnswerGrid');
  const teachCard = document.getElementById('worldTeachCard');
  const stage = document.querySelector('.world-stage');
  if (!place || !roundCount || !progress || !region || !stageHeading || !pacePill || !prompt || !instruction || !timer || !answerGrid || !teachCard || !stage) return;

  const type = mapRound.savedQuestionType || mapQuestionType();
  const choicesPool = mapRound.allPlaces || mapRound.questions;
  mapRound.currentQuestion = makeMapQuestion(place, type, game, choicesPool);
  if (Array.isArray(mapRound.savedAnswerOptions) && mapRound.savedAnswerOptions.length) {
    const byId = new Map(choicesPool.map((item) => [mapId(game, item), item]));
    mapRound.currentQuestion.options = mapRound.savedAnswerOptions.map((savedOption) => {
      const optionPlace = byId.get(savedOption.placeId) || place;
      return { value: savedOption.value, label: type === 'flag' ? optionPlace.name : savedOption.value, place: optionPlace };
    });
  }
  mapRound.savedQuestionType = null;
  mapRound.savedAnswerOptions = null;
  mapRound.options = mapRound.currentQuestion.options;
  const questionNumber = mapRound.index + 1;
  roundCount.textContent = `${game.singular[0].toUpperCase()}${game.singular.slice(1)} ${questionNumber} of ${mapRound.questions.length}`;
  progress.style.width = `${mapRound.index / mapRound.questions.length * 100}%`;
  region.textContent = mapRound.type === 'world' ? (place.region || '').toUpperCase() : 'UNITED STATES';
  stageHeading.hidden = mapRound.difficulty === 'highest';
  pacePill.textContent = mapRound.clockMode === 'think' ? 'TIME TO THINK' : '15-SECOND CLOCK';
  prompt.textContent = mapRound.currentQuestion.prompt;
  instruction.textContent = mapRound.difficulty === 'highest' ? 'Choose the right answer.' : `Which ${game.singular} is blank?`;
  const neighborLookup = new Map(choicesPool.map((item) => [item.name, item]));
  const neighbors = mapRound.difficulty === 'standard' ? (place.neighbors || []).map((name) => neighborLookup.get(name)).filter((item) => item?.outline) : [];
  worldGlobeInstance?.focus(mapRound.index, place.outline, neighbors.map((item) => ({ name: item.name, outline: item.outline })), mapRound.difficulty === 'standard');

  answerGrid.innerHTML = mapRound.options.map((option, index) => {
    if (type === 'flag') {
      const placeCode = mapId(game, option.place);
      const fallback = game.dataType === 'world' ? placeCode.toUpperCase() : placeCode;
      return `<button class="world-answer-option world-flag-option" data-world-answer="${index}" aria-label="Flag choice ${index + 1}"><span class="world-flag-choice"><img class="world-flag-image" src="${flagImageUrl(game, option.place)}" alt=""><span class="world-flag-fallback" hidden>${escapeHTML(fallback)}</span></span></button>`;
    }
    return `<button class="world-answer-option" data-world-answer="${index}">${escapeHTML(option.label)}</button>`;
  }).join('');
  setFlagFallbacks(answerGrid);
  answerGrid.querySelectorAll('[data-world-answer]').forEach((button) => (button.onclick = () => answerMap(mapRound.options[Number(button.dataset.worldAnswer)]?.value ?? null)));
  teachCard.hidden = true;
  teachCard.innerHTML = '';
  stage.classList.remove('revealed');
  timer.hidden = mapRound.clockMode === 'think' || mapRound.answered;
  saveMapRun();

  if (mapRound.answered) {
    showMapAnswer(mapRound.currentChoice, false);
    return;
  }
  if (mapRound.clockMode === 'timed') {
    const started = performance.now();
    timerId = setInterval(() => {
      const remaining = Math.max(0, 15 - (performance.now() - started) / 1000);
      const fill = document.getElementById('worldTimerFill');
      const label = document.getElementById('worldTimerText');
      if (fill) fill.style.width = `${remaining / 15 * 100}%`;
      if (label) label.textContent = `${remaining.toFixed(1)}s`;
      if (remaining <= 0) answerMap(null);
    }, 40);
  }
}

function answerMap(choice) {
  if (!mapRound || mapRound.answered) return;
  if (timerId) clearInterval(timerId);
  timerId = 0;
  const game = mapGame(mapRound.type);
  const place = mapRound.questions[mapRound.index];
  const question = mapRound.currentQuestion;
  mapRound.answered = true;
  mapRound.currentChoice = choice;
  const correct = choice === question.correctValue;
  const missQuestion = {
    q: question.prompt === '______?' ? `Which ${game.singular} is blank on the map?` : question.prompt,
    a: question.type === 'flag' ? place.name : question.correctValue,
    w: question.options.map((option) => option.value).filter((value) => value !== question.correctValue),
    c: 0,
    missId: question.missId,
  };
  record(missQuestion, correct, game.title);
  play(correct ? 'ok' : 'bad');
  const id = mapId(game, place);
  mapRound.results = mapRound.results.filter((result) => result.id !== id);
  mapRound.results.push({ id, correct });
  saveMapRun();
  showMapAnswer(choice, true);
}

function showMapAnswer(choice, wasJustAnswered) {
  if (!mapRound) return;
  const game = mapGame(mapRound.type);
  const place = mapRound.questions[mapRound.index];
  const question = mapRound.currentQuestion;
  const correct = choice === question.correctValue;
  const answerGrid = document.getElementById('worldAnswerGrid');
  const card = document.getElementById('worldTeachCard');
  const stage = document.querySelector('.world-stage');
  const timer = document.getElementById('worldTimer');
  if (!answerGrid || !card || !stage) return;
  if (timer) timer.hidden = true;
  answerGrid.querySelectorAll('[data-world-answer]').forEach((button) => {
    const answer = mapRound.options[Number(button.dataset.worldAnswer)]?.value;
    button.disabled = true;
    if (answer === question.correctValue) button.classList.add('correct-answer');
    else if (answer === choice) button.classList.add('wrong-answer');
  });
  const nextLabel = mapRound.index === mapRound.questions.length - 1 ? 'See results' : `Next ${game.singular}`;
  const placeCode = mapId(game, place);
  const flagFallback = game.dataType === 'world' ? placeCode.toUpperCase() : `${game.singular === 'state' ? 'State flag' : 'Flag'} · ${placeCode}`;
  card.innerHTML = `<div class="world-answer-card-top"><div class="world-answer-flag ${game.dataType === 'states' ? 'state-flag-slot' : ''}"><img class="world-flag-image" src="${flagImageUrl(game, place, 160)}" alt="Flag of ${escapeHTML(place.name)}"><span class="world-flag-fallback" hidden>${escapeHTML(flagFallback)}</span></div><div><span class="world-answer-kicker">${correct ? 'CORRECT' : 'THE ANSWER'}</span><h2>${escapeHTML(place.name)}</h2><p>${wasJustAnswered ? (correct ? 'Nice work.' : 'Keep this one in mind.') : 'Your place in the round.'}</p></div></div>
    <div class="world-facts"><div><small>CAPITAL</small><b>${escapeHTML(place.capital)}</b></div><div><small>LARGEST CITY</small><b>${escapeHTML(place.largestCity)}</b></div></div>
    <button class="button button-primary full-button" id="worldNext">${nextLabel} ›</button>`;
  card.hidden = false;
  card.classList.toggle('is-correct', correct);
  card.classList.toggle('is-wrong', !correct);
  stage.classList.add('revealed');
  setFlagFallbacks(card);
  document.getElementById('worldNext').onclick = () => nextMapQuestion();
}

function nextMapQuestion() {
  if (!mapRound?.answered) return;
  mapRound.index++;
  if (mapRound.index >= mapRound.questions.length) return finishMapRound();
  mapRound.answered = false;
  mapRound.currentChoice = null;
  mapRound.currentQuestion = null;
  saveMapRun();
  renderMapQuestion();
}

function finishMapRound() {
  if (!mapRound) return;
  if (timerId) clearInterval(timerId);
  timerId = 0;
  const completed = mapRound;
  const game = mapGame(completed.type);
  const byId = new Map(completed.questions.map((place) => [mapId(game, place), place]));
  const missed = completed.results.filter((result) => !result.correct).map((result) => byId.get(result.id)).filter(Boolean);
  const known = completed.results.filter((result) => result.correct).map((result) => byId.get(result.id)).filter(Boolean);
  const listBlock = (title, places, emptyText, type) => `<div class="scoreboard mixed-list ${type}"><h3>${title}</h3>${places.length ? places.map((place) => `<div><span>${escapeHTML(place.name)}</span><b>${type === 'study-up' ? 'Review card' : 'Got it'}</b></div>`).join('') : `<div><span>${emptyText}</span><b></b></div>`}</div>`;
  const resultBody = `<div class="result-number">${known.length}/${completed.questions.length}</div><p>answers right · ${completed.questions.length} ${game.plural} · ${completed.clockMode === 'think' ? 'Time to Think' : 'Timed'}</p>${listBlock('Study up on', missed, 'Nothing to review yet.', 'study-up')}${listBlock('You know these', known, `Keep building your ${game.singular} memory.`, 'you-know')}<small>Missed answers are saved in your Miss Deck.</small>`;
  store[game.runKey] = { ...store[game.runKey], active: false, index: completed.questions.length, results: completed.results };
  save();
  mapRound = null;
  resultScreen(game.title, resultBody, () => startMapRound(completed.type), 'play');
}

function lobby() {
  if (store.matchCategory === undefined) store.matchCategory = -1;
  if (!Number.isInteger(store.matchLevel)) store.matchLevel = store.level;
  if (!Number.isInteger(store.botCount)) store.botCount = 2;
  const selected = store.matchCategory;
  const selectedLevel = store.matchLevel;
  const chips = [{ name: 'All categories', value: -1 }, ...APP_CATS.map((name, i) => ({ name, value: i }))].map(({ name, value }) =>
    `<button class="category-chip ${value >= 0 ? `cat-${value}` : ''} ${selected === value ? 'selected' : ''}" data-category="${value}">${escapeHTML(name)}</button>`).join('');
  const humans = [{ name: store.name, initials: store.name.slice(0, 2).toUpperCase(), host: true }];
  const bots = ['Ada', 'Niels'].slice(0, store.botCount);
  const categoryLabel = selected < 0 ? 'All categories' : APP_CATS[selected];
  show(`${screenHeader('Play Together', 'Lobby · buzzer match')}
    <p class="mode-description">One phone, your whole crew — take turns and buzz in. Bots fill the empty seats.</p>
    <section class="lobby-players"><h2>ROOM · ${humans.length} PLAYER + ${bots.length} BOTS</h2>${humans.map((player, i) => `<div class="human-player"><span class="player-avatar ${i === 0 ? 'host-avatar' : ''}">${escapeHTML(player.initials)}</span><span class="human-player-copy"><b>${escapeHTML(player.name)}</b><small>${i === 0 ? 'Host — tap Start match when everyone is ready' : 'Ready to play'}</small></span><span class="ready-badge ${player.host ? 'host-badge' : ''}">${player.host ? 'HOST' : 'READY'}</span></div>`).join('')}
      <div class="bot-divider"><i></i><span>BOTS FILLING EMPTY SEATS</span><i></i><button class="bot-edit" id="editBots">Edit</button></div>${bots.map((bot) => `<div class="bot-player"><span class="bot-avatar">${bot.slice(0, 2).toUpperCase()}</span><span class="bot-player-copy"><b>${bot}</b><small>Bot · ${escapeHTML(LEVELS[selectedLevel])} level</small></span><span class="bot-badge">BOT</span></div>`).join('')}</section>
    <section class="category-select"><div class="section-label-row"><h2>CATEGORY</h2><button class="more-pill" id="moreCategories">More ›</button></div><div class="category-chips" id="categoryChips">${chips}</div></section>
    <section class="lobby-level-select"><h2>LEVEL</h2><div class="level-chips">${LEVELS.map((level, i) => `<button class="level-chip-option ${selectedLevel === i ? 'selected' : ''}" data-level="${i}">${escapeHTML(level)}</button>`).join('')}</div></section>
    <div class="lobby-status"><b>${humans.length} players + ${bots.length} bots · ${escapeHTML(categoryLabel)} · ${escapeHTML(LEVELS[selectedLevel])}</b><span>Misses log to your Miss Deck.</span></div>
    <button class="button button-primary full-button start-match" data-go="startMatch">Start match</button>`, 'play', 'social');
  bind({ startMatch: () => startMatch(), worldMap: () => worldSetup(), stateMap: () => stateSetup() });
  document.getElementById('moreCategories').onclick = () => document.getElementById('categoryChips').scrollBy({ left: 230, behavior: 'smooth' });
  document.getElementById('editBots').onclick = () => { store.botCount = store.botCount >= 2 ? 0 : store.botCount + 1; save(); lobby(); };
  app.querySelectorAll('[data-category]').forEach((button) => (button.onclick = () => { store.matchCategory = Number(button.dataset.category); save(); lobby(); }));
  app.querySelectorAll('[data-level]').forEach((button) => (button.onclick = () => { store.matchLevel = Number(button.dataset.level); save(); lobby(); }));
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
      ${message ? `<div class="match-message">${escapeHTML(message)}</div>` : ''}<div class="question-context">${APP_CATS[q.c]} · ${LEVELS[q.l]} · ${points} points</div><section class="question-card"><div class="question-text">${escapeHTML(q.q)}</div><div class="timer-track"><i id="matchTimer"></i><b id="matchTime">5.0 s</b></div></section>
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
      <div class="group-round-label">ROUND ${String(index + 1).padStart(2, '0')} <span>${APP_CATS[q.c]} · ${LEVELS[q.l]}</span></div>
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
    const spaces = Array.from({ length: 12 }, (_, i) => `<span class="board-space ${position === i ? 'current' : ''}">${position === i ? '●' : APP_CATS[i % APP_CATS.length].slice(0, 3)}</span>`).join('');
    show(`${screenHeader('Board Run', `Collect all ${APP_CATS.length} category badges.`, 'drills')}
      <section class="run-board">${spaces}</section><section class="run-status"><b>${wedges.size}/${APP_CATS.length} badges</b><span>Turn ${turns}</span><div class="badge-row">${APP_CATS.map((name, i) => `<i class="cat-${i} ${wedges.has(i) ? 'earned' : ''}" title="${name}">${wedges.has(i) ? icon('check', 14) : '·'}</i>`).join('')}</div><p>${escapeHTML(message)}</p></section>
      <button class="button button-navy full-button" data-go="roll">Roll to move</button>`, 'drills', 'speed');
    bind({ roll: () => {
      const roll = 1 + Math.floor(Math.random() * 6);
      position = (position + roll) % 12; turns++;
      const c = position % APP_CATS.length;
      render(`You rolled ${roll}. Landed on ${APP_CATS[c]}.`);
      later(() => ask(pick(bankPool((q) => q.c === c)), { title: 'Board Run', time: 15, source: 'Board Run', active: 'drills', done: (correct) => {
        if (correct) wedges.add(c);
        if (wedges.size === APP_CATS.length) return resultScreen('Board Run complete', `<div class="result-number">${APP_CATS.length}/${APP_CATS.length}</div><p>category badges · ${turns} turns</p>`, boardRun, 'drills', true);
        render(correct ? `${APP_CATS[c]} badge earned.` : 'Not this time. Roll again.');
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
  if (!ranked.length || ranked[0].count === 0) return `Your misses span several ${APP_CATS[categoryIndex]} topics. Review the cards to find the recurring detail.`;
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
  const leakName = leak ? APP_CATS[leak.categoryIndex] : 'your weak spots';
  const leakDiagnosis = leak ? diagnoseLeak(leak.categoryIndex, savedMisses) : 'Finish a few questions to see where your recall needs work.';
  const categoryBars = rows.map((row) => `<button class="accuracy-row cat-${row.categoryIndex}" data-go="category" data-arg="${row.categoryIndex}"><span class="accuracy-row-main"><span class="accuracy-heading"><b class="${leak?.categoryIndex === row.categoryIndex ? 'leak-label' : ''}">${escapeHTML(APP_CATS[row.categoryIndex])}</b><span>${row.known ? `${row.accuracy}%` : '—'}</span></span><span class="accuracy-track"><i class="${leak?.categoryIndex === row.categoryIndex ? 'leak-fill' : ''}" style="width:${row.accuracy}%"></i></span></span><span class="accuracy-chevron">›</span></button>`).join('');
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
  const buzzerBestMs = store.buzzerStats.bestMs;
  const missDueToday = allMisses().filter((item) => item.nextAt <= dayEnd()).length;
  const funFactCount = BANK.filter((q) => q.c === CATS.length).length;
  const items = [
    ['Solo Quiz', 'Timed or your own pace', `${BANK.length - funFactCount} bank Qs + ${funFactCount} Fun Facts · Questions by category, at your speed.`, 'match', () => solo('')],
    ['Mixed Run', 'All categories · shuffled', 'Questions from every category, shuffled — no picking just one subject.', 'globe', () => mixedRun()],
    ['Pavlov Sprint', '5 min round', 'One fast clue, 4 seconds to answer — train instant recall.', 'drills', pavlov],
    ['Buzzer Trainer', buzzerBestMs === null ? `${BUZZER_CLUES.length} clues · No runs yet` : `${BUZZER_CLUES.length} clues · Best ${buzzerBestMs} ms`, 'Buzz as soon as you know it — wrong buzzes lose the clue.', 'timer', buzzer],
    ['Miss Deck', missDueToday ? `${missDueToday} due today` : 'Nothing due', 'Every question you miss becomes a flashcard until you own it.', 'book', misses],
  ];
  const completionIds = new Set(store.courseCompleted);
  const categories = APP_CATS.map((name, ci) => {
    const questions = BANK.filter((q) => q.c === ci);
    const completed = questions.filter((q) => completionIds.has(q.id)).length;
    const glyph = ['globe', 'history', 'flask', 'literature', 'arts', 'sports', 'match', 'spark'][ci];
    return `<button class="course-row cat-${ci}" data-go="category" data-arg="${ci}"><span class="course-row-icon cat-${ci}">${icon(glyph, 22)}</span><span class="course-row-main"><b>${name}</b><span class="course-progress"><i style="width:${questions.length ? completed / questions.length * 100 : 0}%"></i></span></span><span class="course-fraction">${completed}/${questions.length} Qs</span></button>`;
  }).join('');
  show(`${screenHeader('Drills', 'Pick a practice round')}
    <p class="mode-description">Short rounds that make the facts stick. Every one says what it does — tap one and go.</p>
    <div class="drill-list">${items.map(([name, metadata, description, glyph], i) => `<button class="drill-row" data-drill="${i}"><span class="drill-icon">${icon(glyph, 22)}</span><span class="drill-copy"><span class="drill-row-top"><b>${name}</b><small>${metadata}</small></span><span class="drill-description">${description}</span></span>${icon('arrow', 18)}</button>`).join('')}</div>
    <section class="courses-section drill-courses"><div class="section-label-row"><h2>SOLO QUIZ — BY CATEGORY</h2></div><p class="category-subtext">Practice one subject at a time, at your own pace.</p><div class="course-list">${categories}</div></section>
    <details class="more-modes"><summary>More ways to play</summary><div><button class="more-mode-link" data-more-mode="board">Board Run <span>Collect all eight category badges ›</span></button><button class="more-mode-link" data-more-mode="group">Group Trivia <span>Host a team round ›</span></button></div></details>`, 'drills', 'hub');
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
  grossRun: runGross,
  mixedRun,
  worldMap: worldSetup,
  worldSetup,
  stateMap: stateSetup,
  stateSetup,
};

home();
