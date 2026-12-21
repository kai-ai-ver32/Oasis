"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Prototype-only access control.
 *
 * - "member": signed in through /login, sees every tab.
 * - "guest":  came in through "Explore the garden" (or a QR code), sees only
 *             Our Garden, Learning and Contributions.
 *
 * Stored in localStorage, so this is NOT real security. Swap the store for the
 * Supabase session (src/lib/auth/verified-user.ts) once the backend is wired up.
 */
export type AccessMode = "member" | "guest";

const STORAGE_KEY = "oasis-access";
const listeners = new Set<() => void>();

function read(): AccessMode {
  return window.localStorage.getItem(STORAGE_KEY) === "member" ? "member" : "guest";
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // keep other tabs in sync too
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function write(mode: AccessMode | null) {
  if (mode) window.localStorage.setItem(STORAGE_KEY, mode);
  else window.localStorage.removeItem(STORAGE_KEY);
  listeners.forEach((l) => l());
}

/** Routes a guest may open. Sub-routes (e.g. /garden/tomatoes) are allowed too. */
export const GUEST_ROUTES = ["/garden", "/learning", "/contributions"];

export function canAccess(mode: AccessMode | null, pathname: string) {
  if (mode === "member") return true;
  return GUEST_ROUTES.some((r) => pathname === r || pathname.startsWith(`${r}/`));
}

/** Where each mode lands by default. */
export function homeFor(mode: AccessMode | null) {
  return mode === "member" ? "/dashboard" : "/garden";
}

export function useAccess() {
  // `null` on the server / before hydration so nothing flashes.
  const mode = useSyncExternalStore<AccessMode | null>(subscribe, read, () => null);
  const setMode = useCallback((next: AccessMode) => write(next), []);
  const signOut = useCallback(() => write(null), []);
  return { mode, setMode, signOut };
}
