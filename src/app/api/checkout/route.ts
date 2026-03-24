/**
 * Stripe Checkout API - One-time $2.99 purchase
 *
 * Required env:
 * - STRIPE_SECRET_KEY
 * - STRIPE_PRICE_ID (create a $2.99 one-time price in Stripe Dashboard)
 * - NEXT_PUBLIC_APP_URL (e.g. https://your-app.vercel.app)
 */

import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

export async function POST(request: Request) {
  if (!stripe || !process.env.STRIPE_PRICE_ID) {
    return NextResponse.json(
      { error: "Stripe not configured. Add STRIPE_SECRET_KEY and STRIPE_PRICE_ID." },
      { status: 501 }
    );
  }

  try {
    const { successUrl, cancelUrl } = await request.json();
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price: process.env.STRIPE_PRICE_ID,
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: successUrl || `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: cancelUrl || baseUrl,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Checkout error:", err);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
