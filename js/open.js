/* When you open the site, the swallow flies in, then turns into the logo in the corner.
   Once per visit, about two seconds. Tap or press any key to skip it. Not shown if your device is set to reduce motion. */
(function(){
try { if (sessionStorage.getItem("veloce:opened") || matchMedia("(prefers-reduced-motion: reduce)").matches) return; sessionStorage.setItem("veloce:opened", "1"); } catch(e){ return; }
if (document.visibilityState === "hidden") return;
const W = innerWidth, H = innerHeight, d = document.createElement("div"); d.id = "fly"; d.setAttribute("aria-hidden", "true");
const wing = "M0 -12.4L3.2 -12C8 -14 18 -12 28 1C20 -2.5 12 -3 4 -1.5L0 -1.5z";
d.innerHTML = `<svg><g fill="#fff"><g class="w"><path d="${wing}"/></g><g class="w"><path d="${wing}"/></g><path d="M0 -18C2 -17 3 -15 3.2 -12L4 -1.5C4.2 3 3.5 7 2.8 10C4 15 6.5 21 9.5 27C5.5 22 2 17 0 13.5C-2 17 -5.5 22 -9.5 27C-6.5 21 -4 15 -2.8 10C-3.5 7 -4.2 3 -4 -1.5L-3.2 -12C-3 -15 -2 -17 0 -18z"/></g></svg><p>Veloce</p>`;
document.documentElement.appendChild(d);
const bird = d.querySelector("svg>g"), [L, R] = d.querySelectorAll(".w"), word = d.querySelector("p"), k = Math.min(W, H) / 48 * .3, cx = W / 2, cy = H * .4;
const P = [[-W * .12, H * .95], [W * .2, H * .98], [W * .98, H * .8], [W * .82, H * .12], [W * .45, -H * .02], [cx, cy]], mid = [[-W * .12, H * .86], [W * .62, H * .92], [W * .98, H * .1], [cx, cy]];
const bez = (t, [a, b, c, e]) => [0, 1].map(i => (1 - t) ** 3 * a[i] + 3 * (1 - t) ** 2 * t * b[i] + 3 * (1 - t) * t * t * c[i] + t ** 3 * e[i]), io = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t), out = t => 1 - (1 - Math.min(1, Math.max(0, t))) ** 2.2;
let t0 = 0, from = null, done = false, last = null;
const pose = (x, y, rot, s, flap) => { last = [x, y, rot, s]; bird.setAttribute("transform", `translate(${x} ${y}) rotate(${rot}) scale(${s})`); const f = 1 - .62 * flap, lift = flap * 13; R.setAttribute("transform", `matrix(${f} ${-lift / 28} 0 1 0 0)`); L.setAttribute("transform", `matrix(${-f} ${-lift / 28} 0 1 0 0)`); };
const logo = () => { const e = [...document.querySelectorAll(".brand svg,.brand img")].find(x => { const b = x.getBoundingClientRect(); return b.width > 8 && b.right > 0 && b.left < innerWidth && b.top >= 0; }); return e && e.getBoundingClientRect(); };
const land = now => { if (from === null) from = now; };
const frame = n => { if (!t0) t0 = n; const t = (n - t0) / 1000;
  if (from === null){ const u = out(t / 1.35), p = bez(u, mid), q = bez(Math.min(1, u + .012), mid), turn = u > .93 ? 1 : 0, way = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI + 90; let a = u < .985 ? way : last[2]; while (last && a - last[2] > 180) a -= 360; while (last && a - last[2] < -180) a += 360; const settle = io((t - .95) / .5), goal = last ? 48 + 360 * Math.round((last[2] - 48) / 360) : 48; a = a + (goal - a) * settle; const beat = (1 - io((t - .85) / .5)) * (.5 - .5 * Math.cos(t * 25)); pose(p[0], p[1], a, k * (.55 + .45 * u), beat);
    word.style.opacity = io((t - 1.05) / .35); word.style.transform = `translateY(${H * .13 + 14 * (1 - io((t - 1.05) / .4))}px)`; if (t > 1.75) land(n); }
  else { const u = io((n - from) / 520), b = logo(); word.style.opacity = 1 - Math.min(1, u * 3); if (!d._s) d._s = last.slice(); const s = d._s; if (b){ const z = b.width / 48, X = b.left + 23.5 * z, Y = b.top + 25 * z, g = 48 + 360 * Math.round((s[2] - 48) / 360), far = Math.hypot(Math.max(s[0], innerWidth - s[0]), Math.max(s[1], innerHeight - s[1])) + 20, x = s[0] + (X - s[0]) * u, y = s[1] + (Y - s[1]) * u; pose(x, y, s[2] + (g - s[2]) * u, s[3] * Math.pow(z * .78 / s[3], u), 0); const r = far * Math.pow(b.width * .5 / far, u); d.style.clipPath = `circle(${r}px at ${x + .5 * z * u}px ${y - 1 * z * u}px)`; } else d.style.opacity = 1 - u; if (u >= 1 || n - from > 900){ done = true; d.remove(); return; } }
  if (!done) requestAnimationFrame(frame); };
requestAnimationFrame(frame);
const skip = () => land(performance.now()); d.addEventListener("pointerdown", skip); addEventListener("keydown", skip, { once: true }); setTimeout(() => d.remove(), 5000);
})();
