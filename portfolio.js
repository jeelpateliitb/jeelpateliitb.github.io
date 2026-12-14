const $=q=>document.querySelector(q),all=q=>Array.from(document.querySelectorAll(q))
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#links').classList.toggle('open'))
$('#links').onclick=()=>{$('#links').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)}
onscroll=()=>{$('#progress').style.width=100*scrollY/(document.documentElement.scrollHeight-innerHeight)+'%';let active=all('section').filter(s=>s.getBoundingClientRect().top<160).pop();all('#links a').forEach(a=>a.classList.toggle('active',a.hash==='#'+active?.id))}
const cards=all('article')
for(let name of ['All','Robotics','Controls','Mechanisms','Optimization','FEA']){
 const btn=document.createElement('button'),matches=cards.filter(c=>name==='All'||c.dataset.tags.includes(name))
 btn.textContent=name+'  '+matches.length;btn.setAttribute('aria-pressed',name==='All')
 btn.onclick=()=>{cards.forEach(c=>c.hidden=!matches.includes(c));all('#filters button').forEach(b=>b.setAttribute('aria-pressed',btn===b))}
 $('#filters').append(btn)
}
const modal=$('dialog')
all('.steps img,.slide img').forEach(img=>{img.tabIndex=0;img.setAttribute('role','button');img.onclick=()=>{$('dialog img').src=img.src;$('dialog img').alt=img.alt;modal.showModal()};img.onkeydown=e=>{if(e.key==='Enter')img.click()}})
modal.onclick=()=>modal.close()
for(const g of all('.gallery')){
 const slides=Array.from(g.querySelectorAll('.slide')), [prev,auto,next]=g.querySelectorAll('.bar button')
 if(!prev)continue
 let i=0,timer
 function stop(){clearInterval(timer);timer=null;auto.textContent='▷';auto.setAttribute('aria-label','Start slideshow')}
 function show(n){
 const old=slides[i];old.querySelector('video')?.pause();const frame=old.querySelector('iframe');if(frame&&!old.hidden&&n!==i)frame.src=frame.src
 i=(n+slides.length)%slides.length;slides.forEach((s,k)=>s.hidden=i!==k)
 g.querySelector('span').textContent=slides[i].dataset.caption;g.querySelector('output').value=(i+1)+' / '+slides.length
 }
 prev.onclick=()=>{stop();show(i-1)};next.onclick=()=>{stop();show(i+1)}
 auto.onclick=()=>{if(timer)return stop();auto.textContent='Ⅱ';auto.setAttribute('aria-label','Pause slideshow');timer=setInterval(()=>{if(!modal.open&&!document.hidden)show(i+1)},5500)}
 g.querySelector('.stage').onclick=stop;show(0)
 if(g.querySelector('#climb')){
 const v=$('#climb');new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)v.pause();else if(!matchMedia('(prefers-reduced-motion: reduce)').matches)v.play().catch(()=>{})},{threshold:.45}).observe(v)
 all('a[href="#simulation"]').forEach(a=>a.onclick=()=>{stop();show(0);v.play().catch(()=>{})})
 }
}
function reveal(){if(['#simulation','#legs','#lilo','#beam','#linkage','#thermal','#hbm'].includes(location.hash))$('#filters button').click()}
window.addEventListener('hashchange',reveal);reveal()
const copyEmail=$('#copyEmail'),address=$('#email')
let copyTimer
copyEmail.onclick=async()=>{
 clearTimeout(copyTimer)
 try{
  await navigator.clipboard.writeText(address.textContent.trim())
  copyEmail.textContent='Copied!'
 }catch{
  const range=document.createRange()
  range.selectNodeContents(address)
  const selection=window.getSelection()
  selection.removeAllRanges()
  selection.addRange(range)
  copyEmail.textContent='Address selected'
 }
 copyTimer=setTimeout(()=>copyEmail.textContent='Copy address',2600)
}
