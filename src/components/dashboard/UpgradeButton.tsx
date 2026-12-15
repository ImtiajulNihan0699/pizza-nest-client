"use client";

import { useEffect, useState } from "react";

import { toast } from "@/components/ui/toast";
import { startSubscriptionCheckout } from "@/lib/actions";
import { getVendorSubscription } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { requireTokenFromClient } from "@/lib/getTokenFromClient";

/**
 * The Upgrade to Premium button. The server creates the Stripe Checkout
 * Session and answers with a URL; this just sends the vendor there. Premium is
 * never switched on here, only by the server once Stripe confirms the payment.
 *
 * A vendor who already pays sees the button greyed out and reading "Already
 * subscribed", and gets a toast if they click it anyway.
 */
const UpgradeButton = () => {
  const { data: session } = useSession();
  // The backend identifies the vendor from the JWT, but the checkout route
  // still reads the vendor id and email from the body, so both are sent.
  const userId = session?.user.id;
  const email = session?.user.email;

  const [premium, setPremium] = useState(false);
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);

  // The Premium status is read from the server, never guessed here, so an
  // already subscribed vendor cannot be sent to Stripe to pay a second time.
  useEffect(() => {
    if (!userId) {
      return;
    }

    requireTokenFromClient()
      .then((token) => getVendorSubscription(token, userId))
      .then((plan) => setPremium(plan.premium))
      .catch(() => {
        // The plan line above the cards already reports loading problems, so
        // one failed check does not need a second toast here.
      })
      .finally(() => setLoading(false));
  }, [userId]);

  const handleClick = async () => {
    if (!userId || !email) {
      return;
    }

    // Already paying, so there is nothing left to buy.
    if (premium) {
      toast.add({
        title: "You are already subscribed",
        description: "Your vendor account is on the Premium plan already.",
        type: "info",
      });

      return;
    }

    setStarting(true);

    try {
      // startSubscriptionCheckout is a server action: it reads the JWT from
      // the session cookie itself, so no token is passed from the browser.
      const url = await startSubscriptionCheckout(userId, email);

      // A full page move, because Stripe's checkout is not part of this app.
      window.location.href = url;
    } catch (error) {
      toast.add({
        title: "Could not start the checkout",
        description:
          error instanceof Error ? error.message : "Please try again.",
        type: "error",
      });

      setStarting(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      // A real disabled button swallows the click, and then the vendor would
      // get no toast at all. aria-disabled says it does nothing, while the
      // click still arrives so the toast can explain why.
      aria-disabled={premium}
      disabled={loading || starting}
      className={
        premium
          ? "mt-7 h-11 w-full cursor-not-allowed rounded-xl bg-ink/10 text-sm font-semibold text-ink-muted"
          : "mt-7 h-11 w-full rounded-xl bg-linear-to-r from-brand to-brand-dark text-sm font-semibold text-white hover:brightness-110 disabled:opacity-70"
      }
    >
      {premium
        ? "Already subscribed"
        : starting
          ? "Starting checkout..."
          : "Upgrade to Premium"}
    </button>
  );
};

export default UpgradeButton;
