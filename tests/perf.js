const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1180,height:820}});await ctx.route(/^(?!http:\/\/localhost)/,r=>r.abort());
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(800);await require('./sample')(p);
// long-press on empty cart with promo
await p.evaluate(()=>{const c=JSON.parse(localStorage.getItem('f2-cfg'));c.promos=[{id:'p1',name:'عرض',pct:50,cats:['c1'],items:[],days:[],from:'00:00',to:'23:59',on:true}];c.stock=[{id:'s1',name:'زيت',unit:'لتر',base:1e9,baseAt:0,low:5},{id:'s2',name:'حمص',unit:'كغم',base:1e9,baseAt:0,low:5}];c.items.forEach(i=>i.recipe=[{s:'s1',q:0.01},{s:'s2',q:0.02}]);localStorage.setItem('f2-cfg',JSON.stringify(c))});
await p.reload();await p.waitForTimeout(600);
const bx=await p.$('[data-i="i1"]').then(e=>e.boundingBox());await p.mouse.move(bx.x+20,bx.y+20);await p.mouse.down();await p.waitForTimeout(700);await p.mouse.up();await p.waitForTimeout(200);await p.click('#lok');
const lp=await p.$eval('#cart .line .lt',e=>e.textContent);
const time=async(label)=>{const t=[];for(let i=0;i<5;i++){const s=await p.evaluate(()=>performance.now());await p.click('[data-i="i14"]');const e=await p.evaluate(()=>performance.now());t.push(e-s)}t.sort((a,b)=>a-b);return label+': median tap '+t[2].toFixed(0)+'ms'};
const out=[ 'long-press price on empty cart (promo 50% => should be 500): '+lp, await time('0 orders')];
for(const N of [5000,30000]){
await p.evaluate(async N=>{await new Promise(res=>{const r=indexedDB.open('falafli',1);r.onsuccess=()=>{const db=r.result;const tx=db.transaction('docs','readwrite');const s=tx.objectStore('docs');s.clear();const now=Date.now();
 for(let i=0;i<N;i++){const t=now-i*120000;const d=new Date(t);const o={id:'o'+i,no:i%300+1,day:d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),t,u:t,void:false,open:false,k:'done',method:'cash',type:'مباشر',lines:[{id:'i1',name:'فلافل صمون',price:1000,qty:2,mods:[]},{id:'i14',name:'شاي',price:250,qty:1,mods:[]}],sub:2250,disc:0,fee:0,total:2250,paid:2250,change:0};s.put(o,'order:'+o.id)}
 tx.oncomplete=()=>res()}})},N);
const t0=Date.now();await p.reload();await p.waitForSelector('[data-i="i14"]');await p.waitForTimeout(1500);const boot=Date.now()-t0;
out.push(await time(N+' orders')+' · reload '+boot+'ms');
const rep=await p.evaluate(async()=>{const s=performance.now();location.hash='reports';await new Promise(r=>setTimeout(r,50));return performance.now()-s});
const s2=Date.now();await p.evaluate(()=>location.hash='reports');await p.waitForTimeout(100);out.push('  reports view ~'+(Date.now()-s2)+'ms');await p.evaluate(()=>location.hash='sell');await p.waitForTimeout(300)}
console.log(out.join('\n'),'\nerrs:',errs);await b.close()})();
