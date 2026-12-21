import "server-only";

import { getVerifiedUser } from "@/lib/auth/verified-user";
import type { MemberRole } from "@/lib/garden-types";

export type Member = {
  role: MemberRole;
  /** Shown as "completed by" / "uploaded by" since both accounts are shared. */
  label: string;
};

/**
 * The signed-in Oasis account, or null for guests, unknown accounts, and
 * expired sessions. Never throws, so pages can fall back to a sign-in prompt.
 */
export async function getMember(): Promise<Member | null> {
  try {
    const user = await getVerifiedUser();
    if (!user?.role) return null;
    return { role: user.role, label: user.role === "admin" ? "Admin" : "Volunteer" };
  } catch {
    console.error("Could not verify the Supabase session.");
    return null;
  }
}

export class AuthError extends Error {}

/** For server actions: any signed-in Oasis account. */
export async function requireMember() {
  const member = await getMember();
  if (!member) throw new AuthError("Please log in again.");
  return member;
}

/** For server actions that delete things: the admin account only. */
export async function requireAdmin() {
  const member = await requireMember();
  if (member.role !== "admin") throw new AuthError("Only the admin account can delete.");
  return member;
}
