import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CakeSlice,
  ChefHat,
  Clock,
  CupSoda,
  Flame,
  MapPin,
  Pizza,
  Search,
  ShieldCheck,
  Star,
  Store,
  Truck,
  UtensilsCrossed,
} from "lucide-react";

import { routes, siteConfig } from "@/lib/site";

/** The four short promises shown in the strip directly under the hero. */
const promises = [
  {
    icon: Flame,
    title: "Straight from the oven",
    detail: "Baked to order, never reheated",
  },
  {
    icon: Truck,
    title: "Delivered in 30 minutes",
    detail: "Across Dhaka, every single day",
  },
  {
    icon: Store,
    title: "Neighbourhood kitchens",
    detail: "Independent pizzerias, one app",
  },
  {
    icon: ShieldCheck,
    title: "Checked before it lists",
    detail: "Every menu item is reviewed",
  },
];

/**
 * Category shortcuts into Browse Menu. The label IS the saved category value,
 * so it must match the vendor's Add Menu Item form exactly, and it is encoded
 * because "Specialty & Gourmet" contains an "&".
 */
const categories = [
  { label: "Classic Pizzas", icon: Pizza, blurb: "Margherita, pepperoni, the originals" },
  { label: "Specialty & Gourmet", icon: ChefHat, blurb: "Chef's pies worth the splurge" },
  { label: "Sides", icon: UtensilsCrossed, blurb: "Wings, fries, garlic bread" },
  { label: "Drinks", icon: CupSoda, blurb: "Soft drinks, juices, cold coffee" },
  { label: "Desserts", icon: CakeSlice, blurb: "Brownies, lava cakes, ice cream" },
];

/** The three selling points under the "Why PizzaNest" heading. */
const reasons = [
  {
    icon: MapPin,
    title: "The good local ovens, gathered",
    body: "We skip the chains. Every kitchen on PizzaNest is a small pizzeria run by people who care what comes out of the oven.",
  },
  {
    icon: BadgeCheck,
    title: "Nothing lists until we look at it",
    body: "Vendors submit their dishes and an admin approves each one, so the menu you browse has already been through a pair of human eyes.",
  },
  {
    icon: Clock,
    title: "You always know where it is",
    body: "The kitchen accepts or declines in minutes and the status updates as it goes, so nobody is left refreshing and guessing.",
  },
];

/** The ordering flow, in three steps. */
const steps = [
  {
    icon: Search,
    title: "Find something you want",
    body: "Search by name or filter by category to see what the kitchens near you have on today.",
  },
  {
    icon: UtensilsCrossed,
    title: "Place the order",
    body: "Open the dish, check what is in it, and send the order straight to the pizzeria that makes it.",
  },
  {
    icon: Pizza,
    title: "Answer the door",
    body: "The kitchen takes it from there. You watch it move from accepted to on-its-way to eaten.",
  },
];

/** Answers to the questions new visitors ask most. */
const faqs = [
  {
    question: "What does it cost to order?",
    answer:
      "Nothing beyond the price of the food. Browsing and ordering are free for customers, and creating an account takes a minute.",
  },
  {
    question: "How do I sell my pizza on PizzaNest?",
    answer:
      "Sign up as a vendor, add your dishes, and an admin reviews them before they appear in Browse Menu. The free plan carries three active items.",
  },
  {
    question: "What does the Premium plan add?",
    answer:
      "Premium lifts the three-item cap so you can list your whole menu, and marks your shop with a premium badge.",
  },
  {
    question: "Which areas do you deliver to?",
    answer: `We are serving ${siteConfig.contact.address.split(",").slice(-1)[0].trim()} and the neighbourhoods around it, and we add new ones as kitchens join.`,
  },
  {
    question: "Can I order without making an account?",
    answer:
      "You can browse the whole menu as a guest. An account is only needed at the point of ordering, so your orders have somewhere to live.",
  },
];

