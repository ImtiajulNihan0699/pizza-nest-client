import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";
import { getUserSession } from "@/lib/server";

export async function POST() {
  const userSession = await getUserSession();

  // Nobody is signed in, so there is no account to upgrade after the payment.
  // Checking here also means user.id below is always a string, which is what
  // Stripe metadata accepts.
  if (!userSession) {
    return NextResponse.json(
      { error: "Please sign in before subscribing." },
      { status: 401 },
    );
  }

  try {
    const headersList = await headers();
    const origin = headersList.get("origin");

    // Create Checkout Sessions from body params.
    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          // Provide the exact Price ID (for example, price_1234) of the product you want to sell
          price: "price_1UlpwTPg9OjXGKfQSBe1x0wO",
          quantity: 1,
        },
      ],
      mode: "payment",
      customer_email: userSession.user.email,
      // Anything put here comes back on the session, so the success page knows
      // who paid and which plan they bought.
      metadata: {
        userId: userSession.user.id,
        plan: "unlimited",
      },
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      // Where Stripe sends the vendor if they back out of the payment page.
      cancel_url: `${origin}/dashboard/vendor/subscription`,
      // Provide a name (for example, hosted_web_0001) to label this Checkout integration and measure its conversion independently
      integration_identifier: "pizzanest-checkout_01",
    });
    return NextResponse.redirect(session.url as string, 303);
  } catch (err) {
    const error = err instanceof Error ? err : new Error(String(err));
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
