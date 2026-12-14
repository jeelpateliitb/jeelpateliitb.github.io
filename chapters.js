const clip=document.querySelector('#climb'),chapters=[...document.querySelectorAll('[data-t]')];
function highlight(){const t=clip.currentTime,i=[.4,1.4,10.4,10.9].filter(x=>t>=x).length;chapters.forEach((b,j)=>b.classList.toggle('on',i===j))}
chapters.forEach((b,j)=>{b.setAttribute('aria-label','Play '+b.textContent+' at '+b.dataset.t+' seconds'); b.onclick=()=>{clip.currentTime=Number(b.dataset.t);clip.play().catch(()=>{})}})
clip.ontimeupdate=highlight;highlight();

