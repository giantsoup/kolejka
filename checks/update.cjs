// A loopback fixture lets us interrupt a real service worker install mid-update.
const {chromium,webkit}=require('playwright');
const {createServer}=require('node:http');
const {readFileSync}=require('node:fs');
const assert=require('node:assert/strict');

async function check(engine){
 const files=new Map(['index.html','update.html','sw.js','manifest.webmanifest','apple-touch-icon.png','icon-32.png','icon-192.png','icon-512.png'].map(file=>[file,readFileSync('docs/'+file)]));
 const types={js:'text/javascript',html:'text/html; charset=utf-8',webmanifest:'application/manifest+json',png:'image/png'};
 let corrupt=false,downloads=0;
 const server=createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost');
  const file=url.pathname.replace(/^\/kolejka\//,'')||'index.html';
  if(!files.has(file))return res.writeHead(404).end();
  res.setHeader('Content-Type',types[file.split('.').pop()]);
  if(file==='index.html'&&url.searchParams.has('build')){
   downloads++;
   if(corrupt)return res.end('<html>Interrupted download</html>');
  }
  res.end(files.get(file));
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const base='http://127.0.0.1:'+server.address().port+'/kolejka/';
 const browser=await engine.launch({headless:true});
 try{
  const context=await browser.newContext({isMobile:true,hasTouch:true,viewport:{width:402,height:874}});
  const p=await context.newPage();
  p.setDefaultTimeout(12000);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const cover=async()=>{
   await p.waitForSelector('.cover .availability[data-state=ready]');
   assert.equal(await p.locator('#lesson-title').innerText(),'What’s the queue for?');
   assert.equal(p.url(),base);
  };
  const update=async()=>{
   await p.locator('#menu').tap();
   await p.locator('#update-guide').tap();
  };
  const failed=async()=>{
   await p.waitForSelector('#update-guide:enabled');
   assert.match(await p.locator('#update-status').innerText(),/try again/);
  };
  await p.goto(base+'update.html');
  await cover();
  assert.equal(downloads,1);
  await p.locator('.primary').tap();
  assert.equal(await p.locator('.position').innerText(),'01 / 04');
  await p.locator('.primary').tap();
  await update();
  await cover();
  assert.equal(downloads,2);
  await p.locator('#menu').tap();
  await p.getByText(/^Resume ·/).tap();
  assert.equal(await p.locator('.position').innerText(),'02 / 04');
  corrupt=true;
  await update();
  await failed();
  assert.equal(downloads,3);
  await context.setOffline(true);
  await p.reload();
  assert.equal(await p.locator('.position').innerText(),'02 / 04');
  await update();
  await failed();
  assert.equal(downloads,3);
  corrupt=false;
  await context.setOffline(false);
  await p.locator('#update-guide').tap();
  await cover();
  assert.equal(downloads,4);
  await context.setOffline(true);
  await p.goto(base);
  assert.equal(await p.locator('.position').innerText(),'02 / 04');
  // No connection available. Both editions must share the lesson and zoom.
  const language=async lang=>{
   await p.locator('#menu').tap();
   await p.locator('#paper [data-lang="'+lang+'"]').tap();
   assert.equal(await p.locator('html').getAttribute('lang'),lang);
  };
  await language('pl');
  assert.equal(await p.locator('.position').innerText(),'02 / 04');
  assert.equal(await p.locator('#lesson-title').innerText(),'Które towary się liczą?');
  await p.goto(base);
  assert.equal(await p.title(),'Kolejka · Jak grać');
  await p.locator('#menu').tap();
  await p.locator('.chapter-row').nth(1).tap();
  await p.locator('.pin9').tap();
  assert.equal(await p.locator('#lesson-title').innerText(),'Samochody');
  await language('en');
  assert.equal(await p.locator('#lesson-title').innerText(),'Trucks');
  await language('pl');
  assert.equal(await p.locator('#lesson-title').innerText(),'Samochody');
  await p.locator('.brand').tap();
  await p.waitForSelector('.availability[data-state=ready]');
  assert.equal(await p.locator('#page .availability').innerText(),'Działa offline');
  await p.locator('#page .availability').tap();
  assert.equal(await p.locator('.pdf-link').getAttribute('href'),'./Kolejka-PL.pdf');
  await p.locator('#close').tap();
  await p.locator('.language').tap();
  assert.equal(await p.locator('.primary').innerText(),'Start guide');
  await p.goto(base+'?lang=pl');
  assert.equal(await p.locator('.primary').innerText(),'Zaczynamy');
  await context.setOffline(false);
  await update();
  await p.waitForSelector('.cover .updated');
  assert.equal(await p.locator('.updated').textContent(),'Zaktualizowano');
  assert.equal(p.url(),base+'?lang=pl');
  await p.goto(base+'update.html?lang=pl');
  await p.waitForSelector('.cover .availability[data-state=ready]');
  assert.equal(await p.locator('#lesson-title').innerText(),'Za czym ta kolejka?');
  assert.equal(downloads,6);
  assert.deepEqual(errors,[]);
  console.log(engine.name(),'direct update, menu refresh, saved lesson, failed download, offline fallback, retry and bilingual switching passed');
 }finally{
  await browser.close();
  server.close();
 }
}
Promise.all([check(webkit),check(chromium)]).catch(e=>{console.error(e);process.exitCode=1});
