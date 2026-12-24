// Otel siteleri: açılıştaki tarih kutuları günü sayfanın dilinde yazar, seçim tarayıcının kendi takvimiyle yapılır.
(()=>{const I=[...document.querySelectorAll('.bk input[type=date]')],yaz=()=>{const en=document.documentElement.lang==='en';I.forEach(i=>{i._g.textContent=i.value?new Date(i.value+'T12:00').toLocaleDateString(en?'en-GB':'tr-TR',{day:'numeric',month:'long',weekday:'short'}):en?'Select':'Seçin'})};
I.forEach(i=>{const g=document.createElement('span');g.className='gun';g.setAttribute('aria-hidden','true');i.after(g);i._g=g;i.parentElement.classList.add('tr');i.addEventListener('change',yaz);i.addEventListener('click',()=>{try{i.showPicker()}catch(e){}})});
document.querySelector('.l').addEventListener('click',yaz);document.querySelectorAll('[data-r]').forEach(b=>b.addEventListener('click',yaz));
const z=document.querySelector('.rez');z.addEventListener('submit',()=>setTimeout(yaz));z.addEventListener('close',yaz);yaz()})();
