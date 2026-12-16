"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import MenuItemCard from "@/components/menu/MenuItemCard";
import { getAllMenuItems, type MenuItem } from "@/lib/api";
import { MenuCardGridSkeleton } from "@/components/skeletons/PageSkeletons";

// These must match the options in the vendor's Add Menu Item form exactly,
// because the server compares them against the saved category.
const categories = [
  "All",
  "Classic Pizzas",
  "Specialty & Gourmet",
  "Sides",
  "Drinks",
  "Desserts",
];

const BrowseMenu = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "All";

  const [searchInput, setSearchInput] = useState(
    () => searchParams.get("search") || "",
  );
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch menu items whenever search or category changes.
  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getAllMenuItems(search, category);
        setItems(data);
      } catch (error) {
        console.error("Menu fetching error:", error);
        setError("Could not load the menu. Is the server running?");
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, [search, category]);

  // Update URL search parameters.
  const updateFilters = (newSearch: string, newCategory: string) => {
    const params = new URLSearchParams();

    if (newSearch.trim()) {
      params.set("search", newSearch.trim());
    }

    if (newCategory !== "All") {
      params.set("category", newCategory);
    }

    const queryString = params.toString();

    // replace, not push: typing a search would otherwise add one browser
    // history entry per letter.
    router.replace(queryString ? `/menu?${queryString}` : "/menu", {
      scroll: false,
    });
  };

  // Typing only keeps the text in state. The search itself runs on submit,
  // which happens when Enter is pressed inside the input or the Search button
  // beside it is clicked.
  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateFilters(searchInput, category);
  };

  const handleCategory = (value: string) => {
    updateFilters(search, value);
  };

  const clearFilters = () => {
    setSearchInput("");
    router.replace("/menu", { scroll: false });
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-heading text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Browse Menu
      </h1>

      <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
        Everything our vendors are cooking right now.
      </p>

      {/* Search input. A form, so Enter inside the input submits it. */}
      <form onSubmit={handleSearchSubmit} className="mt-8 flex max-w-xl gap-3">
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search pizzas, drinks, desserts..."
          className="flex-1 rounded-xl border border-ink/15 bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
        />
        <button
          type="submit"
          className="shrink-0 rounded-xl bg-linear-to-r from-brand to-brand-dark px-6 py-3 text-sm font-semibold text-white hover:brightness-110"
        >
          Search
        </button>
      </form>

      {/* Category filters */}
      <div className="mt-6">
        <p className="mb-3 text-sm font-semibold text-ink">Categories</p>

        <div className="flex flex-wrap gap-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => handleCategory(item)}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition ${
                category === item
                  ? "border-brand bg-brand text-white"
                  : "border-ink/15 bg-surface text-ink hover:border-brand hover:text-brand"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Results heading */}
      <div className="mt-10 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-ink">
          {category === "All" ? "All Menu Items" : category}
        </h2>

        {(search || category !== "All") && (
          <button
            onClick={clearFilters}
            className="text-sm font-medium text-brand hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Loading state */}
      {loading && (
        <div className="mt-6">
          <MenuCardGridSkeleton count={8} />
        </div>
      )}

      {/* Error state */}
      {error && <p className="mt-8 text-sm text-brand">{error}</p>}

      {/* Empty state */}
      {!loading && !error && items.length === 0 && (
        <p className="mt-8 text-sm text-ink-muted">
          No menu items found. Try another search or category.
        </p>
      )}

      {/* Menu items */}
      {!loading && !error && items.length > 0 && (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <MenuItemCard key={item._id} item={item} variant="customer" />
          ))}
        </div>
      )}
    </div>
  );
};

export default BrowseMenu;
