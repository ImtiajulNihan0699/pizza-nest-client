import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";
import { jwtClient } from "better-auth/client/plugins";

import type { auth } from "@/lib/auth";

// No baseURL needed: the auth API lives on the same domain as the app,
// so this works in local dev and in production without changes.
// inferAdditionalFields lets the client send our extra "role" field.
export const authClient = createAuthClient({
  plugins: [inferAdditionalFields<typeof auth>(), jwtClient()],
});

export const { signIn, signUp, signOut, useSession } = authClient;
