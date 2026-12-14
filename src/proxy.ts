import { NextResponse, type NextRequest } from "next/server";

import { auth } from "@/lib/auth";

/**
 * Centralised route protection.
 *
 * Next.js 16 renamed Middleware to Proxy, so this file is `src/proxy.ts`, next
 * to `app`. Proxy runs on the Node.js runtime in Next 16, which is what lets
 * the MongoDB-backed Better Auth session be read here at all.
 */

/** Each dashboard area and the one role allowed to open it. */
const roleAreas = [
  { prefix: "/dashboard/admin", role: "admin" },
  { prefix: "/dashboard/vendor", role: "vendor" },
  { prefix: "/dashboard/customer", role: "customer" },
] as const;

const knownRoles = ["admin", "vendor", "customer"];

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Better Auth reads its session cookie straight off the request headers.
  // The example used `await headers()` from next/headers; request.headers is
  // the same Headers object and is the supported way to read them in Proxy.
  const session = await auth.api.getSession({ headers: request.headers });

  if (!session?.user) {
    const signInUrl = new URL("/signin", request.url);

    // Remember where they were heading, so signing in can send them back.
    signInUrl.searchParams.set("redirect", `${pathname}${search}`);

    return NextResponse.redirect(signInUrl);
  }

  const role = session.user.role;

  // A role we do not recognise has no dashboard to send anyone to, so the
  // safest landing place is the public homepage.
  if (!knownRoles.includes(role)) {
    if (pathname.startsWith("/dashboard")) {
      return NextResponse.redirect(new URL("/", request.url));
    }

    return NextResponse.next();
  }

  // Someone signed in as one role may not open another role's dashboard.
  // They are sent to their own instead, which they always have access to, so
  // this can never bounce back and forth.
  for (const area of roleAreas) {
    const inArea =
      pathname === area.prefix || pathname.startsWith(`${area.prefix}/`);

    if (inArea && role !== area.role) {
      return NextResponse.redirect(new URL(`/dashboard/${role}`, request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Every dashboard route, including /dashboard itself and profile settings.
    "/dashboard/:path*",
    // The Stripe payment success page.
    "/success",
    // Item details. No such route exists yet; this covers it when one is added.
    "/menu/:id",
  ],
};
