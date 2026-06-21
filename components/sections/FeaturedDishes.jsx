"use client";

import Image from "next/image";
import { Flame } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { SectionHeader } from "@/components/ui/section-header";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { formatCurrency } from "@/lib/utils";

function getPopularDishes() {
  return siteConfig.menu.categories.flatMap((category) =>
    category.items
      .filter((item) => item.popular)
      .map((item) => ({ ...item, categoryName: category.name }))
  );
}

export function FeaturedDishes() {
  const dishes = getPopularDishes();

  return (
    <section id="featured-dishes" className="section-padding bg-background">
      <Container>
        <SectionHeader
          eyebrow={siteConfig.featuredDishes.eyebrow}
          title={siteConfig.featuredDishes.title}
          subtitle={siteConfig.featuredDishes.subtitle}
        />

        <div className="mt-14">
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={24}
            slidesPerView={1.1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 24 },
              1024: { slidesPerView: 3, spaceBetween: 28 },
            }}
            style={{
              "--swiper-theme-color": "hsl(var(--primary))",
              "--swiper-navigation-size": "20px",
              "--swiper-pagination-bullet-inactive-color": "hsl(var(--muted-foreground))",
              "--swiper-pagination-bullet-inactive-opacity": "0.4",
            }}
            className="!pb-14"
          >
            {dishes.map((dish) => (
              <SwiperSlide key={dish.id}>
                <article className="group h-full overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-premium">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={dish.image}
                      alt={dish.name}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 90vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-white backdrop-blur-sm">
                      <Flame className="h-3 w-3 text-primary" />
                      {dish.categoryName}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-4 p-6">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground">{dish.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{dish.description}</p>
                    </div>
                    <span className="shrink-0 font-display text-lg font-semibold text-primary">
                      {formatCurrency(dish.price)}
                    </span>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="mt-2 flex justify-center">
          <Button href={siteConfig.ctas.menu.href} variant="outline" size="md">
            {siteConfig.ctas.menu.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
