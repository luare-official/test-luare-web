import { CookieSettings } from "@/components/AnalyticsConsent";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="luare-footer">
      <div className="luare-container">
        <div className="luare-footer-main">
          <div>
            <Link href="/" className="luare-footer-logo">
              Luare Consulting
              <small>ACCOUNTING &amp; FINANCE</small>
            </Link>
            <p className="luare-footer-desc">
              外資系・グローバル企業を中心に、会計・財務、監査・税務、
              M&amp;A・Valuation、Global Reportingなどの専門課題を支援します。
            </p>
            <p className="luare-footer-desc mt-4 break-words">株式会社Luare Consulting<br />〒220-0004<br />神奈川県横浜市西区北幸二丁目10番48号 むつみビル3階</p>
          </div>
          <nav className="luare-footer-links" aria-label="Footer navigation">
            <Link href="/">ホーム</Link>
            <Link href="/services">サービス</Link>
            <Link href="/cases">支援事例</Link>
            <Link href="/insights">ブログ</Link>
            <Link href="/pricing">料金</Link>
            <Link href="/about">代表プロフィール</Link>
            <Link href="/for-audit-firms">監査法人・専門家の皆様へ</Link>
            <Link href="/contact">お問い合わせ</Link>
            <Link href="/privacy">プライバシーポリシー</Link>
            <CookieSettings language="ja" />
          </nav>
        </div>
        <div className="luare-footer-copy">© 2026 Luare Consulting</div>
      </div>
    </footer>
  );
}
