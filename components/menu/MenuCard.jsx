import { Flame } from "lucide-react";
import { Card, CardContent, CardImage } from "@/components/ui/card";
import { cn, formatCurrency } from "@/lib/utils";

/**
 * A single dish card. Pass `categoryName` to show a category label under
 * the dish name — useful when the grid is mixing items from every
 * category (the "All" filter view).
 */
export function MenuCard({ item, categoryName, className = "" }) {
  return (
    <Card hoverable className={cn("flex h-full flex-col overflow-hidden", className)}>
      <div className="relative">
        <CardImage src={item.image} alt={item.name} aspectClassName="aspect-[4/3]" />
        {item.popular && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-primary-foreground">
            <Flame className="h-3 w-3" aria-hidden="true" />
            Popular
          </span>
        )}
      </div>

      <CardContent className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold leading-snug text-foreground">{item.name}</h3>
          <span className="shrink-0 font-display text-lg font-semibold text-primary">{formatCurrency(item.price)}</span>
        </div>

        {categoryName && (
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">{categoryName}</p>
        )}

        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>

        {item.tags?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
