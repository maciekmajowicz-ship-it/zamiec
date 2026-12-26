// Sklada z pojedynczych galazek swierka (Poly Haven, CC0) dwie duze osniezone galezie -> public/tex/galaz.png
import sharp from 'sharp';
let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
const src='shots/twig.png', cut={A:[325,405,335,392],B:[650,460,330,392],C:[195,45,245,275],D:[670,40,290,340]};
const tw={};for(const k in cut){const[x,y,w,h]=cut[k];tw[k]=await sharp(src).extract({left:x,top:y,width:w,height:h}).png().toBuffer({resolveWithObject:true})}
async function sprite(k,len,deg){const s=len/cut[k][3],w=Math.round(cut[k][2]*s),h=Math.round(len);
 // podstawa galazki (dol, srodek) w centrum kwadratu, potem obrot
 const S=Math.ceil(h*2.1);const im=await sharp(tw[k].data).resize(w,h).png().toBuffer();
 const sq=await sharp({create:{width:S,height:S,channels:4,background:{r:0,g:0,b:0,alpha:0}}}).composite([{input:im,left:Math.round(S/2-w/2),top:Math.round(S/2-h)}]).png().toBuffer();
 const r=await sharp(sq).rotate(deg,{background:{r:0,g:0,b:0,alpha:0}}).png().toBuffer({resolveWithObject:true});return{b:r.data,s:r.info.width}}
const W=1024,H=1024,out=[];
for(let g=0;g<2;g++){const cx=256+g*512,list=[];
 for(let i=0;i<30;i++){const t=i/29,y=1000-t*760,side=i%2?1:-1,len=(300-170*t)*(.85+R()*.3),k='ABCD'[(R()*4)|0];list.push([k,len,side*(62-t*22+R()*14),cx,y])}
 list.push(['A',270,0,cx,290]);
 for(const[k,l,d,x,y]of list){const s=await sprite(k,l,d);out.push({b:s.b,s:s.s,x:Math.round(x-s.s/2),y:Math.round(y-s.s/2),g})}
}
const P=400,big=[];for(const o of out)big.push({input:o.b,left:o.x+P,top:o.y+P});
const full=await sharp({create:{width:W+2*P,height:H+2*P,channels:4,background:{r:0,g:0,b:0,alpha:0}}}).composite(big).png().toBuffer();
const {data:d}=await sharp(full).extract({left:P,top:P,width:W,height:H}).raw().toBuffer({resolveWithObject:true});
// snieg: osadza sie platami blisko osi galezi i na wierzchu galazek
const N=64,gr=Array.from({length:N*N},R),noise=(x,y)=>{x=(x%N+N)%N;y=(y%N+N)%N;const a=x|0,b=y|0,u=x-a,v=y-b,A=(a+1)%N,B=(b+1)%N;return(gr[b*N+a]*(1-u)+gr[b*N+A]*u)*(1-v)+(gr[B*N+a]*(1-u)+gr[B*N+A]*u)*v};
const cp=Uint8Array.from(d);const al=(x,y)=>x<0||y<0||x>=W||y>=H?0:cp[(y*W+x)*4+3];
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;let c=0;for(let q=-8;q<=8;q+=4)for(let e=-8;e<=8;e+=4)c+=al(x+q,y+e);c/=25*255;
 const n=noise(x/38,y/38)*.6+noise(x/11,y/11)*.4;let s=Math.min(1,Math.max(0,(n+c*.45-.72)*4));
 const fill=s>.5&&c>.3?255:0;const a=Math.max(cp[i+3],fill*Math.min(1,c*2));
 const base=[cp[i]*.62,cp[i+1]*.66,cp[i+2]*.66],w=215+30*noise(x/5,y/5);const k=cp[i+3]?s*.95:1;
 d[i]=base[0]*(1-k)+w*.95*k;d[i+1]=base[1]*(1-k)+w*.98*k;d[i+2]=base[2]*(1-k)+w*k;d[i+3]=a;
 if(a<4){d[i]=70;d[i+1]=80;d[i+2]=78}}
await sharp(d,{raw:{width:W,height:H,channels:4}}).png({compressionLevel:9}).toFile('public/tex/galaz.png');
await sharp({create:{width:W,height:H,channels:3,background:'#111820'}}).composite([{input:'public/tex/galaz.png'}]).toFile('shots/galaz.png');
