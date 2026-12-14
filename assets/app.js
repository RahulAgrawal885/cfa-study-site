/* CFA Level I study site.
   Lessons and the plan are static files in this repo. Notes (notes/day-NNN.md) and progress (progress.json)
   are saved by the local server (server.py), which writes them into this folder and commits them with git.
   If the site is served without that server (e.g. GitHub Pages), it falls back to the GitHub API with a token
   kept only in this browser. */
"use strict";
const NOTES_REPO = "cfa-level1-study"; // private repo that holds notes/ and progress.json

const $ = (sel, el = document) => el.querySelector(sel);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad = (n) => String(n).padStart(3, "0");
const todayISO = () => new Date().toLocaleDateString("en-CA");
const fmtDate = (iso, opts = { weekday: "short", day: "numeric", month: "short", year: "numeric" }) =>
  new Date(iso + "T12:00:00").toLocaleDateString("en-GB", opts);
const ls = {
  get(k, d = null) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
  del(k) { try { localStorage.removeItem(k); } catch { /* ignore */ } },
};

const TYPE = {
  kickoff: { label: "Kick-off", color: "#e06c1f" },
  learn: { label: "Learn", color: null },
  practice: { label: "Practice", color: "#7b808a" },
  test: { label: "Topic test", color: "#c0392b" },
  flashcards: { label: "Flashcards", color: null, minor: true },
  rest: { label: "Rest", color: null, minor: true },
  catchup: { label: "Catch-up", color: "#7b808a" },
  skills: { label: "Skills module", color: "#7b808a" },
  review: { label: "Review", color: "#7b808a" },
  "review-topic": { label: "Topic review", color: null },
  mock: { label: "Mock exam", color: "#c0392b" },
  "mock-review": { label: "Mock review", color: "#c0392b" },
  focus: { label: "Weak spots", color: "#7b808a" },
  light: { label: "Light week", color: "#7b808a" },
  exam: { label: "Exam window", color: "#c0392b" },
};
const PHASES = { 1: "Phase 1 · Learn all ten topics", 2: "Phase 2 · Review", 3: "Phase 3 · Mock exams", 4: "Exam window" };

const S = {
  plan: null, topics: {}, modules: {}, days: [],
  progress: { completed: {}, modules: {}, tasks: {} },
  noteDays: new Set(),
  lessonCache: {},
  shas: {},
  pendingSave: null,
  local: null, // /api/status from server.py when running locally
};

