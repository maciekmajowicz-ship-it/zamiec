// Nadwozie Audi Q4 e-tron Sportback: baza to model Q3 Sportback (CC BY 4.0), przerobiony na elektrycznego Q4:
// inny rozstaw osi i zwisy, zamkniety grill, listwa swietlna z tylu, wlasne lampy dzienne, tablice i znaczki.
import * as THREE from 'three'; import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { Kosz } from './zewnatrz'; import { clamp, lerp } from './util';
type Look = [number, number, number, number, number]; const V3 = THREE.Vector3;
const LAK: Look = [.052, .03, .078, .92, 1], CZ: Look = [.013, .013, .015, .45, 0], CHR: Look = [.42, .42, .44, .9, 0], LICZ: Look = [.015, .015, .018, .85, 0];
/** os po osi: rozstaw 2764 mm, krotsze zwisy niz w Q3 */
const SZ = 1.029, zz = (z: number) => { const q = z + .081, a = Math.abs(q); return Math.sign(q) * (a <= 1.343 ? a * SZ : 1.382 + (a - 1.343) * .968); };
export interface Kosze { body: Kosz; glass: Kosz; wheel: Kosz; brake: Kosz }
export function nadwozieAudi(sc: THREE.Object3D, k: Kosze, D = -.38) {
  const { body, glass, wheel, brake } = k; sc.updateMatrixWorld(true); const osie = new THREE.Matrix4().set(0, 0, -1, .0138, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1), front: number[] = [], tyl: number[] = [];
  // polowa szescianu grilla na wysokosci y; 0 = poza
  const gw = (y: number, m = 0) => y > .858 + m || y < .472 - m ? 0 : (y > .755 ? lerp(.495, .4, (y - .755) / .103) : lerp(.385, .495, (y - .472) / .283)) + m;
  sc.traverse(o => { const q = o as THREE.Mesh; if (!q.isMesh) return; const nm = (q.material as THREE.Material).name, g = q.geometry.clone().applyMatrix4(q.matrixWorld).applyMatrix4(osie), f = g.index ? g.toNonIndexed() : g, P = f.attributes.position as THREE.BufferAttribute, N = f.attributes.normal as THREE.BufferAttribute; f.computeBoundingBox(); const b = f.boundingBox!, kolo = b.max.y < .76 && b.min.y < .25 && b.max.z - b.min.z > 2.5; if (b.max.x - b.min.x < .6 && b.max.y - b.min.y < .14 && !kolo) return;   // stare tablice
    if (kolo) { // jedno kolo (prawe przednie) starczy na cztery
      const zac = /^Red_Light/.test(nm), L: Look = /^Rubber_Rough222/.test(nm) ? [.03, .03, .032, .2, 0] : /^Rubber/.test(nm) ? [.014, .014, .015, .12, 0] : /^chrome2/.test(nm) ? [.72, .73, .75, .75, 0] : /^Iron/.test(nm) ? [.24, .235, .23, .55, 0] : zac ? [.05, .05, .055, .4, 0] : LICZ;
      for (let i = 0; i < P.count; i++) P.setXYZ(i, -(P.getX(i) - .795), P.getY(i) - .369, -(P.getZ(i) + 1.424)), N.setXYZ(i, -N.getX(i), N.getY(i), -N.getZ(i));
      for (let i = 0; i < P.count; i += 3) { if (Math.abs(P.getX(i)) > .3 || Math.abs(P.getZ(i)) > .42) continue; (zac ? brake : wheel).tri(P, N, i, L, 0); } return; }
    for (let i = 0; i < P.count; i++) P.setZ(i, zz(P.getZ(i)));
    const lak = /^Carpaint/.test(nm);
    for (let i = 0; i < P.count; i += 3) { const x = (P.getX(i) + P.getX(i + 1) + P.getX(i + 2)) / 3, y = (P.getY(i) + P.getY(i + 1) + P.getY(i + 2)) / 3, z = (P.getZ(i) + P.getZ(i + 1) + P.getZ(i + 2)) / 3, ax = Math.abs(x), wg = z < -1.9 && ax < gw(y, .03);
      if (z < -1.7) for (let j = i; j < i + 3; j++) front.push(P.getX(j), P.getY(j), P.getZ(j)); if (z > 1.5 && (lak || /^Material/.test(nm))) for (let j = i; j < i + 3; j++) tyl.push(P.getX(j), P.getY(j), P.getZ(j));
      if (wg && !lak) continue; let L: Look = CZ;
      if (lak) L = LAK; else if (/^Iron_Clean/.test(nm)) { if (z > 1.8 && y < .95) continue; L = z > 1.8 ? CHR : [.5, .5, .52, .85, 9]; }
      else if (/^glass_w/.test(nm)) { if (z < .36) { glass.tri(P, N, i, [0, 0, 0, .9, 2], 0); continue; } L = [.004, .005, .006, .95, 2]; }
      else if (/^glass11/.test(nm)) { if (z < -1.4) { glass.tri(P, N, i, [0, 0, 0, .9, 2], 0); continue; } L = [.3, .32, .35, .95, 0]; }
      else if (/^glass_light/.test(nm)) L = [.35, .3, .26, .8, 7]; else if (/^(Back_light|Red_Light)/.test(nm)) L = y < .75 ? [.3, .3, .3, .8, 0] : [.09, .004, .003, .85, y > 1.2 ? 12 : 15]; else if (/^chrome2/.test(nm)) L = z > 1 ? [.3, .02, .02, .8, 12] : CHR;
      else if (/^Chrome222/.test(nm)) L = [.7, .7, .72, .9, 4]; else if (/^07_/.test(nm)) L = LICZ;
      body.tri(P, N, i, L, 0); } });
  // powierzchnia auta widziana z przodu / z tylu: trafienie prosta wzdluz osi z
  const pow = (T: number[], x: number, y: number, s: number) => { let r = NaN; for (let i = 0; i < T.length; i += 9) { const ax = T[i] - x, ay = T[i + 1] - y, bx = T[i + 3] - x, by = T[i + 4] - y, cx = T[i + 6] - x, cy = T[i + 7] - y, u = bx * cy - by * cx, v = cx * ay - cy * ax, w = ax * by - ay * bx; if ((u < 0 || v < 0 || w < 0) && (u > 0 || v > 0 || w > 0)) continue; const S = u + v + w; if (Math.abs(S) < 1e-9) continue; const z = (u * T[i + 2] + v * T[i + 5] + w * T[i + 8]) / S; if (Number.isNaN(r) || z * s > r * s) r = z; } return r; };
  const skrzynka = (x: number, y: number, z: number, a: number, b: number, c: number, L: Look, r = .01, rx = 0, ry = 0) => body.add(new RoundedBoxGeometry(a, b, c, 3, r).rotateX(rx).rotateY(ry).translate(x, y, z), L);
  const rura = (p: THREE.Vector3[], r: number, L: Look, n = 48, zam = false) => body.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p, zam, 'catmullrom', .2), n, r, 8, zam), L);
  // --- zamkniety grill: gladka oslona w chromowanej ramie
  { const nx = 40, ny = 22, Z: number[][] = []; for (let j = 0; j <= ny; j++) { const y = lerp(.474, .856, j / ny); Z.push(Array.from({ length: nx + 1 }, (_, i) => pow(front, lerp(-1, 1, i / nx) * gw(y), y, -1))); }
    for (let j = 0; j <= ny; j++) { let o = NaN; for (let i = 0; i <= nx; i++) { if (Number.isNaN(Z[j][i])) Z[j][i] = o; else o = Z[j][i]; } for (let i = nx; i >= 0; i--) { if (Number.isNaN(Z[j][i])) Z[j][i] = o; else o = Z[j][i]; } }
    for (let q = 0; q < 14; q++) { const K = Z.map(r => r.slice()); for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { let s = 0, n = 0; for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) { const v = K[j + a]?.[i + b]; if (v !== undefined && !Number.isNaN(v)) { s += v; n++; } } Z[j][i] = s / n; } }
    const zg = (x: number, y: number) => { const j = clamp((y - .474) / .382) * ny, i = clamp((x / gw(clamp(y, .474, .856)) + 1) / 2) * nx; return Z[Math.round(j)][Math.round(i)]; };
    const p: number[] = [], id: number[] = []; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const y = lerp(.474, .856, j / ny), x = lerp(-1, 1, i / nx) * gw(y); p.push(x, y, Z[j][i] - .004); if (i < nx && j < ny) { const a = j * (nx + 1) + i; id.push(a, a + nx + 1, a + 1, a + 1, a + nx + 1, a + nx + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(id); g.computeVertexNormals(); body.add(g, [.036, .026, .05, .55, 0]);
    const ob: THREE.Vector3[] = [], naroza: [number, number][] = [[-.4, .856], [.4, .856], [.495, .755], [.385, .474], [-.385, .474], [-.495, .755]]; naroza.forEach(([x, y], i) => { const [a, c] = naroza[(i + 1) % 6]; for (let t = 0; t < 1; t += .1) { const X = lerp(x, a, t), Y = lerp(y, c, t); ob.push(new V3(X, Y, zg(X, Y) - .008)); } }); rura(ob, .0085, CHR, 260, true);
    for (let i = 0; i < 4; i++) { const x = (i - 1.5) * .064, y = .752; body.add(new THREE.TorusGeometry(.0435, .0052, 10, 48).translate(x, y, zg(x, y) - .013 - (i % 2) * .002), CHR); }
    tablica(body, 0, .575, zg(0, .575) - .012, -1, skrzynka); }
  // --- lampy: matryca i dzienne z pionowych segmentow
  for (const s of [-1, 1]) { const zl = (x: number, y: number) => { const z = pow(front, s * x, y, -1); return Number.isNaN(z) ? -1.95 : z; };
    for (let i = 0; i < 11; i++) { const x = lerp(.53, .765, i / 10), y = lerp(.852, .872, i / 10); skrzynka(s * x, y, zl(x, y) + .014, .012, .02, .008, [.7, .7, .7, .8, 13], .002, 0, -s * .5); }
    rura([.5, .58, .66, .74, .8].map((x, i) => new V3(s * x, lerp(.822, .842, i / 4), zl(x, lerp(.822, .842, i / 4)) + .012)), .0052, [.7, .7, .7, .8, 13], 30); }
  // --- tyl: listwa swietlna przez cala szerokosc, znaczek i tablica w zderzaku
  { const zt = (x: number, y: number) => { let z = NaN; for (const d of [0, .015, -.015, .03]) { z = pow(tyl, x, y + d, 1); if (!Number.isNaN(z)) break; } return Number.isNaN(z) ? 2.1 : z; }, L = Array.from({ length: 27 }, (_, i) => { const x = lerp(-.64, .64, i / 26); return new V3(x, .985, zt(x, .985) + .004); }); for (let q = 0; q < 4; q++) for (let i = 1; i < 26; i++) L[i].z = (L[i - 1].z + L[i].z * 2 + L[i + 1].z) / 4;
    rura(L.map(v => v.clone().add(new V3(0, 0, -.006))), .02, LICZ, 90); rura(L.map(v => v.clone().add(new V3(0, 0, .008))), .0095, [.12, .004, .003, .8, 12], 90);
    // Q4: kolko z ogonkiem i czworka
    const zq = zt(-.5, .83) + .004; body.add(new THREE.TorusGeometry(.021, .0042, 8, 32).scale(1.15, 1, 1).translate(-.535, .845, zq), CHR); rura([new V3(-.53, .835, zq), new V3(-.508, .822, zq)], .004, CHR, 4); rura([new V3(-.458, .866, zq), new V3(-.487, .838, zq)], .004, CHR, 4); rura([new V3(-.489, .836, zq), new V3(-.447, .836, zq)], .004, CHR, 4); rura([new V3(-.458, .866, zq), new V3(-.458, .823, zq)], .004, CHR, 4);
    tablica(body, 0, .655, zt(0, .655) + .012, 1, skrzynka); }
  // --- wnetrze za przednimi szybami: deska, ekrany, kierownica, fotele
  const W: Look = [.05, .05, .055, .3, 6], S: Look = [.075, .07, .068, .2, 6]; skrzynka(0, .93, -.78, 1.4, .2, .5, W, .05); skrzynka(D, 1.055, -.58, .36, .07, .24, W, .02); skrzynka(D, 1.035, -.475, .25, .085, .01, [.1, .2, .4, 0, 14], .003); skrzynka(.06, 1.02, -.45, .26, .145, .012, [.1, .2, .4, 0, 14], .003, 0, -.2); body.add(new THREE.TorusGeometry(.18, .017, 10, 48).rotateX(-.42).translate(D, .93, -.24), W); skrzynka(0, .6, .1, .2, .3, 1.2, W, .04);
  for (const x of [D, .38]) { skrzynka(x, .62, .3, .5, .18, .5, S, .07); skrzynka(x, .93, .58, .46, .62, .14, S, .06, .2); skrzynka(x, 1.29, .67, .25, .17, .09, S, .04, .15); } skrzynka(0, .9, 1.35, 1.3, .6, .16, S, .06, .25); skrzynka(0, .45, .2, 1.45, .06, 2.4, W, .02);
  return { dy: .13, dz: .03 };
}
/** tablica rejestracyjna z niebieskim paskiem i prostymi znakami */
const tablica = (_b: Kosz, x: number, y: number, z: number, s: number, bx: (x: number, y: number, z: number, a: number, b: number, c: number, L: Look, r?: number) => unknown) => { bx(x, y, z, .535, .126, .01, [.012, .012, .013, .4, 0], .004); bx(x, y, z + s * .003, .518, .11, .009, [.62, .63, .64, .35, s > 0 ? 16 : 0], .003); bx(x - s * .238 * 1, y, z + s * .0045, .036, .106, .0085, [.01, .05, .32, .4, 0], .002);
  const SEG: Record<string, number[]> = { Z: [1, 0, 1, 1, 1, 0, 1], A: [1, 1, 1, 1, 1, 1, 0], M: [1, 1, 1, 0, 1, 1, 0], Q: [1, 1, 1, 0, 1, 1, 1], 4: [0, 1, 1, 1, 0, 1, 0], E: [1, 1, 0, 1, 1, 0, 1] };   // gora, lg, pg, srodek, ld, pd, dol
  [...'ZA Q4 E'].forEach((c, i) => { const q = SEG[c]; if (!q) return; const cx = (i - 2.75) * .058, w = .015, h = .017; q.forEach((on, n) => { if (!on) return; const [dx, dy, a, b] = [[0, 2 * h, 2 * w, .007], [-w, h, .008, 2 * h], [w, h, .008, 2 * h], [0, 0, 2 * w, .007], [-w, -h, .008, 2 * h], [w, -h, .008, 2 * h], [0, -2 * h, 2 * w, .007]][n]; bx(x + s * (cx + dx), y + dy, z + s * .0055, a, b, .008, [.015, .015, .017, .4, 0], .001); }); }); };
