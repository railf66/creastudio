// Frost on the course windows. frost(canvas,n) draws it and returns set(t,x,y,wet): wet 0 = no melt water (freezing again), t 0 = frozen, 1 = thawed, x,y = where the finger touched (0..1).
(()=>{
const VS='attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0,1);}';
// the warm trail of a finger or cursor: mk = where it is warm (0..1); thin ice goes first, thick crystals last and come back first
const WARM=`uniform sampler2D mk;vec4 warm(vec4 c,vec2 u){float m=texture2D(mk,u).r,th=smoothstep(.45,1.,c.g),k=1.-smoothstep(th*.5+.04,th*.5+.42,m),e=k*(1.-k)*4.;c*=mix(k,1.,.05);return c+vec4(.9,.97,1.,1.)*e*.16*(1.-c.a);}`;
const FS2=`precision mediump float;varying vec2 u;uniform sampler2D ic;${WARM}void main(){gl_FragColor=warm(texture2D(ic,vec2(u.x,1.-u.y)),u);}`;
const FS=`precision highp float;varying vec2 u;uniform sampler2D tx;${WARM}uniform vec2 sz,c;uniform float t,n,wt;
float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
void main(){
 vec2 px=u*sz,q=vec2(mod(n,2.)<.5?u.x:1.-u.x,u.y);float s=min(1.,sz.x/420.),sy=min(1.,sz.y/525.);
 if(n>2.5)q.y=1.-q.y;float zm=n<1.5?.78:1.;vec2 a=vec2(q.x*s,q.y*sy)*zm;
 float cr=texture2D(tx,vec2(clamp(a.x,.004,.996)*.5,a.y)).r,fe=texture2D(tx,vec2(.5+clamp(a.x,.004,.996)*.5,a.y)).r;
 vec2 e2=min(px,sz-px);float ed=min(e2.x,e2.y),co=length(max(vec2(0),70.-e2)),nz=ns(px/34.+n*7.)*.65+ns(px/11.+n)*.35;
 float rim=smoothstep(78.,4.,ed+nz*58.-co*.35);                       // dense feathers along the frame
 float th=clamp(max(cr*(.55+.45*nz)+.10,rim*(.45+.6*fe)),0.,1.);     // how thick the ice is here
 float d=length((u-c)*sz)/length(sz);
 float m=t*2.35-d*1.05-nz*.34;                                        // melting front runs out from the finger
 // rivulets of melt water
 float run=0.,bead=0.;
 for(int i=0;i<9;i++){float k=float(i),r=h1(vec2(k,n+3.)),x=(k+.2+.6*r)/9.*sz.x+sin(px.y*.035+k*2.)*3.,st=.16+.42*h1(vec2(k*3.,n));
  float hy=(h1(vec2(n,k))*.45+pow(clamp((t-st)/(1.-st),0.,1.),1.6)*1.5)*sz.y,w=2.6+2.2*r,dx=abs(px.x-x);if(t>st){
  float top=h1(vec2(n,k))*.45*sz.y;run=max(run,smoothstep(w,w*.4,dx)*step(px.y,hy)*step(top,px.y));
  vec2 b=(px-vec2(x,hy))/vec2(w*1.25,w*1.7);bead=max(bead,smoothstep(1.,.75,length(b))*(.35+.65*smoothstep(.55,.1,length(b+vec2(.3,.35)))));}}
 run*=wt;bead*=wt;m+=run*.5*step(.01,t);
 float keep=smoothstep(34.,0.,ed+nz*48.-co*.6)*.9;                  // a little frost stays in the corners
 float left=max(th*(1.-smoothstep(-.12,.5,m-th*.55)),th*keep*smoothstep(1.,.0,t*.35));
 float haze=(.40+.16*nz)*(1.-smoothstep(-.18,.22,m))+run*0.;
 // small drops left on the wet glass
 vec2 g=px/13.,id=floor(g),f=fract(g)-.5;float r2=h1(id+n*5.);vec2 o=(vec2(h1(id+9.),h1(id+4.))-.5)*.5;float R=.10+.22*r2*step(.45,r2),dl=length((f-o)*vec2(1.,.9));
 float wet=smoothstep(.0,.25,m)*(1.-smoothstep(.55,1.05,t+r2*.25-.12))*step(.45,r2)*wt;
 float drop=smoothstep(R,R*.75,dl)*wet,lit=smoothstep(R*.55,0.,length(f-o+vec2(R*.3,R*.38)));
 vec3 ice=mix(vec3(.60,.79,.95),vec3(1.),smoothstep(.25,1.,max(cr*(.6+.6*nz),rim*fe*1.1)));
 float A=clamp(left*1.12+haze*(1.-left),0.,1.);vec3 C=ice*A;
 float w2=max(drop*(.16+.75*lit),bead*.8*step(.01,t)*(1.-smoothstep(.93,1.,t)));C+=vec3(.93,.98,1.)*w2*(1.-A);A+=w2*(1.-A);
 float front=smoothstep(.16,.0,abs(m-.05))*(1.-t)*step(.01,t)*.35;C+=vec3(1.)*front*(1.-A);A+=front*(1.-A);
 gl_FragColor=warm(vec4(C,A),u);}`;
let load;const img=src=>load||(load=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=()=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=window.FROST};s.onerror=no;document.head.append(s)}));
window.frost=async(cv,n,src)=>{const im=await img(src),g=cv.getContext('webgl',{premultipliedAlpha:true,alpha:true,preserveDrawingBuffer:true});if(!g)throw Error('no webgl');
 const prog=f=>{const P=g.createProgram();for(const[k,x]of[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,f]]){const s=g.createShader(k);g.shaderSource(s,x);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(s));g.attachShader(P,s)}g.bindAttribLocation(P,0,'p');g.linkProgram(P);return P};
 const P=prog(FS),Q=prog(FS2),U=k=>g.getUniformLocation(P,k);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
 // texture 0 = ice picture, 1 = warm trail (48x72), 2 = the finished frozen window, so that a trail costs one light pass per frame
 [0,1,2].forEach(i=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());for(const[k,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v)});
 g.activeTexture(g.TEXTURE0);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);g.pixelStorei(g.UNPACK_ALIGNMENT,1);
 const trail=a=>{g.activeTexture(g.TEXTURE1);g.texImage2D(g.TEXTURE_2D,0,g.LUMINANCE,48,72,0,g.LUMINANCE,g.UNSIGNED_BYTE,a)},cold=new Uint8Array(48*72);let kept=false;trail(cold);
 g.useProgram(P);g.uniform1i(U('tx'),0);g.uniform1i(U('mk'),1);g.useProgram(Q);g.uniform1i(g.getUniformLocation(Q,'mk'),1);g.uniform1i(g.getUniformLocation(Q,'ic'),2);
 const set=(t,x=.5,y=.5,wet=1)=>{kept=false;g.useProgram(P);const w=cv.clientWidth,h=cv.clientHeight,r=Math.min(1.5,devicePixelRatio||1),W=Math.round(w*r),H=Math.round(h*r);if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}g.viewport(0,0,W,H);
  g.uniform2f(U('sz'),w,h);g.uniform2f(U('c'),x,y);g.uniform1f(U('t'),t);g.uniform1f(U('wt'),wet);g.uniform1f(U('n'),n);g.drawArrays(g.TRIANGLES,0,3)};
 // warm(a): a = Uint8Array 48x72, how warm each spot of the frozen window is
 set.warm=a=>{if(!kept){trail(cold);set(0);g.activeTexture(g.TEXTURE2);g.copyTexImage2D(g.TEXTURE_2D,0,g.RGBA,0,0,cv.width,cv.height,0);kept=true}trail(a);g.useProgram(Q);g.drawArrays(g.TRIANGLES,0,3)};set.cool=()=>trail(cold);return set};
