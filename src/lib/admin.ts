const serverUrl =
  process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000";

export const getAdminTransactions = async (token: string) => {
  const response = await fetch(
    `${serverUrl}/api/admin/transactions`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch transactions");
  }

  return response.json();
};