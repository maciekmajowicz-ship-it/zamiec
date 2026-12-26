// Wybrane auto. Zmiana w menu zapisuje wybor i wczytuje gre od nowa, bo kabina i nadwozie buduja sie raz na starcie.
export type Auto = 'bmw' | 'e30' | 'e46';
/** kolejnosc = numer w ustawieniach i w danych z pokoju; nie zmieniac, tylko dopisywac na koncu */
export const LISTA: Auto[] = ['bmw', 'e30', 'e46'];
/** Mapa Asfalt jest w grze, ale na razie zamknieta. Zeby ja otworzyc dla wszystkich: zmien na false. */
const ZAMKNIETE = true;
export const KLODKA = ZAMKNIETE && !(() => { try { return localStorage.getItem('zamiec.klucz') === '1'; } catch { return false; } })();
const wolne = (a: unknown): Auto => LISTA.includes(a as Auto) ? a as Auto : 'bmw';
const wybor = (): Auto => { try { return wolne(new URLSearchParams(location.search).get('auto') || LISTA[JSON.parse(localStorage.getItem('zamiec') || '{}').auto | 0]); } catch { return 'bmw'; } };
export const AUTO: Auto = typeof location === 'undefined' ? wolne((globalThis as any).AUTO) : wybor(), NR = LISTA.indexOf(AUTO);
/** o ile kabina siedzi wyzej nad droga (ujemne: nizej) */
export const WYZEJ = -.04;
/** osie i kola nadwozia (z przodu ujemne), promien opony, lampy wzgledem kabiny; blask: [x, y, z, promien] po jednej stronie, przod i tyl */
export interface Nadw { osie: [number, number]; koloX: number; rt: number; lampY: number; lampZ: number; tylY: number; tylZ: number; blaskP: number[][]; blaskT: number[][] }
/** wnetrze kabiny: kolory i material siedzen oraz listew */
export interface Wnetrze { deska: number; skora: number; siedzenia: 'skora' | 'material' | 'alcantara'; srodek: number; nitka: number; listwa: 'czarna' | 'karbon' | 'alu' | 'drewno'; pasy: number }
export interface Opis { nazwa: string; rok: string; km: number; kg: number; opis: string; lakier: number; nadw: Nadw; wn: Wnetrze }
export const AUTA: Record<Auto, Opis> = {
  bmw: { nazwa: 'BMW M5 E39', rok: '2002', km: 400, kg: 1290, opis: 'Równe i spokojne, najłatwiej idzie bokiem', lakier: 0x0c1526, nadw: { osie: [-1.52, 1.31], koloX: .765, rt: .318, lampY: .613, lampZ: -2.2, tylY: .78, tylZ: 2.32, blaskP: [[.595, .614, -2.18, .55], [.4445, .612, -2.18, .4]], blaskT: [[.6, .775, 2.28, .5]] }, wn: { deska: 0x2b2723, skora: 0x1d1b1a, siedzenia: 'skora', srodek: 0x1d1b1a, nitka: 0x4a443d, listwa: 'czarna', pasy: 0x141416 } },
  e30: { nazwa: 'BMW M3 E30', rok: '1991', km: 215, kg: 1200, opis: 'Lekkie i zwinne, mniej mocy', lakier: 0x8a0a0c, nadw: { osie: [-1.43, 1.157], koloX: .719, rt: .304, lampY: .6, lampZ: -2.05, tylY: .645, tylZ: 2.14, blaskP: [[.591, .6, -2.03, .45], [.41, .6, -2.03, .35]], blaskT: [[.55, .645, 2.12, .45]] }, wn: { deska: 0x24221f, skora: 0x1a1918, siedzenia: 'material', srodek: 0x2a2b30, nitka: 0x8a8a90, listwa: 'czarna', pasy: 0x141416 } },
  e46: { nazwa: 'BMW M3 GTR E46', rok: '2005', km: 420, kg: 1350, opis: 'Szerokie nadkola i ostra reakcja na gaz', lakier: 0x07080a, nadw: { osie: [-1.486, 1.308], koloX: .819, rt: .32, lampY: .57, lampZ: -2.1, tylY: .78, tylZ: 2.2, blaskP: [[.63, .576, -2.06, .45], [.48, .576, -2.08, .4]], blaskT: [[.643, .777, 2.2, .5]] }, wn: { deska: 0x1c1c1e, skora: 0x151517, siedzenia: 'alcantara', srodek: 0x2b2c30, nitka: 0x9aa0a8, listwa: 'alu', pasy: 0x141416 } }
};
export const NADW = AUTA[AUTO].nadw, WN = AUTA[AUTO].wn;
/** Wybrana mapa: zima (snieg, noc) albo sucha asfaltowa szosa w dzien; tak samo jak auto wczytuje sie raz na starcie */
const mapa = () => { try { if (typeof location === 'undefined') return (globalThis as any).MAPA === 1; if (KLODKA) return false; const u = new URLSearchParams(location.search).get('mapa'); if (u) return u === 'asfalt'; return JSON.parse(localStorage.getItem('zamiec') || '{}').mapa === 1; } catch { return false; } };
export const ASFALT = mapa(), TEMP = ASFALT ? '+18' : '−27';

/** telefon albo tablet: sterowanie dotykiem i lzejsza grafika; ?tel=1 / ?tel=0 wymusza */
export const TEL = (() => { try { const u = new URLSearchParams(location.search).get('tel'); if (u) return u === '1'; return navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches; } catch { return false; } })();