/* ---------------------------------------------------------------- GitHub storage */
const Repo = {
  config() {
    const saved = ls.get("cfa.repo");
    if (saved && saved.owner && saved.repo) return { branch: "main", ...saved };
    const h = location.hostname;
    if (h.endsWith(".github.io")) {
      // The public Pages site saves notes and progress to the PRIVATE repo, never to the public one it is served from.
      return { owner: h.split(".")[0], repo: NOTES_REPO, branch: "main" };
    }
    return null;
  },
  token: () => ls.get("cfa.token"),
  canWrite() { return !!(S.local || (this.config() && this.token())); },
  where: () => (S.local ? "your folder" : "GitHub"),
  async api(path, opts = {}) {
    const c = this.config();
    const headers = { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
    const t = this.token();
    if (t) headers.Authorization = `Bearer ${t}`;
    return fetch(`https://api.github.com/repos/${c.owner}/${c.repo}/${path}`, { ...opts, headers: { ...headers, ...(opts.headers || {}) }, cache: "no-store" });
  },
  b64encode(text) {
    const bytes = new TextEncoder().encode(text);
    let bin = "";
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  },
  b64decode(b64) {
    const bin = atob(b64.replace(/\n/g, ""));
    return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
  },
  // Read a repo file: through the API when we can write (always fresh), otherwise from the published site.
  async read(path) {
    if (S.local) {
      const r = await fetch(`${path}?t=${Date.now()}`, { cache: "no-store" });
      return r.ok ? r.text() : null;
    }
    if (this.canWrite()) {
      const r = await this.api(`contents/${path}?ref=${encodeURIComponent(this.config().branch)}`);
      if (r.status === 404) { delete S.shas[path]; return null; }
      if (!r.ok) throw new Error(`GitHub ${r.status}`);
      const j = await r.json();
      S.shas[path] = j.sha;
      return this.b64decode(j.content);
    }
    const r = await fetch(`${path}?t=${Date.now()}`, { cache: "no-store" });
    return r.ok ? r.text() : null;
  },
  async write(path, text, message, retry = true) {
    if (S.local) {
      const r = await fetch(`api/file?path=${encodeURIComponent(path)}`, { method: "PUT", body: text, headers: { "Content-Type": "text/plain; charset=utf-8" } });
      if (!r.ok) throw new Error(`local save failed (${r.status})`);
      return;
    }
    const c = this.config();
    if (!(path in S.shas)) await this.read(path).catch(() => null);
    const body = { message, content: this.b64encode(text), branch: c.branch };
    if (S.shas[path]) body.sha = S.shas[path];
    const r = await this.api(`contents/${path}`, { method: "PUT", body: JSON.stringify(body), headers: { "Content-Type": "application/json" } });
    if ((r.status === 409 || r.status === 422) && retry) { delete S.shas[path]; return this.write(path, text, message, false); }
    if (!r.ok) throw new Error(`GitHub ${r.status}: ${(await r.json().catch(() => ({}))).message || "save failed"}`);
    S.shas[path] = (await r.json()).content.sha;
  },
  async listNotes() {
    if (S.local) { const r = await fetch("api/notes", { cache: "no-store" }); return r.ok ? r.json() : []; }
    if (!this.config()) return [];
    const r = await this.api(`contents/notes?ref=${encodeURIComponent(this.config().branch)}`);
    if (!r.ok) return [];
    const files = await r.json();
    for (const f of files) S.shas[f.path] = f.sha;
    return files.map((f) => /^day-(\d+)\.md$/.exec(f.name)).filter(Boolean).map((m) => +m[1]);
  },
};

/* ---------------------------------------------------------------- notes + progress */
const notePath = (n) => `notes/day-${pad(n)}.md`;

function splitFrontMatter(text) {
  const m = /^---\n[\s\S]*?\n---\n?/.exec(text || "");
  return m ? text.slice(m[0].length).replace(/^\n/, "") : text || "";
}
function withFrontMatter(n, body) {
  const d = S.days[n - 1];
  return `---\nday: ${n}\ndate: ${d.date}\ntitle: "${d.title.replace(/"/g, "'")}"\nmodules: [${d.modules.filter(() => d.type === "learn").join(", ")}]\nupdated: ${new Date().toISOString()}\n---\n\n${body.trim()}\n`;
}

const Notes = {
  local: (n) => ls.get(`cfa.note.${n}`),
  async load(n) {
    const local = this.local(n);
    if (local && !local.synced) return local.text; // unsynced draft wins
    try {
      const remote = await Repo.read(notePath(n));
      if (remote != null) {
        const body = splitFrontMatter(remote);
        ls.set(`cfa.note.${n}`, { text: body, synced: true, t: Date.now() });
        S.noteDays.add(n);
        return body;
      }
    } catch (e) { console.warn(e); }
    return local ? local.text : "";
  },
  saveLocal(n, text) {
    ls.set(`cfa.note.${n}`, { text, synced: false, t: Date.now() });
    if (text.trim()) S.noteDays.add(n);
  },
  async saveRemote(n, text) {
    if (!Repo.canWrite()) return false;
    await Repo.write(notePath(n), withFrontMatter(n, text), `Notes: day ${n} (${S.days[n - 1].date})`);
    ls.set(`cfa.note.${n}`, { text, synced: true, t: Date.now() });
    return true;
  },
  unsynced() {
    const out = [];
    for (let i = 1; i <= S.days.length; i++) { const l = this.local(i); if (l && !l.synced && l.text.trim()) out.push(i); }
    return out;
  },
};

const Progress = {
  timer: null,
  async load() {
    let remote = null;
    try { const t = await Repo.read("progress.json"); remote = t ? JSON.parse(t) : null; } catch (e) { console.warn(e); }
    const local = ls.get("cfa.progress");
    const merged = { completed: {}, modules: {}, tasks: {} };
    for (const src of [remote, local]) {
      if (!src) continue;
      for (const k of Object.keys(merged)) Object.assign(merged[k], src[k] || {});
    }
    S.progress = merged;
  },
  save() {
    ls.set("cfa.progress", S.progress);
    if (!Repo.canWrite()) return;
    clearTimeout(this.timer);
    this.timer = setTimeout(async () => {
      try {
        setSync("Saving progress…");
        await Repo.write("progress.json", JSON.stringify(S.progress, null, 1) + "\n", "Update study progress");
        setSync();
      } catch (e) { setSync(`Progress not saved: ${e.message}`, "local"); }
    }, 1500);
  },
};

function isDayDone(n) { return !!S.progress.completed[n]; }
function moduleStudied(id) {
  if (S.progress.modules[id]) return S.progress.modules[id];
  const d = S.days.find((x) => x.type === "learn" && x.modules.includes(id) && isDayDone(x.day));
  return d ? S.progress.completed[d.day] : null;
}
function learnDayFor(id) { return S.days.find((d) => d.type === "learn" && d.modules.includes(id)); }
function setDayDone(n, done) {
  const d = S.days[n - 1];
  if (done) {
    S.progress.completed[n] = todayISO();
    if (d.type === "learn") for (const m of d.modules) S.progress.modules[m] = S.progress.modules[m] || todayISO();
  } else {
    delete S.progress.completed[n];
  }
  Progress.save();
}

/* ---------------------------------------------------------------- markdown with math */
function md(src) {
  const math = [];
  const keep = (tex, display) => { math.push([tex, display]); return `@@MATH${math.length - 1}@@`; };
  let s = String(src || "")
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => keep(t, true))
    .replace(/(^|[^\\$\w])\$(?!\s)([^$\n]*?[^\s\\])\$(?!\d)/g, (_, pre, t) => pre + keep(t, false));
  let html = window.marked ? marked.parse(s, { gfm: true }) : `<pre>${esc(s)}</pre>`;
  html = html.replace(/@@MATH(\d+)@@/g, (_, i) => {
    const [tex, display] = math[+i];
    try { return katex.renderToString(tex, { displayMode: display, throwOnError: false }); }
    catch { return esc(tex); }
  });
  return html;
}

/* ---------------------------------------------------------------- shell */
function setSync(text, cls) {
  const el = $("#sync");
  const c = Repo.config();
  if (!text && S.local) {
    const g = S.local;
    if (g.error) { text = `Saved to your folder · git: ${g.error}`; cls = "local"; }
    else if (!g.git) { text = "Saved to your folder (not a git repo)"; cls = "ok"; }
    else { text = `Saved to your folder · ${g.lastPush ? `pushed ${new Date(g.lastPush).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}` : g.remote ? "auto-commits to GitHub" : "auto-commits to git"}`; cls = "ok"; }
  }
  if (!text) {
    if (Repo.canWrite()) { text = `Saving to GitHub · ${c.owner}/${c.repo}`; cls = "ok"; }
    else { text = "Notes saved in this browser only · connect GitHub in Settings"; cls = "local"; }
  }
  el.textContent = text;
  el.className = `sync ${cls || ""}`;
}
async function refreshLocalStatus() {
  const st = await fetch("api/status", { cache: "no-store" }).then((r) => r.json()).catch(() => null);
  if (st) { S.local = st; setSync(); }
}
function setNav(key) {
  document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === key));
}
function currentDay() {
  const t = todayISO();
  if (t < S.days[0].date) return { n: 1, before: true };
  const i = S.days.findIndex((d) => d.date === t);
  return i >= 0 ? { n: i + 1 } : { n: S.days.length, after: true };
}
function topicColor(d) { return d.topic ? S.topics[d.topic].color : TYPE[d.type]?.color || "#7b808a"; }

