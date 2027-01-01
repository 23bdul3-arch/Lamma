const SAVE_KEY = "lamma-family-game-v6";
const HISTORY_KEY = "lamma-family-history-v1";
const TOKEN_KEY = "lamma-session-v1";

function apiUrl(path) {
  const base = String(window.LAMMA_API || "").replace(/\/$/, "");
  if (!base) return path;
  return base + path.replace(/^\/api/, "");
}
const POINTS = [200, 400, 600];

const state = {
  screen: "home",
  mode: "",
  gameId: "",
  teamA: "",
  teamB: "",
  selected: [],
  difficulty: "",
  rounds: 0,
  catRounds: {},
  modeRounds: { board: 0, thirty: 0, order: 0 },
  schedule: [],
  mixStep: "",
  turn: 0,
  scores: [0, 0],
  hints: [1, 1],
  used: {},
  asked: {},
  current: null,
  showHint: false,
  showAnswer: false,
  deck: [],
  round: 0,
  flash: "",
  flashGood: false,
  showJudge: false,
  answersShown: false,
  thirteenLeft: [],
  bid: 0,
  bidLeader: 0,
  passed: false,
  thirtySaid: [],
  timerEnds: 0,
  orderPick: [],
  orderResult: null,
  orderLeft: []
};

let viewerName = "";
let historyRows = [];
let timerHandle = 0;
let authError = "";

const app = document.getElementById("app");

function categories() { return window.LAMMA_CATEGORIES; }
function thirteenCats() { return window.LAMMA_THIRTEEN_CATS; }
function thirtyCats() { return window.LAMMA_THIRTY; }
function orderBank() { return window.LAMMA_ORDER; }

function gameTitle() {
  const names = { board: "تحدي الفئات", thirteen: "سؤال و١٣ جواب", thirty: "تحدي الثلاثين", order: "الترتيب", mix: "اللعبة الجامعة" };
  return (names[state.mode] || "لعبة") + " · " + state.teamA + " و" + state.teamB;
}

function readHistory() {
  try {
    const rows = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    return Array.isArray(rows) ? rows : [];
  } catch {
    return [];
  }
}

function writeHistory(rows) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(rows.slice(0, 40)));
}

function rememberGame() {
  if (!state.gameId || state.screen === "home" || state.screen === "history" || state.screen === "setup") return;
  const snapshot = JSON.parse(JSON.stringify(state));
  const rows = readHistory().filter((game) => game.id !== state.gameId);
  rows.unshift({
    id: state.gameId,
    title: gameTitle(),
    updated_at: new Date().toISOString(),
    state: snapshot
  });
  writeHistory(rows);
}

function sessionToken() {
  return localStorage.getItem(TOKEN_KEY) || "";
}

function authHeaders(extra) {
  const headers = Object.assign({}, extra || {});
  const token = sessionToken();
  if (token) headers.authorization = "Bearer " + token;
  return headers;
}

function save() {
  localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  rememberGame();
  if (!state.gameId || state.screen === "home" || state.screen === "history") return;
  fetch(apiUrl("/api/games"), {
    method: "POST",
    headers: authHeaders({ "content-type": "application/json" }),
    body: JSON.stringify({ id: state.gameId, title: gameTitle(), state })
  }).catch(() => {});
}

function repairLoadedState() {
  if (!state.modeRounds) state.modeRounds = { board: 0, thirty: 0, order: 0 };
  if (state.mode !== "mix") return;
  const rounds = mixRounds();
  const chosen = [3, 5, 8].includes(rounds.board) && [3, 5, 8].includes(rounds.thirty) && [3, 5, 8].includes(rounds.order);
  const scheduleOk = Array.isArray(state.schedule) && state.schedule.length > 0 && state.schedule.every((step) => step && step.kind && step.categoryId);
  if (state.screen === "setup" || state.screen === "home" || state.screen === "history") return;
  if (state.screen === "level" && scheduleOk) state.screen = "thirtyboard";
  if (!chosen || (state.screen !== "thirtyboard" && state.screen !== "level" && !scheduleOk)) {
    state.screen = "setup";
    state.schedule = [];
    state.current = null;
    state.round = 0;
  }
}

function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const saved = JSON.parse(raw);
    if (!saved || !saved.screen || saved.screen === "home" || saved.screen === "history") return false;
    Object.assign(state, saved);
    repairLoadedState();
    return true;
  } catch {
    return false;
  }
}

function clearSave() { localStorage.removeItem(SAVE_KEY); }

function teamName(index) { return index === 0 ? state.teamA : state.teamB; }

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function normalize(value) {
  return String(value || "")
    .trim()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/^ال/, "")
    .replace(/\s+/g, " ")
    .toLowerCase();
}

function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function shell(content) {
  return `<div class="rotate">لفّوا الجهاز بالعرض عشان اللوحة تبين كاملة</div>${content}`;
}

function pickQuestion(categoryId, points) {
  const category = categories().find((item) => item.id === categoryId);
  const pool = category.questions[points];
  const usedIds = state.asked[categoryId + ":" + points] || [];
  const available = pool
    .map((question, index) => ({ question, index }))
    .filter((item) => !usedIds.includes(item.index));
  const choice = available[Math.floor(Math.random() * available.length)] || { question: pool[0], index: 0 };
  return {
    categoryId,
    categoryName: category.name,
    points,
    index: choice.index,
    text: choice.question.q,
    answer: choice.question.a,
    hint: choice.question.hint
  };
}

function difficultyName() {
  return { easy: "سهل", medium: "متوسط", hard: "صعب" }[state.difficulty] || "";
}

function boardPoints() {
  if (state.difficulty === "easy") return 200;
  if (state.difficulty === "hard") return 600;
  if (state.difficulty === "medium") return 400;
  return 0;
}

function allUsed() {
  const points = boardPoints();
  return state.selected.every((id) => [0, 1].every((slot) => state.used[id + ":" + points + ":" + slot]));
}

function mixRounds() {
  const rounds = state.modeRounds || {};
  return {
    board: Number(rounds.board) || 0,
    thirty: Number(rounds.thirty) || 0,
    order: Number(rounds.order) || 0
  };
}

function mixRoundTotal() {
  const rounds = mixRounds();
  return rounds.board + rounds.thirty + rounds.order;
}

function mixStepOf(step) {
  if (!step) return null;
  if (typeof step === "string") return { kind: "board", categoryId: step };
  return step;
}

function mixKindName(kind) {
  return kind === "thirty" ? "تحدي الثلاثين" : kind === "order" ? "الترتيب" : "سؤال الفئات";
}

function buildMixSchedule() {
  const left = mixRounds();
  const used = { board: 0, thirty: 0, order: 0 };
  const kinds = ["board", "thirty", "order"];
  const schedule = [];
  while (left.board + left.thirty + left.order > 0) {
    kinds.forEach((kind) => {
      if (!left[kind]) return;
      schedule.push({
        kind,
        categoryId: state.selected[used[kind] % state.selected.length]
      });
      used[kind] += 1;
      left[kind] -= 1;
    });
  }
  return schedule;
}

function hintBudget() {
  const total = state.mode === "mix" ? mixRoundTotal() : (state.rounds || 3);
  return Math.max(1, Math.round(total / 3));
}

