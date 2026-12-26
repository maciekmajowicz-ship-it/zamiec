// Kokpity z pobranych modeli (E30, E46): miary przedniej szyby i wczytywanie paczki z tools/wnetrza.mjs.
import { AUTO } from './auto';
/** Miary szyby w ukladzie kabiny: y0/z0 dol, dy/dz do gory, w0/w1 pol szerokosci, k0/k1 cofniecie brzegow, bul wybrzuszenie; mx kierowca w bok, sy/sz przesuniecie modelu (kierownica modelu trafia w rece) */
export interface Miary { y0: number; dy: number; z0: number; dz: number; w0: number; w1: number; k0: number; k1: number; bul: number; mx: number; sy: number; sz: number; oko: number[] }
const M: Record<string, Miary> = {
  bmw: { y0: .955, dy: .4, z0: -.95, dz: .83, w0: .735, w1: .6, k0: .156, k1: .104, bul: .02, mx: 0, sy: 0, sz: 0, oko: [0, 0] },
  e30: { y0: .925, dy: .43, z0: -.651, dz: .62, w0: .715, w1: .575, k0: .112, k1: .05, bul: 0, mx: .055, sy: .051, sz: .326, oko: [-.02, -.02] },
  e46: { y0: .96, dy: .425, z0: -.805, dz: .84, w0: .81, w1: .675, k0: .19, k1: .1, bul: 0, mx: -.0645, sy: .08, sz: .273, oko: [0, 0] },
};
export const GEO = M[AUTO], MODEL = AUTO !== 'bmw';
export interface Czesc { r: string; gr: 'stale' | 'kier' | 'dzwig'; T: number; sw: number; str: number; al: number; kol?: number[]; nv: number; ni: number; p: number; n: number; u: number; i: number }
export interface Paka { kier: { c: number[]; kat: number; r: number }; dzwig: number[]; tarcze: { c: number[]; du: number[]; dv: number[] }[]; punkty: Record<string, number[]>; cz: Czesc[]; tex: { o: number; n: number }[]; d: ArrayBuffer; at: number }
export async function wczytajWnetrze(): Promise<Paka> {
  const r = await fetch(`models/${AUTO}_w.bin`); if (!r.ok) throw Error('brak wnetrza ' + AUTO); const d = await new Response(r.body!.pipeThrough(new DecompressionStream('deflate'))).arrayBuffer(), n = new DataView(d).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(d, 4, n))) as Paka;
  h.d = d; h.at = Math.ceil((4 + n) / 4) * 4; return h;
}
