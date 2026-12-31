/* Maths helpers: diagrams drawn from coordinates, and checking of typed algebra.
   MD.geo / MD.graph / MD.bars ... return a token like [[mf:abc]]. The site's text formatter swaps it for the picture,
   so a diagram can sit inside an explanation, a question or a printed worksheet. */
(function(){
const MF = window.MF = {}, r1 = n => +(+n).toFixed(1);
const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const keep = s => { const k = hash(s); MF[k] = s; return `[[mf:${k}]]`; };
const T = (x, y, s, o = {}) => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${o.a || "middle"}"${o.c ? ` class="${o.c}"` : ""}${o.rot ? ` transform="rotate(${o.rot} ${r1(x)} ${r1(y)})"` : ""}>${esc(s)}</text>`;
const P = (pts, c = "ax", close) => `<path d="${pts.map(([x, y], i) => (i ? "L" : "M") + r1(x) + " " + r1(y)).join("")}${close ? "z" : ""}" class="${c}"/>`;
const svg = (w, h, alt, inner) => keep(`<svg viewBox="0 0 ${r1(w)} ${r1(h)}" role="img" aria-label="${esc(alt)}" style="max-width:${Math.round(w)}px">${inner}</svg>`);
const rng = (a, b, s) => { const o = []; for (let v = a; v <= b + s * 1e-6; v += s) o.push(+v.toFixed(6)); return o; };
const num = v => String(+(+v).toFixed(4)).replace("-", "−");

/* geometry in ordinary coordinates (y goes up). items:
   {poly:[[x,y]..], s:["5 cm",..] side labels, v:["A",..] corner labels, fill, ticks:{side:n}, dash}
   {line:[a,b], label, side:1|-1, dash, ticks:n, arrow:n (parallel marks), bold}   {circle:[c,r], dash, fill}   {arc:[c,r,from,to] degrees, bold}
   {ang:[A,B,C], label, r, right, reflex}  angle at B     {pt:[x,y], label, dx, dy, dot:false}   {text:[x,y], s, big} */
function geo({ items, w = 320, alt = "Diagram", pad = 34, maxh = 300, inner = "" }){
  const all = []; items.forEach(i => { if (i.poly) all.push(...i.poly); if (i.line) all.push(...i.line); if (i.pt) all.push(i.pt); if (i.text) all.push(i.text); const c = i.circle || i.arc; if (c && i.circle) all.push([c[0][0] - c[1], c[0][1] - c[1]], [c[0][0] + c[1], c[0][1] + c[1]]); if (i.arc) rng(i.arc[2], i.arc[3], (i.arc[3] - i.arc[2]) / 12).forEach(t => all.push([c[0][0] + c[1] * Math.cos(t * Math.PI / 180), c[0][1] + c[1] * Math.sin(t * Math.PI / 180)])); });
  const xs = all.map(p => p[0]), ys = all.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const k = Math.min((w - 2 * pad - 40) / (x1 - x0 || 1), (maxh - 2 * pad) / (y1 - y0 || 1)), H = (y1 - y0) * k + 2 * pad, ox = (w - (x1 - x0) * k) / 2;
  const M = ([x, y]) => [ox + (x - x0) * k, H - pad - (y - y0) * k];
  let o = "";
  const marks = (a, b, n, kind) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), u = [dx / L, dy / L], q = [-u[1], u[0]]; let s = ""; for (let i = 0; i < n; i++){ const t = (i - (n - 1) / 2) * 6, c = [(a[0] + b[0]) / 2 + u[0] * t, (a[1] + b[1]) / 2 + u[1] * t];
      s += kind === "arrow" ? P([[c[0] - u[0] * 5 + q[0] * 5, c[1] - u[1] * 5 + q[1] * 5], c, [c[0] - u[0] * 5 - q[0] * 5, c[1] - u[1] * 5 - q[1] * 5]]) : P([[c[0] + q[0] * 6, c[1] + q[1] * 6], [c[0] - q[0] * 6, c[1] - q[1] * 6]]); } return s; };
  const lab = (a, b, s, side, off = 14) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, n = [dy / L * side, -dx / L * side], m = [(a[0] + b[0]) / 2 + n[0] * off, (a[1] + b[1]) / 2 + n[1] * off]; return T(m[0], m[1] + 5, s, { a: n[0] > .35 ? "start" : n[0] < -.35 ? "end" : "middle", c: "ma" }); };
  items.forEach(i => {
    if (i.poly){ const q = i.poly.map(M), c = [q.reduce((s, p) => s + p[0], 0) / q.length, q.reduce((s, p) => s + p[1], 0) / q.length];
      let area = 0; q.forEach((p, j) => { const n = q[(j + 1) % q.length]; area += p[0] * n[1] - n[0] * p[1]; }); const sd = area > 0 ? 1 : -1;
      if (i.fill) o += P(q, "mfill", 1); if (i.hole) o += P(q, "mhole", 1); o += P(q, i.dash ? "gl" : "ax", 1);
      (i.s || []).forEach((s, j) => { if (s) o += lab(q[j], q[(j + 1) % q.length], s, sd); });
      (i.v || []).forEach((s, j) => { if (s){ const d = [q[j][0] - c[0], q[j][1] - c[1]], L = Math.hypot(...d) || 1; o += T(q[j][0] + d[0] / L * 15, q[j][1] + d[1] / L * 15 + 5, s, { c: "mv" }); } });
      Object.entries(i.ticks || {}).forEach(([j, n]) => { o += marks(q[+j], q[(+j + 1) % q.length], n); }); Object.entries(i.arrows || {}).forEach(([j, n]) => { o += marks(q[+j], q[(+j + 1) % q.length], n, "arrow"); }); }
    if (i.line){ const [a, b] = i.line.map(M); o += P([a, b], i.dash ? "gl" : i.bold ? "gc" : "ax"); if (i.label) o += lab(a, b, i.label, i.side || (i.dash ? -1 : 1)); if (i.ticks) o += marks(a, b, i.ticks); if (i.arrow) o += marks(a, b, i.arrow, "arrow"); if (i.head){ const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], t = i.head === "end" ? b : [(a[0] * .42 + b[0] * .58), (a[1] * .42 + b[1] * .58)]; o += P([[t[0] - u[0] * 9 - u[1] * 5, t[1] - u[1] * 9 + u[0] * 5], t, [t[0] - u[0] * 9 + u[1] * 5, t[1] - u[1] * 9 - u[0] * 5]], i.bold ? "gc" : "ax"); } }
    if (i.circle){ const c = M(i.circle[0]); if (i.hole) o += `<circle cx="${r1(c[0])}" cy="${r1(c[1])}" r="${r1(i.circle[1] * k)}" class="mhole"/>`; if (i.fill) o += `<circle cx="${r1(c[0])}" cy="${r1(c[1])}" r="${r1(i.circle[1] * k)}" class="mfill"/>`; o += `<circle cx="${r1(c[0])}" cy="${r1(c[1])}" r="${r1(i.circle[1] * k)}" class="${i.dash ? "gl" : "ax"}" style="fill:none"/>`; }
    if (i.ell){ const c = M(i.ell[0]); o += `<path d="M${r1(c[0] - i.ell[1] * k)} ${r1(c[1])}a${r1(i.ell[1] * k)} ${r1(i.ell[2] * k)} 0 0 0 ${r1(2 * i.ell[1] * k)} 0" class="ax"/><path d="M${r1(c[0] - i.ell[1] * k)} ${r1(c[1])}a${r1(i.ell[1] * k)} ${r1(i.ell[2] * k)} 0 0 1 ${r1(2 * i.ell[1] * k)} 0" class="${i.back ? "gl" : "ax"}"/>`; }
    if (i.arc){ const [c, r, f, t] = i.arc; const q = rng(f, t, (t - f) / 48).map(d => M([c[0] + r * Math.cos(d * Math.PI / 180), c[1] + r * Math.sin(d * Math.PI / 180)])); if (i.fill) o += P([M(c), ...q], "mfill", 1); o += P(q, i.dash ? "gl" : i.bold ? "gc" : "ax"); if (i.label){ const m = q[24], cc = M(c), L = Math.hypot(m[0] - cc[0], m[1] - cc[1]); o += T(m[0] + (m[0] - cc[0]) / L * 14, m[1] + (m[1] - cc[1]) / L * 14 + 5, i.label, { c: "ma" }); } }
    if (i.ang){ const [A, B, C] = i.ang.map(M), a1 = Math.atan2(A[1] - B[1], A[0] - B[0]), a2 = Math.atan2(C[1] - B[1], C[0] - B[0]); let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; if (i.reflex) d = d > 0 ? d - 2 * Math.PI : d + 2 * Math.PI;
      const R = i.r || (Math.abs(d) < .6 ? 30 : 20);
      if (i.right){ const u = [Math.cos(a1) * 11, Math.sin(a1) * 11], v = [Math.cos(a2) * 11, Math.sin(a2) * 11]; o += P([[B[0] + u[0], B[1] + u[1]], [B[0] + u[0] + v[0], B[1] + u[1] + v[1]], [B[0] + v[0], B[1] + v[1]]]); }
      else { o += P(rng(0, 1, 1 / 16).map(t => [B[0] + R * Math.cos(a1 + d * t), B[1] + R * Math.sin(a1 + d * t)]), "mc"); if (i.label){ const m = a1 + d / 2, q = R + 10 + Math.min(16, String(i.label).length * 3.2 * Math.abs(Math.cos(m))) + (Math.abs(d) < .5 ? 10 : 0); o += T(B[0] + q * Math.cos(m), B[1] + q * Math.sin(m) + 5, i.label, { c: "mg" }); } } }
    if (i.pt){ const p = M(i.pt); if (i.dot !== false) o += `<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="3.2" class="gq"/>`; if (i.label) o += T(p[0] + (i.dx === undefined ? 0 : i.dx), p[1] + (i.dy === undefined ? -8 : i.dy), i.label, { c: "mv" }); }
    if (i.text){ const p = M(i.text); o += T(p[0], p[1] + 5, i.s, { c: i.c || "ma", rot: i.rot }); } });
  return svg(w, H, alt, o + inner);
}

