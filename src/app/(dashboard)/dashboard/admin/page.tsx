
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { requireTokenFromClient } from "@/lib/getTokenFromClient";
import {
  getAllUsers,
  getMenuItemsForAdmin,
  getAdminTransactions,
  type AdminUser,
  type MenuItem,
  type AdminTransaction,
} from "@/lib/api";
import { AdminDashboardSkeleton } from "@/components/skeletons/RouteSkeletons";

export default function AdminDashboardPage() {
  const { data: session, isPending } = useSession();

  const [users, setUsers] = useState<AdminUser[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [transactions, setTransactions] = useState<AdminTransaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadDashboard() {
      try {
        setLoading(true);
        setError("");

        // All three admin routes sit behind verifyToken + verifyRole("admin"),
        // so they need the signed-in admin's JWT.
        const token = await requireTokenFromClient();

        const [usersData, menuData, transactionData] = await Promise.all([
          getAllUsers(token),
          getMenuItemsForAdmin(token),
          getAdminTransactions(token),
        ]);

        if (!ignore) {
          setUsers(usersData);
          setMenuItems(menuData);
          setTransactions(transactionData);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err instanceof Error
              ? err.message
              : "Could not load dashboard data.",
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    if (session?.user) {
      loadDashboard();
    }

    return () => {
      ignore = true;
    };
  }, [session?.user]);

  if (isPending || loading) {
    return <AdminDashboardSkeleton />;
  }

  if (!session?.user) {
    return <div className="p-6">Please log in to access the dashboard.</div>;
  }

  if (session.user.role !== "admin") {
    return <div className="p-6">You are not authorized to access this page.</div>;
  }

  if (error) {
    return (
      <div className="p-6 text-red-600 dark:text-red-400">
        <p>{error}</p>
      </div>
    );
  }

  const totalUsers = users.length;
  const totalVendors = users.filter((user) => user.role === "vendor").length;
  const totalCustomers = users.filter(
    (user) => user.role === "customer",
  ).length;

  const totalMenuItems = menuItems.length;
  const pendingMenuItems = menuItems.filter(
    (item) => item.status === "pending",
  ).length;

  const recentTransactions = transactions.slice(0, 5);

  const stats = [
    {
      title: "Total Users",
      value: totalUsers,
      color: "bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-400",
    },
    {
      title: "Total Vendors",
      value: totalVendors,
      color: "bg-orange-50 dark:bg-orange-500/15 text-orange-700 dark:text-orange-400",
    },
    {
      title: "Total Customers",
      value: totalCustomers,
      color: "bg-green-50 dark:bg-green-500/15 text-green-700 dark:text-green-400",
    },
    {
      title: "Total Menu Items",
      value: totalMenuItems,
      color: "bg-purple-50 dark:bg-purple-500/15 text-purple-700 dark:text-purple-300",
    },
    {
      title: "Pending Approvals",
      value: pendingMenuItems,
      color: "bg-yellow-50 dark:bg-yellow-500/15 text-yellow-700 dark:text-yellow-400",
    },
    {
      title: "Subscription Transactions",
      value: transactions.length,
      color: "bg-red-50 dark:bg-red-500/15 text-red-700 dark:text-red-400",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Admin Overview</h1>
        <p className="mt-1 text-sm text-ink-muted">
          Monitor users, menu items, and vendor subscriptions.
        </p>
      </div>

      {/* Dashboard statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className={`rounded-xl p-5 ${stat.color}`}
          >
            <p className="text-sm font-medium">{stat.title}</p>
            <p className="mt-2 text-3xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="mb-4 text-lg font-semibold">Quick Actions</h2>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/dashboard/admin/users"
            className="rounded-lg bg-brand-dark px-5 py-3 text-sm font-medium text-white hover:brightness-110"
          >
            Manage Users
          </Link>

          <Link
            href="/dashboard/admin/menu-items"
            className="rounded-lg bg-orange-700 px-5 py-3 text-sm font-medium text-white hover:brightness-110"
          >
            Manage Menu Items
          </Link>

          <Link
            href="/dashboard/admin/transactions"
            className="rounded-lg border border-border px-5 py-3 text-sm font-medium hover:bg-muted"
          >
            View Transactions
          </Link>
        </div>
      </div>

      {/* Recent subscription transactions */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">
            Recent Subscription Transactions
          </h2>

          <Link
            href="/dashboard/admin/transactions"
            className="text-sm font-medium text-brand hover:underline"
          >
            View All
          </Link>
        </div>

        {recentTransactions.length === 0 ? (
          <div className="rounded-xl border p-6 text-center text-sm text-ink-muted">
            No subscription transactions found.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="p-4">Vendor</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Payment Status</th>
                  <th className="p-4">Date</th>
                </tr>
              </thead>

              <tbody>
                {recentTransactions.map((transaction) => (
                  <tr key={transaction._id} className="border-t">
                    <td className="p-4 font-medium">
                      {transaction.vendorName}
                    </td>

                    <td className="p-4">
                      {transaction.vendorEmail}
                    </td>

                    <td className="p-4">
                      <span className="rounded-full bg-green-50 dark:bg-green-500/15 px-3 py-1 text-xs font-medium text-green-700 dark:text-green-400">
                        {transaction.payment_status}
                      </span>
                    </td>

                    <td className="p-4">
                      {transaction.payment_date
                        ? new Date(
                            transaction.payment_date,
                          ).toLocaleDateString()
                        : "N/A"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
