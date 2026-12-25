import { site } from "@/config/site";

/**
 * Hotel details for search engines. Left out while `site.isDemo` is true, so a
 * fictional resort is never offered to search engines as a real one.
 */
export function StructuredData() {
  if (site.isDemo) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: site.name,
    description: site.description,
    url: site.url,
    image: `${site.url}/og.jpg`,
    telephone: site.contact.phone,
    email: site.contact.email,
    address: site.contact.address.join(", "),
    currenciesAccepted: site.commerce.currency,
    sameAs: site.social.map((profile) => profile.href),
  };
  return (
    <script
      type="application/ld+json"
      // "<" is escaped so no text from the config can close the script element.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
