
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { useSession } from "@/lib/auth-client";
import { requireTokenFromClient } from "@/lib/getTokenFromClient";
import { CustomerDashboardSkeleton } from "@/components/skeletons/RouteSkeletons";
import {
  getCustomerOrders,
  type CustomerOrder,
} from "@/lib/api";

export default function CustomerDashboardPage() {
  const { data: session, isPending } = useSession();

  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const customerId = session?.user?.id;

  useEffect(() => {
    if (isPending || !customerId) return;

    let ignore = false;

    const loadDashboard = async () => {
      try {
        const token = await requireTokenFromClient();

        const data = await getCustomerOrders(token, customerId);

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
  }, [isPending, customerId]);

  if (isPending) {
    return <CustomerDashboardSkeleton />;
  }

  if (!customerId) {
    return <p className="p-6">Please log in to view your dashboard.</p>;
  }

  if (loading) {
    return <CustomerDashboardSkeleton />;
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

  const recentOrders = orders.slice(0, 5);

  const statistics = [
    {
      title: "Total Orders",
      value: totalOrders,
      color: "text-blue-600 dark:text-blue-400",
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      color: "text-orange-600 dark:text-orange-400",
    },
    {
      title: "Completed Orders",
      value: completedOrders,
      color: "text-green-600 dark:text-green-400",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold text-ink">
          Welcome, {session?.user?.name || "Customer"}!
        </h1>

        <p className="mt-2 text-sm text-ink-muted">
          Here&apos;s an overview of your PizzaNest orders.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {statistics.map((stat) => (
          <div
            key={stat.title}
            className="rounded-xl border bg-surface p-5"
          >
            <p className="text-sm text-ink-muted">
              {stat.title}
            </p>

            <h2 className={`mt-3 text-3xl font-bold ${stat.color}`}>
              {stat.value}
            </h2>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="rounded-xl border bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b p-5">
          <div>
            <h2 className="text-lg font-semibold text-ink">
              Recent Orders
            </h2>

            <p className="mt-1 text-sm text-ink-muted">
              Your latest food orders.
            </p>
          </div>

          <Link
            href="/dashboard/customer/orders"
            className="text-sm font-medium text-primary hover:underline"
          >
            View All Orders
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <div className="p-8 text-center">
            <h3 className="font-semibold">No orders yet</h3>

            <p className="mt-2 text-sm text-ink-muted">
              Explore our menu and place your first order!
            </p>

            <Link
              href="/menu"
              className="mt-4 inline-block rounded-lg bg-[#C62828] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#A91F1F]"
            >
              Browse Menu
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-muted/50">
                <tr>
                  <th className="p-4">Item</th>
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
                    <td className="p-4">
                      <div className="flex min-w-48 items-center gap-3">
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
                          <Image
                            src={order.itemImage}
                            alt={order.itemName}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        </div>

                        <span className="font-medium">
                          {order.itemName}
                        </span>
                      </div>
                    </td>

                    <td className="p-4 font-medium">
                      ৳{order.price}
                    </td>

                    <td className="p-4">
                      {order.orderStatus === "completed" ? (
                        <span className="font-medium text-green-600 dark:text-green-400">
                          Completed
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

      {/* Quick Action */}
      <div className="rounded-xl border bg-surface p-5">
        <h2 className="text-lg font-semibold text-ink">
          Hungry? Discover something delicious!
        </h2>

        <p className="mt-2 text-sm text-ink-muted">
          Explore the PizzaNest menu and find your next favourite meal.
        </p>

        <Link
          href="/menu"
          className="mt-4 inline-block rounded-lg bg-[#C62828] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#A91F1F]"
        >
          Explore Menu
        </Link>
      </div>
    </div>
  );
}