// ice crackle, soft hiss and a few drops; made on the spot, no sound files
let ac;window.frostSound=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();const t0=ac.currentTime+.02,out=ac.createGain();out.gain.value=.5;out.connect(ac.destination);
 const buf=ac.createBuffer(1,ac.sampleRate*2.4,ac.sampleRate),b=buf.getChannelData(0);for(let i=0;i<b.length;i++)b[i]=Math.random()*2-1;
 const nz=(at,len,vol,type,f,q,f2)=>{const s=ac.createBufferSource(),l=ac.createBiquadFilter(),g=ac.createGain();s.buffer=buf;l.type=type;l.Q.value=q;l.frequency.setValueAtTime(f,at);if(f2)l.frequency.exponentialRampToValueAtTime(f2,at+len);g.gain.setValueAtTime(vol,at);g.gain.exponentialRampToValueAtTime(.0005,at+len);s.connect(l).connect(g).connect(out);s.start(at,Math.random()*.5,len+.05)};
 for(let i=0;i<14;i++)nz(t0+i*.017+(i>6?.09:0),.03,.22+Math.random()*.25,'highpass',1500+i*160,.7); // paper note torn off
 for(let i=0;i<26;i++){const k=i/26;nz(t0+.3+k*k*1.5+Math.random()*.05,.015+Math.random()*.035,.55*(1-k*.7),'bandpass',2200+Math.random()*4200,6)}
 nz(t0,1.9,.10,'highpass',2600,.5,700);
 [[.7,980],[1.12,1320],[1.38,860],[1.8,1560],[2.15,1180]].forEach(([d,f])=>{const o=ac.createOscillator(),g=ac.createGain(),at=t0+d;o.frequency.setValueAtTime(f*.62,at);o.frequency.exponentialRampToValueAtTime(f*1.25,at+.07);g.gain.setValueAtTime(.0005,at);g.gain.exponentialRampToValueAtTime(.2,at+.012);g.gain.exponentialRampToValueAtTime(.0005,at+.2);o.connect(g).connect(out);o.start(at);o.stop(at+.25)})}catch(e){}};
