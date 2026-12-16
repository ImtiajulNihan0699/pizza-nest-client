
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { useSession } from "@/lib/auth-client";
import { requireTokenFromClient } from "@/lib/getTokenFromClient";
import { CustomerOrdersSkeleton } from "@/components/skeletons/RouteSkeletons";
import {
  getCustomerOrders,
  type CustomerOrder,
} from "@/lib/api";

export default function MyOrdersPage() {
  const { data: session, isPending } = useSession();

  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      if (isPending) return;

      if (!session?.user?.id) {
        setLoading(false);
        return;
      }

      try {
        const token = await requireTokenFromClient();

        const data = await getCustomerOrders(token, session.user.id);
        setOrders(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Could not load your orders.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [session, isPending]);

  if (isPending || loading) {
    return <CustomerOrdersSkeleton />;
  }

  if (error) {
    return <p className="p-6 text-red-600 dark:text-red-400">{error}</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">My Orders</h1>
        <p className="mt-1 text-sm text-ink-muted">
          View and track your orders.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-xl border bg-surface p-10 text-center">
          <h2 className="text-lg font-semibold">No orders yet</h2>
          <p className="mt-2 text-sm text-ink-muted">
            Your orders will appear here after you place them.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-surface">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-muted/50">
              <tr>
                <th className="p-4">Item</th>
                <th className="p-4">Price</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Order Status</th>
                <th className="p-4">Date</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order._id} className="border-b last:border-0">
                  <td className="p-4">
                    <div className="flex min-w-48 items-center gap-3">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                        <Image
                          src={order.itemImage}
                          alt={order.itemName}
                          fill
                          sizes="56px"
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
                    <span className="text-green-600 dark:text-green-400">
                      Paid
                    </span>
                  </td>

                  <td className="p-4">
                    {order.orderStatus === "completed" ? (
                      <span className="font-medium text-green-600 dark:text-green-400">
                        Order Completed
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
  );
}
