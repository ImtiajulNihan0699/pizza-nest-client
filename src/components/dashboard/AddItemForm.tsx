"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/toast";
import { addMenuItem } from "@/lib/actions";
import { useSession } from "@/lib/auth-client";
import { AddItemFormSkeleton } from "@/components/skeletons/RouteSkeletons";

const AddItemForm = () => {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const role = session?.user.role;
  // The backend identifies the user from the JWT, but these vendor routes
  // still read the vendor id from the query string or body, so it is sent too.
  const userId = session?.user.id;

  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState("");

  // Sends the chosen photo to ImgBB and keeps the URL it returns.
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
        title: "Photo uploaded",
        description: "The item photo is ready.",
        type: "success",
      });
    } catch (error) {
      toast.add({
        title: "Photo upload failed",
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

    // Keep a reference to the form, because event.currentTarget is gone
    // after the first await.
    const formElement = event.currentTarget;

    if (!userId) {
      return;
    }

    if (uploading) {
      toast.add({
        title: "Please wait",
        description: "The item photo is still uploading.",
        type: "error",
      });
      return;
    }

    if (!imageUrl) {
      toast.add({
        title: "Photo is required",
        description: "Please upload a photo of the item.",
        type: "error",
      });
      return;
    }

    const form = new FormData(formElement);
    const price = Number(form.get("price"));

    if (!Number.isFinite(price) || price <= 0) {
      toast.add({
        title: "Invalid price",
        description: "Please enter a price greater than 0.",
        type: "error",
      });
      return;
    }

    setSaving(true);

    try {
      // addMenuItem is a server action and reads the JWT from the session
      // cookie itself, so no token is passed from the browser.
      const result = await addMenuItem(userId, {
        name: String(form.get("name")),
        description: String(form.get("description")),
        price,
        category: String(form.get("category")),
        image: imageUrl,
      });

      // The server counts the items, so this is what stops a free vendor who
      // opened this page directly.
      if (result.upgradeRequired) {
        toast.add({
          title: "Free plan limit reached",
          description: result.message,
          type: "error",
        });

        router.push("/dashboard/vendor/subscription");
        return;
      }

      toast.add({
        title: "Menu item added",
        description: "You can see it under My Menu Items.",
        type: "success",
      });

      formElement.reset();
      setImageUrl("");
    } catch (error) {
      toast.add({
        title: "Could not add the menu item",
        description:
          error instanceof Error ? error.message : "Please try again.",
        type: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  if (isPending) {
    return <AddItemFormSkeleton />;
  }

  if (!userId) {
    return (
      <p className="text-sm text-ink-muted">Please sign in to add menu items.</p>
    );
  }

  if (role !== "vendor") {
    return (
      <p className="text-sm text-ink-muted">Only vendors can add menu items.</p>
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
            Add Menu Item
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            New items stay pending until an admin approves them.
          </p>
        </div>

        <Link
          href="/dashboard/vendor/menu-items"
          className="rounded-xl border border-ink/15 px-4 py-2 text-sm font-semibold text-ink hover:bg-ink/5"
        >
          My Menu Items
        </Link>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-6 rounded-2xl border border-ink/10 bg-surface p-5 shadow-sm sm:p-7"
      >
        <div className="h-1.5 w-16 rounded-full bg-linear-to-r from-brand to-brand-dark" />

        {/* One column on phones, two from the small breakpoint up. */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="name" className="text-ink">
              Item Name
            </Label>
            <Input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Spicy Chicken Supreme"
              className="h-11 rounded-xl border-ink/15 bg-surface text-ink"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="price" className="text-ink">
              Price (৳)
            </Label>
            <Input
              id="price"
              name="price"
              type="number"
              min="1"
              step="1"
              required
              placeholder="850"
              className="h-11 rounded-xl border-ink/15 bg-surface text-ink"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category" className="text-ink">
              Category
            </Label>
            <select
              id="category"
              name="category"
              defaultValue="Classic Pizzas"
              className="h-11 w-full rounded-xl border border-ink/15 bg-surface px-3 text-sm text-ink"
            >
              <option value="Classic Pizzas">Classic Pizzas</option>
              <option value="Specialty & Gourmet">Specialty &amp; Gourmet</option>
              <option value="Sides">Sides</option>
              <option value="Drinks">Drinks</option>
              <option value="Desserts">Desserts</option>
            </select>
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="description" className="text-ink">
              Description
            </Label>
            <textarea
              id="description"
              name="description"
              required
              rows={4}
              placeholder="What is on this pizza?"
              className="w-full rounded-xl border border-ink/15 bg-surface p-3 text-sm text-ink"
            />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="image" className="text-ink">
              Item Photo
            </Label>
            <Input
              id="image"
              name="image"
              type="file"
              accept="image/*"
              onChange={(event) => {
                const file = event.target.files?.[0];

                if (file) {
                  setImageUrl("");
                  handleImageUpload(file);
                }
              }}
              disabled={uploading}
              className="h-11 rounded-xl border-ink/15 bg-surface py-2.5 text-ink"
            />

            {uploading && (
              <p className="text-xs text-ink-muted">Uploading photo...</p>
            )}

            {imageUrl && (
              <div className="flex items-center gap-3 pt-1">
                <Image
                  src={imageUrl}
                  alt="Item photo"
                  width={80}
                  height={80}
                  className="h-20 w-20 rounded-xl border border-ink/10 object-cover"
                />
                <span className="text-xs font-medium text-ink-muted">
                  Photo ready
                </span>
              </div>
            )}
          </div>
        </div>

        <Button
          type="submit"
          disabled={saving || uploading}
          className="mt-7 h-11 w-full rounded-xl bg-linear-to-r from-brand to-brand-dark text-sm font-semibold text-white hover:brightness-110 sm:w-auto sm:px-8"
        >
          {saving ? "Adding item..." : "Add Item"}
        </Button>
      </form>
    </div>
  );
};

export default AddItemForm;