/* axes: x:[min,max,step] y:[min,max,step]; fns:[{f,from,to,c,label}], pts:[[x,y,"A",dx,dy]], lines:[[x1,y1,x2,y2,cls]], polys:[{p:[..],c,fill,label}], cross:true draws points as crosses */
function graph({ x, y, w = 330, h, fns = [], pts = [], lines = [], polys = [], xl, yl, alt = "Graph", cross, grid = true, nums = true, texts = [], sub = 1 }){
  const neg = x[0] < 0 || y[0] < 0, L = x[0] < 0 ? 14 : neg ? 30 : yl ? 52 : 38, B = y[0] < 0 ? 14 : neg ? 28 : xl ? 44 : 26, tp = 16, R = 16, sq = !h; const kx = (w - L - R) / (x[1] - x[0]); const ky = sq ? kx : (h - tp - B) / (y[1] - y[0]); const H = tp + B + ky * (y[1] - y[0]);
  const X = v => L + (v - x[0]) * kx, Y = v => tp + (y[1] - v) * ky, ax = Math.min(Math.max(0, x[0]), x[1]), ay = Math.min(Math.max(0, y[0]), y[1]);
  let o = "";
  if (grid) o += `<path d="${rng(x[0], x[1], x[2] / sub).map(v => `M${r1(X(v))} ${r1(Y(y[0]))}V${r1(Y(y[1]))}`).join("")}${rng(y[0], y[1], y[2] / sub).map(v => `M${r1(X(x[0]))} ${r1(Y(v))}H${r1(X(x[1]))}`).join("")}" class="mgrid"/>`;
  polys.forEach(p => { const q = p.p.map(([a, b]) => [X(a), Y(b)]); if (p.fill) o += P(q, p.fill === true ? "mfill" : p.fill, 1); if (!p.nostroke) o += P(q, p.c || "ax", 1); if (p.label){ const c = [q.reduce((s, v) => s + v[0], 0) / q.length, q.reduce((s, v) => s + v[1], 0) / q.length]; o += T(c[0], c[1] + 5, p.label, { c: "mv" }); } });
  o += `<path d="M${r1(X(x[0]))} ${r1(Y(ay))}H${r1(X(x[1]) + 6)}M${r1(X(ax))} ${r1(Y(y[0]))}V${r1(Y(y[1]) - 6)}" class="ax"/>`;
  if (nums){ rng(x[0], x[1], x[2]).forEach(v => { if (v === 0 && neg) return; o += T(X(v), Y(ay) + 15, num(v)); }); rng(y[0], y[1], y[2]).forEach(v => { if (v === 0 && neg) return; o += T(X(ax) - 5, Y(v) + 4, num(v), { a: "end" }); }); if (neg) o += T(X(0) - 5, Y(0) + 15, "0", { a: "end" }); }
  if (neg){ o += T(X(x[1]) + 6, Y(ay) - 7, xl || "x", { c: "mv" }) + T(X(ax) + 11, Y(y[1]) - 2, yl || "y", { c: "mv" }); }
  else { if (xl) o += T((X(x[0]) + X(x[1])) / 2, H - 6, xl, { c: "ma" }); if (yl) o += T(13, (Y(y[0]) + Y(y[1])) / 2, yl, { c: "ma", rot: -90 }); }
  fns.forEach(({ f, from = x[0], to = x[1], c = "gc", label, lx, ly }) => { let seg = [], n = 160; const flush = () => { if (seg.length > 1) o += P(seg, c); seg = []; }; for (let i = 0; i <= n; i++){ const a = from + (to - from) * i / n, b = f(a); if (!isFinite(b) || b > y[1] + 1e-6 || b < y[0] - 1e-6) flush(); else seg.push([X(a), Y(b)]); } flush(); if (label) o += T(X(lx), Y(ly), label, { c: "mv" }); });
  lines.forEach(([a, b, c, d, cl]) => { o += P([[X(a), Y(b)], [X(c), Y(d)]], cl || "ax"); });
  pts.forEach(([a, b, s, dx = 9, dy = -7]) => { o += cross ? `<path d="M${r1(X(a) - 4)} ${r1(Y(b) - 4)}l8 8m0 -8l-8 8" class="mc"/>` : `<circle cx="${r1(X(a))}" cy="${r1(Y(b))}" r="3.4" class="gp"/>`; if (s) o += T(X(a) + dx, Y(b) + dy, s, { c: "mv" }); });
  texts.forEach(([a, b, s]) => { o += T(X(a), Y(b), s, { c: "mv" }); });
  return svg(w, H, alt, o);
}
function bars({ labels, series, max, step, yl = "Frequency", xl, w = 340, h = 230, alt = "Bar chart", names }){
  const L = 50, B = (xl ? 42 : 26) + (names ? 20 : 0), tp = 12, X0 = w - L - 10, Y = v => tp + (h - tp - B) * (1 - v / max), bw = X0 / labels.length, n = series.length; let o = `<path d="${rng(0, max, step).map(v => `M${L} ${r1(Y(v))}H${w - 10}`).join("")}" class="mgrid"/>`;
  rng(0, max, step).forEach(v => { o += T(L - 6, Y(v) + 4, num(v), { a: "end" }); });
  labels.forEach((s, i) => { series.forEach((v, j) => { if (v[i] == null) return; const ww = bw * .7 / n; o += `<rect x="${r1(L + bw * i + bw * .15 + ww * j)}" y="${r1(Y(v[i]))}" width="${r1(ww)}" height="${r1(Y(0) - Y(v[i]))}" class="mb${j}"/>`; }); o += T(L + bw * (i + .5), Y(0) + 16, s); });
  o += `<path d="M${L} ${tp - 4}V${r1(Y(0))}H${w - 8}" class="ax"/>` + T(13, (tp + Y(0)) / 2, yl, { rot: -90, c: "ma" }); if (xl) o += T(L + X0 / 2, Y(0) + 36, xl, { c: "ma" });
  if (names) names.forEach((s, j) => { o += `<rect x="${L + 10 + j * 110}" y="${h - 15}" width="12" height="12" class="mb${j}"/>` + T(L + 28 + j * 110, h - 4, s, { a: "start" }); });
  return svg(w, h, alt, o);
}
function hist({ bars: bs, x, y, xl, yl = "Frequency density", w = 340, h = 230, alt = "Histogram" }){ return graph({ x, y, w, h, xl, yl, alt, sub: 1, polys: bs.map(([a, b, d]) => ({ p: [[a, 0], [b, 0], [b, d], [a, d]], fill: true, c: "ax" })) }); }
function pie(sl, alt = "Pie chart"){ let a = -Math.PI / 2, o = "", c = [125, 115], R = 95; sl.forEach(([name, deg, lab]) => { const b = a + deg * Math.PI / 180, m = (a + b) / 2, r = deg < 50 ? .74 : .58; o += P([c, [c[0] + R * Math.cos(a), c[1] + R * Math.sin(a)]]) + T(c[0] + R * r * Math.cos(m), c[1] + R * r * Math.sin(m) + (lab ? -2 : 5), name, { c: "ma" }) + (lab ? T(c[0] + R * r * Math.cos(m), c[1] + R * r * Math.sin(m) + 13, lab) : ""); a = b; }); return svg(250, 230, alt, `<circle cx="125" cy="115" r="95" class="ax"/>` + o); }
/* pictogram: rows [[label, number of whole symbols (may end .25 .5 .75) or null]] */
function pict(rows, key, alt = "Pictogram"){ const h = rows.length * 34 + 40; let o = ""; rows.forEach(([s, n], i) => { const y = 12 + i * 34; o += `<path d="M8 ${y + 30}H322" class="mgrid"/>` + T(86, y + 20, s, { a: "end", c: "ma" }); if (n != null) for (let j = 0; j < Math.ceil(n); j++){ const p = Math.min(1, n - j), x = 112 + j * 30; o += p === 1 ? `<circle cx="${x}" cy="${y + 15}" r="11" class="mb0"/>` : `<path d="M${x} ${y + 15}V${y + 4}A11 11 0 ${p > .5 ? "1 1 " + (x - 11) + " " + (y + 15) : p === .5 ? "0 1 " + x + " " + (y + 26) : "0 1 " + (x + 11) + " " + (y + 15)}z" class="mb0"/>`; } });
  o += `<path d="M96 8V${h - 30}" class="ax"/><circle cx="112" cy="${h - 13}" r="11" class="mb0"/>` + T(130, h - 8, "= " + key, { a: "start", c: "ma" }); return svg(330, h, alt, o); }