const HomePage = () => {
  return (
    <>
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
                className="inline-flex h-12 items-center justify-center rounded-full bg-linear-to-r from-brand to-brand-dark px-7 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition outline-none hover:brightness-110 focus-visible:ring-2 focus-visible:ring-ember/70 focus-visible:ring-offset-2 focus-visible:ring-offset-shell"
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

      {/* ---------- What every order comes with ---------- */}
      <section
        aria-label="What every PizzaNest order comes with"
        className="border-y border-ink/10 bg-surface"
      >
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {promises.map((promise) => (
            <div key={promise.title} className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <promise.icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-sm font-semibold text-ink">{promise.title}</p>
                <p className="mt-1 text-sm text-ink-muted">{promise.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Categories ---------- */}
      <section aria-labelledby="categories-heading" className="bg-cream">
        <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* The photo, with the evening's pick sitting on top of it. */}
            <div className="relative aspect-4/3 overflow-hidden rounded-3xl lg:col-span-5">
              <Image
                src="/images/pizza.jpg"
                alt="A freshly baked pizza being sliced"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-shell/80 via-shell/10 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-crust backdrop-blur-sm">
                  <Star className="size-3.5" aria-hidden="true" />
                  Most ordered tonight
                </span>
                <p className="mt-3 font-heading text-xl font-semibold text-white">
                  The classics, done properly
                </p>
              </div>
            </div>

            {/* The category shortcuts. */}
            <div className="lg:col-span-7">
              <span className="text-xs font-semibold tracking-widest text-brand uppercase">
                Pick your craving
              </span>
              <h2
                id="categories-heading"
                className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance text-ink sm:text-4xl"
              >
                What are you in the mood for?
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-pretty text-ink-muted">
                Jump straight to a section of the menu, or open the whole thing and take your
                time about it.
              </p>

              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {categories.map((category) => (
                  <li key={category.label}>
                    <Link
                      href={`${routes.menu}?category=${encodeURIComponent(category.label)}`}
                      className="group flex items-center gap-3 rounded-2xl border border-ink/10 bg-surface p-4 transition outline-none hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md focus-visible:ring-2 focus-visible:ring-brand/50"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white">
                        <category.icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-heading text-sm font-semibold text-ink">
                          {category.label}
                        </span>
                        <span className="block truncate text-xs text-ink-muted">
                          {category.blurb}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}

                <li>
                  <Link
                    href={routes.menu}
                    className="group flex h-full items-center gap-3 rounded-2xl border border-brand/30 bg-brand/5 p-4 transition outline-none hover:-translate-y-0.5 hover:bg-brand/10 focus-visible:ring-2 focus-visible:ring-brand/50"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                      <ArrowRight className="size-5 transition group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-heading text-sm font-semibold text-ink">
                        See everything
                      </span>
                      <span className="block text-xs text-ink-muted">The full menu</span>
                    </span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Why PizzaNest ---------- */}
      <section
        id="why-pizzanest"
        aria-labelledby="why-heading"
        className="scroll-mt-24 border-y border-ink/10 bg-surface"
      >
        <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-widest text-brand uppercase">
              Why PizzaNest
            </span>
            <h2
              id="why-heading"
              className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance text-ink sm:text-4xl"
            >
              A pizza run that respects everyone in it
            </h2>
            <p className="mt-4 text-base leading-relaxed text-pretty text-ink-muted">
              Good delivery is not only about speed. It is about knowing the kitchen is real,
              the dish is what it says it is, and somebody is watching the order the whole way.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {reasons.map((reason) => (
              <article
                key={reason.title}
                className="rounded-2xl border border-ink/10 bg-cream p-6 transition hover:border-brand/30 hover:shadow-md"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-linear-to-br from-brand to-brand-dark text-white shadow-sm shadow-brand/20">
                  <reason.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-heading text-lg font-semibold text-ink">
                  {reason.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{reason.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section
        id="how-it-works"
        aria-labelledby="how-heading"
        className="scroll-mt-24 bg-cream"
      >
        <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-widest text-brand uppercase">
              How it works
            </span>
            <h2
              id="how-heading"
              className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance text-ink sm:text-4xl"
            >
              Three steps between you and dinner
            </h2>
          </div>

          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="relative rounded-2xl border border-ink/10 bg-surface p-6 pt-7"
              >
                {/* The step number, sitting on the card's top edge. */}
                <span className="absolute -top-4 left-6 flex size-9 items-center justify-center rounded-full bg-brand-dark font-heading text-sm font-bold text-white shadow-md shadow-brand/25">
                  {index + 1}
                </span>
                <step.icon className="size-6 text-brand" aria-hidden="true" />
                <h3 className="mt-4 font-heading text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{step.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10">
            <Link
              href={routes.menu}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-linear-to-r from-brand to-brand-dark px-7 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition outline-none hover:brightness-110 focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              Start with the menu
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- For pizzerias ---------- */}
      <section aria-labelledby="vendors-heading" className="relative isolate overflow-hidden bg-shell">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(75%_120%_at_15%_0%,color-mix(in_oklch,var(--brand),transparent_72%),transparent_70%)]"
        />

        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
          <div>
            <span className="text-xs font-semibold tracking-widest text-crust uppercase">
              For pizzerias
            </span>
            <h2
              id="vendors-heading"
              className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl"
            >
              Your oven, our storefront
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-pretty text-white/70">
              List your dishes, take orders from your own dashboard, and accept or decline each
              one yourself. Start free with three items and go Premium when the menu outgrows it.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            <Link
              href={`${routes.signUp}?role=vendor`}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-linear-to-r from-brand to-brand-dark px-7 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition outline-none hover:brightness-110 focus-visible:ring-2 focus-visible:ring-ember/70 focus-visible:ring-offset-2 focus-visible:ring-offset-shell"
            >
              Become a vendor
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>

            <Link
              href={routes.signIn}
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-7 text-sm font-semibold text-white/90 transition outline-none hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-ember/70 focus-visible:ring-offset-2 focus-visible:ring-offset-shell"
            >
              Vendor sign in
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 bg-cream">
        <div className="mx-auto w-full max-w-3xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <span className="text-xs font-semibold tracking-widest text-brand uppercase">
            Help &amp; FAQ
          </span>
          <h2
            id="faq-heading"
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance text-ink sm:text-4xl"
          >
            Questions we get a lot
          </h2>

          {/* Native details/summary, so the accordion works without any JavaScript. */}
          <div className="mt-10 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-ink/10 bg-surface px-5 open:border-brand/30"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-heading text-base font-semibold text-ink outline-none focus-visible:text-brand">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand transition group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-5 text-sm leading-relaxed text-ink-muted">{faq.answer}</p>
              </details>
            ))}
          </div>

          <p className="mt-8 text-sm text-ink-muted">
            Still stuck? Write to{" "}
            <a
              href={siteConfig.contact.emailHref}
              className="font-medium text-brand underline-offset-4 outline-none hover:underline focus-visible:underline"
            >
              {siteConfig.contact.email}
            </a>{" "}
            and a human will answer.
          </p>
        </div>
      </section>

      {/* ---------- Closing call to action ---------- */}
      <section aria-labelledby="closing-heading" className="border-t border-ink/10 bg-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          {/* Deep brand red, not a red-to-orange fade: white body text over the
              orange end of that fade measures about 2.2:1, which is too faint to
              read. A decorative ember glow keeps the warmth without sitting
              under the words. */}
          <div className="relative isolate overflow-hidden rounded-3xl bg-brand-dark px-6 py-12 text-center sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(80%_130%_at_85%_10%,color-mix(in_oklch,var(--ember),transparent_72%),transparent_70%)]"
            />

            <h2
              id="closing-heading"
              className="font-heading text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl"
            >
              The oven is already hot
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-pretty text-white/85">
              Pick a pizzeria, pick a pizza, and let the rest of the evening look after itself.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={routes.menu}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-brand-dark shadow-lg shadow-black/10 transition outline-none hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark"
              >
                Browse Menu
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>

              <Link
                href={routes.signUp}
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/40 px-7 text-sm font-semibold text-white transition outline-none hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark"
              >
                Create an account
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