// lift: up=1 the ride (motor, bell, doors), up=0 only the doors. door: latch, hinge, soft chord
const tone=(o_,at,f,len,vol,type='sine',f2)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,at);if(f2)o.frequency.linearRampToValueAtTime(f2,at+len);g.gain.setValueAtTime(.0004,at);g.gain.exponentialRampToValueAtTime(vol,at+Math.min(.03,len/4));g.gain.exponentialRampToValueAtTime(.0004,at+len);o.connect(g).connect(o_);o.start(at);o.stop(at+len+.05)};
const air=(out,at,len,vol,f,f2)=>{const b=ac.createBuffer(1,ac.sampleRate*len|0,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/d.length);const s=ac.createBufferSource(),l=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;l.type='bandpass';l.Q.value=.8;l.frequency.setValueAtTime(f,at);l.frequency.linearRampToValueAtTime(f2,at+len);g.gain.value=vol;s.connect(l).connect(g).connect(out);s.start(at)};
const start=()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();const g=ac.createGain();g.gain.value=.5;g.connect(ac.destination);return[g,ac.currentTime+.02]};
window.liftSound=up=>{try{const[g,t]=start();if(!up){tone(g,t,1319,.7,.16);return air(g,t+.05,.95,.3,320,520)}air(g,t+.3,1.4,.3,520,320);tone(g,t+1.8,62,3.2,.3,'triangle',92);tone(g,t+1.8,124,3.2,.05,'sawtooth',184);air(g,t+1.8,3.2,.12,200,420);
[523,587,659,784,880,1047,1175,1319].forEach((f,i)=>tone(g,t+2.4+i*.3,f,1.2,.045));for(const[f,d]of[[1047,4.8],[1319,4.8],[784,5.12]])tone(g,t+d,f,1.1,.14);air(g,t+5.2,1.7,.3,320,520);
[523,659,784,1047,1319,1568].forEach((f,i)=>tone(g,t+6+i*.16,f,2.6,.07));return()=>g.gain.setTargetAtTime(0,g.context.currentTime,.12)}catch(e){}};
window.pourSound=()=>{try{const[g,t]=start();air(g,t+.1,2,.22,500,1500);for(let i=0;i<22;i++){const f=320+i*24+Math.random()*160;tone(g,t+.25+i*.085+Math.random()*.03,f,.1,.05,'sine',f*1.5)}[784,1047,1319].forEach((f,i)=>tone(g,t+2.15+i*.09,f,1,.06))}catch(e){}};
window.doorSound=()=>{try{const[g,t]=start();air(g,t,.05,1.3,2600,1500);air(g,t+.09,.06,1,1200,700);air(g,t+.16,1,.2,260,480);[523,659,784,1047].forEach((f,i)=>tone(g,t+.35+i*.09,f,1.3,.07))}catch(e){}};
})();
