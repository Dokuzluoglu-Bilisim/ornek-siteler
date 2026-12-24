// Sinema düzeni. Film: <video data-film="yol.mp4" poster>, sahne: <div class="tur" data-kare="klasör/" data-n="48" data-g=".5">
{
const az=matchMedia('(prefers-reduced-motion:reduce)').matches,tel=matchMedia('(max-width:500px) and (orientation:portrait)').matches;
// Telefon karelerinin 1280x720 içindeki yeri: soldan başlangıç, genişlik
const KIRP={'s-ekran2':[435,845],'s-su':[345,590],'s-fren':[412,710],'s-sac':[390,500],'s-kapi':[390,500]};
// Filmler ekrana yaklaşınca yüklenir, yalnızca görünürken oynar
if(!az){
 const yol=v=>tel?v.dataset.film.replace('.mp4','-m.mp4'):v.dataset.film,V=document.querySelectorAll('video[data-film]');
 const yak=new IntersectionObserver(L=>L.forEach(({target:v,isIntersecting:g})=>{if(g){yak.unobserve(v);v.preload='auto';v.src=yol(v)}}),{rootMargin:'700px'});
 const oyn=new IntersectionObserver(L=>L.forEach(({target:v,intersectionRatio:o})=>{if(o>.2){if(!v.src)v.src=yol(v);v.play().catch(()=>{})}else v.pause()}),{threshold:[0,.2,.25]});
 V.forEach(v=>{v.muted=true;v.loop=true;v.playsInline=true;yak.observe(v);oyn.observe(v)});
}
// Kaydırdıkça oynayan sahneler. Kareler önceden çözülür, kaydırma sırasında yalnızca çizilir.
let sira=Promise.resolve();
const coz=async u=>{const r=await fetch(u);if(!r.ok)throw 0;const b=await r.blob();if(self.createImageBitmap)try{return await createImageBitmap(b)}catch(e){}
 const m=new Image();m.src=URL.createObjectURL(b);await m.decode();return m};
document.querySelectorAll('.tur').forEach(T=>{
 const n=+T.dataset.n||0,g=+T.dataset.g||0,sn=+T.dataset.son||1,fx=+(T.dataset.x||.5),sah=T.querySelector('.sah'),c=sah.querySelector('canvas'),x=c&&c.getContext('2d'),kt=[...T.querySelectorAll('.kat img')],no=[...T.querySelectorAll('.no')],im=[];
 const ad=(T.dataset.kare||'').split('/').at(-2),[kx,kw]=tel&&KIRP[ad]||(ad==='s-ekran2'?[360,920]:[0,1280]),yol=T.dataset.kare+(tel&&KIRP[ad]?'m/':''),kapi=c&&kt.length;
 let cur=-1,cizim='',acik=false,don=0,w=0,h=0,sh=1,ilk=false,sonT=0,sonK=0,adimNo=-1;
 const yukle=()=>{if(!c||ilk)return;ilk=true;const S=[];for(const a of[8,4,2,1])for(let i=0;i<n;i+=a)S.includes(i)||S.push(i);S.includes(n-1)||S.splice(1,0,n-1);
  // aynı anda dört kare iner, sahneler sırayla yüklenir
  sira=sira.then(()=>Promise.all([0,1,2,3].map(async()=>{while(S.length){const i=S.shift();try{im[i]=await coz(yol+String(i).padStart(2,'0')+'.webp');if(acik){cizim='';kos()}}catch(e){}}})))};
 const boy=()=>{sh=sah.clientHeight;if(!c)return;const d=Math.min(devicePixelRatio||1,1.5),W=Math.round(c.clientWidth*d),H=Math.round(c.clientHeight*d);if(W!==w||H!==h){w=c.width=W;h=c.height=H;cizim=''}};
 const yaz=(m,o)=>{let s=Math.max(w/1280,h/720);if(g&&w/s<1280*g)s=w/(1280*g);if(tel&&w/s>kw)s=w/kw;x.globalAlpha=o;x.drawImage(m,(w-1280*s)*fx+kx*s,(h-720*s)/2,kw*s,720*s)};
 const ciz=()=>{let i=Math.floor(cur),f=cur-i;
  if(!im[i]||(f&&!im[i+1])){let a=Math.round(cur),b=a;while(a>0&&!im[a])a--;while(b<n-1&&!im[b])b++;i=im[a]&&(!im[b]||cur-a<=b-cur)?a:b;f=0;if(!im[i])return}
  f=Math.round(f*16)/16;const k=i+'/'+f;if(k===cizim)return;cizim=k;
  x.clearRect(0,0,w,h);x.globalCompositeOperation='source-over';yaz(im[i],1-f);if(f){x.globalCompositeOperation='lighter';yaz(im[i+1],f)}};
 const adim=t=>{
  const r=T.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-sh))),dt=Math.min(50,t-sonT||16);sonT=t;
  let to=Math.min(1,p/sn)*(n-1);if(t-sonK>140)to=Math.round(to); // durunca tam karede kal
  if(cur<0)cur=to;cur+=(to-cur)*(az?1:1-Math.exp(-dt/70));if(Math.abs(to-cur)<.03)cur=to;
  if(c&&w)ciz();
  const k=Math.min(no.length-1,Math.floor(p*no.length*1.0001)),q=Math.max(0,k-(no.length-kt.length));
  if(kapi)c.style.transform=`scale(${(1+Math.max(0,p-.4)*3).toFixed(4)})`;
  if(kt.length&&!az)kt[q].style.transform=`scale(${(1.02+p*.1).toFixed(4)})`;
  if(k!==adimNo){adimNo=k;no.forEach((e,j)=>e.classList.toggle('on',j===k));kt.forEach((e,j)=>e.classList.toggle('on',j===q))}
  if(acik&&(cur!==to||t-sonK<200))don=requestAnimationFrame(adim);else don=0;
 };
 const kos=()=>{if(!don){sonT=0;don=requestAnimationFrame(adim)}};
 new ResizeObserver(()=>{boy();kos()}).observe(sah);
 new IntersectionObserver(L=>{acik=L.at(-1).isIntersecting;if(acik)kos()},{rootMargin:'100px'}).observe(T);
 new IntersectionObserver((L,o)=>{if(L.at(-1).isIntersecting){o.disconnect();yukle()}},{rootMargin:'1600px'}).observe(T);
 addEventListener('scroll',()=>{if(acik){sonK=performance.now();kos()}},{passive:true});
 [no,kt].forEach(L=>L[0]&&L[0].classList.add('on'));
});
// Işıkta gezinen toz: <canvas class="toz">, yalnızca bilgisayarda ve saniyede 30 kare
if(!az&&matchMedia('(min-width:901px) and (hover:hover)').matches)document.querySelectorAll('canvas.toz').forEach(c=>{
 const x=c.getContext('2d'),P=[...Array(40)].map(()=>[Math.random(),Math.random(),.3+Math.random()*1.3,Math.random()*6.28,.2+Math.random()*.8]);let acik=false,son=0,w=0,h=0;
 new ResizeObserver(()=>{w=c.width=c.clientWidth;h=c.height=c.clientHeight}).observe(c);
 const ciz=t=>{if(!acik)return;requestAnimationFrame(ciz);if(t-son<31)return;son=t;x.clearRect(0,0,w,h);x.fillStyle='#ffdcae';
  for(const[a,b,r,f,v]of P){const u=((a+t*4e-6*v)%1)*w,y=(((b-t*7e-6*v)%1+1)%1)*h;x.globalAlpha=(.12+.42*(.5+.5*Math.sin(t*6e-4*v+f)))*Math.min(1,u/w+.15);x.beginPath();x.arc(u+Math.sin(t*2e-4+f)*14,y,r,0,7);x.fill()}};
 new IntersectionObserver(L=>{const e=acik;acik=L.at(-1).isIntersecting;if(acik&&!e)requestAnimationFrame(ciz)}).observe(c);
});
}
