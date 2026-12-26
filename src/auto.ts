// Wybrane auto. Zmiana w menu zapisuje wybor i wczytuje gre od nowa, bo kabina i nadwozie buduja sie raz na starcie.
export type Auto = 'bmw' | 'audi';
/** Audi i mapa Asfalt sa w grze, ale na razie zamkniete. Zeby je otworzyc dla wszystkich: zmien na false. */
const ZAMKNIETE = true;
export const KLODKA = ZAMKNIETE && !(() => { try { return localStorage.getItem('zamiec.klucz') === '1'; } catch { return false; } })();
const wybor = (): Auto => { try { if (KLODKA) return 'bmw'; const u = new URLSearchParams(location.search).get('auto'); if (u) return u === 'audi' ? 'audi' : 'bmw'; return JSON.parse(localStorage.getItem('zamiec') || '{}').auto === 1 ? 'audi' : 'bmw'; } catch { return 'bmw'; } };
export const AUTO: Auto = typeof location === 'undefined' ? 'bmw' : wybor(), AUDI = AUTO === 'audi';
/** o ile wyzej nad droga siedzi kabina SUV-a */
export const WYZEJ = AUDI ? .14 : -.04;
/** osie i kola nadwozia (z przodu ujemne), promien opony, lampy wzgledem kabiny */
export const NADW = AUDI ? { osie: [-1.382, 1.382], koloX: .795, rt: .368, lampY: .84 - .14, lampZ: -2.12, tylY: 1.0 - .14, tylZ: 2.3 } : { osie: [-1.52, 1.31], koloX: .765, rt: .318, lampY: .613, lampZ: -2.2, tylY: .78, tylZ: 2.32 };
export const AMB: [string, string][] = [['Lodowy', '#7fb8ff'], ['Fiolet', '#8a4dff'], ['Czerwień', '#ff2a1c'], ['Bursztyn', '#ff8a2a'], ['Zieleń', '#2fe08a'], ['Biel', '#ffe9cf']];
/** Wybrana mapa: zima (snieg, noc) albo sucha asfaltowa szosa w dzien; tak samo jak auto wczytuje sie raz na starcie */
const mapa = () => { try { if (typeof location === 'undefined') return (globalThis as any).MAPA === 1; if (KLODKA) return false; const u = new URLSearchParams(location.search).get('mapa'); if (u) return u === 'asfalt'; return JSON.parse(localStorage.getItem('zamiec') || '{}').mapa === 1; } catch { return false; } };
export const ASFALT = mapa(), TEMP = ASFALT ? '+18' : '−27';

/** telefon albo tablet: sterowanie dotykiem i lzejsza grafika; ?tel=1 / ?tel=0 wymusza */
export const TEL = (() => { try { const u = new URLSearchParams(location.search).get('tel'); if (u) return u === '1'; return navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches; } catch { return false; } })();
