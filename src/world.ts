// Swiat wzdluz drogi: snieg z koleinami, las, latarnie, znaki, paliki. Kawalki po 40 m budowane na biezaco.
import * as THREE from 'three'; import { ASFALT, TEL } from './auto';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { LIGHT, U, NL } from './glsl';
import { HALF, Road } from './road';
import { Odlamki, Slady } from './pyl';
import { clamp, lerp, noise2, rng, smooth } from './util';
const LEN = 40, AHEAD = ASFALT ? 9 : TEL ? 4 : 7, BACK = 2, DS = TEL ? 1.6 : .8;
export interface Lamp { x: number; y: number; z: number; s: number; col: THREE.Color; flick: number; dead?: boolean; /** swiatlo jadacego auta: bez mapy cienia */ bez?: boolean }
export interface Solid { x: number; z: number; r: number; kind: 'tree' | 'post' | 'lamp' | 'sign' | 'bush'; down?: boolean; mesh?: THREE.InstancedMesh[]; id?: number; s: number; lamp?: Lamp; g?: THREE.Group }
interface Chunk { i: number; g: THREE.Group; solids: Solid[]; lamps: Lamp[]; geo: THREE.BufferGeometry; sg: THREE.Group }
const LAT: number[] = (() => { const a: number[] = []; let d = 0; while (d < 7.2) { a.push(d); d += TEL ? .22 : .17; } while (d < 11) { a.push(d); d += TEL ? .55 : .42; } const M = ASFALT ? 330 : 130; while (d < M) { a.push(d); d *= 1.22; } a.push(M); return [...a.slice(1).reverse().map(x => -x), ...a]; })();
const VS = (extra = '') => /* glsl */`varying vec3 vP,vN;varying vec2 vUv;${extra}`;
function mat(name: string, vs: string, fs: string, u: Record<string, THREE.IUniform>, o: THREE.ShaderMaterialParameters = {}) { return new THREE.ShaderMaterial({ name, uniforms: { ...U, ...u }, vertexShader: vs, fragmentShader: (['snieg', 'slady', 'dom', 'slupek'].includes(name) ? '#define SHADOWS\n' : '') + LIGHT + fs, ...o }); }
const TILE = TEL ? 384 : 768;
const INST = /* glsl */`mat4 im=mat4(1.);\n#ifdef USE_INSTANCING\nim=instanceMatrix;\n#endif\n`;
export class World {
  shScene = new THREE.Scene(); shRT = new THREE.WebGLRenderTarget(TILE * 4, TILE * 2, { type: THREE.HalfFloatType, format: THREE.RedFormat, magFilter: THREE.NearestFilter, minFilter: THREE.NearestFilter }); private shU = { uLp: { value: new THREE.Vector3() }, tG: { value: null as THREE.Texture | null } }; private shCam = new THREE.Camera(); private shL: (Lamp | null)[] = new Array(NL).fill(null);
  private shMat = (al: boolean) => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: this.shU, vertexShader: 'uniform vec3 uLp;varying vec3 vD;varying vec2 vUv;void main(){vec3 p=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz-uLp;vD=p;vUv=uv;gl_Position=vec4(p.x/3.7,p.z/3.7,(length(p)/120.*2.-1.)*-p.y,-p.y);}', fragmentShader: `varying vec3 vD;varying vec2 vUv;uniform sampler2D tG;void main(){${al ? 'if(texture2D(tG,vUv).a<.35)discard;' : ''}gl_FragColor=vec4(length(vD),0.,0.,1.);}` }); private shA = this.shMat(true); private shB = this.shMat(false);
  /** Kazda latarnia dostaje raz policzona mape cieni drzew; najwyzej jedna na klatke */
  shadows(r: THREE.WebGLRenderer, slots: (Lamp | null)[]) { U.tSh.value = this.shRT.texture; let done = false; for (let i = 0; i < NL; i++) { const l = slots[i]; if (l === this.shL[i] || l?.bez && !this.shL[i]) { if (l?.bez) U.uShT.value[i] = -1; continue; } U.uShT.value[i] = -1; if (!l || l.bez) { this.shL[i] = null; continue; } const c = Math.floor(l.s / LEN); if (done || !this.chunks.has(c) || !(this.chunks.has(c + 1) || c + 1 > Math.max(...this.chunks.keys()))) continue; done = true; this.shL[i] = l; for (const k of this.chunks.values()) k.sg.visible = Math.abs(k.i - c) < 2; this.shU.uLp.value.set(l.x, l.y, l.z); const o = this.shRT, x = i % 4 * TILE, y = (i >> 2) * TILE, cc = new THREE.Color(), ca = r.getClearAlpha(); r.getClearColor(cc); o.viewport.set(x, y, TILE, TILE); o.scissor.set(x, y, TILE, TILE); o.scissorTest = true; r.setClearColor(new THREE.Color(500, 500, 500), 1); r.setRenderTarget(o); r.clear(); r.render(this.shScene, this.shCam); r.setRenderTarget(null); r.setClearColor(cc, ca); U.uShT.value[i] = i; } }
  /** Cienie od slonca: jedna duza mapa wokol auta, odswiezana co kilkanascie metrow */
  private sunRT?: THREE.WebGLRenderTarget; private sunC = new THREE.Vector3(1e9, 0, 0); private sunN = -1; private sunM: THREE.ShaderMaterial[] = [];
  sun(r: THREE.WebGLRenderer, x: number, y: number, z: number, cam: THREE.Vector3) {
    if (!this.sunRT) { this.sunRT = new THREE.WebGLRenderTarget(3072, 3072, { type: THREE.HalfFloatType, format: THREE.RedFormat, magFilter: THREE.NearestFilter, minFilter: THREE.NearestFilter }); U.tSun.value = this.sunRT.texture; this.sunM = [true, false].map(al => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: this.shU, vertexShader: 'uniform vec3 uLp;varying float vD;varying vec2 vUv;void main(){vec3 S=normalize(vec3(.46,.76,.46)),A=vec3(.70710678,0.,-.70710678),B=cross(S,A),p=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz-uLp;vD=dot(p,S);vUv=uv;gl_Position=vec4(dot(p,A)/90.,dot(p,B)/90.,-vD/250.,1.);}', fragmentShader: `varying float vD;varying vec2 vUv;uniform sampler2D tG;void main(){${al ? 'if(texture2D(tG,vUv).a<.35)discard;' : ''}gl_FragColor=vec4(vD,0.,0.,1.);}` })); }
    const n = [...this.chunks.keys()].reduce((a, b) => a + b * 31 + 7, 0); if (Math.hypot(x - this.sunC.x, z - this.sunC.z) > 14 || n !== this.sunN) { this.sunN = n; this.sunC.set(x, y, z); this.shU.uLp.value.copy(this.sunC); for (const k of this.chunks.values()) { k.sg.visible = true; k.sg.traverse(o => { const m = o as THREE.Mesh; if (m.isMesh) m.material = this.sunM[m.material === this.shA || m.material === this.sunM[0] ? 0 : 1]; }); }
      const cc = new THREE.Color(), ca = r.getClearAlpha(); r.getClearColor(cc); r.setClearColor(new THREE.Color(-500, 0, 0), 1); r.setRenderTarget(this.sunRT); r.clear(); r.render(this.shScene, this.shCam); r.setRenderTarget(null); r.setClearColor(cc, ca); }
    U.uSunO.value.copy(cam).sub(this.sunC); }
  root = new THREE.Group(); chunks = new Map<number, Chunk>(); road!: Road; solids: Solid[] = []; lamps: Lamp[] = []; ready: Promise<unknown>;
  private snow: THREE.ShaderMaterial; private bough: THREE.ShaderMaterial; private bark: THREE.ShaderMaterial; private metal: THREE.ShaderMaterial; private sign: THREE.ShaderMaterial; private post!: THREE.ShaderMaterial; private house!: THREE.ShaderMaterial; private houseG!: THREE.BufferGeometry; private broken = new Map<string, number>(); private bulb: THREE.ShaderMaterial;
  private trees: { trunk: THREE.BufferGeometry; crown: THREE.BufferGeometry }[] = []; private lampG: THREE.BufferGeometry; private bulbG: THREE.BufferGeometry; private signG: THREE.BufferGeometry; private stakeG: THREE.BufferGeometry; private drift: THREE.ShaderMaterial; bits: Odlamki; slady: Slady; puff: (x: number, y: number, z: number, n: number) => void = () => { };
  constructor(aniso: number) {
    const L = new THREE.TextureLoader(), wait: Promise<unknown>[] = [];
    const tex = (f: string, srgb = false) => { let ok: (x: unknown) => void; wait.push(new Promise(r => ok = r)); const t = L.load((TEL ? 'tex_t/' : 'tex/') + f, () => ok(0), undefined, () => ok(0)); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
    const T = { a: tex(ASFALT ? 'clean_asphalt_Diffuse.jpg' : 'snow_02_Diffuse.jpg', true), n: tex(ASFALT ? 'clean_asphalt_nor_gl.jpg' : 'snow_02_nor_gl.jpg'), fn: tex(ASFALT ? 'leafy_grass_nor_gl.jpg' : 'snow_field_aerial_nor_gl.jpg'), fa: tex(ASFALT ? 'leafy_grass_Diffuse.jpg' : 'snow_field_aerial_Diffuse.jpg', true), b: tex('pine_bark_Diffuse.jpg', true), bn: tex('pine_bark_nor_gl.jpg'), g: tex('galaz.png', true) };
    T.g.wrapS = T.g.wrapT = THREE.ClampToEdgeWrapping; this.ready = Promise.all(wait); this.shU.tG.value = T.g; this.bits = new Odlamki(this.root); this.slady = new Slady((v, f) => mat('slady', v, f, {})); this.root.add(this.slady.mesh);
    // zamiec przyziemna: smugi sniegu gnane wiatrem tuz nad droga
    this.drift = mat('zawieja', `attribute vec3 tangent3;varying vec3 vP;varying vec2 vUv;uniform float uH;void main(){vec3 p=position+vec3(0.,uH,0.);vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;vUv=uv;gl_Position=projectionMatrix*viewMatrix*w;}`, `varying vec3 vP;varying vec2 vUv;uniform float uH;float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}void main(){float d=length(vP);if(d>75.)discard;vec2 q=vUv;float gust=.35+.65*n2(vec2(q.y*.02-uTime*.22,uTime*.13));vec2 w=vec2(q.x-uTime*(3.4+uH*6.),q.y*.8-uTime*1.7);w.y+=n2(w*.35)*2.2;float n=n2(w*vec2(.42,1.9))*.55+n2(w*vec2(1.3,5.2)+7.)*.3+n2(w*vec2(4.,13.))*.25;float a=smoothstep(.56,.98,n*(.72+.45*gust))*gust*(.62-uH*1.4);a*=smoothstep(75.,30.,d)*smoothstep(.6,2.2,d);gl_FragColor=vec4(litAir(vP)*.62,a);}`, { uH: { value: .07 } }, { transparent: true, depthWrite: false });
    this.snow = mat('snieg', VS('varying vec4 vT;varying float vRut;') + /* glsl */`attribute vec3 tangent3;attribute float rut;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normal;vT=vec4(tangent3,0.);vRut=rut;vUv=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,
      VS('varying vec4 vT;varying float vRut;') + /* glsl */`uniform sampler2D tA,tN,tFN,tFA;float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
#ifdef LATO
      // sucha szosa: asfalt, wyslizgane pasy pod kolami, linie, zwirowe pobocze, laka
      void main(){float dist=length(vP);vec3 N=normalize(vN),T=normalize(vT.xyz-N*dot(N,vT.xyz)),B=cross(T,N);float x=vUv.x,y=vUv.y,ax=abs(x),e=ax+(ns(vec2(y*3.1,x*.5))-.5)*.05+(ns(vec2(y*13.,x*3.))-.5)*.035;
       float gr=smoothstep(4.35,5.0,ax+(ns(vUv*vec2(1.7,1.2))-.5)*.9),as=1.-smoothstep(3.58,3.64,e);float big=ns(vUv*.07)*.6+ns(vUv*.31)*.4;
       vec3 A=texture2D(tA,vUv*.4).rgb,G1=texture2D(tFA,vUv*.5).rgb,G2=texture2D(tFA,vUv.yx*.13+.37).rgb;vec3 an=texture2D(tN,vUv*.4).xyz*2.-1.,gn=texture2D(tFN,vUv*.5).xyz*2.-1.;
       float ga=dot(A,vec3(.333));vec3 road=mix(vec3(ga),A,.35)*vec3(.62,.63,.66)*(.82+.36*big);float w=exp(-pow((abs(ax-1.75)-.74)/.3,2.));road*=1.-.16*w;road*=1.-.3*smoothstep(.62,.8,ns(vec2(x*1.3+9.,y*.05)))*smoothstep(.45,.6,ns(vec2(x*.8,y*.021+4.)));
       // spojenie dwoch pasow i latane pekniecia
       road*=1.-.35*smoothstep(.012,.0,abs(x-.16-.02*sin(y*1.7)))*smoothstep(40.,10.,dist);
       float fw=max(fwidth(x),.004),wear=.72+.28*ns(vUv*9.);float ln=smoothstep(.06+fw,.06-fw*.2,abs(ax-3.32));float ds=step(fract(y/10.),.4);ln=max(ln,smoothstep(.06+fw,.06-fw*.2,ax)*ds);road=mix(road,vec3(.62,.62,.6),ln*wear*.92);
       vec3 k1=texture2D(tA,vUv.yx*1.3).rgb;float kq=dot(k1,vec3(.333));vec3 grit=mix(vec3(.12,.1,.08),vec3(.4,.36,.3),smoothstep(.02,.32,kq))*(.75+.4*big);
       vec3 gras=mix(G1,G2,.45);gras=mix(gras,gras*vec3(.5,.93,.34),.85)*mix(.72,1.12,ns(vUv*.11+3.))*mix(.85,1.15,ns(vUv*1.9));gras*=.95;
       vec3 alb=mix(mix(grit,road,as),gras,gr);vec2 nn=mix(mix((texture2D(tN,vUv.yx*1.3).xy*2.-1.)*1.3,an.xy*.55,as),gn.xy*1.1,gr)*smoothstep(90.,15.,dist);N=normalize(N+T*nn.x+B*nn.y);
       float ca=max(podAutem(vP,.35),podAutem(vP,.95)*.9);vec3 c=lit(vP,N,alb,mix(.8,.5,as),mix(.02,.1,as*(1.-ln*.5)),mix(.05,.35,gr));c*=1.-.72*ca;c*=1.-.6*podAutem(vP,0.);gl_FragColor=vec4(c,1.);}
#else
      void main(){float dist=length(vP);vec3 N=normalize(vN),T=normalize(vT.xyz-N*dot(N,vT.xyz)),B=cross(T,N);
       vec3 n1=texture2D(tN,vUv*.42).xyz*2.-1.,n2=texture2D(tFN,vUv*.085+.3).xyz*2.-1.,n3=texture2D(tN,vUv*vec2(1.7,.55)+.17).xyz*2.-1.;
       float packd=clamp(vRut,0.,1.);vec2 nn=n1.xy*mix(.5,.22,packd)+n2.xy*mix(.38,.45,packd)+n3.xy*mix(.15,.28,packd);
       float bk=smoothstep(3.1,3.8,abs(vUv.x))*smoothstep(8.5,4.6,abs(vUv.x));vec2 e=vec2(.03,0.);
       #define CL(p) (ns(p*3.1)*.5+ns(p*7.7+3.)*.32+ns(p*19.)*.18)
       float c0=CL(vUv);vec2 cg=vec2(CL(vUv+e)-c0,CL(vUv+e.yx)-c0)/e.x;nn-=cg*mix(.012,.04,bk)*smoothstep(60.,12.,dist);
       vec2 wq=vec2(vUv.x*.55+vUv.y*.22,vUv.y*1.25);float w0=ns(wq*2.6);nn.y-=(ns((wq+vec2(0.,.05))*2.6)-w0)*.35*(1.-packd)*smoothstep(3.6,6.,abs(vUv.x))*smoothstep(45.,10.,dist);
       N=normalize(N+T*nn.x+B*nn.y);float occ=mix(1.,.82+.36*c0,.15+.4*bk);
       vec3 alb=texture2D(tA,vUv*.42).rgb*.45+texture2D(tFA,vUv*.085).rgb*.55;float g=dot(alb,vec3(.333));alb=mix(alb,vec3(g),.6)*1.42;alb=mix(vec3(.92,.925,.935),alb,mix(.16,.34,packd));
       float dirt=packd*(.35+.65*smoothstep(.35,.7,texture2D(tFA,vUv*vec2(.31,.06)).g));alb=min(alb,vec3(.97));alb=mix(alb,vec3(.72,.725,.735),dirt*.36);
       {float y=vUv.y,md=6.28318/1000.;float tr=0.;for(int k=0;k<2;k++){float c=k==0?-1.72+.22*sin(y*md*9.)+.12*sin(y*md*31.):1.7+.25*sin(y*md*7.+2.)+.1*sin(y*md*27.+1.);float x=abs(abs(vUv.x-c)-.74);float w=smoothstep(.13,.07,x);float fade=smoothstep(.3,.62,ns(vec2(y*.11,float(k)*9.+3.)));float tread=.72+.28*smoothstep(.25,.4,abs(fract(y*9.+vUv.x*5.*float(1-2*k))-.5));tr+=w*fade*mix(tread,.86,smoothstep(8.,26.,dist))+smoothstep(.05,.0,abs(x-.15))*-.25*fade;}alb*=1.-.15*tr*smoothstep(75.,20.,dist);}alb*=occ;vec3 c=lit(vP,N,alb,mix(.75,.42,packd),mix(.03,.09,packd),mix(.62,.4,packd));
       // iskrzenie krysztalkow
       if(dist<26.){vec2 q=vUv*55.;vec2 id=floor(q);uvec2 u2=uvec2(ivec2(id)+65536)*uvec2(1597334673u,3812015801u);uint u1=(u2.x^u2.y)*1597334673u;u1^=u1>>15;u1*=2246822519u;u1^=u1>>13;float h=float(u1>>8)/16777216.;float s=step(.985,h)*pow(max(0.,sin(h*900.+dot(normalize(vP),vec3(41.,67.,53.)))),24.);vec2 f=fract(q)-.5;c+=litAir(vP)*s*smoothstep(.35,.05,length(f))*3.*smoothstep(26.,8.,dist)*(1.-packd*.7);}
       gl_FragColor=vec4(c,1.);}
#endif
`, { tA: { value: T.a }, tN: { value: T.n }, tFN: { value: T.fn }, tFA: { value: T.fa } });
    this.bough = mat('galezie', VS('varying float vD;') + /* glsl */`uniform float uTime;void main(){${INST}vec4 p=im*vec4(position,1.);float ph=im[3].x*.7+im[3].z*.9;float a=smoothstep(2.,16.,position.y);p.x+=sin(uTime*1.3+ph)*.16*a+sin(uTime*3.1+position.y*1.7+ph)*.018;p.z+=cos(uTime*1.1+ph)*.1*a;vec4 w=modelMatrix*p;vP=w.xyz;vN=normalize(mat3(im)*normal);vD=1.-uv.y;vUv=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,
      VS('varying float vD;') + /* glsl */`uniform sampler2D tG;void main(){if(length(vP)<1.6+1.2*h21(floor(gl_FragCoord.xy)))discard;vec4 t=texture2D(tG,vUv);float m=length(vP);float th=mix(.4,.22,smoothstep(10.,60.,m));float al=clamp((t.a-th)/max(fwidth(t.a),.0001)+.5,0.,1.);if(al<.05)discard;vec3 N=normalize(vN);if(dot(N,vP)>0.)N=normalize(N*vec3(-.3,1.,-.3));
       vec3 tb=texture2D(tG,vUv,2.2).rgb;float mid=1.-abs(fract(vUv.x*2.)-.5)*2.;float sw=smoothstep(.22,1.05,dot(tb,vec3(.42))+.5*mid*smoothstep(1.,.15,vD)+.16*smoothstep(.2,.9,N.y));vec3 nd=mix(t.rgb,tb,.6)*.8+vec3(.034,.042,.036);
#ifdef LATO
sw=0.;{float q=dot(tb,vec3(.333));nd=mix(vec3(.022,.05,.012),vec3(.085,.15,.04),smoothstep(.02,.5,q))*(.8+.5*vD);}
#endif
vec3 alb=mix(nd,vec3(.84,.88,.94),sw*.78);vec3 c=lit(vP,N,alb,.9,.0,.85);c*=.42+.58*smoothstep(1.05,.3,vD);gl_FragColor=vec4(c,al);}`, { tG: { value: T.g } }, { side: THREE.DoubleSide, alphaToCoverage: true });
    this.bark = mat('kora', VS() + /* glsl */`void main(){${INST}vec4 w=modelMatrix*(im*vec4(position,1.));vP=w.xyz;vN=normalize(mat3(im)*normal);vUv=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,
      VS() + /* glsl */`uniform sampler2D tB,tBN;void main(){vec3 N=normalize(vN),T=normalize(cross(vec3(0,1,0),N));vec3 n=texture2D(tBN,vUv).xyz*2.-1.;N=normalize(N+T*n.x*1.1+vec3(0,1,0)*n.y*.8);vec3 a=texture2D(tB,vUv).rgb*.8;
       float s=smoothstep(.45,.75,n.x*.4+.5*dot(N,normalize(vec3(.8,.1,.5)))+.55*(texture2D(tBN,vUv*2.3+.37).x-.3));
#ifdef LATO
s=0.;
#endif
a=mix(a,vec3(.75,.79,.84),s*.8);gl_FragColor=vec4(lit(vP,N,a,.95,.0,.1),1.);}`, { tB: { value: T.b }, tBN: { value: T.bn } });
    this.metal = mat('metal', VS() + /* glsl */`void main(){${INST}vec4 w=modelMatrix*(im*vec4(position,1.));vP=w.xyz;vN=normalize(mat3(im)*normal);vUv=uv;gl_Position=projectionMatrix*viewMatrix*w;}`, VS() + /* glsl */`void main(){vec3 N=normalize(vN);vec3 a=mix(vec3(.13,.14,.15),vec3(.75,.78,.82),smoothstep(.55,.9,N.y));
#ifdef LATO
a=vec3(.3,.31,.32);
#endif
gl_FragColor=vec4(lit(vP,N,a,.5,.25,0.),1.);}`, {});
    this.bulb = mat('zarowka', VS() + `varying vec3 vC;void main(){${INST}\n#ifdef USE_INSTANCING_COLOR\nvC=instanceColor;\n#else\nvC=vec3(1.);\n#endif\nvec4 w=modelMatrix*(im*vec4(position,1.));vP=w.xyz;vN=normal;vUv=uv;gl_Position=projectionMatrix*viewMatrix*w;}`, VS('varying vec3 vC;') + `void main(){gl_FragColor=vec4(vC*.55,1.);}`, {});
    // folia odblaskowa: swieci mocno w reflektorach
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128; const x = cv.getContext('2d')!; x.fillStyle = '#e9e9e9'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#c8101c'; x.fillRect(0, 0, 128, 9); x.fillRect(0, 119, 128, 9); x.fillRect(0, 0, 9, 128); x.fillRect(119, 0, 9, 128); x.fillStyle = '#c8101c'; for (const o of [0]) { x.beginPath(); x.moveTo(74 + o, 14); x.lineTo(114 + o, 14); x.lineTo(70 + o, 64); x.lineTo(114 + o, 114); x.lineTo(74 + o, 114); x.lineTo(28 + o, 64); x.fill(); } x.fillStyle = '#d6d6d6'; x.fillRect(128, 0, 128, 128); x.fillStyle = '#c33a10'; x.fillRect(128, 0, 128, 60);
    const st = new THREE.CanvasTexture(cv); st.colorSpace = THREE.SRGBColorSpace; st.anisotropy = 8;
    this.sign = mat('znak', VS('varying float vK;') + /* glsl */`void main(){${INST}vec4 w=modelMatrix*(im*vec4(position,1.));vP=w.xyz;vN=normalize(mat3(im)*normal);vUv=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,
      VS('varying float vK;') + /* glsl */`uniform sampler2D tS;void main(){vec3 a=texture2D(tS,vUv).rgb;float back=gl_FrontFacing?1.:0.;vec3 N=normalize(vN)*(back*2.-1.);vec3 c=lit(vP,N,mix(vec3(.2),a,back),.5,.05,.1);float r2=dot(vP-uHP,vP-uHP);c+=a*back*headC*(beam(vP)+uHI*.012)*2600./(r2+300.)*max(0.,-dot(N,normalize(vP)))*exp(-sqrt(r2)*uFog);gl_FragColor=vec4(c,1.);}`, { tS: { value: st } }, { side: THREE.DoubleSide });
    this.trees = [0, 1, 2, 3].map(i => this.makeTree(i));
    const pole = (r0: number, r1: number, h: number) => new THREE.CylinderGeometry(r0, r1, h, 9).translate(0, h / 2, 0);
    this.lampG = mergeGeometries([pole(.055, .1, 7.7), new THREE.CylinderGeometry(.035, .045, 2, 7).rotateZ(-1.42).translate(.98, 7.83, 0), new THREE.BoxGeometry(.72, .13, .26).translate(2.1, 8.0, 0), new THREE.CylinderGeometry(.13, .16, .5, 9).translate(0, .25, 0)])!;
    this.bulbG = new THREE.BoxGeometry(.5, .05, .18).translate(2.12, 7.92, 0);
    const uvSet = (g: THREE.BufferGeometry, a: number, b: number) => { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, lerp(a, b, u.getX(i))); return g; };
    this.signG = mergeGeometries([uvSet(new THREE.PlaneGeometry(.62, .62), 0, .5).translate(0, 1.55, .035), uvSet(new THREE.CylinderGeometry(.028, .028, 1.9, 6).translate(0, .75, 0).toNonIndexed().toNonIndexed() as THREE.BufferGeometry, .9, .95)].map(g => g.index ? g.toNonIndexed() : g))!;
    const post = (() => { const w = [.062, .056, .034], P: number[] = [], U: number[] = [], prof = [[-.06, -.03], [-.045, -.045], [.045, -.045], [.06, -.03], [.03, .05], [0, .062], [-.03, .05]], H = 1.02, top = (z: number) => H + z * .55, tri = (a: number[], b: number[], c: number[], u: number[][]) => { P.push(...a, ...b, ...c); U.push(...u.flat()); }; void w;
      const Y = [0, .3, .62, .70, .74, .88, .92, 1]; for (let i = 0; i < prof.length; i++) { const p = prof[i], q = prof[(i + 1) % prof.length]; for (let k = 0; k < Y.length - 1; k++) { const y = (z: number, t: number) => t * top(z), A = [p[0], y(p[1], Y[k]), -p[1]], B = [q[0], y(q[1], Y[k]), -q[1]], C = [q[0], y(q[1], Y[k + 1]), -q[1]], D = [p[0], y(p[1], Y[k + 1]), -p[1]], v0 = Y[k], v1 = Y[k + 1], u0 = (p[0] + .06) / .12, u1 = (q[0] + .06) / .12; tri(A, B, C, [[u0, v0], [u1, v0], [u1, v1]]); tri(A, C, D, [[u0, v0], [u1, v1], [u0, v1]]); } } for (let i = 1; i < prof.length - 1; i++) { const t = (p: number[]) => [p[0], top(p[1]), -p[1]]; tri(t(prof[0]), t(prof[i]), t(prof[i + 1]), [[.1, .02], [.2, .02], [.2, .04]]); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.computeVertexNormals(); return g; })(); this.stakeG = post;
    // dom: sciany z deskami i oknami, dach ze sniegiem, komin; x+ patrzy na droge
    { const roof = new THREE.BufferGeometry(), a = 3.7, b = 4.9, y0 = 2.75, y1 = 5.6, th = .32, P: number[] = [], quad = (...v: number[][]) => { for (const i of [0, 1, 2, 0, 2, 3]) P.push(...v[i]); }; for (const s of [1, -1]) { const f = (v: number[][]) => quad(...(s > 0 ? v : v.reverse())); f([[s * a, y0, b], [s * a, y0, -b], [0, y1, -b], [0, y1, b]]); f([[s * a, y0 - th, b], [s * a, y0 - th, -b], [s * a, y0, -b], [s * a, y0, b]]); f([[0, y1 - th, b], [s * a, y0 - th, b], [s * a, y0, b], [0, y1, b]]); f([[s * a, y0 - th, -b], [0, y1 - th, -b], [0, y1, -b], [s * a, y0, -b]]); } roof.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); roof.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); roof.computeVertexNormals(); const gab = new THREE.BufferGeometry(); gab.setAttribute('position', new THREE.Float32BufferAttribute([-3.2, 2.9, 4.5, 3.2, 2.9, 4.5, 0, 5.3, 4.5, 3.2, 2.9, -4.5, -3.2, 2.9, -4.5, 0, 5.3, -4.5], 3)); gab.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(12), 2)); gab.computeVertexNormals(); this.houseG = mergeGeometries([new THREE.BoxGeometry(6.4, 3.4, 9).translate(0, 1.2, 0).toNonIndexed(), new THREE.BoxGeometry(.7, 1.7, .7).translate(-1.2, 5.4, 1.6).toNonIndexed(), roof, gab])!; }
    this.house = mat('dom', VS('varying vec3 vO;varying float vI;') + `void main(){${INST}vec4 w=modelMatrix*(im*vec4(position,1.));vP=w.xyz;vN=normalize(mat3(im)*normal);vO=position;vI=fract(sin(im[3].x*12.9+im[3].z*7.7)*437.5);vUv=normal.xz;gl_Position=projectionMatrix*viewMatrix*w;}`, VS('varying vec3 vO;varying float vI;') + /* glsl */`void main(){vec3 N=normalize(vN);float side=step(.5,abs(vUv.x));float u=mix(vO.x,vO.z,side);vec3 wall=mix(mix(vec3(.3,.13,.09),vec3(.36,.3,.2),step(.33,vI)),vec3(.5,.51,.5),step(.7,vI));float bd=abs(fract(vO.y*5.)-.5)*2.;vec3 a=wall*(.75+.25*smoothstep(0.,.18,1.-bd))*(.85+.15*h21(floor(vec2(vO.y*5.,u*.7))));vec3 em=vec3(0.);
      float flat_=step(abs(N.y),.3);if(vO.y>4.6&&abs(vO.x+1.2)<.5)a=vec3(.2,.1,.08);
      vec2 g=vec2(fract((u+4.5)/2.25)-.5,vO.y-1.75);vec2 wd=abs(g*vec2(2.25,1.));float id=floor((u+4.5)/2.25)+side*7.;if(flat_>.5&&vO.y<2.8&&abs(u)<mix(2.2,4.4,side)){float fr=step(wd.x,.58)*step(wd.y,.68),gl=step(wd.x,.49)*step(wd.y,.59)*step(.035,wd.x)*step(.03,abs(g.y-.15));float on=step(.42,h21(vec2(id,floor(vI*99.))));a=mix(a,vec3(.8),fr);a=mix(a,vec3(.02),gl);em=vec3(0.);a=mix(a,vec3(.035,.04,.045),gl*on);}
      float sn=smoothstep(.35,.6,N.y)+smoothstep(.35,.0,vO.y-.45)*.0;
#ifdef LATO
if(sn>.5){float t=.75+.25*smoothstep(.0,.25,abs(fract(vO.y*4.2)-.5)*2.);a=mix(vec3(.24,.085,.05),vec3(.13,.13,.14),step(.5,vI))*t*(.85+.3*h21(floor(vec2(vO.z*4.,vO.y*4.2))));}sn=0.;
#endif
a=mix(a,vec3(.86,.89,.94),min(1.,sn));gl_FragColor=vec4(lit(vP,N,a,.8,.02,.35)+em,1.);}`, {});
    const pc = document.createElement('canvas'); pc.width = 128; pc.height = 1024; { const c = pc.getContext('2d')!; c.fillStyle = '#d9dcdf'; c.fillRect(0, 0, 128, 1024); c.globalAlpha = .25; for (let i = 0; i < 900; i++) { c.fillStyle = Math.random() < .5 ? '#8d8f92' : '#fff'; c.fillRect(Math.random() * 128, 1024 - Math.random() ** 2 * 700, 1 + Math.random() * 3, 2 + Math.random() * 14); } c.globalAlpha = 1; c.fillStyle = '#0b0b0c'; c.beginPath(); c.moveTo(0, 60); c.lineTo(128, 110); c.lineTo(128, 330); c.lineTo(0, 280); c.fill(); } const pt = new THREE.CanvasTexture(pc); pt.colorSpace = THREE.SRGBColorSpace; pt.anisotropy = 8;
    this.post = mat('slupek', VS() + `void main(){${INST}vec4 w=modelMatrix*(im*vec4(position,1.));vP=w.xyz;vN=normalize(mat3(im)*normal);vUv=vec2(uv.x,uv.y);gl_Position=projectionMatrix*viewMatrix*w;}`, VS() + /* glsl */`uniform sampler2D tS;void main(){vec3 a=texture2D(tS,vUv).rgb;vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec2 r=(vUv-vec2(.5,.8))/vec2(.24,.052);float re=step(max(abs(r.x),abs(r.y)),1.);vec2 cell=fract(r*vec2(5.,9.))-.5;vec3 rc=vec3(1.,.1,.03);if(re>.5)a=rc*(.55+.45*smoothstep(.45,.2,length(cell)));float snow=smoothstep(.55,.9,N.y)+smoothstep(.12,.02,vUv.y);
#ifdef LATO
snow=0.;
#endif
a=mix(a,vec3(.8,.84,.9),min(1.,snow));vec3 c=lit(vP,N,a*.92,.42,.12,.12);float r2=dot(vP-uHP,vP-uHP);c+=rc*re*(beam(vP)+uHI*.012)*5200./(r2+260.)*pow(max(0.,-dot(N,normalize(vP))),.7)*exp(-sqrt(r2)*uFog);gl_FragColor=vec4(c,1.);}`, { tS: { value: pt } }, { side: THREE.DoubleSide });
  }
  /** Swierk: pien + okolo 80 opadajacych galezi w okolkach */
  private makeTree(kind: number) {
    const r = rng(kind * 77 + 5), H = [19, 23, 16, 5.2][kind], low = [3.2, 6.5, 1.2, .25][kind], rad = [2.7, 2.5, 3, 1.35][kind], R0 = H * .0125 + .03;
    const trunk = new THREE.CylinderGeometry(.02, R0, H, 9, 5, true).translate(0, H / 2 - .3, 0), u = trunk.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * Math.max(1, Math.round(R0 * 6)), u.getY(i) * H / 1.5);
    const P: number[] = [], N: number[] = [], UV: number[] = [], I: number[] = []; const rows = kind === 3 ? 14 : 27, up = new THREE.Vector3(0, 1, 0);
    for (let j = 0; j < rows; j++) {
      const t = Math.pow(j / (rows - 1), .92), y = lerp(low, H * .985, t), len = rad * Math.pow(1 - t, .72) * (.85 + r() * .3) + .28, n = Math.max(3, Math.round(lerp(6.5, 3, t))), a0 = r() * 7;
      for (let q = 0; q < n; q++) {
        const a = a0 + q / n * 6.283 + r() * .5, dir = new THREE.Vector3(Math.cos(a), 0, Math.sin(a)), sd = new THREE.Vector3(-dir.z, 0, dir.x), w = len * (.4 + r() * .1), droop = lerp(.42, -.55, t) + (r() - .5) * .25, b = P.length / 3, vv = (r() * 2 | 0) * .5, roll = (r() - .5) * .7, yy = y + (r() - .5) * .35;
        const kr = TEL ? 2 : 3; for (let k = 0; k <= kr; k++) { const f = k / kr, c = dir.clone().multiplyScalar(len * f * (1 - .08 * f)).add(new THREE.Vector3(0, yy - len * (droop * f + .16 * f * f * (droop > 0 ? 1 : 0)) + len * .1 * Math.sin(f * 3), 0));
          for (const s of [-1, 1]) { const v = c.clone().addScaledVector(sd, s * w).addScaledVector(up, (-.35 * w) * (.4 + f * .4) + s * roll * w); P.push(v.x, v.y, v.z); const no = up.clone().multiplyScalar(.62).addScaledVector(dir, .8).addScaledVector(sd, s * .22).normalize(); N.push(no.x, no.y, no.z); UV.push(vv + (s > 0 ? .495 : .005), .02 + f * .97); } }
        for (let k = 0; k < kr; k++) { const o = b + k * 2; I.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); }
      }
    }
    const crown = new THREE.BufferGeometry(); crown.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); crown.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); crown.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); crown.setIndex(I); return { trunk, crown };
  }
  reset(road: Road) { this.broken.clear(); this.bits.clear(); this.slady.clear(0, 0); for (const c of this.chunks.values()) this.drop(c); this.chunks.clear(); this.wToku = undefined; this.road = road; this.update(0, 99); }
  private wToku?: { i: number; g: Generator<void, Chunk> };
  private drop(c: Chunk) { this.root.remove(c.g); this.shScene.remove(c.sg); c.geo.dispose(); c.g.traverse(o => { if ((o as THREE.InstancedMesh).isInstancedMesh) (o as THREE.InstancedMesh).dispose(); }); }
  /** Dobudowuje brakujace kawalki (max `budget` na klatke) */
  update(s: number, budget = 1) {
    const c = Math.floor(s / LEN); let ch = false, zrobione = false;
    for (const [i, k] of this.chunks) if (i < c - BACK || i > c + AHEAD) { this.drop(k); this.chunks.delete(i); ch = true; }
    for (const o of ASFALT ? [0, 1, -1, 2, 3, 4, 5, 6, 7, -2, 8, 9] : [0, 1, -1, 2, 3, 4, 5, 6, 7, -2]) { const i = c + o; if (i < -1 || this.chunks.has(i)) continue; const pilne = budget > 9 || Math.abs(o) < 2; if (!pilne && zrobione) break; if (this.wToku?.i !== i) this.wToku = { i, g: this.build(i) }; let q = this.wToku.g.next(); if (pilne) while (!q.done) q = this.wToku.g.next(); else { const t0 = performance.now(); while (!q.done && performance.now() - t0 < (TEL ? 2 : 1.8)) q = this.wToku.g.next(); zrobione = true; } if (!q.done) break; this.wToku = undefined; const k = q.value; this.chunks.set(i, k); this.root.add(k.g); k.g.traverse(o => { o.updateMatrix(); o.matrixAutoUpdate = false; }); ch = true; }
    if (ch) { for (const [k, v] of this.broken) for (const c of this.chunks.values()) if (Math.floor(v / LEN) === c.i) for (const o of c.solids) if (o.kind + Math.round(o.x * 10) + '_' + Math.round(o.z * 10) === k && !o.down) { o.down = true; this.hide(o); if (o.lamp) o.lamp.dead = true; } this.solids = [...this.chunks.values()].flatMap(k => k.solids); this.lamps = [...this.chunks.values()].flatMap(k => k.lamps); }
  }
  /** Punkt swiata dla (s,d); po wewnetrznej stronie luku d jest sciskane, zeby siatka sie nie zawijala */
  private point(s: number, d: number) { const p = s < 0 ? { ...this.road.at(0), z: -s } : this.road.at(s); const lim = p.k ? .82 / Math.abs(p.k) : 1e9; let q = d; if (d * p.k > 0 && Math.abs(d) > lim * .5) { const a = Math.abs(d), h = lim * .5; q = Math.sign(d) * (h + h * (1 - Math.exp(-(a - h) / h))); } return { x: p.x + Math.cos(p.h) * q, z: p.z + Math.sin(p.h) * q, y: p.y + this.road.profile(s, d), h: p.h, k: p.k, q }; }
  /** kawalek drogi budowany po trochu: kazde `yield` pozwala przerwac i dokonczyc w nastepnej klatce */
  private *build(ci: number): Generator<void, Chunk> {
    const s0 = ci * LEN, g = new THREE.Group(), C = this.point(s0 + LEN / 2, 0), rows = Math.round(LEN / DS) + 1, nl = LAT.length, r = rng(this.road.seed * 31 + ci * 7919), solids: Solid[] = [], lamps: Lamp[] = []; this.road.ensure(s0 + LEN + 80);
    g.position.set(C.x, 0, C.z); const shg = new THREE.Group(); shg.position.copy(g.position);
    const pos = new Float32Array(rows * nl * 3), nor = new Float32Array(rows * nl * 3), tan = new Float32Array(rows * nl * 3), uv = new Float32Array(rows * nl * 2), rut = new Float32Array(rows * nl), idx: number[] = [];
    const H = new Float32Array((rows + 2) * nl); for (let i = -1; i <= rows; i++) { for (let j = 0; j < nl; j++) H[(i + 1) * nl + j] = this.road.profile(s0 + i * DS, LAT[j]); yield; }
    for (let i = 0; i < rows; i++) {
      const s = s0 + i * DS, p = s < 0 ? { ...this.road.at(0), z: -s } : this.road.at(s), cs = Math.cos(p.h), sn = Math.sin(p.h), gr = s < 1 ? 0 : (this.road.at(s + 1).y - this.road.at(s - 1).y) / 2, lim = p.k ? .82 / Math.abs(p.k) : 1e9;
      for (let j = 0; j < nl; j++) {
        const d = LAT[j], a = Math.abs(d); let q = d; if (d * p.k > 0 && a > lim * .5) { const h = lim * .5; q = Math.sign(d) * (h + h * (1 - Math.exp(-(a - h) / h))); }
        const n = i * nl + j, h = H[(i + 1) * nl + j], j0 = Math.max(0, j - 1), j1 = Math.min(nl - 1, j + 1), dd = (H[(i + 1) * nl + j1] - H[(i + 1) * nl + j0]) / (LAT[j1] - LAT[j0]), ds = (H[(i + 2) * nl + j] - H[i * nl + j]) / (2 * DS) + gr;
        pos[n * 3] = p.x + cs * q - C.x; pos[n * 3 + 1] = p.y + h; pos[n * 3 + 2] = p.z + sn * q - C.z;
        const nx = -dd * cs - ds * sn, nz = -dd * sn + ds * cs, l = Math.hypot(nx, 1, nz); nor[n * 3] = nx / l; nor[n * 3 + 1] = 1 / l; nor[n * 3 + 2] = nz / l; tan[n * 3] = cs; tan[n * 3 + 2] = sn;
        uv[n * 2] = d; uv[n * 2 + 1] = s % 1000; rut[n] = clamp(smooth(HALF + .1, HALF - .7, a) * (.3 + clamp(-h * 26, 0, .7)));
        if (i < rows - 1 && j < nl - 1) idx.push(n, n + 1, n + nl, n + 1, n + nl + 1, n + nl);
      }
      if (i & 1) yield;
    }
    yield;
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); geo.setAttribute('tangent3', new THREE.BufferAttribute(tan, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setAttribute('rut', new THREE.BufferAttribute(rut, 1)); geo.setIndex(idx); g.add(new THREE.Mesh(geo, this.snow)); if (!ASFALT) { const d = new THREE.Mesh(geo, this.drift); d.renderOrder = 3; g.add(d); }
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), inst = (geos: [THREE.BufferGeometry, THREE.Material][], list: THREE.Matrix4[]) => geos.map(([a, m]) => { const im = new THREE.InstancedMesh(a, m, Math.max(1, list.length)); im.count = list.length; list.forEach((x, i) => im.setMatrixAt(i, x)); im.computeBoundingSphere(); g.add(im); if (m === this.bark || m === this.bough || m === this.house || m === this.post) { const t = new THREE.InstancedMesh(a, m === this.bough ? this.shA : this.shB, 1); t.count = im.count; t.instanceMatrix = im.instanceMatrix; t.frustumCulled = false; shg.add(t); } return im; });
    // --- las; miejscami polana
    const L: THREE.Matrix4[][] = [[], [], [], []], zone = noise2(s0 / 420, this.road.seed % 613 + .5), field = smooth(.12, .3, zone), village = s0 > 300 && noise2(s0 / 260, this.road.seed % 379 + 8.5) > .2;
    const hs: THREE.Matrix4[] = [], hp: number[] = []; for (const side of [-1, 1]) {
      const open = Math.max(field, village ? .75 : 0, smooth(.28, .5, noise2(s0 / 170 + side * 40, 2.2))), n = Math.round(lerp(64, 13, open));
      if (village) for (let q = 0; q < 2; q++) { if (r() < .3) continue; const s = s0 + 10 + q * 20, d = side * (HALF + 12 + r() * 9), p = this.point(s, d); if (Math.abs(p.q) < HALF + 9 || Math.abs(this.road.locate(p.x, p.z, s, 40).d) < HALF + 9) continue; Q.setFromAxisAngle(Y, -p.h + (side > 0 ? Math.PI : 0) + (r() - .5) * .3); M.compose(new THREE.Vector3(p.x - C.x, p.y - .5, p.z - C.z), Q, new THREE.Vector3(.9 + r() * .3, .9 + r() * .2, .9 + r() * .35)); hs.push(M.clone()); hp.push(p.x, p.z); solids.push({ x: p.x, z: p.z, r: 4.3, kind: 'tree', s }); }
      for (let i = 0; i < n; i++) {
        if (i % 6 === 5) yield;
        const s = s0 + (i + r()) / n * LEN, near = r() < .3, d0 = side * (HALF + (near ? 2.6 + r() * 4 : 5 + Math.pow(r(), 1.25) * (40 + open * 50)) + open * 9), kind = near && r() < .45 ? 3 : (r() * 3) | 0, sc = .8 + r() * .45, room = HALF + .7 + [2.95, 2.75, 3.25, 1.4][kind] * sc, d = Math.abs(d0) < room ? side * (room + r() * 1.6) : d0, p = this.point(s, d); if (Math.abs(p.q) < room - .3) continue;
        const l = this.road.locate(p.x, p.z, s, 30); if (s >= 0 && Math.abs(l.d) < room - .3 || hp.some((x, i) => i % 2 === 0 && Math.hypot(x - p.x, hp[i + 1] - p.z) < 8)) continue;
        Q.setFromEuler(new THREE.Euler((r() - .5) * .06, r() * 6.28, (r() - .5) * .06)); M.compose(new THREE.Vector3(p.x - C.x, p.y - .15, p.z - C.z), Q, new THREE.Vector3(sc, sc * (.9 + r() * .25), sc)); L[kind].push(M.clone()); if (Math.abs(d) < 24) solids.push({ x: p.x, z: p.z, r: kind === 3 ? .07 : .2 * sc, kind: kind === 3 ? 'bush' : 'tree', s });
      }
    }
    L.forEach((l, k) => { if (l.length) { const m = inst([[this.trees[k].trunk, this.bark], [this.trees[k].crown, this.bough]], l); if (k === 3) solids.filter(o => o.kind === 'bush').forEach((o, i) => { o.mesh = m; o.id = i; o.g = g; }); } });
    yield; if (hs.length) inst([[this.houseG, this.house]], hs);
    // --- latarnie: strefy bursztynowe i biale, czasem ciemny odcinek
    const lm: THREE.Matrix4[] = [], lc: THREE.Color[] = []; const every = 52;
    for (let q = Math.ceil(Math.max(20, s0) / every); q * every < s0 + LEN; q++) {
      const s = q * every + 6, z = rng(q * 131 + this.road.seed); if (!village && noise2(s / 330, 5.5) > .34) continue; const side = z() < .75 ? -1 : 1, d = side * (HALF + 1.7), p = this.point(s, d), warm = noise2(q * .9, this.road.seed % 97) > -.02;
      Q.setFromAxisAngle(Y, -p.h + (side > 0 ? Math.PI : 0)); M.compose(new THREE.Vector3(p.x - C.x, p.y - .1, p.z - C.z), Q, new THREE.Vector3(1, 1, 1)); lm.push(M.clone());
      const col = warm ? new THREE.Color(1, .52, .13) : new THREE.Color(.93, .965, 1), h = new THREE.Vector3(2.12, 7.85, 0).applyMatrix4(M); lc.push(col.clone().multiplyScalar(ASFALT ? .6 : 60)); const la: Lamp = { x: h.x + C.x, y: h.y, z: h.z + C.z, s, col, flick: (z(), 0) }; lamps.push(la); solids.push({ x: p.x, z: p.z, r: .1, kind: 'lamp', s, lamp: la, id: lm.length - 1, g });
    }
    if (lm.length) { const m = inst([[this.lampG, this.metal], [this.bulbG, this.bulb]], lm); lc.forEach((c, i) => m[1].setColorAt(i, c)); solids.forEach(o => { if (o.kind === 'lamp') o.mesh = m; }); }
    yield;
    // --- znaki na zakretach i paliki przy drodze
    const sg: THREE.Matrix4[] = [], sk: THREE.Matrix4[] = []; const so: Solid[] = [], ko: Solid[] = [];
    for (const t of this.road.turns) if (Math.abs(t.k) > 1 / 125) for (let s = t.s0 + 6; s < t.s1; s += 11) if (s >= s0 && s < s0 + LEN) { const p = this.point(s, -t.dir * (HALF + 1.5)); Q.setFromAxisAngle(Y, -p.h - t.dir * .45); M.compose(new THREE.Vector3(p.x - C.x, p.y - .1, p.z - C.z), Q, new THREE.Vector3(-t.dir, 1, 1)); sg.push(M.clone()); so.push({ x: p.x, z: p.z, r: .05, kind: 'sign', s, id: so.length, g }); }
    for (let s = Math.ceil(Math.max(0, s0) / 25) * 25; s < s0 + LEN; s += 25) for (const side of [-1, 1]) { const p = this.point(s + 3, side * (HALF + .95)); Q.setFromEuler(new THREE.Euler((r() - .5) * .09, -p.h + (r() - .5) * .16, (r() - .5) * .09)); M.compose(new THREE.Vector3(p.x - C.x, p.y - .12, p.z - C.z), Q, new THREE.Vector3(1, 1, 1)); sk.push(M.clone()); ko.push({ x: p.x, z: p.z, r: .06, kind: 'post', s, id: ko.length, g }); }
    if (sg.length) { const [m] = inst([[this.signG, this.sign]], sg); so.forEach(o => o.mesh = [m]); } if (sk.length) { const [m] = inst([[this.stakeG, this.post]], sk); ko.forEach(o => o.mesh = [m]); }
    solids.push(...so, ...ko); this.shScene.add(shg); return { i: ci, g, solids, lamps, geo, sg: shg };
  }
  hide(o: Solid) { if (!o.mesh || o.id === undefined) return; for (const m of o.mesh) { m.setMatrixAt(o.id, new THREE.Matrix4().makeScale(0, 0, 0)); m.instanceMatrix.needsUpdate = true; } }
  /** Uderzony przedmiot znika z szeregu i dalej zyje jako odlamek albo przewracajacy sie slup */
  smash(o: Solid, vx: number, vz: number, sp: number, a?: { x: number; z: number; yaw: number }) {
    // na zewnatrz od osi auta: odlamek ma uciec na bok i przed zderzak, nie przelatywac przez nadwozie
    const ac = a ? Math.cos(a.yaw) : 0, as = a ? Math.sin(a.yaw) : 0, bok = a ? ((o.x - a.x) * ac + (o.z - a.z) * as < 0 ? -1 : 1) : 0, wx = ac * bok, wz = as * bok;
    if (!o.mesh || o.id === undefined || !o.g) return; const M = new THREE.Matrix4(); o.mesh[0].getMatrixAt(o.id, M); const off = o.g.position; this.broken.set(o.kind + Math.round(o.x * 10) + '_' + Math.round(o.z * 10), o.s); this.hide(o); const l = Math.hypot(vx, vz) || 1, R = Math.random;
    if (o.kind === 'lamp') { if (o.lamp) o.lamp.dead = true; this.bits.topple([[this.lampG, this.metal]], M, off, vx + wx * sp * .6, vz + wz * sp * .6, .25 + sp * .02, o.s, 5, 1.52, 2.3, vx * .3 + wx * 3.5, vz * .3 + wz * 3.5, 2.6); } else if (o.kind === 'bush') this.bits.topple([[this.trees[3].trunk, this.bark], [this.trees[3].crown, this.bough]], M, off, vx, vz, 1.2 + sp * .12, o.s);
    else if (o.kind === 'post' || sp < 10) { // slupek lamie sie u podstawy, przewraca w kierunku uderzenia i zostaje na sniegu
      const l = Math.hypot(vx, vz) || 1, dx = vx / l + wx * .5 + (R() - .5) * .4, dz = vz / l + wz * .5 + (R() - .5) * .4, k = 1 / Math.hypot(dx, dz), H = o.kind === 'post' ? 1.05 : 1.7, h0 = this.road.height(this.road.locate(o.x, o.z, o.s, 40)), h1 = this.road.height(this.road.locate(o.x + dx * k * H, o.z + dz * k * H, o.s, 40)); this.bits.topple([o.kind === 'post' ? [this.stakeG, this.post] : [this.signG, this.sign]], M, off, dx, dz, 2.4 + sp * .5, o.s, H, clamp(1.5 - Math.atan2(h1 - h0 + .04, H), .9, 2), 9, vx * (1.12 + R() * .2) + wx * (1.2 + sp * .16), vz * (1.12 + R() * .2) + wz * (1.2 + sp * .16), 1.5); }
    else { const v = new THREE.Vector3(vx * (1.15 + R() * .25) + (vx / l) * 3.5 + wx * (2.5 + sp * .15), 2.4 + sp * (.12 + R() * .12), vz * (1.15 + R() * .25) + (vz / l) * 3.5 + wz * (2.5 + sp * .15)); this.bits.fling(this.signG, this.sign, M, off, v, .06, o.s); void l; } this.puff(o.x, this.road.height(this.road.locate(o.x, o.z, o.s, 40)) + .3, o.z, o.kind === 'bush' ? 40 : 14);
  }
  /** Opona wgniata swiezy snieg: obniza wierzcholki siatki pod kolem */
  /** Wysokosc narysowanej siatki drogi (nie wzoru), zeby slady lezaly dokladnie na sniegu */
  ground(x: number, z: number, s: number): number | null { const l = this.road.locate(x, z, s, 4), c = this.chunks.get(Math.floor(l.s / LEN)); if (!c) return null; const P = c.geo.attributes.position, nl = LAT.length, f = (l.s - c.i * LEN) / DS, i = Math.min(Math.floor(f), P.count / nl - 2), u = clamp(f - i); let j = 0; while (j < nl - 2 && LAT[j + 1] < l.d) j++; const v = clamp((l.d - LAT[j]) / (LAT[j + 1] - LAT[j])), a = i * nl + j; if (a < 0) return null; const A = P.getY(a), B = P.getY(a + 1), C = P.getY(a + nl), E = P.getY(a + nl + 1); return u + v < 1 ? A + v * (B - A) + u * (C - A) : E + (1 - v) * (C - E) + (1 - u) * (B - E); }
  private kol: ({ s: number; d: number } | null)[] = [null, null, null, null];
  /** Kazdy mijany rzad siatki dostaje wgniecenie dokladnie tam, gdzie przejechalo kolo (bez zabkow przy jezdzie na ukos) */
  press(w: number, s: number, d: number, depth: number) { if (ASFALT) return;
    const o = this.kol[w]; this.kol[w] = { s, d }; if (!o || depth <= 0 || Math.abs(s - o.s) > 4 || Math.abs(d - o.d) > 3 || s === o.s) return;
    for (let k = Math.ceil(Math.min(s, o.s) / DS); k <= Math.floor(Math.max(s, o.s) / DS); k++) { const D = lerp(o.d, d, clamp((k * DS - o.s) / (s - o.s))), R = Math.round(LEN / DS), ci = Math.floor(k / R), a = k - ci * R; this.wgniec(ci, a, D, depth); if (a === 0) this.wgniec(ci - 1, R, D, depth); }
  }
  private wgniec(ci: number, a: number, D: number, depth: number) {
    const c = this.chunks.get(ci); if (!c) return; const P = c.geo.attributes.position as THREE.BufferAttribute, r = c.geo.attributes.rut as THREE.BufferAttribute, N = c.geo.attributes.normal as THREE.BufferAttribute, nl = LAT.length, rows = P.count / nl, key = c.geo.userData as { h?: Float32Array }; key.h ||= new Float32Array(P.count);
    let j0 = LAT.findIndex(v => v > D - .55), j1 = LAT.findIndex(v => v > D + .55); if (j0 < 1 || j1 < 0) return; j1 = Math.min(j1, nl - 2);
    for (let j = j0; j <= j1; j++) { const q = Math.abs(LAT[j] - D), n = a * nl + j, want = q < .34 ? -depth * smooth(.34, .1, q) : depth * .16 * smooth(.5, .4, q); if (want < 0 ? key.h[n] > want : key.h[n] === 0) { P.setY(n, P.getY(n) + want - key.h[n]); key.h[n] = want; if (want < 0) r.setX(n, Math.max(r.getX(n), .12)); } }
    const a0 = Math.max(0, a - 1), a1 = Math.min(rows - 1, a + 1); for (let b = a0; b <= a1; b++) for (let j = j0 - 1; j <= j1; j++) { if (j < 1) continue; const n = b * nl + j, u = b > 0 ? n - nl : n, v = b < rows - 1 ? n + nl : n, ax = P.getX(n + 1) - P.getX(n - 1), ay = P.getY(n + 1) - P.getY(n - 1), az = P.getZ(n + 1) - P.getZ(n - 1), bx = P.getX(v) - P.getX(u), by = P.getY(v) - P.getY(u), bz = P.getZ(v) - P.getZ(u), x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx, q = (y < 0 ? -1 : 1) / (Math.hypot(x, y, z) || 1); N.setXYZ(n, x * q, y * q, z * q); }
    const lo = a0 * nl, m = (a1 - a0 + 1) * nl; P.addUpdateRange(lo * 3, m * 3); N.addUpdateRange(lo * 3, m * 3); r.addUpdateRange(lo, m); P.needsUpdate = N.needsUpdate = r.needsUpdate = true;
  }
}
