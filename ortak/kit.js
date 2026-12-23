// Örnek siteler ile kokpitlerinin ortak yardımcıları. Veriler uydurmadır ve yalnızca bu cihazda durur.
const iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),BG=iso(new Date()),gunE=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return iso(d)},
ft=(s,o={day:'numeric',month:'long'})=>new Date(s+'T12:00').toLocaleDateString('tr-TR',o),tl=n=>Math.round(n).toLocaleString('tr-TR')+' TL',fark=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5),
h=(t,p,...c)=>{const e=document.createElement(t.split('.')[0]);if(t.includes('.'))e.className=t.split('.').slice(1).join(' ');for(const k in p||{}){const v=p[k];if(v==null||v===false)continue;k.startsWith('on')?e[k]=v:k==='style'?e.style.cssText=v:e.setAttribute(k,v===true?'':v)}e.append(...c.flat(9).filter(x=>x!=null&&x!==false));return e},
$=s=>document.querySelector(s);
function depo(slug,ver,tohum){const K='ornek-'+slug;let S;try{S=JSON.parse(localStorage.getItem(K))}catch{}if(!S||S.g!==BG||S.ver!==ver)S={g:BG,ver,n:100,q:[],...tohum()};
return{S,id:()=>++S.n,yaz(){try{localStorage.setItem(K,JSON.stringify(S))}catch{}},dinle(f){addEventListener('storage',e=>{if(e.key===K&&e.newValue){Object.assign(S,JSON.parse(e.newValue));f()}})}}}
function kutu(bas,...ic){const d=h('dialog',{'aria-label':bas},h('h2',null,bas),...ic);document.body.append(d);d.onclose=()=>d.remove();d.onclick=e=>{if(e.target===d)d.close()};d.showModal();return d}
// sekmeler: [[ad, çizen fonksiyon, sayı fonksiyonu]]
function kokpit(D,sek){let a=0;const nav=h('div.w',{role:'tablist'}),m=$('main .w');
const ciz=()=>{D.yaz();nav.replaceChildren(...sek.map(([ad,,say],i)=>{const n=say&&say();return h('button',{role:'tab','aria-selected':String(i===a),onclick:()=>{a=i;ciz()}},ad,n?h('i',null,n):null)}));const x=m.querySelector('.sc')?.scrollLeft||0;m.replaceChildren(...[sek[a][1]()].flat(3).filter(Boolean));const s=m.querySelector('.sc');if(s)s.scrollLeft=x};
$('.kt').append(nav);D.dinle(ciz);ciz();return ciz}
const kare=(...x)=>h('div.st',null,x.map(([a,b])=>h('div',null,a,h('strong',null,b)))),
satir=(b,k,...s)=>h('div.rw',null,h('p',null,h('b',null,b),h('small',null,k)),...s),pano=(...x)=>h('div.pn',null,x.flat(9).length?x:h('p.nn',null,'Burada bekleyen bir şey yok.'));
