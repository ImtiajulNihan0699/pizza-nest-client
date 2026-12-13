/**
 * Single source of truth for site-wide identity and navigation.
 * Both the navbar and the footer read from here so the two never drift apart.
 */

export const siteConfig = {
  name: "PizzaNest",
  tagline: "Your Cravings, Our Delivery",
  description:
    "PizzaNest connects you with the best local pizzerias. Browse handcrafted menus, order in seconds, and track every delivery from oven to doorstep.",
  contact: {
    address: "House 42, Road 7, Dhanmondi, Dhaka 1209",
    phone: "+880 1700-000000",
    phoneHref: "tel:+8801700000000",
    email: "support@pizzanest.com",
    emailHref: "mailto:support@pizzanest.com",
    hours: "Open daily · 10:00 AM – 2:00 AM",
  },
} as const;

/**
 * Every in-app path in one place. Routes are referenced through this map so a
 * folder rename only has to be reflected once.
 */
export const routes = {
  home: "/",
  menu: "/menu",
  signIn: "/signin",
  signUp: "/signup",
  dashboard: "/dashboard",
  profile: "/dashboard/profile",
} as const;

export type NavLink = {
  href: string;
  label: string;
};

/** Links shown in the centre of the navbar (public, always visible). */
export const primaryNavLinks: NavLink[] = [
  { href: routes.home, label: "Home" },
  { href: routes.menu, label: "Browse Menu" },
];

/** Footer link columns. */
export const footerNavGroups: { title: string; links: NavLink[] }[] = [
  {
    title: "Explore",
    links: [
      { href: routes.home, label: "Home" },
      { href: routes.menu, label: "Browse Menu" },
      // The category has to be the saved value, not a slug, and encoded so
      // the "&" in "Specialty & Gourmet" does not cut the query string short.
      {
        href: `${routes.menu}?category=${encodeURIComponent("Classic Pizzas")}`,
        label: "Classic Pizzas",
      },
      {
        href: `${routes.menu}?category=${encodeURIComponent("Specialty & Gourmet")}`,
        label: "Specialty & Gourmet",
      },
    ],
  },
  {
    title: "Account",
    links: [
      { href: routes.signIn, label: "Sign In" },
      { href: routes.signUp, label: "Sign Up" },
      { href: routes.dashboard, label: "Dashboard" },
      { href: routes.profile, label: "Profile Settings" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/#why-pizzanest", label: "Why PizzaNest" },
      { href: "/#how-it-works", label: "How It Works" },
      { href: `${routes.signUp}?role=vendor`, label: "Become a Vendor" },
      { href: "/#faq", label: "Help & FAQ" },
    ],
  },
];

export const socialLinks = [
  { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
  { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
  { label: "X", href: "https://x.com", icon: "x" },
  { label: "YouTube", href: "https://youtube.com", icon: "youtube" },
] as const;
