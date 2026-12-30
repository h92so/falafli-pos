// v15 يخفي الأصناف التجريبية؛ الاختبارات الأقدم تشتغل عليها، فنرجّعها ظاهرة (الجديدة تبقى)
module.exports=async p=>{await p.evaluate(()=>{const c=JSON.parse(localStorage.getItem('f2-cfg'));c.items.forEach(i=>i.hidden=false);localStorage.setItem('f2-cfg',JSON.stringify(c))});await p.reload();await p.waitForTimeout(700)};
