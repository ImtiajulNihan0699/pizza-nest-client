import { Check } from "lucide-react";

import UpgradeButton from "@/components/dashboard/UpgradeButton";
import VendorPlanStatus from "@/components/dashboard/VendorPlanStatus";

export default function SubscriptionPage() {
  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="text-center">
        <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
          Subscription
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
          Start free with three menu items, or go unlimited when your restaurant
          grows.
        </p>

        {/* Reads the real plan from the server on every visit. */}
        <VendorPlanStatus />
      </div>

      {/* One card per row on phones, side by side from the medium screen up. */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {/* Free plan - no button, this is what every vendor starts on. */}
        <div className="flex flex-col rounded-2xl border border-ink/10 bg-surface p-6 shadow-sm sm:p-7">
          <span className="inline-block rounded-full bg-ink/5 px-3 py-1 text-xs font-semibold text-ink-muted">
            Free forever
          </span>

          <h2 className="mt-4 font-heading text-xl font-bold text-ink">
            Starter
          </h2>

          <p className="mt-3">
            <span className="font-heading text-4xl font-bold text-ink">$0</span>
            <span className="ml-1 text-sm text-ink-muted">/ month</span>
          </p>

          <p className="mt-3 text-sm text-ink-muted">
            Everything you need to put your first pizzas on PizzaNest.
          </p>

          <ul className="mt-6 space-y-3 text-sm text-ink">
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-brand" />
              Up to 3 menu items
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-brand" />
              Receive and manage customer orders
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-brand" />
              Your items listed on Browse Menu
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-brand" />
              Vendor dashboard and order history
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-brand" />
              Email support
            </li>
          </ul>
        </div>

        {/* Paid plan - highlighted, with the subscribe button at the bottom. */}
        <div className="flex flex-col rounded-2xl border-2 border-brand bg-surface p-6 shadow-md sm:p-7">
          <span className="inline-block rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
            Recommended
          </span>

          <h2 className="mt-4 font-heading text-xl font-bold text-ink">
            Unlimited
          </h2>

          <p className="mt-3">
            <span className="font-heading text-4xl font-bold text-ink">
              $50
            </span>
            <span className="ml-1 text-sm text-ink-muted">/ month</span>
          </p>

          <p className="mt-3 text-sm text-ink-muted">
            For restaurants with a full menu and a steady stream of orders.
          </p>

          <ul className="mt-6 grow space-y-3 text-sm text-ink">
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-brand" />
              Unlimited menu items
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-brand" />
              Everything in the Starter plan
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-brand" />
              Featured placement on Browse Menu
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-brand" />
              Sales and order analytics
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-brand" />
              Priority support, cancel anytime
            </li>
          </ul>
          {/* Posting this form hits the route that creates the Stripe
              Checkout session and redirects the vendor to Stripe. */}
          <UpgradeButton />

          <p className="mt-3 text-center text-xs text-ink-muted">
            Secure payment with Stripe.
          </p>
        </div>
      </div>
    </div>
  );
}
