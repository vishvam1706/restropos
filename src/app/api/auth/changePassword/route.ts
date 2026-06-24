// src/app/api/auth/changePassword/route.ts
// API route for changing user password
import { supabase } from '@/lib/supabase';
import { NextResponse } from 'next/server';
import { requireSuperAdmin } from '@/lib/apiHelpers';

/**
 * POST /api/auth/changePassword
 * Body: { userId: string, newPassword: string }
 * Super‑admin protected endpoint.
 */
export async function POST(request: Request) {
  if (!supabase) {
    return NextResponse.json({ error: 'Database not configured' }, { status: 503 });
  }
  try {
    await requireSuperAdmin(request);
    const { userId, newPassword } = await request.json();
    if (!userId || !newPassword) {
      return NextResponse.json({ error: 'userId and newPassword required' }, { status: 400 });
    }
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) throw error;
    // Log the change for audit purposes
    await supabase.from('user_security').upsert({ user_id: userId, password_changed_at: new Date().toISOString() });
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err: any) {
    console.error('Change password error', err);
    return NextResponse.json({ error: err.message || 'Failed to change password' }, { status: 500 });
  }
}
