// Sinema düzeni. Film: <video data-film="yol.mp4" poster>, sahne: <div class="tur" data-kare="klasör/" data-n="48" data-g=".5">
{
const az=matchMedia('(prefers-reduced-motion:reduce)').matches,tel=matchMedia('(max-width:500px) and (orientation:portrait)').matches;
// Telefon karelerinin 1280x720 içindeki yeri: soldan başlangıç, genişlik
const KIRP={'s-su':[345,590],'s-fren':[412,710],'s-sac':[390,500],'s-kapi':[390,500]};
// Yavaş ya da ekran kartı kapalı bilgisayarda filmler durur, net fotoğrafları kalır
let agir=az||(()=>{try{return sessionStorage.agir==='1'}catch(e){return false}})();
const V=[...document.querySelectorAll('video[data-film]')],yol=v=>tel?v.dataset.film.replace('.mp4','-m.mp4'):v.dataset.film,bitti=v=>v.parentElement.classList.add('bitti');
const kapat=()=>{agir=true;try{sessionStorage.agir='1'}catch(e){}V.forEach(v=>{v.pause();if('bir'in v.dataset)bitti(v);else if(v.src){v.removeAttribute('src');v.load()}})};
let olc=false;
const olcum=v=>{if(olc)return;olc=true;const d=[];let o=0,n=0;const q=v.getVideoPlaybackQuality&&v.getVideoPlaybackQuality(),k=t=>{if(v.paused){olc=false;return}if(o)d.push(t-o);o=t;if(++n<80)return requestAnimationFrame(k);
 d.sort((x,y)=>x-y);const z=v.getVideoPlaybackQuality&&v.getVideoPlaybackQuality(),top=q?z.totalVideoFrames-q.totalVideoFrames:0;
 if(d[Math.floor(d.length*.7)]>27||(top>12&&(z.droppedVideoFrames-q.droppedVideoFrames)/top>.25))kapat()};requestAnimationFrame(k)};
if(agir)V.forEach(v=>'bir'in v.dataset&&bitti(v));
else{
 // Film, ekranın çoğu ona aitken ve kaydırma durmuşken başlar, on iki saniye sonra dinlenir
 const gor=new Set,sure=new Map;let bek=0;
 const bak=()=>{bek=0;if(!agir)gor.forEach(v=>{if(!v.paused||v.ended||(sure.get(v)||0)>12)return;if(!v.src)v.src=yol(v);v.play().then(()=>olcum(v)).catch(()=>{if('bir'in v.dataset)bitti(v)})})};
 const kur=()=>{clearTimeout(bek);bek=setTimeout(bak,220)};
 const oyn=new IntersectionObserver(L=>{L.forEach(({target:v,isIntersecting:g})=>{if(g)gor.add(v);else{gor.delete(v);v.pause()}});kur()},{rootMargin:'-30% 0px'});
 V.forEach(v=>{const bir='bir'in v.dataset;v.muted=true;v.loop=!bir;v.playsInline=true;if(bir)v.addEventListener('ended',()=>bitti(v));else{let o=0;v.addEventListener('timeupdate',()=>{const t=performance.now();if(o&&t-o<600)sure.set(v,(sure.get(v)||0)+(t-o)/1000);o=t;if((sure.get(v)||0)>12)v.pause()})}oyn.observe(v)});
 addEventListener('scroll',()=>{if(gor.size)kur()},{passive:true});
}
// Adım adım sahneler: kaydırma yalnızca adımı seçer, hareket kendi hızında bir kez oynar.
let sira=Promise.resolve();
const coz=async u=>{const r=await fetch(u);if(!r.ok)throw 0;const b=await r.blob();if(self.createImageBitmap)try{return await createImageBitmap(b)}catch(e){}
 const m=new Image();m.src=URL.createObjectURL(b);await m.decode();return m};
document.querySelectorAll('.tur').forEach(T=>{
 const n=+T.dataset.n||0,g=+T.dataset.g||0,fx=+(T.dataset.x||.5),sah=T.querySelector('.sah'),c=sah.querySelector('canvas'),x=c&&c.getContext('2d'),kt=[...T.querySelectorAll('.kat img')],no=[...T.querySelectorAll('.no')],im=[],N=no.length;
 const ad=(T.dataset.kare||'').split('/').at(-2),[kx,kw]=tel&&KIRP[ad]||[0,1280],klas=T.dataset.kare+(tel&&KIRP[ad]?'m/':''),kapi=c&&kt.length;
 // sahnenin her adımda vardığı yer (0-1); otelde ikinci adımda kapıdan geçilir
 const yer=k=>kapi?[.05,1][Math.min(k,1)]:.05+.95*k/Math.max(1,N-1),hiz=kapi?1500:1000;
 let v=0,v0=0,v1=0,t0=0,cizim='',acik=false,don=0,w=0,h=0,ilk=false,adim=-1;
 T.style.height=`calc(100svh + ${(N-1)*55}vh)`;
 const yukle=()=>{if(!c||ilk)return;ilk=true;const S=[];for(const a of[8,4,2,1])for(let i=0;i<n;i+=a)S.includes(i)||S.push(i);S.includes(n-1)||S.splice(1,0,n-1);
  sira=sira.then(()=>Promise.all([0,1,2,3].map(async()=>{while(S.length){const i=S.shift();try{im[i]=await coz(klas+String(i).padStart(2,'0')+'.webp');if(acik&&!don){cizim='';ciz()}}catch(e){}}})))};
 // tuval, karelerin kendi çözünürlüğünden büyük olmaz
 const boy=()=>{if(!c)return;const a=c.clientWidth,b=c.clientHeight;let s=Math.max(a/1280,b/720);if(g&&a/s<1280*g)s=a/(1280*g);const d=Math.min(devicePixelRatio||1,1/s),W=Math.round(a*d),H=Math.round(b*d);if(W!==w||H!==h){w=c.width=W;h=c.height=H;cizim=''}};
 const yaz=(m,o)=>{let s=Math.max(w/1280,h/720);if(g&&w/s<1280*g)s=w/(1280*g);if(tel&&w/s>kw)s=w/kw;x.globalAlpha=o;x.drawImage(m,(w-1280*s)*fx+kx*s,(h-720*s)/2,kw*s,720*s)};
 const ciz=()=>{if(!c||!w)return;const u=kapi?Math.min(1,v/.62):v,cur=u*(n-1);let i=Math.floor(cur),f=cur-i;
  if(!im[i]||(f&&!im[i+1])){let a=Math.round(cur),b=a;while(a>0&&!im[a])a--;while(b<n-1&&!im[b])b++;i=im[a]&&(!im[b]||cur-a<=b-cur)?a:b;f=0;if(!im[i])return}
  f=Math.round(f*12)/12;const k=i+'/'+f;if(k!==cizim){cizim=k;x.clearRect(0,0,w,h);x.globalCompositeOperation='source-over';yaz(im[i],1-f);if(f){x.globalCompositeOperation='lighter';yaz(im[i+1],f)}}
  if(kapi){c.style.transform=`scale(${(1+Math.max(0,v-.4)*3).toFixed(4)})`;c.style.opacity=Math.min(1,(1-v)/.12).toFixed(3);c.style.visibility=v>=1?'hidden':''}};
 const oyna=t=>{if(!t0)t0=t;const q=az?1:Math.min(1,(t-t0)/hiz),e=q<.5?2*q*q:1-2*(1-q)*(1-q);let y=v0+(v1-v0)*e;if(q===1)y=kapi?v1:Math.round(v1*(n-1))/(n-1);v=y;ciz();don=q<1&&acik?requestAnimationFrame(oyna):0};
 const git=y=>{if(y===v1&&adim>=0)return;v0=v;v1=y;t0=0;if(c&&!don)don=requestAnimationFrame(oyna)};
 const bak=()=>{const r=T.getBoundingClientRect(),H=sah.clientHeight;if(r.top>H*.6)return;const p=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-H))),k=Math.round(p*(N-1));if(k===adim)return;
  const q=Math.max(0,k-(N-kt.length));git(yer(k));adim=k;no.forEach((e,j)=>e.classList.toggle('on',j===k));kt.forEach((e,j)=>e.classList.toggle('on',j===q))};
 new ResizeObserver(()=>{boy();ciz();bak()}).observe(sah);
 new IntersectionObserver(L=>{acik=L.at(-1).isIntersecting;if(acik){bak();if(!don&&v!==v1&&c){v0=v;t0=0;don=requestAnimationFrame(oyna)}}}).observe(T);
 new IntersectionObserver((L,o)=>{if(L.at(-1).isIntersecting){o.disconnect();yukle()}},{rootMargin:'1400px'}).observe(T);
 addEventListener('scroll',()=>{if(acik)bak()},{passive:true});
 [no,kt].forEach(L=>L[0]&&L[0].classList.add('on'));
});
}
