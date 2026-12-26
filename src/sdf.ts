// Bryly z funkcji odleglosci -> siatka (surface nets). Dzieki temu elementy maja miekkie, lane przejscia.
import * as THREE from 'three';
export type F = (x: number, y: number, z: number) => number;
export const smin = (a: number, b: number, k: number) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; }, smax = (a: number, b: number, k: number) => -smin(-a, -b, k);
export const box = (cx: number, cy: number, cz: number, hx: number, hy: number, hz: number, r: number, ry = 0, rx = 0): F => { const c = Math.cos(ry), s = Math.sin(ry), a = Math.cos(rx), b = Math.sin(rx); return (x, y, z) => { x -= cx; y -= cy; z -= cz; const X = c * x - s * z, Z0 = s * x + c * z, Y = a * y + b * Z0, Z = -b * y + a * Z0, qx = Math.abs(X) - hx + r, qy = Math.abs(Y) - hy + r, qz = Math.abs(Z) - hz + r; return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - r; }; };
export const cap = (ax: number, ay: number, az: number, bx: number, by: number, bz: number, r: number, r2 = r): F => { const X = bx - ax, Y = by - ay, Z = bz - az, L = X * X + Y * Y + Z * Z; return (x, y, z) => { x -= ax; y -= ay; z -= az; const t = Math.max(0, Math.min(1, (x * X + y * Y + z * Z) / L)); return Math.hypot(x - X * t, y - Y * t, z - Z * t) - r - (r2 - r) * t; }; };
export function mesh(f: F, lo: number[], hi: number[], step: number) {
  const n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / step) + 1), [nx, ny, nz] = n, v = new Float32Array(nx * ny * nz), id = new Int32Array(nx * ny * nz).fill(-1), P: number[] = [], I: number[] = [], at = (i: number, j: number, k: number) => i + nx * (j + ny * k);
  const Q = 5, far = Q * step * 1.35 + .012; for (let K = 0; K < nz; K += Q) for (let J = 0; J < ny; J += Q) for (let I2 = 0; I2 < nx; I2 += Q) { const c = f(lo[0] + (I2 + Q / 2) * step, lo[1] + (J + Q / 2) * step, lo[2] + (K + Q / 2) * step), skip = Math.abs(c) > far; for (let k = K; k < Math.min(nz, K + Q); k++) for (let j = J; j < Math.min(ny, J + Q); j++) for (let i = I2; i < Math.min(nx, I2 + Q); i++) v[at(i, j, k)] = skip ? c : f(lo[0] + i * step, lo[1] + j * step, lo[2] + k * step); }
  const E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let m = 0; const c: number[] = []; for (let q = 0; q < 8; q++) { const d = v[at(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]; c.push(d); if (d < 0) m |= 1 << q; } if (!m || m === 255) continue;
    let x = 0, y = 0, z = 0, w = 0; for (const [a, b] of E) if ((c[a] < 0) !== (c[b] < 0)) { const t = c[a] / (c[a] - c[b]); x += (a & 1) + t * ((b & 1) - (a & 1)); y += (a >> 1 & 1) + t * ((b >> 1 & 1) - (a >> 1 & 1)); z += (a >> 2) + t * ((b >> 2) - (a >> 2)); w++; }
    id[at(i, j, k)] = P.length / 3; P.push(lo[0] + (i + x / w) * step, lo[1] + (j + y / w) * step, lo[2] + (k + z / w) * step);
  }
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; flip ? I.push(a, c, b, a, d, c) : I.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = v[at(i, j, k)] < 0;
    if (s !== v[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)], !s);
    if (s !== v[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)], !s);
    if (s !== v[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)], !s);
  }
  const N = new Float32Array(P.length), e = step * .5; for (let i = 0; i < P.length; i += 3) { const [x, y, z] = [P[i], P[i + 1], P[i + 2]], a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(a, b, c) || 1; N[i] = a / l; N[i + 1] = b / l; N[i + 2] = c / l; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.setIndex(I); return g;
}
