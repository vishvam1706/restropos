// src/app/api/platform/settings/route.ts
// Platform-wide settings API (super‑admin only)
import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { requireSuperAdmin } from "@/lib/apiHelpers";

/**
 * GET /api/platform/settings
 * Returns global platform settings (e.g., defaultTrialLength, SMTP config).
 */
export async function GET(request: Request) {
  if (!supabase) {
    return NextResponse.json({ error: 'Database not configured' }, { status: 503 });
  }
  try {
    await requireSuperAdmin(request);
    const { data, error } = await supabase.from("platform_settings").select("*").single();
    if (error) throw error;
    return NextResponse.json(data, { status: 200 });
  } catch (e: any) {
    console.error("Platform settings GET error", e);
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}

/**
 * PATCH /api/platform/settings
 * Body may contain any of the configurable fields.
 */
export async function PATCH(request: Request) {
  if (!supabase) {
    return NextResponse.json({ error: 'Database not configured' }, { status: 503 });
  }
  try {
    await requireSuperAdmin(request);
    const payload = await request.json();
    const { error } = await supabase.from("platform_settings").update(payload).single();
    if (error) throw error;
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (e: any) {
    console.error("Platform settings PATCH error", e);
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
