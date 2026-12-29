/* Whiteboard you can open on any page. Press W, or use the Whiteboard button.
   Two ways to use it: write straight on the lesson (what you write scrolls with the page), or a clean board with pages.
   It's saved on this device for each student and topic, so it's there next lesson. */
(function(){
const T = window.TH, Q = new URLSearchParams(location.search), TAU = Math.PI * 2;
const COL = [["#22201c", "Black"], ["#c2492d", "Red"], ["#2b66b8", "Blue"], ["#2e7d4f", "Green"], ["#7a4fa3", "Purple"], ["#e0a126", "Yellow"]];
const TOOLS = [["pen", "Pen", "P"], ["hl", "Highlighter", "H"], ["line", "Line", "L"], ["arrow", "Arrow", "A"], ["rect", "Box", "R"], ["circle", "Circle", "C"], ["text", "Text", "T"], ["erase", "Rubber", "E"], ["move", "Scroll", "S"]];
const ICON = { pen: "M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3", hl: "M5 20h14M8 16l-1-4 8-8 4 4-8 8z", line: "M5 19L19 5", arrow: "M5 19L19 5M11 5h8v8", rect: "M4 6h16v12H4z", circle: "M12 4a8 8 0 100 16 8 8 0 000-16", text: "M5 6V4h14v2M12 4v16M9 20h6", erase: "M8 20h12M4 15l9-10 7 6-8 9H8z", move: "M12 3v18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3", undo: "M9 7L4 12l5 5M4 12h11a5 5 0 010 10h-2", redo: "M15 7l5 5-5 5M20 12H9a5 5 0 000 10h2", save: "M12 4v11M8 11l4 4 4-4M5 20h14", bin: "M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13", x: "M6 6l12 12M18 6L6 18" };
const svg = k => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;
const key = () => `veloce:board:${T && T.cur ? (T.cur() || {}).id || "me" : "me"}:${Q.get("s") || ""}:${Q.get("l") || ""}:${Q.get("t") || location.pathname.split("/").pop()}`;
let el, cv, cx, open = false, mode = "over", tool = "pen", col = COL[0][0], size = 3, bg = "plain", cur = null, D, undone = [], K;

function load(){ K = key(); try { D = JSON.parse(localStorage.getItem(K)); } catch(e){} if (!D || !D.pages) D = { over: [], pages: [[]], at: 0, bg: "plain" }; bg = D.bg || "plain"; }
let tm; const save = () => { clearTimeout(tm); tm = setTimeout(() => { try { localStorage.setItem(K, JSON.stringify(D)); } catch(e){} }, 300); };
const list = () => mode === "over" ? D.over : D.pages[D.at];
const off = () => mode === "over" ? scrollY : 0;

function paint(c, s){
  c.save(); c.lineCap = c.lineJoin = "round"; c.strokeStyle = c.fillStyle = s.c; c.lineWidth = s.w;
  const p = s.p, a = p[0], b = p[p.length - 1];
  if (s.k === "hl"){ c.globalAlpha = .35; c.lineWidth = s.w * 6; c.lineCap = "butt"; }
  if (s.k === "erase"){ c.globalCompositeOperation = "destination-out"; c.lineWidth = s.w * 7; }
  if (s.k === "text"){ c.font = `600 ${s.w * 4 + 14}px Inter, sans-serif`; c.textBaseline = "top"; s.t.split("\n").forEach((x, i) => c.fillText(x, a[0], a[1] + i * (s.w * 4 + 14) * 1.25)); return c.restore(); }
  c.beginPath();
  if (s.k === "line" || s.k === "arrow"){ c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]);
    if (s.k === "arrow"){ const g = Math.atan2(b[1] - a[1], b[0] - a[0]), h = 10 + s.w * 2.5; [-.45, .45].forEach(d => { c.moveTo(b[0], b[1]); c.lineTo(b[0] - h * Math.cos(g + d), b[1] - h * Math.sin(g + d)); }); } }
  else if (s.k === "rect") c.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  else if (s.k === "circle") c.ellipse((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.abs(b[0] - a[0]) / 2, Math.abs(b[1] - a[1]) / 2, 0, 0, TAU);
  else if (p.length < 3){ c.moveTo(a[0], a[1]); c.lineTo(b[0] + .1, b[1]); }
  else { c.moveTo(a[0], a[1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(b[0], b[1]); }
  c.stroke(); c.restore();
}
/* The ink is drawn on its own layer first, so the rubber takes off ink and never the paper. */
const ink = document.createElement("canvas"), ix = ink.getContext("2d");
function paper(c, w, h){
  c.fillStyle = "#fff"; c.fillRect(0, 0, w, h); if (bg === "plain") return;
  const g = 28, cw = Math.round(w / 2 / g) * g, ch = Math.round(h / 2 / g) * g;
  c.lineWidth = 1; c.strokeStyle = "#dfe8ea"; c.beginPath();
  if (bg !== "lines") for (let x = 0; x < w; x += g){ c.moveTo(x + .5, 0); c.lineTo(x + .5, h); }
  for (let y = 0; y < h; y += g){ c.moveTo(0, y + .5); c.lineTo(w, y + .5); } c.stroke();
  if (bg === "axes"){ c.strokeStyle = c.fillStyle = "#22201c"; c.lineWidth = 1.8; c.beginPath(); c.moveTo(cw + .5, 0); c.lineTo(cw + .5, h); c.moveTo(0, ch + .5); c.lineTo(w, ch + .5); c.stroke(); c.font = "12px Inter, sans-serif"; c.textAlign = "center";
    for (let i = -40; i <= 40; i++) if (i && i % 2 === 0){ c.fillText(String(i).replace("-", "−"), cw + i * g, ch + 15); c.textAlign = "right"; c.fillText(String(-i).replace("-", "−"), cw - 6, ch + i * g + 4); c.textAlign = "center"; } }
}
function draw(){
  if (!open) return; const d = devicePixelRatio || 1, w = innerWidth, h = innerHeight;
  if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)){ cv.width = ink.width = Math.round(w * d); cv.height = ink.height = Math.round(h * d); }
  cx.setTransform(d, 0, 0, d, 0, 0); cx.clearRect(0, 0, w, h); if (mode === "board") paper(cx, w, h);
  ix.setTransform(1, 0, 0, 1, 0, 0); ix.clearRect(0, 0, ink.width, ink.height); ix.setTransform(d, 0, 0, d, 0, -off() * d);
  list().forEach(s => paint(ix, s)); if (cur) paint(ix, cur);
  cx.setTransform(1, 0, 0, 1, 0, 0); cx.drawImage(ink, 0, 0);
}
const at = e => [Math.round(e.clientX * 10) / 10, Math.round((e.clientY + off()) * 10) / 10];
function type(e){
  const p = at(e), i = document.createElement("textarea"); i.className = "bd-type"; i.rows = 1; i.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;color:${col};font-size:${size * 4 + 14}px`; el.appendChild(i); setTimeout(() => i.focus(), 0);
  let done = 0; const fin = () => { if (done++) return; const t = i.value.trimEnd(); i.remove(); if (t){ list().push({ k: "text", c: col, w: size, p: [p], t }); undone = []; save(); draw(); } };
  i.onblur = fin; i.oninput = () => { i.style.height = "auto"; i.style.height = i.scrollHeight + "px"; }; i.onkeydown = x => { x.stopPropagation(); if (x.key === "Escape" || (x.key === "Enter" && !x.shiftKey)){ x.preventDefault(); fin(); } };
}
function undo(){ const l = list(); if (l.length){ undone.push(l.pop()); save(); draw(); } }
function redo(){ if (undone.length){ list().push(undone.pop()); save(); draw(); } }
function ui(){
  el.classList.toggle("is-board", mode === "board"); el.classList.toggle("is-move", tool === "move");
  el.querySelectorAll("[data-tool]").forEach(b => b.setAttribute("aria-pressed", b.dataset.tool === tool)); el.querySelectorAll("[data-col]").forEach(b => b.setAttribute("aria-pressed", b.dataset.col === col));
  el.querySelectorAll("[data-size]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.size === size)); el.querySelectorAll("[data-mode]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === mode));
  el.querySelector("#bdbg").value = bg; el.querySelector("#bdpg").textContent = `${D.at + 1} of ${D.pages.length}`; draw();
}
function build(){
  el = document.createElement("div"); el.className = "bd no-print"; el.hidden = true; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Whiteboard");
  el.innerHTML = `<canvas></canvas><div class="bd-bar">
    <div class="bd-g bd-mode"><button data-mode="over">On the lesson</button><button data-mode="board">Blank board</button></div>
    <div class="bd-g">${TOOLS.map(([k, n, l]) => `<button data-tool="${k}" title="${n} (${l})" aria-label="${n}">${svg(k)}</button>`).join("")}</div>
    <div class="bd-g">${COL.map(([c, n]) => `<button class="bd-c" data-col="${c}" style="--c:${c}" title="${n}" aria-label="${n}"></button>`).join("")}</div>
    <div class="bd-g">${[[2, "Thin"], [3.5, "Medium"], [7, "Thick"]].map(([s, n]) => `<button data-size="${s}" title="${n}" aria-label="${n}"><i style="width:${s + 4}px;height:${s + 4}px"></i></button>`).join("")}</div>
    <div class="bd-g"><button id="bdun" title="Undo (Ctrl+Z)" aria-label="Undo">${svg("undo")}</button><button id="bdre" title="Redo (Ctrl+Y)" aria-label="Redo">${svg("redo")}</button><button id="bdcl" title="Clear" aria-label="Clear">${svg("bin")}</button><button id="bdsv" title="Save as a picture" aria-label="Save as a picture">${svg("save")}</button></div>
    <div class="bd-g bd-only"><select id="bdbg" aria-label="Paper"><option value="plain">Plain</option><option value="grid">Squared</option><option value="lines">Lined</option><option value="axes">Axes</option></select><button id="bdpv" aria-label="Page before">‹</button><span id="bdpg"></span><button id="bdnx" title="Next page (makes a new one at the end)" aria-label="Next page">›</button></div>
    <button class="bd-x" id="bdx" title="Close (W or Esc)">${svg("x")}<span>Close</span></button></div>`;
  document.body.appendChild(el); cv = el.querySelector("canvas"); cx = cv.getContext("2d"); size = 3.5;
  const on = (s, f) => { el.querySelector(s).onclick = f; };
  el.querySelectorAll("[data-tool]").forEach(b => b.onclick = () => { tool = b.dataset.tool; ui(); }); el.querySelectorAll("[data-col]").forEach(b => b.onclick = () => { col = b.dataset.col; if (tool === "erase" || tool === "move") tool = "pen"; ui(); });
  el.querySelectorAll("[data-size]").forEach(b => b.onclick = () => { size = +b.dataset.size; ui(); }); el.querySelectorAll("[data-mode]").forEach(b => b.onclick = () => { mode = b.dataset.mode; undone = []; ui(); });
  on("#bdun", undo); on("#bdre", redo); on("#bdx", () => toggle(false));
  on("#bdcl", () => { if (!list().length || !confirm(mode === "over" ? "Rub out everything you've written on this lesson?" : "Clear this page?")) return; list().length = 0; undone = []; save(); draw(); });
  el.querySelector("#bdbg").onchange = e => { bg = D.bg = e.target.value; save(); draw(); };
  on("#bdpv", () => { if (D.at){ D.at--; undone = []; save(); ui(); } }); on("#bdnx", () => { if (D.at === D.pages.length - 1){ if (!list().length) return; D.pages.push([]); } D.at++; undone = []; save(); ui(); });
  on("#bdsv", () => { const c = document.createElement("canvas"); c.width = cv.width; c.height = cv.height; const x = c.getContext("2d"), d = devicePixelRatio || 1; x.setTransform(d, 0, 0, d, 0, 0); if (mode === "board") paper(x, innerWidth, innerHeight); else { x.fillStyle = "#fff"; x.fillRect(0, 0, innerWidth, innerHeight); } x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(ink, 0, 0); const a = document.createElement("a"); a.download = "whiteboard.png"; a.href = c.toDataURL("image/png"); a.click(); });
  cv.addEventListener("pointerdown", e => { if (e.button) return; if (tool === "text") { e.preventDefault(); return document.activeElement.classList.contains("bd-type") ? document.activeElement.blur() : type(e); } cv.setPointerCapture(e.pointerId); cur = { k: tool, c: col, w: size, p: [at(e)] }; draw(); });
  cv.addEventListener("pointermove", e => { if (!cur) return; const free = /pen|hl|erase/.test(cur.k); (free && e.getCoalescedEvents ? e.getCoalescedEvents() : [e]).forEach(x => { const q = at(x), l = cur.p[cur.p.length - 1]; if (!free) cur.p[1] = q; else if (Math.hypot(q[0] - l[0], q[1] - l[1]) > 1.2) cur.p.push(q); }); draw(); });
  const end = () => { if (!cur) return; if (/pen|hl|erase/.test(cur.k) || cur.p[1]){ list().push(cur); undone = []; save(); } cur = null; draw(); }; cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
  addEventListener("scroll", () => mode === "over" && draw(), { passive: true }); addEventListener("resize", draw);
}
function toggle(v = !open){
  if (v && !el){ build(); } if (v){ load(); if (!Q.get("t")) mode = "board"; }
  open = v; if (el) el.hidden = !v; document.body.classList.toggle("bd-open", v); if (v) ui(); else if (el) clearTimeout(tm), localStorage && (() => { try { localStorage.setItem(K, JSON.stringify(D)); } catch(e){} })();
}
document.addEventListener("keydown", e => {
  if (/input|textarea|select/i.test(e.target.tagName) || e.target.isContentEditable) return; const k = e.key.toLowerCase(), c = e.ctrlKey || e.metaKey;
  if (k === "w" && !c && !e.altKey){ e.preventDefault(); return toggle(); }
  if (!open) return;
  if (c && k === "z"){ e.preventDefault(); return e.shiftKey ? redo() : undo(); } if (c && k === "y"){ e.preventDefault(); return redo(); } if (c || e.altKey) return;
  if (k === "escape"){ e.stopImmediatePropagation(); return toggle(false); }
  const t = TOOLS.find(x => x[2].toLowerCase() === k); if (t){ e.stopImmediatePropagation(); tool = t[0]; return ui(); }
  if (/^[1-6]$/.test(k)){ e.stopImmediatePropagation(); col = COL[k - 1][0]; if (tool === "erase" || tool === "move") tool = "pen"; ui(); }
}, true);
document.addEventListener("click", e => { if (e.target.closest("[data-board]")){ e.preventDefault(); toggle(true); } });
window.BOARD = { toggle, get open(){ return open; } };
})();
