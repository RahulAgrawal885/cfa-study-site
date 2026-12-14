/* Study hub views: Library (Schweser books), Cases, Tracker, and any repo markdown page. Uses md(), esc(), ls, setNav from app.js.
   Books: the local app (server.py, private repo) reads books/ with the built-in reader. The public GitHub Pages copy has no
   books; there the Library opens Rahul's Google Drive copies (data/books.json), which are restricted to his account. */
"use strict";

const BOOKS = [
  { file: "Book-1-Quant-Econ-CorpFin.pdf", name: "Book 1", topics: "Quantitative Methods · Economics · Corporate Issuers", range: [1, 26] },
  { file: "Book-2-FSA-Equity.pdf", name: "Book 2", topics: "Financial Statement Analysis · Equity Investments", range: [27, 50] },
  { file: "Book-3-FixedIncome-Derivatives.pdf", name: "Book 3", topics: "Fixed Income · Derivatives", range: [51, 79] },
  { file: "Book-4-Alts-PM-Ethics.pdf", name: "Book 4", topics: "Alternatives · Portfolio Management · Ethics", range: [80, 102] },
  { file: "Quicksheet.pdf", name: "Quicksheet", topics: "Schweser one-page formula and concept summary", range: null },
];
const bookByFile = (f) => BOOKS.find((b) => b.file === f);
let READINGS = null, DRIVE = null;
const localBooks = {};
async function hasLocal(file) {
  if (!(file in localBooks)) localBooks[file] = await fetch(`books/${encodeURIComponent(file)}`, { method: "HEAD", cache: "no-store" }).then((r) => r.ok && !/text\/html/.test(r.headers.get("content-type") || "")).catch(() => false);
  return localBooks[file];
}
async function driveLinks() {
  if (!DRIVE) DRIVE = await fetch("data/books.json", { cache: "no-cache" }).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
  return DRIVE;
}
async function readings() {
  if (!READINGS) READINGS = await fetch("data/readings.json", { cache: "no-cache" }).then((r) => r.json());
  return READINGS;
}

/* ---------------------------------------------------------------- library */
async function viewLibrary(app) {
  setNav("library");
  const rs = await readings();
  const local = await hasLocal(BOOKS[0].file);
  const drive = await driveLinks();
  const last = local ? ls.get("cfa.lastRead") : null;
  app.innerHTML = `<div class="lib"><h1 style="margin-bottom:4px">Library</h1>
    <p class="muted" style="margin-top:0">Schweser 2027 Level I notes. Open a book, or jump straight to a reading.${local ? "" : " Books open from your Google Drive (only you can open them, while signed in to Google)."}</p>
    ${last && bookByFile(last.file) ? `<a class="lesson-link" href="#/read/${encodeURIComponent(last.file)}/${last.page}" style="margin-bottom:14px">
        <span class="num" style="background:var(--accent)">▶</span>
        <span><b>Continue reading</b><div class="meta">${esc(bookByFile(last.file).name)} · page ${last.page}</div></span><span class="go">Open →</span></a>` : ""}
    ${BOOKS.map((b) => {
      const list = b.range ? rs.filter((r) => r.n >= b.range[0] && r.n <= b.range[1]) : [];
      return `<div class="card">
        <h2 class="row" style="gap:10px;margin-top:0">${esc(b.name)}<span class="spacer"></span>
          ${local ? `<a class="btn small primary" href="#/read/${encodeURIComponent(b.file)}/1">Open</a>
          <a class="btn small" href="books/${encodeURIComponent(b.file)}" download>⬇ PDF</a>`
          : drive[b.file] ? `<a class="btn small primary" href="${esc(drive[b.file])}" target="_blank" rel="noopener">Open in Drive ↗</a>`
          : `<span class="muted small">Drive link not added yet</span>`}</h2>
        <p class="muted" style="margin-top:-6px">${esc(b.topics)}${b.range ? ` · Readings ${b.range[0]}–${b.range[1]}` : ""}</p>
        ${list.length ? `<details><summary>Jump to a reading</summary><div class="lesson-list" style="margin-top:10px">
          ${list.map((r) => `<a class="lesson-link" href="#/read/${encodeURIComponent(b.file)}/${r.page}">
            <span class="num" style="background:#7b808a"><span>${r.n}</span></span>
            <span>${esc(r.title)}<div class="meta">page ${r.page}</div></span><span class="go">Read →</span></a>`).join("")}
        </div></details>` : ""}
      </div>`;
    }).join("")}</div>`;
}

