#!/usr/bin/env node
// Regression checks for user's original Luare_HP_Public_Preview_r5.html.
// Keep the source terminology; do not invent that fees were historic or hypothetical.
import {existsSync,readFileSync} from "node:fs";
const read=(stem)=>{
 const p=["out/"+stem+".html","out/"+stem+"/index.html"].find(existsSync);
 if(!p)throw new Error("Missing static page "+stem);
 return readFileSync(p,"utf8").replaceAll("<!-- -->", ""); // React SSR text-node separators are invisible in the DOM.
};
const price=read("pricing");
const en=read("en/pricing");
const zh=read("zh/pricing");
const fail=[];
const ok=(t,msg)=>{if(!t)fail.push(msg);};
// Approved 2026-12-17: language-based hourly rates replace all engagement quote cards.
for(const [locale,html,required] of [
 ["ja",price,["料金のご案内","参考報酬","日本語対応案件","外国語対応案件","12,000円〜","15,000円〜","参考時間単価（税別）","上記は参考報酬です。対象企業の規模、業務の専門性・複雑性、対応言語、支援範囲、必要工数および支援体制等に応じて、個別にお見積りいたします。"]],
 ["en",en,["Japanese-language engagements","Foreign-language engagements","US$75","US$93.75","JPY 12,000","JPY 15,000","before tax"]],
 ["zh",zh,["日语服务项目","外语服务项目","US$75","US$93.75","JPY 12,000","JPY 15,000","不含税"]]
]){
 for(const t of required)ok(html.includes(t),locale+" hourly pricing missing "+t);
 ok(!html.includes("PROJECT EXPERIENCE")&&!html.includes("luare-fee-card")&&!html.includes("法定監査・任意監査等の監査証明業務"),locale+" obsolete pricing content");
 for(const slug of ["case-close","case-music","case-jsox","case-fpa","case-us-retail-finance"]){
  const page=read((locale==="ja"?"":locale+"/")+"cases/"+slug);
  ok(!page.includes("REFERENCE FEE")&&!page.includes("ENGAGEMENT FEE")&&!page.includes("quoteTotal")&&!page.includes('id="case-fee"'),locale+"/"+slug+" engagement fee remains");
 }
}
for(const extra of ["各例は想定条件に基づく計算です。","過去の実績金額ではありません","支援内容別の参考試算","参考試算総額",
"Figures are hypothetical calculations","not actual past fees","不代表统一定价、历史成交金额"])
 ok(![price,en,zh].some(x=>x.includes(extra)),"Unrequested fee disclaimer remains: "+extra);
for(const [path,titles] of [
 ["services/accounting-management",["会計・決算・経営管理支援","月次・年次・連結決算支援","経理・財務実務支援／アウトソーシング","予算管理・FP&A／事業KPI分析","キャッシュ・フロー作成支援","会計アドバイザリー・会計基準コンバージョン支援"]],
 ["services/finance-ops",["業務改善・AI・システム支援","決算早期化・業務標準化","業務可視化・プロセス改善","AIを活用した経理業務効率化","システム導入・データ移行支援","業務ルール・運用体制の整備"]],
 ["services/global-finance",["日本進出・海外拠点支援","日本法人設立準備・専門家連携","Finance Setup・経理体制構築","記帳・決算・レポーティング代行","海外子会社管理・本社報告","日英中での業務・プロジェクト調整"]]
]){const h=read(path).replaceAll("&amp;","&");for(const t of titles)ok(h.includes(t),path+" missing "+t);ok(!h.includes("こんなお悩みはありませんか"),path+" has independently added concern cards");}
// Approved 2026-12-13: only the accounting-management fifth card is superseded.
for (const [path,title,body,obsolete] of [
 ["services/accounting-management","会計アドバイザリー・会計基準コンバージョン支援","会計上の論点を整理し、IFRS、日本基準（J-GAAP）、中国基準（CAS）、台湾基準（T-IFRS等）の間で、財務諸表の相互変換・組替えを支援します。","会計アドバイザリー・監査対応支援"],
 ["en/services/accounting-management","Accounting Advisory and GAAP Conversion","We help clients assess accounting issues, convert financial statements between reporting frameworks in either direction, and reclassify line items. We support IFRS, Japanese GAAP (J-GAAP), Chinese Accounting Standards (CAS) and Taiwanese standards, including Taiwan-endorsed IFRS (T-IFRS).","Accounting Advisory and Audit Preparation"],
 ["zh/services/accounting-management","会计咨询与会计准则转换支持","我们协助企业梳理会计处理问题，支持财务报表在不同会计准则之间双向转换，并按目标准则重分类报表项目。涵盖国际财务报告准则（IFRS）、日本会计准则（J-GAAP）、中国企业会计准则（CAS）及台湾会计准则（含台湾认可的 IFRS，即 T-IFRS）等。","会计咨询与审计应对"]
]) {
 const html=read(path);
 const id=path.startsWith("services/")?"accounting-advisory":"scope-5";
 const card=html.match(new RegExp('<article[^>]*id="'+id+'"[^>]*>[\\s\\S]*?</article>'))?.[0]??"";
 ok(card.includes(title)&&card.includes(body),path+" approved fifth card title/body mismatch");
 ok(!card.includes(obsolete),path+" obsolete fifth card title remains");
}
if(fail.length){for(const e of fail)console.error("FAIL",e);process.exitCode=1;}
else console.log("PASS: approved hourly rates, no engagement fees, and original service scope fidelity");
