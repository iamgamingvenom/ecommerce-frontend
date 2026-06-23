# Clothing store frontend (Next.js)

## Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Talks to the FastAPI backend over `NEXT_PUBLIC_API_URL`

## Local setup

1. Install dependencies:
   ```
   npm install
   ```

2. Copy `.env.example` to `.env.local` and point it at your deployed backend:
   ```
   cp .env.example .env.local
   ```

3. Run the dev server:
   ```
   npm run dev
   ```

4. Open http://localhost:3000

## Pages implemented
- `/` — homepage with hero, category pills, new arrivals grid
- `/products` — full product listing
- `/products/[slug]` — product detail with size selection and add to cart
- `/login`, `/register` — auth forms, store JWT in localStorage
- `/cart` — view cart items, remove items, see subtotal

## What's not implemented yet (next steps)
- Checkout flow (depends on the backend's orders + Paystack integration, not built yet)
- Quantity adjustment in cart (currently add-one-at-a-time, remove only)
- Category filtering on the frontend (backend supports `category_id` query param, UI doesn't use it yet)
- Product image gallery (currently shows only the selected variant's single image)
- Order history / account page
- Server-side auth (currently client-side localStorage token — fine for MVP, but means SSR pages can't personalize based on login state without a refactor)

## Deployment
Deploy to Vercel (recommended, zero-config for Next.js):
1. Push this folder to a GitHub repo
2. Import the repo in Vercel
3. Set `NEXT_PUBLIC_API_URL` as an environment variable in Vercel's project settings, pointing to your ECS backend's URL
4. Deploy

## Design direction
Black/white boutique aesthetic: serif headlines (Playfair Display), sans body (Inter), bordered product cards, no rounded corners, no shadows — kept deliberately quiet so product photography carries the visual weight.