/* number line: marks [[value, "open"|"closed"|"dot", label]], span [from,to] (null = arrow on) */
function nline({ from, to, step = 1, marks = [], span, w = 330, alt = "Number line", every = 1 }){ const X = v => 20 + (v - from) / (to - from) * (w - 40); let o = `<path d="M8 40H${w - 8}" class="ax"/>`; rng(from, to, step).forEach((v, i) => { o += `<path d="M${r1(X(v))} 35v10" class="ax"/>`; if (i % every === 0) o += T(X(v), 61, num(v)); });
  if (span){ const [a, b] = span, x1 = a === null ? 12 : X(a), x2 = b === null ? w - 12 : X(b); o += P([[x1, 22], [x2, 22]], "gc"); if (a === null) o += P([[x1 + 8, 16], [x1, 22], [x1 + 8, 28]], "gc"); if (b === null) o += P([[x2 - 8, 16], [x2, 22], [x2 - 8, 28]], "gc"); }
  marks.forEach(([v, k, s]) => { o += `<circle cx="${r1(X(v))}" cy="${k === "dot" ? 40 : 22}" r="5.5" class="${k === "open" ? "mopen" : "mclosed"}"/>`; if (s) o += X(v) < 45 && s.length > 4 ? T(6, 14, s, { a: "start", c: "ma" }) : X(v) > w - 45 && s.length > 4 ? T(w - 6, 14, s, { a: "end", c: "ma" }) : T(X(v), 14, s, { c: "ma" }); }); return svg(w, 70, alt, o); }
