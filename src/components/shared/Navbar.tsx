"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import Logo from "@/components/shared/Logo";
import { primaryNavLinks, type NavLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const isActive = (pathname: string, href: string) => {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
};

const DesktopLink = ({ link, pathname }: { link: NavLink; pathname: string }) => {
  const active = isActive(pathname, link.href);

  return (
    <Link
      href={link.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative rounded-md px-1 py-2 text-sm font-medium tracking-wide transition-colors outline-none",
        "focus-visible:ring-2 focus-visible:ring-ember/70 focus-visible:ring-offset-4 focus-visible:ring-offset-ink",
        active ? "text-crust" : "text-white/70 hover:text-white",
      )}
    >
      {link.label}
      <span
        aria-hidden="true"
        className={cn(
          "absolute -bottom-0.5 left-0 h-0.5 rounded-full bg-gradient-to-r from-brand via-ember to-crust transition-all duration-300",
          active ? "w-full opacity-100" : "w-0 opacity-0",
        )}
      />
    </Link>
  );
};

const Navbar = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  // Close the mobile sheet whenever the route changes. Adjusting state during
  // render (rather than in an effect) is the pattern React recommends here: it
  // avoids the extra commit-then-rerender pass that a setState-in-effect costs.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Allow Esc to dismiss the mobile sheet.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 isolate w-full border-b border-white/10 bg-ink/95 backdrop-blur-md supports-[backdrop-filter]:bg-ink/85">
      {/* Warm ember wash so the bar reads as part of the pizza theme. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_140%_at_12%_0%,color-mix(in_oklch,var(--brand),transparent_72%),transparent_70%)]"
      />

      <nav
        aria-label="Main"
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8"
      >
        {/* Left — logo */}
        <div className="flex items-center justify-start">
          <Logo eager />
        </div>

        {/* Centre — primary navigation */}
        <div className="hidden items-center justify-center gap-9 lg:flex">
          {primaryNavLinks.map((link) => (
            <DesktopLink key={link.href} link={link} pathname={pathname} />
          ))}
        </div>

        {/* Right — auth actions */}
        <div className="hidden items-center justify-end gap-2.5 lg:flex">
          <Link
            href="/sign-in"
            className="inline-flex h-10 items-center justify-center rounded-full border border-white/20 px-5 text-sm font-medium text-white/85 transition-colors outline-none hover:border-white/40 hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-ember/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            Sign In
          </Link>
          <Link
            href="/sign-up"
            className="inline-flex h-10 items-center justify-center rounded-full bg-gradient-to-r from-brand to-ember px-5 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition-all outline-none hover:shadow-xl hover:shadow-brand/35 hover:brightness-110 focus-visible:ring-2 focus-visible:ring-ember/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink active:translate-y-px"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile trigger */}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-ember/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {/* Mobile sheet */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-white/10 bg-ink lg:hidden"
      >
        <div className="mx-auto w-full max-w-7xl space-y-1 px-4 py-4 sm:px-6">
          {primaryNavLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "block rounded-xl px-4 py-3 text-base font-medium transition-colors",
                  active
                    ? "bg-white/10 text-crust"
                    : "text-white/75 hover:bg-white/5 hover:text-white",
                )}
              >
                {link.label}
              </Link>
            );
          })}

          <div className="grid grid-cols-2 gap-3 pt-3">
            <Link
              href="/sign-in"
              className="inline-flex h-11 items-center justify-center rounded-full border border-white/20 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
            >
              Sign In
            </Link>
            <Link
              href="/sign-up"
              className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-brand to-ember text-sm font-semibold text-white shadow-lg shadow-brand/25 transition-all hover:brightness-110"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
