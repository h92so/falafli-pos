// المنيو الرسمي: جهاز بدون مزامنة، جهاز متزامن وعليه تعديلات ومبيعات قديمة، وصفحة الزبائن. Supabase وهمي.
const {chromium}=require('playwright');const S=process.env.SHOTS||'/tmp';
const ok=(c,m)=>{console.log((c?'✅ ':'❌ ')+m);if(!c)process.exitCode=1};
const WANT='لفة فلافل:500|فلافل صاج:1000|بركر كلاسك:2000|بركر بالجبن:2500|وجبة بركر:2500';
(async()=>{const b=await chromium.launch();const U='http://localhost:8765/';let pushed=[],pub=null,cloud=[],menuDoc=null,fail=false;
const mk=async(vp)=>{const ctx=await b.newContext({viewport:vp||{width:1180,height:820},serviceWorkers:'block',deviceScaleFactor:2});await ctx.route(/^(?!http:\/\/localhost)/,async r=>{const u=r.request().url();const j=x=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(x)});
 if(fail||!/\/rest\/v1\/rpc\//.test(u))return r.abort();const d=JSON.parse(r.request().postData()||'{}');
 if(u.endsWith('pos_pull'))return j(cloud.filter(x=>x.rev>d.p_since));if(u.endsWith('pos_push')){pushed.push(...d.p_docs);return j({})}if(u.endsWith('pos_publish_menu')){pub=d.p_data;return j({})}if(u.endsWith('pos_menu'))return j(menuDoc);return j({})});
 const p=await ctx.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));return p};
const vis=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('f2-cfg')).items.filter(i=>!i.hidden).map(i=>i.name+':'+i.price).join('|'));
const tiles=p=>p.$$eval('#grid [data-i]',e=>e.length);
// 1) جهاز جديد بدون مزامنة
let p=await mk();await p.goto(U+'index.html');await p.waitForTimeout(700);
ok(await vis(p)===WANT,'جهاز بدون مزامنة: الأصناف الخمسة وأسعارها');ok(await tiles(p)===5,'شاشة البيع بيها 5 مربعات بس');
const cfg0=await p.evaluate(()=>JSON.parse(localStorage.getItem('f2-cfg')));ok(cfg0.items.length===26,'الأصناف القديمة مخفية مو محذوفة (21)');ok(cfg0.at===0,'ما يتقدم على إعدادات السحابة');
ok((await p.$$eval('#cats .cat',e=>e.map(x=>x.textContent.trim()).join('|')))==='الكل|فلافل|بركر','أقسام البيع: الكل، فلافل، بركر');
for(const n of ['n1','n3','n5'])await p.click(`[data-i="${n}"]`);ok((await p.textContent('#pay')).replace(/\D/g,'').includes('5000'),'لفة + كلاسك + وجبة = 5,000');
await p.screenshot({path:S+'/v15-sell.png'});ok(!p.errs.length,'ماكو أخطاء JS '+p.errs.join());
// حسين يرجّع بيبسي ويغير سعر: يبقى بعد إعادة الفتح
await p.evaluate(()=>{const c=JSON.parse(localStorage.getItem('f2-cfg'));c.items.find(i=>i.id==='i15').hidden=false;c.items.find(i=>i.id==='n1').price=750;localStorage.setItem('f2-cfg',JSON.stringify(c))});await p.reload();await p.waitForTimeout(600);
ok(/لفة فلافل:750/.test(await vis(p))&&/بيبسي/.test(await vis(p)),'تعديلات حسين بعد التحديث تبقى');
// 2) جهاز متزامن: إعدادات قديمة + نسخة أحدث بالسحابة بيها تعديل حسين + طلب قديم
const strip=c=>{c=JSON.parse(JSON.stringify(c));delete c.menuV;c.items=c.items.filter(i=>!/^n/.test(i.id));c.items.forEach(i=>i.hidden=false);c.cats=c.cats.filter(x=>!/^mc/.test(x.id));c.mods.forEach(m=>m.cats=m.cats.filter(x=>!/^mc/.test(x)));return c};
const old=strip(cfg0);old.at=1000;const cl=strip(cfg0);cl.at=2000;cl.phone='07700000000';cl.items.find(i=>i.id==='i15').price=1000;cl.items.push({id:'x9',cat:'c4',name:'سفن',price:500,icon:'drink'});
const order={id:'o1',no:1,day:'2026-12-14',t:1797221353438,u:1797221353438,total:3500,lines:[{id:'i1',name:'فلافل صمون',price:1000,qty:2,mods:[]},{id:'i2',name:'فلافل لفة صاج',price:1500,qty:1,mods:[]}],type:'مباشر',pay:'نقد',k:'done'};
cloud=[{kind:'config',id:'main',rev:1,data:cl,deleted:false},{kind:'order',id:'o1',rev:2,data:order,deleted:false}];
p=await mk();await p.addInitScript(c=>{if(!localStorage.getItem('f2-cfg')){localStorage.setItem('f2-cfg',c);localStorage.setItem('f2-dev',JSON.stringify({key:'testkey',rev:0}))}},JSON.stringify(old));
fail=true;await p.goto(U+'index.html');await p.waitForTimeout(1200);ok(await tiles(p)===21,'بدون نت: يبقى يبيع عادي وينتظر السحابة');
fail=false;await p.reload();await p.waitForTimeout(4500);const v=await vis(p);
ok(v===WANT+'|بيبسي:1000|سفن:500','متزامن: الخمسة + اللي حسين عدّله أو ضافه بس');
const pc=pushed.filter(x=>x.kind==='config').pop();ok(pc&&pc.data.menuV===1&&pc.data.phone==='07700000000','ارتفع للسحابة وبقت إعدادات حسين الأحدث');
ok(!pushed.some(x=>x.kind!=='config'&&x.kind!=='live'),'ولا طلب أو وردية انرفعت أو تغيرت');
ok(pub&&pub.mv===1&&pub.items.length===7&&pub.items[0].price===500,'منيو الزبائن انتشر بالأسعار الجديدة');ok(!p.errs.length,'ماكو أخطاء JS '+p.errs.join());
// 3) صفحة الزبائن: منشور قديم، وبعدين الجديد
const pd=n=>({v:1,at:1,name:'مطعم فلافلي',cats:cfg0.cats.filter(c=>/^c/.test(c.id)),items:[{id:'i1',name:'فلافل صمون',price:1000,cat:'c1',icon:'',img:'',mods:[]}],ordering:false,promos:[]});
menuDoc=pd();const m=await mk({width:390,height:844});await m.goto(U+'menu.html');await m.waitForTimeout(900);let t=await m.textContent('#menu');
ok(['لفة فلافل','فلافل صاج','بركر كلاسك','بركر بالجبن','وجبة بركر','500','1,000','2,000','2,500'].every(x=>t.includes(x))&&!t.includes('صمون'),'صفحة الزبائن: المنشور القديم ينعرض بالقائمة الجديدة');
await m.evaluate(()=>document.querySelector('#menu').scrollIntoView());await m.waitForTimeout(1500);await m.screenshot({path:S+'/v15-menu.png'});
menuDoc=pub;await m.reload();await m.waitForTimeout(900);t=await m.textContent('#menu');ok(t.includes('سفن')&&t.includes('لفة فلافل'),'وبعد ما الكاشير ينشر، تنعرض نسخته هو');ok(!m.errs.length,'ماكو أخطاء JS '+m.errs.join());
await b.close()})();
