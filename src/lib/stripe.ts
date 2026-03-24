/**
 * Stripe integration for one-time $2.99 purchase
 * 
 * To enable:
 * 1. Create Stripe account and get keys
 * 2. Add STRIPE_SECRET_KEY and NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY to .env.local
 * 3. Create a Product and Price in Stripe Dashboard ($2.99 one-time)
 * 4. Uncomment and configure the API routes
 * 5. Run: npm install stripe @stripe/stripe-js
 */

export const STRIPE_PRICE = 299; // $2.99 in cents
