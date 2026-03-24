# Code Images

Turn your code snippets into beautiful, shareable images. Similar to [ray.so](https://www.ray.so/), with a simple one-time purchase model.

## Features

- **1 free export** without login
- **One-time $2.99 purchase** for unlimited exports
- Syntax highlighting (Swift, JavaScript, TypeScript, Python, and more)
- Customizable: theme, background, dark mode, line numbers, padding
- macOS-style code window with traffic light controls
- Export to PNG

## Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS**
- **Prism.js** for syntax highlighting
- **html-to-image** for export
- **Radix UI** for accessible controls
- **Vercel** deployment ready
- **Supabase** & **Stripe** scaffolds for future integration

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment (Vercel)

```bash
vercel
```

## Stripe Setup ($2.99 one-time purchase)

1. Create a [Stripe](https://stripe.com) account
2. In Stripe Dashboard: **Products** → **Add product** → Name it "Unlimited Exports", set price to **$2.99** one-time
3. Copy the **Price ID** (starts with `price_`)
4. Create `.env.local` from `.env.example`:
   ```bash
   cp .env.example .env.local
   ```
5. Add to `.env.local`:
   - `STRIPE_SECRET_KEY` — from Stripe Dashboard → Developers → API keys
   - `STRIPE_PRICE_ID` — the Price ID from step 3
   - `NEXT_PUBLIC_APP_URL` — your app URL (e.g. `https://your-app.vercel.app` for production)

Without Stripe configured, the app runs in demo mode (simulated purchase on click).

## Future: Supabase

For login/auth integration:
1. Create project at [supabase.com](https://supabase.com)
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local`
3. `npm install @supabase/supabase-js`

## License

MIT