function machine(ops, inp = "input", out = "output"){ const n = ops.length, bw = 74, g = 30, w = 2 * 58 + n * bw + (n + 1) * g; let o = T(29, 35, inp, { c: "ma" }), x = 58; const ar = x => `<path d="M${x + 3} 30H${x + g - 4}m-7 -5l7 5l-7 5" class="ax"/>`; ops.forEach(s => { o += ar(x); x += g; o += `<rect x="${x}" y="10" width="${bw}" height="40" rx="6" class="mfill"/><rect x="${x}" y="10" width="${bw}" height="40" rx="6" class="ax"/>` + T(x + bw / 2, 35, s, { c: "mv" }); x += bw; }); o += ar(x) + T(x + g + 29, 35, out, { c: "ma" }); return svg(w, 60, `Function machine: ${inp}, then ${ops.join(", then ")}, gives ${out}`, o); }
/* tree: first [[p,"name"],..] second list per branch */
function tree(a, bs, { h1 = "", h2 = "", w = 330, alt = "Tree diagram", ends } = {}){ const n = bs.reduce((s, b) => s + b.length, 0), rh = 40, H = n * rh + 30; let y = 30 + rh / 2 - 6, o = T(95, 14, h1, { c: "ma" }) + T(220, 14, h2, { c: "ma" }), mid = []; const br = (x1, y1, x2, y2, p, s) => P([[x1, y1], [x2, y2]]) + T((x1 + x2) / 2, (y1 + y2) / 2 + (y2 <= y1 ? -5 : 15), p, { c: "mg" }) + T(x2 + 5, y2 + 5, s, { a: "start", c: "ma" });
  let e = 0; a.forEach((_, i) => { const ys = bs[i].map(() => { const v = y; y += rh; return v; }); mid[i] = (ys[0] + ys[ys.length - 1]) / 2; bs[i].forEach(([p, s], j) => { o += br(166, mid[i], 238, ys[j], p, s); if (ends) o += T(w - 4, ys[j] + 5, ends[e++], { a: "end" }); }); });
  const c = (mid[0] + mid[mid.length - 1]) / 2; a.forEach(([p, s], i) => { o += br(12, c, 95, mid[i], p, s); }); return svg(w, H, alt, o); }
