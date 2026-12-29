/* The opening: a swallow flies over the hills, leaves the name behind it, then lands as the logo in the corner.
   Once per visit, about three seconds. Tap or press any key to skip it. Not shown if your device is set to reduce motion. */
(function(){
try { if (sessionStorage.getItem("veloce:opened") || matchMedia("(prefers-reduced-motion: reduce)").matches) return; sessionStorage.setItem("veloce:opened", "1"); } catch(e){ return; }
if (document.visibilityState === "hidden") return;
const night = document.documentElement.dataset.theme === "night" || (!document.documentElement.dataset.theme && false), d = document.createElement("canvas"); d.id = "fly"; d.setAttribute("aria-hidden", "true");
const D = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight, x = d.getContext("2d"); d.width = W * D; d.height = H * D; document.documentElement.appendChild(d);
const sky = night ? ["#20283f", "#3c3a5c", "#6b4a63"] : ["#dff1f3", "#fdeee6", "#fbd9d2"], hill = night ? ["#3a3654", "#2c2f48", "#1f2438"] : ["#f3c9bf", "#a9d3c8", "#5fb3a5"], inkC = night ? "#fdeee6" : "#0f5c5c";
const io = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t), mix = (a, b, p) => a + (b - a) * p, U = Math.min(W / 760, H / 560, 1.35), fs = Math.max(54, 118 * U), name = "Veloce", font = `700 ${fs}px Fraunces, Georgia, serif`;
let wide, nx; const ny = H * .5, sizeUp = () => { x.setTransform(1, 0, 0, 1, 0, 0); x.font = font; wide = [...name].map((c, i) => x.measureText(name.slice(0, i + 1)).width - x.measureText(c).width); nx = W / 2 - x.measureText(name).width / 2; }; sizeUp();
/* the way it flies: in from the left, under the name, up and round, then a glide to the middle */
const P = [[-.1, .3], [.02, .52], [.16, .66], [.34, .62], [.52, .66], [.7, .62], [.87, .5], [.92, .28], [.78, .16], [.6, .17], [.5, .24]].map(([a, b]) => [a * W, b * H]);
const at = u => { const n = P.length - 1, v = Math.max(0, Math.min(.9999, u)) * n, i = Math.floor(v), t = v - i, q = k => P[Math.max(0, Math.min(n, k))], [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; return [0, 1].map(m => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - e[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + e[m]) * t ** 3)); };
/* one swallow, facing right. f goes from -1 (wings down) to 1 (wings up) */
function bird(X, Y, a, s, f, face = 1){
  x.save(); x.translate(X, Y); x.rotate(a); x.scale(s, s * face); const back = night ? "#7cc3ba" : "#12706c", dark = night ? "#5aa79e" : "#0d5552", belly = "#fff6ec";
  const wing = (k, c, dx) => { const tip = [-30 - 16 * (1 - Math.abs(k)) + dx, -58 * k], wr = [8 + dx, -34 * k - 6]; x.beginPath(); x.moveTo(15 + dx, -4); x.quadraticCurveTo(wr[0] + 10, wr[1], wr[0] - 6, wr[1] - 6 * k); x.quadraticCurveTo(-8 + dx, wr[1] - 20 * k, tip[0], tip[1]); x.quadraticCurveTo(-14 + dx, wr[1] + 6 * k, -13 + dx, -1); x.closePath(); x.fillStyle = c; x.fill(); };
  wing(f * .92 + .08, dark, 5);
  x.fillStyle = back; x.beginPath(); x.moveTo(-20, -1); x.quadraticCurveTo(-46, -7, -76, -13); x.quadraticCurveTo(-50, -1, -32, 2); x.quadraticCurveTo(-50, 7, -74, 15); x.quadraticCurveTo(-42, 10, -20, 6); x.closePath(); x.fill();
  x.beginPath(); x.moveTo(37, 0); x.quadraticCurveTo(29, -11, 13, -9); x.quadraticCurveTo(-8, -9, -26, 0); x.quadraticCurveTo(-8, 9, 10, 9); x.quadraticCurveTo(28, 9, 37, 0); x.fill();
  x.fillStyle = belly; x.beginPath(); x.moveTo(20, 6); x.quadraticCurveTo(2, 11, -22, 3); x.quadraticCurveTo(0, 3, 14, 1); x.closePath(); x.fill();
  x.fillStyle = "#ea7d63"; x.beginPath(); x.ellipse(25, 3.4, 7, 4.2, .15, 0, 7); x.fill();
  x.fillStyle = "#f0a83c"; x.beginPath(); x.moveTo(35, -2.4); x.lineTo(43, .6); x.lineTo(35, 2.2); x.fill();
  x.fillStyle = "#fff"; x.beginPath(); x.arc(27, -3.6, 2.6, 0, 7); x.fill(); x.fillStyle = "#2b1c27"; x.beginPath(); x.arc(27.7, -3.5, 1.5, 0, 7); x.fill();
  wing(f, back, -3); x.restore();
}
const cloud = (X, Y, s, a) => { x.fillStyle = night ? `rgba(255,255,255,${a * .16})` : `rgba(255,255,255,${a})`; x.beginPath(); [[0, 0, 30], [32, 5, 24], [-32, 6, 22], [12, -15, 26], [-14, -10, 22], [54, 11, 15], [-54, 12, 14]].forEach(([p, q, r]) => { x.moveTo(X + p * s + r * s, Y + q * s); x.arc(X + p * s, Y + q * s, r * s, 0, 7); }); x.fill(); };
const hills = (k, y, amp, len, c) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W + 20; i += 14) x.lineTo(i, y + amp * Math.sin((i + k) / len) + amp * .5 * Math.sin((i + k) / len * 2.3 + 1)); x.lineTo(W + 20, H); x.fill(); };
const logo = () => { const e = [...document.querySelectorAll(".brand svg,.brand img")].find(q => { const b = q.getBoundingClientRect(); return b.width > 8 && b.right > 0 && b.left < innerWidth && b.top >= 0; }); return e; };
let t0 = 0, land = 0, pos = [0, 0, 0, 1], skip = false, from; const FLY = 2.25, trail = [];
function frame(n){
  if (!t0) t0 = n; const t = (n - t0) / 1000; if (!land && (skip || t > FLY + .28)){ land = n; from = pos.slice(); } const L = land ? (n - land) / 620 : 0;
  x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H); const out = 1 - io(L * 1.25); x.globalAlpha = out;
  const g = x.createLinearGradient(0, 0, 0, H); sky.forEach((c, i) => g.addColorStop(i / 2, c)); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const sx = W * .74, sy = H * .3, R = 74 * U; const sg = x.createRadialGradient(sx, sy, 0, sx, sy, R * 3); sg.addColorStop(0, night ? "rgba(255,244,220,.5)" : "rgba(255,226,170,.95)"); sg.addColorStop(1, "rgba(255,226,170,0)"); x.fillStyle = sg; x.fillRect(sx - R * 3, sy - R * 3, R * 6, R * 6); x.fillStyle = night ? "#fdf3dc" : "#ffe3ac"; x.beginPath(); x.arc(sx, sy, R * .8, 0, 7); x.fill();
  cloud(W * .2 - t * 14, H * .2, 1.2 * U, .8); cloud(W * .55 - t * 22, H * .11, .9 * U, .7); cloud(W * .93 - t * 18, H * .42, 1.3 * U, .75); hills(t * 16, H * .8, 26 * U, 190, hill[0]); hills(300 + t * 34, H * .87, 24 * U, 150, hill[1]); hills(80 + t * 60, H * .94, 18 * U, 120, hill[2]);
  /* the name appears as it passes underneath */
  const u = io(Math.min(1, t / FLY) * .5 + .0) * 2 * .5 + Math.min(1, t / FLY) * .5, uu = Math.min(1, t / FLY), v = 1 - (1 - uu) ** 1.45, p = at(v), q = at(v + .006), passed = v < .62 ? p[0] : W * 2;
  x.font = font; x.textBaseline = "alphabetic"; [...name].forEach((c, i) => { const cx = nx + wide[i], k = skip ? 1 : io((passed - cx) / (90 * U)); if (k <= 0) return; x.globalAlpha = out * k; x.fillStyle = inkC; x.fillText(c, cx, ny + (1 - k) * 22 * U); }); x.globalAlpha = out;
  /* a soft ribbon behind it */
  if (!land){ trail.push(p); if (trail.length > 34) trail.shift(); } else trail.shift(); for (let i = 1; i < trail.length; i++){ x.globalAlpha = out * (i / trail.length) * .5; x.strokeStyle = night ? "#fbd9d2" : "#ea7d63"; x.lineCap = "butt"; x.lineWidth = 7 * U * i / trail.length; x.beginPath(); x.moveTo(...trail[i - 1]); x.lineTo(...trail[i]); x.stroke(); }
  const S = 1.45 * U + .1, glide = io((uu - .72) / .28), beat = Math.sin(t * 15) * (1 - glide * .85) + glide * .5; let way = Math.atan2(q[1] - p[1], q[0] - p[0]); if (uu >= 1) way = pos[2];
  if (!land){ pos = [p[0], p[1] + 3 * Math.sin(t * 15) * (1 - glide), way, S]; const left = Math.abs(way) > Math.PI / 2; x.globalAlpha = 1; bird(pos[0], pos[1], way, S * (.8 + .2 * uu), beat, left ? -1 : 1); }
  else { const e = logo(), k = io(L); if (e){ const b = e.getBoundingClientRect(), X = b.left + b.width / 2, Y = b.top + b.height / 2, bx = mix(mix(from[0], mix(from[0], X, .3) , k), X, k), by = mix(from[1] - 60 * Math.sin(k * Math.PI), Y, k); const dir = Math.atan2(Y - from[1], X - from[0]), left = Math.abs(dir) > Math.PI / 2; x.globalAlpha = 1 - io((L - .82) / .18); bird(bx, by, dir, mix(S, b.width / 110, k), Math.sin(L * 16) * .8, left ? -1 : 1); if (L >= .86 && !d.pop){ d.pop = 1; e.animate && e.animate([{ transform: "scale(.72)" }, { transform: "scale(1.16)" }, { transform: "scale(1)" }], { duration: 420, easing: "ease-out" }); } } if (L > .1) d.style.pointerEvents = "none"; if (L >= 1) return d.remove(); }
  requestAnimationFrame(frame);
}
const go = () => requestAnimationFrame(frame); (document.fonts && document.fonts.load ? Promise.race([document.fonts.load(font).catch(() => 0), new Promise(r => setTimeout(r, 350))]) : Promise.resolve()).then(() => { sizeUp(); go(); });
const stop = () => { skip = true; }; d.addEventListener("pointerdown", stop); addEventListener("keydown", stop, { once: true }); setTimeout(() => d.remove(), 6500);
})();
