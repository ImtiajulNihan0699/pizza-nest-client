"use client";

import Link from "next/link";

import GoogleAuthButton from "@/components/auth/GoogleAuthButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const SignUp = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-ink">Create your account</h1>
      <p className="mt-2 text-sm text-ink-muted">
        Join PizzaNest as a customer or a restaurant vendor.
      </p>

      <div className="mt-8">
        <GoogleAuthButton label="Sign up" />
      </div>

      <div className="my-5 flex items-center gap-4">
        <span className="h-px flex-1 bg-ink/10" />
        <span className="text-xs text-ink-muted">OR</span>
        <span className="h-px flex-1 bg-ink/10" />
      </div>

      <form className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-ink">
            Full Name
          </Label>
          <Input
            id="name"
            name="name"
            type="text"
            placeholder="Your full name"
            className="h-11 rounded-xl border-ink/15 bg-white text-ink"
          />
        </div>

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
            placeholder="Create a password"
            className="h-11 rounded-xl border-ink/15 bg-white text-ink"
          />
          <p className="text-xs text-ink-muted">
            At least 6 characters, with one uppercase and one lowercase letter.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="role" className="text-ink">
            Account Role
          </Label>
          <select
            id="role"
            name="role"
            defaultValue="customer"
            className="h-11 w-full rounded-xl border border-ink/15 bg-white px-3 text-sm text-ink"
          >
            <option value="customer">Customer</option>
            <option value="vendor">Vendor (Restaurant Owner)</option>
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="image" className="text-ink">
            Profile Image (optional)
          </Label>
          <Input
            id="image"
            name="image"
            type="file"
            accept="image/*"
            className="h-11 rounded-xl border-ink/15 bg-white py-2.5 text-ink"
          />
        </div>

        <Button type="button" variant="brand" size="xl" className="w-full">
          Create Account
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-ink-muted">
        Already have an account?{" "}
        <Link href="/signin" className="font-semibold text-brand hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
};

export default SignUp;
