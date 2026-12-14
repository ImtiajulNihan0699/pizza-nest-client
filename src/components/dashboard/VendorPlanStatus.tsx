"use client";

import { useEffect, useState } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/toast";
import { getVendorSubscription, type VendorSubscription } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { requireTokenFromClient } from "@/lib/getTokenFromClient";

/**
 * The plan line on the subscription page. It always asks the server, so after
 * a payment is confirmed it shows Premium without the frontend guessing.
 */
const VendorPlanStatus = () => {
  const { data: session, isPending } = useSession();
  const role = session?.user.role;
  // The backend identifies the user from the JWT, but these vendor routes
  // still read the vendor id from the query string or body, so it is sent too.
  const userId = session?.user.id;

  const [plan, setPlan] = useState<VendorSubscription | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      return;
    }

    // The JWT is fetched for this request rather than kept in render state, so
    // an expired one is replaced instead of being sent again.
    requireTokenFromClient()
      .then((token) => getVendorSubscription(token, userId))
      .then((data) => setPlan(data))
      .catch((error) => {
        toast.add({
          title: "Could not load your plan",
          description:
            error instanceof Error ? error.message : "Please try again.",
          type: "error",
        });
      })
      .finally(() => setLoading(false));
  }, [userId]);

  if (isPending || loading) {
    return <Skeleton className="mx-auto mt-6 h-14 w-full max-w-sm rounded-2xl" />;
  }

  if (!userId || role !== "vendor" || !plan) {
    return null;
  }

  return (
    <div className="mx-auto mt-6 max-w-sm rounded-2xl border border-ink/10 bg-surface p-4">
      {plan.premium ? (
        <p className="text-sm font-semibold text-ink">
          You are on the Premium plan, with unlimited menu items.
        </p>
      ) : (
        <p className="text-sm font-semibold text-ink">
          You are on the Free plan: {plan.itemCount} of {plan.limit} menu items
          used.
        </p>
      )}
    </div>
  );
};

export default VendorPlanStatus;