/* ---------------------------------------------------------------- PDF reader (pdf.js, lazy page rendering) */
const PDFJS = "assets/vendor/pdfjs/"; // pdfjs-dist 3.11.174, vendored so books open without a third-party CDN
function loadPdfJs() {
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  return new Promise((ok, fail) => {
    const s = document.createElement("script");
    s.src = PDFJS + "pdf.min.js";
    s.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + "pdf.worker.min.js"; ok(window.pdfjsLib); };
    s.onerror = () => fail(new Error("Could not load the PDF viewer."));
    document.head.appendChild(s);
  });
}

let READER = null; // { doc, observer, file }
function closeReader() {
  if (!READER) return;
  READER.observer?.disconnect();
  READER.cleanup?.();
  READER.doc?.destroy();
  document.body.classList.remove("reading");
  READER = null;
}

async function viewReader(app, file, startPage) {
  setNav("library");
  const book = bookByFile(file);
  if (!book) throw new Error("Unknown book.");
  closeReader();
  if (!(await hasLocal(file))) {
    const url = (await driveLinks())[file];
    const r = (await readings()).find((x) => x.file === file && x.page === startPage);
    app.innerHTML = `<div class="card" style="max-width:640px">
      <a class="btn small" href="#/library">← Library</a>
      <h2>${esc(book.name)}${r ? ` · Reading ${r.n}` : ""}</h2>
      ${r ? `<p><b>${esc(r.title)}</b></p>` : ""}
      ${url ? `<p>Opens in your Google Drive. ${startPage > 1 ? `Go to <b>page ${startPage}</b> once it's open.` : ""}</p>
        <a class="btn primary" href="${esc(url)}" target="_blank" rel="noopener">Open ${esc(book.name)} in Drive ↗</a>`
      : `<p class="muted">The Drive link for this book hasn't been added yet (data/books.json).</p>`}
    </div>`;
    return;
  }
  document.body.classList.add("reading");
  const zoom = ls.get("cfa.readerZoom", 1);
  app.innerHTML = `<div class="reader-bar">
      <a class="btn small" href="#/library">← Library</a>
      <b class="reader-title">${esc(book.name)}</b><span class="spacer"></span>
      <label class="small muted"><span class="hide-sm">Page </span><input id="pg" type="number" min="1" value="${startPage}" inputmode="numeric"> / <span id="pgs">…</span></label>
      <button class="btn small" id="zo" title="Zoom out">−</button><button class="btn small" id="zi" title="Zoom in">+</button>
      <a class="btn small" href="books/${encodeURIComponent(file)}" download title="Download PDF">⬇</a>
    </div>
    <div id="pages" class="reader-pages"><p class="loading">Opening ${esc(book.name)}…</p></div>`;
  const pdfjs = await loadPdfJs();
  const doc = await pdfjs.getDocument({ url: `books/${encodeURIComponent(file)}`, rangeChunkSize: 1 << 20, disableAutoFetch: true, isEvalSupported: false }).promise;
  if (!location.hash.startsWith(`#/read/${encodeURIComponent(file)}`)) { doc.destroy(); return; } // navigated away while loading
  READER = { doc, file, zoom };
  $("#pgs").textContent = doc.numPages;
  const first = await doc.getPage(1);
  const base = first.getViewport({ scale: 1 });
  const holder = $("#pages");
  holder.innerHTML = "";
  const slots = [];
  const layout = () => {
    const width = Math.min(holder.clientWidth - 8, 1000) * READER.zoom;
    for (const s of slots) { s.style.width = `${width}px`; s.style.height = `${width * base.height / base.width}px`; s.dataset.rendered = ""; s.innerHTML = `<span class="pnum">${s.dataset.n}</span>`; }
  };
  for (let i = 1; i <= doc.numPages; i++) {
    const s = document.createElement("div");
    s.className = "reader-page"; s.dataset.n = i;
    holder.appendChild(s); slots.push(s);
  }
  layout();

  async function render(slot) {
    if (slot.dataset.rendered) return;
    slot.dataset.rendered = "1";
    const page = await doc.getPage(+slot.dataset.n);
    const cssW = slot.clientWidth;
    const vp = page.getViewport({ scale: cssW / page.getViewport({ scale: 1 }).width * (window.devicePixelRatio || 1) });
    const c = document.createElement("canvas");
    c.width = vp.width; c.height = vp.height;
    await page.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise;
    if (slot.dataset.rendered) { slot.innerHTML = ""; slot.appendChild(c); }
  }
  let current = startPage;
  const setCurrent = (n) => {
    if (n === current) return;
    current = n;
    $("#pg").value = n;
    history.replaceState(null, "", `#/read/${encodeURIComponent(file)}/${n}`);
    ls.set("cfa.lastRead", { file, page: n });
  };
  READER.observer = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) render(e.target).catch(console.error);
  }, { rootMargin: "600px 0px" });
  slots.forEach((s) => READER.observer.observe(s));
  // Current page = the first page whose bottom is below the middle of the space under the toolbar.
  let jumping = 0;
  const track = () => {
    if (!READER || Date.now() < jumping) return;
    const barBottom = $(".reader-bar")?.getBoundingClientRect().bottom || 0;
    const line = barBottom + (window.innerHeight - barBottom) / 3;
    const hit = slots.find((s) => s.getBoundingClientRect().bottom > line);
    if (hit) setCurrent(+hit.dataset.n);
  };
  let ticking = false;
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; track(); }); } };
  window.addEventListener("scroll", onScroll, { passive: true });
  READER.cleanup = () => window.removeEventListener("scroll", onScroll);
  const go = (n) => {
    n = Math.max(1, Math.min(doc.numPages, n | 0));
    jumping = Date.now() + 400;
    const barBottom = $(".reader-bar").getBoundingClientRect().bottom;
    window.scrollTo(0, window.scrollY + slots[n - 1].getBoundingClientRect().top - barBottom - 8);
    current = 0; setCurrent(n);
  };
  go(startPage);
  ls.set("cfa.lastRead", { file, page: startPage });
  $("#pg").onchange = (e) => go(+e.target.value);
  const rezoom = (f) => { const n = current; READER.zoom = Math.max(0.5, Math.min(3, READER.zoom * f)); ls.set("cfa.readerZoom", READER.zoom); layout(); go(n); };
  $("#zi").onclick = () => rezoom(1.2);
  $("#zo").onclick = () => rezoom(1 / 1.2);
}

