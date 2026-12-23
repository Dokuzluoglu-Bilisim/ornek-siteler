// Sinema düzeni. Film: <video data-film="yol.mp4" poster>, sahne: <div class="tur" data-kare="klasör/" data-n="48" data-g=".5">
{
const az=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Filmler yalnızca ekrandayken yüklenir ve oynar
const vi=new IntersectionObserver(L=>L.forEach(({target:v,isIntersecting:g})=>{
 if(!g)return v.pause();
 if(!v.src)v.src=v.dataset.film;
 v.play().catch(()=>{});
}),{rootMargin:'120px'});
if(!az)document.querySelectorAll('video[data-film]').forEach(v=>{v.muted=true;v.loop=true;v.playsInline=true;vi.observe(v)});
// Kaydırdıkça oynayan sahneler
document.querySelectorAll('.tur').forEach(T=>{
 const n=+T.dataset.n||100,g=+T.dataset.g||0,sn=+T.dataset.son||1,fx=+(T.dataset.x||.5),c=T.querySelector('canvas'),x=c&&c.getContext('2d'),kt=[...T.querySelectorAll('.kat img')],no=[...T.querySelectorAll('.no')],im=[];
 let cur=0,son=-1,acik=false,ad=false,w=0,h=0;
 const hazir=i=>im[i]&&im[i].complete&&im[i].naturalWidth;
 const yukle=()=>{if(!c||im.length)return;for(let i=0;i<n;i++){const m=new Image();m.onload=()=>{son=-1;kos()};m.src=T.dataset.kare+String(i).padStart(2,'0')+'.webp';im.push(m)}};
 const boy=()=>{const d=Math.min(devicePixelRatio||1,1.6),W=Math.round(c.clientWidth*d),H=Math.round(c.clientHeight*d);if(W!==w||H!==h){w=c.width=W;h=c.height=H;son=-1}};
 const ciz=i=>{const m=im[i],a=m.naturalWidth,b=m.naturalHeight;let s=Math.max(w/a,h/b);if(g&&w/s<a*g)s=w/(a*g);x.clearRect(0,0,w,h);x.drawImage(m,(w-a*s)*fx,(h-b*s)/2,a*s,b*s)};
 const adim=()=>{
  const r=T.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight))),to=Math.min(1,p/sn)*(n-1);
  cur+=(to-cur)*(az?1:.17);if(Math.abs(to-cur)<.04)cur=to;
  if(c){boy();let i=Math.round(cur);while(i>0&&!hazir(i))i--;if(i!==son&&hazir(i)){ciz(i);son=i}}
  T.style.setProperty('--p',p.toFixed(4));
  const k=Math.min(no.length-1,Math.floor(p*no.length*1.0001));no.forEach((e,j)=>e.classList.toggle('on',j===k));kt.forEach((e,j)=>e.classList.toggle('on',j===Math.max(0,k-(no.length-kt.length))));
  if(cur!==to&&acik)requestAnimationFrame(adim);else ad=false;
 };
 const kos=()=>{if(!ad){ad=true;requestAnimationFrame(adim)}};
 new IntersectionObserver(L=>{acik=L[0].isIntersecting;if(acik){yukle();kos()}},{rootMargin:'900px'}).observe(T);
 addEventListener('scroll',()=>acik&&kos(),{passive:true});addEventListener('resize',()=>{if(acik)kos()});
 [no,kt].forEach(L=>L[0]&&L[0].classList.add('on'));
});
// Işıkta gezinen toz: <canvas class="toz">
if(!az)document.querySelectorAll('canvas.toz').forEach(c=>{
 const x=c.getContext('2d'),P=[...Array(46)].map(()=>[Math.random(),Math.random(),.3+Math.random()*1.3,Math.random()*6.28,.2+Math.random()*.8]);let acik=false;
 const ciz=t=>{if(!acik)return;const w=c.clientWidth,h=c.clientHeight;if(c.width!==w||c.height!==h){c.width=w;c.height=h}x.clearRect(0,0,w,h);x.fillStyle='#ffdcae';
  for(const[a,b,r,f,v]of P){const u=((a+t*4e-6*v)%1)*w,y=(((b-t*7e-6*v)%1+1)%1)*h;x.globalAlpha=(.12+.42*(.5+.5*Math.sin(t*6e-4*v+f)))*Math.min(1,u/w+.15);x.beginPath();x.arc(u+Math.sin(t*2e-4+f)*14,y,r,0,7);x.fill()}
  requestAnimationFrame(ciz)};
 new IntersectionObserver(L=>{const e=acik;acik=L[0].isIntersecting;if(acik&&!e)requestAnimationFrame(ciz)}).observe(c);
});
}
