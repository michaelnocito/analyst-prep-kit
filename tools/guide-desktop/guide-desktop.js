/* guide desktop v01 (2026-12-20): on PC the dock is hidden, so the rail button repeats the dock button's label and action, and the contents rail marks the section being read. Source: tools/guide-desktop/guide-desktop.js */
(function(){
  var go=document.getElementById('go'),rg=document.querySelector('.railgo');
  if(go&&rg){var lab=function(){rg.textContent=go.textContent};lab();
    if(window.MutationObserver)new MutationObserver(lab).observe(go,{childList:true,characterData:true,subtree:true});
    rg.addEventListener('click',function(){go.click()});}
  var items=[].slice.call(document.querySelectorAll('#contents .toc a[href^="#"]')).map(function(a){
    return {li:a.closest('li'),el:document.getElementById(decodeURIComponent(a.hash.slice(1)))}}).filter(function(x){return x.el&&x.li});
  if(!items.length)return;
  function mark(){var y=innerHeight*0.35,k=-1;items.forEach(function(x,i){if(x.el.getBoundingClientRect().top<y)k=i});
    items.forEach(function(x,i){var on=i===k;x.li.classList.toggle('on',on);var a=x.li.querySelector('a');if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
  var t;addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(mark,80)},{passive:true});mark();
})();
