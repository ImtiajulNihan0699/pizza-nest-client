/**
 * Every request that changes data on the PizzaNest server lives here
 * (POST now, PUT / PATCH later). Read-only GET requests go in src/lib/api.ts.
 */
"use server";
import { headers } from "next/headers";
import { ObjectId } from "mongodb";
import { auth, db } from "@/lib/auth";
import { requireTokenFromServer } from "@/lib/getTokenFromServer";

import type { MenuItem } from "@/lib/api";

const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000";

/**
 * Asks the server to start a Stripe Checkout Session and gives back the URL
 * Stripe wants the vendor sent to. The price lives on the server.
 * POST /api/vendor/subscription/checkout
 */
export async function startSubscriptionCheckout(
  vendorId: string,
  email: string,
): Promise<string> {
  // This runs on the server, so the JWT is read from the session cookie here
  // rather than being passed in from the browser.
  const token = await requireTokenFromServer();

  const response = await fetch(`${serverUrl}/api/vendor/subscription/checkout`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    // The route verifies the JWT, but it still reads the vendor id and email
    // from the body rather than from the token's claims, so both are sent.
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
  vendorId: string,
  item: NewMenuItem,
): Promise<AddMenuItemResult> {
  const token = await requireTokenFromServer();

  const response = await fetch(`${serverUrl}/api/vendor/menu`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    // The route verifies the JWT, but still reads vendorId from the body.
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
  itemId: string,
  status: "approved" | "rejected",
): Promise<void> {
  const token = await requireTokenFromServer();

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
  const token = await requireTokenFromServer();

  const response = await fetch(
    `${serverUrl}/api/vendor/menu/${itemId}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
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



/**
 * Creates a customer order after simulated payment.
 * Saves the order directly to MongoDB.
 */
export async function createCustomerOrder(itemId: string) {
  // Verify the logged-in customer.
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    throw new Error("Please log in to place an order.");
  }

  if (session.user.role !== "customer") {
    throw new Error("Only customers can place orders.");
  }

  // Validate the menu item ID.
  if (!ObjectId.isValid(itemId)) {
    throw new Error("Invalid menu item ID.");
  }

  // Get the actual menu item from MongoDB.
  const menuItem = await db.collection("menuItems").findOne({
    _id: new ObjectId(itemId),
    isActive: true,
    status: "approved",
  });

  if (!menuItem) {
    throw new Error("Menu item is unavailable.");
  }

  // Prepare the order.
  const newOrder = {
    customerId: session.user.id,
    customerName: session.user.name,
    customerEmail: session.user.email,

    vendorId: menuItem.vendorId,
    menuItemId: menuItem._id.toString(),

    itemName: menuItem.name,
    itemDescription: menuItem.description,
    itemImage: menuItem.image,
    price: menuItem.price,

    paymentStatus: "paid",
    paymentMethod: "simulated",
    orderStatus: "pending",

    createdAt: new Date(),
  };

  // Save the order.
  const result = await db.collection("orders").insertOne(newOrder);

  return {
    success: true,
    message: "Your order has been placed successfully.",
   data: {
  ...newOrder,
  _id: result.insertedId.toString(),
},
  };
}


/**
 * Approves a pending customer order.
 */
export async function approveCustomerOrder(
  vendorId: string,
  orderId: string,
): Promise<void> {
  const token = await requireTokenFromServer();

  const response = await fetch(
    `${serverUrl}/api/vendor/orders/${orderId}/approve`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ vendorId }),
    },
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Could not approve the order.");
  }
}

/**
 * Rejects a pending customer order.
 */
export async function rejectCustomerOrder(
  vendorId: string,
  orderId: string,
): Promise<void> {
  const token = await requireTokenFromServer();

  const response = await fetch(
    `${serverUrl}/api/vendor/orders/${orderId}/reject`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ vendorId }),
    },
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Could not reject the order.");
  }
}


/**
 * Loads the signed-in user's saved phone and address.
 */
export async function getUserProfile() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    throw new Error("Please sign in to view your profile.");
  }

  const user = await db.collection("user").findOne(
    { _id: new ObjectId(session.user.id) },
    { projection: { phone: 1, address: 1 } },
  );

  if (!user) {
    throw new Error("User profile not found.");
  }

  return {
    phone: user.phone ?? "",
    address: user.address ?? "",
  };
}


/**
 * Updates the signed-in user's phone number and address.
 * The user ID comes from the verified Better Auth session.
 */
export async function updateUserProfile(data: {
  phone: string;
  address: string;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    throw new Error("Please sign in to update your profile.");
  }

  const phone = data.phone.trim();
  const address = data.address.trim();

  if (phone.length > 30) {
    throw new Error("Phone number is too long.");
  }

  if (address.length > 300) {
    throw new Error("Address is too long.");
  }

  const result = await db.collection("user").updateOne(
    { _id: new ObjectId(session.user.id) },
    {
      $set: {
        phone,
        address,
        updatedAt: new Date(),
      },
    },
  );

  if (result.matchedCount === 0) {
    throw new Error("User profile not found.");
  }

  return {
    success: true,
    message: "Profile updated successfully.",
  };
}
