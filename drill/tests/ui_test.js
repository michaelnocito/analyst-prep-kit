// Screen checks for SQL Drill 2.2. Usage: node ui_test.js [plant]
// Plants (each run must show failures): say, endless, save, lenient, link
const {launch,page,ready}=require('./test_lib');const fs=require('fs');
const PLANT=process.argv[2]||'';const U='http://localhost:8765/drill/';
const results=[];const ok=(name,cond,info)=>results.push([cond?'PASS':'FAIL',name,info===undefined?'':String(info).slice(0,200)]);
const PLANTS={say:["${sayIt()}${help}","${help}"],endless:["if (MIX) { nextMix(); break; }","if (MIX) { go('done'); break; }"],save:["if (!MIX) lsSet(TRACK_KEY, SLUG);","lsSet(TRACK_KEY, SLUG);"],
 lenient:["if (MIX) return compareMix(u, e, ordered);",""],link:["</div>${mixLink()}</div>`;","</div></div>`;"]};
let AXE='';try{AXE=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');}catch(e){}
const DAY='2026-12-20 10:00:00';
const OLD={v:1,done:{telco:[0,1,2],joins:[0]},first:{telco:[0,1]},streak:2,best:4,na:5,nr:4,
 att:[{attempt_id:5,track_id:'telco',drill_number:3,attempted_at:DAY,attempt_number:1,is_correct:1,is_answer_shown:0,answer_mode:'type',time_spent_seconds:20}],
 res:[{result_id:4,track_id:'telco',drill_number:3,finished_at:DAY,attempt_count:1,is_first_try:1,time_spent_seconds:20}]};
const seed=`if(!sessionStorage.getItem('seeded')){sessionStorage.setItem('seeded','1');localStorage.setItem('sqlDrill.v1',${JSON.stringify(JSON.stringify(OLD))});localStorage.setItem('apk-sql-drill-ladder','telco');localStorage.setItem('candy.theme.v1','{"flavor":"grape","mode":"light"}');}`;
(async()=>{const b=await launch();
 const mk=async o=>{const p=await page(b,o);if(PLANT){const [a,c]=PLANTS[PLANT];await p.context().route(/\/drill\/(\?.*)?$/,r=>{const h=fs.readFileSync(require('path').resolve(__dirname,'../index.html'),'utf8');if(!h.includes(a))throw new Error('plant not found');r.fulfill({body:h.replace(a,c),contentType:'text/html'});});}return p;};
 const saveOf=p=>p.evaluate(()=>localStorage.getItem('sqlDrill.v1'));
 const cur=p=>p.evaluate(()=>{const D=window.__drill,i=D.ui.i,d=D.LAD.drills[i];return {i,q:d.q,sql:D.stripSql(d.sql),move:d.move,id:d.id};});
 const run=async(p,s)=>{await p.fill('#q',s);await p.click('#checkBtn');await p.waitForSelector('.dock.fb,.stephelp',{timeout:3000}).catch(()=>{});};
 const axe=async(p,name)=>{if(!AXE)return;await p.evaluate(AXE);const v=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']})).violations.map(x=>x.id+': '+x.nodes.slice(0,2).map(n=>n.target+' '+(n.any[0]||{}).message).join(' | ')));ok('axe clean: '+name,!v.length,v.join(' ; '));};

 // ── a returning learner with a save ──
 let p=await mk({init:seed});await p.goto(U);await ready(p);
 ok('opens straight on the next drill with the query box',(await p.textContent('.prompt')).length>5&&!!(await p.$('#q')));
 ok('opens the saved track at the next undone drill',(await p.textContent('.dnav .count'))==='Drill 4 of 12');
 ok('cursor waits in the query box',await p.evaluate(()=>document.activeElement.id==='q'));
 ok('one small way in, beside the step bar',(await p.$$('.mixlink')).length===1&&(await p.textContent('.mixlink').catch(()=>''))==='Keep going: mixed questions');
 ok('no question about the mistake before a miss',!(await p.$('.sayit')));
 const s0=await saveOf(p);
 // ── say what went wrong, in a track ──
 await run(p,'SELECT customer_id FROM telco_customers');
 ok('a miss asks what went wrong',(await p.textContent('#stephelp')).includes('Could you say what went wrong in one sentence?'));
 ok('the first half still shows',(await p.textContent('#stephelp')).includes('first half'));
 ok('typing on needs no answer: the box is open with the query in it',(await p.inputValue('#q'))==='SELECT customer_id FROM telco_customers'&&await p.evaluate(()=>document.activeElement.id==='q'));
 if(PLANT!=='say'){
 await p.fill('#q','SELECT customer_id AS customers FROM telco_customers');await p.click('.saybtn[data-v="no"]');
 ok('Not yet shows one way to see it',/One way to see it: One query that works has COUNT/.test(await p.textContent('.sayit')),await p.textContent('.sayit'));
 ok('answering keeps the typed query',(await p.inputValue('#q'))==='SELECT customer_id AS customers FROM telco_customers');
 await run(p,'SELECT COUNT(*) AS customers FROM telco_customer');
 ok('the next miss asks again',!!(await p.$('.saybtn')));ok('second miss shows the whole query',(await p.textContent('#stephelp')).includes('whole query'));
 await p.click('.saybtn[data-v="no"]');ok('a SQLite error gets its own line',(await p.textContent('.sayit')).includes('There is no table called telco_customer'),await p.textContent('.sayit'));
 await run(p,"SELECT COUNT(*) AS customers FROM telco_customers WHERE churn = 'maybe'");await p.click('.saybtn[data-v="yes"]');ok('Yes gets one short line',(await p.textContent('.sayit')).includes('Change that one thing'));}
 ok('misses in a track are still saved',JSON.parse(await saveOf(p)).att.length>JSON.parse(s0).att.length);
 await p.goto(U+'?ladder=telco');await ready(p);await run(p,'SELECT COUNT(*) AS customers FROM telco_customers');
 ok('a right query in a track is marked done',JSON.parse(await saveOf(p)).done.telco.join()==='0,1,2,3');
 await p.click('.dock .cont');ok('the last query carries into the next drill',(await p.inputValue('#q')).startsWith('SELECT COUNT(*) AS customers'));
 ok('old save kept',JSON.parse(await saveOf(p)).best===4&&JSON.parse(await saveOf(p)).done.joins.join()==='0');
 await run(p,'SELECT persona, COUNT(*) AS n FROM telco_customers GROUP BY persona ORDER BY n DESC');ok('tracks still check column names',(await p.textContent('.stephelp').catch(()=>'')).includes('name the columns'));

 // ── Keep going mode ──
 if(PLANT!=='link'){await p.click('.mixlink');await p.waitForURL(/ladder=mix/);}else await p.goto(U+'?ladder=mix');
 await ready(p);const s1=await saveOf(p);
 ok('opens on a question with the query box',!!(await p.$('#q'))&&await p.evaluate(()=>document.activeElement.id==='q'));
 const scr=await p.textContent('#main');
 ok('no count, no step bar, no score',!/Drill \d+ of|\d+ of \d+/.test(scr)&&!(await p.$('.steps')));
 ok('the way back names the last track',(await p.textContent('.mixlink'))==='Back to Telco churn');
 let c=await cur(p);
 ok('the move is not named before the answer',!(await p.textContent('.qside')).includes(c.move));
 const moves=[],ids=[];let n=0;
 for(;n<45;n++){c=await cur(p);moves.push(c.move);ids.push(c.id);
  if(n===2){await run(p,'SELECT note_id FROM contact_note');ok('a miss here asks what went wrong too',!!(await p.$('.saybtn')));}
  await run(p,c.sql.replace(/ AS (?!c\b|o\b|x\b)(\w+)/g,(m,w)=>/\b(ORDER BY|GROUP BY|AVG\()\s*/.test(c.sql)&&new RegExp('(BY |\\()'+w+'\\b').test(c.sql)?m:' AS z_'+w));
  const t=await p.textContent('#dock');if(!/The move: /.test(t)||!t.includes(c.move)){ok('question '+(n+1)+' '+c.id+' passes and names the move',false,t);break;}
  await p.click('.dock .cont');if(!(await p.$('#q')))break;}
 ok('45 questions in a row and still going',n===45&&!!(await p.$('.prompt')),n);
 ok('starts on one-table questions',ids.slice(0,3).every(x=>['region-list','status-list','two-tests','either-region','big-orders','signup-year','since-date','name-starts','sort-orders','newest-customers','top-orders','count-rows','count-some','each-once'].includes(x)),ids.slice(0,3));
 ok('never the same move twice in a row',moves.every((m,k)=>!k||m!==moves[k-1]));
 ok('at least 25 kinds of question in 45',new Set(ids).size>=25,new Set(ids).size);
 ok('nothing from this mode is saved in sqlDrill.v1',(await saveOf(p))===s1);
 ok('the last track stays the one to return to',await p.evaluate(()=>localStorage.getItem('apk-sql-drill-ladder')==='telco'));
 c=await cur(p);await p.click('button[data-act="next"]');ok('Skip moves on',(await cur(p)).q!==c.q);
 // two misses, then finish with the whole query shown
 c=await cur(p);await run(p,'SELECT 1');await run(p,'SELECT 1');ok('whole query and expected rows after two misses',(await p.textContent('#main')).includes('What it should return'));
 await run(p,c.sql);ok('finishing after that moves on and names the move',(await p.textContent('#dock')).includes('Done. On to the next one')&&(await p.textContent('#dock')).includes(c.move));await p.click('.dock .cont');
 // blocks backup
 await p.click('[data-act="blocks"]');const tiles=await p.evaluate(()=>window.__drill.itemFor(window.__drill.ui.i).tiles);
 for(let k=0;k<tiles.length;k++)await p.click(`.bpool .tile[data-t="${k}"]`);await p.click('#checkBtn');ok('blocks work here too',(await p.textContent('#dock')).includes('Match'));
 await p.reload();await ready(p);ok('a reload stays in the mode',await p.evaluate(()=>window.__drill.MIX));
 await p.click('.mixlink');await p.waitForURL(/ladder=telco/);await ready(p);ok('Back returns to the track where it was',(await p.textContent('.dnav .count'))==='Drill 5 of 12');
 ok('no script errors',!p.errs.filter(e=>!/sign-in/.test(e)).length,p.errs);await p.context().close();

 // ── #links, as used where query strings do not pass ──
 p=await mk({init:seed});await p.goto(U);await ready(p);await p.evaluate(()=>{window.__old=1;location.hash='mix';});await p.waitForFunction(()=>!window.__old&&window.__drill&&window.__drill.MIX,null,{timeout:9000}).catch(()=>{});
 ok('a #mix link opens the mode',await p.evaluate(()=>window.__drill.MIX));
 await p.evaluate(()=>{window.__old=1;location.hash='telco';});await p.waitForFunction(()=>!window.__old&&window.__drill&&!window.__drill.MIX,null,{timeout:9000}).catch(()=>{});ok('a #telco link leaves it',await p.evaluate(()=>window.__drill.SLUG)==='telco');await p.context().close();

 // ── phone and PC sizes, access checks ──
 for(const [w,h] of [[390,844],[320,640],[1040,800],[1366,768],[1920,1080]])for(const t of ['telco','mix']){const m=w<600;p=await mk({init:seed,ctx:{viewport:{width:w,height:h},hasTouch:m,isMobile:m}});await p.goto(U+'?ladder='+t);await ready(p);
  await run(p,'SELECT 1');if(PLANT!=='say')await p.click('.saybtn[data-v="no"]');
  ok(`${t} ${w}: no sideways scroll`,await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth));
  const small=await p.evaluate(()=>[...document.querySelectorAll('.mixlink,.saybtn,.dnav button,.trkpick>summary')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height<43.5).map(e=>e.className));ok(`${t} ${w}: taps at least 44px`,!small.length,small);
  if(w===390&&PLANT!=='say'){await p.goto(U+'?ladder='+t);await ready(p);await run(p,'SELECT 1');ok(`${t} phone: answering keeps the keyboard closed`,await (async()=>{await p.click('.saybtn[data-v="yes"]');return p.evaluate(()=>document.activeElement.id==='sayDone');})());}
  ok(`${t} ${w}: one h1`,(await p.$$('h1')).length===1);
  await p.context().close();}
 for(const [fl,mode] of [['aqua','light'],['aqua','dark'],['matrix','dark'],['black','dark'],['tangerine','light']])for(const t of ['telco','mix']){p=await mk({init:`localStorage.setItem('candy.theme.v1','{"flavor":"${fl}","mode":"${mode}"}')`,ctx:{viewport:{width:390,height:844},reducedMotion:'reduce'}});await p.goto(U+'?ladder='+t);await ready(p);await axe(p,`${t} ${fl} ${mode}`);await run(p,'SELECT 1');await axe(p,`${t} ${fl} ${mode} after a miss`);await p.context().close();}
 await b.close();
 const f=results.filter(r=>r[0]==='FAIL');console.log((process.env.ALL?results:f).map(r=>r.join('  ')).join('\n'));console.log(`${PLANT?'plant '+PLANT+': ':''}${results.length} checks, ${f.length} failed`);process.exit(f.length?1:0);
})().catch(e=>{console.log(results.filter(r=>r[0]==='FAIL').map(r=>r.join('  ')).join('\n'));console.log('stopped:',e.message.slice(0,300));process.exit(1);});
