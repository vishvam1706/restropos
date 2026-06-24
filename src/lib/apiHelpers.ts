// src/lib/apiHelpers.ts
import { supabase } from "./supabase";

// List of super admin emails (hard‑coded for now – can be moved to a DB table later)
export const SUPER_ADMINS = ["vishvamctrivedi@gmail.com", "admin@restropos.com"];

/**
 * Verify that the request is made by an authenticated super‑admin.
 * Returns the user object if authorized, otherwise throws an error.
 */
export async function requireSuperAdmin(request: Request) {
  if (!supabase) {
    throw new Error("Database not configured");
  }
  const authHeader = request.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    throw new Error("Missing or invalid Authorization header");
  }
  const token = authHeader.split(" ")[1];
  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) {
    throw new Error("Invalid session token");
  }
  if (!SUPER_ADMINS.includes(user.email ?? "")) {
    throw new Error("User is not a super‑admin");
  }
  return user;
}
