import { ContactPageContent } from "@/components/contact/ContactPageContent";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Contact",
  description: siteConfig.contactPage.subtitle,
  path: "/contact",
  image: siteConfig.contactPage.bannerImage,
});

function buildContactJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${siteConfig.url}/contact/#page`,
        name: `Contact | ${siteConfig.name}`,
        description: siteConfig.contactPage.subtitle,
        url: `${siteConfig.url}/contact`,
        mainEntity: { "@id": `${siteConfig.url}/#restaurant` },
      },
      {
        "@type": "FAQPage",
        mainEntity: siteConfig.contactPage.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Contact", item: `${siteConfig.url}/contact` },
        ],
      },
    ],
  };
}

export default function ContactPage() {
  const contactJsonLd = buildContactJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <ContactPageContent />
    </>
  );
}
