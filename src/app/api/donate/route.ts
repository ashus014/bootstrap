/**
 * Stripe Donation API - Support Developer (default $5, custom amount)
 *
 * Required env:
 * - STRIPE_SECRET_KEY
 * - NEXT_PUBLIC_APP_URL
 */

import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

export async function POST(request: Request) {
  if (!stripe) {
    return NextResponse.json(
      { error: "Donation not configured. Add STRIPE_SECRET_KEY." },
      { status: 501 }
    );
  }

  try {
    const { successUrl, cancelUrl, amount = 5 } = await request.json();
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    const amountNum = Math.min(500, Math.max(1, Number(amount) || 5));
    const amountCents = Math.round(amountNum * 100);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Support Snipshot Developer",
              description: `Thank you for your $${amountNum} support!`,
            },
            unit_amount: amountCents,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: successUrl || `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}&donation=1`,
      cancel_url: cancelUrl || baseUrl,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Donation error:", err);
    return NextResponse.json(
      { error: "Failed to create donation session" },
      { status: 500 }
    );
  }
}
