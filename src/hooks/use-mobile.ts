import * as React from "react";

const MOBILE_BREAKPOINT = 768;
const QUERY = `(max-width: ${MOBILE_BREAKPOINT - 1}px)`;

// Listen for the screen crossing the breakpoint.
const subscribe = (onChange: () => void) => {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
};

// Read the current value in the browser.
const getSnapshot = () => window.matchMedia(QUERY).matches;

// On the server there is no window, so assume desktop.
const getServerSnapshot = () => false;

/**
 * useSyncExternalStore is React's built-in way to read a value that lives
 * outside React (here, the browser's media query). The original version used
 * useState inside useEffect, which React now warns about because it causes an
 * extra render on every page load.
 */
export function useIsMobile() {
  return React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
