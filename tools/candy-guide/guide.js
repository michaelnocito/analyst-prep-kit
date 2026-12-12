/* site-standards v01 (2026-11-30): breadcrumb, site footer with Privacy choices, dock height for scroll padding.
   Page sets window.SITE_NAV = {crumb:[label, href, current], links:[[label, href], ...], ver:'x'} before this runs. */
(function () {
  var HUB = 'https://michaelnocito.github.io/analyst-prep-kit/';
  var cfg = window.SITE_NAV || {};
  var open = false;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function gaOff() { try { return localStorage.getItem('gaOptOut') === '1'; } catch (e) { return false; } }
  var BACK = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
  window.siteCrumb = function () {
    var c = (cfg.crumb || ['Skill by Skill', HUB, document.title]).slice();
    if (c[2] === '@h1') { var h = document.querySelector('main h1'); c[2] = h ? h.textContent.trim() : 'Guide'; }
    return '<nav class="crumb" aria-label="Breadcrumb"><ol><li><a href="' + esc(c[1]) + '">' + BACK + esc(c[0]) + '</a></li><li class="sep" aria-hidden="true">/</li><li aria-current="page">' + esc(c[2]) + '</li></ol></nav>';
  };
  window.siteFooter = function () {
    var links = cfg.only ? cfg.links : (cfg.links || []).concat([['All kits', HUB], ['Guides', HUB + 'guides/'], ['About', HUB + 'about.html'], ['Contact', HUB + 'contact.html'], ['Privacy', HUB + 'privacy.html'], ['Terms', HUB + 'terms.html'], ['References', 'https://michaelnocito.github.io/references/#' + (function (p) { var m = p.match(/\/guides\/([^\/]+)\//); if (/\/excel\//.test(p)) return 'excel-kit'; if (/\/(sql|drill)\//.test(p)) return 'sql-kit'; if (!m) return 'skill-by-skill'; if (/^excel-|^(vlookup-vs-xlookup|lookup-returns-na|connect-excel-to-a-database)$/.test(m[1])) return 'excel-kit'; if (/sql|^(set-up-duckdb|csv-to-database-first-load|install-postgresql-for-beginners)$/.test(m[1])) return 'sql-kit'; return 'skill-by-skill-guides'; })(location.pathname)]]);
    return '<footer class="sitefoot" aria-labelledby="sitefoot-h"><h2 id="sitefoot-h">' + esc(cfg.title || 'Skill by Skill') + '</h2><nav aria-label="Site"><ul>' +
      links.map(function (l) { return '<li><a href="' + esc(l[1]) + '">' + esc(l[0]) + '</a></li>'; }).join('') +
      '<li class="wide"><button type="button" data-site="choices" aria-expanded="' + open + '" aria-controls="site-choices">Privacy choices</button></li></ul></nav>' +
      '<div class="choices" id="site-choices"' + (open ? '' : ' hidden') + '><h3>Privacy choices</h3>' +
      '<p>This site counts visits with Google Analytics so we can see which lessons help. It never sees your answers. Your progress stays on this device unless you sign in.</p>' +
      '<button type="button" class="gaswitch" role="switch" data-site="ga" aria-checked="' + !gaOff() + '"><span>Count my visits</span><span class="knob" aria-hidden="true"></span></button>' +
      '<p class="note">This choice applies on this device to every page of the site, starting with the next page you open. Cookies and ads are covered in the <a href="' + esc(cfg.privacy || HUB + 'privacy.html') + '">privacy policy</a>.</p></div>' +
      '<p class="legal">Free to use. Names and data are fictional. © 2026 Michael Nocito' + (cfg.ver ? ' · v' + esc(cfg.ver) : '') + '</p>' +
      '<p class="legal">Content design by Michael Nocito · Drafted with Claude (AI) · ' + '<a href="https://michaelnocito.github.io/analyst-prep-kit/how-this-is-made.html">How this is made</a> · ' + '<a href="mailto:hello.michaelnocito@gmail.com">Report an error</a></p></footer>';
  };
  function say(t) { var l = document.getElementById('live'); if (l) l.textContent = t; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-site]'); if (!b) return;
    if (b.dataset.site === 'choices') {
      open = !open; var p = document.getElementById('site-choices'); if (p) p.hidden = !open; b.setAttribute('aria-expanded', String(open));
    } else if (b.dataset.site === 'ga') {
      var on = b.getAttribute('aria-checked') !== 'true';
      try { if (on) localStorage.removeItem('gaOptOut'); else localStorage.setItem('gaOptOut', '1'); } catch (err) {}
      b.setAttribute('aria-checked', String(on)); say(on ? 'Visits will be counted' : 'Visits will not be counted');
    }
  });
  function dockH() { var d = document.querySelector('.dock'); if (d) document.documentElement.style.setProperty('--dockh', d.offsetHeight + 'px'); }
  function fill() {
    document.querySelectorAll('[data-site-crumb]').forEach(function (el) { el.outerHTML = window.siteCrumb(); });
    document.querySelectorAll('[data-site-footer]').forEach(function (el) { el.outerHTML = window.siteFooter(); });
  }
  function scrollers() { document.querySelectorAll('pre').forEach(function (p) { if (p.scrollWidth > p.clientWidth + 1 && !p.hasAttribute('tabindex')) p.tabIndex = 0; }); }
  function watch() { fill(); dockH(); scrollers(); var d = document.querySelector('.dock'); if (d && window.ResizeObserver) new ResizeObserver(dockH).observe(d); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
})();
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const F=[['aqua','Aqua','#6fd3ee','#1aa3c7','#0f86a8','#fff','#dff3fa','#0a5f78'],['tangerine','Tangerine','#ffc27a','#ff9a2e','#e57d10','#4a2400','#ffefdc','#9a4a00'],['grape','Grape','#c3a4ea','#8b5cc4','#6d3fa8','#fff','#efe6fa','#4d2a80'],['lime','Lime','#b5e58a','#7cc242','#5ea52a','#1f3d0c','#eaf7dc','#2f6b0f'],['strawberry','Strawberry','#f7a0b3','#e44a6c','#c8304f','#fff','#fde6ec','#8f1d36'],['blueberry','Blueberry','#94b8f5','#3f7be0','#2a5fc0','#fff','#e3ecfc','#1d4590'],['black','Black','#5c5c66','#2b2b31','#111114','#fff','#ececef','#18181b'],['slate','Slate','#a3b1bf','#5f6f80','#435160','#fff','#e8edf2','#2f3b48'],['matrix','Matrix','#4dff88','#00c853','#00872f','#001a08','#0b2414','#4dff88']];
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let t={};try{t=JSON.parse(get('candy.theme.v1'))||{}}catch(e){}
const isM=m=>m==='light'||m==='dark';
let fl=F.some(f=>f[0]===t.flavor)?t.flavor:'blueberry',cm=isM(t.mode)?t.mode:null;
let mode=cm||(isM(get('apk-theme'))?get('apk-theme'):(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
const save=()=>put('candy.theme.v1',JSON.stringify(cm?{flavor:fl,mode:cm}:{flavor:fl}));
function paint(){const f=F.find(x=>x[0]===fl),r=document.documentElement;r.dataset.theme=mode;r.dataset.flavor=fl;['--fa','--fb','--fc','--fink','--fsoft','--fdeep'].forEach((k,i)=>r.style.setProperty(k,f[i+2]));
$$('.dot').forEach(d=>d.setAttribute('aria-pressed',d.dataset.f===fl));$('.fname').textContent=f[1];$('#lights').textContent=mode==='dark'?'☀':'☾';$('#lights').setAttribute('aria-pressed',mode==='dark')}
$('#palette').innerHTML=F.map(f=>`<button class="dot" type="button" data-f="${f[0]}" aria-label="${f[1]}"><span style="background:linear-gradient(160deg,${f[2]},${f[3]})"></span></button>`).join('')+'<span class="fname"></span><button class="xbtn" type="button" id="lights" aria-label="Dark mode"></button>';
$('#pal').onclick=()=>{const p=$('#palette');p.hidden=!p.hidden;$('#pal').setAttribute('aria-expanded',!p.hidden)};
$('#palette').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='lights'){mode=cm=mode==='dark'?'light':'dark';put('apk-theme',mode)}else fl=b.dataset.f;save();paint();const l=$('#live');if(l)l.textContent=b.id==='lights'?(mode==='dark'?'Dark mode on':'Dark mode off'):F.find(x=>x[0]===fl)[1]};
paint();
$$('.copy').forEach(b=>b.onclick=()=>{const c=b.nextElementSibling,txt=c.textContent;const fail=()=>{const s=getSelection(),r=document.createRange();r.selectNodeContents(c);s.removeAllRanges();s.addRange(r);b.textContent='Selected'};
try{navigator.clipboard.writeText(txt).then(()=>b.textContent='Copied',fail)}catch(e){fail()}setTimeout(()=>b.textContent='Copy',2000)});
function scrollers(){$$('.scroll,.figure,pre').forEach(p=>{if(p.scrollWidth>p.clientWidth&&!p.hasAttribute('tabindex')){p.tabIndex=0;p.setAttribute('role','region');p.setAttribute('aria-label',p.tagName==='PRE'?'Code, scrolls sideways':p.classList.contains('figure')?'Figure, scrolls sideways':'Table, scrolls sideways')}})}
scrollers();addEventListener('resize',scrollers);addEventListener('load',scrollers);if(document.fonts)document.fonts.ready.then(scrollers);
function hash(){if(!location.hash)return;let el=null;try{el=document.querySelector(location.hash)}catch(e){}if(!el)return;const d=el.closest('details');if(d&&!d.open){d.open=true;el.scrollIntoView()}}
addEventListener('hashchange',hash);hash();
})();
/* candy color tip v1: shown under the open palette until the visitor taps Got it or picks a color/mode. Shared key candy.hint.v1 = "1". */
(function(){
  var K='candy.hint.v1',h=document.getElementById('palhint');if(!h)return;
  var pid=h.getAttribute('data-for')||'palette',seen=false;
  try{seen=localStorage.getItem(K)==='1'}catch(e){}
  function sync(){var p=document.getElementById(pid),show=!seen&&!!p&&!p.hidden&&p.offsetParent!==null;
    if(p&&p.nextElementSibling!==h)p.after(h);if(h.hidden===show)h.hidden=!show}
  function done(){if(seen)return;seen=true;try{localStorage.setItem(K,'1')}catch(e){}sync()}
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button');if(b&&(h.contains(b)||b.closest('#'+pid)))done()},true);
  if(window.MutationObserver)new MutationObserver(sync).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','class']});
  sync();
})();
