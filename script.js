const navWrap=document.querySelector('.nav-wrap');const menu=document.querySelector('.menu-toggle');const linksWrap=document.querySelector('.nav-links');const links=[...document.querySelectorAll('.nav-links a')];
menu.addEventListener('click',()=>linksWrap.classList.toggle('open'));links.forEach(a=>a.addEventListener('click',()=>linksWrap.classList.remove('open')));
window.addEventListener('scroll',()=>navWrap.classList.toggle('scrolled',scrollY>20));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.querySelector('.contact-form').addEventListener('submit',e=>{e.preventDefault();document.querySelector('.form-status').textContent='Thanks! This demo form is ready to connect.';e.target.reset()});document.querySelector('#year').textContent=new Date().getFullYear();
