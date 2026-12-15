import Link from "next/link";
import { io } from "next/cache";
import { redirect } from "next/navigation";

import { stripe } from "@/lib/stripe";
import { checkoutVerify } from "@/lib/payment";
import { getUserSession } from "@/lib/server";
import { getTokenFromServer } from "@/lib/getTokenFromServer";

// This page can only be built after Stripe sends the session id back, so it is
// rendered on request instead of being prerendered.
export const instant = false;

export default async function Success({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;

  if (!session_id) {
    redirect("/dashboard/vendor/subscription");
  }

  // Everything below runs only for a real visit, never while Next.js is
  // building the page. The Stripe library reads the clock to time its own
  // requests, and a clock reading cannot be baked into a prerendered page.
  await io();

  const {status, customer_email, metadata, payment_intent, payment_status} = 
  await stripe.checkout.sessions.retrieve(session_id, {
    expand: ["line_items", "payment_intent"],
  });

  if (status !== "complete" || payment_status !== "paid") {
    console.log(status, payment_status, payment_intent, customer_email, metadata);
    redirect("/dashboard/vendor/subscription");
  }

  // The verify route sits behind the vendor routes, so it needs the signed-in
  // vendor's token.
  const userSession = await getUserSession();

  if (!userSession) {
    redirect("/signin");
  }

  // This page is rendered on the server, so the JWT comes from the session
  // cookie. The backend checks it against /api/auth/jwks.
  const token = await getTokenFromServer();

  if (!token) {
    redirect("/signin");
  }

  // This is the call that saves the payment and turns on premium. Opening this
  // page a second time is fine: the server then answers "already verified".
  const result = await checkoutVerify(session_id, token);

  const isPremium =
    result.success === true || result.message === "Payment already verified";

  return (
    <div className="mx-auto w-full max-w-md p-6 text-center">
      <h1 className="font-heading text-2xl font-bold text-ink">
        Payment received
      </h1>
      {isPremium ? (
        <p className="mt-3 text-sm text-ink-muted">
          Thank you! A confirmation email is on its way to {customer_email}.
          Your vendor account now has unlimited menu items.
        </p>
      ) : (
        <p className="mt-3 text-sm text-ink-muted">
          We took your payment, but could not switch your account over to
          premium: {result.message}. Please contact support.
        </p>
      )}
      <Link
        href="/dashboard/vendor"
        className="mt-6 inline-flex h-11 items-center rounded-xl bg-linear-to-r from-brand to-brand-dark px-6 text-sm font-semibold text-white hover:brightness-110"
      >
        Back to dashboard
      </Link>
    </div>
  );
}
