/**
 * Every GET request to the PizzaNest server lives here.
 * Requests that change data (POST / PUT) go in src/lib/actions.ts instead.
 */

const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000";

/** One menu item, exactly as the server stores it. */
export type MenuItem = {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  vendorId: string;
  status: string;
  isActive: boolean;
  createdAt: string;
};

/**
 * Every item from every vendor. Used by the public Browse Menu page.
 * GET /api/customer/menu
 */
export async function getAllMenuItems(): Promise<MenuItem[]> {
  const response = await fetch(`${serverUrl}/api/customer/menu`, {
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Could not load the menu.");
  }

  return result.data;
}

/** The vendor's plan, counted on the server so it cannot be faked here. */
export type VendorSubscription = {
  premium: boolean;
  itemCount: number;
  limit: number;
  canAddItem: boolean;
};

/**
 * Whether this vendor may add another item, and how many they already have.
 * GET /api/vendor/subscription
 */
export async function getVendorSubscription(
  token: string,
): Promise<VendorSubscription> {
  const response = await fetch(`${serverUrl}/api/vendor/subscription`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || result.error || "Could not check your plan.",
    );
  }

  return result.data;
}

/**
 * Only the signed-in vendor's own items, so it needs their session token.
 * GET /api/vendor/menu
 */
export async function getVendorMenuItems(token: string): Promise<MenuItem[]> {
  const response = await fetch(`${serverUrl}/api/vendor/menu`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || result.error || "Could not load your menu items.");
  }

  return result.data;
}
