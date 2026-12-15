"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import GoogleAuthButton from "@/components/auth/GoogleAuthButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/toast";
import { signIn } from "@/lib/auth-client";

const SignIn = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // proxy.ts puts the page the visitor was trying to open in ?redirect=.
  // Only our own paths are accepted, so the value cannot send anyone to
  // another website after signing in.
  const requested = searchParams.get("redirect") ?? "";
  const redirectTo =
    requested.startsWith("/") && !requested.startsWith("//") ? requested : "/";
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email")).trim();
    const password = String(formData.get("password"));

    try {
      const result = await signIn.email({ email, password });

      if (result.error) {
        toast.add({
          title: "Could not sign in",
          description:
            result.error.message ||
            `The server returned an error (${result.error.status}). Please try again.`,
          type: "error",
        });
        return;
      }

      toast.add({
        title: `Welcome back, ${result.data?.user?.name ?? "friend"}!`,
        description: "You are now signed in.",
        type: "success",
      });

      router.push(redirectTo);
      router.refresh();
    } catch {
      // The request never completed, e.g. the server is down or offline.
      toast.add({
        title: "Could not reach the server",
        description: "Check your connection and try again.",
        type: "error",
      });
    } finally {
      // Always runs, so the button can never stay stuck on "Signing in...".
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-ink">Welcome back</h1>
      <p className="mt-2 text-sm text-ink-muted">
        Sign in to pick up where you left off.
      </p>

      <div className="mt-8">
        <GoogleAuthButton label="Sign in" />
      </div>

      <div className="my-5 flex items-center gap-4">
        <span className="h-px flex-1 bg-ink/10" />
        <span className="text-xs text-ink-muted">OR</span>
        <span className="h-px flex-1 bg-ink/10" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email" className="text-ink">
            Email
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className="h-11 rounded-xl border-ink/15 bg-surface text-ink"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password" className="text-ink">
            Password
          </Label>
          <Input
            id="password"
            name="password"
            type="password"
            required
            placeholder="Enter your password"
            className="h-11 rounded-xl border-ink/15 bg-surface text-ink"
          />
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="h-11 w-full rounded-xl bg-linear-to-r from-brand to-brand-dark text-sm font-semibold text-white hover:brightness-110"
        >
          {loading ? "Signing in..." : "Sign In"}
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-ink-muted">
        New to PizzaNest?{" "}
        <Link href="/signup" className="font-semibold text-brand hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
};

export default SignIn;
