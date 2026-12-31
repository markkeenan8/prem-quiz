(() => {
  'use strict';
  const app = document.getElementById('app');
  const STORE = 'topFlightDaily.v1';
  const BANK_VERSION = 3;
  const DAILY_RESET_TOKEN = '2026-12-31-question-bank-reset-v2';
  const ROUND_SIZE = 7;
  const CYCLE_DAYS = Math.floor(window.QUESTIONS.length / ROUND_SIZE);
  const today = () => new Date().toISOString().slice(0, 10);
  const defaultState = () => ({ history: {}, active: null, settings: { timer: true, sound: false, size: 'standard' } });
  let state = readState();
  let ticker = null;
  let hintOpen = false;
  let message = '';
  let messageGood = false;

  function readState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) || 'null');
      const restored = { ...defaultState(), ...(saved || {}), settings: { ...defaultState().settings, ...(saved?.settings || {}) }, history: saved?.history || {} };
      if (restored.dailyResetToken !== DAILY_RESET_TOKEN) {
        restored.history = {};
        restored.active = null;
        restored.dailyResetToken = DAILY_RESET_TOKEN;
      }
      if (restored.active && restored.active.bankVersion !== BANK_VERSION) restored.active = null;
      return restored;
    } catch { return defaultState(); }
  }
  function save() { localStorage.setItem(STORE, JSON.stringify(state)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function norm(s) { return String(s).toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, ''); }
  function dayNumber(date) { return Math.floor(Date.parse(`${date}T00:00:00Z`) / 86400000); }
  const GROUNDS = [
    ['Newcastle', 'St James’ Park', 272, 47], ['Sunderland', 'Stadium of Light', 255, 60], ['Middlesbrough', 'Riverside Stadium', 284, 77],
    ['Leeds', 'Elland Road', 241, 97], ['Sheffield', 'Bramall Lane', 250, 119], ['Nottingham', 'City Ground', 273, 137],
    ['Liverpool', 'Anfield', 193, 130], ['Manchester', 'Old Trafford', 216, 142], ['Burnley', 'Turf Moor', 232, 113],
    ['Birmingham', 'Villa Park', 256, 169], ['Wolverhampton', 'Molineux', 245, 184], ['London', 'Emirates Stadium', 299, 195],
    ['Southampton', 'St Mary’s Stadium', 283, 222], ['Brighton', 'Amex Stadium', 321, 220], ['London', 'Stamford Bridge', 305, 203],
    ['London', 'Tottenham Hotspur Stadium', 311, 187]
  ];
  function tourFor(date) {
    const first = ((dayNumber(date) % GROUNDS.length) + GROUNDS.length) % GROUNDS.length;
    return Array.from({ length: 8 }, (_, i) => GROUNDS[(first + i) % GROUNDS.length]);
  }
  function renderTourMap(date, score = 0, compact = false) {
    const tour = tourFor(date === 'practice' ? today() : date);
    const points = tour.map(g => `${g[2]},${g[3]}`).join(' ');
    const pathLength = tour.slice(1).reduce((sum, g, i) => sum + Math.hypot(g[2] - tour[i][2], g[3] - tour[i][3]), 0);
    const progress = Math.max(0, Math.min(1, score / 21)) * (tour.length - 1);
    const segment = Math.min(tour.length - 2, Math.floor(progress));
    const mix = progress - segment;
    const x = tour[segment][2] + (tour[segment + 1][2] - tour[segment][2]) * mix;
    const y = tour[segment][3] + (tour[segment + 1][3] - tour[segment][3]) * mix;
    const place = tour[Math.min(tour.length - 1, Math.floor(progress))][0];
    return `<section class="tour-card ${compact ? 'tour-compact' : ''}" aria-label="Today’s Premier League ground tour"><div class="tour-heading"><div><span class="eyebrow">${date === 'practice' ? 'Practice route' : 'Today’s ground tour'}</span><strong>${esc(tour[0][0])} → ${esc(tour[7][0])}</strong></div><span class="tour-position">${esc(place)}</span></div><svg class="tour-map" viewBox="0 0 400 260" role="img" aria-label="A route between eight Premier League grounds; marker at ${esc(place)}"><path class="england-shape" d="M105 14 137 18 152 30 180 26 198 43 215 44 228 60 246 62 263 76 280 77 291 92 307 94 319 111 331 115 329 133 342 145 335 158 345 172 335 184 343 198 330 211 321 230 306 238 292 232 279 243 263 232 250 241 235 229 218 231 207 218 191 221 178 207 161 208 150 192 135 187 126 169 113 159 116 142 104 129 112 112 103 98 114 82 106 65 117 50 107 35Z"/><polyline class="tour-line" points="${points}"/><polyline class="tour-travelled" points="${points}" style="stroke-dasharray:${pathLength};stroke-dashoffset:${pathLength * (1 - progress / 7)}"/>${tour.map((g,i)=>`<circle class="tour-stop ${i <= progress ? 'visited' : ''}" cx="${g[2]}" cy="${g[3]}" r="${i === 0 || i === 7 ? 4 : 3}"/>`).join('')}<circle class="tour-player" cx="${x}" cy="${y}" r="7"/><circle class="tour-player-core" cx="${x}" cy="${y}" r="2.5"/></svg><div class="tour-caption">${tour.map((g,i)=>`<span class="${i===0?'tour-start':''} ${i===7?'tour-finish':''}">${esc(g[0])}</span>`).join('')}</div></section>`;
  }
  function rng(seed) {
    let x = seed >>> 0;
    return () => { x += 0x6D2B79F5; let t = x; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function deckForDay(date) {
    const day = dayNumber(date), cycle = Math.floor(day / CYCLE_DAYS), slot = ((day % CYCLE_DAYS) + CYCLE_DAYS) % CYCLE_DAYS;
    const deck = window.QUESTIONS.map((_, i) => i), random = rng(cycle ^ 0xD1A1F00D ^ Math.imul(BANK_VERSION, 0x9E3779B9));
    for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
    return deck.slice(slot * ROUND_SIZE, (slot + 1) * ROUND_SIZE);
  }
  function newRound(practice) {
    const date = practice ? 'practice' : today();
    const deck = practice ? window.QUESTIONS.map((_, i) => i).sort(() => Math.random() - .5).slice(0, ROUND_SIZE) : deckForDay(date);
    state.active = { date, practice, deck, index: 0, results: [], bankVersion: BANK_VERSION, deadline: state.settings.timer ? Date.now() + 25000 : null };
    message = ''; hintOpen = false; save(); renderGame();
  }
  function startRound(practice = false) {
    const date = practice ? 'practice' : today();
    if (!practice && state.history[date]) return renderResult(date, state.history[date], false);
    if (!practice && state.active?.date === date && !state.active.practice && state.active.bankVersion === BANK_VERSION) { hintOpen = false; message = ''; renderGame(); return; }
    if (practice && state.active?.practice) { hintOpen = false; message = ''; renderGame(); return; }
    newRound(practice);
  }
  function qNow() { return window.QUESTIONS[state.active.deck[state.active.index]]; }
  function answerMatch(question, answer) {
    const target = norm(answer);
    if (!target) return null;
    const entries = [];
    question.slice(2, 5).forEach((group, tier) => {
      group.split('|').forEach(entry => {
        const [name, ...aliases] = entry.split(':');
        entries.push({ name, tier, candidates: [name, ...aliases].map(norm) });
      });
    });
    const exact = entries.find(entry => entry.candidates.includes(target));
    if (exact) return { x: exact.tier + 1, answer: exact.name };
    if (target.length < 3) return null;
    const partial = entries
      .filter(entry => entry.candidates.some(candidate => candidate.length >= 3 && (candidate.includes(target) || target.includes(candidate))))
      .sort((a, b) => a.tier - b.tier)[0];
    return partial ? { x: partial.tier + 1, answer: partial.name } : null;
  }
  function nextQuestion() {
    const g = state.active;
    g.index++;
    g.deadline = state.settings.timer ? Date.now() + 25000 : null;
    hintOpen = false; message = ''; messageGood = false;
    if (g.index >= ROUND_SIZE) {
      const results = g.results.slice();
      if (!g.practice) state.history[g.date] = results;
      state.active = null; save(); tone(true);
      renderResult(g.date, results, g.practice);
      return;
    }
    save(); renderGame();
  }
  function submitAnswer(value) {
    const g = state.active;
    if (!g) return;
    const match = answerMatch(qNow(), value);
    if (!match) {
      message = value.trim() ? 'Not recognised. Try another answer — wrong guesses cost nothing.' : 'Type an answer first.';
      messageGood = false; renderGame(true); return;
    }
    g.results.push({ name: match.answer, x: match.x, topic: qNow()[0], rare: qNow()[4].split('|')[0].split(':')[0] });
    tone(false);
    nextQuestion();
  }
  function passQuestion(reason = 'Passed') {
    const g = state.active;
    if (!g) return;
    g.results.push({ name: reason, x: 0, topic: qNow()[0], rare: qNow()[4].split('|')[0].split(':')[0] });
    nextQuestion();
  }
  function tone(final = false) {
    if (!state.settings.sound) return;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      const ctx = new Audio(); const osc = ctx.createOscillator(); const gain = ctx.createGain();
      osc.frequency.value = final ? 720 : 540; gain.gain.value = .035;
      osc.connect(gain); gain.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + .08); osc.onended = () => ctx.close();
    } catch { /* sound is optional */ }
  }
  function updateClock() {
    if (!state.active) return;
    const g = state.active;
    if (state.settings.timer && g.deadline && Date.now() >= g.deadline) { passQuestion('Time up'); return; }
    const node = document.getElementById('clock');
    if (node) node.textContent = state.settings.timer ? String(Math.max(0, Math.ceil((g.deadline - Date.now()) / 1000))) : '∞';
    const ring = document.getElementById('clockRing');
    if (ring && state.settings.timer) ring.style.setProperty('--time', `${Math.max(0, (g.deadline - Date.now()) / 25000) * 100}%`);
  }
  function setTimer(on) {
    state.settings.timer = on;
    if (state.active) state.active.deadline = on ? Date.now() + 25000 : null;
    save(); renderModal('settings');
    if (state.active) renderGame();
  }
  function renderHome() {
    if (state.active && state.active.date !== today() && !state.active.practice) state.active = null;
    save();
    const done = !!state.history[today()];
    const resume = state.active?.date === today() && !state.active.practice;
    app.innerHTML = `<section class="hero"><div class="eyebrow">Seven questions · one shared daily round</div><h1>THE PREMIER<br><span>LEAGUE,</span> YOUR WAY.</h1><p>Know the big names. Find a less obvious answer.<br>The rarer your answer, the more points you take home.</p><div class="hero-meta">7 questions · ${state.settings.timer ? '25 seconds each' : 'untimed'} · ${window.QUESTIONS.length} questions in the pool</div></section>${renderTourMap(today())}
      <section class="action-card"><button class="primary" id="startBtn">${done ? 'View today’s result' : resume ? 'Resume today’s round' : 'Start today’s seven'} &nbsp;→</button>
      <details class="how"><summary>How to play</summary><p>Everyone gets the same seven questions and the same ground tour today. Your 1×, 2× or 3× answers move your marker farther along the route; wrong guesses cost nothing. Wrong guesses cost nothing, so keep trying until the timer runs out or pass.</p></details>
      <div class="home-foot"><strong>Daily round · ${esc(today())}</strong><span>${CYCLE_DAYS} days before the question pool repeats</span></div></section>
      <h2 class="section-title">Your season</h2><div class="cards">${stat(Object.keys(state.history).length,'Played')}${stat(streak(),'Streak')}${stat(bestScore(),'Best score')}</div>`;
    document.getElementById('startBtn').onclick = () => startRound(false);
  }
  function stat(value, name) { return `<div class="stat"><strong>${value}</strong><span>${name}</span></div>`; }
  function streak() {
    let d = dayNumber(today()), keys = new Set(Object.keys(state.history));
    if (!keys.has(today())) d--;
    let n = 0; while (keys.has(new Date(d * 86400000).toISOString().slice(0, 10))) { n++; d--; }
    return n;
  }
  function bestScore() { return Math.max(0, ...Object.values(state.history).map(r => r.reduce((sum, x) => sum + x.x, 0))); }
  function renderGame(keepMessage = false) {
    const g = state.active;
    if (!g) return renderHome();
    if (!keepMessage) { message = ''; messageGood = false; }
    const q = qNow(), i = g.index;
    const journeyScore = g.results.reduce((sum, r) => sum + r.x, 0);
    document.body.classList.toggle('settings-large', state.settings.size === 'large');
    document.body.classList.toggle('settings-largest', state.settings.size === 'largest');
    app.innerHTML = `${renderTourMap(g.date, journeyScore, true)}<div class="game-top"><span class="game-count">${g.practice ? 'Practice round' : 'Daily'} · question ${i + 1} of 7</span><div class="clock"><span class="clock-ring" id="clockRing"><span id="clock">${state.settings.timer ? Math.max(0, Math.ceil((g.deadline - Date.now()) / 1000)) : '∞'}</span></span></div></div>
      <div class="route" aria-label="Question ${i + 1} of 7">${Array.from({ length: 7 }, (_, k) => `<span class="stop ${k < i ? 'done' : k === i ? 'current' : ''}"></span>`).join('')}</div>
      <section class="question-card"><div class="question-category">${esc(q[0])}</div><h2>${esc(q[1])}</h2><div class="question-hint" id="hintText">${hintOpen ? esc(hintFor(q[0])) : ''}</div>
      <form class="answer-form" id="answerForm"><input id="answer" autocomplete="off" placeholder="Your answer" aria-label="Your answer"><button class="go">Go →</button></form>
      <div class="feedback ${messageGood ? 'good' : ''}" role="status">${esc(message)}</div>
      <div class="game-links"><button class="text-button" id="hintBtn">${hintOpen ? 'Hide hint' : 'Need a hint?'}</button><button class="pass" id="passBtn">Pass question →</button></div>
      <div class="question-note">A wrong guess costs nothing. Keep trying while there’s time.</div></section>`;
    document.getElementById('answerForm').onsubmit = e => { e.preventDefault(); submitAnswer(document.getElementById('answer').value); };
    document.getElementById('passBtn').onclick = () => passQuestion();
    document.getElementById('hintBtn').onclick = () => { hintOpen = !hintOpen; renderGame(true); document.getElementById('answer')?.focus(); };
    document.getElementById('answer')?.focus();
    if (ticker) clearInterval(ticker);
    ticker = setInterval(updateClock, 250);
  }
  function hintFor(category) {
    const hints = { Clubs: 'Think of the city, nickname, badge or league history.', 'Club nicknames': 'Think about the club’s best-known supporters’ name.', Stadiums: 'Think of the ground’s current or former name.', Players: 'A familiar name from a club, country or position may fit.', Managers: 'Think about title winners and long-time top-flight bosses.', History: 'Start with the league’s familiar seasons, awards and records.', 'Football basics': 'Think about the league format, colours and common football terms.' };
    return hints[category] || 'Try a well-known Premier League name.';
  }
  function renderResult(date, results, practice) {
    if (ticker) clearInterval(ticker);
    const score = results.reduce((n, x) => n + x.x, 0);
    app.innerHTML = `<section class="hero"><div class="eyebrow">${practice ? 'Practice complete' : `Daily round · ${esc(date)}`}</div><h1>FULL<br><span>TIME.</span></h1><div class="result-score">${score}<small style="font:700 22px var(--sans);color:#c5d0c8"> / 21</small></div><p>${score >= 15 ? 'A sharp round. You found some less obvious answers.' : score >= 8 ? 'Solid work. There were a few rarer answers in there.' : 'Every round gets easier once you know the question styles.'}</p></section>${renderTourMap(date, score)}
      <div class="result-list">${results.map((r, i) => `<div class="result-row"><div><small>Question ${i + 1} · ${esc(r.topic)}</small>${esc(r.name)}</div><b>${r.x}×</b></div>`).join('')}</div>
      <button class="primary" id="shareBtn">Share result</button><button class="ghost" style="width:100%;margin-top:10px" id="homeBtn">Back to today</button>`;
    document.getElementById('shareBtn').onclick = () => share(date, score, results, practice);
    document.getElementById('homeBtn').onclick = renderHome;
  }
  async function share(date, score, results, practice) {
    const text = `Top Flight Daily · ${practice ? 'Practice' : date} · ${score}/21\n${results.map(r => ['⬛', '🟩', '🟨', '🟪'][r.x]).join('')}`;
    try { if (navigator.share) await navigator.share({ text }); else { await navigator.clipboard.writeText(text); openModal('Copied', `<p>Score copied to clipboard.</p>`); } } catch { /* share sheet closed */ }
  }
  function openModal(title, html) {
    document.querySelector('.modal-backdrop')?.remove();
    const layer = document.createElement('div'); layer.className = 'modal-backdrop'; layer.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="modal-head"><h2>${esc(title)}</h2><button class="close" aria-label="Close">×</button></div>${html}</section>`;
    document.body.append(layer); layer.querySelector('.close').onclick = () => layer.remove();
    layer.addEventListener('click', e => { if (e.target === layer) layer.remove(); });
  }
  function renderModal(which) {
    if (which === 'settings') {
      const sizes = ['standard', 'large', 'largest'];
      openModal('Settings', `<label class="setting-row"><span><strong>25-second timer</strong><small>Turning it off applies to this question immediately.</small></span><input type="checkbox" id="timerSetting" ${state.settings.timer ? 'checked' : ''}></label>
        <label class="setting-row"><span><strong>Sound</strong><small>Small sounds when an answer is accepted.</small></span><input type="checkbox" id="soundSetting" ${state.settings.sound ? 'checked' : ''}></label>
        <h3>Text size</h3><div class="size-options">${sizes.map(size => `<button data-size="${size}" class="${state.settings.size === size ? 'active' : ''}">${size[0].toUpperCase()}${size.slice(1)}</button>`).join('')}</div>
        <h3>Play it like an app</h3><p class="subtle">Use your browser’s Share or menu button and choose “Add to Home Screen”.</p>`);
      document.getElementById('timerSetting').onchange = e => setTimer(e.target.checked);
      document.getElementById('soundSetting').onchange = e => { state.settings.sound = e.target.checked; save(); renderModal('settings'); };
      document.querySelectorAll('[data-size]').forEach(btn => btn.onclick = () => { state.settings.size = btn.dataset.size; save(); renderModal('settings'); document.body.classList.toggle('settings-large', state.settings.size === 'large'); document.body.classList.toggle('settings-largest', state.settings.size === 'largest'); });
    } else if (which === 'journal') {
      const days = Object.keys(state.history).sort().reverse();
      const rounds = days.map(d => { const r = state.history[d], score = r.reduce((n, x) => n + x.x, 0); return `<div class="history-item"><span>${esc(d)}</span><span>${score}/21</span></div>`; }).join('');
      openModal('Your journal', `<div class="cards">${stat(days.length, 'Played')}${stat(streak(), 'Streak')}${stat(bestScore(), 'Best score')}</div><h3>Recent rounds</h3>${rounds ? `<div class="history-list">${rounds}</div>` : '<div class="empty">Your completed daily rounds will show here.</div>'}<p class="subtle">Your journal is saved in this browser.</p>`);
    } else {
      const content = {
        about: `<p>Top Flight Daily is a quick open-answer quiz about the clubs, players, managers, grounds and history of the English Premier League.</p><h3>How it plays</h3><p>Everyone gets the same seven questions and the same ground tour each UTC day. Your score moves your marker along the route. You have 25 seconds per question. Wrong guesses cost nothing; try another answer or pass. Common answers score 1×, less common answers 2× and rarer answers 3×.</p><p class="subtle">The answer tiers are editorial starting points. This version does not collect answers or calculate live crowd percentages.</p>`,
        privacy: `<p>No sign-in is needed. The site keeps completed rounds, an unfinished round, your streak and settings in this browser’s local storage.</p><p>Your answers are checked in the browser and are not sent to a server. Clearing this browser’s site data removes your journal.</p><h3>Question answers</h3><p>The accepted answers are included in the page code. The rarity tiers are curated and are not based on a live survey.</p>`,
        contact: `<p>Questions, ideas, or something not working?</p><p><a href="https://github.com/markkeenan8/prem-quiz/issues" target="_blank" rel="noopener">Open an issue on GitHub</a>.</p><p class="subtle">This is an unofficial fan project and is not affiliated with the Premier League or its clubs.</p>`
      };
      const title = which[0].toUpperCase() + which.slice(1);
      openModal(title, content[which]);
    }
  }
  document.getElementById('journalBtn').onclick = () => renderModal('journal');
  document.getElementById('settingsBtn').onclick = () => renderModal('settings');
  document.querySelectorAll('[data-page]').forEach(btn => btn.onclick = () => btn.dataset.page === 'practice' ? startRound(true) : renderModal(btn.dataset.page));
  if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  renderHome();
})();