function venn({ a = "", ab = "", b = "", out = "", A = "A", B = "B", shade = [], alt = "Venn diagram" }){ const L = `M135 40A62 62 0 1 0 135 150A62 62 0 0 1 135 40`; const w = 290; let o = "";
  if (shade.includes("a")) o += `<path d="M145 45.4A62 62 0 1 0 145 144.6A62 62 0 0 1 145 45.4z" class="mfill"/>`; if (shade.includes("b")) o += `<path d="M145 45.4A62 62 0 1 1 145 144.6A62 62 0 0 0 145 45.4z" class="mfill"/>`; if (shade.includes("ab")) o += `<path d="M145 45.4A62 62 0 0 1 145 144.6A62 62 0 0 1 145 45.4z" class="mfill"/>`;
  o += `<rect x="6" y="6" width="278" height="178" class="ax"/><circle cx="108" cy="95" r="62" class="ax" /><circle cx="182" cy="95" r="62" class="ax"/>` + T(58, 34, A, { c: "mv" }) + T(232, 34, B, { c: "mv" }) + T(78, 100, a, { c: "ma" }) + T(145, 100, ab, { c: "ma" }) + T(212, 100, b, { c: "ma" }) + T(262, 172, out, { c: "ma" }); return svg(w, 190, alt, o); }
