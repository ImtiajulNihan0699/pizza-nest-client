/**
 * Every request that changes data on the PizzaNest server lives here
 * (POST now, PUT / PATCH later). Read-only GET requests go in src/lib/api.ts.
 */

import type { MenuItem } from "@/lib/api";

const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000";

/**
 * Asks the server to start a Stripe Checkout Session and gives back the URL
 * Stripe wants the vendor sent to. The price lives on the server.
 * POST /api/vendor/subscription/checkout
 */
export async function startSubscriptionCheckout(token: string): Promise<string> {
  const response = await fetch(`${serverUrl}/api/vendor/subscription/checkout`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || result.error || "Could not start the checkout.",
    );
  }

  return result.data.url;
}

/** What the add-item form sends. The server fills in the rest. */
export type NewMenuItem = {
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
};

/** What the server says back. upgradeRequired means the free plan is full. */
export type AddMenuItemResult = {
  upgradeRequired: boolean;
  message: string;
  item: MenuItem | null;
};

/**
 * Adds one menu item for the signed-in vendor.
 * POST /api/vendor/menu
 */
export async function addMenuItem(
  token: string,
  item: NewMenuItem,
): Promise<AddMenuItemResult> {
  const response = await fetch(`${serverUrl}/api/vendor/menu`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(item),
  });

  const result = await response.json();

  // A full free plan is a normal answer, not a crash, so it is returned
  // instead of thrown. The form sends the vendor to the subscription page.
  if (result.upgradeRequired) {
    return {
      upgradeRequired: true,
      message:
        result.message ||
        "You have reached your free plan limit. Please upgrade to Premium to add more menu items.",
      item: null,
    };
  }

  if (!response.ok) {
    throw new Error(result.message || result.error || "Could not add the menu item.");
  }

  return {
    upgradeRequired: false,
    message: result.message || "",
    item: result.data,
  };
}
