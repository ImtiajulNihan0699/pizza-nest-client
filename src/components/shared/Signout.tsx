"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

import { toast } from "@/components/ui/toast";
import { signOut } from "@/lib/auth-client";

// Used inside the navbar dropdown and in the mobile menu.
const Signout = ({ className }: { className?: string }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSignout = async () => {
    setLoading(true);

    try {
      await signOut();

      toast.add({
        title: "Signed out",
        description: "See you again soon!",
        type: "success",
      });

      router.push("/");
      // refresh() makes the navbar re-read the session so it switches back
      // to the Sign In / Sign Up buttons straight away.
      router.refresh();
    } catch {
      toast.add({
        title: "Could not sign out",
        description: "Please try again.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleSignout}
      disabled={loading}
      className={className ?? "flex w-full items-center gap-2"}
    >
      <LogOut className="size-4" />
      {loading ? "Signing out..." : "Sign out"}
    </button>
  );
};

export default Signout;
