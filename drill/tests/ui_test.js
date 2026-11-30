// UI checks for the Candy drill. Usage: node t/ui.js [plant]
const {chromium,page,ready}=require('./test_lib');const fs=require('fs');
const PLANT=process.argv[2]||'';
const results=[];const ok=(name,cond,info)=>{results.push([cond?'PASS':'FAIL',name,info||'']);};
async function mk(b,opts={}){const p=await page(b,opts);
 if(PLANT){await p.context().route(/\/drill\/(\?.*)?$/,async route=>{let h=fs.readFileSync(require('path').resolve(__dirname,'../index.html'),'utf8');
   if(PLANT==='order')h=h.replace("const hasOrder = sql => /\\bORDER\\s+BY\\b/i.test(sql);","const hasOrder = sql => false;");
   if(PLANT==='mode')h=h.replace("function saveAns() { lsSet(ANS_KEY, JSON.stringify(ans)); }","function saveAns() {}");
   if(PLANT==='hint')h=h.replace("${answerModes(it, solved)}${res}","${res}").replace("<details class=\"hint\"","${answerModes(it, solved)}<details class=\"hint\"");
   if(PLANT==='nospace')h=h.replace("return ui.blk.map(k => all[k]).join(' ');","return ui.blk.map(k => all[k]).join('');");
   route.fulfill({body:h,contentType:'text/html'});});}
 return p;}
