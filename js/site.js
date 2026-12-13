
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.nav-toggle'), nav=document.querySelector('.nav');
 if(toggle&&nav) toggle.addEventListener('click',()=>{
   const open=nav.classList.toggle('open'); toggle.setAttribute('aria-expanded',open?'true':'false'); toggle.textContent=open?'×':'☰';
 });
 document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
 const filters=document.querySelectorAll('[data-filter]');
 const cards=document.querySelectorAll('.package-card');
 const search=document.querySelector('#packageSearch');
 let active='all';
 function apply(){
   const q=(search?.value||'').toLowerCase();
   cards.forEach(card=>{
     const category=card.dataset.category||'';
     const text=card.textContent.toLowerCase();
     card.hidden=!( (active==='all'||category===active) && text.includes(q) );
   });
 }
 filters.forEach(btn=>btn.addEventListener('click',()=>{
   filters.forEach(b=>b.classList.remove('active'));btn.classList.add('active');active=btn.dataset.filter;apply();
 }));
 if(search) search.addEventListener('input',apply);
 document.querySelectorAll('form[data-whatsapp]').forEach(form=>form.addEventListener('submit',e=>{
   e.preventDefault();const data=new FormData(form);const lines=[];
   for(const [k,v] of data.entries()) if(v) lines.push(`${k}: ${v}`);
   const phone='9330699413';const msg=encodeURIComponent('Hello EXPLORE TOUR & TRAVELS,\\n\\n'+lines.join('\\n'));
   window.open(`https://wa.me/91${phone}?text=${msg}`,'_blank');
 }));
});
