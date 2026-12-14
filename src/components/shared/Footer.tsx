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

/** Address, phone, email and opening hours, in one compact row. */
const contactItems = [
  { icon: MapPin, label: siteConfig.contact.address, href: null },
  { icon: Phone, label: siteConfig.contact.phone, href: siteConfig.contact.phoneHref },
  { icon: Mail, label: siteConfig.contact.email, href: siteConfig.contact.emailHref },
  { icon: Clock, label: siteConfig.contact.hours, href: null },
];

const Footer = async () => {
  const year = await getCurrentYear();

  return (
    <footer className="relative isolate border-t border-white/10 bg-shell text-white/70">
      {/* Warm ember wash, mirroring the navbar. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_120%_at_85%_0%,color-mix(in_oklch,var(--brand),transparent_78%),transparent_70%)]"
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        {/* Brand on the left, the three link groups on the right. */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              {siteConfig.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:gap-10">
            {footerNavGroups.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h3 className="text-xs font-semibold tracking-widest text-white/90 uppercase">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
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
        </div>

        {/* Contact details and social, sharing one quiet band. */}
        <div className="mt-12 flex flex-col gap-6 border-t border-white/10 pt-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <ul className="grid gap-3 text-sm sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center lg:gap-x-7 lg:gap-y-2">
            {contactItems.map((item) => (
              <li key={item.label} className="flex items-center gap-2.5">
                <item.icon className="size-4 shrink-0 text-ember" />
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-white/60 transition-colors hover:text-crust"
                  >
                    {item.label}
                  </a>
                ) : (
                  <span className="text-white/60">{item.label}</span>
                )}
              </li>
            ))}
          </ul>

          <ul className="flex shrink-0 items-center gap-2">
            {socialLinks.map((social) => {
              const Icon = brandIcons[social.icon];
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${siteConfig.name} on ${social.label}`}
                    className="inline-flex size-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors outline-none hover:border-ember/60 hover:bg-ember/15 hover:text-crust focus-visible:ring-2 focus-visible:ring-ember/70 focus-visible:ring-offset-2 focus-visible:ring-offset-shell"
                  >
                    <Icon className="size-4" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/50">
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-white/40">{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