/* ---------------------------------------------------------------- markdown pages from the repo */
function resolvePath(base, rel) {
  const out = base.split("/").slice(0, -1);
  for (const p of rel.split("/")) { if (p === "..") out.pop(); else if (p && p !== ".") out.push(p); }
  return out.join("/");
}
function docLink(base, href) {
  if (/^([a-z]+:|#|\/\/)/i.test(href)) return null;
  const [path, frag] = href.split("#");
  const target = resolvePath(base, decodeURIComponent(path));
  const pdf = target.match(/^books\/([^/]+\.pdf)$/i);
  if (pdf) return `#/read/${encodeURIComponent(pdf[1])}/${(frag || "").match(/page=(\d+)/)?.[1] || 1}`;
  if (/\.md$/i.test(target)) return `#/doc/${target.split("/").map(encodeURIComponent).join("/")}`;
  if (/^content\/?/.test(target) && !/\.\w+$/.test(target)) return "#/concepts";
  return null;
}
async function viewDoc(app, path, nav) {
  setNav(nav || "");
  const r = await fetch(`${path.split("/").map(encodeURIComponent).join("/")}?t=${Date.now()}`, { cache: "no-store" });
  if (!r.ok) throw new Error(`Page not found: ${path}`);
  app.innerHTML = `<article class="card prose hub-doc">${md(await r.text())}</article>`;
  app.querySelectorAll("a[href]").forEach((a) => {
    const to = docLink(path, a.getAttribute("href"));
    if (to) a.setAttribute("href", to);
    else if (/^https?:/i.test(a.getAttribute("href"))) { a.target = "_blank"; a.rel = "noopener"; }
  });
}
