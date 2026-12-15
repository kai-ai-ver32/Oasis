import { randomUUID } from "node:crypto";
import { getVerifiedUser } from "@/lib/auth/verified-user";
import { db } from "@/prisma/db";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ error: "Cross-origin requests are not allowed." }, { status: 403 });
  }

  let user;
  try {
    user = await getVerifiedUser();
  } catch {
    console.error("Supabase user verification failed.");
    return Response.json(
      { error: "Could not verify the current user." },
      { status: 503 },
    );
  }

  if (!user) {
    return Response.json({ error: "Not signed in" }, { status: 401 });
  }

  // if (user.role !== "admin") {
  //   return Response.json(
  //     { error: "Not an admin" },
  //     { status: 403 },
  //   );
  // }
}
