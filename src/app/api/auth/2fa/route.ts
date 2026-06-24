// src/app/api/auth/2fa/route.ts
// API route for enabling two‑factor authentication (2FA) for a user
import { supabase } from '@/lib/supabase';
import { NextResponse } from 'next/server';

/**
 * POST /api/auth/2fa
 * Body: { userId: string, method: 'totp' | 'email', secret?: string }
 */
export async function POST(request: Request) {
  if (!supabase) {
    return NextResponse.json({ error: 'Database not configured' }, { status: 503 });
  }
  try {
    const { userId, method, secret } = await request.json();
    // In a real implementation you would generate and verify TOTP secrets.
    // Here we simply record the chosen method.
    const { error } = await supabase.from('user_security').upsert({
      user_id: userId,
      two_fa_method: method,
      two_fa_secret: secret || null,
    });
    if (error) throw error;
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err: any) {
    console.error('2FA enable error', err);
    return NextResponse.json({ error: err.message || 'Failed to enable 2FA' }, { status: 500 });
  }
}
