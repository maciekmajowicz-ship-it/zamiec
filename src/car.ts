// Fizyka auta: tylnonapedowe coupe 1290 kg, 4 kola, poslizgi wzdluzne i boczne, przenoszenie masy, silnik R6, skrzynia 5b.
import { ASFALT, type Auto } from './auto'; import { HALF, Road, type Loc } from './road';
import { clamp, damp, lerp, smooth } from './util';
export interface Input { gas: number; brake: number; steer: number; hand: number; digital: boolean }
export interface Assists { abs: boolean; tc: boolean; steer: boolean }
/** elektryk: dwa silniki, jedno przelozenie, ciezka podloga z bateria */
export interface Dane { M: number; IZ: number; A: number; B: number; TW: number; H: number; ev: boolean; /** mnoznik momentu silnika, przyczepnosci opon i tylnej osi, szybkosci kierownicy */ sila: number; mu: number; tyl: number; kier: number }
export const BMW: Dane = { M: 1290, IZ: 2050, A: 1.33, B: 1.37, TW: .74, H: .5, ev: false, sila: 1, mu: 1, tyl: 1, kier: 1 };
export const DANE: Record<Auto, Dane> = { bmw: BMW,
  e30: { M: 1200, IZ: 1780, A: 1.27, B: 1.29, TW: .71, H: .48, ev: false, sila: .8, mu: .97, tyl: .97, kier: 1.25 },
  e46: { M: 1350, IZ: 2150, A: 1.36, B: 1.38, TW: .8, H: .47, ev: false, sila: 1.1, mu: 1.08, tyl: .96, kier: 1.1 } };
