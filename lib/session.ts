import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import { prisma } from "./prisma";
import { auth } from "./auth";

export async function getSession() {
  return auth.api.getSession({
    headers: await headers(),
  });
}

/** Session or redirect to sign-in. Use in server components/pages. */
export async function requireSession() {
  const session = await getSession();
  if (!session?.user) {
    redirect("/sign-in");
  }
  await requireUnbanned(session.user.id);
  return session;
}

/** Verified session or redirect to sign-in / check-email. Use in protected server components/pages. */
export async function requireVerifiedSession() {
  const session = await requireSession();
  if (!session.user.emailVerified) {
    redirect("/check-email");
  }
  return session;
}

export type AdminUser = {
  id: string;
  role: string;
};

export type AdminAuthResult =
  | { user: AdminUser; response: null }
  | { user: null; response: NextResponse };

/** Session user when the caller is an admin, otherwise null. */
export async function getAdminUser(): Promise<AdminUser | null> {
  const session = await getSession();
  const userId = session?.user?.id;
  if (!userId) return null;
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, role: true, banned: true, banExpires: true },
  });
  if (!user || user.role !== "admin") return null;
  if (user.banned && (!user.banExpires || new Date(user.banExpires) >= new Date())) {
    return null;
  }
  return { id: user.id, role: user.role };
}

/** Returns ban info when the user is actively banned, otherwise null. */
export async function getBannedUser(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, banned: true, banReason: true, banExpires: true },
  });
  if (!user?.banned) return null;
  const expired = user.banExpires ? new Date(user.banExpires) < new Date() : false;
  return expired ? null : { reason: user.banReason ?? undefined };
}

/** Redirects to sign-in when the user is actively banned. Use after requireSession. */
export async function requireUnbanned(userId: string) {
  const banned = await getBannedUser(userId);
  if (banned) {
    redirect("/sign-in");
  }
}

/** Session user, or redirect to sign-in when signed out / redirect to /dashboard when not admin. Use in admin server components/pages. */
export async function requireAdmin() {
  const session = await getSession();
  if (!session?.user) {
    redirect("/sign-in");
  }
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, role: true, banned: true, banExpires: true },
  });
  if (!user || user.role !== "admin") {
    redirect("/dashboard");
  }
  if (user.banned && (!user.banExpires || new Date(user.banExpires) >= new Date())) {
    redirect("/sign-in");
  }
  return session;
}

/** Admin user, or a ready-made 401/403 JSON response. Use in admin API routes. */
export async function requireAdminApi(): Promise<AdminAuthResult> {
  const session = await getSession();
  const userId = session?.user?.id;
  if (!userId) {
    return {
      user: null,
      response: NextResponse.json({ message: "Unauthorized" }, { status: 401 }),
    };
  }
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, role: true, banned: true, banExpires: true },
  });
  if (!user || user.role !== "admin") {
    return { user: null, response: NextResponse.json({ message: "Forbidden" }, { status: 403 }) };
  }
  if (user.banned && (!user.banExpires || new Date(user.banExpires) >= new Date())) {
    return { user: null, response: NextResponse.json({ message: "Forbidden" }, { status: 403 }) };
  }
  return { user: { id: user.id, role: user.role }, response: null };
}
