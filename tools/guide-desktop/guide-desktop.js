/* guide desktop v01 (2026-12-20): on PC the dock is hidden, so the rail button repeats the dock button's label and action, and the contents rail marks the section being read. Source: tools/guide-desktop/guide-desktop.js */
(function(){
  /* builders that rewrite <main> may drop the rail button or keep another guide's kit link: rebuild both from the page */
  var toc=document.querySelector('#contents .toc'),rg=document.querySelector('.railgo');
  if(toc&&!rg){rg=document.createElement('button');rg.type='button';rg.className='go railgo deskonly';toc.after(rg)}
  var kit=document.querySelector('.guidefoot a:nth-of-type(2)'),hk=document.querySelector('.mast .hdlink');
  if(kit&&hk){hk.href=kit.getAttribute('href');hk.textContent=kit.textContent}
  var go=document.getElementById('go');
  if(go&&rg){var lab=function(){rg.textContent=go.textContent};lab();
    if(window.MutationObserver)new MutationObserver(lab).observe(go,{childList:true,characterData:true,subtree:true});
    rg.addEventListener('click',function(){go.click()});}
  var items=[].slice.call(document.querySelectorAll('#contents .toc a[href^="#"]')).map(function(a){
    return {li:a.closest('li'),el:document.getElementById(decodeURIComponent(a.hash.slice(1)))}}).filter(function(x){return x.el&&x.li});
  /* toc lines read "Link: what it covers"; keep the colon in its own span so PC can drop it when the link sits on its own line */
  [].forEach.call(document.querySelectorAll('#contents .toc li'),function(li){var a=li.querySelector('a');if(!a||li.querySelector('.tocd'))return;
    var n=a.nextSibling;if(!n)return;var d=document.createElement('span');d.className='tocd';
    if(n.nodeType===3&&/^:\s/.test(n.data)){var sp=document.createElement('span');sp.className='tocsep';sp.textContent=': ';n.data=n.data.replace(/^:\s+/,'');li.insertBefore(sp,n)}
    while(n){var x=n.nextSibling;d.appendChild(n);n=x}li.appendChild(d)});
  if(!items.length)return;
  function mark(){var y=innerHeight*0.35,k=-1;items.forEach(function(x,i){if(x.el.getBoundingClientRect().top<y)k=i});
    items.forEach(function(x,i){var on=i===k;x.li.classList.toggle('on',on);var a=x.li.querySelector('a');if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
  var t;addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(mark,80)},{passive:true});mark();
})();
