import React from "react";
import Link from "next/link";
import { ArrowLeft, BadgeCheck, Store, Truck } from "lucide-react";

import Logo from "@/components/shared/Logo";
import { routes, siteConfig } from "@/lib/site";

const highlights = [
  {
    icon: Truck,
    title: "Delivered hot, every time",
    description:
      "Track your order from the oven to your door, with live status at every step.",
  },
  {
    icon: Store,
    title: "Built for local pizzerias",
    description:
      "Vendors publish their own menus and manage orders from a single dashboard.",
  },
  {
    icon: BadgeCheck,
    title: "Only approved kitchens",
    description:
      "Every menu item is reviewed before it reaches the public storefront.",
  },
];

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-dvh flex-1 flex-col lg:flex-row">
      {/* Mobile brand bar — the logo needs a dark surface to sit on. */}
      <div className="flex items-center justify-between border-b border-white/10 bg-shell px-4 py-3 lg:hidden">
        <Logo eager />
        <Link
          href={routes.home}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <ArrowLeft className="size-3.5" />
          Home
        </Link>
      </div>

      {/* Desktop brand panel */}
      <aside className="relative isolate hidden shrink-0 overflow-hidden bg-shell lg:flex lg:w-[46%] lg:flex-col lg:justify-between lg:p-12 xl:p-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_15%_10%,color-mix(in_oklch,var(--brand),transparent_60%),transparent_70%),radial-gradient(60%_50%_at_90%_95%,color-mix(in_oklch,var(--ember),transparent_72%),transparent_70%)]"
        />

        <div className="flex items-center justify-between">
          <Logo eager />
          <Link
            href={routes.home}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-xs font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft className="size-3.5" />
            Back to site
          </Link>
        </div>

        <div className="max-w-md">
          <h2 className="font-heading text-4xl leading-tight font-bold text-white xl:text-[2.75rem]">
            Hot &amp; fresh pizza,
            <span className="block bg-linear-to-r from-ember to-crust bg-clip-text text-transparent">
              delivered to your door.
            </span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            {siteConfig.description}
          </p>

          <ul className="mt-10 space-y-6">
            {highlights.map((item) => (
              <li key={item.title} className="flex gap-4">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-ember/25 bg-ember/10 text-ember">
                  <item.icon className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/55">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-white/35">{siteConfig.tagline}</p>
      </aside>

      {/* Form column */}
      <main className="flex flex-1 items-center justify-center bg-cream px-4 py-10 sm:px-8 lg:py-16">
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  );
};

export default AuthLayout;
