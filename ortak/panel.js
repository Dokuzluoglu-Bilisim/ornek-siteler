const $=s=>document.querySelector(s),D=document.body.dataset.s,K='taslak-'+D,KT=K+'-talep';
const iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),T=iso(new Date());
const add=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return iso(d)},diff=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
const fmt=(s,o={day:'numeric',month:'long'})=>new Date(s+'T12:00').toLocaleDateString('tr-TR',o),tl=n=>n.toLocaleString('tr-TR')+' TL',esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const R=[['101','Çift kişilik'],['102','Çift kişilik'],['201','İki yataklı'],['202','İki yataklı'],['301','Aile odası'],['302','Aile odası']],P=3200;
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
function seed(){let i=1;const B=[[0,-2,4,'Mert A.',1],[0,4,3,'Julia W.',0],[1,0,3,'Elif K.',1],[1,6,4,'Marco R.',0],[2,-3,3,'Tom H.',0],[2,2,5,'Selin D.',1],[3,-1,4,'Anna P.',0],[3,7,3,'Kerem Y.',1],[4,0,5,'Yılmaz ailesi',1],[5,-1,3,'Dubois ailesi',0],[5,5,4,'Demir ailesi',1]];
 const b=B.map(([r,o,n,ad,dr])=>({id:i++,r,from:add(T,o),n,ad,dr:!!dr,tl:n*P}));
 const l=b.filter(x=>x.from<=T).map(x=>({id:i++,bid:x.id,t:1,ad:'Oda '+R[x.r][0]+', '+x.ad,tl:x.tl,d:x.from}));
 [['Aracı site komisyonu',5400,-1],['Çamaşırhane',2850,-2],['Kahvaltı alışverişi',4120,-3],['Elektrik faturası',6300,-6]].forEach(([ad,m,o])=>l.push({id:i++,t:0,ad,tl:m,d:add(T,o)}));
 return{day:T,i,b,l,q:[{id:i++,ad:'Laura M.',from:add(T,3),n:1,g:2}]}}
let S=get(K);if(!S||S.day!==T)S=seed();S.i=Math.max(S.i,...[...S.b,...S.l,...S.q].map(x=>x.id+1));
let start=add(T,-2);
const pull=()=>{const w=get(KT)||[];if(!w.length)return;w.forEach(x=>S.q.unshift({id:S.i++,ad:x.ad,from:x.from,n:x.n,g:x.g,yeni:1}));put(KT,[])};
const free=(r,f,n)=>!S.b.some(x=>x.r===r&&x.from<add(f,n)&&add(x.from,x.n)>f);
let mt;const say=s=>{$('#msg').textContent=s;clearTimeout(mt);mt=setTimeout(()=>$('#msg').textContent='',4500)};
function book(r,f,n,ad,m){const x={id:S.i++,r,from:f,n,ad,dr:true,tl:m};S.b.push(x);S.l.push({id:S.i++,bid:x.id,t:1,ad:'Oda '+R[r][0]+', '+ad,tl:m,d:T})}
function draw(){put(K,S);
 const on=S.b.filter(x=>x.from<=T&&add(x.from,x.n)>T),gi=S.b.filter(x=>x.from===T),ci=S.b.filter(x=>add(x.from,x.n)===T),sum=t=>S.l.filter(x=>x.t===t).reduce((a,x)=>a+x.tl,0),net=sum(1)-sum(0);
 $('#n1').innerHTML=[['Dolu oda',on.length+' / '+R.length],['Bugün giriş',gi.length],['Bugün çıkış',ci.length],['Kalan para',tl(net)]].map(([a,v])=>`<div><span>${a}</span><strong>${v}</strong></div>`).join('');
 $('#n2').innerHTML=[['Gelir',tl(sum(1)),'in'],['Gider',tl(sum(0)),'out'],['Kalan',tl(net),'']].map(([a,v,c])=>`<div><span>${a}</span><strong class="${c}">${v}</strong></div>`).join('');
 $('.tabs i').textContent=S.q.length||'';
 $('#q').innerHTML=S.q.map(x=>`<div class="row req ${x.yeni?'new':''}"><div><b>${esc(x.ad)}</b><small>${x.yeni?'Az önce sitenizden geldi. ':''}${fmt(x.from)}, ${x.n} gece, ${x.g} misafir, ${tl(x.n*P)}</small></div><button class="btn" data-ok="${x.id}">Onayla</button><button class="b2" data-no="${x.id}">Reddet</button></div>`).join('')||'<div class="row"><div>Bekleyen talep yok. Siteden yeni bir deneme talebi gönderebilirsiniz.</div></div>';
 $('#g').innerHTML=[...gi.map(x=>[x,'Giriş yapacak']),...ci.map(x=>[x,'Çıkış yapacak'])].map(([x,a])=>`<div class="row"><div><b>${esc(x.ad)}</b><small>Oda ${R[x.r].join(', ')}</small></div><span>${a}</span></div>`).join('')||'<div class="row"><div>Bugün giriş ya da çıkış yok.</div></div>';
 let h='<div class="rn" style="grid-area:1/1"></div>';for(let i=0;i<14;i++){const d=add(start,i);h+=`<div class="dh ${d===T?'now':''}" style="grid-area:1/${i+2}"><small>${fmt(d,{weekday:'short'})}</small>${fmt(d,{day:'numeric',month:'short'})}</div>`}
 R.forEach((r,j)=>{h+=`<div class="rn" style="grid-area:${j+2}/1">${r[0]}<small>${r[1]}</small></div>`;for(let i=0;i<14;i++){const d=add(start,i);if(free(j,d,1))h+=`<button class="c ${[0,6].includes(new Date(d+'T12:00').getDay())?'we':''}" style="grid-area:${j+2}/${i+2}" data-c="${j},${d}" aria-label="Oda ${r[0]}, ${fmt(d)}, rezervasyon ekle">+</button>`}});
 S.b.forEach(x=>{const a=Math.max(0,diff(start,x.from)),z=Math.min(14,diff(start,x.from)+x.n);if(z>a)h+=`<button class="bkg ${x.dr?'':'ota'}" style="grid-area:${x.r+2}/${a+2}/auto/${z+2}" data-b="${x.id}">${esc(x.ad)}</button>`});
 $('#cal').innerHTML=h;
 $('#l').innerHTML=[...S.l].sort((a,b)=>b.d.localeCompare(a.d)||b.id-a.id).map(x=>`<div class="row"><div><b>${esc(x.ad)}</b><small>${fmt(x.d)}</small></div><em class="${x.t?'in':'out'}">${x.t?'+':'−'}${tl(x.tl)}</em><button class="x" data-l="${x.id}" aria-label="${esc(x.ad)} kaydını sil">×</button></div>`).join('')}
