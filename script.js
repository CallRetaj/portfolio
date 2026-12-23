const body=document.body;
const langToggle=document.getElementById('langToggle');
const themeToggle=document.getElementById('themeToggle');
const menuToggle=document.getElementById('menuToggle');
const nav=document.getElementById('nav');
let language='ar';
function setLanguage(next){
 language=next;
 body.lang=next;
 body.dir=next==='ar'?'rtl':'ltr';
 document.documentElement.lang=next;
 document.documentElement.dir=body.dir;
 document.querySelectorAll('[data-en][data-ar]').forEach(el=>{el.innerHTML=el.dataset[next];});
 langToggle.textContent=next==='en'?'عربي':'English';
 langToggle.setAttribute('aria-label',next==='en'?'Switch to Arabic':'Switch to English');
}
setLanguage('ar');
langToggle.addEventListener('click',()=>setLanguage(language==='en'?'ar':'en'));
themeToggle.addEventListener('click',()=>{body.classList.toggle('dark');themeToggle.textContent=body.classList.contains('dark')?'☀':'◐';});
menuToggle.addEventListener('click',()=>{nav.classList.toggle('open');menuToggle.textContent=nav.classList.contains('open')?'×':'☰';});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.textContent='☰';}));
document.querySelectorAll('[data-gallery]').forEach(gallery=>{
 const images=[...gallery.querySelectorAll('.slides img')],dots=gallery.querySelector('.dots');
 let active=0;
 const controls=images.map((_,i)=>{const b=document.createElement('button');b.className='dot'+(i===0?' active':'');b.type='button';b.setAttribute('aria-label','Show image '+(i+1));b.addEventListener('click',()=>show(i));dots.appendChild(b);return b;});
 function show(i){active=(i+images.length)%images.length;images.forEach((img,n)=>img.classList.toggle('active',n===active));controls.forEach((dot,n)=>dot.classList.toggle('active',n===active));}
 gallery.querySelector('.prev').addEventListener('click',()=>show(active-1));
 gallery.querySelector('.next').addEventListener('click',()=>show(active+1));
 if(images.length<2){gallery.querySelectorAll('button').forEach(b=>b.hidden=true);dots.hidden=true;}
});
const reveal=document.querySelectorAll('.section-top,.skills>div,.project,.timeline article,.cv-actions');
if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}}),{threshold:.08});reveal.forEach(el=>{el.classList.add('reveal');io.observe(el);});}