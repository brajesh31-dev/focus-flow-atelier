const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'../site'),prefix='/focus-flow-atelier/';
const files=new Set(fs.readdirSync(root,{recursive:true}).filter(x=>fs.statSync(path.join(root,x)).isFile()));
const mime={'.html':'text/html','.mjs':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.txt':'text/plain','.xml':'application/xml'};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://localhost');
  let name=u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):'';
  if(u.pathname===prefix)name='index.html';
  const ok=files.has(name);if(!ok)name='404.html';
  res.writeHead(ok?200:404,{'Content-Type':mime[path.extname(name)]||'text/plain'});
  res.end(fs.readFileSync(path.join(root,name)));
});
async function text(page,id,value){assert.equal(await page.locator('#'+id).textContent(),String(value),id);}
const opening=['title','summary','details','preview','confirm','finish'],swapped=['summary','title','details','preview','confirm','finish'];
async function order(page,dom,visual,mismatches,inversions){let actual=await page.locator('.sample').evaluateAll(els=>els.map(e=>e.dataset.id));assert.deepEqual(actual,dom);let actualVisual=await page.locator('.sample').evaluateAll(els=>els.map(e=>{let r=e.getBoundingClientRect();return {id:e.dataset.id,x:r.x,y:r.y}}).sort((a,b)=>a.y-b.y||a.x-b.x).map(x=>x.id));assert.deepEqual(actualVisual,visual);await text(page,'mismatches',mismatches);await text(page,'inversions',inversions);assert.equal(await page.locator('.sample').count(),6);}
async function trace(page,sequence){await page.locator('#start').click();assert.equal(await page.evaluate(()=>document.activeElement.id),'sentinel');for(let name of sequence){await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.dataset.id),name)}await text(page,'trace-count',6);let observed=await page.locator('#trace li').allTextContents();assert.deepEqual(observed,sequence.map((n,i)=>(i+1)+'. '+n[0].toUpperCase()+n.slice(1)));await page.keyboard.press('Shift+Tab');assert.equal(await page.evaluate(()=>document.activeElement.dataset.id),sequence[4]);await text(page,'trace-count',7);await page.locator('#end').click();}
async function journey(browser,url,width,motion){
 const ctx=await browser.newContext({viewport:{width,height:900},hasTouch:width<=390,reducedMotion:motion});const page=await ctx.newPage(),errors=[],outside=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith(url))outside.push(r.url());});
 for(let name of ['', 'method.html','studio.html','privacy.html']){assert.equal((await page.goto(url+name)).status(),200);assert.equal(await page.locator('h1').count(),1);assert.equal(await page.locator('img').evaluateAll(a=>a.every(e=>e.complete&&e.naturalWidth>0)),true)}
 await page.goto(url+'lab.html');await page.locator('.sample').first().waitFor();
 await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.getAttribute('href')),'#main');await page.keyboard.press('Enter');assert.equal(await page.evaluate(()=>document.activeElement.id),'main');
 await order(page,opening,opening,0,0);await trace(page,opening);
 await page.locator('#earlier').click();await text(page,'history',0);
 if(width<=390)await page.locator('#later').tap();else await page.locator('#later').click();await order(page,opening,swapped,2,1);await text(page,'trace-count',0);await trace(page,opening);
 await page.locator('#align-dom').click();await order(page,swapped,swapped,0,0);await trace(page,swapped);
 await page.locator('#undo').click();await order(page,opening,swapped,2,1);await page.locator('#align-visual').click();await order(page,opening,opening,0,0);
 await page.locator('#lane').selectOption({value:'dom'});await page.locator('#item').selectOption({value:'finish'});await page.locator('#earlier').click();await order(page,['title','summary','details','preview','finish','confirm'],opening,2,1);
 await page.locator('.sample[data-id=preview]').click();await text(page,'activation','Preview activated locally.');
 await page.locator('#reset').click();await order(page,opening,opening,0,0);await text(page,'history',0);await text(page,'trace-count',0);assert.equal(await page.locator('#undo').isDisabled(),true);assert.equal(await page.locator('#lane').inputValue(),'visual');assert.equal(await page.locator('#item').inputValue(),'title');
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.equal((await page.goto(url+'unknown')).status(),404);assert.match(await page.locator('h1').innerText(),/missing/);assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);await ctx.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH,'Use an existing Chrome executable.');
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const url='http://127.0.0.1:'+server.address().port+prefix;
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox']});
  try{for(const width of [1280,768,390,320])for(const motion of ['no-preference','reduce']){
    await journey(browser,url,width,motion);console.log('Passed',width,motion);
  }}finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
