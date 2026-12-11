import Image from "next/image";

import type { MenuItem } from "@/lib/api";

/** One pizza card. Used by the Browse Menu page and the vendor's own list. */
const MenuItemCard = ({ item }: { item: MenuItem }) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-surface shadow-sm transition-shadow hover:shadow-md">
      <div className="relative h-44 w-full bg-ink/5">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-lg font-semibold text-ink">
            {item.name}
          </h3>
          <span className="shrink-0 rounded-full bg-brand/10 px-3 py-1 text-sm font-semibold text-brand">
            ৳{item.price}
          </span>
        </div>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-muted">
          {item.description}
        </p>

        <div className="mt-3 flex items-center gap-2 text-xs text-ink-muted">
          <span>{item.category}</span>
          <span>·</span>
          <span className="capitalize">{item.status}</span>
        </div>
      </div>
    </div>
  );
};

export default MenuItemCard;
