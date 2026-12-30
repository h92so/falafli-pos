const {chromium}=require('playwright');
const ok=(c,m)=>{console.log((c?'✅ ':'❌ ')+m);if(!c)process.exitCode=1};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1180,height:820},deviceScaleFactor:2});await ctx.route(/^(?!http:\/\/localhost)/,r=>r.abort());
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(700);await require('./sample')(p);
for(const i of ['i1','i1','i7','i14'])await p.click(`[data-i="${i}"]`);
for(const st of ['bento','glass','light','brutal','']){
 await p.click('#nav [data-v="setup"]');await p.waitForTimeout(300);await p.click(`#lst [data-s="${st}"]`);await p.waitForTimeout(250);
 const ds=await p.evaluate(()=>document.documentElement.dataset.style||'');ok(ds===st,'النمط "'+(st||'الحالي')+'" تفعّل');
 await p.screenshot({path:`/home/claude/styles/v14-setup-${st||'now'}.png`});
 await p.click('#nav [data-v="sell"]');await p.waitForTimeout(300);
 const small=await p.evaluate(()=>{let n=0;document.querySelectorAll('.app *').forEach(e=>{if(!e.offsetParent)return;if([...e.childNodes].some(x=>x.nodeType===3&&x.textContent.trim())&&parseFloat(getComputedStyle(e).fontSize)<18)n++});return n});
 ok(small===0,'  خط 18 أو أكبر: '+small+' أصغر');
 await p.screenshot({path:`/home/claude/styles/v14-sell-${st||'now'}.png`});
 await p.click('#pay');await p.waitForTimeout(300);await p.screenshot({path:`/home/claude/styles/v14-pay-${st||'now'}.png`});await p.click('#dlg [data-close]');await p.waitForTimeout(200);
 await p.click('#nav [data-v="reports"]');await p.waitForTimeout(300);await p.screenshot({path:`/home/claude/styles/v14-reports-${st||'now'}.png`});
}
await p.click('#nav [data-v="setup"]');await p.click('#lst [data-s="glass"]');await p.reload();await p.waitForTimeout(700);
ok(await p.evaluate(()=>document.documentElement.dataset.style)==='glass','النمط يبقى بعد إعادة الفتح');
ok(errs.length===0,'ماكو أخطاء JS '+errs.join('|'));await b.close()})();
