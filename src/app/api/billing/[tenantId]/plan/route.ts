// src/app/api/billing/[tenantId]/plan/route.ts
import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { requireSuperAdmin } from "@/lib/apiHelpers";

export async function GET(request: NextRequest, { params }: { params: Promise<{ tenantId: string }> }) {
  if (!supabase) return NextResponse.json({ error: 'Database not configured' }, { status: 503 });
  try {
    await requireSuperAdmin(request);
    const { tenantId } = await params;
    const { data, error } = await supabase
      .from("restaurants")
      .select("subscription_status, subscription_plan, trial_ends_at")
      .eq("id", tenantId)
      .single();
    if (error) throw error;
    return NextResponse.json(data);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ tenantId: string }> }) {
  if (!supabase) return NextResponse.json({ error: 'Database not configured' }, { status: 503 });
  try {
    await requireSuperAdmin(request);
    const { tenantId } = await params;
    const body = await request.json();
    const { error } = await supabase
      .from("restaurants")
      .update(body)
      .eq("id", tenantId);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
