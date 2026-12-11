import React from "react";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import Logo from "@/components/shared/Logo";
import { brandIcons } from "@/components/shared/BrandIcons";
import { footerNavGroups, siteConfig, socialLinks } from "@/lib/site";

/**
 * Cache Components forbids reading the clock during a prerender, because the
 * prerendered HTML outlives the render. The copyright year is cached instead,
 * with a one-day life so it rolls over without needing a redeploy.
 */
const getCurrentYear = async () => {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
};

const Footer = async () => {
  const year = await getCurrentYear();

  return (
    <footer className="relative isolate border-t border-white/10 bg-ink text-white/70">
      {/* Warm ember wash, mirroring the navbar. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_120%_at_85%_0%,color-mix(in_oklch,var(--brand),transparent_78%),transparent_70%)]"
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand + description */}
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              {siteConfig.description}
            </p>

            <ul className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = brandIcons[social.icon];
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${siteConfig.name} on ${social.label}`}
                      className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors outline-none hover:border-ember/60 hover:bg-ember/15 hover:text-crust focus-visible:ring-2 focus-visible:ring-ember/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                    >
                      <Icon className="size-[18px]" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            {footerNavGroups.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h3 className="text-sm font-semibold tracking-wide text-white uppercase">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={`${group.title}-${link.href}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/60 transition-colors outline-none hover:text-crust focus-visible:text-crust focus-visible:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold tracking-wide text-white uppercase">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-ember" />
                <span className="text-white/60">{siteConfig.contact.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-ember" />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="text-white/60 transition-colors hover:text-crust"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-ember" />
                <a
                  href={siteConfig.contact.emailHref}
                  className="text-white/60 transition-colors hover:text-crust"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-ember" />
                <span className="text-white/60">{siteConfig.contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/50">
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-white/40">
            {siteConfig.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
