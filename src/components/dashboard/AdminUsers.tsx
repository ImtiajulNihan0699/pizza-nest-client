"use client";

import { useEffect, useState } from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/toast";
import { getAllUsers, updateUserRole, type AdminUser } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { requireTokenFromClient } from "@/lib/getTokenFromClient";

// The three roles the app uses. "customer" is the normal signed-up user.
const roles = ["admin", "vendor", "customer"];

// "Imtiaz Nihan" becomes "IN", for the avatar when the user has no picture.
const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const AdminUsers = () => {
  const { data: session, isPending } = useSession();
  const role = session?.user.role;
  // Drives the load below: once Better Auth knows who is signed in, fetch.
  const signedIn = Boolean(session?.user);

  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);

  const [updatingUserId, setUpdatingUserId] = useState<string | null>(null);

  const handleRoleChange = async (
    userId: string,
    newRole: "admin" | "vendor" | "customer",
  ) => {
    const user = users.find((item) => item._id === userId);

    if (!user || user.role === newRole) return;

    setUpdatingUserId(userId);

    try {
      const token = await requireTokenFromClient();

      await updateUserRole(token, userId, newRole);

      setUsers((currentUsers) =>
        currentUsers.map((item) =>
          item._id === userId ? { ...item, role: newRole } : item,
        ),
      );

      toast.add({
        title: "Role updated",
        description: `${user.name}'s role changed to ${newRole}.`,
        type: "success",
      });
    } catch (error) {
      toast.add({
        title: "Could not update role",
        description:
          error instanceof Error ? error.message : "Please try again.",
        type: "error",
      });
    } finally {
      setUpdatingUserId(null);
    }
  };

  useEffect(() => {
    if (!signedIn) {
      return;
    }

    requireTokenFromClient()
      .then((token) => getAllUsers(token))
      .then((data) => setUsers(data))
      .catch((error) => {
        toast.add({
          title: "Could not load the users",
          description:
            error instanceof Error ? error.message : "Please try again.",
          type: "error",
        });
      })
      .finally(() => setLoading(false));
  }, [signedIn]);

  if (isPending || loading) {
    return <Skeleton className="h-80 w-full rounded-2xl" />;
  }

  if (!signedIn) {
    return (
      <p className="text-sm text-ink-muted">Please sign in to manage users.</p>
    );
  }

  if (role !== "admin") {
    return (
      <p className="text-sm text-ink-muted">
        Only admins can see the user list.
      </p>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl">
      <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
        Manage Users
      </h1>
      <p className="mt-1 text-sm text-ink-muted">
        {users.length} registered {users.length === 1 ? "user" : "users"}
      </p>

      {/* The table is wider than a phone screen, so it scrolls sideways. */}
      <div className="mt-6 overflow-x-auto rounded-2xl border border-ink/10 bg-surface">
        <table className="w-full min-w-3xl text-left text-sm">
          <thead className="border-b border-ink/10 text-xs uppercase text-ink-muted">
            <tr>
              <th className="px-4 py-3 font-semibold">User</th>
              <th className="px-4 py-3 font-semibold">Role</th>
              <th className="px-4 py-3 font-semibold">Premium</th>
              <th className="px-4 py-3 font-semibold">Verified</th>
              <th className="px-4 py-3 font-semibold">Joined</th>
              <th className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user._id}
                className="border-b border-ink/5 last:border-0"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-9">
                      {user.image ? (
                        <AvatarImage src={user.image} alt={user.name} />
                      ) : null}
                      <AvatarFallback className="bg-brand text-xs text-white">
                        {getInitials(user.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-ink">{user.name}</p>
                      <p className="text-xs text-ink-muted">{user.email}</p>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-3">
                  {/* defaultValue, not value, because nothing listens for a
                      change yet. The server update comes later. */}
                  <select
                    value={user.role}
                    onChange={(event) =>
                      handleRoleChange(
                        user._id,
                        event.target.value as "admin" | "vendor" | "customer",
                      )
                    }
                    disabled={updatingUserId === user._id}
                    aria-label={`Role for ${user.name}`}
                    className="h-9 rounded-lg border border-ink/15 bg-surface px-2 text-sm text-ink disabled:cursor-wait disabled:opacity-50"
                  >
                    {roles.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </td>

                <td className="px-4 py-3">
                  {user.premium ? (
                    <span className="rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand">
                      Premium
                    </span>
                  ) : (
                    <span className="rounded-full bg-ink/10 px-2.5 py-1 text-xs font-semibold text-ink-muted">
                      Free
                    </span>
                  )}
                </td>

                <td className="px-4 py-3 text-ink-muted">
                  {user.emailVerified ? "Yes" : "No"}
                </td>

                <td className="px-4 py-3 text-ink-muted">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>

                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    className="h-9 rounded-lg border border-red-500/40 px-3 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:bg-red-500/150/10 dark:text-red-400"
                  >
                    Block
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;
