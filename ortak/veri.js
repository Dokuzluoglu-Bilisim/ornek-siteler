// Örnek panel ile örnek sitenin ortak verisi. Yalnızca bu cihazda durur.
function otelVeri(slug,bg){const K='taslak-'+slug,KT=K+'-talep',iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),T=iso(new Date()),
add=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return iso(d)},diff=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5),
get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},
W=bg?'Bungalov':'Oda',tip=bg?[['Çift kişilik','Double bungalow',2,3200],['İki yataklı','Twin bungalow',3,3600],['Aile','Family bungalow',5,4800]]:[['Çift kişilik','Double room',2,3200],['İki yataklı','Twin room',3,3600],['Aile odası','Family room',5,4800]],
// [numara, tip adı, en çok kişi, gecelik, tip sırası]
R=(bg?[['1',0],['2',0],['3',0],['4',1],['5',2],['6',2]]:[['101',0],['102',0],['201',1],['202',1],['301',2],['302',2]]).map(([n,t])=>[n,tip[t][0],tip[t][2],tip[t][3],t]);
function seed(){let i=1;const B=[[0,-2,4,'Mert A.',2,0,'Site',1],[0,4,3,'Julia W.',2,0,'Aracı site',0],[1,0,3,'Elif K.',2,0,'Telefon',.5],[1,6,4,'Marco R.',1,0,'Aracı site',0],[2,-3,3,'Tom H.',2,0,'Aracı site',1],[2,2,5,'Selin D.',2,0,'Site',.5],[3,-1,4,'Anna P.',2,0,'Aracı site',1],[3,7,3,'Kerem Y.',2,1,'Site',0],[4,0,5,'Yılmaz ailesi',2,2,'Site',.5],[5,-1,3,'Dubois ailesi',2,2,'Aracı site',1],[5,5,4,'Demir ailesi',2,3,'Telefon',0]];
const b=B.map(([r,o,n,ad,a,c,kay,od])=>{const m=n*R[r][3];return{id:i++,r,from:add(T,o),n,ad,a,c,kay,dr:kay!=='Aracı site',tl:m,od:m*od,du:o<0?1:0,not:''}}),
l=b.filter(x=>x.from<=T).map(x=>({id:i++,bid:x.id,t:1,ad:W+' '+R[x.r][0]+', '+x.ad,tl:x.tl,d:x.from}));
[['Aracı site komisyonu',5400,-1],['Çamaşırhane',2850,-2],['Kahvaltı alışverişi',4120,-3],['Elektrik faturası',6300,-6]].forEach(([ad,m,o])=>l.push({id:i++,t:0,ad,tl:m,d:add(T,o)}));
return{v:2,day:T,i,b,l,o:{1:'kirli'},q:[{id:i++,ad:'Laura M.',from:add(T,3),n:1,g:2,a:2,c:0,t:0}]}}
let S=get(K);if(!S||S.day!==T||S.v!==2)S=seed();S.i=Math.max(S.i,...[...S.b,...S.l,...S.q].map(x=>x.id+1));
const free=(r,f,n)=>S.o[r]!=='bakim'&&!S.b.some(x=>x.r===r&&x.from<add(f,n)&&add(x.from,x.n)>f);
return{K,KT,T,W,R,tip,S,iso,add,diff,get,put,free}}
