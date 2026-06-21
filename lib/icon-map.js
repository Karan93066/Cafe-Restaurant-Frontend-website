import { CakeSlice, ChefHat, Coffee, Flame, Leaf, Soup, UtensilsCrossed, Wine } from "lucide-react";

/**
 * Maps the icon name strings stored in config/site.js (e.g. "Flame") to
 * actual lucide-react components, so content data never has to import
 * React components directly.
 */
export const iconMap = {
  Flame,
  Leaf,
  ChefHat,
  Coffee,
  Soup,
  CakeSlice,
  Wine,
};

export function getIcon(name, fallback = UtensilsCrossed) {
  return iconMap[name] || fallback;
}
