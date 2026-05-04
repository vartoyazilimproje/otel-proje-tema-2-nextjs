import "server-only";

import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const cookieName = "kog_admin_session";

function sessionValue() {
  const username = process.env.ADMIN_USERNAME ?? "admin";
  const password = process.env.ADMIN_PASSWORD ?? "admin123";
  const secret = process.env.ADMIN_SESSION_SECRET ?? "local-kog-suit-secret";
  return createHash("sha256").update(`${username}:${password}:${secret}`).digest("hex");
}

export async function isAdminAuthenticated() {
  const store = await cookies();
  return store.get(cookieName)?.value === sessionValue();
}

export async function requireAdmin() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }
}

export async function setAdminSession() {
  const store = await cookies();
  store.set(cookieName, sessionValue(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12
  });
}

export async function clearAdminSession() {
  const store = await cookies();
  store.delete(cookieName);
}