function tab(n){document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===n));document.querySelectorAll('main section').forEach(s=>s.hidden=s.id!==n)}
const dl=$('dialog');
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,byId=(a,i)=>a.find(x=>x.id==i);
 if(d.t)tab(d.t);
 if(d.m){start=d.m==='0'?add(T,-2):add(start,+d.m);draw()}
 if(d.no){S.q=S.q.filter(x=>x.id!=d.no);draw();say('Talep reddedildi.')}
 if(d.ok){const x=byId(S.q,d.ok),r=R.findIndex((_,j)=>free(j,x.from,x.n));if(r<0)return say('Bu tarihlerde boş oda yok.');book(r,x.from,x.n,x.ad,x.n*P);S.q=S.q.filter(y=>y!==x);start=add(x.from,-2);draw();tab('takvim');$('.cal').scrollLeft=0;say(`Onaylandı. ${R[r][0]} numaralı oda takvime, ${tl(x.n*P)} gelire işlendi.`)}
 if(d.l){S.l=S.l.filter(x=>x.id!=d.l);draw();say('Kayıt silindi.')}
 if(d.c){const[r,f]=d.c.split(',');dl.innerHTML=`<h3>Oda ${R[r][0]}, ${fmt(f)}</h3><form class="f" id="nb"><label>Misafir adı<input name="ad" required maxlength="40"></label><label>Gece sayısı<input name="n" type="number" min="1" max="30" value="2" required></label><label>Toplam tutar, TL<input name="m" type="number" min="0" value="${2*P}" required></label><p class="err" role="alert"></p><div class="act"><button class="btn">Kaydet</button><button type="button" class="b2" data-x="1">Vazgeç</button></div></form>`;
  $('#nb').n.oninput=()=>$('#nb').m.value=$('#nb').n.value*P;
  $('#nb').onsubmit=v=>{v.preventDefault();const q=v.target,n=+q.n.value;if(!free(+r,f,n)){q.querySelector('.err').textContent='Bu oda o gecelerin birinde dolu.';return}book(+r,f,n,q.ad.value.trim()||'Misafir',+q.m.value);dl.close();draw();say('Rezervasyon takvime ve gelire işlendi.')};dl.showModal()}
 if(d.b){const x=byId(S.b,d.b);dl.innerHTML=`<h3>${esc(x.ad)}</h3><p>Oda ${R[x.r].join(', ')}<br>${fmt(x.from)} giriş, ${fmt(add(x.from,x.n))} çıkış<br>${tl(x.tl)}<br>${x.dr?'Doğrudan rezervasyon':'Aracı siteden geldi'}</p><div class="act"><button class="btn" data-x="1">Tamam</button><button class="b2" data-del="${x.id}">İptal et</button></div>`;dl.showModal()}
 if(d.del){S.b=S.b.filter(x=>x.id!=d.del);S.l=S.l.filter(x=>x.bid!=d.del);dl.close();draw();say('Rezervasyon iptal edildi.')}
 if(d.x)dl.close()});
$('#nl').onsubmit=e=>{e.preventDefault();const f=e.target;S.l.push({id:S.i++,t:+f.t.value,ad:f.ad.value.trim()||'Kayıt',tl:+f.m.value,d:T});f.ad.value=f.m.value='';draw();say('Kayıt eklendi.')};
addEventListener('storage',e=>{if(e.key===KT){pull();draw()}});addEventListener('pageshow',e=>{if(e.persisted){pull();draw()}});
$('#bugun .sub').textContent=fmt(T,{weekday:'long',day:'numeric',month:'long'});pull();draw();
