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
"/en","/en/members","/en/about","/en/contact","/en/services","/en/cases","/en/pricing","/en/insights","/zh","/zh/members","/zh/about","/zh/contact","/services/accounting-management","/en/services/accounting-management","/zh/services/accounting-management"];
// Approved 2026-12-13 A/B/C baseline (PRs #72, #71 and #74). Exact copy checks, no form submissions.
const approvedProfile={
  "ja": {
    "specialties": [
      "J-SOX評価・内部統制構築・内部監査",
      "海外子会社管理・国際会計",
      "経理財務・経営管理支援",
      "クロスボーダーM&A・財務デューデリジェンス"
    ],
    "bio": [
      "南オーストラリア大学（現アデレード大学）卒。住友系の上場専門商社および米国系建設機械メーカーの日本法人にて、連結決算、海外子会社の業績管理、月次決算、会計システム導入支援などのグローバル経理実務に従事。",
      "KPMGあずさ監査法人では、欧米および中華圏のクライアントに対し、会計アドバイザリーサービスを提供。国内外の上場企業やグローバル企業に対する内部統制監査支援、内部統制の再構築、経営管理の高度化にも従事。",
      "その後、三菱UFJモルガン・スタンレー証券の投資銀行部門にて、クロスボーダーM&Aアドバイザリー業務に従事し、主にホテル業界およびIT業界の案件に携わる。米国進出企業を支援する会計コンサルティング会社では、在米日系企業向けのJ-SOX支援全般、クロスボーダー財務デューデリジェンス、経理支援、財務諸表監査などを担当。",
      "2026年に株式会社Luare Consultingを設立。現在は、国内外の企業の会計および経営管理を、日本語・中国語・英語の3言語で支援している。具体的には、各種会計基準（IFRS、日本基準〔J-GAAP〕、中国基準〔CAS〕、台湾基準）の導入支援、内部統制支援、監査支援、経理財務に関わる業務支援を行っている。"
    ],
    "career": [
      "2015～2018年 住友系上場専門商社・米国系大手製造企業にてグローバル経理実務に従事",
      "2018～2023年 KPMGあずさ監査法人にて会計アドバイザリー・内部統制支援に従事",
      "2023～2025年 三菱UFJモルガン・スタンレー証券の投資銀行部門および米国進出企業を支援する会計コンサルティング会社にて経験を積む",
      "2026年 株式会社Luare Consultingを設立"
    ]
  },
  "en": {
    "specialties": [
      "J-SOX assessments, internal control design & internal audit",
      "Overseas subsidiary management & international accounting",
      "Accounting, finance & management support",
      "Cross-border M&A & financial due diligence"
    ],
    "bio": [
      "Graduated from the University of South Australia (now part of Adelaide University). He gained global accounting experience at a publicly listed specialty trading company affiliated with the Sumitomo group and the Japanese subsidiary of a U.S. construction equipment manufacturer, working on consolidated financial closing, overseas subsidiary performance management, monthly closing and accounting system implementation support.",
      "At KPMG AZSA, he provided accounting advisory services to clients in Europe, the United States and Greater China. He also supported internal control audits, internal control redesign and the enhancement of management control for listed and global companies in Japan and abroad.",
      "He subsequently worked in the investment banking division of Mitsubishi UFJ Morgan Stanley Securities, providing cross-border M&A advisory services, primarily on transactions in the hotel and IT industries. At an accounting consulting firm supporting companies expanding into the U.S. market, he handled comprehensive J-SOX support for Japanese companies operating in the United States, cross-border financial due diligence, accounting support and financial statement audits.",
      "In 2026, he established Luare Consulting Co., Ltd. He currently supports the accounting and management of companies in Japan and abroad in Japanese, Chinese and English. Specifically, he provides support for implementing various accounting standards (IFRS, Japanese GAAP [J-GAAP], Chinese Accounting Standards [CAS] and Taiwanese accounting standards), internal control support, audit support, and accounting and finance operations support."
    ],
    "career": [
      "2015–2018 — Global accounting at a publicly listed Sumitomo-affiliated specialty trading company and a major U.S. manufacturer",
      "2018–2023 — Accounting advisory and internal control support at KPMG AZSA",
      "2023–2025 — Experience in the investment banking division of Mitsubishi UFJ Morgan Stanley Securities and at an accounting consulting firm supporting companies expanding into the U.S. market",
      "2026 — Established Luare Consulting Co., Ltd."
    ]
  },
  "zh": {
    "specialties": [
      "J-SOX评价、内部控制建设与内部审计",
      "海外子公司管理与国际会计",
      "财务会计与经营管理支持",
      "跨境并购与财务尽职调查"
    ],
    "bio": [
      "毕业于南澳大利亚大学（现阿德莱德大学）。曾在住友系上市专业商社及美国工程机械制造商的日本法人从事国际财务会计实务，包括合并决算、海外子公司业绩管理、月度决算及会计系统导入支持等。",
      "在毕马威KPMG AZSA审计法人，为欧美及大中华区客户提供会计咨询服务。同时，为日本国内外上市企业及全球化企业提供内部控制审计支持、内部控制重构及经营管理体系优化等服务。",
      "随后在三菱UFJ摩根士丹利证券投资银行部从事跨境并购咨询业务，主要参与酒店行业及IT行业的项目。在为赴美拓展业务的企业提供支持的会计咨询公司，负责为在美日资企业提供全面的J-SOX支持、跨境财务尽职调查、会计实务支持及财务报表审计等服务。",
      "2026年创立Luare Consulting株式会社。目前以日语、中文及英语三种语言，为日本国内外企业提供会计及经营管理支持。具体包括各类会计准则（国际财务报告准则〔IFRS〕、日本会计准则〔J-GAAP〕、中国企业会计准则〔CAS〕、台湾会计准则）的导入支持、内部控制支持、审计支持及财务会计相关业务支持。"
    ],
    "career": [
      "2015～2018年 在住友系上市专业商社及美国大型制造企业从事国际财务会计实务",
      "2018～2023年 在毕马威KPMG AZSA审计法人从事会计咨询及内部控制支持",
      "2023～2025年 在三菱UFJ摩根士丹利证券投资银行部及为赴美拓展业务的企业提供支持的会计咨询公司积累专业经验",
      "2026年 创立Luare Consulting株式会社"
    ]
  }
};
const approvedCard={
  "ja": [
    "会計アドバイザリー・会計基準コンバージョン支援",
    "会計上の論点を整理し、IFRS、日本基準（J-GAAP）、中国基準（CAS）、台湾基準（T-IFRS等）の間で、財務諸表の相互変換・組替えを支援します。"
  ],
  "en": [
    "Accounting Advisory and GAAP Conversion",
    "We help clients assess accounting issues, convert financial statements between reporting frameworks in either direction, and reclassify line items. We support IFRS, Japanese GAAP (J-GAAP), Chinese Accounting Standards (CAS) and Taiwanese standards, including Taiwan-endorsed IFRS (T-IFRS)."
  ],
  "zh": [
    "会计咨询与会计准则转换支持",
    "我们协助企业梳理会计处理问题，支持财务报表在不同会计准则之间双向转换，并按目标准则重分类报表项目。涵盖国际财务报告准则（IFRS）、日本会计准则（J-GAAP）、中国企业会计准则（CAS）及台湾会计准则（含台湾认可的 IFRS，即 T-IFRS）等。"
  ]
};
const approvedRows={
  "ja": [
    [
      "会社名",
      "株式会社Luare Consulting"
    ],
    [
      "本店所在地",
      "〒220-0004 神奈川県横浜市西区北幸二丁目10番48号 むつみビル3階"
    ],
    [
      "設立年月日",
      "2026年2月26日"
    ],
    [
      "法人番号",
      "1020001167380"
    ],
    [
      "事業内容",
      "会計コンサルティングサービス"
    ],
    [
      "対応言語",
      "日本語 / 英語 / 中国語（北京語）"
    ],
    [
      "代表",
      "陸 沿青 (USCPA)"
    ],
    [
      "お問い合わせ",
      "お問い合わせフォーム"
    ]
  ],
  "en": [
    [
      "Company Name",
      "Luare Consulting Co., Ltd."
    ],
    [
      "Registered office",
      "3F, Mutsumi Building, 2-10-48 Kitasaiwai, Nishi-ku, Yokohama, Kanagawa 220-0004, Japan"
    ],
    [
      "Established",
      "February 26, 2026"
    ],
    [
      "Corporate number (Japan)",
      "1020001167380"
    ],
    [
      "Business Activities",
      "Accounting Consulting Services"
    ],
    [
      "Languages",
      "Japanese / English / Mandarin Chinese"
    ],
    [
      "Representative",
      "Yanqing Lu (USCPA)"
    ],
    [
      "Contact",
      "Contact form"
    ]
  ],
  "zh": [
    [
      "公司名称",
      "株式会社Luare Consulting"
    ],
    [
      "注册地址",
      "〒220-0004 日本神奈川县横滨市西区北幸二丁目10番48号 Mutsumi大楼3层"
    ],
    [
      "成立日期",
      "2026年2月26日"
    ],
    [
      "法人编号（日本）",
      "1020001167380"
    ],
    [
      "业务内容",
      "会计咨询服务"
    ],
    [
      "服务语言",
      "日语 / 英语 / 中文（普通话）"
    ],
    [
      "公司代表",
      "陆 沿青 (USCPA)"
    ],
    [
      "联系我们",
      "联系表单"
    ]
  ]
};
const normalize=s=>s.replace(/\s+/g," ").trim();
const equalText=(a,b)=>JSON.stringify(a.map(normalize))===JSON.stringify(b.map(normalize));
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
   // The representative uses the same localized modal on homepages and directories.
   if(["/","/en","/zh","/members","/en/members","/zh/members"].includes(path)) {
     const directory=path.endsWith("/members");
     const cards=page.locator('[data-expert]');
     const expectedCount=directory?6:5;
     if(await cards.count()!==expectedCount)failures.push(v.name+" "+path+" expert card count must be "+expectedCount);
     if(!directory&&await page.locator('button[data-expert="xu"],#expert-dialog-xu').count()!==0)failures.push(v.name+" "+path+" Xu must not be present on homepage");
     if(await cards.count()>0 && await cards.first().getAttribute('data-expert')!=="lu")failures.push(v.name+" "+path+" representative not first");
     const trigger=page.locator('button[data-expert="lu"]');
     const dialog=page.locator('#expert-dialog-lu');
     const locale=path.startsWith("/en")?"en":path.startsWith("/zh")?"zh":"ja";
     const expected={
       ja:{heading:"主な専門領域",close:"閉じる",name:"陸 沿青",tags:approvedProfile.ja.specialties},
       en:{heading:"Key areas of expertise",close:"Close",name:"Yanqing Lu",tags:approvedProfile.en.specialties},
       zh:{heading:"主要专业领域",close:"关闭",name:"陆 沿青",tags:approvedProfile.zh.specialties}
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
       const approved=approvedProfile[locale];
       if(!equalText(await dialog.locator("div.space-y-3 > p").allTextContents(),approved.bio))fail("representative biography mismatch");
       if(!equalText(await dialog.locator("ol > li").allTextContents(),approved.career))fail("representative career mismatch");
       const fit=await dialog.evaluate(el=>{
         const r=el.getBoundingClientRect();
         return r.left>=-1&&r.top>=-1&&r.right<=window.innerWidth+1&&r.bottom<=window.innerHeight+1&&el.scrollWidth<=el.clientWidth+2;
       });
       if(!fit)fail("representative dialog exceeds viewport or has horizontal overflow");
       await page.screenshot({path:join(out,label+"-representative-"+v.name+".png"),animations:"disabled"});
       await dialog.locator("ol > li").last().scrollIntoViewIfNeeded();
       if(!(await dialog.locator("ol > li").last().isVisible()))fail("representative last career entry not visible");
       await page.screenshot({path:join(out,label+"-representative-bottom-"+v.name+".png"),animations:"disabled"});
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
     if(v.name==="pc" && await cards.count()===expectedCount) {
       const count=await cards.first().evaluate(el=>getComputedStyle(el.parentElement?.parentElement||el).gridTemplateColumns.split(" ").length);
       const expectedColumns=directory?4:5;
       if(count!==expectedColumns)failures.push(v.name+" "+path+" expected "+expectedColumns+" desktop columns, got "+count);
     }
   }
   if(["/members","/en/members","/zh/members"].includes(path)) {
     const ids=await page.locator('button[data-expert]').evaluateAll(els=>els.map(el=>el.getAttribute("data-expert")));
     if(JSON.stringify(ids)!==JSON.stringify(["lu","nemoto","shoji","matayoshi","oh","xu"]))
       failures.push(v.name+" "+path+" expert directory must show the representative first, followed by the five existing members");
   }
   const locale=path.startsWith("/en")?"en":path.startsWith("/zh")?"zh":"ja";
   if(["/about","/en/about","/zh/about"].includes(path)){
     const profile=page.locator("#representative .luare-v6-rep-copy");
     const expected=approvedProfile[locale];
     if(!equalText(await profile.locator("p.luare-v6-bio").allTextContents(),expected.bio))failures.push(v.name+" "+path+" biography mismatch");
     if(!equalText(await profile.locator("div.flex.flex-wrap.gap-2 > span").allTextContents(),expected.specialties))failures.push(v.name+" "+path+" specialties mismatch");
     if(!equalText(await profile.locator("ol > li").allTextContents(),expected.career))failures.push(v.name+" "+path+" career mismatch");
     const info=page.locator("main dl").first();
     const observed=await info.locator(":scope > div").evaluateAll(rs=>rs.map(r=>[r.querySelector("dt")?.textContent||"",r.querySelector("dd")?.innerText||""]));
     if(JSON.stringify(observed.map(r=>r.map(normalize)))!==JSON.stringify(approvedRows[locale]))failures.push(v.name+" "+path+" company rows mismatch: "+JSON.stringify(observed));
     const contact=locale==="ja"?"/contact":"/"+locale+"/contact";
     if(await info.locator("dd a").getAttribute("href")!==contact)failures.push(v.name+" "+path+" company contact destination mismatch");
     await info.scrollIntoViewIfNeeded();
     await page.screenshot({path:join(out,label+"-company-"+v.name+".png"),animations:"disabled"});
   }
   if(path.endsWith("/services/accounting-management")){
     const card=page.locator(locale==="ja"?"article#accounting-advisory":"article#scope-5");
     if(await card.count()!==1)failures.push(v.name+" "+path+" target card missing or duplicate");
     else{
       const observed=[await card.locator("h3").innerText(),await card.locator("p").innerText()];
       if(!equalText(observed,approvedCard[locale]))failures.push(v.name+" "+path+" target card copy mismatch");
       await card.scrollIntoViewIfNeeded();
       await page.screenshot({path:join(out,label+"-card-"+v.name+".png"),animations:"disabled"});
     }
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
