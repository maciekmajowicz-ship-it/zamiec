// Nadwozie widziane z zewnatrz (widok z trzeciej osoby, na razie do testow). Model wczytuje sie dopiero przy pierwszym uzyciu.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'; import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { LIGHT, U } from './glsl';
import type { Car } from './car';
import { clamp, damp } from './util'; import { AUTA, AUTO, NADW, WYZEJ, TEL, type Auto, type Nadw } from './auto'; 
/** auto na zime: nadwozie o 3,5 cm wyzej */
const UP = .18, V3 = THREE.Vector3;
/** srodki nadkoli modelu: os przednia i tylna */
export const OSIE = NADW.osie, KOLO_X = NADW.koloX;
type Look = [number, number, number, number, number];
// rodzaj: 0 zwykly, 1 lakier ze sniegiem, 2 ciemna szyba, 3 tylna lampa, 4 soczewka reflektora, 5 podswietlone zegary, 6 wnetrze, 7 kierunkowskaz, 8 ring swiatel, 9 odblysnik przedni, 10 wsteczne
const outside = (n: string): Look | null => /^(blur|mirror|defrost|undercarriage|badge|lights_glass|wheel_black)/.test(n) ? null : /^body/.test(n) ? [.02, .042, .11, .9, 1] : /^(window|black_glass)/.test(n) ? [.004, .005, .006, .95, 2] : /glass_red/.test(n) ? [.1, .004, .003, .8, 3] : /tail_light/.test(n) ? [.1, .004, .003, .8, 3] : /reverse/.test(n) ? [.3, .3, .3, .7, 10] : /^(gauge|digital)/.test(n) ? [.2, .1, .05, 0, 5] : /head_light/.test(n) ? [.6, .6, .58, .9, 4] : /chrome|reflector|emblem/.test(n) ? [.34, .34, .34, .85, 0] : /material_47|rim/.test(n) ? [.5, .51, .53, .72, 0] : /rotor|metal/.test(n) ? [.24, .235, .23, .55, 0] : /caliper/.test(n) ? [.05, .05, .055, .4, 0] : [.013, .013, .014, .25, 0];
export class Kosz {
  p: number[] = []; n: number[] = []; c: number[] = []; k: number[] = [];
  tri(P: THREE.BufferAttribute, N: THREE.BufferAttribute, i: number, L: Look, up: number) { for (let j = i; j < i + 3; j++) { this.p.push(P.getX(j), P.getY(j) + up, P.getZ(j)); this.n.push(N.getX(j), N.getY(j), N.getZ(j)); this.c.push(L[0], L[1], L[2], L[3]); this.k.push(L[4]); } }
  add(g: THREE.BufferGeometry, L: Look) { const f = g.index ? g.toNonIndexed() : g, P = f.attributes.position as THREE.BufferAttribute, N = f.attributes.normal as THREE.BufferAttribute; for (let i = 0; i < P.count; i += 3) this.tri(P, N, i, L, 0); return this; }
  join(g: THREE.BufferGeometry) { for (const [k, a] of [['position', this.p], ['normal', this.n], ['ca', this.c], ['kd', this.k]] as [string, number[]][]) { const q = g.attributes[k].array; for (let i = 0; i < q.length; i++) a.push(q[i]); } }
  geo() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('ca', new THREE.Float32BufferAttribute(this.c, 4)); g.setAttribute('kd', new THREE.Float32BufferAttribute(this.k, 1)); return g; }
}
const pret = (a: THREE.Vector3, b: THREE.Vector3, r: number, r2 = r, s = 18) => { const d = b.clone().sub(a), l = d.length(); return new THREE.CylinderGeometry(r2, r, l, s).translate(0, l / 2, 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), d.divideScalar(l))).translate(a.x, a.y, a.z); };
/** kierowca: przesuniecie wzgledem miejsca w E39 [gora, tyl, prawo] */
const MIEJSCE: Record<Auto, number[]> = { bmw: [0, 0, 0], e30: [-.1, -.09, .06], e46: [-.04, -.02, 0] };
type Czesci = { body: THREE.BufferGeometry; glass: THREE.BufferGeometry; wg: THREE.BufferGeometry; bg: THREE.BufferGeometry };
/** gotowe nadwozie z tools/auta.mjs: spakowane pozycje, normalne i numer koloru z palety */
async function paczka(url: string) {
  const r = await fetch(url); if (!r.ok || !r.body) throw new Error(url); const b = await new Response(r.body.pipeThrough(new DecompressionStream('deflate'))).arrayBuffer(), n = new DataView(b).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), D = (4 + n + 3) & ~3, a4 = (x: number) => (x + 3) & ~3;
  const get = (k: string) => { const m = h.g[k], g = new THREE.BufferGeometry(), nv = m.nv; let o = D + m.o; const P = new Uint16Array(b, o, nv * 3); o += a4(nv * 6); const N = new Int8Array(b, o, nv * 4); o += nv * 4; const L = new Uint16Array(b, o, nv); o += a4(nv * 2); const I = new Uint32Array(b, o, m.ni), p = new Float32Array(nv * 3), q = new Float32Array(nv * 3), c = new Float32Array(nv * 4), kd = new Float32Array(nv);
    for (let i = 0; i < nv; i++) { for (let j = 0; j < 3; j++) { p[i * 3 + j] = m.lo[j] + P[i * 3 + j] * m.sc[j]; q[i * 3 + j] = N[i * 4 + j] / 127; } const l = h.pal[L[i]]; for (let j = 0; j < 4; j++) c[i * 4 + j] = l[j]; kd[i] = l[4]; }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(q, 3)); g.setAttribute('ca', new THREE.BufferAttribute(c, 4)); g.setAttribute('kd', new THREE.BufferAttribute(kd, 1)); g.setIndex(new THREE.BufferAttribute(I, 1)); return g; };
  return { body: get('body'), glass: get('glass'), wg: get('wheel'), bg: get('brake') };
}
interface Kolo { h: THREE.Group; s: THREE.Group; spr: THREE.Mesh; rod: THREE.Mesh; arm: THREE.Group; r: number; t: number; x: number; z: number }
export class Zewnatrz {
  /** 0 czyste auto, ok. 1.5 prosto z zaspy */ set snieg(v: number) { this.u.uSnow.value = v; }
  g = new THREE.Group(); private wheels: Kolo[] = []; private st = 0; private load?: Promise<void>; private u = { uSnow: { value: .5 }, uLamp: { value: 0 }, uDash: { value: 1 }, uLz: { value: -1.9 }, uZn: { value: 0 } }; private flash: { o: THREE.Mesh; rear: boolean }[] = [];
  private static zaw?: Record<'spG' | 'rodG' | 'tubG' | 'armG', THREE.BufferGeometry>;
  /** wczytuje modele wszystkich aut zawczasu, po kolei, zeby jazda nie stanela, gdy dojedzie znajomy */ static async zawczasu(l: Auto[]) { for (const a of l) try { await Zewnatrz.wez(a); await new Promise(r => setTimeout(r, 60)); } catch { } }
  private static wez(a: Auto) { let p = Zewnatrz.wspolne.get(a); if (!p) { p = Zewnatrz.czesci(a); Zewnatrz.wspolne.set(a, p); p.catch(() => Zewnatrz.wspolne.delete(a)); } return p; }
  private static wspolne = new Map<Auto, Promise<Czesci>>(); private N: Nadw; private mats: THREE.ShaderMaterial[] = [];
  private q = { qTC: { value: new THREE.Color(.5, .025, .012) }, qHF: { value: new V3(0, 0, -1) }, qHI: { value: 1 }, qHigh: { value: 0 }, qHz: { value: 0 }, uKol: { value: new THREE.Color(-1, 0, 0) } };
  constructor(private obcy = false, private a: Auto = AUTO) { this.N = AUTA[a].nadw; if (a !== 'bmw') this.u.uLz.value = -1.4; this.g.visible = false; if (!obcy) Object.assign(this.q, { qTC: U.uTC, qHF: U.uHF, qHI: U.uHI, qHigh: U.uHigh, qHz: U.uHz }); }
  /** kolor lakieru; null = fabryczny niebieski */
  kolor(k: string | null) { const c = this.q.uKol.value; if (k) c.set(k).multiplyScalar(.75); else c.setRGB(-1, 0, 0); }
  /** bity: 1 mijania, 2 dlugie, 4 stop, 8 wsteczny, 16 awaryjne (akurat swieca) */
  swiatla(b: number) { const q = this.q; q.qHI.value = b & 1; q.qHigh.value = b & 2 ? 1 : 0; q.qHz.value = b & 16 ? 5.5 : 0; if (b & 8) q.qTC.value.setRGB(6, 5.2, 4.4); else if (b & 4) q.qTC.value.setRGB(4, .16, .09); else if (b & 1) q.qTC.value.setRGB(.5, .025, .012); else q.qTC.value.setRGB(0, 0, 0); }
  /** auto znajomego tuz obok robi sie przezroczyste, zeby nie zaslanialo */ blisko(d: number) { this.u.uZn.value = clamp((4.6 - d) / 2.6) * .8; }
  gotowe = false; zwolnij() { for (const m of this.mats) m.dispose(); }
  wczytaj() { return this.load ||= this.build(); }
  /** model wczytuje i przerabia sie raz; auta znajomych korzystaja z tej samej geometrii */
  private static async czesci(a: Auto): Promise<Czesci> {
    const RT = AUTA[a].nadw.rt, os = { dy: MIEJSCE[a][0], dz: MIEJSCE[a][1], dx: MIEJSCE[a][2] }; if (a !== 'bmw') { const p = await paczka(`models/${a}${TEL ? '_t' : ''}.bin`), k = new Kosz(); Zewnatrz.kierowca(k, os); const l = k.geo(), n = l.attributes.position.count; l.setIndex(Array.from({ length: n }, (_, i) => i)); p.body = mergeGeometries([p.body, l]); return p; }
    const gl = await new GLTFLoader().loadAsync('models/bmw.glb'), body = new Kosz(), wheel = new Kosz(), brake = new Kosz(), glass = new Kosz(); gl.scene.updateMatrixWorld(true);
    gl.scene.traverse(o => { const q = o as THREE.Mesh; if (!q.isMesh) return; const nm = (q.material as THREE.Material).name, L = outside(nm); if (!L) return; const g = q.geometry.clone().applyMatrix4(q.matrixWorld), f = g.index ? g.toNonIndexed() : g; f.computeBoundingBox(); const b = f.boundingBox!, w = b.max.y - b.min.y < .45 && Math.abs(b.max.y + b.min.y) < .15 && b.max.x - b.min.x < .3, P = f.attributes.position as THREE.BufferAttribute, N = f.attributes.normal as THREE.BufferAttribute;
      const klosz = /^(glass|detail_glass_clear)$/.test(nm), szyba = nm === 'window', wn = /leather|bump|headliner|cloth|mottled/.test(nm);
      for (let i = 0; i < P.count; i += 3) { if (w) { (/caliper/.test(nm) ? brake : wheel).tri(P, N, i, L, 0); continue; } const x = (P.getX(i) + P.getX(i + 1) + P.getX(i + 2)) / 3, y = (P.getY(i) + P.getY(i + 1) + P.getY(i + 2)) / 3 + UP, z = (P.getZ(i) + P.getZ(i + 1) + P.getZ(i + 2)) / 3, ax = Math.abs(x);
        if (!/^body|rubber|glass|light|reflector|emblem|window|chrome|weather/.test(nm) && z > 1 && y > .9 && ax < .66 || !/^body|rubber|glass|light|reflector|emblem/.test(nm) && z > 1.7 && y > .985 || z > 1.76 && y > 1.075 || /carbon/.test(nm) && y < .3 || /^(metal|misc)/.test(nm) && Math.abs(z) > 1.9 && y < .4) continue;   // bez wyscigowego spojlera
        const cab = ax < .76 && y > .42 && z > -1 && z < 1.75; if (cab && /^(misc|metal|chrome|solid)/.test(nm) && y > .5) continue;   // bez klatki bezpieczenstwa
        if (klosz) { if (z < -1.9) { if (ax > .672 && y > .5 && nm !== 'glass') body.tri(P, N, i, [.45, .2, .03, .8, 7], UP); else glass.tri(P, N, i, L, UP); } else if (z > 1.9 && nm !== 'glass') body.tri(P, N, i, y > .855 ? [.35, .3, .26, .8, 7] : [.3, .3, .3, .8, 0], UP); continue; }
        if (szyba && z < .36) { glass.tri(P, N, i, L, UP); continue; }
        const k: Look = wn || cab && /plastic|black$|carbon/.test(nm) ? [nm === 'headliner' ? .09 : .045, nm === 'headliner' ? .085 : .042, nm === 'headliner' ? .08 : .04, .3, 6] : /textured_reflector/.test(nm) && z < -1.9 ? [.45, .45, .45, .9, 9] : L; body.tri(P, N, i, k, UP); } });
    for (const s of [-1, 1]) for (const [x, y, z, r] of [[.595, .614, -2.176, .036], [.4445, .612, -2.17, .046]]) { body.add(new THREE.TorusGeometry(r, .0042, 10, 48).translate(s * x, y, z), [.5, .5, .5, .8, 8]); }
    Zewnatrz.kierowca(body, os);
    // opona: bok, bark i bieznik z klockami
    const pr: [number, number][] = [[.192, -.1], [.21, -.112], [.262, -.118], [.3, -.108], [RT - .003, -.088], [RT, -.06], [RT, .06], [RT - .003, .088], [.3, .108], [.262, .118], [.21, .112], [.192, .1]], ty = new THREE.LatheGeometry(pr.map(p => new THREE.Vector2(...p)), 120).rotateZ(Math.PI / 2), tp = ty.attributes.position; for (let i = 0; i < tp.count; i++) { const y = tp.getY(i), z = tp.getZ(i), r = Math.hypot(y, z); if (r > .31) { const a = Math.round(Math.atan2(z, y) / 6.2832 * 120), k = a & 1 ? 1 : .984; tp.setY(i, y * k); tp.setZ(i, z * k); } } ty.computeVertexNormals();
    { Zewnatrz.felga(wheel); wheel.add(ty, [.014, .014, .015, .12, 0]); } const wg = wheel.geo(), bg = brake.geo();
    return { body: body.geo(), glass: glass.geo(), wg, bg };
  }
  /** kurtka, czapka, rece na kierownicy */
  private static kierowca(glowny: Kosz, os: { dy: number; dz: number; dx: number }) {
    { const j: Look = [.022, .024, .028, .1, 6], cz: Look = [.05, .012, .012, .1, 6], sk: Look = [.32, .19, .13, .25, 6], D = -.38, body = new Kosz(); body.add(new THREE.SphereGeometry(1, 24, 18).scale(.21, .3, .13).translate(D, .86, .31), j).add(pret(new V3(D, 1.08, .28), new V3(D, 1.18, .25), .055), sk).add(new THREE.SphereGeometry(1, 24, 18).scale(.076, .105, .092).translate(D, 1.195, .225), sk).add(new THREE.SphereGeometry(1, 24, 14, 0, 6.2832, 0, 1.45).scale(.086, .1, .1).translate(D, 1.215, .235), cz); for (const s of [-1, 1]) { const a = new V3(D + s * .19, 1.02, .28), e = new V3(D + s * .25, .84, .02), h = new V3(D + s * .17, .95, -.34); body.add(new THREE.SphereGeometry(.07, 16, 12).translate(a.x, a.y, a.z), j).add(pret(a, e, .056, .046), j).add(new THREE.SphereGeometry(.047, 14, 10).translate(e.x, e.y, e.z), j).add(pret(e, h, .045, .034), j).add(new THREE.SphereGeometry(.042, 14, 10).translate(h.x, h.y, h.z), j); } const g = body.geo(); g.translate(os.dx, os.dy, os.dz); glowny.join(g); }
  }
  private async build() {
    const { rt: RT, osie: OSIE, koloX: KOLO_X } = this.N;
    const VSH = 'attribute vec4 ca;attribute float kd;varying vec3 vP,vN,vO,vM;varying vec4 vC;varying float vK;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;vO=position;vM=normal;vC=ca;vK=kd;gl_Position=projectionMatrix*viewMatrix*w;}';
    const HEAD = LIGHT + /* glsl */`varying vec3 vP,vN,vO,vM;varying vec4 vC;varying float vK;uniform float uSnow,uLamp,uDash,uLz,uZn;void znik(){if(uZn>0.&&fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))<uZn)discard;}float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
      float sn3(vec3 p){return n3(p*7.)*.5+n3(p*26.)*.32+n3(p*110.)*.18;}
      vec3 odb(vec3 N,vec3 V,float gl){vec3 R=reflect(-V,N);float fr=.04+.96*pow(1.-max(dot(N,V),0.),5.);
#ifdef LATO
return mix(vec3(.08,.1,.05),niebo(normalize(vec3(R.x,max(R.y,.02),R.z))),smoothstep(-.06,.06,R.y))*(fr+.03)*gl;
#else
return litAir(vP+R*4.)*fr*gl*.5*smoothstep(-.3,.6,R.y);
#endif
}`;
    const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...U, ...this.u, ...this.q }, vertexShader: VSH, fragmentShader: HEAD + /* glsl */`
      uniform vec3 qTC,qHF,uKol;uniform float qHI,qHigh,qHz;
      void main(){znik();vec3 N=normalize(vN),V=normalize(-vP);if(dot(N,V)<0.)N=-N;vec3 a=vC.rgb;float gl=vC.a;int k=int(vK+.5);if(k==1&&uKol.r>=0.)a=uKol;if(k==1||k==2){float up=abs(normalize(vM).y);float s=smoothstep(.62,.8,sn3(vO)*.75+up*.42*(k==1?1.:.55)+(uSnow-.5)*.42+smoothstep(.75,.3,vO.y)*.22);
#ifdef LATO
s=0.;
#endif
a=mix(a,vec3(.72,.76,.82),s);gl*=1.-s;}
      if(k>=17){vec3 w=abs(normalize(vM));vec2 q=w.x>w.y&&w.x>w.z?vO.zy:w.y>w.z?vO.xz:vO.xy;float d=length(vP),f=smoothstep(9.,2.,d);
        if(k==17){float g=n3(vO*vec3(230.))*.6+n3(vO*vec3(90.))*.4;a*=mix(1.,.62+.76*g,f);gl*=mix(1.,.7+.6*g,f);N=normalize(N+(vec3(n3(vO*240.),n3(vO*240.+7.),n3(vO*240.+19.))-.5)*.35*f);}
        else if(k==18){vec2 t=q*170.;float s=fract((floor(t.x)+floor(t.y))*.25)<.5?abs(fract(t.x)-.5):abs(fract(t.y)-.5);a*=mix(1.,1.7-2.*s,f);gl=max(gl,.75);}
        else{vec2 t=q*420.;float s=.5+.25*(sin(t.x*3.14)+sin(t.y*3.14)),e=n3(vO*60.);a*=mix(1.,.55+.6*s+.3*e,f);gl*=.3;}}
      vec3 c=lit(vP,N,a,1.-gl,gl*.9,.12)+odb(N,V,gl);
      if(k==6||k>=17){c*=.6;vec3 l=vec3(0.,1.36,-.05)-vO;float d2=dot(l,l);c+=a*vec3(1.,.72,.42)*uLamp*1.5*(.25+.75*abs(dot(normalize(vM),normalize(l))))/(d2+.18);vec3 g=vec3(-.38,.93,-.5)-vO;c+=a*vec3(1.,.3,.08)*uDash*.05/(dot(g,g)+.05);}
      else if(k==5)c+=vec3(1.,.32,.07)*uDash*.9;
      else if(k==3){float b=pow(.5+.5*cos((vO.y-.775)/.036*6.2832),3.),f=.75+.5*h31(floor(vO*vec3(260.,260.,1.)));float br=step(1.,qTC.r);c+=vec3(1.,.022,.012)*qTC.r*(.1+2.6*b*f+br*.5);}
      else if(k==10)c+=vec3(1.,.95,.85)*step(1.,qTC.g)*4.;
      else if(k==7)c+=vec3(1.,.36,.03)*qHz*1.4;
      else if(k==8)c+=vec3(1.,.9,.74)*qHI*3.2;
      else if(k==4){float f=.35+.65*max(0.,dot(V,qHF));c+=vec3(1.,.93,.8)*qHI*(9.+10.*qHigh)*f;}
      else if(k==12)c+=vec3(1.,.018,.012)*min(qTC.r,1.8)*(.75+step(1.,qTC.r)*.5);
      else if(k==15){float b=smoothstep(.024,.012,abs(vO.y-.985)),q=step(.35,fract(abs(vO.x)*34.-vO.y*14.))*smoothstep(.895,.93,vO.y)*smoothstep(1.075,1.05,vO.y);c+=vec3(1.,.018,.012)*min(qTC.r,1.5)*(.1+.95*b+.42*q+step(1.,qTC.r)*.25);}
      else if(k==16)c+=a*vec3(1.,.94,.84)*min(qTC.r,.5)*.45;
      else if(k==13)c+=vec3(1.,.97,.93)*qHI*4.5;
      else if(k==14)c+=vec3(.16,.3,.55)*uDash*.7;
      else if(k==11)c=c*1.5+a*(.012+uLamp*.0);
      else if(k==9)c+=vec3(1.,.86,.66)*qHI*.35;
      gl_FragColor=vec4(c,1.);}` });
    // szyby, przez ktore widac: klosze reflektorow, przednia i dwie przednie boczne
    const gm = new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, uniforms: { ...U, ...this.u }, vertexShader: VSH, fragmentShader: HEAD + /* glsl */`void main(){znik();vec3 N=normalize(vN),V=normalize(-vP);if(dot(N,V)<0.)N=-N;float lamp=step(vO.z,uLz),e=lamp>.5?0.:smoothstep(1.02,.94,vO.y)*.3+smoothstep(1.27,1.36,vO.y)*.15;float s=lamp>.5?0.:smoothstep(.62,.74,sn3(vO)*.85+e+(uSnow-.5)*.28);
#ifdef LATO
s=0.;
#endif
vec3 c=lit(vP,N,vec3(0.),.08,.9,0.)+odb(N,V,1.6);float fr=pow(1.-max(dot(N,V),0.),4.);float al=lamp>.5?.06+.3*fr:.16+.4*fr;vec3 sc=lit(vP,N,vec3(.72,.76,.82),.95,0.,.3);gl_FragColor=vec4(mix(c,sc,s),mix(al,.95,s));}` });
    this.mats.push(m, gm); const { body, glass, wg, bg } = await Zewnatrz.wez(this.a);
    const mk = (g: THREE.BufferGeometry, p: THREE.Object3D, mat: THREE.Material = m) => { const o = new THREE.Mesh(g, mat); o.frustumCulled = this.obcy; p.add(o); return o; };
    mk(body, this.g); mk(glass, this.g, gm).renderOrder = 2;
    // zawieszenie: zolty amortyzator w sprezynie, tloczysko i wahacz; pracuja razem z kolem
    const { spG, rodG, tubG, armG } = Zewnatrz.zaw ||= (() => { const zw = 6.5, cu = new THREE.CatmullRomCurve3(Array.from({ length: 105 }, (_, i) => { const a = i / 104 * zw * 6.2832; return new V3(Math.cos(a) * .056, i / 104, Math.sin(a) * .056); })), cg = new THREE.TubeGeometry(cu, 260, .0075, 8), cp = cg.attributes.position; { const c = new V3(); for (let i = 0; i <= 260; i++) { cu.getPointAt(i / 260, c); for (let k = 0; k <= 8; k++) { const q = i * 9 + k; cp.setY(q, c.y + (cp.getY(q) - c.y) * 3.6); } } cg.computeVertexNormals(); }
    const spG = new Kosz().add(cg, [.62, .05, .03, .55, 11]).geo(), rodG = new Kosz().add(new THREE.CylinderGeometry(.012, .012, .3, 14).translate(0, -.15, 0), [.6, .6, .62, .9, 0]).add(new THREE.CylinderGeometry(.066, .066, .014, 24), [.05, .05, .055, .4, 0]).geo(), tubG = new Kosz().add(new THREE.CylinderGeometry(.031, .031, .2, 20).translate(0, .06, 0), [.85, .55, .03, .6, 11]).add(new THREE.CylinderGeometry(.068, .05, .018, 24).translate(0, .075, 0), [.05, .05, .055, .4, 0]).add(pret(new V3(0, -.05, 0), new V3(.1, -.05, 0), .028), [.06, .06, .065, .4, 0]).geo(), armG = new Kosz().add(new THREE.BoxGeometry(.4, .026, .05).translate(-.2, 0, 0), [.1, .1, .105, .4, 0]).geo(); return { spG, rodG, tubG, armG }; })();
    for (const z of OSIE) for (const s of [-1, 1]) { const h = new THREE.Group(), sp = new THREE.Group(), o = new THREE.Group(); h.position.set(s * KOLO_X, RT, z); if (s > 0) o.rotation.y = Math.PI; h.add(o); o.add(sp); mk(wg, sp); mk(bg, o); const k = new THREE.Group(); k.position.x = -s * .147; if (s < 0) k.rotation.y = Math.PI; k.rotation.y += Math.PI * 0; mk(tubG, k); h.add(k);
      const spr = mk(spG, this.g), rod = mk(rodG, this.g), arm = new THREE.Group(); mk(armG, arm); if (s < 0) arm.scale.x = -1; this.g.add(arm); this.g.add(h); this.wheels.push({ h, s: sp, spr, rod, arm, r: 0, t: 0, x: s, z }); }
    // blask lamp widoczny, gdy patrzysz w ich strone
    const fm = (col: string, k: string) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, uniforms: { ...U, ...this.q }, vertexShader: 'uniform vec3 qHF;varying vec2 q;varying float f;void main(){vec4 w=modelMatrix*vec4(0.,0.,0.,1.);vec3 V=normalize(-w.xyz);f=dot(V,qHF);q=position.xy;float s=length(modelMatrix[0].xyz);w.xyz+=V*.09;vec4 e=viewMatrix*w;e.xy+=position.xy*s;gl_Position=projectionMatrix*e;}', fragmentShader: `uniform vec3 qTC;uniform float qHI,qHigh;varying vec2 q;varying float f;void main(){float r=length(q);if(r>1.)discard;float e=1.-r;vec3 c=${col}*(${k});gl_FragColor=vec4(c*(.05*e*e+.012*e/(r*r*14.+.02)*e),0.);}` });
    const qg = new THREE.PlaneGeometry(2, 2), ff = fm('vec3(1.,.88,.7)', 'qHI*(1.3+2.*qHigh)*(.12+pow(max(f,0.),3.)*3.)'), fr = fm('vec3(1.,.03,.015)', 'qTC.r*1.2*pow(max(-f,0.),1.5)'); for (const s of [-1, 1]) for (const [x, y, z, r, b] of [...this.N.blaskP.map(q => [...q, 0]), ...this.N.blaskT.map(q => [...q, 1])]) { const o = mk(qg, this.g, b ? fr : ff); o.position.set(s * x, y, z); o.scale.setScalar(r); o.renderOrder = 3; this.flash.push({ o, rear: !!b }); }
    // miekki cien pod autem
    const sh = mk(new THREE.PlaneGeometry(2.5, 5.4).rotateX(-Math.PI / 2), this.g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8, vertexShader: 'varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 q;void main(){vec2 d=max(abs(q)-vec2(.45,.7),0.)/vec2(.55,.3);gl_FragColor=vec4(0.,0.,0.,.8*smoothstep(1.,0.,length(d)));}' })); sh.position.y = .05; this.gotowe = true;
  }
  /** Dekielek z logo i piec srub na srodku felgi */
  private static felga(k: Kosz) { k.add(new THREE.CylinderGeometry(.034, .036, .012, 32).rotateZ(Math.PI / 2).translate(-.066, 0, 0), [.02, .02, .022, .8, 0]); for (let i = 0; i < 4; i++) k.add(new THREE.CylinderGeometry(.026, .026, .003, 10, 1, false, i * Math.PI / 2, Math.PI / 2).rotateZ(Math.PI / 2).translate(-.074, 0, 0), i & 1 ? [.6, .6, .62, .8, 0] : [.02, .16, .5, .8, 0]); }
  update(dt: number, car: Car, q: THREE.Quaternion, off: THREE.Vector3, ziemia: (x: number, z: number) => number, lampka: boolean, deska: number) {
    const { rt: RT, koloX: KOLO_X } = this.N, LIFT = this.a === 'bmw' ? -.012 : 0, hi = this.a === 'bmw' ? .83 : .7;
    this.g.position.copy(off); this.g.position.y += LIFT - WYZEJ; this.g.quaternion.copy(q); this.u.uLamp.value = damp(this.u.uLamp.value, lampka ? 1 : 0, 12, dt); this.u.uDash.value = deska; this.st = damp(this.st, car.steer * .55, 12, dt); const v = new V3();
    this.wheels.forEach((w, i) => { w.r -= car.wheel[i] * dt * (this.a === 'bmw' ? 1 : .315 / RT); w.s.rotation.x = (w.x > 0 ? -1 : 1) * (w.r % 6.28318); v.set(w.x * KOLO_X, 0, w.z).applyQuaternion(q); const t = clamp(ziemia(car.x + v.x, car.z + v.z) - car.y - v.y, -.07, .065) - LIFT; w.t = damp(w.t, t, 28, dt); w.h.position.y = RT + w.t; w.h.rotation.y = i < 2 ? -this.st : 0;
      const x = w.x * .618, lo = RT + w.t + .085; w.spr.position.set(x, lo, w.z); w.spr.scale.set(1, hi - lo, 1); w.rod.position.set(x, hi, w.z); const a = w.arm; a.position.set(w.x * .618, RT + w.t - .06, w.z); a.rotation.z = Math.atan2(w.t * w.x * -1, .4) * -1; });
  }
}
