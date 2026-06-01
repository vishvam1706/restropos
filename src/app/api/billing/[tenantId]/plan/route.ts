// src/app/api/billing/[tenantId]/plan/route.ts
import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { requireSuperAdmin } from "@/lib/apiHelpers";

export async function GET(request: Request, { params }: { params: { tenantId: string } }) {
  try {
    await requireSuperAdmin(request);
    const { data, error } = await supabase
      .from("restaurants")
      .select("subscription_status, subscription_plan, trial_ends_at")
      .eq("id", params.tenantId)
      .single();
    if (error) throw error;
    return NextResponse.json(data);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}

export async function PATCH(request: Request, { params }: { params: { tenantId: string } }) {
  try {
    await requireSuperAdmin(request);
    const body = await request.json(); // expects { subscription_status?, subscription_plan?, trial_ends_at? }
    const { error } = await supabase
      .from("restaurants")
      .update(body)
      .eq("id", params.tenantId);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
