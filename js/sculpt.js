/* Sculpting: describe a solid as "how far is this point from the surface" (negative inside), and get a smooth mesh back.
   Shapes can be blended together, hollowed out and cut open, so organs come out as one piece. No three.js needed. */
(function(){
const { min, max, abs, hypot, sqrt, floor, ceil } = Math;
const on = (fs, make) => { const f = make(...fs); f.at = (...b) => on(fs.map(g => g.at ? g.at(...b) : g), make); return f; };
const tidy = (fs, make, k) => { if (fs.length === 1) return fs[0]; const f = make(fs); f.at = (x, y, z, r) => { let m = 1e9; const d = fs.map(g => { const e = g(x, y, z); if (e < m) m = e; return e; }); return tidy(fs.filter((_, i) => d[i] <= m + 2.1 * r + k).map(g => g.at ? g.at(x, y, z, r) : g), make, k); }; return f; };
const S = {
  ball: (x, y, z, r) => (p, q, s) => hypot(p - x, q - y, s - z) - r,
  egg: (x, y, z, a, b, c) => { const m = min(a, b, c); return (p, q, s) => { const X = (p - x) / a, Y = (q - y) / b, Z = (s - z) / c, k = hypot(X, Y, Z), g = hypot(X / a, Y / b, Z / c); return k < 1e-6 ? -m : k * (k - 1) / g; }; },
  /* a rod from a to b, thickness r at a and R at b */
  rod: (a, b, r, R = r) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = dx * dx + dy * dy + dz * dz || 1e-9; return (p, q, s) => { const x = p - a[0], y = q - a[1], z = s - a[2], t = max(0, min(1, (x * dx + y * dy + z * dz) / L)); return hypot(x - dx * t, y - dy * t, z - dz * t) - r - (R - r) * t; }; },
  /* a tube along points; r is a number or a function of 0 to 1 */
  path: (ps, r) => { const f = typeof r === "function" ? r : () => r, n = ps.length - 1; return S.join(...Array.from({ length: n }, (_, i) => S.rod(ps[i], ps[i + 1], f(i / n), f((i + 1) / n)))); },
  /* smooth points through a few given ones */
  curve: (ps, n = 6, closed) => { const o = [], N = ps.length, g = i => closed ? ps[(i + N) % N] : ps[max(0, min(N - 1, i))]; for (let i = 0; i < (closed ? N : N - 1); i++) for (let k = 0; k < n; k++){ const t = k / n, a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); o.push([0, 1, 2].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t))); } o.push(closed ? o[0] : ps[N - 1]); return o; },
  /* Every shape can also give back a simpler version of itself for one small region (.at), which leaves out the parts that are too far away to matter. That's what makes this fast. */
  join: (...f) => tidy(f, a => (p, q, s) => { let d = 1e9; for (let i = 0; i < a.length; i++){ const e = a[i](p, q, s); if (e < d) d = e; } return d; }, 0),
  /* join with a soft blend of size k */
  blend: (k, ...f) => tidy(f, a => (p, q, s) => { let d = a[0](p, q, s); for (let i = 1; i < a.length; i++){ const e = a[i](p, q, s), h = max(k - abs(d - e), 0) / k; d = min(d, e) - h * h * k * .25; } return d; }, k),
  cut: (f, g, k = 0) => on([f, g], (f, g) => (p, q, s) => { const a = f(p, q, s), b = -g(p, q, s); if (!k) return max(a, b); const h = max(k - abs(a - b), 0) / k; return max(a, b) + h * h * k * .25; }),
  both: (f, g) => on([f, g], (f, g) => (p, q, s) => max(f(p, q, s), g(p, q, s))),
  shell: (f, t) => on([f], f => (p, q, s) => abs(f(p, q, s) + t / 2) - t / 2),
  grow: (f, r) => on([f], f => (p, q, s) => f(p, q, s) - r),
  /* the side of a flat plane: keeps points where n.p < d */
  side: (n, d) => { const l = hypot(...n); return (p, q, s) => (p * n[0] + q * n[1] + s * n[2]) / l - d; },
  /* for painting: remembers the simpler version for the region it was last asked about */
  near: (f, w = .2) => { let k = "", g = f; return (x, y, z) => { const a = floor(x / w), b = floor(y / w), c = floor(z / w), n = a + "," + b + "," + c; if (n !== k){ k = n; g = f.at ? f.at((a + .5) * w, (b + .5) * w, (c + .5) * w, w) : f; } return g(x, y, z); }; },
  box: (x, y, z, a, b, c, r = 0) => (p, q, s) => { const X = abs(p - x) - a + r, Y = abs(q - y) - b + r, Z = abs(s - z) - c + r; return hypot(max(X, 0), max(Y, 0), max(Z, 0)) + min(max(X, Y, Z), 0) - r; },
  bumps: (f, a, k) => on([f], f => (p, q, s) => f(p, q, s) + a * Math.sin(p * k + 1) * Math.sin(q * k * 1.1 + 2) * Math.sin(s * k * .93 + .5))
};
const cache = new Map();
/* mesh(key, f, [low corner], [high corner], cell size, colour(x,y,z) -> [r,g,b] 0..1) */
S.mesh = (key, f, lo, hi, h, col) => { if (key && cache.has(key)) return cache.get(key);
  const B = 4, n = [0, 1, 2].map(i => ceil((hi[i] - lo[i]) / h / B) * B), [nx, ny, nz] = n, X = nx + 1, Y = ny + 1, Z = nz + 1, D = new Float32Array(X * Y * Z).fill(9), at = (i, j, k) => i + X * (j + Y * k), P = i => lo[0] + i * h, Q = j => lo[1] + j * h, R = k => lo[2] + k * h, reach = h * B * 1.25, todo = [];
  const M = B * 4, F = new Map(), rad = h * M * .87, loc = (g, x, y, z, r) => g.at ? g.at(x, y, z, r) : g;
  for (let k = 0; k < nz; k += B) for (let j = 0; j < ny; j += B) for (let i = 0; i < nx; i += B){ const bk = floor(i / M) + "," + floor(j / M) + "," + floor(k / M); let g = F.get(bk); if (!g){ g = loc(f, P((floor(i / M) + .5) * M), Q((floor(j / M) + .5) * M), R((floor(k / M) + .5) * M), rad); F.set(bk, g); } const x = P(i + B / 2), y = Q(j + B / 2), z = R(k + B / 2), d = g(x, y, z); if (abs(d) > reach){ if (d < 0) for (let c = 0; c <= B; c++) for (let b = 0; b <= B; b++) for (let a = 0; a <= B; a++) if (D[at(i + a, j + b, k + c)] === 9) D[at(i + a, j + b, k + c)] = -1; continue; } todo.push([i, j, k, loc(g, x, y, z, h * B * 1.35)]); }
  const seen = new Uint8Array(X * Y * Z); for (const [i, j, k, g] of todo) for (let c = 0; c <= B; c++) for (let b = 0; b <= B; b++) for (let a = 0; a <= B; a++){ const o = at(i + a, j + b, k + c); if (seen[o]) continue; seen[o] = 1; D[o] = g(P(i + a), Q(j + b), R(k + c)); }
  const id = new Int32Array(X * Y * Z).fill(-1), own = [], pos = [], idx = [], E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]], v = new Array(8);
  for (const [I, J, K, G] of todo) for (let k = K; k < K + B; k++) for (let j = J; j < J + B; j++) for (let i = I; i < I + B; i++){ let m = 0; for (let c = 0; c < 8; c++){ v[c] = D[at(i + (c & 1), j + (c >> 1 & 1), k + (c >> 2))]; if (v[c] < 0) m |= 1 << c; } if (m === 0 || m === 255) continue; let x = 0, y = 0, z = 0, w = 0; for (const [a, b] of E) if (v[a] < 0 !== v[b] < 0){ const t = v[a] / (v[a] - v[b]); x += (a & 1) + ((b & 1) - (a & 1)) * t; y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; z += (a >> 2) + ((b >> 2) - (a >> 2)) * t; w++; } id[at(i, j, k)] = own.length; own.push(G); pos.push(P(i + x / w), Q(j + y / w), R(k + z / w)); }
  for (const [I, J, K] of todo) for (let k = K; k < K + B; k++) for (let j = J; j < J + B; j++) for (let i = I; i < I + B; i++){ const s = D[at(i, j, k)] < 0; const quad = (a, b, c, d, flip) => { const p = id[a], q = id[b], r = id[c], t = id[d]; if (p < 0 || q < 0 || r < 0 || t < 0) return; flip ? idx.push(p, r, q, r, p, t) : idx.push(p, q, r, r, t, p); };
    if (j && k && s !== D[at(i + 1, j, k)] < 0) quad(at(i, j - 1, k - 1), at(i, j, k - 1), at(i, j, k), at(i, j - 1, k), !s); if (i && k && s !== D[at(i, j + 1, k)] < 0) quad(at(i - 1, j, k - 1), at(i - 1, j, k), at(i, j, k), at(i, j, k - 1), !s); if (i && j && s !== D[at(i, j, k + 1)] < 0) quad(at(i - 1, j - 1, k), at(i, j - 1, k), at(i, j, k), at(i - 1, j, k), !s); }
  /* the direction the surface faces, read off the grid where it's filled in */
  const gr = [0, 0, 0], XY = X * Y, slope = (x, y, z) => { x = (x - lo[0]) / h; y = (y - lo[1]) / h; z = (z - lo[2]) / h; const i = floor(x), j = floor(y), k = floor(z); if (i < 1 || j < 1 || k < 1 || i > nx - 2 || j > ny - 2 || k > nz - 2) return false; const u = x - i, v = y - j, w = z - k; gr[0] = gr[1] = gr[2] = 0; for (let c = 0; c < 8; c++){ const A = c & 1, B = c >> 1 & 1, C = c >> 2, o = at(i + A, j + B, k + C), W = (A ? u : 1 - u) * (B ? v : 1 - v) * (C ? w : 1 - w); if (!(seen[o + 1] && seen[o - 1] && seen[o + X] && seen[o - X] && seen[o + XY] && seen[o - XY])) return false; gr[0] += W * (D[o + 1] - D[o - 1]); gr[1] += W * (D[o + X] - D[o - X]); gr[2] += W * (D[o + XY] - D[o - XY]); } return true; };
  const N = pos.length, nor = new Float32Array(N), c = col ? new Float32Array(N) : null, e = h * 1.1; for (let i = 0; i < N; i += 3){ let x = pos[i], y = pos[i + 1], z = pos[i + 2], f = own[i / 3]; let a = 0, b = 0, g = 0; if (!slope(x, y, z)){ a = f(x + e, y, z) - f(x - e, y, z); b = f(x, y + e, z) - f(x, y - e, z); g = f(x, y, z + e) - f(x, y, z - e); } else [a, b, g] = gr; const l = hypot(a, b, g) || 1; nor[i] = a / l; nor[i + 1] = b / l; nor[i + 2] = g / l; if (c){ const q = col(x, y, z, nor[i], nor[i + 1], nor[i + 2]); c[i] = q[0]; c[i + 1] = q[1]; c[i + 2] = q[2]; } }
  const out = { pos: new Float32Array(pos), nor, col: c, idx: new Uint32Array(idx) }; if (key) cache.set(key, out); return out; };
/* colours: hex to the linear numbers that the lighting uses */
S.rgb = h => [h >> 16 & 255, h >> 8 & 255, h & 255].map(v => ((v / 255 + .055) / 1.055) ** 2.4);
S.mix = (a, b, k) => { k = max(0, min(1, k)); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; };
window.SCULPT = S;
})();
