const {chromium}=require('playwright');
const ok=(c,m)=>{console.log((c?'✅ ':'❌ ')+m);if(!c)process.exitCode=1};
(async()=>{const b=await chromium.launch();
const mk=async(opts={})=>{const ctx=await b.newContext({viewport:{width:1180,height:820},hasTouch:true,...opts});await ctx.route(/^(?!http:\/\/localhost)/,r=>{const u=r.request().url();if(/\/rest\/v1\/rpc\//.test(u))return r.fulfill({status:200,contentType:'application/json',body:u.endsWith('pos_pull')?'[]':'{}'});return r.abort()});const p=await ctx.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(700);await require('./sample')(p);return p};
let p=await mk();
// split refund: total 3000, cash 1000 + card 2000; refund all → drawer only -1000
await p.click('[data-i="i7"]');await p.click('#pay');await p.waitForTimeout(200);await p.click('#npok');await p.waitForTimeout(300);if(!(await p.$('#pm'))){await p.click('#pay');await p.waitForTimeout(200)}
await p.click('#pm [data-m="split"]');for(const k of ['1','000'])await p.click(`#dlg [data-k="${k}"]`);await p.click('#done');await p.waitForTimeout(300);await p.click('#dlg [data-close]');await p.waitForTimeout(200);
await p.click('#nav [data-v="orders"]');await p.waitForTimeout(300);await p.click('#orders [data-o]');await p.waitForTimeout(250);await p.click('#rrf');await p.waitForTimeout(200);await p.click('#rfall');await p.click('#rfr [data-r]');await p.click('#rfok');await p.waitForTimeout(300);await p.click('#dlg [data-close]');await p.waitForTimeout(200);
await p.click('#nav [data-v="sell"]');await p.click('#shiftBtn');await p.waitForTimeout(200);const ex=await p.$eval('#dlg .kpi.main b',e=>e.textContent);await p.click('#dlg [data-close]');
ok(ex==='0 د.ع','مرتجع المقسّم يطلع بس الجزء النقدي (المفروض 0): '+ex);
// #13 debt cap
await p.click('[data-i="i9"]');await p.click('#pay');await p.waitForTimeout(200);await p.click('#pm [data-m="credit"]');await p.waitForTimeout(300);await p.fill('#cp','07705555555');await p.click('#cok');await p.waitForTimeout(200);await p.click('#pay');await p.waitForTimeout(200);await p.click('#pm [data-m="credit"]');await p.click('#done');await p.waitForTimeout(300);await p.click('#dlg [data-close]');
await p.click('#nav [data-v="costs"]');await p.waitForTimeout(300);await p.click('#ct [data-t="cust"]').catch(()=>{});await p.waitForTimeout(300);
await p.click('[data-cpay]');await p.waitForTimeout(200);await p.click('#npc');for(const k of ['9','000'])await p.click(`#dlg [data-k="${k}"]`);await p.click('#npok');await p.waitForTimeout(400);
const debt=await p.$$eval('#cul .tag',t=>t.map(x=>x.textContent).join(' '));ok(debt.includes('ماكو دين')&&!debt.includes('-'),'#13 تسديد 9,000 على دين 2,000 ما يخلي الدين سالب: '+debt);
// #14 refund with no shift asks to open shift
await p.click('#shiftBtn');await p.waitForTimeout(200);
ok(p.errs.length===0,'ماكو أخطاء JS: '+p.errs.join('|'));
// #8 PIN lockout + #17 lock default
await p.evaluate(async()=>{const c=JSON.parse(localStorage.getItem('f2-cfg'));const h=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(c.salt+':1234'))),x=>x.toString(16).padStart(2,'0')).join('');c.users=[{id:'u1',name:'مدير',role:'admin',pin:h}];localStorage.setItem('f2-cfg',JSON.stringify(c))});
await p.reload();await p.waitForTimeout(700);
const typePin=async pin=>{for(const d of pin)await p.click(`#lock [data-k="${d}"]`);await p.waitForTimeout(250)};
for(let i=0;i<5;i++)await typePin('9999');
const m1=await p.$eval('#lm',e=>e.textContent);await typePin('1234');const still=await p.$eval('#lock',e=>e.classList.contains('on'));
ok(still&&m1.includes('انتظر'),'#8 بعد 5 محاولات غلط ينقفل حتى الرمز الصح: "'+m1+'"');
ok(await p.evaluate(()=>JSON.parse(localStorage.getItem('f2-cfg')).lockMin===10),'#17 القفل التلقائي صار 10 دقايق');
// #4 join clears all kinds: seed cpay in IDB then join
let q=await mk();
await q.evaluate(async()=>{await new Promise(res=>{const r=indexedDB.open('falafli',1);r.onsuccess=()=>{const tx=r.result.transaction('docs','readwrite');tx.objectStore('docs').put({id:'x1',at:1,phone:'0770',amount:5000},'cpay:x1');tx.objectStore('docs').put({id:'l1',at:1,act:'t'},'log:l1');tx.oncomplete=res}})});
await q.evaluate(()=>history.replaceState(null,'','#join-testkey123'));await q.reload();await q.waitForTimeout(700);await q.click('#askOk');await q.waitForTimeout(1200);
const left=await q.evaluate(()=>new Promise(res=>{const r=indexedDB.open('falafli',1);r.onsuccess=()=>{const g=r.result.transaction('docs').objectStore('docs').getAllKeys();g.onsuccess=()=>res(g.result)}}));
ok(!left.includes('cpay:x1')&&!left.includes('log:l1'),'#4 الربط بمطعم يمسح كل البيانات القديمة: باقي '+JSON.stringify(left));
await b.close()})();
