const {chromium}=require('playwright');const fs=require('fs');
const DIST=require('path').dirname(require.resolve('sql.js'))+'/';
async function page(browser,opts={}){
 const ctx=await browser.newContext(Object.assign({viewport:{width:390,height:844},deviceScaleFactor:1},opts.ctx||{}));
 await ctx.route('**/*',route=>{const u=route.request().url();
  if(u.includes('cdnjs.cloudflare.com/ajax/libs/sql.js/')){const f=u.split('/').pop();return route.fulfill({path:DIST+f,contentType:f.endsWith('.wasm')?'application/wasm':'application/javascript'});}
  if(u.startsWith('http://localhost:8765'))return route.continue();
  return route.abort();});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.errs=errs;
 if(opts.init)await p.addInitScript(opts.init);
 return p;}
async function ready(p){await p.waitForFunction(()=>window.__drill&&document.querySelector('.prompt'),null,{timeout:30000});}
// CHROMIUM_PATH points at a browser when Playwright has none of its own
const launch=()=>chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox','--headless=shell','--disable-gpu']}:{});
module.exports={chromium,launch,page,ready};
