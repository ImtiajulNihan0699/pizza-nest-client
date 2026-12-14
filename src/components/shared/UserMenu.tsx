
"use client";

import { Settings } from "lucide-react";
import Link from "next/link";

import Signout from "@/components/shared/Signout";
import ThemeToggle from "@/components/shared/ThemeToggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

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
  return (
    <Popover>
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

        <span className="hidden max-w-28 truncate sm:inline">
          {name}
        </span>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        className="w-80 gap-0 p-2"
      >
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

        {/* User role */}
        <div className="px-2 pb-2">
          <span className="inline-block rounded-full bg-brand/10 px-2 py-0.5 text-xs font-medium text-brand capitalize">
            {role}
          </span>
        </div>

        <div className="my-1 h-px bg-border" />

        {/* Profile Settings */}
        <Link
          href="/dashboard/profile"
          className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm hover:bg-accent"
        >
          <Settings className="size-4" />
          Profile Settings
        </Link>

        <div className="my-1 h-px bg-border" />

        {/* Theme */}
        <ThemeToggle className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm hover:bg-accent" />

        {/* Sign out */}
        <Signout className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm hover:bg-accent" />
      </PopoverContent>
    </Popover>
  );
};

export default UserMenu;
