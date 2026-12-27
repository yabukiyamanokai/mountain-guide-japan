const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const thumbs=all('.pics button'),gallery=all('.gallery img'),modal=one('dialog')
let current=0,photo=0
function show(i){current=(i+thumbs.length)%thumbs.length;one('#cover').src=thumbs[current].firstElementChild.src;thumbs.forEach((b,j)=>b.setAttribute('aria-pressed',j===current));one('#count').textContent='0'+(current+1)+' / 04'}
thumbs.forEach((b,j)=>b.onclick=()=>show(j))
all('.controls button').forEach((b,j)=>b.onclick=()=>show(current+(j?1:-1)))
function enlarge(i){photo=(i+gallery.length)%gallery.length;one('dialog img').src=gallery[photo].src;one('dialog img').alt=gallery[photo].alt;if(!modal.open)modal.showModal()}
gallery.forEach((im,j)=>im.parentElement.onclick=()=>enlarge(j))
all('.step').forEach((b,j)=>b.onclick=()=>enlarge(photo+(j?1:-1)))
one('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
modal.onkeydown=e=>{if(e.key==='ArrowRight')enlarge(photo+1);if(e.key==='ArrowLeft')enlarge(photo-1)}
const menu=one('#menu'),links=one('#links')
function toggle(open){links.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!links.classList.contains('open'));links.onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
all('.filters button').forEach(b=>b.onclick=()=>{all('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));all('[data-kind]').forEach(d=>d.hidden=b.dataset.type!=='all'&&d.dataset.kind!==b.dataset.type)})
const form=one('form')
all('.choose').forEach(a=>a.onclick=()=>form.elements.tour.selectedIndex=1+Number(a.dataset.tour))
form.onsubmit=e=>{e.preventDefault();const values=new FormData(form);location.href='mailto:yabukiyamanokai@gmail.com?subject='+encodeURIComponent(values.get('tour'))+'&body='+encodeURIComponent([...values.values()].join('\n\n'))}
one('.consult')?.addEventListener('click',()=>{form.elements.tour.selectedIndex=0})
