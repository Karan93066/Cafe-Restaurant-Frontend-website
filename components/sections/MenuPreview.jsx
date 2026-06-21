"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/section-header";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn, formatCurrency } from "@/lib/utils";
import { getIcon } from "@/lib/icon-map";

export function MenuPreview() {
  const { categories } = siteConfig.menu;
  const [activeId, setActiveId] = useState(categories[0].id);
  const activeCategory = categories.find((category) => category.id === activeId) || categories[0];

  return (
    <section id="menu" className="section-padding bg-card">
      <Container>
        <SectionHeader
          eyebrow={siteConfig.menu.eyebrow}
          title={siteConfig.menu.title}
          subtitle={siteConfig.menu.subtitle}
        />

        <div className="mt-12 flex flex-wrap justify-center gap-2 sm:gap-3">
          {categories.map((category) => {
            const Icon = getIcon(category.icon);
            const isActive = category.id === activeId;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveId(category.id)}
                className={cn(
                  "relative flex items-center gap-2 rounded-md px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition-colors",
                  isActive ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="menu-preview-tab"
                    className="absolute inset-0 rounded-md bg-primary"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <Icon className="relative z-10 h-4 w-4" aria-hidden="true" />
                <span className="relative z-10">{category.name}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          key={activeCategory.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {activeCategory.items.slice(0, 3).map((item) => (
            <div key={item.id} className="flex gap-4 rounded-lg border border-border bg-background p-5">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md">
                <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-foreground">{item.name}</h3>
                  <span className="shrink-0 font-display text-base font-semibold text-primary">
                    {formatCurrency(item.price)}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </motion.div>

        <div className="mt-12 flex justify-center">
          <Button href={siteConfig.ctas.menu.href} variant="primary" size="md">
            {siteConfig.ctas.menu.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
