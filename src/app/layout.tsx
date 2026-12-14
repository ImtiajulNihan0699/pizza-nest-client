import type { Metadata } from "next";
import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toast"
import InlineScript from "@/components/shared/InlineScript";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Headings only. A slightly rounder, warmer face than the body text, which
// suits a food brand and keeps headings distinct from paragraphs.
const headingSans = Plus_Jakarta_Sans({
  variable: "--font-heading-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "PizzaNest — Hot & Fresh Pizza Delivered to Your Door",
    template: "%s | PizzaNest",
  },
  description:
    "Browse local pizzerias, order handcrafted pizzas, sides and drinks, and track every delivery from oven to doorstep.",
};

// Runs while the browser is still parsing the HTML, so the saved theme is
// applied before anything is painted. Without it, a dark-mode visitor sees a
// flash of the light site first. The toggle is in components/shared/ThemeToggle.
const themeScript = `(function(){try{if(localStorage.getItem("theme")==="dark"){document.documentElement.classList.add("dark")}}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${headingSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
