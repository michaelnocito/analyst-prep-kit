/* press sparkle v01 (2026-12-20): a small burst of dots and pixels where a link or button is pressed. Skipped with reduced motion. */
{const rm=matchMedia('(prefers-reduced-motion: reduce)');
document.addEventListener('pointerdown',e=>{if(rm.matches||e.button>0)return;const t=e.target.closest&&e.target.closest('a,button');if(!t)return;
const b=document.createElement('span');b.className='burst';b.setAttribute('aria-hidden','true');b.style.left=e.clientX+'px';b.style.top=e.clientY+'px';
let h='';for(let i=0;i<10;i++){const a=i/10*Math.PI*2+Math.random()*.5,r=20+Math.random()*18;h+='<i class="'+(i%3?'':'px')+'" style="--dx:'+(Math.cos(a)*r).toFixed(1)+'px;--dy:'+(Math.sin(a)*r).toFixed(1)+'px"></i>'}
b.innerHTML=h;document.body.appendChild(b);setTimeout(()=>b.remove(),700)},{passive:true});}

/* scroll reveal and card tilt v01 (2026-12-21). Nothing hides without this script; both are off with reduced motion. */
{const rm=matchMedia('(prefers-reduced-motion: reduce)');
if(!rm.matches&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
const pick=()=>document.querySelectorAll('main>section,main>.card,main>.band,main>details,main>.sec,main>div>.card,.gcard,.skill-item');
const vh=innerHeight;pick().forEach(el=>{if(el.classList.contains('rv'))return;const r=el.getBoundingClientRect();if(r.top>vh*0.9){el.classList.add('rv');io.observe(el)}});}
if(!rm.matches&&matchMedia('(hover:hover) and (min-width:1024px)').matches){document.addEventListener('pointermove',e=>{if(rm.matches)return;const c=e.target.closest&&e.target.closest('a.card,.skill-item,.gcard');document.querySelectorAll('[data-tilt]').forEach(x=>{if(x!==c){x.style.transform='';x.removeAttribute('data-tilt')}});if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.setAttribute('data-tilt','');c.style.transform='perspective(800px) rotateX('+(-y*4).toFixed(2)+'deg) rotateY('+(x*5).toFixed(2)+'deg) translateY(-2px)'},{passive:true});}}
