#!/usr/bin/env node
// Read-only Playwright smoke test of deployed pages; NEVER submit forms.
import {chromium} from "playwright";
import {mkdirSync,writeFileSync} from "node:fs";
import {join} from "node:path";
const BASE="https://luare-consulting.com";
const out="qa-artifacts/final-site";
mkdirSync(out,{recursive:true});
const views=[{name:"pc",width:1440,height:900,mobile:false},{name:"sp",width:390,height:844,mobile:true}];
const paths=["/","/members","/services","/services/internal-control","/services/audit-assurance",
"/bpo","/contact","/about","/cases","/insights","/privacy",
"/en","/en/members","/en/about","/en/contact","/en/services","/en/cases","/en/pricing","/en/insights","/zh","/zh/members","/zh/about","/zh/contact"];
const failures=[],warnings=[],results=[];
const browser=await chromium.launch({headless:true,args:["--no-sandbox"]});
for(const v of views){
 const context=await browser.newContext({viewport:{width:v.width,height:v.height},isMobile:v.mobile,hasTouch:v.mobile,reducedMotion:"reduce",deviceScaleFactor:1});
 // Defense-in-depth: never allow real contact submissions from this automated QA.
 await context.route(/^https:\/\/formspree\.io\//,route=>route.abort("blockedbyclient"));
 const page=await context.newPage();page.setDefaultTimeout(14000);
 for(const path of paths){
  try{
   const response=await page.goto(BASE+path,{waitUntil:"domcontentloaded",timeout:25000});
   await page.waitForTimeout(650);
   const data=await page.evaluate(()=>{
    const html=document.documentElement;
    const footers=document.querySelectorAll("footer");
    const images=[...document.querySelectorAll("img")].filter(el=>!el.complete||el.naturalWidth===0).map(el=>el.getAttribute("src"));
    const forms=[...document.querySelectorAll("form")].map(form=>({method:form.method.toUpperCase(),action:form.action}));
    return {lang:html.lang,overflow:Math.max(0,html.scrollWidth-html.clientWidth),footers:footers.length,
      images,hasNav:!!document.querySelector("header nav,nav.luare-unicell-hero-mobile-menu,header a[href]"),
      hasPrivacy:!!document.querySelector('a[href="/privacy"]'),
      title:document.title,forms,font:getComputedStyle(document.body).fontFamily,
      hero:document.querySelector(".luare-unicell-talk-photo img")?.getAttribute("src")||null,
      heroOuterBg:getComputedStyle(document.querySelector(".luare-unicell-hero")||document.body).backgroundColor,
      heroStageBg:getComputedStyle(document.querySelector(".luare-unicell-stage")||document.body).backgroundColor};
   });
   const label=path==="/"?"home":path.slice(1).replaceAll("/","-");
   const status=response?.status()??0;
   const result={route:path,viewport:v.name,status,...data};results.push(result);
   if(status!==200)failures.push(v.name+" "+path+" HTTP "+status);
   if(data.overflow>10)failures.push(v.name+" "+path+" horizontal overflow "+data.overflow+"px");
   if(data.footers!==1)failures.push(v.name+" "+path+" footer count "+data.footers);
   if(!data.hasNav)failures.push(v.name+" "+path+" navigation missing");
   if(!data.hasPrivacy)failures.push(v.name+" "+path+" privacy link absent");
   if(data.images.length)warnings.push(v.name+" "+path+" unloaded image(s): "+data.images.slice(0,4));
   if(path==="/"&&data.hero!=="/images/luare-hero-consulting-male-20261025.webp")
     failures.push(v.name+" homepage original image reference returned");
   if(path==="/" && (data.heroOuterBg!=="rgb(255, 255, 255)" || data.heroStageBg!=="rgb(250, 250, 250)"))
     failures.push(v.name+" homepage hero reverted to tinted background: "+data.heroOuterBg+" / "+data.heroStageBg);
   if(path.startsWith("/en")&&!data.lang.startsWith("en"))failures.push(v.name+" "+path+" document lang="+data.lang);
   if(path.startsWith("/zh")&&!data.lang.startsWith("zh"))failures.push(v.name+" "+path+" document lang="+data.lang);
   if(path.includes("contact")&&data.forms.some(x=>x.action!=="https://formspree.io/f/mojppoor"))
     failures.push(v.name+" "+path+" form destination changed");
   if(v.mobile&&["/","/services/internal-control","/en/contact","/zh/contact"].includes(path)){
      const button=page.locator('button[aria-controls="luare-mobile-menu"],button[aria-label="Toggle navigation menu"],button[aria-label="メニューを開く"]').first();
      if(await button.count()){
        await button.click();
        const expanded=await button.getAttribute("aria-expanded");
        const menu=page.locator('#luare-mobile-menu,nav[aria-label="モバイルメニュー"]');
        if(expanded!==null&&expanded!=="true")failures.push("mobile menu not expanded "+path);
        if(await menu.count()&&!(await menu.first().isVisible()))failures.push("mobile menu hidden "+path);
        await button.click();
      }else failures.push("mobile hamburger not found "+path);
   }
   // Verify the four approved experts open directly from the homepage or expert page.
   if(["/","/members","/en","/en/members","/zh","/zh/members"].includes(path)) {
     const expected=path.startsWith("/en")?"Collaborating with Luare Consulting":path.startsWith("/zh")?"Luare Consulting开展协作":"Luare Consultingと協業";
     for(const id of ["nemoto","shoji","matayoshi","oh",...(path.endsWith("/members")?["xu"]:[])]) {
       const trigger=page.locator('button[data-expert="'+id+'"]');
       const dialog=page.locator('#expert-dialog-'+id);
       if(await trigger.count()!==1||await dialog.count()!==1) {
         failures.push(v.name+" "+path+" expert trigger/dialog missing: "+id);continue;
       }
       await trigger.click();
       if(!await dialog.evaluate(el=>el.open))failures.push(v.name+" "+path+" expert dialog not opened: "+id);
       if(!(await dialog.innerText()).includes(expected))failures.push(v.name+" "+path+" expert collaboration wording mismatch: "+id);
       await page.keyboard.press("Escape");
       if(await dialog.evaluate(el=>el.open))failures.push(v.name+" "+path+" expert dialog failed to close: "+id);
     }
   }
   // Homepage: the representative uses the same localized modal as the other experts.
   if(["/","/en","/zh"].includes(path)) {
     const cards=page.locator('[data-expert]');
     if(await cards.count()!==5)failures.push(v.name+" "+path+" homepage expert card count must be five");
     if(await page.locator('button[data-expert="xu"],#expert-dialog-xu').count()!==0)failures.push(v.name+" "+path+" Xu must not be present on homepage");
     if(await cards.count()>0 && await cards.first().getAttribute('data-expert')!=="lu")failures.push(v.name+" "+path+" representative not first");
     const trigger=page.locator('button[data-expert="lu"]');
     const dialog=page.locator('#expert-dialog-lu');
     const locale=path==="/en"?"en":path==="/zh"?"zh":"ja";
     const expected={
       ja:{heading:"主な専門領域",close:"閉じる",name:"陸 沿青",tags:["J-SOX・内部統制","海外子会社管理","IFRS・国際会計","経理財務管理"]},
       en:{heading:"Key areas of expertise",close:"Close",name:"Yanqing Lu",tags:["J-SOX & internal controls","Overseas subsidiary management","IFRS & international accounting","Accounting & financial management"]},
       zh:{heading:"主要专业领域",close:"关闭",name:"陆 沿青",tags:["J-SOX与内部控制","海外子公司管理","IFRS与国际会计","财务会计管理"]}
     }[locale];
     const fail=message=>failures.push(v.name+" "+path+" "+message);
     if(await trigger.count()!==1||await dialog.count()!==1)fail("representative trigger/dialog missing");
     else {
       if(await trigger.getAttribute("aria-haspopup")!=="dialog"||await trigger.getAttribute("aria-controls")!=="expert-dialog-lu")
         fail("representative dialog accessibility attributes incorrect");
       const photo=trigger.locator('span.relative').first();
       if(await photo.count()===1 && (await photo.evaluate(el=>getComputedStyle(el).backgroundImage))!=="none")
         fail("generated greenery background still present");
       if(await trigger.locator('span').filter({hasText:/^(代表取締役|Representative|代表董事)$/}).count()!==0)
         fail("representative corner badge still present");
       const originalURL=page.url();
       await trigger.click();
       await dialog.waitFor({state:"visible",timeout:12000});
       if(!(await dialog.evaluate(el=>el.open)))fail("representative dialog not opened");
       if(page.url()!==originalURL)fail("representative dialog unexpectedly navigated");
       if(!(await dialog.getByRole("heading",{name:expected.name,exact:true}).isVisible()))fail("representative name missing");
       const heading=dialog.getByRole("heading",{name:expected.heading,exact:true});
       const tags=await heading.locator("xpath=following-sibling::*[1]").locator("span").allTextContents();
       if(JSON.stringify(tags.map(t=>t.trim()))!==JSON.stringify(expected.tags))
         fail("representative specialties mismatch: "+JSON.stringify(tags));
       const fit=await dialog.evaluate(el=>{
         const r=el.getBoundingClientRect();
         return r.left>=-1&&r.top>=-1&&r.right<=window.innerWidth+1&&r.bottom<=window.innerHeight+1&&el.scrollWidth<=el.clientWidth+2;
       });
       if(!fit)fail("representative dialog exceeds viewport or has horizontal overflow");
       await page.screenshot({path:join(out,label+"-representative-"+v.name+".png"),animations:"disabled"});
       await dialog.getByRole("button",{name:expected.close,exact:true}).click();
       await dialog.waitFor({state:"hidden",timeout:12000});
       if(await dialog.evaluate(el=>el.open))fail("representative dialog failed to close with close button");
       await trigger.click();
       await dialog.waitFor({state:"visible",timeout:12000});
       await page.keyboard.press("Escape");
       await dialog.waitFor({state:"hidden",timeout:12000});
       if(await dialog.evaluate(el=>el.open))fail("representative dialog failed to close with Escape");
       if(page.url()!==originalURL)fail("representative dialog changed page URL");
     }
     if(v.name==="pc" && await cards.count()===5) {
       const count=await cards.first().evaluate(el=>getComputedStyle(el.parentElement?.parentElement||el).gridTemplateColumns.split(" ").length);
       if(count!==5)failures.push(v.name+" "+path+" expected five desktop columns, got "+count);
     }
   }
   if(["/members","/en/members","/zh/members"].includes(path)) {
     const ids=await page.locator('button[data-expert]').evaluateAll(els=>els.map(el=>el.getAttribute("data-expert")));
     if(JSON.stringify(ids)!==JSON.stringify(["nemoto","shoji","matayoshi","oh","xu"]))
       failures.push(v.name+" "+path+" independent expert directory must show the five approved members");
   }
   await page.screenshot({path:join(out,label+"-"+v.name+".png"),fullPage:true,animations:"disabled"});
  }catch(e){failures.push(v.name+" "+path+" exception "+String(e).slice(0,160));}
 }
 await context.close();
}
await browser.close();
writeFileSync(join(out,"audit.json"),JSON.stringify({results,failures,warnings},null,2));
console.log("Browser QA: "+results.length+" route/viewport combinations, "+failures.length+" failures, "+warnings.length+" warnings; form submissions 0.");
for(const m of failures)console.error("FAIL "+m);
for(const m of warnings)console.warn("WARN "+m);
if(failures.length)process.exitCode=1;
