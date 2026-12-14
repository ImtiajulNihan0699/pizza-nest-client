"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ClipboardList,
  CreditCard,
  LayoutDashboard,
  PlusCircle,
  Receipt,
  ShoppingBag,
  UserRound,
  Users,
  UtensilsCrossed,
} from "lucide-react";

import AddMenuButton from "@/components/dashboard/AddMenuButton";
import Logo from "@/components/shared/Logo";
import Signout from "@/components/shared/Signout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { useSession } from "@/lib/auth-client";

const dashboardItemsByRole = {
  admin: [
    { title: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
    { title: "Manage Users", href: "/dashboard/admin/users", icon: Users },
    {
      title: "Manage Menu Items",
      href: "/dashboard/admin/menu-items",
      icon: UtensilsCrossed,
    },
    {
      title: "Transactions",
      href: "/dashboard/admin/transactions",
      icon: Receipt,
    },
    {
      title: "Profile Settings",
      href: "/dashboard/profile",
      icon: UserRound,
    },
  ],

  vendor: [
    { title: "Overview", href: "/dashboard/vendor", icon: LayoutDashboard },
    {
      title: "My Menu Items",
      href: "/dashboard/vendor/menu-items",
      icon: UtensilsCrossed,
    },
    {
      title: "Add Menu Item",
      href: "/dashboard/vendor/add-item",
      icon: PlusCircle,
    },
    {
      title: "Customer Orders",
      href: "/dashboard/vendor/orders",
      icon: ClipboardList,
    },
    {
      title: "Subscription",
      href: "/dashboard/vendor/subscription",
      icon: CreditCard,
    },
    { title: "Profile Settings", href: "/dashboard/profile", icon: UserRound },
  ],

  customer: [
    { title: "Overview", href: "/dashboard/customer", icon: LayoutDashboard },
    {
      title: "My Orders",
      href: "/dashboard/customer/orders",
      icon: ShoppingBag,
    },
    { title: "Profile Settings", href: "/dashboard/profile", icon: UserRound },
  ],
};

// First letters of the name, used when there is no profile picture.
const getInitials = (name: string) => {
  const parts = name.trim().split(" ");
  const first = parts[0]?.[0] ?? "U";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
};

export function DashboardSidebar() {
  const pathname = usePathname();
  const { data: session, isPending } = useSession();

  const user = session?.user;
  const role = user?.role ?? "customer";

  // Only this role's links are ever rendered.
  const items =
    dashboardItemsByRole[role as keyof typeof dashboardItemsByRole] ??
    dashboardItemsByRole.customer;

  return (
    <Sidebar>
      {/* The logo artwork needs a dark surface to sit on. */}
      <SidebarHeader className="bg-shell">
        <Logo />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="capitalize">
            {role} Dashboard
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {isPending
                ? // Placeholder rows, so the wrong role's links never flash.
                  // Note: shadcn's SidebarMenuSkeleton picks a random width,
                  // which Next cannot prerender, so we use a plain Skeleton.
                  [0, 1, 2].map((n) => (
                    <SidebarMenuItem key={n}>
                      <div className="flex h-8 items-center gap-2 px-2">
                        <Skeleton className="size-4 rounded-md" />
                        <Skeleton className="h-4 flex-1" />
                      </div>
                    </SidebarMenuItem>
                  ))
                : items.map((item) => (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        isActive={pathname === item.href}
                        tooltip={item.title}
                        render={
                          // The add menu row checks the vendor's plan first,
                          // so it is a button instead of a plain link.
                          item.href === "/dashboard/vendor/add-item" ? (
                            <AddMenuButton />
                          ) : (
                            <Link href={item.href} />
                          )
                        }
                      >
                        <item.icon />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarSeparator />

        {user ? (
          <div className="flex items-center gap-2 px-2 py-1.5">
            <Avatar className="size-8">
              {user.image ? (
                <AvatarImage src={user.image} alt={user.name} />
              ) : null}
              <AvatarFallback className="bg-brand text-xs text-white">
                {getInitials(user.name)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
              <p className="truncate text-sm font-semibold">{user.name}</p>
              <p className="truncate text-xs text-muted-foreground capitalize">
                {role}
              </p>
            </div>
          </div>
        ) : null}

        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Sign out" render={<Signout />} />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
