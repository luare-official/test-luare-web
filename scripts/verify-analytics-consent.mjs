// No genuine analytics traffic or form submission; verify consent with mocked vendor scripts.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
const ROOT="http://127.0.0.1:4173",KEY="luare.analytics-consent.v1";
const browser=await chromium.launch({headless:true,args:["--no-sandbox"]});
mkdirSync("qa-artifacts/consent",{recursive:true});
try{
 for(const [prefix,lang] of [["","ja"],["/en","en"],["/zh","zh"]])for(const [width,height] of [[1440,900],[390,844]]){
  const ctx=await browser.newContext({viewport:{width,height}});
  let ga=0,clarity=0,posts=0;
  await ctx.route("**/*",async r=>{
   const u=new URL(r.request().url());
   if(u.origin===ROOT)return r.continue();
   if(u.hostname==="www.googletagmanager.com"&&u.pathname==="/gtag/js"){
    ga++;return r.fulfill({contentType:"application/javascript",body:'window.__mockGa=true;document.cookie="_ga=TEST;Path=/";'});
   }
   if(u.hostname==="www.clarity.ms"&&u.pathname.startsWith("/tag/")){
    clarity++;return r.fulfill({contentType:"application/javascript",body:'window.__mockClarity=true;document.cookie="_clck=TEST;Path=/";'});
   }
   if(r.request().method()==="POST")posts++;
   return r.abort();
  });
  const p=await ctx.newPage(),home=ROOT+(prefix||"/");
  await p.goto(home,{waitUntil:"networkidle"});
  const banner=p.locator("[data-analytics-consent-banner]");
  await banner.waitFor();
  assert.equal(ga,0);assert.equal(clarity,0);
  const b=await banner.boundingBox();assert(b&&b.x>=0&&b.y>=0&&b.x+b.width<=width+1&&b.y+b.height<=height+1);
  if(width===390){
   const rail=await p.locator(".luare-consult-rail").boundingBox();
   assert(rail&&b.y+b.height<=rail.y+2,"Cookie banner overlaps mobile consultation rail");
  }
  await p.screenshot({path:"qa-artifacts/consent/"+lang+"-"+width+"-initial.png"});
  await p.locator('[data-consent-choice="denied"]').click();
  await banner.waitFor({state:"detached"});
  await p.reload({waitUntil:"networkidle"});
  assert.equal(await banner.count(),0);assert.equal(ga,0);assert.equal(clarity,0);
  await p.locator("[data-cookie-settings]").first().click();
  await banner.waitFor();
  await p.locator('[data-consent-choice="granted"]').click();
  await p.waitForFunction(()=>window.__mockGa&&window.__mockClarity);
  const commands=await p.evaluate(()=>({ga:window.dataLayer.map(x=>Array.from(x)),clarity:window.clarity.q}));
  assert(commands.ga.some(x=>x[0]==="consent"&&x[1]==="update"&&x[2].analytics_storage==="granted"&&x[2].ad_storage==="denied"));
  assert(commands.clarity.some(x=>x[0]==="consentv2"&&x[1].analytics_Storage==="granted"&&x[1].ad_Storage==="denied"));
  assert.equal(ga,1);assert.equal(clarity,1);
  await p.locator("[data-cookie-settings]").first().click();
  await banner.waitFor();
  await Promise.all([p.waitForNavigation({waitUntil:"networkidle"}),p.locator('[data-consent-choice="denied"]').click()]);
  assert.equal(ga,1);assert.equal(clarity,1);
  assert.equal(await banner.count(),0);
  assert.equal(await p.evaluate(key=>JSON.parse(localStorage.getItem(key)).choice,KEY),"denied");
  assert(!(await ctx.cookies()).some(c=>c.name==="_ga"||c.name==="_clck"));
  await p.goto(ROOT+prefix+"/contact",{waitUntil:"networkidle"});
  assert.equal(await p.locator('form[action="https://formspree.io/f/mojppoor"]').count(),1);
  assert.equal(posts,0);assert.equal(ga,1);assert.equal(clarity,1);
  await ctx.close();
  console.log("PASS consent",lang,width,"initial/deny/persist/allow/revoke/form; external requests mocked");
 }
}finally{await browser.close();}
