import Image from "next/image";
import { MenuGrid } from "@/components/menu/MenuGrid";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: siteConfig.menu.title,
  description: siteConfig.menu.subtitle,
  path: "/menu",
  image: siteConfig.menu.bannerImage,
});

function buildMenuJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Menu",
        "@id": `${siteConfig.url}/menu/#menu`,
        name: `${siteConfig.name} Menu`,
        hasMenuSection: siteConfig.menu.categories.map((category) => ({
          "@type": "MenuSection",
          name: category.name,
          description: category.description,
          hasMenuItem: category.items.map((item) => ({
            "@type": "MenuItem",
            name: item.name,
            description: item.description,
            offers: {
              "@type": "Offer",
              price: item.price.toString(),
              priceCurrency: "USD",
            },
          })),
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Menu", item: `${siteConfig.url}/menu` },
        ],
      },
    ],
  };
}

export default function MenuPage() {
  const menuJsonLd = buildMenuJsonLd();

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(menuJsonLd) }} />

      <section className="relative flex h-[40vh] min-h-[320px] items-center justify-center overflow-hidden sm:h-[48vh]">
        <Image
          src={siteConfig.menu.bannerImage}
          alt={siteConfig.menu.bannerImageAlt}
          fill
          sizes="100vw"
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(20,35%,5%)] via-[hsl(20,30%,6%)]/70 to-[hsl(20,30%,6%)]/50" />

        <div className="relative z-10 flex flex-col items-center px-5 text-center">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rotate-45 bg-primary" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/80">{siteConfig.menu.eyebrow}</span>
          </div>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            {siteConfig.menu.title}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">{siteConfig.menu.subtitle}</p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <Container>
          <MenuGrid />
        </Container>
      </section>
    </main>
  );
}
