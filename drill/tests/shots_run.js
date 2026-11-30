const {chromium,page,ready}=require('./test_lib');
const set=(fl,mode)=>`localStorage.setItem('candy.theme.v1',JSON.stringify({flavor:'${fl}',mode:'${mode}'}));localStorage.setItem('candy.hint.v1','1');`;
(async()=>{const b=await chromium.launch();
const runs=[['aqua','light',390,844],['tangerine','dark',390,844],['matrix','dark',390,844],['black','dark',390,844],['grape','light',1280,900],['aqua','light',390,664]];
for(const [fl,mode,w,h] of runs){const p=await page(b,{ctx:{viewport:{width:w,height:h}},init:set(fl,mode)});
 await p.goto('http://localhost:8765/drill/?ladder=telco');await ready(p);
 const side=await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth);
 const hero=await p.$eval('.hero',e=>e.getBoundingClientRect().bottom),dock=await p.$eval('#dock',e=>e.getBoundingClientRect().top);
 console.log(fl,mode,w,h,'sideways',side,'hero<=dock',hero<=dock,Math.round(hero),Math.round(dock));
 await p.screenshot({path:`${process.env.SHOTS||'.'}/home_${fl}_${mode}_${w}x${h}.png`});
 await p.click('.hero');await p.waitForSelector('.prompt');await p.click('summary >> text=Show hint');
 await p.screenshot({path:`${process.env.SHOTS||'.'}/q_${fl}_${mode}_${w}x${h}.png`,fullPage:true});
 await p.context().close();}
await b.close();})();
