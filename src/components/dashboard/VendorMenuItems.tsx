"use client";

import { useEffect, useState } from "react";

import AddMenuButton from "@/components/dashboard/AddMenuButton";
import MenuItemCard from "@/components/menu/MenuItemCard";
import { toast } from "@/components/ui/toast";
import { getVendorMenuItems, type MenuItem } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { requireTokenFromClient } from "@/lib/getTokenFromClient";
import { MenuCardGridSkeleton } from "@/components/skeletons/PageSkeletons";
import { VendorMenuItemsSkeleton } from "@/components/skeletons/RouteSkeletons";

const VendorMenuItems = () => {
  const { data: session, isPending } = useSession();
  const role = session?.user.role;
  // The backend identifies the user from the JWT, but these vendor routes
  // still read the vendor id from the query string or body, so it is sent too.
  const userId = session?.user.id;

  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Load the vendor's own items as soon as we have their token.
  useEffect(() => {
    if (!userId) {
      return;
    }

    requireTokenFromClient()
      .then((token) => getVendorMenuItems(token, userId))
      .then((data) => setItems(data))
      .catch((error) => {
        toast.add({
          title: "Could not load your menu items",
          description:
            error instanceof Error ? error.message : "Please try again.",
          type: "error",
        });
      })
      .finally(() => setLoading(false));
  }, [userId]);

  if (isPending) {
    return <VendorMenuItemsSkeleton />;
  }

  if (!userId) {
    return (
      <p className="text-sm text-ink-muted">
        Please sign in to see your menu items.
      </p>
    );
  }

  if (role !== "vendor") {
    return (
      <p className="text-sm text-ink-muted">
        Only vendors have their own menu items.
      </p>
    );
  }

  const pendingCount = items.filter((item) => item.status === "pending").length;
  const approvedCount = items.filter(
    (item) => item.status === "approved",
  ).length;

  return (
    <div className="mx-auto w-full max-w-7xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
            My Menu Items
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Everything you have added to PizzaNest.
          </p>
        </div>

        <AddMenuButton className="rounded-xl bg-linear-to-r from-brand to-brand-dark px-4 py-2 text-sm font-semibold text-white hover:brightness-110">
          Add New Item
        </AddMenuButton>
      </div>

      {/* Quick counts, so the page says something useful at a glance. */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-ink/10 bg-surface p-4 shadow-sm">
          <p className="text-xs font-medium uppercase text-ink-muted">Total</p>
          <p className="mt-1 font-heading text-2xl font-bold text-ink">
            {items.length}
          </p>
        </div>
        <div className="rounded-2xl border border-ink/10 bg-surface p-4 shadow-sm">
          <p className="text-xs font-medium uppercase text-ink-muted">
            Pending
          </p>
          <p className="mt-1 font-heading text-2xl font-bold text-ink">
            {pendingCount}
          </p>
        </div>
        <div className="rounded-2xl border border-ink/10 bg-surface p-4 shadow-sm">
          <p className="text-xs font-medium uppercase text-ink-muted">
            Approved
          </p>
          <p className="mt-1 font-heading text-2xl font-bold text-ink">
            {approvedCount}
          </p>
        </div>
      </div>

      {loading && (
        <div className="mt-8">
          <MenuCardGridSkeleton
            count={3}
            className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
          />
        </div>
      )}

      {!loading && items.length === 0 && (
        <div className="mt-8 rounded-2xl border border-dashed border-ink/20 bg-surface p-10 text-center">
          <p className="font-heading text-lg font-semibold text-ink">
            No menu items yet
          </p>
          <p className="mt-2 text-sm text-ink-muted">
            Add your first item and it will show up here.
          </p>
          <AddMenuButton className="mt-5 inline-block rounded-xl bg-linear-to-r from-brand to-brand-dark px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110">
            Add Menu Item
          </AddMenuButton>
        </div>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <MenuItemCard key={item._id} item={item} variant="vendor" />
        ))}
      </div>
    </div>
  );
};

export default VendorMenuItems;
