"use client";

import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { SectionHeader } from "@/components/ui/section-header";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

function StarRating({ rating }) {
  return (
    <div
      className="flex items-center gap-1"
      role="img"
      aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => {
        const filled = index < Math.round(rating);
        return (
          <Star
            key={index}
            className={
              filled
                ? "h-4 w-4 fill-primary text-primary"
                : "h-4 w-4 fill-transparent text-secondary-foreground/25"
            }
          />
        );
      })}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-secondary">
      <Container size="sm">
        <SectionHeader
          eyebrow={siteConfig.testimonialsSection.eyebrow}
          title={siteConfig.testimonialsSection.title}
          subtitle={siteConfig.testimonialsSection.subtitle}
          tone="inverted"
        />

        <div className="mt-14">
          <Swiper
            modules={[Autoplay, Pagination]}
            slidesPerView={1}
            spaceBetween={24}
            pagination={{ clickable: true }}
            autoplay={{ delay: 6000, disableOnInteraction: false }}
            loop
            style={{
              "--swiper-theme-color": "hsl(var(--primary))",
              "--swiper-pagination-bullet-inactive-color":
                "hsl(var(--secondary-foreground))",
              "--swiper-pagination-bullet-inactive-opacity": "0.35",
            }}
            className="!pb-12">
            {siteConfig.testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="mx-auto flex max-w-2xl flex-col items-center px-4 text-center">
                  <Quote className="h-8 w-8 text-primary" aria-hidden="true" />
                  <p className="mt-6 font-display text-xl font-medium leading-relaxed text-secondary-foreground sm:text-2xl">
                    &quot;{testimonial.comment}&quot;
                  </p>
                  <div className="mt-6">
                    <StarRating rating={testimonial.rating} />
                  </div>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-semibold text-secondary-foreground">
                        {testimonial.name}
                      </p>
                      <p className="text-xs uppercase tracking-[0.15em] text-secondary-foreground/60">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </section>
  );
}
