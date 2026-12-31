const {webkit,chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 for(const engine of [webkit,chromium]){
 const b=await engine.launch({headless:true});
 try {
 const p=await b.newPage({viewport:{width:402,height:874},hasTouch:true,isMobile:true});
 await p.goto(require('node:url').pathToFileURL(process.cwd()+'/docs/index.html').href);
 await p.evaluate(()=>document.fonts.ready);
 for(const lang of ['en','pl']){
 await p.evaluate(lang=>switchLanguage(lang),lang);
 for(const reduce of [false,true]){
  await p.emulateMedia({reducedMotion:reduce?'reduce':'no-preference'});
  const check=await p.evaluate(async()=>{
   let count=0,invalid=[],over=[],badText=[];
   function test(k){
    if($('replay')?.offsetWidth){
      count++;
      const moving=()=>$('figure').getAnimations({subtree:true});
      if(!moving().length)invalid.push(k);
      $('replay').click();
      if(!moving().length)invalid.push(k+'-replay');
    }
    if(document.documentElement.scrollWidth>402||document.documentElement.scrollHeight>innerHeight+1)over.push(k);
    if($('figure')?.querySelector('text:not([text-anchor="start"],[text-anchor="middle"],[text-anchor="end"])'))badText.push(k);
   }
   for(let i=0;i<pages.length;i++){go(i);await document.fonts.ready;test(i)}
   for(let i=0;i<areas.length;i++){go(first[1],i);test('area'+i)}
   go(HOME);test("cover");
   const stamp=document.querySelector('.rubber').getAnimations()[0];
   if(stamp){
    stamp.pause();
    for(let t=0;t<450;t+=10){
     stamp.currentTime=t;
     if(document.documentElement.scrollWidth>402)over.push('stamp '+t);
    }
   }
   return {count,invalid,over,badText}
  });
  console.log(engine.name(),lang,reduce?'reduced motion':'standard motion',JSON.stringify(check));
  assert.deepEqual(check.invalid,[]);assert.deepEqual(check.badText,[]);assert.deepEqual(check.over,[]);
  if(reduce)assert.equal(check.count,0);
 }
 }
 }finally{await b.close()}
 }
})()
