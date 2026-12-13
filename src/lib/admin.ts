const serverUrl =
  process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000";

export const getAdminTransactions = async () => {
  const response = await fetch(
    `${serverUrl}/api/admin/transactions`,
    {
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch transactions");
  }

  return response.json();
};