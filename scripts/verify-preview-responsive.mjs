// Visual QA for a draft PR only. Runs against local static export; never posts a form or deploys.
// npm install --no-save --package-lock=false playwright@1.58.2
import { chromium } from "playwright";
import {mkdirSync,writeFileSync} from "node:fs";
const root="http://127.0.0.1:4173";
const pages=[
 {path:"/",tag:"home-jp"},
 {path:"/services",tag:"services-jp"},
 {path:"/services/internal-control",tag:"advertising-lp-original"},
 {path:"/services/internal-control/overview",tag:"internal-control-jp"},
 {path:"/services/audit-assurance",tag:"audit-approved-jp"},

 {path:"/cases",tag:"cases-jp"},
 {path:"/cases/case-jsox",tag:"case-jsox-jp"},
 {path:"/pricing",tag:"pricing-jp"},
 {path:"/about",tag:"profile-jp"},
 {path:"/zh",tag:"home-zh"},
 {path:"/zh/services",tag:"services-zh"},
 {path:"/zh/cases",tag:"cases-zh"},
 {path:"/zh/pricing",tag:"pricing-zh"},
 {path:"/zh/about",tag:"profile-zh"},
 {path:"/en",tag:"home-en"},
 {path:"/en/services",tag:"services-en"},
 {path:"/en/cases",tag:"cases-en"},
 {path:"/en/pricing",tag:"pricing-en"},
 {path:"/en/insights",tag:"insights-en"},
 {path:"/en/about",tag:"profile-en"},
 {path:"/ads/internal-control",tag:"advertising-lp"}
];
const profiles=[{label:"desktop",width:1440,height:900},{label:"mobile",width:390,height:844}];
mkdirSync("qa-artifacts/draft-r5",{recursive:true});
const failures=[];
const record=(msg)=>{console.error("FAIL:",msg);failures.push(msg);};
const browser=await chromium.launch({headless:true,args:["--no-sandbox"]});