function box({ rows, x, xl, w = 340, alt = "Box plot" }){ const X = v => 20 + (v - x[0]) / (x[1] - x[0]) * (w - 40), H = rows.length * 52 + 48, Y = H - 40; let o = `<path d="${rng(x[0], x[1], x[2] / (x[3] || 5)).map(v => `M${r1(X(v))} 6V${Y}`).join("")}" class="mgrid"/><path d="M20 ${Y}H${w - 20}" class="ax"/>`; rng(x[0], x[1], x[2]).forEach(v => { o += `<path d="M${r1(X(v))} ${Y}v5" class="ax"/>` + T(X(v), Y + 18, num(v)); }); o += T(w / 2, H - 4, xl || "", { c: "ma" });
  rows.forEach(([[a, q, m, u, b], s], i) => { const y = 14 + i * 52 + (s ? 10 : 0); if (s) o += T(X(q), y - 6, s, { a: "start", c: "ma" }); o += `<path d="M${r1(X(a))} ${y + 5}v16M${r1(X(b))} ${y + 5}v16M${r1(X(a))} ${y + 13}H${r1(X(q))}M${r1(X(u))} ${y + 13}H${r1(X(b))}" class="mbx"/><rect x="${r1(X(q))}" y="${y}" width="${r1(X(u) - X(q))}" height="26" class="mbx"/><path d="M${r1(X(m))} ${y}v26" class="gl" style="stroke-dasharray:none;stroke-width:3"/>`; }); return svg(w, H, alt, o); }
