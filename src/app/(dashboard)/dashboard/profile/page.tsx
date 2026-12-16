
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/toast";
import { ProfileSkeleton } from "@/components/skeletons/RouteSkeletons";

import { useSession, authClient } from "@/lib/auth-client";
import { getUserProfile, updateUserProfile } from "@/lib/actions";

const ProfileSettingsPage = () => {
  const { data: session, isPending } = useSession();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Load profile information.
  useEffect(() => {
    if (isPending || !session?.user) return;

    let ignore = false;

    const loadProfile = async () => {
      try {
        const profile = await getUserProfile();

        if (ignore) return;

        setName(session.user.name ?? "");
        setEmail(session.user.email ?? "");
        setImage(session.user.image ?? null);
        setPhone(profile.phone);
        setAddress(profile.address);
      } catch (error) {
        if (ignore) return;

        setName(session.user.name ?? "");
        setEmail(session.user.email ?? "");
        setImage(session.user.image ?? null);

        toast.add({
          title: "Could not load profile",
          description:
            error instanceof Error
              ? error.message
              : "Please try again.",
          type: "error",
        });
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadProfile();

    return () => {
      ignore = true;
    };
  }, [session, isPending]);

  // Save profile information.
  const handleSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const newName = String(formData.get("name") ?? "").trim();
    const newPhone = String(formData.get("phone") ?? "").trim();
    const newAddress = String(formData.get("address") ?? "").trim();
    const file = formData.get("image");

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
      let imageUrl = image ?? undefined;

      // Upload a new profile photo if selected.
      if (file instanceof File && file.size > 0) {
        const uploadData = new FormData();
        uploadData.append("image", file);

        const uploadResponse = await fetch("/api/upload", {
          method: "POST",
          body: uploadData,
        });

        const uploadResult = await uploadResponse.json();

        if (!uploadResponse.ok) {
          throw new Error(
            uploadResult.message || "Profile photo upload failed.",
          );
        }

        imageUrl = uploadResult.imageUrl;
      }

      // Update name and photo through Better Auth.
      const { error } = await authClient.updateUser({
        name: newName,
        ...(imageUrl ? { image: imageUrl } : {}),
      });

      if (error) {
        throw new Error(
          error.message || "Could not update your account.",
        );
      }

      // Save phone and address in MongoDB.
      await updateUserProfile({
        phone: newPhone,
        address: newAddress,
      });

      setName(newName);
      setPhone(newPhone);
      setAddress(newAddress);

      if (imageUrl) {
        setImage(imageUrl);
      }

      toast.add({
        title: "Profile updated",
        description: "Your profile information has been saved.",
        type: "success",
      });
    } catch (error) {
      toast.add({
        title: "Could not save profile",
        description:
          error instanceof Error
            ? error.message
            : "Please try again.",
        type: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  if (isPending || (session?.user && loading)) {
    return <ProfileSkeleton />;
  }

  if (!session?.user) {
    return (
      <div className="p-6">
        Please sign in to view your profile.
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 p-4 sm:p-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">
          Profile Settings
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Manage your personal information and account details.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-6 rounded-2xl border border-ink/10 bg-surface p-5 shadow-sm sm:p-8"
      >
        {/* Personal information */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-ink">
            Personal Information
          </h2>

          {/* Profile photo */}
          <div className="flex items-center gap-4">
            {image ? (
              <Image
                src={image}
                alt="Profile"
                width={80}
                height={80}
                unoptimized
                className="size-20 rounded-full border border-ink/10 object-cover"
              />
            ) : (
              <div className="flex size-20 items-center justify-center rounded-full bg-brand/10 text-2xl font-semibold text-brand">
                {name.charAt(0).toUpperCase() || "U"}
              </div>
            )}

            <div className="flex-1 space-y-2">
              <Label htmlFor="image">Profile Photo</Label>
              <Input
                id="image"
                name="image"
                type="file"
                accept="image/*"
              />
              <p className="text-xs text-ink-muted">
                Choose a new photo to update your profile picture.
              </p>
            </div>
          </div>
        </div>

        {/* Full name */}
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your full name"
            required
          />
        </div>

        {/* Email - disabled */}
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            value={email}
            disabled
            className="cursor-not-allowed opacity-50"
          />
          <p className="text-xs text-ink-muted">
            Your email address cannot be changed here.
          </p>
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="+880 1700-000000"
          />
        </div>

        {/* Address */}
        <div className="space-y-2">
          <Label htmlFor="address">Address</Label>
          <textarea
            id="address"
            name="address"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="Enter your address"
            rows={3}
            className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>

        {/* Password - disabled */}
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="Managed securely"
            disabled
            className="cursor-not-allowed opacity-50"
          />
          <p className="text-xs text-ink-muted">
            Password cannot be changed from this page.
          </p>
        </div>

        {/* Save button */}
        <div className="flex justify-end border-t border-ink/10 pt-5">
          <Button
            type="submit"
            disabled={saving}
            className="min-w-36"
          >
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ProfileSettingsPage;
