"use client";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";
import Link from "next/link";
import "./AnalyticsConsent.css";

const KEY="luare.analytics-consent.v1";
const TTL=180*24*60*60*1000;
const GA="G-39MBNBLCY1";
const CLARITY="zs7j4i61sr";
type Choice="granted"|"denied";
type AnalyticsWindow=Window & {
 dataLayer?: unknown[];
 gtag?: (...args: unknown[])=>void;
 clarity?: ((...args:unknown[])=>void)&{q?:unknown[][]};
 "ga-disable-G-39MBNBLCY1"?:boolean;
};
const copy={
 ja:{title:"Cookieの利用について",body:"サイトの改善のため、同意いただいた場合にGoogle AnalyticsとMicrosoft Clarityを使用します。拒否してもお問い合わせ機能は利用できます。",privacy:"プライバシーポリシー",deny:"拒否する",allow:"分析を許可する",reload:"同意を撤回するとページが再読み込みされます。入力中の内容は先に保存してください。",close:"閉じる"},
 en:{title:"Cookie preferences",body:"With your consent, we use Google Analytics and Microsoft Clarity to improve this website. You can decline and still use our inquiry forms.",privacy:"Privacy policy",deny:"Decline",allow:"Allow analytics",reload:"Withdrawing consent reloads the page. Please save any unsent entries first.",close:"Close"},
 zh:{title:"Cookie 使用设置",body:"经您同意，我们使用 Google Analytics 和 Microsoft Clarity 改善网站体验。拒绝分析不影响咨询表单的使用。",privacy:"隐私政策",deny:"拒绝",allow:"允许分析",reload:"撤回同意时页面将重新加载。请先保存尚未提交的内容。",close:"关闭"},
};
let loaded=false;
function readChoice():Choice|null{
 try {
  const v=JSON.parse(localStorage.getItem(KEY)||"null");
  if(v && (v.choice==="granted"||v.choice==="denied")&&typeof v.expires==="number"&&v.expires>Date.now())return v.choice;
 }catch{}
 return null;
}
function store(choice:Choice){
 try{localStorage.setItem(KEY,JSON.stringify({choice,expires:Date.now()+TTL}));}catch{/* Session-only choice if storage is blocked. */}
}
function tag(id:string,src:string){
 if(document.getElementById(id))return;
 const s=document.createElement("script");s.id=id;s.async=true;s.src=src;document.head.appendChild(s);
}
function startAnalytics(){
 if(loaded)return;
 loaded=true;
 const w=window as AnalyticsWindow;
 w["ga-disable-G-39MBNBLCY1"]=false;
 w.dataLayer=w.dataLayer||[];
 w.gtag=function(){w.dataLayer?.push(arguments);};
 w.gtag("consent","default",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
 w.gtag("consent","update",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
 w.gtag("js",new Date());
 w.gtag("config",GA,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname});
 tag("luare-ga-consented","https://www.googletagmanager.com/gtag/js?id="+GA);
 // Avoid recording contact forms and arbitrary query strings in Clarity on initial load.
 if(!/^\/(?:en\/|zh\/)?contact\/?$/.test(location.pathname)&&!/^\/services\/internal-control\/?$/.test(location.pathname)&&!location.search){
  const queue=(...args:unknown[])=>{(w.clarity!.q=w.clarity!.q||[]).push(args);};
  w.clarity=w.clarity||queue;
  w.clarity("consentv2",{ad_Storage:"denied",analytics_Storage:"granted"});
  tag("luare-clarity-consented","https://www.clarity.ms/tag/"+CLARITY);
 }
}
function stopAnalytics(){
 const w=window as AnalyticsWindow;
 w["ga-disable-G-39MBNBLCY1"]=true;
 // Disable local event entry before unloading this document. ConsentV2 denial alone is not a full stop.
 try{w.clarity?.("consentv2",{ad_Storage:"denied",analytics_Storage:"denied"});}catch{}
 w.gtag=undefined;
 for(const item of document.cookie.split(";")){
  const name=item.split("=")[0].trim();
  if(!/^(_ga(?:_|$)|_gid$|_gat(?:_|$)|_clck$|_clsk$)/.test(name))continue;
  for(const domain of ["",location.hostname,"."+location.hostname]){
   document.cookie=name+"=; Max-Age=0; Path=/;"+(domain?" Domain="+domain+";":"");
  }
 }
}
export function CookieSettings({language}:{language:"ja"|"en"|"zh"}){
 return <button type="button" data-cookie-settings className="luare-cookie-settings" onClick={()=>window.dispatchEvent(new Event("luare-cookie-settings"))}>{language==="en"?"Cookie settings":language==="zh"?"Cookie 设置":"Cookie設定"}</button>;
}
export default function AnalyticsConsent(){
 const path=usePathname()||"/";
 const lang=path==="/en"||path.startsWith("/en/")?"en":path==="/zh"||path.startsWith("/zh/")?"zh":"ja";
 const t=copy[lang];
 const [ready,setReady]=useState(false);
 const [choice,setChoice]=useState<Choice|null>(null);
 const [open,setOpen]=useState(false);
 useEffect(()=>{
  const current=readChoice();
  setChoice(current);setReady(true);setOpen(current===null);
  if(current==="granted")startAnalytics();
  else stopAnalytics();
  const settings=()=>setOpen(true);
  const sync=(event:StorageEvent)=>{
   if(event.key!==KEY&&event.key!==null)return;
   const next=readChoice();
   if(loaded&&next!=="granted"){stopAnalytics();location.reload();return;}
   setChoice(next);setOpen(next===null);
   if(next==="granted")startAnalytics();
  };
  window.addEventListener("luare-cookie-settings",settings);
  window.addEventListener("storage",sync);
  return()=>{window.removeEventListener("luare-cookie-settings",settings);window.removeEventListener("storage",sync);};
 },[]);
 function choose(next:Choice){
  store(next);setChoice(next);setOpen(false);
  if(next==="granted")startAnalytics();
  else if(loaded){stopAnalytics();location.reload();}
  else stopAnalytics();
 }
 if(!ready||!open)return null;
 return <aside data-analytics-consent-banner className="luare-cookie-banner" role="region" aria-labelledby="luare-cookie-title" lang={lang==="zh"?"zh-CN":lang}>
  <h2 id="luare-cookie-title">{t.title}</h2>
  <p>{t.body}</p>
  {choice==="granted"&&<p>{t.reload}</p>}
  <Link href="/privacy">{t.privacy}</Link>
  <div className="luare-cookie-actions">
   <button type="button" data-consent-choice="denied" onClick={()=>choose("denied")}>{t.deny}</button>
   <button type="button" data-consent-choice="granted" onClick={()=>choose("granted")}>{t.allow}</button>
  </div>
  {choice!==null&&<button type="button" className="luare-cookie-close" onClick={()=>setOpen(false)}>{t.close}</button>}
 </aside>;
}
