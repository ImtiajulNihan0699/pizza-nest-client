"use client";

import { useState } from "react";

import { GoogleIcon } from "@/components/shared/BrandIcons";
import { toast } from "@/components/ui/toast";
import { signIn } from "@/lib/auth-client";

// label is "Sign in" or "Sign up".
const GoogleAuthButton = ({ label }: { label: string }) => {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);

    // Note: there is no `finally` here on purpose. When this works the browser
    // leaves for Google, so the button should stay disabled until the page
    // unloads. Loading is only turned off when something goes wrong.
    try {
      const result = await signIn.social({
        provider: "google",
        callbackURL: "/",
      });

      if (result.error) {
        toast.add({
          title: "Google sign in failed",
          description: result.error.message || "Please try again.",
          type: "error",
        });
        setLoading(false);
      }
    } catch {
      toast.add({
        title: "Could not reach the server",
        description: "Check your connection and try again.",
        type: "error",
      });
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className="flex h-11 w-full items-center justify-center gap-3 rounded-xl border border-ink/15 bg-surface text-sm font-semibold text-ink hover:bg-ink/5 disabled:opacity-60"
    >
      <GoogleIcon className="size-5" />
      {loading ? "Redirecting..." : `${label} with Google`}
    </button>
  );
};

export default GoogleAuthButton;
