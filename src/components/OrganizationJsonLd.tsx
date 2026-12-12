// Use the same stable organization identifier on all three homepages.
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://luare-consulting.com/#organization",
  name: "Luare Consulting",
  url: "https://luare-consulting.com/",
};

export default function OrganizationJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
      }}
    />
  );
}
