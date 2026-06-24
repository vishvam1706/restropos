// src/app/api/billing/[tenantId]/route.ts
import { supabase } from '@/lib/supabase';
import { NextRequest, NextResponse } from 'next/server';

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ tenantId: string }> }) {
  if (!supabase) return NextResponse.json({ error: 'Database not configured' }, { status: 503 });
  try {
    const { tenantId } = await params;
    const { plan, trialDays } = await request.json();
    const updates: any = {};
    if (plan) updates.subscription_plan = plan;
    if (trialDays !== undefined) {
      updates.trial_ends_at = new Date(Date.now() + trialDays * 24 * 60 * 60 * 1000).toISOString();
      updates.subscription_status = 'trial';
    }
    const { error } = await supabase.from('restaurants').update(updates).eq('id', tenantId);
    if (error) throw error;
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update billing' }, { status: 500 });
  }
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ tenantId: string }> }) {
  if (!supabase) return NextResponse.json({ error: 'Database not configured' }, { status: 503 });
  try {
    const { tenantId } = await params;
    const { data, error } = await supabase
      .from('restaurants')
      .select('subscription_plan, subscription_status, trial_ends_at')
      .eq('id', tenantId)
      .single();
    if (error) throw error;
    return NextResponse.json(data, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to fetch billing' }, { status: 500 });
  }
}
