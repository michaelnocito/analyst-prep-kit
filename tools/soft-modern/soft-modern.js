/* press sparkle v01 (2026-12-20): a small burst of dots and pixels where a link or button is pressed. Skipped with reduced motion. */
{const rm=matchMedia('(prefers-reduced-motion: reduce)');
document.addEventListener('pointerdown',e=>{if(rm.matches||e.button>0)return;const t=e.target.closest&&e.target.closest('a,button');if(!t)return;
const b=document.createElement('span');b.className='burst';b.setAttribute('aria-hidden','true');b.style.left=e.clientX+'px';b.style.top=e.clientY+'px';
let h='';for(let i=0;i<10;i++){const a=i/10*Math.PI*2+Math.random()*.5,r=20+Math.random()*18;h+='<i class="'+(i%3?'':'px')+'" style="--dx:'+(Math.cos(a)*r).toFixed(1)+'px;--dy:'+(Math.sin(a)*r).toFixed(1)+'px"></i>'}
b.innerHTML=h;document.body.appendChild(b);setTimeout(()=>b.remove(),700)},{passive:true});}
