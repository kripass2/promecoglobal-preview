const menu=document.querySelector('.menu');
const mobileNav=document.querySelector('.mobile-nav');

menu?.addEventListener('click',()=>{
  const open=menu.getAttribute('aria-expanded')!=='true';
  menu.setAttribute('aria-expanded',String(open));
  mobileNav.classList.toggle('open',open);
  document.body.classList.toggle('menu-open',open);
});

mobileNav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  menu.setAttribute('aria-expanded','false');
  mobileNav.classList.remove('open');
  document.body.classList.remove('menu-open');
}));

document.getElementById('year').textContent=String(new Date().getFullYear());

const revealTargets=document.querySelectorAll('.chapter-head,.material,.application-lines>div,.process-line>li,.division-copy,.division-list,.contact>*');
revealTargets.forEach(element=>element.classList.add('reveal'));

if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver((entries,currentObserver)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        currentObserver.unobserve(entry.target);
      }
    });
  },{threshold:.12,rootMargin:'0px 0px -35px'});
  revealTargets.forEach(element=>observer.observe(element));
}else{
  revealTargets.forEach(element=>element.classList.add('visible'));
}

const materials=document.querySelectorAll('.material');
const mapOutputs=document.querySelectorAll('.map-output');

function selectMaterial(zone){
  materials.forEach(element=>element.classList.toggle('active',element.dataset.zone===zone));
  mapOutputs.forEach(element=>element.classList.toggle('active',element.dataset.mapZone===zone));
}

materials.forEach(element=>element.addEventListener('click',()=>selectMaterial(element.dataset.zone)));
mapOutputs.forEach(element=>element.addEventListener('mouseenter',()=>selectMaterial(element.dataset.mapZone)));
