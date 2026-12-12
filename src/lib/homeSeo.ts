import type { Metadata } from "next";

const origin = "https://luare-consulting.com";
const homeUrls = {
  ja: origin + "/",
  en: origin + "/en",
  "zh-CN": origin + "/zh",
} as const;

export function homeAlternates(locale: keyof typeof homeUrls): NonNullable<Metadata["alternates"]> {
  return {
    canonical: homeUrls[locale],
    languages: {
      ja: homeUrls.ja,
      en: homeUrls.en,
      "zh-CN": homeUrls["zh-CN"],
      "x-default": homeUrls.ja,
    },
  };
}
