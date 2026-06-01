// src/app/api/tenant/[id]/route.ts
// Next.js 13/16 route handler for tenant operations
import { supabase } from '@/lib/supabase';
import { NextResponse } from 'next/server';
import { requireSuperAdmin } from '@/lib/apiHelpers';

/**
 * PATCH /api/tenant/:id
 * Update a tenant (restaurant) with the provided fields.
 * Expected body: { name?, city?, subscription_status?, subscription_plan?, trial_ends_at?, ... }
 */
export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    await requireSuperAdmin(request);
    const tenantId = params.id;
    const data = await request.json();
    const { error } = await supabase
      .from('restaurants')
      .update(data)
      .eq('id', tenantId);
    if (error) throw error;
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err: any) {
    console.error('Tenant PATCH error', err);
    return NextResponse.json({ error: err.message || 'Failed to update tenant' }, { status: 500 });
  }
}

/**
 * GET /api/tenant/:id
 * Retrieve a single tenant's details.
 */
export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    await requireSuperAdmin(request);
const tenantId = params.id;
    const { data, error } = await supabase
      .from('restaurants')
      .select('*')
      .eq('id', tenantId)
      .single();
    if (error) throw error;
    return NextResponse.json(data, { status: 200 });
  } catch (err: any) {
    console.error('Tenant GET error', err);
    return NextResponse.json({ error: err.message || 'Failed to fetch tenant' }, { status: 500 });
  }
}