const tab = (rows, head = true) => keep(`<table class="mtab">${rows.map((r, i) => `<tr>${r.map((c, j) => (head === true && i === 0) || (head === "row" && j === 0) || (head === "both" && (i === 0 || j === 0)) ? `<th>${esc(c)}</th>` : `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table>`);
/* stem and leaf: rows [[stem, "2 5 7"]] */
const stem = (rows, key) => keep(`<table class="mstem">${rows.map(([s, l]) => `<tr><th>${esc(s)}</th><td>${esc(l)}</td></tr>`).join("")}</table><span class="mkey">Key: ${esc(key)}</span>`);
/* column sums: lines right-aligned in a fixed-width font; the last line is under a rule */
const sum = (lines, ans, note) => keep(`<span class="msum"><span>${lines.map(l => esc(l).replace(/ /g, "&nbsp;")).join("<br>")}</span>${ans != null ? `<b>${esc(ans).replace(/ /g, "&nbsp;")}</b>` : ""}${note ? `<small>${esc(note).replace(/ /g, "&nbsp;")}</small>` : ""}</span>`);
/* three circles: A top left, B top right, C below. Any region can be a number, a letter or left out. */
function venn3({ a = "", b = "", c = "", ab = "", ac = "", bc = "", abc = "", out = "", A = "A", B = "B", C = "C", alt = "Venn diagram with three circles" }){
  return svg(320, 250, alt, `<rect x="6" y="6" width="308" height="238" class="ax"/>` + [[122, 88], [198, 88], [160, 154]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="64" class="ax"/>`).join("") + [[60, 32, A], [260, 32, B], [84, 208, C]].map(([x, y, t]) => T(x, y, t, { c: "mv" })).join("") + [[94, 78, a], [226, 78, b], [160, 196, c], [160, 68, ab], [114, 134, ac], [206, 134, bc], [160, 114, abc], [290, 232, out]].map(([x, y, t]) => T(x, y, t, { c: "ma" })).join("")); }
window.MD = { geo, graph, bars, hist, pie, pict, nline, machine, tree, venn, venn3, box, tab, stem, sum, svg, T, P, rng };

/* ---------- typed algebra: is what the student wrote the same as the answer? ---------- */
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹", SUPN = /[⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿ]+/g;
const norm = s => String(s).toLowerCase().replace(/\{\^([^{}]*)\}/g, "^($1)").replace(/\{([^{}]+)\/\/([^{}]+)\}/g, "(($1)/($2))").replace(SUPN, m => "^(" + [...m].map(c => c === "⁻" ? "-" : c === "ⁿ" ? "n" : SUP.indexOf(c)).join("") + ")").replace(/½/g, "(1/2)").replace(/¼/g, "(1/4)").replace(/¾/g, "(3/4)").replace(/\*\*/g, "")
  .replace(/[−–—]/g, "-").replace(/[×·⋅]/g, "*").replace(/÷/g, "/").replace(/≤|=</g, "<=").replace(/≥|=>/g, ">=").replace(/sqrt|root/g, "√").replace(/pi/g, "π").replace(/[£$]|cm|°|degrees?/g, "").replace(/(^|[^a-z])(or|and)(?=[^a-z]|$)/g, "$1,").replace(/;/g, ",").replace(/\s+/g, "").replace(/(\d),(?=\d{3}(\D|$))/g, (m, d, _, off, str) => m).replace(/\^\((\w)\)/g, "^$1").replace(/[.,]+$/, "");
function parse(s){ let i = 0; const pk = () => s[i];
  const E = () => { let a = Tm(); while (pk() === "+" || pk() === "-"){ const o = s[i++], b = Tm(), l = a; a = o === "+" ? v => l(v) + b(v) : v => l(v) - b(v); } return a; };
  const Tm = () => { let a = U(); for (;;){ const c = pk(); if (c === "*" || c === "/"){ i++; const b = U(), l = a; a = c === "*" ? v => l(v) * b(v) : v => l(v) / b(v); } else if (c && /[\d.a-zπ(√]/.test(c)){ const b = F(), l = a; a = v => l(v) * b(v); } else return a; } };
  const U = () => { if (pk() === "-"){ i++; const a = U(); return v => -a(v); } if (pk() === "+"){ i++; return U(); } return F(); };
  const F = () => { const b = A(); if (pk() === "^"){ i++; let e; if (pk() === "-"){ i++; const x = A(); e = v => -x(v); } else e = A(); return v => Math.pow(b(v), e(v)); } return b; };
  const A = () => { const c = pk(); if (c === undefined) throw 0; if (c === "("){ i++; const a = E(); if (s[i++] !== ")") throw 0; return a; } if (c === "√"){ i++; const a = F(); return v => Math.sqrt(a(v)); } if (c === "∛"){ i++; const a = F(); return v => Math.cbrt(a(v)); } if (/[\d.]/.test(c)){ let m = /^\d*\.?\d+|^\d+\.?/.exec(s.slice(i)); if (!m) throw 0; i += m[0].length; const n = +m[0]; return () => n; } if (c === "π"){ i++; return () => Math.PI; } if (/[a-z]/.test(c)){ i++; return v => v[c]; } throw 0; };
  const r = E(); if (i < s.length) throw 0; return r; }
const env = k => { const v = {}; "abcdefghijklmnopqrstuvwxyz".split("").forEach((c, i) => { v[c] = 1.37 + ((i * 7 + k * 5) % 11) * .413 + k * .29; }); return v; };
const near = (p, q) => Math.abs(p - q) <= 1e-7 * Math.max(1, Math.abs(p), Math.abs(q));
const eqv = (a, b) => { try { const f = parse(a), g = parse(b); return [0, 1, 2, 3].every(k => { const v = env(k), p = f(v), q = g(v); return isFinite(p) && near(p, q); }); } catch (e){ return false; } };
const size = s => s.replace(/[*^()+]/g, "").length;
function one(a, b){ /* a = right answer, b = what they typed */
  if (a === b) return true; if (!b) return false;
  if (/^-?\d+\/\d+$/.test(a) || /^\(\(-?\d+\)\/\(\d+\)\)$/.test(a)) return b.replace(/[()]/g, "") === a.replace(/[()]/g, "");
  if (!eqv(a, b)) return false;
  if (/√/.test(a) !== /√/.test(b) || /π/.test(a) !== /π/.test(b)) return false;
  if (!/[a-z√π]/.test(a)) return true;
  const rad = s => (s.match(/√\(?\d+/g) || []).map(x => x.replace("(", "")).sort().join(); if (rad(a) !== rad(b)) return false;
  const br = s => (s.replace(/\(([^()]*)\)\/(\([^()]*\))?/g, "").match(/\([^()]*[+-][^()]*\)/g) || []).length;
  return br(b) === br(a) && size(b) <= size(a) + (b[0] === "-" && a[0] !== "-" ? 1 : 0); }
function same(input, answers){ const b0 = norm(input); return [].concat(answers).some(x => { const a0 = norm(x); if (a0 === b0) return true;
    if (/^\(.*,.*\)$/.test(a0)){ const st = s => s.replace(/^\(|\)$/g, "").split(","), A = st(a0), B = st(b0); return A.length === B.length && A.every((v, i) => one(v, B[i])); }
    if (a0.includes(",")){ const sp = s => s.split(",").filter(Boolean).map(v => v.replace(/^[a-z]=/, "")), A = sp(a0), B = sp(b0); if (A.length !== B.length) return false; const left = [...B]; return A.every(v => { const i = left.findIndex(u => one(v, u)); if (i < 0) return false; left.splice(i, 1); return true; }); }
    if (a0.includes(":")){ const A = a0.split(":"), B = b0.split(":"); return A.length === B.length && A.every((v, i) => one(v, B[i])); }
    if (/[<>]/.test(a0)){ const cut = s => s.split(/(<=|>=|<|>)/), fl = { "<": ">", ">": "<", "<=": ">=", ">=": "<=" }, A = cut(a0), ok = B => A.length === B.length && A.every((v, i) => i % 2 ? v === B[i] : one(v, B[i])), B = cut(b0); return ok(B) || ok([...B].reverse().map(v => fl[v] || v)); }
    if (a0.includes("=")){ const A = a0.split("="), B = b0.split("="); if (B.length !== 2) return false; if (/^[a-z]$/.test(A[0]) && !A[1].includes(A[0])){ if (B[1] === A[0]) B.reverse(); return B[0] === A[0] && one(A[1], B[1]); }
      try { const f = parse(`${A[0]}-(${A[1]})`), g = parse(`${B[0]}-(${B[1]})`), q = [0, 1, 2, 3].map(k => g(env(k)) / f(env(k))); return Math.abs(q[0]) > 1e-9 && q.every(z => near(z, q[0])); } catch (e){ return false; } }
    return one(a0, b0); }); }
window.MX = { same, norm, eqv };
})();
