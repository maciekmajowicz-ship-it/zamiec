// Wspolne swiatlo: 8 najblizszych latarni + reflektory auta. Wszystko wzgledem kamery glownej (kamera w 0,0,0).
import * as THREE from 'three'; import { TEL, ASFALT } from './auto';
export const NL = TEL ? 4 : 8;
export const U = {
  uL: { value: Array.from({ length: NL }, () => new THREE.Vector3(0, -999, 0)) }, uLC: { value: Array.from({ length: NL }, () => new THREE.Color(0)) },
  uHP: { value: new THREE.Vector3() }, uHF: { value: new THREE.Vector3(0, 0, -1) }, uHR: { value: new THREE.Vector3(1, 0, 0) }, uHU: { value: new THREE.Vector3(0, 1, 0) }, uHI: { value: 1 },
  uHigh: { value: 0 }, tSh: { value: null as THREE.Texture | null }, uShT: { value: new Array(NL).fill(-1) as number[] }, uTP: { value: new THREE.Vector3() }, uTC: { value: new THREE.Color(0) }, uHz: { value: 0 }, uFog: { value: .011 }, uTime: { value: 0 }, tSun: { value: null as THREE.Texture | null }, uSunO: { value: new THREE.Vector3() }, uAmb: { value: new THREE.Color(.0042, .0045, .005) },
};
export const LIGHT = (ASFALT ? '#define LATO\n' : '') + /* glsl */`
#define NL ${NL}
uniform vec3 uL[NL]; uniform vec3 uLC[NL]; uniform vec3 uHP,uHF,uHR,uHU,uAmb; uniform float uHI,uFog,uTime,uHigh,uHz;uniform vec3 uTP,uTC;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
#ifdef SHADOWS
uniform sampler2D tSh;uniform float uShT[NL];
float shd(int i,vec3 d){float t=uShT[i];if(t<-.5||d.y<.3)return 1.;vec2 q=-d.xz/d.y/3.7;float m=max(abs(q.x),abs(q.y));if(m>.97)return 1.;vec2 b=vec2(mod(t,4.),floor(t/4.));float r=length(d),s=0.;for(int k=0;k<${TEL ? 2 : 5};k++){float a=float(k)*2.4,e=.0035+.0026*float(k);vec2 u=(b+.5+.5*clamp(q+vec2(cos(a),sin(a))*e,-.985,.985))/vec2(4.,2.);s+=step(r-.3-r*.012,texture2D(tSh,u).r);}return mix(mix(.1,1.,s/${TEL ? '2.' : '5.'}),1.,smoothstep(.8,.97,m));}
#else
#define shd(i,d) 1.
#endif
#ifdef LATO
const vec3 SLON=vec3(.46,.76,.46);
uniform sampler2D tSun;uniform vec3 uSunO;
// cien slonca: drzewa i domy z mapy, auto liczone wprost
float cien(vec3 P){vec3 S=normalize(SLON),A=vec3(.70710678,0.,-.70710678),B=cross(S,A),q=P+uSunO;vec2 u=vec2(dot(q,A),dot(q,B))/90.;float m=max(abs(u.x),abs(u.y)),r=1.;if(m<.98){float d=dot(q,S),s=0.;for(int k=0;k<6;k++){float a=float(k)*2.4+h21(P.xz*7.)*1.5,e=.0008+.00042*float(k);s+=step(texture2D(tSun,u*.5+.5+vec2(cos(a),sin(a))*e).r,d+.4);}r=mix(s/6.,1.,smoothstep(.85,.98,m));}
 return r;}
float podAutem(vec3 P,float h){vec3 c=(uHP+uTP)*.5,d=P+normalize(SLON)/.76*h-c;float x=abs(dot(d,uHR)),z=abs(dot(d,uHF)),L=length(uHP-uTP)*.5;return smoothstep(1.12,.78,x)*smoothstep(L+.2,L-.2,z);}
float cn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
// pogodne niebo z chmurami
vec3 niebo(vec3 r){float h=max(r.y,0.);vec3 c=mix(vec3(.60,.67,.74),vec3(.17,.33,.60),pow(h,.55));if(r.y>.01){vec2 q=r.xz/(r.y+.12)*1.1+uTime*.004;float n=cn(q)*.5+cn(q*2.1+7.)*.27+cn(q*4.3+3.)*.15+cn(q*9.)*.08;float m=smoothstep(.46,.74,n);c=mix(c,mix(vec3(.93,.93,.94),vec3(.6,.64,.7),smoothstep(.6,.95,n)),m*smoothstep(.01,.22,r.y)*.9);}return c+vec3(1.,.85,.6)*(pow(max(0.,dot(r,normalize(SLON))),60.)*.35);}
#endif
float cone(vec3 fromL){float c=-normalize(fromL).y;return .17+.83*smoothstep(.02,.62,c);}
// wiazka swiatel mijania: szeroka plama + hotspot, odciecie u gory lekko wyzej z prawej
float beam1(vec3 q){float z=dot(q,uHF);if(z<.2)return 0.;float x=dot(q,uHR)/z,y=dot(q,uHU)/z;
 float cut=smoothstep(.035,-.025,y-.05*smoothstep(0.,.35,x));float w=exp(-x*x*3.2)*exp(-y*y*22.)*.34+exp(-pow(x-.05,2.)*26.)*exp(-pow(y+.03,2.)*200.)*1.7;float lo=w*(cut*.95+.05);float hi=exp(-x*x*7.)*exp(-y*y*20.)*.9+exp(-x*x*50.)*exp(-(y-.015)*(y-.015)*110.)*3.6;return mix(lo,lo*.8+hi,uHigh)*uHI;}
// swiatla tylne (czerwone, wsteczne) i awaryjne
// dwa reflektory po bokach; z daleka zlewaja sie w jeden snop
float beam(vec3 p){vec3 q=p-uHP;
#ifdef LATO
return .12*beam1(q);
#endif
if(dot(q,q)>400.)return beam1(q);return .5*(beam1(q-uHR*.52)+beam1(q+uHR*.52));}
vec3 carL(vec3 P){vec3 d=P-uTP,f=P-uHP,d1=d-uHR*.6,d2=d+uHR*.6;float r2=dot(d,d),b=max(0.,dot(d*inversesqrt(r2+.01),-uHF)),e1=dot(d1,d1),e2=dot(d2,d2);return uTC*.5*(max(0.,dot(d1*inversesqrt(e1+.01),-uHF))/(e1+1.4)+max(0.,dot(d2*inversesqrt(e2+.01),-uHF))/(e2+1.4))+vec3(1.,.36,.03)*uHz*(b/(r2+1.6)+max(0.,.3+dot(normalize(f),uHF))/(dot(f,f)+1.6));}
vec3 headC=vec3(1.,.86,.66);
vec3 lit(vec3 P,vec3 N,vec3 alb,float rough,float spec,float wrap){vec3 V=normalize(-P),o=uAmb*alb*(.6+.4*N.y);
#ifdef LATO
 {vec3 S=normalize(SLON);o+=alb*(mix(vec3(.13,.13,.1),vec3(.33,.39,.47),N.y*.5+.5)+cien(P)*vec3(1.5,1.32,1.02)*max(0.,(dot(N,S)+wrap*.5)/(1.+wrap*.5)))+vec3(1.,.9,.7)*pow(max(dot(N,normalize(S+V)),0.),mix(180.,6.,rough))*spec*.6;}
#endif

 for(int i=0;i<NL;i++){vec3 d=uL[i]-P;float r2=dot(d,d);if(r2>5600.)continue;vec3 l=d*inversesqrt(r2);float nl=max(0.,(dot(N,l)+wrap)/(1.+wrap));vec3 H=normalize(l+V);
  float s=pow(max(dot(N,H),0.),mix(180.,6.,rough))*spec;o+=uLC[i]*cone(-d)*exp(-sqrt(r2)*uFog*1.4)/(r2+2.)*(alb*nl+s)*shd(i,d);}
 float b=beam(P);if(b>0.){vec3 d=uHP-P;float r2=dot(d,d);vec3 l=d*inversesqrt(r2);float nl=max(0.,(dot(N,l)+wrap)/(1.+wrap));o+=headC*b*260.*exp(-sqrt(r2)*uFog)/(r2+14.)*(alb*(nl*.85+.12)+pow(max(dot(N,normalize(l+V)),0.),30.)*spec*.4);}
 o+=carL(P)*alb*(.45+.55*max(0.,N.y));return o;}
// swiatlo dla platkow i dymu (bez normalnej)
vec3 litAir(vec3 P){vec3 o=uAmb;
#ifdef LATO
o+=vec3(.55,.6,.66);
#endif
for(int i=0;i<NL;i++){vec3 d=uL[i]-P;float r2=dot(d,d);o+=uLC[i]*cone(-d)/(r2+3.);}o+=headC*beam(P)*150./(dot(P-uHP,P-uHP)+20.);return o+carL(P)*.28;}
`;
export const TONE = /* glsl */`vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}`;
