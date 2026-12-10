/* GabYer background: faint PCB traces; light pulses run along them, leave a fading trail
   and branch at junctions like a nerve impulse. Off for prefers-reduced-motion. */
(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const wrap=document.createElement('div');wrap.className='gy-bg';wrap.setAttribute('aria-hidden','true');
const base=document.createElement('canvas'),glow=document.createElement('canvas');wrap.append(base,glow);
const st=document.createElement('style');
st.textContent='.gy-bg{position:fixed;inset:0;z-index:0;pointer-events:none}.gy-bg canvas{position:absolute;inset:0;width:100%;height:100%}@media print{.gy-bg{display:none}}';
document.head.append(st);document.body.prepend(wrap);
for(const el of document.querySelectorAll('body>header,body>main,body>footer')){const cs=getComputedStyle(el);if(cs.position==='static')el.style.position='relative';if(cs.zIndex==='auto')el.style.zIndex='1'}
const bx=base.getContext('2d'),gx=glow.getContext('2d');
const G=26,DIR=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];
let W=0,H=0,dpr=1,traces=[],roots=[],pulses=[],raf=0,last=0,nextSpawn=0,nextBurst=0;
const R=Math.random;
function build(){
  dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;
  for(const c of[base,glow]){c.width=W*dpr|0;c.height=H*dpr|0}
  bx.setTransform(dpr,0,0,dpr,0,0);gx.setTransform(dpr,0,0,dpr,0,0);
  const cols=Math.ceil(W/G)+1,rows=Math.ceil(H/G)+1,occ=new Uint8Array(cols*rows);traces=[];roots=[];pulses=[];
  const free=(x,y)=>x>=0&&y>=0&&x<cols&&y<rows&&!occ[y*cols+x];
  const grow=(x,y,d,len,depth)=>{
    const p=[[x,y]];occ[y*cols+x]=1;
    for(let s=0;s<len;s++){
      if(R()<.16)d=(d+(R()<.5?1:7))%8;
      const nx=x+DIR[d][0],ny=y+DIR[d][1];
      if(!free(nx,ny)){const a=(d+(R()<.5?1:7))%8,ax=x+DIR[a][0],ay=y+DIR[a][1];if(!free(ax,ay))break;d=a;x=ax;y=ay}else{x=nx;y=ny}
      occ[y*cols+x]=1;p.push([x,y]);
    }
    if(p.length<3)return null;
    const pts=p.map(([a,b])=>[a*G+.5,b*G+.5]),cum=[0];
    for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
    const t={pts,cum,len:cum[cum.length-1],kids:[]};traces.push(t);
    if(depth<3)for(let i=2;i<p.length-1;i++)if(R()<.11){
      const k=grow(p[i][0],p[i][1],(d+(R()<.5?2:6))%8,4+R()*16|0,depth+1);if(k)t.kids.push({at:t.cum[i],t:k})}
    return t;
  };
  const n=Math.round(cols*rows/70);
  for(let i=0;i<n*3&&roots.length<n;i++){const x=R()*cols|0,y=R()*rows|0;if(!free(x,y))continue;const t=grow(x,y,R()*8|0,8+R()*26|0,0);if(t)roots.push(t)}
  // static layer
  bx.clearRect(0,0,W,H);bx.lineJoin='round';bx.lineWidth=1;bx.strokeStyle='rgba(92,116,255,.07)';bx.fillStyle='rgba(92,116,255,.12)';
  for(const t of traces){bx.beginPath();t.pts.forEach(([x,y],i)=>i?bx.lineTo(x,y):bx.moveTo(x,y));bx.stroke();
    const [ex,ey]=t.pts[t.pts.length-1];bx.beginPath();bx.arc(ex,ey,2.2,0,7);bx.fill()}
  for(const t of roots){const [sx,sy]=t.pts[0];bx.strokeRect(sx-2.5,sy-2.5,5,5)}
  gx.clearRect(0,0,W,H);
}
const at=(t,d)=>{const c=t.cum;let i=1;while(i<c.length-1&&c[i]<d)i++;const k=(d-c[i-1])/((c[i]-c[i-1])||1),a=t.pts[i-1],b=t.pts[i];return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]};
function seg(t,d0,d1){gx.beginPath();const p=at(t,d0);gx.moveTo(p[0],p[1]);for(let i=1;i<t.cum.length;i++)if(t.cum[i]>d0&&t.cum[i]<d1)gx.lineTo(t.pts[i][0],t.pts[i][1]);const q=at(t,d1);gx.lineTo(q[0],q[1]);return q}
const spawn=(t,e,fork)=>pulses.push({t,d:0,e,fork,v:520+R()*700});
const TR=240,flashes=[];
function frame(now){
  raf=requestAnimationFrame(frame);
  const dt=Math.min(.05,(now-(last||now))/1000);last=now;if(!W)return;
  gx.clearRect(0,0,W,H);gx.globalCompositeOperation='lighter';gx.lineCap='round';gx.lineJoin='round';
  if(now>nextSpawn&&roots.length){spawn(roots[R()*roots.length|0],.55+R()*.35,.35);nextSpawn=now+220+R()*700}
  if(now>nextBurst&&roots.length){spawn(roots[R()*roots.length|0],1,.85);nextBurst=now+3500+R()*4000}
  for(let i=pulses.length-1;i>=0;i--){const p=pulses[i],t=p.t,d0=p.d,d1=d0+p.v*dt;p.d=d1;
    for(const k of t.kids)if(k.at>d0&&k.at<=d1&&p.e>.28&&R()<p.fork)spawn(k.t,p.e*.8,p.fork*.9);
    if(d0<t.len&&d1>=t.len){const q=t.pts[t.pts.length-1];flashes.push({x:q[0],y:q[1],e:p.e,t:now})}
    const head=Math.min(d1,t.len),tail=d1-TR*(.6+p.e*.4),a=p.e,N=8;
    if(tail>=t.len){pulses.splice(i,1);continue}
    for(let s=0;s<N;s++){const s0=Math.max(0,tail+(head-tail)*s/N),s1=Math.max(0,tail+(head-tail)*(s+1)/N);if(s1<=s0)continue;const k=((s+1)/N)**2;
      seg(t,s0,s1);gx.strokeStyle=`rgba(36,71,255,${.14*a*k})`;gx.lineWidth=7;gx.stroke();
      seg(t,s0,s1);gx.strokeStyle=`rgba(120,145,255,${.8*a*k})`;gx.lineWidth=1.5;gx.stroke()}
    if(d1<t.len){const q=at(t,head);gx.fillStyle=`rgba(225,232,255,${.85*a})`;gx.beginPath();gx.arc(q[0],q[1],1.7,0,7);gx.fill()}}
  for(let i=flashes.length-1;i>=0;i--){const f=flashes[i],k=1-(now-f.t)/600;if(k<=0){flashes.splice(i,1);continue}
    const r=gx.createRadialGradient(f.x,f.y,0,f.x,f.y,16);r.addColorStop(0,`rgba(110,135,255,${.6*f.e*k})`);r.addColorStop(1,'rgba(36,71,255,0)');gx.fillStyle=r;gx.fillRect(f.x-16,f.y-16,32,32)}
}
const start=()=>{if(raf||RM.matches||document.hidden)return;last=0;raf=requestAnimationFrame(frame)},stop=()=>{cancelAnimationFrame(raf);raf=0};
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(Math.abs(innerWidth-W)>40||Math.abs(innerHeight-H)>140)build()},200)});
document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
RM.addEventListener&&RM.addEventListener('change',()=>{if(RM.matches){stop();gx.clearRect(0,0,W,H)}else start()});
build();start();
})();
