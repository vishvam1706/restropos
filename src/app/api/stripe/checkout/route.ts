// src/app/api/stripe/checkout/route.ts
// API endpoint to create a Stripe Checkout Session for a tenant subscription
import { NextResponse } from "next/server";
import { requireSuperAdmin } from "@/lib/apiHelpers";

/**
 * POST /api/stripe/checkout
 * Body: { tenantId: string, priceId: string }
 */
export async function POST(request: Request) {
  const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeSecretKey) {
    return NextResponse.json({ error: "Stripe not configured" }, { status: 503 });
  }

  // Lazy import so missing key at build time doesn't crash module evaluation
  const Stripe = (await import("stripe")).default;
  const stripe = new Stripe(stripeSecretKey, { apiVersion: "2026-05-27.dahlia" });

  try {
    await requireSuperAdmin(request);
    const { tenantId, priceId } = await request.json();
    if (!tenantId || !priceId) {
      return NextResponse.json({ error: "tenantId and priceId required" }, { status: 400 });
    }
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