const tileBtn=async(p,text)=>{const bs=await p.$$('.bpool .tile');for(const x of bs){const t=(await x.evaluate(e=>[...e.childNodes].filter(n=>!(n.classList&&n.classList.contains('k'))).map(n=>n.textContent).join('')));if(t===text)return x;}return null;};
const save=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('sqlDrill.v1')||'{}'));
const noSide=p=>p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth);
(async()=>{const b=await chromium.launch();
 let p=await mk(b);await p.goto('http://localhost:8765/drill/');await p.waitForSelector('.trk');
 ok('first visit asks for a track',(await p.$$('.trk')).length===6&&!!(await p.$eval('#dock',e=>e.hidden)));
 await p.click('.trk[data-pick="telco"]');await ready(p);ok('picking a track opens it',(await p.textContent('.storycard')).includes('Telco'));
 await p.click('.storylink');ok('Change track opens the picker',(await p.$$('.trk')).length===6);
 await p.goto('http://localhost:8765/drill/?ladder=music-country');await ready(p);
 ok('palette strip open by default',!(await p.$eval('#palette',e=>e.hidden)));
 ok('color tip shows on first visit',!(await p.$eval('#palhint',e=>e.hidden)));
 const hero=await p.$eval('.hero',e=>e.getBoundingClientRect().bottom),dockTop=await p.$eval('#dock',e=>e.getBoundingClientRect().top);
 ok('hero above dock at 390x844',hero<=dockTop,`${hero} vs ${dockTop}`);
 ok('palette button on home',!!(await p.$('.top [data-act="palette"]')));
 ok('one main action in dock',(await p.$$('#dock .go')).length===1);
 // Blocks: drill 1
 await p.click('.hero');await p.waitForSelector('.prompt');
 ok('blocks is the first-visit mode',await p.$eval('[data-m="blocks"]',e=>e.getAttribute('aria-pressed'))==='true');
 ok('answer-mode tip shows',!!(await p.$('.amtip')));
 const hy=await p.$eval('details.hint',e=>e.getBoundingClientRect().top),ay=await p.$eval('.amode',e=>e.getBoundingClientRect().top);
 ok('hint sits above the answer',hy<ay);
 ok('no sideways scroll (blocks)',await noSide(p));
 let it=await p.evaluate(()=>{const x=window.__drill.itemFor(0);return {tiles:x.tiles,decoys:x.decoys};});
 for(const t of it.tiles){const x=await tileBtn(p,t);await x.click();}
 await p.click('#checkBtn');await p.waitForSelector('.dock.ok',{timeout:5000}).catch(()=>{});
 ok('blocks: right tiles give a match',!!(await p.$('.dock.ok')),await p.textContent('#dock'));
 let s=await save(p);ok('drill saved as done',JSON.stringify(s.done)==='{"music-country":[0]}');
 ok('attempt logged with answer_mode blocks',s.att&&s.att[0]&&s.att[0].answer_mode==='blocks'&&s.att[0].is_correct===1);
 ok('switch locked after a correct answer',await p.$eval('[data-m="type"]',e=>e.disabled));
 await p.click('.dock .cont');await p.waitForSelector('.prompt');
 // decoy miss on drill 2
 it=await p.evaluate(()=>{const x=window.__drill.itemFor(1);return {tiles:x.tiles,decoys:x.decoys};});
 const dc=it.decoys[0];const seq=it.tiles.slice();seq[dc.swap]=dc.tile;
 for(const t of seq){const x=await tileBtn(p,t);await x.click();}
 await p.click('#checkBtn');await p.waitForSelector('.dock.bad');
 ok('decoy misses with its teaching message',(await p.textContent('#dock')).includes(dc.msg.slice(0,30)),dc.tile);
 const dockTxt=await p.textContent('#dock');ok('first miss does not show the answer',!(await p.$eval('details.hint',e=>e.open)));
 await p.click('.dock .cont');
 // order matters: the same query sorted the wrong way must miss
 await p.click('[data-m="type"]');const s2=await p.evaluate(()=>window.__drill.itemFor(1).src);await p.fill('#q',s2.replace(/DESC/,'ASC'));await p.click('#checkBtn');await p.waitForSelector('.dock.ok,.dock.bad');
 ok('wrong sort order misses',!!(await p.$('.dock.bad'))&&(await p.textContent('#dock')).includes('order'));await p.click('.dock .cont');
 // Fill
 await p.click('[data-m="fill"]');
 ok('tip hides after the first switch',!(await p.$('.amtip')));
 let st=await p.evaluate(()=>JSON.parse(localStorage.getItem('candy.answer.v1')));ok('fill saved as default',st&&st.mode==='fill'&&st.tip===1);
 ok('switching clears the Not yet panel',!(await p.$('.dock.bad')));
 const nAtt=(await save(p)).att.length;
 await p.click('#checkBtn');ok('empty blank logs nothing',(await save(p)).att.length===nAtt);
 const fp=await p.evaluate(()=>window.__drill.itemFor(1).fillParts);
 const ins=await p.$$('.fin');
 for(let k=0;k<ins.length;k++){await ins[k].fill(k===0?'zzq':fp[2*k+1]);}
 await p.click('#checkBtn');await p.waitForSelector('.dock.ok,.dock.bad');ok('wrong word in a blank misses',!!(await p.$('.dock.bad')));
 await p.click('.dock .cont');
 for(let k=0;k<ins.length;k++){await (await p.$$('.fin'))[k].fill(fp[2*k+1]);}
 ok('no sideways scroll (fill)',await noSide(p));
 await (await p.$$('.fin'))[0].press('Enter');await p.waitForSelector('.dock.ok,.dock.bad');
 ok('fill: Enter checks and right words match',!!(await p.$('.dock.ok')),await p.textContent('#dock'));
 await p.click('.dock .cont');await p.waitForSelector('.prompt');
 // Type
 await p.click('[data-m="type"]');
 ok('no sideways scroll (type)',await noSide(p));
 const kp=await p.$('.kstrip');const ky=await kp.evaluate(e=>e.getBoundingClientRect().bottom),ty=await p.$eval('#q',e=>e.getBoundingClientRect().top);
 ok('key strip directly above the box',ky<=ty&&ty-ky<12);
 const keyTexts=await p.$$eval('.key',e=>e.map(x=>x.textContent));
 ok('key strip has no column names',!keyTexts.some(k=>/artist|track|listeners|gem_page/.test(k)),keyTexts.join(' '));
 await p.focus('#q');await p.click('.key[data-k="SELECT"]');
 ok('key keeps focus in the box',await p.evaluate(()=>document.activeElement.id==='q'));
 ok('key inserts at the cursor',(await p.$eval('#q',e=>e.value))==='SELECT ');
 await p.fill('#q','SELEC artist FROM gem_page');await p.click('#checkBtn');await p.waitForSelector('.dock.bad');
 const a1=(await save(p)).att.length;ok('engine error shown',(await p.textContent('#dock')).includes('SQLite could not run that'));
 await p.click('.dock .cont');
 const sql3=await p.evaluate(()=>window.__drill.itemFor(2).src);
 // palette keeps draft
 await p.fill('#q','SELECT 1');await p.click('[data-f="grape"]');ok('color change keeps the typed draft',(await p.$eval('#q',e=>e.value))==='SELECT 1');
 await p.fill('#q','SELECT artist FROM gem_page');await p.click('#checkBtn');await p.waitForSelector('.dock.bad');await p.click('.dock .cont');
 await p.click('#checkBtn');await p.waitForSelector('.dock.bad');await p.click('.dock .cont');
 ok('engine error did not count as an attempt',(await save(p)).att.filter(a=>a.drill_number===3).length===2);
 ok('after 2 misses the hint opens with the query',await p.$eval('details.hint',e=>e.open&&e.textContent.includes('The query')));
 await p.fill('#q',sql3);await p.click('#checkBtn');await p.waitForSelector('.dock.ok');
 s=await save(p);const last=s.att[s.att.length-1];ok('answer-shown flag on the attempt after 2 misses',last.is_answer_shown===1&&last.answer_mode==='type');
 ok('streak reset after misses',s.streak===0);
 // reload keeps mode, no tip, strip open, color kept
 await p.reload();await ready(p);
 ok('color tip never returns',await p.$eval('#palhint',e=>e.hidden));
 ok('palette still open after reload',!(await p.$eval('#palette',e=>e.hidden)));
 ok('color kept',await p.evaluate(()=>document.documentElement.dataset.flavor==='grape'));
 await p.click('.hero');await p.waitForSelector('.prompt');
 ok('mode survives reload and carries to the next drill',await p.$eval('[data-m="type"]',e=>e.getAttribute('aria-pressed'))==='true'&&!(await p.$('.amtip')));
 // other screens
 await p.click('[data-act="quit"]');
 for(const sc of ['tables','progress','achievements','mydata','brk']){
   { if(!(await p.$eval('#moreList',e=>!e.hidden)))await p.click('[data-act="toggleMore"]');await p.click(`[data-s="${sc}"]`);}
   ok(`${sc}: back pill and palette button`,!!(await p.$('.top [data-act="back"]'))&&!!(await p.$('.top [data-act="palette"]')));
   ok(`${sc}: no sideways scroll`,await noSide(p));
   if(sc==='tables'){await p.fill('#tq','genre');await p.waitForTimeout(100);ok('tables search filters',(await p.textContent('#tcount')).includes('match'));}
   if(sc==='mydata'){await p.fill('#mq','SELECT answer_mode, COUNT(*) FROM attempts GROUP BY answer_mode');await p.click('[data-act="myrun"]');ok('my data query runs',(await p.textContent('main')).includes('blocks'));
     await p.click('[data-act="chal"][data-k="0"]');await p.fill('#mq','SELECT attempt_id, time_spent_seconds FROM attempts');await p.click('[data-act="myrun"]');ok('challenge graded',!!(await p.$('.mfb.ok')));}
   if(sc==='brk'){await p.click('[data-act="bmins"][data-m="5"]');ok('break timer starts',!!(await p.$('#bclock')));await p.click('[data-act="bstop"]');}
   await p.click('.top [data-act="back"]');}
 // reset needs two taps
 await p.click('[data-s="progress"]');await p.click('[data-act="reset"]');ok('reset needs a second tap',Object.keys((await save(p)).done).length>0);
 await p.click('[data-act="reset"]');ok('reset clears progress',Object.keys((await save(p)).done).length===0);
 console.log('page errors:',p.errs.filter(e=>!/sign-in/.test(e)));await p.context().close();
 p=await mk(b);await p.goto('http://localhost:8765/drill/?ladder=steam');await ready(p);await p.click('.hero');await p.waitForSelector('.prompt');
 await p.goto('http://localhost:8765/drill/');await p.waitForSelector('.trk');ok('landing page is the picker',(await p.$$('.trk')).length===6);
 ok('landing shows Continue when there is progress',!!(await p.$('main .hero'))&&(await p.textContent('#dock')).includes('Continue'));
 await p.click('#dock .go');await p.waitForSelector('.prompt');ok('Continue opens the next drill',(await p.textContent('main .eyebrow')).includes('Drill 1'));
 await p.context().close();
 // finish a track: healthcare via Type
 p=await mk(b);await p.goto('http://localhost:8765/drill/?ladder=healthcare');await ready(p);
 await p.click('.hero');await p.waitForSelector('.prompt');await p.click('[data-m="type"]');
 for(let i=0;i<6;i++){const q=await p.evaluate(i=>window.__drill.itemFor(i).src,i);await p.fill('#q',q);await p.click('#checkBtn');await p.waitForSelector('.dock.ok');await p.click('.dock .cont');}
 await p.waitForTimeout(200);ok('last drill leads to the summary',(await p.textContent('main')).includes('Patient records: done'));
 ok('summary has a Next track link',!!(await p.$('#dock a.go')));
 s=await save(p);ok('track finished: 6 done, 6 first try',s.done.healthcare.length===6&&s.first.healthcare.length===6&&s.best>=6);
 await p.click('[data-act="home"]');ok('home shows the done story',(await p.textContent('.storycard')).includes('Goal reached'));
 console.log('page errors:',p.errs.filter(e=>!/sign-in/.test(e)));
 await b.close();
 const f=results.filter(r=>r[0]==='FAIL');console.log(results.map(r=>r.join(' ')).join('\n'));console.log(`\n${results.length-f.length}/${results.length} passed${PLANT?' (planted: '+PLANT+')':''}`);
})();
