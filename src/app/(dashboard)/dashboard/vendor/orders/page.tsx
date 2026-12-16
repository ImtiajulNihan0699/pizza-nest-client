
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { useSession } from "@/lib/auth-client";
import { requireTokenFromClient } from "@/lib/getTokenFromClient";
import { VendorOrdersSkeleton } from "@/components/skeletons/RouteSkeletons";
import {
  getVendorOrders,
  type CustomerOrder,
} from "@/lib/api";
import {
  approveCustomerOrder,
  rejectCustomerOrder,
} from "@/lib/actions";
import { toast } from "@/components/ui/toast";

export default function VendorOrdersPage() {
  const { data: session, isPending } = useSession();

  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [processingId, setProcessingId] = useState<string | null>(null);

  const vendorId = session?.user?.id;

  // Fetch orders when the vendor session becomes available.
  useEffect(() => {
    if (isPending || !vendorId) return;

    let ignore = false;

    const loadOrders = async () => {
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
              : "Could not load customer orders.",
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadOrders();

    return () => {
      ignore = true;
    };
  }, [isPending, vendorId]);

  // Approve or reject an order.
  const handleOrderAction = async (
    orderId: string,
    action: "approve" | "reject",
  ) => {
    if (!vendorId) return;

    try {
      setProcessingId(orderId);

      if (action === "approve") {
        await approveCustomerOrder(vendorId, orderId);

        toast.add({
          title: "Order approved",
          description: "The order has been marked as completed.",
          type: "success",
        });
      } else {
        await rejectCustomerOrder(vendorId, orderId);

        toast.add({
          title: "Order rejected",
          description: "The order has been rejected.",
          type: "success",
        });
      }

      // Refresh the orders after updating their status.
      const refreshToken = await requireTokenFromClient();

      const updatedOrders = await getVendorOrders(refreshToken, vendorId);
      setOrders(updatedOrders);
      setError("");
    } catch (err) {
      toast.add({
        title: "Something went wrong",
        description:
          err instanceof Error
            ? err.message
            : "Could not update the order.",
        type: "error",
      });
    } finally {
      setProcessingId(null);
    }
  };

  if (isPending) {
    return <VendorOrdersSkeleton />;
  }

  if (!vendorId) {
    return <p className="p-6">Please log in to view your orders.</p>;
  }

  if (loading) {
    return <VendorOrdersSkeleton />;
  }

  if (error) {
    return <p className="p-6 text-red-600 dark:text-red-400">{error}</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">
          Customer Orders
        </h1>

        <p className="mt-1 text-sm text-ink-muted">
          Manage orders placed by your customers.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-xl border bg-surface p-10 text-center">
          <h2 className="text-lg font-semibold">No orders yet</h2>

          <p className="mt-2 text-sm text-ink-muted">
            Customer orders will appear here after they place an order.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order._id}
              className="rounded-xl border bg-surface p-5"
            >
              <div className="flex flex-col gap-5 sm:flex-row">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg">
                  <Image
                    src={order.itemImage}
                    alt={order.itemName}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 space-y-2">
                  <h2 className="text-lg font-semibold">
                    {order.itemName}
                  </h2>

                  <p className="text-sm text-ink-muted">
                    Customer: {order.customerName}
                  </p>

                  <p className="text-sm text-ink-muted">
                    Email: {order.customerEmail}
                  </p>

                  <p className="font-semibold">
                    Price: ৳{order.price}
                  </p>

                  <p className="text-sm">
                    Payment:{" "}
                    <span className="text-green-600 dark:text-green-400">Paid</span>
                  </p>

                  <p className="text-sm">
                    Order Status:{" "}
                    {order.orderStatus === "completed" ? (
                      <span className="font-semibold text-green-600 dark:text-green-400">
                        Order Completed
                      </span>
                    ) : order.orderStatus === "rejected" ? (
                      <span className="font-semibold text-red-600 dark:text-red-400">
                        Rejected
                      </span>
                    ) : (
                      <span className="font-semibold text-orange-600 dark:text-orange-400">
                        Pending
                      </span>
                    )}
                  </p>

                  <p className="text-xs text-ink-muted">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>

                  {order.orderStatus === "pending" && (
                    <div className="flex flex-wrap gap-3 pt-2">
                      <button
                        onClick={() =>
                          handleOrderAction(order._id, "approve")
                        }
                        disabled={processingId !== null}
                        className="rounded-lg bg-green-700 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {processingId === order._id
                          ? "Please wait..."
                          : "Approve"}
                      </button>

                      <button
                        onClick={() =>
                          handleOrderAction(order._id, "reject")
                        }
                        disabled={processingId !== null}
                        className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {processingId === order._id
                          ? "Please wait..."
                          : "Reject"}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
