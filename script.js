const root=document.documentElement, theme=document.querySelector('#theme'), menu=document.querySelector('#menu'), nav=document.querySelector('#nav');
function setTheme(value){root.dataset.theme=value;theme.textContent=value==='dark'?'☀':'☾';theme.setAttribute('aria-label',`Switch to ${value==='dark'?'light':'dark'} mode`);try{localStorage.setItem('portfolio-theme',value)}catch{}}
try{setTheme(localStorage.getItem('portfolio-theme')==='light'?'light':'dark')}catch{setTheme('dark')}
theme.addEventListener('click',()=>setTheme(root.dataset.theme==='dark'?'light':'dark'));
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const filters=document.querySelectorAll('[data-filter]');filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});document.querySelectorAll('[data-category]').forEach(card=>card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter)}));document.querySelector('#year').textContent=new Date().getFullYear();
