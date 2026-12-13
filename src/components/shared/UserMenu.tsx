"use client";

import { ArrowLeft, Settings } from "lucide-react";
import { useState, type FormEvent } from "react";

import Signout from "@/components/shared/Signout";
import ThemeToggle from "@/components/shared/ThemeToggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";

type UserMenuProps = {
  name: string;
  email: string;
  image?: string | null;
  role: string;
};

// First letters of the name, used when there is no profile picture.
const getInitials = (name: string) => {
  const parts = name.trim().split(" ");
  const first = parts[0]?.[0] ?? "U";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
};

const UserMenu = ({ name, email, image, role }: UserMenuProps) => {
  // false = the profile card, true = the profile settings form.
  const [showSettings, setShowSettings] = useState(false);

  const [saving, setSaving] = useState(false);

  // Uploads the chosen photo to ImgBB, then saves the name and the photo URL
  // on the user with Better Auth. Phone and address are not saved: they are
  // not fields on the user yet.
  const handleSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const newName = String(form.get("name") ?? "").trim();
    const file = form.get("image");

    if (!newName) {
      toast.add({
        title: "Name is required",
        description: "Please enter your full name.",
        type: "error",
      });

      return;
    }

    setSaving(true);

    try {
      // Keep the current picture unless a new file was chosen.
      let imageUrl = image ?? undefined;

      if (file instanceof File && file.size > 0) {
        const uploadData = new FormData();
        uploadData.append("image", file);

        const uploadResponse = await fetch("/api/upload", {
          method: "POST",
          body: uploadData,
        });

        const uploadResult = await uploadResponse.json();

        if (!uploadResponse.ok) {
          throw new Error(uploadResult.message || "Image upload failed.");
        }

        imageUrl = uploadResult.imageUrl;
      }

      const { error } = await authClient.updateUser({
        name: newName,
        image: imageUrl,
      });

      if (error) {
        throw new Error(error.message || "Could not save your profile.");
      }

      toast.add({
        title: "Profile saved",
        description: "Your name and photo are up to date.",
        type: "success",
      });

      setShowSettings(false);
    } catch (error) {
      toast.add({
        title: "Could not save your profile",
        description:
          error instanceof Error ? error.message : "Please try again.",
        type: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Popover
      onOpenChange={(open) => {
        // Always reopen on the profile card, not on the form.
        if (!open) setShowSettings(false);
      }}
    >
      <PopoverTrigger
        aria-label="Open account menu"
        className="flex items-center gap-2 rounded-full border border-white/20 py-1 pr-3 pl-1 text-sm font-medium text-white/85 hover:bg-white/10 hover:text-white"
      >
        <Avatar className="size-8">
          {image ? <AvatarImage src={image} alt={name} /> : null}
          <AvatarFallback className="bg-brand text-xs text-white">
            {getInitials(name)}
          </AvatarFallback>
        </Avatar>
        <span className="hidden max-w-28 truncate sm:inline">{name}</span>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        className="max-h-[80vh] w-80 gap-0 overflow-y-auto p-0"
      >
        {showSettings ? (
          <form onSubmit={handleSave} className="p-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowSettings(false)}
                aria-label="Back to profile"
                className="inline-flex size-7 items-center justify-center rounded-lg hover:bg-accent"
              >
                <ArrowLeft className="size-4" />
              </button>
              <p className="text-sm font-semibold">Profile Settings</p>
            </div>

            <div className="mt-4 space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="profile-name" className="text-xs">
                  Full Name
                </Label>
                <Input
                  id="profile-name"
                  name="name"
                  defaultValue={name}
                  className="h-10"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="profile-email" className="text-xs">
                  Email
                </Label>
                <Input
                  id="profile-email"
                  name="email"
                  type="email"
                  defaultValue={email}
                  readOnly
                  className="h-10 text-muted-foreground"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="profile-phone" className="text-xs">
                  Phone
                </Label>
                <Input
                  id="profile-phone"
                  name="phone"
                  type="tel"
                  placeholder="+880 1700-000000"
                  className="h-10"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="profile-address" className="text-xs">
                  Delivery Address
                </Label>
                <Input
                  id="profile-address"
                  name="address"
                  placeholder="House, road, city"
                  className="h-10"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="profile-image" className="text-xs">
                  Profile Photo
                </Label>
                <Input
                  id="profile-image"
                  name="image"
                  type="file"
                  accept="image/*"
                  className="h-10 py-2"
                />
              </div>
            </div>

            {/* Appearance — this part is live. */}
            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-border p-3">
              <div>
                <p className="text-xs font-semibold">Appearance</p>
                <p className="text-xs text-muted-foreground">
                  Switch the site theme
                </p>
              </div>
              <ThemeToggle />
            </div>

            <Button
              type="submit"
              disabled={saving}
              className="mt-4 h-10 w-full rounded-xl bg-linear-to-r from-brand to-ember text-sm font-semibold text-white hover:brightness-110 disabled:opacity-70"
            >
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </form>
        ) : (
          <div className="p-2">
            {/* Who is signed in */}
            <div className="flex items-center gap-3 px-2 py-2">
              <Avatar className="size-10">
                {image ? <AvatarImage src={image} alt={name} /> : null}
                <AvatarFallback className="bg-brand text-xs text-white">
                  {getInitials(name)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {email}
                </p>
              </div>
            </div>

            <div className="px-2 pb-2">
              <span className="inline-block rounded-full bg-brand/10 px-2 py-0.5 text-xs font-medium text-brand capitalize">
                {role}
              </span>
            </div>

            <div className="my-1 h-px bg-border" />

            <button
              type="button"
              onClick={() => setShowSettings(true)}
              className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm hover:bg-accent"
            >
              <Settings className="size-4" />
              Profile Settings
            </button>

            <div className="my-1 h-px bg-border" />

            <Signout className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm hover:bg-accent" />
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
};

export default UserMenu;
