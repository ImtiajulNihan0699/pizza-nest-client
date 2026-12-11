"use client";

import Link from "next/link";

import GoogleAuthButton from "@/components/auth/GoogleAuthButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const SignIn = () => {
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

      <form className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email" className="text-ink">
            Email
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            className="h-11 rounded-xl border-ink/15 bg-white text-ink"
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
            placeholder="Enter your password"
            className="h-11 rounded-xl border-ink/15 bg-white text-ink"
          />
        </div>

        <Button type="button" variant="brand" size="xl" className="w-full">
          Sign In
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
