// Same-browser comparison of base/candidate local exports, no external requests.
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
const root = "qa-artifacts/seo-comparison";
mkdirSync(root,{recursive:true});
const browser = await chromium.launch({headless:true,args:["--no-sandbox"]});
const paths = ["/","/en","/zh","/services/internal-control/overview","/pricing","/cases/case-jsox","/bpo"];
const results = [];
try {
 for (const [width,height] of [[1440,900],[390,844]]) for (const path of paths) {
  for (const [label,port] of [["base",4174],["candidate",4173]]) {
   const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,reducedMotion:"reduce",locale:"ja-JP"});
   await context.route("**/*",r=>new URL(r.request().url()).hostname==="127.0.0.1"?r.continue():r.abort());
   const page=await context.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));
   const response=await page.goto("http://127.0.0.1:"+port+path,{waitUntil:"networkidle",timeout:45000});
   await page.evaluate(async()=>{await document.fonts.ready;for(const img of document.images){img.loading="eager";await img.decode().catch(()=>{});}});
   await page.addStyleTag({content:"*,*::before,*::after{animation:none!important;transition:none!important}"});
   const file=label+"-"+width+"-"+(path==="/"?"home":path.slice(1).replaceAll("/","-"));
   await page.screenshot({path:root+"/"+file+".png",fullPage:true,animations:"disabled"});
   const metrics=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,width:innerWidth,text:document.body.innerText}));
   results.push({label,path,width,status:response?.status(),errors,...metrics});await context.close();
  }
 }
} finally {await browser.close();writeFileSync(root+"/results.json",JSON.stringify(results,null,2));}
for(let i=0;i<results.length;i+=2){
 const [base,candidate]=results.slice(i,i+2);
 if(!candidate||base.status!==200||candidate.status!==200||candidate.errors.length>base.errors.length||base.text!==candidate.text||base.height!==candidate.height||base.scroll!==candidate.scroll)throw Error("Visual comparison regression: "+base.path+" width "+base.width);
}
console.log("PASS: same-condition viewport dimensions and visible text match for "+results.length/2+" pairs; screenshots attached for visual review.");
