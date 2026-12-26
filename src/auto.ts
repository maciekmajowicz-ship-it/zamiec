// Wybrane auto. Zmiana w menu zapisuje wybor i wczytuje gre od nowa, bo kabina i nadwozie buduja sie raz na starcie.
export type Auto = 'bmw' | 'audi';
const wybor = (): Auto => { try { const u = new URLSearchParams(location.search).get('auto'); if (u) return u === 'audi' ? 'audi' : 'bmw'; return JSON.parse(localStorage.getItem('zamiec') || '{}').auto === 1 ? 'audi' : 'bmw'; } catch { return 'bmw'; } };
export const AUTO: Auto = typeof location === 'undefined' ? 'bmw' : wybor(), AUDI = AUTO === 'audi';
/** o ile wyzej nad droga siedzi kabina SUV-a */
export const WYZEJ = AUDI ? .14 : 0;
/** osie i kola nadwozia (z przodu ujemne), promien opony, lampy wzgledem kabiny */
export const NADW = AUDI ? { osie: [-1.382, 1.382], koloX: .795, rt: .368, lampY: .84 - .14, lampZ: -2.12, tylY: 1.0 - .14, tylZ: 2.3 } : { osie: [-1.52, 1.31], koloX: .765, rt: .318, lampY: .613, lampZ: -2.2, tylY: .78, tylZ: 2.32 };
export const AMB: [string, string][] = [['Lodowy', '#7fb8ff'], ['Fiolet', '#8a4dff'], ['Czerwień', '#ff2a1c'], ['Bursztyn', '#ff8a2a'], ['Zieleń', '#2fe08a'], ['Biel', '#ffe9cf']];
