// Screens for a look check. SHOTS=<folder> node shots_run.js
const {launch,page,ready}=require('./test_lib');
const set=(fl,mode)=>`localStorage.setItem('candy.theme.v1',JSON.stringify({flavor:'${fl}',mode:'${mode}'}));`;
const D=process.env.SHOTS||'.';
(async()=>{const b=await launch();let bad=0;
const runs=[['aqua','light',390,844],['tangerine','dark',390,844],['matrix','dark',390,844],['black','dark',390,844],['aqua','light',390,664],['grape','light',1040,800],['aqua','light',1366,768],['aqua','dark',1920,1080]];
for(const [fl,mode,w,h] of runs)for(const t of ['telco','mix']){
 const p=await page(b,{ctx:{viewport:{width:w,height:h},hasTouch:w<600,isMobile:w<600},init:set(fl,mode)});
 await p.goto('http://localhost:8765/drill/?ladder='+t);await ready(p);
 const side=()=>p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth);
 const f=n=>`${D}/${t}_${fl}_${mode}_${w}x${h}_${n}.png`;
 const m=async s=>{const e=await p.$(s);return e?Math.round((await e.boundingBox()).y):null;};
 const s1=await side();console.log(t,fl,mode,w,h,'query box top',await m('#q'),'dock top',await m('#dock'),'sideways',s1);
 await p.screenshot({path:f('1open')});
 await p.fill('#q',"SELECT channel FROM contact_note");await p.click('#checkBtn');await p.waitForSelector('.sayit');
 const s2=await side();await p.screenshot({path:f('2miss')});
 await p.click('.saybtn[data-v="no"]');await p.screenshot({path:f('3notyet'),fullPage:true});
 const s3=await side();if(s1||s2||s3){bad++;console.log('SIDEWAYS',t,fl,w,s1,s2,s3);}
 await p.context().close();}
await b.close();process.exit(bad?1:0);})();
