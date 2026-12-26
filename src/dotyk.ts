// Sterowanie na telefonie: lewy kciuk skreca (plynnie), prawy ma gaz, hamulec i reczny. Kazdy palec sledzony osobno.
import './dotyk.css';
const IK = { reczny: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><path d="M12 8v5M12 16h.01M3.500 6a10 10 0 0 0 0 12M20.500 6a10 10 0 0 1 0 12"/></svg>', kam: '<svg viewBox="0 0 24 24"><path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.500"/></svg>', droga: '<svg viewBox="0 0 24 24"><path d="M5 12a7 7 0 1 1 2 5M5 20v-4h4"/></svg>', ekipa: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c.5-4 3-6 6.500-6s6 2 6.500 6M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500c2 .8 3.200 2.600 3.500 5.500"/></svg>' };
export class Dotyk {
  steer = 0; gas = 0; brake = 0; hand = 0; el = document.createElement('div'); private x0 = 0;
  constructor(klawisz: (k: string) => void) {
    document.body.classList.add('tel'); this.el.id = 'dot'; this.el.innerHTML = `<div class="kier" aria-label="Skręt"><i></i><u></u></div><button class="rk" aria-label="Hamulec ręczny">${IK.reczny}</button><button class="ham" aria-label="Hamulec i wsteczny">HAMULEC</button><button class="gaz" aria-label="Gaz">GAZ</button><div class="mal"><button data-k="KeyC" aria-label="Widok z zewnątrz">${IK.kam}</button><button data-k="KeyR" aria-label="Wróć na drogę">${IK.droga}</button><button data-k="KeyT" class="zek" aria-label="Do znajomego">${IK.ekipa}</button></div>`; document.body.appendChild(this.el);
    const o = document.createElement('div'); o.id = 'obr'; o.innerHTML = '<svg viewBox="0 0 24 24"><rect x="8" y="2" width="8" height="14" rx="1.500"/><path d="M4 14c0 4 3 7 8 7m0 0-2.500-2M12 21l-2.500 1.500"/></svg><p>Obróć telefon poziomo</p>'; document.body.appendChild(o);
    const k = this.q('.kier'), g = this.q('.kier i'), pol = () => k.clientWidth * .4; const ust = (x: number) => { this.steer = Math.max(-1, Math.min(1, (x - this.x0) / pol())); g.style.transform = `translate(-50%,-50%) translateX(${(this.steer * pol()).toFixed(1)}px)`; };
    this.palec(k, e => { this.x0 = k.getBoundingClientRect().left + k.clientWidth / 2; ust(e.clientX); }, e => ust(e.clientX), () => { this.steer = 0; g.style.transform = 'translate(-50%,-50%)'; });
    for (const [s, p] of [['.gaz', 'gas'], ['.ham', 'brake'], ['.rk', 'hand']] as [string, 'gas' | 'brake' | 'hand'][]) this.palec(this.q(s), () => { this[p] = 1; }, () => { }, () => { this[p] = 0; });
    this.el.querySelectorAll<HTMLElement>('[data-k]').forEach(b => b.addEventListener('click', () => klawisz(b.dataset.k!)));
    for (const z of ['contextmenu', 'gesturestart', 'dblclick']) document.addEventListener(z, e => e.preventDefault());
  }
  private q(s: string) { return this.el.querySelector(s) as HTMLElement; }
  private palec(b: HTMLElement, na: (e: PointerEvent) => void, ruch: (e: PointerEvent) => void, z: () => void) { let id = -1; b.addEventListener('pointerdown', e => { if (id !== -1) return; id = e.pointerId; try { b.setPointerCapture(id); } catch { } b.classList.add('on'); na(e); e.preventDefault(); }); b.addEventListener('pointermove', e => { if (e.pointerId === id) ruch(e); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) b.addEventListener(n, e => { if (e.pointerId !== id) return; id = -1; b.classList.remove('on'); z(); }); this.zeruj.push(() => { id = -1; b.classList.remove('on'); z(); }); }
  private zeruj: (() => void)[] = [];
  pokaz(w: boolean, pokoj: boolean) { const k = (w ? 'w' : '') + (pokoj ? ' p' : ''); if (this.el.className === k) return; this.el.className = k; if (!w) for (const f of this.zeruj) f(); }
}