const R = .315, G = 9.81, IW = 1.5, IE = .16, FD = 3.38;
export const GEARS = [-3.7, 0, 4.2, 2.49, 1.66, 1.24, 1.0], REDLINE = 6900;
/** BMW: moment silnika [Nm], poslizg kol dopuszczany przez DSC, sila i granica prostowania auta */
const MOC = 340, SLP = 2.6, PROST = 14000;
const torque = (n: number) => { const x = clamp(n / 7000); return MOC * (0.45 + 1.62 * x - 1.05 * x * x * (.7 + .5 * x)) * (n > REDLINE ? 0 : 1); };
/** sila obu silnikow e-tron na kolach [N]: staly moment, potem stala moc 250 kW */
const EV_F = 11200, EV_P = 250e3;
/** zawieszenie: BMW obnizone, sportowe – twarde sprezyny, mocne tlumienie, male przechyly */
const [ZH, TH, ZP, TP, ZR, TR, ZN, ZW] = [260, 23, 210, 21, 200, 20, .0042, .0058];
const NAR = 2.6, WYK = 1.5, TYL = 1.06, PRE = .18, ODP = 15;
/** drift BMW: KON kontra wspomagania, OBR tlumienie obrotu kierownica, LUZ kat od ktorego auto broni sie przed obrotem, ZAP sila tej obrony, WOL ile prostowania znika w poslizgu na gazie, TLU tlumienie obrotu w drifcie, KTR jak mocno kontra wyprowadza auto, GLB ile trzymany skret poglebia poslizg */
export const DR = { KON: .1, OBR: .33, LUZ: .85, ZAP: 5, WOL: 1, TLU: 1.2, KTR: .7, GLB: .6 };
const curve = (s: number) => ASFALT ? Math.sin(1.5 * Math.atan(s * 1.5)) : Math.sin(1.45 * Math.atan(s * 1.15));      // szczyt przy s~1.6, potem lagodny spadek
export interface Hit { kind: 'tree' | 'post' | 'lamp' | 'sign' | 'bush'; speed: number; o: Hitable; vx: number; vz: number }
export interface Hitable { x: number; z: number; r: number; kind: Hit['kind']; down?: boolean }
export class Car {
  x = 0; z = 0; yaw = 0; vx = 0; vz = 0; w = 0;                          // vx,vz w swiecie; yaw jak kierunek drogi
  y = 0; vy = 0; pitch = 0; vp = 0; roll = 0; vr = 0; ax = 0; ay = 0;    // nadwozie na zawieszeniu
  steer = 0; rpm = 850; gear = 1; auto = true; clutch = 0; shiftT = 0; throttle = 0; braking = 0; hand = 0;
  wheel = [0, 0, 0, 0]; slip = [0, 0, 0, 0]; load = [0, 0, 0, 0]; fall = 0; loc: Loc = { s: 0, d: 0, i: 0, f: 0 }; deep = 0; dist = 0; damage = 0; stuckT = 0; dig = 0; sens = .8; private revOk = false; private bump = 0; private sv = 0; private kl = 0; hold = false;
  assists: Assists = { abs: true, tc: true, steer: true }; onShift?: (g: number) => void; onHit?: (h: Hit) => void;
  /** ile gazu przepuszcza ESC w poslizgu */
  private esc = 1; quattro = true; moc = 0; tryb = 1; bateria = .82;
  constructor(public road: Road, public d: Dane = BMW) { this.place(6); }
  place(s: number) { const p = this.road.at(s); this.x = p.x + Math.cos(p.h) * 1.4; this.z = p.z + Math.sin(p.h) * 1.4; this.yaw = p.h; this.vx = this.vz = this.w = this.vy = this.vp = this.vr = 0; this.wheel.fill(0); this.loc = this.road.locate(this.x, this.z, s); this.y = this.gy0 = this.road.height(this.loc); this.pitch = this.roll = 0; this.gear = 2; this.rpm = 850; this.steer = 0; this.sv = 0; this.kl = 0; this.stuckT = 0; this.dig = 0; }
  get fwd() { return this.vx * Math.sin(this.yaw) - this.vz * Math.cos(this.yaw); }
  get lat() { return this.vx * Math.cos(this.yaw) + this.vz * Math.sin(this.yaw); }
  get kmh() { return Math.hypot(this.vx, this.vz) * 3.6; }
  shift(d: number) { const g = clamp(this.gear + d, 0, 6); if (g !== this.gear && this.shiftT <= 0) { this.gear = g; this.shiftT = .24; this.onShift?.(g); } }
  step(dt: number, inp: Input, solids: Hitable[]) {
    const { M, IZ, A, B, TW, H, ev, sila, mu, tyl, kier: SZ } = this.d, KI = IZ / 2050;
    const sn = Math.sin(this.yaw), cs = Math.cos(this.yaw); let u = this.fwd, v = this.lat; const sp = Math.hypot(u, v);
    // --- pedaly i biegi; w automacie S przy postoju = wsteczny
    let gas = inp.gas, brk = inp.brake;
    if (this.auto) {
      this.bump -= dt; if (this.bump > 0) this.revOk = true; else if (sp > .4) this.revOk = false; else if (brk < .05) this.revOk = true;
      if (this.gear >= 2 && brk > .1 && gas < .1 && this.revOk && sp < .5) { this.gear = 0; this.shiftT = .2; this.onShift?.(0); }
      else if (this.gear === 0 && gas > .1 && u > -.5) { this.gear = 2; this.shiftT = .2; this.onShift?.(2); }
      if (this.gear === 1) this.gear = 2;
      if (this.gear === 0) { const t = gas; gas = brk; brk = t; }
      else if (ev) this.gear = 2;
      else if (this.shiftT <= 0) {
        const n = Math.abs(u) / R * GEARS[this.gear] * FD * 9.549, up = lerp(3200, 6500, this.throttle), dn = lerp(1500, 3300, this.throttle);
        if (n > up && this.gear < 6 && this.rpm > up * .85) this.shift(1); else if (this.gear > 2 && Math.abs(u) / R * GEARS[this.gear - 1] * FD * 9.549 < Math.min(dn * 1.35, 5400) && n < dn) this.shift(-1);
      }
    }
    this.shiftT = Math.max(0, this.shiftT - dt);
    this.throttle = damp(this.throttle, gas, 14, dt); this.braking = damp(this.braking, brk, 18, dt); this.hand = inp.hand;
    // --- kierownica: na klawiaturze plynnie i z ograniczeniem przy predkosci, w poslizgu wieksza kontra
    const slipA = Math.atan2(v, Math.max(3, Math.abs(u))) * Math.sign(u || 1), max = (ev ? lerp(.56, .2, smooth(4, 32, sp)) : lerp(.76, PRE, smooth(5, 34, sp))) + (sp > 5 ? Math.min(.3, Math.abs(slipA) * .8) : 0);
    // BMW: kierownica zaczyna delikatnie i dopiero przytrzymana skreca mocno; puszczona wraca szybko
    let kier = inp.steer; if (!ev) { if (inp.digital) { const w = inp.steer, od = w !== 0 && w * this.kl >= 0 && Math.abs(w) >= Math.abs(this.kl); this.kl += clamp(w - this.kl, -dt * (od ? NAR * SZ : 4.5), dt * (od ? NAR * SZ : 4.5)); kier = Math.sign(this.kl) * Math.abs(this.kl) ** WYK; } else { this.kl = inp.steer; kier = Math.sign(inp.steer) * Math.abs(inp.steer) ** 1.25; } }
    let tgt = kier * max * lerp(.55, 1.15, clamp(this.sens / 1.6)); if (this.assists.steer && u > 5) tgt = clamp(tgt + clamp(slipA, -.6, .6) * (ev ? .62 : DR.KON) - this.w * (ev ? .035 : DR.OBR), ev ? -.62 : -.76, ev ? .62 : .76);
    const rate = inp.digital ? (Math.sign(inp.steer) !== Math.sign(this.steer) || !inp.steer ? 3.2 : lerp(2.3, 1.5, smooth(6, 28, sp))) * lerp(.6, 1.3, clamp(this.sens / 1.6)) : 16 * lerp(.5, 1.2, clamp(this.sens / 1.6)); { const k = 1 - .3 * smooth(6, 30, sp); this.sv = damp(this.sv, (tgt - this.steer) * rate * k, inp.digital ? ev ? 8 : ODP : 15, dt); this.steer += this.sv * dt; }   // ciezar kierownicy: miekki poczatek ruchu, opor rosnie z predkoscia
    // --- podloze
    this.loc = this.road.locate(this.x, this.z, this.loc.s); const a = Math.abs(this.loc.d); const trawa = ASFALT ? smooth(HALF + .3, HALF + 1.3, a) : 0; this.deep = ASFALT ? 0 : smooth(HALF + .2, HALF + 2.6, a);
    // --- silnik i sprzeglo
    const ratio = GEARS[this.gear] * FD, we = (this.wheel[2] + this.wheel[3]) / 2 * ratio * 9.549, conn = this.gear !== 1 && this.shiftT <= 0;
    const thr = this.shiftT > 0 || this.auto && sp < 3 && this.braking > .2 ? 0 : this.throttle * (ev ? 1 : this.esc), idle = this.auto && thr < .04 && sp < 2.2; let te = torque(this.rpm) * sila * thr - (1 - thr) * (14 + this.rpm * .0062);
    if (this.rpm < 850) te += (850 - this.rpm) * .25;
    let tw = 0;
    if (conn) { const dn = this.rpm - we, cap = idle ? 0 : 640 * Math.max(1, sila) * smooth(-200, 1500, Math.max(this.rpm - 700, we)) + 60, c = clamp(dn * 1.6, -cap, cap); this.rpm += (te - c) / IE * dt * 9.549; tw = c * ratio * .9; }
    else this.rpm += te / IE * dt * 9.549;
    this.rpm = clamp(this.rpm, 600, 7300);
    let ef = 0, er = 0; if (ev) { // moment od zera obrotow; odpuszczony gaz oddaje prad do baterii
      const vk = Math.max(Math.abs(this.wheel[2] + this.wheel[3]), this.quattro ? Math.abs(this.wheel[0] + this.wheel[1]) : 0) / 2 * R, vv = Math.abs(u), rev = this.gear === 0, k = [.62, .85, 1][this.tryb], top = rev ? 9 : 50, g = this.gear === 1 ? 0 : this.throttle ** 1.25 * k, F = Math.min(EV_F, EV_P / Math.max(3, vv, vk)) * g * this.esc * smooth(top, top - 3, Math.max(vv, vk)) * (rev ? -.45 : 1) * (this.braking > .2 && sp < 3 ? 0 : 1), reg = this.throttle < .03 && sp > .6 ? -Math.sign(u) * Math.min(1500, 260 * vv) * smooth(.5, 3, vv) : 0;
      const T = (F + reg) * R; this.moc = damp(this.moc, clamp((F * Math.sign(u || 1) * Math.max(vv, 2) / EV_P)) - (reg ? clamp(Math.abs(reg) * vv / 60e3) * .4 : 0), 8, dt); this.bateria = clamp(this.bateria - this.moc * dt * .00025, .05, 1);
      const sf = Math.max(0, (this.slip[0] + this.slip[1]) / 2 - .6), sr = Math.max(0, (this.slip[2] + this.slip[3]) / 2 - .6), p = this.quattro ? clamp(.42 + (sr - sf) * .22, .15, .75) : 0; ef = T * p / 2; er = T * (1 - p) / 2; this.rpm = 800 + clamp(vv / 50) * 6000; tw = 0; }
    // --- obciazenia kol
    const N0 = M * G / 2 / (A + B), dx = M * this.ax * H / (A + B) / 2, dyF = M * this.ay * H / (TW * 2) * .52, dyR = M * this.ay * H / (TW * 2) * .48, air = smooth(.12, .3, this.fall) ;
    const L = this.load; L[0] = N0 * B - dx + dyF; L[1] = N0 * B - dx - dyF; L[2] = N0 * A + dx + dyR; L[3] = N0 * A + dx - dyR;
    let Fx = 0, Fy = 0, Mz = 0; const px = [A, A, -B, -B], py = [-TW, TW, -TW, TW];
    // opony z kolcami: na ubitym sniegu ~.62, na swiezym luzniej
    const mu0 = ASFALT ? lerp(ev ? 1.02 : .92, .56, trawa) : lerp(.64, .5, this.deep) - .13 * this.dig; { const sr = Math.max(0, (Math.abs(this.wheel[2] + this.wheel[3]) / 2 * R - Math.abs(u)) - 2); this.dig = clamp(this.dig + (sr * this.deep * .045 - (.05 + sp * .09) * (1 - .6 * this.deep * (sr > 1 ? 1 : 0))) * dt); }
    // skrecone kola lekko plyna po sniegu
    const turn = 1 - (ev ? .15 : .03) * smooth(.04, .24, Math.abs(this.steer)) * smooth(4, 13, sp);
    for (let i = 0; i < 4; i++) {
      const N = Math.max(0, L[i]) * (1 - air), st = i < 2 ? this.steer : 0, c = Math.cos(st), s = Math.sin(st), wu = u - this.w * py[i], wv = v + this.w * px[i];
      const lu = wu * c + wv * s, lv = -wu * s + wv * c, ref = Math.max(2.2, Math.abs(lu)), om = this.wheel[i];
      const sx = (om * R - lu) / ref / .11, sy = -Math.atan2(lv, Math.max(1.6, Math.abs(lu))) / (i < 2 ? .175 : .16), S = Math.hypot(sx, sy) + 1e-6, F = mu0 * mu * turn * (ev ? 1 : i < 2 ? 1.2 : TYL * tyl) * N * curve(S), fx = F * sx / S, fy = F * sy / S * (sp < 1 ? smooth(0, .6, Math.abs(lv) + .15) : 1);
      this.slip[i] = Math.hypot(om * R - lu, lv);
      let drive = ev ? i > 1 ? er : ef : i > 1 ? tw / 2 : 0; if (this.assists.tc && (ev || i > 1) && Math.abs(drive) > 0 && sx * Math.sign(drive) > (ev ? 1.5 : SLP)) drive *= .25 + .75 * (ev ? smooth(3.6, 1.5, Math.abs(sx)) : smooth(SLP * 2.2, SLP, Math.abs(sx)));
      if (i > 1 || ev && this.quattro) drive += clamp((this.wheel[i > 1 ? 5 - i : 1 - i] - om) * 60, -400, 400);                                            // szpera
      let bt = this.braking * (i < 2 ? 1500 : 820) * M / 1290; if (this.assists.abs && sx < -1.4 && sp > 3) bt *= .15; if (i > 1) bt += this.hand * 2300;
      let no = om + (drive - fx * R) / (IW + (i > 1 && conn && !ev ? IE * ratio * ratio * .1 : 0)) * dt; const db = bt / IW * dt; no = Math.abs(no) <= db ? 0 : no - Math.sign(no) * db;
      this.wheel[i] = clamp(no, -90, 260);
      const X = fx * c - fy * s, Y = fx * s + fy * c; Fx += X; Fy += Y; Mz += px[i] * Y - py[i] * X;
    }
    if (ev && this.assists.tc && sp > 3 && u > 0) { const lim = (ASFALT ? 8.6 : 4.4) / Math.max(5, sp), want = clamp(u * Math.tan(this.steer) / (A + B), -lim, lim), er2 = want - this.w, be = Math.atan2(v, u), nad = Math.abs(be) > .07 ? be * 1.6 : 0; if (Math.abs(er2) > .06 || nad) Mz += clamp((er2 + nad) * 16000, -9500, 9500); this.esc = damp(this.esc, 1 - .85 * smooth(.08, .26, Math.max(Math.abs(be), Math.abs(er2) * .4)), 10, dt); } else if (ev) this.esc = damp(this.esc, 1, 6, dt);
    if (!ev) { // wspomaganie BMW: na wprost pilnuje toru, a w poslizgu na gazie puszcza auto bokiem i broni tylko przed obrotem
      let e = 1; if (this.assists.tc && sp > 3 && u > 0 && this.hand < .1) {
        const lim = (ASFALT ? 9.4 : 5.6) / Math.max(5, sp), er = clamp(u * Math.tan(this.steer) / (A + B), -lim, lim) - this.w, be = Math.atan2(v, u), ab = Math.abs(be), p = smooth(3, 7, sp), bok = smooth(.05, .14, ab) * smooth(.1, .5, this.throttle), za = Math.max(0, ab - DR.LUZ);
        const kon = Math.max(0, kier * Math.sign(be)) * smooth(.04, .3, ab), glb = Math.max(0, -kier * Math.sign(be)) * bok * smooth(DR.LUZ + .1, DR.LUZ - .2, ab), nad = Math.sign(be) * (za * DR.ZAP + kon * DR.KTR - glb * DR.GLB), obrot = -this.w * (be * this.w < 0 ? 1 : .4) * (DR.TLU * bok + 1.2 * smooth(DR.LUZ - .25, DR.LUZ + .1, ab));
        Mz += clamp((er * smooth(.05, .16, Math.abs(er)) * (1 - DR.WOL * bok) + nad + obrot) * 9000, -PROST, PROST) * p * KI; e = 1 - .6 * p * smooth(DR.LUZ, DR.LUZ + .4, ab);
      }
      this.esc = damp(this.esc, e, e < this.esc ? 8 : 4, dt); }
    // --- opory: powietrze, toczenie, orka w glebokim sniegu
    const plow = this.deep * (750 + 135 * sp + 1500 * this.dig), rr = 170 + .42 * sp * sp + trawa * (420 + 55 * sp); if (sp > .05) { const k = Math.min((rr + plow) / sp, M / dt * .5); Fx -= u * k; Fy -= v * k * 1.3; Mz -= this.w * this.deep * 2600; }
    const e = 1.2, S = this.road.at(this.loc.s + e), S0 = this.road.at(Math.max(0, this.loc.s - e)), grade = (S.y - S0.y) / (2 * e), al = Math.cos(S.h - this.yaw); Fx -= M * G * grade * al;
    // stok i banda spychaja na boki
    const dn = (this.road.profile(this.loc.s, this.loc.d + .5) - this.road.profile(this.loc.s, this.loc.d - .5)); const fs = -M * G * clamp(dn, -.35, .35) * .8, q = this.yaw - S.h; Fx += fs * -Math.sin(-q); Fy += fs * Math.cos(q);
    const ax = Fx / M, ay = Fy / M; this.ax = damp(this.ax, ax, 12, dt); this.ay = damp(this.ay, ay, 12, dt);
    this.vx += (ax * sn + ay * cs) * dt; this.vz += (-ax * cs + ay * sn) * dt; this.w += Mz / IZ * dt; this.w *= 1 - .12 * dt;
    this.hold = sp < .55 && (this.throttle < .04 || this.braking > .15 && this.auto) && Math.abs(grade) < .5; if (this.hold) { const k = sp < .12 ? 0 : Math.exp(-14 * dt); this.vx *= k; this.vz *= k; this.w *= k; if (!k) this.wheel.fill(0); }
    this.x += this.vx * dt; this.z += this.vz * dt; this.yaw += this.w * dt; this.dist += sp * dt;
    // --- zawieszenie: 4 punkty podparcia
    const hs = [0, 0, 0, 0]; for (let i = 0; i < 4; i++) { const X = this.x + sn * px[i] + cs * py[i], Z = this.z - cs * px[i] + sn * py[i], l = this.road.locate(X, Z, this.loc.s, 5); hs[i] = this.road.height(l) - (ASFALT ? 0 : .2 + .1 * this.dig) * smooth(HALF + .3, HALF + 2.2, Math.abs(l.d)); }
    const gy = (hs[0] + hs[1] + hs[2] + hs[3]) / 4, gp = (hs[0] + hs[1] - hs[2] - hs[3]) / 2 / (A + B), gr = (hs[0] + hs[2] - hs[1] - hs[3]) / 2 / (2 * TW), ex = gy - this.y;
    this.fall = Math.max(0, -ex); this.vy += (ex > -.16 ? clamp(ex * ZH - this.vy * TH + (gy - this.gy0) / dt * TH * .6, -G, 60) : -G) * dt; this.y += this.vy * dt; if (this.y < gy - .14) { this.y = gy - .14; this.vy = Math.max(this.vy, 0); } this.gy0 = gy;
    this.vp += ((gp + this.ax * ZN - this.pitch) * ZP - this.vp * TP) * dt; this.pitch += this.vp * dt; this.vr += ((gr - this.ay * ZW - this.roll) * ZR - this.vr * TR) * dt; this.roll += this.vr * dt;
    // --- zderzenia: auto jako dwa kola
    for (const o of solids) {
      if (o.down) continue; const ox = o.x - this.x, oz = o.z - this.z; if (ox * ox + oz * oz > 16) continue;
      // slupki, znaki i krzaki: caly prostokat auta razem z rogami, nie tylko trzy kola; slupek lamie sie przy kazdej predkosci
      if (o.kind === 'post' || o.kind === 'sign' || o.kind === 'bush') { const pr = ox * sn - oz * cs, bo = ox * cs + oz * sn; if (Math.abs(pr) > 2.2 + o.r || Math.abs(bo) > .88 + o.r) continue; const px = this.vx - this.w * oz, pz = this.vz + this.w * ox, sp = Math.hypot(px, pz); if (sp < (o.kind === 'post' ? .15 : 1.8)) { if (o.kind === 'post') continue; } else { o.down = true; const J = sp * (o.kind === 'post' ? .008 : .04), n = sp || 1; this.vx -= px / n * J; this.vz -= pz / n * J; this.w += clamp(bo * pr > 0 ? -1 : 1, -1, 1) * Math.abs(bo) * J * .1; this.onHit?.({ kind: o.kind, speed: sp, o, vx: px, vz: pz }); continue; } }
      for (const f of [1.35, 0, -1.35]) {
        const cx = this.x + sn * f, cz = this.z - cs * f, nx = cx - o.x, nz = cz - o.z, d = Math.hypot(nx, nz) || 1e-3, pen = .84 + o.r - d; if (pen <= 0) continue;
        const ux = nx / d, uz = nz / d, rx = cx - this.x, rz = cz - this.z, vn = (this.vx - this.w * rz) * ux + (this.vz + this.w * rx) * uz;
        const soft = { tree: 99, lamp: 6.5, sign: 2, bush: 1.8, post: .8 }[o.kind]; if (-vn > soft) { o.down = true; const e: Hit = { kind: o.kind, speed: -vn, o, vx: this.vx, vz: this.vz }, L = { tree: 0, lamp: .34, sign: .035, bush: .05, post: .008 }[o.kind], J = -vn * L; this.vx += ux * J; this.vz += uz * J; this.w += ((cx - this.x) * uz - (cz - this.z) * ux) * J * .22; if (o.kind === 'lamp') { this.damage = Math.min(1, this.damage + .05 + Math.max(0, -vn - 6) * .012); this.vp += clamp(-vn, 0, 12) * .04 * f; } this.onHit?.(e); break; }
        this.x += ux * pen; this.z += uz * pen; if (vn < 0) { const rn = rx * uz - rz * ux, j = -(1.18) * vn / (1 / M + rn * rn / IZ); this.vx += ux * j / M; this.vz += uz * j / M; this.w += rn * j / IZ * .8; this.vp += clamp(-vn, 0, 12) * .06 * f; this.damage = Math.min(1, this.damage + Math.max(0, -vn - 2) ** 1.6 / 160); if (vn < -.8) this.bump = 7; this.onHit?.({ kind: 'tree', speed: -vn, o, vx: this.vx, vz: this.vz }); }
      }
    }
    this.stuckT = this.throttle > .5 && sp < .8 ? this.stuckT + dt : 0;
  }
  private gy0 = 0;
}
