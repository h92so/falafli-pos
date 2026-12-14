const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();for(const f of ['s1-bento','s2-glass','s3-light','s4-brutal','s0-now']){const ctx=await b.newContext({viewport:{width:1180,height:820},deviceScaleFactor:2});await ctx.route(/^(?!http:\/\/localhost)/,r=>r.abort());const p=await ctx.newPage();
await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(700);
if(fs.existsSync(f+'.css'))await p.addStyleTag({content:fs.readFileSync(f+'.css','utf8')});
for(const i of ['i1','i1','i7','i14'])await p.click(`[data-i="${i}"]`);await p.waitForTimeout(400);
await p.screenshot({path:`/home/claude/styles/${f}.png`});await ctx.close()}await b.close()})();
