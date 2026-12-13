"use client";
import {useEffect} from "react";
import {trackAnalyticsEvent} from "@/lib/analyticsEvents";

const contactPaths = new Set(["/contact","/en/contact","/zh/contact"]);
export default function AnalyticsClicks() {
  useEffect(()=>{
    const listener=(event: MouseEvent)=>{
      if (!event.isTrusted || !(event.target instanceof Element)) return;
      const anchor=event.target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      const raw=anchor.getAttribute("href")||"";
      if (/^mailto:/i.test(raw)) {
        // Do not transmit email addresses, subjects or message bodies to GA4.
        trackAnalyticsEvent("mail_click",{link_url:"mailto:",link_text:"email_link"});
        return;
      }
      const url=new URL(anchor.href,window.location.href);
      const path=url.pathname.replace(/\/$/,"");
      const lpCta=path==="/services/internal-control"&&url.hash==="#consult-form"&&Boolean(anchor.closest(".jsox-cv-a"));
      if(url.origin!==window.location.origin||(!contactPaths.has(path)&&!lpCta)) return;
      const label=(anchor.innerText||anchor.getAttribute("aria-label")||"").replace(/\s+/g," ").trim();
      const rail=anchor.classList.contains("luare-consult-rail");
      const cta=lpCta||rail||/cta/.test(anchor.className)||/無料|相談|consultation|quick advice|discuss your needs|免费|咨询/i.test(label);
      // Ordinary navigation and footer contact links are not consultation CTA clicks.
      if(!cta||anchor.closest("footer")) return;
      const language=path.startsWith("/en/")?"en":path.startsWith("/zh/")?"zh":"ja";
      trackAnalyticsEvent("consultation_click",{link_url:lpCta?path+"#consult-form":path,link_text:lpCta?"jsox_lp_cta":rail?"consultation_rail":"consultation_cta",language});
    };
    document.addEventListener("click",listener,true);
    return ()=>document.removeEventListener("click",listener,true);
  },[]);
  return null;
}
