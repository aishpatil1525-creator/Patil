const menu=document.getElementById('menu'),links=document.getElementById('links'),box=document.getElementById('box');
const toggle=o=>{links.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>toggle(!links.classList.contains('open'));
links.onclick=()=>toggle(false);
document.querySelectorAll('.zoom').forEach(b=>b.onclick=()=>{box.querySelector('img').src=b.querySelector('img').src;box.showModal()});
document.getElementById('year').textContent=new Date().getFullYear();
