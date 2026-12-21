import "server-only";

import type { ActionResult } from "@/lib/garden-types";
import { AuthError } from "@/lib/data/session";

/** Thrown for bad form input; the message is shown to the user. */
export class InputError extends Error {}

/** Runs an action body and turns failures into a toast-friendly result. */
export async function runAction(body: () => Promise<void>): Promise<ActionResult> {
  try {
    await body();
    return { ok: true };
  } catch (error) {
    if (error instanceof AuthError || error instanceof InputError) {
      return { ok: false, error: error.message };
    }
    console.error("Garden action failed:", error instanceof Error ? error.message : error);
    return { ok: false, error: "Something went wrong saving that. Please try again." };
  }
}

/** Trimmed text with a length cap. Empty → error, unless optional. */
export function text(value: unknown, label: string, max: number, optional = false) {
  const s = typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";
  if (!s) {
    if (optional) return null;
    throw new InputError(`Please fill in “${label}”.`);
  }
  if (s.length > max) throw new InputError(`“${label}” can be at most ${max} characters.`);
  return s;
}

/** Like text() but keeps line breaks (for notes). */
export function longText(value: unknown, label: string, max: number) {
  const s = typeof value === "string" ? value.replace(/\r\n/g, "\n").trim() : "";
  if (s.length > max) throw new InputError(`“${label}” can be at most ${max} characters.`);
  return s;
}

export function number(value: unknown, label: string, min: number, max: number) {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n) || n < min || n > max) {
    throw new InputError(`“${label}” must be between ${min} and ${max}.`);
  }
  return Math.round(n * 100) / 100;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function id(value: unknown) {
  if (typeof value !== "string" || !UUID.test(value)) throw new InputError("That item no longer exists.");
  return value;
}

export function oneOf<T extends string>(value: unknown, options: readonly T[], label: string): T {
  if (typeof value === "string" && (options as readonly string[]).includes(value)) return value as T;
  throw new InputError(`Please choose a valid “${label}”.`);
}
