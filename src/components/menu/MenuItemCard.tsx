
"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { useSession } from "@/lib/auth-client";
import { toast } from "@/components/ui/toast";

import type { MenuItem } from "@/lib/api";
import EditMenuItemDialog from "./EditMenuItemDialog";
import DeleteMenuItemDialog from "./DeleteMenuItemDialog";
import MenuItemDetailsDialog from "./MenuItemDetailsDialog";

type MenuItemCardProps = {
  item: MenuItem;
  variant: "customer" | "vendor";
};

const MenuItemCard = ({ item, variant }: MenuItemCardProps) => {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const { data: session, isPending } = useSession();
  const router = useRouter();

  const handleSeeDetails = () => {
    if (isPending) return;

    if (!session?.user) {
      toast.add({
        title: "Sign in required",
        description:
          "Please sign in or create an account before viewing item details.",
        type: "error",
      });

      router.push("/signin");
      return;
    }

    setIsDetailsOpen(true);
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-surface shadow-sm transition-shadow hover:shadow-md">
      <div className="relative h-44 w-full shrink-0 bg-ink/5">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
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

        {/* Conditional actions */}
        <div className="mt-auto flex gap-2 pt-4">
          {variant === "vendor" ? (
            <>
              <button
                type="button"
                onClick={() => setIsEditOpen(true)}
                className="flex-1 rounded-lg border border-ink/20 px-4 py-2 text-sm font-medium text-ink hover:bg-ink/5"
              >
                Edit
              </button>

              <button
                type="button"
                onClick={() => setIsDeleteOpen(true)}
                className="flex-1 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
              >
                Delete
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleSeeDetails}
              disabled={isPending}
              className="w-full rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              See Details
            </button>
          )}
        </div>
      </div>

      {/* Vendor dialogs */}
      {variant === "vendor" && (
        <>
          <EditMenuItemDialog
            item={item}
            open={isEditOpen}
            onOpenChange={setIsEditOpen}
            onUpdated={() => window.location.reload()}
          />

          <DeleteMenuItemDialog
            item={item}
            open={isDeleteOpen}
            onOpenChange={setIsDeleteOpen}
            onDeleted={() => window.location.reload()}
          />
        </>
      )}

      {/* Customer details dialog */}
      {variant === "customer" && (
        <MenuItemDetailsDialog
          item={item}
          open={isDetailsOpen}
          onOpenChange={setIsDetailsOpen}
        />
      )}
    </div>
  );
};

export default MenuItemCard;
