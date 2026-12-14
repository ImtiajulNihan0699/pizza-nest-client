"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/toast";
import { setMenuItemStatus } from "@/lib/actions";
import { getMenuItemsForAdmin, type MenuItem } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { requireTokenFromClient } from "@/lib/getTokenFromClient";

const AdminMenuItems = () => {
  const { data: session, isPending } = useSession();
  const role = session?.user.role;
  // Drives the load below: once Better Auth knows who is signed in, fetch.
  const signedIn = Boolean(session?.user);

  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  // The id of the item being approved or rejected right now, so only that
  // row's buttons are disabled.
  const [busyId, setBusyId] = useState("");

  useEffect(() => {
    if (!signedIn) {
      return;
    }

    requireTokenFromClient()
      .then((token) => getMenuItemsForAdmin(token))
      .then((data) => setItems(data))
      .catch((error) => {
        toast.add({
          title: "Could not load the menu items",
          description:
            error instanceof Error ? error.message : "Please try again.",
          type: "error",
        });
      })
      .finally(() => setLoading(false));
  }, [signedIn]);

  const handleStatus = async (
    itemId: string,
    status: "approved" | "rejected",
  ) => {
    setBusyId(itemId);

    try {
      // setMenuItemStatus is a server action and reads the JWT itself.
      await setMenuItemStatus(itemId, status);

      // Update the row in place, so the table matches the server without
      // loading everything again.
      setItems((current) =>
        current.map((item) =>
          item._id === itemId ? { ...item, status } : item,
        ),
      );

      toast.add({
        title: status === "approved" ? "Item approved" : "Item rejected",
        description:
          status === "approved"
            ? "It is now visible on the Browse Menu page."
            : "It will not be shown to customers.",
        type: "success",
      });
    } catch (error) {
      toast.add({
        title: "Could not update the item",
        description:
          error instanceof Error ? error.message : "Please try again.",
        type: "error",
      });
    } finally {
      setBusyId("");
    }
  };

  if (isPending || loading) {
    return <Skeleton className="h-80 w-full rounded-2xl" />;
  }

  if (!signedIn) {
    return (
      <p className="text-sm text-ink-muted">
        Please sign in to manage menu items.
      </p>
    );
  }

  if (role !== "admin") {
    return (
      <p className="text-sm text-ink-muted">
        Only admins can approve menu items.
      </p>
    );
  }

  const pendingCount = items.filter((item) => item.status === "pending").length;

  return (
    <div className="mx-auto w-full max-w-7xl">
      <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
        Manage Menu Items
      </h1>
      <p className="mt-1 text-sm text-ink-muted">
        {items.length} items in total, {pendingCount} waiting for approval
      </p>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-ink/10 bg-surface">
        <table className="w-full min-w-3xl text-left text-sm">
          <thead className="border-b border-ink/10 text-xs uppercase text-ink-muted">
            <tr>
              <th className="px-4 py-3 font-semibold">Item</th>
              <th className="px-4 py-3 font-semibold">Category</th>
              <th className="px-4 py-3 font-semibold">Price</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {items.map((item) => (
              <tr key={item._id} className="border-b border-ink/5 last:border-0">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="relative size-11 shrink-0 overflow-hidden rounded-lg bg-ink/5">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                    <p className="font-semibold text-ink">{item.name}</p>
                  </div>
                </td>

                <td className="px-4 py-3 text-ink-muted capitalize">
                  {item.category}
                </td>

                <td className="px-4 py-3 text-ink">৳{item.price}</td>

                <td className="px-4 py-3">
                  {item.status === "approved" ? (
                    <span className="rounded-full bg-green-50 dark:bg-green-500/150/10 px-2.5 py-1 text-xs font-semibold text-green-700 dark:text-green-400">
                      Approved
                    </span>
                  ) : item.status === "rejected" ? (
                    <span className="rounded-full bg-red-50 dark:bg-red-500/150/10 px-2.5 py-1 text-xs font-semibold text-red-600 dark:text-red-400">
                      Rejected
                    </span>
                  ) : (
                    <span className="rounded-full bg-ink/10 px-2.5 py-1 text-xs font-semibold text-ink-muted">
                      Pending
                    </span>
                  )}
                </td>

                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => handleStatus(item._id, "approved")}
                      disabled={busyId === item._id || item.status === "approved"}
                      className="h-9 rounded-lg bg-linear-to-r from-brand to-ember px-3 text-xs font-semibold text-white hover:brightness-110 disabled:opacity-50"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStatus(item._id, "rejected")}
                      disabled={busyId === item._id || item.status === "rejected"}
                      className="h-9 rounded-lg border border-red-500/40 px-3 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:bg-red-500/150/10 disabled:opacity-50 dark:text-red-400"
                    >
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminMenuItems;
