/* guide desktop v02 (2026-12-25; v01 2026-12-20): on PC the dock is hidden, so the rail button repeats the dock button's label and action, and the contents rail marks the section being read. Source: tools/guide-desktop/guide-desktop.js */
(function(){
  /* builders that rewrite <main> may drop the rail button or keep another guide's kit link: rebuild both from the page */
  var toc=document.querySelector('#contents .toc'),rg=document.querySelector('.railgo');
  if(toc&&!rg){rg=document.createElement('button');rg.type='button';rg.className='go railgo deskonly';toc.after(rg)}
  var kit=document.querySelector('.guidefoot a:nth-of-type(2)'),hk=document.querySelector('.mast .hdlink');
  if(kit&&hk){hk.href=kit.getAttribute('href');hk.textContent=kit.textContent;
    /* the back pill already goes to Guides: a guide with no kit shows no second Guides pill */
    if(kit.getAttribute('href')==='../')hk.remove()}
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
/* reading fixes v02 (2026-12-25): break points for long code, answers, tables and dates. Text stays the same, so Copy still copies code that runs. */
(function(){
  var main=document.querySelector('main');if(!main)return;
  var each=function(s,f,r){[].forEach.call((r||main).querySelectorAll(s),f)};
  var M='\u0001';
  /* where a long formula, command or name may wrap: after a comma, bracket or operator, never inside a word */
  function marks(t){
    return t.replace(/([,;(&|]|\]:)(?=[^\s,;(&|)\]])/g,'$1'+M).replace(/([\w)\]]=|[+*\/])(?=[^\s"'=>)+*\/])/g,'$1'+M).replace(/(\w@)(?=\w)/g,'$1'+M);
  }
  /* names in tables: gross_margin_pct at the underscore, an email at the @, and OrderDate at the capital in headings only */
  function names(t,head){t=t.replace(/(\w[_@])(?=\w)/g,'$1'+M);return head?t.replace(/([a-z])(?=[A-Z])/g,'$1'+M):t}
  function pieces(t){var f=document.createDocumentFragment();t.split(M).forEach(function(p,i){if(i)f.appendChild(document.createElement('wbr'));if(p)f.appendChild(document.createTextNode(p))});return f}
  function texts(el){var w=document.createTreeWalker(el,4),a=[],n;while(n=w.nextNode())a.push(n);return a}
  /* code boxes: one span per line, so a wrapped line hangs under its start */
  each('pre>code',function(c){
    if(c.children.length)return;
    var fx=c.parentNode.classList.contains('fx'),say=c.parentNode.classList.contains('say'),L=c.textContent.split('\n'),f=document.createDocumentFragment();
    L.forEach(function(t,i){
      if(i)f.appendChild(document.createTextNode('\n'));
      if(!t)return;
      var s=document.createElement('span'),lb=fx&&!/^\s*=/.test(t);s.className=lb?'ln lb':'ln';
      if(!say&&!lb)s.style.setProperty('--i',t.search(/\S|$/)+2);
      s.appendChild(say||lb?document.createTextNode(t):pieces(marks(t)));f.appendChild(s)});
    c.textContent='';c.appendChild(f)});
  /* short code stays whole; longer code may wrap at its commas */
  each('code',function(c){if(c.closest('pre')||c.children.length)return;var n=c.textContent.length,cell=c.closest('td,th');
    if(n<=(cell?14:26))c.classList.add('nb');else texts(c).forEach(function(t){t.parentNode.replaceChild(pieces(cell?names(marks(t.data)):marks(t.data)),t)})});
  each('table:not(.pic-sheet) :is(th,td)',function(d){if(d.textContent.trim().length<6)d.classList.add('nb');texts(d).forEach(function(t){if(t.parentNode.closest('code'))return;var m=names(t.data,d.tagName==='TH');if(m!==t.data)t.parentNode.replaceChild(pieces(m),t)})});
  /* dates and IDs such as 2026-01-05 or CR-01 stay on one line */
  var ID=/(\b\d{4}-\d{2}(?:-\d{2})?(?: \d{2}:\d{2})?\b|\b[A-Z]{1,4}-\d+\b|[-−]\$\d[\d,]*)/;
  texts(main).forEach(function(t){if(!ID.test(t.data)||t.parentNode.closest('pre,.nb,script,style'))return;
    var f=document.createDocumentFragment();t.data.split(ID).forEach(function(p,i){if(!p)return;if(i%2){var s=document.createElement('span');s.className='nb';s.textContent=p;f.appendChild(s)}else f.appendChild(document.createTextNode(p))});t.parentNode.replaceChild(f,t)});
  /* answers sit three across on PC only when all three are short */
  each('.opts',function(o){if([].some.call(o.querySelectorAll('.opt'),function(b){var t=b.textContent.trim(),c=b.querySelector('code');
    return t.length>44||(c&&c.textContent.length>16)||t.split(/\s+/).some(function(w){return w.length>18})}))o.classList.add('one')});
  /* fade the edge of anything that still scrolls sideways */
  function cut(el){el.classList.toggle('cutr',el.scrollWidth-el.clientWidth-el.scrollLeft>4);if(el.scrollWidth>el.clientWidth+4&&!el.hasAttribute('tabindex'))el.tabIndex=0}
  var S=[].slice.call(main.querySelectorAll('.scroll,pre'));function all(){S.forEach(cut)}
  S.forEach(function(el){el.addEventListener('scroll',function(){cut(el)},{passive:true})});
  main.addEventListener('toggle',all,true);addEventListener('resize',all);addEventListener('load',all);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(all);all();
  /* heights changed after the page went to its #section: go there again */
  if(location.hash){var h=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(h)h.scrollIntoView()}
})();
