/**
 * Every request that changes data on the PizzaNest server lives here
 * (POST now, PUT / PATCH later). Read-only GET requests go in src/lib/api.ts.
 */

import type { MenuItem } from "@/lib/api";

const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000";

/** What the add-item form sends. The server fills in the rest. */
export type NewMenuItem = {
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
};

/**
 * Adds one menu item for the signed-in vendor.
 * POST /api/vendor/menu
 */
export async function addMenuItem(
  token: string,
  item: NewMenuItem,
): Promise<MenuItem> {
  const response = await fetch(`${serverUrl}/api/vendor/menu`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(item),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || result.error || "Could not add the menu item.");
  }

  return result.data;
}
