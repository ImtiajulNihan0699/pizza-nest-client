import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

type LogoProps = {
  /** Eager-load + preload. Use for the navbar logo (it is above the fold). */
  eager?: boolean;
  className?: string;
};

/**
 * The PizzaNest wordmark.
 *
 * The source artwork is a glow-on-black lockup, so it is composited with
 * `mix-blend-screen`: on a near-black surface the flat background drops out and
 * only the mark itself shows. That keeps it looking cut-out without having to
 * re-master the PNG, but it does mean the logo must sit on a dark surface.
 */
const Logo = ({ eager = false, className }: LogoProps) => {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={cn(
        "group relative flex shrink-0 items-center rounded-lg outline-none",
        "focus-visible:ring-2 focus-visible:ring-ember/70 focus-visible:ring-offset-2 focus-visible:ring-offset-shell",
        className,
      )}
    >
      <Image
        src="/images/logo.png"
        alt={siteConfig.name}
        width={216}
        height={144}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        sizes="(min-width: 1024px) 108px, 84px"
        className={cn(
          "h-14 w-21 object-contain mix-blend-screen transition-transform duration-300",
          "lg:h-18 lg:w-27",
          "group-hover:scale-[1.04]",
        )}
      />
    </Link>
  );
};

export default Logo;
