// Pokoje: gracze lacza sie bezposrednio (WebRTC), serwer PeerJS sluzy tylko do odnalezienia sie po kodzie.
// Gospodarz trzyma liste graczy i przekazuje stany aut dalej. Dane od innych sa niezaufane: wszystko jest sprawdzane.
import type { DataConnection, Peer } from 'peerjs';
/** biblioteka wczytuje sie dopiero, gdy ktos siega po pokoje */
const lib = () => import('peerjs');
export const MAKS = 8, WERSJA = 3, POLA = 14; const ZN = 'ABCDEFGHJKMNPRSTUWXYZ23456789', ID = (k: string) => 'zamiec-pokoj-' + k;
/** stan auta: czas, x, y, z, yaw, pitch, roll, vx, vz, skret, kola, swiatla (bity 0-4) i numer auta (od bitu 5), punkty, s */
export type Stan = number[];
export interface Gracz { id: number; nick: string }
const los = () => Array.from(crypto.getRandomValues(new Uint8Array(5)), b => ZN[b % ZN.length]).join('');
export const czystyKod = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
const nickOk = (n: unknown) => (typeof n === 'string' ? n.replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g, '').trim().slice(0, 16) : '') || 'Gość';
const stanOk = (d: unknown): d is Stan => Array.isArray(d) && d.length === POLA && d.every(v => typeof v === 'number' && Number.isFinite(v) && Math.abs(v) < 1e7);
const liczba = (n: unknown): n is number => typeof n === 'number' && Number.isInteger(n) && n >= 0 && n < 2 ** 31;
export class Siec {
  kod = ''; ja = 0; gospodarz = false; gracze: Gracz[] = []; seed = 0; jedzie = false; status = ''; laczy = false;
  zmiana?: () => void; start?: (seed: number) => void; stan?: (id: number, d: Stan) => void; koniec?: (powod: string) => void;
  private peer?: Peer; private host?: DataConnection; private c = new Map<number, DataConnection>(); private zyje = new Map<number, number>(); private tik = 0; private nr = 0;
  get w() { return !!this.kod && !this.laczy; }
  private powiedz(s: string) { this.status = s; this.zmiana?.(); }
  private blad(p: Peer, t: string) { if (p !== this.peer) return; const m = t === 'peer-unavailable' ? 'Nie ma pokoju o takim kodzie. Sprawdź kod albo poproś o nowy.' : t === 'browser-incompatible' ? 'Ta przeglądarka nie obsługuje gry ze znajomymi.' : 'Nie udało się połączyć. Sprawdź internet i spróbuj jeszcze raz.'; const byl = this.w; this.sprzataj(); this.powiedz(m); if (byl) this.koniec?.(m); }
  przygotuj() { lib().catch(() => { }); }
  private zPeer(f: (P: typeof Peer) => void) { const nr = this.nr; lib().then(m => { if (nr === this.nr && this.laczy) f(m.Peer); }, () => { if (nr === this.nr) { this.sprzataj(); this.powiedz('Nie udało się połączyć. Sprawdź internet i spróbuj jeszcze raz.'); } }); }
  stworz(nick: string, proba = 0) { this.sprzataj(); this.laczy = true; this.powiedz('Tworzę pokój…'); this.zPeer(P => this.stworz2(P, nick, proba)); }
  private stworz2(P: typeof Peer, nick: string, proba: number) {
    const k = los(), p = this.peer = new P(ID(k)), nr = this.nr;
    p.on('open', () => { if (p !== this.peer || this.w) return; this.kod = k; this.gospodarz = true; this.ja = 0; this.laczy = false; this.gracze = [{ id: 0, nick: nickOk(nick) }]; this.tik = window.setInterval(() => this.puls(), 3000); this.powiedz(''); });
    p.on('connection', c => { if (p === this.peer) this.nowy(c); }); p.on('disconnected', () => { if (p === this.peer && !p.destroyed) setTimeout(() => { if (p === this.peer && !p.destroyed && p.disconnected) p.reconnect(); }, 2000); });
    p.on('error', e => { const t = (e as any).type as string; if (t === 'unavailable-id' && proba < 4 && p === this.peer) return this.stworz(nick, proba + 1); if (this.w && p === this.peer) return; this.blad(p, t); }); // zerwany serwer kodow nie przerywa trwajacej jazdy
    setTimeout(() => { if (nr === this.nr && this.laczy) this.blad(p, 'czas'); }, 15000);
  }
  private nowy(c: DataConnection) {
    let id = -1; const wyrzuc = (p: string) => { try { c.send({ t: 'nie', p }); } catch { } setTimeout(() => c.close(), 400); };
    c.on('data', q => { const m = q as any; if (!m || typeof m !== 'object') return;
      if (m.t === 'hej' && id < 0) { if (m.v !== WERSJA) return wyrzuc('Macie różne wersje gry. Odświeżcie stronę i spróbujcie jeszcze raz.'); if (this.gracze.length >= MAKS) return wyrzuc('Pokój jest pełny.'); id = 1; while (this.gracze.some(g => g.id === id)) id++; this.c.set(id, c); this.zyje.set(id, performance.now()); this.gracze.push({ id, nick: nickOk(m.n) }); c.send({ t: 'ok', id, seed: this.seed, j: this.jedzie, gr: this.gracze }); this.lista(); return; }
      if (id < 0 || !this.c.has(id)) return; this.zyje.set(id, performance.now()); if (m.t === 's' && stanOk(m.d)) { this.stan?.(id, m.d); for (const [k, o] of this.c) if (k !== id && o.open) o.send({ t: 's', i: id, d: m.d }); } });
    const pa = () => { if (id > 0 && this.c.get(id) === c) this.wypadl(id); }; c.on('close', pa); c.on('error', pa); c.on('iceStateChanged', s => { if (s === 'failed' || s === 'closed') pa(); });
  }
  private wypadl(id: number) { this.c.get(id)?.close(); this.c.delete(id); this.zyje.delete(id); this.gracze = this.gracze.filter(g => g.id !== id); this.lista(); }
  private lista() { for (const o of this.c.values()) if (o.open) o.send({ t: 'gr', gr: this.gracze }); this.zmiana?.(); }
  private puls() { if (this.gospodarz) { const t = performance.now(); for (const o of this.c.values()) if (o.open) o.send({ t: 'p' }); for (const [id, z] of this.zyje) if (t - z > 45000) this.wypadl(id); } else if (this.host?.open) this.host.send({ t: 'p' }); }
  dolacz(kod: string, nick: string) {
    this.sprzataj(); kod = czystyKod(kod); if (kod.length < 5) return this.powiedz('Kod ma 5 znaków.'); this.laczy = true; this.powiedz('Łączę z pokojem ' + kod + '…'); this.zPeer(P => this.dolacz2(P, kod, nick)); }
  private dolacz2(P: typeof Peer, kod: string, nick: string) {
    const p = this.peer = new P(), nr = this.nr; let slowo = '';
    p.on('open', () => { if (p !== this.peer || this.host) return; const c = this.host = p.connect(ID(kod), { serialization: 'json', reliable: true });
      c.on('open', () => c.send({ t: 'hej', v: WERSJA, n: nickOk(nick) }));
      c.on('data', q => { if (p !== this.peer) return; const m = q as any; if (!m || typeof m !== 'object') return; const gr = (l: unknown) => Array.isArray(l) ? l.slice(0, MAKS).filter(g => g && liczba(g.id) && g.id < MAKS).map(g => ({ id: g.id as number, nick: nickOk(g.nick) })) : [];
        if (m.t === 'ok' && !this.w && liczba(m.id) && m.id < MAKS && liczba(m.seed)) { this.kod = kod; this.ja = m.id; this.seed = m.seed; this.jedzie = !!m.j; this.gracze = gr(m.gr); this.laczy = false; this.tik = window.setInterval(() => this.puls(), 3000); this.powiedz(''); if (this.jedzie) this.start?.(this.seed); }
        else if (m.t === 'nie') { slowo = typeof m.p === 'string' ? m.p.slice(0, 120) : ''; this.sprzataj(); this.powiedz(slowo); }
        else if (m.t === 'gr' && this.w) { this.gracze = gr(m.gr); this.zmiana?.(); } else if (m.t === 'start' && this.w && liczba(m.seed)) { this.seed = m.seed; this.jedzie = true; this.zmiana?.(); this.start?.(this.seed); }
        else if (m.t === 's' && this.w && liczba(m.i) && m.i !== this.ja && this.gracze.some(g => g.id === m.i) && stanOk(m.d)) this.stan?.(m.i, m.d); });
      const pa = () => { if (p !== this.peer) return; const byl = this.w; this.sprzataj(); this.powiedz(byl ? 'Gospodarz zamknął pokój.' : 'Nie udało się połączyć z pokojem.'); if (byl) this.koniec?.(this.status); }; c.on('close', pa); c.on('iceStateChanged', s => { if (s === 'failed') pa(); }); });
    p.on('error', e => { if (this.w && (e as any).type !== 'peer-unavailable') return; this.blad(p, (e as any).type); }); setTimeout(() => { if (nr === this.nr && this.laczy) this.blad(p, 'czas'); }, 20000);
  }
  /** gospodarz rusza cala ekipe na nowa trase */
  jedz() { if (!this.gospodarz) return; this.seed = 1 + Math.floor(Math.random() * 1e6); this.jedzie = true; for (const o of this.c.values()) if (o.open) o.send({ t: 'start', seed: this.seed }); this.zmiana?.(); this.start?.(this.seed); }
  nadaj(d: Stan) { if (!this.w) return; if (this.gospodarz) { for (const o of this.c.values()) if (o.open && (o.dataChannel?.bufferedAmount || 0) < 65536) o.send({ t: 's', i: 0, d }); } else if (this.host?.open && (this.host.dataChannel?.bufferedAmount || 0) < 65536) this.host.send({ t: 's', d }); }
  private sprzataj() { this.nr++; clearInterval(this.tik); const p = this.peer; this.peer = undefined; this.host = undefined; this.c.clear(); this.zyje.clear(); this.kod = ''; this.gospodarz = this.jedzie = this.laczy = false; this.gracze = []; this.ja = 0; p?.destroy(); }
  wyjdz() { if (!this.peer && !this.laczy) return; this.sprzataj(); this.powiedz(''); }
}
