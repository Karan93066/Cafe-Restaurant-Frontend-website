"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MenuFilter } from "@/components/menu/MenuFilter";
import { MenuCard } from "@/components/menu/MenuCard";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

/**
 * Owns all menu-browsing state (active category, search query, active
 * dietary tags), derives the filtered item list, and renders the
 * MenuFilter controls above a responsive grid of MenuCards.
 */
export function MenuGrid() {
  const { categories } = siteConfig.menu;
  const shouldReduceMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTags, setActiveTags] = useState([]);

  const allItems = useMemo(
    () =>
      categories.flatMap((category) =>
        category.items.map((item) => ({ ...item, categoryId: category.id, categoryName: category.name }))
      ),
    [categories]
  );

  const availableTags = useMemo(() => {
    const tagSet = new Set();
    allItems.forEach((item) => item.tags.forEach((tag) => tagSet.add(tag)));
    return [...tagSet].sort();
  }, [allItems]);

  const filterCategories = useMemo(
    () => [{ id: "all", name: "All", icon: null }, ...categories.map((category) => ({ id: category.id, name: category.name, icon: category.icon }))],
    [categories]
  );

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return allItems.filter((item) => {
      const matchesCategory = activeCategory === "all" || item.categoryId === activeCategory;
      const matchesSearch =
        !query || item.name.toLowerCase().includes(query) || item.description.toLowerCase().includes(query);
      const matchesTags = activeTags.length === 0 || activeTags.every((tag) => item.tags.includes(tag));
      return matchesCategory && matchesSearch && matchesTags;
    });
  }, [allItems, activeCategory, searchQuery, activeTags]);

  const toggleTag = (tag) => {
    setActiveTags((previous) => (previous.includes(tag) ? previous.filter((current) => current !== tag) : [...previous, tag]));
  };

  const clearFilters = () => {
    setActiveCategory("all");
    setSearchQuery("");
    setActiveTags([]);
  };

  const hasActiveFilters = activeCategory !== "all" || searchQuery.trim() !== "" || activeTags.length > 0;
  const filterKey = `${activeCategory}-${searchQuery}-${activeTags.join(",")}`;

  return (
    <div>
      <MenuFilter
        categories={filterCategories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        availableTags={availableTags}
        activeTags={activeTags}
        onTagToggle={toggleTag}
        resultCount={filteredItems.length}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={clearFilters}
      />

      {filteredItems.length === 0 ? (
        <div className="mt-16 flex flex-col items-center text-center">
          <p className="font-display text-xl text-foreground">No dishes match those filters.</p>
          <p className="mt-2 text-sm text-muted-foreground">Try a different search term or clear your filters.</p>
          <div className="mt-6">
            <Button variant="outline" size="md" onClick={clearFilters}>
              Clear Filters
            </Button>
          </div>
        </div>
      ) : (
        <motion.div
          key={filterKey}
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3"
        >
          {filteredItems.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
              categoryName={activeCategory === "all" ? item.categoryName : undefined}
            />
          ))}
        </motion.div>
      )}
    </div>
  );
}
