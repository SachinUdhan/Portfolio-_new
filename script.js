
const portraits=[
 {name:'Riso Duo Print',file:'assets/risograph.jpg',note:'Two-colour risograph · indigo & terracotta'},
 {name:'Dusk Editorial',file:'assets/editorial.jpg',note:'Cinematic portrait · evening light'},
 {name:'Charcoal & Ink',file:'assets/charcoal.jpg',note:'Gestural charcoal · graphite study'},
 {name:'Gilded Oil',file:'assets/oil.jpg',note:'Impasto oil · warm chiaroscuro'}
];
let current=0, timer=null;
const img=document.querySelector('#principalPortrait');
const select=document.querySelector('#portraitStyle');
const caption=document.querySelector('#portraitNote');
function showPortrait(i){current=(i+portraits.length)%portraits.length;const p=portraits[current];if(img){img.style.opacity='0';setTimeout(()=>{img.src=p.file;img.alt=`Fictional portrait of Dr. Maren Ashworth — ${p.name}`;img.style.opacity='1'},160)}if(select)select.value=String(current);if(caption)caption.textContent=p.note;document.querySelectorAll('[data-portrait]').forEach(el=>el.classList.toggle('selected',Number(el.dataset.portrait)===current))}
if(select)select.addEventListener('change',e=>showPortrait(Number(e.target.value)));
const auto=document.querySelector('#autoPortrait');
function setAuto(){clearInterval(timer);if(auto&&auto.checked)timer=setInterval(()=>showPortrait(current+1),4500)}
if(auto)auto.addEventListener('change',setAuto);
document.querySelectorAll('[data-next-portrait]').forEach(b=>b.addEventListener('click',()=>showPortrait(current+1)));
document.querySelectorAll('[data-prev-portrait]').forEach(b=>b.addEventListener('click',()=>showPortrait(current-1)));
const themeButton=document.querySelector('#themeToggle');
const saved=localStorage.getItem('ashworth-theme');if(saved)document.documentElement.dataset.theme=saved;
if(themeButton)themeButton.addEventListener('click',()=>{let next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;localStorage.setItem('ashworth-theme',next);themeButton.textContent=next==='dark'?'☼':'☾'});
const menu=document.querySelector('#menuToggle'),nav=document.querySelector('#mainNav');
if(menu&&nav)menu.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('.faq-question').forEach(q=>q.addEventListener('click',()=>q.closest('.faq-item').classList.toggle('open')));
const form=document.querySelector('#contactForm');if(form)form.addEventListener('submit',e=>{e.preventDefault();const note=form.querySelector('.form-note');note.style.display='block';note.textContent='Thank you — this demonstration form is ready to connect to a real inbox.';form.reset()});
showPortrait(0);setAuto();
