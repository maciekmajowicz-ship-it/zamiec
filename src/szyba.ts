// Symulacja szyby. Krople to osobne ciala (grawitacja w dol szyby, powietrze pcha w gore i na boki, tarcie trzyma male),
// a snieg na szkle to trwala mapa pokrycia: przybywa od rozbryzgow, topnieje, scieraja go piora wycieraczek.
import * as THREE from 'three'; import { ASFALT, TEL } from './auto'; import { clamp, lerp, smooth } from './util';
export const GW = 1.5, GH = .94, GX = -.75; const N = TEL ? 1000 : 2600, FVS = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
/** guma piora w metrach szyby: od, do i przesuniecie wzgledem osi ramienia */ export const GU = { od: .06, do: .752, z: .0115 };
interface Wipe { p1: THREE.Vector2; p2: THREE.Vector2; len: number; a0: number; a1: number }
export class Szyba {
  x = new Float32Array(N); y = new Float32Array(N); r = new Float32Array(N); vx = new Float32Array(N); vy = new Float32Array(N); tr = new Float32Array(N); st = new Float32Array(N); n = 0;
  drops = new THREE.WebGLRenderTarget(1536, 960, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: false }); cov = [0, 1].map(() => new THREE.WebGLRenderTarget(1536, 960, { type: THREE.HalfFloatType, depthBuffer: false })); private cur = 0;
  private im: THREE.InstancedMesh; private sc = new THREE.Scene(); private cam = new THREE.OrthographicCamera(GX, GX + GW, GH, 0, -1, 1); private q: THREE.Mesh; private qs = new THREE.Scene(); private upd: THREE.ShaderMaterial; private pend: number[][] = []; private rain = 0; private lastA = 0; private m = new THREE.Matrix4(); snow = 0; /** ile swiezego sniegu z zaspy lezy na szybie, 0..1 */ gruz = 0; ms = 0; heat = 1; private cells = new Int32Array(96 * 60);
  constructor(private W: Wipe, private side = false) { const kk = TEL ? .5 : 1, RW = (side ? 768 : 1280) * kk, RH = (side ? 480 : 800) * kk; for (const t of [this.drops, ...this.cov]) t.setSize(RW, RH);
    const g = new THREE.PlaneGeometry(2, 2); const mat = new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
      vertexShader: 'varying vec2 q;varying float vS;void main(){q=position.xy;vec4 p=instanceMatrix*vec4(position,1.);vS=instanceMatrix[2][2];gl_Position=projectionMatrix*viewMatrix*p;}',
      fragmentShader: /* glsl */`varying vec2 q;varying float vS;void main(){vec2 p=q;p+=.07*sin(p.yx*vec2(4.1,3.3)+vS*40.);float l=length(p);if(l>1.)discard;float z=sqrt(1.-l*l);gl_FragColor=vec4(p.x*.5+.5,p.y*.5+.5,z,smoothstep(1.,.86,l));}` });
    this.im = new THREE.InstancedMesh(g, mat, N); this.im.frustumCulled = false; this.sc.add(this.im);
    this.upd = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, vertexShader: FVS, uniforms: { tP: { value: null }, uDt: { value: 0 }, uA: { value: new THREE.Vector2() }, uOn: { value: 0 }, uP1: { value: W.p1 }, uP2: { value: W.p2 }, uS: { value: Array.from({ length: 12 }, () => new THREE.Vector4()) }, uN: { value: 0 }, uWind: { value: 0 }, uFall: { value: 0 }, uHeat: { value: 1 }, uT: { value: 0 }, uIni: { value: 1 }, uEdge: { value: side || ASFALT ? 0 : 1 }, uGr: { value: 0 } },
      fragmentShader: /* glsl */`varying vec2 vUv;uniform sampler2D tP;uniform float uDt,uOn,uWind,uFall,uT,uHeat,uIni,uEdge,uGr;uniform vec2 uA,uP1,uP2;uniform vec4 uS[12];uniform int uN;
      float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float ka(vec2 d,float r){return atan(d.y,d.x)-${GU.z.toFixed(4)}/r;}
      float sect(vec2 p,vec2 c){vec2 d=p-c;float r=length(d);if(r<${GU.od.toFixed(3)}||r>${GU.do.toFixed(3)})return 0.;float a=ka(d,r),w=.0035/r;return step(min(uA.x,uA.y)-w,a)*step(a,max(uA.x,uA.y)+w);}
      vec2 ro(vec2 p){return vec2(p.x*.8-p.y*.6,p.x*.6+p.y*.8);}
      // pole, ktore piora w ogole moga dosiegnac; poza nim (rogi, gora, srodek dolu) snieg zostaje dlugo
      float pole(vec2 p,vec2 c){vec2 d=p-c;float r=length(d),a=ka(d,r);return step(r,${GU.do.toFixed(3)})*step(${GU.od.toFixed(3)},r)*step(${W.a0.toFixed(3)}-.004/r,a)*step(a,${W.a1.toFixed(3)}+.004/r);}
      // grudka: nieregularna kopulka o promieniu R
      float dome(vec2 d,float R,float s){vec2 e=d/R,u=ro(e)*1.5+s*17.;e+=(vec2(n2(u),n2(u+31.7))-.5)*.85+(vec2(n2(u*2.9),n2(u*2.9+11.3))-.5)*.5;float l=dot(e,e);return l<1.?sqrt(1.-l):0.;}
      // walek zbitego sniegu przy uszczelce i slupkach
      float rim(vec2 p){float n=n2(ro(p)*17.)*.6+n2(ro(ro(p))*43.)*.4,hw=mix(.735,.6,p.y/.92);float e=smoothstep(.03+.05*n,-.005,p.y)+smoothstep(hw-.02-.07*n*(1.3-p.y),hw,abs(p.x))*.9+smoothstep(.785-.04*n,.83,p.y)*.7;return min(1.,e)*(.45+.7*n);}
      void main(){vec2 p=vec2(${GX.toFixed(2)}+vUv.x*${GW.toFixed(2)},vUv.y*${GH.toFixed(2)});vec4 c=texture2D(tP,vUv);
       if(uIni>.5)c=vec4(uEdge*rim(p),0.,0.,0.);
       // R wysokosc sniegu (0..1), A walek brei pchany przez pioro; snieg lekko osiada, wiec krawedzie sa miekkie
       vec2 px=vec2(${(1 / RW).toFixed(7)},${(1 / RH).toFixed(7)});float av=(texture2D(tP,vUv+vec2(px.x,0.)).r+texture2D(tP,vUv-vec2(px.x,0.)).r+texture2D(tP,vUv+vec2(0.,px.y)).r+texture2D(tP,vUv-vec2(0.,px.y)).r)*.25;if(uIni<.5)c.r=mix(c.r,av,min(.25,uDt*1.6));
       // R snieg, G mokry film; snieg topnieje od nawiewu (od dolu szybciej) i jest zdmuchiwany
       float mel=(.028+.05*smoothstep(.5,0.,p.y))*(.5+n2(p*38.))*uHeat+uWind*.05*n2(p*22.+uT);if(uEdge>.5&&max(pole(p,uP1),pole(p,uP2))<.5)mel*=.22;float s0=c.r;c.r=max(0.,c.r-uDt*mel);c.b=c.b>1.15?0.:c.b>1.05?1.:max(0.,c.b-uDt*.72); // B: swiezosc przetarcia, gasnie w ok. 1,4 s; 1.1 = tuz za guma (jeszcze nie rysuj), 1.2 = przed guma, tam nic nie starto
       if(uEdge>.5&&max(pole(p,uP1),pole(p,uP2))<.5)c.b=0.;
       c.g=max(0.,c.g+(s0-c.r)*1.5-uDt*.35);
       // drobny snieg z nieba osiada poza polem pior
       {vec2 g=p/.016,ce=floor(g);float sl=floor(uT*4.);float r1=h(ce+sl*.37);if(r1<uFall*.004){float a=h(ce+sl*.71+3.1),b=h(ce+sl*.53+7.7),R=.0016+.0042*a*a*a;c.r=min(1.,c.r+dome(p-(ce+vec2(.35+.3*a,.35+.3*b))*.016,R,a*9.+b)*uDt*4.*(.45+.4*b));}}
       if(uEdge>.5&&max(pole(p,uP1),pole(p,uP2))<.5){float e=rim(p);if(c.r<e)c.r=min(e,c.r+uDt*.035);}
       for(int i=0;i<12;i++){if(i>=uN)break;vec2 d=p-uS[i].xy;float R=uS[i].z;float l=length(d);if(l>R*1.8)continue;float k=dome(d,R*1.35,uS[i].x*7.+uS[i].y*3.)*uS[i].w;c.r=min(1.1,max(c.r,k*(.6+.6*n2(ro(p)*2.6/R)))+k*.2);}
       if(uOn>.5){float k=max(sect(p,uP1),sect(p,uP2));if(k>.5){vec2 d=p-uP1;vec2 d2=p-uP2;float r=sect(p,uP1)>.5?length(d):length(d2);c.r*=max(.1*smoothstep(.75,.95,n2(vec2(r*230.,3.))),uGr*.5*smoothstep(.55,.85,n2(vec2(r*70.,uA.y*2.5))*.6+n2(ro(p)*33.)*.4));c.g=.75;c.b=1.;}}
       // breja przed guma i waleczek zostawiony na koncu ruchu i na obwodzie luku
       c.a=0.;if(uOn>.5&&uEdge>.5){float s=sign(uA.y-uA.x);for(int i=0;i<2;i++){vec2 d=p-(i==0?uP1:uP2);float r=length(d);if(r>${GU.od.toFixed(3)}&&r<${GU.do.toFixed(3)}){float f=(ka(d,r)-uA.y)*s*r,nn=n2(vec2(r*42.,uA.y*2.+float(i)*5.)),w=.003+.007*nn;if(f>.0035&&f<.026)c.b=1.2;else if(f>-.012&&f<=.0035&&c.b>.5)c.b=1.1;f-=.016;if(abs(f)<w)c.a=max(c.a,smoothstep(.4,.85,nn)*(.3+.4*n2(vec2(r*160.,uA.y*3.)))*sqrt(max(0.,1.-f*f/(w*w))));}
         float a=ka(d,r),u=max(exp(-pow((r-${(GU.do + .005).toFixed(3)})*(170.-105.*uGr),2.))*step(0.,a)*step(a,${W.a1.toFixed(3)}),exp(-pow(((a-${W.a1.toFixed(3)})*r-.007)*(170.-105.*uGr),2.))*step(${GU.od.toFixed(3)},r)*step(r,${GU.do.toFixed(3)}));float q=u*smoothstep(.5,.85,n2(ro(p)*21.)*.65+n2(ro(p)*64.)*.35+uGr*.3)*(.75+.3*uGr);if(c.r<q&&abs(a-uA.y)<.12&&pole(p,i==0?uP2:uP1)<.5)c.r=min(q,c.r+uDt*.9);}}
       gl_FragColor=c;}` }); this.q = new THREE.Mesh(g, this.upd); this.q.frustumCulled = false; this.qs.add(this.q); for (let i = 0; i < (ASFALT ? 0 : (side ? 420 : 1300) * (TEL ? .4 : 1)); i++) this.add(GX + Math.random() * GW, Math.random() * GH, (this.side ? .0006 : .0008) + Math.random() ** 4 * (this.side ? .0017 : .0042));
  }
  /** ile sniegu pada: 1 = zwykle, ustawiane suwakiem */ moc = 1;
  add(x: number, y: number, r: number) { if (this.n >= N) return; const i = this.n++; this.x[i] = x; this.y[i] = y; this.r[i] = r; this.vx[i] = this.vy[i] = 0; this.tr[i] = 0; this.st[i] = .7 + Math.random() * .7; }
  private del(i: number) { const l = --this.n; for (const a of [this.x, this.y, this.r, this.vx, this.vy, this.tr, this.st]) a[i] = a[l]; }
  private mel: number[][] = [];
  /** Bryla sniegu uderza w szybe: x,y w metrach szyby, R promien, k sila */
  splat(x: number, y: number, R: number, k: number) { if (ASFALT) return; if (this.pend.length < 12) { this.pend.push([x, y, R, k]); if (this.mel.length < 160) this.mel.push([x, y, R, 1.2 + R * 160 + Math.random() * 3]); } if (this.n < 2200) for (let i = Math.min(4, R / .009 + Math.random() | 0); i > 0; i--) this.add(x + (Math.random() - .5) * R * 3, y + (Math.random() - .5) * R * 3, (this.side ? .0006 : .0009) + Math.random() * (this.side ? .0012 : .002)); }
  /** v m/s, ay boczne przeciazenie, ang kat piora teraz, on czy pioro sie rusza */
  step(dt: number, r: THREE.WebGLRenderer, v: number, ay: number, ax: number, ang: number, on: boolean, t: number) { const T0 = performance.now();
    // nowe krople: topniejace platki; szybciej = wiecej
    this.rain += (ASFALT ? 0 : dt) * (this.side ? 9 + v * 1.6 : 60 + v * 9) * Math.min(3, this.moc); while (this.rain > 1) { this.rain--; this.add(GX + Math.random() * GW, Math.random() * GH, (this.side ? .0005 : .0007) + Math.random() ** 5 * (this.side ? .0017 : .0036)); }
    const { p1, p2 } = this.W, a0 = Math.min(ang, this.lastA), a1 = Math.max(ang, this.lastA), dir = Math.sign(ang - this.lastA), C = this.cells; C.fill(-1);
    // przyklejone grudki po chwili topia sie w krople; starte pioro zabiera
    for (let i = this.mel.length - 1; i >= 0; i--) { const m = this.mel[i]; let del = false; if (on && dir) for (const p of [p1, p2]) { const dx = m[0] - p.x, dy = m[1] - p.y, l = Math.hypot(dx, dy), a = Math.atan2(dy, dx) - GU.z / l; if (l < GU.do && l > GU.od && a >= a0 - .02 && a <= a1 + .02) del = true; } if (!del && (m[3] -= dt * (.5 + this.heat * .5)) < 0) { del = true; this.add(m[0], m[1] - m[2] * .6, clamp(m[2] * .3, .0012, .0042)); } if (del) { this.mel[i] = this.mel[this.mel.length - 1]; this.mel.pop(); } }
    for (let i = this.n - 1; i >= 0; i--) {
      let R = this.r[i]; const mm = R * 1000, lift = Math.min(36, v * v * .05) * (.75 + .5 * this.y[i] / GH);
      // sily na jednostke masy: grawitacja wzdluz szyby (~4.2), nawiew od pedu, bezwladnosc
      const fy = this.side ? -6.2 + lift * .12 : -4.2 + lift - ax * .4, fx = this.side ? Math.min(24, v * v * .024) * (.7 + .5 * this.st[i]) + ax * .6 : this.x[i] / .7 * lift * .5 - ay * .75, F = Math.hypot(fx, fy), hold = this.st[i] * 4.2 / (mm * mm + .25) / (1 + v * .035);
      if (F > hold || Math.hypot(this.vx[i], this.vy[i]) > .004) { const drag = 26 / (.35 + mm * .55), wob = Math.sin(this.y[i] * 190 + this.st[i] * 60) * .9; this.vx[i] += ((fx + wob * Math.min(1, Math.abs(this.vy[i]) * 14)) * .5 - this.vx[i] * drag) * dt; this.vy[i] += (fy * .5 - this.vy[i] * drag) * dt; if (F < hold * .55) { this.vx[i] *= .9; this.vy[i] *= .9; } }
      const s = Math.hypot(this.vx[i], this.vy[i]); this.x[i] += this.vx[i] * dt; this.y[i] += this.vy[i] * dt; this.tr[i] += s * dt;
      if (this.tr[i] > .007 + this.st[i] * .009 && R > .0014) { this.tr[i] = 0; this.add(this.x[i] - this.vx[i] / s * R, this.y[i] - this.vy[i] / s * R, R * (.22 + Math.random() * .2)); this.r[i] = R *= .982; }   // slad z drobnych kropelek
      this.r[i] = R -= dt * .000016 * (1 + v * .06);
      if (this.side) { if (this.x[i] > GX + GW) this.x[i] -= GW; else if (this.x[i] < GX) this.x[i] += GW; }
      let gone = R < .00045 || this.x[i] < GX || this.x[i] > GX + GW || this.y[i] < -.02 || this.y[i] > GH + .01;
      if (on && dir && !gone) for (const p of [p1, p2]) { const dx = this.x[i] - p.x, dy = this.y[i] - p.y, l = Math.hypot(dx, dy); if (l < GU.od || l > GU.do) continue; const a = Math.atan2(dy, dx) - GU.z / l; if (a >= a0 - .004 / l && a <= a1 + .004 / l) { // pioro zbiera wode; czesc zostaje na krancu ruchu
        gone = true; if (Math.random() < .05 && l > GU.do * .9) { const e = ang + dir * .02, q = GU.do + .008; this.add(p.x + Math.cos(e) * q, p.y + Math.sin(e) * q, .0018); } break; } }
      if (gone) { this.del(i); continue; }
      const cx = clamp((this.x[i] - GX) / GW * 96, 0, 95) | 0, cy = clamp(this.y[i] / GH * 60, 0, 59) | 0, k = cy * 96 + cx, j = C[k]; if (j >= 0 && j < this.n && j !== i) { const d = Math.hypot(this.x[i] - this.x[j], this.y[i] - this.y[j]); if (d < (R + this.r[j]) * .95) { const b = this.r[i] > this.r[j] ? i : j, o = b === i ? j : i; this.r[b] = Math.min(.0062, Math.cbrt(this.r[b] ** 3 + this.r[o] ** 3)); this.r[o] = 0; } } C[k] = i;
    }
    for (let i = 0; i < this.n; i++) { const s = Math.hypot(this.vx[i], this.vy[i]), a = s > .003 ? Math.atan2(this.vy[i], this.vx[i]) : 1.57, e = 1 + Math.min(1.1, s * 7) + (s < .003 ? .1 : 0), R = this.r[i]; this.m.makeRotationZ(a); this.m.scale(new THREE.Vector3(R * e, R / Math.sqrt(e), this.st[i])); this.m.setPosition(this.x[i], this.y[i], 0); this.im.setMatrixAt(i, this.m); } this.im.count = this.n; this.im.instanceMatrix.needsUpdate = true;
    const c0 = new THREE.Color(), al = r.getClearAlpha(); r.getClearColor(c0); r.setClearColor(0x808000, 0); r.setRenderTarget(this.drops); r.clear(); r.render(this.sc, this.cam); r.setClearColor(c0, al);
    const u = this.upd.uniforms; u.tP.value = this.cov[this.cur].texture; u.uDt.value = dt; u.uGr.value = this.gruz; if (on) this.gruz = Math.max(0, this.gruz - dt * .3); u.uA.value.set(this.lastA, ang); u.uOn.value = on && dir ? 1 : 0; u.uWind.value = smooth(12, 35, v); u.uHeat.value = this.heat; u.uFall.value = ASFALT ? 0 : (this.side ? .05 : .12 + 1.5 * smooth(5, 26, v)) * this.moc * (this.moc > 1 ? 1.5 - .5 / this.moc : 1); u.uT.value = t % 600; u.uN.value = this.pend.length; this.pend.forEach((p, i) => u.uS.value[i].set(p[0], p[1], p[2], p[3])); this.pend.length = 0; this.cur ^= 1; r.setRenderTarget(this.cov[this.cur]); r.render(this.qs, this.cam); u.uIni.value = 0; this.lastA = ang; void lerp; this.ms += (performance.now() - T0 - this.ms) * .05;
  }
  get coverage() { return this.cov[this.cur].texture; }
}
