
import { headers } from "next/headers";
import { auth } from "./auth";

/**
 * The signed JWT for the current request, read from the session cookie, or
 * null when nobody is signed in.
 *
 * Use this inside server components and server actions. Code running in the
 * browser uses getTokenFromClient instead.
 */
export const getTokenFromServer = async () => {
  const jwtToken = await auth.api.getToken({
    headers: await headers(),
  });

  return jwtToken?.token ?? null;
};

/**
 * The same token, but it throws instead of returning null, so a server action
 * never sends "Bearer undefined" to the backend. The message travels back to
 * the component that called the action and shows in its error toast.
 */
export const requireTokenFromServer = async () => {
  const token = await getTokenFromServer();

  if (!token) {
    throw new Error("Your session has expired. Please sign in again.");
  }

  return token;
};
