// src/app/api/stripe/webhook/route.ts
// Stripe webhook endpoint for handling subscription events (e.g., invoice.payment_succeeded)
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { supabase } from "@/lib/supabase";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2023-10-16" });
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: Request) {
  const sig = request.headers.get("stripe-signature");
  const rawBody = await request.text();
  let event: Stripe.Event;
  try {
    if (!sig) throw new Error("Missing stripe-signature header");
    event = stripe.webhooks.constructEvent(rawBody, sig, endpointSecret);
  } catch (err: any) {
    console.error("⚠️ Webhook signature verification failed.", err.message);
    return new Response(`Webhook Error: ${err.message}`, { status: 400 });
  }

  // Handle relevant events
  switch (event.type) {
    case "invoice.payment_succeeded": {
      const invoice = event.data.object as Stripe.Invoice;
      const tenantId = invoice.metadata?.tenantId;
      if (tenantId) {
        // Update tenant subscription status to active
        await supabase
          .from("restaurants")
          .update({ subscription_status: "active" })
          .eq("id", tenantId);
      }
      break;
    }
    case "customer.subscription.deleted": {
      const subscription = event.data.object as Stripe.Subscription;
      const tenantId = subscription.metadata?.tenantId;
      if (tenantId) {
        await supabase
          .from("restaurants")
          .update({ subscription_status: "canceled" })
          .eq("id", tenantId);
      }
      break;
    }
    // Add more cases as needed
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  return new Response("Success", { status: 200 });
}
