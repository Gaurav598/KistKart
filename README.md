<p align="center">
  <img src="public/logo.png" width="88" height="88" alt="KistKart logo" />
</p>

# KistKart — Mutual-Fund-Backed EMI Shopping

A mobile-first fintech demo for **mutual-fund-backed no-cost EMI shopping**.

Browse partner brands, discover nearby stores, pick products with variants, choose an EMI plan, and complete a secure payment experience — all in a polished Shop flow.

Built with **Next.js**, **React**, **Tailwind CSS**, and mock REST APIs.

## Screenshots

<p align="center">
  <img src="docs/screenshots/01-marketplace.png" width="220" alt="Marketplace product listing" />
  <img src="docs/screenshots/02-top-brands.png" width="220" alt="Top Brands grid" />
  <img src="docs/screenshots/03-nearby-stores.png" width="220" alt="Nearby Stores list" />
</p>

<p align="center">
  <img src="docs/screenshots/04-product-detail.png" width="220" alt="Product detail with EMI plans" />
  <img src="docs/screenshots/06-payment.png" width="220" alt="Secure payment checkout" />
  <img src="docs/screenshots/07-payment-success.png" width="220" alt="Payment successful" />
</p>

| Screen | What it shows |
| --- | --- |
| Marketplace | Product cards with price + starting EMI |
| Top Brands | Searchable brand partners with offers |
| Nearby Stores | Location-aware merchant list with distance |
| Product detail | Variants, highlights, selectable EMI tenures |
| Payment | UPI / card / netbanking checkout (demo) |
| Success | Completed transaction receipt |

## Features

- **Shop tabs:** Top Brands · Nearby Stores · Marketplace
- **Marketplace:** product listing, images, pricing, variants, EMI plans
- **Checkout:** confirm plan → pay first EMI → processing → success
- **Mock APIs:** dynamic product/EMI data (no hardcoded UI data)
- **UX polish:** loading skeletons, empty states, error + retry
- **App shell:** Home / Shop / EMI Dues / Limit / Profile bottom nav

## Tech stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4 + Geist
- Lucide icons
- Route handlers as mock backend

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to `/shop`.

## Project structure

```text
src/
  app/
    api/products/          # GET list + detail
    api/checkout/          # POST confirm plan
    shop/                  # Shop + product + proceed
  components/              # Reusable UI (tabs, cards, payment, etc.)
  data/                    # Catalog + brands/stores sources
  lib/                     # Types, formatters, API client
docs/screenshots/          # README captures
```

## Demo payment flow

1. Select a product variant and EMI tenure  
2. Tap **Proceed with this plan**  
3. Confirm order details  
4. Choose UPI / card / netbanking  
5. Pay first EMI → processing → **Payment successful**

> Demo only — no real charges.

## Author

**GAURAV THAKUR** · [github.com/Gaurav598](https://github.com/Gaurav598)

## License

MIT — feel free to fork for learning and portfolio demos.
