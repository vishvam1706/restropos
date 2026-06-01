// src/app/api/platform/defaultTrialLength/route.ts
// Next.js route to update the platform's default trial length (in days)
import { supabase } from '@/lib/supabase';
import { NextResponse } from 'next/server';

/**
 * POST /api/platform/defaultTrialLength
 * Body: { days: number }
 */
export async function POST(request: Request) {
  try {
    const { days } = await request.json();
    if (typeof days !== 'number' || days <= 0) {
      return NextResponse.json({ error: 'Invalid trial days' }, { status: 400 });
    }
    const { error } = await supabase
      .from('platform_settings')
      .upsert({ key: 'default_trial_days', value: days });
    if (error) throw error;
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err: any) {
    console.error('Default trial length error', err);
    return NextResponse.json({ error: err.message || 'Failed to set trial length' }, { status: 500 });
  }
}
