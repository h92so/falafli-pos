const {chromium}=require('playwright');
const ok=(c,m)=>{console.log((c?'✅ ':'❌ ')+m);if(!c)process.exitCode=1};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1180,height:820}});await ctx.route(/^(?!http:\/\/localhost)/,r=>r.abort());
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(700);await require('./sample')(p);
const no=()=>p.$eval('#cart h2',e=>e.textContent);
ok((await no()).includes('طلب رقم 1 '),'الجهاز الأول يبدي من 1: '+await no());
await p.click('#nav [data-v="setup"]');await p.waitForTimeout(300);await p.click('#sno [data-n="1001"]');await p.waitForTimeout(200);
await p.click('#nav [data-v="sell"]');await p.waitForTimeout(300);ok((await no()).includes('1001'),'بعد الاختيار يبدي من 1001: '+await no());
await p.click('[data-i="i14"]');await p.click('#pay');await p.waitForTimeout(200);await p.click('#npok');await p.waitForTimeout(300);if(!(await p.$('#pm'))){await p.click('#pay');await p.waitForTimeout(200)}
await p.click('#done');await p.waitForTimeout(300);await p.click('#dlg [data-close]');await p.waitForTimeout(200);ok((await no()).includes('1002'),'الطلب الجاي 1002: '+await no());
ok(errs.length===0,'ماكو أخطاء JS '+errs.join('|'));await b.close()})();
