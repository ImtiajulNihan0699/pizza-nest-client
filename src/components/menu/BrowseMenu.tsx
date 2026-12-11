"use client";

import { useEffect, useState } from "react";

import MenuItemCard from "@/components/menu/MenuItemCard";
import { getAllMenuItems, type MenuItem } from "@/lib/api";

const BrowseMenu = () => {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load every vendor's menu items once, when the page opens.
  useEffect(() => {
    getAllMenuItems()
      .then((data) => setItems(data))
      .catch(() => setError("Could not load the menu. Is the server running?"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-heading text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Browse Menu
      </h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
        Everything our vendors are cooking right now.
      </p>

      {loading && <p className="mt-10 text-sm text-ink-muted">Loading menu...</p>}

      {error && <p className="mt-10 text-sm text-brand">{error}</p>}

      {!loading && !error && items.length === 0 && (
        <p className="mt-10 text-sm text-ink-muted">
          No menu items yet. Vendors can add them from their dashboard.
        </p>
      )}

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <MenuItemCard key={item._id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default BrowseMenu;
