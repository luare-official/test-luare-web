// Local browser QA only. All external requests are blocked or mocked; no real leads or analytics.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import {mkdirSync} from "node:fs";
mkdirSync("qa-artifacts/analytics-events",{recursive:true});
const root="http://127.0.0.1:4173";
const browser=await chromium.launch({headless:true,args:["--no-sandbox"]});
try{
 for(const [lang,prefix,lp=false] of [["ja",""],["en","/en"],["zh","/zh"],["ja","",true]])for(const width of [1440,390]){
  const ctx=await browser.newContext({viewport:{width,height:width===390?844:900}});
  let mode="reject",posts=0;
  const events=[];
  await ctx.exposeFunction("recordTestEvent",(name,params)=>events.push({name,params}));
  // Reinstall the mocked gtag on each document; internal navigation can create a new document.
  await ctx.route("**/*",async route=>{
   const url=new URL(route.request().url());
   if(url.origin===root)return route.continue();
   if(url.hostname==="formspree.io"&&url.pathname==="/f/mojppoor"){
    const headers={"access-control-allow-origin":root,"access-control-allow-methods":"POST, OPTIONS","access-control-allow-headers":"content-type, accept"};
    if(route.request().method()==="OPTIONS")return route.fulfill({status:204,headers});
    if(route.request().method()!=="POST")return route.abort();
    posts++;
    if(mode==="network")return route.abort("failed");
    return route.fulfill({status:mode==="success"?200:422,contentType:"application/json",headers,body:JSON.stringify(mode==="success"?{ok:true}:{errors:[{message:"Synthetic error"}]})});
   }
   return route.abort();
  });
  const page=await ctx.newPage();
  // gtag is document-scoped; reinstall the mock after full navigation and before each click assertion.
  const installMock=()=>page.evaluate(()=>{window.gtag=(kind,name,params)=>{if(kind==="event")window.recordTestEvent(name,params)}});
  const contact=lp?"/services/internal-control":prefix+"/contact";
  await page.goto(root+contact,{waitUntil:"networkidle"});
  const consentBanner=page.locator("[data-analytics-consent-banner]");
  if(await consentBanner.count()){
   await consentBanner.locator('[data-consent-choice="granted"]').click();
   await page.waitForFunction(()=>document.getElementById("luare-ga-consented")!==null);
  }
  await installMock();
  const statusAttr=lp?"data-analytics-lp-status":"data-contact-status";
  if(lp)await page.locator("["+statusAttr+"]").waitFor({state:"attached"});
  const form=page.locator('form[action="https://formspree.io/f/mojppoor"]');
  assert(await form.evaluate(el=>Boolean(el.closest('[data-clarity-mask="true"]'))),"Inquiry fields must be explicitly masked even after SPA navigation");
  const capture=async state=>{
   const file="qa-artifacts/analytics-events/"+(lp?"jsox":lang)+"-"+width+"-"+state;
   if(width===390&&state!=="initial"){
    const result=page.locator("["+statusAttr+"]");
    await result.scrollIntoViewIfNeeded();
    await page.waitForFunction(attr=>{
     const el=document.querySelector("["+attr+"]");if(!el)return false;
     const r=el.getBoundingClientRect();
     const rail=document.querySelector(".luare-consult-rail");
     const h=rail?.getBoundingClientRect();
     const s=rail?getComputedStyle(rail):null;
     return r.top>=90&&r.bottom<=innerHeight-12&&(!h||s?.visibility==="hidden"||s?.display==="none"||r.bottom<=h.top||r.top>=h.bottom);
    },statusAttr);
    await page.screenshot({path:file+"-viewport.png",animations:"disabled"});
   }
   // A full-page capture taken while scrolled places fixed chrome mid-document; reset for review.
   await page.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));
   await page.screenshot({path:file+".png",fullPage:true,animations:"disabled"});
  };
  await capture("initial");
  await form.locator('button[type="submit"]').click();
  assert.equal(posts,0,"invalid form should not send");
  const fill=async()=>{
   await form.locator('[name="company"]').fill("Synthetic QA");
   if(!lp)await form.locator('[name="name"]').fill("Synthetic Person");
   await form.locator('[name="email"]').fill("test@example.invalid");
   if(lp){await form.locator('[name="topic"]').selectOption({index:1});await form.locator('[name="consent"]').check();}
   else {await form.locator('[name="service"]').selectOption({index:1});await form.locator('[name="message"]').fill("Synthetic QA, not real inquiry");}
  };
  await fill();
  await form.locator('button[type="submit"]').click();
  await page.locator('['+statusAttr+'="retry"]').waitFor();
  assert.equal(events.filter(e=>e.name==="generate_lead").length,0);
  assert.equal(await form.locator('[name="email"]').inputValue(),"test@example.invalid");
  await capture("rejected");
  mode="network";
  await form.locator('button[type="submit"]').click();
  await page.locator('['+statusAttr+'="error"]').waitFor();
  assert.equal(events.filter(e=>e.name==="generate_lead").length,0);
  mode="success";
  await form.locator('button[type="submit"]').click();
  await page.locator('['+statusAttr+'="success"]').waitFor();
  await page.waitForFunction(()=>document.querySelector('form input[name="email"]').value==="");
  await capture("success");
  const leads=events.filter(e=>e.name==="generate_lead");
  assert.equal(leads.length,1);
  assert.equal(leads[0].params.language,lang);
  assert.equal(leads[0].params.form_id,lp?"jsox_lp":"contact_"+lang);
  assert.equal(posts,3);
  assert(!JSON.stringify(leads).includes("example.invalid"));
  if(!lp){
   await page.goto(root+(prefix||"/"),{waitUntil:"networkidle"});
   await installMock();
  }
  if(lp){await page.locator('.jsox-cv-a .cta-mini a[href="#consult-form"]').first().click();await page.waitForURL(u=>u.hash==="#consult-form");}
  else {if(width===1440){await page.evaluate(()=>window.scrollTo(0,Math.max(800,innerHeight)));await page.locator(".luare-consult-rail.is-visible").waitFor();}await page.locator(".luare-consult-rail").click();await page.waitForURL(u=>u.pathname.replace(/\/$/,"")===contact);}
  await installMock();
  const clicks=events.filter(e=>e.name==="consultation_click");
  assert.equal(clicks.length,1);
  assert.equal(clicks[0].params.link_url,lp?contact+"#consult-form":contact);
  assert.equal(events.filter(e=>e.name==="generate_lead").length,1);
  // Test a synthetic mail link without contacting a real mail client or recipient.
  await page.evaluate(()=>{const a=document.createElement("a");a.href="mailto:test@example.invalid?subject=Synthetic";a.textContent="Synthetic mail QA";a.id="synthetic-mail-qa";a.style.cssText="position:fixed;top:10px;left:10px;z-index:9999;background:white;color:black";a.addEventListener("click",e=>e.preventDefault());document.body.append(a);});
  await page.locator("#synthetic-mail-qa").click();
  const mail=events.filter(e=>e.name==="mail_click");assert.equal(mail.length,1);assert.equal(mail[0].params.link_url,"mailto:");assert(!JSON.stringify(mail).includes("example.invalid"));
  await ctx.close();
  console.log("PASS",lp?"jsox_lp":lang,width,"invalid/rejected/network/success/CTA; real submissions=0; external analytics=0");
 }
}finally{await browser.close();}
