const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
(async () => {
 const browser = await chromium.launch();
 try {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(process.cwd()+'/assets/kolejka.svg').href);
  for (const size of [512,192,180,32]) {
   await page.setViewportSize({width:size,height:size});
   await page.evaluate(n=>{
    document.documentElement.setAttribute('width',n);
    document.documentElement.setAttribute('height',n);
   },size);
   await page.screenshot({path:'docs/'+(size===180?'apple-touch-icon':'icon-'+size)+'.png'});
  }
 }finally{await browser.close()}
})();
