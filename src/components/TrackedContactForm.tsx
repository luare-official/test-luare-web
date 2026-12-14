"use client";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { trackAnalyticsEvent } from "@/lib/analyticsEvents";

const copy = {
  ja: {pending:"送信中です…", success:"お問い合わせを受け付けました。ありがとうございます。", error:"送信を確認できませんでした。入力内容を保持しています。通信状況をご確認ください。", retry:"送信できませんでした。時間をおいて再度お試しください。"},
  en: {pending:"Sending…", success:"Thank you. Your inquiry has been received.", error:"We could not confirm delivery. Your entries have been retained. Please check your connection.", retry:"Unable to submit. Please try again later."},
  zh: {pending:"正在提交…", success:"感谢您的咨询，我们已收到。", error:"无法确认是否提交成功。已保留填写内容，请检查网络连接。", retry:"提交失败，请稍后重试。"},
};

export default function TrackedContactForm({language, action, method, className, children}: {language: keyof typeof copy; action: "https://formspree.io/f/mojppoor"; method: "POST"; className?: string; children: ReactNode}) {
  const active = useRef(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"idle"|"pending"|"success"|"error"|"retry">("idle");
  useEffect(()=>{
    if(status!=="idle"&&status!=="pending"&&window.innerWidth<=760)resultRef.current?.scrollIntoView({block:"center",behavior:"instant"});
  },[status]);
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (active.current) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    active.current = true;
    const body = new FormData(form);
    const buttons = Array.from(form.querySelectorAll<HTMLButtonElement>('button[type="submit"]'));
    buttons.forEach(button => {button.disabled = true;});
    setStatus("pending");
    try {
      const response = await fetch(form.action, {method:"POST", body, headers:{Accept:"application/json"}});
      if (!response.ok) {setStatus("retry"); return;}
      trackAnalyticsEvent("generate_lead", {form_id:"contact_"+language, form_name:"contact", language});
      form.reset();
      setStatus("success");
    } catch {
      // A network failure can occur even after delivery; never auto-retry.
      setStatus("error");
    } finally {
      active.current = false;
      buttons.forEach(button => {button.disabled = false;});
    }
  }
  return (
    <form action={action} method={method} className={className} onSubmit={onSubmit} data-clarity-mask="true">
      {children}
      <div ref={resultRef} role="status" aria-live="polite" data-contact-status={status} className={status==="idle"?"sr-only":"mt-4 text-sm font-semibold leading-7 text-[#0B3158]"}>
        {status==="idle"?"":copy[language][status]}
      </div>
    </form>
  );
}
