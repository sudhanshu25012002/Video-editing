const { chromium } = require('playwright');
const S = {photopea:'https://www.photopea.com/',coolors:'https://coolors.co/',adobe:'https://podcast.adobe.com/',tinypng:'https://tinypng.com/',trends:'https://trends.google.com/trends/',canva:'https://www.canva.com/',meta:'https://business.facebook.com/',pexels:'https://www.pexels.com/',unsplash:'https://unsplash.com/',capcut:'https://www.capcut.com/'};
(async()=>{const b=await chromium.launch();
await Promise.all(Object.entries(S).map(async([k,u])=>{const c=await b.newContext({viewport:{width:1440,height:900},deviceScaleFactor:1,userAgent:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',locale:'en-US'});const p=await c.newPage();
try{await p.goto(u,{waitUntil:'domcontentloaded',timeout:45000});await p.waitForTimeout(7000);await p.screenshot({path:`shots/${k}.png`});console.log('ok',k,p.url())}catch(e){console.log('fail',k,e.message.slice(0,100))}}));
await b.close()})();
