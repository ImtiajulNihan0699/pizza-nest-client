
"use client";

import { useEffect, useState } from "react";
import { getAdminTransactions } from "@/lib/admin";
import { requireTokenFromClient } from "@/lib/getTokenFromClient";
import { AdminTransactionsSkeleton } from "@/components/skeletons/RouteSkeletons";

interface Transaction {
  _id: string;
  sessionId: string;
  userId: string;
  vendorName: string;
  vendorEmail: string;
  customer_email: string;
  payment_status: string;
  payment_intent: string;
  payment_date: string;
}

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const token = await requireTokenFromClient();

        const result = await getAdminTransactions(token);

        if (result.success) {
          setTransactions(result.data);
        } else {
          setError("Could not load transactions.");
        }
      } catch (error) {
        console.error("Transaction fetching error:", error);
        setError("Something went wrong while fetching transactions.");
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  if (loading) {
    return <AdminTransactionsSkeleton />;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Transactions</h1>

      {transactions.length === 0 ? (
        <p>No transactions found.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="p-3">Vendor</th>
                <th className="p-3">Email</th>
                <th className="p-3">Transaction ID</th>
                <th className="p-3">Status</th>
                <th className="p-3">Payment Date</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction._id} className="border-t">
                  <td className="p-3">{transaction.vendorName}</td>
                  <td className="p-3">
                    {transaction.vendorEmail || transaction.customer_email}
                  </td>
                  <td className="p-3">
                    {transaction.payment_intent || transaction.sessionId}
                  </td>
                  <td className="p-3">
                    <span className="rounded-full bg-green-100 dark:bg-green-500/20 px-3 py-1 text-green-700 dark:text-green-400">
                      {transaction.payment_status}
                    </span>
                  </td>
                  <td className="p-3">
                    {transaction.payment_date
                      ? new Date(transaction.payment_date).toLocaleDateString()
                      : "N/A"}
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