async function init() {
  const theme = ls.get("cfa.theme");
  if (theme) document.documentElement.dataset.theme = theme;
  const r = await fetch("data/plan.json", { cache: "no-store" });
  S.plan = await r.json();
  S.days = S.plan.days;
  for (const t of S.plan.topics) { S.topics[t.id] = t; for (const m of t.modules) S.modules[m.id] = m; }
  S.local = await fetch("api/status", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
  setSync();
  if (S.local) setInterval(refreshLocalStatus, 15000);
  await Progress.load();
  Repo.listNotes().then((days) => { days.forEach((n) => S.noteDays.add(n)); if (!location.hash || location.hash === "#/") route(); }).catch(() => {});
  for (let i = 1; i <= S.days.length; i++) { const l = Notes.local(i); if (l && l.text.trim()) S.noteDays.add(i); }
  window.addEventListener("hashchange", route);
  // Drafts are already in localStorage; this just tries to push the last edit before the tab closes.
  window.addEventListener("beforeunload", () => { if (S.pendingSave) S.pendingSave(); });
  route();
}

async function route() {
  if (S.pendingSave) { const f = S.pendingSave; S.pendingSave = null; f(); }
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
  const app = $("#app");
  window.scrollTo(0, 0);
  try {
    if (parts[0] === "day" && parts.length >= 4) return await viewStudy(app, +parts[1], `${parts[2]}/${parts[3]}`);
    if (parts[0] === "day") return await viewDay(app, +parts[1]);
    if (parts[0] === "concept") {
      const id = `${parts[1]}/${parts[2]}`;
      const d = learnDayFor(id);
      location.replace(`#/day/${d ? d.day : 1}/${id}`);
      return;
    }
    if (parts[0] !== "read") closeReader();
    if (parts[0] === "library") return await viewLibrary(app);
    if (parts[0] === "read") return await viewReader(app, parts[1], Math.max(1, +parts[2] || 1));
    if (parts[0] === "cases") return await viewDoc(app, "case-studies/README.md", "cases");
    if (parts[0] === "tracker") return await viewDoc(app, "readings-tracker.md", "tracker");
    if (parts[0] === "doc") return await viewDoc(app, parts.slice(1).join("/"), parts[1] === "case-studies" ? "cases" : "");
    if (parts[0] === "concepts") return viewConcepts(app);
    if (parts[0] === "notes") return await viewNotes(app);
    if (parts[0] === "settings") return viewSettings(app);
    return viewHome(app);
  } catch (e) {
    console.error(e);
    app.innerHTML = `<div class="card"><h2>Something went wrong</h2><p class="muted">${esc(e.message)}</p><a class="btn" href="#/">Back to plan</a></div>`;
  }
}

/* ---------------------------------------------------------------- home */
function viewHome(app) {
  setNav("home");
  const cur = currentDay();
  const d = S.days[cur.n - 1];
  const studied = Object.values(S.modules).filter((m) => moduleStudied(m.id)).length;
  const totalMods = Object.keys(S.modules).length;
  const doneDays = Object.keys(S.progress.completed).length;
  const hours = Math.round(S.days.filter((x) => isDayDone(x.day)).reduce((s, x) => s + x.minutes, 0) / 60);
  const examDays = Math.max(0, Math.round((new Date(S.plan.examWindow[0] + "T00:00:00") - new Date(todayISO() + "T00:00:00")) / 86400000));
  const behind = S.days.filter((x) => x.date < todayISO() && !isDayDone(x.day) && ["learn", "test"].includes(x.type));
  const firstLesson = d.type === "learn" && d.modules[0];

  const eyebrow = cur.before
    ? `Starts ${fmtDate(S.days[0].date)} · ${Math.round((new Date(S.days[0].date) - new Date(todayISO())) / 86400000)} days to go`
    : cur.after ? "Plan finished" : `Today · Day ${d.day} of ${S.days.length} · Week ${d.week}`;

  let html = `<section class="hero">
    <div class="card today">
      <div class="eyebrow">${esc(eyebrow)}</div>
      <h1>${esc(d.title)}</h1>
      <div class="row small muted" style="margin-bottom:12px">
        <span class="pill"><span class="dot" style="background:${topicColor(d)}"></span>${esc(d.topic ? S.topics[d.topic].name : TYPE[d.type].label)}</span>
        <span>${fmtDate(d.date)}</span><span>· ${d.minutes ? `${d.minutes} min` : "day off"}</span>
        ${isDayDone(d.day) ? `<span class="pill" style="background:var(--done-soft)">✓ Done</span>` : ""}
      </div>
      <ul>${d.tasks.slice(0, 5).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      <div class="row">
        ${firstLesson ? `<a class="btn primary" href="#/day/${d.day}/${firstLesson}">Start studying →</a>` : ""}
        <a class="btn ${firstLesson ? "" : "primary"}" href="#/day/${d.day}">Open day ${d.day}</a>
        ${behind.length ? `<a class="btn" href="#/day/${behind[0].day}">Catch up: day ${behind[0].day}</a>` : ""}
      </div>
    </div>
    <div class="stats">
      <div class="card stat"><b>${studied}<span class="muted" style="font-size:1rem"> / ${totalMods}</span></b><span>concepts studied</span>
        <div class="bar" style="margin-top:8px"><span style="width:${(studied / totalMods) * 100}%"></span></div></div>
      <div class="card stat"><b>${doneDays}</b><span>days completed</span></div>
      <div class="card stat"><b>${hours}<span class="muted" style="font-size:1rem"> / 350 h</span></b><span>study hours logged</span></div>
      <div class="card stat"><b>${examDays}</b><span>days to the exam window</span></div>
    </div>
  </section>`;

  html += `<div class="section-head"><h2>Concepts by topic</h2><span class="muted small">in study order · click any concept to open it</span><span class="spacer"></span><a href="#/concepts" class="small">All concepts →</a></div>
  <div class="topics">${S.plan.topics.map((t) => {
    const n = t.modules.filter((m) => moduleStudied(m.id)).length;
    return `<div class="card topic-card">
      <h3><span class="sw" style="background:${t.color}"></span>${esc(t.name)}<span class="spacer"></span><span class="muted small">${n}/${t.modules.length}</span></h3>
      <div class="muted small">${esc(t.weight)} of exam · ~${t.hours} h</div>
      <div class="bar" style="margin-top:8px"><span style="width:${(n / t.modules.length) * 100}%;background:${t.color}"></span></div>
      <div class="chips">${t.modules.map((m) => `<a class="chip ${moduleStudied(m.id) ? "studied" : ""}" href="#/concept/${m.id}" title="${esc(m.title)}">${esc(shortTitle(m.title))}</a>`).join("")}</div>
    </div>`;
  }).join("")}</div>`;

  html += `<div class="section-head"><h2>Day-by-day plan</h2><span class="muted small">${fmtDate(S.days[0].date)} → ${fmtDate(S.days.at(-1).date)}</span></div>
  <div class="legend"><span><i style="background:var(--done-soft)"></i>Done</span><span><i style="outline:2px solid var(--today);background:var(--surface)"></i>Today</span>
    <span><i style="background:var(--warn-soft)"></i>Missed</span><span><i style="background:var(--surface-2)"></i>Flashcards / rest</span><span>✎ has notes</span></div>
  ${calendarHTML(cur)}`;
  app.innerHTML = html;
  const todayCell = $(".cell.today", app);
  if (todayCell && !cur.before) todayCell.scrollIntoView({ block: "nearest" });
}

function shortTitle(t) {
  return t.replace(/^(Fixed-Income|Analyzing|Analysis of|Introduction to( the)?|Pricing and Valuation of|Standard [IVX]+:)\s*/i, "").replace(/\s*\(.*\)$/, "");
}

function calendarHTML(cur) {
  const t = todayISO();
  let html = `<div class="calendar"><div></div>${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((x) => `<div class="dow">${x}</div>`).join("")}`;
  let phase = 0;
  const weeks = {};
  for (const d of S.days) (weeks[d.week] ||= []).push(d);
  for (const [w, days] of Object.entries(weeks)) {
    if (days[0].phase !== phase) { phase = days[0].phase; html += `<div class="phase-row">${PHASES[phase]}</div>`; }
    const topic = days.find((d) => d.topic && d.type === "learn")?.topic;
    html += `<div class="wk-label"><b>Week ${w}</b><span>${fmtDate(days[0].date, { day: "numeric", month: "short" })}${topic && phase === 1 ? ` · ${esc(S.topics[topic].name.split(" ")[0])}` : ""}</span></div>`;
    for (let i = 0; i < 7; i++) {
      const d = days[i];
      if (!d) { html += "<div></div>"; continue; }
      const minor = TYPE[d.type]?.minor;
      const cls = ["cell", minor && "minor", isDayDone(d.day) && "done", d.day === cur.n && !cur.before && "today",
        !isDayDone(d.day) && d.date < t && !minor && "missed"].filter(Boolean).join(" ");
      html += `<a class="${cls}" style="--c:${minor ? "transparent" : topicColor(d)}" href="#/day/${d.day}" title="Day ${d.day} · ${esc(fmtDate(d.date))}\n${esc(d.title)}">
        <span class="d"><span>${fmtDate(d.date, { day: "numeric", month: "short" })}</span></span>
        <span class="t">${esc(minor ? TYPE[d.type].label : d.title)}</span>
        ${S.noteDays.has(d.day) ? `<span class="note-flag">✎</span>` : ""}</a>`;
    }
  }
  return html + "</div>";
}

/* ---------------------------------------------------------------- day */
function dayHeader(d, extra = "") {
  const prev = d.day > 1 ? `<a class="btn small" href="#/day/${d.day - 1}">← Day ${d.day - 1}</a>` : "";
  const next = d.day < S.days.length ? `<a class="btn small" href="#/day/${d.day + 1}">Day ${d.day + 1} →</a>` : "";
  return `<div class="day-head">
    <div style="flex:1;min-width:260px">
      <div class="muted small">Day ${d.day} of ${S.days.length} · ${fmtDate(d.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })} · Week ${d.week}</div>
      <h1>${esc(d.title)}</h1>
      <div class="row small">
        <span class="pill"><span class="dot" style="background:${topicColor(d)}"></span>${esc(TYPE[d.type]?.label || d.type)}${d.topic ? ` · ${esc(S.topics[d.topic].name)}` : ""}</span>
        <span class="muted">${d.minutes ? `${d.minutes} min planned` : "Day off"}</span>${extra}
      </div>
    </div>
    <div class="row">${prev}${next}
      <button class="btn ${isDayDone(d.day) ? "success" : "primary"}" id="done-btn">${isDayDone(d.day) ? "✓ Day completed" : "Mark day complete"}</button>
    </div>
  </div>`;
}
function wireDoneButton(app, d, rerender) {
  $("#done-btn", app).onclick = () => { setDayDone(d.day, !isDayDone(d.day)); rerender(); };
}

async function viewDay(app, n) {
  setNav("home");
  const d = S.days[n - 1];
  if (!d) return viewHome(app);
  const checked = new Set(S.progress.tasks[n] || []);
  const isLearn = d.type === "learn";
  const mods = d.modules.map((id) => S.modules[id]);
  app.innerHTML = `${dayHeader(d)}
  <div class="day-grid">
    <div style="display:grid;gap:20px;align-content:start">
      ${mods.length ? `<div class="card"><h2>${isLearn ? "Content to learn today" : "Concepts to review"}</h2>
        <p class="muted small" style="margin-top:-4px">${isLearn ? "Open each lesson, work through it, and write notes beside it." : "Revisit these lessons and your notes from when you first studied them."}</p>
        <div class="lesson-list">${mods.map((m, i) => {
          const firstDay = learnDayFor(m.id);
          return `<a class="lesson-link ${moduleStudied(m.id) ? "studied" : ""}" href="#/day/${n}/${m.id}">
            <span class="num" style="background:${S.topics[m.topic].color}"><span>${i + 1}</span></span>
            <span><b>${esc(m.title)}</b><br><span class="meta">${esc(S.topics[m.topic].name)}${!isLearn && firstDay ? ` · first studied on day ${firstDay.day}` : ""}</span></span>
            <span class="go">${isLearn ? "Study" : "Open"} →</span></a>`;
        }).join("")}</div></div>` : ""}
      <div class="card"><h2>Today's tasks</h2>
        <ul class="tasks">${d.tasks.map((t, i) => `<li class="${checked.has(i) ? "checked" : ""}"><input type="checkbox" data-i="${i}" ${checked.has(i) ? "checked" : ""} id="t${i}"><label for="t${i}"><span>${esc(t)}</span></label></li>`).join("")}</ul>
      </div>
    </div>
    <div class="card" id="notes-host"></div>
  </div>`;
  wireDoneButton(app, d, () => viewDay(app, n));
  app.querySelectorAll(".tasks input").forEach((cb) => cb.addEventListener("change", () => {
    const set = new Set(S.progress.tasks[n] || []);
    cb.checked ? set.add(+cb.dataset.i) : set.delete(+cb.dataset.i);
    S.progress.tasks[n] = [...set].sort((a, b) => a - b);
    cb.closest("li").classList.toggle("checked", cb.checked);
    Progress.save();
  }));
  await mountNotes($("#notes-host", app), d, null);
}

/* ---------------------------------------------------------------- study (lesson + notes) */
async function loadLesson(m) {
  if (S.lessonCache[m.id]) return S.lessonCache[m.id];
  const r = await fetch(m.file, { cache: "no-cache" });
  const text = r.ok ? await r.text() : `# ${m.title}\n\n_This lesson file (\`${m.file}\`) has not been written yet._`;
  return (S.lessonCache[m.id] = text);
}

async function viewStudy(app, n, id) {
  setNav("home");
  const d = S.days[n - 1];
  const m = S.modules[id];
  if (!d || !m) return viewHome(app);
  const mods = d.modules.map((x) => S.modules[x]);
  const idx = mods.findIndex((x) => x.id === id);
  const nextMod = idx >= 0 ? mods[idx + 1] : null;
  app.innerHTML = `<div class="crumbs"><a href="#/">Plan</a> / <a href="#/day/${n}">Day ${n} · ${fmtDate(d.date, { day: "numeric", month: "short" })}</a> / ${esc(S.topics[m.topic].name)}</div>
  <div class="study">
    <article class="card lesson">
      ${mods.length > 1 ? `<div class="lesson-tabs">${mods.map((x, i) => `<a class="btn small ${x.id === id ? "primary" : ""}" href="#/day/${n}/${x.id}">${i + 1}. ${esc(shortTitle(x.title))}</a>`).join("")}</div>` : ""}
      <div class="prose" id="lesson"><p class="muted">Loading lesson…</p></div>
      <div class="lesson-foot">
        <label class="row" style="gap:8px;cursor:pointer"><input type="checkbox" id="studied" ${moduleStudied(id) ? "checked" : ""} style="width:18px;height:18px;accent-color:var(--done)"> <b>I've studied this concept</b></label>
        <span class="spacer"></span>
        <a class="btn small" href="https://github.com/${Repo.config() ? `${Repo.config().owner}/${Repo.config().repo}/blob/${Repo.config().branch}/${m.file}` : ""}" target="_blank" rel="noopener" ${Repo.config() ? "" : "hidden"}>View source</a>
        ${nextMod ? `<a class="btn primary" href="#/day/${n}/${nextMod.id}">Next: ${esc(shortTitle(nextMod.title))} →</a>`
          : `<a class="btn primary" href="#/day/${n}">Back to day ${n} →</a>`}
      </div>
    </article>
    <aside class="card notes-panel" id="notes-host"></aside>
  </div>`;
  $("#studied", app).addEventListener("change", (e) => {
    if (e.target.checked) S.progress.modules[id] = todayISO(); else delete S.progress.modules[id];
    Progress.save();
  });
  const firstDay = learnDayFor(id);
  const [lesson, earlier] = await Promise.all([
    loadLesson(m),
    firstDay && firstDay.day !== n ? Notes.load(firstDay.day) : "",
    mountNotes($("#notes-host", app), d, m),
  ]);
  $("#lesson", app).innerHTML = md(lesson);
  $("#lesson", app).querySelectorAll("a[href^='http']").forEach((a) => { a.target = "_blank"; a.rel = "noopener"; });
  if (earlier && earlier.trim()) {
    $("#lesson", app).insertAdjacentHTML("afterbegin", `<details open><summary>Your notes from day ${firstDay.day} (${fmtDate(firstDay.date, { day: "numeric", month: "short" })}), when you first studied this</summary>${md(earlier)}</details>`);
  }
}

/* ---------------------------------------------------------------- notes editor */
async function mountNotes(host, d, mod) {
  const n = d.day;
  host.innerHTML = `<div class="row"><h2>My notes · Day ${n}</h2><span class="spacer"></span>
      <div class="seg"><button class="on" data-mode="write">Write</button><button data-mode="preview">Preview</button></div></div>
    <div class="hint">Markdown works: **bold**, - lists, ## headings, $math$. Notes for every lesson today go in this one file.</div>
    <textarea id="note-text" spellcheck="true" placeholder="Loading…" disabled></textarea>
    <div class="notes-preview prose" id="note-preview" hidden></div>
    <div class="row">
      ${mod ? `<button class="btn small" id="note-heading" title="Add a heading for this concept">+ Heading for this concept</button>` : ""}
      <span class="save-state" id="note-state"></span><span class="spacer"></span>
      <button class="btn small" id="note-pdf">Export PDF</button>
      <button class="btn small primary" id="note-save">Save</button>
    </div>`;
  const ta = $("#note-text", host), state = $("#note-state", host), preview = $("#note-preview", host);
  let text = await Notes.load(n);
  let dirty = false, timer = null;
  const local = Notes.local(n);
  ta.value = text;
  ta.disabled = false;
  ta.placeholder = `Write what you learned on day ${n}: key ideas, formulas, mistakes to avoid, questions to revisit…`;

  const show = (msg, cls = "") => { state.textContent = msg; state.className = `save-state ${cls}`; };
  if (local && !local.synced && local.text.trim()) show(Repo.canWrite() ? "Unsaved draft from this browser" : "Saved in this browser", "dirty");
  else if (text.trim()) show(Repo.canWrite() ? `Saved to ${Repo.where()}` : "Saved", "saved");

  const ensureHeading = () => {
    if (!mod) return;
    const h = `## ${mod.title}`;
    if (!ta.value.includes(h)) {
      ta.value = (ta.value.trim() ? ta.value.trimEnd() + "\n\n" : "") + h + "\n\n- ";
      onInput();
    }
    ta.focus();
    ta.setSelectionRange(ta.value.indexOf(h) + h.length + 3, ta.value.indexOf(h) + h.length + 3);
  };

  const flush = async () => {
    clearTimeout(timer);
    S.pendingSave = null;
    if (!dirty) return;
    const value = ta.value;
    dirty = false;
    if (!Repo.canWrite()) { show("Saved in this browser", "saved"); return; }
    show(`Saving to ${Repo.where()}…`);
    try { await Notes.saveRemote(n, value); show(`Saved to ${Repo.where()} · ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`, "saved"); }
    catch (e) { dirty = true; show(`Not saved to ${Repo.where()} (${e.message}); kept in this browser`, "dirty"); }
  };
  function onInput() {
    dirty = true;
    Notes.saveLocal(n, ta.value);
    show(Repo.canWrite() ? "Unsaved changes · autosaves in a few seconds" : "Saved in this browser", Repo.canWrite() ? "dirty" : "saved");
    clearTimeout(timer);
    timer = setTimeout(flush, S.local ? 3000 : 15000);
    S.pendingSave = flush;
  }
  ta.addEventListener("input", onInput);
  ta.addEventListener("keydown", (e) => { if ((e.metaKey || e.ctrlKey) && e.key === "s") { e.preventDefault(); flush(); } });
  $("#note-save", host).onclick = () => { if (!dirty && local && !local.synced) dirty = true; flush(); };
  if (mod) $("#note-heading", host).onclick = ensureHeading;
  host.querySelectorAll(".seg button").forEach((b) => b.onclick = () => {
    host.querySelectorAll(".seg button").forEach((x) => x.classList.toggle("on", x === b));
    const pv = b.dataset.mode === "preview";
    preview.hidden = !pv; ta.hidden = pv;
    if (pv) preview.innerHTML = ta.value.trim() ? md(ta.value) : `<p class="muted">Nothing written yet.</p>`;
  });
  $("#note-pdf", host).onclick = () => exportPDF([{ day: d, text: ta.value }], `CFA-L1-notes-day-${pad(n)}.pdf`);
}

/* ---------------------------------------------------------------- concepts */
function viewConcepts(app) {
  setNav("concepts");
  const filter = ls.get("cfa.conceptFilter", "all");
  const studiedCount = Object.values(S.modules).filter((m) => moduleStudied(m.id)).length;
  app.innerHTML = `<div class="row" style="margin-bottom:6px"><h1 style="margin:0">Concepts</h1><span class="spacer"></span>
      <span class="muted">${studiedCount} of ${Object.keys(S.modules).length} studied</span></div>
    <p class="muted" style="margin-top:0">Every Level I learning module in the order you study it. Click one to open the lesson with that day's notes beside it.</p>
    <div class="filter">${["all", "studied", "todo"].map((f) => `<button class="btn small ${filter === f ? "primary" : ""}" data-f="${f}">${{ all: "All", studied: "Studied", todo: "Not yet" }[f]}</button>`).join("")}</div>
    ${S.plan.topics.map((t) => {
      const rows = t.modules.filter((m) => filter === "all" || (filter === "studied") === !!moduleStudied(m.id));
      if (!rows.length) return "";
      const n = t.modules.filter((m) => moduleStudied(m.id)).length;
      return `<div class="card concept-topic">
        <h2 class="row" style="gap:8px"><span class="pill"><span class="dot" style="background:${t.color}"></span>${esc(t.weight)}</span>${esc(t.name)}<span class="spacer"></span><span class="muted small">${n}/${t.modules.length}</span></h2>
        ${rows.map((m) => {
          const ld = learnDayFor(m.id);
          const st = moduleStudied(m.id);
          return `<div class="concept-row ${st ? "studied" : ""}">
            <span class="tick">${st ? "✓" : ""}</span>
            <a href="#/day/${ld.day}/${m.id}">${esc(m.title)}</a>
            <span class="when">${st ? `Studied ${fmtDate(st, { day: "numeric", month: "short" })}` : `Day ${ld.day} · ${fmtDate(ld.date, { weekday: "short", day: "numeric", month: "short" })}`}</span>
            ${S.noteDays.has(ld.day) ? `<a class="btn small" href="#/day/${ld.day}/${m.id}">✎ Notes</a>` : `<span></span>`}
          </div>`;
        }).join("")}
      </div>`;
    }).join("")}`;
  app.querySelectorAll("[data-f]").forEach((b) => b.onclick = () => { ls.set("cfa.conceptFilter", b.dataset.f); viewConcepts(app); });
}

/* ---------------------------------------------------------------- all notes + PDF */
async function viewNotes(app) {
  setNav("notes");
  app.innerHTML = `<p class="loading">Loading your notes…</p>`;
  const days = [...S.noteDays].sort((a, b) => a - b);
  const entries = [];
  for (let i = 0; i < days.length; i += 6) {
    const chunk = await Promise.all(days.slice(i, i + 6).map(async (n) => ({ day: S.days[n - 1], text: await Notes.load(n) })));
    entries.push(...chunk.filter((e) => e.text.trim()));
  }
  const topicSel = ls.get("cfa.notesTopic", "");
  const shown = entries.filter((e) => !topicSel || e.day.topic === topicSel);
  const unsynced = Repo.canWrite() ? Notes.unsynced() : [];
  app.innerHTML = `<div class="row" style="margin-bottom:6px"><h1 style="margin:0">My notes</h1><span class="spacer"></span>
      <select id="topic-sel" class="btn small"><option value="">All topics</option>${S.plan.topics.map((t) => `<option value="${t.id}" ${t.id === topicSel ? "selected" : ""}>${esc(t.name)}</option>`).join("")}</select>
      <button class="btn small" id="print">Print</button>
      <button class="btn primary small" id="pdf-all" ${shown.length ? "" : "disabled"}>Export ${shown.length} as PDF</button></div>
    <p class="muted" style="margin-top:0">${entries.length} day${entries.length === 1 ? "" : "s"} of notes. ${S.local ? `Stored as Markdown in the <code>notes/</code> folder of your project.` : Repo.config() ? `Stored as Markdown in <a href="https://github.com/${Repo.config().owner}/${Repo.config().repo}/tree/${Repo.config().branch}/notes" target="_blank" rel="noopener">notes/</a> in your repository.` : ""}</p>
    ${unsynced.length ? `<div class="msg err">${unsynced.length} note${unsynced.length > 1 ? "s are" : " is"} only in this browser (days ${unsynced.join(", ")}). <button class="btn small" id="sync-now">Save them to ${Repo.where()}</button></div>` : ""}
    <div id="notes-list" style="margin-top:16px">${shown.length ? shown.map((e) => `<div class="card note-card">
      <header><b><a href="#/day/${e.day.day}">Day ${e.day.day}</a> · ${esc(e.day.title)}</b><span class="spacer"></span>
        <span class="muted small">${fmtDate(e.day.date)}</span>
        <button class="btn small" data-pdf="${e.day.day}">PDF</button></header>
      <div class="prose">${md(e.text)}</div></div>`).join("")
      : `<div class="card empty">No notes yet. Open today's lesson and start writing in the notes panel.</div>`}</div>`;
  $("#topic-sel", app).onchange = (e) => { ls.set("cfa.notesTopic", e.target.value); viewNotes(app); };
  $("#pdf-all", app).onclick = () => exportPDF(shown, `CFA-L1-notes${topicSel ? "-" + topicSel : ""}.pdf`);
  $("#print", app).onclick = () => window.print();
  app.querySelectorAll("[data-pdf]").forEach((b) => b.onclick = () => {
    const e = shown.find((x) => x.day.day === +b.dataset.pdf);
    exportPDF([e], `CFA-L1-notes-day-${pad(e.day.day)}.pdf`);
  });
  const syncBtn = $("#sync-now", app);
  if (syncBtn) syncBtn.onclick = async () => {
    syncBtn.disabled = true;
    for (const n of unsynced) { syncBtn.textContent = `Saving day ${n}…`; await Notes.saveRemote(n, Notes.local(n).text).catch((e) => alert(e.message)); }
    viewNotes(app);
  };
}

async function exportPDF(entries, filename) {
  const stage = $("#pdf-stage");
  const title = entries.length === 1 ? `Day ${entries[0].day.day} · ${entries[0].day.title}` : "CFA Level I · My study notes";
  stage.innerHTML = `<div class="pdf-doc"><h1>${esc(title)}</h1><div class="meta">Exported ${fmtDate(todayISO())} · ${entries.length} day${entries.length > 1 ? "s" : ""} of notes</div>
    ${entries.map((e) => `<div class="entry">${entries.length > 1 ? `<h2>Day ${e.day.day} · ${esc(e.day.title)}</h2>` : ""}<div class="meta">${fmtDate(e.day.date)}${e.day.topic ? " · " + esc(S.topics[e.day.topic].name) : ""}</div>${md(e.text)}</div>`).join("")}</div>`;
  const el = stage.firstElementChild;
  if (!window.html2pdf) { window.print(); return; }
  try {
    await html2pdf().set({
      margin: [12, 12, 14, 12], filename,
      image: { type: "jpeg", quality: 0.95 },
      html2canvas: { scale: 2, useCORS: true, backgroundColor: "#ffffff" },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      pagebreak: { mode: ["css", "legacy"], avoid: [".katex-display", "tr", "pre"] },
    }).from(el).save();
  } finally { stage.innerHTML = ""; }
}

/* ---------------------------------------------------------------- settings */
function viewSettings(app) {
  setNav("settings");
  const c = Repo.config() || { owner: "", repo: "", branch: "main" };
  const theme = ls.get("cfa.theme", "");
  const L = S.local;
  app.innerHTML = `<h1>Settings</h1>
  ${L ? `<div class="card" style="max-width:820px;margin-bottom:20px">
    <h2>Running locally</h2>
    <p>Notes and progress are saved into <code>${esc(L.folder)}</code> (the <code>notes/</code> folder and <code>progress.json</code>).</p>
    <p class="muted">${L.git ? `${L.remote ? "About 10 seconds after you stop writing, they are committed and pushed to GitHub as a backup." : "They are committed to git; no GitHub remote is set up."}
      ${L.lastCommit ? `<br>Last commit: ${new Date(L.lastCommit).toLocaleString()}` : ""}${L.lastPush ? ` · last push: ${new Date(L.lastPush).toLocaleString()}` : ""}` : "This folder is not a git repository, so nothing is committed."}</p>
    ${L.error ? `<div class="msg err">Git problem: ${esc(L.error)}. Your notes are still saved in the folder.</div>` : ""}
  </div>` : ""}
  <div class="card settings" style="max-width:820px" ${L ? "hidden" : ""}>
    <h2>Save notes to your GitHub repository</h2>
    <p class="muted">To let this page commit your notes (<code>notes/day-NNN.md</code>) and progress (<code>progress.json</code>) to your <b>private</b> repository (<code>${esc(NOTES_REPO)}</code>, not the public site), paste a GitHub token below. The token stays in this browser only; you do this once per browser.</p>
    <ol>
      <li>Open <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">GitHub → Fine-grained token</a>.</li>
      <li>Name it "CFA notes", pick an expiry, and under <b>Repository access</b> choose <b>Only select repositories</b> → <code>${esc(NOTES_REPO)}</code>.</li>
      <li>Under <b>Repository permissions</b>, set <b>Contents</b> to <b>Read and write</b>. Nothing else is needed.</li>
      <li>Generate the token and paste it here.</li>
    </ol>
    <label for="owner">Repository owner</label><input type="text" id="owner" value="${esc(c.owner)}" placeholder="your GitHub username">
    <label for="repo">Repository name</label><input type="text" id="repo" value="${esc(c.repo)}" placeholder="cfa-level1-study">
    <label for="branch">Branch</label><input type="text" id="branch" value="${esc(c.branch)}">
    <label for="token">Token</label><input type="password" id="token" value="${Repo.token() ? "••••••••••••" : ""}" placeholder="github_pat_…" autocomplete="off">
    <div class="row" style="margin-top:16px">
      <button class="btn primary" id="save-cfg">Save and test</button>
      ${Repo.token() ? `<button class="btn" id="forget">Forget token</button>` : ""}
    </div>
    <div id="cfg-msg"></div>
  </div>
  <div class="card" style="max-width:820px;margin-top:20px">
    <h2>Appearance</h2>
    <div class="seg">${[["", "System"], ["light", "Light"], ["dark", "Dark"]].map(([v, l]) => `<button data-theme="${v}" class="${theme === v ? "on" : ""}">${l}</button>`).join("")}</div>
  </div>`;
  const msg = (t, cls) => { $("#cfg-msg", app).innerHTML = `<div class="msg ${cls}">${t}</div>`; };
  $("#save-cfg", app).onclick = async () => {
    const owner = $("#owner", app).value.trim(), repo = $("#repo", app).value.trim(), branch = $("#branch", app).value.trim() || "main";
    const tok = $("#token", app).value.trim();
    if (!owner || !repo) return msg("Enter the repository owner and name.", "err");
    ls.set("cfa.repo", { owner, repo, branch });
    if (tok && !tok.startsWith("•")) ls.set("cfa.token", tok);
    msg("Testing…");
    try {
      const r = await Repo.api("");
      if (!r.ok) throw new Error(r.status === 401 ? "the token was rejected" : r.status === 404 ? "repository not found (check the name, or the token's repository access)" : `GitHub returned ${r.status}`);
      const j = await r.json();
      if (Repo.token() && !j.permissions?.push) throw new Error("the token can read but not write; set Contents to Read and write");
      S.shas = {};
      await Progress.load();
      setSync();
      const pending = Notes.unsynced();
      msg(`Connected to <b>${esc(j.full_name)}</b>. ${Repo.token() ? "Notes and progress will be committed there." : "Add a token to save notes."}${pending.length ? ` You have ${pending.length} browser-only note(s); save them from <a href="#/notes">My notes</a>.` : ""}`, "ok");
    } catch (e) { setSync(); msg(`Could not connect: ${esc(e.message)}.`, "err"); }
  };
  const forget = $("#forget", app);
  if (forget) forget.onclick = () => { ls.del("cfa.token"); setSync(); viewSettings(app); };
  app.querySelectorAll("[data-theme]").forEach((b) => b.onclick = () => {
    const v = b.dataset.theme;
    if (v) { document.documentElement.dataset.theme = v; ls.set("cfa.theme", v); } else { delete document.documentElement.dataset.theme; ls.del("cfa.theme"); }
    viewSettings(app);
  });
}

init();
