"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Returns false during server rendering and the first hydration pass, then true
 * on the client. Use it to render controls that depend on browser state without
 * causing a hydration mismatch and without calling setState inside an effect.
 */
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
