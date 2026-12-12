"use client";

import { useSyncExternalStore } from "react";

// Nothing to subscribe to: "are we in the browser?" never changes after load.
const subscribe = () => () => {};

/**
 * Returns false while the page is rendered on the server (and during the first
 * hydration pass), then true in the browser. Use it to skip browser-only UI,
 * like portals or anything that depends on the saved theme.
 *
 * This is React's recommended replacement for the old
 * `useEffect(() => setMounted(true), [])` pattern.
 */
export function useMounted(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true, // in the browser
    () => false // on the server
  );
}