// Expert-directory regression checks. Local preview only; never publish or submit forms.
const expertExpected=["nemoto","shoji","matayoshi","oh","xu"];
const homeExpected=["lu","nemoto","shoji","matayoshi","oh"];
const expertResults=[];
for(const profile of profiles){
 for(const locale of ["","/en","/zh"]){
  const page=await browser.newPage({viewport:{width:profile.width,height:profile.height},deviceScaleFactor:1});
  const label=(locale.slice(1)||"ja")+"-"+profile.label;
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  try{
   await page.goto(root+(locale||"/"),{waitUntil:"networkidle",timeout:45000});
   const home=await page.locator("#experts button[data-expert]").evaluateAll(els=>els.map(el=>el.dataset.expert));
   if(JSON.stringify(home)!==JSON.stringify(homeExpected)||await page.locator("#expert-dialog-xu").count())record("Expert homepage regression "+label+" "+JSON.stringify(home));
   const response=await page.goto(root+locale+"/members",{waitUntil:"networkidle",timeout:45000});
   if(!response||!response.ok())throw Error("directory HTTP "+response?.status());
   const source=await response.text();
   const ids=await page.locator("#members button[data-expert]").evaluateAll(els=>els.map(el=>el.dataset.expert));
   if(JSON.stringify(ids)!==JSON.stringify(expertExpected))record("Expert directory count/order "+label+" "+JSON.stringify(ids));
   const seo=await page.evaluate(()=>{
    const ld=[...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(n=>{try{const p=JSON.parse(n.textContent);return p["@graph"]||[p]}catch{return []}});
    return {title:document.title,description:document.querySelector('meta[name="description"]')?.content,canonical:document.querySelector('link[rel="canonical"]')?.href,alternates:[...document.querySelectorAll('link[rel="alternate"][hreflang]')].map(n=>n.hreflang),persons:ld.filter(x=>x["@type"]==="Person").map(x=>x["@id"]),width:document.documentElement.scrollWidth,viewport:innerWidth};
   });
   if(!seo.title||!seo.description||seo.canonical!=="https://luare-consulting.com"+locale+"/members"||!["ja","en","zh-CN"].every(l=>seo.alternates.includes(l))||seo.persons.length!==5||!seo.persons.some(id=>id.includes("expert-name-xu-")))record("Expert SEO metadata/schema "+label+" "+JSON.stringify(seo));
   if(seo.width>seo.viewport+3)record("Expert directory overflow "+label);
   if(!source.includes('id="expert-dialog-xu"')||!source.includes("Jiajun Xu")||!source.includes("ITGC")||!source.includes("ROIC"))record("Expert content absent from initial HTML "+label);
   for(const id of expertExpected){
    const trigger=page.locator("#members button[data-expert="+id+"]");
    await trigger.scrollIntoViewIfNeeded();
    const cardImage=trigger.locator("img");
    await cardImage.evaluate(async img=>{await img.decode()});
    if(!await cardImage.getAttribute("alt"))record("Expert card alt missing "+label+" "+id);
    await trigger.click();
    const dialog=page.locator("#expert-dialog-"+id);
    await dialog.waitFor({state:"visible"});
    if(!await dialog.evaluate(el=>el.open))record("Expert dialog did not open "+label+" "+id);
    await dialog.locator("img").evaluate(async img=>{await img.decode()});
    const info=await dialog.evaluate(el=>({width:el.clientWidth,scrollWidth:el.scrollWidth,photo:el.querySelector("img")?.getBoundingClientRect().width,tags:el.querySelectorAll("h3+div>span").length,career:el.querySelectorAll("ol>li").length,text:el.textContent,links:[...el.querySelectorAll("a")].map(a=>a.getAttribute("href"))}));
    if(info.scrollWidth>info.width+3||info.tags!==4||!info.career||!info.photo)record("Expert dialog layout/content "+label+" "+id+" "+JSON.stringify(info));
    if(id==="xu"&&(!info.text.includes("CIA")||!info.text.includes("2016")||!info.text.includes("ROIC")||info.career!==7))record("Xu approved content mismatch "+label);
    for(const href of info.links){if(href?.startsWith("/")){const rr=await page.request.get(root+href);if(!rr.ok())record("Expert service link HTTP "+label+" "+href+" "+rr.status())}}
    if(id==="xu")await page.screenshot({path:"qa-artifacts/draft-r5/members-xu-"+label+".png",animations:"disabled"});
    await dialog.locator("button").first().click();
    await dialog.waitFor({state:"hidden"});
   }
   await page.evaluate(()=>scrollTo(0,0));
   await page.screenshot({path:"qa-artifacts/draft-r5/members-"+label+".png",fullPage:true,animations:"disabled"});
   if(errors.length)record("Expert browser errors "+label+" "+errors.join(";"));
   expertResults.push({label,home,ids,seo,errors});
   console.log("EXPERT QA",label,JSON.stringify({home,ids,seo,errors}));
  }catch(e){record("Expert QA exception "+label+" "+String(e));}
  finally{await page.close();}
 }
}
writeFileSync("qa-artifacts/draft-r5/members-qa.json",JSON.stringify({results:expertResults,failures:[...failures]},null,2));

for(const profile of profiles){
 const page=await browser.newPage({viewport:{width:profile.width,height:profile.height},deviceScaleFactor:1});
 for(const p of pages){
  const res=await page.goto(root+p.path,{waitUntil:"networkidle",timeout:45000});
  await page.evaluate(()=>document.fonts.ready);
  if(!res||res.status()>=400)record(profile.label+" "+p.path+" HTTP "+(res?.status()??"unknown"));
  const metrics=await page.evaluate(()=>({
   body:document.body.scrollWidth,doc:document.documentElement.scrollWidth,
   view:window.innerWidth,images:[...document.images].filter(x=>!x.complete||x.naturalWidth===0).map(x=>x.src)
  }));
  if(metrics.doc>metrics.view+3||metrics.body>metrics.view+3)record(profile.label+" "+p.path+" horizontal overflow "+JSON.stringify(metrics));
  if(metrics.images.length)record(profile.label+" "+p.path+" broken images "+metrics.images.join(" "));
  if(p.tag==="home-en"){
   const current=await page.evaluate(()=>({
    hero:!!document.querySelector(".luare-unicell-talk-photo img"),
    sections:["services","why-luare","case-studies","flow","faq"].every(id=>!!document.getElementById(id)),
    oldText:document.body.textContent?.includes("Zero Local Hiring Risk")||false
   }));
   if(!current.hero||!current.sections||current.oldText)record(profile.label+" /en stale homepage structure "+JSON.stringify(current));
  }

  if(["home-jp","home-zh","home-en"].includes(p.tag)){
   const hero=await page.evaluate(()=>{
    const stage=document.querySelector(".luare-unicell-stage");
    const photo=document.querySelector(".luare-unicell-talk-photo");
    if(!stage||!photo)return null;
    const a=stage.getBoundingClientRect(),b=photo.getBoundingClientRect();
    return {blankBelowPhoto:Math.round(a.bottom-b.bottom),
      stageHeight:Math.round(a.height),
      hasOldCaption:!!document.querySelector(".luare-unicell-side-caption"),
      hasOldScroll:!!document.querySelector(".luare-unicell-scroll")};
   });
   const maxGap=profile.label==="desktop"?190:190;
   if(!hero||hero.blankBelowPhoto>maxGap||hero.hasOldCaption||hero.hasOldScroll)
      record(profile.label+" "+p.path+" hero whitespace/removed labels regression "+JSON.stringify(hero));
  }
  // Full-page screenshots do NOT simulate scrolling. Trigger each existing
  // ScrollReveal with real scroll positions before taking the design-review image,
  // otherwise lower sections look blank despite working on a normal visit.
  await page.evaluate(async()=>{
   const nodes=[...document.querySelectorAll(".luare-reveal")];
   for(const node of nodes){
    node.scrollIntoView({block:"center",behavior:"instant"});
    await new Promise(resolve=>setTimeout(resolve,55));
   }
   window.scrollTo({top:0,behavior:"instant"});
  });
  await page.waitForTimeout(180);
  const hiddenReveals=await page.evaluate(()=>
   [...document.querySelectorAll(".luare-reveal:not(.is-visible)")]
     .filter(node=>getComputedStyle(node).display!=="none")
     .length
  );
  if(hiddenReveals)record(profile.label+" "+p.path+" hidden ScrollReveal sections after scroll: "+hiddenReveals);
  const filename="qa-artifacts/draft-r5/"+p.tag+"-"+profile.label+".png";
  await page.screenshot({path:filename,fullPage:true,animations:"disabled"});
  console.log("CAPTURE",filename,"docWidth",metrics.doc,"viewport",metrics.view);
  if(["profile-jp","profile-zh","profile-en"].includes(p.tag)){
   const positioning=await page.evaluate(()=>{
    const picture=document.querySelector(".luare-v6-rep-photo");
    const text=document.querySelector(".luare-v6-rep-copy");
    if(!picture||!text)return null;
    const photo=picture.getBoundingClientRect(),copy=text.getBoundingClientRect();
    return {photo:{left:photo.left,top:photo.top,right:photo.right,bottom:photo.bottom},copy:{left:copy.left,top:copy.top,right:copy.right,bottom:copy.bottom}};
   });
   if(!positioning)record(profile.label+" "+p.path+" missing original portrait-and-biography grid");
   else if(profile.label==="desktop" && positioning.copy.left<=positioning.photo.left+40)
    record(profile.label+" "+p.path+" biography no longer to right of portrait: "+JSON.stringify(positioning));
   else if(profile.label==="mobile" && positioning.copy.top<positioning.photo.top+100)
    record(profile.label+" "+p.path+" mobile portrait/biography stacking invalid: "+JSON.stringify(positioning));
  }
  if(profile.label==="desktop" && p.tag==="services-jp"){
   const home=page.locator('header nav a').filter({hasText:"ホーム"}).first();
   const service=page.locator('header nav a').filter({hasText:"サービス"}).first();
   if(await home.count()&&await service.count()){
    const sizes=await Promise.all([home.evaluate(el=>getComputedStyle(el).fontSize),service.evaluate(el=>getComputedStyle(el).fontSize)]);
    if(sizes[0]!==sizes[1])record("Subpage nav font size mismatch: "+sizes);
   }
  }
 }
 await page.close();
}

// Right-aligned navigation: content-width links sit directly to the left
// of the language switch, without moving the logo or consultation button.
for(const width of [1280,1360,1440]){
 const check=await browser.newPage({viewport:{width,height:900}});
 for(const locale of ["/","/en","/zh"]){
  await check.goto(root+locale,{waitUntil:"domcontentloaded"});
  const info=await check.evaluate(()=>{
   const menu=document.querySelector('header nav[aria-label="メインメニュー"],header nav[aria-label="Main navigation"],header nav[aria-label="主导航"]');
   const navLanguage=document.querySelector('header nav[aria-label="Language"]');
   const items=menu?[...menu.querySelectorAll("a")]:[];
   const arr=items.map(el=>{const b=el.getBoundingClientRect();return {left:b.left,right:b.right,scroll:el.scrollWidth,box:el.clientWidth}});
   const b=menu?.getBoundingClientRect();
   const lan=navLanguage?.getBoundingClientRect();
   const logo=document.querySelector('header a[aria-label="Luare Consulting"]')?.getBoundingClientRect();
   return {arr,menuRight:b?.right??0,languageLeft:lan?.left??0,logoRight:logo?.right??0,body:document.documentElement.scrollWidth,viewport:window.innerWidth};
  });
  if(info.arr.length!==7)record("Expected seven natural-width header links at "+width+" "+locale);
  if(info.body>info.viewport+3)record("Horizontal overflow at "+width+" "+locale);
  if(info.arr.length){
   if(info.arr[info.arr.length-1].right>info.languageLeft+2)record("Menu overlaps language switch at "+width+" "+locale);
   if(info.arr.some(x=>x.scroll>x.box+3))record("Menu text clipped at "+width+" "+locale);
   if(info.arr[0].left<info.logoRight+10)record("Menu overlaps logo at "+width+" "+locale);
   const languageGap=info.languageLeft-info.arr[info.arr.length-1].right;
   if(languageGap<10||languageGap>23)record("Menu not adjacent to language switch at "+width+" "+locale+" gap="+languageGap.toFixed(1));
   for(let i=0;i<info.arr.length-1;i++){
    const gap=info.arr[i+1].left-info.arr[i].right;
    if(gap<18||gap>28)record("Menu item gap not 20-24px at "+width+" "+locale+" gap="+gap.toFixed(1));
   }
  }
 }
 await check.close();
}
// Pricing desktop comparison: three cards must share identical vertical starts
// for title, industry, fact chips, fee label, amount, scope and final CTA.
// A common height alone does not prevent misaligned fees.
for(const width of [1024,1280,1440]){
 const check=await browser.newPage({viewport:{width,height:950}});
 for(const locale of ["/pricing","/en/pricing","/zh/pricing"]){
  await check.goto(root+locale,{waitUntil:"domcontentloaded"});
  await check.evaluate(async()=>{await document.fonts.ready});
  const layout=await check.evaluate(()=>{
   const cards=[...document.querySelectorAll("#price-cases .luare-fee-card")];
   return {viewport:window.innerWidth,body:document.documentElement.scrollWidth,
    cards:cards.map(card=>({
     display:getComputedStyle(card).display,
     rect:{top:card.getBoundingClientRect().top,bottom:card.getBoundingClientRect().bottom},
     rows:[...card.children].map(child=>({
      top:child.getBoundingClientRect().top,
      bottom:child.getBoundingClientRect().bottom,
      visible:getComputedStyle(child).visibility!=="hidden",
      overflow:child.scrollHeight-child.clientHeight
     }))
    }))};
  });
  if(layout.cards.length!==3){record("Pricing must have three cards at "+width+" "+locale);continue;}
  if(layout.body>layout.viewport+3)record("Pricing horizontal overflow at "+width+" "+locale);
  if(layout.cards.some(c=>c.display!=="grid"||c.rows.length!==8))
   record("Pricing subgrid rows missing at "+width+" "+locale);
  for(let i=0;i<8;i++){
   const tops=layout.cards.map(c=>c.rows[i]?.top).filter(n=>typeof n==="number");
   if(tops.length===3&&Math.max(...tops)-Math.min(...tops)>2)
    record("Pricing row "+(i+1)+" not aligned at "+width+" "+locale+": "+tops.map(n=>n.toFixed(1)).join(","));
  }
  const bottoms=layout.cards.map(c=>c.rect.bottom);
  if(Math.max(...bottoms)-Math.min(...bottoms)>2)record("Pricing card bottoms differ at "+width+" "+locale);
  if(layout.cards.some(c=>c.rows.some(row=>!row.visible||row.overflow>3)))
   record("Pricing row clipped or hidden at "+width+" "+locale);
  if(width===1440&&locale==="/en/pricing")
   await check.screenshot({path:"qa-artifacts/draft-r5/pricing-en-aligned-desktop.png",fullPage:true,animations:"disabled"});
 }
 await check.close();
}

// Compare the unchanged shared design to the currently deployed baseline, before release.
const comparison=[];
const baseline="https://luare-consulting.com";
const selectors=["button[data-expert=nemoto]","button[data-expert=nemoto] > span","button[data-expert=nemoto] img","button[data-expert=nemoto] + div"];
const styleKeys=["fontFamily","fontSize","fontWeight","lineHeight","color","padding","gap","backgroundColor","borderRadius"];
const extract=async(page,selector)=>page.locator(selector).first().evaluate((el,keys)=>{const s=getComputedStyle(el);const r=el.getBoundingClientRect();return {style:Object.fromEntries(keys.map(k=>[k,s[k]])),width:r.width,height:r.height}},styleKeys);
const sameStyles=(a,b)=>JSON.stringify(a.style)===JSON.stringify(b.style)&&Math.abs(a.width-b.width)<2&&Math.abs(a.height-b.height)<2;
for(const profile of profiles){
 for(const locale of ["","/en","/zh"]){
  const label=(locale.slice(1)||"ja")+"-"+profile.label;
  const before=await browser.newPage({viewport:{width:profile.width,height:profile.height},deviceScaleFactor:1});
  const after=await browser.newPage({viewport:{width:profile.width,height:profile.height},deviceScaleFactor:1});
  try{
   const old=await before.goto(baseline+locale+"/members",{waitUntil:"networkidle",timeout:45000});
   const next=await after.goto(root+locale+"/members",{waitUntil:"networkidle",timeout:45000});
   if(!old?.ok()||!next?.ok())throw Error("baseline/current HTTP "+old?.status()+"/"+next?.status());
   await Promise.all([before.evaluate(()=>document.fonts.ready),after.evaluate(()=>document.fonts.ready)]);
   const oldIds=await before.locator("#members button[data-expert]").evaluateAll(els=>els.map(e=>e.dataset.expert));
   if(JSON.stringify(oldIds)!==JSON.stringify(expertExpected.slice(0,4)))throw Error("baseline member set differs "+JSON.stringify(oldIds));
   const styles=[];
   for(const selector of selectors){const a=await extract(before,selector),b=await extract(after,selector);styles.push({selector,before:a,after:b,match:sameStyles(a,b)});}
   await before.screenshot({path:"qa-artifacts/draft-r5/members-before-"+label+".png",fullPage:true,animations:"disabled"});
   await after.screenshot({path:"qa-artifacts/draft-r5/members-after-"+label+".png",fullPage:true,animations:"disabled"});
   await before.locator("#members button[data-expert=nemoto]").click();await after.locator("#members button[data-expert=nemoto]").click();
   const modal="#expert-dialog-nemoto";
   for(const selector of [modal+" img",modal+" h2",modal+" h3",modal+" h3+div>span"]){
    const a=await extract(before,selector),b=await extract(after,selector);
    // Text changes intentionally affect width/height; the portrait retains exact dimensions.
    const match=JSON.stringify(a.style)===JSON.stringify(b.style)&&(!selector.endsWith(" img")||sameStyles(a,b));
    styles.push({selector,before:a,after:b,match});
   }
   await before.screenshot({path:"qa-artifacts/draft-r5/members-before-detail-"+label+".png",animations:"disabled"});
   await after.screenshot({path:"qa-artifacts/draft-r5/members-after-detail-"+label+".png",animations:"disabled"});
   if(styles.some(x=>!x.match))record("Expert baseline style mismatch "+label+" "+JSON.stringify(styles.filter(x=>!x.match)));
   comparison.push({label,baseline:old.url(),oldIds,styles});
   console.log("EXPERT BASELINE",label,JSON.stringify({oldIds,stylesMatch:styles.every(x=>x.match)}));
  }catch(e){record("Expert baseline BLOCKED "+label+" "+String(e));}
  finally{await before.close();await after.close();}
 }
}
writeFileSync("qa-artifacts/draft-r5/members-comparison.json",JSON.stringify(comparison,null,2));
await browser.close();
writeFileSync("qa-artifacts/draft-r5/qa-report.json",JSON.stringify({checked:pages.length*profiles.length,failures},null,2));
if(failures.length)process.exitCode=1; else console.log("PASS: "+pages.length*profiles.length+" draft PC/mobile captures without basic overflow or image failures.");
