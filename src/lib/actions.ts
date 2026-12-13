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
export async function startSubscriptionCheckout(
  token: string,
  vendorId: string,
  email: string,
): Promise<string> {
  const response = await fetch(`${serverUrl}/api/vendor/subscription/checkout`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    // TEMPORARY: the server has no authentication right now, so it needs the
    // vendor id and email in the body. The token is still sent, so restoring
    // authentication only means deleting these two fields again.
    body: JSON.stringify({ vendorId, email }),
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
  vendorId: string,
  item: NewMenuItem,
): Promise<AddMenuItemResult> {
  const response = await fetch(`${serverUrl}/api/vendor/menu`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    // TEMPORARY: vendorId travels in the body while the server has no
    // authentication to read it from the session.
    body: JSON.stringify({ ...item, vendorId }),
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

/**
 * Approves or rejects one menu item. Only an approved item appears on the
 * public Browse Menu page.
 * PATCH /api/admin/menu/:id
 */
export async function setMenuItemStatus(
  token: string,
  itemId: string,
  status: "approved" | "rejected",
): Promise<void> {
  const response = await fetch(`${serverUrl}/api/admin/menu/${itemId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || result.error || "Could not update the menu item.",
    );
  }
}


/**
 * Updates an existing menu item belonging to the vendor.
 * PUT /api/vendor/menu/:id
 */
export async function updateMenuItem(
  vendorId: string,
  itemId: string,
  item: NewMenuItem,
): Promise<MenuItem> {
  const response = await fetch(
    `${serverUrl}/api/vendor/menu/${itemId}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ...item, vendorId }),
    },
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || result.error || "Could not update the menu item.",
    );
  }

  return result.data;
}
