// src/app/api/stripe/webhook/route.ts
// Stripe webhook endpoint for handling subscription events
import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: Request) {
  if (!supabase) {
    return NextResponse.json({ error: 'Database not configured' }, { status: 503 });
  }

  const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripeSecretKey || !endpointSecret) {
    return new Response("Stripe not configured", { status: 503 });
  }

  // Lazy import so module-level instantiation doesn't fail at build time
  const Stripe = (await import("stripe")).default;
  const stripe = new Stripe(stripeSecretKey, { apiVersion: "2026-05-27.dahlia" });

  const sig = request.headers.get("stripe-signature");
  const rawBody = await request.text();

  let event;
  try {
    if (!sig) throw new Error("Missing stripe-signature header");
    event = stripe.webhooks.constructEvent(rawBody, sig, endpointSecret);
  } catch (err: any) {
    console.error("⚠️ Webhook signature verification failed.", err.message);
    return new Response(`Webhook Error: ${err.message}`, { status: 400 });
  }

  switch (event.type) {
    case "invoice.payment_succeeded": {
      const invoice = event.data.object as any;
      const tenantId = invoice.metadata?.tenantId;
      if (tenantId) {
        await supabase.from("restaurants").update({ subscription_status: "active" }).eq("id", tenantId);
      }
      break;
    }
    case "customer.subscription.deleted": {
      const subscription = event.data.object as any;
      const tenantId = subscription.metadata?.tenantId;
      if (tenantId) {
        await supabase.from("restaurants").update({ subscription_status: "canceled" }).eq("id", tenantId);
      }
      break;
    }
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  return new Response("Success", { status: 200 });
}
