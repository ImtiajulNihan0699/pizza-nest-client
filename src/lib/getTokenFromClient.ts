
import { authClient } from "./auth-client";

/**
 * The signed JWT for whoever is using the browser right now, or null when
 * there is none. Better Auth mints it from the session cookie, so this only
 * answers for a signed-in user.
 *
 * Use this for requests the browser makes to the Express backend. Requests the
 * server makes use getTokenFromServer instead.
 */
export const getTokenFromClient = async () => {
  const { data, error } = await authClient.token();

  if (error) {
    console.error("Could not retrieve JWT:", error.message);
    return null;
  }

  return data?.token ?? null;
};

/**
 * The same token, but it throws instead of returning null.
 *
 * Call this right before a protected backend request. The thrown message lands
 * in the catch block the component already has, so a signed-out or expired
 * session shows the usual error toast asking the user to sign in again,
 * instead of sending the request with "Bearer undefined".
 */
export const requireTokenFromClient = async () => {
  const token = await getTokenFromClient();

  if (!token) {
    throw new Error("Your session has expired. Please sign in again.");
  }

  return token;
};
