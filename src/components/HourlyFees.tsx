import {formatUsdFee} from "@/lib/usdFees";

const copy = {
 ja: {title:"参考報酬", language:"対応言語", fee:"参考時間単価（税別）", jp:"日本語対応案件", foreign:"外国語対応案件", detail:"（英語・中国語）", unit:"／時間", note:"上記は参考報酬です。対象企業の規模、業務の専門性・複雑性、対応言語、支援範囲、必要工数および支援体制等に応じて、個別にお見積りいたします。", conversion:""},
 en: {title:"Indicative fees", language:"Working language", fee:"Indicative hourly rate (before tax)", jp:"Japanese-language engagements", foreign:"Foreign-language engagements", detail:" (English / Chinese)", unit:"/ hour", note:"The above rates are indicative. Individual quotations depend on company size, the specialist requirements and complexity of the work, working language, scope, required hours and support team.", conversion:"USD amounts are indicative, converted at USD 1 = JPY 160 (December 1, 2026). Final fees are quoted individually and may vary with exchange rates."},
 zh: {title:"参考服务费用", language:"服务语言", fee:"参考小时费率（不含税）", jp:"日语服务项目", foreign:"外语服务项目", detail:"（英语、中文）", unit:"／小时", note:"以上为参考费用。根据企业规模、业务专业性及复杂程度、服务语言、支持范围、所需工时及人员配置等因素单独报价。", conversion:"美元金额仅供参考，按1美元兑160日元（2026年12月1日）换算。最终费用以个别报价为准，并可能随汇率变动。"}
} as const;
const rates=[12000,15000] as const;
export default function HourlyFees({locale}:{locale:keyof typeof copy}){
 const c=copy[locale];
 return <section id="price-cases" className="scroll-mt-28 bg-[#EDF5FC] py-12 sm:py-16"><div className="mx-auto max-w-[1080px] px-5 sm:px-10">
  <p className="text-xs font-semibold tracking-[.2em] text-[#1766A0]">REFERENCE FEES</p><h2 className="mt-3 text-2xl font-semibold">{c.title}</h2>
  <div className="mt-7 overflow-hidden rounded-lg border border-[#CBD5E1] bg-white"><table className="luare-hourly-table w-full border-collapse text-left" aria-label={c.fee}>
   <thead><tr><th scope="col">{c.language}</th><th scope="col">{c.fee}</th></tr></thead>
   <tbody>{rates.map((rate,i)=><tr key={rate}><th scope="row">{i===0?c.jp:c.foreign}{i===1&&<span className="luare-hourly-detail">{c.detail}</span>}</th><td><span className="luare-hourly-amount">{locale==="ja"?rate.toLocaleString("ja-JP")+"円〜":formatUsdFee(rate)+(locale==="en"?" and up":"起")}</span><span className="luare-hourly-unit">{c.unit}</span>{locale!=="ja"&&<small className="block text-xs text-[#475569]">JPY {rate.toLocaleString("en-US")}{locale==="en"?" and up":"起"}</small>}</td></tr>)}</tbody>
  </table></div>
  <p className="mt-4 text-sm leading-7 text-[#475569]">{c.note}</p>
  {c.conversion&&<p className="mt-3 text-xs leading-6 text-[#475569]">{c.conversion}</p>}
 </div></section>;
}
