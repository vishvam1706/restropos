// src/app/api/tenant/[id]/route.ts
import { supabase } from '@/lib/supabase';
import { NextRequest, NextResponse } from 'next/server';
import { requireSuperAdmin } from '@/lib/apiHelpers';

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!supabase) return NextResponse.json({ error: 'Database not configured' }, { status: 503 });
  try {
    await requireSuperAdmin(request);
    const { id: tenantId } = await params;
    const data = await request.json();
    const { error } = await supabase.from('restaurants').update(data).eq('id', tenantId);
    if (error) throw error;
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update tenant' }, { status: 500 });
  }
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!supabase) return NextResponse.json({ error: 'Database not configured' }, { status: 503 });
  try {
    await requireSuperAdmin(request);
    const { id: tenantId } = await params;
    const { data, error } = await supabase.from('restaurants').select('*').eq('id', tenantId).single();
    if (error) throw error;
    return NextResponse.json(data, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to fetch tenant' }, { status: 500 });
  }
}
