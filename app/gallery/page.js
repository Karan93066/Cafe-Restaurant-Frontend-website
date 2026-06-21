import Image from "next/image";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: siteConfig.galleryPage.title,
  description: siteConfig.galleryPage.subtitle,
  path: "/gallery",
  image: siteConfig.galleryPage.bannerImage,
});

function buildGalleryJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ImageGallery",
        "@id": `${siteConfig.url}/gallery/#gallery`,
        name: `${siteConfig.name} Gallery`,
        image: siteConfig.gallery.map((image) => ({
          "@type": "ImageObject",
          contentUrl: image.src,
          description: image.alt,
          width: image.width,
          height: image.height,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Gallery", item: `${siteConfig.url}/gallery` },
        ],
      },
    ],
  };
}

export default function GalleryPage() {
  const galleryJsonLd = buildGalleryJsonLd();

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryJsonLd) }} />

      <section className="relative flex h-[40vh] min-h-[320px] items-center justify-center overflow-hidden sm:h-[48vh]">
        <Image
          src={siteConfig.galleryPage.bannerImage}
          alt={siteConfig.galleryPage.bannerImageAlt}
          fill
          sizes="100vw"
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(20,35%,5%)] via-[hsl(20,30%,6%)]/70 to-[hsl(20,30%,6%)]/50" />

        <div className="relative z-10 flex flex-col items-center px-5 text-center">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rotate-45 bg-primary" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
              {siteConfig.galleryPage.eyebrow}
            </span>
          </div>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            {siteConfig.galleryPage.title}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {siteConfig.galleryPage.subtitle}
          </p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <Container size="lg">
          <GalleryGrid />
        </Container>
      </section>
    </main>
  );
}
