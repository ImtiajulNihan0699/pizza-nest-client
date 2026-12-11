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

export type NavLink = {
  href: string;
  label: string;
};

/** Links shown in the centre of the navbar (public, always visible). */
export const primaryNavLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Browse Menu" },
];

/** Footer link columns. */
export const footerNavGroups: { title: string; links: NavLink[] }[] = [
  {
    title: "Explore",
    links: [
      { href: "/", label: "Home" },
      { href: "/menu", label: "Browse Menu" },
      { href: "/menu?category=classic-pizzas", label: "Classic Pizzas" },
      { href: "/menu?category=specialty-gourmet", label: "Specialty & Gourmet" },
    ],
  },
  {
    title: "Account",
    links: [
      { href: "/sign-in", label: "Sign In" },
      { href: "/sign-up", label: "Sign Up" },
      { href: "/dashboard", label: "Dashboard" },
      { href: "/dashboard/profile", label: "Profile Settings" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/#why-pizzanest", label: "Why PizzaNest" },
      { href: "/#how-it-works", label: "How It Works" },
      { href: "/sign-up?role=vendor", label: "Become a Vendor" },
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
