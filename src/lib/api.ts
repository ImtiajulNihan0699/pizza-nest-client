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

export async function getAllMenuItems(
  search = "",
  category = "",
): Promise<MenuItem[]> {
  const params = new URLSearchParams();

  if (search.trim()) {
    params.set("search", search.trim());
  }

  if (category && category !== "All") {
    params.set("category", category);
  }

  const response = await fetch(
    `${serverUrl}/api/customer/menu?${params.toString()}`,
    {
      cache: "no-store",
    },
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Could not load the menu.");
  }

  return result.data;
}


/**
 * Fetch one approved menu item by ID.
 * GET /api/customer/menu/:id
 */
export async function getMenuItemById(
  itemId: string,
): Promise<MenuItem> {
  const response = await fetch(
    `${serverUrl}/api/customer/menu/${itemId}`,
    {
      cache: "no-store",
    },
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Could not load the menu item.",
    );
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
  vendorId: string,
): Promise<VendorSubscription> {
  // TEMPORARY: the server has no authentication right now, so it reads the
  // vendor id from the query string instead of from the session. The token is
  // still sent, so restoring authentication only means deleting the vendorId.
  const response = await fetch(
    `${serverUrl}/api/vendor/subscription?vendorId=${encodeURIComponent(vendorId)}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    },
  );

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
export async function getVendorMenuItems(
  token: string,
  vendorId: string,
): Promise<MenuItem[]> {
  // TEMPORARY: see getVendorSubscription - the vendor id travels in the query
  // string while the server has no authentication.
  const response = await fetch(
    `${serverUrl}/api/vendor/menu?vendorId=${encodeURIComponent(vendorId)}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    },
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || result.error || "Could not load your menu items.");
  }

  return result.data;
}

/**
 * One registered user, as the admin user table shows them.
 * premium and image are missing on older accounts, so both are optional.
 */
export type AdminUser = {
  _id: string;
  name: string;
  email: string;
  role: string;
  premium?: boolean;
  image?: string;
  emailVerified: boolean;
  createdAt: string;
};

/**
 * Every registered user. Admin only, so it needs the admin's session token.
 * GET /api/admin/users
 */
export async function getAllUsers(token: string): Promise<AdminUser[]> {
  const response = await fetch(`${serverUrl}/api/admin/users`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || result.error || "Could not load the users.");
  }

  return result.data;
}

export async function updateUserRole(
  token: string,
  userId: string,
  role: "admin" | "vendor" | "customer",
): Promise<void> {
  const response = await fetch(
    `${serverUrl}/api/admin/users/${userId}/role`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ role }),
    },
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || result.error || "Could not update the user role.",
    );
  }
}
/**
 * Every menu item from every vendor, pending ones included, for the admin
 * approval page.
 * GET /api/admin/menu
 */
export async function getMenuItemsForAdmin(token: string): Promise<MenuItem[]> {
  const response = await fetch(`${serverUrl}/api/admin/menu`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || result.error || "Could not load the menu items.");
  }

  return result.data;
}


/**
 * One vendor subscription transaction.
 */
export type AdminTransaction = {
  _id: string;
  sessionId: string;
  userId: string;
  customer_email: string;
  payment_status: string;
  payment_intent: string;
  payment_date: string;
  vendorName: string;
  vendorEmail: string;
};

/**
 * All vendor subscription transactions.
 * GET /api/admin/transactions
 */
export async function getAdminTransactions(
  token: string,
): Promise<AdminTransaction[]> {
  const response = await fetch(
    `${serverUrl}/api/admin/transactions`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    },
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || result.error || "Could not load transactions.",
    );
  }

  return result.data;
}

export type CustomerOrder = {
  _id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  vendorId: string;
  menuItemId: string;
  itemName: string;
  itemDescription: string;
  itemImage: string;
  price: number;
  paymentStatus: string;
  orderStatus: "pending" | "completed" | "rejected";
  createdAt: string;
};

export async function getCustomerOrders(
  customerId: string,
): Promise<CustomerOrder[]> {
  const response = await fetch(
    `${serverUrl}/api/customer/orders?customerId=${encodeURIComponent(customerId)}`,
    { cache: "no-store" },
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Could not fetch your orders.");
  }

  return result.data;
}


export async function getVendorOrders(
  vendorId: string,
): Promise<CustomerOrder[]> {
  const response = await fetch(
    `${serverUrl}/api/vendor/orders?vendorId=${encodeURIComponent(vendorId)}`,
    { cache: "no-store" },
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Could not fetch vendor orders.");
  }

  return result.data;
}



