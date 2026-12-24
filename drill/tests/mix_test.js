// Keep going mode: every version of every mixed question.
// The reference query returns rows, its tiles pass, its decoys miss, every likely wrong query (slips) misses and gets an
// explanation, other right queries pass, and neither the question nor the clue names the clause it needs.
const {launch,page,ready}=require('./test_lib');
(async()=>{const b=await launch();const p=await page(b);await p.goto('http://localhost:8765/drill/?ladder=mix');await ready(p);
const r=await p.evaluate(()=>{const D=window.__drill,out={fails:[],kinds:0,versions:0,slips:0,whys:{},shown:[]};const bad=(w,m)=>out.fails.push(w+': '+m);
 const qs=new Set();
 const NAMES=/\b(SELECT|WHERE|GROUP BY|HAVING|ORDER BY|LIMIT|JOIN|LEFT JOIN|DISTINCT|CASE|UNION|SUM|AVG|MIN|MAX|LIKE|IN \(|CTE|subquery)\b/;
 for(const t of D.LAD.pool){out.kinds++;
  t.vary.forEach((v,k)=>{const w=t.id+'#'+k;out.versions++;const d=D.mixDrill(t,k);D.LAD.drills.push(d);const it=D.itemFor(D.LAD.drills.length-1);
   if(qs.has(d.q))bad(w,'question repeats');qs.add(d.q);
   if(!it.expected.values.length)bad(w,'no rows');
   if(it.expected.values.some(r=>r.every(x=>x===null)))bad(w,'null row');
   if(!it.tilesOk)bad(w,'tiles fail');
   if(it.tiles.length+it.decoys.length>24)bad(w,'too many tiles');
   if(!it.decoys.length)bad(w,'no decoy');
   if(NAMES.test(d.q))bad(w,'question names the move: '+d.q.match(NAMES)[0]);
   if(d.clue.match(NAMES)&&d.clue.match(NAMES)[0]!=='COUNT')bad(w,'clue names the move: '+d.clue.match(NAMES)[0]);
   const grade=s=>{const r=D.tryRun(s);return r.err?{err:r.err}:{why:D.compare(r.res,it.expected,it.ordered)};};
   it.decoys.forEach(x=>{const a=it.tiles.slice();a[x.swap]=x.tile;const g=grade(a.join(' '));if(!g.err&&!g.why)bad(w,'decoy passes '+x.tile);});
   (t.slips||[]).forEach((f,n)=>{out.slips++;const s=f(v),g=grade(s);if(!g.err&&!g.why)bad(w,'slip '+n+' passes');
     const ex=D.whatWentWrong(s,it,g.why||'',g.err||'');if(!ex||/undefined/.test(ex))bad(w,'no explanation');if(k===0)out.shown.push(w+' ['+(g.err||g.why)+'] '+ex);});
   if(!(t.slips||[]).length)bad(w,'no slips');
   if(/\bLIMIT (\d+)/.test(d.sql)){const n=+RegExp.$1,all=D.tryRun(d.sql.replace(/LIMIT \d+/,'')).res.values.map(r=>r[t.sortBy[0]]);if(all[n-1]===all[n])bad(w,'tie at the cut');}
   if(D.firstHalf(it.src).trim()===it.src.trim())bad(w,'half is whole');
  });}
 // other right ways to write it
 const alt=[['either-region',0,"SELECT customer_name, region FROM legacy_customer WHERE region='East' OR region='West'"],
  ['either-region',0,"SELECT region, customer_name FROM legacy_customer WHERE region='East' OR region='West'"],
  ['never',0,"SELECT legacy_id, customer_name FROM legacy_customer WHERE legacy_id NOT IN (SELECT legacy_id FROM legacy_order)"],
  ['never',1,"SELECT legacy_id, customer_name FROM legacy_customer c WHERE NOT EXISTS (SELECT 1 FROM contact_note n WHERE n.legacy_id=c.legacy_id)"],
  ['top-orders',0,"SELECT order_id, amount FROM (SELECT * FROM legacy_order ORDER BY amount DESC LIMIT 5)"],
  ['signup-year',2,"SELECT customer_name, signup_date FROM legacy_customer WHERE signup_date LIKE '2020%'"],
  ['signup-year',2,"SELECT customer_name, signup_date FROM legacy_customer WHERE strftime('%Y',signup_date)='2020'"],
  ['avg-order',0,"SELECT SUM(amount)/COUNT(*) FROM legacy_order"],
  ['sum-year',0,"SELECT SUM(amount) FROM legacy_order WHERE order_date < '2025-01-01'"],
  ['per-year',0,"SELECT substr(order_date,1,4), COUNT(*) FROM legacy_order GROUP BY 1"],
  ['per-group',0,"SELECT account_status, COUNT(legacy_id) n FROM legacy_customer GROUP BY 1 ORDER BY 2 DESC"],
  ['label-orders',0,"SELECT order_id, CASE WHEN amount < 500 THEN 'Small' ELSE 'Big' END FROM legacy_order"],
  ['label-orders',0,"SELECT order_id, IIF(amount >= 500,'big','small') FROM legacy_order"],
  ['how-many-buyers',0,"SELECT COUNT(*) FROM (SELECT DISTINCT legacy_id FROM legacy_order)"],
  ['share-status',0,"SELECT AVG(account_status='active')*100 FROM legacy_customer"],
  ['region-total',0,"SELECT region, SUM(amount) FROM legacy_order JOIN legacy_customer USING (legacy_id) GROUP BY region"],
  ['order-names',0,"SELECT order_id, customer_name, amount FROM legacy_order, legacy_customer WHERE legacy_order.legacy_id=legacy_customer.legacy_id AND amount>900"],
  ['top-names',0,"SELECT customer_name, SUM(amount) t FROM legacy_order JOIN legacy_customer USING(legacy_id) GROUP BY customer_name ORDER BY t DESC LIMIT 3"],
  ['top-names',1,"SELECT customer_name, SUM(amount) t FROM legacy_order JOIN legacy_customer USING(legacy_id) GROUP BY customer_name ORDER BY t DESC LIMIT 5"],
  ['top-spenders',0,"WITH t AS (SELECT legacy_id, SUM(amount) s FROM legacy_order GROUP BY 1) SELECT * FROM t ORDER BY s DESC LIMIT 3"],
  ['avg-per-customer',0,"SELECT SUM(amount)/COUNT(DISTINCT legacy_id) FROM legacy_order"],
  ['count-with-zero',0,"SELECT legacy_id, (SELECT COUNT(*) FROM legacy_order o WHERE o.legacy_id=c.legacy_id) FROM legacy_customer c"],
  ['region-orders',0,"SELECT order_id, order_date, amount FROM legacy_order WHERE legacy_id IN (SELECT legacy_id FROM legacy_customer WHERE region='North') AND order_date>='2025-01-01'"],
  ['last-order-each',0,"SELECT DISTINCT legacy_id, MAX(order_date) OVER (PARTITION BY legacy_id) FROM legacy_order"],
  ['newest-customers',0,"SELECT customer_name, signup_date FROM legacy_customer ORDER BY 2 DESC, 1 DESC"],
  ['shared-email',0,"SELECT a.email, COUNT(*) FROM legacy_customer a JOIN legacy_customer b ON a.email=b.email AND a.legacy_id<>b.legacy_id GROUP BY a.email"]];
 out.alts=alt.length;
 alt.forEach(([id,k,s])=>{const t=D.LAD.pool.find(x=>x.id===id),d=D.mixDrill(t,k);D.LAD.drills.push(d);const it=D.itemFor(D.LAD.drills.length-1),r=D.tryRun(s);const w=r.err||D.compare(r.res,it.expected,it.ordered);if(w)bad(id+'#'+k,'right query misses ('+w+'): '+s);});
 // the picker: 3,000 questions, never the same move twice running, every kind turns up, warm-up respects its level
 const seen={ids:[],asked:[]};let last='';const c={};for(let n=0;n<3000;n++){const lv=n<3?1:n<8?2:3;const {t,k}=D.pickMix(seen,lv,last);if(t.move===last)bad('picker','same move twice');if(t.level>lv)bad('picker','level');if(seen.ids.slice(-15).includes(t.id)&&n>20)bad('picker',t.id+' came back within 15');last=t.move;c[t.id+':'+k]=(c[t.id+':'+k]||0)+1;seen.ids=seen.ids.concat(t.id).slice(-60);seen.asked=seen.asked.concat(t.id+':'+k).slice(-200);}
 const vals=Object.values(c);out.spread=[vals.length,Math.min(...vals),Math.max(...vals)];if(vals.length!==out.versions)bad('picker','some versions never came up');
 return out;});
if(process.env.SHOW)console.log(r.shown.join('\n'));
console.log(r.fails.join('\n'));console.log(`kinds ${r.kinds}, versions ${r.versions}, slips ${r.slips}, other right queries ${r.alts}, picker spread ${r.spread}, failures ${r.fails.length}, page errors ${p.errs.filter(e=>!/sign-in/.test(e)).length}`);
await b.close();process.exit(r.fails.length||p.errs.filter(e=>!/sign-in/.test(e)).length?1:0);})();
