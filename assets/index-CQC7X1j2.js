(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var mr=`attached`,fu=1e3,pu=1001,wu=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,ne=33776,j=33777,re=33778,ie=33779,ae=35840,M=35841,oe=35842,se=35843,ce=36196,le=37492,ue=37496,de=37488,fe=37489,pe=37490,me=37491,he=37808,ge=37809,_e=37810,ve=37811,ye=37812,be=37813,xe=37814,Se=37815,Ce=37816,we=37817,Te=37818,Ee=37819,et=37820,tt=37821,nt=36492,rt=36494,it=36495,at=36283,ot=36284,st=36285,ct=36286,lt=2300,ut=2301,dt=2302,N=2303,ft=2400,pt=2401,mt=2402,P=2500,ht=3200,gt=`srgb`,_t=`srgb-linear`,vt=`linear`,yt=`srgb`,bt=7680,xt=35044,St=35048,Ct=2e3;function wt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Tt={};function Et(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function en(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function F(...e){e=en(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function tn(...e){e=en(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function nn(...e){let t=e.join(` `);t in Tt||(Tt[t]=!0,F(...e))}var rn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},an=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},on=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),sn=1234567,cn=Math.PI/180,ln=180/Math.PI;function un(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(on[e&255]+on[e>>8&255]+on[e>>16&255]+on[e>>24&255]+`-`+on[t&255]+on[t>>8&255]+`-`+on[t>>16&15|64]+on[t>>24&255]+`-`+on[n&63|128]+on[n>>8&255]+`-`+on[n>>16&255]+on[n>>24&255]+on[r&255]+on[r>>8&255]+on[r>>16&255]+on[r>>24&255]).toLowerCase()}function dn(e,t,n){return Math.max(t,Math.min(n,e))}function fn(e,t){return(e%t+t)%t}function pn(e,t,n){return(1-n)*e+n*t}function mn(e){return 2**Math.floor(Math.log2(e))}function hn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function gn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=hn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function _n(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=hn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var vn={DEG2RAD:cn,RAD2DEG:ln,generateUUID:un,clamp:dn,euclideanModulo:fn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:pn,damp:function(e,t,n,r){return pn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(fn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(sn=e);let t=sn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*cn},radToDeg:function(e){return e*ln},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:mn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:F(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:_n,denormalize:gn},I=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dn(this.x,e.x,t.x),this.y=dn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dn(this.x,e,t),this.y=dn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:F(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dn(this.x,e.x,t.x),this.y=dn(this.y,e.y,t.y),this.z=dn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dn(this.x,e,t),this.y=dn(this.y,e,t),this.z=dn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bn.copy(this).projectOnVector(e),this.sub(bn)}reflect(e){return this.sub(bn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bn=new L,xn=new yn,Sn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return nn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Cn.makeScale(e,t)),this}rotate(e){return nn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Cn.makeRotation(-e)),this}translate(e,t){return nn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Cn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cn=new Sn,wn=new Sn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tn=new Sn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),En=function(){let e={enabled:!0,workingColorSpace:_t,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=er(e.r),e.g=er(e.g),e.b=er(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=tr(e.r),e.g=tr(e.g),e.b=tr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?vt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[_t]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:wn,fromXYZ:Tn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:t,whitePoint:r,transfer:yt,toXYZ:wn,fromXYZ:Tn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),e}();function er(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function tr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var nr,rr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nr===void 0&&(nr=wt(`canvas`)),nr.width=e.width,nr.height=e.height;let t=nr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=wt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=er(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(er(t[e]/255)*255):t[e]=er(t[e]);return{data:t,width:e.width,height:e.height}}return F(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ir=0,ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=un(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(or(r[t].image)):e.push(or(r[t]))}else e=or(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function or(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?rr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(F(`Texture: Unable to serialize Texture.`),{})}var sr=0,cr=new L,lr=class e extends an{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=pu,i=pu,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sr++}),this.uuid=un(),this.name=``,this.source=new ar(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new I(0,0),this.repeat=new I(1,1),this.center=new I(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Sn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cr).x}get height(){return this.source.getSize(cr).y}get depth(){return this.source.getSize(cr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){F(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fu:e.x-=Math.floor(e.x);break;case pu:e.x=e.x<0?0:1;break;case wu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case fu:e.y-=Math.floor(e.y);break;case pu:e.y=e.y<0?0:1;break;case wu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};lr.DEFAULT_IMAGE=null,lr.DEFAULT_MAPPING=300,lr.DEFAULT_ANISOTROPY=1;var ur=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dn(this.x,e.x,t.x),this.y=dn(this.y,e.y,t.y),this.z=dn(this.z,e.z,t.z),this.w=dn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dn(this.x,e,t),this.y=dn(this.y,e,t),this.z=dn(this.z,e,t),this.w=dn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dr=class extends an{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ur(0,0,e,t),this.scissorTest=!1,this.viewport=new ur(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new lr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ar(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},fr=class extends dr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pr=class extends lr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=pu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends lr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=pu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},R=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/hr.setFromMatrixColumn(e,0).length(),i=1/hr.setFromMatrixColumn(e,1).length(),a=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_r,e,vr)}lookAt(e,t,n){let r=this.elements;return xr.subVectors(e,t),xr.lengthSq()===0&&(xr.z=1),xr.normalize(),yr.crossVectors(n,xr),yr.lengthSq()===0&&(Math.abs(n.z)===1?xr.x+=1e-4:xr.z+=1e-4,xr.normalize(),yr.crossVectors(n,xr)),yr.normalize(),br.crossVectors(xr,yr),r[0]=yr.x,r[4]=br.x,r[8]=xr.x,r[1]=yr.y,r[5]=br.y,r[9]=xr.y,r[2]=yr.z,r[6]=br.z,r[10]=xr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],ne=r[3],j=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*O+c*ne,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*A+c*re,i[12]=a*w+o*ee+s*te+c*ie,i[1]=l*x+u*T+d*O+f*ne,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*A+f*re,i[13]=l*w+u*ee+d*te+f*ie,i[2]=p*x+m*T+h*O+g*ne,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*A+g*re,i[14]=p*w+m*ee+h*te+g*ie,i[3]=_*x+v*T+y*O+b*ne,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*A+b*re,i[15]=_*w+v*ee+y*te+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=hr.set(r[0],r[1],r[2]).length(),o=hr.set(r[4],r[5],r[6]).length(),s=hr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),gr.copy(this);let c=1/a,l=1/o,u=1/s;return gr.elements[0]*=c,gr.elements[1]*=c,gr.elements[2]*=c,gr.elements[4]*=l,gr.elements[5]*=l,gr.elements[6]*=l,gr.elements[8]*=u,gr.elements[9]*=u,gr.elements[10]*=u,t.setFromRotationMatrix(gr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ct,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ct,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hr=new L,gr=new R,_r=new L(0,0,0),vr=new L(1,1,1),yr=new L,br=new L,xr=new L,Sr=new R,Cr=new yn,wr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-dn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(dn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-dn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(dn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:F(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cr.setFromEuler(this),this.setFromQuaternion(Cr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wr.DEFAULT_ORDER=`XYZ`;var Tr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Er=0,ei=new L,ti=new yn,ni=new R,ri=new L,ii=new L,ai=new L,oi=new yn,si=new L(1,0,0),ci=new L(0,1,0),li=new L(0,0,1),ui={type:`added`},di={type:`removed`},fi={type:`childadded`,child:null},pi={type:`childremoved`,child:null},mi=!0,hi=!0,gi=class e extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Er++}),this.uuid=un(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new L,n=new wr,r=new yn,i=new L(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new R},normalMatrix:{value:new Sn}}),this.matrix=new R,this.matrixWorld=new R,this.matrixAutoUpdate=mi,this.matrixWorldAutoUpdate=hi,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.multiply(ti),this}rotateOnWorldAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.premultiply(ti),this}rotateX(e){return this.rotateOnAxis(si,e)}rotateY(e){return this.rotateOnAxis(ci,e)}rotateZ(e){return this.rotateOnAxis(li,e)}translateOnAxis(e,t){return ei.copy(e).applyQuaternion(this.quaternion),this.position.add(ei.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(si,e)}translateY(e){return this.translateOnAxis(ci,e)}translateZ(e){return this.translateOnAxis(li,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ri.copy(e):ri.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(ii,ri,this.up):ni.lookAt(ri,ii,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),ti.setFromRotationMatrix(ni),this.quaternion.premultiply(ti.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?tn(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null):tn(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,e,ai),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,oi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return nn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){nn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return nn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){nn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hi=e}};gi.DEFAULT_UP=new L(0,1,0);var _i=class extends gi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},vi={type:`move`},yi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},xi={h:0,s:0,l:0},Si={h:0,s:0,l:0};function Ci(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var z=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,En.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=En.workingColorSpace){return this.r=e,this.g=t,this.b=n,En.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=En.workingColorSpace){if(e=fn(e,1),t=dn(t,0,1),n=dn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ci(i,r,e+1/3),this.g=Ci(i,r,e),this.b=Ci(i,r,e-1/3)}return En.colorSpaceToWorking(this,r),this}setStyle(e,t=gt){function n(t){t!==void 0&&parseFloat(t)<1&&F(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:F(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);F(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=bi[e.toLowerCase()];return n===void 0?F(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return En.workingToColorSpace(wi.copy(this),e),Math.round(dn(wi.r*255,0,255))*65536+Math.round(dn(wi.g*255,0,255))*256+Math.round(dn(wi.b*255,0,255))}getHexString(e=gt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=En.workingColorSpace){En.workingToColorSpace(wi.copy(this),t);let n=wi.r,r=wi.g,i=wi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=En.workingColorSpace){return En.workingToColorSpace(wi.copy(this),t),e.r=wi.r,e.g=wi.g,e.b=wi.b,e}getStyle(e=gt){En.workingToColorSpace(wi.copy(this),e);let t=wi.r,n=wi.g,r=wi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Si),xi.s===0&&(xi.h=Si.h),Si.s===0&&(Si.h=xi.h);let n=pn(xi.h,Si.h,t),r=pn(xi.s,Si.s,t),i=pn(xi.l,Si.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wi=new z;z.NAMES=bi;var Ti=class extends gi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wr,this.environmentIntensity=1,this.environmentRotation=new wr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new L,ea=new L,ta=new L,na=new L,ra=new L,ia=new L,aa=new L,oa=new L,sa=new L,ca=new L,la=new ur,ua=new ur,da=new ur,fa=class e{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ei.subVectors(e,t),r.cross(Ei);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ei.subVectors(r,t),ea.subVectors(n,t),ta.subVectors(e,t);let a=Ei.dot(Ei),o=Ei.dot(ea),s=Ei.dot(ta),c=ea.dot(ea),l=ea.dot(ta),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,na)!==null&&na.x>=0&&na.y>=0&&na.x+na.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,na)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,na.x),s.addScaledVector(a,na.y),s.addScaledVector(o,na.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return la.setScalar(0),ua.setScalar(0),da.setScalar(0),la.fromBufferAttribute(e,t),ua.fromBufferAttribute(e,n),da.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(la,i.x),a.addScaledVector(ua,i.y),a.addScaledVector(da,i.z),a}static isFrontFacing(e,t,n,r){return Ei.subVectors(n,t),ea.subVectors(e,t),Ei.cross(ea).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ea.subVectors(this.a,this.b),Ei.cross(ea).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ra.subVectors(r,n),ia.subVectors(i,n),oa.subVectors(e,n);let s=ra.dot(oa),c=ia.dot(oa);if(s<=0&&c<=0)return t.copy(n);sa.subVectors(e,r);let l=ra.dot(sa),u=ia.dot(sa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ra,a);ca.subVectors(e,i);let f=ra.dot(ca),p=ia.dot(ca);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ia,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return aa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(aa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ra,a).addScaledVector(ia,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pa=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ha.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ha.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ha.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ha):ha.fromBufferAttribute(r,t),ha.applyMatrix4(e.matrixWorld),this.expandByPoint(ha);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ha),ha.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ca),wa.subVectors(this.max,Ca),_a.subVectors(e.a,Ca),va.subVectors(e.b,Ca),ya.subVectors(e.c,Ca),!to(eo,_a,va,ya,wa)))return!1;ba.subVectors(va,_a),xa.subVectors(ya,va),Sa.subVectors(_a,ya);let t=[0,-ba.z,ba.y,0,-xa.z,xa.y,0,-Sa.z,Sa.y,ba.z,0,-ba.x,xa.z,0,-xa.x,Sa.z,0,-Sa.x,-ba.y,ba.x,0,-xa.y,xa.x,0,-Sa.y,Sa.x,0];return to(t,_a,va,ya,wa)?(Ta.crossVectors(ba,xa),t=[Ta.x,Ta.y,Ta.z],to(t,_a,va,ya,wa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ha).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ha).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ma)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ma=[new L,new L,new L,new L,new L,new L,new L,new L],ha=new L,ga=new pa,_a=new L,va=new L,ya=new L,ba=new L,xa=new L,Sa=new L,Ca=new L,wa=new L,Ta=new L,Ea=new L,eo=[1,0,0,0,1,0,0,0,1];function to(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ea.fromArray(e,a);let o=i.x*Math.abs(Ea.x)+i.y*Math.abs(Ea.y)+i.z*Math.abs(Ea.z),s=t.dot(Ea),c=n.dot(Ea),l=r.dot(Ea);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var no=new L,ro=new I,io=0,ao=class extends an{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:io++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=xt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:hn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix4(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyNormalMatrix(e),this.setXYZ(t,no.x,no.y,no.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.transformDirection(e),this.setXYZ(t,no.x,no.y,no.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?gn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.array):Math.round(e*t)}},oo=class extends ao{constructor(e,t,n){super(new Uint16Array(e),t,n)}},so=class extends ao{constructor(e,t,n){super(new Uint32Array(e),t,n)}},B=class extends ao{constructor(e,t,n){super(new Float32Array(e),t,n)}},co=new pa,lo=new L,uo=new L,fo=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?co.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(lo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(uo)),this.expandByPoint(lo.copy(e.center).sub(uo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},po=0,mo=new R,ho=new gi,go=new L,_o=new pa,vo=new pa,yo=new L,bo=new L,xo=new L,So=class e extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:po++}),this.uuid=un(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?so:oo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Sn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mo.makeRotationFromQuaternion(e),this.applyMatrix4(mo),this}rotateX(e){return mo.makeRotationX(e),this.applyMatrix4(mo),this}rotateY(e){return mo.makeRotationY(e),this.applyMatrix4(mo),this}rotateZ(e){return mo.makeRotationZ(e),this.applyMatrix4(mo),this}translate(e,t,n){return mo.makeTranslation(e,t,n),this.applyMatrix4(mo),this}scale(e,t,n){return mo.makeScale(e,t,n),this.applyMatrix4(mo),this}lookAt(e){return ho.lookAt(e),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new B(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&F(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)tn(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_o.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,_o.min),xo.addVectors(this.boundingBox.max,_o.max),this.boundingBox.expandByPoint(bo),this.boundingBox.expandByPoint(xo)):(this.boundingBox.expandByPoint(_o.min),this.boundingBox.expandByPoint(_o.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tn(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)tn(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new L,1/0);else if(e){let n=this.boundingSphere.center;if(_o.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vo.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(_o.min,vo.min),xo.addVectors(_o.max,vo.max),_o.expandByPoint(bo),_o.expandByPoint(xo)):(_o.expandByPoint(vo.min),_o.expandByPoint(vo.max))}_o.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)yo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(yo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)yo.fromBufferAttribute(a,t),o&&(go.fromBufferAttribute(e,t),yo.add(go)),r=Math.max(r,n.distanceToSquared(yo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&tn(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tn(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ao(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new L,s[e]=new L;let l=new L,u=new L,d=new L,f=new I,p=new I,m=new I,h=new L,g=new L;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new L,b=new L,x=new L,S=new L;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ao(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new L,i=new L,a=new L,o=new L,s=new L,c=new L,l=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yo.fromBufferAttribute(e,t),yo.normalize(),e.setXYZ(t,yo.x,yo.y,yo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ao(a,r,i)}if(this.index===null)return F(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Co=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=xt,this.updateRanges=[],this.version=0,this.uuid=un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=un()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var To=new L,Eo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:hn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyMatrix4(e),this.setXYZ(t,To.x,To.y,To.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyNormalMatrix(e),this.setXYZ(t,To.x,To.y,To.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.transformDirection(e),this.setXYZ(t,To.x,To.y,To.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Et(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ao(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Et(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?gn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.data.array):Math.round(e*t)}},es=new L,ts=new L,ns=new Sn,rs=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=es.subVectors(n,t).cross(ts.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(es),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ns.getNormalMatrix(e),r=this.coplanarPoint(es).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},is=0,as=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:is++}),this.uuid=un(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new z(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bt,this.stencilZFail=bt,this.stencilZPass=bt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){F(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new z().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new rs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new I().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new I().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},os=new L,ss=new L,cs=new L,ls=new L,us=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ss.copy(e).add(t).multiplyScalar(.5),cs.copy(t).sub(e).normalize(),ls.copy(this.origin).sub(ss);let i=e.distanceTo(t)*.5,a=-this.direction.dot(cs),o=ls.dot(this.direction),s=-ls.dot(cs),c=ls.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ss).addScaledVector(cs,d),f}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let n=os.dot(this.direction),r=os.dot(os)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,ne;if(y>=b&&y>=x?(w=s,D=u,k=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let j=S/w,re=C/w,ie=1/w,ae=T-j*D,M=E-re*D,oe=ee-j*k,se=O-re*k,ce=A-j*ne,le=te-re*ne,ue=ce*se-le*oe,de=ae*le-M*ce,fe=oe*M-se*ae;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=ie*(ue*D+de*k+fe*ne);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ds=class extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fs=new R,ps=new us,ms=new fo,hs=new L,gs=new L,_s=new L,vs=new L,ys=new L,bs=new L,xs=new L,Ss=new I,Cs=new I,ws=new I,Ts=new ur,Es=new ur,ec=new L,tc=new L,nc=class extends gi{constructor(e=new So,t=new ds){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Es.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Ts.fromBufferAttribute(a[e],t),o?Es.addScaledVector(Ts,r):Es.addScaledVector(Ts.sub(n),r))}n.add(Es)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(i),ps.copy(e.ray).recast(e.near),ms.containsPoint(ps.origin)===!1&&(ps.intersectSphere(ms,hs)===null||ps.origin.distanceToSquared(hs)>(e.far-e.near)**2)||(fs.copy(i).invert(),ps.copy(e.ray).applyMatrix4(fs),(n.boundingBox===null||ps.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=rc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=rc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=rc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=rc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function rc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,gs),e.getVertexAttribute(`position`,c,_s),e.getVertexAttribute(`position`,l,vs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;tc.copy(s),tc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(tc);return c<n.near||c>n.far?null:{distance:c,point:tc.clone(),object:e}}(e,t,n,r,gs,_s,vs,ec);if(u){let t=new L;fa.getBarycoord(ec,gs,_s,vs,t),i&&(e.getVertexAttribute(`uv`,s,Ss),e.getVertexAttribute(`uv`,c,Cs),e.getVertexAttribute(`uv`,l,ws),u.uv=new I().addScaledVector(Ss,t.x).addScaledVector(Cs,t.y).addScaledVector(ws,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Ss),e.getVertexAttribute(`uv1`,c,Cs),e.getVertexAttribute(`uv1`,l,ws),u.uv1=new I().addScaledVector(Ss,t.x).addScaledVector(Cs,t.y).addScaledVector(ws,t.z)),o&&(e.getVertexAttribute(`normal`,s,ys),e.getVertexAttribute(`normal`,c,bs),e.getVertexAttribute(`normal`,l,xs),u.normal=new L().addScaledVector(ys,t.x).addScaledVector(bs,t.y).addScaledVector(xs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new L,materialIndex:0};fa.getNormal(gs,_s,vs,n.normal),u.face=n,u.barycoord=t}return u}var ic=new ur,ac=new ur,oc=new ur,sc=new ur,cc=new ur,lc=new L,uc=new fo,dc=new R,fc=new us,pc=class extends nc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=mr,this.bindMatrix=new R,this.bindMatrixInverse=new R,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,lc),this.boundingBox.expandByPoint(lc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,lc),this.boundingSphere.expandByPoint(lc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uc.copy(this.boundingSphere),uc.applyMatrix4(r),e.ray.intersectsSphere(uc)!==!1&&(dc.copy(r).invert(),fc.copy(e.ray).applyMatrix4(dc),this.boundingBox===null||fc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,fc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(cc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,cc),n.x=cc.x,n.y=cc.y,n.z=cc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ur,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():F(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ac.fromBufferAttribute(r.attributes.skinIndex,e),oc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ic.copy(t),t.set(0,0,0,0)):(ic.set(t.x,t.y,t.z,1),t.set(0,0,0)),ic.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=oc.getComponent(e);if(r!==0){let i=ac.getComponent(e);sc.copy(ic).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(sc,r)}}return t.isVector4&&(t.w=ic.w),t.applyMatrix4(this.bindMatrixInverse)}},mc=class extends gi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},hc=class extends lr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gc=new R,_c=new R,vc=class e{constructor(e=[],t=[]){this.uuid=un(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){F(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new R)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new R;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:_c;gc.multiplyMatrices(i,t[r]),gc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(F(`Skeleton: No bone found with UUID:`,r),i=new mc),this.bones.push(i),this.boneInverses.push(new R().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},yc=class extends ao{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bc=new R,xc=new R,Sc=[],Cc=new pa,wc=new R,Tc=new nc,Ec=new fo,el=class extends nc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,wc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bc),Cc.copy(e.boundingBox).applyMatrix4(bc),this.boundingBox.union(Cc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bc),Ec.copy(e.boundingSphere).applyMatrix4(bc),this.boundingSphere.union(Ec)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Tc.geometry=this.geometry,Tc.material=this.material,Tc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ec.copy(this.boundingSphere),Ec.applyMatrix4(n),e.ray.intersectsSphere(Ec)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,bc),xc.multiplyMatrices(n,bc),Tc.matrixWorld=xc,Tc.raycast(e,Sc);for(let e=0,n=Sc.length;e<n;e++){let n=Sc[e];n.instanceId=i,n.object=this,t.push(n)}Sc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new hc(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},tl=new fo,nl=new I(.5,.5),rl=new L,il=class{constructor(e=new rs,t=new rs,n=new rs,r=new rs,i=new rs,a=new rs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ct,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tl)}intersectsSprite(e){return tl.center.set(0,0,0),tl.radius=.7071067811865476+nl.distanceTo(e.center),tl.applyMatrix4(e.matrixWorld),this.intersectsSphere(tl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(rl.x=r.normal.x>0?e.max.x:e.min.x,rl.y=r.normal.y>0?e.max.y:e.min.y,rl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},al=new R,ol=class e{constructor(){this.coordinateSystem=Ct,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];al.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new il),n[e].setFromProjectionMatrix(al,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new il),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},sl=class extends as{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new z(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cl=new L,ll=new L,ul=new R,dl=new us,fl=new fo,pl=new L,ml=new L,hl=class extends gi{constructor(e=new So,t=new sl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)cl.fromBufferAttribute(t,e-1),ll.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=cl.distanceTo(ll);e.setAttribute(`lineDistance`,new B(n,1))}else F(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(r),fl.radius+=i,e.ray.intersectsSphere(fl)===!1)return;ul.copy(r).invert(),dl.copy(e.ray).applyMatrix4(ul);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=gl(this,e,dl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=gl(this,e,dl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=gl(this,e,dl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=gl(this,e,dl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function gl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(cl.fromBufferAttribute(s,i),ll.fromBufferAttribute(s,a),n.distanceSqToSegment(cl,ll,pl,ml)>r)return;pl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(pl);if(!(c<t.near||c>t.far))return{distance:c,point:ml.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var _l=new L,vl=new L,yl=class extends hl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)_l.fromBufferAttribute(t,e),vl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+_l.distanceTo(vl);e.setAttribute(`lineDistance`,new B(n,1))}else F(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},bl=class extends hl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},xl=class extends as{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new z(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sl=new R,Cl=new us,wl=new fo,Tl=new L,El=class extends gi{constructor(e=new So,t=new xl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(r),wl.radius+=i,e.ray.intersectsSphere(wl)===!1)return;Sl.copy(r).invert(),Cl.copy(e.ray).applyMatrix4(Sl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Tl.fromBufferAttribute(l,n),eu(Tl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Tl.fromBufferAttribute(l,a),eu(Tl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function eu(e,t,n,r,i,a,o){let s=Cl.distanceSqToPoint(e);if(s<n){let n=new L;Cl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var tu=class extends lr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nu=class extends lr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ru=class extends lr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},iu=class extends ru{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},au=class extends lr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ou=class e extends So{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new B(c,3)),this.setAttribute(`normal`,new B(l,3)),this.setAttribute(`uv`,new B(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new L;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},su=class e extends So{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new L,g=new L;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new B(o,3)),this.setAttribute(`normal`,new B(s,3)),this.setAttribute(`uv`,new B(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},cu=class e extends So{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new L,l=new I;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new B(a,3)),this.setAttribute(`normal`,new B(o,3)),this.setAttribute(`uv`,new B(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},lu=class e extends So{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new L,_=new L,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new B(u,3)),this.setAttribute(`normal`,new B(d,3)),this.setAttribute(`uv`,new B(f,2));function _(n){let i=p,a=new I,m=new L,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},uu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){F(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new I:new L);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,r=[],i=[],a=[],o=new L,s=new R;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new L)}i[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(dn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(dn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},du=class extends uu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new I){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends du{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var mu=new L,hu=new L,gu=new n,_u=new n,vu=new n,yu=class extends uu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(hu.subVectors(n[0],n[1]).add(n[0]),s=hu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(mu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=mu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),gu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),_u.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),vu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(gu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),_u.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),vu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(gu.calc(o),_u.calc(o),vu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new L().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function xu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function Su(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var Cu=class extends uu{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Su(e,n.x,r.x,i.x,a.x),Su(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},r=class extends uu{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Su(e,n.x,r.x,i.x,a.x),Su(e,n.y,r.y,i.y,a.y),Su(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tu=class extends uu{constructor(e=new I,t=new I){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new I){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eu=class extends uu{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new L){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ed=class extends uu{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=this.v0,r=this.v1,i=this.v2;return t.set(xu(e,n.x,r.x,i.x),xu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},td=class extends uu{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=this.v0,r=this.v1,i=this.v2;return t.set(xu(e,n.x,r.x,i.x),xu(e,n.y,r.y,i.y),xu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nd=class extends uu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new I){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(bu(a,o.x,s.x,c.x,l.x),bu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new I().fromArray(n))}return this}},rd=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:yu,CubicBezierCurve:Cu,CubicBezierCurve3:r,EllipseCurve:du,LineCurve:Tu,LineCurve3:Eu,QuadraticBezierCurve:ed,QuadraticBezierCurve3:td,SplineCurve:nd}),id=class extends uu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new rd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new rd[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ad=class extends id{constructor(e){super(),this.type=`Path`,this.currentPoint=new I,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Tu(this.currentPoint.clone(),new I(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ed(this.currentPoint.clone(),new I(e,t),new I(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Cu(this.currentPoint.clone(),new I(e,t),new I(n,r),new I(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new nd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new du(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},od=class extends ad{constructor(e){super(e),this.uuid=un(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ad().fromJSON(n))}return this}};function sd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=cd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=cd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(yd(o))}i.sort(hd);for(let e=0;e<i.length;e++)n=gd(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ud(a,o,n,s,c,l,0),o}function cd(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=rf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=rf(i/r|0,e[i],e[i+1],a);return a&&wd(a,a.next)&&(af(a),a=a.next),a}function ld(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(wd(n,n.next)||Cd(n.prev,n,n.next)===0)){if(af(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ud(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=vd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?fd(e,r,i,a):dd(e))t.push(c.i,e.i,l.i),af(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=pd(ld(e),t),ud(e,t,n,r,i,a,2)):o===2&&md(e,t,n,r,i,a):ud(ld(e),t,n,r,i,a,1);break}}}function dd(e){let t=e.prev,n=e.next;if(Cd(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&xd(r,o,i,s,a,c,p.x,p.y)&&Cd(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function fd(e,t,n,r){let i=e.prev,a=e.next;if(Cd(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=vd(f,p,t,n,r),_=vd(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&xd(o,l,s,u,c,d,v.x,v.y)&&Cd(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&xd(o,l,s,u,c,d,y.x,y.y)&&Cd(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&xd(o,l,s,u,c,d,v.x,v.y)&&Cd(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&xd(o,l,s,u,c,d,y.x,y.y)&&Cd(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function pd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!wd(r,i)&&Td(r,n,n.next,i)&&tf(r,i)&&tf(i,r)&&(t.push(r.i,n.i,i.i),af(n),af(n.next),n=e=i),n=n.next}while(n!==e);return ld(n)}function md(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Sd(o,e)){let s=nf(o,e);o=ld(o,o.next),s=ld(s,s.next),ud(o,t,n,r,i,a,0),ud(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function hd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function gd(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(wd(e,n))return n;do{if(wd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&bd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);tf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&_d(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=nf(n,e);return ld(r,r.next),ld(n,n.next)}function _d(e,t){return Cd(e.prev,e,t.prev)<0&&Cd(t.next,e,e.next)<0}function vd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function yd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function bd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function xd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&bd(e,t,n,r,i,a,o,s)}function Sd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Td(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(tf(e,t)&&tf(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(Cd(e.prev,e,t.prev)||Cd(e,t.prev,t))||wd(e,t)&&Cd(e.prev,e,e.next)>0&&Cd(t.prev,t,t.next)>0)}function Cd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function wd(e,t){return e.x===t.x&&e.y===t.y}function Td(e,t,n,r){let i=ef(Cd(e,t,n)),a=ef(Cd(e,t,r)),o=ef(Cd(n,r,e)),s=ef(Cd(n,r,t));return!!(i!==a&&o!==s||i===0&&Ed(e,n,t)||a===0&&Ed(e,r,t)||o===0&&Ed(n,e,r)||s===0&&Ed(n,t,r))}function Ed(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ef(e){return e>0?1:e<0?-1:0}function tf(e,t){return Cd(e.prev,e,e.next)<0?Cd(e,t,e.next)>=0&&Cd(e,e.prev,t)>=0:Cd(e,t,e.prev)<0||Cd(e,e.next,t)<0}function nf(e,t){let n=of(e.i,e.x,e.y),r=of(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function rf(e,t,n,r){let i=of(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function af(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function of(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var sf=class{static triangulate(e,t,n=2){return sd(e,t,n)}},cf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];lf(e),uf(n,e);let a=e.length;t.forEach(lf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,uf(n,t[e]);let o=sf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function lf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function uf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var df=class e extends So{constructor(e=new od([new I(.5,.5),new I(-.5,.5),new I(-.5,-.5),new I(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new B(r,3)),this.setAttribute(`uv`,new B(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?ff:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new L,b=new L,x=new L}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;cf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];cf.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function ee(e,t,n){return t||tn(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let O=C.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new I(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new I(r/a,i/a)}let A=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),A[e]=k(D[e],D[n],D[r]);let te=[],ne,j=A.concat();for(let e=0,t=E;e<t;e++){let t=w[e];ne=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),ne[e]=k(t[e],t[r],t[i]);te.push(ne),j=j.concat(ne)}let re;if(p===0)re=cf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=ee(D[t],A[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];ne=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=ee(n[e],ne[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}re=cf.triangulateShape(e,t)}let ie=re.length,ae=d+f;for(let e=0;e<O;e++){let t=l?ee(C[e],j[e],ae):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<O;t++){let n=l?ee(C[t],j[t],ae):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=ee(D[e],A[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];ne=te[e];for(let e=0,i=t.length;e<i;e++){let i=ee(t[e],ne[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=O*e;for(let e=0;e<ie;e++){let n=re[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=O*e;for(let e=0;e<ie;e++){let n=re[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ie;e++){let t=re[e];se(t[2],t[1],t[0])}for(let e=0;e<ie;e++){let t=re[e];se(t[0]+O*s,t[1]+O*s,t[2]+O*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;M(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];M(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function M(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=O*e,a=O*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){le(e),le(t),le(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function ce(e,t,i,a){le(e),le(t),le(a),le(t),le(i),le(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function le(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new rd[i.type]().fromJSON(i)),new e(r,t.options)}},ff={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new I(a,o),new I(s,c),new I(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new I(o,1-c),new I(l,1-d),new I(f,1-m),new I(h,1-_)]:[new I(s,1-c),new I(u,1-d),new I(p,1-m),new I(g,1-_)]}},pf=class e extends So{constructor(e=[new I(0,-.5),new I(.5,0),new I(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=dn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new L,d=new I,f=new L,p=new L,m=new L,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new B(a,3)),this.setAttribute(`uv`,new B(o,2)),this.setAttribute(`normal`,new B(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},mf=class e extends So{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new B(p,3)),this.setAttribute(`normal`,new B(m,3)),this.setAttribute(`uv`,new B(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},hf=class e extends So{constructor(e=new od([new I(0,.5),new I(-.5,-.5),new I(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new B(r,3)),this.setAttribute(`normal`,new B(i,3)),this.setAttribute(`uv`,new B(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;cf.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];cf.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=cf.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},gf=class e extends So{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new L,d=new L,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new B(p,3)),this.setAttribute(`normal`,new B(m,3)),this.setAttribute(`uv`,new B(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},_f=class e extends So{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new L,f=new L,p=new L;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new B(c,3)),this.setAttribute(`normal`,new B(l,3)),this.setAttribute(`uv`,new B(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},vf=class e extends So{constructor(e=new td(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,s=new L,c=new I,l=new L,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new B(u,3)),this.setAttribute(`normal`,new B(d,3)),this.setAttribute(`uv`,new B(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new rd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function yf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(xf(i))i.isRenderTargetTexture?(F(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(xf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function bf(e){let t={};for(let n=0;n<e.length;n++){let r=yf(e[n]);for(let e in r)t[e]=r[e]}return t}function xf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Sf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:En.workingColorSpace}var Cf={clone:yf,merge:bf},wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ef=class extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wf,this.fragmentShader=Tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new z().setHex(r.value);break;case`v2`:this.uniforms[n].value=new I().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ur().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Sn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new R().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ep=class extends Ef{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},tp=class extends as{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new z(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new I(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},np=class extends tp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new I(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new z(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new z(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new z(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return dn(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return nn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){nn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},rp=class extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ht,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ip=class extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ap(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function op(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function sp(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function cp(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var lp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},up=class extends lp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ft,endingEnd:ft}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case pt:i=e,o=2*t-n;break;case mt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case pt:a=e,s=2*n-t;break;case mt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},dp=class extends lp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},fp=class extends lp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},pp=class extends lp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=gp(n,t,g,y,r);i[p]=mp(x,o,_,b,m)}return i}};function mp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function hp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function gp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=mp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=hp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var _p=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ap(t,this.TimeBufferType),this.values=ap(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ap(e.times,Array),values:ap(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),op(e.settings)&&(n.settings={inTangents:ap(e.settings.inTangents,Array),outTangents:ap(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new up(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new pp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lt:t=this.InterpolantFactoryMethodDiscrete;break;case ut:t=this.InterpolantFactoryMethodLinear;break;case dt:t=this.InterpolantFactoryMethodSmooth;break;case N:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return F(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lt;case this.InterpolantFactoryMethodLinear:return ut;case this.InterpolantFactoryMethodSmooth:return dt;case this.InterpolantFactoryMethodBezier:return N}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;op(this.settings)&&(vp(this.settings.inTangents,e),vp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;op(this.settings)&&(yp(this.settings.inTangents,e),yp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tn(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(tn(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){tn(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){tn(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){tn(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===dt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,op(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function vp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function yp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}_p.prototype.ValueTypeName=``,_p.prototype.TimeBufferType=Float32Array,_p.prototype.ValueBufferType=Float32Array,_p.prototype.DefaultInterpolation=ut;var bp=class extends _p{constructor(e,t,n){super(e,t,n)}};bp.prototype.ValueTypeName=`bool`,bp.prototype.ValueBufferType=Array,bp.prototype.DefaultInterpolation=lt,bp.prototype.InterpolantFactoryMethodLinear=void 0,bp.prototype.InterpolantFactoryMethodSmooth=void 0;var xp=class extends _p{constructor(e,t,n,r){super(e,t,n,r)}};xp.prototype.ValueTypeName=`color`;var Sp=class extends _p{constructor(e,t,n,r){super(e,t,n,r)}};Sp.prototype.ValueTypeName=`number`;var Cp=class extends lp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)yn.slerpFlat(i,0,a,c-o,a,c,s);return i}},wp=class extends _p{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Cp(this.times,this.values,this.getValueSize(),e)}};wp.prototype.ValueTypeName=`quaternion`,wp.prototype.InterpolantFactoryMethodSmooth=void 0;var Tp=class extends _p{constructor(e,t,n){super(e,t,n)}};Tp.prototype.ValueTypeName=`string`,Tp.prototype.ValueBufferType=Array,Tp.prototype.DefaultInterpolation=lt,Tp.prototype.InterpolantFactoryMethodLinear=void 0,Tp.prototype.InterpolantFactoryMethodSmooth=void 0;var Ep=class extends _p{constructor(e,t,n,r){super(e,t,n,r)}};Ep.prototype.ValueTypeName=`vector`;var em=class{constructor(e=``,t=-1,n=[],r=P){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=un(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(tm(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(_p.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=sp(o);o=cp(o,1,c),s=cp(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new Sp(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function tm(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return Sp;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Ep;case`color`:return xp;case`quaternion`:return wp;case`bool`:case`boolean`:return bp;case`string`:return Tp}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),op(e.settings)&&(n.settings={inTangents:ap(e.settings.inTangents,Float32Array),outTangents:ap(e.settings.outTangents,Float32Array)}),n}var nm={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(rm(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!rm(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function rm(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var im=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},am=class{constructor(e){this.manager=e===void 0?im:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};am.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var om={},sm=class extends Error{constructor(e,t){super(e),this.response=t}},cm=class extends am{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=nm.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(om[e]!==void 0){om[e].push({onLoad:t,onProgress:n,onError:r});return}om[e]=[],om[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&F(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=om[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new sm(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{nm.add(`file:${e}`,t);let n=om[e];delete om[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=om[e];if(n===void 0)throw this.manager.itemError(e),t;delete om[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},lm=new WeakMap,um=class extends am{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=nm.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=lm.get(a);e===void 0&&(e=[],lm.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=wt(`img`);function s(){l(),t&&t(this);let n=lm.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}lm.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),nm.remove(`image:${e}`);let n=lm.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}lm.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),nm.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},dm=class extends am{constructor(e){super(e)}load(e,t,n,r){let i=new lr,a=new um(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},fm=class extends gi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new z(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pm=class extends fm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new z(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mm=new R,hm=new L,gm=new L,_m=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new I(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new R,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new il,this._frameExtents=new I(1,1),this._viewportCount=1,this._viewports=[new ur(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hm.setFromMatrixPosition(e.matrixWorld),t.position.copy(hm),gm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){mm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(mm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(mm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vm=new L,ym=new yn,bm=new L,xm=class extends gi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new R,this.projectionMatrix=new R,this.projectionMatrixInverse=new R,this.coordinateSystem=Ct,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vm,ym,bm),bm.x===1&&bm.y===1&&bm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vm,ym,bm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(vm,ym,bm),bm.x===1&&bm.y===1&&bm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vm,ym,bm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Sm=new L,Cm=new I,wm=new I,Tm=class extends xm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ln*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ln*2*Math.atan(Math.tan(cn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sm.x,Sm.y).multiplyScalar(-e/Sm.z),Sm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sm.x,Sm.y).multiplyScalar(-e/Sm.z)}getViewSize(e,t){return this.getViewBounds(e,Cm,wm),t.subVectors(wm,Cm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Em=class extends _m{constructor(){super(new Tm(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ln*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},eh=class extends fm{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.target=new gi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Em}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},th=class extends _m{constructor(){super(new Tm(90,1,.5,500)),this.isPointLightShadow=!0}},nh=class extends fm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new th}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rh=class extends xm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ih=class extends _m{constructor(){super(new rh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ah=class extends fm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.target=new gi,this.shadow=new ih}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},oh=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},sh=class extends So{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ch=new WeakMap,lh=class extends am{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&F(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&F(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=nm.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{ch.has(a)===!0?(r&&r(ch.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return nm.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),ch.set(s,t),nm.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});nm.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},uh=-90,dh=1,fh=class extends gi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tm(uh,dh,e,t);r.layers=this.layers,this.add(r);let i=new Tm(uh,dh,e,t);i.layers=this.layers,this.add(i);let a=new Tm(uh,dh,e,t);a.layers=this.layers,this.add(a);let o=new Tm(uh,dh,e,t);o.layers=this.layers,this.add(o);let s=new Tm(uh,dh,e,t);s.layers=this.layers,this.add(s);let c=new Tm(uh,dh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ph=class extends Tm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},mh=RegExp(`[\\[\\]\\.:\\/]`,`g`),hh=`[^\\[\\]\\.:\\/]`,gh=`((?:WC+[\\/:])*)`.replace(`WC`,hh),_h=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,hh),vh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,hh),yh=RegExp(`^`+gh+`([^\\[\\]:\\/]+)?`+_h+vh+`$`),bh=[`material`,`materials`,`bones`,`map`],xh=[`__proto__`,`constructor`,`prototype`],Sh=class{constructor(e,t,n){let r=n||Ch.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ch=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(mh,``)}static parseTrackName(e){let t=yh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);bh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){F(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(xh.includes(r)||xh.includes(n.objectIndex)||xh.includes(i)||xh.includes(a)){tn(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){tn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){tn(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){tn(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){tn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){tn(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){tn(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){tn(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){tn(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){tn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){tn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){tn(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ch.Composite=Sh,Ch.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ch.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ch.prototype.GetterByBindingType=[Ch.prototype._getValue_direct,Ch.prototype._getValue_array,Ch.prototype._getValue_arrayElement,Ch.prototype._getValue_toArray],Ch.prototype.SetterByBindingTypeAndVersioning=[[Ch.prototype._setValue_direct,Ch.prototype._setValue_direct_setNeedsUpdate,Ch.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ch.prototype._setValue_array,Ch.prototype._setValue_array_setNeedsUpdate,Ch.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ch.prototype._setValue_arrayElement,Ch.prototype._setValue_arrayElement_setNeedsUpdate,Ch.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ch.prototype._setValue_fromArray,Ch.prototype._setValue_fromArray_setNeedsUpdate,Ch.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wh=new R,Th=class{constructor(e,t,n=0,r=1/0){this.ray=new us(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tn(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return wh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wh),this}intersectObject(e,t=!0,n=[]){return eg(e,this,n,t),n.sort(Eh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)eg(e[r],this,n,t);return n.sort(Eh),n}};function Eh(e,t){return e.distance-t.distance}function eg(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)eg(r[e],t,n,!0)}}function tg(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case ne:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case re:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case M:case se:return Math.max(e,16)*Math.max(t,8)/4;case ae:case oe:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case pe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case tt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case nt:case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*8;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?F(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ng(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function rg(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var ig={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},ag=class extends fr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new tu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ou(5,5,5),i=new Ef({name:`CubemapFromEquirect`,uniforms:yf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new nc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new fh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},og=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fh(1,10,null),this._boxMesh=new nc(new ou(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ug(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ug(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sg(e,t,n){return new ag(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:_t,depthBuffer:n})}function cg(e,t,n){return new Ef({name:e,uniforms:t,vertexShader:ig.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function lg(e){return cg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ug(e){return cg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dg=256,fg=256,pg=512,mg=class{constructor(e){this._cubeMapGenerator=new og(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(mn(6/i),16),dg),o=Math.min(2*a,fg),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=sg(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=cg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(mn(n),fg),pg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},V={common:{diffuse:{value:new z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Sn},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Sn}},envmap:{envMap:{value:null},envMapRotation:{value:new Sn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Sn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Sn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Sn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Sn},normalScale:{value:new I(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Sn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Sn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Sn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Sn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new z(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0},uvTransform:{value:new Sn}},sprite:{diffuse:{value:new z(0xffffff)},opacity:{value:1},center:{value:new I(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Sn},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0}}},hg={basic:{uniforms:bf([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.fog]),vertexShader:ig.meshbasic_vert,fragmentShader:ig.meshbasic_frag},lambert:{uniforms:bf([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new z(0)},envMapIntensity:{value:1}}]),vertexShader:ig.meshlambert_vert,fragmentShader:ig.meshlambert_frag},phong:{uniforms:bf([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new z(0)},specular:{value:new z(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ig.meshphong_vert,fragmentShader:ig.meshphong_frag},standard:{uniforms:bf([V.common,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.roughnessmap,V.metalnessmap,V.fog,V.lights,{emissive:{value:new z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ig.meshphysical_vert,fragmentShader:ig.meshphysical_frag},toon:{uniforms:bf([V.common,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.gradientmap,V.fog,V.lights,{emissive:{value:new z(0)}}]),vertexShader:ig.meshtoon_vert,fragmentShader:ig.meshtoon_frag},matcap:{uniforms:bf([V.common,V.bumpmap,V.normalmap,V.displacementmap,V.fog,{matcap:{value:null}}]),vertexShader:ig.meshmatcap_vert,fragmentShader:ig.meshmatcap_frag},points:{uniforms:bf([V.points,V.fog]),vertexShader:ig.points_vert,fragmentShader:ig.points_frag},dashed:{uniforms:bf([V.common,V.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ig.linedashed_vert,fragmentShader:ig.linedashed_frag},depth:{uniforms:bf([V.common,V.displacementmap]),vertexShader:ig.depth_vert,fragmentShader:ig.depth_frag},normal:{uniforms:bf([V.common,V.bumpmap,V.normalmap,V.displacementmap,{opacity:{value:1}}]),vertexShader:ig.meshnormal_vert,fragmentShader:ig.meshnormal_frag},sprite:{uniforms:bf([V.sprite,V.fog]),vertexShader:ig.sprite_vert,fragmentShader:ig.sprite_frag},background:{uniforms:{uvTransform:{value:new Sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ig.background_vert,fragmentShader:ig.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Sn}},vertexShader:ig.backgroundCube_vert,fragmentShader:ig.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ig.cube_vert,fragmentShader:ig.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ig.equirect_vert,fragmentShader:ig.equirect_frag},distance:{uniforms:bf([V.common,V.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ig.distance_vert,fragmentShader:ig.distance_frag},shadow:{uniforms:bf([V.lights,V.fog,{color:{value:new z(0)},opacity:{value:1}}]),vertexShader:ig.shadow_vert,fragmentShader:ig.shadow_frag}};hg.physical={uniforms:bf([hg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Sn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Sn},clearcoatNormalScale:{value:new I(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Sn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Sn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Sn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Sn},sheen:{value:0},sheenColor:{value:new z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Sn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Sn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Sn},transmissionSamplerSize:{value:new I},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Sn},attenuationDistance:{value:0},attenuationColor:{value:new z(0)},specularColor:{value:new z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Sn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Sn},anisotropyVector:{value:new I},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Sn}}]),vertexShader:ig.meshphysical_vert,fragmentShader:ig.meshphysical_frag};var gg={r:0,b:0,g:0},_g=new R,vg=new Sn;vg.set(-1,0,0,0,1,0,0,0,1);function yg(e,t,n,r,i,a){let o=new z(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new mg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(gg,Sf(e)),n.buffers.color.setClear(gg.r,gg.g,gg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new nc(new ou(1,1,1),new Ef({name:`BackgroundCubeMaterial`,uniforms:yf(hg.backgroundCube.uniforms),vertexShader:hg.backgroundCube.vertexShader,fragmentShader:hg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_g.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(vg),l.material.toneMapped=En.getTransfer(i.colorSpace)!==yt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new nc(new mf(2,2),new Ef({name:`BackgroundMaterial`,uniforms:yf(hg.background.uniforms),vertexShader:hg.background.vertexShader,fragmentShader:hg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=En.getTransfer(i.colorSpace)!==yt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function bg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function xg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Sg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(F(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&F(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&F(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Cg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new rs,s=new Sn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var wg=256,Tg=3,Eg=20,e_=256,t_=16,n_=3,r_=new L,i_=new z,a_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new og(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=r_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(i_));let h=new fh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wg,mn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?wg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sg(e,!1,!1),n=Math.log2(e)-Tg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${e_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=cg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:t_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/t_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-n_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(e_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Eg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function o_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new a_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new a_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new ag(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function s_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&nn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function c_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?so:oo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function l_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function u_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:tn(`WebGLInfo: Unknown draw mode:`,r)}}}}function d_(e,t,n){let r=new WeakMap,i=new ur;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new pr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new I(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function f_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var p_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function m_(e,t,n,r,i,a){let o=new fr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new So;u.setAttribute(`position`,new B([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new B([0,2,0,0,2,0],2));let d=new ep({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new nc(u,d),p=new rh(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new fr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new fr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ru(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},En.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=p_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var h_=new lr,g_=new ru(1,1),__=new iu(1),v_=new pr,y_=new e,b_=new tu,x_=[],S_=[],C_=new Float32Array(16),w_=new Float32Array(9),T_=new Float32Array(4);function E_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=x_[i];if(a===void 0&&(a=new Float32Array(i),x_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function e1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function t1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function n1(e,t){let n=S_[t];n===void 0&&(n=new Int32Array(t),S_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function r1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function i1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e1(n,t))return;e.uniform2fv(this.addr,t),t1(n,t)}}function a1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(e1(n,t))return;e.uniform3fv(this.addr,t),t1(n,t)}}function o1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e1(n,t))return;e.uniform4fv(this.addr,t),t1(n,t)}}function s1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),t1(n,t)}else{if(e1(n,r))return;T_.set(r),e.uniformMatrix2fv(this.addr,!1,T_),t1(n,r)}}function c1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),t1(n,t)}else{if(e1(n,r))return;w_.set(r),e.uniformMatrix3fv(this.addr,!1,w_),t1(n,r)}}function l1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),t1(n,t)}else{if(e1(n,r))return;C_.set(r),e.uniformMatrix4fv(this.addr,!1,C_),t1(n,r)}}function u1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function d1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e1(n,t))return;e.uniform2iv(this.addr,t),t1(n,t)}}function f1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(e1(n,t))return;e.uniform3iv(this.addr,t),t1(n,t)}}function p1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e1(n,t))return;e.uniform4iv(this.addr,t),t1(n,t)}}function m1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function h1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e1(n,t))return;e.uniform2uiv(this.addr,t),t1(n,t)}}function g1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(e1(n,t))return;e.uniform3uiv(this.addr,t),t1(n,t)}}function _1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e1(n,t))return;e.uniform4uiv(this.addr,t),t1(n,t)}}function v1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function y1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?v1(g_):h_,n.setTexture2D(t||a,i)}function b1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||y_,i)}function x1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?v1(__):b_,n.setTextureCube(t||a,i)}function S1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||v_,i)}function C1(e,t){e.uniform1fv(this.addr,t)}function w1(e,t){let n=E_(t,this.size,2);e.uniform2fv(this.addr,n)}function T1(e,t){let n=E_(t,this.size,3);e.uniform3fv(this.addr,n)}function E1(e,t){let n=E_(t,this.size,4);e.uniform4fv(this.addr,n)}function e0(e,t){let n=E_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function t0(e,t){let n=E_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function n0(e,t){let n=E_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function r0(e,t){e.uniform1iv(this.addr,t)}function i0(e,t){e.uniform2iv(this.addr,t)}function a0(e,t){e.uniform3iv(this.addr,t)}function o0(e,t){e.uniform4iv(this.addr,t)}function s0(e,t){e.uniform1uiv(this.addr,t)}function c0(e,t){e.uniform2uiv(this.addr,t)}function l0(e,t){e.uniform3uiv(this.addr,t)}function u0(e,t){e.uniform4uiv(this.addr,t)}function d0(e,t,n){let r=this.cache,i=t.length,a=n1(n,i),o;e1(r,a)||(e.uniform1iv(this.addr,a),t1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?v1(g_):h_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function f0(e,t,n){let r=this.cache,i=t.length,a=n1(n,i);e1(r,a)||(e.uniform1iv(this.addr,a),t1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||y_,a[e])}function p0(e,t,n){let r=this.cache,i=t.length,a=n1(n,i),o;e1(r,a)||(e.uniform1iv(this.addr,a),t1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?v1(__):b_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function m0(e,t,n){let r=this.cache,i=t.length,a=n1(n,i);e1(r,a)||(e.uniform1iv(this.addr,a),t1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||v_,a[e])}var h0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return r1;case 35664:return i1;case 35665:return a1;case 35666:return o1;case 35674:return s1;case 35675:return c1;case 35676:return l1;case 5124:case 35670:return u1;case 35667:case 35671:return d1;case 35668:case 35672:return f1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return h1;case 36295:return g1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return x1;case 36289:case 36303:case 36311:case 36292:return S1}}(t.type)}},g0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return C1;case 35664:return w1;case 35665:return T1;case 35666:return E1;case 35674:return e0;case 35675:return t0;case 35676:return n0;case 5124:case 35670:return r0;case 35667:case 35671:return i0;case 35668:case 35672:return a0;case 35669:case 35673:return o0;case 5125:return s0;case 36294:return c0;case 36295:return l0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return m0}}(t.type)}},_0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},v0=/(\w+)(\])?(\[|\.)?/g;function y0(e,t){e.seq.push(t),e.map[t.id]=t}function b0(e,t,n){let r=e.name,i=r.length;for(v0.lastIndex=0;;){let a=v0.exec(r),o=v0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){y0(n,l===void 0?new h0(s,e,t):new g0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new _0(s),y0(n,e)),n=e}}}var x0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);b0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function S0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var C0=37297,w0=0,T0=new Sn;function E0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var ev={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},tv=new L;function nv(e){return e!==``}function rv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function iv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var av=/^[ \t]*#include +<([\w\d./]+)>/gm;function ov(e){return e.replace(av,sv)}function sv(e,t){let n=ig[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ov(n)}var cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lv(e){return e.replace(cv,uv)}function uv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function dv(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var fv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},pv={302:`ENVMAP_MODE_REFRACTION`},mv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function hv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return fv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:pv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:mv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(nv).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(nv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(nv).join(`
`)).length>0&&(g+=`
`)):(h=[dv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(nv).join(`
`),g=[dv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ig.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ev[t];return n===void 0?(F(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ig.colorspace_pars_fragment,function(e,t){let n=function(e){En._getMatrix(T0,En.workingColorSpace,e);let t=`mat3( ${T0.elements.map(e=>e.toFixed(4))} )`;switch(En.getTransfer(e)){case vt:return[t,`LinearTransferOETF`];case yt:return[t,`sRGBTransferOETF`];default:return F(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(En.getLuminanceCoefficients(tv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${tv.x.toFixed(4)}, ${tv.y.toFixed(4)}, ${tv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(nv).join(`
`)),o=ov(o),o=rv(o,n),o=iv(o,n),s=ov(s),s=rv(s,n),s=iv(s,n),o=lv(o),s=lv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=S0(i,i.VERTEX_SHADER,v),x=S0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=E0(i,b,`vertex`),n=E0(i,x,`fragment`);tn(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):F(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new x0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,C0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=w0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var gv=0,_v=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vv(e),t.set(e,n)),n}},vv=class{constructor(e){this.id=gv++,this.code=e,this.usedTimes=0}};function yv(e,t,n,r,i,a){let o=new Tr,s=new _v,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&F(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=hg[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,ae=!!x,M=ae&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,Ee=ge&&!!i.diffuseRoughnessMap,et=ye&&!!i.iridescenceMap,tt=ye&&!!i.iridescenceThicknessMap,nt=be&&!!i.sheenColorMap,rt=be&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=xe&&!!i.transmissionMap,ct=xe&&!!i.thicknessMap,lt=!!i.gradientMap,ut=!!i.alphaMap,dt=i.alphaTest>0,N=!!i.alphaHash,ft=!!i.extensions,pt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(pt=e.toneMapping);let mt=M?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,P={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:ne,instancingColor:ne&&m.instanceColor!==null,instancingMorph:ne&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:En.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:M,envMapMaxLod:M?mt.length-1:null,envMapSize:M?mt[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:Ee,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:be,sheenColorMap:nt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:xe,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:N,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:ut&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||ut),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:pt,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&En.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&En.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ft&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ft&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return P.vertexUv1s=c.has(1),P.vertexUv2s=c.has(2),P.vertexUv3s=c.has(3),c.clear(),P},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=hg[t];n=Cf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new hv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function bv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function xv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Sv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Cv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||xv),r.length>1&&r.sort(t||Sv),i.length>1&&i.sort(t||Sv)}}}function wv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Cv,e.set(t,[i])):n>=r.length?(i=new Cv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function Tv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new L,color:new z};break;case`SpotLight`:n={position:new L,direction:new L,color:new z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new L,color:new z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new L,skyColor:new z,groundColor:new z};break;case`RectAreaLight`:n={color:new z,position:new L,halfWidth:new L,halfHeight:new L}}return e[t.id]=n,n}}}var Ev=0;function ey(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ty(e){let t=new Tv,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new L,a=new R,o=new R;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(ey);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=V.LTC_FLOAT_1,r.rectAreaLTC2=V.LTC_FLOAT_2):(r.rectAreaLTC1=V.LTC_HALF_1,r.rectAreaLTC2=V.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=Ev++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function ny(e){let t=new ty(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function ry(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ny(e),t.set(n,[a])):r>=i.length?(a=new ny(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ay=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,oy=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],sy=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],cy=new R,ly=new L,uy=new L;function dy(e,t,n){let r=new il,a=new I,o=new I,c=new ur,l=new rp,u=new ip,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Ef({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new I},radius:{value:4}},vertexShader:iy,fragmentShader:ay}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new So;y.setAttribute(`position`,new ao(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new nc(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(F(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){F(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){F(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new fr(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ru(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new ag(a.x),p.map.depthTexture=new iu(a.x,h)):(p.map=new fr(a.x,a.y),p.map.depthTexture=new ru(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ly.setFromMatrixPosition(d.matrixWorld),e.position.copy(ly),uy.copy(e.position),uy.add(oy[t]),e.up.copy(sy[t]),e.lookAt(uy),e.updateMatrixWorld(),n.makeTranslation(-ly.x,-ly.y,-ly.z),cy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(cy,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new fr(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function fy(e,t){let n=new function(){let t=!1,n=new ur,r=null,i=new ur(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=rn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new z(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let ne=null,j={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new ur().fromArray(re),M=new ur().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:tn(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:tn(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:tn(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:tn(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+O-1:ne);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){tn(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){tn(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){tn(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){tn(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){tn(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){tn(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){tn(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){tn(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){tn(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){tn(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){M.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),M.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ne=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new z(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,ae.set(0,0,e.canvas.width,e.canvas.height),M.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function py(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new I,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):wt(`canvas`)}function w(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),F(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&F(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];F(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||F(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?vt:En.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,F(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function j(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,j),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function ae(t){t.removeEventListener(`dispose`,re),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let oe=0;function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)F(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)F(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=pe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=En.getPrimaries(En.workingColorSpace),r=i.colorSpace===``?null:En.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Ce(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(fe(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let le={[fu]:e.REPEAT,[pu]:e.CLAMP_TO_EDGE,[wu]:e.MIRRORED_REPEAT},ue={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&nn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,le[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=pe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=En.getPrimaries(En.workingColorSpace),r=i.colorSpace===``?null:En.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=Ce(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);fe(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=tg(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=tg(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=we(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=we(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ge(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,xe(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);Se(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let l=s.__webglTexture,u=xe(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)Se(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(u.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(En.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&F(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):tn(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=oe;return e>=u.maxTextures&&F(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),oe+=1,e},this.resetTextureUnits=function(){oe=0},this.getTextureUnits=function(){return oe},this.setTextureUnits=function(e){oe=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,re),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&Se(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),fe(l,o),ge(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}b.clear(),_.clear()}}function my(e,t){return{convert:function(n,r=``){let i,a=En.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var hy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_y=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new au(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ef({vertexShader:hy,fragmentShader:gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nc(new mf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vy=class extends an{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new _y,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new I,O=null,k=null,A=new Tm;A.viewport=new ur;let te=new Tm;te.viewport=new ur;let ne=[A,te],j=new ph,re=null,ie=null;function ae(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}re=null,ie=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,oe),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new fr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new ru(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new fr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=te.near=A.near=t,j.far=te.far=A.far=n,(re!==j.near||ie!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,ie=j.far),j.layers.mask=e.layers.mask|6,A.layers.mask=j.layers.mask&-5,te.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(A.projectionMatrix),j.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ln*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let ce=null,le=new ng;le.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[n];o===void 0&&(o=new Tm,o.layers.enable(n),o.viewport=new ur,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new au,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},yy=new R,by=new Sn;by.set(-1,0,0,0,1,0,0,0,1);function xy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(yy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(by),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Sf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function Sy(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?F(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):F(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var Cy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wy=null,Ty=class{constructor(e={}){let{canvas:t=function(){let e=wt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},ne=null,j=null,re=[],ie=[],ae=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,oe=!1,se=null,ce=null,le=null,ue=null;this._outputColorSpace=gt;let de=0,fe=0,pe=null,me=-1,he=null,ge=new ur,_e=new ur,ve=null,ye=new z(0),be=0,xe=t.width,Se=t.height,Ce=1,we=null,Te=null,Ee=new ur(0,0,xe,Se),et=new ur(0,0,xe,Se),tt=!1,nt=new il,rt=new ol,it=!1,at=!1,ot=new R,st=new L,ct=new ur,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function dt(){return pe===null?Ce:1}let N=n;function ft(e,n){return t.getContext(e,n)}let pt,mt,P,ht,_t,vt,yt,bt,xt,St,Tt,en,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,gn,!1),t.addEventListener(`webglcontextrestored`,_n,!1),t.addEventListener(`webglcontextcreationerror`,vn,!1),N===null){let t=`webgl2`;if((N=ft(t,e))===null)throw ft(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}mn()}catch(e){throw t.removeEventListener(`webglcontextlost`,gn,!1),t.removeEventListener(`webglcontextrestored`,_n,!1),t.removeEventListener(`webglcontextcreationerror`,vn,!1),tn(`WebGLRenderer: `+e.message),e}function mn(){pt=new s_(N),pt.init(),dn=new my(N,pt),mt=new Sg(N,pt,e,dn),P=new fy(N,pt),mt.reversedDepthBuffer&&g&&P.buffers.depth.setReversed(!0),ce=N.createFramebuffer(),le=N.createFramebuffer(),ue=N.createFramebuffer(),ht=new u_(N),_t=new bv,vt=new py(N,pt,P,_t,mt,dn,ht),yt=new o_(M),bt=new rg(N),fn=new bg(N,bt),xt=new c_(N,bt,ht,fn),St=new f_(N,xt,bt,fn,ht),cn=new d_(N,mt,vt),an=new Cg(_t),Tt=new yv(M,yt,pt,mt,fn,an),en=new xy(M,_t),nn=new wv,rn=new ry(pt),sn=new yg(M,yt,P,St,S,c),on=new dy(M,St,mt),pn=new Sy(N,ht,mt,P),ln=new xg(N,pt,ht),un=new l_(N,pt,ht),ht.programs=Tt.programs,M.capabilities=mt,M.extensions=pt,M.properties=_t,M.renderLists=nn,M.shadowMap=on,M.state=P,M.info=ht}C!==1009&&(ae=new m_(C,t.width,t.height,o,r,i));let hn=new vy(M,N);function gn(e){e.preventDefault(),Et(`WebGLRenderer: Context Lost.`),oe=!0}function _n(){Et(`WebGLRenderer: Context Restored.`),oe=!1;let e=ht.autoReset,t=on.enabled,n=on.autoUpdate,r=on.needsUpdate,i=on.type;mn(),ht.autoReset=e,on.enabled=t,on.autoUpdate=n,on.needsUpdate=r,on.type=i}function vn(e){tn(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function I(e){let t=e.target;t.removeEventListener(`dispose`,I),function(e){(function(e){let t=_t.get(e).programs;t!==void 0&&(t.forEach(function(e){Tt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Tt.releaseShaderCache(e)})(e),_t.remove(e)}(t)}function yn(e,t,n,r){se!==null&&e.isNodeMaterial&&se.setObject(r,e),it===!0&&an.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ir(e,t,r),e.side=0,e.needsUpdate=!0,ir(e,t,r),e.side=2):ir(e,t,r)}this.xr=hn,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(e){e!==void 0&&e!==Ce&&(Ce=e,this.setSize(xe,Se,!1))},this.getSize=function(e){return e.set(xe,Se)},this.setSize=function(e,n,r=!0){hn.isPresenting?F(`WebGLRenderer: Can't change size while VR device is presenting.`):(xe=e,Se=n,t.width=Math.floor(e*Ce),t.height=Math.floor(n*Ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(xe*Ce,Se*Ce).floor()},this.setDrawingBufferSize=function(e,n,r){xe=e,Se=n,Ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)tn(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){F(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ae.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ge)},this.getViewport=function(e){return e.copy(Ee)},this.setViewport=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),P.viewport(ge.copy(Ee).multiplyScalar(dt()).round())},this.getScissor=function(e){return e.copy(et)},this.setScissor=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),P.scissor(_e.copy(et).multiplyScalar(dt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(e){P.setScissorTest(tt=e)},this.setOpaqueSort=function(e){we=e},this.setTransparentSort=function(e){Te=e},this.getClearColor=function(e){return e.copy(sn.getClearColor())},this.setClearColor=function(){sn.setClearColor(...arguments)},this.getClearAlpha=function(){return sn.getClearAlpha()},this.setClearAlpha=function(){sn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(pe!==null){let t=pe.texture.format;e=w.has(t)}if(e){let e=pe.texture.type,t=T.has(e),n=sn.getClearColor(),r=sn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,N.clearBufferuiv(N.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,N.clearBufferiv(N.COLOR,0,D))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),se=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,gn,!1),t.removeEventListener(`webglcontextrestored`,_n,!1),t.removeEventListener(`webglcontextcreationerror`,vn,!1),ae!==null&&ae.dispose(),sn.dispose(),nn.dispose(),rn.dispose(),vt.dispose(),_t.dispose(),yt.dispose(),St.dispose(),xt.dispose(),fn.dispose(),pn.dispose(),Tt.dispose(),hn.dispose(),hn.removeEventListener(`sessionstart`,xn),hn.removeEventListener(`sessionend`,Sn),Cn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=lt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=lt),vt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=pe===null?M.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:En.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=yt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(g=M.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=_t.get(r),x=j.state.lights;if(it===!0&&(at===!0||e!==he)){let t=e===he&&r.id===me;an.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==an.numPlanes||b.numIntersection!==an.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===rr(j.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=_t.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ir(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):ir(r,t,i),se&&r.isNodeMaterial&&se.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(P.useProgram(w.program)&&(D=E=T=!0),r.id!==me&&(me=r.id,E=!0),T||he!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(N,`projectionMatrix`,e.projectionMatrix),O.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(N,st.setFromMatrixPosition(e.matrixWorld)),mt.logarithmicDepthBuffer&&O.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),he!==e&&(he=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(N,`sunShadowMap`,x.state.sunShadowMap,vt),x.state.directionalShadowMap.length>0&&O.setValue(N,`directionalShadowMap`,x.state.directionalShadowMap,vt),x.state.spotShadowMap.length>0&&O.setValue(N,`spotShadowMap`,x.state.spotShadowMap,vt),x.state.pointShadowMap.length>0&&O.setValue(N,`pointShadowMap`,x.state.pointShadowMap,vt)),i.isSkinnedMesh){O.setOptional(N,i,`bindMatrix`),O.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(N,`boneTexture`,e.boneTexture,vt))}i.isBatchedMesh&&(O.setOptional(N,i,`batchingTexture`),O.setValue(N,`batchingTexture`,i._matricesTexture,vt),O.setOptional(N,i,`batchingIdTexture`),O.setValue(N,`batchingIdTexture`,i._indirectTexture,vt),O.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(N,`batchingColorTexture`,i._colorsTexture,vt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&cn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(wy===null&&(wy=new hc(Cy,16,16,k,_),wy.name=`DFG_LUT`,wy.minFilter=s,wy.magFilter=s,wy.wrapS=pu,wy.wrapT=pu,wy.generateMipmaps=!1,wy.needsUpdate=!0),wy)),E){if(O.setValue(N,`toneMappingExposure`,M.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&en.refreshFogUniforms(A,a),en.refreshMaterialUniforms(A,r,Ce,Se,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}x0.upload(N,ar(b),A,vt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(x0.upload(N,ar(b),A,vt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(N,`center`,i.center),O.setValue(N,`modelViewMatrix`,i.modelViewMatrix),O.setValue(N,`normalMatrix`,i.normalMatrix),O.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];pn.update(n,w),pn.bind(n,w)}}return w}(e,t,n,r,i);P.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=xt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;fn.setup(i,r,c,n,l);let g,v=ln;if(l!==null&&(g=bt.get(l),(v=un).setIndex(g)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*dt()),v.setMode(N.LINES)):v.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*dt()),i.isLineSegments?v.setMode(N.LINES):i.isLineLoop?v.setMode(N.LINE_LOOP):v.setMode(N.LINE_STRIP)}else i.isPoints?v.setMode(N.POINTS):i.isSprite&&v.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(pt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?bt.get(l).bytesPerElement:1,o=_t.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),se!==null&&se.renderStart(e,t,n),j=rn.get(n),j.init(t),ie.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),se!==null&&se.updateLights(j.state.lightsArray),at=this.localClippingEnabled,(it=an.init(this.clippingPlanes,at))===!0&&an.setGlobalState(this.clippingPlanes,t),se!==null&&on.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];yn(o,n,t,e),r.add(o)}else yn(i,n,t,e),r.add(i)}}),j=ie.pop(),se!==null&&se.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=_t.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}pt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let bn=null;function xn(){Cn.stop()}function Sn(){Cn.start()}let Cn=new ng;function wn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ct.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ot);let i=St.update(e),a=e.material;a.visible&&ne.push(e,i,a,n,ct.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=St.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ct.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ct.copy(e.boundingSphere.center)),ct.applyMatrix4(e.matrixWorld).applyMatrix4(ot)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&ne.push(e,i,c,n,ct.z,s,t)}}else a.visible&&ne.push(e,i,a,n,ct.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wn(i[e],t,n,r)}function Tn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),it===!0&&an.setGlobalState(M.clippingPlanes,n),r&&P.viewport(ge.copy(r)),i.length>0&&tr(i,t,n),a.length>0&&tr(a,t,n),o.length>0&&tr(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function er(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=pt.has(`EXT_color_buffer_half_float`)||pt.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new fr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,mt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:En.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||ge;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),d=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ye),(be=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),ut&&sn.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),it===!0&&an.setGlobalState(M.clippingPlanes,r),tr(e,n,r),vt.updateMultisampleRenderTarget(a),vt.updateRenderTargetMipmap(a),pt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,nr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(vt.updateMultisampleRenderTarget(a),vt.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,d),M.setClearColor(ye,be),p!==void 0&&(r.viewport=p),M.toneMapping=f}function tr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&nr(o,t,n,s,l,c)}}function nr(e,t,n,r,i,a){se!==null&&i.isNodeMaterial&&se.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function rr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ir(e,t,n){t.isScene!==!0&&(t=lt);let r=_t.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Tt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Tt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=yt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,I),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return or(e,s),d}else s.uniforms=Tt.getUniforms(e),se!==null&&e.isNodeMaterial&&se.build(e,n,s),e.onBeforeCompile(s,M),d=Tt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=an.uniform),or(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=rr(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ar(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=x0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function or(e,t){let n=_t.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function sr(e){let t=_t.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=mt.textureFormatReadable(e.format),t.__typeReadable=mt.textureTypeReadable(e.type)),t}Cn.setAnimationLoop(function(e){bn&&bn(e)}),typeof self<`u`&&Cn.setContext(self),this.setAnimationLoop=function(e){bn=e,hn.setAnimationLoop(e),e===null?Cn.stop():Cn.start()},hn.addEventListener(`sessionstart`,xn),hn.addEventListener(`sessionend`,Sn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){tn(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;se!==null&&se.renderStart(e,t);let n=hn.enabled===!0&&hn.isPresenting===!0,r=ae!==null&&(pe===null||n)&&ae.begin(M,pe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),hn.enabled===!0&&hn.isPresenting===!0&&(ae===null||ae.isCompositing()===!1)&&(hn.cameraAutoUpdate===!0&&hn.updateCamera(t),t=hn.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,pe),j=rn.get(e,ie.length),j.init(t),j.state.textureUnits=vt.getTextureUnits(),ie.push(j),ot.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?rt.setFromArrayCamera(t):nt.setFromProjectionMatrix(ot,Ct,t.reversedDepth),at=this.localClippingEnabled,it=an.init(this.clippingPlanes,at),ne=nn.get(e,re.length),ne.init(),re.push(ne),this.info.render.frame++,hn.enabled===!0&&hn.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&wn(e,t,-1/0,M.sortObjects)}wn(e,t,0,M.sortObjects),ne.finish(),se!==null&&se.updateLights(j.state.lightsArray),M.sortObjects===!0&&ne.sort(we,Te),(ut=hn.enabled===!1||hn.isPresenting===!1||hn.hasDepthSensing()===!1)&&sn.addToRenderList(ne,e),this.info.autoReset===!0&&this.info.reset(),it===!0&&an.beginShadows();let i=j.state.shadowsArray;if(on.render(i,e,t),it===!0&&an.endShadows(),(r&&ae.hasRenderPass())===!1){let n=ne.opaque,r=ne.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)er(n,r,e,i[t]);ut&&sn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tn(ne,e,n,n.viewport)}}else r.length>0&&er(n,r,e,t),ut&&sn.render(e),Tn(ne,e,t)}pe!==null&&fe===0&&(vt.updateMultisampleRenderTarget(pe),vt.updateRenderTargetMipmap(pe)),r&&ae.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),fn.resetDefaultState(),me=-1,he=null,ie.pop(),ie.length>0?(j=ie[ie.length-1],vt.setTextureUnits(j.state.textureUnits),it===!0&&an.setGlobalState(M.clippingPlanes,j.state.camera)):j=null,re.pop(),ne=re.length>0?re[re.length-1]:null,se!==null&&se.renderEnd()},this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return fe},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(e,t,n){let r=_t.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),_t.get(e.texture).__webglTexture=t,_t.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=_t.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){pe=e,de=t,fe=n;let r=null,i=!1,a=!1;if(e){let o=_t.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest,P.viewport(ge),P.scissor(_e),P.setScissorTest(ve),me=-1;return}if(o.__webglFramebuffer===void 0)vt.setupRenderTarget(e);else if(o.__hasExternalTextures)vt.rebindTextures(e,_t.get(e.texture).__webglTexture,_t.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&_t.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);vt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=_t.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&vt.useMultisampledRTT(e)===!1?_t.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest}else ge.copy(Ee).multiplyScalar(Ce).round(),_e.copy(et).multiplyScalar(Ce).round(),ve=tt;if(n!==0&&(r=ce),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(ge),P.scissor(_e),P.setScissorTest(ve),i){let r=_t.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=_t.get(e.textures[r]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=_t.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}me=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){tn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=_t.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=sr(o);if(u.__formatReadable===!1){tn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){tn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,dn.convert(c),dn.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=_t.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=sr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,dn.convert(u),dn.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;vt.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=dn.convert(t.format),_=dn.convert(t.type),v;t.isData3DTexture?(vt.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(vt.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(vt.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=_t.get(e),r=_t.get(t),h=_t.get(n.__renderTarget),g=_t.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||_t.has(e)){let n=_t.get(e),r=_t.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,le),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,ue);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){_t.get(e).__webglFramebuffer===void 0&&vt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?vt.setTextureCube(e,0):e.isData3DTexture?vt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?vt.setTexture2DArray(e,0):vt.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){de=0,fe=0,pe=null,P.reset(),fn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ct}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=En._getDrawingBufferColorSpace(e),t.unpackColorSpace=En._getUnpackColorSpace()}},Ey=[`bmw`,`e30`],e2=!(()=>{try{return localStorage.getItem(`zamiec.klucz`)===`1`}catch{return!1}})(),t2=e=>Ey.includes(e)?e:`bmw`,n2=typeof location>`u`?t2(globalThis.AUTO):(()=>{try{return t2(new URLSearchParams(location.search).get(`auto`)||Ey[JSON.parse(localStorage.getItem(`zamiec`)||`{}`).auto|0])}catch{return`bmw`}})(),r2=Ey.indexOf(n2),i2=-.04,a2={bmw:{nazwa:`BMW M5 E39`,rok:`2002`,km:400,kg:1290,opis:`Równe i spokojne, najłatwiej idzie bokiem`,lakier:791846,nadw:{osie:[-1.52,1.31],koloX:.765,rt:.318,lampY:.613,lampZ:-2.2,tylY:.78,tylZ:2.32,blaskP:[[.595,.614,-2.18,.55],[.4445,.612,-2.18,.4]],blaskT:[[.6,.775,2.28,.5]]},wn:{deska:2828067,skora:1907482,siedzenia:`skora`,srodek:1907482,nitka:4867133,listwa:`czarna`,pasy:1315862}},e30:{nazwa:`BMW M3 E30`,rok:`1991`,km:215,kg:1200,opis:`Lekkie i zwinne, mniej mocy`,lakier:9046540,nadw:{osie:[-1.43,1.157],koloX:.719,rt:.304,lampY:.6,lampZ:-2.05,tylY:.645,tylZ:2.14,blaskP:[[.591,.6,-2.03,.45],[.41,.6,-2.03,.35]],blaskT:[[.55,.645,2.12,.45]]},wn:{deska:2368031,skora:1710360,siedzenia:`material`,srodek:2763568,nitka:9079440,listwa:`czarna`,pasy:1315862}}},o2=a2[n2].nadw,s2=a2[n2].wn,c2=(()=>{try{if(typeof location>`u`)return globalThis.MAPA===1;if(e2)return!1;let e=new URLSearchParams(location.search).get(`mapa`);return e?e===`asfalt`:JSON.parse(localStorage.getItem(`zamiec`)||`{}`).mapa===1}catch{return!1}})(),H=(()=>{try{let e=new URLSearchParams(location.search).get(`tel`);return e?e===`1`:navigator.maxTouchPoints>0&&matchMedia(`(pointer: coarse)`).matches}catch{return!1}})(),l2=(e,t,n)=>{let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n*.25},u2=(e,t,n)=>-l2(-e,-t,n),d2=(e,t,n,r,i,a,o,s=0,c=0)=>{let l=Math.cos(s),u=Math.sin(s),d=Math.cos(c),f=Math.sin(c);return(s,c,p)=>{s-=e,c-=t,p-=n;let m=l*s-u*p,h=u*s+l*p,g=d*c+f*h,_=-f*c+d*h,v=Math.abs(m)-r+o,y=Math.abs(g)-i+o,b=Math.abs(_)-a+o;return Math.hypot(Math.max(v,0),Math.max(y,0),Math.max(b,0))+Math.min(Math.max(v,y,b),0)-o}},f2=(e,t,n,r,i,a,o,s=o)=>{let c=r-e,l=i-t,u=a-n,d=c*c+l*l+u*u;return(r,i,a)=>{r-=e,i-=t,a-=n;let f=Math.max(0,Math.min(1,(r*c+i*l+a*u)/d));return Math.hypot(r-c*f,i-l*f,a-u*f)-o-(s-o)*f}},p2=H?1.45:1,m2=0,h2=[];function g2(e,t,n,r){let i=m2++;if(h2[i]){let e=h2[i]();return h2[i]=void 0,e}let a=function(e,t,n,r){let[i,a,o]=[0,1,2].map(e=>Math.ceil((n[e]-t[e])/r)+1),s=new Float32Array(i*a*o),c=new Int32Array(i*a*o).fill(-1),l=[],u=[],d=(e,t,n)=>e+i*(t+a*n),f=5*r*1.35+.012;for(let n=0;n<o;n+=5)for(let c=0;c<a;c+=5)for(let l=0;l<i;l+=5){let u=e(t[0]+(l+2.5)*r,t[1]+(c+2.5)*r,t[2]+(n+2.5)*r),p=Math.abs(u)>f;for(let f=n;f<Math.min(o,n+5);f++)for(let n=c;n<Math.min(a,c+5);n++)for(let a=l;a<Math.min(i,l+5);a++)s[d(a,n,f)]=p?u:e(t[0]+a*r,t[1]+n*r,t[2]+f*r)}let p=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]];for(let e=0;e<o-1;e++)for(let n=0;n<a-1;n++)for(let a=0;a<i-1;a++){let i=0,o=[];for(let t=0;t<8;t++){let r=s[d(a+(t&1),n+(t>>1&1),e+(t>>2))];o.push(r),r<0&&(i|=1<<t)}if(!i||i===255)continue;let u=0,f=0,m=0,h=0;for(let[e,t]of p)if(o[e]<0!=o[t]<0){let n=o[e]/(o[e]-o[t]);u+=(e&1)+n*((t&1)-(e&1)),f+=(e>>1&1)+n*((t>>1&1)-(e>>1&1)),m+=(e>>2)+n*((t>>2)-(e>>2)),h++}c[d(a,n,e)]=l.length/3,l.push(t[0]+(a+u/h)*r,t[1]+(n+f/h)*r,t[2]+(e+m/h)*r)}let m=(e,t,n,r,i)=>{e<0||t<0||n<0||r<0||(i?u.push(e,n,t,e,r,n):u.push(e,t,n,e,n,r))};for(let e=1;e<o-1;e++)for(let t=1;t<a-1;t++)for(let n=1;n<i-1;n++){let r=s[d(n,t,e)]<0;r!==s[d(n+1,t,e)]<0&&m(c[d(n,t-1,e-1)],c[d(n,t,e-1)],c[d(n,t,e)],c[d(n,t-1,e)],!r),r!==s[d(n,t+1,e)]<0&&m(c[d(n-1,t,e-1)],c[d(n-1,t,e)],c[d(n,t,e)],c[d(n,t,e-1)],!r),r!==s[d(n,t,e+1)]<0&&m(c[d(n-1,t-1,e)],c[d(n,t-1,e)],c[d(n,t,e)],c[d(n-1,t,e)],!r)}let h=new Float32Array(l.length),g=r*.5;for(let t=0;t<l.length;t+=3){let[n,r,i]=[l[t],l[t+1],l[t+2]],a=e(n+g,r,i)-e(n-g,r,i),o=e(n,r+g,i)-e(n,r-g,i),s=e(n,r,i+g)-e(n,r,i-g),c=Math.hypot(a,o,s)||1;h[t]=a/c,h[t+1]=o/c,h[t+2]=s/c}let _=new So;return _.setAttribute(`position`,new B(l,3)),_.setAttribute(`normal`,new ao(h,3)),_.setAttribute(`uv`,new ao(new Float32Array(l.length/3*2),2)),_.setIndex(u),_}(e,t,n,r*p2);return globalThis.zbierz?.push(a.clone()),a}var _2={reczny:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><path d="M12 8v5M12 16h.01M3.500 6a10 10 0 0 0 0 12M20.500 6a10 10 0 0 1 0 12"/></svg>`,droga:`<svg viewBox="0 0 24 24"><path d="M5 12a7 7 0 1 1 2 5M5 20v-4h4"/></svg>`,ekipa:`<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c.5-4 3-6 6.500-6s6 2 6.500 6M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500c2 .8 3.200 2.600 3.500 5.500"/></svg>`},v2=class{steer=0;gas=0;brake=0;hand=0;el=document.createElement(`div`);x0=0;constructor(e){document.body.classList.add(`tel`),this.el.id=`dot`,this.el.innerHTML=`<div class="kier" aria-label="Skręt"><i></i><u></u></div><button class="rk" aria-label="Hamulec ręczny">${_2.reczny}</button><button class="ham" aria-label="Hamulec i wsteczny">HAMULEC</button><button class="gaz" aria-label="Gaz">GAZ</button><div class="mal"><button data-k="KeyR" aria-label="Wróć na drogę">${_2.droga}</button><button data-k="KeyT" class="zek" aria-label="Do znajomego">${_2.ekipa}</button></div>`,document.body.appendChild(this.el);let t=document.createElement(`div`);t.id=`obr`,t.innerHTML=`<svg viewBox="0 0 24 24"><rect x="8" y="2" width="8" height="14" rx="1.500"/><path d="M4 14c0 4 3 7 8 7m0 0-2.500-2M12 21l-2.500 1.500"/></svg><p>Obróć telefon poziomo</p>`,document.body.appendChild(t);let n=this.q(`.kier`),r=this.q(`.kier i`),i=()=>n.clientWidth*.4,a=e=>{this.steer=Math.max(-1,Math.min(1,(e-this.x0)/i())),r.style.transform=`translate(-50%,-50%) translateX(${(this.steer*i()).toFixed(1)}px)`};this.palec(n,e=>{this.x0=n.getBoundingClientRect().left+n.clientWidth/2,a(e.clientX)},e=>a(e.clientX),()=>{this.steer=0,r.style.transform=`translate(-50%,-50%)`});for(let[e,t]of[[`.gaz`,`gas`],[`.ham`,`brake`],[`.rk`,`hand`]])this.palec(this.q(e),()=>{this[t]=1},()=>{},()=>{this[t]=0});this.el.querySelectorAll(`[data-k]`).forEach(t=>t.addEventListener(`click`,()=>e(t.dataset.k)));for(let e of[`contextmenu`,`gesturestart`,`dblclick`])document.addEventListener(e,e=>e.preventDefault())}q(e){return this.el.querySelector(e)}palec(e,t,n,r){let i=-1;e.addEventListener(`pointerdown`,n=>{if(i===-1){i=n.pointerId;try{e.setPointerCapture(i)}catch{}e.classList.add(`on`),t(n),n.preventDefault()}}),e.addEventListener(`pointermove`,e=>{e.pointerId===i&&n(e)});for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,t=>{t.pointerId===i&&(i=-1,e.classList.remove(`on`),r())});this.zeruj.push(()=>{i=-1,e.classList.remove(`on`),r()})}zeruj=[];pokaz(e,t){let n=(e?`w`:``)+(t?` p`:``);if(this.el.className!==n&&(this.el.className=n,!e))for(let e of this.zeruj)e()}},y2=H?4:8,b2={uL:{value:Array.from({length:y2},()=>new L(0,-999,0))},uLC:{value:Array.from({length:y2},()=>new z(0))},uHP:{value:new L},uHF:{value:new L(0,0,-1)},uHR:{value:new L(1,0,0)},uHU:{value:new L(0,1,0)},uHI:{value:1},uHigh:{value:0},tSh:{value:null},uShT:{value:Array(y2).fill(-1)},uTP:{value:new L},uTC:{value:new z(0)},uHz:{value:0},uFog:{value:.011},uTime:{value:0},tSun:{value:null},uSunO:{value:new L},uAmb:{value:new z(.0042,.0045,.005)}},x2=(c2?`#define LATO
`:``)+`
#define NL ${y2}
uniform vec3 uL[NL]; uniform vec3 uLC[NL]; uniform vec3 uHP,uHF,uHR,uHU,uAmb; uniform float uHI,uFog,uTime,uHigh,uHz;uniform vec3 uTP,uTC;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
#ifdef SHADOWS
uniform sampler2D tSh;uniform float uShT[NL];
float shd(int i,vec3 d){float t=uShT[i];if(t<-.5||d.y<.3)return 1.;vec2 q=-d.xz/d.y/3.7;float m=max(abs(q.x),abs(q.y));if(m>.97)return 1.;vec2 b=vec2(mod(t,4.),floor(t/4.));float r=length(d),s=0.;for(int k=0;k<${H?2:5};k++){float a=float(k)*2.4,e=.0035+.0026*float(k);vec2 u=(b+.5+.5*clamp(q+vec2(cos(a),sin(a))*e,-.985,.985))/vec2(4.,2.);s+=step(r-.3-r*.012,texture2D(tSh,u).r);}return mix(mix(.1,1.,s/${H?`2.`:`5.`}),1.,smoothstep(.8,.97,m));}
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
`,S2=`vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}`,C2=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,w2=_,T2=new So;T2.setAttribute(`position`,new B([-1,-1,0,3,-1,0,-1,3,0],3)),T2.setAttribute(`uv`,new B([0,0,2,0,0,2],2));var E2=(e,t,n={})=>new Ef({vertexShader:C2,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,...n}),e4={},t4=(e={})=>new fr(4,4,{type:w2,depthBuffer:!1,...e}),n4=new L(34,18,44),r4=class{r;cam=new Tm(58,1.6,.25,420);inCam=new Tm(58,1.6,.03,12);mirCam=new Tm(22,3,.5,300);world=new Ti;cabin=new Ti;w=4;h=4;scale=1;msaa=4;fixedH=0;blur=0;menu=0;exposure=1.15;shutter=1/60;grain=1;n=0;rtW=t4({depthBuffer:!0,samples:2});rtF=t4();rtM=t4();rtC=t4({depthBuffer:!0,samples:4});rtMW=t4({depthBuffer:!0});rtMF=t4();rtMir=[0,1,2].map(()=>t4({depthBuffer:!0,samples:H?0:4}));mirrors=[];body=new R;hide=[];pyl;chain=[];up=[];q=new nc(T2);qs=new Ti;qc=new xm;fog;fogL;fogS;rtL=t4();lus=2;mb;down;ups;fin;bg;sniezyca=()=>{};flakes;flakeM;fs2=new Ti;ps=new Ti;usePyl(e){this.pyl=e,this.ps.add(e.mesh)}prevVP=new R;sun=[];ft=.012;eco=!1;wp=new L;camDelta=new L;constructor(e){this.r=new Ty({canvas:e,antialias:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!1}),this.r.autoClear=!1,this.r.toneMapping=0,this.r.outputColorSpace=_t,this.r.shadowMap.enabled=!0,this.r.shadowMap.autoUpdate=!1,this.r.shadowMap.type=1,this.r.info.autoReset=!1,this.q.frustumCulled=!1,this.qs.add(this.q);for(let e of[this.rtW,this.rtMW])e.depthTexture=new ru(4,4,h);H&&this.r.extensions.has(`EXT_color_buffer_float`)&&Object.assign(e4,{type:S,format:w});for(let e=0;e<6;e++)this.chain.push(t4(e4)),this.up.push(t4(e4));let t=x2+`varying vec2 vUv;uniform sampler2D tC,tD;uniform mat4 uIV;uniform vec2 uTan,uNF;uniform float uSeed,uGust;uniform vec3 uWP;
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
      float dn=h21(gl_FragCoord.xy+uSeed);float mt=min(T,60.),a=0.;for(int i=0;i<${H?4:9};i++){float f=(float(i)+dn)/${H?`4.`:`9.`};float t=mt*f*f;vec3 p=ro+rd*t;a+=beam(p)/(dot(p-uHP,p-uHP)+10.)*exp(-t*uFog*2.)*mt*2.*f/${H?`4.`:`9.`};}air+=headC*a*uFog*8.5;
      // mgla przy ziemi: rzadsza u gory, w wolno plynacych klebach
      float tr=1.;{float k=rd.y/1.9,m=0.;for(int i=0;i<3;i++){float t=min(T,90.)*(.12+.36*float(i));vec2 w=(ro+rd*t+uWP).xz+vec2(uTime*.5,uTime*.22);m+=vn(w*.045)*.65+vn(w*.13)*.35;}m=smoothstep(.25,.8,m/3.);float q=clamp(-T*k,-30.,3.),od=.05*m*(abs(k*T)<.002?T:(1.-exp(q))/k)*exp(-.55);od=clamp(od,0.,2.2);tr=exp(-od);col*=tr;air*=1.+min(od/(T*uFog+.05),2.2)*.4;}
      
#ifdef POL
      gl_FragColor=vec4(air*uGust,tr);
#else
      gl_FragColor=vec4(col+air*uGust,T);
#endif
      }`,n={...b2,tC:{value:null},tD:{value:null},uIV:{value:new R},uTan:{value:new I},uNF:{value:new I},uSeed:{value:0},uGust:{value:1},uWP:{value:this.wp}};this.fog=E2(t,n),this.fogL=E2(`#define POL
`+t,n),this.fogS=E2(`varying vec2 vUv;uniform sampler2D tC,tD,tL;uniform vec2 uTan,uNF;uniform float uFog;float gl(vec2 u){return uNF.x*uNF.y/(uNF.y-textureLod(tD,u,0.).x*(uNF.y-uNF.x));}
     void main(){float z=textureLod(tD,vUv,0.).x,vz=uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x)),T=z>=1.?320.:vz*length(vec3((vUv*2.-1.)*uTan,-1.));vec2 R=vec2(textureSize(tL,0)),q=vUv*R-.5,i=floor(q),f=q-i;vec4 s=vec4(0.);float w=0.;
      for(int k=0;k<4;k++){vec2 o=vec2(float(k&1),float(k>>1)),u=(clamp(i+o,vec2(0.),R-1.)+.5)/R,b=mix(1.-f,f,o);float g=(b.x*b.y+.004)/(.03+abs(gl(u)-vz)/vz);s+=textureLod(tL,u,0.)*g;w+=g;}s/=w;gl_FragColor=vec4(textureLod(tC,vUv,0.).rgb*exp(-T*uFog)*s.a+s.rgb,T);}`,{tC:n.tC,tD:n.tD,uTan:n.uTan,uNF:n.uNF,uFog:b2.uFog,tL:{value:this.rtL.texture}}),this.mb=E2(`varying vec2 vUv;uniform sampler2D tC;uniform mat4 uIV,uPVP;uniform vec2 uTan;uniform vec3 uCD;uniform float uK,uSeed;float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
     void main(){vec4 c=texture2D(tC,vUv);vec3 vd=vec3((vUv*2.-1.)*uTan,-1.);vec3 P=normalize(mat3(uIV)*vd)*min(c.a,300.)+uCD;vec4 q=uPVP*vec4(P,1.);vec2 v=q.w>.05?(vUv-(q.xy/q.w*.5+.5))*uK:vec2(0.);float l=length(v);v*=min(1.,.07/max(l,1e-5));if(l<.0004){gl_FragColor=vec4(c.rgb,1.);return;}
      vec3 s=c.rgb;float w=1.,j=h21(gl_FragCoord.xy+uSeed)-.5;for(int i=0;i<12;i++){float f=(float(i)+.5+j)/12.-.5;vec4 t=texture2D(tC,vUv+v*f);s+=t.rgb;w+=1.;}gl_FragColor=vec4(s/w,1.);}`,{tC:{value:null},uIV:{value:new R},uPVP:{value:new R},uTan:{value:new I},uCD:{value:new L},uK:{value:0},uSeed:{value:0}}),this.down=E2(`varying vec2 vUv;uniform sampler2D tC;uniform vec2 uP;void main(){vec3 s=texture2D(tC,vUv).rgb*4.;s+=texture2D(tC,vUv+uP*vec2(1,1)).rgb+texture2D(tC,vUv+uP*vec2(-1,1)).rgb+texture2D(tC,vUv+uP*vec2(1,-1)).rgb+texture2D(tC,vUv-uP).rgb;gl_FragColor=vec4(min(s/8.,vec3(60.)),1.);}`,{tC:{value:null},uP:{value:new I}}),this.ups=E2(`varying vec2 vUv;uniform sampler2D tC,tB;uniform vec2 uP;uniform float uW;void main(){vec3 s=vec3(0.);s+=texture2D(tB,vUv+uP*vec2(2,0)).rgb+texture2D(tB,vUv-uP*vec2(2,0)).rgb+texture2D(tB,vUv+uP*vec2(0,2)).rgb+texture2D(tB,vUv-uP*vec2(0,2)).rgb;s+=2.*(texture2D(tB,vUv+uP).rgb+texture2D(tB,vUv-uP).rgb+texture2D(tB,vUv+uP*vec2(1,-1)).rgb+texture2D(tB,vUv+uP*vec2(-1,1)).rgb);gl_FragColor=vec4(mix(texture2D(tC,vUv).rgb,s/12.,uW),1.);}`,{tC:{value:null},tB:{value:null},uP:{value:new I},uW:{value:.62}}),this.fin=E2(S2+`varying vec2 vUv;uniform sampler2D tC,tB,tF;uniform vec4 uFl[4];uniform vec3 uFc[4];uniform float uAsp,uT,uEx,uGr,uDim;float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
     void main(){vec2 d=vUv-.5;vec2 ca=d*dot(d,d)*.0035;vec3 c=vec3(texture2D(tC,vUv+ca).r,texture2D(tC,vUv).g,texture2D(tC,vUv-ca).b);c+=texture2D(tB,vUv).rgb*.1;
      // anamorficzne smugi i gwiazdka na latarniach
      for(int i=0;i<4;i++){float s=uFl[i].z;if(s<.002)continue;float vis=0.;for(int j=0;j<9;j++){vec2 o=vec2(float(j%3)-1.,float(j/3)-1.)*vec2(.0022/uAsp,.0022);vec2 u=clamp(uFl[i].xy+o,.001,.999);vis+=step(uFl[i].w-1.2,texture2D(tF,u).a)*step(texture2D(tC,u).a,.5);}s*=vis/9.;if(s<.002)continue;vec2 p=(vUv-uFl[i].xy)*vec2(uAsp,1.);float r=length(p);vec3 k=uFc[i]*s;
       c+=k*(.6*exp(-abs(p.y)*420.)*exp(-abs(p.x)*4.)+.0016/(r*r+.0009)*.5);
       float a=atan(p.y,p.x);float st=pow(abs(cos(a*3.+.35)),60.)*exp(-r*15.)*.9;c+=k*st;
       vec2 g=-(uFl[i].xy-.5)*.75+.5;vec2 gp=(vUv-g)*vec2(uAsp,1.);float gr=length(gp);c+=k*vec3(.25,.5,.35)*.018*smoothstep(.075,.05,gr)*smoothstep(.02,.055,gr);}
      c*=uEx;float v=smoothstep(1.05,.25,length(d*vec2(1.05,1.)));c*=mix(.55,1.,v)*uDim;c=aces(c*1.5);c=pow(c,vec3(1./2.2));c+=(h21(gl_FragCoord.xy+fract(uT)*91.7)-.5)*.022*uGr;gl_FragColor=vec4(c,1.);}`,{tC:{value:null},tB:{value:null},tF:{value:null},uFl:{value:Array.from({length:4},()=>new ur)},uFc:{value:Array.from({length:4},()=>new L)},uAsp:{value:1.6},uT:{value:0},uEx:{value:1},uGr:{value:1},uDim:{value:1}}),this.bg=E2(`varying vec2 vUv;uniform sampler2D tC,tB;uniform float uB;void main(){gl_FragColor=vec4(mix(texture2D(tC,vUv).rgb,texture2D(tB,vUv).rgb,uB),0.);}`,{tC:{value:null},tB:{value:null},uB:{value:0}});let r=H?6400:18e3,i=new sh;i.setAttribute(`position`,new B([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]);let a=new Float32Array(r*4);for(let e=0;e<a.length;e++)a[e]=Math.random();i.setAttribute(`seed`,new yc(a,4)),i.instanceCount=r,this.flakeM=new Ef({transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{...b2,uBox:{value:n4},uOff:{value:new L},uRel:{value:new L},uSh:{value:.02},uPx:{value:.001},uAsp:{value:1.6},tC:{value:null},uCar:{value:new R}},vertexShader:x2+`attribute vec4 seed;uniform vec3 uBox,uOff,uRel;uniform float uSh,uPx,uAsp;uniform mat4 uCar;varying vec2 vQ;varying vec3 vC;varying float vA,vZ;varying vec2 vS;
      void main(){float slow=.6+.8*seed.w;vec3 p=fract(seed.xyz+uOff/uBox*vec3(1.));p=(p-.5)*uBox;p+=vec3(sin(uTime*1.7+seed.w*40.),cos(uTime*1.3+seed.x*50.)*.5,sin(uTime*1.1+seed.y*60.))*.12;
       vec3 c=(uCar*vec4(p,1.)).xyz;bool ins=abs(c.x)<.95&&c.y<1.62&&c.y>0.&&c.z>-1.9+smoothstep(.95,1.6,c.y)*1.7&&c.z<2.3;
       vec3 r=(uRel+vec3(sin(seed.x*90.),sin(seed.y*70.)*.4,cos(seed.z*80.))*.7)*uSh;
       vec4 a=projectionMatrix*viewMatrix*vec4(p-r*.5,1.),b=projectionMatrix*viewMatrix*vec4(p+r*.5,1.);vZ=length(p);
       if(ins||a.w<.3||b.w<.3){gl_Position=vec4(9.);return;}
       vec2 sa=a.xy/a.w,sb=b.xy/b.w,dv=(sb-sa)*vec2(uAsp,1.);float l=length(dv);vec2 dir=l>1e-5?dv/l:vec2(1.,0.);vec2 nr=vec2(-dir.y,dir.x);
       float sz=(.0035+.0055*seed.w*seed.w)*projectionMatrix[1][1]/a.w,s=max(sz,uPx);float cov=sz/s;vec2 mid=(sa+sb)*.5;
       vec2 o=dir*(l*.5+s)*position.x+nr*s*position.y;gl_Position=vec4(mid+o/vec2(uAsp,1.),0.,1.);vQ=position.xy;vS=vec2(l*.5/s,0.);
       float edge=smoothstep(.5,.4,max(abs(p.x)/uBox.x,abs(p.z)/uBox.z));vA=cov*cov*edge*(s*2./(l+s*2.)*.75+.25*min(1.,s*6./(l+s)));vC=litAir(p)*exp(-vZ*uFog)*1.35;}`,fragmentShader:`uniform sampler2D tC;varying vec2 vQ;varying vec3 vC;varying float vA,vZ;varying vec2 vS;void main(){float T=texelFetch(tC,ivec2(gl_FragCoord.xy),0).a;if(T<vZ)discard;float k=vS.x+1.;float x=max(0.,abs(vQ.x)*k-vS.x);float d=length(vec2(x,vQ.y));float a=smoothstep(1.,.15,d)*vA;gl_FragColor=vec4(vC*a*1.6,a*.35);}`}),this.sniezyca=e=>{i.instanceCount=Math.round(r*Math.min(1,e/2))},this.sniezyca(1),this.flakes=new nc(i,this.flakeM),this.flakes.frustumCulled=!1,this.fs2.add(this.flakes)}pass(e,t){this.q.material=e,this.r.setRenderTarget(t),this.r.render(this.qs,this.qc)}resize(e,t){let n=window.devicePixelRatio||1,r=this.fixedH||Math.round(t*n),i=Math.max(200,Math.round(r*this.scale)),a=Math.round(i*e/t);if(a===this.w&&i===this.h&&this.rtC.samples===this.msaa)return;this.w=a,this.h=i,this.r.setPixelRatio(1),this.r.setSize(a,i,!1);for(let e of[this.rtW,this.rtF,this.rtM])e.setSize(a,i);this.rtL.setSize(a>>1,i>>1),this.rtC.samples!==this.msaa&&(this.rtC.dispose(),this.rtC.samples=this.msaa),this.rtC.setSize(a,i);let o=a,s=i;for(let e=0;e<6;e++)o=Math.max(2,o>>1),s=Math.max(2,s>>1),this.chain[e].setSize(o,s),this.up[e].setSize(o,s);let c=H?150:Math.min(420,Math.max(300,i*.3|0)),l=Math.round(c*2.6);this.rtMW.setSize(l,c),this.rtMF.setSize(l,c);for(let e of this.rtMir)e.setSize(l,c);this.cam.aspect=this.inCam.aspect=e/t,this.cam.updateProjectionMatrix(),this.inCam.updateProjectionMatrix()}pyramid(e,t,n,r){let i=e,a=t,o=n;for(let e=0;e<r;e++)this.down.uniforms.tC.value=i,this.down.uniforms.uP.value.set(1/a,1/o),this.pass(this.down,this.chain[e]),i=this.chain[e].texture,a=this.chain[e].width,o=this.chain[e].height}upsample(e){let t=this.chain[e-1].texture;for(let n=e-2;n>=0;n--){let e=this.ups.uniforms;e.tC.value=this.chain[n].texture,e.tB.value=t,e.uP.value.set(1/this.chain[n+1].width,1/this.chain[n+1].height),this.pass(this.ups,this.up[n]),t=this.up[n].texture}return t}tan(e,t){let n=Math.tan(e.fov*Math.PI/360)/e.zoom;t.set(n*e.aspect,n)}rozgrzej(){let e=[...H&&!c2?[this.fogL,this.fogS]:[],this.fog,this.mb,this.down,this.ups,this.fin,this.bg,this.cp].map(e=>{let t=new Ti;return t.add(new nc(T2,e)),this.r.compileAsync(t,this.qc)});return e.push(this.r.compileAsync(this.fs2,this.cam),this.r.compileAsync(this.ps,this.cam)),e}get blurred(){return this.up[1].texture}render(e,t,n){let r=this.r,i=this.fog.uniforms;this.n++,r.info.reset();let a=this.n%64*1.37;i.uSeed.value=a;let o=(e,t,n)=>{i.tC.value=t.texture,i.tD.value=t.depthTexture,i.uIV.value.copy(e.matrixWorld),this.tan(e,i.uTan.value),i.uNF.value.set(e.near,e.far),this.pass(this.fog,n)};r.setClearColor(0,1),this.world.updateMatrixWorld(),this.cam.updateMatrixWorld(),r.shadowMap.needsUpdate=!0;{let e=H?this.n%6/3:this.n%Math.max(1,this.sun.length);this.sun[e]&&(this.sun[e].shadow.needsUpdate=!0)}if(this.ft+=(t-this.ft)*.05,this.ft>.021?this.eco=!0:this.ft<.0178&&(this.eco=!1),this.mirrors.length&&!this.tp)for(let e of H?[this.n%this.lus?9:[0,1,0,2][this.n/this.lus%4]]:this.eco?[[0,1,0,2][this.n%4]]:[this.n%2+1,0]){let t=this.mirrors[e];if(t){let n=this.mirCam;n.fov=t.cam.fov,n.aspect=t.cam.aspect,n.near=t.cam.near,n.far=H?140:300,n.updateProjectionMatrix(),n.matrixAutoUpdate=!1,n.matrix.multiplyMatrices(this.body,t.cam.matrix),n.matrix.decompose(n.position,n.quaternion,n.scale),n.updateMatrixWorld(!0),r.setRenderTarget(this.rtMW),r.clear(),r.render(this.world,n),o(n,this.rtMW,this.rtMF),this.pyl&&(this.pyl.mat.uniforms.tC.value=this.rtMF.texture,this.pyl.mat.uniforms.uCam.value.copy(n.position),this.pyl.mat.uniforms.uNear.value=n.near+.8,this.pass(this.copy(this.rtMF.texture),this.rtMir[e]),r.render(this.ps,n)),this.pyl||this.pass(this.copy(this.rtMF.texture),this.rtMir[e]),t.m.uniforms.tM.value=this.rtMir[e].texture}}if(r.setRenderTarget(this.rtW),r.clear(),r.render(this.world,this.cam),H&&!c2){let e=this.fog;this.fog=this.fogL,o(this.cam,this.rtW,this.rtL),this.fog=e,this.pass(this.fogS,this.rtF)}else o(this.cam,this.rtW,this.rtF);let s=this.flakeM.uniforms;s.tC.value=null,s.uPx.value=1.05/this.h,s.uAsp.value=this.cam.aspect,this.pass(this.copy(this.rtF.texture),this.rtM),s.tC.value=this.rtF.texture,r.setRenderTarget(this.rtM),c2||r.render(this.fs2,this.cam),this.pyl&&(this.pyl.mat.uniforms.tC.value=this.rtF.texture,this.pyl.mat.uniforms.uCam.value.set(0,0,0),this.pyl.mat.uniforms.uNear.value=0,r.render(this.ps,this.cam));let c=this.mb.uniforms;c.tC.value=this.rtM.texture,c.uIV.value.copy(this.cam.matrixWorld),this.tan(this.cam,c.uTan.value),c.uPVP.value.copy(this.prevVP),c.uCD.value.copy(this.camDelta),c.uK.value=this.tp?0:this.blur*Math.min(2,this.shutter/Math.max(t,.002)),c.uSeed.value=a,H||this.pass(this.mb,this.rtF2()),this.prevVP.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse);let l=this.rtF2();this.pyramid(l.texture,this.w,this.h,5),this.upsample(5),r.setRenderTarget(this.rtC),r.clear(),this.bg.uniforms.tC.value=l.texture,this.bg.uniforms.tB.value=this.up[1].texture,this.bg.uniforms.uB.value=this.menu*.85,this.pass(this.bg,this.rtC),this.tp||r.render(this.cabin,this.inCam),this.onGlass?.(l.texture,this.up[1].texture),this.pyramid(this.rtC.texture,this.w,this.h,6);let u=this.upsample(6),d=this.fin.uniforms;d.tC.value=this.rtC.texture,d.tB.value=u,d.tF.value=this.rtF.texture,d.uAsp.value=this.cam.aspect,d.uT.value=e%10,d.uEx.value=this.exposure,d.uGr.value=this.grain;for(let e=0;e<4;e++){let t=n[e];t?(d.uFl.value[e].set(t.x,t.y,t.s,t.d),d.uFc.value[e].set(t.c.r,t.c.g,t.c.b)):d.uFl.value[e].z=0}this.pass(this.fin,null)}tp=!1;onGlass;_f2;rtF2(){if(H)return this.rtM;let e=this._f2||=t4();return(e.width!==this.w||e.height!==this.h)&&e.setSize(this.w,this.h),e}cp=E2(`varying vec2 vUv;uniform sampler2D tC;void main(){gl_FragColor=texture2D(tC,vUv);}`,{tC:{value:null}});copy(e){return this.cp.uniforms.tC.value=e,this.cp}};function i4(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new So;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=a4(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=a4(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function a4(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ao(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function o4(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var U=(e,t=0,n=1)=>e<t?t:e>n?n:e,W=(e,t,n)=>e+(t-e)*n,G=(e,t,n)=>{let r=U((n-e)/(t-e));return r*r*(3-2*r)},s4=(e,t,n,r)=>W(e,t,1-Math.exp(-n*r));function c4(e){let t=e>>>0||1;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var l4=(e,t)=>{let n=Math.imul(e,374761393)+Math.imul(t,668265263)|0;return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296};function u4(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;return i=i*i*(3-2*i),a=a*a*(3-2*a),W(W(l4(n,r),l4(n+1,r),i),W(l4(n,r+1),l4(n+1,r+1),i),a)*2-1}var d4=3.6,f4=class{seed;pts=[];turns=[];r;plan=[];left=0;cur=0;tgt=0;hp=0;constructor(e){this.seed=e,this.r=c4(e),this.pts.push({x:0,y:0,z:0,h:0,k:0}),this.left=60,this.ensure(600)}get length(){return(this.pts.length-1)*2}ensure(e){for(;this.length<e;)this.grow()}next(){let e=this.r,t=this.pts[this.pts.length-1].h,n=this.length;if(this.tgt!==0){this.tgt=0,this.left=25+e()*e()*170,e()<.22&&(this.left=6);return}let r=U(n/6e3),i=W(W(190,120,r),W(58,34,r),e()**.8),a=Math.abs(t)>.75?-Math.sign(t):e()<.5?-1:1,o=W(.35,1.35,e());this.tgt=a/i,this.left=U(o*i,26,130);let s=1.45-a*t;this.left/i>s&&(this.left=Math.max(20,s*i)),this.turns.push({s0:n+6,s1:n+this.left+10,k:this.tgt,dir:a,speed:Math.round(Math.sqrt((c2?.85:.42)*9.81*i)*3.6/5)*5})}grow(){this.left-=2,this.left<=0&&this.next(),this.cur+=U(this.tgt-this.cur,-.0022,.0022);let e=this.pts[this.pts.length-1],t=e.h+this.cur*2,n=this.length+2,r=(e.h+t)/2,i=(u4(n/210,this.seed%991)*9+u4(n/70,7.3)*1.5)*G(20,160,n);this.pts.push({x:e.x+Math.sin(r)*2,y:i,z:e.z-Math.cos(r)*2,h:t,k:this.cur})}at(e){this.ensure(e+4);let t=U(e/2,0,this.pts.length-1.001),n=t|0,r=t-n,i=this.pts[n],a=this.pts[n+1];return{x:W(i.x,a.x,r),y:W(i.y,a.y,r),z:W(i.z,a.z,r),h:W(i.h,a.h,r),k:W(i.k,a.k,r)}}locate(e,t,n,r=14){let i=0,a=1e18,o=Math.round(n/2),s=Math.min(this.pts.length-2,o+r);for(let n=Math.max(0,o-r);n<=s;n++){let r=this.pts[n],o=(r.x-e)**2+(r.z-t)**2;o<a&&(a=o,i=n)}let c=this.pts[i],l=Math.sin(c.h),u=Math.cos(c.h),d=e-c.x,f=t-c.z,p=d*u+f*l,m=(d*l-f*u)/Math.max(.25,1-c.k*p);return{s:Math.max(0,i*2+m),d:p,i,f:m/2}}profile(e,t){if(c2){let n=Math.abs(t),r=t<0?0:50,i=G(4.8,9.6,n);return-.014*Math.min(n,d4)+.003*u4(e/6,t/3)-G(3.75,4.1,n)*.035-.26*G(4.6,6.300000000000001,n)*(1-.8*G(6.6,9.6,n))+i*(.1*u4(e/7,t/6)+.03*u4(e/2.3,t/2.1))+G(8,60,n)*(3.4*u4(e/70,r+9)+2)}let n=Math.abs(t),r=t<0?0:50,i=d4+u4(e/9,r)*.35,a=0;for(let n of[-1.75,0,1.75]){let r=(t-n-u4(e/26,n*9)*.3)/.42;a-=.022*Math.exp(-r*r)}a+=.005*u4(e*.8,t*1.7)+.018*u4(e/9,t/3);let o=G(i-.5,i+.9,n)*(.36+.13*u4(e/8,r+3))*(1-.55*G(i+1.1,i+3.4,n)),s=G(i+1,i+7,n);return a+o+s*(.25*u4(e/7,t/6)+.12*u4(e/2.3,t/2.1))+G(7,45,n)*(3.2*u4(e/60,r+9)+2.4)}height(e){return this.at(e.s).y+this.profile(e.s,e.d)}nextTurn(e){for(let t=this.turns.length-1,n=null;;t--){let r=this.turns[t];if(!r||r.s1<e)return n;n=r}}},p4=H?4e3:9e3,m4=class{p=new Float32Array(p4*3);v=new Float32Array(p4*3);a=new Float32Array(p4);life=new Float32Array(p4);s=new Float32Array(p4);k=new Float32Array(p4);i=0;ms=0;lc=new L;cv=new L;mesh;mat;A;B;constructor(){let e=new sh;e.setAttribute(`position`,new B([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.A=new yc(new Float32Array(p4*4),4),this.B=new yc(new Float32Array(p4*4),4),this.A.setUsage(St),this.B.setUsage(St),e.setAttribute(`pa`,this.A),e.setAttribute(`pb`,this.B),e.instanceCount=p4,this.mat=new Ef({transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{...b2,tC:{value:null},uCam:{value:new L},uSh:{value:1/55},uNear:{value:0}},vertexShader:x2+`attribute vec4 pa,pb;uniform vec3 uCam;uniform float uSh,uNear;varying vec2 q;varying vec3 vC;varying float vA,vZ,vS,vG;void main(){if(pa.w<=0.){gl_Position=vec4(9.);return;}vec3 P=pa.xyz;vZ=length(P-uCam);q=position.xy;vS=fract(P.x*.37+pa.w*13.);float soft=step(.03,pa.w);vec4 e=viewMatrix*vec4(P,1.);vec3 vv=mat3(viewMatrix)*pb.xyz*uSh;vec2 d=vv.xy;float l=length(d);vec2 dir=l>1e-4?d/l:vec2(1,0);vec2 nr=vec2(-dir.y,dir.x);float gr=step(2.5,pb.w),R=pa.w,mn=vZ*.00075,ao=1.;if(gr>.5){R=min(R,vZ*.012);if(R<mn){ao=R/mn;R=mn;}}e.xy+=dir*position.x*(R+l*.5)+nr*position.y*R;gl_Position=projectionMatrix*e;vec3 bd=P-uHP-uHF*2.5;vC=(litAir(P)+headC*uHI*5./(dot(bd,bd)+8.))*exp(-vZ*uFog);vG=gr;float al=gr>.5?pb.w-3.:pb.w;vA=al*ao*smoothstep((gr>.5?.45:.7)+uNear,(gr>.5?.95:2.6)+uNear*4.5,vZ)*(uNear>0.?.55:1.)*R/(R+l*(gr>.5?.16:.35));}`,fragmentShader:`uniform sampler2D tC;varying vec2 q;varying vec3 vC;varying float vA,vZ,vS,vG;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){float T=texelFetch(tC,ivec2(gl_FragCoord.xy),0).a;float f=clamp((T-vZ)*2.5,0.,1.);if(f<=0.)discard;float l=length(q);float n=n2(q*2.3+vS*50.)*.6+n2(q*6.+vS*90.)*.4;float a=mix(smoothstep(1.,.1,l+(n-.5)*.7),smoothstep(1.,.45,l+(n-.5)*.7),vG)*vA*f;vec3 cc=vC*mix(1.,.62+.7*n+.3*(q.x*.3+q.y),vG);gl_FragColor=vec4(cc*a*mix(1.25,1.5,vG),a*mix(.8,1.,vG));}`}),this.mesh=new nc(e,this.mat),this.mesh.frustumCulled=!1}add(e,t,n,r,i,a,o,s,c,l=1){if(H&&o<.03&&Math.random()<.6)return;let u=this.i=(this.i+1)%p4,d=u*3,f=this.p,p=this.v;f[d]=e,f[d+1]=t,f[d+2]=n,p[d]=r,p[d+1]=i,p[d+2]=a,this.s[u]=o,this.a[u]=s,this.life[u]=c,this.k[u]=l}hit=()=>!1;step(e,t,n,r){let i=performance.now();e>1e-4&&(this.cv.subVectors(t,this.lc).divideScalar(e),this.cv.lengthSq()>8e3&&this.cv.set(0,0,0)),this.lc.copy(t);let a=this.cv.x,o=this.cv.y,s=this.cv.z,c=this.A.array,l=this.B.array;for(let i=0;i<p4;i++){let u=i*3,d=i*4;if(this.life[i]<=0){c[d+3]=0;continue}this.life[i]-=e;let f=this.k[i]===0,p=this.s[i]>.008,m=Math.exp(-e*(f?p?.4:1.5:2.6)),h=this.p[u],g=this.p[u+1],_=this.p[u+2];this.v[u]=n+(this.v[u]-n)*m,this.v[u+2]=r+(this.v[u+2]-r)*m,this.v[u+1]=this.v[u+1]*m-(f?p?9.6:7:1.2)*e,this.p[u]+=this.v[u]*e,this.p[u+1]+=this.v[u+1]*e,this.p[u+2]+=this.v[u+2]*e,f&&this.hit(this.p[u],this.p[u+1],this.p[u+2],h,g,_,this.s[i])?(this.life[i]=0,c[d+3]=0):(this.s[i]+=e*this.k[i],c[d]=this.p[u]-t.x,c[d+1]=this.p[u+1]-t.y,c[d+2]=this.p[u+2]-t.z,c[d+3]=this.s[i],l[d]=this.v[u]-a,l[d+1]=this.v[u+1]-o,l[d+2]=this.v[u+2]-s,l[d+3]=this.a[i]*U(this.life[i]*2.5)+(f?3:0))}this.A.needsUpdate=this.B.needsUpdate=!0,this.ms+=(performance.now()-i-this.ms)*.05}},h4=class{root;bits=[];constructor(e){this.root=e}fling(e,t,n,r,i,a,o){let s=new nc(e,t),c=new L,l=new yn,u=new L;n.decompose(c,l,u),s.quaternion.copy(l),s.scale.copy(u),s.frustumCulled=!1,c.add(r),this.root.add(s),this.push({o:s,v:i,w:new L(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(6+i.length()*1.2),x:c.x,y:c.y,z:c.z,t:0,h:a,s:o})}topple(e,t,n,r,i,a,o,s=5,c=1.52,l=2.3,u=0,d=0,f=2){let p=new _i,m=new L,h=new yn,g=new L;t.decompose(m,h,g);for(let[t,n]of e){let e=new nc(t,n);e.frustumCulled=!1,p.add(e)}p.quaternion.copy(h),p.scale.copy(g),m.add(n),this.root.add(p);let _=Math.hypot(r,i)||1;this.push({o:p,v:new L(u,0,d),w:new L,x:m.x,y:m.y,z:m.z,t:0,h:NaN,s:o,fall:{tar:f,ax:new L(i/_,0,-r/_),a:0,w:a,q:h,len:s,end:c,g:l}})}push(e){this.bits.push(e),this.bits.length>40&&this.root.remove(this.bits.shift().o)}step(e,t,n){for(let r of this.bits){if(r.t+=e,r.fall){let i=r.fall;if(r.v.lengthSq()>.02){let n=t.height(t.locate(r.x,r.z,r.s,40));Number.isNaN(r.h)&&(r.h=r.y-n);let a=Math.exp(-e*i.tar*(i.a<i.end?.5:1.7));r.x+=r.v.x*e,r.z+=r.v.z*e,r.v.multiplyScalar(a),r.y=t.height(t.locate(r.x,r.z,r.s,40))+r.h+(i.a>=i.end?.1:0)}if(i.a<i.end){if(i.w+=Math.sin(i.a+.06)*i.g*e,i.a+=i.w*e,i.a>=i.end){i.a=i.end;let e=i.len;for(let t=0;t<5;t++)n(r.x-i.ax.z*e*t/4*1.4,r.y+.1,r.z+i.ax.x*e*t/4*1.4,e<2?4:10)}r.o.quaternion.setFromAxisAngle(i.ax,i.a).multiply(i.q)}}else if(r.t<12&&r.v.lengthSq()+r.w.lengthSq()>.02){r.v.y-=9.8*e,r.x+=r.v.x*e,r.y+=r.v.y*e,r.z+=r.v.z*e;let i=t.height(t.locate(r.x,r.z,r.s,40))+r.h;r.y<i&&(r.v.y<-1.5&&n(r.x,i,r.z,5),r.y=i,r.v.y*=-.22,r.v.x*=.55,r.v.z*=.55,r.w.multiplyScalar(.5),Math.abs(r.v.y)<.4&&(r.v.multiplyScalar(.6),r.w.multiplyScalar(.6)));let a=r.w.length()*e;a>1e-4&&r.o.quaternion.premultiply(new yn().setFromAxisAngle(r.w.clone().normalize(),a))}r.o.position.set(r.x,r.y,r.z)}}clear(){for(let e of this.bits)this.root.remove(e.o);this.bits=[]}},g4=900,_4=class{mesh;P;T;D;n=[0,0,0,0];last=[null,null,null,null];len=[0,0,0,0];org=new L;constructor(e){let t=g4*4*2,n=new So;this.P=new ao(new Float32Array(t*3),3),this.T=new ao(new Float32Array(t*3),3),this.D=new ao(new Float32Array(t*3),3);for(let e of[this.P,this.T,this.D])e.setUsage(St);n.setAttribute(`position`,this.P),n.setAttribute(`uvw`,this.T),n.setAttribute(`dir`,this.D);let r=[];for(let e=0;e<4;e++)for(let t=0;t<g4;t++){let n=(e*g4+t)*2,i=(e*g4+(t+1)%g4)*2;r.push(n,n+1,i,n+1,i+1,i)}n.setIndex(r),this.mesh=new nc(n,e(`attribute vec3 uvw,dir;varying vec3 vP,vT,vD;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vT=uvw;vD=dir;gl_Position=projectionMatrix*viewMatrix*w;}`,`varying vec3 vP,vT,vD;void main(){if(vT.z<=.01)discard;
#ifdef LATO
{float ax=abs(vT.x),n=h21(floor(vec2(vT.x*14.,vT.y*30.)));gl_FragColor=vec4(lit(vP,vec3(0.,1.,0.),vec3(.022,.021,.02),.7,.03,.1),vT.z*smoothstep(1.,.7,ax)*(.75+.25*n)*smoothstep(70.,30.,length(vP)));return;}
#endif
float x=vT.x,y=vT.y;vec3 T=normalize(vD),S=normalize(cross(T,vec3(0,1,0)));float ax=abs(x);
      float gr=smoothstep(.12,.2,abs(fract(x*2.5+.5)-.5)*1.)*1.;float bl=smoothstep(.3,.42,abs(fract(y*22.+sign(x)*x*2.2)-.5));float tr=mix(1.,.62,bl*(1.-smoothstep(.78,.86,ax)))*mix(.7,1.,gr);
      float edge=smoothstep(.8,1.,ax);vec3 N=normalize(vec3(0,1,0)+S*sign(x)*(-smoothstep(.72,.86,ax)*.9)*(1.-edge)+T*(bl-.5)*.35);
      vec3 alb=mix(vec3(.62,.635,.66)*tr,vec3(.86,.87,.89),edge);vec3 c=lit(vP,N,alb,.4,.14,.15);float wn=.2+.12*sin(y*3.1+x*2.)*sin(y*7.3)+.12*sin(y*1.13+2.);float a=vT.z*(1.-wn)*smoothstep(1.,.72,ax)*smoothstep(45.,18.,length(vP));gl_FragColor=vec4(c,a);}`));let i=this.mesh.material;i.transparent=!0,i.depthWrite=!1,i.polygonOffset=!0,i.polygonOffsetFactor=-4,i.polygonOffsetUnits=-4,this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}clear(e,t){this.org.set(e,0,t),this.last.fill(null),this.T.array.fill(0),this.T.needsUpdate=!0,this.mesh.position.copy(this.org)}punkt(e,t,n,r,i,a,o,s){let c=t=>(e*g4+(this.n[e]+t)%g4)*2,l=c(0),u=c(1),d=c(2);for(let c of[0,1]){let f=c?1:-1,p=t-i*f*s,m=n+r*f*s,h=a(p,m)+.009;this.P.setXYZ(l+c,p-this.org.x,h,m-this.org.z),this.T.setXYZ(l+c,f,this.len[e],o),this.D.setXYZ(l+c,r,0,i),this.P.setXYZ(u+c,p-this.org.x,h,m-this.org.z),this.T.setZ(u+c,0),this.T.setZ(d+c,0)}this.n[e]=(this.n[e]+1)%g4}put(e,t,n,r,i,a=.125){let o=this.last[e];if(!o){this.last[e]=new L(t,0,n);return}let s=t-o.x,c=n-o.z,l=Math.hypot(s,c);if(l<.3)return;let u=s/l,d=c/l;l>3&&(this.punkt(e,o.x,o.z,u,d,r,0,a),i=0),this.len[e]=(this.len[e]+l)%1e3,this.punkt(e,t,n,u,d,r,i,a),o.set(t,0,n),this.P.needsUpdate=this.T.needsUpdate=this.D.needsUpdate=!0}},v4=40,y4=c2?9:H?4:7,b4=2,x4=H?1.6:.8,S4=(()=>{let e=[],t=0;for(;t<7.2;)e.push(t),t+=H?.22:.17;for(;t<11;)e.push(t),t+=H?.55:.42;let n=c2?330:130;for(;t<n;)e.push(t),t*=1.22;return e.push(n),[...e.slice(1).reverse().map(e=>-e),...e]})(),C4=(e=``)=>`varying vec3 vP,vN;varying vec2 vUv;${e}`;function w4(e,t,n,r,i={}){return new Ef({name:e,uniforms:{...b2,...r},vertexShader:t,fragmentShader:([`snieg`,`slady`,`dom`,`slupek`].includes(e)?`#define SHADOWS
`:``)+x2+n,...i})}var T4=H?384:768,E4=`mat4 im=mat4(1.);
#ifdef USE_INSTANCING
im=instanceMatrix;
#endif
`,e3=class{shScene=new Ti;shRT=new fr(T4*4,T4*2,{type:_,format:ee,magFilter:i,minFilter:i});shU={uLp:{value:new L},tG:{value:null}};shCam=new xm;shL=Array(y2).fill(null);shMat=e=>new Ef({side:2,uniforms:this.shU,vertexShader:`uniform vec3 uLp;varying vec3 vD;varying vec2 vUv;void main(){vec3 p=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz-uLp;vD=p;vUv=uv;gl_Position=vec4(p.x/3.7,p.z/3.7,(length(p)/120.*2.-1.)*-p.y,-p.y);}`,fragmentShader:`varying vec3 vD;varying vec2 vUv;uniform sampler2D tG;void main(){${e?`if(texture2D(tG,vUv).a<.35)discard;`:``}gl_FragColor=vec4(length(vD),0.,0.,1.);}`});shA=this.shMat(!0);shB=this.shMat(!1);shadows(e,t){b2.tSh.value=this.shRT.texture;let n=!1;for(let r=0;r<y2;r++){let i=t[r];if(i===this.shL[r]||i?.bez&&!this.shL[r]){i?.bez&&(b2.uShT.value[r]=-1);continue}if(b2.uShT.value[r]=-1,!i||i.bez){this.shL[r]=null;continue}let a=Math.floor(i.s/v4);if(n||!this.chunks.has(a)||!(this.chunks.has(a+1)||a+1>Math.max(...this.chunks.keys())))continue;n=!0,this.shL[r]=i;for(let e of this.chunks.values())e.sg.visible=Math.abs(e.i-a)<2;this.shU.uLp.value.set(i.x,i.y,i.z);let o=this.shRT,s=r%4*T4,c=(r>>2)*T4,l=new z,u=e.getClearAlpha();e.getClearColor(l),o.viewport.set(s,c,T4,T4),o.scissor.set(s,c,T4,T4),o.scissorTest=!0,e.setClearColor(new z(500,500,500),1),e.setRenderTarget(o),e.clear(),e.render(this.shScene,this.shCam),e.setRenderTarget(null),e.setClearColor(l,u),b2.uShT.value[r]=r}}sunRT;sunC=new L(1e9,0,0);sunN=-1;sunM=[];sun(e,t,n,r,a){this.sunRT||(this.sunRT=new fr(3072,3072,{type:_,format:ee,magFilter:i,minFilter:i}),b2.tSun.value=this.sunRT.texture,this.sunM=[!0,!1].map(e=>new Ef({side:2,uniforms:this.shU,vertexShader:`uniform vec3 uLp;varying float vD;varying vec2 vUv;void main(){vec3 S=normalize(vec3(.46,.76,.46)),A=vec3(.70710678,0.,-.70710678),B=cross(S,A),p=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz-uLp;vD=dot(p,S);vUv=uv;gl_Position=vec4(dot(p,A)/90.,dot(p,B)/90.,-vD/250.,1.);}`,fragmentShader:`varying float vD;varying vec2 vUv;uniform sampler2D tG;void main(){${e?`if(texture2D(tG,vUv).a<.35)discard;`:``}gl_FragColor=vec4(vD,0.,0.,1.);}`})));let o=[...this.chunks.keys()].reduce((e,t)=>e+t*31+7,0);if(Math.hypot(t-this.sunC.x,r-this.sunC.z)>14||o!==this.sunN){this.sunN=o,this.sunC.set(t,n,r),this.shU.uLp.value.copy(this.sunC);for(let e of this.chunks.values())e.sg.visible=!0,e.sg.traverse(e=>{e.isMesh&&(e.material=this.sunM[e.material===this.shA||e.material===this.sunM[0]?0:1])});let i=new z,a=e.getClearAlpha();e.getClearColor(i),e.setClearColor(new z(-500,0,0),1),e.setRenderTarget(this.sunRT),e.clear(),e.render(this.shScene,this.shCam),e.setRenderTarget(null),e.setClearColor(i,a)}b2.uSunO.value.copy(a).sub(this.sunC)}root=new _i;chunks=new Map;road;solids=[];lamps=[];ready;snow;bough;bark;metal;sign;post;house;houseG;broken=new Map;bulb;trees=[];lampG;bulbG;signG;stakeG;drift;bits;slady;puff=()=>{};constructor(e){let t=new dm,n=[],r=(r,i=!1)=>{let a;n.push(new Promise(e=>a=e));let o=t.load((H?`tex_t/`:`tex/`)+r,()=>a(0),void 0,()=>a(0));return o.wrapS=o.wrapT=fu,o.anisotropy=e,i&&(o.colorSpace=gt),o},i={a:r(c2?`clean_asphalt_Diffuse.jpg`:`snow_02_Diffuse.jpg`,!0),n:r(c2?`clean_asphalt_nor_gl.jpg`:`snow_02_nor_gl.jpg`),fn:r(c2?`leafy_grass_nor_gl.jpg`:`snow_field_aerial_nor_gl.jpg`),fa:r(c2?`leafy_grass_Diffuse.jpg`:`snow_field_aerial_Diffuse.jpg`,!0),b:r(`pine_bark_Diffuse.jpg`,!0),bn:r(`pine_bark_nor_gl.jpg`),g:r(`galaz.png`,!0)};i.g.wrapS=i.g.wrapT=pu,this.ready=Promise.all(n),this.shU.tG.value=i.g,this.bits=new h4(this.root),this.slady=new _4((e,t)=>w4(`slady`,e,t,{})),this.root.add(this.slady.mesh),this.drift=w4(`zawieja`,`attribute vec3 tangent3;varying vec3 vP;varying vec2 vUv;uniform float uH;void main(){vec3 p=position+vec3(0.,uH,0.);vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;vUv=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,`varying vec3 vP;varying vec2 vUv;uniform float uH;float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}void main(){float d=length(vP);if(d>75.)discard;vec2 q=vUv;float gust=.35+.65*n2(vec2(q.y*.02-uTime*.22,uTime*.13));vec2 w=vec2(q.x-uTime*(3.4+uH*6.),q.y*.8-uTime*1.7);w.y+=n2(w*.35)*2.2;float n=n2(w*vec2(.42,1.9))*.55+n2(w*vec2(1.3,5.2)+7.)*.3+n2(w*vec2(4.,13.))*.25;float a=smoothstep(.56,.98,n*(.72+.45*gust))*gust*(.62-uH*1.4);a*=smoothstep(75.,30.,d)*smoothstep(.6,2.2,d);gl_FragColor=vec4(litAir(vP)*.62,a);}`,{uH:{value:.07}},{transparent:!0,depthWrite:!1}),this.snow=w4(`snieg`,C4(`varying vec4 vT;varying float vRut;`)+`attribute vec3 tangent3;attribute float rut;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normal;vT=vec4(tangent3,0.);vRut=rut;vUv=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,C4(`varying vec4 vT;varying float vRut;`)+`uniform sampler2D tA,tN,tFN,tFA;float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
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
`,{tA:{value:i.a},tN:{value:i.n},tFN:{value:i.fn},tFA:{value:i.fa}}),this.bough=w4(`galezie`,C4(`varying float vD;`)+`uniform float uTime;void main(){${E4}vec4 p=im*vec4(position,1.);float ph=im[3].x*.7+im[3].z*.9;float a=smoothstep(2.,16.,position.y);p.x+=sin(uTime*1.3+ph)*.16*a+sin(uTime*3.1+position.y*1.7+ph)*.018;p.z+=cos(uTime*1.1+ph)*.1*a;vec4 w=modelMatrix*p;vP=w.xyz;vN=normalize(mat3(im)*normal);vD=1.-uv.y;vUv=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,C4(`varying float vD;`)+`uniform sampler2D tG;void main(){if(length(vP)<1.6+1.2*h21(floor(gl_FragCoord.xy)))discard;vec4 t=texture2D(tG,vUv);float m=length(vP);float th=mix(.4,.22,smoothstep(10.,60.,m));float al=clamp((t.a-th)/max(fwidth(t.a),.0001)+.5,0.,1.);if(al<.05)discard;vec3 N=normalize(vN);if(dot(N,vP)>0.)N=normalize(N*vec3(-.3,1.,-.3));
       vec3 tb=texture2D(tG,vUv,2.2).rgb;float mid=1.-abs(fract(vUv.x*2.)-.5)*2.;float sw=smoothstep(.22,1.05,dot(tb,vec3(.42))+.5*mid*smoothstep(1.,.15,vD)+.16*smoothstep(.2,.9,N.y));vec3 nd=mix(t.rgb,tb,.6)*.8+vec3(.034,.042,.036);
#ifdef LATO
sw=0.;{float q=dot(tb,vec3(.333));nd=mix(vec3(.022,.05,.012),vec3(.085,.15,.04),smoothstep(.02,.5,q))*(.8+.5*vD);}
#endif
vec3 alb=mix(nd,vec3(.84,.88,.94),sw*.78);vec3 c=lit(vP,N,alb,.9,.0,.85);c*=.42+.58*smoothstep(1.05,.3,vD);gl_FragColor=vec4(c,al);}`,{tG:{value:i.g}},{side:2,alphaToCoverage:!0}),this.bark=w4(`kora`,C4()+`void main(){${E4}vec4 w=modelMatrix*(im*vec4(position,1.));vP=w.xyz;vN=normalize(mat3(im)*normal);vUv=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,C4()+`uniform sampler2D tB,tBN;void main(){vec3 N=normalize(vN),T=normalize(cross(vec3(0,1,0),N));vec3 n=texture2D(tBN,vUv).xyz*2.-1.;N=normalize(N+T*n.x*1.1+vec3(0,1,0)*n.y*.8);vec3 a=texture2D(tB,vUv).rgb*.8;
       float s=smoothstep(.45,.75,n.x*.4+.5*dot(N,normalize(vec3(.8,.1,.5)))+.55*(texture2D(tBN,vUv*2.3+.37).x-.3));
#ifdef LATO
s=0.;
#endif
a=mix(a,vec3(.75,.79,.84),s*.8);gl_FragColor=vec4(lit(vP,N,a,.95,.0,.1),1.);}`,{tB:{value:i.b},tBN:{value:i.bn}}),this.metal=w4(`metal`,C4()+`void main(){${E4}vec4 w=modelMatrix*(im*vec4(position,1.));vP=w.xyz;vN=normalize(mat3(im)*normal);vUv=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,C4()+`void main(){vec3 N=normalize(vN);vec3 a=mix(vec3(.13,.14,.15),vec3(.75,.78,.82),smoothstep(.55,.9,N.y));
#ifdef LATO
a=vec3(.3,.31,.32);
#endif
gl_FragColor=vec4(lit(vP,N,a,.5,.25,0.),1.);}`,{}),this.bulb=w4(`zarowka`,C4()+`varying vec3 vC;void main(){${E4}
#ifdef USE_INSTANCING_COLOR
vC=instanceColor;
#else
vC=vec3(1.);
#endif
vec4 w=modelMatrix*(im*vec4(position,1.));vP=w.xyz;vN=normal;vUv=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,C4(`varying vec3 vC;`)+`void main(){gl_FragColor=vec4(vC*.55,1.);}`,{});let a=document.createElement(`canvas`);a.width=256,a.height=128;let o=a.getContext(`2d`);o.fillStyle=`#e9e9e9`,o.fillRect(0,0,128,128),o.fillStyle=`#c8101c`,o.fillRect(0,0,128,9),o.fillRect(0,119,128,9),o.fillRect(0,0,9,128),o.fillRect(119,0,9,128),o.fillStyle=`#c8101c`;for(let e of[0])o.beginPath(),o.moveTo(74+e,14),o.lineTo(114+e,14),o.lineTo(70+e,64),o.lineTo(114+e,114),o.lineTo(74+e,114),o.lineTo(28+e,64),o.fill();o.fillStyle=`#d6d6d6`,o.fillRect(128,0,128,128),o.fillStyle=`#c33a10`,o.fillRect(128,0,128,60);let s=new nu(a);s.colorSpace=gt,s.anisotropy=8,this.sign=w4(`znak`,C4(`varying float vK;`)+`void main(){${E4}vec4 w=modelMatrix*(im*vec4(position,1.));vP=w.xyz;vN=normalize(mat3(im)*normal);vUv=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,C4(`varying float vK;`)+`uniform sampler2D tS;void main(){vec3 a=texture2D(tS,vUv).rgb;float back=gl_FrontFacing?1.:0.;vec3 N=normalize(vN)*(back*2.-1.);vec3 c=lit(vP,N,mix(vec3(.2),a,back),.5,.05,.1);float r2=dot(vP-uHP,vP-uHP);c+=a*back*headC*(beam(vP)+uHI*.012)*2600./(r2+300.)*max(0.,-dot(N,normalize(vP)))*exp(-sqrt(r2)*uFog);gl_FragColor=vec4(c,1.);}`,{tS:{value:s}},{side:2}),this.trees=[0,1,2,3].map(e=>this.makeTree(e)),this.lampG=i4([((e,t,n)=>new lu(e,t,n,9).translate(0,n/2,0))(.055,.1,7.7),new lu(.035,.045,2,7).rotateZ(-1.42).translate(.98,7.83,0),new ou(.72,.13,.26).translate(2.1,8,0),new lu(.13,.16,.5,9).translate(0,.25,0)]),this.bulbG=new ou(.5,.05,.18).translate(2.12,7.92,0);let c=(e,t,n)=>{let r=e.attributes.uv;for(let e=0;e<r.count;e++)r.setX(e,W(t,n,r.getX(e)));return e};this.signG=i4([c(new mf(.62,.62),0,.5).translate(0,1.55,.035),c(new lu(.028,.028,1.9,6).translate(0,.75,0).toNonIndexed().toNonIndexed(),.9,.95)].map(e=>e.index?e.toNonIndexed():e));let l=(()=>{let e=[],t=[],n=[[-.06,-.03],[-.045,-.045],[.045,-.045],[.06,-.03],[.03,.05],[0,.062],[-.03,.05]],r=e=>1.02+e*.55,i=(n,r,i,a)=>{e.push(...n,...r,...i),t.push(...a.flat())},a=[0,.3,.62,.7,.74,.88,.92,1];for(let e=0;e<n.length;e++){let t=n[e],o=n[(e+1)%n.length];for(let e=0;e<a.length-1;e++){let n=(e,t)=>t*r(e),s=[t[0],n(t[1],a[e]),-t[1]],c=[o[0],n(o[1],a[e]),-o[1]],l=[o[0],n(o[1],a[e+1]),-o[1]],u=[t[0],n(t[1],a[e+1]),-t[1]],d=a[e],f=a[e+1],p=(t[0]+.06)/.12,m=(o[0]+.06)/.12;i(s,c,l,[[p,d],[m,d],[m,f]]),i(s,l,u,[[p,d],[m,f],[p,f]])}}for(let e=1;e<n.length-1;e++){let t=e=>[e[0],r(e[1]),-e[1]];i(t(n[0]),t(n[e]),t(n[e+1]),[[.1,.02],[.2,.02],[.2,.04]])}let o=new So;return o.setAttribute(`position`,new B(e,3)),o.setAttribute(`uv`,new B(t,2)),o.computeVertexNormals(),o})();this.stakeG=l;{let e=new So,t=2.75,n=[],r=(...e)=>{for(let t of[0,1,2,0,2,3])n.push(...e[t])};for(let e of[1,-1]){let n=t=>r(...e>0?t:t.reverse());n([[e*3.7,t,4.9],[e*3.7,t,-4.9],[0,5.6,-4.9],[0,5.6,4.9]]),n([[e*3.7,2.43,4.9],[e*3.7,2.43,-4.9],[e*3.7,t,-4.9],[e*3.7,t,4.9]]),n([[0,5.279999999999999,4.9],[e*3.7,2.43,4.9],[e*3.7,t,4.9],[0,5.6,4.9]]),n([[e*3.7,2.43,-4.9],[0,5.279999999999999,-4.9],[0,5.6,-4.9],[e*3.7,t,-4.9]])}e.setAttribute(`position`,new B(n,3)),e.setAttribute(`uv`,new B(new Float32Array(n.length/3*2),2)),e.computeVertexNormals();let i=new So;i.setAttribute(`position`,new B([-3.2,2.9,4.5,3.2,2.9,4.5,0,5.3,4.5,3.2,2.9,-4.5,-3.2,2.9,-4.5,0,5.3,-4.5],3)),i.setAttribute(`uv`,new B(new Float32Array(12),2)),i.computeVertexNormals(),this.houseG=i4([new ou(6.4,3.4,9).translate(0,1.2,0).toNonIndexed(),new ou(.7,1.7,.7).translate(-1.2,5.4,1.6).toNonIndexed(),e,i])}this.house=w4(`dom`,C4(`varying vec3 vO;varying float vI;`)+`void main(){${E4}vec4 w=modelMatrix*(im*vec4(position,1.));vP=w.xyz;vN=normalize(mat3(im)*normal);vO=position;vI=fract(sin(im[3].x*12.9+im[3].z*7.7)*437.5);vUv=normal.xz;gl_Position=projectionMatrix*viewMatrix*w;}`,C4(`varying vec3 vO;varying float vI;`)+`void main(){vec3 N=normalize(vN);float side=step(.5,abs(vUv.x));float u=mix(vO.x,vO.z,side);vec3 wall=mix(mix(vec3(.3,.13,.09),vec3(.36,.3,.2),step(.33,vI)),vec3(.5,.51,.5),step(.7,vI));float bd=abs(fract(vO.y*5.)-.5)*2.;vec3 a=wall*(.75+.25*smoothstep(0.,.18,1.-bd))*(.85+.15*h21(floor(vec2(vO.y*5.,u*.7))));vec3 em=vec3(0.);
      float flat_=step(abs(N.y),.3);if(vO.y>4.6&&abs(vO.x+1.2)<.5)a=vec3(.2,.1,.08);
      vec2 g=vec2(fract((u+4.5)/2.25)-.5,vO.y-1.75);vec2 wd=abs(g*vec2(2.25,1.));float id=floor((u+4.5)/2.25)+side*7.;if(flat_>.5&&vO.y<2.8&&abs(u)<mix(2.2,4.4,side)){float fr=step(wd.x,.58)*step(wd.y,.68),gl=step(wd.x,.49)*step(wd.y,.59)*step(.035,wd.x)*step(.03,abs(g.y-.15));float on=step(.42,h21(vec2(id,floor(vI*99.))));a=mix(a,vec3(.8),fr);a=mix(a,vec3(.02),gl);em=vec3(0.);a=mix(a,vec3(.035,.04,.045),gl*on);}
      float sn=smoothstep(.35,.6,N.y)+smoothstep(.35,.0,vO.y-.45)*.0;
#ifdef LATO
if(sn>.5){float t=.75+.25*smoothstep(.0,.25,abs(fract(vO.y*4.2)-.5)*2.);a=mix(vec3(.24,.085,.05),vec3(.13,.13,.14),step(.5,vI))*t*(.85+.3*h21(floor(vec2(vO.z*4.,vO.y*4.2))));}sn=0.;
#endif
a=mix(a,vec3(.86,.89,.94),min(1.,sn));gl_FragColor=vec4(lit(vP,N,a,.8,.02,.35)+em,1.);}`,{});let u=document.createElement(`canvas`);u.width=128,u.height=1024;{let e=u.getContext(`2d`);e.fillStyle=`#d9dcdf`,e.fillRect(0,0,128,1024),e.globalAlpha=.25;for(let t=0;t<900;t++)e.fillStyle=Math.random()<.5?`#8d8f92`:`#fff`,e.fillRect(Math.random()*128,1024-Math.random()**2*700,1+Math.random()*3,2+Math.random()*14);e.globalAlpha=1,e.fillStyle=`#0b0b0c`,e.beginPath(),e.moveTo(0,60),e.lineTo(128,110),e.lineTo(128,330),e.lineTo(0,280),e.fill()}let d=new nu(u);d.colorSpace=gt,d.anisotropy=8,this.post=w4(`slupek`,C4()+`void main(){${E4}vec4 w=modelMatrix*(im*vec4(position,1.));vP=w.xyz;vN=normalize(mat3(im)*normal);vUv=vec2(uv.x,uv.y);gl_Position=projectionMatrix*viewMatrix*w;}`,C4()+`uniform sampler2D tS;void main(){vec3 a=texture2D(tS,vUv).rgb;vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec2 r=(vUv-vec2(.5,.8))/vec2(.24,.052);float re=step(max(abs(r.x),abs(r.y)),1.);vec2 cell=fract(r*vec2(5.,9.))-.5;vec3 rc=vec3(1.,.1,.03);if(re>.5)a=rc*(.55+.45*smoothstep(.45,.2,length(cell)));float snow=smoothstep(.55,.9,N.y)+smoothstep(.12,.02,vUv.y);
#ifdef LATO
snow=0.;
#endif
a=mix(a,vec3(.8,.84,.9),min(1.,snow));vec3 c=lit(vP,N,a*.92,.42,.12,.12);float r2=dot(vP-uHP,vP-uHP);c+=rc*re*(beam(vP)+uHI*.012)*5200./(r2+260.)*pow(max(0.,-dot(N,normalize(vP))),.7)*exp(-sqrt(r2)*uFog);gl_FragColor=vec4(c,1.);}`,{tS:{value:d}},{side:2})}makeTree(e){let t=c4(e*77+5),n=[19,23,16,5.2][e],r=[3.2,6.5,1.2,.25][e],i=[2.7,2.5,3,1.35][e],a=n*.0125+.03,o=new lu(.02,a,n,9,5,!0).translate(0,n/2-.3,0),s=o.attributes.uv;for(let e=0;e<s.count;e++)s.setXY(e,s.getX(e)*Math.max(1,Math.round(a*6)),s.getY(e)*n/1.5);let c=[],l=[],u=[],d=[],f=e===3?14:27,p=new L(0,1,0);for(let e=0;e<f;e++){let a=(e/(f-1))**.92,o=W(r,n*.985,a),s=i*(1-a)**.72*(.85+t()*.3)+.28,m=Math.max(3,Math.round(W(6.5,3,a))),h=t()*7;for(let e=0;e<m;e++){let n=h+e/m*6.283+t()*.5,r=new L(Math.cos(n),0,Math.sin(n)),i=new L(-r.z,0,r.x),f=s*(.4+t()*.1),g=W(.42,-.55,a)+(t()-.5)*.25,_=c.length/3,v=(t()*2|0)*.5,y=(t()-.5)*.7,b=o+(t()-.5)*.35,x=H?2:3;for(let e=0;e<=x;e++){let t=e/x,n=r.clone().multiplyScalar(s*t*(1-.08*t)).add(new L(0,b-s*(g*t+.16*t*t*(g>0))+s*.1*Math.sin(t*3),0));for(let e of[-1,1]){let a=n.clone().addScaledVector(i,e*f).addScaledVector(p,-.35*f*(.4+t*.4)+e*y*f);c.push(a.x,a.y,a.z);let o=p.clone().multiplyScalar(.62).addScaledVector(r,.8).addScaledVector(i,e*.22).normalize();l.push(o.x,o.y,o.z),u.push(v+(e>0?.495:.005),.02+t*.97)}}for(let e=0;e<x;e++){let t=_+e*2;d.push(t,t+1,t+2,t+1,t+3,t+2)}}}let m=new So;return m.setAttribute(`position`,new B(c,3)),m.setAttribute(`normal`,new B(l,3)),m.setAttribute(`uv`,new B(u,2)),m.setIndex(d),{trunk:o,crown:m}}reset(e){this.broken.clear(),this.bits.clear(),this.slady.clear(0,0);for(let e of this.chunks.values())this.drop(e);this.chunks.clear(),this.wToku=void 0,this.road=e,this.update(0,99)}wToku;drop(e){this.root.remove(e.g),this.shScene.remove(e.sg),e.geo.dispose(),e.g.traverse(e=>{e.isInstancedMesh&&e.dispose()})}update(e,t=1){let n=Math.floor(e/v4),r=!1,i=!1;for(let[e,t]of this.chunks)(e<n-b4||e>n+y4)&&(this.drop(t),this.chunks.delete(e),r=!0);for(let e of c2?[0,1,-1,2,3,4,5,6,7,-2,8,9]:[0,1,-1,2,3,4,5,6,7,-2]){let a=n+e;if(a<-1||this.chunks.has(a))continue;let o=t>9||Math.abs(e)<2;if(!o&&i)break;this.wToku?.i!==a&&(this.wToku={i:a,g:this.build(a)});let s=this.wToku.g.next();if(o)for(;!s.done;)s=this.wToku.g.next();else{let e=performance.now();for(;!s.done&&performance.now()-e<(H?2:1.8);)s=this.wToku.g.next();i=!0}if(!s.done)break;this.wToku=void 0;let c=s.value;this.chunks.set(a,c),this.root.add(c.g),c.g.traverse(e=>{e.updateMatrix(),e.matrixAutoUpdate=!1}),r=!0}if(r){for(let[e,t]of this.broken)for(let n of this.chunks.values())if(Math.floor(t/v4)===n.i)for(let t of n.solids)t.kind+Math.round(t.x*10)+`_`+Math.round(t.z*10)===e&&!t.down&&(t.down=!0,this.hide(t),t.lamp&&(t.lamp.dead=!0));this.solids=[...this.chunks.values()].flatMap(e=>e.solids),this.lamps=[...this.chunks.values()].flatMap(e=>e.lamps)}}point(e,t){let n=e<0?{...this.road.at(0),z:-e}:this.road.at(e),r=n.k?.82/Math.abs(n.k):1e9,i=t;if(t*n.k>0&&Math.abs(t)>r*.5){let e=Math.abs(t),n=r*.5;i=Math.sign(t)*(n+n*(1-Math.exp(-(e-n)/n)))}return{x:n.x+Math.cos(n.h)*i,z:n.z+Math.sin(n.h)*i,y:n.y+this.road.profile(e,t),h:n.h,k:n.k,q:i}}*build(e){let t=e*v4,n=new _i,r=this.point(t+v4/2,0),i=Math.round(v4/x4)+1,a=S4.length,o=c4(this.road.seed*31+e*7919),s=[],c=[];this.road.ensure(t+v4+80),n.position.set(r.x,0,r.z);let l=new _i;l.position.copy(n.position);let u=new Float32Array(i*a*3),d=new Float32Array(i*a*3),f=new Float32Array(i*a*3),p=new Float32Array(i*a*2),m=new Float32Array(i*a),h=[],g=new Float32Array((i+2)*a);for(let e=-1;e<=i;e++){for(let n=0;n<a;n++)g[(e+1)*a+n]=this.road.profile(t+e*x4,S4[n]);yield}for(let e=0;e<i;e++){let n=t+e*x4,o=n<0?{...this.road.at(0),z:-n}:this.road.at(n),s=Math.cos(o.h),c=Math.sin(o.h),l=n<1?0:(this.road.at(n+1).y-this.road.at(n-1).y)/2,_=o.k?.82/Math.abs(o.k):1e9;for(let t=0;t<a;t++){let v=S4[t],y=Math.abs(v),b=v;if(v*o.k>0&&y>_*.5){let e=_*.5;b=Math.sign(v)*(e+e*(1-Math.exp(-(y-e)/e)))}let x=e*a+t,S=g[(e+1)*a+t],C=Math.max(0,t-1),w=Math.min(a-1,t+1),T=(g[(e+1)*a+w]-g[(e+1)*a+C])/(S4[w]-S4[C]),E=(g[(e+2)*a+t]-g[e*a+t])/(2*x4)+l;u[x*3]=o.x+s*b-r.x,u[x*3+1]=o.y+S,u[x*3+2]=o.z+c*b-r.z;let D=-T*s-E*c,ee=-T*c+E*s,O=Math.hypot(D,1,ee);d[x*3]=D/O,d[x*3+1]=1/O,d[x*3+2]=ee/O,f[x*3]=s,f[x*3+2]=c,p[x*2]=v,p[x*2+1]=n%1e3,m[x]=U(G(d4+.1,d4-.7,y)*(.3+U(-S*26,0,.7))),e<i-1&&t<a-1&&h.push(x,x+1,x+a,x+1,x+a+1,x+a)}e&1&&(yield)}yield;let _=new So;if(_.setAttribute(`position`,new ao(u,3)),_.setAttribute(`normal`,new ao(d,3)),_.setAttribute(`tangent3`,new ao(f,3)),_.setAttribute(`uv`,new ao(p,2)),_.setAttribute(`rut`,new ao(m,1)),_.setIndex(h),n.add(new nc(_,this.snow)),!c2){let e=new nc(_,this.drift);e.renderOrder=3,n.add(e)}let v=new R,y=new yn,b=new L(0,1,0),x=(e,t)=>e.map(([e,r])=>{let i=new el(e,r,Math.max(1,t.length));if(i.count=t.length,t.forEach((e,t)=>i.setMatrixAt(t,e)),i.computeBoundingSphere(),n.add(i),r===this.bark||r===this.bough||r===this.house||r===this.post){let t=new el(e,r===this.bough?this.shA:this.shB,1);t.count=i.count,t.instanceMatrix=i.instanceMatrix,t.frustumCulled=!1,l.add(t)}return i}),S=[[],[],[],[]],C=G(.12,.3,u4(t/420,this.road.seed%613+.5)),w=t>300&&u4(t/260,this.road.seed%379+8.5)>.2,T=[],E=[];for(let e of[-1,1]){let n=Math.max(C,w?.75:0,G(.28,.5,u4(t/170+e*40,2.2))),i=Math.round(W(64,13,n));if(w)for(let n=0;n<2;n++){if(o()<.3)continue;let i=t+10+n*20,a=e*(d4+12+o()*9),c=this.point(i,a);Math.abs(c.q)<12.6||Math.abs(this.road.locate(c.x,c.z,i,40).d)<12.6||(y.setFromAxisAngle(b,-c.h+(e>0?Math.PI:0)+(o()-.5)*.3),v.compose(new L(c.x-r.x,c.y-.5,c.z-r.z),y,new L(.9+o()*.3,.9+o()*.2,.9+o()*.35)),T.push(v.clone()),E.push(c.x,c.z),s.push({x:c.x,z:c.z,r:4.3,kind:`tree`,s:i}))}for(let a=0;a<i;a++){a%6==5&&(yield);let c=t+(a+o())/i*v4,l=o()<.3,u=e*(d4+(l?2.6+o()*4:5+o()**1.25*(40+n*50))+n*9),d=l&&o()<.45?3:o()*3|0,f=.8+o()*.45,p=d4+.7+[2.95,2.75,3.25,1.4][d]*f,m=Math.abs(u)<p?e*(p+o()*1.6):u,h=this.point(c,m);if(Math.abs(h.q)<p-.3)continue;let g=this.road.locate(h.x,h.z,c,30);c>=0&&Math.abs(g.d)<p-.3||E.some((e,t)=>t%2==0&&Math.hypot(e-h.x,E[t+1]-h.z)<8)||(y.setFromEuler(new wr((o()-.5)*.06,o()*6.28,(o()-.5)*.06)),v.compose(new L(h.x-r.x,h.y-.15,h.z-r.z),y,new L(f,f*(.9+o()*.25),f)),S[d].push(v.clone()),Math.abs(m)<24&&s.push({x:h.x,z:h.z,r:d===3?.07:.2*f,kind:d===3?`bush`:`tree`,s:c}))}}S.forEach((e,t)=>{if(e.length){let r=x([[this.trees[t].trunk,this.bark],[this.trees[t].crown,this.bough]],e);t===3&&s.filter(e=>e.kind===`bush`).forEach((e,t)=>{e.mesh=r,e.id=t,e.g=n})}}),yield,T.length&&x([[this.houseG,this.house]],T);let D=[],ee=[];for(let e=Math.ceil(Math.max(20,t)/52);e*52<t+v4;e++){let t=e*52+6,i=c4(e*131+this.road.seed);if(!w&&u4(t/330,5.5)>.34)continue;let a=i()<.75?-1:1,o=a*(d4+1.7),l=this.point(t,o),u=u4(e*.9,this.road.seed%97)>-.02;y.setFromAxisAngle(b,-l.h+(a>0?Math.PI:0)),v.compose(new L(l.x-r.x,l.y-.1,l.z-r.z),y,new L(1,1,1)),D.push(v.clone());let d=u?new z(1,.52,.13):new z(.93,.965,1),f=new L(2.12,7.85,0).applyMatrix4(v);ee.push(d.clone().multiplyScalar(c2?.6:60));let p={x:f.x+r.x,y:f.y,z:f.z+r.z,s:t,col:d,flick:(i(),0)};c.push(p),s.push({x:l.x,z:l.z,r:.1,kind:`lamp`,s:t,lamp:p,id:D.length-1,g:n})}if(D.length){let e=x([[this.lampG,this.metal],[this.bulbG,this.bulb]],D);ee.forEach((t,n)=>e[1].setColorAt(n,t)),s.forEach(t=>{t.kind===`lamp`&&(t.mesh=e)})}yield;let O=[],k=[],A=[],te=[];for(let e of this.road.turns)if(Math.abs(e.k)>.008){for(let i=e.s0+6;i<e.s1;i+=11)if(i>=t&&i<t+v4){let t=this.point(i,-e.dir*(d4+1.5));y.setFromAxisAngle(b,-t.h-e.dir*.45),v.compose(new L(t.x-r.x,t.y-.1,t.z-r.z),y,new L(-e.dir,1,1)),O.push(v.clone()),A.push({x:t.x,z:t.z,r:.05,kind:`sign`,s:i,id:A.length,g:n})}}for(let e=Math.ceil(Math.max(0,t)/25)*25;e<t+v4;e+=25)for(let t of[-1,1]){let i=this.point(e+3,t*(d4+.95));y.setFromEuler(new wr((o()-.5)*.09,-i.h+(o()-.5)*.16,(o()-.5)*.09)),v.compose(new L(i.x-r.x,i.y-.12,i.z-r.z),y,new L(1,1,1)),k.push(v.clone()),te.push({x:i.x,z:i.z,r:.06,kind:`post`,s:e,id:te.length,g:n})}if(O.length){let[e]=x([[this.signG,this.sign]],O);A.forEach(t=>t.mesh=[e])}if(k.length){let[e]=x([[this.stakeG,this.post]],k);te.forEach(t=>t.mesh=[e])}return s.push(...A,...te),this.shScene.add(l),{i:e,g:n,solids:s,lamps:c,geo:_,sg:l}}hide(e){if(e.mesh&&e.id!==void 0)for(let t of e.mesh)t.setMatrixAt(e.id,new R().makeScale(0,0,0)),t.instanceMatrix.needsUpdate=!0}smash(e,t,n,r,i){let a=i?Math.cos(i.yaw):0,o=i?Math.sin(i.yaw):0,s=i?(e.x-i.x)*a+(e.z-i.z)*o<0?-1:1:0,c=a*s,l=o*s;if(!e.mesh||e.id===void 0||!e.g)return;let u=new R;e.mesh[0].getMatrixAt(e.id,u);let d=e.g.position;this.broken.set(e.kind+Math.round(e.x*10)+`_`+Math.round(e.z*10),e.s),this.hide(e);let f=Math.hypot(t,n)||1,p=Math.random;if(e.kind===`lamp`)e.lamp&&(e.lamp.dead=!0),this.bits.topple([[this.lampG,this.metal]],u,d,t+c*r*.6,n+l*r*.6,.25+r*.02,e.s,5,1.52,2.3,t*.3+c*3.5,n*.3+l*3.5,2.6);else if(e.kind===`bush`)this.bits.topple([[this.trees[3].trunk,this.bark],[this.trees[3].crown,this.bough]],u,d,t,n,1.2+r*.12,e.s);else if(e.kind===`post`||r<10){let i=Math.hypot(t,n)||1,a=t/i+c*.5+(p()-.5)*.4,o=n/i+l*.5+(p()-.5)*.4,s=1/Math.hypot(a,o),f=e.kind===`post`?1.05:1.7,m=this.road.height(this.road.locate(e.x,e.z,e.s,40)),h=this.road.height(this.road.locate(e.x+a*s*f,e.z+o*s*f,e.s,40));this.bits.topple([e.kind===`post`?[this.stakeG,this.post]:[this.signG,this.sign]],u,d,a,o,2.4+r*.5,e.s,f,U(1.5-Math.atan2(h-m+.04,f),.9,2),9,t*(1.12+p()*.2)+c*(1.2+r*.16),n*(1.12+p()*.2)+l*(1.2+r*.16),1.5)}else{let i=new L(t*(1.15+p()*.25)+t/f*3.5+c*(2.5+r*.15),2.4+r*(.12+p()*.12),n*(1.15+p()*.25)+n/f*3.5+l*(2.5+r*.15));this.bits.fling(this.signG,this.sign,u,d,i,.06,e.s)}this.puff(e.x,this.road.height(this.road.locate(e.x,e.z,e.s,40))+.3,e.z,e.kind===`bush`?40:14)}ground(e,t,n){let r=this.road.locate(e,t,n,4),i=this.chunks.get(Math.floor(r.s/v4));if(!i)return null;let a=i.geo.attributes.position,o=S4.length,s=(r.s-i.i*v4)/x4,c=Math.min(Math.floor(s),a.count/o-2),l=U(s-c),u=0;for(;u<o-2&&S4[u+1]<r.d;)u++;let d=U((r.d-S4[u])/(S4[u+1]-S4[u])),f=c*o+u;if(f<0)return null;let p=a.getY(f),m=a.getY(f+1),h=a.getY(f+o),g=a.getY(f+o+1);return l+d<1?p+d*(m-p)+l*(h-p):g+(1-d)*(h-g)+(1-l)*(m-g)}kol=[null,null,null,null];press(e,t,n,r){if(c2)return;let i=this.kol[e];if(this.kol[e]={s:t,d:n},!(!i||r<=0||Math.abs(t-i.s)>4||Math.abs(n-i.d)>3||t===i.s))for(let e=Math.ceil(Math.min(t,i.s)/x4);e<=Math.floor(Math.max(t,i.s)/x4);e++){let a=W(i.d,n,U((e*x4-i.s)/(t-i.s))),o=Math.round(v4/x4),s=Math.floor(e/o),c=e-s*o;this.wgniec(s,c,a,r),c===0&&this.wgniec(s-1,o,a,r)}}wgniec(e,t,n,r){let i=this.chunks.get(e);if(!i)return;let a=i.geo.attributes.position,o=i.geo.attributes.rut,s=i.geo.attributes.normal,c=S4.length,l=a.count/c,u=i.geo.userData;u.h||=new Float32Array(a.count);let d=S4.findIndex(e=>e>n-.55),f=S4.findIndex(e=>e>n+.55);if(d<1||f<0)return;f=Math.min(f,c-2);for(let e=d;e<=f;e++){let i=Math.abs(S4[e]-n),s=t*c+e,l=i<.34?-r*G(.34,.1,i):r*.16*G(.5,.4,i);(l<0?u.h[s]>l:u.h[s]===0)&&(a.setY(s,a.getY(s)+l-u.h[s]),u.h[s]=l,l<0&&o.setX(s,Math.max(o.getX(s),.12)))}let p=Math.max(0,t-1),m=Math.min(l-1,t+1);for(let e=p;e<=m;e++)for(let t=d-1;t<=f;t++){if(t<1)continue;let n=e*c+t,r=e>0?n-c:n,i=e<l-1?n+c:n,o=a.getX(n+1)-a.getX(n-1),u=a.getY(n+1)-a.getY(n-1),d=a.getZ(n+1)-a.getZ(n-1),f=a.getX(i)-a.getX(r),p=a.getY(i)-a.getY(r),m=a.getZ(i)-a.getZ(r),h=u*m-d*p,g=d*f-o*m,_=o*p-u*f,v=(g<0?-1:1)/(Math.hypot(h,g,_)||1);s.setXYZ(n,h*v,g*v,_*v)}let h=p*c,g=(m-p+1)*c;a.addUpdateRange(h*3,g*3),s.addUpdateRange(h*3,g*3),o.addUpdateRange(h,g),a.needsUpdate=s.needsUpdate=o.needsUpdate=!0}},t3={M:1290,IZ:2050,A:1.33,B:1.37,TW:.74,H:.5,ev:!1,sila:1,mu:1,tyl:1,kier:1},n3={bmw:t3,e30:{M:1200,IZ:1780,A:1.27,B:1.29,TW:.71,H:.48,ev:!1,sila:.8,mu:.97,tyl:.97,kier:1.25}},r3=.315,i3=9.81,a3=1.5,o3=.16,s3=3.38,c3=[-3.7,0,4.2,2.49,1.66,1.24,1],l3=340,u3=2.6,d3=14e3,f3=e=>{let t=U(e/7e3);return l3*(.45+1.62*t-1.05*t*t*(.7+.5*t))*(e>6900?0:1)},p3=11200,m3=25e4,[h3,g3,_3,v3,y3,b3,x3,S3]=[260,23,210,21,200,20,.0042,.0058],C3=2.6,w3=1.5,T3=1.06,E3=.18,e6=15,t6={KON:.1,OBR:.33,LUZ:.85,ZAP:5,WOL:1,TLU:1.2,KTR:.7,GLB:.6},n6=e=>Math.sin(c2?1.5*Math.atan(e*1.5):1.45*Math.atan(e*1.15)),r6=class{road;d;x=0;z=0;yaw=0;vx=0;vz=0;w=0;y=0;vy=0;pitch=0;vp=0;roll=0;vr=0;ax=0;ay=0;steer=0;rpm=850;gear=1;auto=!0;clutch=0;shiftT=0;throttle=0;braking=0;hand=0;wheel=[0,0,0,0];slip=[0,0,0,0];load=[0,0,0,0];fall=0;loc={s:0,d:0,i:0,f:0};deep=0;dist=0;damage=0;stuckT=0;dig=0;sens=.8;revOk=!1;bump=0;sv=0;kl=0;hold=!1;assists={abs:!0,tc:!0,steer:!0};onShift;onHit;esc=1;quattro=!0;moc=0;tryb=1;bateria=.82;constructor(e,t=t3){this.road=e,this.d=t,this.place(6)}place(e){let t=this.road.at(e);this.x=t.x+Math.cos(t.h)*1.4,this.z=t.z+Math.sin(t.h)*1.4,this.yaw=t.h,this.vx=this.vz=this.w=this.vy=this.vp=this.vr=0,this.wheel.fill(0),this.loc=this.road.locate(this.x,this.z,e),this.y=this.gy0=this.road.height(this.loc),this.pitch=this.roll=0,this.gear=2,this.rpm=850,this.steer=0,this.sv=0,this.kl=0,this.stuckT=0,this.dig=0}get fwd(){return this.vx*Math.sin(this.yaw)-this.vz*Math.cos(this.yaw)}get lat(){return this.vx*Math.cos(this.yaw)+this.vz*Math.sin(this.yaw)}get kmh(){return Math.hypot(this.vx,this.vz)*3.6}shift(e){let t=U(this.gear+e,0,6);t!==this.gear&&this.shiftT<=0&&(this.gear=t,this.shiftT=.24,this.onShift?.(t))}step(e,t,n){let{M:r,IZ:i,A:a,B:o,TW:s,H:c,ev:l,sila:u,mu:d,tyl:f,kier:p}=this.d,m=i/2050,h=Math.sin(this.yaw),g=Math.cos(this.yaw),_=this.fwd,v=this.lat,y=Math.hypot(_,v),b=t.gas,x=t.brake;if(this.auto){if(this.bump-=e,this.bump>0?this.revOk=!0:y>.4?this.revOk=!1:x<.05&&(this.revOk=!0),this.gear>=2&&x>.1&&b<.1&&this.revOk&&y<.5?(this.gear=0,this.shiftT=.2,this.onShift?.(0)):this.gear===0&&b>.1&&_>-.5&&(this.gear=2,this.shiftT=.2,this.onShift?.(2)),this.gear===1&&(this.gear=2),this.gear===0){let e=b;b=x,x=e}else if(l)this.gear=2;else if(this.shiftT<=0){let e=Math.abs(_)/r3*c3[this.gear]*s3*9.549,t=W(3200,6500,this.throttle),n=W(1500,3300,this.throttle);e>t&&this.gear<6&&this.rpm>t*.85?this.shift(1):this.gear>2&&Math.abs(_)/r3*c3[this.gear-1]*s3*9.549<Math.min(n*1.35,5400)&&e<n&&this.shift(-1)}}this.shiftT=Math.max(0,this.shiftT-e),this.throttle=s4(this.throttle,b,14,e),this.braking=s4(this.braking,x,18,e),this.hand=t.hand;let S=Math.atan2(v,Math.max(3,Math.abs(_)))*Math.sign(_||1),C=(l?W(.56,.2,G(4,32,y)):W(.76,E3,G(5,34,y)))+(y>5?Math.min(.3,Math.abs(S)*.8):0),w=t.steer;if(!l){if(t.digital){let n=t.steer,r=n!==0&&n*this.kl>=0&&Math.abs(n)>=Math.abs(this.kl);this.kl+=U(n-this.kl,-e*(r?C3*p:4.5),e*(r?C3*p:4.5)),w=Math.sign(this.kl)*Math.abs(this.kl)**w3}else this.kl=t.steer,w=Math.sign(t.steer)*Math.abs(t.steer)**1.25}let T=w*C*W(.55,1.15,U(this.sens/1.6));this.assists.steer&&_>5&&(T=U(T+U(S,-.6,.6)*(l?.62:t6.KON)-this.w*(l?.035:t6.OBR),l?-.62:-.76,l?.62:.76));let E=t.digital?(Math.sign(t.steer)!==Math.sign(this.steer)||!t.steer?3.2:W(2.3,1.5,G(6,28,y)))*W(.6,1.3,U(this.sens/1.6)):16*W(.5,1.2,U(this.sens/1.6));{let n=1-.3*G(6,30,y);this.sv=s4(this.sv,(T-this.steer)*E*n,t.digital?l?8:e6:15,e),this.steer+=this.sv*e}this.loc=this.road.locate(this.x,this.z,this.loc.s);let D=Math.abs(this.loc.d),ee=c2?G(d4+.3,d4+1.3,D):0;this.deep=c2?0:G(d4+.2,d4+2.6,D);let O=c3[this.gear]*s3,k=(this.wheel[2]+this.wheel[3])/2*O*9.549,A=this.gear!==1&&this.shiftT<=0,te=this.shiftT>0||this.auto&&y<3&&this.braking>.2?0:this.throttle*(l?1:this.esc),ne=this.auto&&te<.04&&y<2.2,j=f3(this.rpm)*u*te-(1-te)*(14+this.rpm*.0062);this.rpm<850&&(j+=(850-this.rpm)*.25);let re=0;if(A){let t=this.rpm-k,n=ne?0:640*Math.max(1,u)*G(-200,1500,Math.max(this.rpm-700,k))+60,r=U(t*1.6,-n,n);this.rpm+=(j-r)/o3*e*9.549,re=r*O*.9}else this.rpm+=j/o3*e*9.549;this.rpm=U(this.rpm,600,7300);let ie=0,ae=0;if(l){let t=Math.max(Math.abs(this.wheel[2]+this.wheel[3]),this.quattro?Math.abs(this.wheel[0]+this.wheel[1]):0)/2*r3,n=Math.abs(_),r=this.gear===0,i=[.62,.85,1][this.tryb],a=r?9:50,o=this.gear===1?0:this.throttle**1.25*i,s=Math.min(p3,m3/Math.max(3,n,t))*o*this.esc*G(a,a-3,Math.max(n,t))*(r?-.45:1)*(this.braking>.2&&y<3?0:1),c=this.throttle<.03&&y>.6?-Math.sign(_)*Math.min(1500,260*n)*G(.5,3,n):0,l=(s+c)*r3;this.moc=s4(this.moc,U(s*Math.sign(_||1)*Math.max(n,2)/m3)-(c?U(Math.abs(c)*n/6e4)*.4:0),8,e),this.bateria=U(this.bateria-this.moc*e*25e-5,.05,1);let u=Math.max(0,(this.slip[0]+this.slip[1])/2-.6),d=Math.max(0,(this.slip[2]+this.slip[3])/2-.6),f=this.quattro?U(.42+(d-u)*.22,.15,.75):0;ie=l*f/2,ae=l*(1-f)/2,this.rpm=800+U(n/50)*6e3,re=0}let M=r*i3/2/(a+o),oe=r*this.ax*c/(a+o)/2,se=r*this.ay*c/(s*2)*.52,ce=r*this.ay*c/(s*2)*.48,le=G(.12,.3,this.fall),ue=this.load;ue[0]=M*o-oe+se,ue[1]=M*o-oe-se,ue[2]=M*a+oe+ce,ue[3]=M*a+oe-ce;let de=0,fe=0,pe=0,me=[a,a,-o,-o],he=[-s,s,-s,s],ge=c2?W(l?1.02:.92,.56,ee):W(.64,.5,this.deep)-.13*this.dig;{let t=Math.max(0,Math.abs(this.wheel[2]+this.wheel[3])/2*r3-Math.abs(_)-2);this.dig=U(this.dig+(t*this.deep*.045-(.05+y*.09)*(1-.6*this.deep*(t>1)))*e)}let _e=1-(l?.15:.03)*G(.04,.24,Math.abs(this.steer))*G(4,13,y);for(let t=0;t<4;t++){let n=Math.max(0,ue[t])*(1-le),i=t<2?this.steer:0,a=Math.cos(i),o=Math.sin(i),s=_-this.w*he[t],c=v+this.w*me[t],u=s*a+c*o,p=-s*o+c*a,m=Math.max(2.2,Math.abs(u)),h=this.wheel[t],g=(h*r3-u)/m/.11,b=-Math.atan2(p,Math.max(1.6,Math.abs(u)))/(t<2?.175:.16),x=Math.hypot(g,b)+1e-6,S=ge*d*_e*(l?1:t<2?1.2:T3*f)*n*n6(x),C=S*g/x,w=S*b/x*(y<1?G(0,.6,Math.abs(p)+.15):1);this.slip[t]=Math.hypot(h*r3-u,p);let T=l?t>1?ae:ie:t>1?re/2:0;this.assists.tc&&(l||t>1)&&Math.abs(T)>0&&g*Math.sign(T)>(l?1.5:u3)&&(T*=.25+.75*(l?G(3.6,1.5,Math.abs(g)):G(u3*2.2,u3,Math.abs(g)))),(t>1||l&&this.quattro)&&(T+=U((this.wheel[t>1?5-t:1-t]-h)*60,-400,400));let E=this.braking*(t<2?1500:820)*r/1290;this.assists.abs&&g<-1.4&&y>3&&(E*=.15),t>1&&(E+=this.hand*2300);let D=h+(T-C*r3)/(a3+(t>1&&A&&!l?o3*O*O*.1:0))*e,ee=E/a3*e;D=Math.abs(D)<=ee?0:D-Math.sign(D)*ee,this.wheel[t]=U(D,-90,260);let k=C*a-w*o,te=C*o+w*a;de+=k,fe+=te,pe+=me[t]*te-he[t]*k}if(l&&this.assists.tc&&y>3&&_>0){let t=(c2?8.6:4.4)/Math.max(5,y),n=U(_*Math.tan(this.steer)/(a+o),-t,t)-this.w,r=Math.atan2(v,_),i=Math.abs(r)>.07?r*1.6:0;(Math.abs(n)>.06||i)&&(pe+=U((n+i)*16e3,-9500,9500)),this.esc=s4(this.esc,1-.85*G(.08,.26,Math.max(Math.abs(r),Math.abs(n)*.4)),10,e)}else l&&(this.esc=s4(this.esc,1,6,e));if(!l){let t=1;if(this.assists.tc&&y>3&&_>0&&this.hand<.1){let e=(c2?9.4:5.6)/Math.max(5,y),n=U(_*Math.tan(this.steer)/(a+o),-e,e)-this.w,r=Math.atan2(v,_),i=Math.abs(r),s=G(3,7,y),c=G(.05,.14,i)*G(.1,.5,this.throttle),l=Math.max(0,i-t6.LUZ),u=Math.max(0,w*Math.sign(r))*G(.04,.3,i),d=Math.max(0,-w*Math.sign(r))*c*G(t6.LUZ+.1,t6.LUZ-.2,i),f=Math.sign(r)*(l*t6.ZAP+u*t6.KTR-d*t6.GLB),p=-this.w*(r*this.w<0?1:.4)*(t6.TLU*c+1.2*G(t6.LUZ-.25,t6.LUZ+.1,i));pe+=U((n*G(.05,.16,Math.abs(n))*(1-t6.WOL*c)+f+p)*9e3,-14e3,d3)*s*m,t=1-.6*s*G(t6.LUZ,t6.LUZ+.4,i)}this.esc=s4(this.esc,t,t<this.esc?8:4,e)}let ve=this.deep*(750+135*y+1500*this.dig),ye=170+.42*y*y+ee*(420+55*y);if(y>.05){let t=Math.min((ye+ve)/y,r/e*.5);de-=_*t,fe-=v*t*1.3,pe-=this.w*this.deep*2600}let be=this.road.at(this.loc.s+1.2),xe=this.road.at(Math.max(0,this.loc.s-1.2)),Se=(be.y-xe.y)/2.4,Ce=Math.cos(be.h-this.yaw);de-=r*i3*Se*Ce;let we=this.road.profile(this.loc.s,this.loc.d+.5)-this.road.profile(this.loc.s,this.loc.d-.5),Te=-r*i3*U(we,-.35,.35)*.8,Ee=this.yaw-be.h;de+=Te*-Math.sin(-Ee),fe+=Te*Math.cos(Ee);let et=de/r,tt=fe/r;if(this.ax=s4(this.ax,et,12,e),this.ay=s4(this.ay,tt,12,e),this.vx+=(et*h+tt*g)*e,this.vz+=(-et*g+tt*h)*e,this.w+=pe/i*e,this.w*=1-.12*e,this.hold=y<.55&&(this.throttle<.04||this.braking>.15&&this.auto)&&Math.abs(Se)<.5,this.hold){let t=y<.12?0:Math.exp(-14*e);this.vx*=t,this.vz*=t,this.w*=t,t||this.wheel.fill(0)}this.x+=this.vx*e,this.z+=this.vz*e,this.yaw+=this.w*e,this.dist+=y*e;let nt=[0,0,0,0];for(let e=0;e<4;e++){let t=this.x+h*me[e]+g*he[e],n=this.z-g*me[e]+h*he[e],r=this.road.locate(t,n,this.loc.s,5);nt[e]=this.road.height(r)-(c2?0:.2+.1*this.dig)*G(d4+.3,d4+2.2,Math.abs(r.d))}let rt=(nt[0]+nt[1]+nt[2]+nt[3])/4,it=(nt[0]+nt[1]-nt[2]-nt[3])/2/(a+o),at=(nt[0]+nt[2]-nt[1]-nt[3])/2/(2*s),ot=rt-this.y;this.fall=Math.max(0,-ot),this.vy+=(ot>-.16?U(ot*h3-this.vy*g3+(rt-this.gy0)/e*g3*.6,-9.81,60):-9.81)*e,this.y+=this.vy*e,this.y<rt-.14&&(this.y=rt-.14,this.vy=Math.max(this.vy,0)),this.gy0=rt,this.vp+=((it+this.ax*x3-this.pitch)*_3-this.vp*v3)*e,this.pitch+=this.vp*e,this.vr+=((at-this.ay*S3-this.roll)*y3-this.vr*b3)*e,this.roll+=this.vr*e;for(let e of n){if(e.down)continue;let t=e.x-this.x,n=e.z-this.z;if(!(t*t+n*n>16)){if(e.kind===`post`||e.kind===`sign`||e.kind===`bush`){let r=t*h-n*g,i=t*g+n*h;if(Math.abs(r)>2.2+e.r||Math.abs(i)>.88+e.r)continue;let a=this.vx-this.w*n,o=this.vz+this.w*t,s=Math.hypot(a,o);if(s<(e.kind===`post`?.15:1.8)){if(e.kind===`post`)continue}else{e.down=!0;let t=s*(e.kind===`post`?.008:.04),n=s||1;this.vx-=a/n*t,this.vz-=o/n*t,this.w+=U(i*r>0?-1:1,-1,1)*Math.abs(i)*t*.1,this.onHit?.({kind:e.kind,speed:s,o:e,vx:a,vz:o});continue}}for(let t of[1.35,0,-1.35]){let n=this.x+h*t,a=this.z-g*t,o=n-e.x,s=a-e.z,c=Math.hypot(o,s)||.001,l=.84+e.r-c;if(l<=0)continue;let u=o/c,d=s/c,f=n-this.x,p=a-this.z,m=(this.vx-this.w*p)*u+(this.vz+this.w*f)*d,_={tree:99,lamp:6.5,sign:2,bush:1.8,post:.8}[e.kind];if(-m>_){e.down=!0;let r={kind:e.kind,speed:-m,o:e,vx:this.vx,vz:this.vz},i={tree:0,lamp:.34,sign:.035,bush:.05,post:.008}[e.kind],o=-m*i;this.vx+=u*o,this.vz+=d*o,this.w+=((n-this.x)*d-(a-this.z)*u)*o*.22,e.kind===`lamp`&&(this.damage=Math.min(1,this.damage+.05+Math.max(0,-m-6)*.012),this.vp+=U(-m,0,12)*.04*t),this.onHit?.(r);break}if(this.x+=u*l,this.z+=d*l,m<0){let n=f*d-p*u,a=-1.18*m/(1/r+n*n/i);this.vx+=u*a/r,this.vz+=d*a/r,this.w+=n*a/i*.8,this.vp+=U(-m,0,12)*.06*t,this.damage=Math.min(1,this.damage+Math.max(0,-m-2)**1.6/160),m<-.8&&(this.bump=7),this.onHit?.({kind:`tree`,speed:-m,o:e,vx:this.vx,vz:this.vz})}}}}this.stuckT=this.throttle>.5&&y<.8?this.stuckT+e:0}gy0=0},i6=1.5,a6=.94,o6=-.75,s6=H?1e3:2600,c6=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,l6={od:.06,do:.752,z:.0115},u6=class{W;side;x=new Float32Array(s6);y=new Float32Array(s6);r=new Float32Array(s6);vx=new Float32Array(s6);vy=new Float32Array(s6);tr=new Float32Array(s6);st=new Float32Array(s6);n=0;drops=new fr(1536,960,{type:_,depthBuffer:!1,generateMipmaps:!1});cov=[0,1].map(()=>new fr(1536,960,{type:_,depthBuffer:!1}));cur=0;im;sc=new Ti;cam=new rh(o6,.75,a6,0,-1,1);q;qs=new Ti;upd;pend=[];rain=0;lastA=0;m=new R;snow=0;gruz=0;ms=0;heat=1;cells=new Int32Array(5760);constructor(e,t=!1){this.W=e,this.side=t;let n=H?.5:1,r=(t?768:1280)*n,i=(t?480:800)*n;for(let e of[this.drops,...this.cov])e.setSize(r,i);let a=new mf(2,2),o=new Ef({transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:204,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,vertexShader:`varying vec2 q;varying float vS;void main(){q=position.xy;vec4 p=instanceMatrix*vec4(position,1.);vS=instanceMatrix[2][2];gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec2 q;varying float vS;void main(){vec2 p=q;p+=.07*sin(p.yx*vec2(4.1,3.3)+vS*40.);float l=length(p);if(l>1.)discard;float z=sqrt(1.-l*l);gl_FragColor=vec4(p.x*.5+.5,p.y*.5+.5,z,smoothstep(1.,.86,l));}`});this.im=new el(a,o,s6),this.im.frustumCulled=!1,this.sc.add(this.im),this.upd=new Ef({depthTest:!1,depthWrite:!1,vertexShader:c6,uniforms:{tP:{value:null},uDt:{value:0},uA:{value:new I},uOn:{value:0},uP1:{value:e.p1},uP2:{value:e.p2},uS:{value:Array.from({length:12},()=>new ur)},uN:{value:0},uWind:{value:0},uFall:{value:0},uHeat:{value:1},uT:{value:0},uIni:{value:1},uEdge:{value:t||c2?0:1},uGr:{value:0}},fragmentShader:`varying vec2 vUv;uniform sampler2D tP;uniform float uDt,uOn,uWind,uFall,uT,uHeat,uIni,uEdge,uGr;uniform vec2 uA,uP1,uP2;uniform vec4 uS[12];uniform int uN;
      float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float ka(vec2 d,float r){return atan(d.y,d.x)-${l6.z.toFixed(4)}/r;}
      float sect(vec2 p,vec2 c){vec2 d=p-c;float r=length(d);if(r<${l6.od.toFixed(3)}||r>${l6.do.toFixed(3)})return 0.;float a=ka(d,r),w=.0035/r;return step(min(uA.x,uA.y)-w,a)*step(a,max(uA.x,uA.y)+w);}
      vec2 ro(vec2 p){return vec2(p.x*.8-p.y*.6,p.x*.6+p.y*.8);}
      // pole, ktore piora w ogole moga dosiegnac; poza nim (rogi, gora, srodek dolu) snieg zostaje dlugo
      float pole(vec2 p,vec2 c){vec2 d=p-c;float r=length(d),a=ka(d,r);return step(r,${l6.do.toFixed(3)})*step(${l6.od.toFixed(3)},r)*step(${e.a0.toFixed(3)}-.004/r,a)*step(a,${e.a1.toFixed(3)}+.004/r);}
      // grudka: nieregularna kopulka o promieniu R
      float dome(vec2 d,float R,float s){vec2 e=d/R,u=ro(e)*1.5+s*17.;e+=(vec2(n2(u),n2(u+31.7))-.5)*.85+(vec2(n2(u*2.9),n2(u*2.9+11.3))-.5)*.5;float l=dot(e,e);return l<1.?sqrt(1.-l):0.;}
      // walek zbitego sniegu przy uszczelce i slupkach
      float rim(vec2 p){float n=n2(ro(p)*17.)*.6+n2(ro(ro(p))*43.)*.4,hw=mix(.735,.6,p.y/.92);float e=smoothstep(.03+.05*n,-.005,p.y)+smoothstep(hw-.02-.07*n*(1.3-p.y),hw,abs(p.x))*.9+smoothstep(.785-.04*n,.83,p.y)*.7;return min(1.,e)*(.45+.7*n);}
      void main(){vec2 p=vec2(${o6.toFixed(2)}+vUv.x*${i6.toFixed(2)},vUv.y*${a6.toFixed(2)});vec4 c=texture2D(tP,vUv);
       if(uIni>.5)c=vec4(uEdge*rim(p),0.,0.,0.);
       // R wysokosc sniegu (0..1), A walek brei pchany przez pioro; snieg lekko osiada, wiec krawedzie sa miekkie
       vec2 px=vec2(${(1/r).toFixed(7)},${(1/i).toFixed(7)});float av=(texture2D(tP,vUv+vec2(px.x,0.)).r+texture2D(tP,vUv-vec2(px.x,0.)).r+texture2D(tP,vUv+vec2(0.,px.y)).r+texture2D(tP,vUv-vec2(0.,px.y)).r)*.25;if(uIni<.5)c.r=mix(c.r,av,min(.25,uDt*1.6));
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
       c.a=0.;if(uOn>.5&&uEdge>.5){float s=sign(uA.y-uA.x);for(int i=0;i<2;i++){vec2 d=p-(i==0?uP1:uP2);float r=length(d);if(r>${l6.od.toFixed(3)}&&r<${l6.do.toFixed(3)}){float f=(ka(d,r)-uA.y)*s*r,nn=n2(vec2(r*42.,uA.y*2.+float(i)*5.)),w=.003+.007*nn;if(f>.0035&&f<.026)c.b=1.2;else if(f>-.012&&f<=.0035&&c.b>.5)c.b=1.1;f-=.016;if(abs(f)<w)c.a=max(c.a,smoothstep(.4,.85,nn)*(.3+.4*n2(vec2(r*160.,uA.y*3.)))*sqrt(max(0.,1.-f*f/(w*w))));}
         float a=ka(d,r),u=max(exp(-pow((r-${(l6.do+.005).toFixed(3)})*(170.-105.*uGr),2.))*step(0.,a)*step(a,${e.a1.toFixed(3)}),exp(-pow(((a-${e.a1.toFixed(3)})*r-.007)*(170.-105.*uGr),2.))*step(${l6.od.toFixed(3)},r)*step(r,${l6.do.toFixed(3)}));float q=u*smoothstep(.5,.85,n2(ro(p)*21.)*.65+n2(ro(p)*64.)*.35+uGr*.3)*(.75+.3*uGr);if(c.r<q&&abs(a-uA.y)<.12&&pole(p,i==0?uP2:uP1)<.5)c.r=min(q,c.r+uDt*.9);}}
       gl_FragColor=c;}`}),this.q=new nc(a,this.upd),this.q.frustumCulled=!1,this.qs.add(this.q);for(let e=0;e<(c2?0:(t?420:1300)*(H?.4:1));e++)this.add(o6+Math.random()*i6,Math.random()*a6,(this.side?6e-4:8e-4)+Math.random()**4*(this.side?.0017:.0042))}moc=1;add(e,t,n){if(this.n>=s6)return;let r=this.n++;this.x[r]=e,this.y[r]=t,this.r[r]=n,this.vx[r]=this.vy[r]=0,this.tr[r]=0,this.st[r]=.7+Math.random()*.7}del(e){let t=--this.n;for(let n of[this.x,this.y,this.r,this.vx,this.vy,this.tr,this.st])n[e]=n[t]}mel=[];splat(e,t,n,r){if(!c2&&(this.pend.length<12&&(this.pend.push([e,t,n,r]),this.mel.length<160&&this.mel.push([e,t,n,1.2+n*160+Math.random()*3])),this.n<2200))for(let r=Math.min(4,n/.009+Math.random()|0);r>0;r--)this.add(e+(Math.random()-.5)*n*3,t+(Math.random()-.5)*n*3,(this.side?6e-4:9e-4)+Math.random()*(this.side?.0012:.002))}step(e,t,n,r,i,a,o,s){let c=performance.now();for(this.rain+=(c2?0:e)*(this.side?9+n*1.6:60+n*9)*Math.min(3,this.moc);this.rain>1;)this.rain--,this.add(o6+Math.random()*i6,Math.random()*a6,(this.side?5e-4:7e-4)+Math.random()**5*(this.side?.0017:.0036));let{p1:l,p2:u}=this.W,d=Math.min(a,this.lastA),f=Math.max(a,this.lastA),p=Math.sign(a-this.lastA),m=this.cells;m.fill(-1);for(let t=this.mel.length-1;t>=0;t--){let n=this.mel[t],r=!1;if(o&&p)for(let e of[l,u]){let t=n[0]-e.x,i=n[1]-e.y,a=Math.hypot(t,i),o=Math.atan2(i,t)-l6.z/a;a<l6.do&&a>l6.od&&o>=d-.02&&o<=f+.02&&(r=!0)}!r&&(n[3]-=e*(.5+this.heat*.5))<0&&(r=!0,this.add(n[0],n[1]-n[2]*.6,U(n[2]*.3,.0012,.0042))),r&&(this.mel[t]=this.mel[this.mel.length-1],this.mel.pop())}for(let t=this.n-1;t>=0;t--){let s=this.r[t],c=s*1e3,h=Math.min(36,n*n*.05)*(.75+.5*this.y[t]/a6),g=this.side?-6.2+h*.12:-4.2+h-i*.4,_=this.side?Math.min(24,n*n*.024)*(.7+.5*this.st[t])+i*.6:this.x[t]/.7*h*.5-r*.75,v=Math.hypot(_,g),y=this.st[t]*4.2/(c*c+.25)/(1+n*.035);if(v>y||Math.hypot(this.vx[t],this.vy[t])>.004){let n=26/(.35+c*.55),r=Math.sin(this.y[t]*190+this.st[t]*60)*.9;this.vx[t]+=((_+r*Math.min(1,Math.abs(this.vy[t])*14))*.5-this.vx[t]*n)*e,this.vy[t]+=(g*.5-this.vy[t]*n)*e,v<y*.55&&(this.vx[t]*=.9,this.vy[t]*=.9)}let b=Math.hypot(this.vx[t],this.vy[t]);this.x[t]+=this.vx[t]*e,this.y[t]+=this.vy[t]*e,this.tr[t]+=b*e,this.tr[t]>.007+this.st[t]*.009&&s>.0014&&(this.tr[t]=0,this.add(this.x[t]-this.vx[t]/b*s,this.y[t]-this.vy[t]/b*s,s*(.22+Math.random()*.2)),this.r[t]=s*=.982),this.r[t]=s-=e*16e-6*(1+n*.06),this.side&&(this.x[t]>.75?this.x[t]-=i6:this.x[t]<-.75&&(this.x[t]+=i6));let x=s<45e-5||this.x[t]<-.75||this.x[t]>.75||this.y[t]<-.02||this.y[t]>.95;if(o&&p&&!x)for(let e of[l,u]){let n=this.x[t]-e.x,r=this.y[t]-e.y,i=Math.hypot(n,r);if(i<l6.od||i>l6.do)continue;let o=Math.atan2(r,n)-l6.z/i;if(o>=d-.004/i&&o<=f+.004/i){if(x=!0,Math.random()<.05&&i>l6.do*.9){let t=a+p*.02,n=l6.do+.008;this.add(e.x+Math.cos(t)*n,e.y+Math.sin(t)*n,.0018)}break}}if(x){this.del(t);continue}let S=U((this.x[t]-o6)/i6*96,0,95)|0,C=(U(this.y[t]/a6*60,0,59)|0)*96+S,w=m[C];if(w>=0&&w<this.n&&w!==t&&Math.hypot(this.x[t]-this.x[w],this.y[t]-this.y[w])<(s+this.r[w])*.95){let e=this.r[t]>this.r[w]?t:w,n=e===t?w:t;this.r[e]=Math.min(.0062,Math.cbrt(this.r[e]**3+this.r[n]**3)),this.r[n]=0}m[C]=t}for(let e=0;e<this.n;e++){let t=Math.hypot(this.vx[e],this.vy[e]),n=t>.003?Math.atan2(this.vy[e],this.vx[e]):1.57,r=1+Math.min(1.1,t*7)+(t<.003?.1:0),i=this.r[e];this.m.makeRotationZ(n),this.m.scale(new L(i*r,i/Math.sqrt(r),this.st[e])),this.m.setPosition(this.x[e],this.y[e],0),this.im.setMatrixAt(e,this.m)}this.im.count=this.n,this.im.instanceMatrix.needsUpdate=!0;let h=new z,g=t.getClearAlpha();t.getClearColor(h),t.setClearColor(8421376,0),t.setRenderTarget(this.drops),t.clear(),t.render(this.sc,this.cam),t.setClearColor(h,g);let _=this.upd.uniforms;_.tP.value=this.cov[this.cur].texture,_.uDt.value=e,_.uGr.value=this.gruz,o&&(this.gruz=Math.max(0,this.gruz-e*.3)),_.uA.value.set(this.lastA,a),_.uOn.value=o&&p?1:0,_.uWind.value=G(12,35,n),_.uHeat.value=this.heat,_.uFall.value=c2?0:(this.side?.05:.12+1.5*G(5,26,n))*this.moc*(this.moc>1?1.5-.5/this.moc:1),_.uT.value=s%600,_.uN.value=this.pend.length,this.pend.forEach((e,t)=>_.uS.value[t].set(e[0],e[1],e[2],e[3])),this.pend.length=0,this.cur^=1,t.setRenderTarget(this.cov[this.cur]),t.render(this.qs,this.cam),_.uIni.value=0,this.lastA=a,this.ms+=(performance.now()-c-this.ms)*.05}get coverage(){return this.cov[this.cur].texture}},d6=new L;function f6(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;d6.copy(t),d6[r]=0,d6.normalize();let l=.5*o/(o+s),u=1-d6.angleTo(e)/c;return Math.sign(d6[n])===1?u*l:s/(o+s)+l+l*(1-u)}var p6=class e extends ou{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new L,c=new L,l=new L(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new L,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=f6(m,c,`z`,`y`,i,n),f[a+1]=1-f6(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-f6(m,c,`z`,`y`,i,n),f[a+1]=1-f6(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-f6(m,c,`x`,`z`,i,e),f[a+1]=f6(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-f6(m,c,`x`,`z`,i,e),f[a+1]=1-f6(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-f6(m,c,`x`,`y`,i,e),f[a+1]=1-f6(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=f6(m,c,`x`,`y`,i,e),f[a+1]=1-f6(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},m6={bmw:{y0:.955,dy:.4,z0:-.95,dz:.83,w0:.735,w1:.6,k0:.156,k1:.104,bul:.02,mx:0,sy:0,sz:0,oko:[0,0]},e30:{y0:.925,dy:.43,z0:-.651,dz:.62,w0:.715,w1:.575,k0:.112,k1:.05,bul:0,mx:.055,sy:.051,sz:.326,oko:[-.02,-.02]}}[n2],h6=n2!==`bmw`;async function g6(){let e=await fetch(`models/${n2}_w.bin`);if(!e.ok)throw Error(`brak wnetrza `+n2);let t=await new Response(e.body.pipeThrough(new DecompressionStream(`deflate`))).arrayBuffer(),n=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n)));return r.d=t,r.at=Math.ceil((4+n)/4)*4,r}var _6=(e,t,n,r=2,i=.1)=>new p6(e,t,n,H?Math.min(r,2):r,i),v6=L,K=(e,t,n)=>new v6(e,t,n),y6=(e,t,n,r,i=3)=>_6(e,t,n,i,r),b6=(e,t,n,r=24)=>new lu(e,t,n,r),x6=(e,t,n=40,r=10)=>new vf(new yu(e),n,t,r),S6=class{m=new Map;sz=[];add(e,t,n,r){let i=e.index?e.toNonIndexed():e.clone();for(let e of Object.keys(i.attributes))[`position`,`normal`,`uv`].includes(e)||i.deleteAttribute(e);let a=Array.isArray(n)?K(n[0],n[1],n[2]):n||K(0,0,0);return i.applyMatrix4(new R().compose(a,new yn().setFromEuler(new wr(...r||[0,0,0])),K(1,1,1))),this.m.has(t)?this.m.get(t).push(i):this.m.set(t,[i]),this}szew(e,t=.0062){let n=new yu(e),r=Math.max(2,Math.round(n.getLength()/t)),i=K(0,1,0),a=new yn;for(let e=0;e<r;e++){let t=(e+.5)/r;a.setFromUnitVectors(i,n.getTangentAt(t)),this.sz.push(new R().compose(n.getPointAt(t),a,K(1,1,1)))}return this}pusty(){this.m.clear(),this.sz.length=0}gotowe(e,t){for(let[t,n]of this.m){let r=new nc(i4(n),t);r.castShadow=r.receiveShadow=!0,e.add(r)}if(this.sz.length){let n=new el(new su(75e-5,.0036,H?1:2,H?3:5),t,this.sz.length);this.sz.forEach((e,t)=>n.setMatrixAt(t,e)),n.frustumCulled=!1,n.receiveShadow=!0,e.add(n)}return e}},C6=(e,t,n,r=6e-4)=>{let i=t.clone(),a=n.clone().normalize();for(let t=0;t<80;t++){let t=e(i.x,i.y,i.z);if(t<3e-4)break;i.addScaledVector(a,Math.max(3e-4,t*.7))}return i.addScaledVector(a,-r)},w6=(e,t)=>Math.sqrt(Math.abs(Math.sin(e/t*Math.PI))),T6=(e,t)=>Math.exp(-((e/t)**2));function E6(e,t,n,r,i){let a=new S6,o=.405,s=.012,c=(e,t,n=.0026)=>a.add(b6(n,n,.0135,14).rotateX(Math.PI/2),i,[e,t,s]);a.add(b6(.0155,.019,.012,32),n,[0,.003,0]).add(b6(.0125,.0145,.016,32),n,[0,.016,0]).add(b6(.0085,.0085,.008,6),i,[0,.027,0]).add(b6(.0042,.0042,.006,14),i,[0,.032,0]);{let e=new od;e.moveTo(-.013,-.0115),e.lineTo(.06,-.0098),e.lineTo(.06,.0098),e.lineTo(-.013,.0115),e.quadraticCurveTo(-.0175,0,-.013,-.0115),a.add(new df(e,{depth:.007,bevelEnabled:!0,bevelSize:.0012,bevelThickness:.0012,bevelSegments:2}).rotateX(-Math.PI/2),n,[0,.0165,0])}a.add(b6(.0042,.0042,.024,18).rotateX(Math.PI/2),i,[.062,.021,0]);{let e=new od;e.moveTo(.052,-.0085),e.lineTo(.15,-.0076),e.lineTo(.2,-.0048),e.lineTo(o,-.004),e.lineTo(o,.004),e.lineTo(.2,.0048),e.lineTo(.15,.0076),e.lineTo(.052,.0085),a.add(new df(e,{depth:.0045,bevelEnabled:!0,bevelSize:.0011,bevelThickness:.0011,bevelSegments:2}).rotateX(-Math.PI/2).rotateZ(.018),n,[0,.0185,-.002]);for(let e of[-.0078,.0074])a.add(new ou(.09,.007,.0014),n,[.103,.0185,e])}a.add(x6(Array.from({length:133},(e,t)=>{let n=t/132*11*6.2832;return K(.07+t/132*.066,.0155+Math.cos(n)*.0036,Math.sin(n)*.0036)}),85e-5,264,5),i).add(x6([K(.136,.0155,0),K(.15,.0165,0),K(.158,.021,0)],.001,8,5),i),a.add(y6(.05,.015,.0195,.003),n,[o,.0245,s*.6]).add(y6(.03,.0055,.014,.002),n,[o,.0342,s*.6]).add(y6(.012,.003,.009,.001),i,[.40900000000000003,.0375,s*.6]),c(o,.0245,.0036),a.add(t(.215,.0105,.0215,.0048,.0075),n,[o,0,s]);for(let e of[-1,1]){let i=o+e*.215;a.add(t(.115,.0065,.0125,.0032,.0062),n,[i,0,s]).add(y6(.014,.0088,.011,.002),n,[i,.0135,s]),c(i,.0142);for(let e of[-.113,.113])a.add(y6(.0105,.0072,.0105,.0015),n,[i+e,.007,s]),c(i+e,.0085,.0018);a.add(y6(.013,.0105,.0115,.0028),r,[o+e*.69/2,.006,s])}for(let e of[-.0031,.0031])a.add(new ou(.69,.0011,.0017),i,[o,.0066,s+e]);return a.add(y6(.69,.0036,.0062,9e-4,1),r,[o,.0052,s]).add(new ou(.69,.0016,.0026),r,[o,.0031,s]).add(y6(.69,.0014,.0052,5e-4,1),r,[o,.0021,s]).add(new ou(.69,.0026,.0011),r,[o,7e-4,s]),e||a.add(y6(.4,.0016,.015,6e-4,1),n,[o,.0195,.0215],[.62,0,0]),a.gotowe(new _i,i)}var eb=new L(-.37+m6.mx,1.19+m6.oko[0],.52+m6.oko[1]),tb=`#ff6a26`,q=L,nb=.917,rb=(e,t,n=0)=>{let r=t/nb,i=e/ib(t),a=m6;return new q(i*W(a.w0,a.w1,r),a.y0+a.dy*r+a.bul*Math.sin(r*3.14)+n*.9,a.z0+a.dz*r+(h6?W(a.k0,a.k1,r)*i*i:.15*(e/.72)**2)-n*.43)},ib=e=>W(.735,.6,e/nb),ab=e=>{let t=m6,n=U((e.y-t.y0)/t.dy),r=e.x/W(t.w0,t.w1,n);return e.z-(t.z0+t.dz*n+W(t.k0,t.k1,n)*r*r)},ob=(e,t)=>{let n=(t-m6.y0)/m6.dy;return[e/W(m6.w0,m6.w1,U(n))*ib(U(n)*nb),n*nb]},sb=.3,cb=h6?{p1:new I(-.44,-.03),p2:new I(.01,-.055),len:.72,a0:.035,a1:1.6}:{p1:new I(-.5,-.03),p2:new I(-.01,-.055),len:.75,a0:.035,a1:1.76},lb=(e,t,n)=>{let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new nu(r);return i.colorSpace=gt,i.anisotropy=8,i},ub=class{g=new _i;wheel=new _i;hands=[];needles=[];wip=[];tree=new _i;ta=0;tv=0;tb=0;tw=0;ts=0;tr=.35;mirrors=[];ready;lights=[];bounce=new nh(0xffffff,0,3,1.5);dash=new nh(0xff5a20,.02,.5,2);glow=new nh(0xff6a2a,.02,.9,1.6);lamp=new eh(0xffd9a8,0,2.6,1.25,.7,1.5);back=[];dimK=1;glassM;sideM;rearM;wipeT=0;wipeOn=!0;lcd;ods;odKey=``;rot=0;rv=0;auto=0;radioText=``;lcdKey=``;wipeA=cb.a0;wiping=!1;tell={};snow={value:1};shiftA=0;lever=new _i;hot=[];btns=[];knobs={};stalk={};st={seat:0,defog:!1,lamp:!1,temp:21,fan:2,dir:1,ac:!1,max:!1,rec:!1,page:0,dsc:!0,on:!0,track:0,msg:``,msgT:0,warm:0,vmax:0,secs:0,metres:0,vol:6,dim:0};road;tapped(e){for(let t of this.btns)t.act===e&&(t.t=.16)}say(e){this.st.msg=e,this.st.msgT=2.2}constructor(){let[e,t]=(()=>{let e=new Float32Array(262144),t=(e,t,n)=>{let r=Math.sin((e+46)%46*127.1+(t+46)%46*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};for(let n=0;n<512;n++)for(let r=0;r<512;r++){let i=r/512*46+.35*Math.sin(n/512*6.2832*5)+.22*Math.sin(r/512*6.2832*9+1),a=n/512*46+.35*Math.sin(r/512*6.2832*4+2),o=Math.floor(i),s=Math.floor(a),c=9,l=9,u=0;for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++){let r=o+n+t(o+n,s+e,1)-i,d=s+e+t(o+n,s+e,2)-a,f=r*r+d*d;f<c?(l=c,c=f,u=t(o+n,s+e,3)):f<l&&(l=f)}let d=Math.min(1,(Math.sqrt(l)-Math.sqrt(c))*2.6);e[n*512+r]=Math.sqrt(d)*(.8+.2*u)}let n=new Uint8Array(1048576),r=new Uint8Array(1048576);for(let t=0;t<512;t++)for(let i=0;i<512;i++){let a=t*512+i,o=e[t*512+(i+1)%512]-e[t*512+(i+512-1)%512],s=e[(t+1)%512*512+i]-e[(t+512-1)%512*512+i],c=Math.hypot(o*1.5,s*1.5,1);n[a*4]=127.5-o*1.5/c*127,n[a*4+1]=127.5-s*1.5/c*127,n[a*4+2]=127.5+127/c,n[a*4+3]=255,r[a*4]=r[a*4+1]=r[a*4+2]=235-e[a]*150,r[a*4+3]=255}return[n,r].map(e=>{let t=new hc(e,512,512);return t.generateMipmaps=!0,t.minFilter=l,t.magFilter=s,t.needsUpdate=!0,t})})();for(let n of[e,t])n.wrapS=n.wrapT=fu,n.anisotropy=8;let n=`float hh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}`,r=(n,r,i,a,o={})=>{let s=new tp({color:n,roughness:r,shadowSide:2,...o});return s.onBeforeCompile=n=>{n.uniforms.tG={value:e},n.uniforms.tR={value:t},n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vO,vON;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vO=position;vON=normal;`),n.fragmentShader=n.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
{vec3 b2=pow(abs(normalize(vON)),vec3(4.));b2/=b2.x+b2.y+b2.z;vec3 q3=vO*${i.toFixed(1)};float gr=texture2D(tR,q3.zy).g*b2.x+texture2D(tR,q3.xz).g*b2.y+texture2D(tR,q3.xy).g*b2.z,g4=texture2D(tR,q3.zy*.17+.3).g*b2.x+texture2D(tR,q3.xz*.17+.3).g*b2.y+texture2D(tR,q3.xy*.17+.3).g*b2.z;diffuseColor.rgb*=mix(1.,clamp(1.9-1.5*(gr*.6+g4*.4),.55,1.45),${Math.min(1,a*1.1).toFixed(2)});}`).replace(`#include <common>`,`#include <common>
varying vec3 vO,vON;uniform sampler2D tG,tR;uniform mat3 normalMatrix;`).replace(`#include <normal_fragment_maps>`,`vec3 bw=pow(abs(normalize(vON)),vec3(4.));bw/=bw.x+bw.y+bw.z;vec3 q=vO*${i.toFixed(1)};vec2 gx=texture2D(tG,q.zy).xy*2.-1.,gy=texture2D(tG,q.xz).xy*2.-1.,gz=texture2D(tG,q.xy).xy*2.-1.;vec3 gn=vec3(0.,gx.y,gx.x)*bw.x+vec3(gy.x,0.,gy.y)*bw.y+vec3(gz.x,gz.y,0.)*bw.z;vec3 q2=q*.41+.37;vec2 hx=texture2D(tG,q2.zy).xy*2.-1.,hy=texture2D(tG,q2.xz).xy*2.-1.,hz=texture2D(tG,q2.xy).xy*2.-1.;gn=gn+.35*(vec3(0.,hx.y,hx.x)*bw.x+vec3(hy.x,0.,hy.y)*bw.y+vec3(hz.x,hz.y,0.)*bw.z);normal=normalize(normal+normalMatrix*gn*${a.toFixed(2)});`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor*(.75+.5*texture2D(tR,vO.xz*${i.toFixed(1)}+vO.y).g),.05,1.);`)},s.customProgramCacheKey=()=>`skin`+i+`_`+a,s},i=r(s2.deska,.52,9,.8),a=r(1512981,.56,18,.4),o=r(1316120,.42,30,.1),c=r(s2.skora,.46,9,.8),u=r(1184276,.95,5,.6),d=r(855310,1,5,.9),f=r(s2.pasy,.9,20,.8),p=new tp({color:394759,roughness:.7,shadowSide:2}),m=new tp({color:328966,roughness:.16}),h=new tp({color:0xb8bcc2,roughness:.22,metalness:.8}),g=r(1644567,.5,30,.2),_=new np({color:a2[n2].lakier,roughness:.34,metalness:.55,clearcoat:1,clearcoatRoughness:.06,shadowSide:2});_.onBeforeCompile=e=>{e.uniforms.uSnow=this.snow,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vO,vON;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vO=position;vON=normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vO,vON;uniform float uSnow;`+n).replace(`#include <color_fragment>`,`#include <color_fragment>
float sn=n3(vO*vec3(9.,9.,6.))*.55+n3(vO*34.)*.3+n3(vO*140.)*.22;float sk=smoothstep(.0,.16,sn*.9+uSnow*1.05-1.12+.25*smoothstep(.6,1.,vON.y))*smoothstep(.35,.75,vON.y);float fine=step(.72,n3(vO*420.))*smoothstep(.2,.8,vON.y)*.5*min(1.,uSnow*3.+.25);sk=max(sk,fine)*step(.001,uSnow);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.83,.9),sk);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.95,sk);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor*=1.-sk;`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
material.clearcoat*=1.-sk;`)};let v=new tp({color:0xd9e2ee,roughness:.95});v.onBeforeCompile=e=>{e.uniforms.uSnow=this.snow,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vO;varying float vH;uniform float uSnow;`+n).replace(`#include <begin_vertex>`,`vO=position;float bn=n3(position*vec3(7.,7.,5.))*.6+n3(position*26.)*.4;vH=(bn*.9+uSnow*1.05-1.12)*smoothstep(.55,.95,normal.y);vec3 transformed=position+normal*clamp(vH,0.,1.)*.018;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vO;varying float vH;`+n).replace(`#include <color_fragment>`,`#include <color_fragment>
if(vH+(n3(vO*90.)-.5)*.12<.03)discard;diffuseColor.rgb*=.86+.2*n3(vO*300.);`).replace(`#include <normal_fragment_maps>`,`normal=normalize(normal+(vec3(n3(vO*110.),n3(vO*110.+9.),n3(vO*110.+21.))-.5)*.5);`)};let y=(e,t,n=this.g,r=!0)=>{let i=new nc(e,t);return i.castShadow=i.receiveShadow=r,n.add(i),i},b=(e,t,n,r=1,i=this.g)=>{let a=new yu(e),o=new vf(a,40,t,16);if(r!==1){let e=o.attributes.position;for(let t=0;t<e.count;t++){let n=a.getPoint(Math.floor(t/17)/40);e.setX(t,n.x+(e.getX(t)-n.x)*r)}o.computeVertexNormals()}return y(o,n,i)},x=-.37,S=d2(0,.922,-.665,.92,.04,.305,.034),C=d2(0,.77,-.47,.9,.115,.1,.03),w=d2(-.4,.62,-.45,.36,.13,.1,.05),T=d2(.44,.66,-.43,.32,.12,.11,.04),E=d2(-.7,.862,-.36,.135,.1,.12,.026,.55),D=d2(x,.862,-.44,.235,.075,.17,.03),ee=d2(x,.925,-.27,.213,.075,.13,.03),O=d2(.035,.728,-.375,.13,.222,.115,.03,-.28),k=d2(.03,.4,.06,.115,.12,.5,.05),A=d2(.03,.5,.42,.085,.07,.2,.04),te=d2(.004,.9,-.266,.108,.026,.05,.007,-.28),ne=te,j=d2(-.6625,.858,-.272,.06,.044,.05,.006,.55),re=d2(.655,.846,-.36,.066,.024,.05,.006),ie=d2(.004,.735,-.265,.097,.034,.02,.004,-.28),ae=d2(.004,.805,-.265,.097,.028,.018,.004,-.28),M=d2(.004,.645,-.265,.097,.048,.02,.004,-.28),oe=(e,t,n)=>{let r=.02*(e/.78)**2,i=.007*G(.17,.27,e)+.003*Math.exp(-(((e-.2)/.03)**2)),a=l2(S(e,t+r-i,n),C(e,t+r,n),.012);a=l2(a,w(e,t,n),.05),a=l2(a,T(e,t,n),.035),a=l2(a,D(e,t,n),.02),a=l2(a,E(e,t,n),.008),a=l2(a,O(e,t,n),.055),a=l2(a,k(e,t,n),.08),a=l2(a,A(e,t,n),.03),a=u2(a,-ee(e,t,n),.015);for(let r of[te,ne,j,re,ie,ae,M])Math.abs(a)<.1&&(a=u2(a,-r(e,t,n),.004));return a=Math.max(a,.0022-Math.max(Math.abs(t-.765),Math.abs(e-.44)-.27,-.36-n))};y(g2(oe,[-.82,.26,-.98],[.82,1.06,.64],.0078),i);{let e=(e,t)=>{let n=Math.abs(e-x);return u2(u2(t-1.004+.45*n*n,(n-.15)*.667+(t-.992)*.745,.055),n-.236,.05)};y(g2((t,n,r)=>{let i=e(t,n),a=-.226-.42*Math.max(0,1.004-n)-.25*(t-x)**2;return u2(u2(u2(i,r-a,.013),Math.max(-.64-r,.84-n),.01),-Math.max(i+.0185+.035*Math.max(0,a-.02-r),-.4-r),.006)},[-.66,.83,-.65],[-.08,1.03,-.2],.0042),i)}let se=new ds({color:197379}),ce=(e,t,n=1.05)=>{let r=n;for(let n=0;n<60;n++){let n=oe(e,r,t);if(n<4e-4)break;r-=Math.max(4e-4,n*.8)}return new q(e,r+8e-4,t)},le=(e,t,n=-.2)=>{let r=n;for(let n=0;n<70;n++){let n=oe(e,t,r);if(n<4e-4)break;r-=Math.max(4e-4,n*.8)}return new q(e,t,r+8e-4)};{let e=[];for(let[t,n]of[[.24,-.47],[.44,-.45],[.64,-.45],[.66,-.52],[.64,-.6],[.44,-.6],[.24,-.6],[.22,-.52],[.24,-.47]])e.push(ce(t,n));b(e,.0011,p)}y(_6(.075,.014,.012,4,.005),o).position.copy(le(.44,.735)).add(new q(0,0,.002));let ue=r(3485738,.46,70,.1),de=r(1315343,.6,70,.1),fe=(e,t,n,r,i,a=-.3,o=6,s=0,c=.2,l=.0042,u=.024,d=.42)=>{let f=new _i;f.position.set(e+Math.cos(i)*s,t,a-Math.sin(i)*s),f.rotation.y=i;for(let e=0;e<o;e++){let t=y(_6(n*2,l,u,3,Math.min(.0016,l*.4)),ue,f);t.position.set(0,W(-r,r,(e+.5)/o),0),t.rotation.x=d}y(new mf(n*2.06,r*2.06),new ds({color:65793}),f,!1).position.z=-.034;let m=Math.max(4,Math.round(n/.008));for(let e=0;e<m;e++){let t=y(new ou(.0013,r*2,.014),de,f);t.position.set(W(-n,n,(e+.5)/m),0,-.021),t.rotation.y=-.25}for(let e of[-1,1])y(new ou(.0014,r*2,.03),de,f).position.set(e*n,0,-.012);{let e=u/2+.004,t=new _i;t.position.set(n*c,0,e),f.add(t),y(_6(.019,.0085,.011,4,.0028),ue,t);for(let e=-2;e<=2;e++)y(new ou(9e-4,.0068,.0012),p,t).position.set(e*.0029,0,.0055)}return this.g.add(f),f};fe(.004,.9,.056,.0225,-.28,-.2735,8,-.044,.3,.0019,.0125,-.2),fe(.004,.9,.034,.0225,-.28,-.2735,8,.052,-.2,.0019,.0125,-.2);{let e=new _i;e.position.set(.004+Math.cos(.28)*.0965,.9,-.2755+Math.sin(.28)*.0965),e.rotation.y=-.28,this.g.add(e),y(new lu(.0165,.0165,.007,32).rotateZ(Math.PI/2),p,e);for(let t=0;t<26;t++){let n=t/26*6.283,r=y(new ou(.0075,.0016,.0016),ue,e);r.position.set(0,Math.cos(n)*.0168,Math.sin(n)*.0168),r.rotation.x=-n}}fe(-.6575,.858,.057,.041,.55,-.2535,7,0,.22,.0034,.021,-.12),fe(.655,.846,.063,.0215,0,-.37,7,0,-.22,.0019,.0125,-.2);for(let[e,t,n,r,i]of[[.004,.9,.109,.0275,-.28],[.655,.846,.067,.026,0]]){let a=new od,o=(e,t,n,r)=>{e.moveTo(-t+r,-n),e.lineTo(t-r,-n),e.quadraticCurveTo(t,-n,t,-n+r),e.lineTo(t,n-r),e.quadraticCurveTo(t,n,t-r,n),e.lineTo(-t+r,n),e.quadraticCurveTo(-t,n,-t,n-r),e.lineTo(-t,-n+r),e.quadraticCurveTo(-t,-n,-t+r,-n)};o(a,n+.003,r+.003,.008);let s=new ad;o(s,n-.003,r-.003,.0056),a.holes.push(s);let c=y(new df(a,{depth:.004,bevelEnabled:!0,bevelSize:.001,bevelThickness:.001,bevelSegments:2}),ue);c.position.set(e,t,i?-.2655:-.3665),c.rotation.y=i}u.shadowSide=2;let pe=new ds({color:65793});for(let[e,t,n,r]of[[-.655,-.45,.16,.115],[-.44,-.72,.1,.22],[0,-.735,0,.22],[.42,-.72,-.08,.22],[.66,-.5,-.22,.1]]){let i=ce(e,t),a=ce(e,t+.03),o=new _i;o.position.copy(i),o.rotation.set(Math.atan2(i.y-a.y,.03),n,0,`YXZ`),this.g.add(o),y(_6(r,.003,.034,3,.0014),ue,o);{let e=Math.round(r/.0085),t=new el(new ou(.0044,.0012,.026),pe,e),n=new R().makeRotationY(.3);for(let i=0;i<e;i++)n.setPosition(W(-r*.46,r*.46,i/(e-1)),.0013,0),t.setMatrixAt(i,n);o.add(t)}}let me=new _i;me.position.set(x,.917,-.348),me.rotation.x=-.2,this.g.add(me),me.scale.setScalar(1.08);let he=new ds({map:lb(2048,640,e=>this.drawGauges(e))});he.color.setScalar(.95),this.back.push({m:he,c:he.color.clone()});let ge=()=>{let e=new od;e.moveTo(-.187,-.0585),e.lineTo(.187,-.0585),e.lineTo(.187,-.006),e.lineTo(.115,.0585),e.lineTo(-.115,.0585),e.lineTo(-.187,-.006),e.closePath();let t=new hf(e),n=t.attributes.position,r=t.attributes.uv;for(let e=0;e<n.count;e++)r.setXY(e,n.getX(e)/.374+.5,n.getY(e)/.117+.5);return t};y(ge(),he,me,!1);let _e=new ds({color:new z(2.6,.95,.5)});this.back.push({m:_e,c:_e.color.clone()});let ve=e=>(e/2048-.5)*.374,ye=e=>(.5-e/640)*.117;for(let[e,t,n,r]of[[725,318,.042,260],[1325,318,.042,260],[318,428,.0155,110],[1732,428,.0155,110]]){let r=new _i;r.position.set(ve(e),ye(t),.005);let i=new So;i.setAttribute(`position`,new B([-n*.22,-n*.035,0,n*1.02,-n*.009,0,n*1.02,n*.009,0,-n*.22,n*.035,0],3)),i.setIndex([0,1,2,0,2,3]),r.add(new nc(i,_e)),r.add(new nc(new lu(n*.16,n*.19,.005,32).rotateX(Math.PI/2),p)),me.add(r),this.needles.push(r)}{let e=document.createElement(`canvas`);e.width=512,e.height=384,this.ods={c:e,t:new nu(e)},this.ods.t.colorSpace=gt;let t=new ds({map:this.ods.t});this.back.push({m:t,c:t.color.clone()}),y(new mf(.028,.021),t,me,!1).position.set(ve(725),ye(322),.003)}let be=(e,t,n,r,i,a=.0085)=>{let o=new ds({map:lb(96,64,e=>{e.fillStyle=`#fff`,e.font=`bold ${t.length>2?34:50}px "Segoe UI Symbol",Arial`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,48,34)}),color:new z(n).multiplyScalar(1.8),transparent:!0,blending:2,depthWrite:!1}),s=y(new mf(a*1.5,a),o,me,!1);s.position.set(ve(r),ye(i),.003),this.tell[e]=s};be(`high`,`≣◗`,2388223,1025,560),be(`low`,`◗`,2084954,945,560),be(`l`,`⬅`,2084954,985,60),be(`r`,`➡`,2084954,1065,60),be(`hand`,`(!)`,0xff2010,1185,600),be(`dsc`,`DSC`,0xffa020,1105,560);{let e=y(ge(),new tp({color:0,roughness:.5,transparent:!0,opacity:.06,depthWrite:!1}),me,!1);e.position.z=.012}this.dash.position.set(x,.9,-.27),this.g.add(this.dash);let xe=new _i;xe.position.set(.0045,0,-.2625),xe.rotation.y=-.28,this.g.add(xe),xe.updateMatrixWorld(!0);let Se=new tp({color:987154,roughness:.48}),Ce=(e,t=tb,n=0)=>{let r=new ds({map:lb(192,128,r=>{if(r.fillStyle=t,r.textAlign=`center`,r.textBaseline=`middle`,e===`HAZ`){r.strokeStyle=t,r.lineJoin=`round`;for(let[e,t]of[[54,9],[25,8]]){r.lineWidth=t,r.beginPath();for(let t=0;t<3;t++){let n=t*2.0944-1.5708;r.lineTo(96+Math.cos(n)*e,74+Math.sin(n)*e)}r.closePath(),r.stroke()}}else if(e===`SEAT`){r.strokeStyle=t,r.lineWidth=9,r.lineCap=r.lineJoin=`round`,r.beginPath(),r.moveTo(62,26),r.lineTo(76,92),r.lineTo(126,92),r.stroke(),r.lineWidth=6;for(let e of[96,114,132])r.beginPath(),r.moveTo(e,74),r.bezierCurveTo(e-12,58,e+12,48,e,30),r.stroke()}else if(e===`REAR`){r.strokeStyle=t,r.lineWidth=7,r.lineCap=`round`,r.strokeRect(48,34,96,62);for(let e of[72,96,120])r.beginPath(),r.moveTo(e,110),r.bezierCurveTo(e-14,84,e+14,66,e,20),r.stroke()}else e===`LAMP`?(r.strokeStyle=t,r.lineWidth=7,r.beginPath(),r.arc(96,54,26,2.3,7.1),r.lineTo(108,96),r.lineTo(84,96),r.closePath(),r.stroke()):(r.font=`bold ${n||(e.length>3?46:e.length>1?62:84)}px "Segoe UI Symbol",Arial`,r.fillText(e,96,67))}),transparent:!0,blending:2,depthWrite:!1});return r.color.setScalar(.7),this.back.push({m:r,c:r.color.clone()}),r},we=(e,t,n,r,i,a,o,s=!1,c=tb,l=xe,u=.008,d=0)=>{let f=new _i;f.position.set(r,i,u),l.add(f),y(_6(a,o,.01,4,Math.min(a,o)*.14),Se,f);let p=Math.min(a/1.5,o*(s?.72:.9)),m;return y(new mf(p*1.5,p),Ce(n,c),f,!1).position.set(0,s?o*.1:0,.0054),s&&(m=new ds({color:1180931}),y(new mf(a*.34,.0016),m,f,!1).position.set(0,-o*.34,.0054)),this.btns.push({o:f,z:u,led:m,act:e,t:0}),f.updateWorldMatrix(!0,!1),this.hot.push({p:new q(0,0,.005).applyMatrix4(f.matrixWorld),r:d||Math.max(.009,Math.min(a,o)*.62),act:e,name:t}),f},Te=(e,t,n)=>y(_6(e,t,.006,4,.003),m,xe).position.set(0,n,5e-4);Te(.19,.052,.805),[[`seat`,`Podgrzewanie fotela`,`SEAT`],[`defog`,`Ogrzewanie tylnej szyby`,`REAR`],[`hazard`,`Światła awaryjne`,`HAZ`],[`dsc`,`Kontrola trakcji DSC`,`DSC`],[`lamp`,`Lampka w kabinie`,`LAMP`]].forEach(([e,t,n],r)=>we(e,t,n,(r-2)*.0368,.805,.0345,.043,!0,e===`hazard`?`#ff2a14`:tb)),Te(.19,.066,.7365);{let e=document.createElement(`canvas`);e.width=1024,e.height=384,this.lcd={c:e,t:new nu(e)},this.lcd.t.colorSpace=gt,this.lcd.t.anisotropy=8;let t=new ds({map:this.lcd.t});t.color.setScalar(.8),this.back.push({m:t,c:t.color.clone()}),y(new mf(.1,.0375),t,xe,!1).position.set(-.004,.7455,.0042),y(_6(.105,.0425,.003,3,.0015),o,xe).position.set(-.004,.7455,.0022)}[[`p1`,`1`],[`p2`,`2`],[`p3`,`3`]].forEach(([e,t],n)=>we(e,`Stacja `+t,t,-.04+n*.0185,.7125,.0165,.0105)),we(`voldn`,`Ciszej`,`−`,.0155,.7125,.0165,.0105),we(`volup`,`Głośniej`,`+`,.034,.7125,.0165,.0105),we(`prev`,`Poprzedni utwór`,`◀◀`,.0615,.7575,.0155,.0145),we(`next`,`Następny utwór`,`▶▶`,.0795,.7575,.0155,.0145),we(`menu`,`Zmień ekran: radio / podróż / nawigacja`,`MENU`,.0705,.7395,.0335,.0145),we(`radio`,`Radio: włącz / wyłącz`,`ON`,.0705,.7185,.0335,.0145,!1);let Ee=(e,t,n,r,i,a)=>{let o=new _i;o.position.set(r,i,.003),xe.add(o);let s=[[a*1.12,0],[a*1.12,.002],[a,.0035],[a*.97,.015],[a*.9,.0165],[0,.0168]].map(e=>new I(...e));y(new pf(s,48).rotateX(Math.PI/2),Se,o);let c=new el(new ou(8e-4,8e-4,.0105),p,40),l=new R;for(let e=0;e<40;e++){let t=e/40*6.283;l.makeRotationZ(t),l.setPosition(Math.cos(t)*a,Math.sin(t)*a,.0088),c.setMatrixAt(e,l)}return o.add(c),y(new ou(.0014,a*.5,6e-4),new ds({color:new z(1,.3,.06)}),o,!1).position.set(0,a*.6,.0171),this.knobs[e]=o,this.hot.push({p:new q(r,i,.015).applyMatrix4(xe.matrixWorld),r:a*1.15,act:t,name:n}),o};Ee(`vol`,`radio`,`Radio: włącz / wyłącz`,-.0775,.7365,.0125),Te(.19,.1,.645);{let e=new ds({map:lb(1024,420,e=>{e.textAlign=`center`,e.textBaseline=`middle`;for(let t of[175,512,849])for(let n=0;n<15;n++){let r=2.3+n/14*4.8;e.lineWidth=n%2==0?8:4,e.strokeStyle=t===175?n<7?`#3d7bff`:n>7?`#ff3c1e`:`#dddddd`:tb,e.beginPath(),e.moveTo(t+Math.cos(r)*118,170+Math.sin(r)*118),e.lineTo(t+Math.cos(r)*136,170+Math.sin(r)*136),e.stroke()}e.fillStyle=tb,e.font=`bold 30px Arial`,e.fillText(`TEMP`,175,322),e.fillText(`0`,412,278),e.fillText(`6`,612,278),e.font=`46px "Segoe UI Symbol"`,e.fillText(`❋`,512,318),e.fillText(`⇅`,849,318)}),transparent:!0,blending:2,depthWrite:!1});e.color.setScalar(.6),this.back.push({m:e,c:e.color.clone()}),y(new mf(.19,79.8/1024),e,xe,!1).position.set(0,.6535,.0042)}Ee(`temp`,`temp`,`Temperatura (kliknij: cieplej)`,-.062529296875,.6612,.018),Ee(`fan`,`fan`,`Nawiew (kliknij: mocniej)`,0,.6612,.018),Ee(`dir`,`dir`,`Kierunek nawiewu`,.062529296875,.6612,.018),we(`ac`,`Klimatyzacja`,`A/C`,-.045,.606,.038,.0155,!0),we(`max`,`Odmrażanie przedniej szyby`,`MAX`,0,.606,.038,.0155,!0),we(`rec`,`Obieg wewnętrzny`,`⟲`,.045,.606,.038,.0155,!0);{let e=le(-.66,.705),t=new _i;t.position.copy(e),t.rotation.x=-.12,this.g.add(t),y(_6(.085,.05,.008,4,.003),m,t);let n=new _i;n.position.z=.004,t.add(n),y(new lu(.0155,.018,.016,40).rotateX(Math.PI/2).translate(0,0,.008),Se,n),y(_6(.006,.029,.008,3,.002),Se,n).position.z=.018,y(new ou(.0014,.009,6e-4),new ds({color:new z(1,.3,.06)}),n,!1).position.set(0,.009,.0223),this.knobs.lights=n;for(let[e,n,r]of[[`0`,-.03,.012],[`◗`,.03,.012]])y(new mf(.018,.012),Ce(e),t,!1).position.set(n,r,.0045);{let n=new _i;n.position.set(.03,-.012,.003),t.add(n),y(new lu(.009,.009,.006,28).rotateZ(Math.PI/2),Se,n),t.updateWorldMatrix(!0,!1),this.hot.push({p:e.clone().add(new q(.03,-.012,.01)),r:.012,act:`dim`,name:`Podświetlenie deski`})}t.updateWorldMatrix(!0,!1),this.hot.push({p:e.clone().add(new q(0,0,.015)),r:.024,act:`lights`,name:`Światła: włącz / wyłącz`})}this.lever.position.set(.02,.515,-.02),this.g.add(this.lever);{let e=new ds({map:lb(256,256,e=>{e.strokeStyle=e.fillStyle=`#d8dadf`,e.lineWidth=9;for(let t of[70,128,186])e.beginPath(),e.moveTo(t,78),e.lineTo(t,178),e.stroke();e.beginPath(),e.moveTo(70,128),e.lineTo(186,128),e.stroke(),e.font=`bold 40px Arial`,e.textAlign=`center`,e.textBaseline=`middle`,[`1`,`3`,`5`].forEach((t,n)=>e.fillText(t,70+n*58,50)),[`2`,`4`,`R`].forEach((t,n)=>e.fillText(t,70+n*58,208))}),transparent:!0,color:0xb0b3ba});y(new cu(.0148,40).rotateX(-Math.PI/2+.02),e,this.lever,!1).position.set(0,.2481,-.002)}let et=(e,t,n,r,i=1)=>{let a=new So,o=[],s=[],c=[];for(let a=0;a<=i;a++)for(let l=0;l<=i;l++){let u=l/i,d=a/i,f=[0,1,2].map(i=>W(W(e[i],t[i],u),W(r[i],n[i],u),d));if(o.push(...f),s.push(f[2]+5,f[1]),l<i&&a<i){let e=a*(i+1)+l;c.push(e,e+1,e+i+1,e+1,e+i+2,e+i+1)}}return a.setAttribute(`position`,new B(o,3)),a.setAttribute(`uv`,new B(s,2)),a.setIndex(c),a.computeVertexNormals(),a};this.glassM=this.makeGlass(),this.sideM=this.makeGlass(),this.sideM.uniforms.uSide.value=1,this.rearM=new Ef({transparent:!0,depthWrite:!1,side:2,uniforms:{uA:{value:.55},uGl:{value:new z(0)}},vertexShader:`varying vec3 vO;void main(){vO=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 vO;uniform float uA;uniform vec3 uGl;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float e=smoothstep(1.1,.98,vO.y)+smoothstep(.42,.6,abs(vO.x))*.6;float n=n2(vO.xy*22.)*.5+n2(vO.xy*70.)*.3+n2(vO.xy*230.)*.25;float a=smoothstep(.62,.9,n*.75+uA*.42*(.35+e));float w=smoothstep(.0012,.0004,abs(fract(vO.y*32.)-.5)/32.);gl_FragColor=vec4(uGl*.06*(.6+n)+.0006,max(a*.85,w*.35));}`});for(let e of[-1,1]){let t=t=>t*e;y(g2((e,n,r)=>{let i=d2(t(.795),.66,.3,.05,.3,1,.035)(e,n,r);return i=l2(i,d2(t(.765),.955,.3,.045,.022,1,.02)(e,n,r),.05),i=l2(i,d2(t(.735),.73,.14,.045,.035,.32,.03)(e,n,r),.06),i=u2(i,-d2(t(.73),.6,.15,.03,.05,.28,.03)(e,n,r),.03),i=u2(i,-d2(t(.745),.845,-.17,.022,.024,.075,.018)(e,n,r),.008),Math.max(i,.0016-Math.max(Math.abs(n-.8),0)-(Math.abs(e)>.78?.02:0))},[e<0?-.87:.66,.34,-.74],[e<0?-.66:.87,1,1.32],.0125),i),y(g2((e,n,r)=>l2(f2(0,0,-.03,0,0,.04,.0045,.006)(e,n,r),f2(0,0,.04,t(.012),0,.055,.006,.005)(e,n,r),.006),[-.03,-.02,-.05],[.03,.02,.075],.0022),h).position.set(t(.742),.845,-.17),b([new q(t(.75),.74,-.24),new q(t(.705),.775,-.2),new q(t(.69),.79,-.05),new q(t(.705),.78,.1),new q(t(.745),.755,.16)],.0135,c);{let e=y(et([t(.7455),.888,-.66],[t(.7455),.888,.9],[t(.7455),.908,.9],[t(.7455),.908,-.66]),g);e.material=g.clone(),e.material.side=2,e.material.onBeforeCompile=g.onBeforeCompile,e.material.customProgramCacheKey=g.customProgramCacheKey}for(let n=0;n<(e<0?4:1);n++)y(_6(.016,.008,.024,3,.003),Se).position.set(t(.727-n%2*.022),.768,0+(n>>1)*.034);b([0,.25,.5,.75,1].map(e=>rb(t(ib(e*nb)+.03),e*nb).add(new q(0,0,.02))),.048,u,.8),b([0,.5,1].map(e=>rb(t(ib(e*nb)-.004),e*nb)),.009,p),y(new gf(.075,24,18),u).position.set(t(.645),1.385,-.03),b([new q(t(.63),1.375,-.02),new q(t(.635),1.4,.35),new q(t(.63),1.385,.9),new q(t(.6),1.36,1.25)],.045,u),b([new q(t(.8),.94,.86),new q(t(.73),1.17,.84),new q(t(.64),1.37,.8)],.05,u),b([new q(t(.79),.93,1.62),new q(t(.7),1.16,1.42),new q(t(.6),1.375,1.18)],.06,u),b([new q(t(.785),.965,-.72),new q(t(.79),.975,0),new q(t(.785),.97,1.35)],.012,p);{let n=new yu([new q(t(.7),1.27,.87),new q(t(.705),1.05,.9),new q(t(.7),.7,.96)]),r=new vf(n,20,.024,4),i=r.attributes.position;for(let e=0;e<i.count;e++){let t=n.getPoint(Math.floor(e/5)/20);i.setX(e,t.x+(i.getX(e)-t.x)*.08)}r.computeVertexNormals(),e>0&&y(r,f),y(_6(.03,.06,.055,4,.01),a).position.set(t(.71),1.27,.865)}y(et([t(.79),.965,-.68],[t(.79),.965,.82],[t(.665),1.37,.77],[t(.68),1.33,-.16],6),this.sideM,this.g,!1).renderOrder=4,y(et([t(.79),.965,.9],[t(.79),.965,1.5],[t(.62),1.36,1.18],[t(.655),1.375,.85],4),this.sideM,this.g,!1).renderOrder=4;{let e=new So;e.setAttribute(`position`,new B([t(.785),.955,-.82,t(.785),.955,-.565,t(.753),1.075,-.565],3)),e.setIndex([0,1,2]),e.computeVertexNormals();let n=a.clone();n.side=2,y(e,n)}let n=new _i;n.position.set(t(.925),1.035,-.56),n.rotation.y=-e*.3,n.rotation.x=-.03,this.g.add(n);let r=g2((t,n,r)=>{let i=1-.05*U(-e*t/.11,-1,1),a=(n-.0015)/i;return u2(l2(d2(0,0,-.04,.113,.063,.066,.0225)(t,a,r),f2(-e*.06,-.004,-.05,-e*.15,-.01,-.075,.05,.036)(t,n,r),.035),-l2(d2(0,0,.03,.0985,.0515,.05,.015)(t,a,r),d2(0,0,.03,.1015,.0545,.026,.017)(t,a,r),.001),.0035)},[e>0?-.2:-.13,-.09,-.14],[e>0?.13:.2,.09,.05],.0042);y(r,_,n),y(r,v,n,!1),y(g2((e,n,r)=>l2(l2(f2(t(.765),.985,-.63,t(.87),.985,-.6,.03,.016)(e,n,r),Math.min(f2(t(.77),1.03,-.64,t(.835),1.04,-.615,.04,.036)(e,n,r),f2(t(.77),1.005,-.63,t(.88),1.014,-.6,.027,.024)(e,n,r)),.03),d2(t(.785),.995,-.63,.012,.045,.06,.01)(e,n,r),.03),[e<0?-.9:.74,.92,-.72],[e<0?-.74:.9,1.07,-.54],.005),a),n.updateWorldMatrix(!0,!1),this.addMirror(this.rounded(.099,.052,.0172).translate(0,0,.012).applyMatrix4(n.matrixWorld),!1)}{let e=new tp({color:328966,roughness:.95,side:2}),t=(t,n,r)=>{let i=new od(new ad(t).getSpacedPoints(160));i.holes.push(new ad(n));let a=new hf(i),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=r(o.getX(e),o.getY(e));o.setXYZ(e,t.x,t.y,t.z)}a.computeVertexNormals(),y(a,e)},n=(e,t)=>new I(e,t),r=e=>ib(e)-.012,i=new ad;i.moveTo(-r(.03)+.06,.012),i.lineTo(r(.03)-.06,.012),i.quadraticCurveTo(r(.03),.012,r(.07),.07),i.lineTo(r(.63),.63),i.bezierCurveTo(r(.75),.75,r(.8)-.05,.788,r(.8)-.17,.8),i.bezierCurveTo(.2,.8220000000000001,-.2,.8220000000000001,-r(.8)+.17,.8),i.bezierCurveTo(-r(.8)+.05,.788,-r(.75),.75,-r(.63),.63),i.lineTo(-r(.07),.07),i.quadraticCurveTo(-r(.03),.012,-r(.03)+.06,.012);let a=i.getSpacedPoints(220);t([n(-.78,-.02),n(.78,-.02),n(.68,.9670000000000001),n(-.68,.9670000000000001),n(-.78,-.02)],a,(e,t)=>rb(e,t,-.006));{let t=i.getSpacedPoints(900),n=rb(0,.5,1).sub(rb(0,.5)).negate(),r=new R().lookAt(n,new q,new q(0,1,0));for(let n=0;n<5;n++){let i=new el(new cu([.00165,.0014,.0011,8e-4,5e-4][n],8),e,900);for(let e=0;e<900;e++){let a=t[e],o=t[(e+1)%900],s=o.x-a.x,c=o.y-a.y,l=Math.hypot(s,c)||1,u=n%2*.5,d=.0012+n*.0039,f=a.x+s*u-c/l*d,p=a.y+c*u+s/l*d;r.setPosition(rb(f,p,-.0055)),i.setMatrixAt(e,r)}i.frustumCulled=!1,this.g.add(i)}}for(let e of[-1,1]){let r=[e*.787,.965,-.7],i=[e*.787,.965,.84],a=[e*.66,1.37,.79],o=[e*.674,1.335,-.17],s=(e,t)=>{let n=[0,1,2].map(n=>W(W(r[n],i[n],e),W(o[n],a[n],e),t));return new q(n[0],n[1],n[2])},c=new ad;c.moveTo(.03,.012),c.lineTo(.735,.012),c.quadraticCurveTo(.775,.012,.773,.07),c.lineTo(.722,.8),c.quadraticCurveTo(.712,.925,.64,.925),c.lineTo(.42,.92),c.bezierCurveTo(.2,.91,.09,.83,.06,.56),c.lineTo(.03,.012),t([n(-.03,-.03),n(1.02,-.03),n(1.02,1.06),n(-.06,1.06),n(-.03,-.03)],c.getSpacedPoints(150),s);{let t=c.getSpacedPoints(120).map(t=>s(t.x,t.y).add(new q(-e*.004,0,0)));t.pop(),y(new vf(new yu(t,!0),260,.0065,8,!0),p),b([s(.8,-.02),s(.79,.3),s(.765,.65),s(.735,1)].map(t=>t.add(new q(-e*.012,0,.035))),.05,u,.55)}}}{let e=new mf(1.3,1.45,24,24).rotateX(Math.PI/2),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getZ(e);t.setY(e,1.408-.035*(n/.65)**4-.03*Math.max(0,r/.72)**2),t.setZ(e,r+.54)}e.computeVertexNormals(),y(e,u)}y(new ou(1.56,.6,.05),d).position.set(0,.62,1.66),y(new ou(1.5,.03,.42),u).position.set(0,.925,1.46),y(et([-.7,.95,1.62],[.7,.95,1.62],[.56,1.35,1.22],[-.56,1.35,1.22],1),this.rearM,this.g,!1).renderOrder=3,b([new q(-.6,1.36,1.2),new q(0,1.375,1.2),new q(.6,1.36,1.2)],.035,u);for(let[e,t,n,r,i,a]of[[1.66,.03,2.8,0,.245,.4],[1.6,.62,.03,0,.56,-.98],[.03,.5,2.8,-.8,.42,.4],[.03,.5,2.8,.8,.42,.4]])y(new ou(e,t,n),d).position.set(r,i,a);y(new vf(new yu([-1,-.5,0,.5,1].map(e=>rb(e*.62,nb).add(new L(0,.012,.04)))),48,.045,16),u);for(let e of[-.36,.36]){let t=y(g2(d2(0,0,0,.2,.009,.075,.009),[-.22,-.03,-.09],[.22,.03,.09],.006),u);t.position.set(e,1.352,.015),t.rotation.x=.18}{let e=new _i;e.position.set(0,1.375,.06),this.g.add(e),y(_6(.16,.022,.12,5,.008),u,e);let t=new ds({color:1380364});this.lampM=t,y(_6(.055,.006,.035,3,.002),t,e,!1).position.set(0,-.011,-.02)}this.lamp.position.set(0,1.352,.04),this.lamp.target.position.set(0,.4,0),this.lamp.castShadow=!0,this.lamp.shadow.mapSize.setScalar(H?512:1024),this.lamp.shadow.camera.near=.04,this.lamp.shadow.bias=-.002,this.lamp.shadow.normalBias=.006,this.lamp.shadow.radius=4,this.lamp.shadow.autoUpdate=!1,this.lamp.shadow.needsUpdate=!0,this.g.add(this.lamp.target),this.glow.position.set(.02,1.33,.02),this.g.add(this.lamp,this.glow);{let e=new mf(1.56,1.25,90,60).rotateX(-Math.PI/2),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getZ(e),i=(.625-r)/1.25;t.setXYZ(e,n*(1-i*.1),.905-.035*i-.07*i*i-.07*(n/.78)**4-.02*(n/.78)**2+.005*Math.exp(-(((Math.abs(n)-.4+i*.12)/.035)**2))+.002*G(.2,0,Math.abs(n)),r-1.62)}e.computeVertexNormals(),y(e,_),y(e,v,this.g,!1)}y(new ou(1.5,.02,.12),p).position.set(0,.925,-.97);let tt=new tp({color:657930,roughness:.85,shadowSide:2});{let e=new _i;e.scale.set(1.02,.93,1.02),e.position.set(.03,1.259,-.12),e.rotation.y=-.3,e.rotation.x=.1,this.g.add(e),y(g2((e,t,n)=>u2(d2(0,0,-.014,.122,.0345,.022,.021)(e,t,n),-d2(0,0,.014,.1135,.0268,.024,.0125)(e,t,n),.003),[-.135,-.045,-.045],[.135,.045,.02],.0032),tt,e),y(_6(.018,.008,.006,3,.002),p,e).position.set(0,-.033,.006),e.updateWorldMatrix(!0,!1),this.addMirror(this.rounded(.1135,.0268,.0125).translate(0,0,.0035).applyMatrix4(e.matrixWorld),!0),b([new q(.008,1.268,-.152),new q(-.004,1.297,-.17),new q(-.022,1.328,-.2),new q(-.03,1.35,-.215)],.0125,a);{let e=y(_6(.26,.02,.05,5,.008),a);e.position.set(.03,1.334,-.2),e.rotation.x=.45,y(_6(.05,.026,.02,4,.007),a).position.set(.012,1.267,-.15),y(_6(.034,.013,.018,4,.004),a).position.set(.03,1.2235,-.122)}}this.tree.scale.setScalar(1.15),this.tree.position.set(.03,1.216,-.122),this.g.add(this.tree);let nt=new od,rt=23e-5,it=[[9,588],[18,594],[42,630],[22,627],[58,674],[36,671],[76,719],[50,714],[93,767],[68,760],[103,813],[36,806],[34,828],[22,834],[22,846]];nt.moveTo(0,-2e-4);for(let[e,t]of it)nt.lineTo(e*rt,(585-t)*rt);for(let[e,t]of[...it].reverse())nt.lineTo(-e*rt,(585-t)*rt);y(new df(nt,{depth:.0016,bevelEnabled:!0,bevelSize:3e-4,bevelThickness:3e-4,bevelSegments:1}).translate(0,-.0355,-8e-4),new tp({color:329478,roughness:.9}),this.tree),y(new _f(.0018,5e-4,6,16),tt,this.tree).position.y=-.0345,y(new _f(.0032,5e-4,6,18),tt,this.tree).position.y=-.0012;for(let e of[-1,1])y(new lu(35e-5,35e-5,.031,5).rotateZ(e*.055).translate(e*.0017,-.018,0),p,this.tree);this.wheel.position.set(x,.884,-.1);let at=new _i;at.position.copy(this.wheel.position),at.rotation.x=-.38,this.wheel.position.set(0,0,0),at.add(this.wheel),this.g.add(at),y(new lu(.035,.05,.26,20).rotateX(Math.PI/2).translate(0,0,-.16),a,at);let ot=r(1512981,.58,15,.55),st=r(1184016,.52,20,.3);{let e=H?16:36,t=H?130:260,n=new _f(.186,1,e,t),r=n.attributes.position;for(let n=0,i=0;n<=e;n++)for(let a=0;a<=t;a++,i++){let o=n/e*6.2832,s=a/t*6.2832,c=Math.sin(s),l=.0158+Math.exp(-(((Math.abs(Math.atan2(c,Math.abs(Math.cos(s))))*(c>0?1:9)-.62)/.17)**2))*(.0032*Math.max(0,Math.cos(o-2.4))+.001),u=Math.cos(o)*l*.95,d=Math.sin(o)*l*1.06;r.setXYZ(i,Math.cos(s)*(.186+u),Math.sin(s)*(.186+u),d)}n.computeVertexNormals(),y(n,c,this.wheel)}let ct=e=>W(.036,.064,G(-.075,.03,e)),lt=(e,t)=>{let n=Math.abs(e)-ct(t)+.02,r=Math.abs(t+.012)-.058+.02;return Math.hypot(Math.max(n,0),Math.max(r,0))+Math.min(Math.max(n,r),0)-.02};y(g2((e,t,n)=>{let r=Math.abs(e),i=W(.031,.0165,G(.06,.165,r)),a=W(.004,-.012,G(.05,.18,r)),o=u2(Math.max(Math.abs(t-a)-i,r-.184),Math.abs(n+.016)-.0095,.008),s=U((-.05-t)/.13),c=l2(o,u2(Math.max(Math.abs(r-W(.02,.034,s))-W(.013,.0095,s),Math.max(t+.04,-.184-t)),Math.abs(n+.017)-.008,.007),.014);return c=l2(c,d2(0,-.012,-.028,.058,.05,.014,.012)(e,t,n),.012),c=u2(c,-Math.max(lt(e,t)-.0014,-.03-n),.0015),u2(c,-d2(r<.2?Math.sign(e||1)*.0925:0,.0015,-.0065,.0205,.0155,.0032,.003)(e,t,n),.001)},[-.19,-.19,-.046],[.19,.06,.002],.0022),st,this.wheel),y(g2((e,t,n)=>{let r=.003-2.2*e*e-1.6*(t+.01)**2+.0012*Math.exp(-(((t+.036)/.004)**2));return u2(lt(e,t),Math.max(n-r,-.034-n),.009)},[-.072,-.08,-.038],[.072,.056,.008],.0022),ot,this.wheel);{let e=new el(new su(6e-4,.0045,H?1:3,H?3:6),se,220),t=new R;for(let n=0;n<220;n++){let r=n/220*6.283;t.makeRotationZ(r+(n%2?.5:-.5)),t.setPosition(Math.cos(r)*.1709,Math.sin(r)*.1709,.003),e.setMatrixAt(n,t)}this.wheel.add(e)}y(new cu(.0165,48),new tp({map:this.roundel(),roughness:.3}),this.wheel).position.set(0,.006,.0037),y(new _f(.0168,9e-4,10,56),h,this.wheel).position.set(0,.006,.0033);for(let e of[-1,1]){y(new ou(.039,.029,.002),p,this.wheel).position.set(e*.0925,.0015,-.0092);for(let[t,n]of(e<0?[`+`,`−`,`MODE`]:[`▲`,`▼`,`☎`]).entries()){let r=new _i;r.position.set(e*(t===2?.1027:.0828),t===0?.009:t===1?-.006:.0015,-.0073),this.wheel.add(r),y(_6(t===2?.0182:.0188,t===2?.0288:.0138,.0052,4,.0018),Se,r);let i=Ce(n);i.color.setScalar(.45),this.back[this.back.length-1].c.copy(i.color),y(new mf(.0135,.009),i,r,!1).position.z=.0028}}for(let e of[-1,1]){let t=new _i;t.position.set(0,.012,-.075),at.add(t),y(g2((t,n,r)=>l2(f2(e*.03,0,0,e*.15,.012,.01,.0055,.0065)(t,n,r),d2(e*.172,.015,.012,.022,.0085,.005,.005)(t,n,r),.012),[e<0?-.2:.02,-.02,-.02],[e<0?-.02:.2,.04,.04],.003),o,t),this.stalk[e<0?`beam`:`wiper`]=t;let n=Ce(e<0?`≣◗`:`AUTO`);n.color.setScalar(.35),this.back[this.back.length-1].c.copy(n.color),y(new mf(.02,.0133),n,t,!1).position.set(e*.172,.015,.0175),t.updateWorldMatrix(!0,!1),this.hot.push({p:new q(e*.17,.015,.015).applyMatrix4(t.matrixWorld),r:.03,act:e<0?`beam`:`wiper`,name:e<0?`Światła drogowe (długie)`:`Wycieraczki`})}let ut=new tp({color:6053732,roughness:.35,metalness:.7}),dt=new tp({color:1841688,roughness:.55,metalness:.15}),N=(e,t,n,r,i)=>{let a=new od;return a.moveTo(-e,t),a.quadraticCurveTo(-e*.45,n,0,n),a.quadraticCurveTo(e*.45,n,e,t),a.lineTo(e,t+r*.6),a.quadraticCurveTo(e*.45,n+r,0,n+r),a.quadraticCurveTo(-e*.45,n+r,-e,t+r*.6),new df(a,{depth:i,bevelEnabled:!0,bevelSize:5e-4,bevelThickness:5e-4,bevelSegments:1,curveSegments:14}).translate(0,0,-i/2)};for(let e=0;e<2;e++){let t=E6(e,N,dt,p,ut);t.traverse(e=>{if(e instanceof nc){e.renderOrder=6;let t=e.material.clone();t.transparent=!0,e.material=t}}),this.g.add(t),this.wip.push(t)}{let e=[],t=[],n=[];for(let r=0;r<=30;r++)for(let i=0;i<=48;i++){let a=r/30*nb,o=W(-1,1,i/48)*ib(a),s=rb(o,a);if(e.push(s.x,s.y,s.z),t.push(o,a),i<48&&r<30){let e=r*49+i;n.push(e,e+1,e+48+1,e+1,e+48+2,e+48+1)}}let r=new So;r.setAttribute(`position`,new B(e,3)),r.setAttribute(`uv`,new B(t,2)),r.setIndex(n),y(r,this.glassM,this.g,!1).renderOrder=5}let ft=this.g.children.length,pt=r(1052948,.9,13,.7,{side:2}),mt=[0,1,2,3].map(e=>{let t=-.034+e*.0225,n=.0118-(e===3?.0012:0);return[f2(t,.03,.028,t,.036,-.012,n*1.06,n),f2(t,.036,-.012,t,.008,-.036,n),f2(t,.008,-.036,t,-.02,-.026,n,n*.85)]}).flat(),P=g2((e,t,n)=>{let r=d2(-.001,.012,.043,.043,.026,.024,.022)(e,t,n);for(let i of mt)r=l2(r,i(e,t,n),.0085);return r=l2(r,f2(-.04,-.01,.048,-.052,-.018,.008,.0135)(e,t,n),.014),r=l2(r,f2(-.052,-.018,.008,-.03,-.03,-.012,.0125,.011)(e,t,n),.008),r=l2(r,f2(0,-.008,.055,0,-.024,.118,.029,.033)(e,t,n),.022),Math.max(r,-(Math.hypot(t,n)-.0145))},[-.075,-.07,-.055],[.06,.06,.16],.003),ht=P.attributes.position,_t=P.attributes.uv;for(let e=0;e<ht.count;e++)_t.setXY(e,ht.getX(e)/.11+.5,U((ht.getY(e)-ht.getZ(e)+.16)/.24));let vt=lb(512,512,e=>{e.fillStyle=`#17181c`,e.fillRect(0,0,512,512),e.strokeStyle=`#d9d9dd`,e.lineWidth=13,e.lineJoin=`round`,((t,n,r)=>{e.beginPath();for(let i=0;i<=10;i++){let a=i/10*6.283-1.57,o=i%2?r*.45:r;e.lineTo(t+Math.cos(a)*o,n+Math.sin(a)*o)}e.stroke()})(256,250,105),e.fillStyle=`#d9d9dd`;for(let t of[390,440,470])for(let n=0;n<512;n+=32)e.fillRect(n+(t===440?16:0),t,16,14);e.fillRect(0,420,512,8),e.globalAlpha=.28,e.fillStyle=`#000`;for(let t=0;t<512;t+=8)for(let n=0;n<512;n+=8)(n/8+t/8)%2&&e.fillRect(n,t,5,8)});vt.flipY=!0;let yt=new tp({map:vt,roughness:1,side:2});for(let e of[1,-1]){let t=new _i,n=y(P,yt,t);n.frustumCulled=!1;let r=new _i;r.scale.x=e,r.add(t),at.add(r);let i=y(this.sleeve(.037,.047,1,.03),pt),a=y(this.sleeve(.047,.06,1,.03),pt);i.frustumCulled=a.frustumCulled=!1,this.hands.push({g:t,s:e,f:i,u:a,e:new q(-.37+e*.33,.76,.24),sh:new q(-.37+e*.25,.95,.6),grip:sb,tr:-1,a0:0,a1:0})}{let e=r(1119517,.95,16,.7),t=(e,t,n,r,i)=>{let a=new q(...e),o=new q(...t),s=o.clone().sub(a),c=s.length(),l=y(this.sleeve(r,n,c,.025),i);l.position.copy(a),l.quaternion.setFromUnitVectors(new q(0,1,0),s.divideScalar(c));for(let[e,t]of[[a,n],[o,r]])y(new gf(t*.99,28,20),i).position.copy(e)};for(let n of[-1,1]){let r=[-.37+n*.14,.62,.03];t([-.37+n*.09,.53,.46],r,.088,.066,e),t(r,[-.37+n*.1,.32,-.38],.062,.05,e)}}let bt=this.g.children.slice(ft),xt=this.g.children.length;if(function(e,t,n,r){let{skin:i,leather:a,plastic:o,satin:s,rubber:c,glossy:l,chrome:u,fabric:d,carpet:f,belt:p,cap3:m}=r,h=new tp({color:s2.nitka,roughness:.8}),g=new tp({color:4867133,roughness:.8}),_=new S6,v=r.listwa?i(s2.skora,.44,15,.5):i(2170395,.44,15,.5),y=r.siedz||v;i(1775895,.5,30,.5);let b=i(4868942,.36,40,.08,{metalness:.75}),x=i(789517,1,34,1),S=r.listwa||b,C=new ds({color:65793}),w=new tp({color:9047048,roughness:.45}),T=K(0,-1,0),E=K(0,0,1),D=Math.cos(.24),ee=Math.sin(.24),O=(e,t)=>[(e-.4)*D+(t-.52)*ee,-(e-.4)*ee+(t-.52)*D],k=(e,t,n)=>K(e,.4+t*D-n*ee,.52+t*ee+n*D),A=f2(.205,.04,-.05,.183,.43,-.036,.052,.034),te=f2(.222,.062,.1,.224,.07,.5,.043,.05),ne=d2(0,0,.3,.238,.07,.26,.055),j=(e,t,n)=>{let r=Math.abs(e),[i,a]=O(t,n),o=t-.355-(.3-n)*.1,s=W(.215,.15,G(.34,.64,i)),c=.042,l=r-s+c,u=Math.abs(i-.3)-.33+c,d=Math.abs(a)-.05+c,f=Math.hypot(Math.max(l,0),Math.max(u,0),Math.max(d,0))+Math.min(Math.max(l,u,d),0)-c;f=l2(f,A(r,i,a),.022);let p=l2(ne(e,o,n),te(r,o,n),.022),m=1-G(.138,.15,r);return f+=a<0?.006*T6(r-.146,.0045)*G(.62,.5,i)-.0075*m*w6(i-.09,.052)*G(.08,.1,i)*G(.52,.5,i)+.005*T6(i-.53,.005)*G(.17,.15,r):.004*T6(r-.13,.004)+.012*G(.14,.12,r)*G(.1,.13,i)*G(.45,.42,i),o>0&&(p+=.006*T6(r-.15,.0045)*G(.1,.14,n)-.0075*m*w6(n-.16,.052)*G(.15,.17,n)+.006*T6(n-.135,.005)),l2(f,p,.02)},re=(e,t,n)=>{let[r,i]=O(t,n);return d2(0,.715,-.012-.25*e*e,.128-.1*Math.max(0,r-.74),.07,.044,.038)(e,r,i)+.003*T6(Math.abs(e)-.092,.0035)},ie=g2(j,[-.29,.24,0],[.29,1.06,.78],.0085),ae=g2(re,[-.15,1,.58],[.15,1.2,.8],.0072),M=(e,t)=>{let n=e.attributes.position,r=new Float32Array(n.count*2);for(let e=0;e<n.count;e++)r.set(t(n.getX(e),n.getY(e),n.getZ(e)),e*2);e.setAttribute(`uv`,new ao(r,2))};r.siedz&&(M(ie,(e,t,n)=>{let[r,i]=O(t,n),a=t-.355-(.3-n)*.1,o=r>.06&&i>-.09&&i<.02;return[o||a>0?e:.2,o?r:n+.7]}),M(ae,()=>[.2,0]));for(let[e,t,n]of[[-.37,.16,-1],[.4,.1,1]]){let r=n=>n.add(K(e,0,t));_.add(ie,y,[e,0,t]).add(ae,y,[e,0,t]);for(let n of[-1,1]){_.add(b6(.0055,.0055,.12,14),u,r(k(n*.062,.645,0)),[.24,0,0]).add(b6(.011,.013,.012,18),o,r(k(n*.062,.632,0)),[.24,0,0]);for(let e of[-.0075,.0075])_.szew([.06,.15,.25,.35,.45,.52].map(t=>r(C6(j,k(n*(.146+e),t,-.2),K(0,-ee,D))))),_.szew([.16,.24,.32,.4,.46].map(t=>r(C6(j,K(n*(.15+e),.56,t),T))));_.add(y6(.022,.035,.62,.006),s,[e+n*.17,.275,t+.3])}_.szew([-.13,-.07,0,.07,.13].map(e=>r(C6(j,k(e,.54,-.2),K(0,-ee,D))))),_.szew([-.18,-.09,0,.09,.18].map(e=>r(C6(j,K(e,.56,.126),T)))),_.add(g2((e,t,n)=>u2(d2(0,0,0,.012,.04,.23,.011)(e,t+n*.1,n),-d2(.012,.002,-.06,.006,.022,.085,.006)(e,t+n*.1,n),.003),[-.02,-.08,-.25],[.02,.08,.25],.005),o,[e+n*.252,.33,t+.3],[0,n>0?0:Math.PI,0]),_.add(y6(.012,.012,.06,.004),m,[e+n*.262,.335,t+.3-n*.06]).add(y6(.012,.042,.013,.004),m,[e+n*.262,.34,t+.3+n*.045]).add(b6(.014,.014,.012,24),m,[e+n*.262,.33,t+.3+.11],[0,0,Math.PI/2]);let i=e-n*.262;_.add(y6(.017,.15,.03,.006),o,[i,.455,t+.44],[.18,0,0]).add(y6(.024,.062,.044,.006),o,[i,.535,t+.455],[.18,0,0]).add(y6(.014,.008,.03,.003),w,[i,.567,t+.461],[.18,0,0]),_.add(x6([-.15,-.05,.05,.15].map(e=>r(k(e,.3+(Math.abs(e)>.1?.015:0),.058))),.006,24,8),a)}let oe=Math.cos(.23),se=Math.sin(.23),ce=g2((e,t,n)=>{let r=Math.abs(e),i=Math.abs(r-.37),a=(t-.4)*oe+(n-1.38)*se,o=-(t-.4)*se+(n-1.38)*oe,s=1-G(.14,.155,i),c=.016*(1-G(.12,.24,i)),l=d2(0,.27,0,.67,.285,.075,.05)(e,a,o),u=d2(0,.365,1.18,.67,.085,.25,.06)(e,t,n);return o<0&&(l+=c+.006*T6(i-.15,.006)-.008*s*w6(a-.1,.055)*G(.09,.11,a)*G(.49,.47,a)+.008*T6(r-.105,.006)),t>.38&&(u+=c*.8+.006*T6(i-.15,.006)-.008*s*w6(n-1,.055)*G(.98,1,n)+.006*T6(r-.105,.006)),l2(l,u,.03)},[-.72,.26,.88],[.72,1,1.66],.0125);r.siedz&&M(ce,(e,t,n)=>{let r=(t-.4)*oe+(n-1.38)*se,i=r>.06;return[Math.abs(e)-.37,i?r:n]}),_.add(ce,y);for(let e of[-1,1]){_.add(g2(d2(0,0,0,.125,.062,.042,.038,0,-.2),[-.14,-.08,-.07],[.14,.08,.07],.0085),v,[e*.37,1,1.49]).add(b6(.0055,.0055,.08,12),u,[e*.37-.05,.935,1.48]).add(b6(.0055,.0055,.08,12),u,[e*.37+.05,.935,1.48]),_.add(y6(.022,.05,.04,.006),o,[e*.2,.455,1.3],[-.3,0,0]).add(y6(.013,.008,.026,.003),w,[e*.2,.482,1.292],[-.3,0,0]),_.add(new _f(.075,.005,10,48).rotateX(Math.PI/2),o,[e*.46,.942,1.5]);for(let t=0;t<7;t++)_.add(new ou(2*Math.sqrt(.073**2-(-.06+t*.02)**2),.003,.006),o,[e*.46,.942,1.44+t*.02])}{let e=new S6,n=e=>W(.05,.0125,Math.min(1,e/.13)**.72);e.add(g2((e,t,r)=>{let i=n(Math.max(0,Math.min(.132,t))),a=i*1.12,o=i*.55,s=.0034*Math.sin(t*300+1.6*Math.sin(Math.atan2(r,e)*4))*G(-.005,.02,t)*G(.135,.1,t),c=Math.abs(e)-i+o,l=Math.abs(r)-a+o;return u2((Math.hypot(Math.max(c,0),Math.max(l,0))+Math.min(Math.max(c,l),0)-o+s)*.8,Math.max(-.012-t,t-.134),.006)},[-.075,-.016,-.08],[.075,.142,.08],.0028),a);for(let t of[-1,1])for(let r of[-1,1])e.szew([.012,.035,.06,.085,.11].map(e=>{let i=n(e);return K(t*(i*.85+.0015),e,r*(i*.97+.0015))}));e.add(b6(.0115,.0145,.012,32),u,[0,.136,0]).add(b6(.0062,.0062,.06,18),u,[0,.162,0]).add(new _f(.0155,.0022,10,40).rotateX(Math.PI/2),u,[0,.19,0]),e.add(g2((e,t,n)=>{let r=n+.02*(t-.2);return l2(f2(0,.196,0,0,.222,-.002,.0165,.0225)(e,t,r),d2(0,.231,-.002,.0215,.0125,.0225,.012)(e,t,r),.016)+9e-4*T6(Math.abs(e)-.0145,9e-4)*G(.196,.205,t)},[-.034,.172,-.036],[.034,.256,.036],.0016),v),e.add(new _f(.0155,9e-4,8,40).rotateX(Math.PI/2+.02),u,[0,.2472,-.002]).add(b6(.0152,.0152,.002,40),l,[0,.2466,-.002]);for(let t of[-1,1])e.szew([K(t*.0162,.2,.0135),K(t*.0195,.214,.012),K(t*.021,.228,.009)]);e.gotowe(t,h)}_.add(g2((e,t,n)=>u2(d2(.02,.521,-.02,.088,.0055,.102,.016)(e,t,n),-d2(.02,.52,-.02,.06,.02,.068,.03)(e,t,n),.0025),[-.08,.51,-.13],[.12,.532,.09],.0026),S);{let e=[];for(let t=0;t<=48;t++){let n=t/48*6.2832,r=Math.cos(n),i=Math.sin(n),a=e=>Math.sign(e)*Math.abs(e)**.62;e.push(K(.02+a(r)*.0605,.5268,-.02+a(i)*.0685))}_.add(x6(e,.0017,200,8),u)}{let e=C6(n,K(-.045,.9,-.19),T),t=C6(n,K(.045,.9,-.19),T),r=Math.max(e.y,t.y);r<.62&&_.add(y6(.115,.008,.05,.003),l,[-.005,r+.002,-.165]).add(y6(.03,.004,.008,.0015),u,[-.005,r+.008,-.147]).add(b6(.0115,.0115,.012,28),u,[.082,r+.003,-.165]).add(b6(.0095,.0095,.013,28),c,[.082,r+.0035,-.165])}{let t=new _i,n=new S6;t.position.set(-.02,.548,.215),t.rotation.x=.16,e.add(t),n.add(g2((e,t,n)=>{let r=-n/.16,i=f2(0,0,.02,0,.012,-.135,.0145,.0165)(e,t,n);return(i=l2(i,f2(0,.012,-.135,0,.013,-.15,.0168,.0135)(e,t,n),.008))+.0014*T6(Math.abs(e)-2e-4,.0011)*(t>0)-.0012*Math.max(0,Math.sin(r*24))*(t<0)},[-.03,-.03,-.18],[.03,.04,.045],.0024),v),n.add(new _f(.0125,.0017,8,32),u,[0,.013,-.163]).add(b6(.0085,.0085,.017,24),u,[0,.013,-.168],[Math.PI/2,0,0]);for(let e of[-1,1])n.szew([K(e*.0035,.0152,.01),K(e*.0035,.0225,-.06),K(e*.0035,.0292,-.13)]);n.add(g2((e,t,n)=>f2(0,-.035,.045,0,0,0,.034,.0175)(e,t,n)+.0024*Math.sin((t-n)*330),[-.045,-.06,-.03],[.045,.03,.09],.0034),a),n.gotowe(t,h)}_.add(g2((e,t,n)=>u2(d2(.085,.522,.15,.026,.006,.058,.008)(e,t,n),-d2(.085,.53,.15,.02,.012,.051,.007)(e,t,n),.002),[.05,.51,.08],[.12,.535,.22],.0026),o).add(y6(.036,.001,.098,4e-4),c,[.085,.5193,.15]);{let e=(e,t)=>C6(n,K(e,.75,t),T);for(let t of[-1,1])_.szew([.27,.34,.42,.5,.57].map(n=>e(.03+t*.055,n)));_.szew([-.05,-.025,0,.025,.05].map(t=>e(.03+t,.265)));let t=C6(n,K(.03,.545,.1),E,0);_.add(y6(.036,.011,.01,.003),m,[.03,.545,t.z])}for(let[e,t,n,r]of[[-.4,-.2,.46,.62],[.42,-.2,.46,.62],[-.42,.9,.44,.3],[.42,.9,.44,.3]]){_.add(y6(n,.012,r,.005),x,[e,.267,t]);let i=n/2,o=r/2,s=[];for(let n=0;n<=40;n++){let r=n/40*6.2832,a=e=>Math.sign(e)*Math.abs(e)**.22;s.push(K(e+a(Math.cos(r))*i,.272,t+a(Math.sin(r))*o))}_.add(x6(s,.0048,180,6),a)}_.add(y6(.24,.006,.2,.002),c,[-.33,.274,-.36]);for(let e=0;e<9;e++)_.add(new ou(.22,.003,.007),c,[-.33,.278,-.44+e*.02]);for(let[e,t,n,r]of[[-.43,.405,.062,.055],[-.345,.405,.066,.055]]){_.add(y6(n,r,.012,.004),b,[e,t,-.735],[-.5,0,0]).add(y6(n*.94,r*.92,.006,.002),c,[e,t+.004,-.7275],[-.5,0,0]);for(let r=0;r<5;r++)_.add(y6(n*.84,.0045,.005,.0015),m,[e,t+.004+(r-2)*.0095*.88-5e-4,-.7235-(r-2)*.0095*.48],[-.5,0,0]);_.add(x6([K(e,t,-.742),K(e,t+.09,-.79),K(e,t+.24,-.8)],.0075,20,10),s)}_.add(y6(.052,.19,.014,.005),c,[-.262,.365,-.735],[-.62,0,.06]);for(let e=0;e<9;e++)_.add(y6(.042,.005,.006,.0015),m,[-.262,.372+(e-4)*.0165,-.7265-(e-4)*.0118],[-.62,0,.06]);_.add(y6(.075,.24,.03,.008),c,[-.545,.36,-.72],[-.7,0,0]);for(let e=0;e<7;e++)_.add(y6(.06,.006,.006,.002),m,[-.545,.372+(e-3)*.024,-.707-(e-3)*.0202],[-.7,0,0]);for(let e of[-1,1]){let t=t=>t*e,n=(e,n,r)=>K(t(e),n,r);_.add(b6(.066,.066,.004,48).rotateZ(Math.PI/2),C,n(.7455,.52,-.3)).add(new _f(.069,.0045,12,64).rotateY(Math.PI/2),o,n(.743,.52,-.3));for(let e=-6;e<=6;e++){let t=e*.0098,r=2*Math.sqrt(.066**2-t*t);_.add(new ou(.003,.0024,r),o,n(.742,.52+t,-.3)).add(new ou(.003,r,.0024),o,n(.742,.52,-.3+t))}_.add(new _f(.0215,.0026,10,40).rotateY(Math.PI/2),o,n(.757,1,-.625)).add(b6(.0205,.0205,.003,32).rotateZ(Math.PI/2),c,n(.759,1,-.625)),_.add(g2((e,n,r)=>u2(d2(.733,.47,.2,.034,.072,.3,.022)(t(e),n,r),-d2(.736,.53,.2,.019,.105,.284,.012)(t(e),n,r),.006),[e<0?-.78:.68,.38,-.13],[e<0?-.68:.78,.56,.53],.0062),o);for(let t of[.006,-.006])_.szew([-.6,-.2,.2,.6,.82].map(r=>C6((e,t,n)=>d2(.795,.66,.3,.05,.3,1,.035)(Math.abs(e),t,n),n(.6,.872+t,r),K(e,0,0))));_.szew([-.15,0,.15,.3,.44].map(e=>n(.6892,.742,e))),_.add(y6(.052,.005,.135,.002),l,n(.716,.7665,.012)),e<0&&_.add(b6(.0085,.0095,.009,28),m,n(.716,.772,-.038)).add(y6(.0016,.001,.006,4e-4),u,n(.716,.777,-.042));{let e=[];for(let t=0;t<=40;t++){let r=t/40*6.2832;e.push(n(.7445,.845+.024*Math.sign(Math.sin(r))*Math.abs(Math.sin(r))**.7,-.17+.077*Math.sign(Math.cos(r))*Math.abs(Math.cos(r))**.7))}_.add(x6(e,.0018,120,8),u)}_.add(y6(.004,.009,1.5,.0018),S,n(.7435,.898,.1)).add(b6(.0045,.0055,.022,16),o,n(.748,.985,.74)).add(y6(.004,.018,.05,.002),w,n(.7435,.43,.62)),_.add(y6(.03,.62,.1,.01),o,n(.752,.66,.87)).add(y6(.012,.02,.115,.004),o,n(.732,.965,.87)),_.add(y6(.06,.05,.26,.02),v,n(.735,.73,1.1)).add(y6(.006,.009,.06,.0025),u,n(.742,.845,1.02)),_.add(y6(.05,.012,1.4,.004),o,n(.745,.345,.1)),_.add(x6([n(.6,1.352,.3),n(.578,1.327,.315),n(.57,1.322,.37),n(.578,1.327,.425),n(.6,1.352,.44)],.0085,30,12),d);for(let e of[.3,.44])_.add(y6(.022,.02,.026,.005),o,n(.602,1.355,e))}for(let e of[-1,1]){_.add(y6(.11,.0025,.05,.001),l,[e*.36,1.3445,.012],[.18,0,0]).add(y6(.028,.003,.006,.001),m,[e*.36,1.3408,.032],[.18,0,0]).add(b6(.0045,.0045,.06,14),o,[e*.36-e*.2,1.363,-.045],[0,0,Math.PI/2]).add(y6(.026,.02,.02,.005),o,[e*.155,1.366,-.045]);let t=[[-.185,-.06],[.185,-.06],[.19,0],[.185,.06],[-.185,.06],[-.19,0],[-.185,-.06]].map(([t,n])=>K(e*.36+t,1.3425-n*.18,.015+n));_.szew(t,.007)}_.add(y6(.15,.008,.105,.004),o,[0,1.364,.06]);for(let e of[-1,1])_.add(y6(.03,.006,.026,.0025),new tp({color:9407620,roughness:.3}),[e*.052,1.36,.035]).add(y6(.02,.006,.012,.002),m,[e*.052,1.36,.085]);_.add(y6(.022,.006,.014,.002),m,[0,1.36,.085]);{let e=K(-.268,.795,-.2);_.add(b6(.0155,.017,.02,32).rotateZ(Math.PI/2),o,e).add(new _f(.0125,.0015,8,32).rotateY(Math.PI/2),u,e.clone().add(K(.0105,0,0))).add(y6(.02,.003,.008,.001),u,e.clone().add(K(.018,0,0))).add(y6(.034,.009,.024,.004),m,e.clone().add(K(.043,0,0))),_.add(x6([K(-.33,.8,-.2),K(-.29,.795,-.2),e],.021,12,18),o)}{let e=C6(n,K(.44,.708,-.1),K(0,0,-1));_.add(b6(.0065,.0065,.004,24).rotateX(Math.PI/2),u,e).add(y6(.0014,.007,.001,4e-4),c,e.clone().add(K(0,0,.0022)))}h6&&_.pusty();let le=i(1052948,.88,13,.7),ue=(e,t,n)=>{let r=e+.37,i=Math.abs(r),a=d2(0,.74,.515,.175,.26,.105,.095)(r,t,n);return a=l2(a,f2(-.17,.955,.515,.17,.955,.515,.072)(r,t,n),.09),a=l2(a,d2(0,.54,.47,.185,.085,.14,.08)(r,t,n),.06),(a=l2(a,f2(-.055,1.015,.52,.055,1.015,.52,.055)(r,t,n),.04))+ +(n<.5)*(.0045*T6(i,.004)+.0035*Math.sin(t*62+2.2*Math.sin(r*9+t*5))*G(.9,.6,t)+.004*T6(t-.86-i*.12,.005)*G(.03,.05,i))};_.add(g2(ue,[-.68,.42,.3],[-.06,1.09,.67],.0092),le);{let e=[.6,.7,.8,.9,1].map(e=>C6(ue,K(-.37,e,.2),E,.0018));_.add(x6(e,.0022,60,6),u);let t=e[3];_.add(y6(.006,.02,.003,.001),u,t.clone().add(K(0,-.012,-.004)))}{let e=(e,t,n,r)=>{let i=[],a=[];for(let o=0;o<=46;o++){let s=e.clone().lerp(t,o/46),c=[-1,0,1].map(e=>C6(ue,s.clone().addScaledVector(r,e*.0235).addScaledVector(n,-.22),n,.0035)),l=Math.min(c[0].z,c[1].z,c[2].z);if(c.forEach(e=>{e.z=Math.min(e.z,l+.012),i.push(e.x,e.y,e.z)}),o<46)for(let e of[0,1]){let t=o*3+e;a.push(t,t+1,t+3,t+1,t+4,t+3,t,t+3,t+1,t+1,t+3,t+4)}}let o=new So;return o.setAttribute(`position`,new B(i,3)),o.setAttribute(`uv`,new B(new Float32Array(i.length/3*2),2)),o.setIndex(a.filter((e,t)=>t%12<6)),o.computeVertexNormals(),o},t=p,n=t.clone();n.onBeforeCompile=t.onBeforeCompile,n.customProgramCacheKey=t.customProgramCacheKey,n.side=2,r.listwa||n.color.setHex(1776414),_.add(e(K(-.53,.985,.5),K(-.215,.55,.5),K(0,0,1),K(.81,.586,0)),n),_.add(((e,t,n)=>{let r=new So,i=[e.clone().sub(n),e.clone().add(n),t.clone().add(n),t.clone().sub(n)];return r.setAttribute(`position`,new B(i.flatMap(e=>e.toArray()),3)),r.setAttribute(`uv`,new B(new Float32Array(8),2)),r.setIndex([0,1,2,0,2,3]),r.computeVertexNormals(),r})(K(-.7,1.25,.86),K(-.535,1,.455),K(.014,.012,.012)),n)}for(let[e,t]of[[-.47,-.515],[-.27,-.262]]){let n=t-e,r=(r,i,a)=>{let o=f2(e,.325,-.395,e+n*.3,.325,-.47,.042,.04)(r,i,a);o=l2(o,f2(e+n*.3,.33,-.48,t,.392,-.655,.038,.031)(r,i,a),.03),o=l2(o,f2(e,.33,-.39,e,.38,-.36,.044,.048)(r,i,a),.02);let s=i-(.297+Math.max(0,-.45-a)*.33);return(o=u2(o,-s+0,.008))+.002*T6(s-.014,.002)};_.add(g2(r,[e-.1,.27,-.72],[e+.08,.45,-.3],.0055),i(920845,.5,24,.5));for(let t=0;t<4;t++){let i=-.475-t*.026,a=C6(r,K(e+n*.6-.018,.6,i),T,.001),o=C6(r,K(e+n*.6+.018,.6,i),T,.001);_.add(x6([a,a.clone().lerp(o,.5).add(K(0,.003,0)),o],.0022,10,6),g)}}if(h6)_.gotowe(e,h);else{_.add(new ou(1.44,.006,.1),C,[0,.927,-1]);for(let e=0;e<96;e++){let t=-.7+e*1.4/95;_.add(new ou(.0045,.008,.085),o,[t,.933-.012*(t/.7)**2,-1])}for(let e of[-.957,-1.043])_.add(x6([-.72,-.36,0,.36,.72].map(t=>K(t,.934-.012*(t/.7)**2,e)),.005,40,8),c);for(let e of[-1,1])_.add(y6(.024,.009,.032,.004),o,[e*.3,.911,-1.09]).add(b6(.0022,.0022,.004,10).rotateX(Math.PI/2),u,[e*.3-.005,.913,-1.074]).add(b6(.0022,.0022,.004,10).rotateX(Math.PI/2),u,[e*.3+.005,.913,-1.074]);_.gotowe(e,h)}}(this.g,this.lever,oe,{skin:r,leather:c,soft:i,plastic:a,satin:o,rubber:p,glossy:m,chrome:h,fabric:u,carpet:d,belt:f,cap3:Se,siedz:void 0,listwa:void 0}),h6){let e=[...bt.filter(e=>e.isMesh&&!this.hands.some(t=>t.f===e||t.u===e)),...this.g.children.slice(xt)],t=new Set([at,this.lever,this.tree,...this.wip,...this.hands.flatMap(e=>[e.f,e.u]),...e]);for(let t of e)t.position.x+=m6.mx;for(let e of this.hands)e.sh.x+=m6.mx,e.e.x+=m6.mx;for(let e of[...this.g.children])t.has(e)||e.isLight||e.material===this.glassM||e.type.startsWith(`Object3D`)||this.g.remove(e);for(let e of[...at.children])e!==this.wheel&&!this.hands.some(t=>t.g.parent===e)&&at.remove(e);this.wheel.clear(),this.lever.clear(),this.hot.length=0,this.mirrors.length=0,this.dash.position.x+=m6.mx}this.scal([_,v]),this.ready=h6?this.model(r,_):Promise.resolve();for(let e=0;e<2;e++){let e=new ah(0xffffff,0);e.castShadow=!0,e.shadow.mapSize.setScalar(H?1024:2048);let t=e.shadow.camera;t.left=t.bottom=-1.4,t.right=t.top=1.4,t.near=.1,t.far=8,e.shadow.bias=-8e-4,e.shadow.normalBias=.005,e.shadow.radius=3,e.shadow.autoUpdate=!1,e.shadow.needsUpdate=!0,e.target.position.set(0,.95,-.1),this.g.add(e,e.target),this.lights.push(e)}this.bounce.position.set(0,1.35,-1.05),this.g.add(this.bounce,new pm(9414344,1578e3,.05))}wsk=[];RK=.186;LH=.215;async model(e,t){let n=await g6(),{sy:r,sz:i}=m6,a=(e,t)=>new Float32Array(n.d,n.at+e,t),o=await Promise.all(n.tex.map(async e=>{let t=new lr(await createImageBitmap(new Blob([new Uint8Array(n.d,n.at+e.o,e.n)],{type:`image/webp`}),{premultiplyAlpha:`none`}));return t.flipY=!1,t.colorSpace=gt,t.wrapS=t.wrapT=fu,t.anisotropy=8,t.needsUpdate=!0,t})),s=new q(n.dzwig[0],n.dzwig[1]+r-.13,n.dzwig[2]+i);this.lever.position.copy(s),this.LH=.13;let c=this.wheel.parent;c.position.set(n.kier.c[0],n.kier.c[1]+r,n.kier.c[2]+i),c.rotation.x=-n.kier.kat,this.RK=n.kier.r-.0145;let l=[9,-9];for(let e of n.cz)if(e.r===`bok`){let t=a(e.p,e.nv*3);for(let e=1;e<t.length;e+=3)l=[Math.min(l[0],t[e]),Math.max(l[1],t[e])]}let u=new Map,d=(n,r,i,a)=>{let s=n+r+i+a,c=u.get(s);if(c)return c;let l=r>=0?o[r]:null,d={side:2};l&&(d.map=l);let f=0xffffff;if(n===`lakier`)c=t;else if(n===`zegar`){let e=new ds({map:l,side:2,color:new z(1.1,.62,.34)});this.back.push({m:e,c:e.color.clone()}),c=e}else if(n===`znak`||n===`nitka`)c=new tp({...d,roughness:.7,transparent:n===`znak`||r===3,alphaTest:.3});else if(n===`chrom`)c=new tp({color:9211796,metalness:.9,roughness:.22,side:2});else if(n===`metal`)c=new tp({...d,color:l?f:5592923,metalness:.5,roughness:.4});else if(n===`wieniec`)c=e(f,.5,20,.3,d);else if(n===`skora`)c=e(f,.44,9,.7,d);else if(n===`sufit`)c=e(l?f:1184276,.95,5,.6,d);else if(n===`dywan`)c=e(f,1,5,.9,d);else if(n===`czern`)c=e(l?f:789517,.62,24,.25,d);else{let t=e(f,.54,18,.4,d);i&&(t.emissiveMap=l,t.emissive.setRGB(.55,.27,.1),this.back.push({m:{color:t.emissive},c:t.emissive.clone()})),c=t}return u.set(s,c),c};for(let e of n.cz){let t=a(e.p,e.nv*3).slice(),o=a(e.u,e.nv*2).slice(),c=e.gr===`kier`?[0,0,0]:e.gr===`dzwig`?[-s.x,r-s.y,i-s.z]:[0,r,i],u=e.r===`lustro`;if(e.r===`bok`)for(let n=0;n<e.nv;n++)o[n*2]=t[n*3+2]+i+5,o[n*2+1]=.965+(t[n*3+1]-l[0])/(l[1]-l[0])*.4;for(let e=0;e<t.length;e++)t[e]+=c[e%3];let f=new So;f.setAttribute(`position`,new ao(t,3)),f.setAttribute(`normal`,new ao(new Int8Array(n.d,n.at+e.n,e.nv*4),4,!0)),f.setAttribute(`uv`,new ao(o,2)),f.setIndex(new ao(new Uint32Array(n.d,n.at+e.i,e.ni),1));{let e=f.index.array,n=f.attributes.normal;for(let r=0;r<e.length;r+=3){let[i,a,o]=[e[r]*3,e[r+1]*3,e[r+2]*3],s=t[a]-t[i],c=t[a+1]-t[i+1],l=t[a+2]-t[i+2],u=t[o]-t[i],d=t[o+1]-t[i+1],f=t[o+2]-t[i+2],p=t=>n.getComponent(e[r],t)+n.getComponent(e[r+1],t)+n.getComponent(e[r+2],t);if((c*f-l*d)*p(0)+(l*u-s*f)*p(1)+(s*d-c*u)*p(2)<0){let t=e[r+1];e[r+1]=e[r+2],e[r+2]=t}}}if(u){f.computeBoundingBox();let n=f.boundingBox.getCenter(new q);for(let r=0;r<e.nv;r++)o[r*2]=t[r*3]-n.x,o[r*2+1]=t[r*3+1]-n.y;this.addMirror(f,e.str===2),e.str===2&&this.tree.position.set(n.x,f.boundingBox.min.y-.004,n.z);continue}let p=e.r===`bok`||e.r===`tyl`,m=new nc(f,e.r===`bok`?this.sideM:e.r===`tyl`?this.rearM:d(e.r===`skora`&&e.gr!==`stale`?`wieniec`:e.r,e.T,e.sw,e.kol));p?m.renderOrder=e.r===`bok`?4:3:m.castShadow=m.receiveShadow=e.r!==`zegar`,(e.gr===`kier`?this.wheel:e.gr===`dzwig`?this.lever:this.g).add(m)}let f=Math.PI/180,p=new ds({color:new z(2.2,.5,.16)}),m=new tp({color:526346,roughness:.5});this.back.push({m:p,c:p.color.clone()});let h=[e=>247.5-Math.abs(e.fwd)*3.6*1.125,e=>194-e.rpm*.026,e=>42+U(e.dist/9e4+.3)*96,()=>136-this.st.warm*90];n.tarcze.forEach((e,t)=>{let n=new q(...e.dv);n.y<0&&n.negate();let a=n.length();n.normalize();let o=new q(1,0,0),s=o.clone().cross(n),c=new _i;c.position.set(e.c[0],e.c[1]+r,e.c[2]+i).addScaledVector(s,.0022),c.quaternion.setFromRotationMatrix(new R().makeBasis(o,n,s)),this.g.add(c);let l=new _i,u=a*(t>1?.72:.84),d=new od;d.moveTo(-a*.16,-.0011),d.lineTo(u,-4e-4),d.lineTo(u,4e-4),d.lineTo(-a*.16,.0011),l.add(new nc(new hf(d),p)),l.position.z=.0024,c.add(l);let g=new nc(new lu(a*.13,a*.15,.004,28).rotateX(Math.PI/2),m);g.position.z=.003,c.add(g),this.wsk.push(e=>{l.rotation.z=h[t](e)*f})});{let e=n.tarcze[0].c,t=n.tarcze[1].c;this.dash.position.set((e[0]+t[0])/2,e[1]+r+.035,e[2]+i+.06)}let g=(e,t,n,r=.03)=>this.hot.push({act:e,name:t,p:n,r}),_=(e,t=0)=>new q(n.punkty[e][0]+t,n.punkty[e][1]+r,n.punkty[e][2]+i),v=c.position;g(`radio`,`Radio: włącz / wyłącz`,_(`radio`)),g(`prev`,`Poprzedni utwór`,_(`radio`,-.055),.024),g(`next`,`Następny utwór`,_(`radio`,.055),.024),g(`hazard`,`Światła awaryjne`,_(`hazard`),.02),g(`defog`,`Ogrzewanie tylnej szyby`,_(`defog`),.018),g(`beam`,`Światła drogowe`,new q(v.x-.15,v.y+.02,v.z-.08),.035),g(`wiper`,`Wycieraczki`,new q(v.x+.15,v.y+.02,v.z-.08),.035),g(`dim`,`Jasność zegarów`,new q(v.x,v.y+.07,v.z-.2),.05),this.g.updateMatrixWorld(!0)}scal(e){let t=new Set([this.lever,this.tree,this.wheel,this.wheel.parent,...this.wip,...this.needles,...this.btns.map(e=>e.o),...Object.values(this.knobs),...Object.values(this.stalk),...Object.values(this.tell),...this.hands.flatMap(e=>[e.g,e.f,e.u]),...this.mirrors.map(e=>e.mesh)]),n=new Map;this.g.updateMatrixWorld(!0);let r=i=>{if(t.has(i))return;for(let e of i.children)r(e);let a=i.material;if(!i.isMesh||i.isInstancedMesh||!a?.isMeshStandardMaterial||a.transparent||e.includes(a)||!i.visible||!i.frustumCulled||i.renderOrder||i.children.length)return;let o=a.uuid+i.castShadow;n.has(o)?n.get(o).push(i):n.set(o,[i])};r(this.g);let i=this.g.matrixWorld.clone().invert();for(let e of n.values()){if(e.length<2)continue;let t=i4(e.map(e=>{let t=e.geometry.clone().applyMatrix4(i.clone().multiply(e.matrixWorld));for(let e of Object.keys(t.attributes))[`position`,`normal`,`uv`].includes(e)||t.deleteAttribute(e);let n=t.attributes.position.count;return t.attributes.uv||t.setAttribute(`uv`,new ao(new Float32Array(n*2),2)),t.index||t.setIndex(Array.from({length:n},(e,t)=>t)),t}));if(!t)continue;for(let t of e)t.removeFromParent();let n=new nc(t,e[0].material);n.castShadow=n.receiveShadow=e[0].castShadow,this.g.add(n)}H&&this.g.traverse(e=>{e.isMesh&&e.castShadow&&(e.geometry.computeBoundingSphere(),e.geometry.boundingSphere.radius<.045&&(e.castShadow=!1))})}lampM;rounded(e,t,n){let r=new od;return r.moveTo(-e+n,-t),r.lineTo(e-n,-t),r.quadraticCurveTo(e,-t,e,-t+n),r.lineTo(e,t-n),r.quadraticCurveTo(e,t,e-n,t),r.lineTo(-e+n,t),r.quadraticCurveTo(-e,t,-e,t-n),r.lineTo(-e,-t+n),r.quadraticCurveTo(-e,-t,-e+n,-t),new hf(r,10)}sleeve(e,t,n,r){let i=new lu(e,t,n,H?20:40,H?36:64,!0).translate(0,n/2,0),a=i.attributes.position;for(let e=0;e<a.count;e++){let t=a.getY(e)/n,i=a.getX(e),o=a.getZ(e),s=Math.atan2(o,i),c=1+r*(Math.sin(t*31+Math.sin(s*2+t*5)*1.9)*.9+Math.sin(t*57+s*2)*.45+Math.sin(s*3+t*9)*.5)-(r?.16*Math.exp(-(1-t)*30)-.05*Math.exp(-(((1-t)*14-1)**2)):0);a.setX(e,i*c),a.setZ(e,o*c)}return i.computeVertexNormals(),i}roundel(){return lb(256,256,e=>{e.fillStyle=`#0c0c0e`,e.beginPath(),e.arc(128,128,126,0,7),e.fill(),e.strokeStyle=`#cfd3d8`,e.lineWidth=6,e.beginPath(),e.arc(128,128,122,0,7),e.stroke();for(let t=0;t<4;t++)e.fillStyle=t%2?`#e8ebee`:`#1c69b4`,e.beginPath(),e.moveTo(128,128),e.arc(128,128,76,t*Math.PI/2+Math.PI,t*Math.PI/2+Math.PI*1.5),e.fill();e.beginPath(),e.arc(128,128,78,0,7),e.stroke(),e.fillStyle=`#fff`,e.font=`bold 38px Arial`,e.textAlign=`center`,e.textBaseline=`middle`;for(let[t,n]of[[`B`,-.62],[`M`,0],[`W`,.62]])e.save(),e.translate(128,128),e.rotate(n),e.fillText(t,0,-99),e.restore()})}addMirror(e,t){e.computeBoundingBox();let n=e.boundingBox.getCenter(new q),r=e.attributes.position,i=Array.from({length:r.count},(e,t)=>new q().fromBufferAttribute(r,t));e.attributes.uv;let a=new Ef({uniforms:{tM:{value:null},uM:{value:new R},uW:{value:t?1.75:1.3},uD:{value:+!t},uSnow:this.snow},side:2,vertexShader:`varying vec4 vQ;varying vec2 vL;uniform mat4 uM;void main(){vQ=uM*vec4(position,1.);vL=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec4 vQ;varying vec2 vL;uniform sampler2D tM;uniform float uW,uD,uSnow;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){vec2 u=vQ.xy/vQ.w,o=vec2(0.);float rim=0.;if(uD>.5){for(int k=0;k<2;k++){float cs=k==0?.0125:.0052;vec2 g=vL/cs+float(k)*7.3,id=floor(g);float r=h(id);vec2 d=fract(g)-.5-.5*(vec2(h(id+3.1),h(id+5.7))-.5);d.y*=1.-.25*step(0.,d.y);float R=.07+.15*h(id+9.)*h(id+2.),l=length(d);if(r>(k==0?.62:.7)&&l<R){o=-d*(k==0?.55:.35);rim=smoothstep(R*.35,R,l)*(d.y>0.?1.:.45)-.5*smoothstep(R*.5,0.,length(d-vec2(-.3,-.45)*R));}}}
       u=.5+(u-.5)*uW+o;vec3 c=textureLod(tM,u,0.).rgb;c=c*mix(1.7,1.4,uD)*vec3(.96,.99,1.);c*=1.-.62*rim;if(uD>.5){float e=smoothstep(-.02-.012*uSnow,-.058,vL.y)+smoothstep(.09,.106,abs(vL.x))*.5;float s=smoothstep(.55,.85,n2(vL*120.)*.5+n2(vL*400.)*.3+e*.45)*uSnow;c=mix(c,c*.7+vec3(.01,.012,.016),s*.8);}gl_FragColor=vec4(c,1.);}`}),o=new nc(e,a);this.g.add(o),this.mirrors.push({mesh:o,c:n,n:new q,pts:i,cam:new Tm(30,2,.3,300),tgt:t?new q(0,.95,14):new q(Math.sign(n.x)*2.4,.7,16),m:a,wide:t?1.75:1.3})}aimMirrors(e){for(let t of this.mirrors){let n=e.clone().sub(t.c).normalize(),r=t.tgt.clone().sub(t.c).normalize();t.n.copy(n).add(r).normalize();let i=e.clone().sub(t.c).dot(t.n),a=e.clone().addScaledVector(t.n,-2*i),o=t.cam;o.position.copy(a),o.up.set(0,1,0),o.lookAt(t.c),o.updateMatrixWorld();let s=o.matrixWorld.clone().invert(),c=new q,l=0,u=0,d=9;for(let e of t.pts)c.copy(e).applyMatrix4(s),l=Math.max(l,Math.abs(c.x/c.z)),u=Math.max(u,Math.abs(c.y/c.z)),d=Math.min(d,-c.z);o.near=d*.98,o.far=340,o.fov=2*Math.atan(u*1.04*t.wide)*180/Math.PI,o.aspect=l/u,o.updateProjectionMatrix(),t.m.uniforms.uM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse)}}makeGlass(){return new Ef({transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:204,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{tS:{value:null},tB:{value:null},tD:{value:null},tC:{value:null},uRes:{value:new I(1,1)},uTime:{value:0},uSide:{value:0},uP1:{value:cb.p1},uP2:{value:cb.p2},uSp:{value:0},uV:{value:0},uGl:{value:new z(0)}},vertexShader:`varying vec2 vG;void main(){vG=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 vG;uniform sampler2D tS,tB,tD,tC;uniform vec2 uRes,uP1,uP2;uniform vec3 uGl;uniform float uTime,uSide,uSp,uV;
      float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      vec2 ro(vec2 p){return vec2(p.x*.8-p.y*.6,p.x*.6+p.y*.8);}
      // wysokosc sniegu na szkle w punkcie p (metry)
      float hs(vec2 p){if(uSide<.5){vec4 c=textureLod(tC,vec2((p.x-(${o6.toFixed(2)}))/${i6.toFixed(2)},p.y/${a6.toFixed(2)}),0.);return c.r+c.a;}
       float e=smoothstep(1.0,.955,p.y)*.8+smoothstep(1.32,1.38,p.y)*.65;return textureLod(tC,vec2(fract((p.x-4.2)/${i6.toFixed(2)}),(p.y-.85)/${a6.toFixed(2)}),0.).r*.7+(e>0.?max(0.,e*(.35+n2(ro(p)*26.)*.65+n2(ro(ro(p))*71.)*.4)-.42)*1.3:0.);}
      void main(){vec2 uv=gl_FragCoord.xy/uRes,p=vG;vec3 so=texture2D(tB,uv).rgb;vec2 nn=vec2(0.);float a=0.,z=1.,wet=0.,tr=0.;
       if(uSide<.5){vec2 q=vec2((p.x-(${o6.toFixed(2)}))/${i6.toFixed(2)},p.y/${a6.toFixed(2)});vec4 d=texture2D(tD,q);a=smoothstep(.35,.8,d.a);nn=(d.rg/max(d.a,.01)*2.-1.);z=d.b/max(d.a,.01);vec2 c=texture2D(tC,q).gb;wet=c.x;tr=c.y;}
       else{ // szyby boczne: ta sama fizyka, ped powietrza spycha krople do tylu
        vec2 q=vec2(fract((p.x-4.2)/${i6.toFixed(2)}),(p.y-.85)/${a6.toFixed(2)});vec4 d=textureLod(tD,q,0.);a=smoothstep(.35,.8,d.a);nn=d.rg/max(d.a,.01)*2.-1.;z=d.b/max(d.a,.01);}
       float sz=uSide>.5?.035:.075;vec2 off=-nn*(1.35-z)*sz;vec3 ref=textureLod(tS,clamp(uv+off*vec2(1.,1.4),.002,.998),0.).rgb,bl=texture2D(tB,clamp(uv+off*.8,.002,.998)).rgb;float rim=smoothstep(.55,1.,length(nn));
       vec3 c=mix(ref,bl,.4)*1.08;c*=1.-.6*rim*rim;c+=(bl*1.5+uGl*.04)*smoothstep(.36,.0,length(nn-vec2(-.35,.42)))*(uSide>.5?.45:.7);
       float sm=wet*.02;
       // osad z soli i blota: tylko tam, gdzie pioro nie dochodzi
       float dirt=0.;if(uSide<.5){vec2 q1=p-uP1,q2=p-uP2;float r1=length(q1),r2=length(q2),a1=atan(q1.y,q1.x)-${l6.z}/r1,a2=atan(q2.y,q2.x)-${l6.z}/r2;const float RO=${l6.do.toFixed(3)},RI=${l6.od.toFixed(3)},A0=${cb.a0.toFixed(3)},A1=${cb.a1.toFixed(3)};
        #define LUK(r,a) (smoothstep(RO+.006,RO-.004,r)*smoothstep(RI-.01,RI+.01,r)*smoothstep(A0-.02,A0,a)*smoothstep(A1+.012,A1,a))
        #define OBW(r,a) (exp(-pow((r-RO-.006)*55.,2.))*step(A0,a)*step(a,A1))
        float w1=LUK(r1,a1),w2=LUK(r2,a2),out_=1.-max(w1,w2),edgeL=max(OBW(r1,a1),OBW(r2,a2));dirt=out_*(.05+.1*n2(p*7.)+.1*smoothstep(.5,.9,n2(p*vec2(60.,22.)))+.1*edgeL*n2(p*40.)+.05*n2(ro(p)*90.)*n2(p*18.))*(.25+.75*smoothstep(.05,.18,p.y));}else dirt=.018+.03*n2(p*9.)+.05*smoothstep(1.06,.96,p.y);
       float al=a*.97;vec3 o=al<.01?so*1.05:c;float A=max(al,sm);
       // smugi wody za piorem: cienkie linie wzdluz luku, najmocniejsze tuz za guma, potem rwa sie i znikaja
       if(tr>.01&&tr<1.01&&al<.5){vec2 d1=p-uP1,d2=p-uP2;float l1=length(d1);bool one=l1<${l6.do.toFixed(3)}&&l1>${l6.od.toFixed(3)}&&atan(d1.y,d1.x)-${l6.z}/l1<${cb.a1.toFixed(3)};vec2 dv=one?d1:d2;float r=length(dv),s=atan(dv.y,dv.x)*r;vec2 rd=dv/r;
        float w0=n2(vec2(r*250.,s*5.))*.6+n2(vec2(r*610.,s*9.+7.))*.4,w1=n2(vec2(r*250.+.35,s*5.))*.6+n2(vec2(r*610.+.85,s*9.+7.))*.4;float br=mix(n2(vec2(r*300.,s*150.)),1.,smoothstep(.25,.75,tr));
        float k=smoothstep(.56+.2*(1.-tr),.8+.1*(1.-tr),w0)*tr*sqrt(tr)*br*smoothstep(1.,.97,tr)*smoothstep(.09,.2,p.y); /* nizej za szyba jest maska, ktorej nie ma w tS: smugi swiecilyby jasna droga */ vec3 wc=textureLod(tS,clamp(uv+rd*(w1-w0)*.016,.002,.998),0.).rgb*.92+bl*.2+uGl*.015;wc=min(wc,textureLod(tS,uv,0.).rgb*1.35+vec3(.001));o=mix(o,wc,k/max(max(A,k),.001));A=max(A,k*.5);}
       if(al<.5){vec3 dc=bl*.75+uGl*.03+vec3(.0004,.00036,.0003);o=mix(o,dc,dirt/max(A+dirt,.0001));A=max(A,dirt);}// snieg: grubosc -> normalna -> swiatlo; cienkie brzegi sa mokre i zalamuja obraz, srodek przepuszcza malo swiatla
       float H=hs(p);if(H>.006){vec2 g=vec2(hs(p+vec2(.0012,0.))-H,hs(p+vec2(0.,.0012))-H)/.0012,pr=ro(p);float g1=n2(pr*430.),gr=g1*.55+n2(ro(pr)*1100.)*.45;vec2 N=-g*.009+(vec2(g1,n2(pr*430.+17.))-.5)*.6*min(1.,H*3.);N/=sqrt(1.+dot(N,N));
        float th=smoothstep(.07,.36,H*(.75+.5*gr)),we=smoothstep(.008,.06,H)*(1.-th);vec3 L1=textureLod(tB,clamp(uv+N*vec2(.05,.08)+vec2(0.,.02),.002,.998),0.).rgb;
        vec3 fc=(mix(so,L1,.65)*(.75+.6*exp(-H*1.6))+uGl*.11*(.75+.5*N.y)+vec3(.001))*(.84+.32*gr)*(1.+.35*N.y),rc=textureLod(tS,clamp(uv+N*.03,.002,.998),0.).rgb*.93+L1*.3*smoothstep(.45,.9,N.y);
        float As=max(th*.95,we*.6),Ao=As+A*(1.-As);o=(mix(rc,fc,th)*As+o*A*(1.-As))/max(Ao,.001);A=Ao;}
       gl_FragColor=vec4(o,A);}`})}drawGauges(e){e.fillStyle=`#010101`,e.fillRect(0,0,2048,640);let t=(t,n,r,i,a,o,s=99,c=4.712,l=2.356,u=42)=>{let d=e.createRadialGradient(t,n,r*.1,t,n,r);d.addColorStop(0,`#1c0502`),d.addColorStop(.8,`#170402`),d.addColorStop(.97,`#2c0803`),d.addColorStop(1,`#0a0201`),e.fillStyle=d,e.beginPath(),e.arc(t,n,r,0,7),e.fill(),e.textAlign=`center`,e.textBaseline=`middle`;for(let d=0;d<=i;d++){let f=l+d/i*c,p=d%o===0;e.strokeStyle=d>=s?`#ff1c0a`:`#ffa877`,e.lineWidth=p?r*.034:r*.016,e.beginPath(),e.moveTo(t+Math.cos(f)*r*.95,n+Math.sin(f)*r*.95),e.lineTo(t+Math.cos(f)*r*(p?.8:.87),n+Math.sin(f)*r*(p?.8:.87)),e.stroke();let m=a(d);m&&(e.fillStyle=`#ffbe98`,e.font=`bold ${u}px Arial`,e.fillText(m,t+Math.cos(f)*r*.64,n+Math.sin(f)*r*.64))}};t(725,318,258,48,e=>e%4==0&&e?String(e*5):``,4,99,4.712,2.356,33),t(1325,318,258,28,e=>e%4==0?String(e/4):``,4,25,4.712,2.356,46),t(318,428,110,4,()=>``,2,99,2,3.712),t(1732,428,110,4,()=>``,2,99,2,3.712),e.lineCap=`butt`;for(let[t,n,r,i,a,o,s]of[[1325,318,226,.785-.6,.785,38,`#e8200c`],[1732,428,92,5.4,5.71,26,`#ff2410`],[1732,428,92,3.712,4,26,`#8fb4ff`],[318,428,92,3.712,3.95,26,`#ff5a2a`]])e.strokeStyle=s,e.lineWidth=o,e.beginPath(),e.arc(t,n,r,i,a),e.stroke();e.strokeStyle=e.fillStyle=`#ffa877`;for(let t=0;t<=20;t++){let n=.75+t/20*1.64,r=t%5?226:216;e.lineWidth=t%5?3:6,e.beginPath(),e.moveTo(1325+Math.cos(n)*r,318+Math.sin(n)*r),e.lineTo(1325+Math.cos(n)*244,318+Math.sin(n)*244),e.stroke()}e.font=`bold 24px Arial`,e.fillText(`km/h`,725,470),e.fillText(`1/min`,1325,210),e.fillText(`x 1000`,1325,238),e.fillText(`l/100 km`,1325,505),e.font=`38px Segoe UI Symbol`,e.fillText(`⛽`,318,490),e.fillText(`🌡`,1732,490)}drawLcd(e,t,n,r){let i=this.st,a=i.page===2,o=[e,t,n,i.page,i.msgT>0?i.msg:``,i.on,i.page===1?Math.floor(i.secs):0,a?Math.floor(r.loc.s):0].join(`|`);if(o===this.lcdKey)return;this.lcdKey=o;let s=this.lcd.c.getContext(`2d`),c=`#dfe9f6`,l=`#ff7a2c`,u=1024;s.fillStyle=`#06080b`,s.fillRect(0,0,u,384),s.textBaseline=`middle`;let d=(e,t,n,r,i=`left`,a=c)=>{s.fillStyle=a,s.font=r,s.textAlign=i,s.fillText(e,t,n)};if(i.msgT>0)d(i.msg,u/2,192,`bold 92px Arial`,`center`),this.lcd.t.needsUpdate=!0;else{if(d(t,994,44,`bold 52px Consolas`,`right`,l),d([`RADIO`,`PODRÓŻ`,`NAWIGACJA`][i.page],30,44,`bold 46px Arial`,`left`,l),s.fillStyle=l,s.fillRect(0,82,u,4),i.page===0){if(d(i.on?e.slice(0,20):`WYŁĄCZONE`,30,158,`bold 82px Arial`),i.on){d(`FM `+[`98.6`,`102.4`,`89.1`][i.track%3||0]+` MHz`,30,236,`48px Arial`,`left`,l);for(let e=0;e<34;e++){let t=6+(Math.sin(e*7.3+n*1.9)+1)*.5*78*!!n*(1-e/70);s.fillStyle=e>28?`#ff4a20`:c,s.fillRect(30+e*28.5,366-t,21,t)}}}else if(i.page===1){let e=i.metres/1e3,t=i.secs>3?i.metres/i.secs*3.6:0;[[`Dystans`,e.toFixed(2)+` km`],[`Średnia`,t.toFixed(0)+` km/h`],[`Najszybciej`,i.vmax.toFixed(0)+` km/h`],[`Na dworze`,`−27 °C`]].forEach(([e,t],n)=>{d(e,30,128+n*68,`46px Arial`,`left`,l),d(t,994,128+n*68,`bold 56px Consolas`,`right`)})}else if(this.road){let e=this.road,t=e.at(r.loc.s),n=Math.sin(t.h),i=Math.cos(t.h);s.save(),s.beginPath(),s.rect(0,88,u,296),s.clip(),s.lineCap=s.lineJoin=`round`;for(let[a,o]of[[40,`#5a2408`],[22,c]]){s.strokeStyle=o,s.lineWidth=a,s.beginPath();for(let a=-40;a<330;a+=6){if(r.loc.s+a<0)continue;let o=e.at(r.loc.s+a),c=o.x-t.x,l=o.z-t.z;s.lineTo(380+(c*i+l*n)*1.15,340-(c*n-l*i)*1.15)}s.stroke()}s.restore(),s.fillStyle=`#fff`,s.beginPath(),s.moveTo(380,312),s.lineTo(398,356),s.lineTo(380,346),s.lineTo(362,356),s.fill();let a=e.nextTurn(r.loc.s);if(a){let e=Math.max(0,a.s0-r.loc.s);d(a.dir>0?`↱`:`↰`,860,180,`bold 130px "Segoe UI Symbol"`,`center`),d(e>5?Math.round(e/10)*10+` m`:`TERAZ`,860,285,`bold 64px Arial`,`center`),d(a.speed+` km/h`,860,348,`46px Arial`,`center`,l)}}this.lcd.t.needsUpdate=!0}}drawOdo(e){let t=248613+Math.floor(e.dist/1e3),n=t+[`R`,`N`,`1`,`2`,`3`,`4`,`5`][e.gear]+Math.floor(e.dist/100);if(n===this.odKey)return;this.odKey=n;let r=this.ods.c.getContext(`2d`);r.fillStyle=`#170402`,r.fillRect(0,0,512,384),r.textBaseline=`middle`,r.textAlign=`center`;let i=(e,t,n)=>{[...e].forEach((i,a)=>{let o=256+(a-(e.length-1)/2)*n;r.fillStyle=`#050101`,r.fillRect(o-n*.46,t-42,n*.92,84),r.fillStyle=`#ffb48a`,r.font=`bold 66px Consolas`,r.fillText(i,o,t+4)})};i(String(t),56,62),i((e.dist/1e3%1e3).toFixed(1).replace(`.`,``).padStart(4,`0`),328,62),this.ods.t.needsUpdate=!0}resize(e,t){for(let n of[this.glassM,this.sideM])n.uniforms.uRes.value.set(e,t)}textures(e,t,n,r,i,a){for(let o of[this.glassM,this.sideM]){let s=o.uniforms,c=o===this.sideM;s.tS.value=e,s.tB.value=t,s.tD.value=c?i:n,s.tC.value=c?a:r}}tint(e){this.rearM.uniforms.uGl.value.copy(e),this.glassM.uniforms.uGl.value.copy(e),this.sideM.uniforms.uGl.value.copy(e)}update(e,t,n,r,i,a){let o=t.kmh/3.6;{let n=-t.steer*7.6,r=Math.ceil(e/.008),i=e/r;for(let e=0;e<r;e++)this.rv+=((n-this.rot)*190-this.rv*25)*i,this.rot+=this.rv*i}this.wheel.rotation.z=this.rot,this.shiftA=s4(this.shiftA,+(t.shiftT>.02&&!t.auto),12,e),this.g.updateMatrixWorld();let s=new R().copy(this.g.matrixWorld).invert(),c=this.RK;for(let t of this.hands){let n=this.rot*t.s,r=this.hands.find(e=>e!==t),i=!r||r.tr<0,a=t.grip+n,o=0;if(t.tr<0){let e=NaN;a>1.5?e=-.75:a<-1.35?e=.95:Math.abs(this.rot)<.35&&Math.abs(this.rv)<.5&&Math.abs(a-sb)>.28&&(e=sb),!Number.isNaN(e)&&i?(t.tr=0,t.a0=a,t.a1=e):a=U(a,-1.75,2.1)}if(t.tr>=0){t.tr+=e/.3;let r=G(0,1,t.tr);a=W(t.a0,t.a1,r),o=Math.sin(Math.min(1,t.tr)*Math.PI),t.grip=a-n,t.tr>=1&&(t.tr=-1)}t.g.position.set(Math.cos(a)*(c+o*.012),Math.sin(a)*(c+o*.012),o*.075),t.g.rotation.set(0,0,0),t.g.rotateZ(a-Math.PI/2);{let e=t.g.parent.worldToLocal(this.g.localToWorld(t.e.clone())).sub(t.g.position),n=e.x*Math.cos(a)+e.y*Math.sin(a),r=e.x*Math.sin(a)-e.y*Math.cos(a);t.g.rotateY(U(Math.atan2(r,e.z)*.75,-.42,.42)),t.g.rotateX(U(Math.atan2(-n,e.z)-.25,-.85,.3))}if(t.s>0&&this.shiftA>.01){let e=t.g.parent.worldToLocal(this.lever.localToWorld(new q(0,this.LH,0)));t.g.position.lerp(e,this.shiftA)}t.g.updateWorldMatrix(!0,!1);let l=new q(0,-.022,.108).applyMatrix4(t.g.matrixWorld).applyMatrix4(s),u=t.sh,d=u.clone().sub(l),f=Math.min(d.length(),.575),p=U((.0841+f*f-.0961)/(.58*f),-1,1),m=d.clone().normalize(),h=new q(t.s*1.15,-1,.1);h.addScaledVector(m,-h.dot(m)).normalize();let g=l.clone().addScaledVector(m,.29*p).addScaledVector(h,.29*Math.sqrt(1-p*p));t.e.copy(g);let _=(e,t,n)=>{let r=n.clone().sub(t),i=r.length();e.position.copy(t),e.quaternion.setFromUnitVectors(new q(0,1,0),r.divideScalar(i)),e.scale.set(1,i+.02,1)};_(t.f,g,l),_(t.u,u,g)}for(let e of this.wsk)e(t);let l=(e,t,n=4.712,r=2.356)=>{this.needles[e].rotation.z=-(r+U(t,0,1)*n)};l(0,Math.abs(t.fwd)*3.6/240),l(1,t.rpm/7e3+(Math.random()-.5)*.002),l(2,.68-t.dist/9e4,2,3.712);let u=this.st;u.warm=Math.min(.5,u.warm+e*.006),l(3,.06+u.warm*.88,2,3.712),this.lever.rotation.z=s4(this.lever.rotation.z,[-.2,0,.18,.18,0,0,-.18][t.gear]||0,12,e),this.lever.rotation.x=s4(this.lever.rotation.x,[.16,0,-.16,.16,-.16,.16,-.16][t.gear]||0,12,e);let d={seat:u.seat/3,defog:+u.defog,hazard:+a.blink,dsc:+!u.dsc,lamp:+u.lamp,ac:+u.ac,max:+u.max,rec:+u.rec};for(let t of this.btns)if(t.t=Math.max(0,t.t-e),t.o.position.z=s4(t.o.position.z,t.z-(t.t>0?.0028:0),45,e),t.led){let e=d[t.act]||0;t.led.color.setRGB(.05+e*1.9,.012+e*(t.act===`hazard`?.15:.75),.006+e*.06)}let f=(t,n)=>{this.knobs[t].rotation.z=s4(this.knobs[t].rotation.z,n,14,e)};f(`temp`,-(u.temp-21)/5*2.3),f(`fan`,2.3-u.fan/6*4.6),f(`dir`,2.3-u.dir/3*4.6),f(`vol`,2.3-u.vol/10*4.6),f(`lights`,a.low?-.8:.5),this.stalk.beam.rotation.x=s4(this.stalk.beam.rotation.x,a.high?-.12:0,16,e),this.stalk.wiper.rotation.z=s4(this.stalk.wiper.rotation.z,this.wipeOn?-.05:0,16,e),u.msgT=Math.max(0,u.msgT-e),this.lamp.intensity=s4(this.lamp.intensity,u.lamp?1.1:0,9,e),this.lamp.visible=u.lamp||this.lamp.intensity>.01,this.lamp.shadow.needsUpdate=this.lamp.visible;{let t=this.dimK=s4(this.dimK,[.8,.3,0][u.dim],8,e);for(let e of this.back)e.m.color.copy(e.c).multiplyScalar(t);this.dash.intensity=.007*t,this.glow.intensity=.003*t}this.lampM.color.setHex(u.lamp?0xfff0d8:1380364);let p=this.rearM.uniforms;p.uA.value=U(p.uA.value+e*(u.defog?-.05:o>3?.002:.004),0,1),this.drawOdo(t),this.tell.high.visible=a.high&&a.low,this.tell.low.visible=a.low,this.tell.l.visible=this.tell.r.visible=a.blink,this.tell.hand.visible=t.hand>.5,this.tell.dsc.visible=!u.dsc||Math.max(t.slip[2],t.slip[3])>2.2&&o>1&&n*5%1<.5;let m=this.auto>.5?1.3:W(2.7,1.5,U(o/24));(this.wipeOn||this.wipeT<1.25)&&(this.wipeT+=e,this.wipeT>m&&this.wipeOn&&(this.wipeT=0,this.auto=0)),this.wiping=this.wipeT<1.25;let h=.5-.5*Math.cos(Math.min(1,this.wipeT/1.25)*6.2832),g=this.wipeA=W(cb.a0,cb.a1,h);for(let t of[this.glassM,this.sideM])t.uniforms.uTime.value=n,t.uniforms.uSp.value+=o*e,t.uniforms.uV.value=o;[cb.p1,cb.p2].forEach((e,t)=>{let n=(t,n=0)=>rb(e.x+Math.cos(g)*t,e.y+Math.sin(g)*t,n),r=n(0),i=n(cb.len),a=n(.3,.5).sub(n(.3)).normalize(),o=i.clone().sub(r).normalize(),s=o.clone().cross(a).normalize(),c=s.clone().cross(o),l=this.wip[t];l.position.copy(r).addScaledVector(c,.001),h6&&l.scale.set(r.distanceTo(i)/cb.len,.85,.85),l.quaternion.setFromRotationMatrix(new R().makeBasis(o,c,s))});{let n=Math.max(1,Math.ceil(e/.006)),r=e/n,a=o>.5?(Math.random()-.5)*Math.min(9,o*.5):0;for(let e=0;e<n;e++)this.tv+=(-Math.sin(this.ta)*74-this.tv*.75+Math.cos(this.ta)*(t.ay*7.6+a))*r,this.ta=U(this.ta+this.tv*r,-1.35,1.35),this.tw+=(-Math.sin(this.tb)*74-this.tw*.75-Math.cos(this.tb)*t.ax*7.6+i)*r,this.tb=U(this.tb+this.tw*r,-1.35,.8),this.ts+=(-(this.tr-.35)*5-this.ts*.5+this.tv*.9+this.tw*.5+a*.5)*r,this.tr+=this.ts*r;this.tree.rotation.order=`ZXY`,this.tree.rotation.set(this.tb,this.tr,-this.ta)}let _=new Date;this.drawLcd(this.radioText,`${String(_.getHours()).padStart(2,`0`)}:${String(_.getMinutes()).padStart(2,`0`)}`,r,t)}};function db(e){let t=new Map,n=new Map,r=e.clone();return fb(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function fb(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)fb(e.children[r],t.children[r],n)}var pb=class extends am{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new bb(e)}),this.register(function(e){return new xb(e)}),this.register(function(e){return new Sb(e)}),this.register(function(e){return new i8(e)}),this.register(function(e){return new a8(e)}),this.register(function(e){return new o8(e)}),this.register(function(e){return new wb(e)}),this.register(function(e){return new Tb(e)}),this.register(function(e){return new Eb(e)}),this.register(function(e){return new e8(e)}),this.register(function(e){return new yb(e)}),this.register(function(e){return new t8(e)}),this.register(function(e){return new Cb(e)}),this.register(function(e){return new r8(e)}),this.register(function(e){return new n8(e)}),this.register(function(e){return new _b(e)}),this.register(function(e){return new s8(e,gb.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new s8(e,gb.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new c8(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=oh.extractUrlBase(e);a=oh.resolveURL(t,this.path)}else a=oh.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new cm(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===l8){try{a[gb.KHR_BINARY_GLTF]=new f8(e)}catch(e){r&&r(e);return}i=JSON.parse(a[gb.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new lx(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case gb.KHR_MATERIALS_UNLIT:a[t]=new vb;break;case gb.KHR_DRACO_MESH_COMPRESSION:a[t]=new p8(i,this.dracoLoader);break;case gb.KHR_TEXTURE_TRANSFORM:a[t]=new m8;break;case gb.KHR_MESH_QUANTIZATION:a[t]=new h8;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function mb(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function hb(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var gb={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},_b=class{constructor(e){this.parser=e,this.name=gb.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new z(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],_t);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new ah(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new nh(s),o.distance=c;break;case`spot`:o=new eh(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),rx(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},vb=class{constructor(){this.name=gb.KHR_MATERIALS_UNLIT}getMaterialType(){return ds}extendParams(e,t,n){let r=[];e.color=new z(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],_t),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,gt))}return Promise.all(r)}},yb=class{constructor(e){this.parser=e,this.name=gb.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=hb(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},bb=class{constructor(e){this.parser=e,this.name=gb.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return hb(this.parser,e,this.name)===null?null:np}extendMaterialParams(e,t){let n=hb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new I(e,e)}return Promise.all(r)}},xb=class{constructor(e){this.parser=e,this.name=gb.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return hb(this.parser,e,this.name)===null?null:np}extendMaterialParams(e,t){let n=hb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},Sb=class{constructor(e){this.parser=e,this.name=gb.KHR_MATERIALS_DISPERSION}getMaterialType(e){return hb(this.parser,e,this.name)===null?null:np}extendMaterialParams(e,t){let n=hb(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Cb=class{constructor(e){this.parser=e,this.name=gb.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return hb(this.parser,e,this.name)===null?null:np}extendMaterialParams(e,t){let n=hb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},wb=class{constructor(e){this.parser=e,this.name=gb.KHR_MATERIALS_SHEEN}getMaterialType(e){return hb(this.parser,e,this.name)===null?null:np}extendMaterialParams(e,t){let n=hb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new z(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],_t)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,gt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Tb=class{constructor(e){this.parser=e,this.name=gb.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return hb(this.parser,e,this.name)===null?null:np}extendMaterialParams(e,t){let n=hb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Eb=class{constructor(e){this.parser=e,this.name=gb.KHR_MATERIALS_VOLUME}getMaterialType(e){return hb(this.parser,e,this.name)===null?null:np}extendMaterialParams(e,t){let n=hb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new z().setRGB(i[0],i[1],i[2],_t),Promise.all(r)}},e8=class{constructor(e){this.parser=e,this.name=gb.KHR_MATERIALS_IOR}getMaterialType(e){return hb(this.parser,e,this.name)===null?null:np}extendMaterialParams(e,t){let n=hb(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},t8=class{constructor(e){this.parser=e,this.name=gb.KHR_MATERIALS_SPECULAR}getMaterialType(e){return hb(this.parser,e,this.name)===null?null:np}extendMaterialParams(e,t){let n=hb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new z().setRGB(i[0],i[1],i[2],_t),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,gt)),Promise.all(r)}},n8=class{constructor(e){this.parser=e,this.name=gb.EXT_MATERIALS_BUMP}getMaterialType(e){return hb(this.parser,e,this.name)===null?null:np}extendMaterialParams(e,t){let n=hb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},r8=class{constructor(e){this.parser=e,this.name=gb.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return hb(this.parser,e,this.name)===null?null:np}extendMaterialParams(e,t){let n=hb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},i8=class{constructor(e){this.parser=e,this.name=gb.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},a8=class{constructor(e){this.parser=e,this.name=gb.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},o8=class{constructor(e){this.parser=e,this.name=gb.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},s8=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},c8=class{constructor(e){this.name=gb.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==y8.TRIANGLES&&e.mode!==y8.TRIANGLE_STRIP&&e.mode!==y8.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new R,n=new L,a=new yn,s=new L(1,1,1),c=new el(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new yc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new So,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new yc(t.array,t.itemSize,t.normalized))}gi.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},l8=`glTF`,u8=12,d8={JSON:0x4e4f534a,BIN:5130562},f8=class{constructor(e){this.name=gb.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,u8),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==l8)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-u8,i=new DataView(e,u8),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===d8.JSON){let r=new Uint8Array(e,u8+a,t);this.content=n.decode(r)}else if(r===d8.BIN){let n=u8+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},p8=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=gb.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=w8[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=w8[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=b8[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,_t,n)})})}},m8=class{constructor(){this.name=gb.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},h8=class{constructor(){this.name=gb.KHR_MESH_QUANTIZATION}},g8=class extends lp{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},_8=new yn,v8=class extends g8{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return _8.fromArray(i).normalize().toArray(i),i}},y8={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},b8={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},x8={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},S8={33071:pu,33648:wu,10497:fu},C8={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},w8={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},T8={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},E8={CUBICSPLINE:void 0,LINEAR:ut,STEP:lt},ex={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function tx(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new tp({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function nx(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function rx(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function ix(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function ax(e){let t,n=e.extensions&&e.extensions[gb.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+ox(n.attributes):e.indices+`:`+ox(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+ox(e.targets[n]);return t}function ox(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function sx(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var cx=new R,lx=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new mb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new dm(this.options.manager):new lh(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new cm(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return nx(i,a,r),rx(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[gb.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(oh.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=C8[r.type],t=b8[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new ao(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=C8[r.type],o=b8[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Co(f,u/s),t.cache.add(n,c)),p=new Eo(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new ao(f,a,d);if(r.sparse!==void 0){let t=C8.SCALAR,n=b8[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new ao(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=x8[n.magFilter]||1006,t.minFilter=x8[n.minFilter]||1008,t.wrapS=S8[n.wrapS]||1e3,t.wrapT=S8[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new lr(e);t.needsUpdate=!0,n(t)}),t.load(oh.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),rx(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[gb.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[gb.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[gb.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new xl,as.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new sl,as.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return tp}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[gb.KHR_MATERIALS_UNLIT]){let e=r[gb.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new z(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],_t),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,gt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||ex.OPAQUE;if(l===ex.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===ex.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ds&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new I(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ds&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ds){let e=i.emissiveFactor;o.emissive=new z().setRGB(e[0],e[1],e[2],_t)}return i.emissiveTexture!==void 0&&a!==ds&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,gt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),rx(n,i),t.associations.set(n,{materials:e}),i.extensions&&nx(r,n,i),n})}createUniqueName(e){let t=Ch.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[gb.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return ux(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=ax(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[gb.KHR_DRACO_MESH_COMPRESSION]?i(o):ux(new So,o,t),o.mode===y8.TRIANGLE_STRIP?e=e.then(e=>o4(e,1)):o.mode===y8.TRIANGLE_FAN&&(e=e.then(e=>o4(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?tx(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===y8.TRIANGLES||u.mode===y8.TRIANGLE_STRIP||u.mode===y8.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new pc(l,f):new nc(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===y8.LINES)d=new yl(l,f);else if(u.mode===y8.LINE_STRIP)d=new hl(l,f);else if(u.mode===y8.LINE_LOOP)d=new bl(l,f);else if(u.mode===y8.POINTS)d=new El(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&ix(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),rx(d,i),u.extensions&&nx(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&nx(r,c[0],i),c[0];let l=new _i;i.extensions&&nx(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new Tm(vn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new rh(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),rx(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new R;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new vc(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new em(i,void 0,l);return rx(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,cx)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new L().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new mc:t.length>1?new _i:t.length===1?t[0]:new gi)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),rx(o,i),i.extensions&&nx(n,o,i),i.matrix!==void 0){let e=new R;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new _i;n.name&&(i.name=r.createUniqueName(n.name)),rx(i,n),n.extensions&&nx(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(db(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof as||e instanceof lr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(T8[i.path]===T8.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),T8[i.path]){case T8.weights:c=Sp;break;case T8.rotation:c=wp;break;case T8.translation:case T8.scale:c=Ep;break;default:c=n.itemSize===1?Sp:Ep}let u=r.interpolation===void 0?ut:E8[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+T8[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=sx(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof wp?v8:g8)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ux(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=w8[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return En.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${En.workingColorSpace}" not supported.`),rx(e,t),function(e,t,n){let r=t.attributes,i=new pa;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new L(t[0],t[1],t[2]),new L(a[0],a[1],a[2])),e.normalized){let t=sx(b8[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new L,t=new L;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=sx(b8[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new fo;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var dx=.18,fx=L,px=o2.osie;o2.koloX;var mx=class{p=[];n=[];c=[];k=[];tri(e,t,n,r,i){for(let a=n;a<n+3;a++)this.p.push(e.getX(a),e.getY(a)+i,e.getZ(a)),this.n.push(t.getX(a),t.getY(a),t.getZ(a)),this.c.push(r[0],r[1],r[2],r[3]),this.k.push(r[4])}add(e,t){let n=e.index?e.toNonIndexed():e,r=n.attributes.position,i=n.attributes.normal;for(let e=0;e<r.count;e+=3)this.tri(r,i,e,t,0);return this}join(e){for(let[t,n]of[[`position`,this.p],[`normal`,this.n],[`ca`,this.c],[`kd`,this.k]]){let r=e.attributes[t].array;for(let e=0;e<r.length;e++)n.push(r[e])}}geo(){let e=new So;return e.setAttribute(`position`,new B(this.p,3)),e.setAttribute(`normal`,new B(this.n,3)),e.setAttribute(`ca`,new B(this.c,4)),e.setAttribute(`kd`,new B(this.k,1)),e}},hx=(e,t,n,r=n,i=18)=>{let a=t.clone().sub(e),o=a.length();return new lu(r,n,o,i).translate(0,o/2,0).applyQuaternion(new yn().setFromUnitVectors(new fx(0,1,0),a.divideScalar(o))).translate(e.x,e.y,e.z)},gx={bmw:[0,0,0],e30:[-.1,-.09,.06]};async function _x(e){let t=await fetch(e);if(!t.ok||!t.body)throw Error(e);let n=await new Response(t.body.pipeThrough(new DecompressionStream(`deflate`))).arrayBuffer(),r=new DataView(n).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,r))),a=4+r+3&-4,o=e=>e+3&-4,s=e=>{let t=i.g[e],r=new So,s=t.nv,c=a+t.o,l=new Uint16Array(n,c,s*3);c+=o(s*6);let u=new Int8Array(n,c,s*4);c+=s*4;let d=new Uint16Array(n,c,s);c+=o(s*2);let f=new Uint32Array(n,c,t.ni),p=new Float32Array(s*3),m=new Float32Array(s*3),h=new Float32Array(s*4),g=new Float32Array(s);for(let e=0;e<s;e++){for(let n=0;n<3;n++)p[e*3+n]=t.lo[n]+l[e*3+n]*t.sc[n],m[e*3+n]=u[e*4+n]/127;let n=i.pal[d[e]];for(let t=0;t<4;t++)h[e*4+t]=n[t];g[e]=n[4]}return r.setAttribute(`position`,new ao(p,3)),r.setAttribute(`normal`,new ao(m,3)),r.setAttribute(`ca`,new ao(h,4)),r.setAttribute(`kd`,new ao(g,1)),r.setIndex(new ao(f,1)),r};return{body:s(`body`),glass:s(`glass`),wg:s(`wheel`),bg:s(`brake`)}}var vx=class e{obcy;a;set snieg(e){this.u.uSnow.value=e}g=new _i;wheels=[];st=0;load;u={uSnow:{value:.5},uLamp:{value:0},uDash:{value:1},uLz:{value:-1.9},uZn:{value:0}};flash=[];static zaw;static async zawczasu(t){for(let n of t)try{await e.wez(n),await new Promise(e=>setTimeout(e,60))}catch{}}static wez(t){let n=e.wspolne.get(t);return n||(n=e.czesci(t),e.wspolne.set(t,n),n.catch(()=>e.wspolne.delete(t))),n}static wspolne=new Map;N;mats=[];q={qTC:{value:new z(.5,.025,.012)},qHF:{value:new fx(0,0,-1)},qHI:{value:1},qHigh:{value:0},qHz:{value:0},uKol:{value:new z(-1,0,0)}};constructor(e=!1,t=n2){this.obcy=e,this.a=t,this.N=a2[t].nadw,t!==`bmw`&&(this.u.uLz.value=-1.4),this.g.visible=!1,e||Object.assign(this.q,{qTC:b2.uTC,qHF:b2.uHF,qHI:b2.uHI,qHigh:b2.uHigh,qHz:b2.uHz})}kolor(e){let t=this.q.uKol.value;e?t.set(e).multiplyScalar(.75):t.setRGB(-1,0,0)}swiatla(e){let t=this.q;t.qHI.value=e&1,t.qHigh.value=e&2?1:0,t.qHz.value=e&16?5.5:0,e&8?t.qTC.value.setRGB(6,5.2,4.4):e&4?t.qTC.value.setRGB(4,.16,.09):e&1?t.qTC.value.setRGB(.5,.025,.012):t.qTC.value.setRGB(0,0,0)}blisko(e){this.u.uZn.value=U((4.6-e)/2.6)*.8}gotowe=!1;zwolnij(){for(let e of this.mats)e.dispose()}wczytaj(){return this.load||=this.build()}static async czesci(t){let n=a2[t].nadw.rt,r={dy:gx[t][0],dz:gx[t][1],dx:gx[t][2]};if(t!==`bmw`){let n=await _x(`models/${t}${H?`_t`:``}.bin`),i=new mx;e.kierowca(i,r);let a=i.geo(),o=a.attributes.position.count;return a.setIndex(Array.from({length:o},(e,t)=>t)),n.body=i4([n.body,a]),n}let i=await new pb().loadAsync(`models/bmw.glb`),a=new mx,o=new mx,s=new mx,c=new mx;i.scene.updateMatrixWorld(!0),i.scene.traverse(e=>{if(!e.isMesh)return;let t=e.material.name,n=(e=>/^(blur|mirror|defrost|undercarriage|badge|lights_glass|wheel_black)/.test(e)?null:/^body/.test(e)?[.02,.042,.11,.9,1]:/^(window|black_glass)/.test(e)?[.004,.005,.006,.95,2]:/glass_red/.test(e)||/tail_light/.test(e)?[.1,.004,.003,.8,3]:/reverse/.test(e)?[.3,.3,.3,.7,10]:/^(gauge|digital)/.test(e)?[.2,.1,.05,0,5]:/head_light/.test(e)?[.6,.6,.58,.9,4]:/chrome|reflector|emblem/.test(e)?[.34,.34,.34,.85,0]:/material_47|rim/.test(e)?[.5,.51,.53,.72,0]:/rotor|metal/.test(e)?[.24,.235,.23,.55,0]:/caliper/.test(e)?[.05,.05,.055,.4,0]:[.013,.013,.014,.25,0])(t);if(!n)return;let r=e.geometry.clone().applyMatrix4(e.matrixWorld),i=r.index?r.toNonIndexed():r;i.computeBoundingBox();let l=i.boundingBox,u=l.max.y-l.min.y<.45&&Math.abs(l.max.y+l.min.y)<.15&&l.max.x-l.min.x<.3,d=i.attributes.position,f=i.attributes.normal,p=/^(glass|detail_glass_clear)$/.test(t),m=t===`window`,h=/leather|bump|headliner|cloth|mottled/.test(t);for(let e=0;e<d.count;e+=3){if(u){(/caliper/.test(t)?s:o).tri(d,f,e,n,0);continue}let r=(d.getX(e)+d.getX(e+1)+d.getX(e+2))/3,i=(d.getY(e)+d.getY(e+1)+d.getY(e+2))/3+dx,l=(d.getZ(e)+d.getZ(e+1)+d.getZ(e+2))/3,g=Math.abs(r);if(!/^body|rubber|glass|light|reflector|emblem|window|chrome|weather/.test(t)&&l>1&&i>.9&&g<.66||!/^body|rubber|glass|light|reflector|emblem/.test(t)&&l>1.7&&i>.985||l>1.76&&i>1.075||/carbon/.test(t)&&i<.3||/^(metal|misc)/.test(t)&&Math.abs(l)>1.9&&i<.4)continue;let _=g<.76&&i>.42&&l>-1&&l<1.75;if(_&&/^(misc|metal|chrome|solid)/.test(t)&&i>.5)continue;if(p){l<-1.9?g>.672&&i>.5&&t!==`glass`?a.tri(d,f,e,[.45,.2,.03,.8,7],dx):c.tri(d,f,e,n,dx):l>1.9&&t!==`glass`&&a.tri(d,f,e,i>.855?[.35,.3,.26,.8,7]:[.3,.3,.3,.8,0],dx);continue}if(m&&l<.36){c.tri(d,f,e,n,dx);continue}let v=h||_&&/plastic|black$|carbon/.test(t)?[t===`headliner`?.09:.045,t===`headliner`?.085:.042,t===`headliner`?.08:.04,.3,6]:/textured_reflector/.test(t)&&l<-1.9?[.45,.45,.45,.9,9]:n;a.tri(d,f,e,v,dx)}});for(let e of[-1,1])for(let[t,n,r,i]of[[.595,.614,-2.176,.036],[.4445,.612,-2.17,.046]])a.add(new _f(i,.0042,10,48).translate(e*t,n,r),[.5,.5,.5,.8,8]);e.kierowca(a,r);let l=new pf([[.192,-.1],[.21,-.112],[.262,-.118],[.3,-.108],[n-.003,-.088],[n,-.06],[n,.06],[n-.003,.088],[.3,.108],[.262,.118],[.21,.112],[.192,.1]].map(e=>new I(...e)),120).rotateZ(Math.PI/2),u=l.attributes.position;for(let e=0;e<u.count;e++){let t=u.getY(e),n=u.getZ(e);if(Math.hypot(t,n)>.31){let r=Math.round(Math.atan2(n,t)/6.2832*120)&1?1:.984;u.setY(e,t*r),u.setZ(e,n*r)}}l.computeVertexNormals(),e.felga(o),o.add(l,[.014,.014,.015,.12,0]);let d=o.geo(),f=s.geo();return{body:a.geo(),glass:c.geo(),wg:d,bg:f}}static kierowca(e,t){{let n=[.022,.024,.028,.1,6],r=[.05,.012,.012,.1,6],i=[.32,.19,.13,.25,6],a=-.38,o=new mx;o.add(new gf(1,24,18).scale(.21,.3,.13).translate(a,.86,.31),n).add(hx(new fx(a,1.08,.28),new fx(a,1.18,.25),.055),i).add(new gf(1,24,18).scale(.076,.105,.092).translate(a,1.195,.225),i).add(new gf(1,24,14,0,6.2832,0,1.45).scale(.086,.1,.1).translate(a,1.215,.235),r);for(let e of[-1,1]){let t=new fx(a+e*.19,1.02,.28),r=new fx(a+e*.25,.84,.02),i=new fx(a+e*.17,.95,-.34);o.add(new gf(.07,16,12).translate(t.x,t.y,t.z),n).add(hx(t,r,.056,.046),n).add(new gf(.047,14,10).translate(r.x,r.y,r.z),n).add(hx(r,i,.045,.034),n).add(new gf(.042,14,10).translate(i.x,i.y,i.z),n)}let s=o.geo();s.translate(t.dx,t.dy,t.dz),e.join(s)}}async build(){let{rt:t,osie:n,koloX:r}=this.N,i=`attribute vec4 ca;attribute float kd;varying vec3 vP,vN,vO,vM;varying vec4 vC;varying float vK;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;vO=position;vM=normal;vC=ca;vK=kd;gl_Position=projectionMatrix*viewMatrix*w;}`,a=x2+`varying vec3 vP,vN,vO,vM;varying vec4 vC;varying float vK;uniform float uSnow,uLamp,uDash,uLz,uZn;void znik(){if(uZn>0.&&fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))<uZn)discard;}float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
      float sn3(vec3 p){return n3(p*7.)*.5+n3(p*26.)*.32+n3(p*110.)*.18;}
      vec3 odb(vec3 N,vec3 V,float gl){vec3 R=reflect(-V,N);float fr=.04+.96*pow(1.-max(dot(N,V),0.),5.);
#ifdef LATO
return mix(vec3(.08,.1,.05),niebo(normalize(vec3(R.x,max(R.y,.02),R.z))),smoothstep(-.06,.06,R.y))*(fr+.03)*gl;
#else
return litAir(vP+R*4.)*fr*gl*.5*smoothstep(-.3,.6,R.y);
#endif
}`,o=new Ef({side:2,uniforms:{...b2,...this.u,...this.q},vertexShader:i,fragmentShader:a+`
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
      gl_FragColor=vec4(c,1.);}`}),s=new Ef({side:2,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{...b2,...this.u},vertexShader:i,fragmentShader:a+`void main(){znik();vec3 N=normalize(vN),V=normalize(-vP);if(dot(N,V)<0.)N=-N;float lamp=step(vO.z,uLz),e=lamp>.5?0.:smoothstep(1.02,.94,vO.y)*.3+smoothstep(1.27,1.36,vO.y)*.15;float s=lamp>.5?0.:smoothstep(.62,.74,sn3(vO)*.85+e+(uSnow-.5)*.28);
#ifdef LATO
s=0.;
#endif
vec3 c=lit(vP,N,vec3(0.),.08,.9,0.)+odb(N,V,1.6);float fr=pow(1.-max(dot(N,V),0.),4.);float al=lamp>.5?.06+.3*fr:.16+.4*fr;vec3 sc=lit(vP,N,vec3(.72,.76,.82),.95,0.,.3);gl_FragColor=vec4(mix(c,sc,s),mix(al,.95,s));}`});this.mats.push(o,s);let{body:c,glass:l,wg:u,bg:d}=await e.wez(this.a),f=(e,t,n=o)=>{let r=new nc(e,n);return r.frustumCulled=this.obcy,t.add(r),r};f(c,this.g),f(l,this.g,s).renderOrder=2;let{spG:p,rodG:m,tubG:h,armG:g}=e.zaw||=(()=>{let e=new yu(Array.from({length:105},(e,t)=>{let n=t/104*6.5*6.2832;return new fx(Math.cos(n)*.056,t/104,Math.sin(n)*.056)})),t=new vf(e,260,.0075,8),n=t.attributes.position;{let r=new fx;for(let t=0;t<=260;t++){e.getPointAt(t/260,r);for(let e=0;e<=8;e++){let i=t*9+e;n.setY(i,r.y+(n.getY(i)-r.y)*3.6)}}t.computeVertexNormals()}return{spG:new mx().add(t,[.62,.05,.03,.55,11]).geo(),rodG:new mx().add(new lu(.012,.012,.3,14).translate(0,-.15,0),[.6,.6,.62,.9,0]).add(new lu(.066,.066,.014,24),[.05,.05,.055,.4,0]).geo(),tubG:new mx().add(new lu(.031,.031,.2,20).translate(0,.06,0),[.85,.55,.03,.6,11]).add(new lu(.068,.05,.018,24).translate(0,.075,0),[.05,.05,.055,.4,0]).add(hx(new fx(0,-.05,0),new fx(.1,-.05,0),.028),[.06,.06,.065,.4,0]).geo(),armG:new mx().add(new ou(.4,.026,.05).translate(-.2,0,0),[.1,.1,.105,.4,0]).geo()}})();for(let e of n)for(let n of[-1,1]){let i=new _i,a=new _i,o=new _i;i.position.set(n*r,t,e),n>0&&(o.rotation.y=Math.PI),i.add(o),o.add(a),f(u,a),f(d,o);let s=new _i;s.position.x=-n*.147,n<0&&(s.rotation.y=Math.PI),s.rotation.y+=Math.PI*0,f(h,s),i.add(s);let c=f(p,this.g),l=f(m,this.g),_=new _i;f(g,_),n<0&&(_.scale.x=-1),this.g.add(_),this.g.add(i),this.wheels.push({h:i,s:a,spr:c,rod:l,arm:_,r:0,t:0,x:n,z:e})}let _=(e,t)=>new Ef({transparent:!0,depthWrite:!1,depthTest:!0,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{...b2,...this.q},vertexShader:`uniform vec3 qHF;varying vec2 q;varying float f;void main(){vec4 w=modelMatrix*vec4(0.,0.,0.,1.);vec3 V=normalize(-w.xyz);f=dot(V,qHF);q=position.xy;float s=length(modelMatrix[0].xyz);w.xyz+=V*.09;vec4 e=viewMatrix*w;e.xy+=position.xy*s;gl_Position=projectionMatrix*e;}`,fragmentShader:`uniform vec3 qTC;uniform float qHI,qHigh;varying vec2 q;varying float f;void main(){float r=length(q);if(r>1.)discard;float e=1.-r;vec3 c=${e}*(${t});gl_FragColor=vec4(c*(.05*e*e+.012*e/(r*r*14.+.02)*e),0.);}`}),v=new mf(2,2),y=_(`vec3(1.,.88,.7)`,`qHI*(1.3+2.*qHigh)*(.12+pow(max(f,0.),3.)*3.)`),b=_(`vec3(1.,.03,.015)`,`qTC.r*1.2*pow(max(-f,0.),1.5)`);for(let e of[-1,1])for(let[t,n,r,i,a]of[...this.N.blaskP.map(e=>[...e,0]),...this.N.blaskT.map(e=>[...e,1])]){let o=f(v,this.g,a?b:y);o.position.set(e*t,n,r),o.scale.setScalar(i),o.renderOrder=3,this.flash.push({o,rear:!!a})}let x=f(new mf(2.5,5.4).rotateX(-Math.PI/2),this.g,new Ef({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,vertexShader:`varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;void main(){vec2 d=max(abs(q)-vec2(.45,.7),0.)/vec2(.55,.3);gl_FragColor=vec4(0.,0.,0.,.8*smoothstep(1.,0.,length(d)));}`}));x.position.y=.05,this.gotowe=!0}static felga(e){e.add(new lu(.034,.036,.012,32).rotateZ(Math.PI/2).translate(-.066,0,0),[.02,.02,.022,.8,0]);for(let t=0;t<4;t++)e.add(new lu(.026,.026,.003,10,1,!1,t*Math.PI/2,Math.PI/2).rotateZ(Math.PI/2).translate(-.074,0,0),t&1?[.6,.6,.62,.8,0]:[.02,.16,.5,.8,0])}update(e,t,n,r,i,a,o){let{rt:s,koloX:c}=this.N,l=this.a===`bmw`?-.012:0,u=this.a===`bmw`?.83:.7;this.g.position.copy(r),this.g.position.y+=l-i2,this.g.quaternion.copy(n),this.u.uLamp.value=s4(this.u.uLamp.value,+!!a,12,e),this.u.uDash.value=o,this.st=s4(this.st,t.steer*.55,12,e);let d=new fx;this.wheels.forEach((r,a)=>{r.r-=t.wheel[a]*e*(this.a===`bmw`?1:.315/s),r.s.rotation.x=(r.x>0?-1:1)*(r.r%6.28318),d.set(r.x*c,0,r.z).applyQuaternion(n);let o=U(i(t.x+d.x,t.z+d.z)-t.y-d.y,-.07,.065)-l;r.t=s4(r.t,o,28,e),r.h.position.y=s+r.t,r.h.rotation.y=a<2?-this.st:0;let f=r.x*.618,p=s+r.t+.085;r.spr.position.set(f,p,r.z),r.spr.scale.set(1,u-p,1),r.rod.position.set(f,u,r.z);let m=r.arm;m.position.set(r.x*.618,s+r.t-.06,r.z),m.rotation.z=Math.atan2(r.t*r.x*-1,.4)*-1})}},yx={master:.8,tyres:.75,engine:.55,exhaust:.75,music:.6},bx=[900,1700,2600,3700,5e3,6500],xx=[`NOCNA TRASA`,`KOLEINY`,`OSTATNIA LATARNIA`],Sx=class{c;on=!1;out;cab;rev;eng=[];n={};wasW=0;muted=!1;paused=!0;moja=!1;playing=!0;track=0;files=[];el=new Audio;mus;step=0;next=0;beat=0;ana;lastG=0;eg;xg;start(){if(this.on){this.c.resume();return}this.on=!0;let e=this.c=new AudioContext,t=e.sampleRate;this.out=e.createGain();let n=e.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=6,this.out.gain.value=0;let r=e.createGain(),i=e.createWaveShaper(),a=new Float32Array(4097);r.gain.value=.25;for(let e=0;e<4097;e++){let t=(e/2048-1)*4,n=Math.abs(t);a[e]=n<.8?t:Math.sign(t)*(.8+.18*Math.tanh((n-.8)/.18))}i.curve=a,this.out.connect(n).connect(r).connect(i).connect(e.destination),this.cab=e.createBiquadFilter(),this.cab.type=`highshelf`,this.cab.frequency.value=2200,this.cab.gain.value=-11,this.cab.connect(this.out),this.rev=e.createConvolver();let o=e.createBuffer(2,t*.16,t);for(let e=0;e<2;e++){let n=o.getChannelData(e);for(let e=0;e<n.length;e++)n[e]=(Math.random()*2-1)*Math.exp(-e/t*42)*.35}this.rev.buffer=o;let s=e.createGain();s.gain.value=.3,this.cab.connect(this.rev).connect(s).connect(this.out),this.eg=e.createGain(),this.xg=e.createGain(),this.eg.connect(this.cab),this.xg.connect(this.cab);for(let t of[!1,!0])for(let n of bx){let[r,i]=this.engine(n,t),a=e.createGain(),o=e.createGain(),s=e.createBufferSource(),c=e.createBufferSource();s.buffer=r,c.buffer=i,s.loop=c.loop=!0,a.gain.value=o.gain.value=0,s.connect(a).connect(this.eg),c.connect(o).connect(this.xg),s.start(),c.start(),this.eng.push({g:a,e:o,s,r:n,load:t}),this.eng[this.eng.length-1].s2=c}let c=(n,r)=>{let i=e.createBuffer(2,t*n,t);for(let e=0;e<2;e++){let n=i.getChannelData(e);for(let e=0;e<n.length;e++)n[e]=r(e,Math.random()*2-1);let a=t*.1|0;for(let e=0;e<a;e++)n[e]=n[e]*(e/a)+n[n.length-a+e]*(1-e/a)}return i},l=0,u=0,d=c(4,(e,t)=>(l=.985*l+.1*t,u=.8*u+.25*t,(l+u)*.6)),f=0,p=0,m=c(5,(e,t)=>(Math.random()<.0016&&(f=.4+Math.random()*.8),f*=.9965,(p+=(t-p)*.42)*(.18+f))),h=0,g=0,_=1,v=c(3,(e,n)=>(Math.random()<.0045&&(h=.3+Math.random()*.7,_=2600+Math.random()*3800),h*=.986,g+=_/t*6.283,(Math.sin(g)*.6+n*.4)*h*.5)),y=(t,n,r,i,a=.7)=>{let o=e.createBufferSource(),s=e.createBiquadFilter(),c=e.createGain();o.buffer=n,o.loop=!0,s.type=r,s.frequency.value=i,s.Q.value=a,c.gain.value=0,o.connect(s).connect(c).connect(this.cab),o.start(0,Math.random()*2),this.n[t]={g:c,f:s,s:o}};y(`snow`,m,`lowpass`,900),y(`rumble`,d,`lowpass`,130),y(`studs`,v,`bandpass`,3600,.5),y(`slide`,m,`bandpass`,700,.6),y(`wind`,d,`bandpass`,420,.5),y(`gust`,d,`bandpass`,900,3),y(`deep`,m,`lowpass`,420),y(`wiper`,d,`bandpass`,640,2.2),y(`fan`,d,`lowpass`,300),this.mus=e.createGain(),this.mus.gain.value=0;let b=e.createBiquadFilter(),x=e.createWaveShaper(),S=e.createBiquadFilter(),C=e.createGain();b.type=`lowpass`,b.frequency.value=88,b.Q.value=.8;let w=new Float32Array(1024);for(let e=0;e<1024;e++)w[e]=Math.tanh((e/512-1)*2.1);x.curve=w,x.oversample=`2x`,S.type=`peaking`,S.frequency.value=47,S.Q.value=1.6,S.gain.value=7,C.gain.value=1.15,this.mus.connect(b).connect(x).connect(S).connect(C).connect(this.out);let T=e.createChannelSplitter(2),E=e.createChannelMerger(2),D=e.createDelay(.05),ee=e.createBiquadFilter(),O=e.createGain();D.delayTime.value=.011,ee.type=`highpass`,ee.frequency.value=95,O.gain.value=.2,this.mus.connect(ee),ee.connect(T),T.connect(E,0,0),T.connect(D,1).connect(E,0,1),ee.connect(this.rev);let k=e.createBiquadFilter();k.type=`peaking`,k.frequency.value=180,k.gain.value=3;let A=e.createBiquadFilter();A.type=`highshelf`,A.frequency.value=5500,A.gain.value=1.5,this.ana=e.createAnalyser(),this.ana.fftSize=64,E.connect(k).connect(A).connect(this.out),this.mus.connect(this.ana),e.createMediaElementSource(this.el).connect(this.mus),this.el.onended=()=>this.skip(1)}engine(e,t){let n=this.c,r=n.sampleRate,i=120/e,a=Math.max(6,Math.round(1.6/i)),o=Math.round(i*a*r),s=c4(e+ +!!t),c=new Float32Array(o),l=new Float32Array(o),u=[1,.93,1.05,.97,1.03,.9],d=new Float32Array(o);for(let n=0;n<a*6;n++){let a=n/6*i*r,c=u[n%6]*(1+(s()-.5)*(t?.22:.5)),l=r*(t?.0016:.0024)*(1+900/e),f=l*7;for(let e=0;e<f;e++){let n=e/l;d[Math.floor(a+e)%o]+=c*n*Math.exp(1-n)*(1-n*.32)*(1+(s()-.5)*(t?.55:.3))}}let f=(e,t)=>{for(let[n,i,a]of t){let t=6.283*n/r,s=Math.sin(t)/2/i,c=1+s,l=s/c,u=-2*Math.cos(t)/c,f=(1-s)/c,p=0,m=0,h=0,g=0;for(let t=0;t<2;t++)for(let n=0;n<o;n++){let r=d[n],i=l*(r-m)-u*h-f*g;m=p,p=r,g=h,h=i,t&&(e[n]+=i*a)}}};f(l,[[62,1.4,1.5],[118,2,1.7],[205,2.4,1.25],[340,3,.8],[560,3,t?.7:.3],[910,3,t?.42:.15],[1500,2,t?.2:.06]]),f(c,[[150,1.5,.8],[290,3,.9],[480,4,.8],[820,4,.7],[1350,4,.55],[2300,3,.4],[3600,3,.2]]);for(let t=0;t<o;t++){let n=t/r,o=6.283*Math.round(e/60*11.5*i*a)/(i*a);c[t]+=Math.sin(o*n)*.028+Math.sin(o*2*n+1)*.012}let p=(e,t)=>{let i=1e-6;for(let t of e)i=Math.max(i,Math.abs(t));let a=n.createBuffer(1,o,r),s=a.getChannelData(0);for(let n=0;n<o;n++)s[n]=Math.tanh(e[n]/i*t)*.5;return a};return[p(c,1.4),p(l,t?2.3:1.3)]}set(e,t,n,r){let i=this.n[e],a=this.c.currentTime;i.g.gain.setTargetAtTime(t,a,.05),n&&i.f.frequency.setTargetAtTime(n,a,.06),r&&i.s.playbackRate.setTargetAtTime(r,a,.08)}burst(e,t,n,r,i=`lowpass`,a=1){if(!this.on)return;let o=this.c,s=o.currentTime,c=o.createBufferSource(),l=o.createBiquadFilter(),u=o.createGain();c.buffer=this.n.wind.s.buffer,l.type=i,l.Q.value=a,l.frequency.setValueAtTime(t,s),l.frequency.exponentialRampToValueAtTime(n,s+e),u.gain.setValueAtTime(r,s),u.gain.exponentialRampToValueAtTime(8e-4,s+e),c.connect(l).connect(u).connect(this.cab),c.start(s,Math.random()*3,e)}thud(e,t,n){if(!this.on)return;let r=this.c,i=r.currentTime,a=r.createOscillator(),o=r.createGain();a.frequency.setValueAtTime(e,i),a.frequency.exponentialRampToValueAtTime(e*.45,i+t),o.gain.setValueAtTime(n,i),o.gain.exponentialRampToValueAtTime(8e-4,i+t),a.connect(o).connect(this.cab),a.start(i),a.stop(i+t)}hit(e,t){if(e===`lamp`){let e=U(t/12,.4,1);this.thud(140,.5,e),this.thud(420,.9,e*.22),this.thud(633,.7,e*.15),this.burst(.3,4500,400,e*2.4),setTimeout(()=>{this.burst(.5,6500,2500,.9,`bandpass`,5),this.thud(70,.3,.5)},1500),setTimeout(()=>this.burst(.25,7e3,3e3,.8,`highpass`),120)}else if(e===`bush`)this.burst(.5,2600,500,.9);else if(e===`tree`){let e=U(t/10,.15,1);this.thud(95,.28,e),this.burst(.35,3200,200,e*2.4),this.burst(.7,5200,1500,e*.5,`bandpass`,4)}else this.thud(190,.09,.35),this.burst(.12,2600,700,.9,`bandpass`,2)}tick(e){this.burst(.018,e?3800:2700,e?2600:1900,.5,`bandpass`,6)}gear(){this.thud(130,.07,.28),this.burst(.05,1500,600,.5,`bandpass`,3)}click(){this.burst(.03,3e3,1500,.25,`bandpass`,3)}evn;prad(e,t,n,r){let i=this.c;if(!this.evn){let e=[],t=[],n=i.createBiquadFilter();n.type=`lowpass`,n.frequency.value=3200,n.connect(this.eg);for(let r of[`sine`,`triangle`,`sine`,`sine`,`triangle`]){let a=i.createOscillator(),o=i.createGain();a.type=r,o.gain.value=0,a.connect(o).connect(n),a.start(),e.push(a),t.push(o)}this.evn={o:e,g:t}}let a=Math.abs(t.wheel[2]+t.wheel[3])/2,o=Math.abs(t.moc),s=[a*9.2/6.283*9,a*9.2/6.283*18.02,196+n*9,293.7+n*13.5,98+n*4.5],c=[.05*o+.012*U(n/20),.016*o,.07*G(14,1,n),.038*G(14,1,n),.06*o+.02*G(12,0,n)];this.evn.o.forEach((t,n)=>{t.frequency.setTargetAtTime(U(s[n],30,7e3),e,.04),this.evn.g[n].gain.setTargetAtTime(r?c[n]:0,e,.06)})}update(e,t,n){if(!this.on)return;let r=this.c.currentTime,i=t.kmh/3.6,a=!this.paused;this.out.gain.setTargetAtTime(this.muted?0:yx.master,r,.08);let o=U(t.throttle*1.1);this.eg.gain.value=yx.engine*.5,this.xg.gain.value=yx.exhaust*.62,t.d.ev&&this.prad(r,t,i,a);for(let e of this.eng){if(t.d.ev){e.g.gain.value=e.e.gain.value=0;continue}let n=bx.indexOf(e.r),i=bx[n-1]??0,s=bx[n+1]??9e3,c=t.rpm<e.r?G(i,e.r,t.rpm):1-G(e.r,s,t.rpm);n===0&&t.rpm<e.r&&(c=1),n===5&&t.rpm>e.r&&(c=1),c=Math.sqrt(c)*Math.sqrt(e.load?o:1-o)*+!!a*W(.55,1,U(t.rpm/5500))*(e.load?1:.6),e.g.gain.setTargetAtTime(c,r,.03),e.e.gain.setTargetAtTime(c,r,.03);let l=t.rpm/e.r;e.s.playbackRate.setTargetAtTime(l,r,.02),e.s2.playbackRate.setTargetAtTime(l,r,.02)}let s=yx.tyres*+!!a,c=U(i/28),l=U((Math.max(...t.slip)-1.2)/9),u=t.deep;c2?(this.set(`snow`,s*.12*c**.8,380+160*c,1.1),this.set(`rumble`,s*1.1*c,80+40*c),this.set(`studs`,0),this.set(`slide`,0),this.set(`deep`,0),this.set(`gust`,s*.9*G(.12,.7,l)*U(i/5),820+260*l+60*Math.sin(r*23),1.1)):(this.set(`snow`,s*(.1+.16*c)*c**.5*(1-u*.5),340+160*c,.7+.2*c),this.set(`rumble`,+s*c,75+35*c),this.set(`studs`,s*.07*c**.7*(1-u),2600,.8+.4*c),this.set(`slide`,s*.85*l*U(i/4+.3),420+700*c,.8+l*.4),this.set(`deep`,s*1.6*u*U(i/9),300+350*c,.6+.4*c));let d=Math.abs(n-this.wasW)/Math.max(e,.001);this.wasW=n,this.set(`wiper`,a?U(d*.055,0,.13):0,420+d*90),this.mus.gain.setTargetAtTime(this.playing&&!this.muted?yx.music*(this.paused?.55:.8):0,r,.15),this.playing&&this.track<xx.length&&this.compose(),this.beat=s4(this.beat,this.level(),14,e)}buf=new Uint8Array(32);level(){return this.playing?(this.ana.getByteFrequencyData(this.buf),(this.buf[1]+this.buf[2])/510):0}get title(){let e=this.files[this.track-xx.length];return this.moja?`TWOJA MUZYKA`:this.playing?e?e.name.replace(/\.[^.]+$/,``).toUpperCase():xx[this.track]:`RADIO OFF`}swoja(e){this.moja=e,this.playing=!e,e?this.el.pause():this.track>=xx.length&&this.el.play();let t=navigator.audioSession;if(t)try{t.type=e?`ambient`:`auto`}catch{}}skip(e){this.moja&&this.swoja(!1);let t=xx.length+this.files.length;this.track=(this.track+e+t)%t,this.step=0,this.next=0;let n=this.files[this.track-xx.length];this.el.pause(),n&&(URL.revokeObjectURL(this.el.src),this.el.src=URL.createObjectURL(n),this.playing&&this.el.play())}toggle(){if(this.moja)return this.swoja(!1);this.playing=!this.playing,this.track>=xx.length&&(this.playing?this.el.play():this.el.pause())}compose(){let e=this.c,t=60/[92,104,78][this.track]/4;this.next<e.currentTime&&(this.next=e.currentTime+.06);let n=[[45,41,36,43],[38,38,34,36],[40,36,43,38]][this.track];for(;this.next<e.currentTime+.3;){let r=this.next,i=this.step,a=i>>4,o=i&15,s=n[a>>(this.track===1?0:1)&3],c=(a>>3)%4,l=e=>440*2**((e-69)/12),u=[0,[3,3,3][this.track]===3&&(s%12==9||s%12==4||s%12==2)?3:4,7,10,12],d=(t,n,i,a,o,s=0,c=.006)=>{let u=e.createOscillator(),d=e.createGain(),f=e.createBiquadFilter();u.type=t,u.frequency.value=l(n),u.detune.value=s,f.type=`lowpass`,f.frequency.setValueAtTime(o,r),f.frequency.exponentialRampToValueAtTime(Math.max(80,o*.35),r+i),f.Q.value=3,d.gain.setValueAtTime(1e-4,r),d.gain.linearRampToValueAtTime(a,r+c),d.gain.setValueAtTime(a,r+Math.max(c,i*.5)),d.gain.linearRampToValueAtTime(1e-4,r+i),u.connect(f).connect(d).connect(this.mus),u.start(r),u.stop(r+i+.02)};if(o===0&&(this.track!==1||a%2==0))for(let e of u.slice(0,4))for(let n of[-9,8])d(`sawtooth`,s+24+e,t*32,.017,900+c%2*500,n,.7);if([[0,3,6,8,11,14],[0,2,4,6,8,10,12,14],[0,7,10]][this.track].includes(o)&&(d(`sawtooth`,s,t*1.7,.13,420),d(`sine`,s,t*2.2,.3,400)),c>0||a%16>3){if(this.track===2?o===0||o===10:o%4==0){let t=e.createOscillator(),n=e.createGain();t.frequency.setValueAtTime(135,r),t.frequency.exponentialRampToValueAtTime(43,r+.11),n.gain.setValueAtTime(.62,r),n.gain.exponentialRampToValueAtTime(.001,r+.3),t.connect(n).connect(this.mus),t.start(r),t.stop(r+.32)}let t=(t,n,i)=>{let a=e.createBufferSource(),o=e.createBiquadFilter(),s=e.createGain();a.buffer=this.n.studs.s.buffer===null?null:this.n.wind.s.buffer,o.type=`highpass`,o.frequency.value=i,s.gain.setValueAtTime(n,r),s.gain.exponentialRampToValueAtTime(8e-4,r+t),a.connect(o).connect(s).connect(this.mus),a.start(r,Math.random()*3,t)};(o===4||o===12)&&t(.2,.7,1300),o%2==0&&t(.05,o%4==2?.55:.25,6500)}c!==0&&(this.track!==2||o%2==0)&&d(this.track===1?`square`:`triangle`,s+36+u[[0,2,1,3,2,4,1,2][(i+a%3)%8]],t*1.6,this.track===1?.022:.06,1500+1200*Math.sin(i*.05)),this.step++,this.next+=t}}},Cx={lock:`<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`,ekipa:`<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c.5-4 3-6 6.500-6s6 2 6.500 6M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500c2 .8 3.200 2.600 3.500 5.500"/></svg>`,inf:`<svg viewBox="0 0 48 24"><path d="M24 12c-4-6-8-9-13-9a9 9 0 0 0 0 18c5 0 9-3 13-9s8-9 13-9a9 9 0 0 1 0 18c-5 0-9-3-13-9z"/></svg>`,spr:`<svg viewBox="0 0 48 24"><path d="M8 3l9 9-9 9M20 3l9 9-9 9M32 3l9 9-9 9"/></svg>`,full:`<svg viewBox="0 0 24 24"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>`,pause:`<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>`,snd:`<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/></svg>`,rec:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.500" fill="currentColor"/></svg>`,key:`<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/></svg>`,gear:`<svg viewBox="0 0 24 24"><path d="M5 5v14M12 5v14M19 5v7H5"/></svg>`,wave:`<svg viewBox="0 0 24 24"><path d="M4 10v4M8 6v12M12 9v6M16 4v16M20 10v4"/></svg>`,cam:`<svg viewBox="0 0 24 24"><path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.500"/></svg>`,x:`<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>`,go:`<svg viewBox="0 0 24 24"><path d="M4 12h16M14 6l6 6-6 6"/></svg>`,cup:`<svg viewBox="0 0 24 24"><path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 4 3 4M17 6h3c0 3-1 4-3 4M12 14v4M8 20h8"/></svg>`,me:`<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/></svg>`,menu:`<svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg>`,note:`<svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3" fill="currentColor"/><circle cx="17" cy="16" r="3" fill="currentColor"/></svg>`,turn:`<svg viewBox="0 0 24 24"><path d="M7 21c0-8 2-12 10-15M10 4l8 1.500-3 7"/></svg>`},J={name:``,res:0,scale:1,fps:0,aa:4,manual:!1,hud:!0,seatY:0,seatZ:0,snieg:1,fov:58,blur:1,grain:1,abs:!0,tc:!0,assist:!0,wipers:!0,moja:!1,auto:0,mapa:0,best2:{inf:[],spr:[]},sens:.8,tj:0,wibr:!0,prz:1,kl:!1,vol:yx,best:{inf:[],spr:[]}};try{let e=JSON.parse(localStorage.getItem(`zamiec`)||`{}`);Object.assign(J,e),Object.assign(yx,e.vol),J.vol=yx}catch{}Ey[J.auto]||(J.auto=0),e2&&(J.mapa=0);var wx=c2?J.best2:J.best,Tx=()=>localStorage.setItem(`zamiec`,JSON.stringify(J)),Ex=e=>`${Math.floor(e/60)}:${(e%60).toFixed(2).padStart(5,`0`)}`,e5=e=>e<1e4?`${Math.floor(e)} m`:`${(e/1e3).toFixed(2)} km`,Y=e=>document.querySelector(e),t5=class{A;screen=``;panel=``;tipT=0;last={};constructor(e){this.A=e;let t=(e,t,n,r=``)=>`<button class="row" data-p="${e}"><span class="n">${Cx[t]}${n}</span><em>${r||`›`}</em></button>`,n=(e,t,n=``,r=``)=>`<div class="row"><span class="n">${n?Cx[n]:``}${t} <em>${r}</em></span><button class="tg" role="switch" aria-label="${t}" data-t="${e}"></button></div>`,r=(e,t,n,r=!1)=>`<div class="row"><span>${t}</span><div class="seg" data-s="${e}">${n.map(([e,t])=>r&&e?`<button data-v="${e}" class="zam" aria-disabled="true" title="Wkrótce">${Cx.lock}${t}</button>`:`<button data-v="${e}">${t}</button>`).join(``)}</div></div>`,i=(e,t,n,r,i,a=``)=>`<div class="sl"><div><span>${t}</span><span data-o="${e}"></span></div><input type="range" aria-label="${t}" data-r="${e}" min="${n}" max="${r}" step="${i}" data-u="${a}"></div>`,a=(e,t=``)=>`<h2>${e}<button class="x" aria-label="Zamknij" data-x="${t}">${Cx.x}</button></h2>`,o=(e,t)=>`<span class="ps"><small>${e}</small><i style="--v:${Math.round(Math.max(.06,Math.min(1,t))*100)}%"></i></span>`,s=Ey.map((e,t)=>{let n=a2[e],r=t===r2;return`<button class="au${r?` on`:``}" data-g="${t}" aria-pressed="${r}"><span class="o"><b>${n.nazwa}</b><em>${n.rok}</em><u>${r?`Wybrane`:``}</u></span><span class="dn">${n.km} KM · ${n.kg.toLocaleString(`pl-PL`,{useGrouping:`always`})} kg</span><span class="dn">${n.opis}</span><span class="pp">${o(`Moc`,n.km/550)}${o(`Waga`,n.kg/1650)}${o(`Zwinność`,(2e3-n.kg)/800)}</span></button>`}).join(``),c=(e,t,n=``,r=``)=>`<button class="poz ${r}" ${e}><b>${t}</b>${n?`<span id="${n}"></span>`:``}</button>`,l=[[`set`,`Obraz`],[`ass`,`Jazda`],[`sea`,`Kamera`],[`aud`,`Dźwięk`],[`ctl`,`Klawisze`]].map(([e,t])=>`<button data-z="${e}">${t}</button>`).join(``);Y(`#ui`).innerHTML=`
<div class="scr" id="hud"><div class="tl"><div class="a"><span id="hi"></span><b id="hd"></b><span id="ht"></span></div><div class="bar"><i id="hb"></i><u id="hr"></u></div><small id="hm"></small></div>
<svg class="map" id="map" viewBox="-35 -100 70 110"><path id="mp"/><path d="M0 -4L4 5L0 3L-4 5z" fill="#fff" stroke="none"/></svg><div class="tc" id="tc"><span id="ta">${Cx.turn}</span><div><b id="td"></b><small id="ts"></small></div></div>
<div class="tr"><button data-a="rec" aria-label="Nagraj przejazd" class="rec">${Cx.rec}</button><button data-a="mute" aria-label="Wycisz">${Cx.snd}</button><button data-a="full" aria-label="Pełny ekran">${Cx.full}</button><button data-a="pause" aria-label="Pauza">${Cx.pause}</button></div>
<div class="cd" id="cd"></div><div id="tab"></div><div id="dr"><b></b><span></span></div><div class="tip" id="tip"></div><div class="tip" id="hov" style="bottom:auto;transition:opacity .15s;transform:translate(-50%,-190%);font-size:.9em!important;white-space:nowrap"></div><div class="br" id="br"><b id="brt"></b><span id="brs"></span></div>
<div class="bl"><div class="lic"><b class="bieg" id="hg"></b><span class="sp" id="hs">0</span><small>km/h</small></div><div id="obrt"></div></div></div>
<div class="scr veil" id="name"><div class="gora"><button class="btn" data-a="full">${Cx.full}Pełny ekran</button></div><div class="kol"><div class="logo"><span>Drift</span><span>Enjoyer</span></div><h1>Jak Cię nazywać?</h1><p>Pod tą ksywką zapiszą się Twoje rekordy i zobaczą Cię znajomi.</p><form class="field" id="nf"><input id="ni" maxlength="16" placeholder="Imię lub ksywka" aria-label="Imię lub ksywka" autocomplete="off"><button class="btn pri" type="submit">Dalej</button></form><button class="g" id="ng">Jadę jako gość</button></div></div>
<div class="scr veil" id="menu"><div class="gora"><button class="btn" data-n>${Cx.me}<span id="who"></span></button><button class="btn" data-a="full">${Cx.full}Pełny ekran</button></div><div class="kol"><div class="logo" id="log"><span>Drift</span><span>Enjoyer</span></div><div class="pozy">${c(`data-m="inf"`,`Bez końca`,`b1`)}${c(`data-m="spr"`,`Sprint`,`b2`)}${c(`data-p="pok"`,`Ze znajomymi`,`b3`)}</div><div class="male"><button data-p="gar">Garaż<em>${a2[Ey[r2]].nazwa}</em></button><button data-p="set">Ustawienia</button><button data-p="top">Rekordy</button><button data-p="muz">Moja muzyka</button></div></div><div class="opc">${r(`mapa`,`Mapa`,[[0,`Zima`],[1,`Asfalt`]],e2)}${n(`manual`,`Ręczne biegi`,``,`<kbd>U</kbd> <kbd>J</kbd>`)}</div></div>
<button class="pill radio" data-a="radio">${Cx.note}<span id="rt">Radio</span><kbd>O</kbd></button>
<div class="scr" id="pan"><div class="szuf"><nav id="zak" aria-label="Ustawienia">${l}</nav><div class="tres"><div class="panel" id="p-set">${a(`<span id="pt">Pauza</span>`)}<div class="tylkoTEL">${r(`tj`,`Jakość obrazu`,[[0,`Auto`],[1,`Szybka`],[2,`Ładna`],[3,`Najlepsza`]])}<p class="op" id="tjo"></p>${r(`fps`,`Płynność`,[[0,`Auto`],[30,`30`],[60,`60`]])}${n(`kl`,`Pokaż klatki na sekundę`)}</div><div id="wpok">${t(`pok`,`ekipa`,`Pokój`)}</div>${c2?``:i(`snieg`,`Ilość śniegu`,0,2,.1,`%`)}${r(`res`,`Rozdzielczość`,[[0,`Ekran`],[1080,`1080p`],[1440,`1440p`],[2160,`4K`]])}<div class="sl"><div><span>Skala obrazu <em id="ri"></em></span><span data-o="scale"></span></div><input type="range" aria-label="Skala obrazu" data-r="scale" min=".4" max="1" step=".05" data-u="%"></div>${r(`fps`,`Limit klatek`,[[30,`30`],[60,`60`],[0,`Bez`]])}${r(`aa`,`Wygładzanie kabiny`,[[0,`Wył.`],[2,`2×`],[4,`4×`],[8,`8×`]])}${n(`hud`,`Licznik na ekranie`)}${i(`blur`,`Rozmycie ruchu`,0,2,.05,`%`)}${i(`grain`,`Ziarno filmu`,0,2,.05,`%`)}<button class="row" data-a="rec"><span class="n" style="color:var(--a)">${Cx.rec}<span id="rr">Nagraj przejazd</span></span><kbd>V</kbd></button></div>
<div class="panel" id="p-ass">${a(`Jazda`)}${n(`manual`,`Ręczne biegi`,``,`<kbd>U</kbd> wyżej <kbd>J</kbd> niżej`)}${i(`sens`,`Czułość skrętu`,.3,1.6,.05,`%`)}<div class="tylkoTEL">${i(`prz`,`Wielkość przycisków`,.8,1.3,.05,`%`)}${n(`wibr`,`Wibracje przy uderzeniu`)}</div>${n(`abs`,`ABS`)}${n(`tc`,`Kontrola trakcji`)}${n(`assist`,`Pomoc w kontrowaniu`)}<p class="op">Wyłącz wszystkie trzy, żeby auto jeździło bokiem naprawdę.</p></div>
<div class="panel" id="p-sea">${a(`Kamera`)}${i(`fov`,`Kąt widzenia (mniej = bliżej)`,22,80,1,`°`)}${i(`seatY`,`Wysokość fotela`,-.06,.06,.005,`cm`)}${i(`seatZ`,`Odsunięcie fotela`,-.12,.15,.005,`cm`)}<p class="op tylkoPC">W kabinie przybliżasz też kółkiem myszy.</p></div>
<div class="panel" id="p-aud">${a(`Dźwięk`)}${i(`vol.master`,`Całość`,0,1,.01,`%`)}${i(`vol.engine`,`Silnik`,0,1,.01,`%`)}${i(`vol.exhaust`,`Wydech`,0,1,.01,`%`)}${i(`vol.tyres`,c2?`Opony`:`Opony i śnieg`,0,1,.01,`%`)}${i(`vol.music`,`Radio`,0,1,.01,`%`)}${t(`muz`,`note`,`Moja muzyka (Spotify)`)}<label class="btn sz">Dodaj własne pliki do radia<input type="file" id="mf" accept="audio/*" multiple hidden></label></div>
<div class="panel" id="p-ctl">${a(`Klawisze`)}${[[`Gaz i hamulec`,`W S / ↑ ↓`],[`Skręt`,`A D / ← →`],[`Hamulec ręczny`,`Spacja`],[`Bieg wyżej / niżej`,`U / J`],[`Rozglądanie`,`przytrzymaj przycisk myszy`],[`Światła drogowe / mijania`,`L`],[`Światła auta: włącz / zgaś całkiem`,`G`],[`Światła awaryjne`,`X`],[`Widok z zewnątrz (beta)`,`C`],[`Lampka w kabinie`,`I`],[`Podświetlenie deski`,`B`],[`Wycieraczki: auto / wył.`,`E`],[`Przyciski w kabinie`,`kliknij myszą`],[`Wróć na drogę`,`R`],[`Do znajomego (w pokoju)`,`T`],[`Radio`,`O`],[`Następny / poprzedni utwór`,`] / [`],[`Wycisz wszystko`,`M`],[`Licznik`,`H`],[`Nagraj przejazd`,`V`],[`Pełny ekran`,`F`],[`Pauza`,`Esc / P`]].map(([e,t])=>`<div class="row"><span>${e}</span><em>${t}</em></div>`).join(``)}<div class="row"><em>Pad: gałka skręca, RT gaz, LT hamulec, A ręczny, X/B biegi, Start pauza. Kierownica USB: oś 0 skręt, osie 1 i 2 pedały.</em></div><div class="row"><em>Tekstury: Poly Haven. Nadwozie w widoku z zewnątrz: „2002 BMW M5 E39 4.9”, autor Poland (sketchfab.com/Poland), CC BY 4.0, zmienione. BMW M3 E30: „1991 BMW M3 E30”, autor OUTPISTON (sketchfab.com/outpiston), CC BY-NC-SA 4.0. Model E30 jest uproszczony i przekolorowany, tylko do użytku niekomercyjnego; przeróbka jest na tej samej licencji CC BY-NC-SA 4.0. Litery: Barlow, licencja OFL.</em></div></div>
<div class="panel" id="p-pok">${a(`Ze znajomymi`)}<p class="op" id="pst" role="status"></p><div id="pk0"><p class="op">Do 8 osób na jednej trasie. Auta przez siebie przenikają, więc nikt nikogo nie zepchnie.</p><label class="wp"><span>Twoja ksywka</span><input type="text" id="pn" maxlength="16" placeholder="Gość" autocomplete="off"></label><button class="btn pri sz" data-a="pokoj">Stwórz pokój</button><p class="lub">Masz kod od znajomego?</p><form class="wp kd" id="pf"><input type="text" id="pc" maxlength="5" placeholder="KOD" aria-label="Kod pokoju" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="btn" type="submit">Dołącz</button></form></div><div id="pk1"><p class="op">Kod pokoju</p><div class="kod" id="pkod"></div><button class="btn sz" data-a="kopiuj" id="pkop">Kopiuj link dla znajomych</button><div id="pgr"></div><button class="btn pri sz" data-a="jedz" id="pj"></button><button class="btn sz" data-a="wyjdz">Wyjdź z pokoju</button></div></div>
<div class="panel" id="p-muz">${a(`Moja muzyka`)}<p class="op">Puść swoją muzykę w Spotify i wróć do gry. Radio w aucie ucichnie, a silnik będzie grał razem z Twoją muzyką.</p><button class="btn pri sz" data-a="spotify">Otwórz Spotify</button><a class="btn sz" id="sweb" href="https://open.spotify.com/" target="_blank" rel="noopener noreferrer">Nie mam aplikacji, otwórz w przeglądarce</a><div class="row"><span class="n">Radio gry wyciszone</span><button class="tg" role="switch" aria-label="Radio gry wyciszone" data-a="moja" id="mjt"></button></div>${i(`vol.engine`,`Silnik`,0,1,.01,`%`)}${i(`vol.exhaust`,`Wydech`,0,1,.01,`%`)}<p class="op">Następny utwór i pauza: klawisze multimedialne na klawiaturze albo przyciski na słuchawkach.</p></div>
<div class="panel" id="p-gar">${a(`Garaż`)}<p id="gu" role="status" hidden>Jesteś w pokoju. Żeby zmienić auto, wyjdź z pokoju, wybierz je tutaj i wejdź jeszcze raz.</p><div class="gr" role="group" aria-label="Wybór auta">${s}</div></div>
<div class="panel" id="p-top">${a(`Rekordy`)}<div id="tl"></div><p class="op">Rekordy są zapisane tylko na tym urządzeniu.</p></div>
<div class="panel" id="p-end">${a(`<span id="et"></span>`,`m`)}<div class="big" id="eb"></div><p id="es" class="op"></p><button class="btn pri sz" data-a="again">Jeszcze raz</button><button class="btn sz" data-a="menu">Menu</button></div></div><div class="two" id="two"><button class="btn pri" data-a="resume">Jedź dalej</button><button class="btn" data-a="menu">Menu</button></div></div></div>`;let u=Y(`#ui`);u.addEventListener(`click`,t=>{let n=t.target.closest(`button`);if(!n)return;e.click();let r=n.dataset;if(n.blur(),r.m)e.mode(r.m);else if(r.a)e[r.a]();else if(r.p)this.open(r.p);else if(r.z)this.goto(r.z);else if(r.g)this.auto(+r.g,n);else if(r.x!==void 0)this.back();else if(`n`in r)this.show(`name`);else if(r.t)J[r.t]=!J[r.t],this.sync(),e.apply(),Tx();else if(n.classList.contains(`zam`))n.textContent=`Wkrótce`,setTimeout(()=>{n.innerHTML=Cx.lock+`Asfalt`},1200);else if(r.v){let t=n.parentElement.dataset.s,i=t===`mapa`&&J[t]!==+r.v;if(J[n.parentElement.dataset.s]=+r.v,i){this.przeladuj();return}this.sync(),e.apply(),Tx()}}),u.addEventListener(`input`,t=>{let n=t.target,r=n.dataset.r;if(!r)return;let[i,a]=r.split(`.`);a?J[i][a]=+n.value:J[i]=+n.value,this.sync(),e.apply(),Tx()}),Y(`#pf`).addEventListener(`submit`,t=>{t.preventDefault(),e.click(),e.dolacz()}),Y(`#pn`).addEventListener(`input`,()=>{J.name=Y(`#pn`).value.trim().slice(0,16),Tx()}),Y(`#pc`).addEventListener(`input`,()=>{let e=Y(`#pc`);e.value=e.value.toUpperCase().replace(/[^A-Z0-9]/g,``)}),Y(`#nf`).addEventListener(`submit`,e=>{e.preventDefault(),J.name=Y(`#ni`).value.trim(),Tx(),this.show(`menu`)}),Y(`#ng`).addEventListener(`click`,()=>{J.name=``,Tx(),this.show(`menu`)}),Y(`#mf`).addEventListener(`change`,t=>e.files([...t.target.files||[]])),this.sync()}wPok=!1;przeladuj(){Tx(),this.sync(),Y(`#log`).innerHTML=`<span>Wczytuję…</span>`,setTimeout(()=>{let e=new URL(location.href),t=e.searchParams.has(`auto`)||e.searchParams.has(`mapa`);e.searchParams.delete(`auto`),e.searchParams.delete(`mapa`),t?location.replace(e.href):location.reload()},60)}auto(e,t){if(t.getAttribute(`aria-disabled`)===`true`)t.classList.add(`nie`),setTimeout(()=>t.classList.remove(`nie`),400),t.focus();else{if(e===r2)return J.auto=e,Tx(),this.back();J.auto=e,t.querySelector(`u`).textContent=`Wczytuję…`,this.przeladuj()}}garaz(){Y(`#gu`).hidden=!this.wPok,document.querySelectorAll(`#p-gar .au`).forEach((e,t)=>{this.wPok&&t!==r2?e.setAttribute(`aria-disabled`,`true`):e.removeAttribute(`aria-disabled`)})}sync(){{let e=J.moja,t=Y(`#mjt`);t.classList.toggle(`on`,e),t.setAttribute(`aria-checked`,String(e))}document.querySelectorAll(`[data-t]`).forEach(e=>{let t=!!J[e.dataset.t];e.classList.toggle(`on`,t),e.setAttribute(`aria-checked`,String(t))}),document.querySelectorAll(`[data-s]`).forEach(e=>e.querySelectorAll(`button`).forEach(t=>t.classList.toggle(`on`,+t.dataset.v===J[e.dataset.s]))),document.querySelectorAll(`[data-r]`).forEach(e=>{let t=e.dataset.r,[n,r]=t.split(`.`),i=r?J[n][r]:J[n];e.value=i,e.style.setProperty(`--p`,(i-+e.min)/(+e.max-e.min)*100+`%`);let a=e.dataset.u,o=document.querySelector(`[data-o="${t}"]`);o&&(o.textContent=a===`%`?Math.round(i*100)+`%`:a===`cm`?(i*100).toFixed(1)+` cm`:i+(a||``))}),Y(`#tjo`).textContent=[`Gra sama dobiera ostrość do Twojego telefonu.`,`Mniej ostro, ale najlżej dla telefonu i baterii.`,`Ostry obraz na większość telefonów.`,`Najostrzej, dla mocnych telefonów.`][J.tj]||``,Y(`#who`).textContent=J.name||`Gość`,Y(`#b3`).textContent||(Y(`#b3`).textContent=`pokój do 8 osób`),Y(`#b1`).textContent=wx.inf[0]?`rekord `+e5(wx.inf[0].m):`jak daleko dojedziesz?`,Y(`#b2`).textContent=wx.spr[0]?`rekord `+Ex(wx.spr[0].t):`2500 m na czas`,Y(`#hud`).style.opacity=J.hud?``:`0`,setTimeout(()=>{Y(`#ri`).textContent=this.A.info()},60)}show(e){this.screen=e,this.panel=``;for(let t of[`name`,`menu`,`hud`,`pan`])Y(`#`+t).classList.toggle(`on`,t===e);Y(`.radio`).style.opacity=e===`hud`?`0`:`1`,Y(`.radio`).style.pointerEvents=e===`hud`?`none`:``,e===`name`&&(Y(`#ni`).value=J.name),this.sync()}open(e){this.stack.push([this.screen,this.panel]),this.goto(e),e===`gar`&&(this.garaz(),setTimeout(()=>{this.panel===`gar`&&!Y(`#p-gar`).contains(document.activeElement)&&Y(`#p-gar .au.on`)?.focus()},480))}stack=[];from=``;goto(e){this.screen!==`pan`&&(this.from=this.screen),this.screen=`pan`,this.panel=e;for(let e of[`name`,`menu`,`hud`,`pan`])Y(`#`+e).classList.toggle(`on`,e===`pan`);Y(`.radio`).style.opacity=`1`,Y(`.radio`).style.pointerEvents=``,document.querySelectorAll(`.panel`).forEach(t=>t.classList.toggle(`on`,t.id===`p-`+e));let t=this.from===`hud`;Y(`#pt`).textContent=t?`Pauza`:`Obraz`;let n=[`set`,`ass`,`sea`,`aud`,`ctl`].includes(e);Y(`#two`).style.display=t&&e!==`end`?``:`none`,Y(`#zak`).style.display=n?``:`none`,document.querySelectorAll(`#zak button`).forEach(t=>t.classList.toggle(`on`,t.dataset.z===e)),Y(`.szuf`).classList.toggle(`szer`,e===`gar`),Y(`.tres`).scrollTop=0,e===`pok`&&this.A.apply(),e===`top`&&(Y(`#tl`).innerHTML=[[`Bez końca`,wx.inf.map(e=>[e.n,e5(e.m)])],[`Sprint 2500 m`,wx.spr.map(e=>[e.n,Ex(e.t)])]].map(([e,t])=>`<p style="margin:.9em 0 .4em;opacity:.7">${e}</p><table>${t.length?t.map((e,t)=>`<tr><td>${t+1}. ${e[0].replace(/[<>&"]/g,e=>`&#${e.charCodeAt(0)};`)}</td><td>${e[1]}</td></tr>`).join(``):`<tr><td>Jeszcze nic. Przejedź się!</td><td></td></tr>`}</table>`).join(``)),this.sync()}back(){let e=this.stack.pop();if(this.panel===`end`)return this.stack=[],this.A.menu();e&&(e[0]===`pan`?this.goto(e[1]):e[0]===`hud`?this.A.resume():this.show(e[0]))}clear(){this.stack=[]}pokoj(e,t,n){this.wPok!==e.w&&(this.wPok=e.w,this.garaz()),Y(`#pk0`).style.display=e.w?`none`:``,Y(`#pk1`).style.display=e.w?``:`none`,Y(`#pst`).textContent=e.status,Y(`#pk0`).classList.toggle(`czeka`,e.laczy),Y(`#wpok`).style.display=e.w?``:`none`,Y(`#b3`).textContent=e.w?`pokój `+e.kod:`pokój do 8 osób`;let r=Y(`#pn`);if(document.activeElement!==r&&(r.value=J.name),!e.w)return;Y(`#pkod`).textContent=e.kod;let i=Y(`#pj`);i.textContent=e.gospodarz?e.jedzie?`Nowa trasa dla wszystkich`:`Jedziemy!`:e.jedzie?`Dołącz do jazdy`:`Czekamy, aż gospodarz ruszy…`,i.disabled=!e.gospodarz&&!e.jedzie,i.style.display=!e.gospodarz&&n?`none`:``,Y(`#pgr`).replaceChildren(...e.gracze.map(n=>{let r=document.createElement(`div`),i=document.createElement(`i`),a=document.createElement(`span`),o=document.createElement(`em`);return r.className=`row`,i.style.background=t[n.id%8],a.textContent=n.nick,o.textContent=[n.id===0?`gospodarz`:``,n.id===e.ja?`to Ty`:``].filter(Boolean).join(` · `),r.append(i,a,o),r}))}tabela(e){let t=JSON.stringify(e);this.last.tab!==t&&(this.last.tab=t,Y(`#tab`).replaceChildren(...e.map(e=>{let t=document.createElement(`div`),n=document.createElement(`i`),r=document.createElement(`span`),i=document.createElement(`b`),a=document.createElement(`em`);return n.style.background=e.k,r.textContent=e.nick,i.textContent=e.pkt.toLocaleString(`pl-PL`),a.textContent=e.d,t.append(n,r,a,i),t})))}drift(e,t,n){this.css(`dr`,`opacity`,n?`1`:`0`),n&&(Y(`#dr b`).textContent=`+`+e.toLocaleString(`pl-PL`),Y(`#dr span`).textContent=`bokiem ${t}°`)}set(e,t){this.last[e]!==t&&(this.last[e]=t,Y(`#`+e).textContent=t)}html(e,t){this.last[e]!==t&&(this.last[e]=t,Y(`#`+e).innerHTML=Cx[t])}css(e,t,n){let r=e+t;this.last[r]!==n&&(this.last[r]=n,Y(`#`+e).style.setProperty(t,n))}attr(e,t,n){Y(`#`+e).setAttribute(t,n)}tip(e,t=5){Y(`#tip`).textContent=e,Y(`#tip`).style.opacity=`1`,clearTimeout(this.tipT),this.tipT=window.setTimeout(()=>Y(`#tip`).style.opacity=`0`,t*1e3)}warn(e,t){this.set(`brt`,e),this.set(`brs`,t),this.css(`br`,`opacity`,e?`1`:`0`)}},n5=`modulepreload`,r5={},i5={},a5=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},o5=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return a5(r5,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?i5[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:n5,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete i5[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(i5[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},s5=()=>o5(()=>import(`./bundler-Qguilg1P.js`),[],import.meta.url),c5=`ABCDEFGHJKMNPRSTUWXYZ23456789`,l5=e=>`zamiec-pokoj-`+e,u5=e=>e.toUpperCase().replace(/[^A-Z0-9]/g,``).slice(0,5),d5=e=>(typeof e==`string`?e.replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g,``).trim().slice(0,16):``)||`Gość`,f5=e=>Array.isArray(e)&&e.length===14&&e.every(e=>typeof e==`number`&&Number.isFinite(e)&&Math.abs(e)<1e7),p5=e=>typeof e==`number`&&Number.isInteger(e)&&e>=0&&e<2**31,m5=class{kod=``;ja=0;gospodarz=!1;gracze=[];seed=0;jedzie=!1;status=``;laczy=!1;zmiana;start;stan;koniec;peer;host;c=new Map;zyje=new Map;tik=0;nr=0;get w(){return!!this.kod&&!this.laczy}powiedz(e){this.status=e,this.zmiana?.()}blad(e,t){if(e!==this.peer)return;let n=t===`peer-unavailable`?`Nie ma pokoju o takim kodzie. Sprawdź kod albo poproś o nowy.`:t===`browser-incompatible`?`Ta przeglądarka nie obsługuje gry ze znajomymi.`:`Nie udało się połączyć. Sprawdź internet i spróbuj jeszcze raz.`,r=this.w;this.sprzataj(),this.powiedz(n),r&&this.koniec?.(n)}przygotuj(){s5().catch(()=>{})}zPeer(e){let t=this.nr;s5().then(n=>{t===this.nr&&this.laczy&&e(n.Peer)},()=>{t===this.nr&&(this.sprzataj(),this.powiedz(`Nie udało się połączyć. Sprawdź internet i spróbuj jeszcze raz.`))})}stworz(e,t=0){this.sprzataj(),this.laczy=!0,this.powiedz(`Tworzę pokój…`),this.zPeer(n=>this.stworz2(n,e,t))}stworz2(e,t,n){let r=Array.from(crypto.getRandomValues(new Uint8Array(5)),e=>c5[e%29]).join(``),i=this.peer=new e(l5(r)),a=this.nr;i.on(`open`,()=>{i!==this.peer||this.w||(this.kod=r,this.gospodarz=!0,this.ja=0,this.laczy=!1,this.gracze=[{id:0,nick:d5(t)}],this.tik=window.setInterval(()=>this.puls(),3e3),this.powiedz(``))}),i.on(`connection`,e=>{i===this.peer&&this.nowy(e)}),i.on(`disconnected`,()=>{i===this.peer&&!i.destroyed&&setTimeout(()=>{i===this.peer&&!i.destroyed&&i.disconnected&&i.reconnect()},2e3)}),i.on(`error`,e=>{let r=e.type;if(r===`unavailable-id`&&n<4&&i===this.peer)return this.stworz(t,n+1);this.w&&i===this.peer||this.blad(i,r)}),setTimeout(()=>{a===this.nr&&this.laczy&&this.blad(i,`czas`)},15e3)}nowy(e){let t=-1,n=t=>{try{e.send({t:`nie`,p:t})}catch{}setTimeout(()=>e.close(),400)};e.on(`data`,r=>{if(r&&typeof r==`object`){if(r.t===`hej`&&t<0){if(r.v!==4)return n(`Macie różne wersje gry. Odświeżcie stronę i spróbujcie jeszcze raz.`);if(this.gracze.length>=8)return n(`Pokój jest pełny.`);for(t=1;this.gracze.some(e=>e.id===t);)t++;this.c.set(t,e),this.zyje.set(t,performance.now()),this.gracze.push({id:t,nick:d5(r.n)}),e.send({t:`ok`,id:t,seed:this.seed,j:this.jedzie,gr:this.gracze}),this.lista()}else if(!(t<0||!this.c.has(t))&&(this.zyje.set(t,performance.now()),r.t===`s`&&f5(r.d))){this.stan?.(t,r.d);for(let[e,n]of this.c)e!==t&&n.open&&n.send({t:`s`,i:t,d:r.d})}}});let r=()=>{t>0&&this.c.get(t)===e&&this.wypadl(t)};e.on(`close`,r),e.on(`error`,r),e.on(`iceStateChanged`,e=>{(e===`failed`||e===`closed`)&&r()})}wypadl(e){this.c.get(e)?.close(),this.c.delete(e),this.zyje.delete(e),this.gracze=this.gracze.filter(t=>t.id!==e),this.lista()}lista(){for(let e of this.c.values())e.open&&e.send({t:`gr`,gr:this.gracze});this.zmiana?.()}puls(){if(this.gospodarz){let e=performance.now();for(let e of this.c.values())e.open&&e.send({t:`p`});for(let[t,n]of this.zyje)e-n>45e3&&this.wypadl(t)}else this.host?.open&&this.host.send({t:`p`})}dolacz(e,t){if(this.sprzataj(),(e=u5(e)).length<5)return this.powiedz(`Kod ma 5 znaków.`);this.laczy=!0,this.powiedz(`Łączę z pokojem `+e+`…`),this.zPeer(n=>this.dolacz2(n,e,t))}dolacz2(e,t,n){let r=this.peer=new e,i=this.nr,a=``;r.on(`open`,()=>{if(r!==this.peer||this.host)return;let e=this.host=r.connect(l5(t),{serialization:`json`,reliable:!0});e.on(`open`,()=>e.send({t:`hej`,v:4,n:d5(n)})),e.on(`data`,e=>{if(r!==this.peer)return;let n=e;if(!n||typeof n!=`object`)return;let i=e=>Array.isArray(e)?e.slice(0,8).filter(e=>e&&p5(e.id)&&e.id<8).map(e=>({id:e.id,nick:d5(e.nick)})):[];n.t===`ok`&&!this.w&&p5(n.id)&&n.id<8&&p5(n.seed)?(this.kod=t,this.ja=n.id,this.seed=n.seed,this.jedzie=!!n.j,this.gracze=i(n.gr),this.laczy=!1,this.tik=window.setInterval(()=>this.puls(),3e3),this.powiedz(``),this.jedzie&&this.start?.(this.seed)):n.t===`nie`?(a=typeof n.p==`string`?n.p.slice(0,120):``,this.sprzataj(),this.powiedz(a)):n.t===`gr`&&this.w?(this.gracze=i(n.gr),this.zmiana?.()):n.t===`start`&&this.w&&p5(n.seed)?(this.seed=n.seed,this.jedzie=!0,this.zmiana?.(),this.start?.(this.seed)):n.t===`s`&&this.w&&p5(n.i)&&n.i!==this.ja&&this.gracze.some(e=>e.id===n.i)&&f5(n.d)&&this.stan?.(n.i,n.d)});let i=()=>{if(r!==this.peer)return;let e=this.w;this.sprzataj(),this.powiedz(e?`Gospodarz zamknął pokój.`:`Nie udało się połączyć z pokojem.`),e&&this.koniec?.(this.status)};e.on(`close`,i),e.on(`iceStateChanged`,e=>{e===`failed`&&i()})}),r.on(`error`,e=>{this.w&&e.type!==`peer-unavailable`||this.blad(r,e.type)}),setTimeout(()=>{i===this.nr&&this.laczy&&this.blad(r,`czas`)},2e4)}jedz(){if(this.gospodarz){this.seed=1+Math.floor(Math.random()*1e6),this.jedzie=!0;for(let e of this.c.values())e.open&&e.send({t:`start`,seed:this.seed});this.zmiana?.(),this.start?.(this.seed)}}nadaj(e){if(this.w){if(this.gospodarz)for(let t of this.c.values())t.open&&(t.dataChannel?.bufferedAmount||0)<65536&&t.send({t:`s`,i:0,d:e});else this.host?.open&&(this.host.dataChannel?.bufferedAmount||0)<65536&&this.host.send({t:`s`,d:e})}}sprzataj(){this.nr++,clearInterval(this.tik);let e=this.peer;this.peer=void 0,this.host=void 0,this.c.clear(),this.zyje.clear(),this.kod=``,this.gospodarz=this.jedzie=this.laczy=!1,this.gracze=[],this.ja=0,e?.destroy()}wyjdz(){(this.peer||this.laczy)&&(this.sprzataj(),this.powiedz(``))}},h5=[`#1f4f9e`,`#b3201c`,`#d9a514`,`#1f8a4c`,`#e8e8ea`,`#7b3fb5`,`#e0661a`,`#25a5b8`],g5=(e,t,n)=>{let r=t-e;return r-=Math.round(r/6.283185307)*6.283185307,e+r*n},_5=class{scena;m=new Map;box;zaw=!1;ost=0;P=new L;E=new wr;constructor(e){this.scena=e,this.box=document.createElement(`div`),this.box.id=`nicki`,document.body.appendChild(this.box)}get lampy(){return[...this.m.values()].filter(e=>e.jest).map(e=>e.lamp)}lista(e){let t=e.w?e.gracze.filter(t=>t.id!==e.ja):[];for(let[e,n]of this.m)t.some(t=>t.id===e)||(this.scena.remove(n.zew.g),n.zew.zwolnij(),n.el.remove(),this.m.delete(e));for(let e of t){let t=this.m.get(e.id);if(t){t.nick!==e.nick&&(t.nick=e.nick,t.el.textContent=e.nick);continue}let n=new vx(!0);this.zaw||(this.zaw=!0,vx.zawczasu(Ey));let r=document.createElement(`span`);r.textContent=e.nick,r.style.setProperty(`--k`,h5[e.id%8]),this.box.appendChild(r),this.m.set(e.id,{id:e.id,nick:e.nick,buf:[],of:1e9,od:1e9,zew:n,nr:-1,car:{x:0,y:0,z:0,steer:0,wheel:[0,0,0,0]},lamp:{x:0,y:0,z:0,s:0,col:new z(.13,.11,.085),flick:0,bez:!0},el:r,pkt:0,s:0,vx:0,vz:0,slad:0,q:new yn,jest:!1,op:.13,ex:0,ez:0,px:0,pz:0})}}auto(e,t){if(e.nr===t||!Ey[t])return;e.nr=t,this.scena.remove(e.zew.g),e.zew.zwolnij();let n=e.zew=new vx(!0,Ey[t]);n.kolor(h5[e.id%8]),this.scena.add(n.g),n.wczytaj().catch(()=>{})}czysc(){for(let e of this.m.values())e.buf.length=0,e.jest=!1,e.zew.g.visible=!1,e.el.style.opacity=`0`,e.pkt=0}dodaj(e,t){let n=this.m.get(e);if(!n)return;let r=performance.now()/1e3-t[0],i=n.buf;if(i.length&&t[0]<=i[i.length-1][0]){if(t[0]>i[i.length-1][0]-2)return;i.length=0,n.of=1e9}n.of=r<n.of||Math.abs(r-n.of)>1.5?r:n.of+(r-n.of)*.02;{let e=U(r-n.of+.08,.11,.45);n.op=e>n.op?e:n.op+(e-n.op)*.004}i.push(t),i.length>30&&i.shift(),n.pkt=t[12],n.s=t[13]}czytaj(e,t){let n=e.buf,r=e.of+e.op,i=r-e.od;e.od=Math.abs(i)>.7?r:e.od+U(i,-t*.12,t*.12);let a=performance.now()/1e3-e.od;if(!n.length||a-n[n.length-1][0]>6)return!1;let o=n.length-1;for(;o>0&&n[o][0]>a;)o--;let s=n[o],c=n[o+1],l=e.car,u=0,d=0;if(c&&a>=s[0]&&Math.hypot(c[1]-s[1],c[3]-s[3])<12){let t=c[0]-s[0],n=U((a-s[0])/t),r=n*n,i=r*n,o=(e,a,o,s)=>(2*i-3*r+1)*e+(i-2*r+n)*t*a+(3*r-2*i)*o+(i-r)*t*s;l.x=o(s[1],s[7],c[1],c[7]),l.z=o(s[3],s[8],c[3],c[8]),l.y=W(s[2],c[2],n),l.yaw=g5(s[4],c[4],n),u=W(s[5],c[5],n),d=W(s[6],c[6],n),l.steer=W(s[9],c[9],n),e.vx=W(s[7],c[7],n),e.vz=W(s[8],c[8],n)}else{let t=U(a-s[0],0,.35);l.x=s[1]+s[7]*t,l.y=s[2],l.z=s[3]+s[8]*t,l.yaw=s[4],u=s[5],d=s[6],l.steer=s[9],e.vx=s[7],e.vz=s[8]}{let n=l.x,r=l.z,i=e.px+e.vx*t-n,a=e.pz+e.vz*t-r,o=Math.hypot(i-e.ex,a-e.ez);o>.06&&o<8?(e.ex=i,e.ez=a):o>=8&&(e.ex=e.ez=0);let s=Math.exp(-5*t);e.ex*=s,e.ez*=s,l.x=n+e.ex,l.z=r+e.ez,e.px=l.x,e.pz=l.z}let f=e.vx*Math.sin(l.yaw)-e.vz*Math.cos(l.yaw);return l.wheel[0]=l.wheel[1]=f/.315,l.wheel[2]=l.wheel[3]=s[10],this.auto(e,s[11]>>5),e.zew.swiatla(s[11]|0),e.q.setFromEuler(this.E.set(u,-l.yaw,-d,`YXZ`)),!0}klatka(e,t,n,r,i){let a=performance.now()/1e3,o=U(a-this.ost,.001,.5);this.ost=a;for(let a of this.m.values()){a.jest=this.czytaj(a,o);let s=a.car,c=Math.hypot(s.x-t.x,s.z-t.z),l=a.jest&&c<230;if(a.zew.blisko(c),a.zew.g.visible=l,!l){a.el.style.opacity=`0`;continue}a.zew.update(e,s,a.q,this.P.set(s.x-t.x,s.y+i2-t.y,s.z-t.z).clone(),(e,t)=>r(e,t,a.s)??s.y,!1,1);let u=Math.sin(s.yaw),d=Math.cos(s.yaw);a.lamp.x=s.x+u*2.75,a.lamp.z=s.z-d*2.75,a.lamp.y=s.y+.8,a.lamp.s=a.s,a.lamp.dead=!(a.buf[a.buf.length-1]?.[11]&1),this.P.set(s.x-t.x,s.y+1.85-t.y,s.z-t.z).project(n);let f=i&&this.P.z<1&&Math.abs(this.P.x)<1.1&&Math.abs(this.P.y)<1.1;a.el.style.opacity=f?String(U(1.25-c/170,0,.95)):`0`,f&&(a.el.style.transform=`translate(-50%,-100%) translate(${((this.P.x*.5+.5)*innerWidth).toFixed(1)}px,${((.5-this.P.y*.5)*innerHeight).toFixed(1)}px)`)}}};await async function(){if(!(typeof DecompressionStream>`u`||window.zbierz))try{let e=await fetch(H?`bryly_t.bin`:`bryly.bin`);if(!e.ok||!e.body)return;let t=await new Response(e.body.pipeThrough(new DecompressionStream(`deflate`))).arrayBuffer(),n=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n)));if(r.h!==`55a8f0cd6baf`)return;let i=4+n,a=new Uint8Array(t);h2=r.m.map(([e,t,n,r,o,s,c,l,u])=>{let d=i;return i+=e*10+n,()=>{let n=new Float32Array(e*3),i=new Float32Array(e*3),f=new Uint32Array(t),p=[r,o,s],m=[c,l,u],h=(t,n)=>a[d+t*e*2+n]|a[d+t*e*2+e+n]<<8;for(let t=0;t<3;t++){let r=0;for(let i=0;i<e;i++)r=r+h(t,i)&65535,n[i*3+t]=p[t]+r*m[t]}for(let t=0;t<e;t++){let e=h(3,t)/32767.5-1,n=h(4,t)/32767.5-1,r=1-Math.abs(e)-Math.abs(n);if(r<0){let t=e;e=(1-Math.abs(n))*(e<0?-1:1),n=(1-Math.abs(t))*(n<0?-1:1)}let a=Math.hypot(e,n,r);i[t*3]=e/a,i[t*3+1]=n/a,i[t*3+2]=r/a}let g=d+e*10,_=0;for(let e=0;e<t;e++){let t=0,n=0,r;do r=a[g++],t|=(r&127)<<n,n+=7;while(r&128);_+=t>>>1^-(t&1),f[e]=_}let v=new So;return v.setAttribute(`position`,new ao(n,3)),v.setAttribute(`normal`,new ao(i,3)),v.setAttribute(`uv`,new ao(new Float32Array(e*2),2)),v.setIndex(new ao(f,1)),v}})}catch{h2=[]}}();var v5=document.getElementById(`c`),X=new r4(v5),y5=new e3(X.r.capabilities.getMaxAnisotropy()),b5=new ub,Z=new Sx,x5=new u6(cb),S5=new u6(cb,!0),C5=new m4;X.usePyl(C5),X.sun=b5.lights,X.mirrors=b5.mirrors,b5.ready.then(()=>{b5.mirrors.sort((e,t)=>Math.abs(e.c.x)-Math.abs(t.c.x)),X.hide=b5.mirrors.map(e=>e.mesh),b5.g.traverse(e=>{let t=e.material;t&&t.uniforms?.tS&&X.hide.push(e)})});var w5={low:!0,high:!1,off:!1,hazard:!1,blink:!1},T5=new vx;X.world.add(T5.g);var E5=0,e7=!1,t7=0,n7=0,r7=0,i7=5.9;addEventListener(`wheel`,e=>{y7===`drive`&&e.deltaY&&(e7?i7=U(i7*(1+Math.sign(e.deltaY)*.08),2.6,11):(J.fov=Math.round(U(J.fov+Math.sign(e.deltaY)*3,22,80)),clearTimeout(E5),E5=window.setTimeout(Tx,400)))},{passive:!0});var a7=0,o7=0;X.world.add(y5.root),X.cabin.add(b5.g),c2&&X.cabin.add(new pm(0xd4e2f2,9076848,2.4)),X.onGlass=void 0;var s7=2500,c7=1/240,l7=new m5,u7=new _5(X.world),d7=0,f7=0,p7=0,m7=0,h7=0,g7=0,_7=``,v7=new f4(1),Q=new r6(v7,n3[n2]),y7=`menu`,b7=`inf`,x7=0,S7=0,C7=0,w7=0,T7=1,E7=0,e9=0,t9=0,n9=0,r9=0,i9=0,a9=!1,o9=0,s9=1,c9=1,l9=0,u9=0,d9=0,f9=!1,p9=60,m9=99,h9=0,g9=0,_9=new Date().toDateString(),v9=()=>{try{localStorage.setItem(`zamiec.t`,JSON.stringify([_9,s9,f9]))}catch{}};if(H)try{let e=JSON.parse(localStorage.getItem(`zamiec.t`)||`[]`);e[0]===_9&&(s9=U(+e[1]||1,.5,1),f9=!!e[2])}catch{}var y9=()=>y7===`menu`||y7===`pause`?30:J.fps||(f9?30:60),b9=e=>p9/Math.max(1,Math.ceil(p9/e-.09)),x9=new Set,S9={p:0,r:0,x:0,y:0,z:0},C9=null,w9=()=>{let e=Q.bateria;Q=new r6(v7,n3[n2]),Q.bateria=e,Q.onShift=()=>{Z.gear()},Q.onHit=e=>{if(H&&J.wibr&&e.speed>1.5)try{navigator.vibrate?.(Math.round(U(e.speed*(e.kind===`tree`?22:9),20,220)))}catch{}if(Z.hit(e.kind,e.speed),e9=Math.max(e9,U(e.speed/9)*(e.kind===`post`?.25:e.kind===`bush`||e.kind===`sign`?.5:1)),e.kind===`tree`?E7=4:y5.smash(e.o,e.vx,e.vz,e.speed,Q),e.kind!==`post`){for(let e=0;e<3;e++)x5.splat(o6+Math.random()*i6,.1+Math.random()*.6,.02+Math.random()*.03,.8);b5.snow.value*=.75}},E9()};Z.moja=J.moja,Z.playing=!J.moja;var T9=``;function E9(){Q.auto=!J.manual,Q.sens=J.sens,Q.assists={abs:J.abs,tc:J.tc,steer:J.assist},H&&(Q.auto=!0),X.fixedH=H?Math.min([620,420,560,760][J.tj]||620,Math.round(innerHeight*(devicePixelRatio||1))):J.res,X.scale=H?J.tj?1:s9:J.scale,X.lus=J.tj===1?4:2,H&&(document.body.style.setProperty(`--prz`,String(J.prz)),J.tj+`/`+J.fps!==T9&&(T9&&(f9=!1,s9=c9=1,d9=u9=0,X.scale=1,v9()),T9=J.tj+`/`+J.fps)),X.msaa=H?J.tj===1?2:4:J.aa,X.blur=H?0:J.blur,X.grain=J.grain,b5.wipeOn=J.wipers&&!c2,X.sniezyca(J.snieg),x5.moc=S5.moc=J.snieg**1.7,eS()}function eS(){X.resize(innerWidth,innerHeight),b5.resize(X.w,X.h)}var tS=()=>{H&&n2===`bmw`||T5.wczytaj().catch(()=>{}),v7=new f4(4),y5.reset(v7),w9();let e=y5.lamps.filter(e=>!e.dead&&e.s>60&&e.s<260).sort((e,t)=>e.s-t.s)[0];e&&e.col.setRGB(1,.55,.16),Q.place(e?e.s-5:150);for(let e of y5.solids)e.kind===`post`&&!e.down&&Math.hypot(e.x-Q.x,e.z-Q.z)<11&&(e.down=!0,y5.hide(e));Z.paused=!0};function nS(){J.moja!==Z.moja&&(J.moja=Z.moja,Tx(),$.sync())}function rS(e){if(e!==`pok`&&l7.w&&l7.wyjdz(),Z.start(),cS(),J.wipers||(J.wipers=!0,E9()),b7=e,y7=`drive`,T7=e===`pok`?l7.seed:e===`spr`?34127:Math.random()*1e6|0,v7=new f4(T7),y5.reset(v7),w9(),e===`pok`){if(Q.place(40-(l7.ja>>1)*8),l7.ja&1){let e=v7.at(Q.loc.s).h;Q.x-=Math.cos(e)*2.9,Q.z-=Math.sin(e)*2.9}u7.czysc()}d7=f7=p7=0,$.tabela([]),$.drift(0,0,!1),T5.kolor(e===`pok`?h5[l7.ja%8]:null),S7=0,C7=3,l9=-4,E7=o9=0,t9=n9=0,Z.paused=!1,$.clear(),$.show(`hud`),$.html(`hi`,e===`spr`?`spr`:e===`pok`?`ekipa`:`inf`),$.set(`hm`,e===`inf`?`Bez końca`:e===`pok`?`Pokój `+l7.kod:`Sprint`),H?$.tip(`Lewy kciuk skręca, prawy: gaz i hamulec`+(e===`pok`?` · jedź bokiem po punkty`:``),6):e===`pok`?$.tip(`Jedź bokiem i zbieraj punkty · T przenosi do znajomego · R na drogę`,7):$.tip(`W gaz · S hamulec · A D skręt · Spacja ręczny · O radio`,7)}function iS(e){y7=`end`,Z.paused=!0;let t=J.name||`Gość`,n=``;if(b7===`inf`){let e=Math.floor(o9),r=wx.inf[0]?.m||0;wx.inf.push({m:e,n:t}),wx.inf.sort((e,t)=>t.m-e.m).splice(8),n=e>r?`Nowy rekord!`:`Rekord: `+e5(r),document.getElementById(`eb`).textContent=e5(e)}else{let e=wx.spr[0]?.t||1e9;wx.spr.push({t:S7,n:t}),wx.spr.sort((e,t)=>e.t-t.t).splice(8),n=S7<e?`Nowy rekord!`:`Rekord: `+Ex(e),document.getElementById(`eb`).textContent=Ex(S7)}Tx(),document.getElementById(`et`).textContent=e,document.getElementById(`es`).textContent=`${n} · czas ${Ex(S7)}`,$.clear(),$.open(`end`)}var aS={mode:rS,resume(){y7===`pause`&&(y7=`drive`,Z.paused=!1,$.clear(),$.show(`hud`))},again(){rS(b7)},pokoj(){l7.stworz(J.name)},dolacz(){l7.dolacz(document.getElementById(`pc`).value,J.name)},jedz(){l7.gospodarz?l7.jedz():l7.jedzie&&(b7===`pok`&&y7===`pause`?aS.resume():rS(`pok`))},wyjdz(){let e=b7===`pok`&&y7!==`menu`;l7.wyjdz(),e&&(y7=`menu`,b7=`inf`,$.clear(),tS(),$.show(`menu`))},kopiuj(){let e=`${location.hostname===`localhost`?`https://maciekmajowicz-ship-it.github.io/zamiec/`:location.origin+location.pathname}?pokoj=${l7.kod}`,t=document.getElementById(`pkop`);navigator.clipboard.writeText(e).then(()=>{t.textContent=`Skopiowane, wyślij znajomym`},()=>{t.textContent=e}),setTimeout(()=>{t.textContent=`Kopiuj link dla znajomych`},4e3)},menu(){l7.w&&b7===`pok`?(y7=`menu`,$.clear(),tS(),$.show(`menu`),$.open(`pok`)):y7===`pause`&&b7===`inf`&&o9>50?iS(`Koniec trasy`):(y7=`menu`,$.clear(),tS(),$.show(`menu`))},pause(){y7===`drive`?(y7=`pause`,Z.paused=!0,$.open(`set`)):y7===`pause`&&aS.resume()},full(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})},mute(){Z.muted=!Z.muted,$.tip(Z.muted?`Dźwięk wyłączony`:`Dźwięk włączony`,1.5)},radio(){Z.start(),Z.toggle(),nS()},moja(){Z.start(),Z.swoja(!Z.moja),nS()},spotify(){Z.start(),Z.swoja(!0),nS();let e=document.createElement(`a`);e.href=`spotify:`,e.click()},click(){Z.on&&Z.click()},info:()=>`${X.w} × ${X.h}`,files(e){if(!e.length)return;Z.start(),Z.playing=!0;let t=3+Z.files.length;Z.files.push(...e),Z.track=t-1,Z.skip(1)},apply:E9,rec(){if(C9){C9.stop();return}let e=v5.captureStream(60),t=[];if(Z.on){let t=Z.c.createMediaStreamDestination();Z.out.connect(t),t.stream.getAudioTracks().forEach(t=>e.addTrack(t))}C9=new MediaRecorder(e,{videoBitsPerSecond:24e6}),C9.ondataavailable=e=>t.push(e.data),C9.onstop=()=>{let e=document.createElement(`a`);e.href=URL.createObjectURL(new Blob(t,{type:`video/webm`})),e.download=`drift-enjoyer-${Date.now()}.webm`,e.click(),C9=null,$.set(`rr`,`Nagraj przejazd`),$.tip(`Film zapisany w Pobranych`,3)},C9.start(1e3),$.set(`rr`,`Zatrzymaj nagranie`),$.tip(`Nagrywanie: V kończy`,2.5)}},$=new t5(aS),oS=H?new v2(e=>{dispatchEvent(new KeyboardEvent(`keydown`,{code:e})),x9.delete(e)}):null,sS;H&&(addEventListener(`orientationchange`,()=>setTimeout(E9,250)),addEventListener(`pointerup`,()=>{!document.fullscreenElement&&document.fullscreenEnabled&&document.documentElement.requestFullscreen({navigationUI:`hide`}).then(()=>screen.orientation.lock?.(`landscape`)).catch(()=>{})},{once:!0}));var cS=()=>{H&&document.visibilityState===`visible`&&navigator.wakeLock?.request(`screen`).then(e=>{sS?.release?.(),sS=e}).catch(()=>{})};document.addEventListener(`visibilitychange`,()=>{y7===`drive`&&cS()});var lS=()=>$.pokoj(l7,h5,b7===`pok`&&(y7===`drive`||y7===`pause`));l7.zmiana=()=>{u7.lista(l7),lS()},l7.start=()=>rS(`pok`),l7.stan=(e,t)=>u7.dodaj(e,t),l7.koniec=e=>{u7.lista(l7),b7===`pok`&&y7!==`menu`&&(y7=`menu`,b7=`inf`,$.clear(),tS(),$.show(`menu`),$.open(`pok`)),l7.status=e,lS()},addEventListener(`pagehide`,()=>l7.wyjdz()),addEventListener(`resize`,eS),addEventListener(`blur`,()=>{x9.clear(),y7===`drive`&&b7!==`pok`&&!window.test&&aS.pause()}),addEventListener(`keydown`,e=>{if((e.target.tagName!==`INPUT`||e.target.type!==`text`)&&([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code)&&y7===`drive`&&e.preventDefault(),x9.add(e.code),!(e.repeat||e.ctrlKey)))switch(e.code){case`Escape`:case`KeyP`:$.screen===`pan`?$.back():y7===`drive`&&aS.pause();break;case`KeyU`:case`KeyJ`:J.manual&&y7===`drive`&&Q.shift(e.code===`KeyU`?1:-1);break;case`KeyE`:hS(`wiper`);break;case`KeyL`:hS(`beam`);break;case`KeyX`:hS(`hazard`);break;case`KeyI`:hS(`lamp`);break;case`KeyB`:hS(`dim`);break;case`KeyG`:hS(`lights`);break;case`KeyC`:y7===`drive`&&!H&&(e7=!e7,t9=n9=r9=i9=t7=n7=0,e7&&($.tip(H?`Widok z zewnątrz · przeciągnij palcem, żeby się rozejrzeć`:`Widok z zewnątrz (beta) · C wraca do kabiny · mysz obraca, kółko przybliża`,4),r7=Q.yaw,T5.wczytaj().catch(()=>{e7=!1,$.tip(`Nie udało się wczytać auta`,3)})));break;case`KeyR`:if(y7===`drive`){let e=Math.max(6,Q.loc.s-4),t=Q.dist;Q.place(e),Q.dist=t,E7=0}break;case`KeyT`:if(y7===`drive`&&b7===`pok`&&C7<=0){let e=[...u7.m.values()].filter(e=>e.jest).sort((e,t)=>e.id-t.id);if(!e.length){$.tip(`Nikogo jeszcze nie ma na trasie`,2);break}let t=e[gS++%e.length],n=Q.dist;Q.place(Math.max(6,t.s-14)),Q.dist=n,E7=f7=0,y5.update(Q.loc.s,99),$.tip(`Jesteś za: `+t.nick,2)}break;case`KeyO`:aS.radio(),y7===`drive`&&$.tip(Z.title,2);break;case`KeyK`:Z.on&&Z.toggle();break;case`BracketRight`:case`BracketLeft`:Z.on&&(Z.playing=!0,Z.skip(e.code===`BracketRight`?1:-1),$.tip(Z.title,2));break;case`KeyM`:aS.mute();break;case`KeyH`:J.hud=!J.hud,$.sync(),Tx();break;case`KeyV`:aS.rec();break;case`KeyF`:aS.full()}}),addEventListener(`keyup`,e=>x9.delete(e.code)),v5.addEventListener(`pointerdown`,e=>{a9=!0,uS=0,fS=y7===`drive`?mS(e.clientX,e.clientY):null,v5.setPointerCapture(e.pointerId)}),addEventListener(`contextmenu`,e=>{y7===`drive`&&e.preventDefault()}),addEventListener(`pointerup`,e=>{a9&&uS<6&&y7===`drive`&&fS&&hS(fS.act),a9=!1});var uS=0,dS=0,fS=null;v5.addEventListener(`pointermove`,e=>{if(a9||y7!==`drive`){pS(``),v5.style.cursor=a9?`grabbing`:``;return}let t=mS(e.clientX,e.clientY);v5.style.cursor=t?`pointer`:`grab`,pS(t?t.name:``,e.clientX,e.clientY)});var pS=(e,t=0,n=0)=>{let r=document.getElementById(`hov`);r.style.opacity=e?`1`:`0`,e&&(r.textContent=e,r.style.left=t+`px`,r.style.top=n+`px`)};function mS(e,t){if(e7)return null;let n=new Th;X.inCam.updateMatrixWorld(),n.setFromCamera(new I(e/innerWidth*2-1,1-t/innerHeight*2),X.inCam);let r=null,i=9;for(let e of b5.hot){let t=n.ray.distanceToPoint(e.p);t<e.r&&t<i&&(i=t,r=e)}return r}function hS(e){Z.start(),Z.click(),b5.tapped(e);let t=b5.st,n=e=>{b5.say(e),$.tip(e.charAt(0)+e.slice(1).toLowerCase(),1.6)};e===`dsc`?(J.tc=!J.tc,E9(),Tx(),n(`DSC`+(J.tc?` WŁĄCZONE`:` WYŁĄCZONE`)),$.sync()):e===`seat`?(t.seat=(t.seat+1)%4,n(t.seat?`FOTEL `+`●`.repeat(t.seat):`FOTEL WYŁ.`)):e===`defog`?(t.defog=!t.defog,n(t.defog?`TYLNA SZYBA WŁ.`:`TYLNA SZYBA WYŁ.`)):e===`lamp`?(t.lamp=!t.lamp,n(t.lamp?`LAMPKA WŁ.`:`LAMPKA WYŁ.`)):e===`dim`?(t.dim=(t.dim+1)%3,n([`PODŚWIETLENIE PEŁNE`,`PODŚWIETLENIE SŁABE`,`PODŚWIETLENIE ZGASZONE`][t.dim])):e===`menu`?(t.page=(t.page+1)%3,t.msgT=0):e===`temp`?(t.temp=t.temp>=26?16:t.temp+1,n(`TEMP `+t.temp+`°C`)):e===`fan`?(t.fan=(t.fan+1)%7,n(`NAWIEW `+t.fan)):e===`dir`?(t.dir=(t.dir+1)%4,n([`NAWIEW: NOGI`,`NAWIEW: TWARZ`,`NAWIEW: SZYBA`,`NAWIEW: AUTO`][t.dir])):e===`ac`?(t.ac=!t.ac,n(t.ac?`A/C WŁ.`:`A/C WYŁ.`)):e===`max`?(t.max=!t.max,n(t.max?`ODMRAŻANIE WŁ.`:`ODMRAŻANIE WYŁ.`)):e===`rec`?(t.rec=!t.rec,n(t.rec?`OBIEG WEWN.`:`OBIEG ZEWN.`)):e===`volup`||e===`voldn`?(yx.music=U(Math.round(yx.music*10+(e===`volup`?1:-1))/10,0,1),Tx(),n(`GŁOŚNOŚĆ `+Math.round(yx.music*10))):e===`prev`?(Z.playing=!0,Z.skip(-1)):(e===`p1`||e===`p2`||e===`p3`)&&(Z.playing=!0,Z.skip(e[1]-1-Z.track)),e===`beam`?(w5.high=!w5.high,w5.high&&(w5.low=!0,w5.off=!1),$.tip(w5.high?`Światła drogowe (długie)`:`Światła mijania`,1.5)):e===`lights`?(w5.low=!w5.low,w5.off=!w5.low,w5.off&&(w5.high=w5.hazard=!1),$.tip(w5.low?`Światła włączone`:`Światła wyłączone`,1.5)):e===`hazard`?(w5.hazard=!w5.hazard,a7=0,$.tip(w5.hazard?`Światła awaryjne włączone`:`Światła awaryjne wyłączone`,1.5)):e===`wiper`?(J.wipers=!J.wipers,$.tip(J.wipers?`Wycieraczki automatyczne`:`Wycieraczki wyłączone`,1.5),E9(),Tx()):e===`radio`?Z.toggle():e===`next`&&(Z.playing=!0,Z.skip(1),$.tip(Z.title,2))}addEventListener(`pointermove`,e=>{if(a9&&y7===`drive`){if(uS+=Math.abs(e.movementX)+Math.abs(e.movementY),e7&&(t7-=e.movementX*.006,n7=U(n7-e.movementY*.004,-1.01,.3)),H)return;t9=U(t9-e.movementX*.0035,-1.35,1.35),n9=U(n9-e.movementY*.003,-.95,.75)}});var gS=0,_S=0,vS=L,yS=new vS,bS=new vS,xS=new R,SS=new yn,CS=new vS,wS=new vS,TS=new z,ES=new vS,eC=Array(y2).fill(null),tC=new Float32Array(y2);function nC(e){requestAnimationFrame(nC);{if(H){let t=e-g9;g9=e,t>4&&(m9=Math.min(m9,t)),++h9>90&&(p9=[60,72,90,120,144].reduce((e,t)=>Math.abs(t-1e3/m9)<Math.abs(e-1e3/m9)?t:e),h9=0,m9=99)}let t=H?y9():J.fps||(y7===`menu`||y7===`pause`?60:0);if(t&&e-w7<1e3/t-1.5)return}oS?.pokaz(y7===`drive`,b7===`pok`);let t=U((e-w7)/1e3,.001,.05);w7=e,oC+=(t-oC)*.2,sC+=t-oC;let n=U(sC*.1,-.002,.002);sC-=n;let r=Math.abs(t-oC)>oC*.8?t:Math.max(.001,oC+n);r===t&&(sC=0),x7+=r,cC=s4(cC,1/r,2,r);let i=y7===`drive`;if(i){C7>0&&(C7-=r,$.set(`cd`,C7>0?String(Math.ceil(C7)):``));let e=window.bot?window.bot(Q,v7):function(){let e=(...e)=>+!!e.some(e=>x9.has(e)),t={gas:e(`KeyW`,`ArrowUp`),brake:e(`KeyS`,`ArrowDown`),steer:e(`KeyD`,`ArrowRight`)-e(`KeyA`,`ArrowLeft`),hand:e(`Space`),digital:!0};oS&&!t.steer&&(t.gas||=oS.gas,t.brake||=oS.brake,t.hand||=oS.hand,t.steer=oS.steer,t.digital=!1);for(let e of navigator.getGamepads?.()||[]){if(!e)continue;let n=e.mapping===`standard`,r=e.axes[0]||0,i=Math.abs(r)<.06&&n?0:r,a=n?e.buttons[7]?.value||0:U((1-(e.axes[1]??1))/2),o=n?e.buttons[6]?.value||0:U((1-(e.axes[2]??1))/2),s=e.buttons.reduce((e,t,n)=>e|(t.pressed?1<<n:0),0),c=s&~_S;if(_S=s,c&512&&n&&aS.pause(),J.manual&&n&&(c&4&&Q.shift(-1),c&2&&Q.shift(1)),i||a>.03||o>.03||n&&s&1)return{gas:Math.max(t.gas,a),brake:Math.max(t.brake,o),steer:t.steer||(n?Math.sign(i)*Math.abs(i)**1.5:i*1.4),hand:Math.max(t.hand,n&&s&1?1:0),digital:!!t.steer}}return t}();if(C7>0){e.brake=1,e.hand=1;let t=e.gas;e.gas=0,Q.rpm=Math.max(Q.rpm,850+t*2600*(C7<2.7))}let t=y5.solids.filter(e=>(e.x-Q.x)**2+(e.z-Q.z)**2<200),n=r*(window.speed||1),i=Math.max(1,Math.ceil(n/c7));for(let r=0;r<i;r++)if(C7>0){let r=Q.auto;Q.auto=!1,Q.step(n/i,e,t),Q.auto=r}else Q.step(n/i,e,t);(function(e){if(c2)return function(e){let t=Math.sin(Q.yaw),n=Math.cos(Q.yaw),r=Q.kmh/3.6,i=Math.random;for(let a=0;a<4;a++){let o=-px[a>>1],s=a&1?.76:-.76,c=Q.x+t*o+n*s,l=Q.z-n*o+t*s,u=v7.locate(c,l,Q.loc.s,5),d=Q.slip[a],f=G(3.7,4.6,Math.abs(u.d));(r>.3||d>1)&&y5.slady.put(a,c,l,(e,t)=>y5.ground(e,t,u.s)??v7.height(u),Math.max(U((d-1.6)*.22,0,.8)*(1-f),f*.4),.1);let p=(1-f)*G(3,9,d)*60+f*G(2,14,r)*16;for(bC+=e*p;bC>1;)bC--,C5.add(c+(i()-.5)*.2,v7.height(u)+.08,l+(i()-.5)*.2,Q.vx*.25+(i()-.5),.5+i()*.7,Q.vz*.25+(i()-.5),.1+i()*.12,f>.5?.05:.09+i()*.06,.7+i()*.8,1.1)}}(e);let t=Math.sin(Q.yaw),n=Math.cos(Q.yaw),r=Q.kmh/3.6,i=Q.lat,a=Math.random,o=[-px[0],-px[0],-px[1],-px[1]],s=[-.76,.76,-.76,.76];for(let c=0;c<4;c++){let l=Q.x+t*o[c]+n*s[c],u=Q.z-n*o[c]+t*s[c],d=v7.locate(l,u,Q.loc.s,5),f=v7.height(d),p=G(3.8,5.8,Math.abs(d.d)),m=Q.slip[c],h=Q.wheel[c]*.315;(r>.3||m>1)&&(y5.press(c,d.s,d.d,p>.02?.3*p:0),y5.slady.put(c,l,u,(e,t)=>y5.ground(e,t,d.s)??f,U(.42+m*.09,0,.95)*(1-G(0,.09,p)),.105+p*.05));let g=U((m-.5)/4.5);for(dC[c]+=e*(g*1300+U(r/25)*90+p*U(r/8)*520);dC[c]>1;){dC[c]--;let o=a(),d=U(h-Q.fwd,-16,18)*(.15+a()*.55),_=a()*a(),v=(m>1.5?Math.sign(i)*_*(1+m*.3):0)+(a()-.5)*1.5+s[c]*p*3*a(),y=.3+(a()*a()*.8+_*.5)*(1+m*.5+p*r*.28),b=.5+a()*.5,x=a()*e,S=l+(a()-.5)*.2-Q.vx*x,C=u+(a()-.5)*.2-Q.vz*x,w=f+.02+a()*.08,T=Q.vx*b-t*d+n*v,E=Q.vz*b+n*d+t*v;o<.05?C5.add(S,w,C,T*.6,y*.4,E*.6,.1+a()*.12,.018+g*.03+p*.025,.35+a()*.6,.9+m*.05):o<.13?C5.add(S,w,C,T,y*1.1,E,.008+a()**3*.02,.95,1.1+a()*.7,0):C5.add(S,w,C,T,y,E,.0018+a()**2*.0055,.9,.7+a()*.8,0)}}let c=U((Math.abs(i)/Math.max(4,r)-.16)*2.6)*U((r-3)/8),l=Q.deep*U((r-2)/8)+c*.8+.012*U(r/25);for(fC+=e*l*900;fC>1;){fC--;let o=a(),s=a()<c*.45,l=s?Math.sign(i)*(.92+a()*.2):(a()-.5)*1.8,u=s?a()*2.1:2.16+a()*.3,d=a()*e,f=Q.x+t*u+n*l-Q.vx*d,p=Q.z-n*u+t*l-Q.vz*d,m=.35+a()*.6,h=1.3+a()*(1.6+r*.17),g=s?0:l*.7+Math.sign(i)*c*a()*1.5;o<.035?C5.add(f,Q.y+.3+a()*.3,p,Q.vx*.75,h*.6,Q.vz*.75,.12+a()*.16,.045+a()*.05,.5+a()*.7,.9):C5.add(f,Q.y+.3+a()*.4,p,Q.vx*m+n*g,h,Q.vz*m+t*g,o<.14?.008+a()**3*.022:.0018+a()**2*.006,.92,.9+a()*.8,0)}let u=G(.08,.55,Q.deep)*G(1.5,10,r);if(u>.02){for(b5.snow.value=Math.min(1.5,b5.snow.value+u*e*1.7),x5.gruz=Math.min(1,x5.gruz+u*e*1.3),o7+=u*e*.7,pC+=e*u*(170+r*20);pC>1;){pC--;let i=(a()-.5)*1.9,o=2.1+a()*.5,s=a()*e,c=Q.x+t*o+n*i-Q.vx*s,l=Q.z-n*o+t*i-Q.vz*s,u=.5+a()*.42,d=2.2+a()*(1.4+r*.13),f=i*1.1,p=a();p<.16?C5.add(c,Q.y+.5+a()*.3,l,Q.vx*(u+.1),d*.8,Q.vz*(u+.1),.1+a()*.2,.1+a()*.12,.6+a()*.7,1.1):C5.add(c,Q.y+.5+a()*.35,l,Q.vx*u+n*f,d,Q.vz*u+t*f,p<.5?.009+a()**2*.026:.003+a()**2*.006,.95,1+a()*.8,0)}for(let t=0;t<2;t++)a()<u*e*22&&x5.splat(o6+a()*i6,a()**1.6*a6,.007+a()**2*.026,.7+a()*.4);a()<u*e*14&&S5.splat(o6+a()*i6,a()**1.7*a6*.5,.005+a()**2*.014,.6+a()*.4)}let d=G(4,24,r)*e*(.05+.16*b5.snow.value)*(1-u);if(d>0&&b5.snow.value>.02){b5.snow.value=Math.max(0,b5.snow.value-d);for(let i=e*230*G(4,18,r)*Math.min(1.2,b5.snow.value)+a();i>1;i--){let e=a(),r=e<.5?(a()-.5)*1.4:Math.sign(a()-.5)*.92,i=e<.5?1.1+a()*.7:.58,o=e<.5?.98:1.09;C5.add(Q.x+t*i+n*r,Q.y+o,Q.z-n*i+t*r,Q.vx*.8,.5+a()*.9,Q.vz*.8,a()<.25?.006+a()*.008:.0018+a()*.004,.9,.6+a()*.5,0),e<.5&&a()<.3&&x5.splat(o6+a()*i6,a()*a6,.004+a()*.012,.5)}}else r<2&&(b5.snow.value=Math.min(1,b5.snow.value+e*.004))})(r),b7===`pok`&&function(e){let t=Math.abs(Math.atan2(Q.lat,Math.max(2,Math.abs(Q.fwd))));C7<=0&&t>.19&&Q.kmh>25&&Q.fwd>0&&Q.deep<.5?(f7+=e*t*Q.kmh*2.2,p7=.7,m7=Math.round(t*57.3)):(p7-=e)<=0&&f7&&(Q.deep<.9&&(d7+=Math.round(f7)),f7=0),$.drift(Math.round(f7),m7,f7>15)}(r),C7<=0&&(S7+=r*(window.speed||1)),y5.update(Q.loc.s),o9=Math.max(o9,Q.loc.s-6),E7-=r,b7===`spr`&&o9>=s7?iS(`Meta`):Q.damage>=1&&(b7===`pok`?Q.damage=.5:iS(`Auto rozbite`))}else y7===`menu`&&y5.update(Q.loc.s);(function(e){if(l7.w&&b7===`pok`&&y7!==`menu`){if((h7-=e)<=0){h7=Math.max(h7+.05,0);let e=(e,t=1e3)=>Math.round(e*t)/t,t=+!!w5.low|(w5.high?2:0)|(Q.braking>.05?4:0)|(Q.gear===0?8:0)|(w5.blink?16:0)|r2<<5,n=y7===`pause`;l7.nadaj([e(performance.now()/1e3),e(Q.x),e(Q.y),e(Q.z),e(Q.yaw,1e4),e(Q.pitch,1e4),e(Q.roll,1e4),n?0:e(Q.vx),n?0:e(Q.vz),e(Q.steer),e((Q.wheel[2]+Q.wheel[3])/2,10),t,d7,e(Q.loc.s,10)])}(g7-=e)<=0&&(g7=.3,$.tabela([{nick:J.name||`Ty`,k:h5[l7.ja%8],pkt:d7,d:``},...[...u7.m.values()].map(e=>{let t=Math.round((e.s-Q.loc.s)/5)*5;return{nick:e.nick,k:h5[e.id%8],pkt:e.pkt,d:e.jest?t?(t>0?`↑ `:`↓ `)+e5(Math.abs(t)):`obok`:``}})].sort((e,t)=>t.pkt-e.pkt)))}})(r),function(e){if(!H||y7!==`drive`||document.hidden||(l9+=e)<2)return;l9=0;let t=s9,n=b9(y9()),r=f9||J.fps?.5:.65;if(cC<n*.86){if(d9++,!J.tj&&s9>r)u9>0&&(c9=Math.max(.5,s9-.1)),s9=Math.max(r,s9-(cC<n*.6?.2:.1)),u9=0;else if(!J.fps&&!f9&&d9>1&&(f9=!0,s9=c9=1,u9=d9=0,v9(),J.tj))return}else d9=0,!J.tj&&cC>n*.95&&s9<c9&&++u9>4&&(s9=Math.min(c9,s9+.1),u9=1);s9!==t&&(X.scale=s9,eS(),v9())}(r),function(e,t,n){let r=y7===`menu`;SS.setFromEuler(new wr(Q.pitch,-Q.yaw,Q.roll*-1,`YXZ`)),wS.set(Q.x,Q.y+i2,Q.z);let i=Q.kmh/3.6,a=U(i/28)*(8e-4+Q.deep*.004);e9=s4(e9,0,5,t);let o=e9*.045;e&&(S9.z=s4(S9.z,U(Q.ax*.003,-.03,.03),2,e),S9.x=s4(S9.x,U(-Q.ay*.0028,-.025,.025),1.8,e),S9.y=u4(x7*17,1)*a+U(Q.vy*.004,-.02,.02),S9.r=s4(S9.r,U(Q.ay*.0025,-.02,.02),1.8,e));let s=U(-Q.steer*.2-(i>4?Math.atan2(Q.lat,Math.abs(Q.fwd)+2)*.25:0),-.2,.2);iC=s4(iC,s,1.5,t),aC=s4(aC,iC,2.2,t),a9?dS=0:dS-=t,!a9&&dS<=0&&(t9=s4(t9,0,1.6,t),n9=s4(n9,0,1.6,t)),r9=s4(r9,t9,9,t),i9=s4(i9,n9,9,t);let c=Math.atan(Math.tan(X.inCam.fov*Math.PI/360)*X.inCam.aspect),l=eb.z+J.seatZ-.49,u=Math.max(.35,Math.atan2(.73+eb.x,l)-c+.16),d=Math.max(.35,Math.atan2(.73-eb.x,l)-c+.16);t9=U(t9,-d,u);let f=U(-.02+r9+aC,-d,u),p=r?CS.set(.2+Math.sin(x7*.11)*.015,1.13+Math.sin(x7*.17)*.008,-.22):CS.set(eb.x+S9.x+u4(x7*31,3)*o,eb.y+J.seatY+S9.y+u4(x7*29,5)*o,eb.z+J.seatZ+S9.z),m=new wr(r?.03+Math.sin(x7*.13)*.006:-.1+i9,r?.02+Math.sin(x7*.09)*.02:f,r?0:S9.r+u4(x7*27,8)*o,`YXZ`),h=new yn().setFromEuler(m),g=r?T5.gotowe:e7;if(X.tp=T5.g.visible=g,r&&g){let e=new yn().setFromEuler(new wr(-.1,-Q.yaw+2.62+Math.sin(x7*.07)*.32,0,`YXZ`)),t=SS.clone().invert(),n=innerWidth/innerHeight;p.set(-U(n-.9,0,1)*1.55,.05,6.3).applyQuaternion(e),p.y+=.85,p.applyQuaternion(t),h.copy(t).multiply(e)}else if(g){let e=Q.yaw-r7;e-=Math.round(e/6.28318)*6.28318,r7+=e*(1-Math.exp(-2.6*t));let n=U(.24-n7,-.06,1.25),r=new yn().setFromEuler(new wr(-n,-r7+t7,0,`YXZ`)),i=SS.clone().invert();p.set(0,0,i7).applyQuaternion(r),p.y+=1.05,p.applyQuaternion(i),h.copy(i).multiply(r)}X.inCam.position.copy(p),X.inCam.quaternion.copy(h),bS.copy(yS),yS.copy(p).applyQuaternion(SS).add(wS);let _=(r||g?50:J.fov)+(n?G(8,45,i)*2:0);Math.abs(_-X.cam.fov)>.01&&(X.cam.fov=X.inCam.fov=_,X.cam.updateProjectionMatrix(),X.inCam.updateProjectionMatrix()),X.cam.position.set(0,0,0),X.cam.quaternion.copy(SS).multiply(h),X.camDelta.subVectors(yS,bS),X.camDelta.length()>8&&X.camDelta.set(0,0,0),y5.root.position.set(-yS.x,-yS.y,-yS.z),X.body.makeRotationFromQuaternion(SS),X.body.setPosition(TC.copy(wS).sub(yS)),T5.snieg=b5.snow.value,g?T5.update(t*(y7===`pause`?0:1),Q,SS,TC,(e,t)=>y5.ground(e,t,Q.loc.s)??Q.y,b5.st.lamp,[1,.4,0][b5.st.dim]):b5.aimMirrors(p),b7===`pok`&&u7.m.size&&(u7.klatka(t,yS,X.cam,(e,t,n)=>y5.ground(e,t,n),!r&&y7!==`pause`),y7!==`pause`&&(function(e){if(c2)return;let t=Math.random;for(let n of u7.m.values()){if(!n.jest||!n.zew.g.visible)continue;let r=n.car;if((r.x-Q.x)**2+(r.z-Q.z)**2>6400)continue;let i=Math.sin(r.yaw),a=Math.cos(r.yaw),o=Math.abs(n.vx*a+n.vz*i),s=Math.hypot(n.vx,n.vz),c=o+Math.max(0,Math.abs(r.wheel[2])*.315-s);for(n.slad+=e*(U(s/20)*50+U((c-.8)/5)*260);n.slad>1;){n.slad--;let e=t()<.5?-.76:.76,o=r.x-i*1.35+a*e,s=r.z+a*1.35+i*e;t()<.3?C5.add(o,r.y+.1,s,n.vx*.5+t()-.5,.4+t()*.6,n.vz*.5+t()-.5,.12+t()*.16,.03+U(c/8)*.04,.6+t()*.7,1.1):C5.add(o,r.y+.05,s,n.vx*.6+(t()-.5)*2.5,.5+t()*(1+c*.25),n.vz*.6+(t()-.5)*2.5,.002+t()**2*.012,.9,.6+t()*.7,0)}}}(t),function(){for(let e of u7.m.values()){if(!e.jest||!e.zew.g.visible)continue;let t=e.car,n=Math.hypot(e.vx,e.vz);if(n<.3||(t.x-Q.x)**2+(t.z-Q.z)**2>9e4)continue;let r=Math.sin(t.yaw),i=Math.cos(t.yaw);for(let a of y5.solids){if(a.down||a.kind===`tree`||a.kind===`lamp`&&n<6.5)continue;let o=a.x-t.x,s=a.z-t.z;o*o+s*s>9||Math.abs(o*r-s*i)>2.2+a.r||Math.abs(o*i+s*r)>.88+a.r||(a.down=!0,y5.smash(a,e.vx,e.vz,n,t))}}}())),b2.uTime.value=x7%3600,b2.uFog.value=c2?.0052:.0185*(.72+.28*J.snieg),X.wp.copy(yS),function(e){let t=b7===`pok`?u7.lampy.filter(e=>!e.dead).sort((e,t)=>Math.hypot(e.x-Q.x,e.z-Q.z)-Math.hypot(t.x-Q.x,t.z-Q.z)).slice(0,H?1:3):[],n=y2-t.length,r=(c2?[]:y5.lamps).filter(e=>!e.dead).map(e=>({l:e,b:e.s<Q.loc.s-8,d:Math.hypot(e.x-Q.x,e.z-Q.z)})).sort((e,t)=>e.d-t.d).filter((e,t,n)=>!e.b||n.slice(0,t).filter(e=>e.b).length<2&&e.d<75).slice(0,n).map(e=>e.l);r.push(...t);for(let t=0;t<y2;t++){let n=eC[t],i=n&&r.includes(n);tC[t]=n?.dead?0:s4(tC[t],+!!i,i?n&&Math.hypot(n.x-Q.x,n.z-Q.z)<90?12:4:9,e),n&&!i&&tC[t]<.02&&(eC[t]=null)}for(let e of r)if(!eC.includes(e)){let t=eC.indexOf(null);t>=0&&(eC[t]=e,tC[t]=0)}for(let e=0;e<y2;e++){let t=eC[e],n=b2.uLC.value[e],r=b2.uL.value[e];t?(n.copy(t.col).multiplyScalar(74*tC[e]),r.set(t.x-yS.x,t.y-yS.y,t.z-yS.z)):(n.setRGB(0,0,0),r.set(0,-999,0))}}(t),b2.uHI.value=s4(b2.uHI.value,+!!w5.low,12,t),b2.uHigh.value=s4(b2.uHigh.value,+!!w5.high,12,t);{a7+=t;let e=w5.hazard&&a7%.74<.4;e!==w5.blink&&(w5.blink=e,y7===`drive`&&Z.tick(e)),b2.uHz.value=s4(b2.uHz.value,e?5.5:0,22,t),b2.uTP.value.set(0,o2.tylY,o2.tylZ).applyQuaternion(SS).add(wS).sub(yS);let n=Q.braking>.05&&y7!==`menu`;Q.gear===0?b2.uTC.value.setRGB(6,5.2,4.4):b2.uTC.value.setRGB(n?4:.5,n?.16:.025,n?.09:.012),(w5.off||!w5.low&&!n&&Q.gear)&&b2.uTC.value.setScalar(0)}b2.uHP.value.set(0,o2.lampY,o2.lampZ).applyQuaternion(SS).add(wS).sub(yS),b2.uHF.value.set(0,-.012,-1).normalize().applyQuaternion(SS),b2.uHR.value.set(1,0,0).applyQuaternion(SS),b2.uHU.value.set(0,1,-.012).normalize().applyQuaternion(SS);let v=X.flakeM.uniforms,y=ES,b=new vS(2.2+u4(x7*.13,4)*2.4,-1.35,1.4+u4(x7*.1,9)*2.2);xC.addScaledVector(b,t*(y7===`pause`?0:1)),y.set(xC.x-yS.x,xC.y-yS.y,xC.z-yS.z),v.uOff.value.set((y.x%n4.x+n4.x)%n4.x,(y.y%n4.y+n4.y)%n4.y,(y.z%n4.z+n4.z)%n4.z),v.uRel.value.set(b.x-Q.vx,b.y,b.z-Q.vz),v.uSh.value=1/55,xS.makeRotationFromQuaternion(SS.clone().invert()),xS.setPosition(p),v.uCar.value.copy(xS);let x=SS.clone().invert(),S=b2.uL.value.map((e,t)=>{let n=e.clone(),r=n.lengthSq(),i=b2.uLC.value[t];return{q:n,c:i,k:(i.r+i.g+i.b)/(r+6)}}).sort((e,t)=>t.k-e.k);b5.lights.forEach((e,t)=>{let n=S[t],r=n.q.lengthSq();SC.copy(n.q).applyQuaternion(x).normalize();let i=G(-.05,.15,SC.y);e.position.copy(e.target.position).addScaledVector(SC,3.4),e.color.copy(n.c).multiplyScalar(1/74),e.intensity=74/(r+6)*i*3*Math.exp(-Math.sqrt(r)*.012)*(t?.8:1)}),TS.setRGB(0,0,0);for(let e of S.slice(0,5))TS.add(CC.copy(e.c).multiplyScalar(1/(e.q.lengthSq()+60)));if(TS.add(CC.setRGB(.09,.075,.055)),b5.bounce.color.copy(TS),b5.bounce.intensity=.05,b5.tint(TS),c2){let e=b5.lights[0];SC.set(.46,.76,.46).normalize().applyQuaternion(x),e.position.copy(e.target.position).addScaledVector(SC,3.4),e.color.setRGB(1,.9,.72),e.intensity=2.6,b5.lights[1].intensity=0}lC=Z.on&&Z.playing?1+Math.floor(Z.beat*14):0,b5.radioText=Z.on?Z.title:`RADIO`;{let t=b5.st;t.on=Z.on&&Z.playing,t.track=Z.track,t.vol=yx.music*10,t.dsc=J.tc,b5.road=v7,y7===`drive`&&C7<=0&&(t.secs+=e,t.metres+=i*e,t.vmax=Math.max(t.vmax,Q.kmh)),x5.heat=(.4+t.fan*.3)*(t.max?2.6:t.dir===2?1.6:1)*(.6+(t.temp-16)*.08)}if(b5.update(Math.max(e,1e-4),Q,x7,lC,u4(x7*2,3)*i*.05,w5),c2&&(b5.snow.value=0,x5.heat=4),e&&(((o7+=(c2?0:e*x5.moc)*(.02+.16*G(5,26,i)))>.32||b5.auto>.5)&&(b5.auto<.5&&(b5.auto=1),o7=0),x5.step(Math.min(e,.033),X.r,r?0:i,Q.ay,Q.ax,b5.wipeA,b5.wiping,x7),rC+=e,X.n&1&&(S5.step(Math.min(rC,.05),X.r,r?0:i,Q.ay,Q.ax,0,!1,x7),rC=0)),uC=s4(uC,+!!r,3,t),X.menu=X.tp?0:uC,X.exposure=r?.95:1.2,Z.update(t,Q,U(b5.wipeT/1.25)*2),hC.makeRotationFromQuaternion(SS).invert(),c2){let e=v7.at(Q.loc.s+40);y5.sun(X.r,e.x,e.y,e.z,yS)}else y5.shadows(X.r,eC);C5.step(t*(y7===`pause`?0:1),yS,b.x,b.z),y7!==`pause`&&y5.bits.step(t,v7,y5.puff),vC.copy(wS);let C=[];X.cam.updateMatrixWorld(),b2.uL.value.forEach((e,t)=>{let n=b2.uLC.value[t];if(n.r+n.g+n.b<1)return;let r=e.length();if(SC.copy(e).project(X.cam),SC.z>1||Math.abs(SC.x)>1.05||Math.abs(SC.y)>1.05)return;let i=G(1.05,.9,Math.abs(SC.x))*G(1.05,.9,Math.abs(SC.y));C.push({x:SC.x*.5+.5,y:SC.y*.5+.5,d:r,s:i*U(14/(r+5))*Math.exp(-r*.009)*.55,c:wC[t].copy(n).multiplyScalar(1/74)})}),C.sort((e,t)=>t.s-e.s);{let e=C[4]?.s||0;for(let t of C)t.s=Math.max(0,t.s-e)}b5.textures(X.rtF2().texture,X.up[1].texture,x5.drops.texture,x5.coverage,S5.drops.texture,S5.coverage),X.render(x7,t,C)}(i||y7===`menu`?r:0,r,i),function(){if(EC&&++ew%15==0&&(EC.textContent=J.kl&&y7===`drive`?`${Math.round(cC)} kl/s · ${X.w}×${X.h}`:``),nS(),$.set(`rt`,Z.moja?`Twoja muzyka`:Z.on&&Z.playing?Z.title:`Radio`),y7!==`drive`)return;let e=o9,t=wx.inf[0]?.m||1e3;$.set(`hs`,String(Math.round(Q.kmh))),$.set(`hg`,[`R`,`N`,`1`,`2`,`3`,`4`,`5`][Q.gear]),$.css(`obrt`,`--r`,Math.round(U(Q.rpm/7e3)*25)*4+`%`),$.set(`hd`,b7===`spr`?`${Math.floor(e)} / ${s7} m`:e5(e)),$.set(`ht`,Ex(S7));let n=U(b7===`spr`?e/s7:e/Math.max(t,1e3))*100;$.css(`hb`,`width`,n+`%`),$.css(`hr`,`left`,n+`%`);let r=v7.nextTurn(Q.loc.s);if(r&&r.s0-Q.loc.s<160){let e=r.s0-Q.loc.s;$.css(`tc`,`opacity`,`1`),$.css(`ta`,`transform`,r.dir>0?`none`:`scaleX(-1)`),$.css(`ta`,`display`,`block`),$.set(`td`,e>4?Math.round(e)+` m`:r.dir>0?`W prawo`:`W lewo`),$.set(`ts`,`≈ `+r.speed+` km/h`)}else $.css(`tc`,`opacity`,`0`);if(tw++%3==0){let e=``,t=Math.cos(Q.yaw),n=Math.sin(Q.yaw);for(let r=0;r<=150;r+=6){let i=v7.at(Q.loc.s+r),a=i.x-Q.x,o=i.z-Q.z;e+=`${r?`L`:`M`}${((a*t+o*n)*.6).toFixed(1)} ${((-a*n+o*t)*.6).toFixed(1)}`}$.attr(`mp`,`d`,e)}let i=Math.cos(v7.at(Q.loc.s).h-Q.yaw)<-.3&&Q.kmh>8;E7>0&&Q.kmh<25?$.warn(`UDERZENIE W DRZEWO`,H?`Przytrzymaj hamulec, żeby cofnąć`:`S · Cofnij`):Q.stuckT>2.5?$.warn(`UTKNĄŁEŚ`,H?`Użyj strzałki: wróć na drogę`:`R · Wróć na drogę`):i?$.warn(`ZŁY KIERUNEK`,`Zawróć`):Q.damage>.55?$.warn(`USZKODZENIA `+Math.round(Q.damage*100)+`%`,`Uważaj na drzewa`):$.warn(``,``)}()}var rC=0,iC=0,aC=0,oC=1/60,sC=0,cC=60,lC=0,uC=1;y5.puff=(e,t,n,r)=>{for(let i=0;i<r;i++){let r=Math.random()*6.28,i=Math.random()*2.2;C5.add(e+Math.cos(r)*.2,t+Math.random()*.5,n+Math.sin(r)*.2,Math.cos(r)*i,.5+Math.random()*1.8,Math.sin(r)*i,.08+Math.random()*.14,.16+Math.random()*.2,.7+Math.random(),.7)}};var dC=[0,0,0,0],fC=0,pC=0,mC=0,hC=new R,gC=new vS,_C=new vS,vC=new vS,yC=ab;C5.hit=(e,t,n,r,i,a,o)=>{let s=e-wS.x,c=t-wS.y,l=n-wS.z;if(s*s+l*l>6||c>1.75||c<.2||(gC.set(s,c,l).applyMatrix4(hC),Math.abs(gC.x)>.84||gC.z<-2.12||gC.z>2.1||gC.y>1.43))return!1;_C.set(r-vC.x,i-vC.y,a-vC.z).applyMatrix4(hC);let u=yC(gC),d=yC(_C);if(d<0&&u>=0&&_C.y>.9&&Math.abs(gC.x)<.74){let e=d/(d-u),[t,n]=ob(W(_C.x,gC.x,e),W(_C.y,gC.y,e));if(n<0||n>.92)return!0;mC++;let r=U(Q.kmh/60,.4,1.3);return o>.008?(x5.splat(t,n,.004+o*(.55+Math.random()*.8)*(1+r),.6+Math.random()*.4),o7+=.012):Math.random()<.6&&(x5.splat(t,n,.0025+o*(.6+r*.5),.55),o7+=.003),!0}return gC.y>.96&&gC.y<1.37&&Math.abs(_C.x)>=.76&&Math.abs(gC.x)<.8&&gC.z>-.6&&gC.z<1.3?((o>.006||Math.random()<.3)&&S5.splat(o6+((gC.z+.8)%i6+i6)%i6,gC.y-.85,.003+o*.5,.55),!0):gC.z<-.95?gC.y>.55&&gC.y<.92:u>=0&&(gC.y>.55||gC.y>.3&&Math.abs(gC.x)<.68)};var bC=0,xC=new vS,SC=new vS,CC=new z,wC=Array.from({length:y2},()=>new z),TC=new vS,EC=H?document.body.appendChild(Object.assign(document.createElement(`div`),{id:`kls`})):null,ew=0,tw=0;Object.assign(window,{siec:l7,goscie:u7,game:{get pkt(){return d7},orbita:(e,t,n)=>{t7=e,n7=.24-t,i7=n},get hits(){return mC},pyl:C5,szyba:x5,get car(){return Q},get state(){return y7},get fps(){return cC},get s(){return o9},get road(){return v7},gfx:X,cabin:b5,world:y5,snd:Z,act:aS,start:rS,skip(e){Q.place(e),y5.update(e,99)},U:b2}}),tS(),eS(),X.r.debug.checkShaderErrors=!1,b5.lamp.visible=!0;var nw=X.r.compileAsync(X.cabin,X.inCam);b5.lamp.visible=!1,await Promise.all([nw,X.r.compileAsync(X.cabin,X.inCam),X.r.compileAsync(X.world,X.cam),...X.rozgrzej()]).catch(()=>{}),document.getElementById(`start`)?.remove(),_7=u5(new URLSearchParams(location.search).get(`pokoj`)||``),$.show(localStorage.getItem(`zamiec`)||_7?`menu`:`name`),lS(),_7&&(document.getElementById(`pc`).value=_7,$.open(`pok`),l7.przygotuj(),l7.status=`Zaproszenie do pokoju `+_7+`. Wpisz ksywkę i kliknij „Dołącz”.`,lS()),Promise.all([y5.ready,b5.ready]).then(()=>{window.ready=!0}),requestAnimationFrame(e=>{w7=e,nC(e+16)}),location.hostname===`localhost`&&setInterval(()=>fetch(`/ping`).catch(()=>{}),2e4);