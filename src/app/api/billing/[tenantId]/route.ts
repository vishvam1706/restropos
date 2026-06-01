// src/app/api/billing/[tenantId]/route.ts
// Next.js route for billing related operations per tenant
import { supabase } from '@/lib/supabase';
import { NextResponse } from 'next/server';

/**
 * PATCH /api/billing/:tenantId
 * Update billing plan or trial length for a tenant.
 * Expected body: { plan?: string, trialDays?: number }
 */
export async function PATCH(request: Request, { params }: { params: { tenantId: string } }) {
  try {
    const { plan, trialDays } = await request.json();
    const updates: any = {};
    if (plan) updates.subscription_plan = plan;
    if (trialDays !== undefined) {
      const trialEndsAt = new Date(Date.now() + trialDays * 24 * 60 * 60 * 1000).toISOString();
      updates.trial_ends_at = trialEndsAt;
      updates.subscription_status = 'trial';
    }
    const { error } = await supabase
      .from('restaurants')
      .update(updates)
      .eq('id', params.tenantId);
    if (error) throw error;
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err: any) {
    console.error('Billing PATCH error', err);
    return NextResponse.json({ error: err.message || 'Failed to update billing' }, { status: 500 });
  }
}

/**
 * GET /api/billing/:tenantId
 * Retrieve billing info for a tenant.
 */
export async function GET(request: Request, { params }: { params: { tenantId: string } }) {
  try {
    const { data, error } = await supabase
      .from('restaurants')
      .select('subscription_plan, subscription_status, trial_ends_at')
      .eq('id', params.tenantId)
      .single();
    if (error) throw error;
    return NextResponse.json(data, { status: 200 });
  } catch (err: any) {
    console.error('Billing GET error', err);
    return NextResponse.json({ error: err.message || 'Failed to fetch billing' }, { status: 500 });
  }
}
