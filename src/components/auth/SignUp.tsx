"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import GoogleAuthButton from "@/components/auth/GoogleAuthButton";
import { signUp } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/toast";

const SignUp = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);

  const handleImageUpload = async (file: File) => {
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Image upload failed.");
      }

      setImageUrl(result.imageUrl);

      toast.add({
        title: "Image uploaded successfully",
        description: "Your profile image is ready.",
        type: "success",
      });
    } catch (error) {
      toast.add({
        title: "Image upload failed",
        description:
          error instanceof Error ? error.message : "Please try again.",
        type: "error",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (uploading) {
      toast.add({
        title: "Please wait",
        description: "Your profile image is still uploading.",
        type: "error",
      });
      return;
    }

    if (image && !imageUrl) {
      toast.add({
        title: "Image upload incomplete",
        description: "Please select your image again or remove it.",
        type: "error",
      });
      return;
    }

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name"));
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    // Only these two are selectable. Anything else becomes "customer",
    // so nobody can sign themselves up as an admin.
    const role = form.get("role") === "vendor" ? "vendor" : "customer";

    // Password rules: 6+ characters, one uppercase, one lowercase.
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);

    if (password.length < 6 || !hasUppercase || !hasLowercase) {
      toast.add({
        title: "Password is too weak",
        description:
          "Use at least 6 characters, with one uppercase and one lowercase letter.",
        type: "error",
      });
      return;
    }

    setLoading(true);

    try {
      const result = await signUp.email({
        name,
        email,
        password,
        role,
        image: imageUrl || undefined,
      });

      if (result.error) {
        toast.add({
          title: "Could not create your account",
          description:
            result.error.message ||
            `The server returned an error (${result.error.status}). Please try again.`,
          type: "error",
        });
        return;
      }

      toast.add({
        title: `Welcome to PizzaNest, ${name}!`,
        description: "Your account has been created.",
        type: "success",
      });

      router.push("/");
      router.refresh();
    } catch {
      // The request never completed, e.g. the server is down or offline.
      toast.add({
        title: "Could not reach the server",
        description: "Check your connection and try again.",
        type: "error",
      });
    } finally {
      // Always runs, so the button can never stay stuck on "Creating account...".
      setLoading(false);
    }
  };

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

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-ink">
            Full Name
          </Label>
          <Input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your full name"
            className="h-11 rounded-xl border-ink/15 bg-surface text-ink"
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
            placeholder="Create a password"
            className="h-11 rounded-xl border-ink/15 bg-surface text-ink"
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
            className="h-11 w-full rounded-xl border border-ink/15 bg-surface px-3 text-sm text-ink"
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
            onChange={(event) => {
              const file = event.target.files?.[0];

              if (file) {
                setImage(file);
                setImageUrl("");
                handleImageUpload(file);
              }
            }}
            disabled={uploading}
            className="h-11 rounded-xl border-ink/15 bg-surface py-2.5 text-ink"
          />
        </div>

        <Button
          type="submit"
          className="h-11 w-full rounded-xl bg-linear-to-r from-brand to-brand-dark text-sm font-semibold text-white hover:brightness-110"
          disabled={loading}
        >
          {loading ? "Creating account..." : "Create Account"}
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-ink-muted">
        Already have an account?{" "}
        <Link
          href="/signin"
          className="font-semibold text-brand hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
};

export default SignUp;
