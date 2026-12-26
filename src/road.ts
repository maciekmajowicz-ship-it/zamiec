// Niekonczaca sie droga: os drogi co 2 m, liczona z ziarna. s = metry wzdluz drogi, d = metry w prawo od osi.
import { ASFALT } from './auto'; import { clamp, lerp, noise2, rng, smooth } from './util';
export const STEP = 2, HALF = 3.6;            // polowa szerokosci odsniezonego pasa
export interface Pt { x: number; y: number; z: number; h: number; k: number }
export interface Turn { s0: number; s1: number; k: number; dir: number; speed: number }
export interface Loc { s: number; d: number; i: number; f: number }
export class Road {
  pts: Pt[] = []; turns: Turn[] = []; private r; private plan: { len: number; k: number }[] = []; private left = 0; private cur = 0; private tgt = 0; private hp = 0;
  constructor(public seed: number) { this.r = rng(seed); this.pts.push({ x: 0, y: 0, z: 0, h: 0, k: 0 }); this.left = 60; this.ensure(600); }
  get length() { return (this.pts.length - 1) * STEP; }
  ensure(s: number) { while (this.length < s) this.grow(); }
  private next() {
    const r = this.r, h = this.pts[this.pts.length - 1].h, far = this.length;
    if (this.tgt !== 0) { this.tgt = 0; this.left = 25 + r() * r() * 170; if (r() < .22) this.left = 6; return; }
    // im dalej, tym ciasniej; kierunek ogolny trzyma sie w granicach, dlatego droga nigdy sie nie przecina
    const hard = clamp(far / 6000), R = lerp(lerp(190, 120, hard), lerp(58, 34, hard), Math.pow(r(), .8)), dir = Math.abs(h) > .75 ? -Math.sign(h) : r() < .5 ? -1 : 1;
    const ang = lerp(.35, 1.35, r()); this.tgt = dir / R; this.left = clamp(ang * R, 26, 130);
    const room = 1.45 - dir * h; if (this.left / R > room) this.left = Math.max(20, room * R);
    this.turns.push({ s0: far + 6, s1: far + this.left + 10, k: this.tgt, dir, speed: Math.round(Math.sqrt((ASFALT ? .85 : .42) * 9.81 * R) * 3.6 / 5) * 5 });
  }
  private grow() {
    this.left -= STEP; if (this.left <= 0) this.next();
    this.cur += clamp(this.tgt - this.cur, -.0022, .0022);
    const p = this.pts[this.pts.length - 1], h = p.h + this.cur * STEP, s = this.length + STEP, m = (p.h + h) / 2;
    const y = (noise2(s / 210, this.seed % 991) * 9 + noise2(s / 70, 7.3) * 1.5) * smooth(20, 160, s);
    // kierunek: h=0 patrzy w -Z, dodatnie h skreca w prawo (+X)
    this.pts.push({ x: p.x + Math.sin(m) * STEP, y, z: p.z - Math.cos(m) * STEP, h, k: this.cur });
  }
  at(s: number): Pt { this.ensure(s + 4); const q = clamp(s / STEP, 0, this.pts.length - 1.001), i = q | 0, f = q - i, a = this.pts[i], b = this.pts[i + 1]; return { x: lerp(a.x, b.x, f), y: lerp(a.y, b.y, f), z: lerp(a.z, b.z, f), h: lerp(a.h, b.h, f), k: lerp(a.k, b.k, f) }; }
  /** Rzut punktu na os; hint = poprzednie s */
  locate(x: number, z: number, hint: number, span = 14): Loc {
    let bi = 0, bd = 1e18; const c = Math.round(hint / STEP), n = Math.min(this.pts.length - 2, c + span);
    for (let i = Math.max(0, c - span); i <= n; i++) { const p = this.pts[i], d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < bd) { bd = d; bi = i; } }
    const p = this.pts[bi], sx = Math.sin(p.h), cz = Math.cos(p.h), dx = x - p.x, dz = z - p.z, d = dx * cz + dz * sx, t = (dx * sx - dz * cz) / Math.max(.25, 1 - p.k * d);
    const s = Math.max(0, bi * STEP + t); return { s, d, i: bi, f: t / STEP };
  }
  /** Wysokosc sniegu wzgledem osi drogi */
  profile(s: number, d: number) {
    if (ASFALT) { const a = Math.abs(d), side = d < 0 ? 0 : 50, off = smooth(HALF + 1.2, HALF + 6, a); // szosa z lekkim spadkiem, pobocze, plytki row, laka
      return -.014 * Math.min(a, HALF) + .003 * noise2(s / 6, d / 3) - smooth(HALF + .15, HALF + .5, a) * .035 - .26 * smooth(HALF + 1, HALF + 2.7, a) * (1 - .8 * smooth(HALF + 3, HALF + 6, a)) + off * (.1 * noise2(s / 7, d / 6) + .03 * noise2(s / 2.3, d / 2.1)) + smooth(8, 60, a) * (3.4 * noise2(s / 70, side + 9) + 2); }
    const a = Math.abs(d), side = d < 0 ? 0 : 50, edge = HALF + noise2(s / 9, side) * .35;
    let h = 0;
    for (const w of [-1.75, .15 - .15, 1.75]) { const q = (d - w - noise2(s / 26, w * 9) * .3) / .42; h -= .022 * Math.exp(-q * q); }     // koleiny
    h += .005 * noise2(s * .8, d * 1.7) + .018 * noise2(s / 9, d / 3);
    const bank = smooth(edge - .5, edge + .9, a) * (.36 + .13 * noise2(s / 8, side + 3)) * (1 - .55 * smooth(edge + 1.1, edge + 3.4, a));    // banda z pluga
    const off = smooth(edge + 1, edge + 7, a);
    return h + bank + off * (.25 * noise2(s / 7, d / 6) + .12 * noise2(s / 2.3, d / 2.1)) + smooth(7, 45, a) * (3.2 * noise2(s / 60, side + 9) + 2.4);
  }
  height(l: Loc) { return this.at(l.s).y + this.profile(l.s, l.d); }
  nextTurn(s: number) { for (let i = this.turns.length - 1, best: Turn | null = null; ; i--) { const t = this.turns[i]; if (!t || t.s1 < s) return best; best = t; } }
}
