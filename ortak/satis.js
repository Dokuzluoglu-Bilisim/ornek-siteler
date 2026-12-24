// Satış sayfaları: yazılan işletme adı cihazlarda görünür ve WhatsApp mesajına eklenir
{const g=document.querySelector('.ad input'),Y=[...document.querySelectorAll('[data-ad]')],A=[...document.querySelectorAll('a[href*="wa.me/"]')];
if(g){const ilk=Y.map(e=>e.textContent),url=A.map(a=>a.href),yaz=()=>{const v=g.value.trim();Y.forEach((e,i)=>e.textContent=v||ilk[i]);A.forEach((a,i)=>a.href=url[i]+(v?encodeURIComponent(' İşletmemin adı: '+v):''))};
g.addEventListener('input',yaz);g.form&&g.form.addEventListener('submit',e=>e.preventDefault());if(g.value)yaz()}}
