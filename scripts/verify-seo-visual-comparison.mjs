// Same-browser comparison of base/candidate local exports, no external requests.
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
const root = "qa-artifacts/seo-comparison";
mkdirSync(root,{recursive:true});
const browser = await chromium.launch({headless:true,args:["--no-sandbox"]});
const paths = ["/","/en","/zh","/services/internal-control/overview","/pricing","/en/pricing","/zh/pricing","/cases/case-jsox","/bpo","/about","/en/about","/zh/about"];
// Only recognize the exact approved 2026-12-13 corporate-information additions.
// Once base contains them, the ordinary strict comparison applies unchanged.
const company = {
 ja: {name:"株式会社Luare Consulting",address:"〒220-0004 神奈川県横浜市西区北幸二丁目10番48号 むつみビル3階",labels:["本店所在地","設立年月日","法人番号","お問い合わせ"],date:"2026年2月26日",contact:"お問い合わせフォーム",href:"/contact"},
 en: {name:"Luare Consulting Co., Ltd.",address:"3F, Mutsumi Building, 2-10-48 Kitasaiwai, Nishi-ku, Yokohama, Kanagawa 220-0004, Japan",labels:["Registered office","Established","Corporate number (Japan)","Contact"],date:"February 26, 2026",contact:"Contact form",href:"/en/contact"},
 zh: {name:"株式会社Luare Consulting",address:"〒220-0004 日本神奈川县横滨市西区北幸二丁目10番48号 Mutsumi大楼3层",labels:["注册地址","成立日期","法人编号（日本）","联系我们"],date:"2026年2月26日",contact:"联系表单",href:"/zh/contact"}
};
// Only the two explicitly approved company information row replacements may differ from the old copy.
const revisedRows = {
 ja: [["事業内容","会計コンサルティングサービス","事業内容","Accounting & Finance BPO / 会計コンサルティングサービス"],["対応言語","日本語 / 英語 / 中国語（北京語）","対応言語","日本語 / 英語 / 中国語"]],
 en: [["Business Activities","Accounting Consulting Services","Business Description","International Accounting & Finance Advisory / Finance Operations / Internal Control"],["Languages","Japanese / English / Mandarin Chinese","Supported Languages","Japanese / English / Chinese"]],
 zh: [["业务内容","会计咨询服务","业务内容","会计与财务BPO / 会计咨询服务"],["服务语言","日语 / 英语 / 中文（普通话）","服务语言","日语 / 英语 / 中文"]]
};
const number = "1020001167380";
const results = [];
try {
 for (const [width,height] of [[1440,900],[390,844]]) for (const path of paths) {
  for (const [label,port] of [["base",4174],["candidate",4173]]) {
   const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,reducedMotion:"reduce",locale:"ja-JP"});
   await context.route("**/*",r=>new URL(r.request().url()).hostname==="127.0.0.1"?r.continue():r.abort());
   const page=await context.newPage();await page.addInitScript(()=>{localStorage.setItem("luare.analytics-consent.v1",JSON.stringify({choice:"denied",expires:Date.now()+86400000}));});const errors=[];page.on("pageerror",e=>errors.push(e.message));
   const response=await page.goto("http://127.0.0.1:"+port+path,{waitUntil:"networkidle",timeout:45000});
   await page.evaluate(async()=>{await document.fonts.ready;for(const img of document.images){img.loading="eager";await img.decode().catch(()=>{});}});
   await page.addStyleTag({content:"*,*::before,*::after{animation:none!important;transition:none!important}"});
   const file=label+"-"+width+"-"+(path==="/"?"home":path.slice(1).replaceAll("/","-"));
   const cookieSettingsCount=await page.locator("[data-cookie-settings]").count();
   if(label==="candidate"&&cookieSettingsCount&&!results.at(-1)?.cookieSettingsCount){
    const buttons=page.locator("[data-cookie-settings]");
    if(await buttons.count()!==1||!["Cookie設定","Cookie settings","Cookie 设置"].includes((await buttons.innerText()).trim()))throw Error("Unexpected cookie setting link");
    await page.screenshot({path:root+"/"+file+"-with-cookie-settings.png",fullPage:true,animations:"disabled"});
    await buttons.evaluate(el=>el.remove());
   }
   await page.screenshot({path:root+"/"+file+".png",fullPage:true,animations:"disabled"});
   const metrics=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,width:innerWidth,text:document.body.innerText}));
   const locale=path==="/en"||path.startsWith("/en/")?"en":path==="/zh"||path.startsWith("/zh/")?"zh":"ja";
   const expected=company[locale];
   const isAbout=path==="/about"||path==="/en/about"||path==="/zh/about";
   const base=label==="candidate"?results.at(-1):null;
   const inspection=await page.evaluate(({expected,isAbout,number,locale,strip,revised,allowRevision})=>{
    const norm=s=>s.replace(/\s+/g," ").trim();
    const footer=[...document.querySelectorAll("footer.luare-footer .luare-footer-desc")].filter(p=>norm(p.innerText)===expected.name+" "+expected.address);
    const rows=isAbout?[...document.querySelectorAll("main dl > div")]:[];
    // CSS uppercase transforms English labels in innerText; compare the exact
    // semantic label via textContent, while verifying rendered text separately.
    const semanticLabel=row=>norm(row.querySelector("dt")?.textContent||"");
    const added=rows.filter(row=>expected.labels.includes(semanticLabel(row)));
    const values=added.map(row=>({label:semanticLabel(row),renderedLabel:norm(row.querySelector("dt")?.innerText||""),value:norm(row.querySelector("dd")?.innerText||""),href:row.querySelector("dd a")?.getAttribute("href")||null,visible:row.getBoundingClientRect().width>0&&row.getBoundingClientRect().height>0&&[...row.querySelectorAll("dt,dd")].every(el=>el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0&&el.scrollWidth<=el.clientWidth+3)}));
    const footerVisible=footer.every(p=>p.getBoundingClientRect().width>0&&p.getBoundingClientRect().height>0&&p.scrollWidth<=p.clientWidth+3);
    const hasInfo=footer.length>0||added.length>0;
    const matches=(row,label,value)=>semanticLabel(row)===label&&norm(row.querySelector("dd")?.textContent||"")===value;
    const revisedState=isAbout?(revised.every(([nl,nv])=>rows.filter(row=>matches(row,nl,nv)).length===1)?"new":revised.every(([, ,ol,ov])=>rows.filter(row=>matches(row,ol,ov)).length===1)?"old":"unexpected"):null;
    if(allowRevision){
     if(revisedState!=="new")throw Error("Approved company copy missing: "+locale);
     for(const [nl,nv,ol,ov] of revised){
      const matching=rows.filter(row=>semanticLabel(row)===nl);
      if(matching.length!==1)throw Error("Company copy row missing or duplicated: "+nl);
      const row=matching[0],dt=row.querySelector("dt"),dd=row.querySelector("dd");
      if(!matches(row,nl,nv)||!dt||!dd||row.getBoundingClientRect().height<=0||dd.scrollWidth>dd.clientWidth+3)throw Error("Approved company copy not visible: "+nl);
      dt.textContent=ol;dd.textContent=ov;
     }
    }
    if(strip){
     if(footer.length!==1||!footerVisible)throw Error("Approved footer missing, duplicated or clipped");
     if(isAbout){
      const required=[expected.address,expected.date,number,expected.contact];
      for(let i=0;i<4;i++){
       const found=values.filter(v=>v.label===expected.labels[i]&&(v.renderedLabel===v.label||v.renderedLabel===v.label.toUpperCase())&&v.value===required[i]&&v.visible&&(i!==3||v.href===expected.href));
       if(found.length!==1)throw Error("Approved company row mismatch "+expected.labels[i]+" observed="+JSON.stringify(values));
      }
      if(added.length!==4)throw Error("Unexpected company rows");
      if(locale==="zh"){
       const name=rows.find(row=>row.querySelector("dt")?.innerText.trim()==="公司名称")?.querySelector("dd");
       if(!name||name.innerText.trim()!==expected.name)throw Error("Chinese legal name mismatch");
       name.textContent="Luare Consulting株式会社";
      }
      for(const row of added)row.remove();
     }
     for(const p of footer)p.remove();
    }
    return {hasInfo,footerCount:footer.length,footerVisible,values,revisedState,revisionApplied:allowRevision};
   },{expected,isAbout,number,locale,revised:revisedRows[locale],allowRevision:label==="candidate"&&isAbout&&base?.inspection.revisedState==="old"&&base?.inspection.hasInfo,strip:label==="candidate"&&!base?.inspection.hasInfo&&await page.locator("footer.luare-footer .luare-footer-desc").count()>0&&await page.locator("footer.luare-footer").innerText().then(t=>t.includes("2-10-48")||t.includes("10番48号"))});
   const normalized=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,width:innerWidth,text:document.body.innerText}));
   if(label==="candidate"&&((!base?.inspection.hasInfo&&inspection.hasInfo)||inspection.revisionApplied))await page.screenshot({path:root+"/"+file+"-without-approved-company-additions.png",fullPage:true,animations:"disabled"});
   const pricingCards=await page.locator("#price-cases .luare-fee-card").count();
   const hourlyAmounts=await page.locator("#price-cases .luare-hourly-amount").allTextContents();
   const caseWithoutFee=await page.evaluate(()=>{const fee=document.querySelector("#case-fee");if(!fee)return document.body.innerText.replace(/\s+/g," ").trim();const parent=fee.parentNode,next=fee.nextSibling;fee.remove();const value=document.body.innerText.replace(/\s+/g," ").trim();parent.insertBefore(fee,next);return value});
   results.push({label,path,width,status:response?.status(),errors,...metrics,inspection,normalized,cookieSettingsCount,pricingCards,hourlyAmounts,caseWithoutFee});await context.close();
  }
 }
} finally {await browser.close();writeFileSync(root+"/results.json",JSON.stringify(results,null,2));}
for(let i=0;i<results.length;i+=2){
 const [base,candidate]=results.slice(i,i+2);
 const expectedAddition=!base.inspection.hasInfo&&candidate?.inspection.hasInfo;
 const observed=(expectedAddition||candidate?.inspection.revisionApplied)?candidate.normalized:candidate;
 const isPricing=/^(?:\/en|\/zh)?\/pricing$/.test(base.path);
 const approvedPricingChange=isPricing&&base.pricingCards===3&&candidate?.pricingCards===0;
 const approvedCaseFeeRemoval=base.path==="/cases/case-jsox"&&base.caseWithoutFee===candidate?.caseWithoutFee;
 if(!candidate||base.status!==200||candidate.status!==200||candidate.errors.length>base.errors.length||candidate.scroll>candidate.width+3||(!approvedPricingChange&&!approvedCaseFeeRemoval&&(base.text!==observed.text||base.height!==observed.height||base.scroll!==observed.scroll)))throw Error("Visual comparison regression: "+base.path+" width "+base.width);
 if(approvedPricingChange){const expected=base.path==="/pricing"?["12,000円〜","15,000円〜"]:base.path.startsWith("/en")?["US$75 and up","US$93.75 and up"]:["US$75起","US$93.75起"];if(JSON.stringify(candidate.hourlyAmounts)!==JSON.stringify(expected))throw Error("Approved hourly rates differ: "+base.path);}
 if(expectedAddition&&candidate.inspection.footerCount!==1)throw Error("Corporate information footer mismatch "+base.path);
}
console.log("PASS: same-condition viewport dimensions and visible text match outside exact approved corporate-information and language-based hourly pricing and case fee removal for "+results.length/2+" pairs; full and normalized screenshots attached for visual review.");
