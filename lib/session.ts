import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { SESSION_MAX_AGE_S } from "@/lib/config";
import { SESSION_COOKIE, createSessionToken, verifySessionToken } from "@/lib/session-token";

export async function startSession(): Promise<void> {
  const token = await createSessionToken(Date.now() + SESSION_MAX_AGE_S * 1000);
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_S,
  });
}

export async function endSession(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function isSignedIn(): Promise<boolean> {
  return verifySessionToken((await cookies()).get(SESSION_COOKIE)?.value);
}

// The proxy already redirects, but pages and actions check again so no route depends on the matcher alone
export async function requireSession(): Promise<void> {
  if (!(await isSignedIn())) redirect("/login");
}
