/* Photo effects and clip assembly for the photo and video rooms. Everything runs in the visitor's browser, nothing is uploaded. */
(()=>{
const clamp=v=>v<0?0:v>255?255:v,curve=f=>Uint8ClampedArray.from({length:256},(_,i)=>clamp(f(i/255)*255)),
S=(x,k)=>x+(x*x*(3-2*x)-x)*k; // contrast around the middle
const FX={
light:{r:x=>x**.68,sat:1.12},
vivid:{r:x=>S(x,.55),sat:1.5},
warm:{r:x=>S(x,.3)*1.06+.035,g:x=>S(x,.3)*.98+.01,b:x=>S(x,.3)*.76,sat:1.12,vig:.16},
cine:{r:x=>S(x,.8)*1.06-.015,g:x=>S(x,.8),b:x=>S(x,.8)*.82+.085,sat:.95,vig:.42},
film:{r:x=>.1+x*.86,g:x=>.075+x*.84,b:x=>.09+x*.74,sat:.72,grain:20,vig:.2},
bw:{r:x=>S(x,.85),sat:0,grain:9,vig:.18},
sharp:{r:x=>S(x,.18),sat:1.04,sharp:1.1},
dull:{r:x=>x**1.9*.86,sat:.8}};
// the picture cut to w x h (middle of the frame), with an effect
// fy: which part of a tall photo to keep, 0 top, 1 bottom
window.photoFx=(im,w,h,name,fy=.5)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true}),iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,k=Math.max(w/iw,h/ih);
x.imageSmoothingQuality='high';x.drawImage(im,(w-iw*k)/2,(h-ih*k)*fy,iw*k,ih*k);const f=FX[name];if(!f)return c;
const id=x.getImageData(0,0,w,h),d=id.data,R=curve(f.r),G=curve(f.g||f.r),B=curve(f.b||f.r),sat=f.sat??1,vig=f.vig||0,gr=f.grain||0;
if(f.sharp){const q=document.createElement('canvas'),z=q.getContext('2d',{willReadFrequently:true}),s=2;q.width=w;q.height=h;z.imageSmoothingQuality='high';const m=document.createElement('canvas');m.width=w/s|0;m.height=h/s|0;m.getContext('2d').drawImage(c,0,0,m.width,m.height);z.drawImage(m,0,0,w,h);const b=z.getImageData(0,0,w,h).data;for(let i=0;i<d.length;i++)if(i%4<3)d[i]=clamp(d[i]+(d[i]-b[i])*f.sharp)}
let seed=7;for(let y=0,i=0;y<h;y++){const dy=(y/h-.5)*2;for(let u=0;u<w;u++,i+=4){let r=R[d[i]],g=G[d[i+1]],b=B[d[i+2]];const l=r*.299+g*.587+b*.114;let m=1;if(vig){const dx=(u/w-.5)*2,q=(dx*dx+dy*dy)/2;m=1-vig*q*q*1.6}
let n=0;if(gr){seed=seed*16807%2147483647;n=(seed/2147483647-.5)*gr}d[i]=(l+(r-l)*sat)*m+n;d[i+1]=(l+(g-l)*sat)*m+n;d[i+2]=(l+(b-l)*sat)*m+n}}
x.putImageData(id,0,0);return c};
const STEP=2,LEN=8,ease=v=>v*v*(3-2*v),lim=v=>Math.min(1,Math.max(0,v));
function wrap(x,s,max){const o=[];let l='';for(const w of s.split(/\s+/)){if(l&&x.measureText(l+' '+w).width>max){o.push(l);l=w}else l=l?l+' '+w:w}if(l)o.push(l);return o}
// one moment n (seconds) of the clip: four pictures, two seconds each, slow zoom, soft change, caption
window.clipFrame=(x,W,H,pics,caps,n,still)=>{const i=Math.min(3,Math.floor(n/STEP)),p=n-i*STEP;x.globalAlpha=1;x.fillStyle='#1a0812';x.fillRect(0,0,W,H);
const put=(j,q,a)=>{const m=pics[j];if(!m)return;const z=still?1:1.02+.13*(j%2?1-q:q),w=W*z,h=H*z;x.globalAlpha=a;x.drawImage(m,(W-w)/2+(still?0:(j%2?-1:1)*W*.012*(q-.5)),(H-h)/2,w,h)};
const mix=i?ease(lim(p/.4)):1;if(mix<1)put(i-1,1+p/STEP*.15,1);put(i,p/STEP,mix);x.globalAlpha=1;
capDraw(x,W,H,caps[i],still?1:ease(lim((p-.12)/.35)))};
// a caption near the bottom of the frame, a = how far it has appeared
window.capDraw=(x,W,H,cap,a)=>{const s=(cap||'').trim();if(!s)return;
const g=x.createLinearGradient(0,H*.6,0,H);g.addColorStop(0,'#0000');g.addColorStop(1,'#000a');x.fillStyle=g;x.fillRect(0,H*.6,W,H*.4);
const k=W/720;x.font=`700 ${Math.round(44*k)}px "Golos Text",sans-serif`;x.textAlign='center';x.textBaseline='middle';
const l=wrap(x,s,W*.74),lh=56*k,bw=Math.max(...l.map(v=>x.measureText(v).width))+64*k,bh=l.length*lh+36*k,cy=H*.8+(1-a)*26*k;x.globalAlpha=a;x.fillStyle='#fffdf8';x.beginPath();x.roundRect?x.roundRect((W-bw)/2,cy-bh/2,bw,bh,20*k):x.rect((W-bw)/2,cy-bh/2,bw,bh);x.fill();
x.fillStyle='#2a1019';l.forEach((v,j)=>x.fillText(v,W/2,cy+(j-(l.length-1)/2)*lh+2*k));x.globalAlpha=1};
// a poster: colour field with the words, picture beside it (wide) or below it
window.posterDraw=(c,W,H,im,o)=>{c.width=W;c.height=H;const x=c.getContext('2d'),wide=W>H,[bg,ink]=o.col,u=Math.min(W,H)/1080,pad=78*u,tw=wide?W*.5:W,ph=wide?H:H*.56;
x.fillStyle=bg;x.fillRect(0,0,W,H);x.imageSmoothingQuality='high';const pw=wide?W-tw:W,p=photoFx(im,Math.round(pw),Math.round(ph),'',o.fy);x.drawImage(p,W-pw,H-ph,pw,ph);
x.fillStyle=ink;x.textBaseline='alphabetic';x.textAlign='left';const max=tw-pad*2,room=(wide?H:H-ph)-pad*2,fit=(s,f,size,lines)=>{let z=size,l;do{x.font=f.replace('$',z);l=wrap(x,s,max);if(l.length<=lines&&l.every(v=>x.measureText(v).width<=max))break;z-=2}while(z>16);return[z,l]};
const btn=o.s.trim(),bz=46*u,bh=btn?bz*2.1:0;let [hz,hl]=fit(o.h.trim(),'700 $px Unbounded,sans-serif',(H>W*1.5?112:98)*u,3),[ez,el]=fit(o.e.trim(),'500 $px "Golos Text",sans-serif',56*u,3);
const need=()=>hl.length*hz*1.1+(el.length?el.length*ez*1.35+ez*.6:0)+(wide&&bh?bh+30*u:bh*.5);while(need()>room&&hz>30*u){hz*=.95;ez*=.98;x.font=`700 ${hz}px Unbounded,sans-serif`;hl=wrap(x,o.h.trim(),max);x.font=`500 ${ez}px "Golos Text",sans-serif`;el=wrap(x,o.e.trim(),max)}
let y=wide?(H-need())/2:pad+(room-need())*.3;x.font=`700 ${hz}px Unbounded,sans-serif`;hl.forEach(l=>{y+=hz*1.1;x.fillText(l,pad,y-hz*.2)});y+=ez*.6;x.font=`500 ${ez}px "Golos Text",sans-serif`;el.forEach(l=>{y+=ez*1.35;x.fillText(l,pad,y-ez*.35)});
if(btn){let z=bz;do x.font=`700 ${z}px "Golos Text",sans-serif`;while(x.measureText(btn).width>max-60*u&&(z-=1)>14);const w=x.measureText(btn).width+64*u,by=wide?y+30*u:H-ph-bh/2;x.fillStyle=ink;x.beginPath();x.roundRect?x.roundRect(pad,by,w,bh,bh/2):x.rect(pad,by,w,bh);x.fill();x.fillStyle=bg;x.textBaseline='middle';x.fillText(btn,pad+32*u,by+bh/2+z*.04)}};
// plays the clip once into a recorder; resolves with a Blob (mp4 where the browser can, webm elsewhere)
window.clipFile=(pics,caps,tick)=>new Promise((ok,no)=>{const c=document.createElement('canvas');c.width=720;c.height=1280;if(!c.captureStream||!window.MediaRecorder)return no(Error('old'));
const type=['video/mp4;codecs=avc1.42E01F','video/mp4','video/webm;codecs=vp9','video/webm'].find(m=>MediaRecorder.isTypeSupported(m));if(!type)return no(Error('old'));
const x=c.getContext('2d');clipFrame(x,720,1280,pics,caps,0);const r=new MediaRecorder(c.captureStream(30),{mimeType:type,videoBitsPerSecond:7e6}),part=[];let t0=0,bad=0;
r.ondataavailable=e=>e.data.size&&part.push(e.data);r.onerror=()=>no(Error('rec'));r.onstop=()=>bad?no(Error('stop')):ok(new Blob(part,{type:type.split(';')[0]}));
const hide=()=>{if(document.hidden){bad=1;r.state!='inactive'&&r.stop()}},done=()=>{document.removeEventListener('visibilitychange',hide);r.state!='inactive'&&r.stop()};document.addEventListener('visibilitychange',hide);
const f=now=>{if(bad)return;t0=t0||now;const n=(now-t0)/1000;clipFrame(x,720,1280,pics,caps,Math.min(n,LEN-.001));if(tick(Math.min(1,n/LEN))===false){bad=1;return done()}n<LEN+.1?requestAnimationFrame(f):done()};r.start(500);requestAnimationFrame(f)});
})();
