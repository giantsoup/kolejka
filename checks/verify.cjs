const {webkit,chromium}=require('playwright');
const assert=require('node:assert/strict');
const url=require('node:url').pathToFileURL(require('node:path').resolve('docs/index.html')).href;
async function review(engine,devices){
 const browser=await engine.launch({headless:true});
 try {
 for(const [width,height] of devices){
  const key=engine.name()+' '+width+'x'+height;
  const context=await browser.newContext({viewport:{width,height},isMobile:width<900,hasTouch:width<900,reducedMotion:'reduce'});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',e=>{if(e.url().startsWith('http'))errors.push('Unexpected external request '+e.url())});
  page.setDefaultTimeout(5000);
  await page.goto(url);
  await page.waitForFunction(()=>window.document.querySelector('h1')&&ready);
  const output=await page.evaluate(async()=>{
   await document.fonts.ready;
   const wrong=[],scrolls=[],overlap=[];
   const fits=(el)=>el.getBoundingClientRect();
   for(let i=HOME;i<pages.length;i++){
    go(i);await document.fonts.ready;
    const root=document.documentElement;
    if(root.scrollWidth>innerWidth+1||!$('lesson-title').innerText.trim())wrong.push(['layout',i,root.scrollWidth]);
    if(root.scrollHeight>innerHeight+2)scrolls.push([i,root.scrollHeight-innerHeight]);
    if(document.querySelector('.camera canvas')?.width===300)wrong.push(['canvas',i]);
    if(document.querySelector('#replay')?.offsetWidth){
     const r=fits($('replay')),t=fits($('lesson-title'));
     if(r.bottom>t.top+1&&r.left<t.right&&r.top<t.bottom&&r.right>t.left)overlap.push(['replay',i]);
    }
    if(i===first[1]){
      const pins=[...document.querySelectorAll('.pin')].map(fits);
      pins.forEach((a,idx)=>{
       pins.forEach((b,j)=>{
        if(idx<j&&Math.min(a.right,b.right)>Math.max(a.left,b.left)&&Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top))overlap.push(['pins',idx,j])
       });
      });
    }
   }
   go(HOME);
   return {wrong,scrolls,overlap,n:pages.length,chapter:first,areas:areas.length}
  });
  console.log(key,JSON.stringify(output));
  assert.deepEqual(output.wrong,[]);
  assert.deepEqual(output.overlap,[]);
  if(width===402&&height===874){
   const click=async(sel)=>page.locator(sel).tap();
   const current=()=>page.evaluate(()=>at);
   await page.emulateMedia({reducedMotion:'no-preference'});
   const checkCover=async()=>{
    assert.equal(await page.locator('.primary').innerText(),'Start guide');
    assert.equal(await page.locator('.chapter-num,.position,.back-btn').count(),0);
   };
   const checkGoal=async()=>{
    assert.equal(await page.locator('#lesson-title').innerText(),'Be first to fill your list.');
    assert.equal(await page.locator('.position').innerText(),'01 / 04');
    assert.equal(await page.locator('.primary').innerText(),'Next');
   };
   await checkCover();
   await click('.primary');await checkGoal();
   await page.reload();await checkGoal();
   await click('.back-btn');await checkCover();
   await click('#menu');
   assert.equal(await page.locator('.chapter-row[aria-current]').count(),0);
   await page.locator('.chapter-row').first().tap();await checkGoal();
   await click('.brand');await checkCover();
   await page.keyboard.press('ArrowRight');await checkGoal();
   await page.keyboard.press('ArrowLeft');await checkCover();
   for(let i=0;i<output.n;i++){
    await click('.primary');assert.equal(await current(),i);
    if(await page.locator('#replay').isVisible())await click('#replay');
    if(i===output.chapter[1]){
      for(let a=0;a<output.areas;a++){
       await click('.pin'+a);
       assert.equal(await page.evaluate(()=>area),a);
       await click('.return');
      }
    }
   }
   await click('.primary');assert.equal(await current(),output.chapter[2]);
   await click('.back-btn');assert.equal(await current(),output.chapter[2]-1);
   await click('#quick');
   for(const [key,n] of [['phases',7],['cards',10],['players',0],['lists',5],['faq',12]]){
    await click('#tabs [data-open="'+key+'"]');
    assert.equal(await page.locator('details').count(),n);
    if(n){await page.locator('summary').last().tap();assert.equal(await page.locator('details[open]').count(),1)}
   }
   await click('#close');
   await click('#menu');await page.locator('.chapter-row').nth(4).tap();
   await page.reload();assert.equal(await current(),output.chapter[4]);
   const gestures=await page.evaluate(()=>{
    const fire=(name,x,y)=>{const e=new Event(name,{bubbles:true});const f={clientX:x,clientY:y};e.touches=name==='touchstart'?[f]:[];e.changedTouches=[f];$('page').dispatchEvent(e)};
    const steps=[at];
    for(const [x,y] of [[300,101],[110,320],[190,193]]){
     fire('touchstart',x,202);fire('touchend',y,215);steps.push(at);
    }
    return steps;
   });
   assert.deepEqual(gestures,[29,30,29,29]);
   await page.emulateMedia({reducedMotion:'no-preference'});
   for(let i=0;i<10;i++){
    await page.evaluate(i=>go(first[4]+i),i);
    const count=await page.locator('#figure').evaluate(f=>f.getAnimations({subtree:true}).length);
    assert.ok(count>0,'card '+i+' animation');
   }
   await page.evaluate(()=>go(first[1]));
   await page.locator('.pin0').tap();
   await page.keyboard.press('Escape');assert.equal(await page.evaluate(()=>area),-1);
   await page.keyboard.press('ArrowLeft');assert.equal(await current(),3);
   console.log(key,'Tap-through, replay, 11 hotspots, 5 tabs, 10 card animations, reload, touch handlers and keyboard passed.');
  }
  assert.deepEqual(errors,[]);await context.close();
 }
 }finally{await browser.close()}
}
(async()=>{
 await review(webkit,[[402,715],[375,667],[430,932],[874,402],[402,874]]);
 await review(chromium,[[320,600],[768,1024],[1366,850],[402,874]]);
})().catch(err=>{console.error(err);process.exitCode=1});