function canStart() {
  if (!state.teamA.trim() || !state.teamB.trim()) return false;
  if (state.selected.length < 5) return false;
  if (state.mode === "thirteen") return [3, 5, 8].includes(state.rounds);
  if (state.mode === "mix") {
    const rounds = mixRounds();
    return [3, 5, 8].includes(rounds.board) && [3, 5, 8].includes(rounds.thirty) && [3, 5, 8].includes(rounds.order);
  }
  return [3, 5, 8].includes(state.rounds);
}

function newGameId() {
  state.gameId = "g" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function startBoard() {
  newGameId();
  state.difficulty = "";
  state.screen = "board";
  state.turn = 0;
  state.scores = [0, 0];
  state.hints = [1, 1];
  state.used = {};
  state.asked = {};
  state.current = null;
  state.showHint = false;
  state.showAnswer = false;
  save();
  render();
}

function openTile(categoryId, points, slot) {
  const key = categoryId + ":" + points + ":" + slot;
  if (state.used[key]) return;
  if (state.current && (state.current.categoryId !== categoryId || state.current.points !== points || state.current.slot !== slot)) {
    state.screen = "question";
    save();
    render();
    return;
  }
  if (!state.current) {
    state.current = pickQuestion(categoryId, points);
    state.current.slot = slot;
    state.showHint = false;
    state.showAnswer = false;
  }
  state.screen = "question";
  save();
  render();
}

function award(winner) {
  const askedKey = state.current.categoryId + ":" + state.current.points;
  const key = askedKey + ":" + state.current.slot;
  const usedIds = state.asked[askedKey] || [];
  state.asked[askedKey] = usedIds.concat(state.current.index);
  state.used[key] = true;
  if (winner === 0 || winner === 1) state.scores[winner] += state.current.points;
  state.turn = state.turn === 0 ? 1 : 0;
  state.current = null;
  state.showHint = false;
  state.showAnswer = false;
  if (state.mode === "mix") {
    advanceMix();
    return;
  }
  state.round += 1;
  if (state.round >= state.rounds) state.screen = "result";
  else if (state.mode === "board") {
    state.screen = "board";
  } else {
    openBoardRound();
    return;
  }
  save();
  render();
}

function buildDeck(question) {
  const cards = question.answers.concat(question.traps).map((item, index) => ({
    id: index,
    text: item.text,
    aliases: item.aliases || [],
    points: item.points,
    trap: item.points < 0,
    open: false
  }));
  return shuffle(cards);
}

function startThirteen() {
  newGameId();
  const used = {};
  state.thirteenLeft = [];
  for (let index = 0; index < state.rounds; index++) {
    const id = state.selected[index % state.selected.length];
    const category = thirteenCats().find((item) => item.id === id);
    const seen = used[id] || [];
    const fresh = category.questions
      .map((question, questionIndex) => ({ question, questionIndex }))
      .filter((item) => !seen.includes(item.questionIndex));
    const pool = fresh.length ? fresh : category.questions.map((question, questionIndex) => ({ question, questionIndex }));
    const choice = pool[Math.floor(Math.random() * pool.length)];
    used[id] = seen.concat(choice.questionIndex);
    state.thirteenLeft.push({ categoryName: category.name, question: choice.question });
  }
  state.round = 0;
  state.scores = [0, 0];
  state.turn = 0;
  openThirteenRound();
}

function openThirteenRound() {
  const slot = state.thirteenLeft[state.round];
  const question = slot.question;
  state.deck = buildDeck(question);
  state.current = { text: question.q, level: slot.categoryName };
  state.flash = "";
  state.showJudge = false;
  state.answersShown = false;
  state.screen = "thirteen";
  save();
  render();
}

function scoringLeft() {
  return state.deck.filter((card) => !card.trap && !card.open).length;
}

function revealCard(card, spoken) {
  if (!card || card.open) return;
  card.open = true;
  state.scores[state.turn] += card.points;
  const who = teamName(state.turn);
  state.flashGood = !card.trap;
  state.flash = card.trap
    ? `${who} وقع في فخ «${card.text}»: ${card.points}`
    : `${who} أخذ ${card.points} على «${card.text}»`;
  if (spoken) state.flash = `${spoken} — ${state.flash}`;
  state.showJudge = false;
  state.turn = state.turn === 0 ? 1 : 0;
  if (scoringLeft() === 0) {
    if (state.round >= state.thirteenLeft.length - 1) state.screen = "result";
    else {
      state.round += 1;
      openThirteenRound();
      return;
    }
  }
  save();
  render();
}

function revealAllAnswers() {
  state.deck.forEach((card) => { card.open = true; });
  state.answersShown = true;
  state.showJudge = false;
  state.flashGood = true;
  state.flash = "انكشفَت الإجابات. الكشف ما يعطي نقاط.";
  save();
  render();
}

function skipThirteen() {
  state.answersShown = false;
  state.showJudge = false;
  if (state.round >= state.thirteenLeft.length - 1) {
    state.screen = "result";
    save();
    render();
    return;
  }
  state.round += 1;
  openThirteenRound();
}

function editDistance(left, right) {
  const rows = Array.from({ length: left.length + 1 }, (_, index) => [index]);
  for (let column = 1; column <= right.length; column++) rows[0][column] = column;
  for (let row = 1; row <= left.length; row++) {
    for (let column = 1; column <= right.length; column++) {
      const cost = left[row - 1] === right[column - 1] ? 0 : 1;
      rows[row][column] = Math.min(
        rows[row - 1][column] + 1,
        rows[row][column - 1] + 1,
        rows[row - 1][column - 1] + cost
      );
    }
  }
  return rows[left.length][right.length];
}

function nameScore(guess, name) {
  if (!guess || !name) return 99;
  if (guess === name) return 0;
  const shorter = guess.length <= name.length ? guess : name;
  const longer = guess.length <= name.length ? name : guess;
  if (shorter.length >= 2 && longer.includes(shorter)) return 1;
  const distance = editDistance(guess, name);
  if (distance <= 2 && Math.abs(guess.length - name.length) <= 2) return 2 + distance;
  return 99;
}

function findCloseCard(guess) {
  let best = null;
  let bestScore = 99;
  let tied = false;
  state.deck.forEach((card) => {
    const names = [card.text].concat(card.aliases || []).map(normalize);
    const score = Math.min(...names.map((name) => nameScore(guess, name)));
    if (score < bestScore) {
      best = card;
      bestScore = score;
      tied = false;
    } else if (score === bestScore && score < 99) {
      tied = true;
    }
  });
  if (!best || tied || bestScore >= 99) return null;
  return best;
}

function submitGuess(raw) {
  const guess = normalize(raw);
  if (!guess) return;
  const card = findCloseCard(guess);
  if (!card) {
    state.flashGood = false;
    state.flash = "مو موجود في القائمة. الدور ينتقل.";
    state.turn = state.turn === 0 ? 1 : 0;
    save();
    render();
    return;
  }
  if (card.open) {
    state.flashGood = false;
    state.flash = "هذا الجواب انكشف قبل. الدور ينتقل.";
    state.turn = state.turn === 0 ? 1 : 0;
    save();
    render();
    return;
  }
  revealCard(card);
}

function renderLogin() {
  app.innerHTML = shell(`
    <section class="hero">
      <div class="brand">ل<span>مة</span></div>
      <h1>دخول اللمّة</h1>
      <p>اسم وكلمة مرور فقط. من أي جهاز، بنفس الاسم ونفس كلمة المرور، ترجع ألعابكم.</p>
      <form class="login" id="loginForm">
        <label>اسم المستخدم
          <input id="username" maxlength="24" autocomplete="username" placeholder="مثلاً: عبد">
        </label>
        <label>كلمة المرور
          <input id="password" type="password" maxlength="72" autocomplete="current-password" placeholder="كلمة مرور عادية">
        </label>
        ${authError ? `<p class="flash">${escapeHtml(authError)}</p>` : ""}
        <div class="actions">
          <button class="primary" id="loginBtn" type="submit">دخول</button>
          <button class="ghost" id="registerBtn" type="button">حساب جديد</button>
        </div>
      </form>
    </section>
  `);
  const submit = async (path) => {
    authError = "";
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    try {
      const response = await fetch(apiUrl(path), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      const data = await response.json();
      if (!data.ok || !data.token) {
        authError = data.error || "ما قدرنا ندخل.";
        renderLogin();
        return;
      }
      localStorage.setItem(TOKEN_KEY, data.token);
      viewerName = data.name || username;
      state.screen = "home";
      render();
    } catch {
      authError = "الدخول يحتاج الرابط الشغال مع الحساب.";
      renderLogin();
    }
  };
  document.getElementById("loginForm").onsubmit = (event) => {
    event.preventDefault();
    submit("/api/login");
  };
  document.getElementById("registerBtn").onclick = () => submit("/api/register");
}

function renderHome() {
  if (!viewerName) {
    renderLogin();
    return;
  }
  app.innerHTML = shell(`
    <section class="hero">
      <div class="brand">ل<span>مة</span></div>
      <h1>لمّوا الربع</h1>
      <p>الحساب: ${escapeHtml(viewerName)}. الألعاب محفوظة على هالحساب، وتطلع من أي جهاز بنفس الاسم وكلمة المرور.</p>
      <div class="modes">
        <button class="mode" id="modeBoard">
          <strong>تحدي الفئات</strong>
          <span>اختاروا 5 فئات أو أكثر. بعد البداية تظهر الفئات، وكل صعوبة فيها خانتين، وحدة لكل فريق.</span>
        </button>
        <button class="mode" id="modeMix">
          <strong>اللعبة الجامعة</strong>
          <span>اختاروا 5 فئات أو أكثر، وكم سؤال من كل نوع. كل جولة تختارون الفئة والصعوبة من اللوحة.</span>
        </button>
        <button class="mode" id="modeThirteen">
          <strong>سؤال و١٣ جواب</strong>
          <span>اختاروا 5 فئات أو أكثر وعدد الجولات. الجواب السهل بـ 100 والأصعب بـ 1000.</span>
        </button>
        <button class="mode" id="modeThirty">
          <strong>تحدي الثلاثين</strong>
          <span>اختاروا 5 فئات أو أكثر. بعد البداية تظهر الفئات، وكل جولة تختارون سهل أو متوسط أو صعب. السؤال مقفول.</span>
        </button>
        <button class="mode" id="modeOrder">
          <strong>الترتيب</strong>
          <span>اختاروا 5 فئات أو أكثر. بعد البداية تظهر الفئات، وكل صعوبة فيها خانتين، وحدة لكل فريق.</span>
        </button>
      </div>
      <div class="actions" style="justify-content:center">
        <button class="ghost" id="history">سجل الألعاب</button>
        <button class="quiet" id="logout">خروج</button>
      </div>
    </section>
  `);
  const openMode = (mode) => {
    state.mode = mode;
    state.selected = [];
    state.difficulty = "";
    state.rounds = 0;
    state.catRounds = {};
    state.modeRounds = { board: 0, thirty: 0, order: 0 };
    state.schedule = [];
    state.mixStep = "";
    state.screen = "setup";
    render();
  };
  document.getElementById("modeBoard").onclick = () => openMode("board");
  document.getElementById("modeMix").onclick = () => openMode("mix");
  document.getElementById("modeThirteen").onclick = () => openMode("thirteen");
  document.getElementById("modeThirty").onclick = () => openMode("thirty");
  document.getElementById("modeOrder").onclick = () => openMode("order");
  document.getElementById("history").onclick = () => {
    state.screen = "history";
    render();
    loadHistory();
  };
  document.getElementById("logout").onclick = async () => {
    await fetch(apiUrl("/api/logout"), { method: "POST", headers: authHeaders() }).catch(() => {});
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(SAVE_KEY);
    viewerName = "";
    state.screen = "home";
    render();
  };
}

function setupCats() {
  if (state.mode === "thirteen") return thirteenCats();
  return categories();
}

function renderSetup() {
  const chosen = new Set(state.selected);
  const boardMode = state.mode === "board";
  const thirteenMode = state.mode === "thirteen";
  const singleCat = state.mode === "thirty" || state.mode === "order";
  const pickCats = setupCats();
  const need = 5;
  const lead = thirteenMode
    ? "اختاروا 5 فئات على الأقل، وحددوا عدد الجولات. المختار الآن: " + state.selected.length
    : state.mode === "mix"
      ? "اختاروا 5 فئات أو أكثر، ثم حددوا كم سؤال من كل نوع. المختار الآن: " + state.selected.length
      : "اختاروا 5 فئات أو أكثر، وحددوا عدد الجولات. المختار الآن: " + state.selected.length;
  app.innerHTML = shell(`
    <div class="top">
      <div class="brand">ل<span>مة</span></div>
      <button class="quiet" id="back">رجوع</button>
    </div>
    <section class="panel">
      <h2>${boardMode ? "جهّزوا تحدي الفئات" : thirteenMode ? "جهّزوا سؤال و١٣ جواب" : state.mode === "thirty" ? "جهّزوا تحدي الثلاثين" : state.mode === "mix" ? "جهّزوا اللعبة الجامعة" : "جهّزوا الترتيب"}</h2>
      <p class="lead">${lead}</p>
      <div class="names">
        <label>الفريق الأول
          <input id="teamA" maxlength="24" value="${escapeHtml(state.teamA)}" placeholder="مثلاً: أهل البيت">
        </label>
        <label>الفريق الثاني
          <input id="teamB" maxlength="24" value="${escapeHtml(state.teamB)}" placeholder="مثلاً: الربع">
        </label>
      </div>
      <div class="cats">
        ${pickCats.map((category) => {
          const selected = chosen.has(category.id);
          return `<button class="cat ${selected ? "selected" : ""}" data-id="${category.id}">${category.name}</button>`;
        }).join("")}
      </div>
      ${thirteenMode ? `<p class="lead">عدد الجولات: ${state.rounds || "اختاروا 3 أو 5 أو 8"}</p>
      <div class="cats levels">
        ${[3, 5, 8].map((count) => `<button class="cat ${state.rounds === count ? "selected" : ""}" data-rounds="${count}">${count}</button>`).join("")}
      </div>` : state.mode === "mix" ? [
        ["board", "سؤال الفئات"],
        ["thirty", "تحدي الثلاثين"],
        ["order", "الترتيب"]
      ].map(([kind, label]) => `<p class="lead">${label}: كم سؤال؟ ${mixRounds()[kind] || ""}</p>
        <div class="cats levels">
          ${[3, 5, 8].map((count) => `<button class="cat ${mixRounds()[kind] === count ? "selected" : ""}" data-mode-rounds="${kind}" data-count="${count}">${count}</button>`).join("")}
        </div>`).join("") : `<p class="lead">عدد الجولات: ${state.rounds || "اختاروا 3 أو 5 أو 8"}</p>
      <div class="cats levels">
        ${[3, 5, 8].map((count) => `<button class="cat ${state.rounds === count ? "selected" : ""}" data-rounds="${count}">${count}</button>`).join("")}
      </div>`}
      <div class="actions">
        <span class="lead">الدور يبدأ بالفريق الأول.</span>
        <button class="primary" id="play" ${canStart() ? "" : "disabled"}>ابدأ اللعبة</button>
      </div>
    </section>
  `);
  document.getElementById("back").onclick = () => {
    state.screen = "home";
    render();
  };
  const syncNames = () => {
    state.teamA = document.getElementById("teamA").value;
    state.teamB = document.getElementById("teamB").value;
    document.getElementById("play").disabled = !canStart();
  };
  document.getElementById("teamA").oninput = syncNames;
  document.getElementById("teamB").oninput = syncNames;
  document.querySelectorAll("[data-id]").forEach((button) => {
    button.onclick = () => {
      const id = button.dataset.id;
      if (state.selected.includes(id)) {
        state.selected = state.selected.filter((item) => item !== id);
      } else state.selected.push(id);
      state.teamA = document.getElementById("teamA").value;
      state.teamB = document.getElementById("teamB").value;
      renderSetup();
    };
  });
  document.querySelectorAll("[data-mode-rounds]").forEach((button) => {
    button.onclick = () => {
      state.modeRounds = mixRounds();
      state.modeRounds[button.dataset.modeRounds] = Number(button.dataset.count);
      state.teamA = document.getElementById("teamA").value;
      state.teamB = document.getElementById("teamB").value;
      renderSetup();
    };
  });
  document.querySelectorAll("[data-rounds]").forEach((button) => {
    button.onclick = () => {
      state.rounds = Number(button.dataset.rounds);
      state.teamA = document.getElementById("teamA").value;
      state.teamB = document.getElementById("teamB").value;
      renderSetup();
    };
  });
  document.getElementById("play").onclick = () => {
    state.teamA = document.getElementById("teamA").value.trim();
    state.teamB = document.getElementById("teamB").value.trim();
    if (!canStart()) return;
    if (state.mode === "thirteen") startThirteen();
    else prepareGame();
  };
}

function prepareGame() {
  newGameId();
  state.scores = [0, 0];
  state.turn = 0;
  state.round = 0;
  state.asked = {};
  state.used = {};
  state.difficulty = "";
  state.mixStep = state.mode === "mix" ? "board" : "";
  state.current = null;
  if (state.mode === "board") {
    state.hints = [hintBudget(), hintBudget()];
    state.screen = "board";
    save();
    render();
    return;
  }
  if (state.mode === "order") {
    state.hints = [hintBudget(), hintBudget()];
    state.screen = "orderboard";
    save();
    render();
    return;
  }
  if (state.mode === "mix") {
    state.hints = [hintBudget(), hintBudget()];
    state.schedule = buildMixSchedule();
    state.rounds = state.schedule.length;
    openMixStep();
    return;
  }
  if (state.mode === "thirty") {
    state.hints = [hintBudget(), hintBudget()];
    state.screen = "thirtyboard";
    save();
    render();
    return;
  }
  state.screen = "level";
  save();
  render();
}

function renderLevel() {
  app.innerHTML = shell(`
    <div class="top">
      <div class="brand">ل<span>مة</span></div>
      <button class="quiet" id="leave">لعبة جديدة</button>
    </div>
    <section class="panel">
      <h2>اختاروا الصعوبة</h2>
      <p class="lead">سهل = 200، متوسط = 400، صعب = 600. التلميحات: ${hintBudget()} لكل فريق.</p>
      <div class="cats levels">
        <button class="cat" data-level="easy">سهل<br>200</button>
        <button class="cat" data-level="medium">متوسط<br>400</button>
        <button class="cat" data-level="hard">صعب<br>600</button>
      </div>
    </section>
  `);
  bindLeave();
  document.querySelectorAll("[data-level]").forEach((button) => {
    button.onclick = () => {
      state.difficulty = button.dataset.level;
      if (state.mode === "mix" || state.mode === "thirty") {
        state.screen = "thirtyboard";
        save();
        render();
        return;
      }
      launchPlay();
    };
  });
}

function roundCategoryId() {
  if (state.mode === "mix" && state.schedule && state.schedule.length) {
    const step = mixStepOf(state.schedule[state.round]);
    return step ? step.categoryId : state.selected[0];
  }
  return state.selected[state.round % state.selected.length];
}

function mixRoundProgress() {
  const step = mixStepOf(state.schedule && state.schedule[state.round]);
  if (!step) return { now: Math.min(state.round + 1, state.rounds), max: state.rounds, kind: "" };
  const now = state.schedule.slice(0, state.round + 1).filter((item) => mixStepOf(item).kind === step.kind).length;
  return { now, max: mixRounds()[step.kind] || state.rounds, kind: step.kind };
}

function playBar() {
  const categoryId = state.current && state.current.categoryId ? state.current.categoryId : roundCategoryId();
  const category = categories().find((item) => item.id === categoryId);
  const progress = state.mode === "mix" ? mixRoundProgress() : { now: Math.min(state.round + 1, state.rounds), max: state.rounds, kind: "" };
  const part = progress.kind ? mixKindName(progress.kind) : "";
  const level = state.current && state.current.points ? pointsName(state.current.points) : difficultyName();
  return `<p class="playbar">الفئة: ${escapeHtml(category ? category.name : "")} · الصعوبة: ${level} · الجولة ${progress.now} من ${progress.max}${part ? " · " + part : ""}</p>`;
}

function pointsName(points) {
  if (points === 200) return "سهل";
  if (points === 400) return "متوسط";
  if (points === 600) return "صعب";
  return difficultyName();
}

function openMixStep() {
  const step = mixStepOf(state.schedule[state.round]);
  if (!step) {
    state.screen = "result";
    save();
    render();
    return;
  }
  state.mixStep = step.kind;
  state.current = null;
  if (step.kind === "thirty") {
    state.screen = "thirtyboard";
    save();
    render();
    return;
  }
  state.screen = step.kind === "order" ? "orderboard" : "board";
  save();
  render();
}

function advanceMix() {
  state.round += 1;
  if (state.round >= state.rounds) {
    state.screen = "result";
    save();
    render();
    return;
  }
  openMixStep();
}

function launchPlay() {
  state.hints = [hintBudget(), hintBudget()];
  state.round = 0;
  state.turn = 0;
  if (state.mode === "mix") {
    state.schedule = buildMixSchedule();
    state.rounds = state.schedule.length;
    openMixStep();
    return;
  }
  if (state.mode === "board") {
    state.mixStep = "";
    openBoardRound();
    return;
  }
  if (state.mode === "thirty") {
    state.screen = "thirtyboard";
    save();
    render();
    return;
  }
  openOrderRound();
}

function openBoardRound() {
  state.current = pickQuestion(roundCategoryId(), boardPoints());
  state.current.slot = 0;
  state.showHint = false;
  state.showAnswer = false;
  state.screen = "question";
  save();
  render();
}

function startThirtyPlay(categoryId) {
  state.current = { phase: "bid", categoryId: categoryId || roundCategoryId() };
  state.bid = 0;
  state.passed = false;
  state.thirtySaid = [];
  state.timerEnds = 0;
  state.flash = "";
  state.showHint = false;
  state.screen = "thirty";
  save();
  render();
}

function scoreBox(index, tone) {
  return `<aside class="score ${tone} ${state.turn === index ? "turn" : ""} ${state.scores[index] < 0 ? "minus" : ""}">
    ${escapeHtml(teamName(index))}
    <strong>${state.scores[index]}</strong>
    ${state.mode === "thirteen" ? (state.turn === index ? "دورهم الآن" : "") : `تلميح: ${state.hints[index]}`}
  </aside>`;
}

function renderBoard() {
  app.innerHTML = shell(`
    <div class="top">
      <div class="brand">ل<span>مة</span></div>
      <button class="quiet" id="leave">لعبة جديدة</button>
    </div>
    <p class="playbar">الجولة ${state.mode === "mix" ? mixRoundProgress().now : Math.min(state.round + 1, state.rounds)} من ${state.mode === "mix" ? mixRoundProgress().max : state.rounds} · دور ${escapeHtml(teamName(state.turn))} · اختاروا الفئة، وبعدين سهل أو متوسط أو صعب. كل صعوبة فيها خانتين، وحدة لكل فريق.</p>
    ${state.current ? `<p class="open-note">في سؤال مفتوح. كمّلوه قبل اختيار سؤال ثاني.</p>` : ""}
    <div class="play">
      ${scoreBox(0, "teal")}
      <div class="board">
        ${state.selected.map((id) => {
          const category = categories().find((item) => item.id === id);
          return `<article class="category">
            <h3>${category.name}</h3>
            <div class="points">
              ${[["easy", 200, "سهل"], ["medium", 400, "متوسط"], ["hard", 600, "صعب"]].map(([level, points, label]) => `
                <div class="pair">
                  ${[0, 1].map((slot) => {
                    const used = state.used[id + ":" + points + ":" + slot];
                    return `<button class="tile ${used ? "used" : ""}" data-id="${id}" data-points="${points}" data-slot="${slot}" ${used ? "disabled" : ""}>${label}<small>${points}</small></button>`;
                  }).join("")}
                </div>`).join("")}
            </div>
          </article>`;
        }).join("")}
      </div>
      ${scoreBox(1, "clay")}
    </div>
  `);
  bindLeave();
  document.querySelectorAll(".tile").forEach((button) => {
    button.onclick = () => openTile(button.dataset.id, Number(button.dataset.points), Number(button.dataset.slot));
  });
}

function renderQuestion() {
  const current = state.current;
  const hintLeft = state.hints[state.turn] > 0;
  app.innerHTML = shell(`
    <div class="top">
      <div class="brand">ل<span>مة</span></div>
      <button class="quiet" id="leave">لعبة جديدة</button>
    </div>
    ${playBar()}
    <section class="question stage">
      <div class="meta">
        <span>${current.categoryName}</span>
        <span>${current.points}</span>
        <span>دور ${escapeHtml(teamName(state.turn))}</span>
      </div>
      <p class="prompt">${escapeHtml(current.text)}</p>
      ${state.showHint ? `<div class="hint">تلميح: ${escapeHtml(current.hint)}</div>` : ""}
      ${state.showAnswer ? `<p class="answer"><span>الجواب</span>${escapeHtml(current.answer)}</p>` : ""}
      ${state.showAnswer ? `
        <div class="choices">
          <button class="choice teal" data-winner="0">${escapeHtml(state.teamA)}</button>
          <button class="choice clay" data-winner="1">${escapeHtml(state.teamB)}</button>
          <button class="choice none" data-winner="none">محد جاوب</button>
        </div>
      ` : `
        <div class="actions">
          <button class="ghost" id="hint" ${hintLeft && !state.showHint ? "" : "disabled"}>${state.showHint ? "التلميح ظاهر" : hintLeft ? "تلميح" : "التلميح مستخدم"}</button>
          <button class="primary" id="reveal">إظهار الجواب</button>
        </div>
      `}
    </section>
  `);
  bindLeave();
  const hint = document.getElementById("hint");
  if (hint) hint.onclick = () => {
    if (state.hints[state.turn] < 1 || state.showHint) return;
    state.hints[state.turn] -= 1;
    state.showHint = true;
    save();
    render();
  };
  const reveal = document.getElementById("reveal");
  if (reveal) reveal.onclick = () => {
    state.showAnswer = true;
    save();
    render();
  };
  document.querySelectorAll("[data-winner]").forEach((button) => {
    button.onclick = () => {
      const value = button.dataset.winner;
      award(value === "none" ? null : Number(value));
    };
  });
}

function renderThirteen() {
  const closed = state.deck.filter((card) => !card.open).length;
  app.innerHTML = shell(`
    <div class="top">
      <div class="brand">ل<span>مة</span></div>
      <button class="quiet" id="leave">لعبة جديدة</button>
    </div>
    <div class="play">
      ${scoreBox(0, "teal")}
      <section class="stage">
        <div class="meta">
          <span>الجولة ${state.round + 1} من ${state.thirteenLeft.length} · ${escapeHtml(state.current.level)}</span>
          <span>باقي ${scoringLeft()} أجوبة</span>
          <span>دور ${escapeHtml(teamName(state.turn))}</span>
        </div>
        <p class="prompt">${escapeHtml(state.current.text)}</p>
        <div class="cards">
          ${state.deck.map((card, index) => `
            <button class="card ${card.open ? (card.trap ? "trap" : "good") : ""}" data-card="${index}" ${card.open ? "disabled" : ""}>
              ${card.open ? `${escapeHtml(card.text)}<small>${card.points}</small>` : index + 1}
            </button>
          `).join("")}
        </div>
        ${state.flash ? `<p class="flash ${state.flashGood ? "good" : ""}">${escapeHtml(state.flash)}</p>` : ""}
        ${state.answersShown ? `
        <div class="actions">
          <button class="primary" type="button" id="nextQuestion">${state.round >= state.thirteenLeft.length - 1 ? "النتيجة" : "السؤال التالي"}</button>
        </div>` : `
        <form class="guess" id="guessForm">
          <input id="guess" maxlength="40" placeholder="اكتبوا الجواب اللي انقال" autocomplete="off">
          <button class="primary" type="submit">اكشف</button>
          <button class="ghost" type="button" id="judge">${state.showJudge ? "اخف القائمة" : "قائمة الحكم"}</button>
        </form>
        <div class="actions">
          <button class="ghost" type="button" id="revealAll">كشف الإجابات</button>
        </div>`}
        ${state.showJudge && !state.answersShown ? `<div class="judge">${state.deck.filter((card) => !card.open).map((card) => `<button type="button" data-reveal="${card.id}">${escapeHtml(card.text)} (${card.points})</button>`).join("")}</div>` : ""}
        <p class="lead">المقفلة الآن: ${closed}. كل سؤال فيه 13 جواب: 10 تعطي نقاط، و3 فخاخ صحيحة تخصم. السهل بـ 100، والأصعب يوصل 1000.</p>
      </section>
      ${scoreBox(1, "clay")}
    </div>
  `);
  bindLeave();
  const guessForm = document.getElementById("guessForm");
  if (guessForm) guessForm.onsubmit = (event) => {
    event.preventDefault();
    submitGuess(document.getElementById("guess").value);
  };
  const judge = document.getElementById("judge");
  if (judge) judge.onclick = () => {
    state.showJudge = !state.showJudge;
    render();
  };
  const revealAll = document.getElementById("revealAll");
  if (revealAll) revealAll.onclick = () => revealAllAnswers();
  const nextQuestion = document.getElementById("nextQuestion");
  if (nextQuestion) nextQuestion.onclick = () => skipThirteen();
  document.querySelectorAll("[data-reveal]").forEach((button) => {
    button.onclick = () => {
      const card = state.deck.find((item) => String(item.id) === button.dataset.reveal);
      revealCard(card);
    };
  });
  document.querySelectorAll("[data-card]").forEach((button) => {
    button.onclick = () => {
      const card = state.deck[Number(button.dataset.card)];
      revealCard(card);
    };
  });
}

function renderResult() {
  const tie = state.scores[0] === state.scores[1];
  const winner = state.scores[0] > state.scores[1] ? state.teamA : state.teamB;
  app.innerHTML = shell(`
    <section class="result">
      <div class="brand">ل<span>مة</span></div>
      <h2>${tie ? "تعادل" : "الفائز: " + escapeHtml(winner)}</h2>
      <p class="lead">${tie ? "الفريقان جمعوا نفس النقاط." : "أعلى نقاط في هالجولة."}</p>
      <div class="finals">
        <div class="final">${escapeHtml(state.teamA)}<strong>${state.scores[0]}</strong></div>
        <div class="final">${escapeHtml(state.teamB)}<strong>${state.scores[1]}</strong></div>
      </div>
      <button class="primary" id="again">العب مرة ثانية</button>
    </section>
  `);
  document.getElementById("again").onclick = () => {
    clearSave();
    state.screen = "setup";
    state.selected = [];
    render();
  };
}

function bindLeave() {
  document.getElementById("leave").onclick = () => {
    if (confirm("ترجعون للبداية؟ اللعبة الحالية تبقى في سجل الألعاب.")) {
      clearSave();
      state.screen = "home";
      state.selected = [];
      state.current = null;
      render();
    }
  };
}

function startThirty() {
  newGameId();
  state.scores = [0, 0];
  state.turn = 0;
  state.round = 0;
  state.screen = "thirty";
  state.current = { phase: "bid", categoryId: state.selected[0] };
  state.bid = 0;
  state.passed = false;
  state.thirtySaid = [];
  state.timerEnds = 0;
  save();
  render();
}

function thirtyRoundCategory() {
  return state.selected[state.round % state.selected.length];
}

function thirtyCategory() {
  const category = thirtyCats().find((item) => item.id === state.current.categoryId);
  if (!category) return null;
  const level = category.levels[state.difficulty] || category.levels.medium;
  const answers = Array.isArray(level) ? level : level.answers;
  const prompt = Array.isArray(level) ? category.prompt : level.prompt;
  return { ...category, answers, prompt, closedCount: answers.length };
}

function finishThirty(success) {
  const stake = state.bid * 10;
  state.scores[state.bidLeader] += success ? stake : -stake;
  state.flashGood = success;
  state.flash = success
    ? `${teamName(state.bidLeader)} جاب ${state.bid} وأخذ ${stake}`
    : `${teamName(state.bidLeader)} ما كمّل ${state.bid} وانخصم ${stake}`;
  state.timerEnds = 0;
  state.turn = state.turn === 0 ? 1 : 0;
  if (state.thirtyChoice) {
    state.used["thirty:" + state.thirtyChoice.categoryId + ":" + state.thirtyChoice.points + ":" + state.thirtyChoice.slot] = true;
    state.thirtyChoice = null;
  }
  state.current = null;
  if (state.mode === "mix") {
    advanceMix();
    return;
  }
  state.round += 1;
  if (state.round >= state.rounds) state.screen = "result";
  else state.screen = "thirtyboard";
  save();
  render();
}

function tickThirty() {
  if (state.screen !== "thirty" || !state.timerEnds) return;
  const left = Math.max(0, Math.ceil((state.timerEnds - Date.now()) / 1000));
  const clock = document.getElementById("clock");
  if (clock) clock.textContent = String(left);
  if (left <= 0) finishThirty(state.thirtySaid.length >= state.bid);
}

function renderThirty() {
  const phase = state.current.phase;
  const category = state.current.categoryId ? thirtyCategory() : null;
  const left = state.timerEnds ? Math.max(0, Math.ceil((state.timerEnds - Date.now()) / 1000)) : 30;
  app.innerHTML = shell(`
    <div class="top">
      <div class="brand">ل<span>مة</span></div>
      <button class="quiet" id="leave">لعبة جديدة</button>
    </div>
    ${playBar()}
    <div class="play">
      ${scoreBox(0, "teal")}
      <section class="stage">
        <div class="meta">
          <span>الجولة ${state.mode === "mix" ? mixRoundProgress().now : Math.min(state.round + 1, state.rounds)} من ${state.mode === "mix" ? mixRoundProgress().max : state.rounds}</span>
          <span>${category ? escapeHtml(category.name) : "اختاروا الفئة"}</span>
          <span>دور ${escapeHtml(teamName(state.turn))}</span>
        </div>
        ${phase === "pick" ? `
          <p class="prompt">اختاروا فئة. كل سؤال مقفول على 30 أو 35 جواب</p>
          <div class="cats">${thirtyCats().map((item) => `<button class="cat" data-thirty="${item.id}">${item.name}</button>`).join("")}</div>
        ` : ""}
        ${phase === "bid" ? `
          <p class="prompt">${escapeHtml(category.prompt)}</p>
          <p class="lead">القائمة مقفولة وفيها ${category.closedCount} جواب. المزايدة الحالية: ${state.bid || "ما في"} ${state.bid ? "لصالح " + escapeHtml(teamName(state.bidLeader)) : ""}</p>
          <div class="judge">${Array.from({ length: category.closedCount - state.bid }, (_, index) => state.bid + index + 1).map((number) => `<button type="button" data-bid="${number}">${number}</button>`).join("")}</div>
          ${state.bid ? `<button class="ghost" id="passBid">أكتفي</button>` : ""}
        ` : ""}
        ${phase === "play" ? `
          <p class="prompt">${escapeHtml(category.prompt)}: ${state.bid}</p>
          <p class="clock" id="clock">${left}</p>
          <p class="lead">القائمة مقفولة: ${category.closedCount} جواب فقط. المحسوب: ${state.thirtySaid.length} من ${state.bid}. الحكم يضغط الجواب لما ينقال.</p>
          <div class="judge">${category.answers.map((answer) => `<button type="button" data-said="${escapeHtml(answer)}" ${state.thirtySaid.includes(answer) ? "disabled" : ""}>${escapeHtml(answer)}</button>`).join("")}</div>
          ${state.showHint ? `<div class="hint">تلميح: ${escapeHtml(state.current.hint || "")}</div>` : ""}
          <button class="ghost" id="hint" ${state.hints[state.bidLeader] > 0 && !state.showHint ? "" : "disabled"}>${state.showHint ? "التلميح ظاهر" : state.hints[state.bidLeader] > 0 ? "تلميح" : "التلميح مستخدم"}</button>
          <button class="primary" id="startClock" ${state.timerEnds ? "disabled" : ""}>ابدأ الثلاثين ثانية</button>
        ` : ""}
        ${state.flash ? `<p class="flash ${state.flashGood ? "good" : ""}">${escapeHtml(state.flash)}</p>` : ""}
      </section>
      ${scoreBox(1, "clay")}
    </div>
  `);
  bindLeave();
  document.querySelectorAll("[data-thirty]").forEach((button) => {
    button.onclick = () => {
      state.current = { phase: "bid", categoryId: button.dataset.thirty };
      state.bid = 0;
      state.flash = "";
      save();
      render();
    };
  });
  document.querySelectorAll("[data-bid]").forEach((button) => {
    button.onclick = () => {
      state.bid = Number(button.dataset.bid);
      state.bidLeader = state.turn;
      state.turn = state.turn === 0 ? 1 : 0;
      save();
      render();
    };
  });
  const passBid = document.getElementById("passBid");
  if (passBid) passBid.onclick = () => {
    state.current.phase = "play";
    state.thirtySaid = [];
    state.timerEnds = 0;
    save();
    render();
  };
  const thirtyHint = document.getElementById("hint");
  if (thirtyHint) thirtyHint.onclick = () => {
    if (state.hints[state.bidLeader] < 1 || state.showHint) return;
    const next = category.answers.find((answer) => !state.thirtySaid.includes(answer));
    state.hints[state.bidLeader] -= 1;
    state.showHint = true;
    state.current.hint = next ? "جواب يبدأ بحرف: " + next.trim().charAt(0) : "ما بقي جواب.";
    save();
    render();
  };
  const startClock = document.getElementById("startClock");
  if (startClock) startClock.onclick = () => {
    state.timerEnds = Date.now() + 30000;
    save();
    render();
  };
  document.querySelectorAll("[data-said]").forEach((button) => {
    button.onclick = () => {
      if (!state.timerEnds) return;
      const answer = button.dataset.said;
      if (!state.thirtySaid.includes(answer)) state.thirtySaid.push(answer);
      if (state.thirtySaid.length >= state.bid) finishThirty(true);
      else {
        save();
        render();
      }
    };
  });
  clearInterval(timerHandle);
  if (state.timerEnds) timerHandle = setInterval(tickThirty, 250);
}

function renderThirtyBoard() {
  app.innerHTML = shell(`
    <div class="top">
      <div class="brand">ل<span>مة</span></div>
      <button class="quiet" id="leave">لعبة جديدة</button>
    </div>
    <p class="playbar">الجولة ${state.mode === "mix" ? mixRoundProgress().now : Math.min(state.round + 1, state.rounds)} من ${state.mode === "mix" ? mixRoundProgress().max : state.rounds} · دور ${escapeHtml(teamName(state.turn))} · اختاروا الفئة، وبعدين سهل أو متوسط أو صعب. كل صعوبة فيها خانتين، وحدة لكل فريق.</p>
    <div class="play">
      ${scoreBox(0, "teal")}
      <div class="board">
        ${state.selected.map((id) => {
          const category = thirtyCats().find((item) => item.id === id);
          return `<article class="category">
            <h3>${category.name}</h3>
            <div class="points">
              ${[["easy", 200, "سهل"], ["medium", 400, "متوسط"], ["hard", 600, "صعب"]].map(([level, points, label]) => `
                <div class="pair">
                  ${[0, 1].map((slot) => {
                    const used = state.used["thirty:" + id + ":" + points + ":" + slot];
                    return `<button class="tile ${used ? "used" : ""}" data-thirty-id="${id}" data-points="${points}" data-slot="${slot}" ${used ? "disabled" : ""}>${label}<small>${points}</small></button>`;
                  }).join("")}
                </div>`).join("")}
            </div>
          </article>`;
        }).join("")}
      </div>
      ${scoreBox(1, "clay")}
    </div>
  `);
  bindLeave();
  document.querySelectorAll("[data-thirty-id]").forEach((button) => {
    button.onclick = () => openThirtyTile(button.dataset.thirtyId, Number(button.dataset.points), Number(button.dataset.slot));
  });
}

function openThirtyTile(categoryId, points, slot) {
  const key = "thirty:" + categoryId + ":" + points + ":" + slot;
  if (state.used[key]) return;
  state.thirtyChoice = { categoryId, points, slot };
  state.difficulty = points === 200 ? "easy" : points === 600 ? "hard" : "medium";
  startThirtyPlay(categoryId);
}

function renderOrderBoard() {
  app.innerHTML = shell(`
    <div class="top">
      <div class="brand">ل<span>مة</span></div>
      <button class="quiet" id="leave">لعبة جديدة</button>
    </div>
    <p class="playbar">الجولة ${state.mode === "mix" ? mixRoundProgress().now : Math.min(state.round + 1, state.rounds)} من ${state.mode === "mix" ? mixRoundProgress().max : state.rounds} · دور ${escapeHtml(teamName(state.turn))} · اختاروا الفئة، وبعدين سهل أو متوسط أو صعب. كل صعوبة فيها خانتين، وحدة لكل فريق.</p>
    <div class="play">
      ${scoreBox(0, "teal")}
      <div class="board">
        ${state.selected.map((id) => {
          const category = orderBank().find((item) => item.id === id);
          return `<article class="category">
            <h3>${category.name}</h3>
            <div class="points">
              ${[["easy", 200, "سهل"], ["medium", 400, "متوسط"], ["hard", 600, "صعب"]].map(([level, points, label]) => `
                <div class="pair">
                  ${[0, 1].map((slot) => {
                    const used = state.used["order:" + id + ":" + points + ":" + slot];
                    return `<button class="tile ${used ? "used" : ""}" data-order-id="${id}" data-points="${points}" data-slot="${slot}" ${used ? "disabled" : ""}>${label}<small>${points}</small></button>`;
                  }).join("")}
                </div>`).join("")}
            </div>
          </article>`;
        }).join("")}
      </div>
      ${scoreBox(1, "clay")}
    </div>
  `);
  bindLeave();
  document.querySelectorAll("[data-order-id]").forEach((button) => {
    button.onclick = () => openOrderTile(button.dataset.orderId, Number(button.dataset.points), Number(button.dataset.slot));
  });
}

function openOrderTile(categoryId, points, slot) {
  const key = "order:" + categoryId + ":" + points + ":" + slot;
  if (state.used[key]) return;
  state.orderChoice = { categoryId, points, slot };
  state.difficulty = points === 200 ? "easy" : points === 600 ? "hard" : "medium";
  openOrderRound(categoryId);
}

function openOrderRound(categoryId) {
  const category = orderBank().find((item) => item.id === (categoryId || roundCategoryId()));
  const puzzles = category.levels[state.difficulty];
  const askedKey = "order:" + category.id + ":" + state.difficulty;
  const usedIds = state.asked[askedKey] || [];
  const available = puzzles
    .map((puzzle, index) => ({ puzzle, index }))
    .filter((item) => !usedIds.includes(item.index));
  const choice = available[Math.floor(Math.random() * available.length)] || {
    puzzle: puzzles[usedIds.length % puzzles.length],
    index: usedIds.length % puzzles.length
  };
  const puzzle = choice.puzzle;
  if (state.mode === "mix") state.mixStep = "order";
  state.current = {
    categoryId: category.id,
    text: puzzle.q,
    items: shuffle(puzzle.items),
    answer: puzzle.items,
    hint: "أول شي بالترتيب: " + puzzle.items[0],
    puzzleIndex: choice.index,
    level: state.difficulty
  };
  state.orderPick = [];
  state.orderResult = null;
  state.flash = "";
  state.showHint = false;
  state.screen = "order";
  save();
  render();
}

function renderOrder() {
  app.innerHTML = shell(`
    <div class="top">
      <div class="brand">ل<span>مة</span></div>
      <button class="quiet" id="leave">لعبة جديدة</button>
    </div>
    ${playBar()}
    <div class="play">
      ${scoreBox(0, "teal")}
      <section class="stage">
        <div class="meta">
          <span>الجولة ${state.mode === "mix" ? mixRoundProgress().now : state.round + 1} من ${state.mode === "mix" ? mixRoundProgress().max : state.rounds}</span>
          <span>دور ${escapeHtml(teamName(state.turn))}</span>
        </div>
        <p class="prompt">${escapeHtml(state.current.text)}</p>
        <div class="judge">${state.current.items.map((item) => `<button type="button" data-order="${escapeHtml(item)}" ${state.orderPick.includes(item) || state.orderResult ? "disabled" : ""}>${escapeHtml(item)}</button>`).join("")}</div>
        <p class="lead">ترتيبكم: ${state.orderPick.map(escapeHtml).join(" ← ") || "اضغطوا بالترتيب"}</p>
        ${state.orderResult ? `
          <p class="flash ${state.orderResult.correct ? "good" : ""}">${state.orderResult.correct ? "صح. الترتيب صحيح، و" + escapeHtml(state.orderResult.who) + " أخذ 300." : "غلط. الترتيب مو صحيح، وانخصم 100 من " + escapeHtml(state.orderResult.who) + "."}</p>
          ${state.orderResult.correct ? "" : `<p class="lead">الترتيب الصحيح: ${state.orderResult.answer.map(escapeHtml).join(" ← ")}</p>`}
          <button class="primary" type="button" id="orderNext">${state.mode !== "mix" && state.round + 1 >= state.rounds ? "النتيجة" : "التالي"}</button>
        ` : `
        ${state.showHint ? `<div class="hint">تلميح: ${escapeHtml(state.current.hint)}</div>` : ""}
        <button class="ghost" id="hint" ${state.hints[state.turn] > 0 && !state.showHint ? "" : "disabled"}>${state.showHint ? "التلميح ظاهر" : state.hints[state.turn] > 0 ? "تلميح" : "التلميح مستخدم"}</button>`}
      </section>
      ${scoreBox(1, "clay")}
    </div>
  `);
  bindLeave();
  const orderHint = document.getElementById("hint");
  if (orderHint) orderHint.onclick = () => {
    if (state.hints[state.turn] < 1 || state.showHint) return;
    state.hints[state.turn] -= 1;
    state.showHint = true;
    save();
    render();
  };
  const orderNext = document.getElementById("orderNext");
  if (orderNext) orderNext.onclick = () => finishOrderRound();
  document.querySelectorAll("[data-order]").forEach((button) => {
    button.onclick = () => {
      if (state.orderResult) return;
      state.orderPick.push(button.dataset.order);
      if (state.orderPick.length < 4) {
        render();
        return;
      }
      const correct = state.orderPick.every((item, index) => item === state.current.answer[index]);
      state.scores[state.turn] += correct ? 300 : -100;
      state.orderResult = {
        correct,
        who: teamName(state.turn),
        answer: state.current.answer.slice()
      };
      save();
      render();
    };
  });
}

function finishOrderRound() {
  if (state.current && state.current.puzzleIndex != null) {
    const askedKey = "order:" + state.current.categoryId + ":" + (state.current.level || state.difficulty);
    const usedIds = state.asked[askedKey] || [];
    if (!usedIds.includes(state.current.puzzleIndex)) state.asked[askedKey] = usedIds.concat(state.current.puzzleIndex);
  }
  state.orderResult = null;
  state.turn = state.turn === 0 ? 1 : 0;
  if (state.orderChoice) {
    state.used["order:" + state.orderChoice.categoryId + ":" + state.orderChoice.points + ":" + state.orderChoice.slot] = true;
    state.orderChoice = null;
  }
  if (state.mode === "mix") {
    advanceMix();
    return;
  }
  state.round += 1;
  if (state.round >= state.rounds) state.screen = "result";
  else {
    state.screen = "orderboard";
  }
  save();
  render();
}

function formatWhen(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("ar-KW", { timeZone: "Asia/Kuwait", hour: "numeric", minute: "2-digit", day: "numeric", month: "short" });
}

function renderHistory() {
  app.innerHTML = shell(`
    <div class="top">
      <div class="brand">ل<span>مة</span></div>
      <button class="quiet" id="backHome">رجوع</button>
    </div>
    <section class="panel">
      <h2>سجل الألعاب</h2>
      <p class="lead">${historyRows.length ? "اضغطوا لعبة عشان تكملونها." : "ما في ألعاب محفوظة على هالحساب."}</p>
      <div class="history">
        ${historyRows.map((game) => `<button class="mode" data-game="${escapeHtml(game.id)}"><strong>${escapeHtml(game.title)}</strong><span>${escapeHtml(formatWhen(game.updated_at))}</span></button>`).join("")}
      </div>
    </section>
  `);
  document.getElementById("backHome").onclick = () => {
    state.screen = "home";
    render();
  };
  document.querySelectorAll("[data-game]").forEach((button) => {
    button.onclick = async () => {
      try {
        const response = await fetch(apiUrl("/api/games?id=" + encodeURIComponent(button.dataset.game)), { headers: authHeaders() });
        const data = await response.json();
        if (data.ok && data.game && data.game.state) {
          Object.assign(state, data.game.state);
          repairLoadedState();
          save();
          render();
          return;
        }
      } catch {
        // Fall back to the copy saved on this device.
      }
      const local = readHistory().find((game) => game.id === button.dataset.game);
      if (!local || !local.state) return;
      Object.assign(state, local.state);
      repairLoadedState();
      save();
      render();
    };
  });
}

function render() {
  const previousScreen = render.screen || "";
  const scrollY = window.scrollY;
  if (state.screen === "setup") renderSetup();
  else if (state.screen === "level") renderLevel();
  else if (state.screen === "board") renderBoard();
  else if (state.screen === "orderboard") renderOrderBoard();
  else if (state.screen === "thirtyboard") renderThirtyBoard();
  else if (state.screen === "question") renderQuestion();
  else if (state.screen === "thirteen") renderThirteen();
  else if (state.screen === "thirty") renderThirty();
  else if (state.screen === "order") renderOrder();
  else if (state.screen === "history") renderHistory();
  else if (state.screen === "result") renderResult();
  else renderHome();
  render.screen = state.screen;
  if (previousScreen === state.screen && state.screen === "thirty") {
    window.scrollTo(0, scrollY);
    requestAnimationFrame(() => window.scrollTo(0, scrollY));
  } else {
    window.scrollTo(0, 0);
  }
}

async function loadHistory() {
  const local = readHistory();
  historyRows = local;
  try {
    const response = await fetch(apiUrl("/api/games"), { headers: authHeaders() });
    if (response.ok) {
      const data = await response.json();
      if (data && Array.isArray(data.games)) {
        historyRows = data.games;
        writeHistory(data.games);
      }
    }
  } catch {
    historyRows = local;
  }
  if (state.screen === "history") renderHistory();
}

async function boot() {
  const token = sessionToken();
  if (token) {
    try {
      const response = await fetch(apiUrl("/api/me"), { headers: authHeaders() });
      const data = await response.json();
      if (data.ok) viewerName = data.name || "";
      else localStorage.removeItem(TOKEN_KEY);
    } catch {
      viewerName = "";
    }
  }
  if (viewerName) load();
  render();
}

boot();

