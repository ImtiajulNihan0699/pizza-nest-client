const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000";

// Asks our own server to check the payment with Stripe, save it in the payment
// collection and switch the vendor over to premium. The route sits behind the
// vendor routes, so it needs the signed-in vendor's session token.
export const checkoutVerify = async (sessionId: string, token: string) => {
  const response = await fetch(
    `${serverUrl}/api/vendor/payments/checkout-verify`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ sessionId }),
    },
  );

  return response.json();
};
