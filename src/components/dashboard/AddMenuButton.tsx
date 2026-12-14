"use client";

import { useRouter } from "next/navigation";
import { useState, type ComponentProps } from "react";

import { toast } from "@/components/ui/toast";
import { getVendorSubscription } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { requireTokenFromClient } from "@/lib/getTokenFromClient";

/**
 * The one "Add Menu" button for the whole vendor dashboard.
 *
 * It asks the server about the vendor's plan first, and only then decides
 * where to go: the add item page for premium vendors and free vendors with
 * room left, the subscription page for everyone else. Use this instead of a
 * plain <Link> for every add menu entry point, so the rule lives in one file.
 */
const AddMenuButton = ({ children, ...props }: ComponentProps<"button">) => {
  const router = useRouter();
  const { data: session } = useSession();
  // The backend identifies the user from the JWT, but these vendor routes
  // still read the vendor id from the query string or body, so it is sent too.
  const userId = session?.user.id;

  const [checking, setChecking] = useState(false);

  const handleClick = async () => {
    if (!userId) {
      return;
    }

    setChecking(true);

    try {
      const token = await requireTokenFromClient();

      const plan = await getVendorSubscription(token, userId);

      if (plan.canAddItem) {
        router.push("/dashboard/vendor/add-item");
        return;
      }

      toast.add({
        title: "Free plan limit reached",
        description:
          "You have reached your free plan limit. Please upgrade to Premium to add more menu items.",
        type: "error",
      });

      router.push("/dashboard/vendor/subscription");
    } catch (error) {
      toast.add({
        title: "Could not check your plan",
        description:
          error instanceof Error ? error.message : "Please try again.",
        type: "error",
      });
    } finally {
      setChecking(false);
    }
  };

  return (
    // props comes first so our own onClick is the one that runs, while any
    // styling or tooltip props passed in are kept.
    <button {...props} type="button" onClick={handleClick} disabled={checking}>
      {children}
    </button>
  );
};

export default AddMenuButton;
