import Image from "next/image";
import Link from "next/link";

import { routes, siteConfig } from "@/lib/site";

const HomePage = () => {
  return (
    <section className="relative isolate overflow-hidden">
      {/* The photo fills the section and is cropped rather than stretched, so
          it never distorts at any screen width. */}
      <Image
        src="/images/hero.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />

      {/* A warm dark wash over the photo. The hero text sits on this instead of
          on the page background, so it reads the same in light and dark mode. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-shell via-shell/85 to-shell/30"
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="max-w-xl">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium tracking-wide text-crust uppercase">
            {siteConfig.tagline}
          </span>

          <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
            Hot, fresh pizza from the best local pizzerias
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-pretty text-white/75 sm:text-lg">
            {siteConfig.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href={routes.menu}
              className="inline-flex h-12 items-center justify-center rounded-full bg-linear-to-r from-brand to-ember px-7 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition outline-none hover:brightness-110 focus-visible:ring-2 focus-visible:ring-ember/70 focus-visible:ring-offset-2 focus-visible:ring-offset-shell"
            >
              Browse Menu
            </Link>

            <Link
              href={routes.signUp}
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-7 text-sm font-semibold text-white/90 transition outline-none hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-ember/70 focus-visible:ring-offset-2 focus-visible:ring-offset-shell"
            >
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomePage;
