import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const client = () => true;
const server = () => false;

// Server HTML can be visible before the browser attaches React's event handlers.
// Enable interactive controls only once this component can handle the first input.
export function useHydrated() {
  return useSyncExternalStore(subscribe, client, server);
}
