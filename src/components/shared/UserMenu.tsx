"use client";

import Link from "next/link";
import { LayoutDashboard, UserRound } from "lucide-react";

import Signout from "@/components/shared/Signout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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
    <DropdownMenu>
      <DropdownMenuTrigger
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
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-60">
        {/* Who is signed in */}
        <div className="px-2 py-2">
          <p className="truncate text-sm font-semibold">{name}</p>
          <p className="truncate text-xs text-muted-foreground">{email}</p>
          <span className="mt-2 inline-block rounded-full bg-brand/10 px-2 py-0.5 text-xs font-medium text-brand capitalize">
            {role}
          </span>
        </div>

        <DropdownMenuSeparator />

        <DropdownMenuItem render={<Link href={`/dashboard/${role}`} />}>
          <LayoutDashboard className="size-4" />
          Dashboard
        </DropdownMenuItem>

        <DropdownMenuItem render={<Link href="/dashboard/profile" />}>
          <UserRound className="size-4" />
          Profile Settings
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem>
          <Signout />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserMenu;
