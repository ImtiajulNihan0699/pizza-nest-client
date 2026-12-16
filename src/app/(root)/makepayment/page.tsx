
"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";

import { createCustomerOrder } from "@/lib/actions";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";

import {
  getMenuItemById,
  type MenuItem,
} from "@/lib/api";
import { MakePaymentSkeleton } from "@/components/skeletons/RouteSkeletons";

const PaymentContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const itemId = searchParams.get("itemId");

  const [item, setItem] = useState<MenuItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [isPaying, setIsPaying] = useState(false);

  useEffect(() => {
    const fetchItem = async () => {
      if (!itemId) {
        setError("No menu item was selected.");
        setLoading(false);
        return;
      }

      try {
        const data = await getMenuItemById(itemId);
        setItem(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Could not load the menu item.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [itemId]);

  const handlePayment = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const cleanCardNumber = cardNumber.replace(/\s/g, "");

    if (!cardName.trim() || !expiry.trim() || !cvv.trim()) {
      toast.add({
        title: "Missing information",
        description: "Please complete all payment fields.",
        type: "error",
      });
      return;
    }

    if (cleanCardNumber !== "4242424242424242") {
      toast.add({
        title: "Payment failed",
        description: "Use the test card number 4242 4242 4242 4242.",
        type: "error",
      });
      return;
    }

    if (
      !/^\d{2}\/\d{2}$/.test(expiry) ||
      !/^\d{3,4}$/.test(cvv)
    ) {
      toast.add({
        title: "Invalid card details",
        description: "Check your expiry date and CVV.",
        type: "error",
      });
      return;
    }

    if (!item) {
      toast.add({
        title: "Order failed",
        description: "Menu item not found.",
        type: "error",
      });
      return;
    }

    try {
      setIsPaying(true);

      await createCustomerOrder(item._id);

      toast.add({
        title: "Payment successful",
        description: "Your order has been placed successfully.",
        type: "success",
      });

      router.push("/dashboard/customer/orders");
    } catch (error) {
      toast.add({
        title: "Order failed",
        description:
          error instanceof Error
            ? error.message
            : "Could not place your order.",
        type: "error",
      });
    } finally {
      setIsPaying(false);
    }
  };

  if (loading) {
    return <MakePaymentSkeleton />;
  }

  if (error || !item) {
    return (
      <p className="p-8 text-center text-red-600 dark:text-red-400">
        {error || "Menu item not found."}
      </p>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-bold text-ink">
        Complete Your Order
      </h1>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Selected Menu Item */}
        <div className="overflow-hidden rounded-2xl border bg-surface shadow-sm">
          <div className="relative h-64 w-full">
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="space-y-3 p-5">
            <h2 className="text-2xl font-semibold text-ink">
              {item.name}
            </h2>

            <p className="text-sm text-ink-muted">
              {item.description}
            </p>

            <p className="text-sm text-ink-muted">
              Category: {item.category}
            </p>

            <div className="border-t pt-4">
              <p className="text-lg font-bold text-brand">
                Total: ৳{item.price}
              </p>
            </div>
          </div>
        </div>

        {/* Payment Form */}
        <div className="rounded-2xl border bg-surface p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-ink">
            Payment Information
          </h2>

          <p className="mt-2 text-sm text-ink-muted">
            Use the test card details to simulate a payment.
          </p>

          <form onSubmit={handlePayment} className="mt-6 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Cardholder Name
              </label>
              <Input
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                placeholder="Name on card"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Card Number
              </label>
              <Input
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                placeholder="4242 4242 4242 4242"
                maxLength={19}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Expiry Date
                </label>
                <Input
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  placeholder="MM/YY"
                  maxLength={5}
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  CVV
                </label>
                <Input
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value)}
                  placeholder="123"
                  maxLength={4}
                  required
                />
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="mb-4 flex justify-between font-semibold">
                <span>Total Amount</span>
                <span className="text-brand">৳{item.price}</span>
              </div>

              <button
                type="submit"
                disabled={isPaying}
                className="w-full rounded-lg bg-brand px-4 py-3 font-semibold text-white hover:opacity-90 disabled:opacity-50"
              >
                {isPaying ? "Processing..." : `Pay ৳${item.price}`}
              </button>
            </div>
          </form>

          <p className="mt-4 text-xs text-ink-muted">
            Demo only. No real payment will be processed.
          </p>
        </div>
      </div>
    </main>
  );
};

export default function MakePaymentPage() {
  return (
    <Suspense fallback={<MakePaymentSkeleton />}>
      <PaymentContent />
    </Suspense>
  );
}
