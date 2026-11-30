// Every drill in every track: tiles pass in order, decoys miss in their spot, fill passes and each blank breaks on a wrong word, typed answer passes.
const {chromium,page,ready}=require('./test_lib');
(async()=>{const b=await chromium.launch();let fails=0,total=0;const report=[];
for(const t of ['music-country','grouping','joins','telco','steam','healthcare']){
 const p=await page(b);await p.goto('http://localhost:8765/drill/?ladder='+t);await ready(p);
 const r=await p.evaluate(()=>{const D=window.__drill;const L=D.TRACKS.find(x=>x.id===D.SLUG);const out=[];
  for(let i=0;i<L.n;i++){const it=D.itemFor(i);const ok=s=>{const r=D.tryRun(s);return !r.err&&!D.compare(r.res,it.expected,it.ordered);};
   const f=[];if(!it.tilesOk)f.push('tiles-fail');const nt=it.tiles.length+it.decoys.length;if(nt>24)f.push('tiles>24:'+nt);
   it.decoys.forEach(d=>{const t=it.tiles.slice();t[d.swap]=d.tile;if(ok(t.join(' ')))f.push('decoy-passes:'+d.tile);
     // other spots
     it.tiles.forEach((_,k)=>{if(k===d.swap)return;const t2=it.tiles.slice();t2[k]=d.tile;if(ok(t2.join(' ')))f.push('decoy-harmless-at-'+k+':'+d.tile);});});
   const fp=it.fillParts;const right=fp.join('');if(!ok(right))f.push('fill-right-fails');
   for(let k=1;k<fp.length;k+=2){const w=fp.slice();w[k]='zzq';if(ok(w.join('')))f.push('blank-ignored:'+fp[k]);}
   if(!ok(it.d.sql))f.push('type-fails');
   out.push({i:i+1,tiles:it.tiles.length,decoys:it.decoys.length,blanks:it.nBlank,keys:it.keys.length,f,dec:it.decoys.map(d=>d.tile)});}
  return out;});
 r.forEach(x=>{total++;const hard=x.f.filter(s=>!s.startsWith('decoy-harmless'));if(hard.length)fails++;report.push(t+' #'+x.i+' tiles '+x.tiles+' decoys '+x.decoys+' ['+x.dec.join(' | ')+'] blanks '+x.blanks+(x.f.length?' !! '+x.f.join('; '):''));});
 if(p.errs.filter(e=>!/sign-in/.test(e)).length)console.log('page errors',t,p.errs);
 await p.context().close();}
console.log(report.join('\n'));console.log(`\nitems ${total}, with hard failures ${fails}`);await b.close();})();
