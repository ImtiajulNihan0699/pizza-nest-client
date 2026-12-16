
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { useSession } from "@/lib/auth-client";
import { requireTokenFromClient } from "@/lib/getTokenFromClient";
import { VendorDashboardSkeleton } from "@/components/skeletons/RouteSkeletons";
import {
  getVendorOrders,
  type CustomerOrder,
} from "@/lib/api";

export default function VendorDashboardPage() {
  const { data: session, isPending } = useSession();

  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const vendorId = session?.user?.id;

  useEffect(() => {
    if (isPending || !vendorId) return;

    let ignore = false;

    const loadDashboard = async () => {
      try {
        const token = await requireTokenFromClient();

        const data = await getVendorOrders(token, vendorId);

        if (!ignore) {
          setOrders(data);
          setError("");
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
    };

    loadDashboard();

    return () => {
      ignore = true;
    };
  }, [isPending, vendorId]);

  if (isPending) {
    return <VendorDashboardSkeleton />;
  }

  if (!vendorId) {
    return <p className="p-6">Please log in to view your dashboard.</p>;
  }

  if (loading) {
    return <VendorDashboardSkeleton />;
  }

  if (error) {
    return <p className="p-6 text-red-600 dark:text-red-400">{error}</p>;
  }

  const totalOrders = orders.length;
  const pendingOrders = orders.filter(
    (order) => order.orderStatus === "pending",
  ).length;
  const completedOrders = orders.filter(
    (order) => order.orderStatus === "completed",
  ).length;
  const rejectedOrders = orders.filter(
    (order) => order.orderStatus === "rejected",
  ).length;

  const recentOrders = orders.slice(0, 5);

  const statistics = [
    {
      title: "Total Orders",
      value: totalOrders,
      color: "text-blue-600 dark:text-blue-400",
      background: "bg-blue-50 dark:bg-blue-500/15",
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      color: "text-orange-600 dark:text-orange-400",
      background: "bg-orange-50 dark:bg-orange-500/15",
    },
    {
      title: "Completed Orders",
      value: completedOrders,
      color: "text-green-600 dark:text-green-400",
      background: "bg-green-50 dark:bg-green-500/15",
    },
    {
      title: "Rejected Orders",
      value: rejectedOrders,
      color: "text-red-600 dark:text-red-400",
      background: "bg-red-50 dark:bg-red-500/15",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome section */}
      <div>
        <h1 className="text-2xl font-bold text-ink">
          Welcome, {session?.user?.name || "Vendor"}!
        </h1>

        <p className="mt-2 text-sm text-ink-muted">
          Here&apos;s an overview of your restaurant orders.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((stat) => (
          <div
            key={stat.title}
            className="rounded-xl border bg-surface p-5"
          >
            <p className="text-sm text-ink-muted">
              {stat.title}
            </p>

            <h2
              className={`mt-3 text-3xl font-bold ${stat.color}`}
            >
              {stat.value}
            </h2>
          </div>
        ))}
      </div>

      {/* Recent orders */}
      <div className="rounded-xl border bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b p-5">
          <div>
            <h2 className="text-lg font-semibold text-ink">
              Recent Orders
            </h2>

            <p className="mt-1 text-sm text-ink-muted">
              Your latest customer orders.
            </p>
          </div>

          <Link
            href="/dashboard/vendor/orders"
            className="text-sm font-medium text-primary hover:underline"
          >
            View All Orders
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <div className="p-8 text-center">
            <p className="font-medium">No orders yet</p>
            <p className="mt-2 text-sm text-ink-muted">
              Your customer orders will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-muted/50">
                <tr>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Menu Item</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Date</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => (
                  <tr
                    key={order._id}
                    className="border-b last:border-0"
                  >
                    <td className="p-4 font-medium">
                      {order.customerName}
                    </td>

                    <td className="p-4">
                      {order.itemName}
                    </td>

                    <td className="p-4 font-medium">
                      ৳{order.price}
                    </td>

                    <td className="p-4">
                      {order.orderStatus === "completed" ? (
                        <span className="font-medium text-green-600 dark:text-green-400">
                          Completed
                        </span>
                      ) : order.orderStatus === "rejected" ? (
                        <span className="font-medium text-red-600 dark:text-red-400">
                          Rejected
                        </span>
                      ) : (
                        <span className="font-medium text-orange-600 dark:text-orange-400">
                          Pending
                        </span>
                      )}
                    </td>

                    <td className="whitespace-nowrap p-4">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick links */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-ink">
          Quick Actions
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            href="/dashboard/vendor/menu-items"
            className="rounded-xl border bg-surface p-5 transition hover:shadow-md"
          >
            <h3 className="font-semibold">Manage Menu Items</h3>
            <p className="mt-2 text-sm text-ink-muted">
              View, edit, and manage your menu.
            </p>
          </Link>

          <Link
            href="/dashboard/vendor/add-menu"
            className="rounded-xl border bg-surface p-5 transition hover:shadow-md"
          >
            <h3 className="font-semibold">Add Menu Item</h3>
            <p className="mt-2 text-sm text-ink-muted">
              Add a new item to your restaurant menu.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
