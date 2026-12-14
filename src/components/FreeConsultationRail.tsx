"use client";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";

/** One global consultation entry on all routes. Only home hero hides it until scrolled. */
export default function FreeConsultationRail() {
  const path=usePathname()||"/";
  const lang=path.startsWith("/en")?"EN":path.startsWith("/zh")?"ZH":"JP";
  const cleanPath=path.replace(/\/$/,"")||"/";
  const home=["/","/en","/zh"].includes(cleanPath);
  const contactPage=["/contact","/en/contact","/zh/contact"].includes(cleanPath);
  const lpPage=cleanPath==="/services/internal-control";
  const label=lang==="EN"?"Quick Advice":lang==="ZH"?"免费咨询":"無料オンライン相談";
  // The approved two-line copy applies to smartphones only; desktop rail remains unchanged.
  const mobileLabel=lang==="EN"?"Free Online Consultation":lang==="ZH"?"免费在线咨询":"無料オンライン相談";
  const mobileLanguages=lang==="EN"?"Japanese · English · Chinese":lang==="ZH"?"支持日语、英语和中文":"日本語・英語・中国語対応";
  const title=lang==="EN"?"Speak with a finance specialist":lang==="ZH"?"欢迎咨询财务与会计问题":"会計・財務の専門家に相談";
  const description=lang==="EN"?"Discuss your accounting, internal control or finance needs. Your first consultation is free.":lang==="ZH"?"会计、内部控制与财务方面的疑问，欢迎咨询。首次咨询免费。":"会計・内部統制・経理体制など、お気軽にご相談ください。初回相談は無料です。";
  const contact=lang==="EN"?"/en/contact":lang==="ZH"?"/zh/contact":"/contact";
  const [visible,setVisible]=useState(!home);
  useEffect(()=>{
    const update=()=>{
      const mobile=window.innerWidth<=760;
      const panel=lpPage?document.getElementById("consult-form")?.getBoundingClientRect():null;
      const formInView=Boolean(panel&&panel.bottom>0&&panel.top<window.innerHeight);
      // Do not cover fields or submission feedback with a redundant fixed CTA.
      setVisible(!(mobile&&(contactPage||formInView))&&(mobile||!home||window.scrollY>Math.max(420,window.innerHeight*0.72)));
    };
    update();
    window.addEventListener("scroll",update,{passive:true});
    window.addEventListener("resize",update);
    return ()=>{window.removeEventListener("scroll",update);window.removeEventListener("resize",update);};
  },[home,path,contactPage,lpPage]);
  return <>
    <a href={contact} data-on-contact-page={contactPage?"true":undefined} className={"luare-consult-rail "+(visible?"is-visible":"")}
      aria-label={title} tabIndex={visible?0:-1} aria-hidden={!visible}>
      <span className="luare-consult-video" aria-hidden="true"><i/></span>
      <strong>{label}</strong>
      <span className="luare-consult-rule" aria-hidden="true"/>
      <span className="luare-consult-languages" aria-label="Japanese, English, Chinese">
        <span className="luare-consult-language"><b>JP</b></span>
        <span className="luare-consult-language"><b>EN</b></span>
        <span className="luare-consult-language"><b>中文</b></span>
      </span>
      {/* One centered icon-and-two-line group on phones, consistent across all languages. */}
      <span className="luare-consult-mobile-content">
        <span className="luare-consult-video" aria-hidden="true"><i/></span>
        <span className="luare-consult-mobile-copy">
          <strong className="luare-consult-mobile-title">{mobileLabel}</strong>
          <span className="luare-consult-mobile-subtitle">{mobileLanguages}</span>
        </span>
      </span>
    </a>
    <div className={"luare-consult-popover "+(visible?"is-rail-visible":"")} aria-hidden={!visible} role="note">
      <span className="luare-consult-people" aria-hidden="true"><i/><i/><i/></span>
      <strong>{title}</strong>
      <p>{description}</p>
    </div>
  </>;
}
