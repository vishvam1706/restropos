// src/app/api/stripe/checkout/route.ts
// API endpoint to create a Stripe Checkout Session for a tenant subscription
import Stripe from "stripe";
import { supabase } from "@/lib/supabase";
import { NextResponse } from "next/server";
import { requireSuperAdmin } from "@/lib/apiHelpers";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2023-10-16" });

/**
 * POST /api/stripe/checkout
 * Body: { tenantId: string, priceId: string }
 */
export async function POST(request: Request) {
  try {
    await requireSuperAdmin(request);
    const { tenantId, priceId } = await request.json();
    if (!tenantId || !priceId) {
      return NextResponse.json({ error: "tenantId and priceId required" }, { status: 400 });
    }
    // Create a Checkout Session that redirects back to the dashboard after success
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/admin?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/admin`,
      metadata: { tenantId },
    });
    return NextResponse.json({ sessionId: session.id }, { status: 200 });
  } catch (err: any) {
    console.error("Stripe checkout error", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
