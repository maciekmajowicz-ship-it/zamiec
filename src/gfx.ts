// Potok obrazu: swiat -> mgla i swiatlo w powietrzu -> platki -> rozmycie ruchu -> kabina i szyba -> blask -> film.
import * as THREE from 'three'; import { ASFALT, TEL } from './auto';
import { LIGHT, NL, TONE, U } from './glsl';
const FVS = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}', HF = THREE.HalfFloatType;
const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); tri.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
const fs = (f: string, u: Record<string, THREE.IUniform>, o: THREE.ShaderMaterialParameters = {}) => new THREE.ShaderMaterial({ vertexShader: FVS, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false, ...o });
/** kolor bez przezroczystosci na telefonie zajmuje polowe pamieci: mniej danych do przesylania w kazdej klatce */
const lekki: THREE.RenderTargetOptions = {}; const rt = (o: THREE.RenderTargetOptions = {}) => new THREE.WebGLRenderTarget(4, 4, { type: HF, depthBuffer: false, ...o });
export const FLAKE_BOX = new THREE.Vector3(34, 18, 44);
export class Gfx {
  r: THREE.WebGLRenderer; cam = new THREE.PerspectiveCamera(58, 1.6, .25, 420); inCam = new THREE.PerspectiveCamera(58, 1.6, .03, 12); mirCam = new THREE.PerspectiveCamera(22, 3, .5, 300);
  world = new THREE.Scene(); cabin = new THREE.Scene(); w = 4; h = 4; scale = 1; msaa = 4; fixedH = 0; blur = 0; menu = 0; exposure = 1.15; shutter = 1 / 60; grain = 1; n = 0;
  rtW = rt({ depthBuffer: true, samples: 2 }); rtF = rt(); rtM = rt(); rtC = rt({ depthBuffer: true, samples: 4 }); rtMW = rt({ depthBuffer: true }); rtMF = rt(); rtMir = [0, 1, 2].map(() => rt({ depthBuffer: true, samples: TEL ? 0 : 4 })); mirrors: { mesh: THREE.Mesh; cam: THREE.PerspectiveCamera; m: THREE.ShaderMaterial }[] = []; body = new THREE.Matrix4(); hide: THREE.Object3D[] = []; pyl?: { mesh: THREE.Mesh; mat: THREE.ShaderMaterial }; chain: THREE.WebGLRenderTarget[] = []; up: THREE.WebGLRenderTarget[] = [];
  private q = new THREE.Mesh(tri); private qs = new THREE.Scene(); private qc = new THREE.Camera(); private fog; private fogL; private fogS; private rtL = rt(); /** co ile klatek lusterko (telefon) */ lus = 2; private mb; private down; private ups; private fin; private bg; /** ilosc platkow w powietrzu, 0..2 */ sniezyca: (k: number) => void = () => { }; flakes: THREE.Mesh; flakeM: THREE.ShaderMaterial; private fs2 = new THREE.Scene(); private ps = new THREE.Scene(); usePyl(p: { mesh: THREE.Mesh; mat: THREE.ShaderMaterial }) { this.pyl = p; this.ps.add(p.mesh); }
  prevVP = new THREE.Matrix4(); sun: THREE.DirectionalLight[] = []; private ft = .012; private eco = false; wp = new THREE.Vector3(); camDelta = new THREE.Vector3();
  constructor(canvas: HTMLCanvasElement) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: false }); this.r.autoClear = false; this.r.toneMapping = THREE.NoToneMapping; this.r.outputColorSpace = THREE.LinearSRGBColorSpace; this.r.shadowMap.enabled = true; this.r.shadowMap.autoUpdate = false; this.r.shadowMap.type = THREE.PCFShadowMap; this.r.info.autoReset = false;
    this.q.frustumCulled = false; this.qs.add(this.q); for (const t of [this.rtW, this.rtMW]) { t.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType); }
    if (TEL && this.r.extensions.has('EXT_color_buffer_float')) Object.assign(lekki, { type: THREE.UnsignedInt101111Type, format: THREE.RGBFormat }); for (let i = 0; i < 6; i++) { this.chain.push(rt(lekki)); this.up.push(rt(lekki)); }
    const MGLA = LIGHT + /* glsl */`varying vec2 vUv;uniform sampler2D tC,tD;uniform mat4 uIV;uniform vec2 uTan,uNF;uniform float uSeed,uGust;uniform vec3 uWP;
     float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(mod(i,97.)),h21(mod(i+vec2(1.,0.),97.)),f.x),mix(h21(mod(i+vec2(0.,1.),97.)),h21(mod(i+1.,97.)),f.x),f.y);}
     float at(float x){return atan(x);}
     void main(){float z=texture2D(tD,vUv).x;vec3 col=texture2D(tC,vUv).rgb;vec2 n=vUv*2.-1.;vec3 vd=vec3(n*uTan,-1.);float vz=uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x));vec3 rd=normalize(mat3(uIV)*vd);float T=z>=1.?320.:vz*length(vd);vec3 ro=uIV[3].xyz;
#ifdef LATO
      if(z>=1.){gl_FragColor=vec4(niebo(rd),T);return;}
      {float g=1.-exp(-pow(T*uFog,1.6));vec3 hz=niebo(normalize(vec3(rd.x,max(rd.y,.0),rd.z)));gl_FragColor=vec4(mix(col,hz,g),T);return;}
#endif
      float ex=exp(-T*uFog);col*=ex;vec3 air=vec3(.0042,.0052,.0075)*(1.-exp(-T*uFog*1.2))*(1.+.5*rd.y);
      for(int i=0;i<NL;i++){vec3 L=uL[i]-ro;float lum=dot(uLC[i],vec3(1.));if(lum<.001)continue;float t0=dot(L,rd);vec3 pc=L-rd*t0;float h=sqrt(dot(pc,pc)+.02);
       float I=(atan((T-t0)/h)-atan(-t0/h))/h;float tc=clamp(t0,0.,T);vec3 near=rd*tc-L;vec3 nn=near/ (length(near)+.001);
       float up=smoothstep(-.55,.5,-nn.y);vec3 mid=rd*clamp(t0+h*.8,0.,T)-L;up=mix(up,smoothstep(-.4,.6,-normalize(mid).y),.4);
       air+=uLC[i]*I*(.06+.94*up)*uFog*.27*exp(-length(L)*uFog*.8);}
      // reflektory w mgle: krotki marsz
      float dn=h21(gl_FragCoord.xy+uSeed);float mt=min(T,60.),a=0.;for(int i=0;i<${TEL ? 4 : 9};i++){float f=(float(i)+dn)/${TEL ? '4.' : '9.'};float t=mt*f*f;vec3 p=ro+rd*t;a+=beam(p)/(dot(p-uHP,p-uHP)+10.)*exp(-t*uFog*2.)*mt*2.*f/${TEL ? '4.' : '9.'};}air+=headC*a*uFog*8.5;
      // mgla przy ziemi: rzadsza u gory, w wolno plynacych klebach
      float tr=1.;{float k=rd.y/1.9,m=0.;for(int i=0;i<3;i++){float t=min(T,90.)*(.12+.36*float(i));vec2 w=(ro+rd*t+uWP).xz+vec2(uTime*.5,uTime*.22);m+=vn(w*.045)*.65+vn(w*.13)*.35;}m=smoothstep(.25,.8,m/3.);float q=clamp(-T*k,-30.,3.),od=.05*m*(abs(k*T)<.002?T:(1.-exp(q))/k)*exp(-.55);od=clamp(od,0.,2.2);tr=exp(-od);col*=tr;air*=1.+min(od/(T*uFog+.05),2.2)*.4;}
      
#ifdef POL
      gl_FragColor=vec4(air*uGust,tr);
#else
      gl_FragColor=vec4(col+air*uGust,T);
#endif
      }`, mu = { ...U, tC: { value: null }, tD: { value: null }, uIV: { value: new THREE.Matrix4() }, uTan: { value: new THREE.Vector2() }, uNF: { value: new THREE.Vector2() }, uSeed: { value: 0 }, uGust: { value: 1 }, uWP: { value: this.wp } }; this.fog = fs(MGLA, mu);
    // telefon: mgla liczona w polowie rozmiaru, potem skladana z ostrym obrazem; probki z innej odleglosci sa pomijane, wiec krawedzie drzew zostaja ostre
    this.fogL = fs('#define POL\n' + MGLA, mu); this.fogS = fs(/* glsl */`varying vec2 vUv;uniform sampler2D tC,tD,tL;uniform vec2 uTan,uNF;uniform float uFog;float gl(vec2 u){return uNF.x*uNF.y/(uNF.y-textureLod(tD,u,0.).x*(uNF.y-uNF.x));}
     void main(){float z=textureLod(tD,vUv,0.).x,vz=uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x)),T=z>=1.?320.:vz*length(vec3((vUv*2.-1.)*uTan,-1.));vec2 R=vec2(textureSize(tL,0)),q=vUv*R-.5,i=floor(q),f=q-i;vec4 s=vec4(0.);float w=0.;
      for(int k=0;k<4;k++){vec2 o=vec2(float(k&1),float(k>>1)),u=(clamp(i+o,vec2(0.),R-1.)+.5)/R,b=mix(1.-f,f,o);float g=(b.x*b.y+.004)/(.03+abs(gl(u)-vz)/vz);s+=textureLod(tL,u,0.)*g;w+=g;}s/=w;gl_FragColor=vec4(textureLod(tC,vUv,0.).rgb*exp(-T*uFog)*s.a+s.rgb,T);}`, { tC: mu.tC, tD: mu.tD, uTan: mu.uTan, uNF: mu.uNF, uFog: U.uFog, tL: { value: this.rtL.texture } });
    this.mb = fs(/* glsl */`varying vec2 vUv;uniform sampler2D tC;uniform mat4 uIV,uPVP;uniform vec2 uTan;uniform vec3 uCD;uniform float uK,uSeed;float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
     void main(){vec4 c=texture2D(tC,vUv);vec3 vd=vec3((vUv*2.-1.)*uTan,-1.);vec3 P=normalize(mat3(uIV)*vd)*min(c.a,300.)+uCD;vec4 q=uPVP*vec4(P,1.);vec2 v=q.w>.05?(vUv-(q.xy/q.w*.5+.5))*uK:vec2(0.);float l=length(v);v*=min(1.,.07/max(l,1e-5));if(l<.0004){gl_FragColor=vec4(c.rgb,1.);return;}
      vec3 s=c.rgb;float w=1.,j=h21(gl_FragCoord.xy+uSeed)-.5;for(int i=0;i<12;i++){float f=(float(i)+.5+j)/12.-.5;vec4 t=texture2D(tC,vUv+v*f);s+=t.rgb;w+=1.;}gl_FragColor=vec4(s/w,1.);}`, { tC: { value: null }, uIV: { value: new THREE.Matrix4() }, uPVP: { value: new THREE.Matrix4() }, uTan: { value: new THREE.Vector2() }, uCD: { value: new THREE.Vector3() }, uK: { value: 0 }, uSeed: { value: 0 } });
    this.down = fs(/* glsl */`varying vec2 vUv;uniform sampler2D tC;uniform vec2 uP;void main(){vec3 s=texture2D(tC,vUv).rgb*4.;s+=texture2D(tC,vUv+uP*vec2(1,1)).rgb+texture2D(tC,vUv+uP*vec2(-1,1)).rgb+texture2D(tC,vUv+uP*vec2(1,-1)).rgb+texture2D(tC,vUv-uP).rgb;gl_FragColor=vec4(min(s/8.,vec3(60.)),1.);}`, { tC: { value: null }, uP: { value: new THREE.Vector2() } });
    this.ups = fs(/* glsl */`varying vec2 vUv;uniform sampler2D tC,tB;uniform vec2 uP;uniform float uW;void main(){vec3 s=vec3(0.);s+=texture2D(tB,vUv+uP*vec2(2,0)).rgb+texture2D(tB,vUv-uP*vec2(2,0)).rgb+texture2D(tB,vUv+uP*vec2(0,2)).rgb+texture2D(tB,vUv-uP*vec2(0,2)).rgb;s+=2.*(texture2D(tB,vUv+uP).rgb+texture2D(tB,vUv-uP).rgb+texture2D(tB,vUv+uP*vec2(1,-1)).rgb+texture2D(tB,vUv+uP*vec2(-1,1)).rgb);gl_FragColor=vec4(mix(texture2D(tC,vUv).rgb,s/12.,uW),1.);}`, { tC: { value: null }, tB: { value: null }, uP: { value: new THREE.Vector2() }, uW: { value: .62 } });
    this.fin = fs(TONE + /* glsl */`varying vec2 vUv;uniform sampler2D tC,tB,tF;uniform vec4 uFl[4];uniform vec3 uFc[4];uniform float uAsp,uT,uEx,uGr,uDim;float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
     void main(){vec2 d=vUv-.5;vec2 ca=d*dot(d,d)*.0035;vec3 c=vec3(texture2D(tC,vUv+ca).r,texture2D(tC,vUv).g,texture2D(tC,vUv-ca).b);c+=texture2D(tB,vUv).rgb*.1;
      // anamorficzne smugi i gwiazdka na latarniach
      for(int i=0;i<4;i++){float s=uFl[i].z;if(s<.002)continue;float vis=0.;for(int j=0;j<9;j++){vec2 o=vec2(float(j%3)-1.,float(j/3)-1.)*vec2(.0022/uAsp,.0022);vec2 u=clamp(uFl[i].xy+o,.001,.999);vis+=step(uFl[i].w-1.2,texture2D(tF,u).a)*step(texture2D(tC,u).a,.5);}s*=vis/9.;if(s<.002)continue;vec2 p=(vUv-uFl[i].xy)*vec2(uAsp,1.);float r=length(p);vec3 k=uFc[i]*s;
       c+=k*(.6*exp(-abs(p.y)*420.)*exp(-abs(p.x)*4.)+.0016/(r*r+.0009)*.5);
       float a=atan(p.y,p.x);float st=pow(abs(cos(a*3.+.35)),60.)*exp(-r*15.)*.9;c+=k*st;
       vec2 g=-(uFl[i].xy-.5)*.75+.5;vec2 gp=(vUv-g)*vec2(uAsp,1.);float gr=length(gp);c+=k*vec3(.25,.5,.35)*.018*smoothstep(.075,.05,gr)*smoothstep(.02,.055,gr);}
      c*=uEx;float v=smoothstep(1.05,.25,length(d*vec2(1.05,1.)));c*=mix(.55,1.,v)*uDim;c=aces(c*1.5);c=pow(c,vec3(1./2.2));c+=(h21(gl_FragCoord.xy+fract(uT)*91.7)-.5)*.022*uGr;gl_FragColor=vec4(c,1.);}`, { tC: { value: null }, tB: { value: null }, tF: { value: null }, uFl: { value: Array.from({ length: 4 }, () => new THREE.Vector4()) }, uFc: { value: Array.from({ length: 4 }, () => new THREE.Vector3()) }, uAsp: { value: 1.6 }, uT: { value: 0 }, uEx: { value: 1 }, uGr: { value: 1 }, uDim: { value: 1 } });
    this.bg = fs(/* glsl */`varying vec2 vUv;uniform sampler2D tC,tB;uniform float uB;void main(){gl_FragColor=vec4(mix(texture2D(tC,vUv).rgb,texture2D(tB,vUv).rgb,uB),0.);}`, { tC: { value: null }, tB: { value: null }, uB: { value: 0 } });
    // --- platki sniegu
    const N = TEL ? 6400 : 18000, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const sd = new Float32Array(N * 4); for (let i = 0; i < sd.length; i++) sd[i] = Math.random(); g.setAttribute('seed', new THREE.InstancedBufferAttribute(sd, 4)); g.instanceCount = N;
    this.flakeM = new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, uniforms: { ...U, uBox: { value: FLAKE_BOX }, uOff: { value: new THREE.Vector3() }, uRel: { value: new THREE.Vector3() }, uSh: { value: .02 }, uPx: { value: .001 }, uAsp: { value: 1.6 }, tC: { value: null }, uCar: { value: new THREE.Matrix4() } },
      vertexShader: LIGHT + /* glsl */`attribute vec4 seed;uniform vec3 uBox,uOff,uRel;uniform float uSh,uPx,uAsp;uniform mat4 uCar;varying vec2 vQ;varying vec3 vC;varying float vA,vZ;varying vec2 vS;
      void main(){float slow=.6+.8*seed.w;vec3 p=fract(seed.xyz+uOff/uBox*vec3(1.));p=(p-.5)*uBox;p+=vec3(sin(uTime*1.7+seed.w*40.),cos(uTime*1.3+seed.x*50.)*.5,sin(uTime*1.1+seed.y*60.))*.12;
       vec3 c=(uCar*vec4(p,1.)).xyz;bool ins=abs(c.x)<.95&&c.y<1.62&&c.y>0.&&c.z>-1.9+smoothstep(.95,1.6,c.y)*1.7&&c.z<2.3;
       vec3 r=(uRel+vec3(sin(seed.x*90.),sin(seed.y*70.)*.4,cos(seed.z*80.))*.7)*uSh;
       vec4 a=projectionMatrix*viewMatrix*vec4(p-r*.5,1.),b=projectionMatrix*viewMatrix*vec4(p+r*.5,1.);vZ=length(p);
       if(ins||a.w<.3||b.w<.3){gl_Position=vec4(9.);return;}
       vec2 sa=a.xy/a.w,sb=b.xy/b.w,dv=(sb-sa)*vec2(uAsp,1.);float l=length(dv);vec2 dir=l>1e-5?dv/l:vec2(1.,0.);vec2 nr=vec2(-dir.y,dir.x);
       float sz=(.0035+.0055*seed.w*seed.w)*projectionMatrix[1][1]/a.w,s=max(sz,uPx);float cov=sz/s;vec2 mid=(sa+sb)*.5;
       vec2 o=dir*(l*.5+s)*position.x+nr*s*position.y;gl_Position=vec4(mid+o/vec2(uAsp,1.),0.,1.);vQ=position.xy;vS=vec2(l*.5/s,0.);
       float edge=smoothstep(.5,.4,max(abs(p.x)/uBox.x,abs(p.z)/uBox.z));vA=cov*cov*edge*(s*2./(l+s*2.)*.75+.25*min(1.,s*6./(l+s)));vC=litAir(p)*exp(-vZ*uFog)*1.35;}`,
      fragmentShader: /* glsl */`uniform sampler2D tC;varying vec2 vQ;varying vec3 vC;varying float vA,vZ;varying vec2 vS;void main(){float T=texelFetch(tC,ivec2(gl_FragCoord.xy),0).a;if(T<vZ)discard;float k=vS.x+1.;float x=max(0.,abs(vQ.x)*k-vS.x);float d=length(vec2(x,vQ.y));float a=smoothstep(1.,.15,d)*vA;gl_FragColor=vec4(vC*a*1.6,a*.35);}` });
    this.sniezyca = k => { g.instanceCount = Math.round(N * Math.min(1, k / 2)); }; this.sniezyca(1); this.flakes = new THREE.Mesh(g, this.flakeM); this.flakes.frustumCulled = false; this.fs2.add(this.flakes);
  }
  private pass(m: THREE.ShaderMaterial, t: THREE.WebGLRenderTarget | null) { this.q.material = m; this.r.setRenderTarget(t); this.r.render(this.qs, this.qc); }
  resize(cw: number, ch: number) {
    const dpr = window.devicePixelRatio || 1, H = this.fixedH || Math.round(ch * dpr), h = Math.max(200, Math.round(H * this.scale)), w = Math.round(h * cw / ch); if (w === this.w && h === this.h && this.rtC.samples === this.msaa) return; this.w = w; this.h = h;
    this.r.setPixelRatio(1); this.r.setSize(w, h, false); for (const t of [this.rtW, this.rtF, this.rtM]) t.setSize(w, h); this.rtL.setSize(w >> 1, h >> 1); if (this.rtC.samples !== this.msaa) { this.rtC.dispose(); this.rtC.samples = this.msaa; } this.rtC.setSize(w, h);
    let a = w, b = h; for (let i = 0; i < 6; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); this.chain[i].setSize(a, b); this.up[i].setSize(a, b); } const mh = TEL ? 150 : Math.min(420, Math.max(300, h * .3 | 0)), mw = Math.round(mh * 2.6); this.rtMW.setSize(mw, mh); this.rtMF.setSize(mw, mh); for (const t of this.rtMir) t.setSize(mw, mh);
    this.cam.aspect = this.inCam.aspect = cw / ch; this.cam.updateProjectionMatrix(); this.inCam.updateProjectionMatrix();
  }
  private pyramid(src: THREE.Texture, sw: number, sh: number, n: number) { let t = src, a = sw, b = sh; for (let i = 0; i < n; i++) { this.down.uniforms.tC.value = t; this.down.uniforms.uP.value.set(1 / a, 1 / b); this.pass(this.down, this.chain[i]); t = this.chain[i].texture; a = this.chain[i].width; b = this.chain[i].height; } }
  private upsample(n: number) { let t = this.chain[n - 1].texture; for (let i = n - 2; i >= 0; i--) { const u = this.ups.uniforms; u.tC.value = this.chain[i].texture; u.tB.value = t; u.uP.value.set(1 / this.chain[i + 1].width, 1 / this.chain[i + 1].height); this.pass(this.ups, this.up[i]); t = this.up[i].texture; } return t; }
  private tan(c: THREE.PerspectiveCamera, v: THREE.Vector2) { const t = Math.tan(c.fov * Math.PI / 360) / c.zoom; v.set(t * c.aspect, t); }
  /** programy wszystkich przejsc obrazu kompiluja sie naraz, w tle, zanim ruszy gra */
  rozgrzej() { const g = [...TEL && !ASFALT ? [this.fogL, this.fogS] : [], this.fog, this.mb, this.down, this.ups, this.fin, this.bg, this.cp].map(m => { const s = new THREE.Scene(); s.add(new THREE.Mesh(tri, m)); return this.r.compileAsync(s, this.qc); }); g.push(this.r.compileAsync(this.fs2, this.cam), this.r.compileAsync(this.ps, this.cam)); return g; }
  get blurred() { return this.up[1].texture; }
  render(t: number, dt: number, flares: { x: number; y: number; s: number; d: number; c: THREE.Color }[]) {
    const r = this.r, fu = this.fog.uniforms; this.n++; r.info.reset(); const seed = this.n % 64 * 1.37; fu.uSeed.value = seed;
    const fogPass = (c: THREE.PerspectiveCamera, src: THREE.WebGLRenderTarget, dst: THREE.WebGLRenderTarget) => { fu.tC.value = src.texture; fu.tD.value = src.depthTexture; fu.uIV.value.copy(c.matrixWorld); this.tan(c, fu.uTan.value); fu.uNF.value.set(c.near, c.far); this.pass(this.fog, dst); };
    r.setClearColor(0x000000, 1); this.world.updateMatrixWorld(); this.cam.updateMatrixWorld();
    r.shadowMap.needsUpdate = true; { const k = TEL ? this.n % 6 / 3 : this.n % Math.max(1, this.sun.length); if (this.sun[k]) this.sun[k].shadow.needsUpdate = true; }
    // lusterka: co klatke jedno; swiat z tylu + wnetrze i blacha auta widziane z odbicia
    this.ft += (dt - this.ft) * .05; if (this.ft > .021) this.eco = true; else if (this.ft < .0178) this.eco = false;
    if (this.mirrors.length && !this.tp) for (const i of TEL ? [this.n % this.lus ? 9 : [0, 1, 0, 2][this.n / this.lus % 4]] : this.eco ? [[0, 1, 0, 2][this.n % 4]] : [this.n % 2 + 1, 0]) { const M = this.mirrors[i]; if (M) { const c = this.mirCam; c.fov = M.cam.fov; c.aspect = M.cam.aspect; c.near = M.cam.near; c.far = TEL ? 140 : 300; c.updateProjectionMatrix(); c.matrixAutoUpdate = false; c.matrix.multiplyMatrices(this.body, M.cam.matrix); c.matrix.decompose(c.position, c.quaternion, c.scale); c.updateMatrixWorld(true); r.setRenderTarget(this.rtMW); r.clear(); r.render(this.world, c); fogPass(c, this.rtMW, this.rtMF); if (this.pyl) { this.pyl.mat.uniforms.tC.value = this.rtMF.texture; this.pyl.mat.uniforms.uCam.value.copy(c.position); this.pyl.mat.uniforms.uNear.value = c.near + .8; this.pass(this.copy(this.rtMF.texture), this.rtMir[i]); r.render(this.ps, c); }
      if (!this.pyl) this.pass(this.copy(this.rtMF.texture), this.rtMir[i]); M.m.uniforms.tM.value = this.rtMir[i].texture; } }
    r.setRenderTarget(this.rtW); r.clear(); r.render(this.world, this.cam); if (TEL && !ASFALT) { const f = this.fog; this.fog = this.fogL; fogPass(this.cam, this.rtW, this.rtL); this.fog = f; this.pass(this.fogS, this.rtF); } else fogPass(this.cam, this.rtW, this.rtF);
    const f = this.flakeM.uniforms; f.tC.value = null; f.uPx.value = 1.05 / this.h; f.uAsp.value = this.cam.aspect; this.pass(this.copy(this.rtF.texture), this.rtM); f.tC.value = this.rtF.texture; r.setRenderTarget(this.rtM); if (!ASFALT) r.render(this.fs2, this.cam); if (this.pyl) { this.pyl.mat.uniforms.tC.value = this.rtF.texture; this.pyl.mat.uniforms.uCam.value.set(0, 0, 0); this.pyl.mat.uniforms.uNear.value = 0; r.render(this.ps, this.cam); }
    // alfa (odleglosc) potrzebna rozmyciu: bierzemy z rtF, kolor z rtM
    const m = this.mb.uniforms; m.tC.value = this.rtM.texture; m.uIV.value.copy(this.cam.matrixWorld); this.tan(this.cam, m.uTan.value); m.uPVP.value.copy(this.prevVP); m.uCD.value.copy(this.camDelta); m.uK.value = this.tp ? 0 : this.blur * Math.min(2, this.shutter / Math.max(dt, .002)); m.uSeed.value = seed; if (!TEL) this.pass(this.mb, this.rtF2()); this.prevVP.multiplyMatrices(this.cam.projectionMatrix, this.cam.matrixWorldInverse);
    const W = this.rtF2(); this.pyramid(W.texture, this.w, this.h, 5); this.upsample(5);
    r.setRenderTarget(this.rtC); r.clear(); this.bg.uniforms.tC.value = W.texture; this.bg.uniforms.tB.value = this.up[1].texture; this.bg.uniforms.uB.value = this.menu * .85; this.pass(this.bg, this.rtC); if (!this.tp) r.render(this.cabin, this.inCam);
    this.onGlass?.(W.texture, this.up[1].texture);
    this.pyramid(this.rtC.texture, this.w, this.h, 6); const b = this.upsample(6), u = this.fin.uniforms; u.tC.value = this.rtC.texture; u.tB.value = b; u.tF.value = this.rtF.texture; u.uAsp.value = this.cam.aspect; u.uT.value = t % 10; u.uEx.value = this.exposure; u.uGr.value = this.grain;
    for (let i = 0; i < 4; i++) { const a = flares[i]; if (a) { u.uFl.value[i].set(a.x, a.y, a.s, a.d); u.uFc.value[i].set(a.c.r, a.c.g, a.c.b); } else u.uFl.value[i].z = 0; } this.pass(this.fin, null);
  }
  /** widok z zewnatrz: bez kabiny, lusterek i rozmycia ruchu */
  tp = false;
  onGlass?: (sharp: THREE.Texture, soft: THREE.Texture) => void; private _f2?: THREE.WebGLRenderTarget; rtF2() { if (TEL) return this.rtM; const t = this._f2 ||= rt(); if (t.width !== this.w || t.height !== this.h) t.setSize(this.w, this.h); return t; }
  private cp = fs('varying vec2 vUv;uniform sampler2D tC;void main(){gl_FragColor=texture2D(tC,vUv);}', { tC: { value: null } }); private copy(t: THREE.Texture) { this.cp.uniforms.tC.value = t; return this.cp; }
}
void NL;
