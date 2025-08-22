
// Mobile menu toggle
const burger=document.getElementById('burger');
const mobileMenu=document.getElementById('mobileMenu');
if(burger&&mobileMenu){
  burger.addEventListener('click',()=>{
    const open=mobileMenu.hasAttribute('hidden')===false;
    mobileMenu.toggleAttribute('hidden');
    burger.setAttribute('aria-expanded',String(!open));
  });
}
// Year
const y=document.getElementById('year');if(y){y.textContent=new Date().getFullYear();}

// Language toggle: swap between page.html and page-ko.html
(function(){
  const btn=document.getElementById('langToggle');
  if(!btn) return;
  btn.addEventListener('click',()=>{
    const file=(location.pathname.split('/').pop()||'index.html');
    const isKO=file.includes('-ko.');
    const target=isKO?file.replace('-ko',''):file.replace('.html','-ko.html');
    location.href=target;
  });
})();

// Active nav underline
(function(){
  const path=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  document.querySelectorAll('nav a').forEach(a=>{
    const href=(a.getAttribute('href')||'').split('/').pop().toLowerCase();
    if(href===path){a.classList.add('active');}
  });
})();
