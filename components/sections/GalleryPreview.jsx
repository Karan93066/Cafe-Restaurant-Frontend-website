"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Lightbox } from "@/components/ui/lightbox";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";

export function GalleryPreview() {
  const previewImages = siteConfig.gallery.slice(0, 8);
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="gallery" className="section-padding bg-background">
      <Container size="lg">
        <SectionHeader
          eyebrow={siteConfig.galleryPreview.eyebrow}
          title={siteConfig.galleryPreview.title}
          subtitle={siteConfig.galleryPreview.subtitle}
        />

        <StaggerGroup
          staggerDelay={0.08}
          initialDelay={0.1}
          className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
        >
          {previewImages.map((image, index) => (
            <StaggerItem key={image.id} variant="scaleIn">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Open image ${index + 1} of ${previewImages.length}`}
                className="group relative block aspect-square w-full overflow-hidden rounded-lg"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 25vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/40">
                  <Expand className="h-6 w-6 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </span>
              </button>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="mt-12 flex justify-center">
          <Button href={siteConfig.ctas.gallery.href} variant="outline" size="md">
            {siteConfig.ctas.gallery.label}
          </Button>
        </div>
      </Container>

      <Lightbox
        images={previewImages}
        initialIndex={activeIndex ?? 0}
        isOpen={activeIndex !== null}
        onClose={() => setActiveIndex(null)}
      />
    </section>
  );
}
