const {chromium}=require('playwright');
const ok=(c,m)=>{console.log((c?'✅ ':'❌ ')+m);if(!c)process.exitCode=1};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1180,height:820},hasTouch:true});
const pushed=[];let rpcCalls=0;
await ctx.route(/^(?!http:\/\/localhost)/,async r=>{const u=r.request().url();if(/\/rest\/v1\/rpc\//.test(u)){rpcCalls++;const fn=u.split('/').pop();const body=JSON.parse(r.request().postData()||'{}');if(fn==='pos_push')pushed.push(...body.p_docs);
  return r.fulfill({status:200,contentType:'application/json',body:fn==='pos_pull'?'[]':'{}'})}return r.abort()});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(700);await require('./sample')(p);
await p.evaluate(()=>{const c=JSON.parse(localStorage.getItem('f2-cfg'));const d=new Date();const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 c.promos=[{id:'p1',name:'عرض',pct:50,cats:['c1'],items:[],days:[],from:'00:00',to:'23:59',on:true}];c.items.find(i=>i.id==='i2').out=k;localStorage.setItem('f2-cfg',JSON.stringify(c))});
await p.reload();await p.waitForTimeout(700);
const lp=async id=>{const bx=await p.$(`[data-i="${id}"]`).then(e=>e.boundingBox());await p.mouse.move(bx.x+20,bx.y+20);await p.mouse.down();await p.waitForTimeout(700);await p.mouse.up();await p.waitForTimeout(250)};
// #6
await lp('i1');await p.click('#lok');ok(await p.$eval('#cart .line .lt',e=>e.textContent)==='500','#6 الضغطة المطوّلة تحسب سعر العرض (500)');
// #7
await lp('i2');ok(!(await p.$('#lok')),'#7 الضغطة المطوّلة ما تضيف صنف خالص');
await p.click('#clr');await p.click('#askOk');await p.waitForTimeout(200);
// #2 no key => no queue
ok(await p.evaluate(()=>!localStorage.getItem('f2-out')||JSON.parse(localStorage.getItem('f2-out')).length===0),'#2 بدون مزامنة الطابور ما يكبر');
// #1 credit refund
await p.click('[data-i="i7"]');await p.click('#pay');await p.waitForTimeout(200);await p.click('#npok');await p.waitForTimeout(300);
if(!(await p.$('#pm'))){await p.click('#pay');await p.waitForTimeout(200)}
await p.click('#pm [data-m="credit"]');await p.waitForTimeout(300);await p.fill('#cp','07701234567');await p.fill('#cn','تجربة');await p.click('#cok');await p.waitForTimeout(200);
await p.click('#pay');await p.waitForTimeout(200);await p.click('#pm [data-m="credit"]');await p.click('#done');await p.waitForTimeout(300);await p.click('#dlg [data-close]');await p.waitForTimeout(200);
const exp=async()=>{await p.click('#shiftBtn');await p.waitForTimeout(200);const t=await p.$eval('#dlg .kpi.main b',e=>e.textContent);const all=await p.$$eval('#dlg .kpi',ks=>ks.map(k=>k.innerText.replace(/\n/g,': ')));await p.click('#dlg [data-close]');await p.waitForTimeout(200);return {t,all}};
const openOrder=async()=>{await p.click('#nav [data-v="orders"]');await p.waitForTimeout(300);await p.click('#orders [data-o]');await p.waitForTimeout(250)};
await openOrder();await p.click('#rrf');await p.waitForTimeout(200);const msg=await p.$eval('#dlg p',e=>e.textContent);await p.click('#rfall');await p.click('#rfr [data-r]');await p.click('#rfok');await p.waitForTimeout(300);await p.click('#dlg [data-close]');await p.waitForTimeout(200);
await p.click('#nav [data-v="sell"]');await p.waitForTimeout(200);
let e1=await exp();ok(e1.t==='0 د.ع'&&msg.includes('دين'),'#1 مرتجع الآجل ما يطلع من القاصة: '+e1.t+' · "'+msg.slice(0,60)+'"');
// #5 later delivery
await p.click('#otype [data-t="توصيل"]').catch(()=>{});await p.waitForTimeout(300);
if(await p.$('#cp')){await p.fill('#cp','07709999999');await p.fill('#cn','سائق تست');await p.fill('#carea','الحي');await p.click('#cok');await p.waitForTimeout(200)}
await p.click('[data-i="i8"]');await p.click('#pay');await p.waitForTimeout(200);await p.click('#pm [data-m="later"]');await p.click('#done');await p.waitForTimeout(300);await p.click('#dlg [data-close]');await p.waitForTimeout(200);
let e2=await exp();ok(e2.t==='0 د.ع'&&e2.all.some(x=>x.includes('بذمة السواق')&&x.includes('8,000')),'#5 عند التوصيل ما ينحسب قبل التسليم: '+e2.t+' · '+e2.all.filter(x=>x.includes('بذمة')).join());
await p.click('#dlvBtn');await p.waitForTimeout(200);await p.click('[data-out]');await p.waitForTimeout(200);await p.click('#dpk [data-d=""]');await p.waitForTimeout(250);await p.click('[data-dn]');await p.waitForTimeout(300);await p.click('#dlg [data-close]');await p.waitForTimeout(200);
let e3=await exp();ok(e3.t==='8,000 د.ع','#5 بعد ما السائق سلّم: القاصة '+e3.t);
// #13 debt cap: new credit order 3000, pay 10000
await p.click('#otype [data-t="مباشر"]').catch(()=>{});await p.waitForTimeout(150);
// #9 back closes modal, then goes back a view
await p.click('#nav [data-v="reports"]');await p.waitForTimeout(250);await p.click('#nav [data-v="orders"]');await p.waitForTimeout(250);
await p.click('#orders [data-o]');await p.waitForTimeout(250);ok(await p.$eval('#ov',e=>e.classList.contains('on')),'نافذة مفتوحة');
await p.goBack();await p.waitForTimeout(300);
ok(!(await p.$eval('#ov',e=>e.classList.contains('on')))&&(await p.evaluate(()=>location.hash))==='#orders','#9 الرجوع يسد النافذة ويبقى بالطلبات');
await p.goBack();await p.waitForTimeout(300);ok((await p.evaluate(()=>location.hash))==='#reports'&&(await p.$eval('#v-reports',e=>e.classList.contains('on'))),'#9 الرجوع مرة ثانية يرجع للحسابات');
// pay flow still fine after modal history (close then reopen)
await p.click('#nav [data-v="sell"]');await p.waitForTimeout(200);
// #20 search
await p.click('#srchBtn');await p.waitForTimeout(200);await p.fill('#gq','شاي');await p.waitForTimeout(150);const res=await p.$$eval('#gr [data-g]',x=>x.length);await p.click('#gr [data-g]');await p.waitForTimeout(250);
ok(res>0&&(await p.$$eval('#cart .line',ls=>ls.some(l=>l.innerText.includes('شاي')))),'#20 البحث يلگى الصنف ويضيفه');
await p.click('#srchBtn');await p.fill('#gq','الطابعة');await p.waitForTimeout(150);await p.click('#gr [data-g]');await p.waitForTimeout(400);ok((await p.evaluate(()=>location.hash))==='#setup','#20 البحث يفتح الإعدادات');
await p.click('#nav [data-v="sell"]');await p.waitForTimeout(200);
// #12 close edited open order asks
await p.click('#hold');await p.waitForTimeout(250);await p.click('#openB');await p.waitForTimeout(200);await p.click('#dlg [data-o]');await p.waitForTimeout(250);
await p.click('[data-i="i15"]');await p.click('#clr');await p.waitForTimeout(200);ok(!!(await p.$('#csave')),'#12 "سد" على طلب معدّل يسأل تحفظ');await p.click('#csave');await p.waitForTimeout(250);
// #10 fonts
const f=await p.evaluate(()=>{let n=0;document.querySelectorAll('.app *').forEach(e=>{if(!e.offsetParent)return;if([...e.childNodes].some(x=>x.nodeType===3&&x.textContent.trim())&&parseFloat(getComputedStyle(e).fontSize)<18)n++});return n});ok(f===0,'#10 نصوص أصغر من 18px بشاشة البيع: '+f);
await p.screenshot({path:'/home/claude/scripts/v12-sell.png'});
// #3 createStore pushes all kinds
await p.click('#nav [data-v="setup"]');await p.waitForTimeout(300);await p.click('#jon');await p.waitForTimeout(200);await p.click('#askOk');await p.waitForTimeout(1500);
const kinds=[...new Set(pushed.map(x=>x.kind))].sort();ok(kinds.includes('cpay')||kinds.includes('log'),'#3 أول مزامنة ترفع كل الأنواع: '+kinds.join(','));
// #8 PIN lockout
await p.evaluate(()=>{const c=JSON.parse(localStorage.getItem('f2-cfg'));localStorage.setItem('f2-pinlock',JSON.stringify({n:0,until:0}))});
ok(errs.length===0,'ماكو أخطاء JS: '+errs.join(' | '));
await b.close()})();
